# Week 6 — Wazuh Alert → Incident Card

เอกสารนี้ใช้ประกอบการส่งงานเดี่ยว สัปดาห์ที่ 6 รายวิชา 4232503
"จาก Wazuh Alert สู่ Incident Card ใน SOC Dashboard"

> **สถานะปัจจุบัน:** การ์ด `INC-2026-042` ถูกเติมด้วย **alert จริง** จาก Wazuh
> 4.9.2 บนเครื่องนี้ (agent `anime`, rule 550 + 553, 2026-12-08) แล้ว
> หลักฐานดิบอยู่ในโฟลเดอร์ [`evidence/`](../evidence/README.md)
> และภาพหน้าจอ dashboard อยู่ใน `img/wazuh-alert*.png` (ดูข้อ 5)

---

## 1. ฟิลด์ขั้นต่ำ 6 กลุ่ม อยู่ตรงไหนในแอป

| ฟิลด์ตามโจทย์ | ฟิลด์ในโค้ด | แสดงที่ |
|---|---|---|
| Incident ID + สถานะ | `Incident.id`, `Incident.status` (`New/Investigating/Resolved`) | `CommandWorkbench.tsx` แท็บ **Wazuh Card** |
| ความรุนแรง + เครื่อง/Agent | `Incident.severity`, `wazuh.alert.agentName` | การ์ด + `SeverityBadge` |
| เวลา + แหล่งแจ้งเตือน | `wazuh.alert.occurredAt`, `.ruleId`, `.ruleName`, `.ruleDescription` | การ์ด |
| ไฟล์/พาธ + ลักษณะการเปลี่ยนแปลง | `wazuh.fileChange.path`, `.changeType` | การ์ด |
| หลักฐาน ≥ 2 ข้อ + ข้อสรุป | `wazuh.evidence[]`, `wazuh.analysisConclusion` | การ์ด |
| การตอบสนอง/กู้คืน | `wazuh.containmentProposal`, `.restorationMethod`, `.verificationMethod` | การ์ด |

---

## 2. ขั้นตอนเก็บหลักฐานจริง (ตามโจทย์ปฏิบัติ 5 ข้อ)

1. **ตรวจสถานะ Wazuh และ Agent**
   - เปิด Wazuh Dashboard → Agents → ยืนยันชื่อเครื่องทดลองและสถานะ **Active**
   - บันทึกชื่อ Agent / hostname / OS
2. **สร้างการเปลี่ยนแปลงกับไฟล์ทดลองที่กำหนด**
   - สร้างหรือแก้ไฟล์เฉพาะในโฟลเดอร์ทดลองที่ได้รับอนุญาต เช่น `C:\Lab\week6\testfile.txt`
   - **ห้ามแตะไฟล์ระบบหรือไฟล์งานจริง**
3. **หา alert ที่เกี่ยวข้องใน Wazuh**
   - เปิด Integrity Monitoring (FIM) หรือ Security Events
   - บันทึก: เวลาเกิดเหตุ, ชื่อ Agent, rule ID, พาธไฟล์, รายละเอียด alert
   - ถ่ายภาพหน้าจอ alert เก็บเป็น `img/wazuh-alert.png`
4. **วิเคราะห์ด้วยตนเอง (อ้างหลักฐาน ≥ 2 ข้อ)**
   - เช่น rule ID/ระดับความรุนแรง, เวลาที่ตรงกับช่วงทดลอง, path ที่ถูก monitor,
     ขนาด/แฮชไฟล์, สถานะ Agent, ผู้ใช้ที่เกี่ยวข้อง (ถ้ามี)
   - สรุปว่า "ควรตอบสนอง / ได้รับอนุญาต / ข้อมูลไม่พอ" พร้อมเหตุผล
5. **เพิ่ม Incident Card ลง dashboard และสาธิต**
   - กด **Declare Incident** → กรอกส่วน **Wazuh alert details**
   - เปิดแท็บ **Wazuh Card** ของเคสที่สร้าง แล้วถ่ายภาพหน้าจอเก็บเป็น
     `img/incident-card-dashboard.png`

---

## 3. วิธีกรอกการ์ดจริงในแอป

1. `npm install` แล้ว `npm run dev`
2. กด **Declare Incident** (มุมขวาบน)
3. กรอกข้อมูลพื้นฐาน (ชื่อเคส, severity, playbook, assets, roles)
4. เปิดส่วน **Wazuh alert details (optional — Week 6 Incident Card)**
   แล้วกรอก:
   - Wazuh rule ID
   - Agent / machine name
   - Alert / rule name
   - Occurred at (เวลาที่ alert เกิด)
   - Change type (Created / Modified / Deleted / Permission changed)
   - Affected file / path
   - Alert detail
   - Evidence 1 และ Evidence 2
   - Analysis conclusion
   - Containment proposal / Restoration method / Verification method
