import type { Lesson } from '../content';

const supportingOthers: Lesson = {
  title: { en: 'Supporting someone with care', am: 'ሰውን በእንክብካቤ መርዳት' },
  paragraphs: {
    en: [
      'If someone tells you they are experiencing harm, listen calmly and believe them. Thank them for trusting you, remind them the harm is not their fault, and let them decide what they want to share.',
      'Ask what would help and respect their choices. Avoid blaming questions, pressure to leave or report, or promising to fix everything. Offer practical support, such as helping them contact a service, only if they want it.',
      'Do not confront the person causing harm if that could increase danger. Keep what they share private unless someone is in immediate danger or a child needs protection; explain any limits to privacy before sharing. If urgent danger exists, seek emergency or qualified local support.',
    ],
    am: [
      'አንድ ሰው ጉዳት እየደረሰበት እንደሆነ ከነገርዎት፣ በእርጋታ ያዳምጡና ያምኑት። ስለታመነዎት አመስግኑት፣ ጉዳቱ የእርሱ ጥፋት እንዳልሆነ ያሳስቡት፣ እና ምን ማጋራት እንደሚፈልግ እርሱ እንዲወስን ይፍቀዱ።',
      'ምን ሊረዳ እንደሚችል ይጠይቁና ምርጫውን ያክብሩ። የሚወቅሱ ጥያቄዎችን፣ እንዲሄድ ወይም ሪፖርት እንዲያደርግ ጫና ማድረግን፣ ወይም ሁሉንም ነገር እፈታለሁ ማለትን ያስወግዱ። እርሱ ከፈለገ አገልግሎት ለማነጋገር እንደመርዳት ተግባራዊ ድጋፍ ያቅርቡ።',
      'ይህ አደጋን ካባዛ ጉዳት እያደረሰ ያለውን ሰው አይጋፈጡ። አሁን ያለ አደጋ ካልሆነ ወይም ልጅ ጥበቃ ካላስፈለገው በስተቀር የተነገረዎትን በሚስጥር ይያዙ፤ ከማጋራትዎ በፊት የግላዊነት ገደቦችን ያብራሩ። አስቸኳይ አደጋ ካለ የአስቸኳይ ወይም ብቁ የአካባቢ ድጋፍ ይፈልጉ።',
    ],
  },
  simple: {
    en: [
      'Listen calmly, believe them, and remind them the harm is not their fault. Let them choose what to share.',
      'Ask what would help and respect their choices. Do not blame, pressure, or promise to fix everything.',
      'Keep their story private, except when someone is in immediate danger or a child needs protection. Seek qualified help if needed.',
    ],
    am: [
      'በእርጋታ ያዳምጡ፣ ያምኑት፣ እና ጉዳቱ የእርሱ ጥፋት እንዳልሆነ ያሳስቡት። ምን ማጋራት እንደሚፈልግ እርሱ ይወስን።',
      'ምን ሊረዳ እንደሚችል ይጠይቁና ምርጫውን ያክብሩ። አይውቀሱ፣ ጫና አያድርጉ፣ ሁሉንም እፈታለሁም አይበሉ።',
      'አሁን አደጋ ካልሆነ ወይም ልጅ ጥበቃ ካላስፈለገው በስተቀር የነገሩዎትን በሚስጥር ይያዙ። ካስፈለገ ብቁ እገዛ ይፈልጉ።',
    ],
  },
  quiz: [
    {
      q: { en: 'What is a helpful response when someone shares harm?', am: 'አንድ ሰው ጉዳት እንደደረሰበት ሲነግርዎት የሚረዳው ምላሽ ምንድነው?' },
      options: [
        { text: { en: 'Listen, believe them, and avoid blame', am: 'ማዳመጥ፣ ማመንና ወቀሳን ማስወገድ' }, ok: true },
        { text: { en: 'Ask why they did not prevent it', am: 'ለምን አልከለከሉትም ብሎ መጠየቅ' }, ok: false },
      ],
      note: { en: 'A calm, believing response helps someone feel heard and respected.', am: 'በእርጋታ ማዳመጥና ማመን ሰውየው እንደተሰማና እንደተከበረ እንዲሰማው ይረዳል።' },
    },
    {
      q: { en: 'Who should decide what support to accept?', am: 'ምን ድጋፍ እንደሚቀበል ማን መወሰን አለበት?' },
      options: [
        { text: { en: 'The person seeking support', am: 'ድጋፍ የሚፈልገው ሰው' }, ok: true },
        { text: { en: 'The helper, without asking', am: 'ረዳቱ፣ ሳይጠይቅ' }, ok: false },
      ],
      note: { en: 'Respecting choice helps restore control and dignity.', am: 'ምርጫን ማክበር የመወሰን ነፃነትንና ክብርን ለመመለስ ይረዳል።' },
    },
    {
      q: { en: 'When might you need to share information or seek urgent help?', am: 'መረጃ ማጋራት ወይም አስቸኳይ እገዛ መፈለግ መቼ ሊያስፈልግ ይችላል?' },
      options: [
        { text: { en: 'When someone is in immediate danger or a child needs protection', am: 'አንድ ሰው አሁን አደጋ ላይ ሲሆን ወይም ልጅ ጥበቃ ሲያስፈልገው' }, ok: true },
        { text: { en: 'Whenever you are curious about their story', am: 'ስለ ታሪካቸው ለማወቅ በፈለጉ ጊዜ' }, ok: false },
      ],
      note: { en: 'Explain privacy limits, and involve qualified support when safety requires it.', am: 'የግላዊነት ገደቦችን ያብራሩ፤ ደህንነት ሲያስፈልግ ብቁ ድጋፍ ያካትቱ።' },
    },
  ],
};

export default supportingOthers;
