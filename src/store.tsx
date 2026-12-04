import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

export type Lang = 'en' | 'am';
export type Bilingual<T = string> = { en: T; am: T };

export type QuizRecord = { correct: number; total: number };

export type AppState = {
  lang: Lang;
  textSize: 'normal' | 'large';
  speed: 0.8 | 1 | 1.2;
  highContrast: boolean;
  /** Topic ids whose lesson + quick check were finished. */
  completed: string[];
  /** Best quiz result per topic id. */
  quizzes: Record<string, QuizRecord>;
  /** Myth card indexes whose fact side has been read. */
  factsSeen: number[];
  /** Topic id of the lesson opened most recently. */
  lastLesson: string | null;
};

const STORAGE_KEY = 'selam_state_v1';

const DEFAULTS: AppState = {
  lang: 'en',
  textSize: 'normal',
  speed: 1,
  highContrast: true,
  completed: [],
  quizzes: {},
  factsSeen: [],
  lastLesson: null,
};

function load(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return { ...DEFAULTS, ...JSON.parse(raw) };
    // Respect the language choice saved by the original prototype pages.
    if (localStorage.getItem('selam_lang') === 'am') return { ...DEFAULTS, lang: 'am' };
  } catch {
    /* private mode or corrupted storage: fall back to defaults */
  }
  return DEFAULTS;
}

type Store = {
  state: AppState;
  update: (patch: Partial<AppState> | ((s: AppState) => Partial<AppState>)) => void;
  clearAll: () => void;
};

const StoreContext = createContext<Store | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(load);

  const update = useCallback<Store['update']>((patch) => {
    setState((s) => ({ ...s, ...(typeof patch === 'function' ? patch(s) : patch) }));
  }, []);

  const clearAll = useCallback(() => {
    try {
      localStorage.clear();
    } catch {
      /* ignore */
    }
    setState(DEFAULTS);
  }, []);

  useEffect(() => {
    try {
      const next = JSON.stringify(state);
      if (localStorage.getItem(STORAGE_KEY) !== next) localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* ignore */
    }
  }, [state]);

  // Keep several open tabs in step: a change (or "Clear my data") in one tab is
  // adopted by the others instead of being overwritten by their older state.
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key !== null && e.key !== STORAGE_KEY) return;
      setState(load());
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  // Reflect preferences on <html> so CSS tokens and screen readers follow them.
  useEffect(() => {
    const root = document.documentElement;
    root.lang = state.lang;
    root.dataset.text = state.textSize;
    root.dataset.contrast = state.highContrast ? 'high' : 'soft';
  }, [state.lang, state.textSize, state.highContrast]);

  const value = useMemo(() => ({ state, update, clearAll }), [state, update, clearAll]);
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}

export function useLang() {
  const { state, update } = useStore();
  return { lang: state.lang, setLang: (lang: Lang) => update({ lang }) };
}

/** Pick the active-language strings from a `{ en, am }` copy table. */
export function useCopy<T>(copy: Bilingual<T>): T {
  return copy[useStore().state.lang];
}

/** Resolve a single bilingual value. */
export function useT() {
  const { lang } = useLang();
  return <T,>(v: Bilingual<T>) => v[lang];
}
