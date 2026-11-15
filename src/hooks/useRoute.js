import { useCallback, useEffect, useState } from 'react';

/**
 * useRoute — dead-simple pathname router with zero dependencies.
 * Reads `window.location.pathname`, re-renders on popstate, and offers a
 * `navigate(path)` that only history.pushState()s (scroll restoration is the
 * browser's job).
 */
export function useRoute() {
  const [pathname, setPathname] = useState(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/',
  );

  useEffect(() => {
    const onPopState = () => setPathname(window.location.pathname);
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((to, options = {}) => {
    if (typeof window === 'undefined') return;
    window.history.pushState(null, '', to);
    setPathname(to);
    if (!options.keepScroll && typeof window.scrollTo === 'function') {
      window.scrollTo(0, 0);
    }
  }, []);

  return [pathname, navigate];
}

export default useRoute;
