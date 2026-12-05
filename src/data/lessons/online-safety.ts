import type { Lesson } from '../content';

const onlineSafety: Lesson = {
  title: { en: 'Staying safer online', am: 'በመስመር ላይ ደህንነትን መጠበቅ' },
  paragraphs: {
    en: [
      'Online spaces can help us learn and stay connected, but harassment, threats, unwanted messages, and sharing private images without permission can cause real harm. You have the right to set boundaries and ask for help.',
      'Protect accounts with unique passwords and, when available, two-step verification. Review privacy settings, limit location sharing, and be thoughtful about what personal details or images you post. Do not share someone else’s private content without permission.',
      'If someone is threatening or harassing you, save evidence only if it is safe, block or report the account if that feels right, and tell someone you trust. If your device or account may be monitored, use a safer device to seek support and avoid actions that could increase risk.',
    ],
    am: [
      'የመስመር ላይ ቦታዎች ለመማርና ለመገናኘት ይረዳሉ፤ ነገር ግን ትንኮሳ፣ ማስፈራራት፣ ያልተፈለጉ መልዕክቶችና የግል ምስሎችን ያለፈቃድ ማጋራት እውነተኛ ጉዳት ሊያደርሱ ይችላሉ። ወሰን የማስቀመጥና እገዛ የመጠየቅ መብት አለዎት።',
      'ለመለያዎችዎ የተለያዩ ጠንካራ የይለፍ ቃላት ይጠቀሙ፤ ካለም ባለሁለት ደረጃ ማረጋገጫን ያብሩ። የግላዊነት ቅንብሮችን ይመልከቱ፣ የቦታ ማጋራትን ይገድቡ፣ እና የግል መረጃን ወይም ምስሎችን ከማጋራትዎ በፊት ያስቡ። የሌላ ሰውን የግል ይዘት ያለፈቃድ አያጋሩ።',
      'አንድ ሰው እያስፈራራዎት ወይም እያንገላታዎት ከሆነ፣ ደህንነቱ ከተጠበቀ ማስረጃ ያስቀምጡ፣ አካውንቱን ማገድ ወይም ሪፖርት ማድረግ እንደሚመችዎት ያድርጉ፣ እና የሚታመን ሰው ያነጋግሩ። ስልክዎ ወይም አካውንትዎ እየተከታተለ ሊሆን ከቻለ፣ ድጋፍ ለመፈለግ ደህንነቱ የተጠበቀ ሌላ መሳሪያ ይጠቀሙ፤ አደጋን ሊያባብስ የሚችል እርምጃ አይውሰዱ።',
    ],
  },
  simple: {
    en: [
      'Online harassment, threats, and sharing private images without permission can cause real harm. You can set boundaries and ask for help.',
      'Use strong, different passwords, check privacy settings, and limit location sharing. Do not share another person’s private content without permission.',
      'If it is safe, save evidence and block or report the account. Tell someone you trust. If your device may be monitored, seek help from a safer device.',
    ],
    am: [
      'በመስመር ላይ ትንኮሳ፣ ማስፈራራትና የግል ምስሎችን ያለፈቃድ ማጋራት እውነተኛ ጉዳት ያደርሳሉ። ወሰን ማስቀመጥና እገዛ መጠየቅ ይችላሉ።',
      'ጠንካራና የተለያዩ የይለፍ ቃላትን ይጠቀሙ፣ የግላዊነት ቅንብሮችን ይመልከቱ፣ የቦታ ማጋራትንም ይገድቡ። የሌላ ሰውን የግል ይዘት ያለፈቃድ አያጋሩ።',
      'ደህንነቱ ከተጠበቀ ማስረጃ ያስቀምጡ፣ አካውንቱን ያግዱ ወይም ሪፖርት ያድርጉ። የሚታመን ሰው ያነጋግሩ። መሳሪያዎ እየተከታተለ ከሆነ ደህንነቱ ከተጠበቀ ሌላ መሳሪያ እገዛ ይፈልጉ።',
    ],
  },
  quiz: [
    {
      q: { en: 'Should you share someone’s private image without permission?', am: 'የሌላ ሰውን የግል ምስል ያለፈቃድ ማጋራት ይገባል?' },
      options: [
        { text: { en: 'No, respect their privacy', am: 'አይ፣ ግላዊነታቸውን ያክብሩ' }, ok: true },
        { text: { en: 'Yes, if it was sent to you', am: 'አዎ፣ ወደ እርስዎ የተላከ ከሆነ' }, ok: false },
      ],
      note: { en: 'Receiving private content does not give permission to share it.', am: 'የግል ይዘት መቀበል የማጋራት ፈቃድ አይሰጥም።' },
    },
    {
      q: { en: 'What can help protect an online account?', am: 'የመስመር ላይ አካውንትን ለመጠበቅ ምን ይረዳል?' },
      options: [
        { text: { en: 'A unique password and two-step verification', am: 'የተለየ የይለፍ ቃልና ባለሁለት ደረጃ ማረጋገጫ' }, ok: true },
        { text: { en: 'Using the same simple password everywhere', am: 'በሁሉም ቦታ አንድ ቀላል የይለፍ ቃል መጠቀም' }, ok: false },
      ],
      note: { en: 'Unique passwords and extra verification make accounts harder to access without permission.', am: 'የተለያዩ የይለፍ ቃላትና ተጨማሪ ማረጋገጫ ያለፈቃድ ወደ አካውንት መግባትን ያስቸግራሉ።' },
    },
    {
      q: { en: 'What if your device may be monitored?', am: 'መሳሪያዎ እየተከታተለ ሊሆን ከቻለ ምን ያደርጋሉ?' },
      options: [
        { text: { en: 'Seek support using a safer device if possible', am: 'ከተቻለ ደህንነቱ በተጠበቀ ሌላ መሳሪያ እገዛ ይፈልጉ' }, ok: true },
        { text: { en: 'Make changes that could alert the person monitoring it', am: 'እየተከታተለ ላለው ሰው ሊያሳውቅ የሚችል ለውጥ ያድርጉ' }, ok: false },
      ],
      note: { en: 'Choose steps that do not increase your risk; a trusted support worker can help.', am: 'አደጋዎን የማያባብሱ እርምጃዎችን ይምረጡ፤ የሚታመን የድጋፍ ሰራተኛ ሊረዳ ይችላል።' },
    },
  ],
};

export default onlineSafety;
