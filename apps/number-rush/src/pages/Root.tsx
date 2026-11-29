import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

// Static hosting has no middleware, so "/" picks the language in the browser.
export default function Root() {
  const navigate = useNavigate();
  useEffect(() => {
    const langs = navigator.languages?.length ? navigator.languages : [navigator.language || 'en'];
    navigate(langs.some((l) => /^vi/i.test(l)) ? '/vi/' : '/en/', { replace: true });
  }, [navigate]);
  return (
    <>
      <title>Number Rush</title>
      <p style={{ font: '18px system-ui', padding: 24 }}><Link to="/vi/">Tiếng Việt</Link> · <Link to="/en/">English</Link></p>
    </>
  );
}
