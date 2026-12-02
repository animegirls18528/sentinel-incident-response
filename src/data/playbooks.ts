import type { PlaybookDefinition } from '../types/ir';

/**
 * The upstream Shreenkhala/Incident-Response repository only lists these five
 * playbook names as planned work in its To-Do checklist. The step-by-step
 * procedures below were authored for this demo and mapped onto the upstream
 * six-stage lifecycle; they are not verbatim upstream content.
 */
export const PLAYBOOKS: PlaybookDefinition[] = [
  {
    id: 'Malware Infection',
    overview:
      'Structured response for endpoint malware, ransomware lateral movement, or unauthorized payload execution across Windows or Linux hosts.',
    defaultSeverity: 'Critical',
    targetSla: 'Illustrative · 15m containment',
    primaryArtifacts: ['Windows', 'Linux', 'Network'],
    stages: [
      {
        stage: 'preparation',
        title: 'Preparation',
        steps: [
          { id: 'mal-prep-1', text: 'Verify EDR/AV quarantine policies and golden image availability.' },
          { id: 'mal-prep-2', text: 'Confirm network segmentation VLANs for rapid host isolation.' },
        ],
      },
      {
        stage: 'detection',
        title: 'Detection & Analysis',
        steps: [
          { id: 'mal-det-1', text: 'Capture running processes, parent-child process trees, and SHA-256 hashes.' },
          { id: 'mal-det-2', text: 'Collect Prefetch/Shimcache or Linux memory dump before process termination.' },
          { id: 'mal-det-3', text: 'Identify C2 destinations in DNS, proxy, and netstat/ss connection logs.' },
        ],
      },
      {
        stage: 'containment',
        title: 'Containment',
        steps: [
          { id: 'mal-con-1', text: 'Network-isolate infected endpoints via EDR or switch port shutdown.' },
          { id: 'mal-con-2', text: 'Block observed C2 IPs/domains at perimeter firewall and DNS sinkhole.' },
          { id: 'mal-con-3', text: 'Disable compromised service or user accounts used for SMB/WinRM spread.' },
        ],
      },
      {
        stage: 'eradication',
        title: 'Eradication',
        steps: [
          { id: 'mal-era-1', text: 'Remove malicious binaries, Run keys, Scheduled Tasks, or cron persistence.' },
          { id: 'mal-era-2', text: 'Complete Root Cause Analysis (initial vector & privilege escalation path).' },
        ],
      },
      {
        stage: 'recovery',
        title: 'Recovery',
        steps: [
          { id: 'mal-rec-1', text: 'Re-image severely compromised hosts from trusted golden images.' },
          { id: 'mal-rec-2', text: 'Validate file integrity hashes and monitor telemetry for 72h recurrence.' },
        ],
      },
      {
        stage: 'review',
        title: 'Post-Incident Review',
        steps: [
          { id: 'mal-rev-1', text: 'Publish timeline, IOC list, and updated EDR behavioral signatures.' },
        ],
      },
    ],
  },
  {
    id: 'Phishing Attack',
    overview:
      'Rapid triage and credential containment for targeted spear-phishing, OAuth consent abuse, or malicious attachment campaigns.',
    defaultSeverity: 'High',
    targetSla: 'Illustrative · 30m containment',
    primaryArtifacts: ['Network', 'Windows'],
    stages: [
      {
        stage: 'preparation',
        title: 'Preparation',
        steps: [
          { id: 'phi-prep-1', text: 'Confirm mail gateway purge permissions and IdP session revocation runbooks.' },
        ],
      },
      {
        stage: 'detection',
        title: 'Detection & Analysis',
        steps: [
          { id: 'phi-det-1', text: 'Inspect email headers (SPF/DKIM/DMARC), sender domain, and reply-to routing.' },
          { id: 'phi-det-2', text: 'Query proxy URIs and browser history/downloads for click-through scope.' },
          { id: 'phi-det-3', text: 'Audit IdP sign-in logs for impossible travel or anomalous OAuth grants.' },
        ],
      },
      {
        stage: 'containment',
        title: 'Containment',
        steps: [
          { id: 'phi-con-1', text: 'Purge matching lure messages across all organizational mailboxes.' },
          { id: 'phi-con-2', text: 'Revoke active SSO/OAuth refresh tokens and force MFA password reset.' },
          { id: 'phi-con-3', text: 'Block phishing URLs and sender infrastructure at secure web gateway.' },
        ],
      },
      {
        stage: 'eradication',
        title: 'Eradication',
        steps: [
          { id: 'phi-era-1', text: 'Remove unauthorized inbox forwarding rules and rogue OAuth app consents.' },
          { id: 'phi-era-2', text: 'Inspect clicked endpoints for staged payloads or LNK/browser drops.' },
        ],
      },
      {
        stage: 'recovery',
        title: 'Recovery',
        steps: [
          { id: 'phi-rec-1', text: 'Restore user mailbox access after verified MFA re-enrollment.' },
        ],
      },
      {
        stage: 'review',
        title: 'Post-Incident Review',
        steps: [
          { id: 'phi-rev-1', text: 'Brief targeted department and add campaign indicators to mail filters.' },
        ],
      },
    ],
  },
  {
    id: 'Data Breach',
    overview:
      'High-sensitivity investigation for suspected unauthorized data access, staging, or external exfiltration across databases and cloud storage.',
    defaultSeverity: 'Critical',
    targetSla: 'Illustrative · 15m containment',
    primaryArtifacts: ['Network', 'Linux', 'Windows'],
    stages: [
      {
        stage: 'preparation',
        title: 'Preparation',
        steps: [
          { id: 'dat-prep-1', text: 'Verify legal, privacy, and executive escalation contacts for breach reporting.' },
        ],
      },
      {
        stage: 'detection',
        title: 'Detection & Analysis',
        steps: [
          { id: 'dat-det-1', text: 'Quantify anomalous outbound byte counts, DNS TXT exfiltration, or FTP/HTTP uploads.' },
          { id: 'dat-det-2', text: 'Check database audit logs, Recycle Bin staging, and compressed archive creation.' },
        ],
      },
      {
        stage: 'containment',
        title: 'Containment',
        steps: [
          { id: 'dat-con-1', text: 'Revoke compromised API keys, IAM roles, and external egress routes.' },
          { id: 'dat-con-2', text: 'Preserve forensic snapshots and volatile memory before altering hosts.' },
        ],
      },
      {
        stage: 'eradication',
        title: 'Eradication',
        steps: [
          { id: 'dat-era-1', text: 'Close exposed storage buckets, patch SQLi/auth bypass, and rotate all secrets.' },
        ],
      },
      {
        stage: 'recovery',
        title: 'Recovery',
        steps: [
          { id: 'dat-rec-1', text: 'Re-enable validated data services under heightened DLP monitoring.' },
        ],
      },
      {
        stage: 'review',
        title: 'Post-Incident Review',
        steps: [
          { id: 'dat-rev-1', text: 'Deliver legal scope assessment, Customer Notification, and RCA dossier.' },
        ],
      },
    ],
  },
  {
    id: 'DDoS Attack',
    overview:
      'Availability protection playbook for volumetric, protocol, or application-layer denial-of-service floods.',
    defaultSeverity: 'High',
    targetSla: 'Illustrative · 15m mitigation',
    primaryArtifacts: ['Network', 'Linux'],
    stages: [
      {
        stage: 'preparation',
        title: 'Preparation',
        steps: [
          { id: 'ddos-prep-1', text: 'Ensure upstream scrubbing provider contacts and BGP blackhole procedures are ready.' },
        ],
      },
      {
        stage: 'detection',
        title: 'Detection & Analysis',
        steps: [
          { id: 'ddos-det-1', text: 'Classify attack vector (UDP amplification, SYN flood, or HTTP L7 burst).' },
          { id: 'ddos-det-2', text: 'Examine NetFlow, routing tables, and proxy User-Agent/URI distributions.' },
        ],
      },
      {
        stage: 'containment',
        title: 'Containment',
        steps: [
          { id: 'ddos-con-1', text: 'Activate WAF rate-limiting, geo-filtering, or upstream traffic scrubbing.' },
          { id: 'ddos-con-2', text: 'Apply edge ACLs for abusive source ASN/port patterns.' },
        ],
      },
      {
        stage: 'eradication',
        title: 'Eradication',
        steps: [
          { id: 'ddos-era-1', text: 'Confirm attack traffic drop and verify no secondary intrusion masked by flood.' },
        ],
      },
      {
        stage: 'recovery',
        title: 'Recovery',
        steps: [
          { id: 'ddos-rec-1', text: 'Gradually restore normal routing weights and verify latency SLAs.' },
        ],
      },
      {
        stage: 'review',
        title: 'Post-Incident Review',
        steps: [
          { id: 'ddos-rev-1', text: 'Review CDN/edge capacity headroom and update Statuspage comms templates.' },
        ],
      },
    ],
  },
  {
    id: 'Insider Threat',
    overview:
      'Discreet evidence-preserving response for unauthorized privilege use, policy evasion, or malicious insider activity.',
    defaultSeverity: 'High',
    targetSla: 'Illustrative · 30m containment',
    primaryArtifacts: ['Windows', 'Linux', 'Network'],
    stages: [
      {
        stage: 'preparation',
        title: 'Preparation',
        steps: [
          { id: 'ins-prep-1', text: 'Establish strict need-to-know war room with HR and Legal stakeholders.' },
        ],
      },
      {
        stage: 'detection',
        title: 'Detection & Analysis',
        steps: [
          { id: 'ins-det-1', text: 'Review unusual authentications, MountedDevices USB traces, and SUID/sudo trails.' },
          { id: 'ins-det-2', text: 'Inspect browser uploads, Recycle Bin deletions, and VPN off-hours access.' },
        ],
      },
      {
        stage: 'containment',
        title: 'Containment',
        steps: [
          { id: 'ins-con-1', text: 'Coordinate synchronized IAM, VPN, and physical badge revocation.' },
          { id: 'ins-con-2', text: 'Lock workstation and capture disk/memory chain-of-custody images.' },
        ],
      },
      {
        stage: 'eradication',
        title: 'Eradication',
        steps: [
          { id: 'ins-era-1', text: 'Audit and remove backdoor SSH keys, cron jobs, or secondary admin accounts.' },
        ],
      },
      {
        stage: 'recovery',
        title: 'Recovery',
        steps: [
          { id: 'ins-rec-1', text: 'Rotate shared secrets and reassign repository/infrastructure ownership.' },
        ],
      },
      {
        stage: 'review',
        title: 'Post-Incident Review',
        steps: [
          { id: 'ins-rev-1', text: 'Deliver chain-of-custody evidence report and tighten least-privilege controls.' },
        ],
      },
    ],
  },
];
