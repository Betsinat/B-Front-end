import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Icon } from '../components/Icon';
import { LangSwitch, Page, TopBar, btn } from '../components/ui';
import { useCopy, useStore, type Bilingual } from '../store';
import { usePageTitle } from '../usePageTitle';

export type Answer = 'never' | 'sometimes' | 'often' | 'prefer' | 'skipped';

const QUESTIONS: Bilingual[] = [
  { en: 'Does your partner check your phone without asking?', am: 'የትዳር አጋርዎ ሳይጠይቅ ስልክዎን ይፈትሻል?' },
  { en: 'Do you feel nervous when you disagree at home?', am: 'ቤት ውስጥ ሀሳብ ሲለያይ ፍርሃት ይሰማዎታል?' },
  { en: 'Are you discouraged from visiting family or friends?', am: 'ቤተሰብን ወይም ጓደኞችን እንዳይጠይቁ ይከለከላሉ?' },
  { en: 'Are decisions about money made without your voice?', am: 'ስለ ገንዘብ የሚደረጉ ውሳኔዎች ያለ እርስዎ ፈቃድ ይወሰናሉ?' },
];

const copy = {
  en: {
    stop: 'Stop',
    step: (i: number, n: number) => `Question ${i} of ${n}`,
    note: 'Private reflection · Answers are not saved',
    never: 'Never',
    sometimes: 'Sometimes',
    often: 'Often',
    prefer: 'Prefer not to say',
    skip: 'Skip',
    back: 'Previous question',
    title: 'Check in with yourself',
  },
  am: {
    stop: 'አቁም',
    step: (i: number, n: number) => `ጥያቄ ${i} ከ ${n}`,
    note: 'የግል ማሰላሰያ · መልሶች አይቀመጡም',
    never: 'በፍጹም',
    sometimes: 'አንዳንዴ',
    often: 'ብዙ ጊዜ',
    prefer: 'መናገር አልፈልግም',
    skip: 'ዝለል',
    back: 'ቀዳሚ ጥያቄ',
    title: 'ራስዎን ይፈትሹ',
  },
};

const OPTIONS: { value: Exclude<Answer, 'skipped'>; style: string; icon: string }[] = [
  { value: 'never', style: 'bg-surface-container-lowest text-on-surface hover:bg-primary-container hover:border-primary', icon: 'text-primary' },
  { value: 'sometimes', style: 'bg-surface-container-lowest text-on-surface hover:bg-primary-container hover:border-primary', icon: 'text-primary' },
  { value: 'often', style: 'bg-surface-container-lowest text-on-surface hover:bg-secondary-container hover:border-secondary', icon: 'text-secondary' },
  { value: 'prefer', style: 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container', icon: 'text-on-surface-variant' },
];

export function CheckIn() {
  const c = useCopy(copy);
  const { state } = useStore();
  const navigate = useNavigate();
  // Answers live only in memory and travel to the result screen in router state.
  const [answers, setAnswers] = useState<Answer[]>([]);
  // 1 = moving forward, -1 = going back; the question card enters from that side.
  const [dir, setDir] = useState(0);
  const idx = answers.length;
  const n = QUESTIONS.length;
  usePageTitle(c.title);

  const record = (a: Answer) => {
    const next = [...answers, a];
    if (next.length >= n) navigate('/check-in/result', { state: { answers: next } });
    else {
      setDir(1);
      setAnswers(next);
    }
  };

  const q = QUESTIONS[Math.min(idx, n - 1)];

  return (
    <>
      <TopBar
        start={<LangSwitch />}
        end={
          <Link
            to="/"
            className="pressable inline-flex min-h-[44px] items-center gap-xs rounded-md border border-outline-variant bg-surface-container-lowest px-md text-label-md text-secondary hover:bg-secondary-container"
          >
            <Icon name="close" size={18} />
            {c.stop}
          </Link>
        }
      />
      <Page width="narrow" className="flex flex-1 flex-col">
        <div className="flex items-center justify-between gap-md pt-lg md:pt-2xl">
          <span className="shrink-0 text-label-md text-secondary" aria-live="polite">{c.step(idx + 1, n)}</span>
          <div
            className="h-2 flex-1 overflow-hidden rounded-full bg-surface-container-highest"
            role="progressbar"
            aria-valuemin={1}
            aria-valuemax={n}
            aria-valuenow={idx + 1}
            aria-label={c.step(idx + 1, n)}
          >
            <div className="h-full origin-left rounded-full bg-primary transition-transform duration-surface-enter ease-surface-enter" style={{ transform: `scaleX(${(idx + 1) / n})` }} />
          </div>
        </div>

        <div className="flex flex-1 flex-col justify-between gap-xl pt-lg">
          <section key={idx} style={{ '--enter-x': `${dir * 16}px` } as React.CSSProperties} className="animate-slide-enter flex flex-col gap-md rounded-lg border border-outline-variant bg-surface-container-lowest p-xl md:p-2xl">
            <p className="text-label-md text-primary">{c.note}</p>
            <h1 className="text-balance text-headline-md text-on-surface md:text-headline-lg">{q[state.lang]}</h1>
          </section>

          <section aria-label={q[state.lang]} className="flex flex-col gap-sm">
            {OPTIONS.map((o) => (
              <button
                key={o.value}
                type="button"
                onClick={() => record(o.value)}
                className={`pressable group flex min-h-[56px] items-center justify-between rounded-md border border-outline-variant px-xl py-md text-left text-title-md ${o.style}`}
              >
                <span>{c[o.value]}</span>
                <Icon name="chevron_right" className={`${o.icon} transition-transform duration-state-change group-hover:translate-x-0.5`} />
              </button>
            ))}
          </section>

          <div className="flex items-center justify-between gap-md">
            {idx > 0 ? (
              <button type="button" onClick={() => {
                  setDir(-1);
                  setAnswers(answers.slice(0, -1));
                }} className={btn.quiet}>
                <Icon name="arrow_back" size={20} />
                <span className="sr-only xs:not-sr-only">{c.back}</span>
              </button>
            ) : (
              <Link to="/" className={btn.quiet}>
                {c.stop}
              </Link>
            )}
            <button
              type="button"
              onClick={() => record('skipped')}
              className="pressable inline-flex min-h-[48px] items-center gap-xs rounded-md bg-tertiary-container px-xl py-sm text-label-lg text-on-tertiary-container hover:bg-[#F5DCA6]"
            >
              {c.skip}
              <Icon name="arrow_forward" size={20} />
            </button>
          </div>
        </div>
      </Page>
    </>
  );
}
