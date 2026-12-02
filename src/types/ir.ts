export type SeverityLevel = 'Critical' | 'High' | 'Medium' | 'Low';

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
  status: 'Active' | 'Monitoring' | 'Resolved';
  roles: RoleAssignment;
  completedPlaybookSteps: string[];
  artifactStatuses: Record<string, ArtifactStatus>;
  timeline: TimelineEntry[];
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
