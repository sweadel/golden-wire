import { useState, useEffect, useCallback } from 'react';
import type { PageRoute } from '../types';

const VALID_ROUTES: PageRoute[] = ['/', '/services', '/projects', '/tools', '/contact'];

function parseHashRoute(): PageRoute {
  if (typeof window === 'undefined') return '/';
  const raw = window.location.hash.replace(/^#/, '').split('?')[0] || '/';
  const normalized = raw.startsWith('/') ? raw : `/${raw}`;
  if (VALID_ROUTES.includes(normalized as PageRoute)) {
    return normalized as PageRoute;
  }
  return '/';
}

export function useHashRoute() {
  const [route, setRoute] = useState<PageRoute>(parseHashRoute);

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(parseHashRoute());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [route]);

  const navigate = useCallback((target: PageRoute) => {
    const nextHash = `#${target}`;
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
    }
    setRoute(target);
  }, []);

  return { route, navigate };
}
