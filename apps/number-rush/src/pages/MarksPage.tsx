import MarksShowcase from '@/components/MarksShowcase';
import { useT } from '@/components/I18nProvider';

export default function MarksPage() {
  const t = useT();
  return (
    <section className="page">
      <h1 className="hand">{t('marks.title')}</h1>
      <p className="sub">{t('marks.desc')}</p>
      <p className="note">{t('marks.replay')}</p>
      <MarksShowcase />
    </section>
  );
}
