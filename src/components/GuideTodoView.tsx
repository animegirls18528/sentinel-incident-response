import { CheckSquare, ExternalLink, Square } from 'lucide-react';
import {
  BEST_PRACTICES,
  LIFECYCLE_STAGES,
  REPO_TODO_SECTIONS,
  TOOL_ECOSYSTEM,
} from '../data/irFramework';

interface GuideTodoViewProps {
  repoTodoDone: Record<string, boolean>;
  onToggleRepoTodo: (id: string) => void;
  guideChecks: Record<string, boolean>;
  onToggleGuideCheck: (id: string) => void;
}

const GUIDE_CHECKLIST = [
  { id: 'det-0', phase: 'Detection Phase', text: 'Acknowledge the alert.' },
  {
    id: 'det-1',
    phase: 'Detection Phase',
    text: 'Identify the scope and severity of the incident.',
  },
  { id: 'con-0', phase: 'Containment Phase', text: 'Isolate affected systems.' },
  {
    id: 'con-1',
    phase: 'Containment Phase',
    text: 'Notify the incident response team.',
  },
  { id: 'rec-0', phase: 'Recovery Phase', text: 'Verify system integrity.' },
  {
    id: 'rec-1',
    phase: 'Recovery Phase',
    text: 'Restore services and monitor for recurrence.',
  },
];

const PROVENANCE = [
  {
    label: 'From upstream framework',
    tone: 'text-emerald-400',
    items: [
      'Six-stage lifecycle names and objectives',
      'Five response roles and responsibilities',
      'Four severity levels, descriptions and example types',
      'Metrics, tool ecosystem and best practices',
      'Artifact categories and item coverage',
      'Communication template names',
      'To-Do checklist structure',
    ],
  },
  {
    label: 'Adapted for this demo',
    tone: 'text-[#38BDF8]',
    items: [
      'Artifact descriptions and command hints (upstream lists bare names)',
      'Severity usage examples and response targets (Illustrative)',
      'Page layout, terminology and interaction model',
    ],
  },
  {
    label: 'Original demo content',
    tone: 'text-amber-400',
    items: [
      'Step-by-step actions for the five incident-type playbooks',
      'Synthetic incidents (except INC-2026-042, captured from a real Wazuh alert), assets, metrics and timeline entries',
      'Communication template bodies',
      'Dashboard, state persistence and all UI code',
    ],
  },
];

