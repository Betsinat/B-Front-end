import { useState, type ReactNode } from 'react';
import { Icon, type IconName } from '../components/Icon';
import { AnimatedHeight, BackLink, LangSwitch, Page, PageHeader, SlideThumb, TopBar, btn } from '../components/ui';
import { MYTHS, TOPICS } from '../data/content';
import { useCopy, useLang, useStore, type Lang } from '../store';
import { usePageTitle } from '../usePageTitle';

const copy = {
  en: {
    back: 'Home',
    title: 'Settings & progress',
    dash: 'Your learning progress',
    lessons: 'Lessons',
    quiz: 'Quiz score',
    badges: 'Badges',
    badgeListener: 'Calm Listener',
    badgeListenerHint: 'Finish a lesson quick check',
    badgeExplorer: 'Fact Explorer',
    badgeExplorerHint: (n: number) => `Read all ${n} myth vs fact cards`,
    earned: 'Earned',
    notYet: 'Not yet',
    prefs: 'App preferences',
    lang: 'Language',
    text: 'Text size',
    normal: 'Normal',
    large: 'Large',
    speed: 'Audio speed',
    contrast: 'High contrast (sunlight)',
    on: 'On',
    off: 'Off',
    clear: 'Clear my data',
    confirm: 'This removes your progress and preferences from this device. Continue?',
    yes: 'Yes, clear everything',
    cancel: 'Cancel',
    cleared: 'All local progress and preferences have been cleared from this device.',
    privacy: "Your progress and preferences stay on this device. Your question and up to six recent chat messages in Ask go to the configured AI provider (Gemini or Groq) to generate a reply. Review that provider's privacy terms; don't include names or places.",
    exitHistory: 'Quick Exit replaces the current browser-history entry; it cannot erase earlier history or information already sent to a service.',
    privateTab: 'Tip: Use a private tab for extra privacy. It may reduce what is saved in this browser on this device, but it does not hide activity from websites, network providers, or anyone monitoring the device.',
  },
  am: {
    back: 'መነሻ',
    title: 'ቅንብሮችና እድገት',
    dash: 'የትምህርት እድገትዎ',
    lessons: 'ትምህርቶች',
    quiz: 'የጥያቄ ውጤት',
    badges: 'ሽልማቶች',
    badgeListener: 'አዳማጭ',
    badgeListenerHint: 'የአንድ ትምህርት አጭር ፍተሻ ይጨርሱ',
    badgeExplorer: 'እውነት መርማሪ',
    badgeExplorerHint: (n: number) => `ሁሉንም ${n} የተረት እና እውነት ካርዶች ያንብቡ`,
    earned: 'ተገኝቷል',
    notYet: 'ገና',
    prefs: 'የመተግበሪያ ምርጫዎች',
    lang: 'ቋንቋ',
    text: 'የጽሑፍ መጠን',
    normal: 'መደበኛ',
    large: 'ትልቅ',
    speed: 'የድምጽ ፍጥነት',
    contrast: 'ከፍተኛ ንፅፅር (ለፀሐይ)',
    on: 'በርቷል',
    off: 'ጠፍቷል',
    clear: 'መረጃዬን አጽዳ',
    confirm: 'ይህ እድገትዎንና ምርጫዎችዎን ከዚህ መሳሪያ ያጠፋል። ይቀጥሉ?',
    yes: 'አዎ፣ ሁሉንም አጽዳ',
    cancel: 'ተው',
    cleared: 'ሁሉም የዚህ መሳሪያ መረጃና ምርጫዎች ጸድተዋል።',
    privacy: 'የትምህርት እድገትዎና ምርጫዎችዎ በዚህ መሳሪያ ላይ ይቀመጣሉ። በ«ጠይቅ» የሚላኩት ጥያቄና እስከ 6 የቅርብ የውይይት መልዕክቶች መልስ ለማዘጋጀት ወደ የተዋቀረው AI አገልግሎት (Gemini ወይም Groq) ይላካሉ። የአገልግሎቱን የግላዊነት ደንቦች ያንብቡ፤ ስሞችን ወይም ቦታዎችን አያካትቱ።',
    exitHistory: 'Quick Exit የአሁኑን የአሳሽ ታሪክ ግቤት ይተካል፤ ከዚያ በፊት የተመዘገቡ ገጾችን ወይም ወደ አገልግሎት የተላከ መረጃን ማጥፋት አይችልም።',
    privateTab: 'ምክር፦ ለተጨማሪ ግላዊነት የግል (private) ትር ይጠቀሙ። በዚህ መሳሪያ ላይ በአሳሹ የሚቀመጠውን እንቅስቃሴ ሊቀንስ ይችላል፤ ነገር ግን ከድረ-ገጾች፣ ከኢንተርኔት አቅራቢዎች ወይም መሳሪያውን ከሚቆጣጠር ሰው እንቅስቃሴን አይሰውርም።',
  },
};

