import type { Lesson } from '../content';

const menAndBoys: Lesson = {
  title: { en: 'Respect and responsibility for men and boys', am: 'ለወንዶችና ወንድ ልጆች ክብርና ኃላፊነት' },
  paragraphs: {
    en: [
      'Men and boys can help build safer families and communities. Respect means treating every person as an equal, listening to their choices, and sharing care and decisions at home.',
      'Strength is not control or violence. It can mean managing anger safely, speaking up when friends make harmful jokes, and refusing to pressure or threaten anyone. If you have caused harm, take responsibility and seek support to change your behavior.',
      'Everyone can help prevent violence, but survivors are not responsible for stopping the person who harms them. Support community efforts that protect dignity, equality, and safety for all.',
    ],
    am: [
      'ወንዶችና ወንድ ልጆች ደህንነቱ የተጠበቀ ቤተሰብና ማህበረሰብ ለመገንባት ሊረዱ ይችላሉ። መከባበር እያንዳንዱን ሰው እኩል ማየት፣ ምርጫውን ማዳመጥ፣ እና የቤት እንክብካቤንና ውሳኔዎችን በጋራ መካፈል ማለት ነው።',
      'ጥንካሬ ቁጥጥር ወይም ጥቃት አይደለም። ቁጣን በደህና መቆጣጠር፣ ጓደኞች ጎጂ ቀልዶችን ሲያደርጉ በአክብሮት መናገር፣ እና ማንንም ከጫናና ከማስፈራራት መቆጠብ ሊሆን ይችላል። ጉዳት አድርሰው ከሆነ፣ ኃላፊነት ይውሰዱና ባህሪዎን ለመቀየር ድጋፍ ይፈልጉ።',
      'ጥቃትን ለመከላከል ሁሉም ሰው ሊረዳ ይችላል፤ ግን ጉዳት የደረሰበት ሰው ጥቃት አድራሹን የማስቆም ኃላፊነት የለበትም። የሁሉንም ክብር፣ እኩልነትና ደህንነት የሚጠብቁ የማህበረሰብ ጥረቶችን ይደግፉ።',
    ],
  },
  simple: {
    en: [
      'Men and boys can help create safe homes and communities by listening, sharing decisions, and treating people as equals.',
      'Strength is not control or violence. Speak up calmly about harmful behavior. If you cause harm, take responsibility and seek help to change.',
      'Everyone can help prevent violence, but survivors are not responsible for stopping the person who harms them.',
    ],
    am: [
      'ወንዶችና ወንድ ልጆች በማዳመጥ፣ ውሳኔዎችን በጋራ በመካፈልና ሰዎችን እኩል በማክበር ደህንነቱ የተጠበቀ ቤትና ማህበረሰብ ሊፈጥሩ ይችላሉ።',
      'ጥንካሬ ቁጥጥር ወይም ጥቃት አይደለም። ስለ ጎጂ ባህሪ በእርጋታ ይናገሩ። ጉዳት ካደረሱ ኃላፊነት ይውሰዱና ለመለወጥ እገዛ ይፈልጉ።',
      'ጥቃትን ለመከላከል ሁሉም ሊረዳ ይችላል፤ ጉዳት የደረሰበት ሰው ግን ጥቃት አድራሹን የማስቆም ኃላፊነት የለበትም።',
    ],
  },
  quiz: [
    {
      q: { en: 'What is a respectful way to share family decisions?', am: 'የቤተሰብ ውሳኔዎችን በአክብሮት የሚካፈሉበት መንገድ ምንድነው?' },
      options: [
        { text: { en: 'Listen and decide together', am: 'ማዳመጥና በጋራ መወሰን' }, ok: true },
        { text: { en: 'One person controls every decision', am: 'አንድ ሰው ሁሉንም ውሳኔ መቆጣጠር' }, ok: false },
      ],
      note: { en: 'Shared decisions respect everyone’s voice.', am: 'የጋራ ውሳኔ የሁሉንም ድምፅ ያከብራል።' },
    },
    {
      q: { en: 'What can you do when friends make harmful jokes?', am: 'ጓደኞች ጎጂ ቀልዶችን ሲያደርጉ ምን ማድረግ ይችላሉ?' },
      options: [
        { text: { en: 'Speak up calmly and support respect', am: 'በእርጋታ መናገርና መከባበርን መደገፍ' }, ok: true },
        { text: { en: 'Join in so no one thinks you are serious', am: 'ማንም ከባድ እንደሆንክ እንዳያስብ መቀላቀል' }, ok: false },
      ],
      note: { en: 'Calmly challenging harmful behavior can help change what a group accepts.', am: 'ጎጂ ባህሪን በእርጋታ መቃወም ቡድኑ የሚቀበለውን ነገር ለመቀየር ይረዳል።' },
    },
    {
      q: { en: 'Who is responsible for stopping abuse?', am: 'ጥቃትን የማስቆም ኃላፊነት የማን ነው?' },
      options: [
        { text: { en: 'The person choosing to cause harm', am: 'ጉዳት ለማድረስ የመረጠው ሰው' }, ok: true },
        { text: { en: 'The survivor', am: 'ጥቃቱ የደረሰበት ሰው' }, ok: false },
      ],
      note: { en: 'The person causing harm is responsible; survivors deserve support, not blame.', am: 'ጉዳት የሚያደርሰው ሰው ተጠያቂ ነው፤ ጥቃት የደረሰባቸው ሰዎች ድጋፍ ይገባቸዋል እንጂ ወቀሳ አይደለም።' },
    },
  ],
};

export default menAndBoys;
