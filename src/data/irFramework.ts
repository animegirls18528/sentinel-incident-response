import type { CommsTemplate, LifecycleStageId, RepoTodoSection, SeverityLevel } from '../types/ir';

export interface LifecycleStageInfo {
  id: LifecycleStageId;
  stepNumber: number;
  label: string;
  shortLabel: string;
  objective: string;
  checklist: string[];
}

export const LIFECYCLE_STAGES: LifecycleStageInfo[] = [
  {
    id: 'preparation',
    stepNumber: 1,
    label: 'Preparation',
    shortLabel: 'Preparation',
    objective: 'Maintain IR plan, monitoring & alerting baselines, training drills, and escalation paths.',
    checklist: [
      'Maintain up-to-date Incident Response Plan and system documentation',
      'Verify monitoring and alerting systems (Prometheus, Datadog, New Relic)',
      'Confirm communication channels and escalation paths (Slack, Teams, PagerDuty)',
      'Ensure teams are trained via regular tabletop exercises and fire drills',
    ],
  },
  {
    id: 'detection',
    stepNumber: 2,
    label: 'Detection and Analysis',
    shortLabel: 'Detection',
    objective: 'Identify anomalies, classify severity & impact, gather initial evidence, and open incident ticket.',
    checklist: [
      'Acknowledge alert and identify unusual activity via telemetry or user reports',
      'Classify severity level (Critical, High, Medium, Low) and service scope',
      'Gather initial logs, metrics, and forensic telemetry',
      'Create an Incident Ticket and assign Incident Manager + Technical Lead',
    ],
  },
  {
    id: 'containment',
    stepNumber: 3,
    label: 'Containment',
    shortLabel: 'Containment',
    objective: 'Isolate affected systems with immediate short-term actions and longer-term safeguards.',
    checklist: [
      'Execute immediate actions to isolate affected hosts, accounts, or network segments',
      'Apply short-term fixes to prevent lateral spread and limit operational damage',
      'Notify the incident response team and update internal war-room channels',
    ],
  },
  {
    id: 'eradication',
    stepNumber: 4,
    label: 'Eradication',
    shortLabel: 'Eradication',
    objective: 'Perform Root Cause Analysis (RCA) and eliminate malicious files, accounts, or misconfigurations.',
    checklist: [
      'Perform Root Cause Analysis (RCA) across host and network artifacts',
      'Remove malicious binaries, persistence keys, cron jobs, or unauthorized accounts',
      'Patch exploited vulnerabilities and rotate compromised credentials',
    ],
  },
  {
    id: 'recovery',
    stepNumber: 5,
    label: 'Recovery',
    shortLabel: 'Recovery',
    objective: 'Validate system integrity, restore affected services to normal operations, and monitor for recurrence.',
    checklist: [
      'Verify system integrity and clean baseline before reconnecting hosts',
      'Restore affected services and validate end-to-end functionality',
      'Monitor closely for recurrence or re-infection indicators',
    ],
  },
  {
    id: 'review',
    stepNumber: 6,
    label: 'Post-Incident Review',
    shortLabel: 'Post-Incident',
    objective: 'Conduct a blameless retrospective, document timeline & RCA, and update playbooks.',
    checklist: [
      'Conduct a retrospective meeting to analyze response effectiveness',
      'Document complete timeline, root cause, and final resolutions',
      'Update playbooks, detection rules, tools, and team training based on learnings',
    ],
  },
];

export const SEVERITY_DEFINITIONS: Record<
  SeverityLevel,
  { description: string; examples: string; slaTarget: string }
> = {
  Critical: {
    description: 'Major impact, requires immediate action.',
    examples: 'System outages, active ransomware, confirmed security breaches.',
    slaTarget: 'Illustrative target · 15m response · War-room immediate',
  },
  High: {
    description: 'Significant impact, action needed soon.',
    examples: 'Credential compromise, major bugs, active service degradation.',
    slaTarget: 'Illustrative target · 30m response · Dedicated Tech Lead',
  },
  Medium: {
    description: 'Moderate impact, manageable delays.',
    examples: 'Isolated host policy violations, non-critical bugs, minor anomalies.',
    slaTarget: 'Illustrative target · 4h response · Standard triage queue',
  },
  Low: {
    description: 'Minimal impact, no immediate action required.',
    examples: 'Blocked opportunistic probes, cosmetic issues, minor inconveniences.',
    slaTarget: 'Illustrative target · 24h response · Scheduled review',
  },
};

