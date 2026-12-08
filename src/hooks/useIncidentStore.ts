import { useEffect, useMemo, useState } from 'react';
import { REPO_TODO_SECTIONS } from '../data/irFramework';
import { SAMPLE_INCIDENTS } from '../data/sampleIncidents';
import type {
  ArtifactStatus,
  FileChangeType,
  Incident,
  LifecycleStageId,
  PlaybookCategory,
  RoleAssignment,
  SeverityLevel,
  TimelineEntry,
  WazuhIncidentCard,
} from '../types/ir';

const STORAGE_KEY_INCIDENTS = 'sentinel-ir.incidents.v2';
const STORAGE_KEY_TODO = 'sentinel-ir.repo-todo.v2';
const STORAGE_KEY_GUIDE_CHECKS = 'sentinel-ir.guide-checks.v1';

function buildDefaultTodoMap(): Record<string, boolean> {
  const map: Record<string, boolean> = {};
  for (const section of REPO_TODO_SECTIONS) {
    for (const item of section.items) {
      map[item.id] = Boolean(item.defaultDone);
    }
  }
  return map;
}

function safeLoad<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

/**
 * Load incidents and always return a usable, non-empty list. An empty or
 * corrupted array previously made `selectedIncident` undefined and crashed
 * the whole app on `selected.detectedAt`.
 */
function loadIncidents(): Incident[] {
  const loaded = safeLoad<Incident[]>(STORAGE_KEY_INCIDENTS, SAMPLE_INCIDENTS);
  return Array.isArray(loaded) && loaded.length > 0 ? loaded : SAMPLE_INCIDENTS;
}

export interface CreateIncidentInput {
  title: string;
  summary: string;
  severity: SeverityLevel;
  playbook: PlaybookCategory;
  affectedAssets: string[];
  incidentManager: string;
  technicalLead: string;
  commsLead: string;
  scribe: string;
  /* Optional Wazuh capture fields (Week 6 Incident Card). */
  wazuhRuleId?: string;
  wazuhRuleName?: string;
  wazuhOccurredAt?: string;
  wazuhAgentName?: string;
  filePath?: string;
  fileChangeType?: FileChangeType;
  wazuhAlertDetail?: string;
  evidence1?: string;
  evidence2?: string;
  analysisConclusion?: string;
  containmentProposal?: string;
  restorationMethod?: string;
  verificationMethod?: string;
}

