import { useState } from 'react';
import { Icon } from '../components/Icon';
import { LangSwitch, Page, PageHeader, TopBar } from '../components/ui';
import { useCopy, useStore, type Bilingual } from '../store';
import { usePageTitle } from '../usePageTitle';

import referrals from '../../shared/referrals.json';

type Region = 'addis' | 'oromia' | 'amhara';

type Service = {
  id: string;
  regions: string[];
  categories: string[];
  tag?: Bilingual;
  name: Bilingual;
  desc: Bilingual;
  phone: string;
  default?: boolean;
  verified: boolean;
  verified_on?: string | null;
  source_checked_on?: string | null;
};

/**
 * One list for the app and the server: shared/referrals.json.
 * (The previous hard-coded list showed Setaweet's 6388 line, which closed in 2025.)
 */
const SERVICES = referrals.services as Service[];

const toneFor = (s: Service) =>
  s.categories.includes('emergency') ? 'text-tertiary' : s.categories.includes('legal') ? 'text-primary' : 'text-secondary';

/** "2026-12-04" → Ethiopian calendar date, e.g. "ኅዳር 25, 2019 ዓ.ም" / "Hedar 25, 2019 E.C." */
function ethDate(iso: string | null | undefined, lang: 'en' | 'am') {
  if (!iso) return null;
  try {
    const parts = new Intl.DateTimeFormat(`${lang === 'am' ? 'am' : 'en'}-ET-u-ca-ethiopic`, {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      timeZone: 'Africa/Addis_Ababa',
    }).formatToParts(new Date(`${iso}T12:00:00Z`));
    const get = (t: string) => parts.find((p) => p.type === t)?.value ?? '';
    return `${get('month')} ${get('day')}, ${get('year')} ${lang === 'am' ? 'ዓ.ም' : 'E.C.'}`;
  } catch {
    return iso;
  }
}

/** Newest date the list was checked: phone-verified if every entry is, otherwise desk-checked. */
const checkedDates = SERVICES.map((s) => s.source_checked_on ?? '').filter(Boolean).sort();
const listDate = referrals.verified_on ?? checkedDates[checkedDates.length - 1] ?? null;
const allVerified = Boolean(referrals.verified_on);

const copy = {
  en: {
    listDate: (d: string, verified: boolean) => (verified ? `Last verified: ${d}` : `Checked against public sources: ${d}`),
    title: 'Support services',
    privacy: 'You choose what to do. This app does not report anything for you.',
    filter: 'Filter by region',
    regions: { all: 'All regions', addis: 'Addis Ababa', oromia: 'Oromia', amhara: 'Amhara' },
    verified: (d: string) => `Verified by phone: ${d}`,
    sourceChecked: 'From public sources, not yet confirmed by phone',
    call: (n: string) => `Call ${n}`,
    callLabel: (name: string, n: string) => `Call ${name} on ${n}`,
    count: (n: number) => `${n} ${n === 1 ? 'service' : 'services'}`,
    page: 'Get help',
  },
  am: {
    listDate: (d: string, verified: boolean) => (verified ? `መጨረሻ የተረጋገጠው፡ ${d}` : `ከሕዝባዊ ምንጮች ጋር የተመሳከረው፡ ${d}`),
    title: 'የእገዛ አገልግሎቶች',
    privacy: 'ምን ማድረግ እንዳለብዎ እርስዎ ይመርጣሉ። ይህ መተግበሪያ ለማንም ሪፖርት አያደርግም።',
    filter: 'በክልል ይምረጡ',
    regions: { all: 'ሁሉም ክልሎች', addis: 'አዲስ አበባ', oromia: 'ኦሮሚያ', amhara: 'አማራ' },
    verified: (d: string) => `በስልክ የተረጋገጠ፡ ${d}`,
    sourceChecked: 'ከሕዝባዊ ምንጮች፤ ገና በስልክ አልተረጋገጠም',
    call: (n: string) => `ይደውሉ ${n}`,
    callLabel: (name: string, n: string) => `${name} ላይ በ${n} ይደውሉ`,
    count: (n: number) => `${n} አገልግሎቶች`,
    page: 'እገዛ',
  },
};

