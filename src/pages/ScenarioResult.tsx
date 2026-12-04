import { useRef } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Icon, type IconName } from '../components/Icon';
import { BackLink, LangSwitch, Page, SlideThumb, TopBar, btn } from '../components/ui';
import { useCopy, useStore } from '../store';
import { usePageTitle } from '../usePageTitle';

type Outcome = { title: string; body: string; why: string; takeaway: string };

const outcomes: Record<'en' | 'am', Outcome[]> = {
  en: [
    {
      title: 'Listening opens a safe door',
      body: 'When you ask Tigist how she feels without judging her, she realizes she does not have to hide her worry. Feeling heard helps her see that checking her phone is about control, not love.',
      why: 'Why this matters: People facing controlling behavior often feel pressured at home. Giving your friend space to name her own feelings builds trust for whatever step she chooses next.',
      takeaway: "Control over someone's phone or family visits is never a sign of love—it is an early sign of harm.",
    },
    {
      title: 'Wanting to protect her comes from care',
      body: 'It is natural to want a friend to leave an unhealthy situation right away. However, telling her what she must do can make her feel overwhelmed or pull back from sharing with you.',
      why: 'Why this matters: Leaving or setting boundaries takes safety planning and readiness. Staying patient and letting her lead keeps the door open for when she is ready.',
      takeaway: 'Support means standing beside a friend at her pace, not making decisions for her.',
    },
    {
      title: 'Sharing the load with a trusted ally',
      body: 'Offering to walk with Tigist to speak with her sister or a trained counselor reminds her she is not alone—while keeping her privacy respected.',
      why: 'Why this matters: Isolation is how controlling behavior grows. Connecting her with a trusted, confidential person strengthens her safety net.',
      takeaway: 'Confidential support from a trusted person or counselor helps turn worry into safe options.',
    },
  ],
  am: [
    {
      title: 'ማዳመጥ ደህንነቱ የተጠበቀ በር ይከፍታል',
      body: 'ትግስትን ሳይፈርዱባት ስሜቷን ሲጠይቋት ጭንቀቷን መደበቅ እንደሌለባት ትገነዘባለች። መደመጧ ስልክ መፈተሽ ፍቅር ሳይሆን ቁጥጥር መሆኑን እንድታይ ይረዳታል።',
      why: 'ለምን ያስፈልጋል፡ በጓደኛዎ ላይ ጫና ሲኖር ስሜቷን በነፃነት እንድትገልጽ ቦታ መስጠት መተማመንን ይገነባል።',
      takeaway: 'የሌላ ሰውን ስልክ ወይም የቤተሰብ ጉብኝት መቆጣጠር ፍቅር ሳይሆን የጉዳት ምልክት ነው።',
    },
    {
      title: 'እሷን ለመጠበቅ መፈለግ ከእንክብካቤ ነው',
      body: 'ጓደኛዎ ጤናማ ካልሆነ ሁኔታ በፍጥነት እንድትወጣ መፈለግ ተፈጥሯዊ ነው። ነገር ግን ምን ማድረግ እንዳለባት ማዘዝ እንድትሸሽ ሊያደርጋት ይችላል።',
      why: 'ለምን ያስፈልጋል፡ በትዕግስት ከጎኗ መቆም ዝግጁ ስትሆን እንድትመለስ በሩን ክፍት ያደርገዋል።',
      takeaway: 'ድጋፍ ማለት በጓደኛዎ ፍጥነት አብሮ መቆም እንጂ ለእሷ መወሰን አይደለም።',
    },
    {
      title: 'ከታመነ ሰው ጋር መጋራት',
      body: 'ትግስት ከእህቷ ወይም ከባለሙያ አማካሪ ጋር እንድትነጋገር አብረዋት መሄድ ብቻዋን እንዳልሆነች ያስታውሳታል።',
      why: 'ለምን ያስፈልጋል፡ ከታመነ ሰው ጋር መገናኘት የደህንነት አማራጮችን ያሰፋል።',
      takeaway: 'ሚስጥራዊ ድጋፍ ጭንቀትን ወደ አስተማማኝ አማራጮች ይቀይራል።',
    },
  ],
};

