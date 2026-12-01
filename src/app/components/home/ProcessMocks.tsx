'use client';

import { ReactNode } from 'react';
import { motion } from 'motion/react';
import { Check, FileText, MessageCircle, Search, Server } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';

const item = (index: number) => ({
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  transition: { delay: 0.15 + index * 0.18, duration: 0.4 },
});

function MockShell({ icon, title, children }: { icon: ReactNode; title: string; children: ReactNode }) {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-ink-2 shadow-2xl shadow-black/40">
      <div className="flex items-center gap-2 border-b border-line px-4 py-3">
        <span className="flex gap-1">
          <span className="h-2 w-2 rounded-full bg-tint/15" />
          <span className="h-2 w-2 rounded-full bg-tint/15" />
          <span className="h-2 w-2 rounded-full bg-tint/15" />
        </span>
        <span className="ml-2 text-accent">{icon}</span>
        <span className="font-mono text-xs text-muted">{title}</span>
      </div>
      <div className="flex-1 p-5">{children}</div>
    </div>
  );
}

export function ChatMock() {
  const { t } = useLanguage();
  const messages = [
    { me: false, key: 'mockChat1' },
    { me: true, key: 'mockChat2' },
    { me: false, key: 'mockChat3' },
    { me: true, key: 'mockChat4' },
  ];
  return (
    <MockShell icon={<MessageCircle className="h-3.5 w-3.5" />} title="WhatsApp">
      <div className="space-y-3">
        {messages.map((message, index) => (
          <motion.p
            key={message.key}
            {...item(index)}
            className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm ${message.me ? 'ml-auto rounded-br-sm bg-accent text-accent-ink' : 'rounded-bl-sm bg-tint/10 text-paper'}`}
          >
            {t(message.key)}
          </motion.p>
        ))}
      </div>
    </MockShell>
  );
}

export function DiagnosisMock() {
  const { t } = useLanguage();
  const findings = ['mockDiag1', 'mockDiag2', 'mockDiag3'];
  return (
    <MockShell icon={<Search className="h-3.5 w-3.5" />} title="diagnostico.pdf">
      <p className="font-condensed text-2xl font-black uppercase">{t('stepDiagnosis')}</p>
      <ul className="mt-4 space-y-3">
        {findings.map((finding, index) => (
          <motion.li key={finding} {...item(index)} className="flex items-center gap-3 text-sm text-paper/85">
            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-400/15 text-xs text-amber-400">!</span>
            {t(finding)}
          </motion.li>
        ))}
      </ul>
      <motion.div {...item(3)} className="mt-6 rounded-xl border border-accent/30 bg-accent/10 p-4">
        <p className="text-xs text-muted">{t('mockDiagSaving')}</p>
        <p className="font-condensed text-3xl font-black text-accent">{t('mockDiagHours')}</p>
      </motion.div>
    </MockShell>
  );
}

export function ProposalMock() {
  const { t } = useLanguage();
  const rows = [
    ['mockPropScope', 'mockPropScopeValue'],
    ['mockPropTime', 'mockPropTimeValue'],
    ['mockPropDeliveries', 'mockPropDeliveriesValue'],
  ];
  return (
    <MockShell icon={<FileText className="h-3.5 w-3.5" />} title="proposta.pdf">
      <p className="font-condensed text-2xl font-black uppercase">{t('stepProposal')}</p>
      <dl className="mt-4 divide-y divide-line">
        {rows.map(([label, value], index) => (
          <motion.div key={label} {...item(index)} className="flex justify-between gap-4 py-3 text-sm">
            <dt className="text-muted">{t(label)}</dt>
            <dd className="text-right text-paper">{t(value)}</dd>
          </motion.div>
        ))}
      </dl>
      <motion.p
        initial={{ opacity: 0, scale: 1.6, rotate: -14 }}
        animate={{ opacity: 1, scale: 1, rotate: -8 }}
        transition={{ delay: 0.8, type: 'spring', stiffness: 260, damping: 16 }}
        className="mt-6 inline-block rounded-lg border-2 border-emerald-400 px-3 py-1 font-condensed text-xl font-black uppercase text-emerald-400"
      >
        {t('mockPropApproved')}
      </motion.p>
    </MockShell>
  );
}

export function BuildMock() {
  const { t } = useLanguage();
  const code = [
    { indent: 0, text: 'export async function listarPedidos() {', tone: 'text-accent' },
    { indent: 1, text: 'const pedidos = await db.pedidos.findAll();', tone: 'text-paper/80' },
    { indent: 1, text: 'return pedidos.filter(atrasados);', tone: 'text-paper/80' },
    { indent: 0, text: '}', tone: 'text-accent' },
  ];
  return (
    <MockShell icon={<span className="font-mono text-xs">{'</>'}</span>} title="pedidos.service.ts">
      <div className="space-y-2 font-mono text-[13px]">
        {code.map((line, index) => (
          <motion.p key={line.text} {...item(index)} className={line.tone} style={{ paddingLeft: line.indent * 20 }}>
            {line.text}
          </motion.p>
        ))}
      </div>
      <motion.div {...item(4)} className="mt-8">
        <div className="flex justify-between text-xs text-muted">
          <span>{t('mockBuildDelivery')}</span>
          <span>75%</span>
        </div>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-tint/10">
          <motion.div className="h-full origin-left rounded-full bg-accent" initial={{ scaleX: 0 }} animate={{ scaleX: 0.75 }} transition={{ delay: 0.9, duration: 1 }} />
        </div>
      </motion.div>
    </MockShell>
  );
}

export function LiveMock() {
  const { t } = useLanguage();
  const bars = [40, 55, 48, 70, 62, 85, 78];
  const kpis = [
    ['mockLiveToday', '128'],
    ['mockLiveLate', '0'],
    ['mockLiveHours', '12h'],
  ];
  return (
    <MockShell icon={<Server className="h-3.5 w-3.5" />} title="painel.suaempresa.com.br">
      <div className="flex items-center justify-between">
        <p className="font-condensed text-2xl font-black uppercase">{t('mockLiveTitle')}</p>
        <span className="flex items-center gap-1.5 rounded-full bg-emerald-400/15 px-2.5 py-1 text-xs text-emerald-400">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
          {t('stepLive')}
        </span>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-2">
        {kpis.map(([label, value], index) => (
          <motion.div key={label} {...item(index)} className="rounded-xl bg-tint/5 p-3">
            <p className="text-[11px] text-muted">{t(label)}</p>
            <p className="font-condensed text-2xl font-black">{value}</p>
          </motion.div>
        ))}
      </div>
      <div className="mt-4 flex h-24 items-end gap-1.5">
        {bars.map((height, index) => (
          <motion.div
            key={index}
            className={`flex-1 origin-bottom rounded-t ${index === bars.length - 1 ? 'bg-accent' : 'bg-accent/30'}`}
            style={{ height: `${height}%` }}
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ delay: 0.4 + index * 0.06, duration: 0.6 }}
          />
        ))}
      </div>
      <motion.p {...item(5)} className="mt-4 flex items-center gap-2 text-xs text-muted">
        <Check className="h-3.5 w-3.5 text-emerald-400" />
        {t('mockLiveSupport')}
      </motion.p>
    </MockShell>
  );
}
