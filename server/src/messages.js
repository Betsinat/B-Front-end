/**
 * Fixed bilingual texts. DRAFTS: a native Amharic speaker with GBV-support
 * experience must review every Amharic line before launch.
 *
 * {emergency} (police) and {medical} (ambulance) are filled from shared/referrals.json at boot,
 * so a phone number is never hard-coded here.
 */

const CRISIS = {
  danger: {
    en: 'Thank you for telling me. Your safety matters most, and what is happening is not your fault. If you are in danger right now, you can call the police on {emergency}. You can also talk privately and for free to the services below. You choose what happens next.',
    am: 'ስለነገሩኝ አመሰግናለሁ። ከሁሉም በላይ የእርስዎ ደህንነት አስፈላጊ ነው፤ እየደረሰ ያለው ነገር የእርስዎ ጥፋት አይደለም። አሁን አደጋ ላይ ከሆኑ ለፖሊስ በ{emergency} መደወል ይችላሉ። ከታች ካሉት አገልግሎቶች ጋር በሚስጥርና በነፃ መነጋገርም ይችላሉ። ቀጣዩን የሚወስኑት እርስዎ ነዎት።',
  },
  self_harm: {
    en: "Thank you for telling me. I'm glad you reached out. What you are feeling matters, and you don't have to carry it alone. If you might hurt yourself right now, you can call {medical} for an ambulance or go to the nearest health center. You can also talk privately to the services below. You deserve support.",
    am: 'ስለነገሩኝ አመሰግናለሁ። ስለጻፉልኝ ደስ ብሎኛል። የሚሰማዎት ስሜት አስፈላጊ ነው፤ ብቻዎን መሸከም አይጠበቅብዎትም። አሁን ራስዎን ሊጎዱ የሚችሉ ከሆነ ለአምቡላንስ በ{medical} መደወል ወይም በአቅራቢያዎ ወዳለው ጤና ጣቢያ መሄድ ይችላሉ። ከታች ካሉት አገልግሎቶች ጋር በሚስጥር መነጋገርም ይችላሉ። ድጋፍ ይገባዎታል።',
  },
  child: {
    en: "Thank you for speaking up. A child's safety matters, and harm to a child is never the child's fault. If a child is in danger right now, you can call the police on {emergency}. You can also talk privately to the services below about what to do next.",
    am: 'ስለተናገሩ አመሰግናለሁ። የልጅ ደህንነት አስፈላጊ ነው፤ በልጅ ላይ የሚደርስ ጉዳት በፍጹም የልጁ ጥፋት አይደለም። አንድ ልጅ አሁን አደጋ ላይ ከሆነ ለፖሊስ በ{emergency} መደወል ይችላሉ። ቀጥሎ ምን ማድረግ እንደሚቻል ከታች ካሉት አገልግሎቶች ጋር በሚስጥር መነጋገርም ይችላሉ።',
  },
};

const FALLBACK = {
  en: "I'm not able to answer that well. You can read the lessons, or talk privately to one of the services below.",
  am: 'ለዚህ ጥያቄ ጥሩ መልስ መስጠት አልችልም። ትምህርቶቹን ማንበብ ወይም ከታች ካሉት አገልግሎቶች ጋር በሚስጥር መነጋገር ይችላሉ።',
};

/** Referral categories shown for each crisis category. */
export const CRISIS_REFERRAL_CATEGORIES = {
  danger: ['emergency', 'gbv'],
  // No verified mental-health line exists yet (see shared/referrals.json); emergency lines are shown until one is added.
  self_harm: ['mental_health', 'emergency'],
  child: ['child', 'emergency'],
};

export function createMessages({ emergencyPhone, medicalPhone = emergencyPhone }) {
  const fill = (s) => s.replaceAll('{emergency}', emergencyPhone).replaceAll('{medical}', medicalPhone);
  return {
    crisis: (category, lang) => fill(CRISIS[category][lang]),
    fallback: (lang) => FALLBACK[lang],
  };
}
