import { useT } from '@/components/I18nProvider';
import { FONTS, fontStack } from '@/lib/fonts';

export default function FontsPage() {
  const t = useT();
  return (
    <section className="page">
      <h1 className="hand">{t('fonts.title')}</h1>
      <p className="sub">{t('fonts.desc')}</p>
      <p className="note">{t('fonts.cue')}</p>
      <ul className="fontlist">
        {FONTS.map((f, i) => (
          <li key={f.name} style={{ fontFamily: fontStack(i) }}>
            <div className="meta"><b>{f.name}</b><small>{t('fonts.level', { n: f.level })}</small></div>
            <div className="digits" aria-label={t('fonts.digits')}>0123456789</div>
            <div className="pair" aria-label={t('fonts.pair')}><span>6</span><span>9</span><span className="u">69</span><span className="u">96</span></div>
          </li>
        ))}
      </ul>
    </section>
  );
}
