import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '../components/Icon';
import { LangSwitch, Page, PageHeader, TopBar } from '../components/ui';
import { askSelam, MAX_MESSAGE_CHARS, type ChatErrorCode, type Turn } from '../chatApi';
import { useCopy, useStore, type Bilingual } from '../store';
import { usePageTitle } from '../usePageTitle';
import referrals from '../../shared/referrals.json';

const copy = {
  en: {
    clear: 'Clear this chat',
    title: 'Ask a question',
    meta: 'AI guide · Selam does not save chat history',
    privacyNotice: "Your question and up to six recent chat messages are sent to the configured AI provider (Gemini or Groq) to generate a reply. The provider's privacy terms apply. Please don't include names or places.",
    bot: 'Selam Guide',
    you: 'You',
    starters: 'Tap a question to ask:',
    placeholder: 'Type your question…',
    inputLabel: 'Your question',
    send: 'Send question',
    disclaimer: 'This is information, not legal advice.',
    typing: 'Selam Guide is writing',
    openHelp: 'Open verified help list',
    call: (n: string) => `Call ${n}`,
    callLabel: (name: string, n: string) => `Call ${name} on ${n}`,
  },
  am: {
    clear: 'ውይይቱን አጽዳ',
    title: 'ጥያቄ ይጠይቁ',
    meta: 'AI መመሪያ · ሰላም የውይይት ታሪክ አያስቀምጥም',
    privacyNotice: 'በ«ጠይቅ» የሚልኳቸው ጥያቄዎችና እስከ 6 የቅርብ የውይይት መልዕክቶች መልስ ለማዘጋጀት ወደ የተዋቀረው AI አገልግሎት (Gemini ወይም Groq) ይላካሉ። የአገልግሎቱ የግላዊነት ደንብ ይሠራል። እባክዎ ስሞችን ወይም ቦታዎችን አያካትቱ።',
    bot: 'ሰላም መመሪያ',
    you: 'እርስዎ',
    starters: 'ለመጠየቅ አንዱን ይንኩ፡',
    placeholder: 'ጥያቄዎን ይጻፉ…',
    inputLabel: 'ጥያቄዎ',
    send: 'ጥያቄውን ላክ',
    disclaimer: 'ይህ መረጃ እንጂ የህግ ምክር አይደለም።',
    typing: 'ሰላም መመሪያ እየጻፈ ነው',
    openHelp: 'የተረጋገጡ የእገዛ አገልግሎቶችን ይክፈቱ',
    call: (n: string) => `ይደውሉ ${n}`,
    callLabel: (name: string, n: string) => `${name} ላይ በ${n} ይደውሉ`,
  },
};

/** Shown when the guide can't answer. Always kind, never technical, and always points to human help. */
const ERRORS: Record<ChatErrorCode, Bilingual> = {
  rate_limited: {
    en: "You've asked a lot of questions in a short time. Please wait a minute and try again. The help list is always available.",
    am: 'በአጭር ጊዜ ብዙ ጥያቄዎችን ጠይቀዋል። እባክዎ ትንሽ ቆይተው እንደገና ይሞክሩ። የእገዛ ዝርዝሩ ሁልጊዜ ይገኛል።',
  },
  busy: {
    en: 'Many people are asking right now. Please try again in a moment. If you need someone now, the help list is below.',
    am: 'አሁን ብዙ ሰዎች እየጠየቁ ነው። እባክዎ ትንሽ ቆይተው እንደገና ይሞክሩ። አሁን ሰው ማነጋገር ከፈለጉ የእገዛ ዝርዝሩ ከታች አለ።',
  },
  unavailable: {
    en: "The guide can't answer right now. Please try again later. You can still reach confidential, free help from the list below.",
    am: 'መመሪያው አሁን መመለስ አልቻለም። እባክዎ ቆይተው ይሞክሩ። ከታች ካለው ዝርዝር ሚስጥራዊና ነፃ እገዛ ማግኘት ይችላሉ።',
  },
  disabled: {
    en: 'The guide is paused for now. You can still reach confidential, free help from the list below.',
    am: 'መመሪያው ለጊዜው ቆሟል። ከታች ካለው ዝርዝር ሚስጥራዊና ነፃ እገዛ ማግኘት ይችላሉ።',
  },
  offline: {
    en: "We couldn't connect. Please check your internet and try again. Phone help lines work without internet.",
    am: 'መገናኘት አልተቻለም። እባክዎ ኢንተርኔትዎን አረጋግጠው እንደገና ይሞክሩ። የስልክ የእገዛ መስመሮች ያለ ኢንተርኔት ይሰራሉ።',
  },
  timeout: {
    en: 'This is taking too long. Please try again. Phone help lines are always an option.',
    am: 'ይህ በጣም ዘገየ። እባክዎ እንደገና ይሞክሩ። የስልክ የእገዛ መስመሮች ሁልጊዜ አማራጭ ናቸው።',
  },
  too_large: {
    en: 'That question is too long. Please shorten it and try again.',
    am: 'ጥያቄው በጣም ረጅም ነው። እባክዎ አሳጥረው እንደገና ይሞክሩ።',
  },
  bad_request: {
    en: "Sorry, I couldn't read that question. Please try writing it another way.",
    am: 'ይቅርታ፣ ጥያቄውን ማንበብ አልቻልኩም። እባክዎ በሌላ መንገድ ይጻፉት።',
  },
  internal: {
    en: 'Something went wrong. Please try again. Confidential help is always available in the help list.',
    am: 'ችግር ተፈጥሯል። እባክዎ እንደገና ይሞክሩ። ሚስጥራዊ እገዛ በእገዛ ዝርዝሩ ውስጥ ሁልጊዜ ይገኛል።',
  },
};

