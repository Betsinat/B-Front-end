import { useEffect, useRef, useState } from 'react';
import { Icon } from '../components/Icon';
import { BackLink, IconSwap, LangSwitch, Page, PageHeader, TopBar, btn } from '../components/ui';
import { MYTHS } from '../data/content';
import { useCopy, useStore, useT } from '../store';
import { usePageTitle } from '../usePageTitle';

const copy = {
  en: {
    back: 'Learn',
    title: 'Myth vs Fact',
    meta: 'Swipe or use the buttons to move between cards',
    myth: 'Common myth',
    fact: 'Fact',
    flipToFact: 'Flip to see the fact',
    flipToMyth: 'Flip back to myth',
    prev: 'Previous',
    next: 'Next',
    share: 'Share this card',
    shareTitle: 'Share this fact card',
    shareDesc: 'Share clear, respectful facts with family or community groups.',
    close: 'Close share sheet',
    copy: 'Copy text',
    copied: 'Copied',
    card: (i: number, n: number) => `Card ${i} of ${n}`,
    seenAll: 'You have read every fact. Fact Explorer badge earned.',
  },
  am: {
    back: 'ተማር',
    title: 'ተረት እና እውነት',
    meta: 'ካርዶችን ለመቀየር ያንሸራትቱ ወይም ቁልፎቹን ይጠቀሙ',
    myth: 'የተለመደ ተረት',
    fact: 'እውነት',
    flipToFact: 'እውነቱን ለማየት ገልብጥ',
    flipToMyth: 'ወደ ተረቱ ተመለስ',
    prev: 'ቀዳሚ',
    next: 'ቀጣይ',
    share: 'ይህን ካርድ ያጋሩ',
    shareTitle: 'ይህን የእውነት ካርድ ያጋሩ',
    shareDesc: 'ግልጽና አክብሮት የተሞላበት እውነትን ለቤተሰብ ያጋሩ።',
    close: 'ዝጋ',
    copy: 'ጽሑፉን ቅዳ',
    copied: 'ተቀድቷል',
    card: (i: number, n: number) => `ካርድ ${i} ከ ${n}`,
    seenAll: 'ሁሉንም እውነቶች አንብበዋል። የእውነት መርማሪ ሽልማት አግኝተዋል።',
  },
};

