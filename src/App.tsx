import { useEffect, useState } from 'react';
import {
  Activity,
  BookOpen,
  ChevronDown,
  FileSearch,
  ListChecks,
  Menu,
  MessageSquareText,
  Plus,
  RotateCcw,
  Shield,
  X,
} from 'lucide-react';
import { ArtifactsView } from './components/ArtifactsView';
import { CommandWorkbench } from './components/CommandWorkbench';
import { CommsScribeView } from './components/CommsScribeView';
import { DeclareIncidentModal } from './components/DeclareIncidentModal';
import { GuideTodoView } from './components/GuideTodoView';
import { LifecycleRail } from './components/LifecycleRail';
import { PlaybooksView } from './components/PlaybooksView';
import { SeverityBadge } from './components/SeverityBadge';
import { FORENSIC_ARTIFACTS } from './data/artifacts';
import { PLAYBOOKS } from './data/playbooks';
import { useIncidentStore } from './hooks/useIncidentStore';
import type { NavSection } from './types/ir';

function useElapsedString(detectedAtIso: string): string {
  const [nowMs, setNowMs] = useState(() => Date.now());

  useEffect(() => {
    const id = window.setInterval(() => setNowMs(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const diffSec = Math.max(
    0,
    Math.floor((nowMs - new Date(detectedAtIso).getTime()) / 1000)
  );
  const hrs = Math.floor(diffSec / 3600);
  const mins = Math.floor((diffSec % 3600) / 60);
  const secs = diffSec % 60;
  return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(
    2,
    '0'
  )}:${String(secs).padStart(2, '0')}`;
}

export function App() {
  const store = useIncidentStore();
  const [activeNav, setActiveNav] = useState<NavSection>('command');
  const [declareOpen, setDeclareOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [switcherOpen, setSwitcherOpen] = useState(false);

  const selected = store.selectedIncident;
  const elapsed = useElapsedString(selected.detectedAt);

  const navItems: {
    id: NavSection;
    label: string;
    badge?: string | number;
    icon: typeof Activity;
  }[] = [
    {
      id: 'command',
      label: 'Command Queue',
      badge: store.metrics.active,
      icon: Activity,
    },
    {
      id: 'playbooks',
      label: 'Response Playbooks',
      badge: PLAYBOOKS.length,
      icon: ListChecks,
    },
    {
      id: 'artifacts',
      label: 'Forensic Artifacts',
      badge: FORENSIC_ARTIFACTS.length,
      icon: FileSearch,
    },
    {
      id: 'comms',
      label: 'Comms & Scribe',
      badge: selected.timeline.length,
      icon: MessageSquareText,
    },
    {
      id: 'guide',
      label: 'IR Guide & To-Do',
      icon: BookOpen,
    },
  ];

  const handleNavClick = (id: NavSection) => {
    setActiveNav(id);
    setMobileNavOpen(false);
  };

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#0B0E14] text-[#F0F4F8] lg:grid lg:grid-cols-[236px_1fr]">
      {/* Mobile Sidebar Backdrop */}
      {mobileNavOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/65 lg:hidden"
          onClick={() => setMobileNavOpen(false)}
        />
      )}

      {/* Left Command Navigation Rail */}
      <aside
        aria-label="Primary Navigation"
        className={`fixed inset-y-0 left-0 z-40 flex w-[236px] flex-col justify-between border-r border-[#1E2736] bg-[#0E121A] transition-transform lg:static lg:translate-x-0 ${
          mobileNavOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div>
          <div className="flex h-14 items-center justify-between border-b border-[#1E2736] px-4">
            <div className="flex items-center gap-2.5">
              <span className="flex h-6 w-6 items-center justify-center bg-[#38BDF8] text-[#0B0E14]">
                <Shield className="h-3.5 w-3.5" strokeWidth={2.4} />
              </span>
              <span className="font-display text-sm font-bold tracking-tight text-[#F0F4F8]">
                SENTINEL IR
              </span>
            </div>
            <button
              type="button"
              aria-label="Close navigation"
              onClick={() => setMobileNavOpen(false)}
              className="p-1 text-[#94A3B8] lg:hidden"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <nav className="space-y-1 p-3">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`flex w-full items-center justify-between border px-3 py-2.5 text-left text-[13px] transition-colors ${
                    isActive
                      ? 'border-[#38BDF8]/50 bg-[#141B26] font-semibold text-[#F0F4F8]'
                      : 'border-transparent text-[#94A3B8] hover:bg-[#121721] hover:text-[#F0F4F8]'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon
                      className={`h-4 w-4 ${
                        isActive ? 'text-[#38BDF8]' : 'text-[#94A3B8]'
                      }`}
                    />
                    <span>{item.label}</span>
                  </span>
                  {item.badge !== undefined && (
                    <span className="font-mono text-[11px] text-[#94A3B8] tabular-nums">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Active Incident Custom Hairline Switcher */}
          <div className="mt-4 border-t border-[#1E2736] px-4 pt-4">
            <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-[#94A3B8]">
              Focused Incident
            </div>
            <div className="relative">
              <button
                type="button"
                aria-expanded={switcherOpen}
                aria-label="Switch focused incident"
                onClick={() => setSwitcherOpen((o) => !o)}
                className="flex w-full items-center justify-between gap-2 border border-[#1E2736] bg-[#121721] px-2.5 py-2 text-left text-xs text-[#F0F4F8] hover:border-[#2D394E]"
              >
                <span className="min-w-0 truncate">
                  <span className="font-mono text-[#38BDF8] tabular-nums">
                    {selected.id}
                  </span>{' '}
                  <span className="text-[#94A3B8]">· {selected.severity}</span>
                </span>
                <ChevronDown
                  className={`h-3.5 w-3.5 shrink-0 text-[#94A3B8] transition-transform ${
                    switcherOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {switcherOpen && (
                <div className="absolute left-0 right-0 top-full z-20 mt-1 divide-y divide-[#1E2736] border border-[#2D394E] bg-[#0B0E14]">
                  {store.incidents.map((inc) => {
                    const current = inc.id === selected.id;
                    return (
                      <button
                        key={inc.id}
                        type="button"
                        onClick={() => {
                          store.setSelectedIncidentId(inc.id);
                          setSwitcherOpen(false);
                        }}
                        className={`flex w-full items-center justify-between px-2.5 py-2 text-left text-xs transition-colors ${
                          current
                            ? 'bg-[#141E2E] font-semibold text-[#F0F4F8]'
                            : 'text-[#CBD5E1] hover:bg-[#121721]'
                        }`}
                      >
                        <span className="font-mono text-[#38BDF8] tabular-nums">
                          {inc.id}
                        </span>
                        <span className="text-[#94A3B8]">{inc.severity}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="mt-2.5 flex items-center justify-between text-xs text-[#94A3B8]">
              <span>IM: {selected.roles.incidentManager}</span>
              <span className="font-medium text-[#38BDF8]">{selected.status}</span>
            </div>
          </div>
        </div>

        <div className="border-t border-[#1E2736] p-4 text-xs">
          <div className="text-[#94A3B8]">
            Framework:{' '}
            <a
              href="https://github.com/Shreenkhala/Incident-Response"
              target="_blank"
              rel="noreferrer"
              className="text-[#38BDF8] hover:underline"
            >
              Shreenkhala/Incident-Response
            </a>
          </div>
          <p className="mt-1 text-[11px] leading-relaxed text-[#64748B]">
            Independent demo. Incidents, metrics, playbook steps and response
            targets are simulated or locally authored.
          </p>
          <button
            type="button"
            onClick={store.resetDemoData}
            className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-medium text-[#94A3B8] hover:text-[#38BDF8]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset Simulated Data
          </button>
        </div>
      </aside>

      {/* Main Command Column */}
      <div className="flex min-w-0 w-full flex-col">
        {/* Top Command Bar */}
        <header className="flex min-h-14 w-full flex-wrap items-center justify-between gap-2.5 border-b border-[#1E2736] bg-[#0E121A] px-4 py-2.5 lg:flex-nowrap lg:px-6">
          <div className="flex min-w-0 flex-1 items-center gap-2.5">
            <button
              type="button"
              aria-label="Open navigation"
              onClick={() => setMobileNavOpen(true)}
              className="shrink-0 border border-[#1E2736] p-1.5 text-[#CBD5E1] lg:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>

            <div className="shrink-0">
              <SeverityBadge severity={selected.severity} />
            </div>

            <h1 className="min-w-0 flex-1 font-display text-sm font-semibold leading-snug text-[#F0F4F8] sm:truncate sm:text-lg">
              <span className="mr-2 font-mono text-[#38BDF8] tabular-nums">
                {selected.id}
              </span>
              {selected.title}
            </h1>
          </div>

          <div className="flex w-full items-center justify-between gap-2.5 sm:w-auto sm:justify-end">
            <div className="flex items-center gap-2 border border-[#1E2736] bg-[#121721] px-2.5 py-1.5 font-mono text-xs tabular-nums">
              <span className="font-sans text-[11px] font-medium text-[#94A3B8]">
                Elapsed
              </span>
              <span className="font-semibold text-[#38BDF8]">{elapsed}</span>
            </div>

            <button
              type="button"
              onClick={() => setDeclareOpen(true)}
              className="inline-flex shrink-0 items-center gap-1.5 bg-[#38BDF8] px-3.5 py-1.5 text-xs font-semibold text-[#0B0E14] hover:bg-[#7DD3FC]"
            >
              <Plus className="h-3.5 w-3.5" strokeWidth={2.5} />
              Declare Incident
            </button>
          </div>
        </header>

        {/* Persistent Signature Move: 6-Stage Lifecycle Progression Rail */}
        <LifecycleRail
          currentStage={selected.stage}
          mttdMinutes={selected.mttdMinutes}
          onSelectStage={(stage) => store.setStage(selected.id, stage)}
        />

        {/* Active View Surface */}
        <main className="flex min-w-0 flex-1 flex-col">
          {activeNav === 'command' && (
            <CommandWorkbench
              incidents={store.incidents}
              selectedIncident={selected}
              metrics={store.metrics}
              onSelectIncident={store.setSelectedIncidentId}
              onSetSeverity={store.setSeverity}
              onSetStage={store.setStage}
              onUpdateRoles={store.updateRoles}
              onTogglePlaybookStep={store.togglePlaybookStep}
              onSetArtifactStatus={store.setArtifactStatus}
              onAddTimelineEntry={store.addTimelineEntry}
              onNavigateView={(view) => setActiveNav(view)}
            />
          )}

          {activeNav === 'playbooks' && (
            <PlaybooksView
              selectedIncident={selected}
              onToggleStep={store.togglePlaybookStep}
            />
          )}

          {activeNav === 'artifacts' && (
            <ArtifactsView
              selectedIncident={selected}
              onSetArtifactStatus={store.setArtifactStatus}
            />
          )}

          {activeNav === 'comms' && (
            <CommsScribeView
              selectedIncident={selected}
              onAddTimelineEntry={store.addTimelineEntry}
            />
          )}

          {activeNav === 'guide' && (
            <GuideTodoView
              repoTodoDone={store.repoTodoDone}
              onToggleRepoTodo={store.toggleRepoTodo}
              guideChecks={store.guideChecks}
              onToggleGuideCheck={store.toggleGuideCheck}
            />
          )}
        </main>
      </div>

      <DeclareIncidentModal
        open={declareOpen}
        onClose={() => setDeclareOpen(false)}
        onCreate={(input) => {
          store.declareIncident(input);
          setActiveNav('command');
        }}
      />
    </div>
  );
}

export default App;