5. กด **Open Incident Ticket** แล้วเลือกแท็บ **Wazuh Card**
6. ตรวจว่าข้อมูลครบทั้ง 6 กลุ่มก่อนถ่ายภาพ

ข้อมูลถูกเก็บใน `localStorage` (คีย์ `sentinel-ir.incidents.v2`)
กด **Reset Simulated Data** เพื่อกลับไปใช้ข้อมูลตัวอย่าง

---

## 4. ข้อมูลจริงที่ใช้ในการ์ด

| Field | ค่าจริง |
|---|---|
| Incident ID (ในแอป) | `INC-2026-042` |
| Status | Resolved |
| Severity | Medium (Wazuh rule level 7) |
| Agent / hostname | `anime` (agent ID `001`, IP 127.0.0.1) |
| OS ของเครื่องทดลอง | Windows (agent state = connected, v4.9.2) |
| Rule ID | `550` (ตามด้วย `553`) |
| Rule / alert name | Integrity checksum changed. / File deleted. |
| Occurred at | 2026-12-08 12:30:50 +07 (05:30:50 UTC) |
| Affected path | `C:\Users\LEGION\Desktop\8-12-2569\lab-test-fim\sample-config.txt` |
| Change type | Modified |
| Evidence 1 | Alert `1796707850.1039010` rule 550 level 7 realtime |
| Evidence 2 | SHA-256 8047d6f6… → 269f39ee…, size 199 → 263, user `animegirls(LEGION)` |
| Evidence 3 | Alert `1796712156.1421215` rule 553 same path deleted 72 นาทีถัดมา |
| Analysis conclusion | Authorized lab test (ไฟล์ทดลองในโฟลเดอร์ lab, มี cleanup) |
| Containment proposal | ไม่มี live containment; บันทึกเป็นแผนจำลอง |
| Restoration method | ไฟล์ทดลองถูกลบตอน cleanup แล้ว; คืนจาก backup ถ้าจำเป็น |
| Verification method | ไม่มี alert ใหม่ของ path นี้ + agent 001 ยัง Active |

---

## 5. หลักฐานที่มีอยู่ (ครบแล้ว)

**หลักฐานดิบจาก Wazuh:**

| ไฟล์ | เนื้อหา |
|---|---|
| `evidence/wazuh-alert-550.json` | alert จริง rule 550 (alert ID `1796707850.1039010`) |
| `evidence/wazuh-alert-553.json` | alert จริง rule 553 (alert ID `1796712156.1421215`) |
| `evidence/wazuh-agent-status.txt` | ผล `agent_control -l` แสดง agent 001 `anime` = Active |

**ภาพหน้าจอจาก Wazuh dashboard (ถ่ายเมื่อ 2026-12-08):**

| ไฟล์ | เนื้อหา |
|---|---|
| `img/wazuh-fim-dashboard.png` | แท็บ Dashboard ของ FIM — กราฟ alerts by action, agent `anime`, rule 550/553, top user `animegirls(LEGION)` |
| `img/wazuh-alert.png` | ตาราง Events แสดง rule `550` (modified) และ `553` (deleted) ของ agent `anime` บน path เดียวกัน |
| `img/wazuh-alert-detail.png` | Document details ของ rule 550 — full log, hash ก่อน/หลัง, ผู้ใช้, diff |
| `img/wazuh-deleted-alert.png` | Document details ของ rule 553 (ไฟล์ถูกลบ) |
| `img/wazuh-incident-card.png` | ภาพแท็บ Wazuh Card ที่ใส่ข้อมูลจริงแล้ว |
| `img/incident-card-dashboard.png` | ภาพ dashboard รวม |

> ถ้าต้องถ่ายซ้ำ: เปิด `https://localhost` → ยอมรับ certificate → login →
> **Integrity Monitoring → Events** → เลือก row ของ agent `anime`
>
> `img/sentinel-ir-dashboard.png` เป็นภาพรวม dashboard ไม่ใช่ภาพหลักฐาน alert

---

## 6. บทวิเคราะห์จริง (สอดคล้องกับการ์ด)

- **สิ่งที่พบ:** Wazuh แจ้ง rule `550` (Integrity checksum changed, level 7) เมื่อ
  2026-12-08 12:30:50 +07 บน agent `anime` (001) ว่าไฟล์
  `C:\Users\LEGION\Desktop\8-12-2569\lab-test-fim\sample-config.txt` ถูกแก้ไข
  แบบ realtime และตามด้วย rule `553` (File deleted) เมื่อ 13:42:36 +07
