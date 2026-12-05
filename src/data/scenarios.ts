import type { Bilingual } from '../store';

export type ScenarioOutcome = {
  title: Bilingual;
  body: Bilingual;
  why: Bilingual;
  takeaway: Bilingual;
  lessonId: string;
};

export type ScenarioChoice = {
  label: Bilingual;
  tabLabel: Bilingual;
  result: ScenarioOutcome;
};

export type Scenario = {
  id: string;
  title: Bilingual;
  setup: Bilingual;
  quote: Bilingual;
  choices: ScenarioChoice[];
};

export const SCENARIOS: Scenario[] = [
  {
    id: 'controlling-partner',
    title: { en: "Tigist's quiet worry", am: 'የትግስት ጭንቀት' },
    setup: {
      en: 'Over coffee, your close friend Tigist mentions that her partner checks her phone every evening and gets upset when she visits her sister without asking first.',
      am: 'ቡና እየጠጣችሁ የቅርብ ጓደኛዎ ትግስት፣ አጋሯ ሁልጊዜ ማታ ስልኳን እንደሚፈትሽ እና ሳታስፈቅድ እህቷን ስትጠይቅ እንደሚቆጣ ትነግርዎታለች።',
    },
    quote: {
      en: 'She looks tired and asks quietly, "Maybe he just cares a lot?" How do you respond?',
      am: 'በድካም "ምናልባት በጣም ስለሚወደኝ ይሆን?" ብላ ትጠይቃለች። ምን መልስ ይሰጣሉ?',
    },
    choices: [
      {
        label: { en: 'Listen gently and ask how she feels', am: 'በእርጋታ አዳምጣትና ስሜቷን ጠይቃት' },
        tabLabel: { en: 'Listen', am: 'ማዳመጥ' },
        result: {
          title: { en: 'Listening opens a safe door', am: 'ማዳመጥ ደህንነቱ የተጠበቀ በር ይከፍታል' },
          body: {
            en: 'When you ask Tigist how she feels without judging her, she realizes she does not have to hide her worry. Feeling heard helps her see that checking her phone is about control, not love.',
            am: 'ትግስትን ሳይፈርዱባት ስሜቷን ሲጠይቋት ጭንቀቷን መደበቅ እንደሌለባት ትገነዘባለች። መደመጧ ስልክ መፈተሽ ፍቅር ሳይሆን ቁጥጥር መሆኑን እንድታይ ይረዳታል።',
          },
          why: {
            en: 'People facing controlling behavior often feel pressured at home. Giving your friend space to name her own feelings builds trust for whatever step she chooses next.',
            am: 'በጓደኛዎ ላይ ጫና ሲኖር ስሜቷን በነፃነት እንድትገልጽ ቦታ መስጠት መተማመንን ይገነባል።',
          },
          takeaway: {
            en: "Control over someone's phone or family visits is never a sign of love—it is an early sign of harm.",
            am: 'የሌላ ሰውን ስልክ ወይም የቤተሰብ ጉብኝት መቆጣጠር ፍቅር ሳይሆን የጉዳት ምልክት ነው።',
          },
          lessonId: 'supporting-others',
        },
      },
      {
        label: { en: 'Tell her directly that she must leave him today', am: 'ዛሬውኑ መተው እንዳለባት በቀጥታ ንገራት' },
        tabLabel: { en: 'Urge leaving', am: 'እንድትሄድ መምከር' },
        result: {
          title: { en: 'Wanting to protect her comes from care', am: 'እሷን ለመጠበቅ መፈለግ ከእንክብካቤ ነው' },
          body: {
            en: 'It is natural to want a friend to leave an unhealthy situation right away. However, telling her what she must do can make her feel overwhelmed or pull back from sharing with you.',
            am: 'ጓደኛዎ ጤናማ ካልሆነ ሁኔታ በፍጥነት እንድትወጣ መፈለግ ተፈጥሯዊ ነው። ነገር ግን ምን ማድረግ እንዳለባት ማዘዝ እንድትሸሽ ሊያደርጋት ይችላል።',
          },
          why: {
            en: 'Leaving or setting boundaries takes safety planning and readiness. Staying patient and letting her lead keeps the door open for when she is ready.',
            am: 'በትዕግስት ከጎኗ መቆም ዝግጁ ስትሆን እንድትመለስ በሩን ክፍት ያደርገዋል።',
          },
          takeaway: {
            en: 'Support means standing beside a friend at her pace, not making decisions for her.',
            am: 'ድጋፍ ማለት በጓደኛዎ ፍጥነት አብሮ መቆም እንጂ ለእሷ መወሰን አይደለም።',
          },
          lessonId: 'supporting-others',
        },
      },
      {
        label: { en: 'Offer to talk with a trusted sister or counselor', am: 'ከታመነ እህት ወይም አማካሪ ጋር እንድትነጋገር አቅርብ' },
        tabLabel: { en: 'Trusted ally', am: 'የታመነ ሰው' },
        result: {
          title: { en: 'Sharing the load with a trusted ally', am: 'ከታመነ ሰው ጋር መጋራት' },
          body: {
            en: 'Offering to walk with Tigist to speak with her sister or a trained counselor reminds her she is not alone—while keeping her privacy respected.',
            am: 'ትግስት ከእህቷ ወይም ከባለሙያ አማካሪ ጋር እንድትነጋገር አብረዋት መሄድ ብቻዋን እንዳልሆነች ያስታውሳታል።',
          },
          why: {
            en: 'Isolation is how controlling behavior grows. Connecting her with a trusted, confidential person strengthens her safety net.',
            am: 'ከታመነ ሰው ጋር መገናኘት የደህንነት አማራጮችን ያሰፋል።',
          },
          takeaway: {
            en: 'Confidential support from a trusted person or counselor helps turn worry into safe options.',
            am: 'ሚስጥራዊ ድጋፍ ጭንቀትን ወደ አስተማማኝ አማራጮች ይቀይራል።',
          },
          lessonId: 'supporting-others',
        },
      },
    ],
  },
  {
    id: 'online-photos',
    title: { en: 'Pressure to send photos', am: 'ፎቶዎችን እንድትልክ ጫና' },
    setup: {
      en: 'Your classmate Hana says someone she is dating keeps asking her to send private photos. They say it will prove she trusts them and threaten to stop speaking to her if she refuses.',
      am: 'የክፍል ጓደኛዎ ሀና የምትገናኘው ሰው የግል ፎቶዎችን እንድትልክ ደጋግሞ እንደሚጠይቃት ትነግርዎታለች። ይህ እንደምታምነው እንደሚያሳይ እና እምቢ ካለች ማነጋገር እንደሚያቆም ነግሯታል።',
    },
    quote: {
      en: 'Hana looks worried and asks, "Do I have to send one so they know I care?" What would you say?',
      am: 'ሀና ተጨንቃ "እንደምንከባከበው እንዲያውቅ ፎቶ መላክ አለብኝ?" ብላ ትጠይቃለች። ምን ይሏታል?',
    },
    choices: [
      {
        label: { en: 'Reassure her she can say no; trust is never owed', am: 'እምቢ ማለት እንደምትችል አረጋግጡላት፤ መተማመን በግድ አይገኝም' },
        tabLabel: { en: 'Respect her no', am: 'እምቢታዋን ማክበር' },
        result: {
          title: { en: 'Her boundary deserves respect', am: 'ወሰኗ መከበር አለበት' },
          body: {
            en: 'You remind Hana that she never has to share an image to prove care or trust. A caring person respects a no and does not use threats or guilt to get a yes.',
            am: 'ሀና እንክብካቤ ወይም መተማመን ለማሳየት ምስል መላክ እንደሌለባት ያስታውሷታል። የሚያከብር ሰው እምቢታን ይቀበላል፤ አዎ ለማስባል ማስፈራራትን ወይም ወቀሳን አይጠቀምም።',
          },
          why: {
            en: 'Pressure and threats are not consent. Hana gets to choose what happens to her body and images.',
            am: 'ጫናና ማስፈራራት ፈቃደኝነት አይደሉም። ሀና ስለ ሰውነቷና ምስሎቿ የመወሰን መብት አላት።',
          },
          takeaway: {
            en: 'No one owes private photos; a respectful relationship accepts boundaries.',
            am: 'ማንም የግል ፎቶ ለመላክ ግዴታ የለበትም፤ አክብሮት ያለው ግንኙነት ወሰንን ይቀበላል።',
          },
          lessonId: 'consent',
        },
      },
      {
        label: { en: 'Help her review privacy settings and block or report if safe', am: 'የግላዊነት ቅንብሮችን እንድትመለከትና ደህንነቱ ከተጠበቀ እንድታግድ ወይም ሪፖርት እንድታደርግ እርዷት' },
        tabLabel: { en: 'Safety steps', am: 'የደህንነት እርምጃ' },
        result: {
          title: { en: 'Small steps can restore control', am: 'ትንንሽ እርምጃዎች ቁጥጥርን ሊመልሱ ይችላሉ' },
          body: {
            en: 'You offer to review account privacy and safety options with Hana. She can block or report the person if doing so feels safe, and she can decide whether to save messages as evidence.',
            am: 'ከሀና ጋር የአካውንት ግላዊነትና የደህንነት አማራጮችን ለመመልከት ታቀርባላችሁ። ደህንነቱ እንደሚጠበቅ ካሰበች ሰውየውን ማገድ ወይም ሪፖርት ማድረግ ትችላለች፤ መልዕክቶችን እንደ ማስረጃ ማስቀመጥም የራሷ ውሳኔ ነው።',
          },
          why: {
            en: 'The safest next step depends on the situation. Avoid actions that could alert someone or increase pressure.',
            am: 'ደህንነቱ የተጠበቀው ቀጣይ እርምጃ በሁኔታው ላይ ይመሰረታል። ሌላውን ሊያስጠነቅቅ ወይም ጫናን ሊያባብስ የሚችል ነገር ያስወግዱ።',
          },
          takeaway: {
            en: 'Offer options and let her choose the steps that feel safe to her.',
            am: 'አማራጮችን ያቅርቡና ደህንነት የሚሰማትን እርምጃ እሷ እንድትመርጥ ይፍቀዱ።',
          },
          lessonId: 'online-safety',
        },
      },
      {
        label: { en: 'Ask whether she wants help talking to a trusted adult', am: 'ከሚታመን አዋቂ ጋር ለመነጋገር እገዛ እንደምትፈልግ ጠይቋት' },
        tabLabel: { en: 'Trusted adult', am: 'የታመነ አዋቂ' },
        result: {
          title: { en: 'She does not have to face pressure alone', am: 'ጫናውን ብቻዋን መጋፈጥ የለባትም' },
          body: {
            en: 'You ask Hana who she trusts and offer to go with her to talk with that person. She stays in control of what she shares and what support she accepts.',
            am: 'ሀና ማንን እንደምታምን ትጠይቋታላችሁ፣ ከዚያ ሰው ጋር ለመነጋገርም አብረዋት ለመሄድ ታቀርባላችሁ። ምን እንደምታጋራና ምን ድጋፍ እንደምትቀበል እሷ ትወስናለች።',
          },
          why: {
            en: 'A trusted adult or counselor can help explore safe options, especially if threats continue or private images are shared.',
            am: 'በተለይ ማስፈራራቱ ከቀጠለ ወይም የግል ምስሎች ከተጋሩ፣ የሚታመን አዋቂ ወይም አማካሪ ደህንነቱ የተጠበቀ አማራጭ ለመፈለግ ሊረዳ ይችላል።',
          },
          takeaway: {
            en: 'Support means listening, protecting privacy, and helping her reach someone she trusts.',
            am: 'ድጋፍ ማለት ማዳመጥ፣ ግላዊነቷን መጠበቅና የምታምነውን ሰው እንድታገኝ መርዳት ነው።',
          },
          lessonId: 'supporting-others',
        },
      },
    ],
  },
  {
    id: 'early-marriage',
    title: { en: 'A family discussing early marriage', am: 'ስለ ቀድሞ ጋብቻ የሚወያይ ቤተሰብ' },
    setup: {
      en: 'At a family gathering, you hear adults discussing plans for their 15-year-old daughter to marry soon. She is quiet and has stopped talking about the school she hoped to attend.',
      am: 'በቤተሰብ ስብሰባ ላይ አዋቂዎች የ15 ዓመት ሴት ልጃቸውን በቅርቡ ለማጋባት እያቀዱ ሲወያዩ ይሰማሉ። ልጅቷ ዝም ብላለች፤ መማር ስለምትፈልግበት ትምህርት ቤትም መናገር አቁማለች።',
    },
    quote: {
      en: 'You are concerned she may not feel free to choose. What is a safer way to respond?',
      am: 'እሷ በነፃነት የመምረጥ እድል እንዳይኖራት ያሳስብዎታል። ደህንነቱ የተጠበቀ ምላሽ ምንድነው?',
    },
    choices: [
      {
        label: { en: 'Listen to her privately and ask what she wants', am: 'በግል አዳምጧትና ምን እንደምትፈልግ ጠይቋት' },
        tabLabel: { en: 'Listen', am: 'ማዳመጥ' },
        result: {
          title: { en: 'Her voice and safety come first', am: 'ድምጿና ደህንነቷ ቅድሚያ ናቸው' },
          body: {
            en: 'You find a safe, private moment to listen without pressuring her. You ask what she wants and whether she feels safe, and you avoid promising secrecy if she may be in danger.',
            am: 'ጫና ሳያደርጉባት ለማዳመጥ ደህንነቱ የተጠበቀ የግል ጊዜ ይፈልጋሉ። ምን እንደምትፈልግና ደህንነት እንደሚሰማት ይጠይቋታል፤ አደጋ ሊኖር ከቻለም ምስጢር እጠብቃለሁ ብለው ቃል አይገቡላትም።',
          },
          why: {
            en: 'A child should not be pressured into marriage. Listening respectfully helps understand her wishes and immediate safety needs.',
            am: 'ልጅ ወደ ጋብቻ መገፋት የለባትም። በአክብሮት ማዳመጥ ፍላጎቷንና አስቸኳይ የደህንነት ፍላጎቷን ለመረዳት ይረዳል።',
          },
          takeaway: {
            en: 'Listen without blame and put the child’s safety and choices at the center.',
            am: 'ያለ ወቀሳ ያዳምጡ፤ የልጁን ደህንነትና ምርጫ ቅድሚያ ያድርጉ።',
          },
          lessonId: 'harmful-practices',
        },
      },
      {
        label: { en: 'Seek advice from a trusted child-protection worker', am: 'ከሚታመን የሕፃናት ጥበቃ ሰራተኛ ምክር ፈልጉ' },
        tabLabel: { en: 'Get guidance', am: 'መመሪያ ማግኘት' },
        result: {
          title: { en: 'Get guidance before acting', am: 'እርምጃ ከመውሰድዎ በፊት መመሪያ ያግኙ' },
          body: {
            en: 'You contact a qualified local child-protection or health service to understand safe options. You share only what is needed and ask how to avoid increasing risk to the girl.',
            am: 'ደህንነቱ የተጠበቀ አማራጭ ለማወቅ ብቁ የአካባቢ የሕፃናት ጥበቃ ወይም የጤና አገልግሎት ያነጋግራሉ። አስፈላጊውን መረጃ ብቻ ያጋራሉ፣ ልጅቷን ወደ ተጨማሪ አደጋ እንዳይገባ ምን ማድረግ እንደሚገባ ይጠይቃሉ።',
          },
          why: {
            en: 'Local professionals can explain protection procedures and help plan a response around the child’s safety.',
            am: 'የአካባቢ ባለሙያዎች የጥበቃ ሂደቶችን ሊያብራሩና የልጁን ደህንነት ያማከለ ምላሽ ለማቀድ ሊረዱ ይችላሉ።',
          },
          takeaway: {
            en: 'When a child may be at risk, seek qualified local support and plan carefully.',
            am: 'ልጅ አደጋ ላይ ሊሆን ሲችል ብቁ የአካባቢ ድጋፍ ይፈልጉና በጥንቃቄ ያቅዱ።',
          },
          lessonId: 'harmful-practices',
        },
      },
      {
        label: { en: 'Avoid a risky confrontation; plan a safe next step', am: 'አደገኛ ግጭትን ያስወግዱ፤ ደህንነቱ የተጠበቀ ቀጣይ እርምጃ ያቅዱ' },
        tabLabel: { en: 'Plan safely', am: 'በደህና ማቀድ' },
        result: {
          title: { en: 'A careful plan can reduce risk', am: 'ጥንቃቄ ያለው እቅድ አደጋን ሊቀንስ ይችላል' },
          body: {
            en: 'You resist confronting the family in the moment, which could increase pressure on the girl. Instead, you seek confidential advice from someone trained to support children.',
            am: 'በዚያው ቅጽበት ቤተሰቡን ከመጋፈጥ ይቆጠባሉ፤ ይህ በልጅቷ ላይ ጫናን ሊያባብስ ይችላል። በምትኩ ልጆችን ለመርዳት ከሰለጠነ ሰው ሚስጥራዊ ምክር ይፈልጋሉ።',
          },
          why: {
            en: 'A public confrontation can sometimes increase danger or isolate the child. Get guidance and choose a safer way to act.',
            am: 'በሰዎች ፊት መጋፈጥ አንዳንድ ጊዜ አደጋን ያባብሳል ወይም ልጁን ያገላል። መመሪያ ያግኙና ደህንነቱ የተጠበቀ መንገድ ይምረጡ።',
          },
          takeaway: {
            en: 'Do not put the child at greater risk; seek trained support before intervening.',
            am: 'ልጁን ወደ ተጨማሪ አደጋ አያስገቡ፤ ጣልቃ ከመግባትዎ በፊት ከሰለጠነ ድጋፍ ይፈልጉ።',
          },
          lessonId: 'harmful-practices',
        },
      },
    ],
  },
];
