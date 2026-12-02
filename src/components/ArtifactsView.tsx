import { useMemo, useState } from 'react';
import { Check, Copy, Download, Search } from 'lucide-react';
import { FORENSIC_ARTIFACTS } from '../data/artifacts';
import type { ArtifactPlatform, ArtifactStatus, Incident } from '../types/ir';

interface ArtifactsViewProps {
  selectedIncident: Incident;
  onSetArtifactStatus: (
    incidentId: string,
    artifactId: string,
    status: ArtifactStatus
  ) => void;
}

const PLATFORMS: Array<'ALL' | ArtifactPlatform> = [
  'ALL',
  'Windows',
  'Linux',
  'Network',
];

const STATUS_BUTTONS: { value: ArtifactStatus; label: string; activeCls: string }[] = [
  {
    value: 'pending',
    label: 'Pending',
    activeCls: 'border-[#64748B] bg-[#1E2736] text-[#F0F4F8]',
  },
  {
    value: 'collecting',
    label: 'Collecting',
    activeCls: 'border-amber-500/60 bg-amber-500/20 text-amber-300',
  },
  {
    value: 'collected',
    label: 'Collected',
    activeCls: 'border-sky-500/60 bg-sky-500/20 text-sky-300',
  },
  {
    value: 'verified',
    label: 'Verified',
    activeCls: 'border-emerald-500/60 bg-emerald-500/20 text-emerald-300',
  },
];

