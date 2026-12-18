import { useEffect, useState } from 'react';

/** Clean-URL router: "/" is the shop, "/login" is for customers, "/admin" is the admin-only page. */
const NAV_EVENT = 'app:navigate';

const clean = (p: string) => (p.length > 1 ? p.replace(/\/+$/, '') : p) || '/';

// Old links like  /#/admin  or  /#/login  still work.
if (typeof window !== 'undefined' && window.location.hash.startsWith('#/')) {
  window.history.replaceState(null, '', clean(window.location.hash.slice(1)));
}

export function useRoute(): string {
  const [route, setRoute] = useState(() => clean(window.location.pathname));
  useEffect(() => {
    const on = () => setRoute(clean(window.location.pathname));
    window.addEventListener('popstate', on);
    window.addEventListener(NAV_EVENT, on);
    return () => {
      window.removeEventListener('popstate', on);
      window.removeEventListener(NAV_EVENT, on);
    };
  }, []);
  return route;
}

export const go = (path: string) => {
  window.history.pushState(null, '', path);
  window.dispatchEvent(new Event(NAV_EVENT));
  window.scrollTo(0, 0);
};

/** onClick helper for <a href="/login"> so navigation stays instant (no page reload). */
export const link = (path: string, after?: () => void) => (e: React.MouseEvent) => {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
  e.preventDefault();
  after?.();
  go(path);
};
