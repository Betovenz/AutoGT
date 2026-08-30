# AutoGT Pro — Official UI V4 Review Pack

สถานะ: Visual prototype สำหรับอนุมัติแบบก่อนเชื่อมระบบ production

## แนวทางที่ใช้

- IBM Carbon: dense data tables, toolbars, batch actions และ workflow status
- Microsoft Fluent: desktop navigation, hierarchy, restrained surfaces และ semantic color
- Apple HIG: simplicity, consistency, clear feedback และ recoverable actions
- Atlassian: plain language, predictable patterns และ accessible states

## สิ่งที่เปลี่ยนจาก V3

- เพิ่ม Official design-token layer แยกจาก base styles
- เปลี่ยน UI glyph/emoji เป็น inline SVG icon system
- ลด gradient, shadow และการใช้สีม่วงเกินจำเป็น
- ใช้สีของแต่ละ Mode เป็น accent ขนาดเล็ก ไม่ใช้คลุมพื้นที่ใหญ่
- ทำ Sidebar ย่อ/ขยายได้จริงใน prototype
- เพิ่ม skip link, keyboard focus ring, `aria-current` และชื่อสำหรับ icon-only buttons
- ปรับ Table, selected rows, badges และ semantic status ให้สม่ำเสมอ
- เพิ่มเวลาที่ระบบอัปเดตล่าสุดใน top bar

## Verification

- 40/40 routes render ผ่าน
- 0 horizontal-overflow failures
- 0 missing button action contracts
- 0 unlabeled icon-only buttons
- 0 console errors/warnings
- Sidebar collapse/expand ผ่านที่ 72 px / 232 px

## Screenshot groups

- `contact-01-global.png`
- `contact-02-tiktok.png`
- `contact-03-shopee.png`
- `contact-04-story.png`
- `contact-05-adb.png`
- `contact-06-settings-a.png`
- `contact-07-settings-b.png`

ไฟล์ภาพแยก `01-dashboard.png` ถึง `40-settings-license.png` เป็นภาพ viewport 1280 × 720 px

> V4 ยังไม่เชื่อม API, database, background worker, ADB command, Google Flow/Grok หรือ media FX จริง