export function ArtifactsView({
  selectedIncident,
  onSetArtifactStatus,
}: ArtifactsViewProps) {
  const [platform, setPlatform] = useState<'ALL' | ArtifactPlatform>('ALL');
  const [statusFilter, setStatusFilter] = useState<'ALL' | ArtifactStatus>('ALL');
  const [query, setQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FORENSIC_ARTIFACTS.filter((item) => {
      const itemStatus = selectedIncident.artifactStatuses[item.id] ?? 'pending';
      const matchesPlatform = platform === 'ALL' || item.platform === platform;
      const matchesStatus = statusFilter === 'ALL' || itemStatus === statusFilter;
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.detail.toLowerCase().includes(q);
      return matchesPlatform && matchesStatus && matchesQuery;
    });
  }, [platform, statusFilter, query, selectedIncident.artifactStatuses]);

  const counts = useMemo(() => {
    const summary = { pending: 0, collecting: 0, collected: 0, verified: 0 };
    for (const item of FORENSIC_ARTIFACTS) {
      const st = selectedIncident.artifactStatuses[item.id] ?? 'pending';
      summary[st] += 1;
    }
    return summary;
  }, [selectedIncident.artifactStatuses]);

  const copyHint = (id: string, cmd: string) => {
    navigator.clipboard.writeText(cmd).catch(() => {});
    setCopiedId(id);
    setTimeout(() => setCopiedId((cur) => (cur === id ? null : cur)), 1500);
  };

  const exportEvidenceManifest = () => {
    const lines = [
      `# Forensic Artifact Manifest — ${selectedIncident.id}`,
      `Title: ${selectedIncident.title}`,
      `Severity: ${selectedIncident.severity} | Stage: ${selectedIncident.stage}`,
      `Generated: ${new Date().toISOString()}`,
      '',
      ...FORENSIC_ARTIFACTS.map((item) => {
        const st = selectedIncident.artifactStatuses[item.id] ?? 'pending';
        return `- [${st.toUpperCase()}] (${item.platform} / ${item.category}) ${item.name}`;
      }),
    ].join('\n');

    const blob = new Blob([lines], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${selectedIncident.id}-artifacts.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex-1 space-y-5 p-5 lg:p-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#1E2736] pb-4">
        <div>
          <h2 className="font-display text-xl font-semibold text-[#F0F4F8]">
            DFIR Forensic Artifacts Matrix
          </h2>
          <p className="mt-1 text-sm text-[#94A3B8]">
            Windows, Linux, and Network evidence collection checklists from{' '}
            <span className="font-mono text-[#CBD5E1]">IR Artifacts/</span> · Tracking{' '}
            <span className="font-mono text-[#38BDF8]">{selectedIncident.id}</span>
          </p>
        </div>

        <button
          type="button"
          onClick={exportEvidenceManifest}
          className="inline-flex items-center gap-2 border border-[#2D394E] bg-[#121721] px-3.5 py-2 text-xs font-semibold text-[#F0F4F8] hover:border-[#38BDF8]"
        >
          <Download className="h-3.5 w-3.5 text-[#38BDF8]" />
          Export Evidence Manifest (.md)
        </button>
      </div>

      {/* Collection Status Summary Strip */}
      <div className="grid grid-cols-2 border border-[#1E2736] bg-[#0E121A] sm:grid-cols-4">
        <div className="border-b border-r border-[#1E2736] px-4 py-3 sm:border-b-0">
          <div className="font-mono text-xl font-semibold text-emerald-400 tabular-nums">
            {counts.verified}
          </div>
          <div className="text-xs text-[#94A3B8]">Verified Chain-of-Custody</div>
        </div>
        <div className="border-b border-[#1E2736] px-4 py-3 sm:border-b-0 sm:border-r">
          <div className="font-mono text-xl font-semibold text-sky-400 tabular-nums">
            {counts.collected}
          </div>
          <div className="text-xs text-[#94A3B8]">Collected &amp; Preserved</div>
        </div>
        <div className="border-r border-[#1E2736] px-4 py-3">
          <div className="font-mono text-xl font-semibold text-amber-400 tabular-nums">
            {counts.collecting}
          </div>
          <div className="text-xs text-[#94A3B8]">Collection In Progress</div>
        </div>
        <div className="px-4 py-3">
          <div className="font-mono text-xl font-semibold text-[#CBD5E1] tabular-nums">
            {counts.pending}
          </div>
          <div className="text-xs text-[#94A3B8]">Pending / Not Applicable</div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex border border-[#1E2736] bg-[#121721]">
            {PLATFORMS.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setPlatform(p)}
                className={`px-3 py-1.5 font-mono text-xs transition-colors ${
                  platform === p
                    ? 'bg-[#38BDF8] font-semibold text-[#0B0E14]'
                    : 'text-[#94A3B8] hover:text-[#F0F4F8]'
                }`}
              >
                {p}
              </button>
            ))}
          </div>

          <select
            aria-label="Filter by collection status"
            value={statusFilter}
            onChange={(e) =>
              setStatusFilter(e.target.value as 'ALL' | ArtifactStatus)
            }
            className="border border-[#1E2736] bg-[#121721] px-3 py-1.5 font-mono text-xs text-[#F0F4F8] focus:border-[#38BDF8] focus:outline-none"
          >
            <option value="ALL">All Statuses</option>
            <option value="pending">Pending</option>
            <option value="collecting">Collecting</option>
            <option value="collected">Collected</option>
            <option value="verified">Verified</option>
          </select>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#94A3B8]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search artifacts (e.g. Prefetch, DNS, auditd)..."
            aria-label="Search forensic artifacts"
            className="w-full border border-[#1E2736] bg-[#121721] py-1.5 pl-8 pr-3 text-xs text-[#F0F4F8] placeholder-[#94A3B8] focus:border-[#38BDF8] focus:outline-none"
          />
        </div>
      </div>

      {/* Artifact Table */}
      <div className="border border-[#1E2736] bg-[#0E121A]">
        <div className="hidden grid-cols-[96px_1.2fr_1.6fr_280px] border-b border-[#1E2736] bg-[#121721] px-4 py-2.5 font-mono text-[11px] uppercase text-[#94A3B8] lg:grid">
          <span>Platform</span>
          <span>Artifact &amp; Category</span>
          <span>Collection Guidance / CLI Hint</span>
          <span className="text-right">Status</span>
        </div>

        <div className="divide-y divide-[#1E2736]">
          {filtered.map((item) => {
            const currentStatus =
              selectedIncident.artifactStatuses[item.id] ?? 'pending';
            return (
              <div
                key={item.id}
                className="grid grid-cols-1 gap-3 px-4 py-3.5 lg:grid-cols-[96px_1.2fr_1.6fr_280px] lg:items-center"
              >
                <div>
                  <span className="border border-[#253042] bg-[#121721] px-2 py-0.5 font-mono text-[11px] text-[#38BDF8]">
                    {item.platform}
                  </span>
                </div>

                <div>
                  <div className="text-sm font-semibold text-[#F0F4F8]">
                    {item.name}
                  </div>
                  <div className="text-xs text-[#94A3B8]">{item.category}</div>
                </div>

                <div className="space-y-1.5">
                  <p className="text-xs leading-relaxed text-[#CBD5E1]">
                    {item.detail}
                  </p>
                  {item.commandHint && (
                    <div className="flex items-center justify-between gap-2 border border-[#1E2736] bg-[#0B0E14] px-2.5 py-1">
                      <code className="truncate font-mono text-[11px] text-[#38BDF8]">
                        {item.commandHint}
                      </code>
                      <button
                        type="button"
                        onClick={() => copyHint(item.id, item.commandHint!)}
                        aria-label={`Copy command for ${item.name}`}
                        className="shrink-0 text-[#94A3B8] hover:text-[#F0F4F8]"
                      >
                        {copiedId === item.id ? (
                          <Check className="h-3.5 w-3.5 text-emerald-400" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                      </button>
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap justify-start gap-1 lg:justify-end">
                  {STATUS_BUTTONS.map((btn) => {
                    const active = currentStatus === btn.value;
                    return (
                      <button
                        key={btn.value}
                        type="button"
                        onClick={() =>
                          onSetArtifactStatus(
                            selectedIncident.id,
                            item.id,
                            btn.value
                          )
                        }
                        className={`border px-2 py-1 text-[10px] font-medium uppercase transition-colors ${
                          active
                            ? btn.activeCls
                            : 'border-[#1E2736] bg-[#121721] text-[#94A3B8] hover:text-[#F0F4F8]'
                        }`}
                      >
                        {btn.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
