'use client';

import { ReactNode } from 'react';
import { BadgeCheck } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { FadeUp } from '../Reveal';

const builds = [
  { titleKey: 'buildSystems', descKey: 'buildSystemsDesc', offerKey: 'buildSystemsOffer', visual: <SystemVisual /> },
  { titleKey: 'buildSites', descKey: 'buildSitesDesc', offerKey: 'buildSitesOffer', visual: <LandingVisual /> },
  { titleKey: 'buildAutomation', descKey: 'buildAutomationDesc', visual: <RobotVisual /> },
  { titleKey: 'buildData', descKey: 'buildDataDesc', visual: <ChartVisual /> },
];

export function BuildSection() {
  const { t } = useLanguage();

  return (
    <section className="px-3 py-24 md:px-6 md:py-32">
      <div className="mx-auto max-w-7xl rounded-[2rem] bg-paper px-5 py-16 text-ink md:rounded-[2.5rem] md:px-12 md:py-24">
        <FadeUp className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h2 className="font-condensed text-6xl font-black uppercase leading-[0.9] md:text-8xl">
            {t('buildTitle1')}
            <br />
            {t('buildTitle2')}<span className="text-accent">.</span>
          </h2>
          <p className="max-w-xs text-ink/60">{t('buildDesc')}</p>
        </FadeUp>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {builds.map((build, index) => (
            <FadeUp key={build.titleKey} delay={index * 0.08}>
              <article className="group flex h-full flex-col overflow-hidden rounded-3xl bg-ink text-paper transition-transform duration-500 ease-out-expo hover:-translate-y-2">
                <div className="relative h-44 overflow-hidden border-b border-line">{build.visual}</div>
                <div className="flex flex-1 flex-col gap-2 p-6">
                  <span className="font-mono text-xs text-accent">0{index + 1}</span>
                  <h3 className="font-condensed text-3xl font-black uppercase">{t(build.titleKey)}</h3>
                  <p className="text-sm text-muted">{t(build.descKey)}</p>
                  {build.offerKey && (
                    <p className="mt-auto inline-flex w-fit items-center gap-1.5 pt-3 text-xs font-medium text-accent">
                      <BadgeCheck className="h-3.5 w-3.5" />
                      {t(build.offerKey)}
                    </p>
                  )}
                </div>
              </article>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}

function Frame({ children }: { children: ReactNode }) {
  return (
    <div className="absolute inset-x-5 top-5 bottom-0 rounded-t-xl border border-b-0 border-line bg-ink-2 p-3 transition-transform duration-700 ease-out-expo group-hover:-translate-y-2">
      <div className="mb-3 flex gap-1">
        <span className="h-1.5 w-1.5 rounded-full bg-tint/20" />
        <span className="h-1.5 w-1.5 rounded-full bg-tint/20" />
        <span className="h-1.5 w-1.5 rounded-full bg-tint/20" />
      </div>
      {children}
    </div>
  );
}

function SystemVisual() {
  return (
    <Frame>
      <div className="flex gap-2">
        <div className="w-8 space-y-1.5">
          {[0, 1, 2, 3].map((item) => (
            <div key={item} className={`h-2 rounded ${item === 0 ? 'bg-accent' : 'bg-tint/10'}`} />
          ))}
        </div>
        <div className="flex-1 space-y-1.5">
          {[0, 1, 2, 3, 4].map((row) => (
            <div
              key={row}
              className="flex h-3 items-center gap-1.5 rounded bg-tint/5 px-1.5 transition-all duration-500"
              style={{ transitionDelay: `${row * 60}ms` }}
            >
              <span className="h-1 w-8 rounded bg-tint/20" />
              <span className={`ml-auto h-1.5 w-1.5 rounded-full ${row % 3 === 0 ? 'bg-amber-400' : 'bg-emerald-400'} group-hover:bg-emerald-400`} />
            </div>
          ))}
        </div>
      </div>
    </Frame>
  );
}

function LandingVisual() {
  return (
    <Frame>
      <div className="space-y-2">
        <div className="h-2 w-2/3 rounded bg-tint/40" />
        <div className="h-2 w-1/2 rounded bg-tint/20" />
        <div className="h-4 w-16 rounded-full bg-accent transition-all duration-500 group-hover:w-24" />
        <div className="grid grid-cols-3 gap-1.5 pt-1">
          {[0, 1, 2].map((card) => (
            <div key={card} className="h-10 rounded bg-tint/10 transition-transform duration-500 group-hover:scale-105" style={{ transitionDelay: `${card * 70}ms` }} />
          ))}
        </div>
      </div>
    </Frame>
  );
}

function RobotVisual() {
  const lines = ['pedido #4821', '✔ concluído', 'pedido #4822', '✔ concluído'];
  return (
    <Frame>
      <div className="space-y-1 font-mono text-[10px]">
        <p className="text-muted">$ npm run robots</p>
        {lines.map((line, index) => (
          <p
            key={line + index}
            className={`translate-x-0 opacity-60 transition-all duration-500 group-hover:opacity-100 ${line.startsWith('✔') ? 'text-emerald-400' : 'text-paper/70'}`}
            style={{ transitionDelay: `${index * 90}ms` }}
          >
            {line}
          </p>
        ))}
      </div>
    </Frame>
  );
}

function ChartVisual() {
  const bars = [35, 55, 45, 70, 60, 85];
  return (
    <Frame>
      <div className="flex h-24 items-end gap-1.5">
        {bars.map((height, index) => (
          <div
            key={index}
            className={`flex-1 origin-bottom scale-y-50 rounded-t transition-transform duration-700 ease-out-expo group-hover:scale-y-100 ${index === bars.length - 1 ? 'bg-accent' : 'bg-accent/30'}`}
            style={{ height: `${height}%`, transitionDelay: `${index * 50}ms` }}
          />
        ))}
      </div>
    </Frame>
  );
}