const copy = {
  en: {
    back: 'Back to story',
    explore: 'Explore each response',
    tabs: ['Listen', 'Urge leaving', 'Trusted ally'],
    takeaway: 'Key takeaway',
    lesson: 'Read matching lesson: Supporting others',
    friend: 'How to help a friend',
  },
  am: {
    back: 'ወደ ታሪኩ ተመለስ',
    explore: 'እያንዳንዱን ምላሽ ይመልከቱ',
    tabs: ['ማዳመጥ', 'መውጣትን መምከር', 'የታመነ ሰው'],
    takeaway: 'ዋና መልዕክት',
    lesson: 'ተዛማጅ ትምህርት ያንብቡ፡ ሌሎችን መርዳት',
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
  const { state } = useStore();
  const [params, setParams] = useSearchParams();
  const raw = Number(params.get('choice'));
  const active = Number.isInteger(raw) && raw >= 0 && raw < 3 ? raw : 0;
  const o = outcomes[state.lang][active];
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  usePageTitle(o.title);

  const select = (i: number) => setParams({ choice: String(i) }, { replace: true });
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const next = (active + (e.key === 'ArrowRight' ? 1 : 2)) % 3;
    select(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <>
      <TopBar start={<BackLink to="/scenarios" label={c.back} />} end={<LangSwitch />} />
      <Page width="reading">
        <div className="flex flex-col gap-lg pt-lg md:pt-2xl">
          <div className="flex flex-col gap-sm">
            <p className="text-label-md text-secondary" id="explore-label">{c.explore}</p>
            <div role="tablist" aria-labelledby="explore-label" className="relative grid grid-cols-3 gap-xs rounded-md border border-outline-variant bg-surface-container-lowest p-xs" onKeyDown={onKey}>
              <SlideThumb index={active} className="inset-y-xs rounded-sm border border-primary bg-primary-container" />
              {c.tabs.map((label, i) => (
                <button
                  key={i}
                  ref={(el) => (tabRefs.current[i] = el)}
                  type="button"
                  role="tab"
                  data-thumb-item
                  id={`tab-${i}`}
                  aria-selected={active === i}
                  aria-controls="outcome-panel"
                  tabIndex={active === i ? 0 : -1}
                  onClick={() => select(i)}
                  className={`pressable relative min-h-[44px] rounded-sm px-sm text-label-md ${
                    active === i ? 'text-on-primary-container' : 'text-on-surface hover:bg-surface-container-low'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <article
            key={`${active}-${state.lang}`}
            id="outcome-panel"
            role="tabpanel"
            aria-labelledby={`tab-${active}`}
            className="animate-fade-in flex flex-col gap-md rounded-lg border border-outline-variant bg-surface-container-lowest p-lg md:p-xl"
          >
            <div className="flex items-center gap-md">
              <span className={`inline-flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-full ${tabIcon[active].tile}`}>
                <Icon name={tabIcon[active].icon} size={22} filled />
              </span>
              <h1 className="text-balance text-title-lg text-on-surface md:text-headline-md">{o.title}</h1>
            </div>
            <p className="text-pretty text-body-lg text-on-surface">{o.body}</p>
            <p className="text-pretty text-body-md text-on-surface-variant">{o.why}</p>
          </article>

          <section key={`t-${active}-${state.lang}`} className="animate-surface-enter flex flex-col gap-xs rounded-lg border border-outline-variant bg-tertiary-container p-lg md:p-xl">
            <h2 className="text-label-md text-on-tertiary-container">{c.takeaway}</h2>
            <p className="text-pretty text-title-md text-on-tertiary-container">{o.takeaway}</p>
          </section>

          <div className="flex flex-col gap-sm sm:flex-row">
            <Link to="/learn/supporting-others" className={`${btn.primary} justify-between sm:flex-1`}>
              <span>{c.lesson}</span>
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
