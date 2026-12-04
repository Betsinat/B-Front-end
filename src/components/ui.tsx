import { useEffect, useId, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { flushSync } from 'react-dom';
import { Link } from 'react-router-dom';
import { Icon, type IconName } from './Icon';
import { useLang, type Lang } from '../store';

/* ------------------------------------------------------------------ */
/* Language switch                                                     */
/* ------------------------------------------------------------------ */

export function LangSwitch() {
  const { lang, setLang } = useLang();
  const btn = (value: Lang, label: string, full: string) => (
    <button
      type="button"
      onClick={() => setLang(value)}
      aria-pressed={lang === value}
      aria-label={full}
      lang={value}
      className={`pressable min-h-[36px] min-w-[44px] rounded-full px-md text-label-md ${
        lang === value
          ? 'bg-primary text-on-primary'
          : 'border border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-surface-container'
      }`}
    >
      {label}
    </button>
  );
  return (
    <div className="flex items-center gap-xs" role="group" aria-label={lang === 'en' ? 'Language' : 'ቋንቋ'}>
      {btn('en', 'EN', 'English')}
      {btn('am', 'አማ', 'አማርኛ')}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Page chrome                                                         */
/* ------------------------------------------------------------------ */

/** The contextual strip at the top of every screen (back link, language, actions). */
export function TopBar({ start, end }: { start?: ReactNode; end?: ReactNode }) {
  // A soft shadow fades in once content scrolls underneath the bar.
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <div className="sticky top-[var(--header-h)] z-20 border-b border-outline-variant bg-surface-container-low/95 backdrop-blur-sm supports-[backdrop-filter]:bg-surface-container-low/85">
      <div className="mx-auto flex min-h-[52px] w-full max-w-[1200px] items-center justify-between gap-sm px-lg py-sm md:px-xl">
        <div className="flex min-w-0 items-center gap-xs">{start}</div>
        <div className="flex shrink-0 items-center gap-xs">{end}</div>
      </div>
      <span
        aria-hidden="true"
        data-topbar-shadow
        className="pointer-events-none absolute inset-x-0 top-full h-[12px] transition-opacity duration-150 ease-linear"
        style={{ opacity: scrolled ? 1 : 0, background: 'linear-gradient(rgb(29 27 25 / 0.07), rgb(29 27 25 / 0))' }}
      />
    </div>
  );
}

export function BackLink({ to, label }: { to: string; label: string }) {
  return (
    <Link
      to={to}
      className="pressable -ml-sm inline-flex min-h-[44px] items-center gap-xs rounded-md px-sm text-label-lg text-primary hover:bg-surface-container"
    >
      <Icon name="arrow_back" size={20} />
      <span className="truncate">{label}</span>
    </Link>
  );
}

const widths = {
  narrow: 'max-w-[600px]',
  reading: 'max-w-[680px]',
  medium: 'max-w-[760px]',
  wide: 'max-w-[1200px]',
};

/** Content column. Mobile is full-bleed with 16px gutters; wider screens get a measured column. */
export function Page({ width = 'wide', children, className = '', noEnter = false }: { width?: keyof typeof widths; children: ReactNode; className?: string; noEnter?: boolean }) {
  return (
    <div className={`${noEnter ? '' : 'animate-surface-enter'} mx-auto w-full ${widths[width]} px-lg pb-2xl md:px-xl md:pb-3xl ${className}`}>
      {children}
    </div>
  );
}

/** Screen heading. `meta` (privacy notes, step counts) sits under the heading, never above it. */
export function PageHeader({ title, lead, meta, children }: { title: ReactNode; lead?: ReactNode; meta?: ReactNode; children?: ReactNode }) {
  return (
    <header className="flex flex-col gap-xs pb-lg pt-lg md:pb-xl md:pt-2xl">
      <h1 className="text-balance text-headline-lg text-on-surface lg:text-headline-xl">{title}</h1>
      {lead && <p className="max-w-[60ch] text-pretty text-body-md text-on-surface-variant md:text-body-lg">{lead}</p>}
      {meta && <p className="text-label-md text-secondary">{meta}</p>}
      {children}
    </header>
  );
}

/* ------------------------------------------------------------------ */
/* Building blocks                                                     */
/* ------------------------------------------------------------------ */

export function IconTile({ icon, className = '', size = 44 }: { icon: IconName; className?: string; size?: number }) {
  return (
    <span className={`inline-flex shrink-0 items-center justify-center rounded-md ${className}`} style={{ width: size, height: size }}>
      <Icon name={icon} size={22} />
    </span>
  );
}

/** Interactive row card used on Home, Learn and result screens. */
export function ActionCard({
  to,
  icon,
  tileClass,
  title,
  description,
}: {
  to: string;
  icon: IconName;
  tileClass: string;
  title: ReactNode;
  description: ReactNode;
}) {
  return (
    <Link
      to={to}
      className="pressable group flex items-center gap-md rounded-lg border border-outline-variant bg-surface-container-lowest p-lg hover:bg-surface-container-low"
    >
      <IconTile icon={icon} className={tileClass} />
      <span className="flex min-w-0 flex-1 flex-col gap-xs">
        <span className="text-title-md text-on-surface">{title}</span>
        <span className="text-body-sm text-on-surface-variant">{description}</span>
      </span>
      <Icon name="chevron_right" className="text-on-surface-variant transition-transform duration-state-change group-hover:translate-x-0.5" />
    </Link>
  );
}

/* ------------------------------------------------------------------ */
/* Tibeb banner: geometric woven artwork used where the mockups placed  */
/* illustrations. Pure geometry from the tibeb border vocabulary.       */
/* ------------------------------------------------------------------ */

const bannerPalettes = {
  clay: { ground: '#F7E1D3', line: '#E5C3AC', band: '#835331', accent: '#D9A143', deep: '#104337', light: '#FAF7F2' },
  sage: { ground: '#D8EDE5', line: '#B5D6C9', band: '#104337', accent: '#D9A143', deep: '#835331', light: '#FAF7F2' },
  ochre: { ground: '#FBE8C2', line: '#EFD39A', band: '#614000', accent: '#508072', deep: '#835331', light: '#FAF7F2' },
};

export function TibebBanner({ palette = 'clay', className = '' }: { palette?: keyof typeof bannerPalettes; className?: string }) {
  const p = bannerPalettes[palette];
  const id = useId().replace(/:/g, '');
  // Patterns tile in user space (no viewBox), so bands and lattice keep their
  // proportions at any width; only the medallion is scaled, and it never crops.
  const band = (
    <svg width="100%" height="23" className="block shrink-0" aria-hidden="true" focusable="false">
      <rect width="100%" height="20" fill={`url(#band-${id})`} />
      <rect y="20" width="100%" height="3" fill={p.accent} />
    </svg>
  );
  return (
    <div className={`relative flex flex-col overflow-hidden ${className}`} style={{ background: p.ground }} aria-hidden="true">
      <svg width="0" height="0" className="absolute" focusable="false">
        <defs>
          <pattern id={`lat-${id}`} width="32" height="32" patternUnits="userSpaceOnUse">
            <path d="M16 1 31 16 16 31 1 16Z" fill="none" stroke={p.line} strokeWidth="1.5" />
            <circle cx="16" cy="16" r="1.6" fill={p.line} />
          </pattern>
          <pattern id={`band-${id}`} width="24" height="20" patternUnits="userSpaceOnUse">
            <rect width="24" height="20" fill={p.band} />
            <path d="M12 3 20 10 12 17 4 10Z" fill={p.accent} />
            <path d="M12 7 15.5 10 12 13 8.5 10Z" fill={p.light} />
            <path d="M0 3 3 6.5V13.5L0 17Z M24 3 21 6.5V13.5L24 17Z" fill={p.light} opacity=".55" />
          </pattern>
        </defs>
      </svg>
      {band}
      <div className="relative min-h-0 flex-1">
        <svg width="100%" height="100%" className="absolute inset-0" focusable="false">
          <rect width="100%" height="100%" fill={`url(#lat-${id})`} />
        </svg>
        <svg viewBox="-140 -56 280 112" preserveAspectRatio="xMidYMid meet" className="absolute inset-0 h-full w-full py-sm" focusable="false">
          <path d="M0-50 50 0 0 50-50 0Z" fill={p.light} stroke={p.band} strokeWidth="3" />
          <path d="M0-36 36 0 0 36-36 0Z" fill={p.accent} />
          <path d="M0-24 24 0 0 24-24 0Z" fill={p.deep} />
          <path d="M0-12 12 0 0 12-12 0Z" fill={p.light} />
          <path d="M-96 0-70-14-70 14Z M96 0 70-14 70 14Z" fill={p.band} />
          <path d="M-130 0-110-10-110 10Z M130 0 110-10 110 10Z" fill={p.deep} opacity=".7" />
        </svg>
      </div>
      <div className="rotate-180">{band}</div>
    </div>
  );
}

/**
 * A highlight that slides behind the selected option of a segmented control or tab row.
 * Put `data-thumb-item` on each option inside the container; it measures the selected one.
 */
export function SlideThumb({ index, className = '' }: { index: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [box, setBox] = useState<{ x: number; w: number } | null>(null);
  const [ready, setReady] = useState(false);
  useLayoutEffect(() => {
    const parent = ref.current?.parentElement;
    if (!parent) return;
    const measure = () => {
      const item = parent.querySelectorAll<HTMLElement>('[data-thumb-item]')[index];
      if (item) setBox({ x: item.offsetLeft, w: item.offsetWidth });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(parent);
    return () => ro.disconnect();
  }, [index]);
  // Appear in place first; only later changes slide.
  useLayoutEffect(() => {
    if (box && !ready) requestAnimationFrame(() => setReady(true));
  }, [box, ready]);
  return (
    <span
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none absolute left-0 ${ready ? 'slide-thumb' : ''} ${className}`}
      style={box ? { width: box.w, transform: `translateX(${box.x}px)` } : { opacity: 0 }}
    />
  );
}

/**
 * Smoothly animates its height whenever its content grows or shrinks.
 * It always clips, so new content can never show outside the old height for even a frame;
 * a 6px inset keeps focus rings (3px + 2px offset) visible inside the clip.
 */
const RING_ROOM = 6;
export function AnimatedHeight({ children, className = '' }: { children: ReactNode; className?: string }) {
  const inner = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState<number | 'auto'>('auto');
  useLayoutEffect(() => {
    const el = inner.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      const h = el.offsetHeight + RING_ROOM * 2;
      flushSync(() => setHeight(h));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <div
      style={{ height, overflow: 'hidden', margin: -RING_ROOM, padding: RING_ROOM, transition: 'height 250ms var(--ease-out)' }}
    >
      <div ref={inner} className={className}>{children}</div>
    </div>
  );
}

/** Two icons sharing one spot; switching `on` crossfades between them. */
export function IconSwap({
  on, off, onIcon, size = 20, filled, offFilled = filled, onFilled = filled, className = '',
}: { on: boolean; off: IconName; onIcon: IconName; size?: number; filled?: boolean; offFilled?: boolean; onFilled?: boolean; className?: string }) {
  return (
    <span className={`icon-swap ${className}`} aria-hidden="true">
      <span data-off={on} className="inline-flex"><Icon name={off} size={size} filled={offFilled} /></span>
      <span data-off={!on} className="inline-flex"><Icon name={onIcon} size={size} filled={onFilled} /></span>
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Buttons                                                             */
/* ------------------------------------------------------------------ */

export const btn = {
  primary:
    'pressable inline-flex min-h-[48px] items-center justify-center gap-sm rounded-md bg-primary px-xl py-md text-label-lg text-on-primary hover:bg-on-primary-container disabled:cursor-not-allowed disabled:opacity-50',
  quiet:
    'pressable inline-flex min-h-[48px] items-center justify-center gap-xs rounded-md border border-outline-variant bg-surface-container-lowest px-lg py-sm text-label-lg text-on-surface hover:bg-surface-container-low disabled:cursor-not-allowed disabled:opacity-50',
  soft:
    'pressable inline-flex min-h-[48px] items-center justify-center gap-sm rounded-md border border-outline-variant bg-secondary-container px-lg py-sm text-label-lg text-on-secondary-container hover:bg-[#F0D2BF]',
};