export function MythVsFact() {
  const c = useCopy(copy);
  const tr = useT();
  const { state, update } = useStore();
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [sharing, setSharing] = useState(false);
  const [copied, setCopied] = useState(false);
  const [closing, setClosing] = useState(false);
  const drag = useRef<{ x: number; y: number; t: number; raw: number } | null>(null);
  const [dx, setDx] = useState(0);
  const [dragging, setDragging] = useState(false);
  // Swipe exit: the card leaves toward this side (-1 left, 1 right) before the next one comes in.
  const [exitDir, setExitDir] = useState(0);
  const [snap, setSnap] = useState(false);
  const [enterDir, setEnterDir] = useState(0);
  const n = MYTHS.length;
  const card = MYTHS[idx];
  usePageTitle(c.title);

  const go = (delta: number) => {
    setFlipped(false);
    setDx(0);
    setEnterDir(delta);
    setIdx((i) => (i + delta + n) % n);
  };

  // A committed swipe: fling the card off the side it was pushed to, then bring in the next.
  const swipeTo = (delta: number) => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return go(delta);
    setExitDir(-delta);
    window.setTimeout(() => {
      setSnap(true);
      setExitDir(0);
      go(delta);
      requestAnimationFrame(() => requestAnimationFrame(() => setSnap(false)));
    }, 250);
  };

  const closeShare = () => {
    if (closing) return;
    setClosing(true);
    window.setTimeout(() => {
      setSharing(false);
      setClosing(false);
    }, 250);
  };

  const flip = () => {
    setFlipped((f) => !f);
    if (!flipped && !state.factsSeen.includes(idx)) {
      update((s) => ({ factsSeen: [...s.factsSeen, idx].sort() }));
    }
  };

  // Keyboard: arrows move between cards, Escape closes the share sheet.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (sharing) {
        if (e.key === 'Escape') closeShare();
        return;
      }
      const tag = (e.target as HTMLElement).tagName;
      if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') return;
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const shareText = `${tr(card.fact)}\n${tr(card.source)}`;
  const shareUrl = typeof window !== 'undefined' ? window.location.origin + '/myths' : '';
  const allSeen = state.factsSeen.length >= n;
  // Only celebrate the badge the moment it is earned, not on later visits.
  const seenAtLoad = useRef(allSeen);

  const onPointerDown = (e: React.PointerEvent) => {
    if ((e.target as HTMLElement).closest('button')) return;
    if (exitDir) return;
    drag.current = { x: e.clientX, y: e.clientY, t: performance.now(), raw: 0 };
    // Keep receiving the drag even if the finger leaves the card or the screen edge.
    try {
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    } catch {
      /* pointer already released */
    }
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (!drag.current) return;
    const raw = e.clientX - drag.current.x;
    if (Math.abs(raw) <= Math.abs(e.clientY - drag.current.y)) return;
    drag.current.raw = raw;
    setDragging(true);
    // Past 120px the card keeps following, but with resistance (rubber band).
    const abs = Math.abs(raw);
    setDx(Math.sign(raw) * (abs <= 120 ? abs : 120 + (abs - 120) * 0.25));
  };
  const onPointerUp = () => {
    if (!drag.current) return;
    const { raw, t } = drag.current;
    drag.current = null;
    setDragging(false);
    const velocity = Math.abs(raw) / Math.max(1, performance.now() - t);
    const commit = Math.abs(raw) > 60 || (velocity > 0.11 && Math.abs(raw) > 10);
    if (commit) swipeTo(raw < 0 ? 1 : -1);
    else setDx(0);
  };

  const face = (side: 'myth' | 'fact') => {
    const isFact = side === 'fact';
    return (
      <div
        className={`flip-face ${isFact ? 'flip-face-back' : ''} flex min-h-[340px] flex-col justify-between gap-lg rounded-lg border p-xl md:min-h-[380px] md:p-2xl ${
          isFact ? 'border-primary bg-surface-container-lowest' : 'border-outline-variant bg-surface-container-lowest'
        }`}
        aria-hidden={flipped !== isFact}
      >
        <div className="flex items-center justify-between gap-sm">
          <span className={`rounded-full px-md py-xs text-label-md ${isFact ? 'bg-primary-container text-on-primary-container' : 'bg-secondary-container text-on-secondary-container'}`}>
            {isFact ? c.fact : c.myth}
          </span>
          <button
            type="button"
            onClick={() => setSharing(true)}
            aria-label={c.share}
            tabIndex={flipped !== isFact ? -1 : 0}
            className="pressable inline-flex h-[44px] w-[44px] items-center justify-center rounded-full border border-outline-variant bg-surface-container-low text-primary hover:bg-primary-container"
          >
            <Icon name="share" size={20} />
          </button>
        </div>
        <div className="flex flex-col gap-md">
          <h2 className="text-balance text-headline-md text-on-surface">{tr(isFact ? card.fact : card.myth)}</h2>
          {isFact && <p className="border-t border-outline-variant pt-md text-body-sm text-on-surface-variant">{tr(card.source)}</p>}
        </div>
        <button type="button" onClick={flip} tabIndex={flipped !== isFact ? -1 : 0} className={`${btn.primary} w-full`}>
          <Icon name="autorenew" size={20} />
          {isFact ? c.flipToMyth : c.flipToFact}
        </button>
      </div>
    );
  };

  return (
    <>
      <TopBar
        start={
          <>
            <BackLink to="/learn" label={c.back} />
            <span className="rounded-full border border-outline-variant bg-surface-container-lowest px-md py-xs font-mono text-mono-sm tabular-nums text-on-surface-variant" aria-live="polite" aria-label={c.card(idx + 1, n)}>
              {idx + 1} / {n}
            </span>
          </>
        }
        end={<LangSwitch />}
      />
      <Page width="narrow">
        <PageHeader title={c.title} meta={c.meta} />
        <div className="flex flex-col gap-lg">
          <div
            className="flip-scene touch-pan-y select-none"
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
            style={{
              transform: exitDir
                ? `translateX(${exitDir * 110}%) rotate(${exitDir * 6}deg)`
                : dx
                  ? `translateX(${dx}px) rotate(${dx / 40}deg)`
                  : undefined,
              transition: dragging || snap ? 'none' : exitDir ? 'transform 250ms var(--ease-out)' : 'transform 300ms var(--ease-out)',
            }}
          >
            {/* Entrance lives on a wrapper so its fill-mode never fights the flip transform.
                The next card comes in from the side opposite to where the last one left. */}
            <div key={`${idx}`} className="animate-slide-enter" style={{ '--enter-x': `${enterDir * 24}px` } as React.CSSProperties}>
              <div className={`flip-card ${flipped ? 'is-flipped' : ''}`}>
                {face('myth')}
                {face('fact')}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between gap-md">
            <button type="button" onClick={() => go(-1)} className={btn.quiet}>
              <Icon name="chevron_left" size={20} />
              {c.prev}
            </button>
            <div className="flex items-center gap-sm" aria-hidden="true">
              {MYTHS.map((_, i) => (
                <span
                  key={i}
                  className={`h-2.5 rounded-full transition-all duration-surface-enter ${i === idx ? 'w-6 bg-primary' : state.factsSeen.includes(i) ? 'w-2.5 bg-tibeb-sage' : 'w-2.5 bg-outline-variant'}`}
                />
              ))}
            </div>
            <button type="button" onClick={() => go(1)} className={btn.quiet}>
              {c.next}
              <Icon name="chevron_right" size={20} />
            </button>
          </div>

          {allSeen && (
            <p className="animate-fade-in flex items-center justify-center gap-sm text-center text-body-sm text-primary" role="status">
              <span className={seenAtLoad.current ? 'inline-flex' : 'animate-badge-pop'}>
                <Icon name="verified" size={18} filled />
              </span>{' '}
              {c.seenAll}
            </p>
          )}
        </div>
      </Page>

      {sharing && (
        <div className={`share-backdrop fixed inset-0 z-40 flex items-end justify-center bg-on-surface/40 md:items-center md:p-xl ${closing ? 'is-closing' : ''}`} onClick={closeShare}>
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="share-title"
            onClick={(e) => e.stopPropagation()}
            className={`share-panel ${closing ? 'is-closing' : ''} flex w-full max-w-[480px] flex-col gap-md rounded-t-xl border-t border-outline-variant bg-surface-container-lowest p-xl md:rounded-xl md:border`}
            style={{ paddingBottom: 'calc(24px + env(safe-area-inset-bottom))' }}
          >
            <div className="flex items-center justify-between gap-md">
              <h2 id="share-title" className="text-title-lg text-on-surface">{c.shareTitle}</h2>
              <button
                type="button"
                autoFocus
                onClick={closeShare}
                aria-label={c.close}
                className="pressable inline-flex h-[44px] w-[44px] items-center justify-center rounded-full bg-surface-container-low hover:bg-surface-container"
              >
                <Icon name="close" size={20} />
              </button>
            </div>
            <p className="text-body-sm text-on-surface-variant">{c.shareDesc}</p>
            <blockquote className="rounded-md border border-outline-variant bg-surface-container-low p-md text-body-sm text-on-surface">{tr(card.fact)}</blockquote>
            <div className="grid grid-cols-2 gap-md">
              <a
                href={`https://t.me/share/url?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareText)}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeShare}
                className="pressable inline-flex min-h-[48px] items-center justify-center gap-sm rounded-md bg-primary-container px-lg py-md text-label-lg text-on-primary-container hover:bg-[#C9E4D9]"
              >
                <Icon name="send" size={20} />
                Telegram
              </a>
              <a
                href={`https://wa.me/?text=${encodeURIComponent(`${shareText}\n${shareUrl}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeShare}
                className="pressable inline-flex min-h-[48px] items-center justify-center gap-sm rounded-md bg-secondary-container px-lg py-md text-label-lg text-on-secondary-container hover:bg-[#F0D2BF]"
              >
                <Icon name="chat" size={20} />
                WhatsApp
              </a>
            </div>
            <button
              type="button"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(shareText);
                  setCopied(true);
                  setTimeout(() => setCopied(false), 1800);
                } catch {
                  /* clipboard blocked */
                }
              }}
              className={btn.quiet}
            >
              <IconSwap on={copied} off="share" onIcon="check" size={20} />
              {copied ? c.copied : c.copy}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
