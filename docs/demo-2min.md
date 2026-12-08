# สคริปต์สาธิต 2 นาที — Wazuh Alert → Incident Card

ใช้alertจริง: agent `anime` (001), rule `550` + `553`, วันที่ 2026-12-08
path `C:\Users\LEGION\Desktop\8-12-2569\lab-test-fim\sample-config.txt`

---

## ก่อนเริ่ม (ทำล่วงหน้า 5 นาที)

1. เปิด Wazuh dashboard `https://localhost` แล้ว login ล่วงหน้า
   (user `admin` / รหัสของแล็บ) — **อย่าให้รหัสขึ้นจอตอนอัด**
2. เปิดแอป SENTINEL IR (`npm run dev` → ปกติ `http://localhost:5173`)
3. กด **Reset Simulated Data** หนึ่งครั้ง เพื่อให้การ์ด `INC-2026-042`
   โหลดข้อมูลจริงจากโค้ด (localStorage เวอร์ชันใหม่อาจค้างค่าเก่า)
4. ตรวจว่าเลือก `INC-2026-042` แล้วเห็นแท็บ **Wazuh Card** ขึ้น rule 550
5. เปิดภาพสำรองไว้ 1 แท็บ เผื่อ Wazuh ช้า/หลุด:
   - `img/wazuh-alert.png`
   - `img/wazuh-alert-detail.png`
6. ปิด notification ของแอป และซูมเบราว์เซอร์ ~110% ให้ตัวหนังสืออ่านง่าย

---

## ไทม์ไลน์ 0:00 – 2:00

| เวลา | หน้าจอ | สิ่งที่พูด / ชี้ |
|---|---|---|
| 0:00–0:15 | Wazuh **File Integrity Monitoring → Dashboard** | "นี่คือภาพรวม FIM ของ agent `anime` — มีทั้ง modified และ deleted, top user คือ `animegirls(LEGION)`" |
| 0:15–0:35 | **File Integrity Monitoring → Events** | ชี้แถวบนสุด rule **550** (`modified`, `Integrity checksum changed.`) และแถวถัดมา rule **553** (`deleted`, `File deleted.`) ของ agent `anime` บน path เดียวกัน |
| 0:35–1:00 | คลิก **Inspect document details** ของ rule 550 | ชี้ `rule.id = 550`, `rule.level = 7`, `timestamp 12:30:50`, `syscheck.path`, `sha256_before/after`, `uname_after = animegirls(LEGION)` |
| 1:00–1:20 | สลับไปแอป → **Command Queue** → เลือก `INC-2026-042` → แท็บ **Wazuh Card** | "การ์ดนี้แปลง alert เป็น incident card ครบ 6 กลุ่ม" ชี้ ID/status, severity/agent, เวลา/rule, path/change type |
| 1:20–1:40 | แท็บ Wazuh Card (ต่อ) | อ่าน **3 หลักฐาน** สั้น ๆ: (1) alert 550 (2) hash เปลี่ยน + user (3) alert 553 ไฟล์ถูกลบ 72 นาทีถัดมา |
| 1:40–1:55 | ส่วนท้ายการ์ด | อ่าน conclusion: "authorized lab change" + containment/restoration/verification เป็น **แผน/จำลองเท่านั้น** |
| 1:55–2:00 | ปิด | "หลักฐานดิบและภาพทั้งหมดอยู่ในโฟลเดอร์ `evidence/` และ `img/` ของ repo ครับ" |

---

## ประโยคสรุป 3 หลักฐาน (พูดตามได้)

1. **Alert 550** — Wazuh แจ้ง integrity checksum changed ระดับ 7 แบบ realtime
   เมื่อ 2026-12-08 12:30:50 บน agent `anime`
2. **Hash + ผู้ใช้** — SHA-256 เปลี่ยนจาก `8047d6f6…` เป็น `269f39ee…`
   ขนาด 199 → 263 ไบต์ และผู้ใช้ local คือ `animegirls(LEGION)`
3. **Alert 553** — อีก 72 นาทีถัดมา ไฟล์เดิมถูกลบ (File deleted)
   ซึ่งเข้าคู่กับการทดลองแล้ว cleanup

**Conclusion:** เป็น authorized lab change ไม่ใช่การแก้ไฟล์ระบบ
(ไฟล์อยู่ในโฟลเดอร์ `lab-test-fim`, มีการลบตอน cleanup, ไม่มี path อื่นเปลี่ยน)

---

## จุดที่ห้ามพลาด

- **ห้าม** พูดหรือโชว์รหัส Wazuh บนจอ
- **ห้าม** อ้างว่า containment ถูกทำจริง — ต้องพูดว่า "แผน/จำลอง"
- ถ้า Wazuh dashboard โหลดช้า ให้สลับไปใช้ `img/wazuh-alert.png`
  แล้วพูดต่อทันที (ไม่ต้องรอโหลด)
- ถ้าการ์ดในแอปยังเป็นข้อมูลเก่า ให้กด **Reset Simulated Data**
  แล้วเลือก `INC-2026-042` ใหม่

---

## ไฟล์อ้างอิง

| ไฟล์ | ใช้ตอนไหน |
|---|---|
| `img/wazuh-fim-dashboard.png` | ภาพรวม FIM Dashboard (เปิดเรื่อง) |
| `img/wazuh-alert.png` | ตาราง Events (rule 550 + 553) |
| `img/wazuh-alert-detail.png` | รายละเอียด rule 550 |
| `img/wazuh-deleted-alert.png` | รายละเอียด rule 553 |
| `img/wazuh-incident-card.png` | แท็บ Wazuh Card ในแอป |
| `evidence/wazuh-alert-550.json` | หลักฐานดิบ rule 550 |
| `evidence/wazuh-alert-553.json` | หลักฐานดิบ rule 553 |
| `evidence/wazuh-agent-status.txt` | สถานะ agent 001 Active |
