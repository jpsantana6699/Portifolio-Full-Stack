'use client';

import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { projects } from '../../data/projects';
import { ProjectsTeaser } from '../home/ProjectsTeaser';
import { ProjectMedia } from '../ProjectMedia';
import { FadeUp } from '../Reveal';

const highlight = projects.find((project) => project.video) ?? projects[0];

export function FeaturedWork() {
  const { t } = useLanguage();

  return (
    <section className="pt-24 md:pt-32">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <FadeUp className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h2 className="font-condensed text-6xl font-black uppercase leading-[0.9] md:text-8xl">
            {t('workTitle1')}
            <br />
            <span className="text-transparent [-webkit-text-stroke:2px_var(--color-paper)]">{t('workTitle2')}</span>
            <span className="text-accent">.</span>
          </h2>
          <p className="max-w-xs text-muted">{t('workDesc')}</p>
        </FadeUp>

        <FadeUp className="mt-12">
          <a
            href={highlight.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group grid overflow-hidden rounded-3xl border border-line bg-ink-2 transition-colors hover:border-accent/50 md:grid-cols-[1.6fr_1fr]"
          >
            <div className="relative aspect-[16/10] overflow-hidden">
              <ProjectMedia project={highlight} sizes="(max-width: 768px) 100vw, 800px" className="transition-transform duration-700 ease-out-expo group-hover:scale-[1.03]" />
            </div>
            <div className="flex flex-col gap-4 p-6 md:p-10">
              <span className="label text-accent">{highlight.subtitle}</span>
              <h3 className="font-condensed text-5xl font-black uppercase">{highlight.title}</h3>
              <p className="text-muted">{highlight.result}</p>
              <div className="flex flex-wrap gap-1.5">
                {highlight.technologies.slice(0, 5).map((tech) => (
                  <span key={tech} className="rounded-md bg-tint/[0.05] px-2 py-1 font-mono text-[11px] text-paper/70">{tech}</span>
                ))}
              </div>
              <span className="mt-auto flex items-center gap-2 pt-4 font-medium text-accent">
                {t('workSeeLive')}
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </div>
          </a>
        </FadeUp>
      </div>
      <div className="mt-6">
        <ProjectsTeaser />
      </div>
    </section>
  );
}
