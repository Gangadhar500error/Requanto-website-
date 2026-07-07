'use client';

import { useCallback, useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';

export type RouteContextType = {
  path: string;
  navigate: (to: string) => void;
};

// Mega menu open state via simple event bus to avoid prop drilling
let megaCloseListeners: Array<() => void> = [];
export function closeAllMega() {
  megaCloseListeners.forEach((fn) => fn());
}
export function registerMegaClose(fn: () => void) {
  megaCloseListeners.push(fn);
  return () => {
    megaCloseListeners = megaCloseListeners.filter((f) => f !== fn);
  };
}

let navLoading = false;
let navLoadingListeners: Array<(value: boolean) => void> = [];

function emitNavLoading(value: boolean) {
  navLoading = value;
  navLoadingListeners.forEach((fn) => fn(value));
}

export function startNavLoading() {
  emitNavLoading(true);
}

export function stopNavLoading() {
  emitNavLoading(false);
}

export function useNavLoading() {
  const [loading, setLoading] = useState(navLoading);

  useEffect(() => {
    navLoadingListeners.push(setLoading);
    return () => {
      navLoadingListeners = navLoadingListeners.filter((fn) => fn !== setLoading);
    };
  }, []);

  return loading;
}

export function useRoute(): RouteContextType {
  const router = useRouter();
  const pathname = usePathname();

  const navigate = useCallback(
    (to: string) => {
      const hashIndex = to.indexOf('#');
      const path = hashIndex === -1 ? to : to.slice(0, hashIndex);
      const hash = hashIndex === -1 ? '' : to.slice(hashIndex);
      const target = `${path}${hash}`;

      if (path === pathname && !hash) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      closeAllMega();
      if (path !== pathname) {
        startNavLoading();
      }
      router.push(target);
    },
    [router, pathname],
  );

  return { path: pathname ?? '/', navigate };
}
