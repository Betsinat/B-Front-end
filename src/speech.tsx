import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { useStore, type Lang } from './store';

/**
 * Audio guides read the lesson aloud with the device's speech engine.
 * One track plays at a time across the whole app, so the Learn list and the
 * lesson reader share the same play state.
 */
type Track = { id: string; text: string; lang: Lang; audioUrl?: string };

type SpeechState = {
  supported: boolean;
  canSpeak: (lang: Lang, audioAvailable?: boolean) => boolean;
  activeId: string | null;
  playing: boolean;
  /** 0–1 progress through the active track. */
  progress: number;
  duration: number | null;
  failed: boolean;
  toggle: (track: Track) => void;
  stop: () => void;
};

const SpeechContext = createContext<SpeechState | null>(null);

const WORDS_PER_MIN = 150;
export function estimateSeconds(text: string, rate = 1) {
  const words = text.trim().split(/\s+/).length;
  return Math.max(5, Math.round((words / WORDS_PER_MIN) * 60 / rate));
}

export function SpeechProvider({ children }: { children: ReactNode }) {
  const { state } = useStore();
  const supported = typeof window !== 'undefined' && 'speechSynthesis' in window;
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState<number | null>(null);
  const [failed, setFailed] = useState(false);
  const trackRef = useRef<Track | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const modeRef = useRef<'audio' | 'speech' | null>(null);
  const offsetRef = useRef(0);

  useEffect(() => {
    if (!supported) return;
    const load = () => setVoices(window.speechSynthesis.getVoices());
    load();
    window.speechSynthesis.addEventListener('voiceschanged', load);
    return () => window.speechSynthesis.removeEventListener('voiceschanged', load);
  }, [supported]);

  const voiceFor = useCallback(
    (lang: Lang) => voices.find((v) => v.lang.toLowerCase().startsWith(lang === 'am' ? 'am' : 'en')),
    [voices],
  );

  const canSpeak = useCallback(
    (lang: Lang, audioAvailable = false) =>
      (audioAvailable && typeof Audio !== 'undefined') ||
      (supported && (lang === 'en' ? voices.length === 0 || !!voiceFor('en') : !!voiceFor('am'))),
    [supported, voices, voiceFor],
  );

  const stop = useCallback(() => {
    tokenRef.current++;
    clearTick();
    audioRef.current?.pause();
    audioRef.current = null;
    modeRef.current = null;
    if (supported) window.speechSynthesis.cancel();
    setPlaying(false);
    setActiveId(null);
    setProgress(0);
    setDuration(null);
    setFailed(false);
    trackRef.current = null;
    offsetRef.current = 0;
  }, [supported]);

  // Each utterance gets a token; cancelling (pause, stop, switch track) retires it so
  // the cancelled utterance's late `end` event cannot mark the track as finished.
  const tokenRef = useRef(0);
  const tickRef = useRef<number>();

  const clearTick = () => window.clearInterval(tickRef.current);

  const speakFrom = useCallback(
    (track: Track, offset: number) => {
      const synth = window.speechSynthesis;
      const token = ++tokenRef.current;
      modeRef.current = 'speech';
      synth.cancel();
      clearTick();
      setDuration(estimateSeconds(track.text, state.speed));
      setFailed(false);
      const len = track.text.length;
      const u = new SpeechSynthesisUtterance(track.text.slice(offset));
      u.lang = track.lang === 'am' ? 'am-ET' : 'en-US';
      const v = voiceFor(track.lang);
      if (v) u.voice = v;
      u.rate = state.speed;

      // Many voices (e.g. Chrome on Linux, network voices) never fire `boundary`, so
      // progress is estimated from elapsed time and corrected by boundaries when they come.
      let boundarySeen = false;
      const startFrac = offset / len;
      const remaining = estimateSeconds(track.text, state.speed) * (1 - startFrac);
      let startedAt = 0;
      u.onstart = () => {
        if (token !== tokenRef.current) return;
        startedAt = performance.now();
        tickRef.current = window.setInterval(() => {
          if (token !== tokenRef.current || boundarySeen) return;
          const frac = Math.min(0.99, startFrac + ((performance.now() - startedAt) / 1000 / Math.max(1, remaining)) * (1 - startFrac));
          const pos = Math.round(frac * len);
          // Resume from the start of the current word.
          offsetRef.current = Math.max(0, track.text.lastIndexOf(' ', pos) + 1);
          setProgress(frac);
        }, 250);
      };
      u.onboundary = (e) => {
        if (token !== tokenRef.current) return;
        boundarySeen = true;
        const pos = offset + e.charIndex;
        offsetRef.current = pos;
        setProgress(Math.min(1, pos / len));
      };
      const finish = () => {
        if (token !== tokenRef.current) return;
        clearTick();
        setPlaying(false);
        setProgress(1);
        offsetRef.current = 0;
      };
      u.onend = finish;
      u.onerror = (e) => {
        if (token !== tokenRef.current) return;
        if (e.error === 'interrupted' || e.error === 'canceled') return;
        clearTick();
        setPlaying(false);
      };
      synth.speak(u);
    },
    [state.speed, voiceFor],
  );

  const playAudio = useCallback(
    (track: Track) => {
      if (!track.audioUrl) return;
      const current = audioRef.current;
      if (current && modeRef.current === 'audio' && trackRef.current?.id === track.id) {
        void current.play().catch(() => current.onerror?.(new Event('error')));
        return;
      }

      current?.pause();
      const audio = new Audio(track.audioUrl);
      audio.preload = 'none';
      audio.playbackRate = state.speed;
      audioRef.current = audio;
      modeRef.current = 'audio';
      audio.onloadedmetadata = () => {
        if (audioRef.current === audio && Number.isFinite(audio.duration)) setDuration(audio.duration);
      };
      audio.ontimeupdate = () => {
        if (audioRef.current === audio && audio.duration > 0) setProgress(audio.currentTime / audio.duration);
      };
      audio.onplay = () => {
        if (audioRef.current === audio) setPlaying(true);
      };
      audio.onpause = () => {
        if (audioRef.current === audio) setPlaying(false);
      };
      audio.onended = () => {
        if (audioRef.current !== audio) return;
        audioRef.current = null;
        modeRef.current = null;
        setPlaying(false);
        setProgress(1);
      };
      audio.onerror = () => {
        if (audioRef.current !== audio) return;
        audioRef.current = null;
        audio.pause();
        if (canSpeak(track.lang)) {
          speakFrom(track, 0);
        } else {
          modeRef.current = null;
          setPlaying(false);
          setFailed(true);
        }
      };
      void audio.play().catch(() => audio.onerror?.(new Event('error')));
    },
    [canSpeak, speakFrom, state.speed],
  );

  useEffect(
    () => () => {
      clearTick();
      audioRef.current?.pause();
      if (supported) window.speechSynthesis.cancel();
    },
    [supported],
  );

  const toggle = useCallback(
    (track: Track) => {
      if (!supported && !track.audioUrl) return;
      const same = trackRef.current?.id === track.id;
      if (same && playing) {
        if (modeRef.current === 'audio') {
          audioRef.current?.pause();
        } else {
          // Pause by cancelling and remembering the position; resume restarts there.
          tokenRef.current++;
          clearTick();
          window.speechSynthesis.cancel();
        }
        setPlaying(false);
        return;
      }
      if (!same) {
        audioRef.current?.pause();
        audioRef.current = null;
        if (supported) window.speechSynthesis.cancel();
        tokenRef.current++;
        clearTick();
        offsetRef.current = 0;
        setProgress(0);
        setDuration(null);
      }
      const resumeAt = progress >= 1 ? 0 : offsetRef.current;
      if (progress >= 1) setProgress(0);
      trackRef.current = track;
      setActiveId(track.id);
      setPlaying(true);
      setFailed(false);
      if (track.audioUrl) {
        playAudio(track);
        return;
      }
      speakFrom(track, resumeAt);
    },
    [supported, playing, progress, playAudio, speakFrom],
  );

  // Stop speech when the page unloads.
  useEffect(
    () => () => {
      audioRef.current?.pause();
      if (supported) window.speechSynthesis.cancel();
    },
    [supported],
  );

  const value = useMemo(
    () => ({ supported, canSpeak, activeId, playing, progress, duration, failed, toggle, stop }),
    [supported, canSpeak, activeId, playing, progress, duration, failed, toggle, stop],
  );
  return <SpeechContext.Provider value={value}>{children}</SpeechContext.Provider>;
}

export function useSpeech() {
  const ctx = useContext(SpeechContext);
  if (!ctx) throw new Error('useSpeech must be used inside SpeechProvider');
  return ctx;
}

export function formatTime(totalSeconds: number) {
  const s = Math.max(0, Math.round(totalSeconds));
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}
