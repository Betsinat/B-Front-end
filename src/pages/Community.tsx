import { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { BackLink, LangSwitch, Page, PageHeader, TopBar, btn } from '../components/ui';
import { useCopy, useLang } from '../store';
import { usePageTitle } from '../usePageTitle';
import { schoolGuide } from '../data/community/school';
import { iddirGuide } from '../data/community/iddir';
import { healthWorkerGuide } from '../data/community/healthWorker';
import { posterCopy } from '../data/community/poster';
import '../styles/community.css';

const guides = [schoolGuide, iddirGuide, healthWorkerGuide];

const copy = {
  en: {
    page: 'Community Learning Kit',
    back: 'Back to Learn',
    title: 'Community Learning Kit',
    subtitle: 'Practical discussion guides for people creating safer, more supportive communities.',
    guideHeading: 'Choose a facilitator guide',
    introduction: 'About this guide',
    prompts: 'Discussion prompts',
    scenarios: 'Practice scenarios',
    scenarioHint: 'Discuss these fictional situations together. No one needs to share a personal experience.',
    safetyTitle: 'Before you begin',
    safetyItems: [
      'Participation is voluntary. Anyone may pass on a question or leave the discussion.',
      'Do not ask participants to disclose personal experiences.',
      'Listen without judgment, blame, or pressure.',
      'Respect privacy. Do not promise absolute confidentiality if safeguarding rules require action.',
      'If someone asks for help, listen, explain available choices, and follow appropriate safeguarding procedures.',
    ],
    helpTitle: 'Someone needs support?',
    helpText: 'You do not need to handle a difficult situation alone. Explore the support information available in Selam.',
    helpButton: 'Go to Get Help',
    posterTitle: 'Community poster',
    posterText: 'Print an A4 poster to introduce Selam to your community.',
    print: 'Print A4 poster',
    posterNote: 'The QR code opens this Community page on the deployed Selam website.',
  },
  am: {
    page: 'የማህበረሰብ የመማሪያ መመሪያ',
    back: 'ወደ ትምህርት ተመለስ',
    title: 'የማህበረሰብ የመማሪያ መመሪያ',
    subtitle: 'ደህንነት የተጠበቀ እና ደጋፊ ማህበረሰብ ለመፍጠር የውይይት መመሪያዎች።',
    guideHeading: 'የአወያይ መመሪያ ይምረጡ',
    introduction: 'ስለ መመሪያው',
    prompts: 'የውይይት ጥያቄዎች',
    scenarios: 'የልምምድ ሁኔታዎች',
    scenarioHint: 'እነዚህን ምናባዊ ሁኔታዎች በጋራ ይወያዩ። ማንም የግል ተሞክሮውን ማጋራት አይጠበቅበትም።',
    safetyTitle: 'ከመጀመርዎ በፊት',
    safetyItems: [
      'ተሳትፎ በፈቃደኝነት ነው። ማንኛውም ሰው ጥያቄን መተው ወይም ከውይይቱ መውጣት ይችላል።',
      'ተሳታፊዎች የግል ተሞክሮዎቻቸውን እንዲናገሩ አይጠይቁ።',
      'ያለ ፍርድ፣ ውንጀላ ወይም ጫና ያዳምጡ።',
      'ግላዊነትን ያክብሩ። የደህንነት ጥበቃ ህጎች እርምጃ ካስፈለጋቸው ፍጹም ሚስጥራዊነትን ቃል አይግቡ።',
      'አንድ ሰው እርዳታ ከጠየቀ፣ ያዳምጡ፣ ያሉትን አማራጮች ያብራሩ እና ተገቢውን የደህንነት ሂደት ይከተሉ።',
    ],
    helpTitle: 'አንድ ሰው ድጋፍ ይፈልጋል?',
    helpText: 'አስቸጋሪ ሁኔታን ብቻዎን መቋቋም አያስፈልግም። በሰላም ውስጥ ያለውን የድጋፍ መረጃ ይመልከቱ።',
    helpButton: 'የእርዳታ መረጃ',
    posterTitle: 'የማህበረሰብ ፖስተር',
    posterText: 'ሰላምን ለማስተዋወቅ የA4 ፖስተር ያትሙ።',
    print: 'የA4 ፖስተር አትም',
    posterNote: 'የQR ኮዱ በተለቀቀው የሰላም ድረ-ገጽ ላይ ወደዚህ ገጽ ይወስዳል።',
  },
};

export function Community() {
  const c = useCopy(copy);
  const { lang } = useLang();
  const [activeGuide, setActiveGuide] = useState(0);
  const guide = guides[activeGuide];
  const poster = posterCopy;
  const text = (value: { en: string; am: string }) => value[lang];

  usePageTitle(c.page);

  const appUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/community`
      : '';

  return (
    <>
      <TopBar
        start={<BackLink to="/learn" label={c.back} />}
        end={<LangSwitch />}
      />

      <Page>
        <PageHeader title={c.title} lead={c.subtitle} />

        <div className="community-content">
          <section className="community-safety" aria-labelledby="community-safety">
            <h2 id="community-safety">{c.safetyTitle}</h2>
            <ul>
              {c.safetyItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="guide-heading">
            <h2 className="community-section-title" id="guide-heading">
              {c.guideHeading}
            </h2>

            <div className="community-tabs" role="tablist" aria-label={c.guideHeading}>
              {guides.map((item, index) => (
                <button
                  key={item.title.en}
                  type="button"
                  role="tab"
                  aria-selected={activeGuide === index}
                  className={`community-tab ${activeGuide === index ? 'active' : ''}`}
                  onClick={() => setActiveGuide(index)}
                >
                  {text(item.title)}
                </button>
              ))}
            </div>

            <article className="community-guide" role="tabpanel">
              <p className="community-audience">{text(guide.audience)}</p>
              <h3>{text(guide.title)}</h3>

              <h4>{c.introduction}</h4>
              <p>{text(guide.intro)}</p>

              <h4>{c.prompts}</h4>
              <ol className="community-prompts">
                {guide.prompts.map((prompt, index) => (
                  <li key={index}>{text(prompt)}</li>
                ))}
              </ol>

              <h4>{c.scenarios}</h4>
              <p className="community-hint">{c.scenarioHint}</p>

              <div className="community-scenarios">
                {guide.scenarios.map((scenario, index) => (
                  <details key={index} className="community-scenario">
                    <summary>{text(scenario.title)}</summary>
                    <p>{text(scenario.description)}</p>
                  </details>
                ))}
              </div>
            </article>
          </section>

          <section className="community-help">
            <div>
              <h2>{c.helpTitle}</h2>
              <p>{c.helpText}</p>
            </div>
            <a href="/get-help" className={btn.soft}>
              {c.helpButton}
            </a>
          </section>

          <section className="community-poster-section">
            <div>
              <h2>{c.posterTitle}</h2>
              <p>{c.posterText}</p>
            </div>

            <button
              type="button"
              className={btn.primary}
              onClick={() => window.print()}
            >
              {c.print}
            </button>

            <p className="community-hint">{c.posterNote}</p>

            <div className="community-poster" id="community-print-poster">
              <div className="poster-band" />
              <div className="poster-body">
                <p className="poster-brand">{text(poster.title)}</p>
                <h2>{text(poster.heading)}</h2>
                <p className="poster-description">{text(poster.description)}</p>

                <div className="poster-qr">
                  {appUrl && (
                    <QRCodeSVG
                      value={appUrl}
                      size={180}
                      level="H"
                      includeMargin
                      title="QR code linking to Selam Community"
                    />
                  )}
                </div>

                <p className="poster-scan">{text(poster.scan)}</p>
                <p className="poster-footer">{text(poster.footer)}</p>
              </div>
              <div className="poster-band" />
            </div>
          </section>
        </div>
      </Page>
    </>
  );
}