import { LEGAL } from '@/lib/legal';
import type { DocId } from '@/lib/legal';
import { useLocale } from '@/components/I18nProvider';
import type { Locale } from '@/lib/i18n';

const EMAIL: string = import.meta.env.VITE_CONTACT_EMAIL ?? '';

// Replaces {email} with a mailto link; everything else stays plain text.
function Text({ text }: { text: string }) {
  const [before, ...rest] = text.split('{email}');
  if (rest.length === 0) return <>{text}</>;
  return <>{before}<a href={`mailto:${EMAIL}`}>{EMAIL}</a>{rest.join('{email}')}</>;
}

export default function LegalPage({ id }: { id: DocId }) {
  const locale = useLocale() as Locale, doc = LEGAL[locale][id];
  return (
    <section className="page legal">
      <title>{doc.title}</title>
      <h1 className="hand">{doc.title}</h1>
      <p className="note">{doc.updated}</p>
      {doc.sections.map((s) => (
        <div key={s.h}>
          <h2>{s.h}</h2>
          {s.p.map((line) => <p key={line}><Text text={line} /></p>)}
        </div>
      ))}
    </section>
  );
}
