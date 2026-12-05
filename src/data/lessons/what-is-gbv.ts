import type { Lesson } from '../content';

const whatIsGbv: Lesson = {
  title: { en: 'Understanding gender-based violence', am: 'ጾታዊ ጥቃትን መረዳት' },
  paragraphs: {
    en: [
      'Gender-based violence (GBV) is harm directed at someone because of their sex, gender, or the unequal power they face. It can affect people of any gender and can happen at home, at school, at work, or online.',
      'GBV can be physical, sexual, emotional, or economic. Threats, humiliation, forced sex, restricting someone’s movement, and controlling their money can all cause harm. Abuse is never the survivor’s fault.',
      'Everyone deserves safety, dignity, and choice. If you or someone you know may be unsafe, consider speaking with a trusted person or a local support service. Choose a safe time and way to reach out.',
    ],
    am: [
      'ጾታዊ ጥቃት በጾታ፣ በፆታ ማንነት ወይም ባለ እኩል ያልሆነ የሥልጣን ግንኙነት ምክንያት በሰው ላይ የሚደርስ ጉዳት ነው። በማንኛውም ጾታ ላይ ሊደርስ እና በቤት፣ በትምህርት ቦታ፣ በሥራ ቦታ ወይም በመስመር ላይ ሊከሰት ይችላል።',
      'ጥቃቱ አካላዊ፣ ወሲባዊ፣ ስሜታዊ ወይም ኢኮኖሚያዊ ሊሆን ይችላል። ማስፈራራት፣ ማዋረድ፣ ያለፈቃድ ወሲብ፣ እንቅስቃሴን መገደብ እና ገንዘብን መቆጣጠር ጉዳት ያስከትላሉ። ጥቃቱ የተጎጂው ጥፋት አይደለም።',
      'ሁሉም ሰው ደህንነት፣ ክብርና የመምረጥ መብት ይገባዋል። እርስዎ ወይም የሚያውቁት ሰው አደጋ ላይ ሊሆን ከቻለ፣ የሚታመን ሰውን ወይም የአካባቢ ድጋፍ አገልግሎትን ለማነጋገር ያስቡ። ደህንነት ያለውን ጊዜና መንገድ ይምረጡ።',
    ],
  },
  simple: {
    en: [
      'GBV is harm linked to gender or unequal power. It can happen to anyone, in person or online.',
      'It can include physical harm, forced sex, threats, insults, or controlling money. It is never the survivor’s fault.',
      'Everyone deserves safety and choice. A trusted person or local support service may be able to help.',
    ],
    am: [
      'ጾታዊ ጥቃት ከጾታ ወይም ከእኩል ካልሆነ ሥልጣን ጋር የተያያዘ ጉዳት ነው። በማንኛውም ሰው ላይ በአካል ወይም በመስመር ላይ ሊደርስ ይችላል።',
      'አካላዊ ጉዳት፣ ያለፈቃድ ወሲብ፣ ማስፈራራት፣ ስድብ ወይም ገንዘብን መቆጣጠር ሊያካትት ይችላል። የተጎጂው ጥፋት አይደለም።',
      'ሁሉም ሰው ደህንነትና የመምረጥ መብት ይገባዋል። የሚታመን ሰው ወይም የአካባቢ ድጋፍ ሊረዳ ይችላል።',
    ],
  },
  quiz: [
    {
      q: { en: 'Who can experience gender-based violence?', am: 'ጾታዊ ጥቃት በማን ላይ ሊደርስ ይችላል?' },
      options: [
        { text: { en: 'People of any gender', am: 'በማንኛውም ጾታ ላይ' }, ok: true },
        { text: { en: 'Only people of one gender', am: 'በአንድ ጾታ ላይ ብቻ' }, ok: false },
      ],
      note: { en: 'GBV can affect anyone, although some groups face greater risks.', am: 'ጾታዊ ጥቃት በማንም ላይ ሊደርስ ይችላል፤ አንዳንድ ቡድኖች ግን የበለጠ አደጋ ይገጥማቸዋል።' },
    },
    {
      q: { en: 'Which can be a form of GBV?', am: 'ከሚከተሉት ውስጥ የጾታዊ ጥቃት አይነት ሊሆን የሚችለው የትኛው ነው?' },
      options: [
        { text: { en: 'Threatening or controlling someone’s money', am: 'ሰውን ማስፈራራት ወይም ገንዘቡን መቆጣጠር' }, ok: true },
        { text: { en: 'Respectfully sharing a decision', am: 'ውሳኔን በአክብሮት በጋራ መወሰን' }, ok: false },
      ],
      note: { en: 'Harm can be physical, sexual, emotional, or economic.', am: 'ጉዳት አካላዊ፣ ወሲባዊ፣ ስሜታዊ ወይም ኢኮኖሚያዊ ሊሆን ይችላል።' },
    },
    {
      q: { en: 'Who is responsible for abuse?', am: 'ለጥቃቱ ተጠያቂው ማን ነው?' },
      options: [
        { text: { en: 'The person choosing to cause harm', am: 'ጉዳት ለማድረስ የመረጠው ሰው' }, ok: true },
        { text: { en: 'The person experiencing it', am: 'ጥቃቱ የደረሰበት ሰው' }, ok: false },
      ],
      note: { en: 'Abuse is never the survivor’s fault.', am: 'ጥቃቱ የተጎጂው ጥፋት ፈጽሞ አይደለም።' },
    },
  ],
};

export default whatIsGbv;
