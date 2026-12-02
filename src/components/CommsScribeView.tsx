import { useMemo, useState } from 'react';
import { Check, Copy, MessageSquarePlus, Send } from 'lucide-react';
import { COMMS_TEMPLATES, LIFECYCLE_STAGES } from '../data/irFramework';
import type { CommsTemplate, Incident, TimelineEntry } from '../types/ir';

interface CommsScribeViewProps {
  selectedIncident: Incident;
  onAddTimelineEntry: (
    incidentId: string,
    note: string,
    author: string,
    role: string,
    kind: TimelineEntry['kind']
  ) => void;
}

function hydrateTemplate(pattern: string, incident: Incident): string {
  const stageLabel =
    LIFECYCLE_STAGES.find((s) => s.id === incident.stage)?.label ??
    incident.stage;
  const timelineHighlights = incident.timeline
    .slice(0, 5)
    .map(
      (e) =>
        `- [${new Date(e.timestamp).toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
        })}] ${e.author}: ${e.note}`
    )
    .join('\n');

  return pattern
    .replaceAll('{{ID}}', incident.id)
    .replaceAll('{{TITLE}}', incident.title)
    .replaceAll('{{SEVERITY}}', incident.severity)
    .replaceAll('{{STAGE}}', stageLabel)
    .replaceAll('{{PLAYBOOK}}', incident.playbook)
    .replaceAll(
      '{{DETECTED_AT}}',
      new Date(incident.detectedAt).toLocaleString()
    )
    .replaceAll('{{SUMMARY}}', incident.summary)
    .replaceAll('{{ASSETS}}', incident.affectedAssets.join(', '))
    .replaceAll('{{STATUS}}', incident.status)
    .replaceAll('{{IM}}', incident.roles.incidentManager)
    .replaceAll('{{TL}}', incident.roles.technicalLead)
    .replaceAll('{{CL}}', incident.roles.commsLead)
    .replaceAll('{{SCRIBE}}', incident.roles.scribe)
    .replaceAll('{{MTTD}}', String(incident.mttdMinutes))
    .replaceAll(
      '{{MTTR}}',
      incident.mttrMinutes !== null ? `${incident.mttrMinutes} min` : 'Ongoing'
    )
    .replaceAll(
      '{{TIMELINE_HIGHLIGHTS}}',
      timelineHighlights || '- No entries recorded yet.'
    );
}

