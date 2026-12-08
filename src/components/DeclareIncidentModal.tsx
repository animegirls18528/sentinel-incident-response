import { useState, type FormEvent } from 'react';
import { X } from 'lucide-react';
import { PLAYBOOKS } from '../data/playbooks';
import type { CreateIncidentInput } from '../hooks/useIncidentStore';
import type {
  FileChangeType,
  PlaybookCategory,
  SeverityLevel,
} from '../types/ir';

interface DeclareIncidentModalProps {
  open: boolean;
  onClose: () => void;
  onCreate: (input: CreateIncidentInput) => void;
}

const SEVERITIES: SeverityLevel[] = ['Critical', 'High', 'Medium', 'Low'];

export function DeclareIncidentModal({
  open,
  onClose,
  onCreate,
}: DeclareIncidentModalProps) {
  const [title, setTitle] = useState('');
  const [summary, setSummary] = useState('');
  const [severity, setSeverity] = useState<SeverityLevel>('High');
  const [playbook, setPlaybook] = useState<PlaybookCategory>('Malware Infection');
  const [assetsRaw, setAssetsRaw] = useState('');
  const [incidentManager, setIncidentManager] = useState('A. Rivera');
  const [technicalLead, setTechnicalLead] = useState('K. Chen');
  const [commsLead, setCommsLead] = useState('S. Nair');
  const [scribe, setScribe] = useState('M. Patel');
  /* Optional Wazuh capture (Week 6 Incident Card). */
  const [wazuhRuleId, setWazuhRuleId] = useState('');
  const [wazuhRuleName, setWazuhRuleName] = useState('');
  const [wazuhOccurredAt, setWazuhOccurredAt] = useState('');
  const [wazuhAgentName, setWazuhAgentName] = useState('');
  const [filePath, setFilePath] = useState('');
  const [fileChangeType, setFileChangeType] = useState<FileChangeType>('Created');
  const [wazuhAlertDetail, setWazuhAlertDetail] = useState('');
  const [evidence1, setEvidence1] = useState('');
  const [evidence2, setEvidence2] = useState('');
  const [analysisConclusion, setAnalysisConclusion] = useState('');
  const [containmentProposal, setContainmentProposal] = useState('');
  const [restorationMethod, setRestorationMethod] = useState('');
  const [verificationMethod, setVerificationMethod] = useState('');

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onCreate({
      title,
      summary:
        summary.trim() ||
        'Declared via SOC Command Workbench for immediate triage and forensic collection.',
      severity,
      playbook,
      affectedAssets: assetsRaw
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      incidentManager,
      technicalLead,
      commsLead,
      scribe,
      wazuhRuleId,
      wazuhRuleName,
      wazuhOccurredAt: wazuhOccurredAt
        ? new Date(wazuhOccurredAt).toISOString()
        : '',
      wazuhAgentName,
      filePath,
      fileChangeType,
      wazuhAlertDetail,
      evidence1,
      evidence2,
      analysisConclusion,
      containmentProposal,
      restorationMethod,
      verificationMethod,
    });
    setTitle('');
    setSummary('');
    setAssetsRaw('');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="declare-incident-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
    >
      <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto border border-[#2D394E] bg-[#0E121A]">
        <div className="flex items-center justify-between border-b border-[#1E2736] px-5 py-4">
          <h2
            id="declare-incident-title"
            className="font-display text-lg font-semibold text-[#F0F4F8]"
          >
            Declare New Security Incident
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="border border-[#1E2736] p-1.5 text-[#94A3B8] hover:border-[#38BDF8] hover:text-[#F0F4F8]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 p-5 text-sm">
          <div>
            <label
              htmlFor="inc-title"
              className="mb-1.5 block text-xs font-medium text-[#94A3B8]"
            >
              Incident Title
            </label>
            <input
              id="inc-title"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Suspicious SSH Brute Force & Privilege Escalation on prod-db02"
              className="w-full border border-[#1E2736] bg-[#121721] px-3 py-2 text-[#F0F4F8] placeholder-[#94A3B8] focus:border-[#38BDF8] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label
                htmlFor="inc-sev"
                className="mb-1.5 block text-xs font-medium text-[#94A3B8]"
              >
                Severity Level
              </label>
              <select
                id="inc-sev"
                value={severity}
                onChange={(e) => setSeverity(e.target.value as SeverityLevel)}
                className="w-full border border-[#1E2736] bg-[#121721] px-3 py-2 text-[#F0F4F8] focus:border-[#38BDF8] focus:outline-none"
              >
                {SEVERITIES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="inc-pb"
                className="mb-1.5 block text-xs font-medium text-[#94A3B8]"
              >
                Response Playbook
              </label>
              <select
                id="inc-pb"
                value={playbook}
                onChange={(e) => setPlaybook(e.target.value as PlaybookCategory)}
                className="w-full border border-[#1E2736] bg-[#121721] px-3 py-2 text-[#F0F4F8] focus:border-[#38BDF8] focus:outline-none"
              >
                {PLAYBOOKS.map((pb) => (
                  <option key={pb.id} value={pb.id}>
                    {pb.id}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="inc-assets"
              className="mb-1.5 block text-xs font-medium text-[#94A3B8]"
            >
              Affected Assets (comma-separated)
            </label>
            <input
              id="inc-assets"
              value={assetsRaw}
              onChange={(e) => setAssetsRaw(e.target.value)}
              placeholder="prod-db02, VPN-Gateway-East, VLAN-20"
              className="w-full border border-[#1E2736] bg-[#121721] px-3 py-2 font-mono text-xs text-[#F0F4F8] placeholder-[#94A3B8] focus:border-[#38BDF8] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="inc-summary"
              className="mb-1.5 block text-xs font-medium text-[#94A3B8]"
            >
              Initial Detection Summary
            </label>
            <textarea
              id="inc-summary"
              rows={2}
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="Describe alert source, observed indicators, and initial scope..."
              className="w-full border border-[#1E2736] bg-[#121721] px-3 py-2 text-[#F0F4F8] placeholder-[#94A3B8] focus:border-[#38BDF8] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div>
              <label className="mb-1 block text-[11px] text-[#94A3B8]">
                Incident Manager
              </label>
              <input
                value={incidentManager}
                onChange={(e) => setIncidentManager(e.target.value)}
                className="w-full border border-[#1E2736] bg-[#121721] px-2.5 py-1.5 text-xs text-[#F0F4F8]"
              />
            </div>
            <div>
              <label className="mb-1 block text-[11px] text-[#94A3B8]">
                Technical Lead
              </label>
              <input
                value={technicalLead}
                onChange={(e) => setTechnicalLead(e.target.value)}
                className="w-full border border-[#1E2736] bg-[#121721] px-2.5 py-1.5 text-xs text-[#F0F4F8]"
              />
            </div>
            <div>
              <label className="mb-1 block text-[11px] text-[#94A3B8]">
                Comms Lead
              </label>
              <input
                value={commsLead}
                onChange={(e) => setCommsLead(e.target.value)}
                className="w-full border border-[#1E2736] bg-[#121721] px-2.5 py-1.5 text-xs text-[#F0F4F8]"
              />
            </div>
            <div>
              <label className="mb-1 block text-[11px] text-[#94A3B8]">
                Scribe
              </label>
              <input
                value={scribe}
                onChange={(e) => setScribe(e.target.value)}
                className="w-full border border-[#1E2736] bg-[#121721] px-2.5 py-1.5 text-xs text-[#F0F4F8]"
              />
            </div>
          </div>

          <details className="border border-[#1E2736] bg-[#0B0E14] px-3 py-2">
            <summary className="cursor-pointer text-xs font-semibold text-[#38BDF8]">
              Wazuh alert details (optional — Week 6 Incident Card)
            </summary>
            <p className="mt-2 text-[11px] leading-relaxed text-[#94A3B8]">
              Fill these from your own Wazuh experiment. Use only an authorized
              test file and test agent. Leave blank for a plain incident.
            </p>

            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-[11px] text-[#94A3B8]">
                  Wazuh rule ID
                </label>
                <input
                  value={wazuhRuleId}
                  onChange={(e) => setWazuhRuleId(e.target.value)}
                  placeholder="e.g., 554"
                  className="w-full border border-[#1E2736] bg-[#121721] px-2.5 py-1.5 font-mono text-xs text-[#F0F4F8]"
                />
              </div>
              <div>
                <label className="mb-1 block text-[11px] text-[#94A3B8]">
                  Agent / machine name
                </label>
                <input
                  value={wazuhAgentName}
                  onChange={(e) => setWazuhAgentName(e.target.value)}
                  placeholder="e.g., 6501234-lab-pc"
                  className="w-full border border-[#1E2736] bg-[#121721] px-2.5 py-1.5 font-mono text-xs text-[#F0F4F8]"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-[11px] text-[#94A3B8]">
                  Alert / rule name
                </label>
                <input
                  value={wazuhRuleName}
                  onChange={(e) => setWazuhRuleName(e.target.value)}
                  placeholder="e.g., File added to the system"
                  className="w-full border border-[#1E2736] bg-[#121721] px-2.5 py-1.5 text-xs text-[#F0F4F8]"
                />
              </div>
              <div>
                <label className="mb-1 block text-[11px] text-[#94A3B8]">
                  Occurred at (alert time)
                </label>
                <input
                  type="datetime-local"
                  value={wazuhOccurredAt}
                  onChange={(e) => setWazuhOccurredAt(e.target.value)}
                  className="w-full border border-[#1E2736] bg-[#121721] px-2.5 py-1.5 text-xs text-[#F0F4F8]"
                />
              </div>
              <div>
                <label className="mb-1 block text-[11px] text-[#94A3B8]">
                  Change type
                </label>
                <select
                  value={fileChangeType}
                  onChange={(e) =>
                    setFileChangeType(e.target.value as FileChangeType)
                  }
                  className="w-full border border-[#1E2736] bg-[#121721] px-2.5 py-1.5 text-xs text-[#F0F4F8]"
                >
                  {[
                    'Created',
                    'Modified',
                    'Deleted',
                    'Permission changed',
                    'Other',
                  ].map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-[11px] text-[#94A3B8]">
                  Affected file / path
                </label>
                <input
                  value={filePath}
                  onChange={(e) => setFilePath(e.target.value)}
                  placeholder="C:\Lab\week6\testfile.txt"
                  className="w-full border border-[#1E2736] bg-[#121721] px-2.5 py-1.5 font-mono text-xs text-[#F0F4F8]"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-[11px] text-[#94A3B8]">
                  Alert detail
                </label>
                <textarea
                  rows={2}
                  value={wazuhAlertDetail}
                  onChange={(e) => setWazuhAlertDetail(e.target.value)}
                  placeholder="What the alert says (rule description, file size, mode, user if shown)."
                  className="w-full border border-[#1E2736] bg-[#121721] px-2.5 py-1.5 text-xs text-[#F0F4F8]"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-[11px] text-[#94A3B8]">
                  Evidence 1
                </label>
                <textarea
                  rows={2}
                  value={evidence1}
                  onChange={(e) => setEvidence1(e.target.value)}
                  placeholder="e.g., Wazuh alert row + screenshot filename, with time and rule."
                  className="w-full border border-[#1E2736] bg-[#121721] px-2.5 py-1.5 text-xs text-[#F0F4F8]"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-[11px] text-[#94A3B8]">
                  Evidence 2
                </label>
                <textarea
                  rows={2}
                  value={evidence2}
                  onChange={(e) => setEvidence2(e.target.value)}
                  placeholder="e.g., File metadata (dir output) or a second related Wazuh event."
                  className="w-full border border-[#1E2736] bg-[#121721] px-2.5 py-1.5 text-xs text-[#F0F4F8]"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-[11px] text-[#94A3B8]">
                  Analysis conclusion
                </label>
                <textarea
                  rows={2}
                  value={analysisConclusion}
                  onChange={(e) => setAnalysisConclusion(e.target.value)}
                  placeholder="Authorized change, unauthorized change, or insufficient evidence — and why, citing the two evidence items."
                  className="w-full border border-[#1E2736] bg-[#121721] px-2.5 py-1.5 text-xs text-[#F0F4F8]"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-[11px] text-[#94A3B8]">
                  Containment proposal (plan only)
                </label>
                <textarea
                  rows={2}
                  value={containmentProposal}
                  onChange={(e) => setContainmentProposal(e.target.value)}
                  placeholder="Simulated/planned containment — never act on real accounts or networks."
                  className="w-full border border-[#1E2736] bg-[#121721] px-2.5 py-1.5 text-xs text-[#F0F4F8]"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-[11px] text-[#94A3B8]">
                  Restoration method
                </label>
                <textarea
                  rows={2}
                  value={restorationMethod}
                  onChange={(e) => setRestorationMethod(e.target.value)}
                  className="w-full border border-[#1E2736] bg-[#121721] px-2.5 py-1.5 text-xs text-[#F0F4F8]"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-[11px] text-[#94A3B8]">
                  Verification method
                </label>
                <textarea
                  rows={2}
                  value={verificationMethod}
                  onChange={(e) => setVerificationMethod(e.target.value)}
                  className="w-full border border-[#1E2736] bg-[#121721] px-2.5 py-1.5 text-xs text-[#F0F4F8]"
                />
              </div>
            </div>
          </details>

          <div className="flex items-center justify-end gap-3 border-t border-[#1E2736] pt-4">
            <button
              type="button"
              onClick={onClose}
              className="border border-[#1E2736] px-4 py-2 text-xs font-medium text-[#94A3B8] hover:border-[#2D394E] hover:text-[#F0F4F8]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-[#38BDF8] px-4 py-2 text-xs font-semibold text-[#0B0E14] hover:bg-[#7DD3FC]"
            >
              Open Incident Ticket
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
