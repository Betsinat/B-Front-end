import type { Lesson } from '../content';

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

export default healthyRelationships;
