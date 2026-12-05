
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '../components/Icon';
import { ActionCard, LangSwitch, Page, PageHeader, TibebBanner, TopBar, btn } from '../components/ui';
import { FEATURED_TOPIC, TOPICS, getTopic } from '../data/content';
import { useCopy, useStore, useT } from '../store';
import { usePageTitle } from '../usePageTitle';

const copy = {
  en: {
    progress: (n: number, total: number) => `${n} of ${total} topics`,
    settings: 'Settings and progress',
    greeting: 'Selam. You are welcome here.',
    greetingNew: 'Selam. You are welcome here.',
    subtitle: "We don't ask for your name or save your chats.",
    continueLbl: 'Continue learning',
    startLbl: 'Start learning',
    metaReady: (m: number) => `${m} min · Audio ready`,
    metaDone: 'Completed · Review anytime',
    todayBadge: "Today's lesson",
    todayTitle: 'Listening with dignity at home',
    todayBody: 'How open conversation, shared decisions, and kindness build safety for everyone in the household.',
    readListen: 'Read or listen',
    checkinTitle: 'Check in with yourself',
    checkinDesc: 'Private reflection on how your relationships feel',
    scenarioTitle: 'Explore real-life scenarios',
    scenarioDesc: 'Explore different situations, choose how to respond, and discover what each response can teach us.',
    friendTitle: 'Help a friend',
    friendDesc: 'How to listen safely and share trusted support',
    firstRunHistory: 'Quick Exit replaces the current browser-history entry; it cannot erase earlier history or information already sent to a service.',
    firstRunPrivateTab: 'Tip: Use a private tab for extra privacy. It may reduce what is saved in this browser on this device, but it does not hide activity from websites, network providers, or anyone monitoring the device.',
    title: 'Home',
  },
  am: {
    progress: (n: number, total: number) => `${n} ከ ${total} ርዕሶች`,
    settings: 'ቅንብሮችና እድገት',
    greeting: 'ሰላም። እዚህ እንኳን ደህና መጡ።',
    greetingNew: 'ሰላም። እዚህ እንኳን ደህና መጡ።',
    subtitle: 'ስምዎን አንጠይቅም፤ ውይይቶችዎንም አናስቀምጥም።',
    continueLbl: 'ትምህርትዎን ይቀጥሉ',
    startLbl: 'መማር ይጀምሩ',
    metaReady: (m: number) => `${m} ደቂቃ · ድምጽ ዝግጁ ነው`,
    metaDone: 'ተጠናቋል · በማንኛውም ጊዜ ይከልሱ',
    todayBadge: 'የዛሬው ትምህርት',
    todayTitle: 'ቤት ውስጥ በክብር ማዳመጥ',
    todayBody: 'ግልጽ ውይይት፣ የጋራ ውሳኔ እና ደግነት በቤተሰብ ውስጥ ደህንነትን እንዴት እንደሚገነቡ።',
    readListen: 'ያንብቡ ወይም ያዳምጡ',
    checkinTitle: 'ራስዎን ይፈትሹ',
    checkinDesc: 'ግንኙነትዎ እንዴት እንደሚሰማ በሚስጥር ያስቡ',
    scenarioTitle: 'እውነተኛ ሁኔታዎችን ይመርምሩ',
    scenarioDesc: 'የተለያዩ ሁኔታዎችን ይመልከቱ፣ ምላሽ ይምረጡ፣ ከእያንዳንዱም ይማሩ።',
    friendTitle: 'ጓደኛን ይርዱ',
    friendDesc: 'በደህንነት እንዴት ማዳመጥ እና እገዛ ማካፈል እንደሚቻል',
    firstRunHistory: 'Quick Exit የአሁኑን የአሳሽ ታሪክ ግቤት ይተካል፤ ከዚያ በፊት የተመዘገቡ ገጾችን ወይም ወደ አገልግሎት የተላከ መረጃን ማጥፋት አይችልም።',
    firstRunPrivateTab: 'ምክር፦ ለተጨማሪ ግላዊነት የግል (private) ትር ይጠቀሙ። በዚህ መሳሪያ ላይ በአሳሹ የሚቀመጠውን እንቅስቃሴ ሊቀንስ ይችላል፤ ነገር ግን ከድረ-ገጾች፣ ከኢንተርኔት አቅራቢዎች ወይም መሳሪያውን ከሚቆጣጠር ሰው እንቅስቃሴን አይሰውርም።',
    title: 'መነሻ',
  },
};

