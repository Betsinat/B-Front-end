import { Link } from 'react-router-dom';
import { Icon } from '../components/Icon';
import { IconSwap, LangSwitch, Page, PageHeader, TibebBanner, TopBar } from '../components/ui';
import { TOPICS, toneClasses, type Topic } from '../data/content';
import { useCopy, useStore, useT } from '../store';
import { useSpeech } from '../speech';
import { usePageTitle } from '../usePageTitle';

const copy = {
  en: {
    strip: 'Topics & audio guides',
    title: 'Learn at your pace',
    subtitle: 'Short, clear lessons you can read or listen to anytime.',
    mythTitle: 'Myth vs Fact cards',
    mythDesc: 'Tap to flip common beliefs',
    explore: 'Explore',
    allTopics: `All topics (${TOPICS.length})`,
    read: (m: number) => `${m} min read`,
    soon: 'Coming soon',
    done: 'Completed',
    play: (t: string) => `Play audio for ${t}`,
    pause: (t: string) => `Pause audio for ${t}`,
    noVoice: 'Audio is not available in this language on this device',
    page: 'Learn',
    communityTitle: 'Community Learning Kit',
communityDesc: 'Discussion guides for schools, women’s groups, and health workers.',
communityExplore: 'Explore guides',
  },
  am: {
    strip: 'ርዕሶችና የድምጽ መመሪያዎች',
    title: 'በራስዎ ፍጥነት ይማሩ',
    subtitle: 'በማንኛውም ጊዜ ማንበብ ወይም ማዳመጥ የሚችሏቸው አጫጭር ትምህርቶች።',
    mythTitle: 'ተረት እና እውነት ካርዶች',
    mythDesc: 'የተለመዱ እምነቶችን ለመገልበጥ ይንኩ',
    explore: 'ይመልከቱ',
    allTopics: `ሁሉም ርዕሶች (${TOPICS.length})`,
    read: (m: number) => `${m} ደቂቃ ንባብ`,
    soon: 'በቅርቡ',
    done: 'ተጠናቋል',
    play: (t: string) => `${t} ድምጽ ያጫውቱ`,
    pause: (t: string) => `${t} ድምጽ ያቁሙ`,
    noVoice: 'በዚህ መሳሪያ ላይ በዚህ ቋንቋ ድምጽ የለም',
    page: 'ተማር',
    communityTitle: 'የማህበረሰብ የመማሪያ መመሪያ',
communityDesc: 'ለትምህርት ቤቶች፣ ለሴቶች ቡድኖች እና ለጤና ባለሙያዎች የውይይት መመሪያዎች።',
communityExplore: 'መመሪያዎችን ይመልከቱ',
  },
};

function TopicRow({ topic }: { topic: Topic }) {
  const c = useCopy(copy);
  const tr = useT();
  const { state } = useStore();
  const speech = useSpeech();
  const title = tr(topic.title);
  const tone = toneClasses[topic.tone];
  const trackId = `lesson:${topic.id}`;
  const isPlaying = speech.activeId === trackId && speech.playing;
  const canPlay = !!topic.lesson && speech.canSpeak(state.lang);
  const done = state.completed.includes(topic.id);

  return (
    <li className="flex items-center gap-md rounded-lg border border-outline-variant bg-surface-container-lowest p-md transition-colors duration-state-change hover:bg-surface-container-low">
      <Link to={`/learn/${topic.id}`} className="flex min-w-0 flex-1 items-center gap-md rounded-md">
        <span className={`inline-flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-md ${tone.chip}`}>
          <Icon name={topic.icon} size={22} />
        </span>
        <span className="flex min-w-0 flex-col gap-xs">
          <span className="text-title-md text-on-surface">{title}</span>
          <span className="flex flex-wrap items-center gap-x-sm text-body-sm tabular-nums text-on-surface-variant">
            {c.read(topic.minutes)}
            {!topic.lesson && <span className="text-label-sm text-secondary">· {c.soon}</span>}
            {done && (
              <span className="inline-flex items-center gap-xs text-label-sm text-primary">
                <Icon name="check_circle" size={14} filled /> {c.done}
              </span>
            )}
          </span>
        </span>
      </Link>
      {topic.lesson && (
        <button
          type="button"
          disabled={!canPlay}
          title={canPlay ? undefined : c.noVoice}
          onClick={() => {
            const l = topic.lesson!;
            speech.toggle({ id: trackId, lang: state.lang, text: [tr(l.title), ...l.paragraphs[state.lang]].join('. ') });
          }}
          aria-label={isPlaying ? c.pause(title) : c.play(title)}
          aria-pressed={isPlaying}
          className={`pressable inline-flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-full border border-outline-variant disabled:cursor-not-allowed disabled:opacity-40 ${
            isPlaying ? 'bg-primary text-on-primary' : 'bg-surface-container-low text-primary hover:bg-primary-container'
          }`}
        >
          <IconSwap on={isPlaying} off="play_arrow" onIcon="pause" size={22} filled />
        </button>
      )}
    </li>
  );
}

export function Learn() {
  const c = useCopy(copy);
  usePageTitle(c.page);

  return (
    <>
      <TopBar start={<span className="text-label-md text-secondary">{c.strip}</span>} end={<LangSwitch />} />
      <Page>
        <PageHeader title={c.title} lead={c.subtitle} />

        <div className="flex flex-col gap-xl">
          <article className="overflow-hidden rounded-lg border border-outline-variant bg-surface-container-lowest md:grid md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
            <TibebBanner palette="sage" className="h-32 border-b border-outline-variant md:h-full md:min-h-[140px] md:border-b-0 md:border-r" />
            <div className="flex items-center justify-between gap-md px-lg py-md md:px-xl md:py-lg">
              <div className="flex flex-col gap-xs">
                <h2 className="text-title-md text-on-surface">{c.mythTitle}</h2>
                <p className="text-body-sm text-on-surface-variant">{c.mythDesc}</p>
              </div>
              <Link
                to="/myths"
                className="pressable inline-flex min-h-[44px] shrink-0 items-center gap-xs rounded-md bg-tertiary-container px-lg py-sm text-label-lg text-on-tertiary-container hover:bg-[#F5DCA6]"
              >
                {c.explore}
                <Icon name="arrow_forward" size={18} />
              </Link>
            </div>
          </article>
          <article className="flex flex-col gap-md rounded-lg border border-outline-variant bg-surface-container-lowest p-lg sm:flex-row sm:items-center sm:justify-between">
  <div className="flex items-center gap-md">
    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-secondary-container text-on-secondary-container">
      <Icon name="groups" size={24} />
    </div>
    <div className="flex flex-col gap-xs">
      <h2 className="text-title-md text-on-surface">
        {c.communityTitle}
      </h2>
      <p className="text-body-sm text-on-surface-variant">
        {c.communityDesc}
      </p>
    </div>
  </div>

  <Link
    to="/community"
    className="pressable inline-flex min-h-[44px] shrink-0 items-center justify-center gap-xs rounded-md bg-secondary-container px-lg py-sm text-label-lg text-on-secondary-container"
  >
    {c.communityExplore}
    <Icon name="arrow_forward" size={18} />
  </Link>
</article>
          <section aria-labelledby="all-topics" className="flex flex-col gap-md">
            <h2 id="all-topics" className="text-title-md text-on-surface">{c.allTopics}</h2>
            <ul className="grid gap-sm lg:grid-cols-2 lg:gap-md">
              {TOPICS.map((t) => (
                <TopicRow key={t.id} topic={t} />
              ))}
            </ul>
          </section>
        </div>
      </Page>
    </>
  );
}
