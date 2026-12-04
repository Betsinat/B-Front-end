import type { Bilingual } from '../store';
import type { IconName } from '../components/Icon';

export type Tone = 'primary' | 'secondary' | 'tertiary';

export type QuizItem = {
  q: Bilingual;
  options: { text: Bilingual; ok: boolean }[];
  note: Bilingual;
};

export type Lesson = {
  title: Bilingual;
  paragraphs: Bilingual<string[]>;
  simple: Bilingual<string[]>;
  quiz: QuizItem[];
};

export type Topic = {
  id: string;
  icon: IconName;
  tone: Tone;
  minutes: number;
  title: Bilingual;
  lesson?: Lesson;
};

const healthyRelationships: Lesson = {
  title: { en: 'Listening with dignity', am: 'በክብር ማዳመጥ' },
  paragraphs: {
    en: [
      'In a healthy relationship, both people feel safe to speak openly, share decisions about money and family, and stay connected with friends and relatives.',
      'Disagreements happen in every home. Respect means working through them calmly—without fear, insults, or controlling who someone sees or talks to.',
      'When one person regularly decides everything alone or isolates the other from loved ones, that is a sign of harm, not care.',
    ],
    am: [
      'በጤናማ ግንኙነት ውስጥ ሁለቱም ሰዎች በነፃነት ለመናገር፣ ስለ ገንዘብና ቤተሰብ አብረው ለመወሰን እና ከዘመድ ጋር ለመገናኘት ደህንነት ይሰማቸዋል።',
      'በሁሉም ቤት ውስጥ አለመግባባት ይከሰታል። መከባበር ማለት ያለ ፍርሃት፣ ያለ ስድብ እና ያለ ቁጥጥር በሰላም መነጋገር ነው።',
      'አንዱ ወገን ብቻውን ሁሉንም ነገር ሲወስን ወይም ሌላውን ከሚወዳቸው ሰዎች ሲለይ፣ ይህ የእንክብካቤ ሳይሆን የጉዳት ምልክት ነው።',
    ],
  },
  simple: {
    en: [
      'Healthy love feels safe. Both people can talk freely and see their family and friends.',
      'Everyone disagrees sometimes. Respect means talking calmly without fear or harsh words.',
      'If one person controls everything or blocks you from loved ones, that is not care.',
    ],
    am: [
      'ጤናማ ፍቅር ደህንነት ይሰማዋል። ሁለቱም በነፃነት መነጋገርና ቤተሰብና ጓደኞቻቸውን ማየት ይችላሉ።',
      'ሁሉም ሰው አንዳንዴ አይስማማም። መከባበር ያለ ፍርሃትና ያለ ክፉ ቃል በእርጋታ መነጋገር ነው።',
      'አንዱ ሁሉንም ነገር ከተቆጣጠረ ወይም ከሚወዷቸው ሰዎች ከከለከለዎት፣ ያ እንክብካቤ አይደለም።',
    ],
  },
  quiz: [
    {
      q: { en: 'What is a sign of a healthy relationship?', am: 'የጤናማ ግንኙነት ምልክት ምንድነው?' },
      options: [
        { text: { en: 'Both partners listen and feel safe to disagree', am: 'ሁለቱም ይደማመጣሉ፣ ሀሳብ ለመለያየትም ደህንነት ይሰማቸዋል' }, ok: true },
        { text: { en: "One partner checks the other's phone to show care", am: 'አንዱ እንክብካቤ ለማሳየት የሌላውን ስልክ ይፈትሻል' }, ok: false },
      ],
      note: { en: 'Trust and open listening keep both people safe and respected.', am: 'መተማመንና ግልጽ ማዳመጥ ሁለቱንም በደህንነትና በክብር ያቆያቸዋል።' },
    },
    {
      q: { en: 'How should major family decisions be made?', am: 'ትልልቅ የቤተሰብ ውሳኔዎች እንዴት መወሰን አለባቸው?' },
      options: [
        { text: { en: 'By talking together and hearing both views', am: 'አብሮ በመነጋገርና የሁለቱንም ሀሳብ በመስማት' }, ok: true },
        { text: { en: 'By one person deciding without asking', am: 'አንዱ ሳይጠይቅ ብቻውን በመወሰን' }, ok: false },
      ],
      note: { en: 'Shared decisions build fairness and peace in the home.', am: 'የጋራ ውሳኔ በቤት ውስጥ ፍትሐዊነትንና ሰላምን ይገነባል።' },
    },
    {
      q: { en: 'If a friend is being isolated from family, what helps first?', am: 'ጓደኛዎ ከቤተሰቧ እየተገለለች ከሆነ መጀመሪያ ምን ይረዳል?' },
      options: [
        { text: { en: 'Listening calmly without judging them', am: 'ሳይፈርዱ በእርጋታ ማዳመጥ' }, ok: true },
        { text: { en: 'Blaming them for staying', am: 'በመቆየቷ መውቀስ' }, ok: false },
      ],
      note: {
        en: 'Kind, patient listening helps a friend feel safe enough to seek support.',
        am: 'ደግና ትዕግስት ያለው ማዳመጥ ጓደኛዎ እገዛ ለመጠየቅ ደህንነት እንዲሰማት ይረዳል።',
      },
    },
  ],
};

