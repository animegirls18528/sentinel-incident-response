import type { Incident } from '../types/ir';

/**
 * Incident records for the demo.
 *
 * INC-2026-042 is the Week 6 "Wazuh alert -> Incident Card" case. It was
 * populated from the real Wazuh 4.9.2 manager running on this machine
 * (agent 001 "anime") on 2026-12-08: rule 550 (checksum changed) followed by
 * rule 553 (file deleted) on the same lab test file. Values are not synthetic.
 *
 * The remaining incidents are synthetic SOC scenarios used to exercise the
 * queue, playbooks and artifact checklists. Framework vocabulary (roles,
 * severity levels, lifecycle stages, artifact IDs) is adapted from
 * Shreenkhala/Incident-Response.
 */
export const SAMPLE_INCIDENTS: Incident[] = [
  {
    id: 'INC-2026-042',
    title: 'FIM: Integrity Checksum Changed on Lab Test File (Wazuh 550)',
    summary:
      'Wazuh File Integrity Monitoring detected a realtime change to sample-config.txt inside the authorized Week 6 lab folder. A follow-up rule 553 alert shows the same file was deleted during lab cleanup.',
    severity: 'Medium',
    stage: 'review',
    playbook: 'Malware Infection',
    affectedAssets: [
      'anime (Windows, Wazuh agent 001)',
      'C:\\Users\\LEGION\\Desktop\\8-12-2569\\lab-test-fim\\sample-config.txt',
    ],
    detectedAt: '2026-12-08T05:30:50.950Z',
    mttdMinutes: 1,
    mttrMinutes: 72,
    status: 'Resolved',
    roles: {
      incidentManager: 'Student Analyst',
      technicalLead: 'Student Analyst',
      commsLead: 'Student Analyst',
      scribe: 'Student Analyst',
      stakeholders: 'Course Instructor',
    },
    completedPlaybookSteps: ['mal-prep-1', 'mal-det-1', 'mal-det-2'],
    artifactStatuses: {
      'win-exec-evtx': 'collected',
      'win-user-auth': 'verified',
      'win-add-recycle': 'collected',
    },
    timeline: [
      {
        id: 'tl-42-1',
        timestamp: '2026-12-08T05:30:50.950Z',
        author: 'Wazuh FIM',
        role: 'Automated Alert',
        stage: 'detection',
        kind: 'detection',
        note: 'Rule 550 (level 7, realtime) — sample-config.txt modified on agent anime (001). Size 199 -> 263 bytes; attributes size, mtime, md5, sha1, sha256 changed.',
      },
      {
        id: 'tl-42-2',
        timestamp: '2026-12-08T06:42:36.608Z',
        author: 'Wazuh FIM',
        role: 'Automated Alert',
        stage: 'detection',
        kind: 'detection',
        note: 'Follow-up rule 553 (File deleted) for the same path and SHA-256. Consistent with post-test cleanup of the lab file.',
      },
      {
        id: 'tl-42-3',
        timestamp: '2026-12-08T08:30:00.000Z',
        author: 'Student Analyst',
        role: 'Incident Manager',
        stage: 'review',
        kind: 'note',
        note: 'Closed as an authorized lab change: paired FIM events (550 then 553) and the local user context support a deliberate test, not an unauthorized system change.',
      },
    ],
    wazuh: {
      isSample: false,
      sourceNote:
        'Captured from the local Wazuh 4.9.2 manager and agent 001 "anime" on 2026-12-08. Alert IDs: 1796707850.1039010 (rule 550) and 1796712156.1421215 (rule 553).',
      alert: {
        occurredAt: '2026-12-08T05:30:50.950Z',
        ruleId: '550',
        ruleName: 'Integrity checksum changed.',
        ruleDescription:
          "File 'c:\\users\\legion\\desktop\\8-12-2569\\lab-test-fim\\sample-config.txt' modified in realtime. Changed attributes: size, mtime, md5, sha1, sha256. Size 199 -> 263 bytes; old SHA-256 8047d6f6... replaced by 269f39ee...",
        agentName: 'anime',
        agentId: '001',
        decoder: 'syscheck_integrity_changed',
        location: 'syscheck',
        rawLog:
          "File 'c:\\users\\legion\\desktop\\8-12-2569\\lab-test-fim\\sample-config.txt' modified\nMode: realtime\nChanged attributes: size,mtime,md5,sha1,sha256\nSize changed from '199' to '263'\nOld sha256sum was: '8047d6f65e5bab30c65a90a93218e55a8b72e72635aca6f8acf570365f4ab484'\nNew sha256sum is : '269f39ee5624fcb1c9c6465baabb3f933645bab3f1449a058f4bdfa82131881f'",
      },
      fileChange: {
        path: 'C:\\Users\\LEGION\\Desktop\\8-12-2569\\lab-test-fim\\sample-config.txt',
        changeType: 'Modified',
      },
      evidence: [
        {
          id: 'ev-42-1',
          title: 'Wazuh alert 1796707850.1039010 — rule 550 (level 7)',
          detail:
            'Integrity checksum changed on agent anime (001) at 2026-12-08 12:30:50 +07 (05:30:50 UTC). The alert fired in realtime and records the path, size change 199 -> 263 bytes and the modified mtime.',
          reference: 'Wazuh Dashboard > Integrity Monitoring; img/wazuh-alert.png',
        },
        {
          id: 'ev-42-2',
          title: 'File hash and owner metadata from the syscheck event',
          detail:
            'SHA-256 changed from 8047d6f65e5bab30c65a90a93218e55a8b72e72635aca6f8acf570365f4ab484 to 269f39ee5624fcb1c9c6465baabb3f933645bab3f1449a058f4bdfa82131881f. MD5 86048cd9de60f3816faa03857fc04d83; local account animegirls(LEGION); mtime 2026-12-08 05:30:50 UTC.',
          reference: 'Wazuh alerts.json syscheck fields',
        },
        {
          id: 'ev-42-3',
          title: 'Follow-up Wazuh alert 1796712156.1421215 — rule 553 (File deleted)',
          detail:
            'At 2026-12-08 13:42:36 +07 the same path was deleted, carrying the same SHA-256. The paired 550 -> 553 sequence on one lab-only path matches a test followed by cleanup, and no other system path changed.',
          reference: 'Wazuh Dashboard > Integrity Monitoring; img/wazuh-deleted-alert.png',
        },
      ],
      analysisConclusion:
        'The change is an authorized lab test, not an unauthorized modification. Evidence: (1) rule 550 fired in realtime for a file inside the dedicated lab-test-fim folder, with full before/after hashes; (2) the file was modified by the local interactive account animegirls(LEGION), and a second rule 553 alert shows it was deleted during cleanup 72 minutes later. No system file or shared path was involved. FIM alone cannot prove intent, so in a real environment this would still require owner confirmation.',
      containmentProposal:
        'No live containment was applied because the change was authorized and the file was removed. If this had been unauthorized, the plan would be: isolate agent anime from the network, preserve the current file hash, disable the involved account, and open a full DFIR case. Simulated only — do not act on real hosts.',
      restorationMethod:
        'The test file was deleted as part of lab cleanup, so no restoration was required. If the original content were needed, it would be restored from the backup copy taken before the experiment. No system file was modified.',
      verificationMethod:
        'Confirmed no further FIM alerts for the path after the rule 553 deletion, verified agent 001 (anime) remained Active with agent_control, and captured the Wazuh dashboard alert screenshot plus this Incident Card as evidence.',
    },
  },
  {
    id: 'INC-2026-041',
    title: 'Ransomware Lateral SMB Beaconing (FIN-DC02)',
    summary:
      'EDR flagged unsigned PowerShell child process spawning from winword.exe on FIN-WS19 followed by SMB 445 lateral probes toward FIN-DC02 and anomalous DNS lookups.',
    severity: 'Critical',
    stage: 'containment',
    playbook: 'Malware Infection',
    affectedAssets: ['FIN-WS19 (Windows 11)', 'FIN-DC02 (Win Server 2022)', 'VLAN-40 Finance'],
    detectedAt: new Date(Date.now() - 42 * 60 * 1000).toISOString(),
    mttdMinutes: 11,
    mttrMinutes: null,
    status: 'Investigating',
    roles: {
      incidentManager: 'A. Rivera',
      technicalLead: 'K. Chen',
      commsLead: 'S. Nair',
      scribe: 'M. Patel',
      stakeholders: 'VP Finance, CISO, IT Infra Lead',
    },
    completedPlaybookSteps: ['mal-prep-1', 'mal-prep-2', 'mal-det-1', 'mal-det-2', 'mal-det-3', 'mal-con-1'],
    artifactStatuses: {
      'win-proc-running': 'verified',
      'win-proc-tree': 'verified',
      'win-proc-hash': 'collected',
      'win-pers-run': 'collected',
      'win-pers-tasks': 'collected',
      'win-exec-prefetch': 'collecting',
      'win-exec-evtx': 'collected',
      'win-sec-av': 'verified',
      'net-dns-anom': 'collecting',
      'net-rem-lateral': 'verified',
    },
    timeline: [
      {
        id: 'tl-41-1',
        timestamp: new Date(Date.now() - 42 * 60 * 1000).toISOString(),
        author: 'Datadog / EDR',
        role: 'Automated Alert',
        stage: 'detection',
        kind: 'detection',
        note: 'High-confidence behavioral alert: winword.exe -> powershell.exe -enc on FIN-WS19.',
      },
      {
        id: 'tl-41-2',
        timestamp: new Date(Date.now() - 31 * 60 * 1000).toISOString(),
        author: 'A. Rivera',
        role: 'Incident Manager',
        stage: 'detection',
        kind: 'action',
        note: 'Severity classified Critical. War room #inc-041-warroom opened; Malware Infection playbook activated.',
      },
      {
        id: 'tl-41-3',
        timestamp: new Date(Date.now() - 19 * 60 * 1000).toISOString(),
        author: 'K. Chen',
        role: 'Technical Lead',
        stage: 'containment',
        kind: 'containment',
        note: 'FIN-WS19 network-isolated via EDR. Collected parent-child process tree and SHA-256 of payload.',
      },
      {
        id: 'tl-41-4',
        timestamp: new Date(Date.now() - 8 * 60 * 1000).toISOString(),
        author: 'S. Nair',
        role: 'Communications Lead',
        stage: 'containment',
        kind: 'comms',
        note: 'Sent internal Incident Announcement to Engineering & Finance leadership; customer systems unaffected.',
      },
    ],
  },
  {
    id: 'INC-2026-040',
    title: 'OAuth Token Replay via Spear-Phishing Lure',
    summary:
      'Multiple HR staff received invoice-themed spear-phishing links requesting Microsoft 365 OAuth app consent; two anomalous sign-ins observed from unapproved ASN.',
    severity: 'High',
    stage: 'eradication',
    playbook: 'Phishing Attack',
    affectedAssets: ['M365 Tenant (HR Group)', 'SSO-Gateway-01'],
    detectedAt: new Date(Date.now() - 115 * 60 * 1000).toISOString(),
    mttdMinutes: 14,
    mttrMinutes: null,
    status: 'Investigating',
    roles: {
      incidentManager: 'D. Kowalski',
      technicalLead: 'T. Nguyen',
      commsLead: 'S. Nair',
      scribe: 'J. Morales',
      stakeholders: 'HR Director, Identity Team',
    },
    completedPlaybookSteps: ['phi-prep-1', 'phi-det-1', 'phi-det-2', 'phi-det-3', 'phi-con-1', 'phi-con-2', 'phi-con-3', 'phi-era-1'],
    artifactStatuses: {
      'net-web-uri': 'verified',
      'net-web-ti': 'verified',
      'net-rem-sessions': 'collected',
      'win-add-browser': 'collected',
      'win-user-auth': 'verified',
    },
    timeline: [
      {
        id: 'tl-40-1',
        timestamp: new Date(Date.now() - 115 * 60 * 1000).toISOString(),
        author: 'Opsgenie',
        role: 'Identity Alert',
        stage: 'detection',
        kind: 'detection',
        note: 'Anomalous OAuth consent grant "DocSign-Viewer" detected for two HR accounts.',
      },
      {
        id: 'tl-40-2',
        timestamp: new Date(Date.now() - 84 * 60 * 1000).toISOString(),
        author: 'T. Nguyen',
        role: 'Technical Lead',
        stage: 'containment',
        kind: 'containment',
        note: 'Purged 14 lure emails, revoked all refresh tokens, and enforced FIDO2 MFA reset.',
      },
      {
        id: 'tl-40-3',
        timestamp: new Date(Date.now() - 34 * 60 * 1000).toISOString(),
        author: 'T. Nguyen',
        role: 'Technical Lead',
        stage: 'eradication',
        kind: 'action',
        note: 'Removed rogue inbox forwarding rule on hr-payroll@corp and blocked phishing domain at proxy.',
      },
    ],
  },
  {
    id: 'INC-2026-039',
    title: 'DNS TXT Exfiltration Spike on Linux Edge Proxy',
    summary:
      'Prometheus & Zeek telemetry detected sustained high-entropy DNS TXT queries from prod-proxy-04 targeting an unrecognized external resolver.',
    severity: 'High',
    stage: 'detection',
    playbook: 'Data Breach',
    affectedAssets: ['prod-proxy-04 (Ubuntu 24.04)', 'Egress DNS Resolver'],
    detectedAt: new Date(Date.now() - 26 * 60 * 1000).toISOString(),
    mttdMinutes: 9,
    mttrMinutes: null,
    status: 'New',
    roles: {
      incidentManager: 'A. Rivera',
      technicalLead: 'R. Vance',
      commsLead: 'L. Brooks',
      scribe: 'M. Patel',
      stakeholders: 'Platform SRE, Legal Counsel',
    },
    completedPlaybookSteps: ['dat-prep-1', 'dat-det-1'],
    artifactStatuses: {
      'net-dns-anom': 'verified',
      'net-dns-servers': 'verified',
      'net-dns-exfil': 'collecting',
      'lnx-proc-running': 'collected',
      'lnx-net-conn': 'collected',
      'lnx-fs-cron': 'pending',
      'lnx-log-auditd': 'collecting',
    },
    timeline: [
      {
        id: 'tl-39-1',
        timestamp: new Date(Date.now() - 26 * 60 * 1000).toISOString(),
        author: 'Prometheus',
        role: 'Network Telemetry',
        stage: 'detection',
        kind: 'detection',
        note: 'DNS TXT egress rate exceeded 4.2k queries/5m from prod-proxy-04.',
      },
      {
        id: 'tl-39-2',
        timestamp: new Date(Date.now() - 12 * 60 * 1000).toISOString(),
        author: 'R. Vance',
        role: 'Technical Lead',
        stage: 'detection',
        kind: 'action',
        note: 'Capturing Linux ss -tupna, ps auxwwf, and auditd execve traces prior to isolation.',
      },
    ],
  },
  {
    id: 'INC-2026-038',
    title: 'Volumetric UDP Amplification on Gateway-West',
    summary:
      'Upstream scrubbing mitigated a 38 Gbps CLDAP/UDP flood targeting public ingress; gateway routing weights are normalizing under active monitoring.',
    severity: 'Medium',
    stage: 'recovery',
    playbook: 'DDoS Attack',
    affectedAssets: ['Gateway-West-01', 'Public API Edge'],
    detectedAt: new Date(Date.now() - 190 * 60 * 1000).toISOString(),
    mttdMinutes: 7,
    mttrMinutes: 108,
    status: 'Investigating',
    roles: {
      incidentManager: 'D. Kowalski',
      technicalLead: 'H. Sato',
      commsLead: 'L. Brooks',
      scribe: 'J. Morales',
      stakeholders: 'NetOps, Customer Support',
    },
    completedPlaybookSteps: ['ddos-prep-1', 'ddos-det-1', 'ddos-det-2', 'ddos-con-1', 'ddos-con-2', 'ddos-era-1', 'ddos-rec-1'],
    artifactStatuses: {
      'net-traf-ports': 'verified',
      'net-traf-patterns': 'verified',
      'net-traf-routing': 'verified',
      'lnx-net-fw': 'verified',
    },
    timeline: [
      {
        id: 'tl-38-1',
        timestamp: new Date(Date.now() - 190 * 60 * 1000).toISOString(),
        author: 'New Relic',
        role: 'Edge Alert',
        stage: 'detection',
        kind: 'detection',
        note: 'Ingress pps spike on Gateway-West-01 causing 14% API packet loss.',
      },
      {
        id: 'tl-38-2',
        timestamp: new Date(Date.now() - 165 * 60 * 1000).toISOString(),
        author: 'H. Sato',
        role: 'Technical Lead',
        stage: 'containment',
        kind: 'containment',
        note: 'Enabled upstream BGP scrubbing and edge UDP rate-limit ACLs.',
      },
      {
        id: 'tl-38-3',
        timestamp: new Date(Date.now() - 82 * 60 * 1000).toISOString(),
        author: 'H. Sato',
        role: 'Technical Lead',
        stage: 'recovery',
        kind: 'action',
        note: 'Traffic stabilized below baseline thresholds; keeping Statuspage in Monitoring state.',
      },
    ],
  },
];