const SPEEDS = [0.8, 1, 1.2] as const;

function Row({ label, id, children }: { label: string; id: string; children: ReactNode }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-md p-lg">
      <span id={id} className="text-title-md text-on-surface">{label}</span>
      {children}
    </div>
  );
}

function Segmented<T extends string | number>({ labelledBy, value, options, onChange }: { labelledBy: string; value: T; options: { value: T; label: string; lang?: Lang; mono?: boolean }[]; onChange: (v: T) => void }) {
  return (
    <div role="group" aria-labelledby={labelledBy} className="relative flex items-center gap-xs rounded-md border border-outline-variant bg-surface-container-low p-xs">
      <SlideThumb index={Math.max(0, options.findIndex((o) => o.value === value))} className="inset-y-xs rounded-sm bg-primary" />
      {options.map((o) => (
        <button
          key={String(o.value)}
          data-thumb-item
          type="button"
          lang={o.lang}
          aria-pressed={value === o.value}
          onClick={() => onChange(o.value)}
          className={`pressable relative min-h-[40px] min-w-[56px] rounded-sm px-md ${o.mono ? 'font-mono text-mono-sm tabular-nums' : 'text-label-md'} ${
            value === o.value ? 'text-on-primary' : 'text-on-surface hover:bg-surface-container/60'
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function Settings() {
  const c = useCopy(copy);
  const { state, update, clearAll } = useStore();
  const { setLang } = useLang();
  const [confirming, setConfirming] = useState(false);
  const [cleared, setCleared] = useState(false);
  // After the confirm panel has been opened once, the button fades back in when it returns.
  const [touched, setTouched] = useState(false);
  usePageTitle(c.title);

  const quizValues = Object.values(state.quizzes);
  const correct = quizValues.reduce((a, q) => a + q.correct, 0);
  const total = quizValues.reduce((a, q) => a + q.total, 0);
  const quizPct = total ? `${Math.round((correct / total) * 100)}%` : '—';

  const badges: { icon: IconName; name: string; hint: string; earned: boolean; tone: string }[] = [
    { icon: 'eco', name: c.badgeListener, hint: c.badgeListenerHint, earned: state.completed.length > 0, tone: 'text-primary' },
    { icon: 'verified', name: c.badgeExplorer, hint: c.badgeExplorerHint(MYTHS.length), earned: state.factsSeen.length >= MYTHS.length, tone: 'text-secondary' },
  ];
  const earnedCount = badges.filter((b) => b.earned).length;

  const stats = [
    { value: `${state.completed.length}/${TOPICS.length}`, label: c.lessons, tile: 'bg-primary-container text-on-primary-container' },
    { value: quizPct, label: c.quiz, tile: 'bg-tertiary-container text-on-tertiary-container' },
    { value: String(earnedCount), label: c.badges, tile: 'bg-secondary-container text-on-secondary-container' },
  ];

  return (
    <>
      <TopBar start={<BackLink to="/" label={c.back} />} end={<LangSwitch />} />
      <Page>
        <PageHeader title={c.title} lead={c.privacy} />
        <aside className="mb-lg rounded-md border border-outline-variant bg-surface-container-low p-md text-body-sm text-on-surface-variant">
          <p>{c.exitHistory}</p>
          <p className="mt-sm">{c.privateTab}</p>
        </aside>
        <div className="grid gap-lg lg:grid-cols-2 lg:items-start lg:gap-xl">
          <section aria-labelledby="dash" className="flex flex-col gap-md rounded-lg border border-outline-variant bg-surface-container-lowest p-lg md:p-xl">
            <h2 id="dash" className="text-title-md text-on-surface">{c.dash}</h2>
            <dl className="grid grid-cols-3 gap-sm">
              {stats.map((s) => (
                <div key={s.label} className={`flex flex-col-reverse gap-xs rounded-md p-md ${s.tile}`}>
                  <dt className="text-label-md">{s.label}</dt>
                  <dd key={s.value} className={`text-headline-md tabular-nums ${cleared ? 'animate-value-in' : ''}`}>{s.value}</dd>
                </div>
              ))}
            </dl>
            <ul className="flex flex-col gap-sm pt-xs">
              {badges.map((b) => (
                <li key={b.name} className={`flex items-center gap-md rounded-md border border-outline-variant p-md ${b.earned ? 'bg-surface-container-low' : 'border-dashed bg-surface-container-lowest'}`}>
                  <span className={`inline-flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-full ${b.earned ? 'bg-surface-container-lowest' : 'bg-surface-container-low opacity-60'}`}>
                    <Icon name={b.icon} size={20} filled={b.earned} className={b.earned ? b.tone : 'text-on-surface-variant'} />
                  </span>
                  <span className="flex min-w-0 flex-1 flex-col">
                    <span className="text-label-lg text-on-surface">{b.name}</span>
                    <span className="text-body-sm text-on-surface-variant">{b.hint}</span>
                  </span>
                  <span key={String(b.earned)} className={`${cleared ? 'animate-value-in' : ''} shrink-0 rounded-full px-sm py-xs text-label-sm ${b.earned ? 'bg-primary-container text-on-primary-container' : 'text-on-surface-variant'}`}>
                    {b.earned ? c.earned : c.notYet}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <div className="flex flex-col gap-lg">
            <section aria-label={c.prefs} className="divide-y divide-outline-variant rounded-lg border border-outline-variant bg-surface-container-lowest">
              <Row label={c.lang} id="pref-lang">
                <Segmented<Lang>
                  labelledBy="pref-lang"
                  value={state.lang}
                  onChange={setLang}
                  options={[{ value: 'en', label: 'English', lang: 'en' }, { value: 'am', label: 'አማርኛ', lang: 'am' }]}
                />
              </Row>
              <Row label={c.text} id="pref-text">
                <Segmented
                  labelledBy="pref-text"
                  value={state.textSize}
                  onChange={(textSize) => update({ textSize })}
                  options={[{ value: 'normal', label: c.normal }, { value: 'large', label: c.large }]}
                />
              </Row>
              <Row label={c.speed} id="pref-speed">
                <Segmented
                  labelledBy="pref-speed"
                  value={state.speed}
                  onChange={(speed) => update({ speed })}
                  options={SPEEDS.map((s) => ({ value: s, label: `${s.toFixed(1)}x`, mono: true }))}
                />
              </Row>
              <Row label={c.contrast} id="pref-contrast">
                <button
                  type="button"
                  role="switch"
                  aria-checked={state.highContrast}
                  aria-labelledby="pref-contrast"
                  onClick={() => update({ highContrast: !state.highContrast })}
                  className={`pressable relative inline-flex h-[40px] w-[76px] items-center rounded-full border p-xs ${
                    state.highContrast ? 'border-primary bg-primary' : 'border-outline bg-surface-container-high'
                  }`}
                >
                  <span className="sr-only">{state.highContrast ? c.on : c.off}</span>
                  <span
                    aria-hidden="true"
                    className={`inline-flex h-[30px] w-[30px] items-center justify-center rounded-full bg-surface-container-lowest transition-transform duration-state-change ease-state-change ${state.highContrast ? 'translate-x-[36px]' : ''}`}
                  >
                    {/* The tick arrives just after the knob does, and leaves at once. */}
                    <span
                      className="inline-flex"
                      style={{
                        opacity: state.highContrast ? 1 : 0,
                        transform: state.highContrast ? 'none' : 'scale(0.6)',
                        transition: `opacity 150ms var(--ease-out) ${state.highContrast ? '60ms' : '0ms'}, transform 150ms var(--ease-out) ${state.highContrast ? '60ms' : '0ms'}`,
                      }}
                    >
                      <Icon name="check" size={18} className="text-primary" />
                    </span>
                  </span>
                </button>
              </Row>
            </section>

            <AnimatedHeight className="flex flex-col gap-lg">
            {confirming ? (
              <div className="animate-fade-in flex flex-col gap-md rounded-lg border border-secondary bg-secondary-container p-lg text-on-secondary-container" role="alertdialog" aria-labelledby="confirm-text">
                <p id="confirm-text" className="text-body-md">{c.confirm}</p>
                <div className="flex flex-wrap gap-sm">
                  <button
                    type="button"
                    autoFocus
                    onClick={() => {
                      clearAll();
                      setConfirming(false);
                      setCleared(true);
                    }}
                    className="pressable inline-flex min-h-[48px] items-center gap-sm rounded-md bg-secondary px-lg text-label-lg text-on-secondary hover:bg-on-secondary-container"
                  >
                    <Icon name="delete" size={20} />
                    {c.yes}
                  </button>
                  <button type="button" onClick={() => setConfirming(false)} className={btn.quiet}>
                    {c.cancel}
                  </button>
                </div>
              </div>
            ) : (
              <button type="button" onClick={() => { setCleared(false); setTouched(true); setConfirming(true); }} className={`${btn.soft} ${touched ? 'animate-fade-in' : ''}`}>
                <Icon name="delete" size={20} />
                {c.clear}
              </button>
            )}
            {cleared && (
              <p className="animate-fade-in text-center text-body-sm text-primary" role="status">{c.cleared}</p>
            )}
            </AnimatedHeight>
          </div>
        </div>
      </Page>
    </>
  );
}
