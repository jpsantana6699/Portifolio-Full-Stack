'use client';

import { ReactNode, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react';
import { useLanguage } from '../../contexts/LanguageContext';
import { FadeUp } from '../Reveal';
import { BuildMock, ChatMock, DiagnosisMock, LiveMock, ProposalMock } from './ProcessMocks';

type Step = {
  titleKey: string;
  descKey: string;
  mock: ReactNode;
};

const steps: Step[] = [
  { titleKey: 'stepChat', descKey: 'stepChatDesc', mock: <ChatMock /> },
  { titleKey: 'stepDiagnosis', descKey: 'stepDiagnosisDesc', mock: <DiagnosisMock /> },
  { titleKey: 'stepProposal', descKey: 'stepProposalDesc', mock: <ProposalMock /> },
  { titleKey: 'stepBuild', descKey: 'stepBuildDesc', mock: <BuildMock /> },
  { titleKey: 'stepLive', descKey: 'stepLiveDesc', mock: <LiveMock /> },
];

function Heading() {
  const { t } = useLanguage();

  return (
    <h2 className="font-condensed text-6xl font-black uppercase leading-[0.9] md:text-7xl">
      {t('processTitle1')}
      <br />
      {t('processTitle2')} <span className="text-accent">{t('processTitle3')}</span>
    </h2>
  );
}

export function StickyProcess() {
  const { t } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });

  useMotionValueEvent(scrollYProgress, 'change', (value) => {
    setActive(Math.min(steps.length - 1, Math.floor(value * steps.length)));
  });

  return (
    <>
      <section ref={ref} className="relative hidden md:block" style={{ height: `${steps.length * 80 + 40}vh` }}>
        <div className="sticky top-0 flex h-svh items-center px-6">
          <div className="mx-auto grid w-full max-w-7xl grid-cols-[1fr_1.05fr] items-center gap-16">
            <div>
              <Heading />
              <ol className="mt-12 space-y-1">
                {steps.map((step, index) => {
                  const isActive = index === active;
                  return (
                    <li key={step.titleKey} className={`border-l-2 py-3 pl-6 transition-all duration-500 ${isActive ? 'border-accent' : 'border-line opacity-40'}`}>
                      <div className="flex items-baseline gap-4">
                        <span className="font-mono text-xs text-accent">0{index + 1}</span>
                        <span className="font-condensed text-3xl font-black uppercase">{t(step.titleKey)}</span>
                      </div>
                      <motion.p
                        initial={false}
                        animate={{ height: isActive ? 'auto' : 0, opacity: isActive ? 1 : 0 }}
                        className="overflow-hidden pl-9 text-muted"
                      >
                        {t(step.descKey)}
                      </motion.p>
                    </li>
                  );
                })}
              </ol>
            </div>
            <div className="relative h-[460px]">
              <div className="absolute -inset-10 bg-[radial-gradient(ellipse_at_center,rgb(34_195_230/0.15),transparent_65%)]" />
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  className="relative h-full"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                >
                  {steps[active].mock}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-24 md:hidden">
        <FadeUp>
          <Heading />
        </FadeUp>
        <ol className="mt-10 space-y-12">
          {steps.map((step, index) => (
            <li key={step.titleKey}>
              <FadeUp>
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-xs text-accent">0{index + 1}</span>
                  <span className="font-condensed text-3xl font-black uppercase">{t(step.titleKey)}</span>
                </div>
                <p className="mt-1 text-muted">{t(step.descKey)}</p>
                <div className="mt-5 h-[380px]">{step.mock}</div>
              </FadeUp>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
