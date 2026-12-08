import { useMemo, useState } from 'react';
import {
  CheckSquare,
  ChevronRight,
  Clock,
  FileSearch,
  MessageSquarePlus,
  Search,
  ShieldAlert,
  Square,
  Users,
} from 'lucide-react';
import { FORENSIC_ARTIFACTS } from '../data/artifacts';
import { LIFECYCLE_STAGES, ROLE_DEFINITIONS } from '../data/irFramework';
import { PLAYBOOKS } from '../data/playbooks';
import type {
  ArtifactStatus,
  Incident,
  LifecycleStageId,
  RoleAssignment,
  SeverityLevel,
  TimelineEntry,
} from '../types/ir';
import { SeverityBadge } from './SeverityBadge';

interface CommandWorkbenchProps {
  incidents: Incident[];
  selectedIncident: Incident;
  metrics: {
    total: number;
    active: number;
    avgMttd: number;
    avgMttr: number;
    criticalCount: number;
    recurrenceRate: string;
  };
  onSelectIncident: (id: string) => void;
  onSetSeverity: (id: string, severity: SeverityLevel) => void;
  onSetStage: (id: string, stage: LifecycleStageId) => void;
  onUpdateRoles: (id: string, roles: RoleAssignment) => void;
  onTogglePlaybookStep: (id: string, stepId: string) => void;
  onSetArtifactStatus: (
    id: string,
    artifactId: string,
    status: ArtifactStatus
  ) => void;
  onAddTimelineEntry: (
    id: string,
    note: string,
    author: string,
    role: string,
    kind: TimelineEntry['kind']
  ) => void;
  onNavigateView: (view: 'playbooks' | 'artifacts' | 'comms') => void;
}

const SEVERITY_OPTIONS: SeverityLevel[] = ['Critical', 'High', 'Medium', 'Low'];

const ARTIFACT_STATUS_ORDER: ArtifactStatus[] = [
  'pending',
  'collecting',
  'collected',
  'verified',
];

const ARTIFACT_STATUS_STYLE: Record<ArtifactStatus, string> = {
  pending: 'text-[#94A3B8] border-[#2D394E] bg-[#10151F]',
  collecting: 'text-amber-300 border-amber-500/40 bg-amber-500/10',
  collected: 'text-sky-300 border-sky-500/40 bg-sky-500/10',
  verified: 'text-emerald-400 border-emerald-500/40 bg-emerald-500/10',
};

function formatTimeShort(iso: string): string {
  try {
    return new Date(iso).toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return '--:--';
  }
}

function formatDateTime(iso: string): string {
  try {
    return new Date(iso).toLocaleString([], {
      dateStyle: 'medium',
      timeStyle: 'medium',
    });
  } catch {
    return iso;
  }
}

function CardField({
  label,
  value,
  mono = false,
}: {
  label: string;
  value: string;
  mono?: boolean;
}) {
  return (
    <div className="border border-[#1E2736] bg-[#121721] px-3 py-2">
      <div className="text-[10px] font-semibold uppercase tracking-wide text-[#94A3B8]">
        {label}
      </div>
      <div
        className={`mt-0.5 break-words text-[13px] text-[#F0F4F8] ${
          mono ? 'font-mono' : ''
        }`}
      >
        {value || '—'}
      </div>
    </div>
  );
}

