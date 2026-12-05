
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Icon } from '../components/Icon';
import { BackLink, IconSwap, LangSwitch, Page, TopBar, btn } from '../components/ui';
import { FEATURED_TOPIC, getTopic, type Lesson, type Topic } from '../data/content';
import { useCopy, useStore, useT } from '../store';
import { estimateSeconds, formatTime, useSpeech } from '../speech';
import { usePageTitle } from '../usePageTitle';
import { NotFound } from './NotFound';

async function shareLesson(title: string, url: string): Promise<void> {
  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    try {
      await navigator.share({
        title: 'Selam',
        text: title,
        url,
      });
      return;
    } catch {
      // Fall back to Telegram if native sharing is unavailable or dismissed.
    }
  }

  if (typeof window !== 'undefined') {
    const telegramUrl =
      'https://t.me/share/url?url=' +
      encodeURIComponent(url) +
      '&text=' +
      encodeURIComponent(title);

    window.open(telegramUrl, '_blank', 'noopener,noreferrer');
  }
}

const copy = {
  en: {
    back: 'Learn',
    textSize: 'Text size',
    textSizeLabel: (large: boolean): string => (large ? 'Use normal text size' : 'Use larger text'),
    meta: (topic: string, m: number) => `${topic} · ${m} min read`,
    audioPlay: 'Play audio guide',
    audioPlaying: 'Playing audio guide',
    audioPaused: 'Audio paused',
    audioDone: 'Finished · Play again',
    audioUnavailable: 'Audio guide is not available in this language on this device yet.',
    audioFailed: 'Audio could not be played. Try again or use the text below.',
    audioToggle: 'Play or pause lesson audio',
    share: 'Share lesson',
    simplify: 'Explain it simply',
    full: 'Show full lesson',
    quizTitle: (n: number) => `Quick check (${n} questions)`,
    next: 'Next question',
    finish: 'See my result',
    result: (ok: number, n: number) => `You answered ${ok} of ${n} with the safest choice.`,
    resultNote: 'Every answer is a chance to learn. This lesson is now marked as completed.',
    retry: 'Try again',
    answerHint: 'Choose the answer that feels right.',
    helpTitle: 'Where to get help',
    helpDesc: 'Free, confidential support & local centers',
    soonTitle: 'This lesson is being prepared',
    soonBody: 'We are writing this lesson with local counselors so it is accurate and kind. In the meantime, these may help:',
    soonLesson: 'Read: Healthy relationships',
    soonMyths: 'Myth vs Fact cards',
    soonAsk: 'Ask a question',
  },
  am: {
    back: 'ተማር',
    textSize: 'ጽሑፍ',
    textSizeLabel: (large: boolean): string => (large ? 'መደበኛ የጽሑፍ መጠን' : 'ትልቅ ጽሑፍ'),
    meta: (topic: string, m: number) => `${topic} · ${m} ደቂቃ`,
    audioPlay: 'የድምጽ መመሪያ ያጫውቱ',
    audioPlaying: 'የድምጽ መመሪያ እየተጫወተ ነው',
    audioPaused: 'ድምጹ ቆሟል',
    audioDone: 'ተጠናቋል · እንደገና ያጫውቱ',
    audioUnavailable: 'በዚህ መሳሪያ ላይ የአማርኛ ድምጽ መመሪያ ገና የለም።',
    audioFailed: 'ድምጹን ማጫወት አልተቻለም። እንደገና ይሞክሩ ወይም ከታች ያለውን ጽሑፍ ያንብቡ።',
    audioToggle: 'የትምህርቱን ድምጽ ያጫውቱ ወይም ያቁሙ',
    share: 'ትምህርቱን ያጋሩ',
    simplify: 'በቀላሉ አብራራ',
    full: 'ሙሉውን ትምህርት አሳይ',
    quizTitle: (n: number) => `አጭር ፍተሻ (${n} ጥያቄዎች)`,
    next: 'ቀጣይ ጥያቄ',
    finish: 'ውጤቴን አሳይ',
    result: (ok: number, n: number) => `ከ${n} ጥያቄዎች ${ok}ቱን በጣም አስተማማኝ በሆነው መልስ መልሰዋል።`,
    resultNote: 'እያንዳንዱ መልስ የመማሪያ እድል ነው። ይህ ትምህርት እንደተጠናቀቀ ተመዝግቧል።',
    retry: 'እንደገና ይሞክሩ',
    answerHint: 'ትክክል የሚመስልዎትን መልስ ይምረጡ።',
    helpTitle: 'እገዛ የት ማግኘት ይቻላል',
    helpDesc: 'ነፃና ሚስጥራዊ ድጋፍ እና የአካባቢ ማዕከላት',
    soonTitle: 'ይህ ትምህርት እየተዘጋጀ ነው',
    soonBody: 'ይህን ትምህርት ትክክለኛና ደግ እንዲሆን ከአካባቢ አማካሪዎች ጋር እያዘጋጀነው ነው። እስከዚያው እነዚህ ሊረዱዎት ይችላሉ፡',
    soonLesson: 'ያንብቡ፡ ጤናማ ግንኙነቶች',
    soonMyths: 'ተረት እና እውነት ካርዶች',
    soonAsk: 'ጥያቄ ይጠይቁ',
  },
};

