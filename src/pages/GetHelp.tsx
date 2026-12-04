import { useState } from 'react';
import { Icon } from '../components/Icon';
import { LangSwitch, Page, PageHeader, TopBar } from '../components/ui';
import { useCopy, useStore, type Bilingual } from '../store';
import { usePageTitle } from '../usePageTitle';

type Region = 'addis' | 'oromia' | 'amhara';

type Service = {
  id: string;
  regions: Region[];
  tag: Bilingual;
  tagTone: string;
  name: Bilingual;
  desc: Bilingual;
  phone: string;
  emphasis: 'primary' | 'secondary';
};

const SERVICES: Service[] = [
  {
    id: 'ewla',
    regions: ['addis', 'oromia', 'amhara'],
    tag: { en: 'Free legal aid & counseling', am: 'ነፃ የህግ እገዛና ምክር' },
    tagTone: 'text-primary',
    name: { en: 'EWLA (Ethiopian Women Lawyers Association)', am: 'ኢውላ (የኢትዮጵያ የህግ ባለሙያ ሴቶች ማህበር)' },
    desc: {
      en: 'Confidential legal guidance, family law support, and safe referrals across regional offices.',
      am: 'ሚስጥራዊ የህግ መመሪያ፣ የቤተሰብ ህግ ድጋፍ እና በክልል ቢሮዎች ደህንነቱ የተጠበቀ ቅብብሎሽ።',
    },
    phone: '7711',
    emphasis: 'primary',
  },
  {
    id: 'setaweet',
    regions: ['addis'],
    tag: { en: 'Helpline & safe listening', am: 'የስልክ እገዛና ማዳመጥ' },
    tagTone: 'text-secondary',
    name: { en: 'Setaweet Movement Helpline', am: 'የሴታዊት የስልክ እገዛ መስመር' },
    desc: {
      en: 'Warm, non-judgmental telephone support, psychosocial care, and community referrals in Amharic and English.',
      am: 'ያለ ፍርድ የስልክ ድጋፍ፣ የስነ-ልቦና እንክብካቤ እና የማህበረሰብ እገዛ በአማርኛ እና በእንግሊዝኛ።',
    },
    phone: '6388',
    emphasis: 'primary',
  },
  {
    id: 'police',
    regions: ['addis', 'oromia', 'amhara'],
    tag: { en: 'Protection & One-Stop Centers', am: 'ጥበቃና የአንድ ማዕከል አገልግሎት' },
    tagTone: 'text-tertiary',
    name: { en: 'Police Women & Children Units', am: 'የፖሊስ የሴቶችና ህጻናት ክፍል' },
    desc: {
      en: 'Dedicated officers trained to assist women and children safely, connected with hospital One-Stop Centers.',
      am: 'ሴቶችንና ህጻናትን በደህንነት ለመርዳት የሰለጠኑ ባለሙያዎች እና የሆስፒታል የአንድ ማዕከል አገልግሎት።',
    },
    phone: '991',
    emphasis: 'secondary',
  },
];

const copy = {
  en: {
    verifiedDate: 'Last verified: Hidar 23, 2019 E.C.',
    title: 'Verified support services',
    privacy: 'You choose what to do. This app does not report anything for you.',
    filter: 'Filter by region',
    regions: { all: 'All regions', addis: 'Addis Ababa', oromia: 'Oromia', amhara: 'Amhara' },
    verified: 'Verified: Hidar 23, 2019 E.C.',
    call: (n: string) => `Call ${n}`,
    callLabel: (name: string, n: string) => `Call ${name} on ${n}`,
    count: (n: number) => `${n} ${n === 1 ? 'service' : 'services'}`,
    page: 'Get help',
  },
  am: {
    verifiedDate: 'መጨረሻ የተረጋገጠው፡ ኅዳር 23, 2019 ዓ.ም',
    title: 'የተረጋገጡ የእገዛ አገልግሎቶች',
    privacy: 'ምን ማድረግ እንዳለብዎ እርስዎ ይመርጣሉ። ይህ መተግበሪያ ለማንም ሪፖርት አያደርግም።',
    filter: 'በክልል ይምረጡ',
    regions: { all: 'ሁሉም ክልሎች', addis: 'አዲስ አበባ', oromia: 'ኦሮሚያ', amhara: 'አማራ' },
    verified: 'የተረጋገጠ፡ ኅዳር 23, 2019 ዓ.ም',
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

  return (
    <>
      <TopBar start={<LangSwitch />} end={<span className="hidden text-label-md text-on-surface-variant xs:inline">{c.verifiedDate}</span>} />
      <Page>
        <PageHeader title={c.title}>
          <p className="flex max-w-[60ch] items-start gap-sm text-pretty text-body-md font-semibold text-primary md:text-body-lg">
            <Icon name="lock" size={20} className="mt-[3px]" />
            {c.privacy}
          </p>
          <p className="text-label-md text-on-surface-variant xs:hidden">{c.verifiedDate}</p>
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
                  <span className={`text-label-md ${s.tagTone}`}>{s.tag[state.lang]}</span>
                  <h2 className="text-title-lg text-on-surface">{s.name[state.lang]}</h2>
                </div>
                <p className="flex-1 text-body-sm text-on-surface-variant">{s.desc[state.lang]}</p>
                <div className="flex flex-wrap items-center justify-between gap-md pt-xs">
                  <span className="inline-flex items-center gap-xs text-body-sm text-on-surface-variant">
                    <Icon name="verified" size={16} className="text-primary" />
                    {c.verified}
                  </span>
                  <a
                    href={`tel:${s.phone}`}
                    aria-label={c.callLabel(s.name[state.lang], s.phone)}
                    className={`pressable inline-flex min-h-[48px] shrink-0 items-center gap-xs whitespace-nowrap rounded-md px-lg py-sm text-label-lg ${
                      s.emphasis === 'primary'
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