- **หลักฐาน 1:** alert `1796707850.1039010` — rule 550, level 7, realtime,
  ไฟล์อยู่ในโฟลเดอร์ lab-test-fim
- **หลักฐาน 2:** ค่าแฮชเปลี่ยนจาก `8047d6f6…` เป็น `269f39ee…`, ขนาด 199 → 263
  ไบต์ และผู้ใช้ local `animegirls(LEGION)` (จาก `evidence/wazuh-alert-550.json`)
- **หลักฐาน 3:** alert `1796712156.1421215` — ไฟล์เดิมถูกลบภายหลัง 72 นาที
  (จาก `evidence/wazuh-alert-553.json`)
- **การตีความ:** เป็น **authorized change** ของการทดลอง: path อยู่ในโฟลเดอร์แล็บ,
  มีการแก้แล้วลบระหว่าง cleanup, ไม่มี path ระบบอื่นเปลี่ยน พร้อมหลักฐาน 3 ข้อ
- **ข้อจำกัด:** FIM ยืนยันการเปลี่ยนแปลงและบริบทบัญชีได้ แต่ไม่ได้ยืนยันเจตนา
  ในสภาพจริงจึงต้องยืนยันกับเจ้าของไฟล์/ผู้ดูแลระบบ
- **Containment (แผน/จำลองเท่านั้น):** ไม่มี live containment เพราะเป็นการทดลอง;
  แผนจริงคือ isolate agent, เก็บ hash, ระงับบัญชีที่เกี่ยวข้อง
- **Restoration:** ไฟล์ทดลองถูกลบตอน cleanup แล้ว; ถ้าต้องคืนให้ใช้ backup ก่อนทดลอง
- **Verification:** ตรวจว่าไม่มี alert ใหม่ของ path นี้, agent 001 ยัง Active
  (`evidence/wazuh-agent-status.txt`) และถ่ายภาพ dashboard ประกอบ

### ข้อมูลเข้าสู่ dashboard อย่างไร

แอปนี้เป็น client-side demo ไม่ได้เรียก Wazuh API แบบเรียลไทม์ (ติด CORS และ
self-signed TLS) ข้อมูลจริงถูก **ดึงจาก Wazuh manager log → ตรวจสอบ → กรอกลง
Incident Card** โดยเก็บหลักฐานดิบไว้ใน `evidence/` เพื่อให้ตรวจย้อนกลับได้
วิธีนี้ตรงกับโจทย์ที่เน้น "บันทึก alert และวิเคราะห์เอง" มากกว่าการเชื่อม SIEM สด

---

## 7. ขอบเขตความปลอดภัย

- ทดลองเฉพาะเครื่องและไฟล์ที่ได้รับอนุญาต
- ห้ามใช้มัลแวร์ และห้ามแก้ไฟล์ระบบ/ไฟล์งานจริง
- ห้ามตัดเครือข่ายหรือปิดบัญชีจริง — ให้บันทึกเป็น **แผนหรือการจำลอง** เท่านั้น
- อย่าใส่รหัสผ่านหรือ private key ลงในรายงาน/ภาพหน้าจอ

---

## 8. Checklist ก่อนส่ง

- [ ] ลิงก์ GitHub repository + commit ของงานสัปดาห์นี้
- [ ] ภาพ alert จาก Wazuh (หรือหลักฐานที่ได้รับอนุญาต) พร้อมระบุแหล่งที่มา
- [ ] ภาพ dashboard ที่แสดง Incident Card และเปิดใช้งานได้
- [ ] สรุปการวิเคราะห์และแนวทางตอบสนอง (เอกสารนี้ + การ์ดในแอป)
- [ ] ข้อมูลจริงครบ 6 กลุ่มในตารางข้อ 1
- [ ] เตรียมสาธิต/อธิบายประมาณ 2 นาที

### เกณฑ์ 20 คะแนน (อ้างอิงโจทย์)

| ด้าน | คะแนน | สิ่งที่ต้องแสดง |
|---|---|---|
| ความพร้อมและการตรวจระบบ | 2 | หลักฐานตรวจ Agent/บันทึกปัญหา |
| หลักฐานจาก Wazuh | 5 | เวลา เครื่อง ไฟล์ rule ID + ภาพ |
| การวิเคราะห์เหตุการณ์ | 5 | ข้อสรุปมีเหตุผล อ้างหลักฐาน ≥ 2 |
| Incident Card และ dashboard | 5 | ฟิลด์ครบ แสดงถูก เปิดใช้งานได้ |
| การอธิบายผลงานรายบุคคล | 3 | อธิบายการแก้ไขและตอบคำถามได้ |
