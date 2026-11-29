import { useState } from 'react';
import HandDrawnMark from './HandDrawnMark';
import { useT } from './I18nProvider';
import { PENS } from '@/lib/pens';
import { STYLES } from '@/lib/mark';
import type { Key } from '@/lib/i18n';

const DEMO = [7, 24, 56, 69, 8, 93];
export default function MarksShowcase() {
  const t = useT(), [keys, setKeys] = useState<number[]>(STYLES.map(() => 0));
  return (
    <div className="tiles">
      {STYLES.map((_, s) => (
        <button key={s} className="tile" onClick={() => setKeys((k) => k.map((v, i) => (i === s ? v + 1 : v)))}>
          <div className="tc"><span className={s === 3 ? 'u' : undefined}>{DEMO[s]}</span>
            <HandDrawnMark key={keys[s]} seed={s * 97 + 3} style={s} color={PENS[s % 2].color} draw={keys[s] > 0} />
          </div>
          <small>{t(`mark.${s}` as Key)}</small>
        </button>
      ))}
    </div>
  );
}
