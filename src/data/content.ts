import type { Bilingual } from '../store';
import type { IconName } from '../components/Icon';
import healthyRelationships from './lessons/healthy-relationships';
import whatIsGbv from './lessons/what-is-gbv';
import consent from './lessons/consent';
import yourRights from './lessons/your-rights';
import harmfulPractices from './lessons/harmful-practices';
import onlineSafety from './lessons/online-safety';
import supportingOthers from './lessons/supporting-others';
import menAndBoys from './lessons/men-and-boys';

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

export const TOPICS: Topic[] = [
  { id: 'what-is-gbv', icon: 'menu_book', tone: 'primary', minutes: 4, title: { en: 'What is GBV', am: 'ጾታዊ ጥቃት ምንድነው?' }, lesson: whatIsGbv },
  { id: 'healthy-relationships', icon: 'handshake', tone: 'primary', minutes: 5, title: { en: 'Healthy relationships', am: 'ጤናማ ግንኙነቶች' }, lesson: healthyRelationships },
  { id: 'consent', icon: 'verified_user', tone: 'primary', minutes: 3, title: { en: 'Consent', am: 'ፈቃደኝነት' }, lesson: consent },
  { id: 'your-rights', icon: 'balance', tone: 'secondary', minutes: 6, title: { en: 'Your rights', am: 'መብቶችዎ' }, lesson: yourRights },
  { id: 'harmful-practices', icon: 'shield', tone: 'secondary', minutes: 5, title: { en: 'Harmful practices', am: 'ጎጂ ልማዶች' }, lesson: harmfulPractices },
  { id: 'online-safety', icon: 'lock', tone: 'tertiary', minutes: 4, title: { en: 'Online safety', am: 'የበይነመረብ ደህንነት' }, lesson: onlineSafety },
  { id: 'supporting-others', icon: 'volunteer_activism', tone: 'primary', minutes: 4, title: { en: 'Supporting others', am: 'ሌሎችን መርዳት' }, lesson: supportingOthers },
  { id: 'men-and-boys', icon: 'groups', tone: 'tertiary', minutes: 5, title: { en: 'For men and boys', am: 'ለወንዶችና ልጆች' }, lesson: menAndBoys },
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
      en: 'Sharing private photos or threatening someone online causes real harm. Whether a particular act is illegal depends on the circumstances; a qualified local legal service can explain available options.',
      am: 'የግል ፎቶዎችን ያለ ፈቃድ ማጋራት ወይም ማስፈራራት እውነተኛ ጉዳት ያደርሳል። አንድ ተግባር ሕገወጥ መሆኑ በሁኔታው ላይ ይመሰረታል፤ ብቁ የአካባቢ የሕግ አገልግሎት ያሉ አማራጮችን ሊያብራራ ይችላል።',
    },
    source: { en: 'Source: Ethiopian Computer Crime Proclamation', am: 'ምንጭ፡ የኢትዮጵያ የኮምፒውተር ወንጀል አዋጅ' },
  },
];