export const TOPICS: Topic[] = [
  { id: 'what-is-gbv', icon: 'menu_book', tone: 'primary', minutes: 4, title: { en: 'What is GBV', am: 'ጾታዊ ጥቃት ምንድነው?' } },
  { id: 'healthy-relationships', icon: 'handshake', tone: 'primary', minutes: 5, title: { en: 'Healthy relationships', am: 'ጤናማ ግንኙነቶች' }, lesson: healthyRelationships },
  { id: 'consent', icon: 'verified_user', tone: 'primary', minutes: 3, title: { en: 'Consent', am: 'ፈቃደኝነት' } },
  { id: 'your-rights', icon: 'balance', tone: 'secondary', minutes: 6, title: { en: 'Your rights', am: 'መብቶችዎ' } },
  { id: 'harmful-practices', icon: 'shield', tone: 'secondary', minutes: 5, title: { en: 'Harmful practices', am: 'ጎጂ ልማዶች' } },
  { id: 'online-safety', icon: 'lock', tone: 'tertiary', minutes: 4, title: { en: 'Online safety', am: 'የበይነመረብ ደህንነት' } },
  { id: 'supporting-others', icon: 'volunteer_activism', tone: 'primary', minutes: 4, title: { en: 'Supporting others', am: 'ሌሎችን መርዳት' } },
  { id: 'men-and-boys', icon: 'groups', tone: 'tertiary', minutes: 5, title: { en: 'For men and boys', am: 'ለወንዶችና ልጆች' } },
];

export const FEATURED_TOPIC = 'healthy-relationships';

export function getTopic(id: string | undefined) {
  return TOPICS.find((t) => t.id === id);
}

export const toneClasses: Record<Tone, { chip: string; text: string; hover: string }> = {
  primary: { chip: 'bg-primary-container text-on-primary-container', text: 'text-primary', hover: 'hover:bg-primary-container' },
  secondary: { chip: 'bg-secondary-container text-on-secondary-container', text: 'text-secondary', hover: 'hover:bg-secondary-container' },
  tertiary: { chip: 'bg-tertiary-container text-on-tertiary-container', text: 'text-tertiary', hover: 'hover:bg-tertiary-container' },
};

export const MYTHS: { myth: Bilingual; fact: Bilingual; source: Bilingual }[] = [
  {
    myth: { en: '"What happens between husband and wife is purely private and should never be discussed."', am: '"በባልና ሚስት መካከል የሚሆነው ነገር የግል ነውና መነጋገር የለበትም።"' },
    fact: {
      en: 'Safety and dignity inside the home are protected by Ethiopian law. Silence isolates people who need support, while respectful help protects families.',
      am: 'ቤት ውስጥ ያለ ደህንነትና ክብር በኢትዮጵያ ህግ የተጠበቀ ነው። ዝምታ እርዳታ የሚያስፈልጋቸውን ሰዎች ያገላል።',
    },
    source: { en: 'Source: Ethiopian Revised Family Code & Ministry of Women and Social Affairs', am: 'ምንጭ፡ የተሻሻለው የኢትዮጵያ የቤተሰብ ህግ' },
  },
  {
    myth: { en: '"Jealousy and checking a partner\'s phone are proof of deep love."', am: '"ቅናትና የአጋርን ስልክ መፈተሽ የጥልቅ ፍቅር ምልክት ነው።"' },
    fact: {
      en: 'Healthy love respects personal privacy and trust. Constant monitoring or controlling who someone sees is a sign of unhealthy control.',
      am: 'ጤናማ ፍቅር የግል ነፃነትንና መተማመንን ያከብራል። ሁልጊዜ መቆጣጠር ጤናማ ያልሆነ ባህሪ ነው።',
    },
    source: { en: 'Source: Ethiopian Women Lawyers Association (EWLA)', am: 'ምንጭ፡ የኢትዮጵያ የህግ ባለሙያ ሴቶች ማህበር (ኢውላ)' },
  },
  {
    myth: { en: '"Only women can help prevent gender-based harm in the community."', am: '"ጾታዊ ጥቃትን መከላከል የሴቶች ብቻ ኃላፊነት ነው።"' },
    fact: {
      en: 'Men, boys, elders, and iddir leaders play a vital role by modeling respect, speaking up calmly, and supporting safety for everyone.',
      am: 'ወንዶች፣ ወጣቶች፣ ሽማግሌዎችና የእድር መሪዎች መከባበርን በማሳየት ወሳኝ ሚና ይጫወታሉ።',
    },
    source: { en: 'Source: Community Dialogue Guide, Addis Ababa', am: 'ምንጭ፡ የማህበረሰብ ውይይት መመሪያ' },
  },
  {
    myth: { en: '"Online harassment is harmless because it only happens on a screen."', am: '"በበይነመረብ ላይ የሚደርስ ትንኮሳ ጉዳት የለውም።"' },
    fact: {
      en: 'Sharing private photos or threatening someone online causes real harm and is a punishable offense under Ethiopian law.',
      am: 'የግል ፎቶዎችን ያለ ፈቃድ ማጋራት ወይም ማስፈራራት በኢትዮጵያ ህግ የሚያስቀጣ ተግባር ነው።',
    },
    source: { en: 'Source: Ethiopian Computer Crime Proclamation', am: 'ምንጭ፡ የኢትዮጵያ የኮምፒውተር ወንጀል አዋጅ' },
  },
];
