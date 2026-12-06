import { useSyncExternalStore } from 'react';
import { useLocale, useT } from './I18nProvider';
import { canSpeak, isVoiceOn, setVoiceOn, speak, subscribeVoice } from '@/lib/speech';

// A left/right switch next to the number to find: left = the game's own sounds, right = a voice reads the next number
// (and the pick chimes stay quiet so they do not talk over it). Hidden where the browser cannot speak.
export default function SoundModeSwitch() {
  const t = useT(), locale = useLocale(), voice = useSyncExternalStore(subscribeVoice, isVoiceOn, () => false);
  if (!canSpeak()) return null;
  const flip = () => { setVoiceOn(!voice); if (!voice) speak(t('voice.hello'), locale); };   // the sample also counts as the tap some browsers need
  return (
    <button type="button" role="switch" aria-checked={voice} className="modesw" onClick={flip} title={t('mode.title')}>
      <span className={'lbl' + (voice ? '' : ' act')}><svg className="ico" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 9v6h4l5 4V5L8 9zM16 9a4 4 0 0 1 0 6" /></svg><span className="txt">{t('mode.sound')}</span></span>
      <span className="track" aria-hidden="true"><span className="knob" /></span>
      <span className={'lbl' + (voice ? ' act' : '')}><svg className="ico" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 5h16v11H11l-4.5 4v-4H4z" /></svg><span className="txt">{t('mode.voice')}</span></span>
    </button>
  );
}
