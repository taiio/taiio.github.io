import HomeTabs from '@/components/HomeTabs';
import { useT } from '@/components/I18nProvider';

export default function Home() {
  const t = useT();
  return (
    <section className="page home">
      <h1 className="hand">{t('app.title')}</h1>
      <svg className="under" viewBox="0 0 150 10" aria-hidden="true"><path d="M3 6C30 1 60 9 90 4s40-1 57 2" fill="none" stroke="#2878E8" strokeWidth="3" strokeLinecap="round" /></svg>
      <p className="lead">{t('home.tag')}</p>
      <p className="sub">{t('home.how')}</p>
      <HomeTabs />
    </section>
  );
}