export function LessonReader() {
  const { topicId } = useParams();
  const topic = getTopic(topicId);
  if (!topic) return <NotFound />;
  return topic.lesson ? <LessonView topic={topic} lesson={topic.lesson} /> : <ComingSoon topic={topic} />;
}

function LessonTopBar() {
  const c = useCopy(copy);
  const { state, update } = useStore();
  const large = state.textSize === 'large';
  return (
    <TopBar
      start={<BackLink to="/learn" label={c.back} />}
      end={
        <>
          <LangSwitch />
          <button
            type="button"
            onClick={() => update({ textSize: large ? 'normal' : 'large' })}
            aria-pressed={large}
            aria-label={c.textSizeLabel(large)}
            className={`pressable inline-flex min-h-[44px] items-center gap-xs rounded-md border border-outline-variant px-md text-label-md ${
              large ? 'bg-primary-container text-on-primary-container' : 'bg-surface-container-lowest text-on-surface hover:bg-surface-container'
            }`}
          >
            <Icon name="text_fields" size={18} />
            <span className="hidden xs:inline">{c.textSize}</span>
          </button>
        </>
      }
    />
  );
}

function LessonView({ topic, lesson }: { topic: Topic; lesson: Lesson }) {
  const c = useCopy(copy);
  const tr = useT();
  const { state, update } = useStore();
  const speech = useSpeech();
  const [simple, setSimple] = useState(false);
  const [audioAvailable, setAudioAvailable] = useState(false);
  usePageTitle(tr(lesson.title));

  useEffect(() => {
    if (state.lastLesson !== topic.id) update({ lastLesson: topic.id });
  }, [topic.id, state.lastLesson, update]);

  const paragraphs = (simple ? lesson.simple : lesson.paragraphs)[state.lang];
  const audioUrl = `/audio/${topic.id}.${state.lang}.mp3`;
  useEffect(() => {
    let current = true;
    setAudioAvailable(false);
    fetch(audioUrl, { method: 'HEAD' })
      .then((response) => {
        if (!current) return;
        if (!response.ok && response.status !== 404) {
          console.warn(`Could not check lesson audio (${response.status}): ${audioUrl}`);
        }
        const contentType = response.headers.get('content-type')?.toLowerCase() ?? '';
        const isAudio = contentType.startsWith('audio/') || contentType === 'application/octet-stream';
        if (response.ok && !isAudio) console.warn(`Lesson audio path did not return an audio file: ${audioUrl}`);
        setAudioAvailable(response.ok && isAudio);
      })
      .catch((error: unknown) => {
        if (!current) return;
        console.warn(`Could not check lesson audio: ${audioUrl}`, error);
        setAudioAvailable(false);
      });
    return () => {
      current = false;
    };
  }, [audioUrl]);

  const trackId = `lesson:${topic.id}:${state.lang}`;
  const active = speech.activeId === trackId;
  const text = [tr(lesson.title), ...lesson.paragraphs[state.lang]].join('. ');
  const total = (active && speech.duration) || estimateSeconds(text, state.speed);
  const progress = active ? speech.progress : 0;
  const canPlay = speech.canSpeak(state.lang, audioAvailable);
  const status = speech.failed
    ? c.audioFailed
    : !canPlay
    ? c.audioUnavailable
    : active && speech.playing
      ? c.audioPlaying
      : active && progress >= 1
        ? c.audioDone
        : active && progress > 0
          ? c.audioPaused
          : c.audioPlay;

  return (
    <>
      <LessonTopBar />
      <Page width="reading">
        <div className="flex flex-col gap-lg pt-lg md:gap-xl md:pt-2xl">
          <header className="flex flex-col gap-sm">
            <h1 className="text-balance text-headline-md text-on-surface md:text-headline-lg">{tr(lesson.title)}</h1>
            <p className="text-label-md text-secondary">{c.meta(tr(topic.title), topic.minutes)}</p>
          </header>

          {/* Share lesson */}
          <button
            type="button"
            onClick={() => {
              const url = `${window.location.origin}/learn/${encodeURIComponent(topic.id)}`;
              void shareLesson(tr(lesson.title), url);
            }}
            className={`${btn.soft} w-full`}
          >
            <Icon name="share" size={20} />
            {c.share}
          </button>

          {/* Audio guide */}
          {canPlay ? (
            <section aria-label={c.audioPlay} className="flex items-center gap-md rounded-lg border border-outline-variant bg-primary-container p-md md:p-lg">
              <button
                type="button"
                onClick={() => speech.toggle({ id: trackId, text, lang: state.lang, ...(audioAvailable ? { audioUrl } : {}) })}
                aria-label={c.audioToggle}
                aria-pressed={active && speech.playing}
                className="pressable inline-flex h-[48px] w-[48px] shrink-0 items-center justify-center rounded-full bg-primary text-on-primary hover:bg-on-primary-container"
              >
                <IconSwap on={active && speech.playing} off="play_arrow" onIcon="pause" size={24} filled />
              </button>
              <div className="flex min-w-0 flex-1 flex-col gap-xs">
                <div className="flex items-center justify-between gap-sm">
                  <span className="text-label-lg text-on-primary-container" aria-live="polite">{status}</span>
                  <span className="shrink-0 font-mono text-mono-sm tabular-nums text-on-primary-container">
                    {formatTime(progress * total)} / {formatTime(total)}
                  </span>
                </div>
                <div
                  className="h-2 w-full overflow-hidden rounded-full bg-surface-container-lowest"
                  role="progressbar"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={Math.round(progress * 100)}
                >
                  <div className="h-full origin-left rounded-full bg-primary transition-transform duration-surface-enter ease-surface-enter" style={{ transform: `scaleX(${progress})` }} />
                </div>
              </div>
            </section>
          ) : (
            <p className="text-body-sm text-on-surface-variant" role="status">{c.audioUnavailable}</p>
          )}

          <button
            type="button"
            onClick={() => setSimple((s) => !s)}
            aria-pressed={simple}
            className={`${btn.soft} w-full`}
          >
            <IconSwap on={simple} off="lightbulb" onIcon="lightbulb" offFilled={false} onFilled />
            {simple ? c.full : c.simplify}
          </button>

          <article className="flex flex-col gap-md" aria-live="polite">
            {paragraphs.map((p, i) => (
              <p key={`${simple}-${i}`} className="animate-fade-in text-pretty text-body-lg text-on-surface">
                {p}
              </p>
            ))}
          </article>

          <Quiz topic={topic} lesson={lesson} />

          <Link
            to="/get-help"
            className="pressable group flex items-center justify-between gap-md rounded-lg border border-outline-variant bg-tertiary-container p-lg hover:bg-[#F5DCA6]"
          >
            <span className="flex items-center gap-md">
              <Icon name="support_agent" size={24} className="text-on-tertiary-container" />
              <span className="flex flex-col gap-xs">
                <span className="text-title-md text-on-tertiary-container">{c.helpTitle}</span>
                <span className="text-body-sm text-on-tertiary-container">{c.helpDesc}</span>
              </span>
            </span>
            <Icon name="chevron_right" className="text-on-tertiary-container transition-transform duration-state-change group-hover:translate-x-0.5" />
          </Link>
        </div>
      </Page>
    </>
  );
}