export function CommsScribeView({
  selectedIncident,
  onAddTimelineEntry,
}: CommsScribeViewProps) {
  const [selectedTemplateId, setSelectedTemplateId] =
    useState<CommsTemplate['id']>('announcement');
  const [copied, setCopied] = useState(false);
  const [newLogNote, setNewLogNote] = useState('');
  const [newLogAuthor, setNewLogAuthor] = useState(selectedIncident.roles.scribe);

  const template =
    COMMS_TEMPLATES.find((t) => t.id === selectedTemplateId) ??
    COMMS_TEMPLATES[0];

  const subjectText = useMemo(
    () => hydrateTemplate(template.subjectPattern, selectedIncident),
    [template, selectedIncident]
  );

  const bodyText = useMemo(
    () => hydrateTemplate(template.bodyPattern, selectedIncident),
    [template, selectedIncident]
  );

  const handleCopy = () => {
    navigator.clipboard
      .writeText(`Subject: ${subjectText}\n\n${bodyText}`)
      .catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleLogDispatch = () => {
    onAddTimelineEntry(
      selectedIncident.id,
      `Dispatched ${template.name} draft (${template.channel}).`,
      selectedIncident.roles.commsLead,
      'Communications Lead',
      'comms'
    );
  };

  const handleAddNote = () => {
    if (!newLogNote.trim()) return;
    onAddTimelineEntry(
      selectedIncident.id,
      newLogNote,
      newLogAuthor || selectedIncident.roles.scribe,
      'Scribe',
      'note'
    );
    setNewLogNote('');
  };

  return (
    <div className="flex-1 space-y-6 p-5 lg:p-6">
      <div className="border-b border-[#1E2736] pb-4">
        <h2 className="font-display text-xl font-semibold text-[#F0F4F8]">
          Communication Plans &amp; Scribe Dossier
        </h2>
        <p className="mt-1 text-sm text-[#94A3B8]">
          Generate Incident Announcement, Customer Notification, and Resolution Summary
          messages from live metadata for{' '}
          <span className="font-mono text-[#38BDF8]">{selectedIncident.id}</span>
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1.15fr_1fr]">
        {/* Communication Templates */}
        <section className="border border-[#1E2736] bg-[#0E121A]">
          <div className="flex flex-wrap border-b border-[#1E2736]">
            {COMMS_TEMPLATES.map((tpl) => {
              const active = tpl.id === template.id;
              return (
                <button
                  key={tpl.id}
                  type="button"
                  onClick={() => setSelectedTemplateId(tpl.id)}
                  className={`border-b-2 px-4 py-3 text-xs font-semibold transition-colors ${
                    active
                      ? 'border-[#38BDF8] bg-[#121721] text-[#F0F4F8]'
                      : 'border-transparent text-[#94A3B8] hover:text-[#F0F4F8]'
                  }`}
                >
                  {tpl.name}
                </button>
              );
            })}
          </div>

          <div className="space-y-4 p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#94A3B8]">
              <span>
                Audience: <strong className="text-[#F0F4F8]">{template.audience}</strong>
              </span>
              <span className="font-mono text-[#38BDF8]">{template.channel}</span>
            </div>

            <div className="border border-[#1E2736] bg-[#121721] px-3.5 py-2.5">
              <div className="text-[11px] font-semibold uppercase text-[#94A3B8]">
                Subject Line
              </div>
              <div className="mt-1 text-sm font-semibold text-[#F0F4F8]">
                {subjectText}
              </div>
            </div>

            <div className="border border-[#1E2736] bg-[#0B0E14] p-4">
              <pre className="whitespace-pre-wrap font-mono text-xs leading-relaxed text-[#CBD5E1]">
                {bodyText}
              </pre>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={handleLogDispatch}
                className="inline-flex items-center gap-2 border border-[#2D394E] bg-[#121721] px-3.5 py-2 text-xs font-semibold text-[#F0F4F8] hover:border-[#38BDF8]"
              >
                <Send className="h-3.5 w-3.5 text-[#38BDF8]" />
                Log Dispatch to Scribe Timeline
              </button>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-2 bg-[#38BDF8] px-4 py-2 text-xs font-semibold text-[#0B0E14] hover:bg-[#7DD3FC]"
              >
                {copied ? (
                  <Check className="h-3.5 w-3.5" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
                {copied ? 'Copied Advisory' : 'Copy Subject + Body'}
              </button>
            </div>
          </div>
        </section>

        {/* Full Scribe Chronology */}
        <section className="flex flex-col border border-[#1E2736] bg-[#0E121A]">
          <div className="border-b border-[#1E2736] px-5 py-3.5">
            <h3 className="font-display text-sm font-semibold text-[#F0F4F8]">
              Scribe Chronology Log — {selectedIncident.id}
            </h3>
          </div>

          <div className="space-y-2 border-b border-[#1E2736] bg-[#121721] p-4">
            <div className="flex gap-2">
              <input
                aria-label="Scribe author"
                value={newLogAuthor}
                onChange={(e) => setNewLogAuthor(e.target.value)}
                placeholder="Author"
                className="w-36 border border-[#1E2736] bg-[#0B0E14] px-2.5 py-1.5 text-xs text-[#F0F4F8]"
              />
              <input
                aria-label="Timeline note"
                value={newLogNote}
                onChange={(e) => setNewLogNote(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleAddNote();
                }}
                placeholder="Add timestamped investigation event or RCA note..."
                className="flex-1 border border-[#1E2736] bg-[#0B0E14] px-3 py-1.5 text-xs text-[#F0F4F8] placeholder-[#94A3B8]"
              />
              <button
                type="button"
                onClick={handleAddNote}
                className="inline-flex items-center gap-1.5 bg-[#38BDF8] px-3 py-1.5 text-xs font-semibold text-[#0B0E14] hover:bg-[#7DD3FC]"
              >
                <MessageSquarePlus className="h-3.5 w-3.5" />
                Add
              </button>
            </div>
          </div>

          <div className="divide-y divide-[#1E2736]">
            {selectedIncident.timeline.map((item) => (
              <div key={item.id} className="px-5 py-3.5">
                <div className="flex items-center justify-between font-mono text-[11px] text-[#94A3B8] tabular-nums">
                  <span>
                    {new Date(item.timestamp).toLocaleString()} · {item.author}
                  </span>
                  <span className="uppercase text-[#38BDF8]">{item.stage}</span>
                </div>
                <p className="mt-1 text-[13px] text-[#F0F4F8]">{item.note}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
