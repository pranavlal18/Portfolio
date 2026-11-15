import { useEffect, useState } from 'react';

/**
 * usePrefersReducedMotion — live matchMedia subscription for the reduced-motion
 * media query. Used to swap autoplaying media (e.g. the living project card) for
 * a static poster when the user asks for less motion.
 *
 * Returns false during SSR/no-matchMedia environments so media never silently
 * disappears; renders the static poster only when the query is explicitly set.
 */
export function usePrefersReducedMotion() {
  const query = '(prefers-reduced-motion: reduce)';
  const [reduced, setReduced] = useState(() =>
    typeof window !== 'undefined' && typeof window.matchMedia === 'function'
      ? window.matchMedia(query).matches
      : false,
  );

  useEffect(() => {
    if (typeof window.matchMedia !== 'function') return undefined;
    const mql = window.matchMedia(query);
    const onChange = (e) => setReduced(e.matches);
    setReduced(mql.matches);
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, []);

  return reduced;
}

export default usePrefersReducedMotion;