export function useIncidentStore() {
  const [incidents, setIncidents] = useState<Incident[]>(() => loadIncidents());
  const [selectedIncidentId, setSelectedIncidentId] = useState<string>(
    () => loadIncidents()[0].id
  );
  const [repoTodoDone, setRepoTodoDone] = useState<Record<string, boolean>>(() =>
    safeLoad<Record<string, boolean>>(STORAGE_KEY_TODO, buildDefaultTodoMap())
  );
  const [guideChecks, setGuideChecks] = useState<Record<string, boolean>>(() =>
    safeLoad<Record<string, boolean>>(STORAGE_KEY_GUIDE_CHECKS, {
      'det-0': true,
      'det-1': true,
      'con-0': true,
    })
  );

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_INCIDENTS, JSON.stringify(incidents));
  }, [incidents]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_TODO, JSON.stringify(repoTodoDone));
  }, [repoTodoDone]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_GUIDE_CHECKS, JSON.stringify(guideChecks));
  }, [guideChecks]);

  const selectedIncident = useMemo(
    () => incidents.find((i) => i.id === selectedIncidentId) ?? incidents[0],
    [incidents, selectedIncidentId]
  );

  const metrics = useMemo(() => {
    const total = incidents.length;
    const active = incidents.filter((i) => i.status !== 'Resolved').length;
    const avgMttd =
      total > 0
        ? Math.round(incidents.reduce((sum, i) => sum + i.mttdMinutes, 0) / total)
        : 0;
    const resolvedWithMttr = incidents.filter((i) => i.mttrMinutes !== null);
    const avgMttr =
      resolvedWithMttr.length > 0
        ? Math.round(
            resolvedWithMttr.reduce((sum, i) => sum + (i.mttrMinutes ?? 0), 0) /
              resolvedWithMttr.length
          )
        : 108;
    const criticalCount = incidents.filter(
      (i) => i.severity === 'Critical' && i.status !== 'Resolved'
    ).length;

    return {
      total,
      active,
      avgMttd,
      avgMttr,
      criticalCount,
      recurrenceRate: '8.3%',
    };
  }, [incidents]);

  const updateIncident = (
    incidentId: string,
    updater: (prev: Incident) => Incident
  ) => {
    setIncidents((prev) =>
      prev.map((item) => (item.id === incidentId ? updater(item) : item))
    );
  };

  const setStage = (incidentId: string, stage: LifecycleStageId) => {
    updateIncident(incidentId, (inc) => {
      if (inc.stage === stage) return inc;
      const status =
        stage === 'review'
          ? 'Resolved'
          : stage === 'containment' ||
              stage === 'eradication' ||
              stage === 'recovery'
            ? 'Investigating'
            : 'New';
      const elapsedMin = Math.max(
        1,
        Math.round((Date.now() - new Date(inc.detectedAt).getTime()) / 60000)
      );
      const mttrMinutes = stage === 'review' ? inc.mttrMinutes ?? elapsedMin : inc.mttrMinutes;

      const entry: TimelineEntry = {
        id: `tl-${Date.now()}`,
        timestamp: new Date().toISOString(),
        author: inc.roles.incidentManager || 'Incident Manager',
        role: 'Incident Manager',
        stage,
        kind: stage === 'containment' ? 'containment' : 'action',
        note: `Transitioned lifecycle stage from ${inc.stage.toUpperCase()} to ${stage.toUpperCase()}.`,
      };

      return {
        ...inc,
        stage,
        status,
        mttrMinutes,
        timeline: [entry, ...inc.timeline],
      };
    });
  };

  const setSeverity = (incidentId: string, severity: SeverityLevel) => {
    updateIncident(incidentId, (inc) => {
      if (inc.severity === severity) return inc;
      const entry: TimelineEntry = {
        id: `tl-${Date.now()}`,
        timestamp: new Date().toISOString(),
        author: inc.roles.incidentManager || 'Incident Manager',
        role: 'Incident Manager',
        stage: inc.stage,
        kind: 'action',
        note: `Reclassified incident severity to ${severity}.`,
      };
      return {
        ...inc,
        severity,
        timeline: [entry, ...inc.timeline],
      };
    });
  };

  const updateRoles = (incidentId: string, roles: RoleAssignment) => {
    updateIncident(incidentId, (inc) => ({ ...inc, roles }));
  };

  const togglePlaybookStep = (incidentId: string, stepId: string) => {
    updateIncident(incidentId, (inc) => {
      const exists = inc.completedPlaybookSteps.includes(stepId);
      return {
        ...inc,
        completedPlaybookSteps: exists
          ? inc.completedPlaybookSteps.filter((id) => id !== stepId)
          : [...inc.completedPlaybookSteps, stepId],
      };
    });
  };

  const setArtifactStatus = (
    incidentId: string,
    artifactId: string,
    status: ArtifactStatus
  ) => {
    updateIncident(incidentId, (inc) => ({
      ...inc,
      artifactStatuses: {
        ...inc.artifactStatuses,
        [artifactId]: status,
      },
    }));
  };

  const addTimelineEntry = (
    incidentId: string,
    note: string,
    author: string,
    role: string,
    kind: TimelineEntry['kind']
  ) => {
    if (!note.trim()) return;
    updateIncident(incidentId, (inc) => {
      const entry: TimelineEntry = {
        id: `tl-${Date.now()}`,
        timestamp: new Date().toISOString(),
        author: author.trim() || inc.roles.scribe || 'Scribe',
        role,
        stage: inc.stage,
        kind,
        note: note.trim(),
      };
      return {
        ...inc,
        timeline: [entry, ...inc.timeline],
      };
    });
  };

  const declareIncident = (input: CreateIncidentInput) => {
    const maxNum = incidents.reduce((max, inc) => {
      const match = /INC-2026-(\d+)$/.exec(inc.id);
      return match ? Math.max(max, Number(match[1])) : max;
    }, 42);
    const id = `INC-2026-${String(maxNum + 1).padStart(3, '0')}`;
    const now = new Date().toISOString();
    const occurredAt = input.wazuhOccurredAt?.trim() || now;
    const hasWazuh = Boolean(
      input.wazuhRuleId?.trim() ||
        input.filePath?.trim() ||
        input.evidence1?.trim() ||
        input.analysisConclusion?.trim()
    );
    const wazuh: WazuhIncidentCard | undefined = hasWazuh
      ? {
          isSample: false,
          sourceNote:
            "Captured from the author's own Wazuh lab experiment (test file / test agent only).",
          alert: {
            occurredAt,
            ruleId: input.wazuhRuleId?.trim() || 'n/a',
            ruleName: input.wazuhRuleName?.trim() || 'Wazuh alert',
            ruleDescription:
              input.wazuhAlertDetail?.trim() ||
              input.summary.trim() ||
              'Alert detail to be completed.',
            agentName: input.wazuhAgentName?.trim() || 'Unassigned agent',
            decoder: 'syscheck',
            location: 'syscheck',
          },
          fileChange: {
            path: input.filePath?.trim() || 'Not captured',
            changeType: input.fileChangeType ?? 'Other',
          },
          evidence: [
            {
              id: `ev-${Date.now()}-1`,
              title: 'Evidence 1 — Wazuh alert',
              detail:
                input.evidence1?.trim() ||
                'Capture the alert row (time, rule, agent) from the Wazuh dashboard.',
            },
            {
              id: `ev-${Date.now()}-2`,
              title: 'Evidence 2 — Supporting artifact',
              detail:
                input.evidence2?.trim() ||
                'Capture the affected file metadata or a second related event.',
            },
          ],
          analysisConclusion:
            input.analysisConclusion?.trim() || 'Pending analyst conclusion.',
          containmentProposal:
            input.containmentProposal?.trim() ||
            'Pending containment plan. Simulate only; do not act on production systems.',
          restorationMethod:
            input.restorationMethod?.trim() || 'Pending restoration method.',
          verificationMethod:
            input.verificationMethod?.trim() || 'Pending verification method.',
        }
      : undefined;
    const created: Incident = {
      id,
      title: input.title.trim(),
      summary: input.summary.trim(),
      severity: input.severity,
      stage: 'detection',
      playbook: input.playbook,
      affectedAssets:
        input.affectedAssets.length > 0 ? input.affectedAssets : ['Unassigned Scope'],
      detectedAt: occurredAt,
      mttdMinutes: 4,
      mttrMinutes: null,
      status: 'New',
      roles: {
        incidentManager: input.incidentManager.trim() || 'On-Call IM',
        technicalLead: input.technicalLead.trim() || 'On-Call Tech Lead',
        commsLead: input.commsLead.trim() || 'On-Call Comms',
        scribe: input.scribe.trim() || 'SOC Scribe',
        stakeholders: 'Security Leadership, Affected Service Owners',
      },
      completedPlaybookSteps: [],
      artifactStatuses: {},
      timeline: [
        {
          id: `tl-${Date.now()}`,
          timestamp: now,
          author: input.incidentManager.trim() || 'SOC Triage',
          role: 'Incident Manager',
          stage: 'detection',
          kind: 'detection',
          note: `Incident declared (${input.severity}) under ${input.playbook} playbook.`,
        },
      ],
      ...(wazuh ? { wazuh } : {}),
    };

    setIncidents((prev) => [created, ...prev]);
    setSelectedIncidentId(created.id);
    return created;
  };

  const toggleRepoTodo = (id: string) => {
    setRepoTodoDone((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleGuideCheck = (id: string) => {
    setGuideChecks((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const resetDemoData = () => {
    setIncidents(SAMPLE_INCIDENTS);
    setSelectedIncidentId(SAMPLE_INCIDENTS[0].id);
    setRepoTodoDone(buildDefaultTodoMap());
    setGuideChecks({ 'det-0': true, 'det-1': true, 'con-0': true });
  };

  return {
    incidents,
    selectedIncident,
    selectedIncidentId,
    setSelectedIncidentId,
    metrics,
    setStage,
    setSeverity,
    updateRoles,
    togglePlaybookStep,
    setArtifactStatus,
    addTimelineEntry,
    declareIncident,
    repoTodoDone,
    toggleRepoTodo,
    guideChecks,
    toggleGuideCheck,
    resetDemoData,
  };
}
