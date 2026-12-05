import type { Lesson } from '../content';

const harmfulPractices: Lesson = {
  title: { en: 'Understanding harmful practices', am: 'ጎጂ ልማዶችን መረዳት' },
  paragraphs: {
    en: [
      'A harmful practice is a tradition or behavior that damages someone’s health, safety, dignity, or ability to choose. A practice being familiar or longstanding does not make harm acceptable.',
      'Examples can include child or forced marriage and female genital cutting. These practices can cause lasting physical and emotional harm and can interrupt education and future choices. No child is responsible for adults’ decisions.',
      'If you are worried that someone may be at risk, listen without blame and seek help from a trusted adult or a qualified local protection or health service. Avoid confronting people if doing so could increase danger; make a safety plan with someone trained to help.',
    ],
    am: [
      'ጎጂ ልማድ የሰውን ጤና፣ ደህንነት፣ ክብር ወይም የመምረጥ ችሎታ የሚጎዳ ባህል ወይም ባህሪ ነው። አንድ ልማድ የቆየ ወይም የተለመደ መሆኑ ጉዳቱን ተቀባይነት ያለው አያደርገውም።',
      'ምሳሌዎች የሕፃናት ወይም የግድ ጋብቻን እና የሴት ልጅ ግርዛትን ሊያካትቱ ይችላሉ። እነዚህ ልማዶች ዘላቂ አካላዊና ስሜታዊ ጉዳት ሊያደርሱ፣ ትምህርትንና የወደፊት ምርጫዎችንም ሊገድቡ ይችላሉ። ልጅ ለአዋቂዎች ውሳኔ ተጠያቂ አይደለም።',
      'አንድ ሰው አደጋ ላይ ሊሆን እንደሚችል ካሳሰበዎት፣ ያለ ወቀሳ ያዳምጡና ከሚታመን አዋቂ ወይም ብቁ የአካባቢ ጥበቃ ወይም የጤና አገልግሎት እገዛ ይፈልጉ። ሰዎችን መጋፈጥ አደጋን ካባዛ ያንን ያስወግዱ፤ ለመርዳት ከሰለጠነ ሰው ጋር የደህንነት እቅድ ያዘጋጁ።',
    ],
  },
  simple: {
    en: [
      'A harmful practice damages health, safety, dignity, or choice. Being traditional does not make harm acceptable.',
      'Child or forced marriage and female genital cutting can cause lasting harm. Children are not to blame for adults’ decisions.',
      'If someone may be at risk, listen without blame and seek help from a trusted adult or qualified local service. Do not act in a way that could increase danger.',
    ],
    am: [
      'ጎጂ ልማድ ጤናን፣ ደህንነትን፣ ክብርን ወይም ምርጫን ይጎዳል። ባህላዊ መሆኑ ጉዳቱን ተቀባይነት ያለው አያደርገውም።',
      'የሕፃናት ወይም የግድ ጋብቻና የሴት ልጅ ግርዛት ዘላቂ ጉዳት ሊያደርሱ ይችላሉ። ልጆች ለአዋቂዎች ውሳኔ ተጠያቂ አይደሉም።',
      'አንድ ሰው አደጋ ላይ ከሆነ ያለ ወቀሳ ያዳምጡና ከሚታመን አዋቂ ወይም ብቁ የአካባቢ አገልግሎት እገዛ ይፈልጉ። አደጋን የሚያባብስ ነገር አያድርጉ።',
    ],
  },
  quiz: [
    {
      q: { en: 'Does a long-standing tradition make a harmful practice safe?', am: 'ልማድ ለረጅም ጊዜ የቆየ መሆኑ ጎጂውን ተግባር ደህንነቱ የተጠበቀ ያደርገዋል?' },
      options: [
        { text: { en: 'No, harm is still harm', am: 'አይ፣ ጉዳት አሁንም ጉዳት ነው' }, ok: true },
        { text: { en: 'Yes, if people are used to it', am: 'አዎ፣ ሰዎች ከለመዱት' }, ok: false },
      ],
      note: { en: 'A practice should be judged by its effects on people’s wellbeing and choices.', am: 'ልማድ በሰዎች ደህንነትና ምርጫ ላይ ባለው ተጽዕኖ መገምገም አለበት።' },
    },
    {
      q: { en: 'Who is responsible for adults’ decisions that put a child at risk?', am: 'ልጅን አደጋ ላይ ለሚጥሉ የአዋቂዎች ውሳኔዎች ተጠያቂው ማን ነው?' },
      options: [
        { text: { en: 'The adults who make those decisions', am: 'እነዚያን ውሳኔዎች የሚያደርጉት አዋቂዎች' }, ok: true },
        { text: { en: 'The child', am: 'ልጁ' }, ok: false },
      ],
      note: { en: 'Children are never to blame for adults’ choices.', am: 'ልጆች ለአዋቂዎች ምርጫ ፈጽሞ ተጠያቂ አይደሉም።' },
    },
    {
      q: { en: 'What is a safer first step when someone may be at risk?', am: 'አንድ ሰው አደጋ ላይ ሊሆን ሲችል ደህንነቱ የተጠበቀ የመጀመሪያ እርምጃ ምንድነው?' },
      options: [
        { text: { en: 'Listen without blame and seek qualified support', am: 'ያለ ወቀሳ ማዳመጥና ብቁ ድጋፍ መፈለግ' }, ok: true },
        { text: { en: 'Confront people even if it increases danger', am: 'አደጋን ቢያባብስም ሰዎችን መጋፈጥ' }, ok: false },
      ],
      note: { en: 'A trained local service can help plan a response that does not increase risk.', am: 'የሰለጠነ የአካባቢ አገልግሎት አደጋን የማያባብስ እቅድ ለማዘጋጀት ሊረዳ ይችላል።' },
    },
  ],
};

export default harmfulPractices;