export function Home() {
  const c = useCopy(copy);
  const tr = useT();
  const { state, update } = useStore();
  usePageTitle(c.title);

  // First visit on this device: cards arrive one after another, just this once.
  const [firstVisit] = useState(() => !state.homeIntroSeen);
  const [intro] = useState(() => !state.homeIntroSeen && window.matchMedia('(prefers-reduced-motion: no-preference)').matches);

  useEffect(() => {
    if (!state.homeIntroSeen) update({ homeIntroSeen: true });
  }, [state.homeIntroSeen, update]);

  const stagger = (i: number) =>
    intro ? { className: 'animate-stagger-in', style: { animationDelay: `${i * 50}ms` } } : { className: '', style: undefined };

  const done = state.completed.length;
  const pct = Math.round((done / TOPICS.length) * 100);
  const resume = getTopic(state.lastLesson ?? FEATURED_TOPIC) ?? getTopic(FEATURED_TOPIC)!;
  const resumeDone = state.completed.includes(resume.id);
  const returning = state.lastLesson !== null || done > 0;

  return (
    <>
      <TopBar
        start={
          <Link to="/settings" className="pressable -ml-sm inline-flex min-h-[44px] items-center gap-xs rounded-md px-sm hover:bg-surface-container">
            <Icon name="eco" size={18} className="text-primary" />
            <span className="text-label-md text-on-surface">{c.progress(done, TOPICS.length)}</span>
            <span className="font-mono text-mono-sm tabular-nums text-on-surface-variant">· {pct}%</span>
          </Link>
        }
        end={
          <>
            <LangSwitch />
            <Link
              to="/settings"
              aria-label={c.settings}
              className="pressable inline-flex h-[44px] w-[44px] items-center justify-center rounded-full border border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-surface-container md:hidden"
            >
              <Icon name="tune" size={20} />
            </Link>
          </>
        }
      />
      <Page noEnter={intro}>
        <div {...stagger(0)}>
          <PageHeader title={returning ? c.greeting : c.greetingNew} lead={c.subtitle} />
        </div>

        {firstVisit && (
          <aside className="mb-lg rounded-md border border-outline-variant bg-surface-container-low p-md text-body-sm text-on-surface-variant">
            <p>{c.firstRunHistory}</p>
            <p className="mt-sm">{c.firstRunPrivateTab}</p>
          </aside>
        )}

        <div className="grid gap-lg lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:items-start lg:gap-xl">
          <div className="flex flex-col gap-lg">
            {/* Continue learning */}
            <Link
              to={`/learn/${resume.id}`}
              style={stagger(1).style}
              className={`${stagger(1).className} pressable group flex items-center justify-between gap-md rounded-lg border border-outline-variant bg-primary-container p-lg hover:bg-[#C9E4D9]`}
            >
              <span className="flex flex-col gap-xs">
                <span className="text-label-md text-on-primary-container">{returning ? c.continueLbl : c.startLbl}</span>
                <span className="text-title-md text-on-primary-container">{tr(resume.title)}</span>
                <span className="text-body-sm text-on-primary-container">{resumeDone ? c.metaDone : c.metaReady(resume.minutes)}</span>
              </span>
              <span className="inline-flex h-[48px] w-[48px] shrink-0 items-center justify-center rounded-full bg-primary text-on-primary transition-transform duration-state-change group-hover:scale-105">
                <Icon name="play_arrow" size={24} filled />
              </span>
            </Link>

            {/* Today's lesson */}
            <article style={stagger(2).style} className={`${stagger(2).className} flex flex-col overflow-hidden rounded-lg border border-outline-variant bg-surface-container-lowest`}>
              <TibebBanner palette="clay" className="h-40 border-b border-outline-variant lg:h-48" />
              <div className="flex flex-col gap-sm p-lg md:p-xl">
                <div className="flex items-center justify-between gap-sm">
                  <span className="rounded-full bg-tertiary-container px-sm py-xs text-label-md text-on-tertiary-container">{c.todayBadge}</span>
                  <span className="font-mono text-mono-sm tabular-nums text-on-surface-variant">5 min</span>
                </div>
                <h2 className="text-title-lg text-on-surface">{c.todayTitle}</h2>
                <p className="text-pretty text-body-md text-on-surface-variant">{c.todayBody}</p>
                <div className="pt-xs">
                  <Link to={`/learn/${FEATURED_TOPIC}`} className={btn.primary}>
                    <Icon name="menu_book" size={20} />
                    {c.readListen}
                  </Link>
                </div>
              </div>
            </article>
          </div>

          <div className="flex flex-col gap-md">
            <div {...stagger(3)}>
              <ActionCard
                to="/check-in"
                icon="self_improvement"
                tileClass="bg-primary-container text-on-primary-container"
                title={c.checkinTitle}
                description={c.checkinDesc}
              />
            </div>

            {/* Explore the interactive scenario collection */}
            <div {...stagger(4)}>
              <ActionCard
                to="/scenarios"
                icon="forum"
                tileClass="bg-secondary-container text-on-secondary-container"
                title={c.scenarioTitle}
                description={c.scenarioDesc}
              />
            </div>

            <div {...stagger(5)}>
              <ActionCard
                to="/help-a-friend"
                icon="diversity_3"
                tileClass="bg-tertiary-container text-on-tertiary-container"
                title={c.friendTitle}
                description={c.friendDesc}
              />
            </div>
          </div>
        </div>
      </Page>
    </>
  );
}
