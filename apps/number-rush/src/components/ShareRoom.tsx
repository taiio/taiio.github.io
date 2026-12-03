import { inviteToRoom, isFacebook } from '@/platform/facebook';
import { useBusy } from '@/lib/useBusy';
import CopyButton from './CopyButton';
import { useT } from './I18nProvider';
import { Spinner } from './Spinner';

// On the web: copy a link. Inside Facebook there is no shareable URL, so open Facebook's invite dialog instead.
export default function ShareRoom({ code, small }: { code: string; small?: boolean }) {
  const t = useT(), [busy, run] = useBusy();
  if (!isFacebook) return <CopyButton small={small} text={() => `${location.origin}${location.pathname}?c=${code}`} label={t('copy.link')} />;
  return (
    <button type="button" className={'btn' + (small ? ' sm' : '')} disabled={busy} aria-busy={busy}
      onClick={() => { void run(() => inviteToRoom(code, t('invite.text', { code }), t('invite.cta'), t('invite.title'))); }}>
      {busy && <Spinner />}{t('invite.btn')}
    </button>
  );
}
