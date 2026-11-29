import { Link, useLocation } from 'react-router-dom';
import { useLocale, useT } from './I18nProvider';
import SoundToggle from './SoundToggle';

export default function Header() {
  const locale = useLocale(), t = useT();
  // react-router already strips the app's base path ("/number-rush") from pathname.
  const { pathname, search } = useLocation();
  const path = pathname || `/${locale}/`, rest = path.replace(/^\/(vi|en)/, '');
  const q = search.replace(/&?auto=1/, '').replace(/\?$/, '');
  const norm = (x: string) => x.replace(/\/$/, '');
  const nav: [string, string][] = [['', t('nav.home')], ['/fonts', t('nav.fonts')], ['/marks', t('nav.marks')]];
  return (
    <header className="top">
      <Link to={`/${locale}/`} className="logo">{t('app.title')}</Link>
      <nav aria-label="Main">
        {nav.map(([p, label]) => {
          const href = `/${locale}${p}/`;
          return <Link key={p} to={href} aria-current={norm(path) === norm(href) ? 'page' : undefined}>{label}</Link>;
        })}
      </nav>
      <div className="langs" role="group" aria-label="Language">
        <SoundToggle />
        {['vi', 'en'].map((l) => (
          <Link key={l} to={`/${l}${rest}${q}`} hrefLang={l} aria-current={l === locale ? 'true' : undefined}>{l.toUpperCase()}</Link>
        ))}
      </div>
    </header>
  );
}