export function GuideTodoView({
  repoTodoDone,
  onToggleRepoTodo,
  guideChecks,
  onToggleGuideCheck,
}: GuideTodoViewProps) {
  const totalTodos = REPO_TODO_SECTIONS.reduce(
    (sum, s) => sum + s.items.length,
    0
  );
  const doneTodos = REPO_TODO_SECTIONS.reduce(
    (sum, s) => sum + s.items.filter((i) => repoTodoDone[i.id]).length,
    0
  );

  return (
    <div className="flex-1 space-y-6 p-5 lg:p-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#1E2736] pb-4">
        <div>
          <h2 className="font-display text-xl font-semibold text-[#F0F4F8]">
            Incident Response Guide &amp; Repository To-Do
          </h2>
          <p className="mt-1 max-w-3xl text-sm text-[#94A3B8]">
            Reference framework, toolchain integrations, and upstream to-do
            tracking — adapted from{' '}
            <a
              href="https://github.com/Shreenkhala/Incident-Response"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-[#38BDF8] hover:underline"
            >
              Shreenkhala/Incident-Response
              <ExternalLink className="h-3 w-3" />
            </a>
          </p>
        </div>

        <div className="border border-[#1E2736] bg-[#121721] px-3.5 py-2 font-mono text-xs text-[#F0F4F8] tabular-nums">
          Program To-Do: {doneTodos} / {totalTodos} complete
        </div>
      </div>

      {/* 6-Stage Lifecycle Reference */}
      <section className="border border-[#1E2736] bg-[#0E121A]">
        <div className="border-b border-[#1E2736] px-5 py-3.5">
          <h3 className="font-display text-sm font-semibold text-[#F0F4F8]">
            Six-Stage Incident Response Lifecycle
          </h3>
        </div>
        <div className="grid grid-cols-1 divide-y divide-[#1E2736] md:grid-cols-2 lg:grid-cols-3 lg:divide-x lg:divide-y-0">
          {LIFECYCLE_STAGES.map((stage) => (
            <div
              key={stage.id}
              className="border-b border-[#1E2736] p-4 last:border-b-0"
            >
              <h4 className="font-display text-sm font-semibold text-[#F0F4F8]">
                <span className="mr-2 font-mono text-xs text-[#38BDF8] tabular-nums">
                  {String(stage.stepNumber).padStart(2, '0')}
                </span>
                {stage.label}
              </h4>
              <p className="mt-1 text-xs text-[#94A3B8]">{stage.objective}</p>
              <ul className="mt-3 space-y-1.5 text-xs text-[#CBD5E1]">
                {stage.checklist.map((line) => (
                  <li key={line} className="flex gap-2">
                    <span className="text-[#38BDF8]">·</span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Source Provenance */}
      <section className="border border-[#1E2736] bg-[#0E121A]">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1E2736] px-5 py-3.5">
          <h3 className="font-display text-sm font-semibold text-[#F0F4F8]">
            Source Provenance
          </h3>
          <span className="font-mono text-[10px] uppercase tracking-wider text-[#94A3B8]">
            Upstream checked 2026-12-01
          </span>
        </div>
        <div className="grid grid-cols-1 divide-y divide-[#1E2736] md:grid-cols-3 md:divide-x md:divide-y-0">
          {PROVENANCE.map((group) => (
            <div key={group.label} className="p-4">
              <h4
                className={`font-mono text-[10px] font-semibold uppercase tracking-wider ${group.tone}`}
              >
                {group.label}
              </h4>
              <ul className="mt-2.5 space-y-1.5 text-xs text-[#CBD5E1]">
                {group.items.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="text-[#475569]">·</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="border-t border-[#1E2736] px-5 py-3 text-[11px] leading-relaxed text-[#94A3B8]">
          Upstream states the MIT license in its README, guide and playbook, but
          the repository ships no LICENSE file and GitHub reports no detected
          license. This is an independent adaptation, not affiliated with or
          endorsed by the upstream author.
        </p>
      </section>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        {/* Guide Quick Checklist & Best Practices */}
        <div className="space-y-6">
          <section className="border border-[#1E2736] bg-[#0E121A]">
            <div className="border-b border-[#1E2736] px-5 py-3.5">
              <h3 className="font-display text-sm font-semibold text-[#F0F4F8]">
                Standard Incident Response Checklist
              </h3>
            </div>
            <div className="divide-y divide-[#1E2736]">
              {GUIDE_CHECKLIST.map((item) => {
                const checked = Boolean(guideChecks[item.id]);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onToggleGuideCheck(item.id)}
                    className="flex w-full items-center justify-between gap-3 px-5 py-3 text-left hover:bg-[#121721]"
                  >
                    <div className="flex items-center gap-3">
                      {checked ? (
                        <CheckSquare className="h-4 w-4 shrink-0 text-emerald-400" />
                      ) : (
                        <Square className="h-4 w-4 shrink-0 text-[#94A3B8]" />
                      )}
                      <span
                        className={`text-sm ${
                          checked ? 'text-[#94A3B8]' : 'text-[#F0F4F8]'
                        }`}
                      >
                        {item.text}
                      </span>
                    </div>
                    <span className="font-mono text-[11px] text-[#38BDF8]">
                      {item.phase}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          <section className="border border-[#1E2736] bg-[#0E121A]">
            <div className="border-b border-[#1E2736] px-5 py-3.5">
              <h3 className="font-display text-sm font-semibold text-[#F0F4F8]">
                Tools &amp; Best Practices
              </h3>
            </div>
            <div className="divide-y divide-[#1E2736]">
              {TOOL_ECOSYSTEM.map((group) => (
                <div key={group.category} className="px-5 py-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#F0F4F8]">
                      {group.category}
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {group.tools.map((tool) => (
                        <span
                          key={tool}
                          className="border border-[#253042] bg-[#121721] px-2 py-0.5 font-mono text-[11px] text-[#38BDF8]"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                  <p className="mt-1 text-xs text-[#94A3B8]">{group.role}</p>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-1 gap-3 border-t border-[#1E2736] bg-[#121721] p-4 sm:grid-cols-2">
              {BEST_PRACTICES.map((bp) => (
                <div key={bp.title} className="border border-[#1E2736] bg-[#0B0E14] p-3">
                  <div className="text-xs font-semibold text-[#F0F4F8]">
                    {bp.title}
                  </div>
                  <p className="mt-1 text-[11px] leading-relaxed text-[#94A3B8]">
                    {bp.detail}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Repository To-Do List */}
        <section className="border border-[#1E2736] bg-[#0E121A]">
          <div className="border-b border-[#1E2736] px-5 py-3.5">
            <h3 className="font-display text-sm font-semibold text-[#F0F4F8]">
              Incident Response Program To-Do Tracker
            </h3>
          </div>
          <p className="border-b border-[#1E2736] bg-[#121721] px-5 py-2.5 text-[11px] leading-relaxed text-[#94A3B8]">
            Defaults reflect the upstream repository&apos;s actual state. Most
            items — including the five incident-type playbooks, templates and
            LICENSE file — remain open upstream.
          </p>
          <div className="divide-y divide-[#1E2736]">
            {REPO_TODO_SECTIONS.map((sec) => (
              <div key={sec.id} className="p-4">
                <h4 className="mb-2.5 font-display text-xs font-semibold uppercase tracking-wider text-[#38BDF8]">
                  {sec.title}
                </h4>
                <div className="space-y-1.5">
                  {sec.items.map((item) => {
                    const checked = Boolean(repoTodoDone[item.id]);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => onToggleRepoTodo(item.id)}
                        className="flex w-full items-start gap-2.5 border border-[#1E2736] bg-[#121721] px-3 py-2 text-left hover:border-[#2D394E]"
                      >
                        {checked ? (
                          <CheckSquare className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                        ) : (
                          <Square className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#94A3B8]" />
                        )}
                        <span
                          className={`text-xs ${
                            checked ? 'text-[#94A3B8]' : 'text-[#F0F4F8]'
                          }`}
                        >
                          {item.group && (
                            <strong className="mr-1.5 font-mono text-[10px] text-[#38BDF8]">
                              [{item.group}]
                            </strong>
                          )}
                          {item.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
