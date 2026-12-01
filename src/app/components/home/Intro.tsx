'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useLenis } from 'lenis/react';
import { useLanguage } from '../../contexts/LanguageContext';
import { yearsOfExperience } from '../../data/site';
import { useScramble } from '../useScramble';
import { INTRO_STORAGE_KEY } from './introStorage';

const ease = [0.76, 0, 0.24, 1] as const;
const bootKeys = ['introLine1', 'introLine2', 'introLine3', 'introLine4'];

type Phase = 'boot' | 'name' | 'done';

export function Intro({ onDone }: { onDone: () => void }) {
  const { t } = useLanguage();
  const lenis = useLenis();
  const [phase, setPhase] = useState<Phase>('boot');
  const [linesShown, setLinesShown] = useState(0);
  const name = useScramble('JOÃO PEDRO', phase === 'name', 800);

  useEffect(() => {
    const seen = document.documentElement.dataset.intro === 'seen';
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (seen || reducedMotion) {
      setPhase('done');
      return;
    }
    try {
      sessionStorage.setItem(INTRO_STORAGE_KEY, '1');
    } catch {
      setPhase('done');
      return;
    }
    const timers = [
      ...bootKeys.map((_, index) => setTimeout(() => setLinesShown(index + 1), 250 + index * 280)),
      setTimeout(() => setPhase('name'), 1650),
      setTimeout(() => setPhase('done'), 3100),
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  useEffect(() => {
    if (phase === 'done') {
      lenis?.start();
      document.documentElement.style.overflow = '';
      onDone();
      return;
    }
    lenis?.stop();
    document.documentElement.style.overflow = 'hidden';
  }, [phase, lenis, onDone]);

  return (
    <AnimatePresence>
      {phase !== 'done' && (
        <motion.div
          className="intro-overlay fixed inset-0 z-[100] flex items-center justify-center bg-ink px-6"
          initial={{ clipPath: 'inset(0 0 0% 0)' }}
          exit={{ clipPath: 'inset(0 0 100% 0)' }}
          transition={{ duration: 0.9, ease }}
        >
          <button
            type="button"
            onClick={() => setPhase('done')}
            className="label absolute bottom-8 right-8 text-muted transition-colors hover:text-paper"
          >
            {t('introSkip')}
          </button>

          <AnimatePresence mode="wait">
            {phase === 'boot' ? (
              <motion.div
                key="boot"
                className="w-full max-w-lg font-mono text-sm"
                exit={{ opacity: 0, y: -16, filter: 'blur(6px)' }}
                transition={{ duration: 0.35 }}
              >
                <p className="text-muted">
                  <span className="text-accent">$</span> npm run joao-pedro
                </p>
                <ul className="mt-4 space-y-2">
                  {bootKeys.slice(0, linesShown).map((key) => (
                    <motion.li key={key} className="flex items-center gap-3" initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }}>
                      <span className="text-muted">›</span>
                      <span className="flex-1 text-paper/80">{t(key).replace('{years}', String(yearsOfExperience()))}</span>
                      <span className="text-emerald-400">✓</span>
                    </motion.li>
                  ))}
                </ul>
                <div className="mt-6 h-px w-full overflow-hidden bg-line">
                  <motion.div
                    className="h-full origin-left bg-accent"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 1.5, ease: 'easeInOut' }}
                  />
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="name"
                className="text-center"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                <p className="font-condensed text-7xl font-black leading-none tracking-tight text-paper sm:text-9xl">{name}</p>
                <motion.p className="label mt-4 text-accent" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>
                  {t('introTagline')}
                </motion.p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
