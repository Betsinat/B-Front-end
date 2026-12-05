import type { Lesson } from '../content';

const yourRights: Lesson = {
  title: { en: 'Knowing your rights', am: 'መብቶችዎን ማወቅ' },
  paragraphs: {
    en: [
      'Every person deserves dignity, safety, and equal treatment. Your rights do not disappear because of your age, gender, disability, relationship status, or where you live.',
      'You have the right to make choices about your body and to seek healthcare, education, and support without violence or humiliation. No one should force you into sex, marriage, or a harmful practice.',
      'If you need help, you can speak with someone you trust or contact a local legal aid, health, or protection service. Laws and services can vary, so a qualified local advocate can explain options. If you are in immediate danger, prioritize getting to a safer place.',
    ],
    am: [
      'እያንዳንዱ ሰው ክብር፣ ደህንነትና እኩል አያያዝ ይገባዋል። መብቶችዎ በዕድሜዎ፣ በጾታዎ፣ በአካል ጉዳትዎ፣ በግንኙነት ሁኔታዎ ወይም በሚኖሩበት ቦታ ምክንያት አይጠፉም።',
      'ስለ ሰውነትዎ ውሳኔ የመስጠት፣ እና ያለ ጥቃት ወይም ውርደት የጤና፣ የትምህርትና የድጋፍ አገልግሎት የመፈለግ መብት አለዎት። ማንም ሰው ወሲብ፣ ጋብቻ ወይም ጎጂ ልማድ እንዲፈጽሙ ሊያስገድድዎት አይገባም።',
      'እገዛ ካስፈለገዎት የሚታመን ሰው ማነጋገር ወይም የአካባቢ የሕግ እርዳታ፣ የጤና ወይም የጥበቃ አገልግሎትን መፈለግ ይችላሉ። ሕጎችና አገልግሎቶች ሊለያዩ ስለሚችሉ፣ ብቁ የአካባቢ አማካሪ አማራጮችዎን ሊያብራራ ይችላል። አሁን አደጋ ላይ ከሆኑ ወደ ደህንነት ቦታ መሄድን ቅድሚያ ይስጡ።',
    ],
  },
  simple: {
    en: [
      'Everyone deserves dignity, safety, and equal treatment. Your rights do not depend on your identity or relationship.',
      'You can make choices about your body and seek care and support. No one should force you into sex, marriage, or harm.',
      'A trusted person or local legal, health, or protection service may explain ways to get help. If danger is immediate, move toward safety.',
    ],
    am: [
      'ሁሉም ሰው ክብር፣ ደህንነትና እኩል አያያዝ ይገባዋል። መብቶችዎ በማንነትዎ ወይም በግንኙነትዎ ላይ አይመሰረቱም።',
      'ስለ ሰውነትዎ መወሰን፣ እንክብካቤና ድጋፍ መፈለግ ይችላሉ። ማንም ሰው ወሲብ፣ ጋብቻ ወይም ጉዳት እንዲደርስብዎት ሊያስገድድዎት አይገባም።',
      'የሚታመን ሰው ወይም የአካባቢ የሕግ፣ የጤና ወይም የጥበቃ አገልግሎት እገዛ ለማግኘት መንገዶችን ሊያብራራ ይችላል። አሁን አደጋ ካለ ወደ ደህንነት ይሂዱ።',
    ],
  },
  quiz: [
    {
      q: { en: 'Do people lose their rights because they are married?', am: 'ሰው ትዳር ስላለው መብቶቹን ያጣል?' },
      options: [
        { text: { en: 'No, everyone keeps their rights', am: 'አይ፣ ሁሉም ሰው መብቶቹን ይጠብቃል' }, ok: true },
        { text: { en: 'Yes, a spouse decides for them', am: 'አዎ፣ የትዳር አጋሩ በምትኩ ይወስናል' }, ok: false },
      ],
      note: { en: 'Relationship status does not remove a person’s dignity or rights.', am: 'የግንኙነት ሁኔታ የሰውን ክብርና መብት አያስወግድም።' },
    },
    {
      q: { en: 'Who can help explain local legal options?', am: 'የአካባቢ የሕግ አማራጮችን ማን ሊያብራራ ይችላል?' },
      options: [
        { text: { en: 'A qualified local legal aid advocate', am: 'ብቁ የአካባቢ የሕግ እርዳታ አማካሪ' }, ok: true },
        { text: { en: 'Someone guessing without local knowledge', am: 'የአካባቢ እውቀት ሳይኖረው የሚገምት ሰው' }, ok: false },
      ],
      note: { en: 'Local laws and services vary; seek guidance from a qualified source.', am: 'የአካባቢ ሕጎችና አገልግሎቶች ይለያያሉ፤ ከብቁ ምንጭ መመሪያ ይፈልጉ።' },
    },
    {
      q: { en: 'What matters most if you are in immediate danger?', am: 'አሁን አደጋ ላይ ከሆኑ ቅድሚያ የሚሰጠው ምንድነው?' },
      options: [
        { text: { en: 'Moving toward a safer place if you can', am: 'ከቻሉ ወደ ደህንነት ቦታ መሄድ' }, ok: true },
        { text: { en: 'Waiting until you know every legal detail', am: 'ሁሉንም የሕግ ዝርዝር እስኪያውቁ መጠበቅ' }, ok: false },
      ],
      note: { en: 'Immediate safety comes first; advice and options can follow.', am: 'የአሁኑ ደህንነት ቅድሚያ ነው፤ ምክርና አማራጮች በኋላ ሊከተሉ ይችላሉ።' },
    },
  ],
};

export default yourRights;
