import { useState } from 'react';
import { CheckSquare, ShieldAlert, Square } from 'lucide-react';
import { SEVERITY_DEFINITIONS } from '../data/irFramework';
import { PLAYBOOKS } from '../data/playbooks';
import type { Incident, PlaybookCategory, SeverityLevel } from '../types/ir';
import { SeverityBadge } from './SeverityBadge';

interface PlaybooksViewProps {
  selectedIncident: Incident;
  onToggleStep: (incidentId: string, stepId: string) => void;
}

const SEVERITIES: SeverityLevel[] = ['Critical', 'High', 'Medium', 'Low'];

export function PlaybooksView({
  selectedIncident,
  onToggleStep,
}: PlaybooksViewProps) {
  const [activePlaybookId, setActivePlaybookId] = useState<PlaybookCategory>(
    selectedIncident.playbook
  );

  const playbook =
    PLAYBOOKS.find((p) => p.id === activePlaybookId) ?? PLAYBOOKS[0];

  const totalSteps = playbook.stages.reduce((acc, s) => acc + s.steps.length, 0);
  const completedInPlaybook = playbook.stages.reduce(
    (acc, s) =>
      acc +
      s.steps.filter((st) =>
        selectedIncident.completedPlaybookSteps.includes(st.id)
      ).length,
    0
  );

  return (
    <div className="flex-1 space-y-6 p-5 lg:p-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#1E2736] pb-4">
        <div>
          <h2 className="font-display text-xl font-semibold text-[#F0F4F8]">
            Incident Response Playbooks
          </h2>
          <p className="mt-1 max-w-4xl text-sm text-[#94A3B8]">
            Detailed procedures authored for this demo, mapped to the{' '}
            <a
              href="https://github.com/Shreenkhala/Incident-Response"
              target="_blank"
              rel="noreferrer"
              className="text-[#38BDF8] hover:underline"
            >
              Shreenkhala/Incident-Response
            </a>{' '}
            six-stage framework and linked to{' '}
            <span className="font-mono text-[#38BDF8]">{selectedIncident.id}</span>
          </p>
        </div>
        <div className="border border-[#1E2736] bg-[#121721] px-3.5 py-2 font-mono text-xs text-[#F0F4F8] tabular-nums">
          Completed on {selectedIncident.id}: {completedInPlaybook} / {totalSteps}
        </div>
      </div>

      <div className="flex items-start gap-2.5 border border-[#1E2736] bg-[#121721] px-4 py-3 text-[11px] leading-relaxed text-[#94A3B8]">
        <span className="mt-px shrink-0 border border-[#2D394E] px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#38BDF8]">
          Source note
        </span>
        <span>
          Upstream lists these five playbook names as planned work in its To-Do
          checklist. The step-by-step actions below, along with the{' '}
          <span className="text-[#CBD5E1]">Illustrative</span> response targets,
          were written for this demo and are not verbatim upstream content.
        </span>
      </div>

      {/* Playbook Selector Strip */}
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-5">
        {PLAYBOOKS.map((pb) => {
          const isSelected = pb.id === playbook.id;
          const isIncidentMatch = pb.id === selectedIncident.playbook;
          return (
            <button
              key={pb.id}
              type="button"
              onClick={() => setActivePlaybookId(pb.id)}
              className={`border p-3.5 text-left transition-colors ${
                isSelected
                  ? 'border-[#38BDF8] bg-[#141E2E]'
                  : 'border-[#1E2736] bg-[#121721] hover:border-[#2D394E]'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <SeverityBadge severity={pb.defaultSeverity} compact />
                {isIncidentMatch && (
                  <span className="font-mono text-[10px] text-[#38BDF8]">
                    ASSIGNED
                  </span>
                )}
              </div>
              <div className="mt-2 font-display text-sm font-semibold text-[#F0F4F8]">
                {pb.id}
              </div>
              <div className="mt-1 font-mono text-[11px] text-[#94A3B8]">
                {pb.targetSla}
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected Playbook Execution Matrix */}
      <div className="border border-[#1E2736] bg-[#0E121A]">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E2736] px-5 py-4">
          <div className="max-w-3xl">
            <h3 className="font-display text-lg font-semibold text-[#F0F4F8]">
              {playbook.id} Playbook
            </h3>
            <p className="mt-1 text-sm text-[#CBD5E1]">{playbook.overview}</p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {playbook.primaryArtifacts.map((platform) => (
              <span
                key={platform}
                className="border border-[#2D394E] bg-[#121721] px-2.5 py-1 font-mono text-xs text-[#38BDF8]"
              >
                {platform} Artifacts
              </span>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 divide-y divide-[#1E2736] lg:grid-cols-2 lg:divide-x lg:divide-y-0">
          {playbook.stages.map((stageBlock) => (
            <div
              key={stageBlock.stage}
              className="border-b border-[#1E2736] p-5 last:border-b-0"
            >
              <div className="mb-3 flex items-center justify-between">
                <h4 className="font-display text-sm font-semibold text-[#F0F4F8]">
                  {stageBlock.title}
                </h4>
                {selectedIncident.stage === stageBlock.stage && (
                  <span className="border border-[#38BDF8]/50 bg-[#38BDF8]/10 px-2 py-0.5 font-mono text-[10px] text-[#38BDF8]">
                    CURRENT STAGE
                  </span>
                )}
              </div>

              <div className="space-y-2">
                {stageBlock.steps.map((step) => {
                  const checked =
                    selectedIncident.completedPlaybookSteps.includes(step.id);
                  return (
                    <button
                      key={step.id}
                      type="button"
                      onClick={() => onToggleStep(selectedIncident.id, step.id)}
                      className="flex w-full items-start gap-3 border border-[#1E2736] bg-[#121721] px-3 py-2.5 text-left hover:border-[#2D394E]"
                    >
                      {checked ? (
                        <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                      ) : (
                        <Square className="mt-0.5 h-4 w-4 shrink-0 text-[#94A3B8]" />
                      )}
                      <span
                        className={`text-[13px] ${
                          checked ? 'text-[#94A3B8]' : 'text-[#F0F4F8]'
                        }`}
                      >
                        {step.text}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Severity Classification Reference */}
      <div className="border border-[#1E2736] bg-[#0E121A]">
        <div className="flex items-center gap-2 border-b border-[#1E2736] px-5 py-3.5">
          <ShieldAlert className="h-4 w-4 text-[#38BDF8]" />
          <h3 className="font-display text-sm font-semibold text-[#F0F4F8]">
            Incident Severity Classification Matrix
          </h3>
        </div>
        <div className="grid grid-cols-1 divide-y divide-[#1E2736] md:grid-cols-4 md:divide-x md:divide-y-0">
          {SEVERITIES.map((sev) => {
            const def = SEVERITY_DEFINITIONS[sev];
            return (
              <div key={sev} className="p-4">
                <SeverityBadge severity={sev} />
                <p className="mt-2.5 text-xs font-medium text-[#F0F4F8]">
                  {def.description}
                </p>
                <p className="mt-1 text-xs text-[#94A3B8]">{def.examples}</p>
                <div className="mt-3 font-mono text-[11px] text-[#38BDF8]">
                  {def.slaTarget}
                </div>
              </div>
            );
          })}
        </div>
        <p className="border-t border-[#1E2736] px-5 py-3 text-[11px] leading-relaxed text-[#94A3B8]">
          Response targets are illustrative demo values. The upstream framework
          defines the four severity levels and their descriptions, but not
          response SLAs.
        </p>
      </div>
    </div>
  );
}
