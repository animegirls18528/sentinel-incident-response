# Source Provenance

This project is an **independent demo adaptation** of the open-source
[`Shreenkhala/Incident-Response`](https://github.com/Shreenkhala/Incident-Response)
framework. It is not a fork, is not affiliated with the upstream author, and
does not copy upstream code (the upstream repository contains Markdown
documentation only).

Upstream snapshot checked: **2026-12-01** (`main` branch, last commit 2025-12-18).

## What comes from upstream

| Area | Upstream source | How it is used here |
| --- | --- | --- |
| Six-stage lifecycle | `Incident Response Guide`, `Incident Response Playbook` | Stage names, objectives and checklist items in `src/data/irFramework.ts` |
| Roles | `Incident Response Playbook` | Incident Manager, Technical Lead, Communications Lead, Scribe, Stakeholders |
| Severity taxonomy | `Incident Response Playbook` | Critical / High / Medium / Low with upstream descriptions and example types |
| Metrics | `Incident Response Playbook` | MTTD, MTTR, incident volume, recurrence rate |
| Tools | `Incident Response Guide`, `Incident Response Playbook` | Monitoring, incident management, communication and documentation tool lists |
| Best practices | `Incident Response Guide` | The four "best practices for effective incident response" items |
| Communication template names | `Incident Response Playbook` | Incident Announcement, Customer Notification, Incident Resolution Summary |
| Forensic artifact coverage | `IR Artifacts/Windows Artifacts.md`, `IR Artifacts/Linux Artifacts.md`, `IR Artifacts/Network Artifacts.md` | All categories and item names, mapped to `src/data/artifacts.ts` |
| To-Do structure | `Incident Response To-Do` | Condensed program checklist structure in `src/data/irFramework.ts` |

## What is adapted or original

| Area | Status | Notes |
| --- | --- | --- |
| Artifact detail text and command hints | Adapted / original | Upstream lists bare artifact names; PowerShell/Linux command hints and explanations were written for this demo |
| Severity usage examples | Adapted | Extended with demo scenarios (e.g. active ransomware, credential compromise) |
| Response targets (`15m`, `30m`, `4h`, `24h`, `SLA < 2h`) | Original demo values | Upstream defines no SLAs; the UI labels these as **Illustrative** / **Demo target** |
| Step-by-step incident-type playbooks | Original demo content | Upstream lists Malware, Phishing, Data Breach, DDoS and Insider Threat only as unchecked planned tasks; all actions here were authored for the demo |
| Communication template bodies | Original demo content | Upstream provides only the three template names |
| Sample incidents, assets, timelines, KPI values | Synthetic | Clearly demo data, not real telemetry |
| UI, state management, persistence, build setup | Original | React + Vite + TypeScript + Tailwind |

The UI exposes this split in **IR Guide & To-Do → Source Provenance** and in the
source-note banner on the **Response Playbooks** view.

## To-Do status accuracy

`REPO_TODO_SECTIONS` defaults reflect the upstream repository's real state at the
snapshot date: only "define repository purpose" and "provide README" are marked
complete. The five playbooks, templates, tooling, CONTRIBUTING/CHANGELOG items and
a LICENSE file remain open upstream.

## License caveat

The upstream README, guide and playbook each state that the repository is MIT
licensed, but the repository contains **no `LICENSE` file** and the GitHub API
reports no detected license. This project therefore credits the framework and
links to the source without asserting a verified license grant. If you plan to
reuse upstream content commercially, confirm licensing with the upstream author.

## Reusing this demo

All original demo content in this repository (playbook actions, template bodies,
sample incidents, UI code) is provided for demonstration. Upstream-derived
framework terminology remains attributable to Shreenkhala/Incident-Response.
