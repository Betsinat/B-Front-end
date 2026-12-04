import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '../components/Icon';
import { LangSwitch, Page, PageHeader, TopBar } from '../components/ui';
import { useCopy, useStore, type Bilingual } from '../store';
import { usePageTitle } from '../usePageTitle';

const copy = {
  en: {
    clear: 'Clear this chat',
    title: 'Ask a question',
    meta: 'Private guide · No history saved',
    bot: 'Selam Guide',
    you: 'You',
    starters: 'Tap a question to ask:',
    placeholder: 'Type your question…',
    inputLabel: 'Your question',
    send: 'Send question',
    disclaimer: 'This is information, not legal advice.',
    typing: 'Selam Guide is writing',
    openHelp: 'Open verified help list',
  },
  am: {
    clear: 'ውይይቱን አጽዳ',
    title: 'ጥያቄ ይጠይቁ',
    meta: 'የግል መመሪያ · ታሪክ አይቀመጥም',
    bot: 'ሰላም መመሪያ',
    you: 'እርስዎ',
    starters: 'ለመጠየቅ አንዱን ይንኩ፡',
    placeholder: 'ጥያቄዎን ይጻፉ…',
    inputLabel: 'ጥያቄዎ',
    send: 'ጥያቄውን ላክ',
    disclaimer: 'ይህ መረጃ እንጂ የህግ ምክር አይደለም።',
    typing: 'ሰላም መመሪያ እየጻፈ ነው',
    openHelp: 'የተረጋገጡ የእገዛ አገልግሎቶችን ይክፈቱ',
  },
};

type Msg = { id: number; role: 'bot' | 'user'; text: Bilingual; helpLink?: boolean };

const WELCOME: Bilingual = {
  en: 'Selam. You can ask anything here privately—about relationships, your rights, or how to support a friend.',
  am: 'ሰላም። ስለ ግንኙነት፣ ስለ መብትዎ ወይም ጓደኛን እንዴት መርዳት እንደሚቻል በሚስጥር መጠየቅ ይችላሉ።',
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

const SEED: Msg[] = [
  { id: 1, role: 'bot', text: WELCOME },
  { id: 2, role: 'user', text: { en: 'Is emotional control considered a form of harm?', am: 'ስሜታዊ ቁጥጥር እንደ ጉዳት ይቆጠራል?' } },
  {
    id: 3,
    role: 'bot',
    text: {
      en: 'Yes. Harm is not only physical. Constant insults, threats, or stopping someone from seeing family or using their own phone can all be unhealthy control.',
      am: 'አዎ። ጉዳት አካላዊ ብቻ አይደለም። ተደጋጋሚ ስድብ፣ ማስፈራሪያ ወይም ከቤተሰብ እንዳይገናኙ መከልከል ጤናማ ያልሆነ ቁጥጥር ነው።',
    },
  },
];

export function Ask() {
  const c = useCopy(copy);
  const { state } = useStore();
  const [messages, setMessages] = useState<Msg[]>(SEED);
  const [draft, setDraft] = useState('');
  const [typing, setTyping] = useState(false);
  const nextId = useRef(10);
  const endRef = useRef<HTMLDivElement>(null);
  const timer = useRef<number>();
  usePageTitle(c.title);

  useEffect(() => () => window.clearTimeout(timer.current), []);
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

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    const val = draft.trim();
    if (!val || typing) return;
    setDraft('');
    // Free-text questions are pointed to confidential, human support.
    ask({ en: val, am: val }, STARTERS[2]);
  };

  const clear = () => {
    window.clearTimeout(timer.current);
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
        <PageHeader title={c.title} meta={c.meta} />

        <div className="flex flex-1 flex-col gap-lg">
          <div className="flex flex-col gap-md" role="log" aria-live="polite" aria-relevant="additions">
            {messages.map((m) =>
              m.role === 'bot' ? (
                <div key={m.id} className="animate-surface-enter flex max-w-[90%] flex-col gap-xs self-start rounded-lg rounded-tl-sm border border-outline-variant bg-surface-container-lowest p-lg md:max-w-[80%]">
                  <span className="text-label-md text-primary">{c.bot}</span>
                  <p className="text-pretty text-body-lg text-on-surface">{m.text[state.lang]}</p>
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
