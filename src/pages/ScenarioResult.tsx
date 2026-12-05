import { useRef, type KeyboardEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Icon, type IconName } from '../components/Icon';
import { BackLink, LangSwitch, Page, SlideThumb, TopBar, btn } from '../components/ui';
import { getTopic } from '../data/content';
import { SCENARIOS } from '../data/scenarios';
import { useCopy, useStore, useT } from '../store';
import { usePageTitle } from '../usePageTitle';

const copy = {
  en: {
    back: 'Back to scenario',
    explore: 'Explore each response',
    takeaway: 'Key takeaway',
    lesson: (topic: string) => `Read lesson: ${topic}`,
    friend: 'How to help a friend',
  },
  am: {
    back: 'ወደ ሁኔታው ተመለስ',
    explore: 'እያንዳንዱን ምላሽ ይመልከቱ',
    takeaway: 'ዋና መልዕክት',
    lesson: (topic: string) => `ተዛማጅ ትምህርት ያንብቡ፡ ${topic}`,
    friend: 'ጓደኛን እንዴት መርዳት ይቻላል',
  },
};

const tabIcon: { icon: IconName; tile: string }[] = [
  { icon: 'favorite', tile: 'bg-primary-container text-on-primary-container' },
  { icon: 'volunteer_activism', tile: 'bg-secondary-container text-on-secondary-container' },
  { icon: 'diversity_3', tile: 'bg-tertiary-container text-on-tertiary-container' },
];

export function ScenarioResult() {
  const c = useCopy(copy);
  const tr = useT();
  const { state } = useStore();
  const [params, setParams] = useSearchParams();
  const scenario = SCENARIOS.find((item) => item.id === params.get('s')) ?? SCENARIOS[0];
  const raw = Number(params.get('choice'));
  const active = Number.isInteger(raw) && raw >= 0 && raw < scenario.choices.length ? raw : 0;
  const choice = scenario.choices[active];
  const result = choice.result;
  const lessonTopic = getTopic(result.lessonId);
  const lessonLabel = c.lesson(lessonTopic ? tr(lessonTopic.title) : result.lessonId);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  usePageTitle(tr(result.title));

  const select = (index: number) => setParams({ s: scenario.id, choice: String(index) }, { replace: true });
  const onKey = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    const next = (active + (event.key === 'ArrowRight' ? 1 : scenario.choices.length - 1)) % scenario.choices.length;
    select(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <>
      <TopBar
        start={<BackLink to={`/scenarios?s=${encodeURIComponent(scenario.id)}`} label={c.back} />}
        end={<LangSwitch />}
      />
      <Page width="reading">
        <div className="flex flex-col gap-lg pt-lg md:pt-2xl">
          <div className="flex flex-col gap-sm">
            <p className="text-label-md text-secondary" id="explore-label">{c.explore}: {tr(scenario.title)}</p>
            <div
              role="tablist"
              aria-labelledby="explore-label"
              className="relative grid grid-cols-3 gap-xs rounded-md border border-outline-variant bg-surface-container-lowest p-xs"
              onKeyDown={onKey}
            >
              <SlideThumb index={active} className="inset-y-xs rounded-sm border border-primary bg-primary-container" />
              {scenario.choices.map((item, index) => (
                <button
                  key={`${scenario.id}-${index}`}
                  ref={(element) => (tabRefs.current[index] = element)}
                  type="button"
                  role="tab"
                  data-thumb-item
                  id={`tab-${index}`}
                  aria-selected={active === index}
                  aria-controls="outcome-panel"
                  tabIndex={active === index ? 0 : -1}
                  onClick={() => select(index)}
                  className={`pressable relative min-h-[44px] rounded-sm px-sm text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                    active === index ? 'text-on-primary-container' : 'text-on-surface hover:bg-surface-container-low'
                  }`}
                >
                  {tr(item.tabLabel)}
                </button>
              ))}
            </div>
          </div>

          <article
            key={`${scenario.id}-${active}-${state.lang}`}
            id="outcome-panel"
            role="tabpanel"
            aria-labelledby={`tab-${active}`}
            className="animate-fade-in flex flex-col gap-md rounded-lg border border-outline-variant bg-surface-container-lowest p-lg md:p-xl"
          >
            <div className="flex items-center gap-md">
              <span className={`inline-flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-full ${tabIcon[active % tabIcon.length].tile}`}>
                <Icon name={tabIcon[active % tabIcon.length].icon} size={22} filled />
              </span>
              <h1 className="text-balance text-title-lg text-on-surface md:text-headline-md">{tr(result.title)}</h1>
            </div>
            <p className="text-pretty text-body-lg text-on-surface">{tr(result.body)}</p>
            <p className="text-pretty text-body-md text-on-surface-variant">{tr(result.why)}</p>
          </article>

          <section key={`t-${scenario.id}-${active}-${state.lang}`} className="animate-surface-enter flex flex-col gap-xs rounded-lg border border-outline-variant bg-tertiary-container p-lg md:p-xl">
            <h2 className="text-label-md text-on-tertiary-container">{c.takeaway}</h2>
            <p className="text-pretty text-title-md text-on-tertiary-container">{tr(result.takeaway)}</p>
          </section>

          <div className="flex flex-col gap-sm sm:flex-row">
            <Link to={`/learn/${encodeURIComponent(result.lessonId)}`} className={`${btn.primary} justify-between sm:flex-1`}>
              <span>{lessonLabel}</span>
              <Icon name="menu_book" size={20} />
            </Link>
            <Link to="/help-a-friend" className={`${btn.quiet} justify-between sm:flex-1`}>
              <span>{c.friend}</span>
              <Icon name="diversity_3" size={20} />
            </Link>
          </div>
        </div>
      </Page>
    </>
  );
}
