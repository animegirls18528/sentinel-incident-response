# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

React + Vite (TypeScript + Tailwind CSS) — user-confirmed choice for modular components, interactive client-side state persistence, and clean production builds.

## Users

SOC analysts, security engineers, Incident Managers, Technical Leads, Communications Leads, and Scribes coordinating live security incidents, executing forensic artifact collection, and running post-incident reviews.

## Product Purpose

Provide a unified SOC Command & Playbook Workbench adapted from the `Shreenkhala/Incident-Response` framework. Enables response teams to triage active incidents, track severity levels (Critical, High, Medium, Low), advance incidents through the 6-stage Incident Response Lifecycle (Preparation, Detection & Analysis, Containment, Eradication, Recovery, Post-Incident Review), coordinate assigned roles, monitor operational metrics (MTTD, MTTR, incident volume, recurrence rate), execute threat-specific playbooks (Malware Infection, Phishing Attack, Data Breach, DDoS Attack, Insider Threat), draft communications from structured templates, and track forensic artifact collection across Windows, Linux, and Network evidence sources.

## Positioning

Combines simulated SOC incident command telemetry with the DFIR artifact checklists, 6-stage response workflow, role ownership, and communication template names adapted from `Shreenkhala/Incident-Response` inside one cohesive operational workbench—turning static markdown runbooks into an actionable, stateful response surface. Detailed playbook actions, response targets, template bodies and incident data are authored for this demo (except `INC-2026-042`, populated from a real local Wazuh alert), not copied from upstream.

## Operating Context

- Used during active incident response triage, war-room coordination, tabletop drills, and post-incident retrospectives.
- Integrates conceptually with standard SOC toolchains referenced in the repository (Prometheus, Datadog, New Relic, PagerDuty, Opsgenie, Statuspage, Slack, Microsoft Teams, Zoom, Confluence, Google Docs).
- English UI matching standard SOC/DFIR terminology and repository wording.

## Capabilities and Constraints

- Client-side interactive workbench with realistic pre-populated incident scenarios (clearly synthetic sample telemetry/incidents) plus ability to create new incidents, update lifecycle stage/severity/role assignments, toggle checklist & forensic artifact collection items, log timeline events as Scribe, and generate/copy communication notices (Incident Announcement, Customer Notification, Incident Resolution Summary).
- Interactive Incident Response Guide & To-Do tracker views aligned with the upstream framework, with explicit source-provenance labeling in the UI.
- Local state persistence via `localStorage` with reset-to-default capability; no backend server or live SIEM credentials required.

## Brand Commitments

- Adapted from the open-source `Shreenkhala/Incident-Response` framework by Shreenkhala Bhattarai. Upstream states the MIT license in its README/guide/playbook, but ships no LICENSE file and GitHub detects no license (checked 2026-12-01).
- Transparent provenance: derived framework content is separated from original demo content in both the UI and `SOURCES.md`.
- Clean, authoritative, high-precision operational English terminology.

## Evidence on Hand

Source repository files retrieved from `https://github.com/Shreenkhala/Incident-Response` (main branch, checked 2026-12-01):
- `README.md` — Repository overview, goals, structure, license statement (no LICENSE file present).
- `Incident Response Guide` — 6-stage lifecycle, roles, monitoring/incident/comms tools, best practices, detection/containment/recovery checklists.
- `Incident Response Playbook` — Severity definitions (Critical/High/Medium/Low), 5 roles including Scribe, 6-stage workflow, Communication Plans & 3 template names, KPIs (MTTD, MTTR, Number of Incidents, Incident Recurrence Rate).
- `Incident Response To-Do` — Planned playbook categories (Malware Infection, Phishing Attack, Data Breach, DDoS Attack, Insider Threat), tools, guides, templates, repo maintenance checklist. All items are unchecked upstream.
- `IR Artifacts/Windows Artifacts.md`, `IR Artifacts/Linux Artifacts.md`, `IR Artifacts/Network Artifacts.md` — Forensic evidence collection categories and bare item names per platform.

Content authored for this demo (not upstream):
- Step-by-step actions for the five incident-type playbooks; upstream only lists their names as planned work.
- Response/SLA targets (labeled "Illustrative" in the UI).
- Communication template bodies; upstream provides only the three template names.
- Synthetic sample incidents, asset names, timelines, simulated metrics and dashboard state — except `INC-2026-042`, which is populated from a real local Wazuh alert (raw evidence in `evidence/`).
- Per-artifact descriptions and command hints; upstream lists bare artifact names only.

Synthetic demonstration data (active sample incidents, telemetry metrics, timeline entries) is labeled as simulated/demo SOC data in the UI.

## Product Principles

1. **Actionable Lifecycle Clarity**: Every active incident shows its exact stage across the 6-phase workflow, assigned roles, illustrative response target, and next required actions without burying the responder in prose.
2. **Evidence-First Forensics**: Windows, Linux, and Network artifact checklists adapted from the repository are interactive, filterable, and tied directly to active investigations.
3. **Zero-Friction War-Room Coordination**: Scribe timeline logging, playbook step execution, and stakeholder communication templates sit one click away from incident triage.
4. **Source-Aligned with Explicit Provenance**: Preserve upstream terminology, roles, severity taxonomy, metrics, and forensic categories while clearly labeling original demo content (playbook actions, targets, template bodies, incidents).