export const ROLE_DEFINITIONS = [
  {
    key: 'incidentManager' as const,
    title: 'Incident Manager',
    responsibility: 'Owns the incident, ensures the IR lifecycle process is followed, and coordinates response.',
  },
  {
    key: 'technicalLead' as const,
    title: 'Technical Lead',
    responsibility: 'Investigates and resolves the technical root cause, containment, and recovery actions.',
  },
  {
    key: 'commsLead' as const,
    title: 'Communications Lead',
    responsibility: 'Manages internal war-room alignment and external stakeholder/customer communications.',
  },
  {
    key: 'scribe' as const,
    title: 'Scribe',
    responsibility: 'Documents the live incident timeline, decisions, evidence hashes, and actions taken.',
  },
  {
    key: 'stakeholders' as const,
    title: 'Stakeholders',
    responsibility: 'Informed of incident severity, business impact, and resolution status.',
  },
];

export const TOOL_ECOSYSTEM = [
  {
    category: 'Monitoring & Alerting',
    tools: ['Prometheus', 'Datadog', 'New Relic'],
    role: 'Anomaly detection, metric baselines, and recurrence monitoring',
  },
  {
    category: 'Incident Management',
    tools: ['PagerDuty', 'Opsgenie', 'Statuspage'],
    role: 'On-call paging, escalation policies, and public status publishing',
  },
  {
    category: 'Communication',
    tools: ['Slack', 'Microsoft Teams', 'Zoom'],
    role: 'War-room coordination bridges and rapid responder alignment',
  },
  {
    category: 'Documentation',
    tools: ['Confluence', 'Google Docs'],
    role: 'Post-incident retrospectives, RCA records, and living playbooks',
  },
];

export const BEST_PRACTICES = [
  {
    title: 'Automate Where Possible',
    detail: 'Use automation to detect, enrich, and isolate common incidents before lateral spread.',
  },
  {
    title: 'Practice Regularly',
    detail: 'Conduct simulated incident response exercises and tabletop fire drills across roles.',
  },
  {
    title: 'Prioritize Communication',
    detail: 'Keep internal responders and external stakeholders informed on a predictable cadence.',
  },
  {
    title: 'Measure and Improve',
    detail: 'Track MTTD, MTTR, incident volume, and recurrence rate to drive continuous improvement.',
  },
];

export const COMMS_TEMPLATES: CommsTemplate[] = [
  {
    id: 'announcement',
    name: 'Incident Announcement',
    audience: 'Internal Responders & Engineering Leadership',
    channel: 'Slack / Microsoft Teams',
    subjectPattern: '[{{SEVERITY}}] Incident Declared: {{ID}} — {{TITLE}}',
    bodyPattern: `INCIDENT ANNOUNCEMENT — {{ID}}
Severity: {{SEVERITY}}
Current Stage: {{STAGE}}
Playbook: {{PLAYBOOK}}
Detected At: {{DETECTED_AT}}

Summary:
{{SUMMARY}}

Affected Systems:
{{ASSETS}}

Response Team:
- Incident Manager: {{IM}}
- Technical Lead: {{TL}}
- Communications Lead: {{CL}}
- Scribe: {{SCRIBE}}

Next Update: Within 30 minutes or upon stage transition.`,
  },
  {
    id: 'customer',
    name: 'Customer Notification',
    audience: 'External Customers & Stakeholders',
    channel: 'Statuspage / Email Advisory',
    subjectPattern: 'Service Advisory: Investigating {{TITLE}} ({{ID}})',
    bodyPattern: `Dear Customers and Stakeholders,

We are currently investigating an active {{SEVERITY}} incident ({{ID}}) affecting {{ASSETS}}.

Our Incident Response team has initiated {{STAGE}} procedures to isolate impact and protect service integrity. At this stage:
{{SUMMARY}}

Current Status: {{STATUS}}
Incident Lead Contact: {{CL}}

We will provide our next verified status update within 45 minutes via Statuspage and email.`,
  },
  {
    id: 'resolution',
    name: 'Incident Resolution Summary',
    audience: 'All Stakeholders & Post-Incident Review',
    channel: 'Confluence / Google Docs / Email',
    subjectPattern: '[RESOLVED] {{ID}} — {{TITLE}} (Post-Incident Summary)',
    bodyPattern: `INCIDENT RESOLUTION SUMMARY — {{ID}}
Title: {{TITLE}}
Severity: {{SEVERITY}} | Playbook: {{PLAYBOOK}}
MTTD: {{MTTD}} min | MTTR: {{MTTR}}
Affected Assets: {{ASSETS}}

Resolution Overview:
Systems have completed {{STAGE}} validation and are operating normally. Continuous monitoring remains active to guard against recurrence.

Key Timeline Highlights:
{{TIMELINE_HIGHLIGHTS}}

Follow-Up Actions:
- Schedule blameless Post-Incident Review retrospective
- Update detection thresholds and {{PLAYBOOK}} playbook steps`,
  },
];

