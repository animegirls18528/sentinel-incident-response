export type SeverityLevel = 'Critical' | 'High' | 'Medium' | 'Low';

export type IncidentStatus = 'New' | 'Investigating' | 'Resolved';

export type FileChangeType =
  | 'Created'
  | 'Modified'
  | 'Deleted'
  | 'Permission changed'
  | 'Other';

export interface WazuhAlert {
  occurredAt: string; // ISO timestamp of the alert itself
  ruleId: string;
  ruleName: string;
  ruleDescription: string;
  agentName: string;
  agentId?: string;
  decoder?: string;
  location?: string;
  rawLog?: string;
}

export interface FileChange {
  path: string;
  changeType: FileChangeType;
}

export interface EvidenceItem {
  id: string;
  title: string;
  detail: string;
  reference?: string;
}

export interface WazuhIncidentCard {
  alert: WazuhAlert;
  fileChange: FileChange;
  evidence: EvidenceItem[];
  analysisConclusion: string;
  containmentProposal: string;
  restorationMethod: string;
  verificationMethod: string;
  isSample: boolean;
  sourceNote: string;
}

export type LifecycleStageId =
  | 'preparation'
  | 'detection'
  | 'containment'
  | 'eradication'
  | 'recovery'
  | 'review';

export type ArtifactPlatform = 'Windows' | 'Linux' | 'Network';

export type ArtifactStatus = 'pending' | 'collecting' | 'collected' | 'verified';

export type PlaybookCategory =
  | 'Malware Infection'
  | 'Phishing Attack'
  | 'Data Breach'
  | 'DDoS Attack'
  | 'Insider Threat';

export type NavSection =
  | 'command'
  | 'playbooks'
  | 'artifacts'
  | 'comms'
  | 'guide';

export interface RoleAssignment {
  incidentManager: string;
  technicalLead: string;
  commsLead: string;
  scribe: string;
  stakeholders: string;
}

export interface TimelineEntry {
  id: string;
  timestamp: string;
  author: string;
  role: string;
  stage: LifecycleStageId;
  note: string;
  kind: 'action' | 'detection' | 'containment' | 'comms' | 'note';
}

export interface Incident {
  id: string;
  title: string;
  summary: string;
  severity: SeverityLevel;
  stage: LifecycleStageId;
  playbook: PlaybookCategory;
  affectedAssets: string[];
  detectedAt: string; // ISO string
  mttdMinutes: number;
  mttrMinutes: number | null;
  status: IncidentStatus;
  roles: RoleAssignment;
  completedPlaybookSteps: string[];
  artifactStatuses: Record<string, ArtifactStatus>;
  timeline: TimelineEntry[];
  /** Structured Wazuh-to-Incident-Card payload (Week 6 assignment). */
  wazuh?: WazuhIncidentCard;
}

export interface ForensicArtifactItem {
  id: string;
  platform: ArtifactPlatform;
  category: string;
  name: string;
  detail: string;
  commandHint?: string;
}

export interface PlaybookStageGuidance {
  stage: LifecycleStageId;
  title: string;
  steps: { id: string; text: string }[];
}

export interface PlaybookDefinition {
  id: PlaybookCategory;
  overview: string;
  defaultSeverity: SeverityLevel;
  targetSla: string;
  primaryArtifacts: ArtifactPlatform[];
  stages: PlaybookStageGuidance[];
}

export interface CommsTemplate {
  id: 'announcement' | 'customer' | 'resolution';
  name: string;
  audience: string;
  channel: string;
  subjectPattern: string;
  bodyPattern: string;
}

export interface RepoTodoSection {
  id: string;
  title: string;
  items: { id: string; label: string; group?: string; defaultDone?: boolean }[];
}
