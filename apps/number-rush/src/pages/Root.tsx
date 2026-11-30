import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { t } from '@/lib/i18n';

// Static hosting has no middleware, so "/" picks the language in the browser.
const detect = (): 'vi' | 'en' => {
  const langs = navigator.languages?.length ? navigator.languages : [navigator.language || 'en'];
  return langs.some((l) => /^vi/i.test(l)) ? 'vi' : 'en';
};

export default function Root() {
  const navigate = useNavigate(), locale = detect();
  useEffect(() => { navigate(`/${locale}/`, { replace: true }); }, [navigate, locale]);
  return (
    <>
      <title>{t(locale, 'app.title')}</title>
      <p style={{ font: '18px system-ui', padding: 24 }}><Link to="/vi/">Tiếng Việt</Link> · <Link to="/en/">English</Link></p>
    </>
  );
}
