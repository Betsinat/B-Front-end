
import { useEffect, useRef } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { Icon, type IconName } from './Icon';
import { useCopy } from '../store';
import { useSpeech } from '../speech';

type Section = 'home' | 'learn' | 'community' | 'ask' | 'help';

const NAV: { id: Section; to: string; icon: IconName }[] = [
  { id: 'home', to: '/', icon: 'home' },
  { id: 'learn', to: '/learn', icon: 'menu_book' },
  { id: 'community', to: '/community', icon: 'diversity_3' },
  { id: 'ask', to: '/ask', icon: 'forum' },
  { id: 'help', to: '/get-help', icon: 'support_agent' },
];

const copy = {
  en: {
    home: 'Home',
    learn: 'Learn',
    community: 'Groups',
    ask: 'Ask',
    help: 'Get Help',
    settings: 'Settings & progress',
    settingsShort: 'Settings',
    nav: 'Main navigation',
    skip: 'Skip to content',
    tagline: 'A calm, respectful space to learn',
  },
  am: {
    home: 'መነሻ',
    learn: 'ተማር',
    community: 'ማህበር',
    ask: 'ጠይቅ',
    help: 'እገዛ',
    settings: 'ቅንብሮችና እድገት',
    settingsShort: 'ቅንብሮች',
    nav: 'ዋና ማውጫ',
    skip: 'ወደ ይዘቱ ይዝለሉ',
    tagline: 'የተረጋጋና አክብሮት ያለው የመማሪያ ቦታ',
  },
};

/** Which nav item a route belongs to (detail screens light up their parent). */
export function sectionFor(pathname: string): Section | null {
  if (pathname.startsWith('/settings')) return null;
  if (pathname.startsWith('/community')) return 'community';

  if (
    pathname.startsWith('/learn') ||
    pathname.startsWith('/myths') ||
    pathname.startsWith('/scenarios')
  ) {
    return 'learn';
  }

  if (pathname.startsWith('/ask')) return 'ask';

  if (
    pathname.startsWith('/get-help') ||
    pathname.startsWith('/help-a-friend')
  ) {
    return 'help';
  }

  return 'home';
}

function Brand() {
  const t = useCopy(copy);

  return (
    <Link to="/" className="flex shrink-0 items-center gap-md rounded-md" aria-label="Selam — Home">
      <svg viewBox="0 0 32 32" width={36} height={36} aria-hidden="true" className="shrink-0">
        <rect width="32" height="32" rx="9" fill="#104337" />
        <path d="M16 7l9 9-9 9-9-9z" fill="none" stroke="#D9A143" strokeWidth="2.5" />
        <path d="M16 12.5l3.5 3.5-3.5 3.5-3.5-3.5z" fill="#FAF7F2" />
      </svg>

      <span className="flex flex-col">
        <span className="text-title-lg leading-tight text-on-surface">ሰላም Selam</span>
        <span className="hidden text-label-md text-on-surface-variant xl:block">
          {t.tagline}
        </span>
      </span>
    </Link>
  );
}

export function AppShell() {
  const t = useCopy(copy);
  const { pathname } = useLocation();
  const active = sectionFor(pathname);
  const { stop } = useSpeech();
  const mainRef = useRef<HTMLElement>(null);
  const first = useRef(true);

  // New screen: start at the top, stop any audio, and move focus for screen readers.
  useEffect(() => {
    window.scrollTo(0, 0);

    if (first.current) {
      first.current = false;
      return;
    }

    stop();
    mainRef.current?.focus({ preventScroll: true });
  }, [pathname, stop]);

  return (
    <div className="flex min-h-dvh flex-col bg-surface">
      <a
        href="#main"
        className="sr-only z-50 rounded-md bg-primary px-lg py-sm text-label-lg text-on-primary focus:not-sr-only focus:fixed focus:left-md focus:top-md"
      >
        {t.skip}
      </a>

      {/* Site header (tablet and desktop): a full-width top bar like a regular website. */}
      <header className="sticky top-0 z-30 hidden h-[var(--header-h)] w-full border-b border-outline-variant bg-surface-container-lowest/95 backdrop-blur-sm md:block">
        <div className="mx-auto flex h-full w-full max-w-[1200px] items-center gap-lg px-xl">
          <Brand />

          <nav aria-label={t.nav} className="flex flex-1 justify-center">
            <ul className="flex items-center gap-xs">
              {NAV.map((item) => {
                const isActive = active === item.id;

                return (
                  <li key={item.id}>
                    <NavLink
                      to={item.to}
                      aria-current={isActive ? 'page' : undefined}
                      className={`pressable inline-flex min-h-[44px] items-center gap-sm rounded-full px-lg text-label-lg ${
                        isActive
                          ? 'bg-primary-container text-on-primary-container'
                          : 'text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface'
                      }`}
                    >
                      <Icon name={item.icon} size={20} filled={isActive} />
                      <span>{t[item.id]}</span>
                    </NavLink>
                  </li>
                );
              })}
            </ul>
          </nav>

          <NavLink
            to="/settings"
            aria-label={t.settings}
            className={({ isActive }) =>
              `pressable inline-flex min-h-[44px] shrink-0 items-center gap-sm rounded-full border px-md text-label-lg lg:px-lg ${
                isActive
                  ? 'border-transparent bg-primary-container text-on-primary-container'
                  : 'border-outline-variant text-on-surface hover:bg-surface-container-low'
              }`
            }
          >
            <Icon name="tune" size={20} />
            <span className="hidden lg:inline">{t.settingsShort}</span>
          </NavLink>
        </div>
      </header>

      <main
        id="main"
        ref={mainRef}
        tabIndex={-1}
        className="flex w-full flex-1 flex-col outline-none"
        style={{ paddingBottom: 'calc(var(--bottom-nav-space) + env(safe-area-inset-bottom))' }}
      >
        <Outlet />
      </main>

      {/* Bottom navigation (phones): a floating pill, in the style of Telegram's tab bar. */}
      <nav
        aria-label={t.nav}
        className="pointer-events-none fixed inset-x-0 bottom-0 z-30 px-lg md:hidden"
        style={{ paddingBottom: 'calc(12px + env(safe-area-inset-bottom))' }}
      >
        <ul className="pointer-events-auto mx-auto grid h-[64px] max-w-[420px] grid-cols-5 gap-xs rounded-full border border-outline-variant/70 bg-surface-container-lowest/85 p-[5px] shadow-[0_8px_28px_-6px_rgb(29_27_25/0.25),0_2px_6px_rgb(29_27_25/0.08)] backdrop-blur-md supports-[backdrop-filter]:bg-surface-container-lowest/75">
          {NAV.map((item) => {
            const isActive = active === item.id;

            return (
              <li key={item.id} className="flex">
                <NavLink
                  to={item.to}
                  aria-current={isActive ? 'page' : undefined}
                  className={`pressable flex flex-1 flex-col items-center justify-center gap-[2px] rounded-full text-label-md transition-colors duration-state-change ${
                    isActive
                      ? 'bg-primary-container text-on-primary-container'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  <Icon name={item.icon} size={24} filled={isActive} />
                  <span className="whitespace-nowrap leading-none">{t[item.id]}</span>
                </NavLink>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