type Service = { id: string; name: Bilingual; tag?: Bilingual; phone: string; categories: string[] };
const SERVICES = new Map((referrals.services as Service[]).map((s) => [s.id, s]));

type Msg = {
  id: number;
  role: 'bot' | 'user';
  text: Bilingual;
  helpLink?: boolean;
  /** crisis = safety message from the server; notice = we couldn't get an answer (not sent as history). */
  tone?: 'crisis' | 'notice';
  referralIds?: string[];
};

/** Same text in both languages: live replies come back in one language only. */
const both = (t: string): Bilingual => ({ en: t, am: t });

const WELCOME: Bilingual = {
  en: "Selam. Ask about relationships, your rights, or supporting a friend. Please don't include names or places.",
  am: 'ሰላም። ስለ ግንኙነት፣ ስለ መብትዎ ወይም ጓደኛን ስለ መርዳት ይጠይቁ። እባክዎ ስሞችን ወይም ቦታዎችን አያካትቱ።',
};

const STARTERS: { q: Bilingual; a: Bilingual; helpLink?: boolean }[] = [
  {
    q: { en: 'What does Ethiopian law say about marriage consent?', am: 'የኢትዮጵያ ህግ ስለ ጋብቻ ፈቃድ ምን ይላል?' },
    a: {
      en: 'Under the Ethiopian Revised Family Code, marriage requires the free and full consent of both partners, and both must be at least 18 years old.',
      am: 'በተሻሻለው የኢትዮጵያ የቤተሰብ ህግ መሠረት ጋብቻ የሁለቱም ወገኖች ነፃና ሙሉ ፈቃድ እና ቢያንስ የ18 ዓመት ዕድሜ ይጠይቃል።',
    },
  },
  {
    q: { en: 'How do I help a friend without putting her in danger?', am: 'ጓደኛዬን አደጋ ላይ ሳልጥላት እንዴት ልርዳት?' },
    a: {
      en: 'Start by listening privately without judging. Let her choose what feels safe, and avoid confronting her partner directly.',
      am: 'በመጀመሪያ ያለ ፍርድ በሚስጥር ያዳምጡ። ለእሷ ደህንነቱ የተጠበቀውን እርምጃ እንድትመርጥ ይፍቀዱላት።',
    },
  },
  {
    q: { en: 'Where can I speak to someone confidentially?', am: 'በሚስጥር ከማን ጋር መነጋገር እችላለሁ?' },
    a: {
      en: 'You can reach confidential services like EWLA (free legal advice) or Marie Stopes Ethiopia (health and survivor support) in the Get Help tab. Nothing is reported without your choice.',
      am: 'በእገዛ ማግኛ ገጽ ላይ እንደ ኢውላ (ነፃ የህግ ምክር) እና ማሪ ስቶፕስ ኢትዮጵያ (የጤናና የድጋፍ አገልግሎት) ያሉ ሚስጥራዊ አገልግሎቶችን ማግኘት ይችላሉ።',
    },
    helpLink: true,
  },
];

const SEED: Msg[] = [{ id: 1, role: 'bot', text: WELCOME }];

