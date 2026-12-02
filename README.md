# SENTINEL IR — Incident Response Command & Playbook Workbench

![SENTINEL IR command queue](img/sentinel-ir-dashboard.png)

<p align="center"><em>Command Queue view — all incidents, assets and metrics shown are simulated demo data.</em></p>

An interactive, client-side SOC incident-response workbench. Triage active
incidents, advance them through a six-stage lifecycle, execute incident-type
playbooks, track forensic artifact collection, and draft stakeholder
communications — all in one operational surface.

## Features

- **Command queue** — filter by severity, track MTTD / MTTR / recurrence, and
  switch the focused incident.
- **Six-stage lifecycle** — Preparation → Detection & Analysis → Containment →
  Eradication → Recovery → Post-Incident Review.
- **Five incident playbooks** — Malware Infection, Phishing Attack, Data Breach,
  DDoS Attack, and Insider Threat, each mapped to the lifecycle.
- **57 forensic artifacts** — Windows, Linux and Network checklists with
  collection status and command hints.
- **Role ownership** — Incident Manager, Technical Lead, Communications Lead,
  Scribe and Stakeholders.
- **Comms & Scribe** — timeline logging plus Incident Announcement, Customer
  Notification and Incident Resolution Summary templates.
- **IR Guide & To-Do** — framework reference, upstream checklist tracking and a
  source-provenance panel.
- **Local persistence** — state is kept in `localStorage`; use **Reset Simulated
  Data** to restore defaults.

## Getting started

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run preview  # preview the production build
```

Node 18+ recommended (tested with Node 26).

## Where the data and the name come from

### Project name

**SENTINEL IR** is an original name chosen for this demo. It is not part of the
upstream repository and does not imply endorsement by its author.

### Framework data adapted from upstream

The framework vocabulary is adapted from
[`Shreenkhala/Incident-Response`](https://github.com/Shreenkhala/Incident-Response):

- six-stage incident-response lifecycle and objectives
- five response roles and responsibilities
- Critical / High / Medium / Low severity taxonomy
- MTTD, MTTR, incident-volume and recurrence-rate metrics
- monitoring, incident-management, communication and documentation tool lists
- Windows, Linux and Network forensic artifact categories
- communication template names
- Incident Response To-Do checklist structure

### Original and simulated content

The following were authored for this demo and are **not** upstream material:

- step-by-step actions for the five incident-type playbooks (upstream lists only
  their names as planned work)
- response/SLA targets, labelled **Illustrative** or **Demo target** in the UI
- communication-template bodies (upstream provides only the three names)
- all sample incidents, assets, timelines and KPI values (synthetic)
- per-artifact descriptions and command hints
- the entire UI, state model and build setup

Upstream was checked in December 2026 and contains Markdown documentation only —
no application code. This project is an independent implementation.

See [`SOURCES.md`](./SOURCES.md) for the complete provenance map.

## Tech stack

React 19 · TypeScript 5.8 · Vite 6 · Tailwind CSS 4 · lucide-react

## Project structure

```text
src/
  components/   UI views and interactive panels
  data/         framework data, playbooks, artifacts, sample incidents
  hooks/        localStorage-backed incident store
  types/        shared TypeScript types
img/            README screenshots
SOURCES.md      provenance map and license caveat
```

## License

The upstream repository states the MIT license in its README, guide and playbook,
but it ships no `LICENSE` file and GitHub reports no detected license. If you
plan to reuse upstream-derived content, confirm licensing with the upstream
author. The original demo content in this repository is provided for
demonstration.

## Credits

Framework adapted from
[`Shreenkhala/Incident-Response`](https://github.com/Shreenkhala/Incident-Response)
by Shreenkhala Bhattarai.
