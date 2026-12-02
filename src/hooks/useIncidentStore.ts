import { useEffect, useMemo, useState } from 'react';
import { REPO_TODO_SECTIONS } from '../data/irFramework';
import { SAMPLE_INCIDENTS } from '../data/sampleIncidents';
import type {
  ArtifactStatus,
  Incident,
  LifecycleStageId,
  PlaybookCategory,
  RoleAssignment,
  SeverityLevel,
  TimelineEntry,
} from '../types/ir';

const STORAGE_KEY_INCIDENTS = 'sentinel-ir.incidents.v1';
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
}

export function useIncidentStore() {
  const [incidents, setIncidents] = useState<Incident[]>(() =>
    safeLoad<Incident[]>(STORAGE_KEY_INCIDENTS, SAMPLE_INCIDENTS)
  );
  const [selectedIncidentId, setSelectedIncidentId] = useState<string>(() => {
    const loaded = safeLoad<Incident[]>(STORAGE_KEY_INCIDENTS, SAMPLE_INCIDENTS);
    return loaded[0]?.id ?? SAMPLE_INCIDENTS[0].id;
  });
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
          : stage === 'recovery'
            ? 'Monitoring'
            : 'Active';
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
    const nextNum = 42 + Math.max(0, incidents.length - SAMPLE_INCIDENTS.length);
    const id = `INC-2026-0${nextNum}`;
    const now = new Date().toISOString();
    const created: Incident = {
      id,
      title: input.title.trim(),
      summary: input.summary.trim(),
      severity: input.severity,
      stage: 'detection',
      playbook: input.playbook,
      affectedAssets:
        input.affectedAssets.length > 0 ? input.affectedAssets : ['Unassigned Scope'],
      detectedAt: now,
      mttdMinutes: 4,
      mttrMinutes: null,
      status: 'Active',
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
