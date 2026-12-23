import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { SeverityPill } from '@/components/ui/SeverityPill';
import type { CritiqueIssue } from '@/types/critique';

interface IssueCardProps {
  issue: CritiqueIssue;
  index: number;
  isHighlighted?: boolean;
  onHover?: (id: string | null) => void;
  style?: React.CSSProperties;
}

export const IssueCard: React.FC<IssueCardProps> = ({
  issue,
  index,
  isHighlighted = false,
  onHover,
  style,
}) => {
  const reduced = useReducedMotion();

  // Semantic Sizing logic
  let paddingClass = 'p-4';
  let titleClass = 'text-[14px]';
  let bodyClass = 'text-[13px]';
  let borderClass = 'border-[rgba(255,255,255,0.08)]';
  let bgClass = 'bg-[#090B0F]/92';

  switch (issue.severity) {
    case 'critical':
      paddingClass = 'p-6';
      titleClass = 'text-[16px] font-bold';
      bodyClass = 'text-[14px]';
      borderClass = 'border-[rgba(239,68,68,0.28)]';
      bgClass = 'bg-[#120A0C]/95';
      break;
    case 'major':
      paddingClass = 'p-5';
      titleClass = 'text-[15px] font-semibold';
      bodyClass = 'text-[13.5px]';
      bgClass = 'bg-[#090B0F]/92';
      break;
    case 'minor':
      paddingClass = 'p-4';
      titleClass = 'text-[14px] font-medium';
      bodyClass = 'text-[13px]';
      bgClass = 'bg-[#090B0F]/90';
      break;
    case 'suggestion':
      paddingClass = 'p-3 py-2.5';
      titleClass = 'text-[13px] font-normal';
      bodyClass = 'text-[12px] opacity-85';
      borderClass = 'border-white/[0.06]';
      bgClass = 'bg-[#090B0F]/80';
      break;
  }

  // Highlight override
  if (isHighlighted) {
    borderClass = 'border-[rgba(94,139,255,0.55)] shadow-[0_0_0_1px_rgba(94,139,255,0.24)]';
    bgClass = 'bg-[#0D1322]/95';
  }

  return (
    <motion.article
      id={`issue-${issue.id}`}
      data-issue-id={issue.id}
      style={style}
      onMouseEnter={() => onHover?.(issue.id)}
      onMouseLeave={() => onHover?.(null)}
      initial={reduced ? { opacity: 0 } : { opacity: 0, y: 10, filter: 'blur(4px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      transition={{
        default: { type: 'spring', stiffness: 400, damping: 30 },
        opacity: { duration: 0.35 },
        filter: { duration: 0.35 },
        y: { duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] },
      }}
      className={[
        'relative rounded-xl border cursor-default',
        'transition-colors duration-200',
        paddingClass,
        borderClass,
        bgClass,
        !isHighlighted && issue.severity !== 'suggestion' ? 'hover:border-[rgba(255,255,255,0.12)] hover:bg-[rgba(255,255,255,0.03)]' : '',
        !isHighlighted && issue.severity === 'suggestion' ? 'hover:bg-[rgba(255,255,255,0.02)]' : ''
      ].join(' ')}
      aria-label={`Issue ${index + 1}: ${issue.title}, severity ${issue.severity}`}
    >
      {/* Number badge + severity + title */}
      <div className="flex items-start gap-3 mb-3">
        {/* Issue number */}
        <span
          className="text-mono text-[11px] font-bold text-[#9C9CA5] shrink-0 mt-0.5 w-4 text-right"
          aria-hidden="true"
        >
          {index + 1}
        </span>

        <div className="flex flex-col gap-1.5 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <SeverityPill severity={issue.severity} />
          </div>
          <h3 className={`${titleClass} text-[#E4E4E7] leading-snug`}>
            {issue.title}
          </h3>
        </div>
      </div>

      {/* Heuristic / WCAG tag */}
      <div className="ml-7 mb-3">
        <span className="text-mono text-[11px] text-[#9C9CA5] bg-[rgba(255,255,255,0.04)] border border-[rgba(255,255,255,0.06)] px-2 py-0.5 rounded-md">
          {issue.heuristic}
        </span>
      </div>

      {/* Body — What / Why / Fix */}
      <dl className={`ml-7 space-y-2.5 ${bodyClass}`}>
        <div>
          <dt className="text-label text-[#9C9CA5] mb-0.5">What</dt>
          <dd className="text-[#A1A1AA] leading-relaxed">{issue.what}</dd>
        </div>
        {issue.severity !== 'suggestion' && (
          <div>
            <dt className="text-label text-[#9C9CA5] mb-0.5">Why it matters</dt>
            <dd className="text-[#A1A1AA] leading-relaxed">{issue.why}</dd>
          </div>
        )}
        <div>
          <dt className="text-label text-[#89A8E8] mb-0.5">Fix</dt>
          <dd className="text-[#E4E4E7] leading-relaxed">{issue.fix}</dd>
        </div>
      </dl>
    </motion.article>
  );
};

export default IssueCard;
