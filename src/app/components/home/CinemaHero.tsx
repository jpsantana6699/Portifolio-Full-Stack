'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, MapPin } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { projects } from '../../data/projects';
import { WHATSAPP_URL, yearsOfExperience } from '../../data/site';
import { BeamButton } from '../BeamButton';
import { CountUp } from '../CountUp';
import { Spotlight } from '../Spotlight';
import { FINE_POINTER, useMediaQuery } from '../useMediaQuery';
import { useIntroDone } from './IntroGate';

const ease = [0.16, 1, 0.3, 1] as const;

const stats = [
  { value: yearsOfExperience(), suffix: '+', labelKey: 'statYears' },
  { value: projects.filter((project) => project.category === 'sistema' && project.featured).length, labelKey: 'statSystems' },
  { value: projects.length, labelKey: 'statProjects' },
  { value: 10, labelKey: 'statLanding' },
];

export function CinemaHero() {
  const { t } = useLanguage();
  const ready = useIntroDone();
  const finePointer = useMediaQuery(FINE_POINTER);
  const { scrollY } = useScroll();
  const nameY = useTransform(scrollY, [0, 700], [0, -120]);
  const photoY = useTransform(scrollY, [0, 700], [0, 80]);
  const reveal = (delay: number) => ({
    initial: { opacity: 0, y: 20 },
    animate: ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 },
    transition: { duration: 0.9, ease, delay },
  });

  const pitch = (
    <>
      <p className="flex items-center gap-2 text-sm text-muted md:text-xs">
        <MapPin className="h-4 w-4 text-accent md:h-3.5 md:w-3.5" />
        {t('heroShortLocation')}
      </p>
      <p className="text-paper/90">{t('heroPitch')}</p>
    </>
  );

  return (
    <>
      <Spotlight className="min-h-svh px-4">
        <div className="relative mx-auto h-svh min-h-[640px] w-full max-w-7xl">
          <motion.h1
            className="pointer-events-none absolute inset-x-0 top-[14%] select-none text-center font-condensed font-black uppercase leading-[0.86] tracking-tight md:top-[11%]"
            style={{ y: finePointer ? nameY : 0 }}
          >
            {['João Pedro', 'Santana'].map((line, index) => (
              <span key={line} className="-mt-[0.14em] block overflow-hidden pt-[0.14em] text-[21vw] md:text-[16vw] xl:text-[14.5rem]">
                <motion.span
                  className={`block ${index === 1 ? 'text-transparent [-webkit-text-stroke:2px_var(--color-muted)]' : 'text-paper'}`}
                  initial={{ y: '110%' }}
                  animate={{ y: ready ? 0 : '110%' }}
                  transition={{ duration: 1.1, ease, delay: 0.1 + index * 0.12 }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </motion.h1>

          <motion.div
            className="absolute inset-x-0 bottom-0 mx-auto h-[62%] w-full max-w-[460px] md:h-[80%] md:max-w-[560px]"
            style={{ y: finePointer ? photoY : 0 }}
          >
            <motion.div
              className="portrait-fade absolute inset-0"
              initial={{ opacity: 0, y: 80 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 80 }}
              transition={{ duration: 1.3, ease, delay: 0.3 }}
            >
              <div className="absolute inset-x-[10%] bottom-0 top-[15%] bg-[radial-gradient(ellipse_at_center,rgb(34_195_230/0.25),transparent_65%)]" />
              <Image
                src="/images/jp-retrato.webp"
                alt="João Pedro Santana"
                fill
                priority
                sizes="(max-width: 768px) 90vw, 560px"
                className="object-contain object-bottom brightness-[0.9] saturate-[0.9]"
              />
            </motion.div>
          </motion.div>

          <motion.div className="absolute inset-x-0 bottom-8 z-10 hidden items-end justify-between gap-8 md:flex" {...reveal(0.7)}>
            <div className="max-w-[260px] space-y-3">{pitch}</div>
            <div className="flex flex-col items-end gap-3">
              <BeamButton href={WHATSAPP_URL}>{t('ctaPrimary')}</BeamButton>
              <Link href="/projetos" className="group flex items-center gap-2 px-2 text-sm text-muted transition-colors hover:text-paper">
                {t('ctaSecondary')}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </motion.div>
        </div>

        <motion.div className="relative z-10 -mt-4 space-y-5 pb-10 md:hidden" {...reveal(0.7)}>
          {pitch}
          <BeamButton href={WHATSAPP_URL}>{t('ctaPrimary')}</BeamButton>
        </motion.div>
      </Spotlight>

      <section className="border-y border-line px-4">
        <div className="mx-auto grid max-w-7xl grid-cols-2 md:grid-cols-4">
          {stats.map((stat, index) => (
            <div
              key={stat.labelKey}
              className={`py-8 md:py-10 ${index % 2 ? 'pl-6' : 'pr-6'} md:px-8 ${index > 0 ? 'md:border-l md:border-line' : ''} ${index > 1 ? 'border-t border-line md:border-t-0' : ''}`}
            >
              <p className="font-condensed text-5xl font-black text-paper md:text-7xl">
                <CountUp to={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-1 text-sm text-muted">{t(stat.labelKey)}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
