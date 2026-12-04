import { Link } from 'react-router-dom';
import { Icon } from '../components/Icon';
import { BackLink, LangSwitch, Page, PageHeader, TibebBanner, TopBar, btn } from '../components/ui';
import { useCopy } from '../store';
import { usePageTitle } from '../usePageTitle';

const PHRASES = [
  { am: 'አንቺ ብቻሽን አይደለሽም። እኔ ከጎንሽ ነኝ።', en: 'You are not alone. I am right beside you.' },
  { am: 'ይህ ያንቺ ጥፋት አይደለም።', en: 'This is not your fault.' },
  { am: 'ዝግጁ ስትሆኚ አብረን እገዛ መጠየቅ እንችላለን።', en: 'Whenever you are ready, we can look for support together.' },
];

const copy = {
  en: {
    back: 'Home',
    title: 'How to help a friend',
    lead: 'Small, steady kindness helps a friend feel safe enough to talk.',
    signsTitle: 'Quiet warning signs',
    signs: [
      'Pulling away from family, neighbors, or iddir gatherings',
      'Seeming anxious when her partner calls or checks her phone',
      'Explaining away frequent bruises or sudden money limits',
    ],
    sayTitle: 'What to say',
    sayBody: 'Listen calmly, believe her, and remind her that she can choose her own timing.',
    dontTitle: 'What not to say',
    dontBody: 'Avoid asking "Why don\'t you just leave?" or blaming her. Keep her story private.',
    phrasesTitle: 'Ready-made sentences in Amharic',
    copy: 'Copy',
    copied: 'Copied',
    practice: 'Practice a real-life story',
    help: 'See verified help list',
  },
  am: {
    back: 'መነሻ',
    title: 'ጓደኛን እንዴት መርዳት ይቻላል',
    lead: 'ትንሽና የማያቋርጥ ደግነት ጓደኛዎ ለመናገር ደህንነት እንዲሰማት ይረዳል።',
    signsTitle: 'የሚታዩ ምልክቶች',
    signs: ['ከቤተሰብ፣ ከጎረቤት ወይም ከእድር መራቅ', 'አጋሯ ሲደውል ወይም ስልኳን ሲፈትሽ መጨነቅ', 'ተደጋጋሚ ጉዳትን ወይም የገንዘብ እገዳን መሸፈን'],
    sayTitle: 'ምን ማለት ይገባል',
    sayBody: 'በእርጋታ ያዳምጡ፣ ይመኗት፣ እና የራሷን ጊዜ መምረጥ እንደምትችል ያስታውሷት።',
    dontTitle: 'ምን አይበሉ',
    dontBody: '"ለምን ጥለሽው አትወጪም?" ከማለት ወይም ከመውቀስ ይቆጠቡ። ሚስጥሯን ይጠብቁ።',
    phrasesTitle: 'ዝግጁ የአማርኛ ዓረፍተ ነገሮች',
    copy: 'ቅዳ',
    copied: 'ተቀድቷል',
    practice: 'እውነተኛ ታሪክ ይለማመዱ',
    help: 'የተረጋገጡ የእገዛ አገልግሎቶችን ይመልከቱ',
  },
};

export function HelpAFriend() {
  const c = useCopy(copy);
  usePageTitle(c.title);

  return (
    <>
      <TopBar start={<BackLink to="/" label={c.back} />} end={<LangSwitch />} />
      <Page>
        <PageHeader title={c.title} lead={c.lead} />
        <div className="flex flex-col gap-lg md:gap-xl">
          <div className="overflow-hidden rounded-lg border border-outline-variant">
            <TibebBanner palette="ochre" className="h-36 md:h-44" />
          </div>

          <div className="grid gap-lg lg:grid-cols-2 lg:items-start lg:gap-xl">
            <div className="flex flex-col gap-lg">
              <section className="flex flex-col gap-sm rounded-lg border border-outline-variant bg-surface-container-lowest p-lg md:p-xl">
                <div className="flex items-center gap-sm">
                  <Icon name="visibility" size={22} className="text-secondary" />
                  <h2 className="text-title-md text-on-surface">{c.signsTitle}</h2>
                </div>
                <ul className="flex flex-col gap-sm text-body-md text-on-surface-variant">
                  {c.signs.map((s) => (
                    <li key={s} className="flex gap-sm">
                      <span className="mt-[11px] h-1.5 w-1.5 shrink-0 rotate-45 bg-tibeb-clay" aria-hidden="true" />
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <div className="grid gap-md sm:grid-cols-2">
                <section className="flex flex-col gap-sm rounded-lg border border-outline-variant bg-primary-container p-lg">
                  <div className="flex items-center gap-sm">
                    <Icon name="check_circle" size={22} className="text-on-primary-container" />
                    <h2 className="text-title-md text-on-primary-container">{c.sayTitle}</h2>
                  </div>
                  <p className="text-body-md text-on-primary-container">{c.sayBody}</p>
                </section>
                <section className="flex flex-col gap-sm rounded-lg border border-outline-variant bg-secondary-container p-lg">
                  <div className="flex items-center gap-sm">
                    <Icon name="do_not_disturb_on" size={22} className="text-on-secondary-container" />
                    <h2 className="text-title-md text-on-secondary-container">{c.dontTitle}</h2>
                  </div>
                  <p className="text-body-md text-on-secondary-container">{c.dontBody}</p>
                </section>
              </div>
            </div>

            <div className="flex flex-col gap-lg">
              <section className="flex flex-col gap-md rounded-lg border border-outline-variant bg-tertiary-container p-lg md:p-xl">
                <h2 className="text-title-md text-on-tertiary-container">{c.phrasesTitle}</h2>
                <ul className="flex flex-col gap-sm">
                  {PHRASES.map((p) => (
                    <Phrase key={p.am} am={p.am} en={p.en} />
                  ))}
                </ul>
              </section>
              <div className="flex flex-col gap-sm sm:flex-row lg:flex-col xl:flex-row">
                <Link to="/scenarios" className={`${btn.quiet} justify-between sm:flex-1`}>
                  <span>{c.practice}</span>
                  <Icon name="forum" size={20} className="text-secondary" />
                </Link>
                <Link to="/get-help" className={`${btn.primary} justify-between sm:flex-1`}>
                  <span>{c.help}</span>
                  <Icon name="support_agent" size={20} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </Page>
    </>
  );
}

function Phrase({ am, en }: { am: string; en: string }) {
  return (
    <li className="flex flex-col gap-xs rounded-md border border-outline-variant bg-surface-container-lowest p-md">
      <p lang="am" className="text-title-md text-on-surface">“{am}”</p>
      <span lang="en" className="text-body-sm text-on-surface-variant">{en}</span>
    </li>
  );
}