function WazuhIncidentCardPanel({ incident }: { incident: Incident }) {
  const card = incident.wazuh;
  if (!card) {
    return (
      <div className="border border-[#1E2736] bg-[#121721] px-4 py-6 text-center">
        <p className="text-sm font-medium text-[#F0F4F8]">
          No Wazuh alert linked to {incident.id}
        </p>
        <p className="mt-1 text-xs text-[#94A3B8]">
          Use <span className="text-[#38BDF8]">Declare Incident</span> and fill
          the Wazuh alert section, or select INC-2026-042 to see the real
          Week 6 Incident Card.
        </p>
      </div>
    );
  }

  const { alert, fileChange } = card;
  return (
    <div className="space-y-4">
      {card.isSample && (
        <div className="border border-amber-500/40 bg-amber-500/10 px-3 py-2 text-[11px] leading-relaxed text-amber-200">
          <strong>SAMPLE STRUCTURE.</strong> {card.sourceNote}
        </div>
      )}

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        <CardField label="Incident ID" value={incident.id} mono />
        <CardField label="Status" value={incident.status} />
        <CardField label="Wazuh rule ID" value={alert.ruleId} mono />
        <CardField label="Alert name" value={alert.ruleName} />
        <CardField label="Agent / machine" value={alert.agentName} mono />
        <CardField label="Occurred at" value={formatDateTime(alert.occurredAt)} />
        <CardField
          label="Severity"
          value={`${incident.severity} · ${incident.playbook}`}
        />
        <CardField
          label="Decoder / source"
          value={[alert.decoder, alert.location].filter(Boolean).join(' · ')}
        />
      </div>

      <div>
        <h4 className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-[#94A3B8]">
          Affected file / path
        </h4>
        <div className="border border-[#1E2736] bg-[#121721] px-3 py-2">
          <div className="break-all font-mono text-[13px] text-[#F0F4F8]">
            {fileChange.path}
          </div>
          <div className="mt-1 text-[11px] text-[#94A3B8]">
            Change type:{' '}
            <span className="font-semibold text-[#38BDF8]">
              {fileChange.changeType}
            </span>
          </div>
        </div>
      </div>

      <div>
        <h4 className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-[#94A3B8]">
          Alert detail
        </h4>
        <p className="border border-[#1E2736] bg-[#121721] px-3 py-2 text-[13px] leading-relaxed text-[#F0F4F8]">
          {alert.ruleDescription}
        </p>
        {alert.rawLog && (
          <pre className="mt-2 overflow-x-auto border border-[#1E2736] bg-[#0B0E14] p-3 font-mono text-[11px] leading-relaxed text-[#CBD5E1]">
            {alert.rawLog}
          </pre>
        )}
      </div>

      <div>
        <h4 className="mb-1.5 flex items-center justify-between text-xs font-semibold uppercase tracking-wide text-[#94A3B8]">
          <span>Evidence ({card.evidence.length})</span>
          <span className="text-[10px] font-normal normal-case text-[#64748B]">
            minimum 2 required
          </span>
        </h4>
        <ol className="space-y-2">
          {card.evidence.map((item, index) => (
            <li
              key={item.id}
              className="border border-[#1E2736] bg-[#121721] px-3 py-2"
            >
              <div className="flex items-start gap-2">
                <span className="mt-0.5 font-mono text-[11px] text-[#38BDF8]">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div className="min-w-0">
                  <div className="text-[13px] font-semibold text-[#F0F4F8]">
                    {item.title}
                  </div>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#CBD5E1]">
                    {item.detail}
                  </p>
                  {item.reference && (
                    <p className="mt-1 font-mono text-[10px] text-[#64748B]">
                      {item.reference}
                    </p>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div>
        <h4 className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-[#94A3B8]">
          Analysis conclusion
        </h4>
        <p className="border-l-2 border-[#38BDF8] bg-[#121721] px-3 py-2 text-[13px] leading-relaxed text-[#F0F4F8]">
          {card.analysisConclusion}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3">
        {[
          { label: 'Containment proposal', value: card.containmentProposal },
          { label: 'Restoration method', value: card.restorationMethod },
          { label: 'Verification method', value: card.verificationMethod },
        ].map((block) => (
          <div
            key={block.label}
            className="border border-[#1E2736] bg-[#121721] px-3 py-2"
          >
            <div className="text-[10px] font-semibold uppercase tracking-wide text-[#94A3B8]">
              {block.label}
            </div>
            <p className="mt-1 text-[13px] leading-relaxed text-[#F0F4F8]">
              {block.value}
            </p>
          </div>
        ))}
      </div>

      <p className="text-[10px] leading-relaxed text-[#64748B]">
        Source: {card.sourceNote}
      </p>
    </div>
  );
}

export function CommandWorkbench({
  incidents,
  selectedIncident,
  metrics,
  onSelectIncident,
  onSetSeverity,
  onSetStage,
  onUpdateRoles,
  onTogglePlaybookStep,
  onSetArtifactStatus,
  onAddTimelineEntry,
  onNavigateView,
}: CommandWorkbenchProps) {
  const [severityFilter, setSeverityFilter] = useState<'ALL' | SeverityLevel>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [detailTab, setDetailTab] = useState<
    'card' | 'triage' | 'artifacts' | 'scribe'
  >('card');
  const [scribeNote, setScribeNote] = useState('');
  const [scribeKind, setScribeKind] = useState<TimelineEntry['kind']>('action');
  const [editingRoles, setEditingRoles] = useState(false);

  const filteredIncidents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return incidents.filter((inc) => {
      const matchesSev =
        severityFilter === 'ALL' || inc.severity === severityFilter;
      const matchesQuery =
        !q ||
        inc.id.toLowerCase().includes(q) ||
        inc.title.toLowerCase().includes(q) ||
        inc.playbook.toLowerCase().includes(q) ||
        inc.affectedAssets.some((a) => a.toLowerCase().includes(q));
      return matchesSev && matchesQuery;
    });
  }, [incidents, severityFilter, searchQuery]);

  const activePlaybook = useMemo(
    () => PLAYBOOKS.find((p) => p.id === selectedIncident.playbook) ?? PLAYBOOKS[0],
    [selectedIncident.playbook]
  );

  const currentStageGuidance = useMemo(
    () =>
      activePlaybook.stages.find((s) => s.stage === selectedIncident.stage) ??
      activePlaybook.stages[0],
    [activePlaybook, selectedIncident.stage]
  );

  const prioritizedArtifacts = useMemo(() => {
    const platforms = new Set(activePlaybook.primaryArtifacts);
    return FORENSIC_ARTIFACTS.filter((a) => platforms.has(a.platform)).slice(0, 10);
  }, [activePlaybook]);

  const artifactProgress = useMemo(() => {
    let collectedOrVerified = 0;
    for (const item of prioritizedArtifacts) {
      const st = selectedIncident.artifactStatuses[item.id] ?? 'pending';
      if (st === 'collected' || st === 'verified') collectedOrVerified += 1;
    }
    return { done: collectedOrVerified, total: prioritizedArtifacts.length };
  }, [prioritizedArtifacts, selectedIncident.artifactStatuses]);

  const currentStageIdx = LIFECYCLE_STAGES.findIndex(
    (s) => s.id === selectedIncident.stage
  );
  const nextStage =
    currentStageIdx >= 0 && currentStageIdx < LIFECYCLE_STAGES.length - 1
      ? LIFECYCLE_STAGES[currentStageIdx + 1]
      : null;

  const cycleArtifactStatus = (artifactId: string) => {
    const current = selectedIncident.artifactStatuses[artifactId] ?? 'pending';
    const next =
      ARTIFACT_STATUS_ORDER[
        (ARTIFACT_STATUS_ORDER.indexOf(current) + 1) % ARTIFACT_STATUS_ORDER.length
      ];
    onSetArtifactStatus(selectedIncident.id, artifactId, next);
  };

  const handleAddScribe = () => {
    if (!scribeNote.trim()) return;
    onAddTimelineEntry(
      selectedIncident.id,
      scribeNote,
      selectedIncident.roles.scribe,
      'Scribe',
      scribeKind
    );
    setScribeNote('');
  };

  return (
    <div className="flex min-w-0 flex-1 flex-col">
      {/* 4-Column Hairline KPI Bar (simulated SOC operational metrics) */}
      <section
        aria-label="Incident Response Metrics"
        className="grid grid-cols-2 border-b border-[#1E2736] bg-[#0B0E14] lg:grid-cols-4"
      >
        <div className="min-w-0 border-b border-r border-[#1E2736] px-4 py-3 sm:px-5 sm:py-3.5 lg:border-b-0">
          <div className="flex items-baseline justify-between gap-2">
            <span className="font-mono text-2xl font-semibold text-[#F0F4F8] tabular-nums sm:text-[28px]">
              {metrics.avgMttd}m
            </span>
            <span className="font-mono text-[11px] text-emerald-400 tabular-nums">
              -3m vs 7d
            </span>
          </div>
          <div className="mt-1 text-xs leading-snug text-[#94A3B8]">
            Mean Time to Detect (MTTD)
          </div>
        </div>

        <div className="min-w-0 border-b border-[#1E2736] px-4 py-3 sm:px-5 sm:py-3.5 lg:border-b-0 lg:border-r">
          <div className="flex items-baseline justify-between gap-2">
            <span className="font-mono text-2xl font-semibold text-[#F0F4F8] tabular-nums sm:text-[28px]">
              {Math.floor(metrics.avgMttr / 60)}h {metrics.avgMttr % 60}m
            </span>
            <span className="font-mono text-[11px] text-[#38BDF8] tabular-nums">
              Demo target &lt; 2h
            </span>
          </div>
          <div className="mt-1 text-xs leading-snug text-[#94A3B8]">
            Mean Time to Resolve (MTTR)
          </div>
        </div>

        <div className="min-w-0 border-r border-[#1E2736] px-4 py-3 sm:px-5 sm:py-3.5">
          <div className="flex items-baseline justify-between gap-2">
            <span className="font-mono text-2xl font-semibold text-[#F0F4F8] tabular-nums sm:text-[28px]">
              {metrics.active} / {metrics.total}
            </span>
            <span
              className={`font-mono text-[11px] tabular-nums ${
                metrics.criticalCount > 0 ? 'text-red-400' : 'text-emerald-400'
              }`}
            >
              {metrics.criticalCount} Critical
            </span>
          </div>
          <div className="mt-1 text-xs leading-snug text-[#94A3B8]">
            Active / Total Incidents
          </div>
        </div>

        <div className="min-w-0 px-4 py-3 sm:px-5 sm:py-3.5">
          <div className="flex items-baseline justify-between gap-2">
            <span className="font-mono text-2xl font-semibold text-[#F0F4F8] tabular-nums sm:text-[28px]">
              {metrics.recurrenceRate}
            </span>
            <span className="font-mono text-[11px] text-[#94A3B8] tabular-nums">
              Target &lt; 10%
            </span>
          </div>
          <div className="mt-1 text-xs leading-snug text-[#94A3B8]">
            Incident Recurrence Rate
          </div>
        </div>
      </section>

      {/* Split Command Workbench */}
      <div className="grid min-w-0 flex-1 grid-cols-1 xl:grid-cols-[1.22fr_1fr]">
        {/* Left Pane: Active Incident Queue */}
        <section
          aria-label="Active Incident Queue"
          className="flex min-w-0 flex-col border-b border-[#1E2736] bg-[#0B0E14] p-4 sm:p-5 xl:border-b-0 xl:border-r"
        >
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <h2 className="font-display text-base font-semibold text-[#F0F4F8]">
                Active Incident Queue
              </h2>
              <span className="border border-[#1E2736] bg-[#121721] px-2 py-0.5 text-[11px] text-[#94A3B8] tabular-nums">
                {filteredIncidents.length} shown · Simulated SOC Queue
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="relative w-full sm:w-52">
                <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#94A3B8]" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter ID, asset, playbook..."
                  aria-label="Filter incidents"
                  className="w-full border border-[#1E2736] bg-[#121721] py-1.5 pl-8 pr-2.5 text-xs text-[#F0F4F8] placeholder-[#94A3B8] focus:border-[#38BDF8] focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap border border-[#1E2736] bg-[#121721]">
                {(['ALL', 'Critical', 'High', 'Medium', 'Low'] as const).map(
                  (sev) => (
                    <button
                      key={sev}
                      type="button"
                      onClick={() => setSeverityFilter(sev)}
                      className={`px-2.5 py-1.5 text-[11px] font-medium transition-colors ${
                        severityFilter === sev
                          ? 'bg-[#38BDF8] font-semibold text-[#0B0E14]'
                          : 'text-[#94A3B8] hover:text-[#F0F4F8]'
                      }`}
                    >
                      {sev === 'ALL' ? 'All' : sev}
                    </button>
                  )
                )}
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-2.5">
            {filteredIncidents.length === 0 ? (
              <div className="border border-[#1E2736] bg-[#121721] px-4 py-10 text-center">
                <p className="text-sm text-[#94A3B8]">
                  No incidents match the current severity or search filter.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSeverityFilter('ALL');
                    setSearchQuery('');
                  }}
                  className="mt-3 border border-[#2D394E] px-3 py-1.5 text-xs font-medium text-[#38BDF8] hover:border-[#38BDF8]"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              filteredIncidents.map((inc) => {
                const isSelected = inc.id === selectedIncident.id;
                const stageInfo = LIFECYCLE_STAGES.find((s) => s.id === inc.stage);
                return (
                  <button
                    key={inc.id}
                    type="button"
                    onClick={() => onSelectIncident(inc.id)}
                    className={`grid w-full grid-cols-1 gap-2 border px-4 py-3.5 text-left transition-colors sm:grid-cols-[106px_1fr_84px_108px] sm:items-center sm:gap-3 ${
                      isSelected
                        ? 'border-[#38BDF8] bg-[#141E2E]'
                        : 'border-[#1E2736] bg-[#121721] hover:border-[#2D394E] hover:bg-[#161D2A]'
                    }`}
                  >
                    <div className="font-mono text-xs font-medium text-[#38BDF8] tabular-nums">
                      {inc.id}
                    </div>
                    <div className="min-w-0">
                      <div className="text-[13px] font-semibold leading-snug text-[#F0F4F8]">
                        {inc.title}
                      </div>
                      <div className="mt-1 text-xs text-[#94A3B8]">
                        {inc.playbook} · {inc.affectedAssets.slice(0, 2).join(', ')}
                      </div>
                    </div>
                    <div>
                      <SeverityBadge severity={inc.severity} compact />
                    </div>
                    <div className="flex items-center justify-between gap-2 sm:justify-end">
                      <span className="text-xs font-medium text-[#CBD5E1]">
                        {stageInfo?.shortLabel ?? inc.stage}
                      </span>
                      <ChevronRight
                        className={`h-4 w-4 shrink-0 ${
                          isSelected ? 'text-[#38BDF8]' : 'text-[#94A3B8]'
                        }`}
                      />
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </section>

        {/* Right Pane: Selected Incident Briefing, Roles, Artifacts & Scribe */}
        <section
          aria-label="Selected Incident Details"
          className="flex min-w-0 flex-col bg-[#0E121A]"
        >
          {/* Incident Command Brief Header */}
          <div className="border-b border-[#1E2736] bg-[#10151F] p-4 sm:p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0 flex-1">
                <h3 className="font-display text-base font-semibold leading-snug text-[#F0F4F8]">
                  {selectedIncident.title}
                </h3>
                <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-[#94A3B8]">
                  <span className="font-mono text-[#38BDF8] tabular-nums">
                    {selectedIncident.id}
                  </span>
                  <span>·</span>
                  <span>{selectedIncident.playbook}</span>
                  <span>·</span>
                  <span>{selectedIncident.status}</span>
                </div>
              </div>

              {nextStage && (
                <button
                  type="button"
                  onClick={() => onSetStage(selectedIncident.id, nextStage.id)}
                  className="shrink-0 bg-[#38BDF8] px-3 py-1.5 text-xs font-semibold text-[#0B0E14] hover:bg-[#7DD3FC]"
                >
                  Advance to {nextStage.shortLabel}
                </button>
              )}
            </div>

            <p className="mt-3 text-[13px] leading-relaxed text-[#CBD5E1]">
              {selectedIncident.summary}
            </p>

            {/* Reclassify Severity Pills + Affected Assets */}
            <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1.5">
                {selectedIncident.affectedAssets.map((asset) => (
                  <span
                    key={asset}
                    className="border border-[#1E2736] bg-[#121721] px-2 py-0.5 font-mono text-[11px] text-[#CBD5E1]"
                  >
                    {asset}
                  </span>
                ))}
              </div>

              <div
                role="group"
                aria-label="Reclassify incident severity"
                className="flex border border-[#1E2736] bg-[#121721]"
              >
                {SEVERITY_OPTIONS.map((sev) => {
                  const active = selectedIncident.severity === sev;
                  return (
                    <button
                      key={sev}
                      type="button"
                      onClick={() => onSetSeverity(selectedIncident.id, sev)}
                      className={`px-2 py-1 text-[11px] font-medium transition-colors ${
                        active
                          ? 'bg-[#1E2736] font-semibold text-[#38BDF8]'
                          : 'text-[#94A3B8] hover:text-[#F0F4F8]'
                      }`}
                    >
                      {sev}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-4 border-b border-[#1E2736]">
            <button
              type="button"
              onClick={() => setDetailTab('card')}
              className={`flex min-w-0 items-center justify-center gap-1.5 border-b-2 px-2 py-3 text-[11px] font-semibold transition-colors sm:px-3 sm:text-xs ${
                detailTab === 'card'
                  ? 'border-[#38BDF8] bg-[#121721] text-[#F0F4F8]'
                  : 'border-transparent text-[#94A3B8] hover:text-[#F0F4F8]'
              }`}
            >
              <ShieldAlert className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">Wazuh Card</span>
            </button>
            <button
              type="button"
              onClick={() => setDetailTab('triage')}
              className={`flex min-w-0 items-center justify-center gap-1.5 border-b-2 px-2 py-3 text-[11px] font-semibold transition-colors sm:px-3 sm:text-xs ${
                detailTab === 'triage'
                  ? 'border-[#38BDF8] bg-[#121721] text-[#F0F4F8]'
                  : 'border-transparent text-[#94A3B8] hover:text-[#F0F4F8]'
              }`}
            >
              <Users className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">Roles &amp; Steps</span>
            </button>
            <button
              type="button"
              onClick={() => setDetailTab('artifacts')}
              className={`flex min-w-0 items-center justify-center gap-1.5 border-b-2 px-2 py-3 text-[11px] font-semibold transition-colors sm:px-3 sm:text-xs ${
                detailTab === 'artifacts'
                  ? 'border-[#38BDF8] bg-[#121721] text-[#F0F4F8]'
                  : 'border-transparent text-[#94A3B8] hover:text-[#F0F4F8]'
              }`}
            >
              <FileSearch className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">
                Artifacts ({artifactProgress.done}/{artifactProgress.total})
              </span>
            </button>
            <button
              type="button"
              onClick={() => setDetailTab('scribe')}
              className={`flex min-w-0 items-center justify-center gap-1.5 border-b-2 px-2 py-3 text-[11px] font-semibold transition-colors sm:px-3 sm:text-xs ${
                detailTab === 'scribe'
                  ? 'border-[#38BDF8] bg-[#121721] text-[#F0F4F8]'
                  : 'border-transparent text-[#94A3B8] hover:text-[#F0F4F8]'
              }`}
            >
              <Clock className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">
                Scribe ({selectedIncident.timeline.length})
              </span>
            </button>
          </div>

          <div className="flex-1 p-4 sm:p-5">
            {detailTab === 'card' && (
              <WazuhIncidentCardPanel incident={selectedIncident} />
            )}

            {detailTab === 'triage' && (
              <div className="space-y-5">
                {/* Active Stage Playbook Steps */}
                <div>
                  <div className="mb-2.5 flex items-center justify-between">
                    <h4 className="font-display text-sm font-semibold text-[#F0F4F8]">
                      {currentStageGuidance.title} Actions ({selectedIncident.playbook})
                    </h4>
                    <button
                      type="button"
                      onClick={() => onNavigateView('playbooks')}
                      className="text-xs font-medium text-[#38BDF8] hover:underline"
                    >
                      Full Playbook
                    </button>
                  </div>
                  <div className="divide-y divide-[#1E2736] border border-[#1E2736] bg-[#121721]">
                    {currentStageGuidance.steps.map((step) => {
                      const done = selectedIncident.completedPlaybookSteps.includes(
                        step.id
                      );
                      return (
                        <button
                          key={step.id}
                          type="button"
                          onClick={() =>
                            onTogglePlaybookStep(selectedIncident.id, step.id)
                          }
                          className="flex w-full items-start gap-3 px-3.5 py-2.5 text-left hover:bg-[#171E2C]"
                        >
                          {done ? (
                            <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                          ) : (
                            <Square className="mt-0.5 h-4 w-4 shrink-0 text-[#94A3B8]" />
                          )}
                          <span
                            className={`text-[13px] ${
                              done ? 'text-[#94A3B8]' : 'text-[#F0F4F8]'
                            }`}
                          >
                            {step.text}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Role Ownership Desk */}
                <div>
                  <div className="mb-2.5 flex items-center justify-between">
                    <h4 className="font-display text-sm font-semibold text-[#F0F4F8]">
                      Response Roles &amp; Ownership
                    </h4>
                    <button
                      type="button"
                      onClick={() => setEditingRoles((v) => !v)}
                      className="text-xs font-medium text-[#38BDF8] hover:underline"
                    >
                      {editingRoles ? 'Done Editing' : 'Edit Assignees'}
                    </button>
                  </div>

                  <div className="divide-y divide-[#1E2736] border border-[#1E2736] bg-[#121721]">
                    {ROLE_DEFINITIONS.map((role) => (
                      <div
                        key={role.key}
                        className="flex flex-col gap-1.5 px-3.5 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-3"
                      >
                        <div className="min-w-0">
                          <div className="text-xs font-semibold text-[#F0F4F8]">
                            {role.title}
                          </div>
                          <div className="text-[11px] text-[#94A3B8]">
                            {role.responsibility}
                          </div>
                        </div>
                        {editingRoles ? (
                          <input
                            aria-label={role.title}
                            value={selectedIncident.roles[role.key]}
                            onChange={(e) =>
                              onUpdateRoles(selectedIncident.id, {
                                ...selectedIncident.roles,
                                [role.key]: e.target.value,
                              })
                            }
                            className="w-full border border-[#2D394E] bg-[#0B0E14] px-2 py-1 text-xs text-[#F0F4F8] sm:w-36 sm:text-right"
                          />
                        ) : (
                          <span className="text-xs font-medium text-[#38BDF8] sm:shrink-0 sm:text-right">
                            {selectedIncident.roles[role.key]}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {detailTab === 'artifacts' && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <p className="text-xs text-[#94A3B8]">
                    Click status to cycle: pending → collecting → collected → verified
                  </p>
                  <button
                    type="button"
                    onClick={() => onNavigateView('artifacts')}
                    className="text-xs font-medium text-[#38BDF8] hover:underline"
                  >
                    All {FORENSIC_ARTIFACTS.length} Artifacts
                  </button>
                </div>

                <div className="divide-y divide-[#1E2736] border border-[#1E2736] bg-[#121721]">
                  {prioritizedArtifacts.map((artifact) => {
                    const status =
                      selectedIncident.artifactStatuses[artifact.id] ?? 'pending';
                    return (
                      <div
                        key={artifact.id}
                        className="flex items-center justify-between gap-3 px-3.5 py-2.5"
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="text-[11px] font-semibold uppercase text-[#94A3B8]">
                              {artifact.platform}
                            </span>
                            <span className="truncate text-[13px] font-medium text-[#F0F4F8]">
                              {artifact.name}
                            </span>
                          </div>
                          <div className="truncate text-[11px] text-[#94A3B8]">
                            {artifact.category}
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => cycleArtifactStatus(artifact.id)}
                          className={`shrink-0 border px-2 py-1 text-[11px] font-semibold uppercase ${ARTIFACT_STATUS_STYLE[status]}`}
                        >
                          {status}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {detailTab === 'scribe' && (
              <div className="space-y-4">
                <div className="border border-[#1E2736] bg-[#121721] p-3">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#F0F4F8]">
                      Log Scribe Entry
                    </span>
                    <select
                      aria-label="Timeline event kind"
                      value={scribeKind}
                      onChange={(e) =>
                        setScribeKind(e.target.value as TimelineEntry['kind'])
                      }
                      className="border border-[#1E2736] bg-[#0B0E14] px-2 py-1 text-[11px] font-medium text-[#CBD5E1]"
                    >
                      <option value="action">Action</option>
                      <option value="containment">Containment</option>
                      <option value="detection">Detection</option>
                      <option value="comms">Comms</option>
                      <option value="note">Note</option>
                    </select>
                  </div>
                  <div className="flex gap-2">
                    <input
                      value={scribeNote}
                      onChange={(e) => setScribeNote(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') handleAddScribe();
                      }}
                      placeholder="Record containment action, IOC hash, or stakeholder update..."
                      className="flex-1 border border-[#1E2736] bg-[#0B0E14] px-3 py-1.5 text-xs text-[#F0F4F8] placeholder-[#94A3B8] focus:border-[#38BDF8] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={handleAddScribe}
                      className="inline-flex items-center gap-1.5 bg-[#38BDF8] px-3 py-1.5 text-xs font-semibold text-[#0B0E14] hover:bg-[#7DD3FC]"
                    >
                      <MessageSquarePlus className="h-3.5 w-3.5" />
                      Log
                    </button>
                  </div>
                </div>

                <div className="divide-y divide-[#1E2736] border border-[#1E2736] bg-[#121721]">
                  {selectedIncident.timeline.map((entry) => (
                    <div key={entry.id} className="px-3.5 py-3">
                      <div className="flex items-center justify-between gap-2 text-[11px] text-[#94A3B8]">
                        <span>
                          <span className="font-mono tabular-nums">
                            {formatTimeShort(entry.timestamp)}
                          </span>{' '}
                          · {entry.author} ({entry.role})
                        </span>
                        <span className="font-semibold uppercase text-[#38BDF8]">
                          {entry.stage}
                        </span>
                      </div>
                      <p className="mt-1 text-[13px] text-[#F0F4F8]">
                        {entry.note}
                      </p>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => onNavigateView('comms')}
                  className="w-full border border-[#2D394E] bg-[#121721] py-2 text-xs font-semibold text-[#38BDF8] hover:border-[#38BDF8]"
                >
                  Open Communication Templates for {selectedIncident.id}
                </button>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
