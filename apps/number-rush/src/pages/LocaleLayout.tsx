import { useEffect } from 'react';
import { Link, Navigate, Outlet, useParams } from 'react-router-dom';
import { I18nProvider } from '@/components/I18nProvider';
import Header from '@/components/Header';
import { isLocale, t } from '@/lib/i18n';
import { FONT_HREF } from '@/lib/fonts';
import { isFacebook } from '@/platform/facebook';

// Facebook's sandbox only allows allowlisted domains. Google Fonts load only if you asked Meta to allowlist them
// and built with VITE_FB_GOOGLE_FONTS=1; otherwise the Facebook build uses the fallback handwriting fonts.
const GOOGLE_FONTS = !isFacebook || import.meta.env.VITE_FB_GOOGLE_FONTS === '1';

export default function LocaleLayout() {
  const { locale = '' } = useParams();
  const valid = isLocale(locale);
  useEffect(() => { if (valid) document.documentElement.lang = locale; }, [valid, locale]);
  if (!valid) return <Navigate to="/" replace />;
  // React 19 hoists <title>, <meta> and <link> into <head>.
  return (
    <I18nProvider locale={locale}>
      <title>{t(locale, 'app.title')}</title>
      <meta name="description" content={t(locale, 'home.tag')} />
      {GOOGLE_FONTS && <link rel="preconnect" href="https://fonts.googleapis.com" />}
      {GOOGLE_FONTS && <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />}
      {GOOGLE_FONTS && <link rel="stylesheet" href={FONT_HREF} precedence="default" />}
      <Header />
      <main><Outlet /></main>
      <footer className="foot">
        <Link to={`/${locale}/privacy/`}>{t(locale, 'legal.privacy')}</Link> · <Link to={`/${locale}/data-deletion/`}>{t(locale, 'legal.deletion')}</Link>
      </footer>
    </I18nProvider>
  );
}