/**
 * Condensed from the upstream `Incident Response To-Do` checklist.
 * Defaults reflect the upstream repository's actual state (checked 2026-12-01):
 * almost every item is still open, including the LICENSE file and the five
 * incident-type playbooks, which only exist there as planned task names.
 */
export const REPO_TODO_SECTIONS: RepoTodoSection[] = [
  {
    id: 'todo-goals',
    title: '1. Define Goals and Audience',
    items: [
      { id: 'td-1', label: 'Clearly define repository purpose (playbooks, tools, guides for IR teams)', defaultDone: true },
      { id: 'td-2', label: 'Identify target audience (SOC analysts, security engineers, IT admins)', defaultDone: false },
      { id: 'td-3', label: 'Research existing repositories to avoid duplication and find improvements', defaultDone: false },
    ],
  },
  {
    id: 'todo-structure',
    title: '2. Organize Repository Structure',
    items: [
      { id: 'td-4', label: 'Maintain clear folders (/playbooks, /tools, /guides, /templates, /resources)', defaultDone: false },
      { id: 'td-5', label: 'Provide README.md describing repository usage and workflow', defaultDone: true },
      { id: 'td-6', label: 'Include LICENSE file (upstream states MIT but ships no LICENSE file)', defaultDone: false },
    ],
  },
  {
    id: 'todo-content',
    title: '3. Develop Content (Playbooks, Tools, Guides, Templates)',
    items: [
      { id: 'td-7', group: 'Playbooks', label: 'Malware Infection playbook (6-stage response)', defaultDone: false },
      { id: 'td-8', group: 'Playbooks', label: 'Phishing Attack playbook (6-stage response)', defaultDone: false },
      { id: 'td-9', group: 'Playbooks', label: 'Data Breach playbook (6-stage response)', defaultDone: false },
      { id: 'td-10', group: 'Playbooks', label: 'DDoS Attack playbook (6-stage response)', defaultDone: false },
      { id: 'td-11', group: 'Playbooks', label: 'Insider Threat playbook (6-stage response)', defaultDone: false },
      { id: 'td-12', group: 'Tools', label: 'Log analysis & threat intelligence enrichment scripts', defaultDone: false },
      { id: 'td-13', group: 'Tools', label: 'IP/domain reputation check automation', defaultDone: false },
      { id: 'td-14', group: 'Guides', label: 'Incident escalation, communication, RCA & post-incident guides', defaultDone: false },
      { id: 'td-15', group: 'Templates', label: 'Incident reports, comms emails, RCA docs & tracking logs', defaultDone: false },
    ],
  },
  {
    id: 'todo-collab',
    title: '4. Supporting Features & Maintenance',
    items: [
      { id: 'td-16', label: 'Create CONTRIBUTING.md and .github/ISSUE_TEMPLATE forms', defaultDone: false },
      { id: 'td-17', label: 'Maintain CHANGELOG.md and regularly review playbooks & artifacts', defaultDone: false },
    ],
  },
];
