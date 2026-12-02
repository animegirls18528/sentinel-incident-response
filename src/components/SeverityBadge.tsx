import type { SeverityLevel } from '../types/ir';

interface SeverityBadgeProps {
  severity: SeverityLevel;
  compact?: boolean;
}

const STYLES: Record<SeverityLevel, string> = {
  Critical: 'bg-red-500/15 text-red-400 border-red-500/40',
  High: 'bg-amber-500/15 text-amber-400 border-amber-500/40',
  Medium: 'bg-sky-500/15 text-sky-400 border-sky-500/40',
  Low: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/40',
};

export function SeverityBadge({ severity, compact = false }: SeverityBadgeProps) {
  return (
    <span
      className={`inline-flex items-center justify-center border font-mono font-semibold uppercase tracking-wider tabular-nums ${
        compact ? 'px-1.5 py-0.5 text-[10px]' : 'px-2 py-0.5 text-[11px]'
      } ${STYLES[severity]}`}
    >
      {severity}
    </span>
  );
}
