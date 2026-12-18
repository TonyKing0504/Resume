import React, { useRef } from 'react';
import { useInView } from '../../hooks/useInView';
import { useLanguage } from '../../i18n/LanguageContext';
import { useCountUp } from '../../lib/motion/useCountUp';

const grouped = (v: number) => Math.round(v).toLocaleString('en-US');

interface StatDef {
  target: number;
  format: (v: number) => string;
  label: string;
  context: string;
}

const StatPanel: React.FC<{ stat: StatDef; active: boolean }> = ({ stat, active }) => {
  const value = useCountUp(stat.target, active);
  return (
    <div className="panel p-5">
      <p className="eyebrow mb-3">{stat.label}</p>
      <p className="font-display text-[28px] font-semibold text-ink leading-none mb-3 tabular-nums">
        {stat.format(value)}
      </p>
      <p className="font-mono text-[12px] text-ink-secondary">{stat.context}</p>
    </div>
  );
};

const Stats: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { threshold: 0.3, once: true });
  const { language } = useLanguage();
  const zh = language === 'zh';

  const stats: StatDef[] = [
    {
      target: 3000,
      format: (v) => `${grouped(v)}+`,
      label: zh ? '真实对话标注归因' : 'Conversations labeled',
      context: 'KAYAK',
    },
    {
      target: 18,
      format: (v) => `+${Math.round(v)}%`,
      label: zh ? '条件填齐率' : 'Condition completion',
      context: zh ? 'KAYAK A/B 测试，相对提升' : 'KAYAK A/B test, relative',
    },
    {
      target: 25,
      format: (v) => `−${Math.round(v)}%`,
      label: zh ? '重复追问率' : 'Repeated questions',
      context: zh ? 'KAYAK A/B 测试，相对下降' : 'KAYAK A/B test, relative',
    },
    {
      target: 1050,
      format: grouped,
      label: zh ? '自动化测试通过' : 'Automated tests passing',
      context: zh ? '个人学习 Agent' : 'Learning Agent',
    },
  ];

  return (
    <section className="bg-page border-y border-hairline">
      <div
        ref={ref}
        className="max-w-grid mx-auto px-6 lg:px-8 py-10 grid grid-cols-2 lg:grid-cols-4 gap-4"
      >
        {stats.map((stat) => (
          <StatPanel key={stat.label} stat={stat} active={inView} />
        ))}
      </div>
    </section>
  );
};

export default Stats;
