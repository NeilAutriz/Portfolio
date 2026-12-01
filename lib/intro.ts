'use client';

import { useEffect, useState } from 'react';

export const INTRO_DONE_EVENT = 'intro:done';

/** `true` once the intro has finished (or immediately when it is skipped). */
export function useIntroDone() {
  const [done, setDone] = useState(false);
  useEffect(() => {
    if (document.documentElement.dataset.intro !== 'play') {
      setDone(true);
      return;
    }
    const onDone = () => setDone(true);
    window.addEventListener(INTRO_DONE_EVENT, onDone);
    return () => window.removeEventListener(INTRO_DONE_EVENT, onDone);
  }, []);
  return done;
}
