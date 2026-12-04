import { Link } from 'react-router-dom';
import { Icon } from '../components/Icon';
import { BackLink, LangSwitch, Page, PageHeader, TibebBanner, TopBar } from '../components/ui';
import { useCopy } from '../store';
import { usePageTitle } from '../usePageTitle';

export const scenarioCopy = {
  en: {
    back: 'Home',
    meta: 'Real-life scenario · Practice with zero judgment',
    title: 'What would you do?',
    storyTitle: "Tigist's quiet worry",
    storyBody:
      'Over coffee, your close friend Tigist mentions that her partner checks her phone every evening and gets upset when she visits her sister without asking first.',
    storyPrompt: 'She looks tired and asks quietly, "Maybe he just cares a lot?" How do you respond?',
    choicesLbl: 'Choose what feels right to explore:',
    choices: ['Listen gently and ask how she feels about it', 'Tell her directly that she must leave him today', 'Talk with a trusted sister or counselor'],
  },
  am: {
    back: 'መነሻ',
    meta: 'እውነተኛ ታሪክ · ያለ ፍርድ ይለማመዱ',
    title: 'እርስዎ ቢሆኑ ምን ያደርጋሉ?',
    storyTitle: 'የትግስት ጭንቀት',
    storyBody: 'ቡና እየጠጣችሁ የቅርብ ጓደኛዎ ትግስት፣ አጋሯ ሁልጊዜ ማታ ስልኳን እንደሚፈትሽ እና ሳታስፈቅድ እህቷን ስትጠይቅ እንደሚቆጣ ትነግርዎታለች።',
    storyPrompt: 'በድካም "ምናልባት በጣም ስለሚወደኝ ይሆን?" ብላ ትጠይቃለች። ምን መልስ ይሰጣሉ?',
    choicesLbl: 'ለማየት አንዱን ይምረጡ፡',
    choices: ['በእርጋታ አዳምጣትና ስሜቷን ጠይቃት', 'ዛሬውኑ መተው እንዳለባት በቀጥታ ንገራት', 'ከታመነ እህት ወይም አማካሪ ጋር መነጋገር'],
  },
};

const choiceTone = [
  { hover: 'hover:bg-primary-container hover:border-primary', icon: 'text-primary' },
  { hover: 'hover:bg-secondary-container hover:border-secondary', icon: 'text-secondary' },
  { hover: 'hover:bg-tertiary-container hover:border-tertiary', icon: 'text-tertiary' },
];

export function Scenarios() {
  const c = useCopy(scenarioCopy);
  usePageTitle(c.title);

  return (
    <>
      <TopBar start={<BackLink to="/" label={c.back} />} end={<LangSwitch />} />
      <Page>
        <PageHeader title={c.title} meta={c.meta} />
        <div className="grid gap-lg lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-start lg:gap-xl">
          <article className="flex flex-col overflow-hidden rounded-lg border border-outline-variant bg-surface-container-lowest">
            <TibebBanner palette="ochre" className="h-44 border-b border-outline-variant" />
            <div className="flex flex-col gap-md p-lg md:p-xl">
              <h2 className="text-title-lg text-on-surface">{c.storyTitle}</h2>
              <p className="text-pretty text-body-lg text-on-surface">{c.storyBody}</p>
              <p className="text-pretty text-body-md text-on-surface-variant">{c.storyPrompt}</p>
            </div>
          </article>

          <section aria-labelledby="choices-label" className="flex flex-col gap-sm lg:sticky lg:top-[140px]">
            <h2 id="choices-label" className="text-label-md text-on-surface-variant">{c.choicesLbl}</h2>
            {c.choices.map((label, i) => (
              <Link
                key={i}
                to={`/scenarios/result?choice=${i}`}
                className={`pressable group flex min-h-[56px] items-center justify-between gap-md rounded-md border border-outline-variant bg-surface-container-lowest px-lg py-md text-on-surface ${choiceTone[i].hover}`}
              >
                <span className="text-body-md">{label}</span>
                <Icon name="arrow_forward" className={`${choiceTone[i].icon} transition-transform duration-state-change group-hover:translate-x-0.5`} />
              </Link>
            ))}
          </section>
        </div>
      </Page>
    </>
  );
}
