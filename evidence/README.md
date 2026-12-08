# Wazuh Evidence — INC-2026-042

Primary evidence exported from the **local Wazuh 4.9.2 manager** that runs on
this machine (Docker `single-node-wazuh.manager-1`). Nothing here is synthetic.

| File | What it is |
|---|---|
| `wazuh-alert-550.json` | Raw alert line, rule 550 "Integrity checksum changed", alert ID `1796707850.1039010` |
| `wazuh-alert-553.json` | Raw alert line, rule 553 "File deleted", alert ID `1796712156.1421215` |
| `wazuh-agent-status.txt` | Output of `/var/ossec/bin/agent_control -l` showing agent 001 `anime` Active |

Captured: **2026-12-08** from the manager container alert log
`/var/ossec/logs/alerts/alerts.json`. No passwords, keys or private data are
included.

## How they were captured

```powershell
docker exec single-node-wazuh.manager-1 \
  sh -c "grep -e syscheck_integrity_changed /var/ossec/logs/alerts/alerts.json"

docker exec single-node-wazuh.manager-1 \
  sh -c "grep -e syscheck_deleted /var/ossec/logs/alerts/alerts.json"

docker exec single-node-wazuh.manager-1 /var/ossec/bin/agent_control -l
```

The matching entries were saved as the JSON files above.

## Dashboard screenshots (captured 2026-12-08)

Taken from the local Wazuh dashboard (`https://localhost`, self-signed TLS) at
**File Integrity Monitoring → Events**, last 24 hours:

| File | What it shows |
|---|---|
| `img/wazuh-fim-dashboard.png` | FIM **Dashboard** tab — alerts by action, top agent `anime`, rule distribution (550/553), top user `animegirls(LEGION)` |
| `img/wazuh-alert.png` | Events table with rule `550` (modified) and rule `553` (deleted) for agent `anime` on the same lab path |
| `img/wazuh-alert-detail.png` | Document details for rule `550` / alert `1796707850.1039010` (full log, hashes, user, diff) |
| `img/wazuh-deleted-alert.png` | Document details for rule `553` / alert `1796712156.1421215` |

To reproduce: open `https://localhost`, accept the certificate, log in, go to
**Integrity Monitoring → Events**, keep the `syscheck` group filter, and select
the rows for agent `anime`.

> These screenshots contain only lab test data (agent, path, hashes). No
> passwords, keys or unrelated personal data are shown.
