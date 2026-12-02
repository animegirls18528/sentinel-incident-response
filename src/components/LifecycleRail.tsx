import { Check } from 'lucide-react';
import { LIFECYCLE_STAGES } from '../data/irFramework';
import type { LifecycleStageId } from '../types/ir';

interface LifecycleRailProps {
  currentStage: LifecycleStageId;
  mttdMinutes: number;
  onSelectStage: (stage: LifecycleStageId) => void;
}

export function LifecycleRail({
  currentStage,
  mttdMinutes,
  onSelectStage,
}: LifecycleRailProps) {
  const activeIndex = LIFECYCLE_STAGES.findIndex((s) => s.id === currentStage);

  return (
    <section
      aria-label="Incident Response Lifecycle Stages"
      className="border-b border-[#1E2736] bg-[#10151F] px-4 py-3 lg:px-6"
    >
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
        {LIFECYCLE_STAGES.map((stage, idx) => {
          const isCompleted = idx < activeIndex;
          const isCurrent = idx === activeIndex;

          const statusText = isCompleted
            ? idx === 1
              ? `${mttdMinutes}m MTTD`
              : 'Completed'
            : isCurrent
              ? 'Active Stage'
              : 'Pending';

          return (
            <button
              key={stage.id}
              type="button"
              onClick={() => onSelectStage(stage.id)}
              className={`group flex min-w-0 flex-col justify-between gap-1 border px-3 py-2 text-left transition-colors duration-150 ${
                isCurrent
                  ? 'border-[#38BDF8] bg-[#132235]'
                  : isCompleted
                    ? 'border-emerald-500/45 bg-[#111B24] hover:border-emerald-400'
                    : 'border-[#1E2736] bg-[#121721] hover:border-[#2D394E] hover:bg-[#161D2A]'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] text-[#94A3B8] tabular-nums">
                  {String(stage.stepNumber).padStart(2, '0')}
                </span>
                {isCompleted ? (
                  <Check className="h-3.5 w-3.5 text-emerald-400" strokeWidth={2.25} />
                ) : isCurrent ? (
                  <span className="h-2 w-2 bg-[#38BDF8]" />
                ) : (
                  <span className="h-2 w-2 bg-[#2D394E]" />
                )}
              </div>
              <div className="truncate text-[13px] font-semibold text-[#F0F4F8]">
                <span className="sm:hidden">{stage.shortLabel}</span>
                <span className="hidden sm:inline">{stage.label}</span>
              </div>
              <div
                className={`text-[11px] font-medium ${
                  isCurrent
                    ? 'text-[#38BDF8]'
                    : isCompleted
                      ? 'text-emerald-400'
                      : 'text-[#94A3B8]'
                }`}
              >
                {statusText}
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
