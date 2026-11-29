import { useEffect } from 'react';
import { Navigate, Outlet, useParams } from 'react-router-dom';
import { I18nProvider } from '@/components/I18nProvider';
import Header from '@/components/Header';
import { isLocale, t } from '@/lib/i18n';
import { FONT_HREF } from '@/lib/fonts';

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
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      <link rel="stylesheet" href={FONT_HREF} precedence="default" />
      <Header />
      <main><Outlet /></main>
    </I18nProvider>
  );
}
