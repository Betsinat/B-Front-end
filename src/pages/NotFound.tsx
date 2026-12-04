import { Link } from 'react-router-dom';
import { Icon } from '../components/Icon';
import { LangSwitch, Page, TopBar, btn } from '../components/ui';
import { useCopy } from '../store';
import { usePageTitle } from '../usePageTitle';

const copy = {
  en: { title: 'This page is not here', body: 'The link may be old. Everything you need is one tap away.', home: 'Go home', help: 'Get help' },
  am: { title: 'ይህ ገጽ የለም', body: 'ማስፈንጠሪያው የቆየ ሊሆን ይችላል። የሚፈልጉት ሁሉ በአንድ ንክኪ ይገኛል።', home: 'ወደ መነሻ', help: 'እገዛ' },
};

export function NotFound() {
  const c = useCopy(copy);
  usePageTitle(c.title);
  return (
    <>
      <TopBar end={<LangSwitch />} />
      <Page width="narrow">
        <div className="flex flex-col items-start gap-md pt-2xl">
          <span className="inline-flex h-[48px] w-[48px] items-center justify-center rounded-full bg-tertiary-container text-on-tertiary-container">
            <Icon name="eco" size={24} />
          </span>
          <h1 className="text-headline-lg text-on-surface">{c.title}</h1>
          <p className="text-body-lg text-on-surface-variant">{c.body}</p>
          <div className="flex flex-wrap gap-sm pt-sm">
            <Link to="/" className={btn.primary}>
              <Icon name="home" size={20} /> {c.home}
            </Link>
            <Link to="/get-help" className={btn.quiet}>
              <Icon name="support_agent" size={20} /> {c.help}
            </Link>
          </div>
        </div>
      </Page>
    </>
  );
}