function Quiz({ topic, lesson }: { topic: Topic; lesson: Lesson }) {
  const c = useCopy(copy);
  const tr = useT();
  const { update } = useStore();
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  // Which way the next question slides in: 1 = forward (Next), -1 = back to the start (Try again).
  const [dir, setDir] = useState(0);
  const total = lesson.quiz.length;
  const item = lesson.quiz[idx];

  const choose = (i: number) => {
    if (picked !== null) return;
    setPicked(i);
    if (item.options[i].ok) setScore((s) => s + 1);
  };

  const advance = () => {
    if (idx < total - 1) {
      setDir(1);
      setIdx(idx + 1);
      setPicked(null);
      return;
    }
    setFinished(true);
    update((s) => {
      const prev = s.quizzes[topic.id];
      const best = !prev || score > prev.correct ? { correct: score, total } : prev;
      return {
        completed: s.completed.includes(topic.id) ? s.completed : [...s.completed, topic.id],
        quizzes: { ...s.quizzes, [topic.id]: best },
      };
    });
  };

  const restart = () => {
    setDir(-1);
    setIdx(0);
    setPicked(null);
    setScore(0);
    setFinished(false);
  };

  return (
    <section aria-labelledby="quiz-title" className="flex flex-col gap-md rounded-lg border border-outline-variant bg-surface-container-lowest p-lg md:p-xl">
      <div className="flex items-center justify-between gap-sm">
        <h2 id="quiz-title" className="text-title-md text-on-surface">{c.quizTitle(total)}</h2>
        <span className="font-mono text-mono-sm tabular-nums text-on-surface-variant">
          {finished ? `${score} / ${total}` : `${idx + 1} / ${total}`}
        </span>
      </div>

      {finished ? (
        <div className="animate-fade-in flex flex-col gap-md" role="status">
          <div className="flex items-start gap-md rounded-md bg-primary-container p-md text-on-primary-container">
            <span className="animate-badge-pop mt-[2px]"><Icon name="spa" size={24} /></span>
            <div className="animate-fade-in flex flex-col gap-xs [animation-delay:60ms]">
              <p className="text-title-md">{c.result(score, total)}</p>
              <p className="text-body-sm">{c.resultNote}</p>
            </div>
          </div>
          <button type="button" onClick={restart} className={`${btn.quiet} self-start`}>
            <Icon name="restart_alt" size={20} />
            {c.retry}
          </button>
        </div>
      ) : (
        <div key={idx} className="animate-slide-enter flex flex-col gap-md" style={{ '--enter-x': `${dir * 16}px` } as React.CSSProperties}>
          <p className="text-body-md font-semibold text-on-surface" id="quiz-q">
            {idx + 1}. {tr(item.q)}
          </p>
          <div className="flex flex-col gap-sm" role="group" aria-labelledby="quiz-q">
            {item.options.map((o, i) => {
              const isPicked = picked === i;
              const reveal = picked !== null;
              const style = !reveal
                ? 'border-outline-variant bg-surface-container-low hover:bg-surface-container hover:border-outline'
                : o.ok
                  ? 'border-primary bg-primary-container text-on-primary-container'
                  : isPicked
                    ? 'border-secondary bg-secondary-container text-on-secondary-container'
                    : 'border-outline-variant bg-surface-container-low opacity-70';
              return (
                <button
                  key={i}
                  type="button"
                  onClick={() => choose(i)}
                  aria-pressed={isPicked}
                  disabled={reveal && !isPicked && !o.ok}
                  className={`pressable flex min-h-[48px] items-center justify-between gap-md rounded-md border px-lg py-sm text-left text-body-md text-on-surface ${style}`}
                >
                  <span>{tr(o.text)}</span>
                  {reveal && o.ok && (
                    <span className="animate-icon-in"><Icon name="check_circle" size={20} filled className="text-primary" /></span>
                  )}
                </button>
              );
            })}
          </div>
          {picked === null ? (
            <p className="text-body-sm text-on-surface-variant">{c.answerHint}</p>
          ) : (
            <div className="animate-fade-in flex flex-col gap-md">
              <p className="text-body-md text-primary" role="status">{tr(item.note)}</p>
              <button type="button" onClick={advance} className={`${btn.primary} self-start`}>
                {idx < total - 1 ? c.next : c.finish}
                <Icon name="arrow_forward" size={20} />
              </button>
            </div>
          )}
        </div>
      )}
    </section>
  );
}

