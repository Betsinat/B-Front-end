import { Link, useSearchParams } from 'react-router-dom';
import { Icon } from '../components/Icon';
import { BackLink, LangSwitch, Page, PageHeader, TibebBanner, TopBar } from '../components/ui';
import { SCENARIOS } from '../data/scenarios';
import { useCopy, useStore, useT } from '../store';
import { usePageTitle } from '../usePageTitle';

const copy = {
  en: {
    back: 'Home',
    meta: 'Real-life scenario · Practice with zero judgment',
    title: 'What would you do?',
    chooseScenario: 'Choose a scenario',
    position: (current: number, total: number) => `Scenario ${current} of ${total}`,
    prompt: 'What would you do?',
    choicesLbl: 'Choose a response to explore:',
  },
  am: {
    back: 'መነሻ',
    meta: 'እውነተኛ ታሪክ · ያለ ፍርድ ይለማመዱ',
    title: 'እርስዎ ቢሆኑ ምን ያደርጋሉ?',
    chooseScenario: 'ሁኔታ ይምረጡ',
    position: (current: number, total: number) => `ሁኔታ ${current} ከ ${total}`,
    prompt: 'ምን ያደርጋሉ?',
    choicesLbl: 'ለማየት ምላሽ ይምረጡ፡',
  },
};

const choiceTone = [
  { hover: 'hover:bg-primary-container hover:border-primary', icon: 'text-primary' },
  { hover: 'hover:bg-secondary-container hover:border-secondary', icon: 'text-secondary' },
  { hover: 'hover:bg-tertiary-container hover:border-tertiary', icon: 'text-tertiary' },
];

export function Scenarios() {
  const c = useCopy(copy);
  const tr = useT();
  const { state } = useStore();
  const [params] = useSearchParams();
  const scenario = SCENARIOS.find((item) => item.id === params.get('s')) ?? SCENARIOS[0];
  const scenarioIndex = SCENARIOS.findIndex((item) => item.id === scenario.id);
  usePageTitle(c.title);

  return (
    <>
      <TopBar start={<BackLink to="/" label={c.back} />} end={<LangSwitch />} />
      <Page>
        <PageHeader title={c.title} meta={c.meta} />
        <section aria-label={c.chooseScenario} className="mb-lg flex flex-col gap-sm">
          <div className="flex items-center justify-between gap-md">
            <h2 className="text-label-md text-on-surface-variant">{c.chooseScenario}</h2>
            <p className="text-label-md text-secondary" aria-live="polite">
              {c.position(scenarioIndex + 1, SCENARIOS.length)}
            </p>
          </div>
          <nav className="flex flex-wrap gap-sm" aria-label={c.chooseScenario}>
            {SCENARIOS.map((item, index) => {
              const selected = item.id === scenario.id;
              return (
                <Link
                  key={item.id}
                  to={`/scenarios?s=${encodeURIComponent(item.id)}`}
                  aria-current={selected ? 'page' : undefined}
                  className={`pressable inline-flex min-h-[44px] items-center gap-sm rounded-md border px-md py-sm text-label-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                    selected
                      ? 'border-primary bg-primary-container text-on-primary-container'
                      : 'border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-surface-container-low'
                  }`}
                >
                  <span className="font-mono text-mono-sm">{index + 1}</span>
                  <span>{tr(item.title)}</span>
                </Link>
              );
            })}
          </nav>
        </section>

        <div className="grid gap-lg lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-start lg:gap-xl">
          <article className="flex flex-col overflow-hidden rounded-lg border border-outline-variant bg-surface-container-lowest">
            <TibebBanner palette="ochre" className="h-44 border-b border-outline-variant" />
            <div className="flex flex-col gap-md p-lg md:p-xl" key={`${scenario.id}-${state.lang}`}>
              <h2 className="text-title-lg text-on-surface">{tr(scenario.title)}</h2>
              <p className="text-pretty text-body-lg text-on-surface">{tr(scenario.setup)}</p>
              <p className="text-pretty text-body-md text-on-surface-variant">{tr(scenario.quote)}</p>
            </div>
          </article>

          <section aria-labelledby="choices-label" className="flex flex-col gap-sm lg:sticky lg:top-[134px]">
            <h2 id="choices-label" className="text-label-md text-on-surface-variant">{c.choicesLbl}</h2>
            {scenario.choices.map((choice, index) => (
              <Link
                key={`${scenario.id}-${index}`}
                to={`/scenarios/result?s=${encodeURIComponent(scenario.id)}&choice=${index}`}
                className={`pressable group flex min-h-[56px] items-center justify-between gap-md rounded-md border border-outline-variant bg-surface-container-lowest px-lg py-md text-on-surface ${choiceTone[index].hover}`}
              >
                <span className="text-body-md">{tr(choice.label)}</span>
                <Icon name="arrow_forward" className={`${choiceTone[index].icon} transition-transform duration-state-change group-hover:translate-x-0.5`} />
              </Link>
            ))}
          </section>
        </div>
      </Page>
    </>
  );
}
