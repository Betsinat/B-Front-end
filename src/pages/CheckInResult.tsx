import { Link, useLocation } from 'react-router-dom';
import { Icon, type IconName } from '../components/Icon';
import { BackLink, LangSwitch, Page, TopBar } from '../components/ui';
import { useCopy } from '../store';
import { usePageTitle } from '../usePageTitle';
import type { Answer } from './CheckIn';

const copy = {
  en: {
    back: 'Home',
    concern: 'Some of what you described can be unhealthy. You deserve respect.',
    calm: 'What you shared sounds respectful. You deserve that, always.',
    neutral: 'Thank you for taking a quiet moment for yourself.',
    notDiagnosis:
      'This reflection is not a diagnosis or a label. It is simply a quiet mirror to help you notice how things feel and what options exist.',
    nextTitle: 'Gentle next steps',
    stepHelp: 'See verified help list',
    stepLearn: 'Read: Healthy relationships',
    stepAsk: 'Ask without sharing personal details',
    again: 'Check in again',
    title: 'Your reflection',
  },
  am: {
    back: 'መነሻ',
    concern: 'ከገለጹት ውስጥ አንዳንዱ ጤናማ ላይሆን ይችላል። ክብር ይገባዎታል።',
    calm: 'ያካፈሉት ነገር የመከባበር ምልክት ያሳያል። ይህ ሁልጊዜ ይገባዎታል።',
    neutral: 'ለራስዎ የእርጋታ ጊዜ ስለወሰዱ እናመሰግናለን።',
    notDiagnosis: 'ይህ የህክምና ምርመራ ወይም ፍርድ አይደለም። ስሜትዎን እና ያሉትን አማራጮች በእርጋታ እንዲያዩ የሚረዳ መስታወት ብቻ ነው።',
    nextTitle: 'ቀጣይ የእርጋታ እርምጃዎች',
    stepHelp: 'የተረጋገጡ የእገዛ አገልግሎቶችን ይመልከቱ',
    stepLearn: 'ያንብቡ፡ ጤናማ ግንኙነቶች',
    stepAsk: 'የግል መረጃ ሳያጋሩ ይጠይቁ',
    again: 'እንደገና ይፈትሹ',
    title: 'የእርስዎ ማሰላሰያ',
  },
};

export function CheckInResult() {
  const c = useCopy(copy);
  const { state } = useLocation() as { state: { answers?: Answer[] } | null };
  const answers = state?.answers ?? [];
  usePageTitle(c.title);

  const concern = answers.some((a) => a === 'sometimes' || a === 'often');
  const allNever = answers.length > 0 && answers.every((a) => a === 'never');
  const headline = concern ? c.concern : allNever ? c.calm : c.neutral;

  const steps: { to: string; icon: IconName; label: string; primary?: boolean; tone?: string }[] = [
    { to: '/get-help', icon: 'support_agent', label: c.stepHelp, primary: true },
    { to: '/learn/healthy-relationships', icon: 'menu_book', label: c.stepLearn, tone: 'text-primary' },
    { to: '/ask', icon: 'forum', label: c.stepAsk, tone: 'text-secondary' },
  ];

  return (
    <>
      <TopBar start={<BackLink to="/" label={c.back} />} end={<LangSwitch />} />
      <Page width="narrow">
        <div className="flex flex-col gap-xl pt-lg md:pt-2xl">
          <article className="flex flex-col gap-md rounded-lg border border-outline-variant bg-surface-container-lowest p-xl md:p-2xl">
            <span className="inline-flex h-[48px] w-[48px] items-center justify-center rounded-full bg-primary-container text-on-primary-container">
              <Icon name="spa" size={24} />
            </span>
            <h1 className="text-balance text-headline-md text-on-surface md:text-headline-lg">{headline}</h1>
            <p className="text-pretty text-body-md text-on-surface-variant">{c.notDiagnosis}</p>
          </article>

          <section aria-labelledby="next-title" className="flex flex-col gap-sm">
            <h2 id="next-title" className="text-title-md text-on-surface">{c.nextTitle}</h2>
            {steps.map((s) => (
              <Link
                key={s.to}
                to={s.to}
                className={`pressable group flex min-h-[56px] items-center justify-between gap-md rounded-lg px-lg py-md ${
                  s.primary ? 'bg-primary text-on-primary hover:bg-on-primary-container' : 'border border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-surface-container-low'
                }`}
              >
                <span className="flex items-center gap-md">
                  <Icon name={s.icon} size={22} className={s.tone} />
                  <span className="text-label-lg">{s.label}</span>
                </span>
                <Icon name="chevron_right" size={20} className={`${s.primary ? '' : 'text-on-surface-variant'} transition-transform duration-state-change group-hover:translate-x-0.5`} />
              </Link>
            ))}
            <Link to="/check-in" className="pressable mt-sm inline-flex min-h-[44px] items-center gap-xs self-start rounded-md px-sm text-label-lg text-primary hover:bg-surface-container">
              <Icon name="restart_alt" size={20} />
              {c.again}
            </Link>
          </section>
        </div>
      </Page>
    </>
  );
}