export function Ask() {
  const c = useCopy(copy);
  const { state } = useStore();
  const [messages, setMessages] = useState<Msg[]>(SEED);
  const [draft, setDraft] = useState('');
  const [typing, setTyping] = useState(false);
  const nextId = useRef(10);
  const endRef = useRef<HTMLDivElement>(null);
  const timer = useRef<number>();
  const inflight = useRef<AbortController | null>(null);
  usePageTitle(c.title);

  useEffect(
    () => () => {
      window.clearTimeout(timer.current);
      inflight.current?.abort();
    },
    [],
  );
  useEffect(() => {
    if (messages.length > SEED.length || typing) endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, typing]);

  const ask = (question: Bilingual, answer: (typeof STARTERS)[number]) => {
    if (typing) return;
    setMessages((m) => [...m, { id: nextId.current++, role: 'user', text: question }]);
    setTyping(true);
    timer.current = window.setTimeout(() => {
      setMessages((m) => [...m, { id: nextId.current++, role: 'bot', text: answer.a, helpLink: answer.helpLink }]);
      setTyping(false);
    }, 900);
  };

  /** Earlier turns for context. Notices (errors) and the welcome line are not part of the conversation. */
  const historyFrom = (list: Msg[]): Turn[] =>
    list
      .filter((m) => m.id !== SEED[0].id && m.tone !== 'notice')
      .map((m) => ({ role: m.role === 'user' ? 'user' : 'assistant', text: m.text[state.lang] }));

  const send = async (e: React.FormEvent) => {
    e.preventDefault();
    const val = draft.trim();
    if (!val || typing || val.length > MAX_MESSAGE_CHARS) return;
    const history = historyFrom(messages);
    setDraft('');
    setMessages((m) => [...m, { id: nextId.current++, role: 'user', text: both(val) }]);
    setTyping(true);

    const ctrl = new AbortController();
    inflight.current = ctrl;
    const res = await askSelam({ message: val, lang: state.lang, history, signal: ctrl.signal });
    if (ctrl.signal.aborted) return; // chat was cleared or page left
    inflight.current = null;

    const reply: Msg = res.ok
      ? {
          id: nextId.current++,
          role: 'bot',
          text: both(res.reply),
          tone: res.kind === 'crisis' ? 'crisis' : undefined,
          referralIds: res.showReferrals ? res.referralIds.filter((id) => SERVICES.has(id)).slice(0, 3) : [],
          helpLink: res.showReferrals || res.kind !== 'answer',
        }
      : { id: nextId.current++, role: 'bot', text: ERRORS[res.error], tone: 'notice', helpLink: true };
    setMessages((m) => [...m, reply]);
    setTyping(false);
  };

  const clear = () => {
    window.clearTimeout(timer.current);
    inflight.current?.abort();
    inflight.current = null;
    setTyping(false);
    setMessages([{ id: nextId.current++, role: 'bot', text: WELCOME }]);
  };

  return (
    <>
      <TopBar
        start={<LangSwitch />}
        end={
          <button
            type="button"
            onClick={clear}
            className="pressable inline-flex min-h-[44px] items-center gap-xs rounded-md border border-outline-variant bg-surface-container-lowest px-md text-label-md text-secondary hover:bg-secondary-container"
          >
            <Icon name="delete_sweep" size={18} />
            {c.clear}
          </button>
        }
      />
      <Page width="medium" className="flex flex-1 flex-col !pb-0">
        <PageHeader title={c.title} meta={c.meta}>
          <p className="max-w-[65ch] text-body-sm text-on-surface-variant" role="note">{c.privacyNotice}</p>
        </PageHeader>

        <div className="flex flex-1 flex-col gap-lg">
          <div className="flex flex-col gap-md" role="log" aria-live="polite" aria-relevant="additions">
            {messages.map((m) =>
              m.role === 'bot' ? (
                <div
                  key={m.id}
                  className={`animate-surface-enter flex max-w-[90%] flex-col gap-xs self-start rounded-lg rounded-tl-sm border p-lg md:max-w-[80%] ${
                    m.tone === 'crisis'
                      ? 'border-tertiary bg-tertiary-container'
                      : m.tone === 'notice'
                        ? 'border-outline-variant bg-surface-container'
                        : 'border-outline-variant bg-surface-container-lowest'
                  }`}
                >
                  <span className={`text-label-md ${m.tone === 'crisis' ? 'text-on-tertiary-container' : 'text-primary'}`}>{c.bot}</span>
                  <p className={`text-pretty text-body-lg ${m.tone === 'crisis' ? 'text-on-tertiary-container' : 'text-on-surface'}`}>{m.text[state.lang]}</p>
                  {!!m.referralIds?.length && (
                    <ul className="mt-xs flex flex-col gap-xs">
                      {m.referralIds.map((id) => {
                        const s = SERVICES.get(id)!;
                        return (
                          <li key={id} className="flex flex-wrap items-center justify-between gap-sm rounded-md border border-outline-variant bg-surface-container-lowest px-md py-sm">
                            <span className="flex min-w-0 flex-col">
                              <span className="text-label-lg text-on-surface">{s.name[state.lang]}</span>
                              {s.tag && <span className="text-body-sm text-on-surface-variant">{s.tag[state.lang]}</span>}
                            </span>
                            <a
                              href={`tel:${s.phone}`}
                              aria-label={c.callLabel(s.name[state.lang], s.phone)}
                              className="pressable inline-flex min-h-[44px] shrink-0 items-center gap-xs whitespace-nowrap rounded-md bg-primary px-md text-label-lg text-on-primary hover:bg-on-primary-container"
                            >
                              <Icon name="call" size={18} filled />
                              <span className="tabular-nums">{c.call(s.phone)}</span>
                            </a>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                  {m.helpLink && (
                    <Link to="/get-help" className="pressable mt-xs inline-flex min-h-[44px] items-center gap-xs self-start rounded-md bg-primary px-lg text-label-lg text-on-primary hover:bg-on-primary-container">
                      <Icon name="support_agent" size={20} />
                      {c.openHelp}
                    </Link>
                  )}
                </div>
              ) : (
                <div key={m.id} className="animate-surface-enter max-w-[88%] self-end rounded-lg rounded-tr-sm border border-outline-variant bg-primary-container p-lg md:max-w-[75%]">
                  <span className="sr-only">{c.you}: </span>
                  <p className="text-pretty text-body-lg text-on-primary-container">{m.text[state.lang]}</p>
                </div>
              ),
            )}
            {typing && (
              <div className="animate-fade-in flex items-center gap-sm self-start rounded-lg rounded-tl-sm border border-outline-variant bg-surface-container-lowest px-lg py-md" aria-label={c.typing}>
                <span className="typing-dot h-2 w-2 rounded-full bg-primary" />
                <span className="typing-dot h-2 w-2 rounded-full bg-primary" />
                <span className="typing-dot h-2 w-2 rounded-full bg-primary" />
              </div>
            )}
            <div ref={endRef} />
          </div>

          <section aria-labelledby="starters" className="flex flex-col gap-sm pb-lg">
            <h2 id="starters" className="text-label-md text-on-surface-variant">{c.starters}</h2>
            <div className="flex flex-col gap-xs md:grid md:grid-cols-3 md:gap-sm">
              {STARTERS.map((s, i) => (
                <button
                  key={i}
                  type="button"
                  disabled={typing}
                  onClick={() => ask(s.q, s)}
                  className="pressable min-h-[48px] rounded-md border border-outline-variant bg-surface-container-low px-lg py-sm text-left text-body-md text-on-surface hover:border-primary hover:bg-primary-container disabled:opacity-60"
                >
                  {s.q[state.lang]}
                </button>
              ))}
            </div>
          </section>
        </div>

        {/* Composer: sits above the phone bottom nav, pinned while the thread scrolls. */}
        <form
          onSubmit={send}
          className="sticky z-10 -mx-lg flex flex-col gap-sm border-t border-outline-variant bg-surface-container-low px-lg py-sm md:-mx-xl md:mb-xl md:rounded-lg md:border md:px-lg md:py-md"
          style={{ bottom: 'calc(var(--bottom-nav-h) + env(safe-area-inset-bottom))' }}
        >
          <div className="flex items-center gap-sm">
            <label htmlFor="chat-input" className="sr-only">{c.inputLabel}</label>
            <input
              id="chat-input"
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder={c.placeholder}
              autoComplete="off"
              enterKeyHint="send"
              maxLength={MAX_MESSAGE_CHARS}
              className="min-h-[48px] min-w-0 flex-1 rounded-md border border-outline-variant bg-surface-container-lowest px-md text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
            <button
              type="submit"
              aria-label={c.send}
              disabled={!draft.trim() || typing}
              className="pressable inline-flex h-[48px] w-[48px] shrink-0 items-center justify-center rounded-md bg-primary text-on-primary hover:bg-on-primary-container disabled:opacity-50"
            >
              <Icon name="send" size={20} />
            </button>
          </div>
          <p className="text-center text-label-md text-secondary">{c.disclaimer}</p>
        </form>
      </Page>
    </>
  );
}
