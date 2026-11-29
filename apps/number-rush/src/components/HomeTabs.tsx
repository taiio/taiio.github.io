import { useEffect, useRef, useState } from 'react';
import type { ChangeEvent, KeyboardEvent } from 'react';
import CreateRoomForm from './CreateRoomForm';
import JoinForm from './JoinForm';
import { useT } from './I18nProvider';
import { getNick } from '@/lib/identity';

type Tab = 'create' | 'join';

// Arrow keys only move between tabs (focus stays on the tab, as in the ARIA tabs pattern); clicking or pressing Enter on "Join" also focuses the code box.
// One form at a time: "Create room" and "Join room" are tabs. Both panels stay mounted so typed values survive a switch.
export default function HomeTabs() {
  const t = useT(), [tab, setTab] = useState<Tab>('create'), [nick, setNick] = useState(''), [focusJoin, setFocusJoin] = useState(0);
  const refs = { create: useRef<HTMLButtonElement>(null), join: useRef<HTMLButtonElement>(null) };
  useEffect(() => setNick(getNick()), []);
  const go = (next: Tab) => { setTab(next); refs[next].current?.focus(); };
  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') go(tab === 'create' ? 'join' : 'create');
    else if (e.key === 'Home') go('create');
    else if (e.key === 'End') go('join');
  };
  const tabs: [Tab, string][] = [['create', t('tab.create')], ['join', t('tab.join')]];
  return (
    <div className="homebox">
      <label className="f">{t('nick')}
        <input value={nick} onChange={(e: ChangeEvent<HTMLInputElement>) => setNick(e.target.value)} maxLength={16} placeholder={t('nick.ph')} autoComplete="off" />
      </label>
      <div className="tabs" role="tablist" aria-label={t('tabs.label')} onKeyDown={onKey}>
        {tabs.map(([id, label]) => (
          <button key={id} ref={refs[id]} type="button" role="tab" id={`tab-${id}`} aria-selected={tab === id} aria-controls={`panel-${id}`}
            tabIndex={tab === id ? 0 : -1} className={'tab' + (tab === id ? ' on' : '')} onClick={() => { setTab(id); if (id === 'join') setFocusJoin((n) => n + 1); }}>{label}</button>
        ))}
      </div>
      <div role="tabpanel" id="panel-create" aria-labelledby="tab-create" hidden={tab !== 'create'} className="tabpanel"><CreateRoomForm nick={nick} /></div>
      <div role="tabpanel" id="panel-join" aria-labelledby="tab-join" hidden={tab !== 'join'} className="tabpanel"><JoinForm nick={nick} focusSignal={focusJoin} /></div>
    </div>
  );
}
