'use client';

import { ReactNode, createContext, useCallback, useContext, useState } from 'react';
import { Intro } from './Intro';

const IntroContext = createContext(true);

export function IntroGate({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const handleDone = useCallback(() => setReady(true), []);

  return (
    <IntroContext.Provider value={ready}>
      <Intro onDone={handleDone} />
      {children}
    </IntroContext.Provider>
  );
}

export function useIntroDone() {
  return useContext(IntroContext);
}
