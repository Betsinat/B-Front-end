import type { Lesson } from '../content';

const consent: Lesson = {
  title: { en: 'Consent and choice', am: 'ፈቃደኝነትና ምርጫ' },
  paragraphs: {
    en: [
      'Consent is a clear, freely given agreement to a specific activity. It must come without pressure, threats, manipulation, or fear. Silence or not resisting is not the same as saying yes.',
      'A person can change their mind at any time. Agreement to one thing does not mean agreement to something else, and being in a relationship or married does not remove the need for consent.',
      'Consent requires that each person is able to choose. If someone is asleep, unconscious, or too affected by alcohol or drugs to understand and decide, they cannot give consent. When unsure, stop and ask respectfully.',
    ],
    am: [
      'ፈቃደኝነት ለተወሰነ ተግባር በግልጽና በነፃ የሚሰጥ ስምምነት ነው። ጫና፣ ማስፈራራት፣ ማታለል ወይም ፍርሃት ሳይኖር መሰጠት አለበት። ዝምታ ወይም አለመቃወም አዎ ማለት አይደለም።',
      'ሰው በማንኛውም ጊዜ ሃሳቡን መቀየር ይችላል። ለአንድ ነገር መስማማት ለሌላ ነገር መስማማት አይደለም፤ በግንኙነት ውስጥ መሆን ወይም ትዳር ፈቃደኝነትን አያስቀርም።',
      'ፈቃደኝነት እያንዳንዱ ሰው በነፃ መወሰን እንዲችል ይፈልጋል። ሰው ተኝቶ፣ ራሱን ስቶ ወይም በአልኮል ወይም በአደንዛዥ ዕፅ ምክንያት መረዳትና መወሰን ካልቻለ ፈቃድ መስጠት አይችልም። እርግጠኛ ካልሆኑ በአክብሮት ያቁሙና ይጠይቁ።',
    ],
  },
  simple: {
    en: [
      'Consent is a clear, freely given yes to a specific activity. Pressure, threats, or fear mean it is not freely given.',
      'Anyone can change their mind at any time. Saying yes to one thing does not mean yes to everything.',
      'A person must be awake and able to decide. If you are unsure, stop and ask.',
    ],
    am: [
      'ፈቃደኝነት ለተወሰነ ተግባር በነፃ የሚሰጥ ግልጽ አዎ ማለት ነው። ጫና፣ ማስፈራራት ወይም ፍርሃት ካለ በነፃ አልተሰጠም።',
      'ማንም ሰው በማንኛውም ጊዜ ሃሳቡን መቀየር ይችላል። ለአንድ ነገር አዎ ማለት ለሁሉም ነገር አዎ ማለት አይደለም።',
      'ሰው ነቅቶና መወሰን ችሎ መሆን አለበት። እርግጠኛ ካልሆኑ ያቁሙና ይጠይቁ።',
    ],
  },
  quiz: [
    {
      q: { en: 'What does consent need to be?', am: 'ፈቃደኝነት ምን መሆን አለበት?' },
      options: [
        { text: { en: 'Clear and freely given', am: 'ግልጽና በነፃ የተሰጠ' }, ok: true },
        { text: { en: 'Assumed from silence', am: 'ከዝምታ የሚገመት' }, ok: false },
      ],
      note: { en: 'Silence or not resisting is not consent.', am: 'ዝምታ ወይም አለመቃወም ፈቃደኝነት አይደለም።' },
    },
    {
      q: { en: 'Can someone change their mind after saying yes?', am: 'አዎ ካለ በኋላ ሰው ሃሳቡን መቀየር ይችላል?' },
      options: [
        { text: { en: 'Yes, at any time', am: 'አዎ፣ በማንኛውም ጊዜ' }, ok: true },
        { text: { en: 'No, the first answer is final', am: 'አይችልም፣ የመጀመሪያው መልስ የመጨረሻ ነው' }, ok: false },
      ],
      note: { en: 'Consent can be withdrawn at any time.', am: 'ፈቃደኝነት በማንኛውም ጊዜ ሊነሳ ይችላል።' },
    },
    {
      q: { en: 'What should you do if you are unsure someone agrees?', am: 'ሰውየው መስማማቱን ካላወቁ ምን ማድረግ አለብዎት?' },
      options: [
        { text: { en: 'Stop and ask respectfully', am: 'በአክብሮት ማቆምና መጠየቅ' }, ok: true },
        { text: { en: 'Continue and assume it is fine', am: 'መቀጠልና ችግር እንደሌለ መገመት' }, ok: false },
      ],
      note: { en: 'When there is doubt, pause and make space for a free choice.', am: 'ጥርጣሬ ሲኖር ቆም ብለው በነፃ ምርጫ እንዲደረግ ቦታ ይስጡ።' },
    },
  ],
};

export default consent;