function ComingSoon({ topic }: { topic: Topic }) {
  const c = useCopy(copy);
  const tr = useT();
  usePageTitle(tr(topic.title));
  const links = [
    { to: `/learn/${FEATURED_TOPIC}`, icon: 'menu_book' as const, label: c.soonLesson, tone: 'text-primary' },
    { to: '/myths', icon: 'autorenew' as const, label: c.soonMyths, tone: 'text-tertiary' },
    { to: '/ask', icon: 'forum' as const, label: c.soonAsk, tone: 'text-secondary' },
  ];
  return (
    <>
      <LessonTopBar />
      <Page width="reading">
        <div className="flex flex-col gap-lg pt-lg md:pt-2xl">
          <header className="flex flex-col gap-sm">
            <h1 className="text-balance text-headline-md text-on-surface md:text-headline-lg">{tr(topic.title)}</h1>
            <p className="text-label-md text-secondary">{c.meta(tr(topic.title), topic.minutes)}</p>
          </header>
          <section className="flex flex-col gap-md rounded-lg border border-outline-variant bg-surface-container-lowest p-lg md:p-xl">
            <span className="inline-flex h-[48px] w-[48px] items-center justify-center rounded-full bg-tertiary-container text-on-tertiary-container">
              <Icon name="hourglass_top" size={24} />
            </span>
            <h2 className="text-title-lg text-on-surface">{c.soonTitle}</h2>
            <p className="text-pretty text-body-md text-on-surface-variant">{c.soonBody}</p>
          </section>
          <nav className="flex flex-col gap-sm">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className="pressable flex min-h-[56px] items-center justify-between gap-md rounded-lg border border-outline-variant bg-surface-container-lowest px-lg py-md text-on-surface hover:bg-surface-container-low"
              >
                <span className="flex items-center gap-md">
                  <Icon name={l.icon} size={22} className={l.tone} />
                  <span className="text-label-lg">{l.label}</span>
                </span>
                <Icon name="chevron_right" size={20} className="text-on-surface-variant" />
              </Link>
            ))}
          </nav>
        </div>
      </Page>
    </>
  );
}