export function GetHelp() {
  const c = useCopy(copy);
  const { state } = useStore();
  const [region, setRegion] = useState<'all' | Region>('all');
  usePageTitle(c.page);
  const list = SERVICES.filter((s) => region === 'all' || s.regions.includes(region));
  const dateLine = listDate ? c.listDate(ethDate(listDate, state.lang) ?? listDate, allVerified) : null;

  return (
    <>
      <TopBar start={<LangSwitch />} end={dateLine && <span className="hidden text-label-md text-on-surface-variant xs:inline">{dateLine}</span>} />
      <Page>
        <PageHeader title={c.title}>
          <p className="flex max-w-[60ch] items-start gap-sm text-pretty text-body-md font-semibold text-primary md:text-body-lg">
            <Icon name="lock" size={20} className="mt-[3px]" />
            {c.privacy}
          </p>
          {dateLine && <p className="text-label-md text-on-surface-variant xs:hidden">{dateLine}</p>}
        </PageHeader>

        <div className="flex flex-col gap-lg">
          <div className="flex flex-wrap items-end justify-between gap-md">
            <div className="flex w-full flex-col gap-xs sm:w-[280px]">
              <label htmlFor="region-select" className="text-label-md text-on-surface-variant">{c.filter}</label>
              <div className="relative">
                <select
                  id="region-select"
                  value={region}
                  onChange={(e) => setRegion(e.target.value as 'all' | Region)}
                  className="min-h-[48px] w-full appearance-none rounded-md border border-outline-variant bg-surface-container-lowest pl-md pr-[44px] text-body-md text-on-surface hover:border-outline focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
                >
                  {(['all', 'addis', 'oromia', 'amhara'] as const).map((r) => (
                    <option key={r} value={r}>{c.regions[r]}</option>
                  ))}
                </select>
                <Icon name="keyboard_arrow_down" size={22} className="pointer-events-none absolute right-md top-1/2 -translate-y-1/2 text-on-surface-variant" />
              </div>
            </div>
            <p className="text-label-md text-on-surface-variant" aria-live="polite">{c.count(list.length)}</p>
          </div>

          <div className="grid gap-md md:grid-cols-2 xl:grid-cols-3">
            {list.map((s) => (
              <article key={s.id} className="animate-surface-enter flex flex-col gap-md rounded-lg border border-outline-variant bg-surface-container-lowest p-lg md:p-xl">
                <div className="flex flex-col gap-xs">
                  {s.tag && <span className={`text-label-md ${toneFor(s)}`}>{s.tag[state.lang]}</span>}
                  <h2 className="text-title-lg text-on-surface">{s.name[state.lang]}</h2>
                </div>
                <p className="flex-1 text-body-sm text-on-surface-variant">{s.desc[state.lang]}</p>
                <div className="flex flex-wrap items-center justify-between gap-md pt-xs">
                  {s.verified && s.verified_on ? (
                    <span className="inline-flex items-center gap-xs text-body-sm text-on-surface-variant">
                      <Icon name="verified" size={16} className="text-primary" />
                      {c.verified(ethDate(s.verified_on, state.lang) ?? s.verified_on)}
                    </span>
                  ) : (
                    <span className="text-body-sm text-on-surface-variant">{c.sourceChecked}</span>
                  )}
                  <a
                    href={`tel:${s.phone}`}
                    aria-label={c.callLabel(s.name[state.lang], s.phone)}
                    className={`pressable inline-flex min-h-[48px] shrink-0 items-center gap-xs whitespace-nowrap rounded-md px-lg py-sm text-label-lg ${
                      s.default
                        ? 'bg-primary text-on-primary hover:bg-on-primary-container'
                        : 'border border-outline-variant bg-secondary-container text-on-secondary-container hover:bg-[#F0D2BF]'
                    }`}
                  >
                    <Icon name="call" size={20} filled />
                    <span className="tabular-nums">{c.call(s.phone)}</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </Page>
    </>
  );
}
