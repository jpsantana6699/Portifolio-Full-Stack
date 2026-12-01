'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Plus } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { FadeUp } from '../Reveal';

const questions = [1, 2, 3, 4, 5].map((n) => ({ q: `faq${n}q`, a: `faq${n}a` }));

export function Faq() {
  const { t } = useLanguage();
  const [open, setOpen] = useState(0);

  return (
    <section className="px-4 py-24 md:px-6 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[1fr_1.4fr]">
        <FadeUp>
          <h2 className="font-condensed text-6xl font-black uppercase leading-[0.9] md:text-7xl">
            {t('faqTitle1')}
            <br />
            {t('faqTitle2')}
            <br />
            {t('faqTitle3')}<span className="text-accent">.</span>
          </h2>
        </FadeUp>
        <ul className="border-t border-line">
          {questions.map((item, index) => {
            const isOpen = open === index;
            return (
              <li key={item.q} className="border-b border-line">
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? -1 : index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-6 py-6 text-left"
                >
                  <span className={`text-lg font-medium transition-colors md:text-xl ${isOpen ? 'text-paper' : 'text-paper/70'}`}>{t(item.q)}</span>
                  <Plus className={`h-5 w-5 shrink-0 transition-transform duration-500 ease-out-expo ${isOpen ? 'rotate-45 text-accent' : 'text-muted'}`} />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.p
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden pr-10 text-muted"
                    >
                      <span className="block pb-6">{t(item.a)}</span>
                    </motion.p>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
