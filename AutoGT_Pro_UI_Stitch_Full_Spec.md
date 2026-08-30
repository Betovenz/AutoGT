# AutoGT Pro - Full UI and Function Specification for Google Stitch

เอกสารนี้เป็น Source of Truth สำหรับออกแบบ UI ใหม่ของ AutoGT Pro โดย Google Stitch ต้องคงฟังก์ชันเดิมทุกจุดไว้ครบ ห้ามตัดปุ่ม สถานะ popup modal หรือ workflow ใดออกเพียงเพราะเปลี่ยนหน้าตา

## 1. เป้าหมาย

- ออกแบบเป็น Desktop automation application ที่ใช้งานซ้ำทุกวัน ไม่ใช่ landing page
- ใช้โครงสร้างและฟังก์ชันจากโปรเจกต์ AutoGT Pro ปัจจุบัน
- เปลี่ยนได้เฉพาะการจัดวาง visual hierarchy spacing typography และ component styling
- รักษา route, action, data state, modal, queue และ API hook เดิมทั้งหมด
- ทุกข้อความภาษาไทยและไฟล์ต้องเป็น UTF-8
- ไม่ใช้ login page และไม่แสดง UI ที่เกี่ยวกับ login เดิม
- Story ถูกซ่อนไว้ก่อน ห้ามแสดงในเมนูหรือสร้างหน้า Story จนกว่าจะมีคำสั่งใหม่

## 2. กฎที่ห้ามเปลี่ยน

1. เมนูหลักด้านบนมีเพียง `TikTok Shop`, `Shopee Shop`, `ADB Connect`
2. เมนูหลักด้านบนกับเมนู Unit ด้านซ้ายเป็นคนละ logic
3. TikTok ส่งข้อมูลเข้าคิว TikTok เท่านั้น และ Shopee ส่งข้อมูลเข้าคิว Shopee เท่านั้น
4. Channel แสดงเฉพาะโหมด TikTok
5. Shopee ไม่มีหน้า Post(Web)
6. ADB มีเมนู Unit เพียง `เชื่อม ADB`
7. ห้ามเพิ่ม marketing hero, feature advertisement หรือคำอธิบายวิธีใช้งานที่กินพื้นที่
8. ห้ามใช้ card ซ้อน card โดยไม่จำเป็น
9. ทุกปุ่มที่มีอยู่ต้องยังเรียก action เดิมได้
10. หน้า placeholder ต้องเว้นพื้นที่เนื้อหาไว้ ไม่สร้างปุ่มหลอกหรือข้อมูลตัวอย่าง

## 3. Visual Direction

### 3.1 บุคลิก

- Professional operations console
- สว่าง สะอาด กระชับ เหมาะกับงาน automation จำนวนมาก
- เน้นอ่านสถานะ เปรียบเทียบข้อมูล และทำงานซ้ำได้เร็ว
- ใช้เส้นกรอบบางและพื้นที่ว่างที่สมดุล ไม่ใช้เงาหนัก

### 3.2 สี

| Token | การใช้งาน |
|---|---|
| White / Off-white | พื้นหลังหลักและ content surface |
| Soft blue-gray | พื้นหลัง workspace เพื่อแยกจาก panel |
| Near black | ปุ่มคำสั่งหลักและข้อความสำคัญ |
| Gold / mustard | สีแบรนด์ active tab focus และ CTA รอง |
| Green | connected, usable, success, online, complete |
| Red | failed, expired, offline, destructive action |
| Amber | waiting, warning, queued, partial result |
| Neutral gray | disabled, secondary metadata, borders |

ข้อกำหนด: ห้ามใช้ gradient ห้ามใช้พื้นหลังม่วง ห้ามทำ UI เป็นโทนทองหรือสีน้ำตาลทั้งหน้า สีทองต้องเป็น accent เท่านั้น

### 3.3 Typography

- Heading และ UI: `Prompt`
- ภาษาไทยและ body: `Noto Sans Thai`
- Job ID, Product ID, Serial, URL, log และ technical metadata: `JetBrains Mono`
- ห้ามลด letter-spacing ติดลบ
- ชื่อสินค้ายาวต้องใช้ 1-2 บรรทัดพร้อม ellipsis และ tooltip ไม่ยืด card

### 3.4 Component Rules

- Radius สูงสุด 8px
- Icon ใช้ Material Symbols หรือ icon library เดียวกันทั้งระบบ
- Icon-only button ต้องมี tooltip และ aria-label
- ปุ่ม destructive ใช้ outline สีแดงก่อน ยกเว้น modal ยืนยันขั้นสุดท้าย
- Switch ใช้กับค่าเปิด/ปิดเท่านั้น
- Segmented control ใช้กับโหมดที่เลือกได้ค่าเดียว
- Select ใช้กับ option list
- Modal ต้องมี title, close button, backdrop click และ Escape key
- Loading ต้องไม่ทำให้ layout กระโดด
- ตารางและ queue ต้องมีความสูงคงที่พร้อม scroll ภายใน

## 4. Application Shell

### 4.1 Top Bar

ลำดับจากซ้ายไปขวา:

1. Brand `AutoGT Pro`
2. Main navigation 3 เมนู
3. Main Extension status pill
4. Serial input
5. Serial status `Inactive` หรือ `Active`
6. ปุ่ม `Active`
7. Notifications icon
8. Settings icon
9. Avatar `A`

Main Extension status:

- Offline: จุดแดงหรือเทา พร้อม `Extension offline`
- Connected: จุดเขียว พร้อม `Connected` และชื่อ Chrome profile ที่ติดตั้ง Main Extension
- Version เก่า: `Reload extension vX`
- สถานะในโปรแกรมอ้างอิง Main Extension เท่านั้น ไม่อ้างอิง TikTok Sub Extension

Serial activation:

- ช่องกรอก serial
- สถานะ Inactive/Active
- ปุ่ม Active สำหรับส่ง serial ไป activation server
- ตอนนี้เป็น UI contract ที่รอ backend activation ห้ามแสดงว่า Active เองโดยไม่มี server response

### 4.2 Left Sidebar

โครงสร้างคงที่:

- Brand ของ Unit ปัจจุบัน
- Unit navigation ตาม platform
- flexible spacer
- Logs
- Downloads
- Channel เฉพาะ TikTok
- Settings

### 4.3 Workspace Header

- Top tab แสดง Main navigation 3 เมนูเหมือนกันทุกหน้า
- Active tab แสดง underline สีทอง
- ด้านขวาแสดง Extension, Serial activation, notification และ avatar เหมือน Application Shell

## 5. Route Map

| Route | Platform | ชื่อหน้า | สถานะ |
|---|---|---|---|
| `#home` | Global | Select Sales Channel | ใช้งาน |
| `#tiktok-shop` | TikTok | ดึงสินค้า Showcase | ใช้งาน |
| `#tiktok-flow-video` | TikTok | สร้างวิดีโอ Flow | ใช้งาน |
| `#tiktok-grok-video` | TikTok | สร้างวิดีโอ Grok | ใช้งาน |
| `#tiktok-remix-review` | TikTok | Remix วิดีโอรีวิว | Placeholder |
| `#tiktok-post-web` | TikTok | Post TikTok(Web) | ใช้งาน |
| `#tiktok-post-mobile` | TikTok | Post TikTok(มือถือ) | ใช้งาน |
| `#channel` | TikTok | Channel | ใช้งาน |
| `#shopee-shop` | Shopee | ดึงสินค้า Shopee | ใช้งาน |
| `#shopee-product-search` | Shopee | หาสินค้า | ใช้งาน |
| `#shopee-flow-video` | Shopee | สร้างวิดีโอ Flow | ใช้งาน |
| `#shopee-grok-video` | Shopee | สร้างวิดีโอ Grok | ใช้งาน |
| `#shopee-remix-review` | Shopee | Remix วิดีโอรีวิว | Placeholder |
| `#shopee-post-mobile` | Shopee | Post Shopee(มือถือ) | ใช้งาน |
| `#adb-connect` | ADB | Managed Devices | ใช้งาน |
| `#downloads` | Global | Downloads | Placeholder |
| `#settings` | Global | Settings | Placeholder |

## 6. Home - Select Sales Channel

หน้าแรกเป็น mode selector ไม่ใช่ marketing page

### Layout

- Eyebrow `AutoGT Pro Dashboard`
- H1 `Select Sales Channel`
- Supporting text สั้น 1 บรรทัด
- Mode cards 3 ใบในแถวเดียวบน desktop

### Mode Cards

| Card | ข้อมูล | Action |
|---|---|---|
| TikTok | TikTok icon, AI Video, Auto-Post | เข้า `#tiktok-shop` |
| Shopee | Shopee storefront icon, Extraction, Bulk Manage | เข้า `#shopee-shop` |
| ADB | Device icon, Device Farm, Scripts | เข้า `#adb-connect` |

ทั้ง card และปุ่ม `เข้าใช้งาน` กดเข้า mode ได้

## 7. TikTok Unit Navigation

1. ดึงสินค้าShowcase
2. สร้างวิดีโอ Flow
3. สร้างวิดีโอ Grok
4. Remixวิดีโอรีวิว
5. Post TikTok(Web)
6. Post TikTok(มือถือ)

Bottom actions: Logs, Downloads, Channel, Settings

## 8. Shopee Unit Navigation

1. ดึงสินค้าShopee
2. หาสินค้า
3. สร้างวิดีโอ Flow
4. สร้างวิดีโอ Grok
5. Remixวิดีโอรีวิว
6. Post Shopee(มือถือ)

Bottom actions: Logs, Downloads, Settings

## 9. TikTok - ดึงสินค้า Showcase

### 9.1 Header

- Eyebrow `TikTokCart Showcase Flow`
- Title `ดึงสินค้า Showcase`
- Description: ดึงผ่าน cookie/token ที่บันทึกใน Channel
- Selected counter มุมขวา

### 9.2 Input Column

1. `Product URLs` textarea รองรับหลายบรรทัด comma, TikTok URL, short URL และ Product ID
2. Account selector จากหน้า Channel
3. Selected account mini card: avatar, `@uniqueId`, nickname, Chrome profile, follower count, cookie status
4. ปุ่ม `ดึงสินค้าจากลิงก์`
5. ปุ่ม `ดึงข้อมูล Showcase`
6. ปุ่ม `ล้าง`
7. Status bar

ข้อกำหนด:

- ห้ามเปิด browser ทุกครั้งที่ดึงสินค้า
- ใช้ cookie/token cache ของ Channel
- หาก cookie หมดอายุให้แจ้งเตือนและพาไปหน้า Channel เพื่อ refresh แบบ manual
- ส่วน input และ toolbar ต้องแสดงตลอด ซ่อนเฉพาะพื้นที่ผลลัพธ์ก่อนมีข้อมูล

### 9.3 Result Toolbar

- Total Products และ Search อยู่บรรทัดเดียวกัน
- เลือกทั้งหมด กดซ้ำเพื่อยกเลิกทั้งหมด
- คัดลอกลิงก์ที่เลือก
- เพิ่มไปยังโชว์เคส เรียก API จริง
- ส่งสินค้าไป Queue ของ TikTok
- ลบสินค้าที่เลือกจาก Showcase จริง

### 9.4 Product Card

- กดพื้นที่ใดใน card เพื่อ select ได้
- Checkbox ต้องกดได้โดยตรงและไม่เกิด double toggle
- รูปสินค้า
- ชื่อสินค้าไม่เกิน 2 บรรทัด
- ราคา
- ค่าคอม
- เปอร์เซ็นต์ค่าคอม
- จำนวนคงเหลือ
- พร้อมใช้/สถานะ
- ชื่อร้านจาก `store_name`
- Product URL แบบย่อ
- Selected state ใช้ border และ background ต่างจากปกติ

### 9.5 States

- Empty: ยังไม่มีผลลัพธ์
- Loading: skeleton cards และข้อความกำลังดึง
- Success: จำนวนที่ดึงได้และจำนวนที่ใช้งานได้
- Cookie expired
- API error
- Partial result
- No result

### 9.6 Delete Confirmation Modal

- ห้ามใช้ browser `confirm()`
- Title `ลบสินค้าออกจาก Showcase`
- จำนวนรายการ
- รายชื่อแบบย่อหรือ thumbnail สูงสุด 3 รายการ
- ปุ่ม `ยกเลิก`
- ปุ่มแดง `ยืนยันการลบ`
- หลัง API สำเร็จจึงลบ card ออกจากหน้า

### 9.7 Debug

- Collapsible `ดูผลลัพธ์ JSON (Debug)`
- ใช้ monospace
- ต้องเปิด/ปิดได้ทั้ง desktop และ mobile

## 10. Shopee - ดึงสินค้าจากลิงก์

โครง UI คล้าย TikTok Showcase แต่ใช้ Shopee vocabulary

### Controls

- Product URLs textarea หลายบรรทัด
- ปุ่ม `ดึงสินค้าจากลิงก์`
- ปุ่ม `ล้าง`
- Status bar พร้อมสถานะ captcha/blocked
- Total Products และ Search บรรทัดเดียว
- เลือกทั้งหมด
- คัดลอกลิงก์ที่เลือก
- ส่งสินค้าไป Queue ของ Shopee
- ลบรายการที่เลือกออกจาก local result
- JSON Debug

### Product Card

- กด card หรือ checkbox เพื่อ select
- รูป ชื่อ ราคา ค่าคอม เปอร์เซ็นต์ค่าคอม สต๊อก ร้านค้า และ URL
- ชื่อสินค้า ellipsis
- แสดงข้อมูลทีละรายการได้ ไม่ต้องรอทุกลิงก์เสร็จพร้อมกัน

### Captcha State

- แสดง `ต้องยืนยัน Captcha`
- แสดงลิงก์หรือปุ่มเปิดหน้าที่ต้องยืนยัน
- งานอื่นที่สำเร็จแล้วต้องยังแสดงผลได้
- ห้ามค้างเป็น loading โดยไม่มี timeout/error state

## 11. Shopee - หาสินค้า Affiliate

### 11.1 Header

- Eyebrow `Shopee Affiliate Discovery`
- Title `หาสินค้า`
- Description สั้น
- ปุ่ม `ดาวน์โหลด CSV` มุมขวา disabled จนมีผลลัพธ์

### 11.2 Search and Filters

แถวแรก:

- Search input: ชื่อสินค้า แบรนด์ ร้านค้า หรือคีย์เวิร์ด
- ปุ่ม `ค้นหาสินค้า`

แถวตัวกรอง:

| Control | Options |
|---|---|
| แหล่งสินค้า | ข้อเสนอพิเศษทั้งหมด, ค่าคอมพิเศษ, รับสินค้ารีวิวฟรี, สินค้าขายดี และหมวดหมู่ทั้งหมด |
| จำนวนสูงสุด | แสดงทั้งหมดเป็น default, 20, 100, 300, 600 |
| เรียงตาม | เกี่ยวข้อง, คอมมิชชัน, ขายดี default, ราคา |
| ตัวกรองเพิ่มเติม | ค่าคอมพิเศษ default ON, สินค้ารีวิวฟรี default OFF |
| เช็คอันดับวิดีโอ | Power switch, default OFF |

หมวดหมู่ต้องมีครบ:

- ความงามและของใช้ส่วนตัว
- ผลิตภัณฑ์เพื่อสุขภาพ
- แฟชั่นผู้ชาย
- แฟชั่นผู้หญิง
- กระเป๋า
- รองเท้าผู้ชาย
- รองเท้าผู้หญิง
- เครื่องประดับ
- นาฬิกาและแว่นตา
- เครื่องใช้ในบ้าน
- อุปกรณ์อิเล็กทรอนิกส์
- เครื่องใช้ไฟฟ้าภายในบ้าน
- คอมพิวเตอร์และแล็ปท็อป
- กล้องและอุปกรณ์ถ่ายภาพ
- อาหารและเครื่องดื่ม
- ของเล่น สินค้าแม่และเด็ก
- กีฬาและกิจกรรมกลางแจ้ง
- สัตว์เลี้ยง
- เกมและอุปกรณ์เสริม
- ยานยนต์
- เครื่องเขียน หนังสือ และงานอดิเรก
- ตั๋วและบัตรกำนัล

### 11.3 Video Rank Switch

- ค่าเริ่มต้น OFF เสมอ
- OFF: ไม่เรียก rank API และไม่แสดง column อันดับ
- ON: แสดงข้อความ progress และ column `อันดับวิดีโอ`
- ตรวจ batch ละ 10 รายการ เพื่อไม่ block การค้นหาหลัก
- สถานะต่อสินค้า: รอตรวจ, กำลังเช็ค, เช็ค, ลองใหม่, พร้อมดูผล
- ห้ามแสดง `0/10` เมื่อ API error หรือ response ไม่ครบ
- หากไม่มีข้อมูลจริงให้แสดง `ไม่พบข้อมูล`

### 11.4 Summary Cards

- ผลลัพธ์
- เลือกแล้ว
- ค่าคอมเฉลี่ย
- ยอดขายรวม

### 11.5 Results Toolbar

- เลือกทั้งหมด / ยกเลิกเลือกทั้งหมด
- คัดลอกลิงก์
- ส่งไป Queue ของ Shopee
- Local filter สำหรับกรองข้อมูลที่โหลดแล้ว

### 11.6 Result Table

| Column | Content |
|---|---|
| Select | Checkbox |
| สินค้า | รูป ชื่อ Item ID, Mall/รีวิวฟรี badge |
| ราคา | ราคาเริ่มต้นถึงสูงสุด |
| ยอดขาย/เดือน | Number |
| ขายแล้ว | Historical sold |
| ค่าคอม | เปอร์เซ็นต์และจำนวนเงินต่ำสุดถึงสูงสุด |
| สต๊อก | Number |
| ร้านค้า | Shop name |
| อันดับวิดีโอ | แสดงเฉพาะ switch ON |
| Open | ปุ่มเปิดลิงก์สินค้าใหม่ |

กด checkbox หรือพื้นที่ row เพื่อ select ได้ โดยไม่ toggle ซ้ำเมื่อกดปุ่ม Open หรือ Rank

### 11.7 Video Rank Modal

- Title `อันดับวิดีโอสินค้า`
- Product image, product name, Item ID
- Summary จำนวนที่พบสูงสุด 10
- List ranking 1-10
- แต่ละรายการ: preview, rank, session ID, SCR, CTR, CVR, views
- Badge ตำแหน่ง `Live`, `Small-screen`, `Live + Small-screen` หรือ `ไม่พบตำแหน่ง`
- ปุ่ม `เปิดวิดีโอ` เมื่อมี URL จริง
- Empty state `ไม่พบวิดีโอใน 10 อันดับแรก`
- Error state พร้อม `ลองใหม่`

### 11.8 CSV

Export ต้องมี UTF-8 BOM และ column:

- สินค้า
- ราคาเริ่มต้น/สูงสุด
- ยอดขายต่อเดือน/ขายแล้ว
- ค่าคอมเปอร์เซ็นต์/จำนวนเงิน
- สต๊อก
- Mall
- รีวิวฟรี
- ร้านค้า
- Shop ID
- Item ID
- Product URL
- Affiliate URL

## 12. TikTok Channel

เป็นหน้าเต็ม ไม่ใช่ popup และแสดงเฉพาะ TikTok mode

### 12.1 Header

- Eyebrow `TikTok Channel`
- Title `Channel`
- Description: จัดการ Chrome/TikTok account พร้อม cookie/token ล่าสุด
- ปุ่ม `สแกนหา Account`
- Status bar

### 12.2 Manual Scan Flow

1. ผู้ใช้กด `สแกนหา Account`
2. แสดง card state `กำลังสแกนหาร้านค้า`
3. Main Extension และ TikTok Sub Extension ที่เกี่ยวข้องเปิด TikTok tab ชั่วคราว
4. Extension เก็บ cookie/token และ Chrome profile identity
5. ส่งข้อมูลกลับ server และบันทึก cache
6. ปิดเฉพาะ TikTok tab ที่เปิดชั่วคราว
7. UI เปลี่ยนเป็น `กำลังโหลดร้าน`
8. Server ใช้ cookie/token ดึง TikTok account API
9. แสดง Channel card

ข้อกำหนด:

- ไม่ scan อัตโนมัติเมื่อเปิดโปรแกรม
- Refresh card ใด เปิดเฉพาะ Chrome profile ของ card นั้น
- ห้ามเปิด Chrome profile ทุกตัวเมื่อ refresh รายช่อง
- แสดง cache เดิมทันทีเมื่อเปิดโปรแกรม
- Refresh สำเร็จต้องแทนที่ card เดิมตาม Chrome profile ID ห้ามสร้าง ID ซ้ำ

### 12.3 Channel Card

- Avatar
- `@uniqueId` เป็นข้อมูลหลัก
- Nickname เป็นบรรทัดรอง
- Chrome profile label/ID
- Follower count
- Cookie status `ใช้ได้` หรือ `หมดอายุ`
- Refresh icon
- Delete icon
- กดพื้นที่ card เปิด Cookie detail modal

### 12.4 Cookie Detail Modal

- Title เป็น `@uniqueId`
- Avatar, nickname, Chrome profile, follower count
- Badge `ใช้ได้` หรือ `หมดอายุ`
- Captured time
- จำนวน cookies
- จำนวน auth cookies
- เวลาหมดอายุถัดไป
- Cookie Header ใน readonly textarea
- Cookie rows: name, value, domain, expiration
- Token list: key, value
- Scroll ภายใน modal

### 12.5 Delete Profile Modal

- Custom modal ห้ามใช้ browser confirm
- แสดง avatar, `@uniqueId`, Chrome profile
- ข้อความชัดว่าเป็นการลบ cache/account card
- ยกเลิก
- ยืนยันลบ

### 12.6 Channel Consumer

Account selector ในหน้าเหล่านี้อ่านจาก Channel cache เท่านั้น:

- TikTok Showcase
- TikTok Web Post

Popup selector มีปุ่ม `ไปหน้า Channel` แทนการ scan ซ้ำใน popup

## 13. Shared Video Workbench - Flow and Grok

ใช้ layout เดียวกันทั้ง TikTok และ Shopee แต่แยก queue/data ตาม platform

### 13.1 Desktop Layout

- Left column กว้าง: Clip Overview, runner controls, Queue Items
- Right column: Provider Setting, stats, one-line live log, Queue Process
- ทั้งสองคอลัมน์ชิดซ้ายและยืดใช้พื้นที่ถึงขอบขวา

### 13.2 Clip Overview

Select 5 ตัว แถวละ 2 columns:

1. รูปแบบตัวละคร
2. ฉากสำหรับ Gen รูปสมจริง
3. ตัวละคร
4. อารมณ์ของคลิป
5. อารมณ์การพูด

ปุ่ม `บันทึก` อยู่มุมขวาล่าง ขนาดและสีเหมือนปุ่ม Save ใน Setting

Options รูปแบบตัวละคร:

- สมจริง
- UGC รีวิวสินค้า
- ไลฟ์สไตล์
- พรีเมียมแฟชั่น
- แม่บ้านใช้งานจริง
- วัยรุ่นสดใส
- ผู้เชี่ยวชาญแนะนำ
- Before / After
- ไม่ใช้ตัวละคร
- มินิมอลสินค้าเด่น
- เพิ่มเอง

Options ฉาก:

- ให้ AI เลือกฉากที่เหมาะกับสินค้า
- ในบ้านแสงธรรมชาติ
- สตูดิโอสินค้า
- คาเฟ่ / ไลฟ์สไตล์
- โต๊ะทำงาน
- ห้องครัว
- ห้องน้ำ / โต๊ะเครื่องแป้ง
- กลางแจ้ง
- ร้านค้า / ชั้นวางสินค้า
- พื้นหลังสีเรียบ
- เพิ่มเอง

Options ตัวละคร:

- ไม่เลือกตัวละคร
- ผู้หญิงวัยทำงาน
- ผู้ชายวัยทำงาน
- แม่บ้าน / ครอบครัว
- วัยรุ่นนักศึกษา
- ครีเอเตอร์รีวิวสินค้า
- เจ้าของร้านแนะนำสินค้า
- ผู้เชี่ยวชาญ / ที่ปรึกษา
- คู่รัก
- คุณแม่ดูแลลูก
- ไม่แสดงตัวละคร
- เพิ่มเอง

Options อารมณ์คลิป:

- สบายๆ
- สนุก สดใส
- พรีเมียม
- จริงจัง น่าเชื่อถือ
- อบอุ่น เป็นกันเอง
- เร่งด่วน กระตุ้นซื้อ
- หรูหรา
- มินิมอล สะอาดตา
- ตลกนิดๆ
- รีวิวจริงใจ
- เพิ่มเอง

Options อารมณ์การพูด:

- สุภาพ
- เป็นกันเอง
- ขายเก่ง กระชับ
- รีวิวจริงใจ
- นุ่มนวล อธิบายละเอียด
- ตื่นเต้น มีพลัง
- มืออาชีพ
- เพื่อนแนะนำเพื่อน
- ไลฟ์ขายของ
- เล่าเรื่องธรรมชาติ
- เพิ่มเอง

Custom option:

- เมื่อเลือก `เพิ่มเอง` เปิด input/modal ให้กรอกค่า
- ปุ่มลบเปิดใช้เฉพาะ option ที่ผู้ใช้เพิ่มเองและกำลังเลือก
- Default option ห้ามลบ

### 13.3 Runner Controls

อยู่ใต้ Clip Overview:

- ล้าง Queue
- สร้างคลิป
- Pause เปลี่ยนเป็น Resume เมื่อ pause
- Stop หยุดทันที

### 13.4 Queue Items

- แสดงสูงสุด 5 cards แล้ว scroll
- เมื่อกดสร้างคลิป รายการที่เลือกย้ายไป Queue Process และหายจาก Queue Items
- Card เป็น compact horizontal layout

แต่ละ card มี:

- Checkbox เลือกส่งสร้าง
- Original product image
- Platform badge TikTok/Shopee
- Product name แบบตัดสั้น
- Select รูปแบบตัวละคร
- Select ฉาก
- Select ตัวละคร
- Select อารมณ์คลิป
- Select อารมณ์การพูด
- Select จำนวนคลิป 1-10
- ปุ่ม `check-prompt` ใต้รูป
- Remove icon

หลักการ setting:

- Setting ภายนอกเป็นค่าเริ่มต้นให้ทุก card เมื่อกดบันทึก
- Select ใน card แก้เฉพาะสินค้านั้น
- ตอนเริ่มงานต้องอ่านค่าปัจจุบันจาก card ไม่ใช่ค่าเก่าจาก global setting

### 13.5 Prompt Preview Modal

- Header: product image, product name, selected style/mood
- 2 columns เท่ากัน
- Column 1: Prompt เจนรูป
- Column 2: Prompt เจนวิดีโอ
- Read-only textarea scroll ได้
- Close icon และ Escape
- Product name ใน prompt ต้องเป็น UTF-8 ถูกต้อง
- ห้ามใส่ `Planned scene count` ใน prompt

### 13.6 Google Flow Setting

แถวละ 2 columns:

| Field | Options |
|---|---|
| Model ภาพ | Nano Banana 2, Imagen 4, Imagen 3 |
| Model วิดีโอ | Lite 5 credits, Standard 10 credits, Quality 20 credits |
| Aspect | 9:16, 1:1, 16:9, 4:5 |
| จำนวนคลิป | 1-10 |

ปุ่ม `บันทึก` มุมขวาล่าง

### 13.7 SuperGrok Setting

| Field | Options |
|---|---|
| Quality | Speed, Quality |
| Aspect | 9:16, 16:9, 1:1, 2:3, 3:2 |
| Resolution | 480p, 720p |
| Duration | 6, 10, 20, 30 วินาที |

ปุ่ม `บันทึก` มุมขวาล่าง ขนาด ตำแหน่ง และสีเดียวกับ Flow

### 13.8 Stats and Live Log

Stats 3 blocks:

- ทั้งหมด
- สำเร็จ
- ไม่สำเร็จ

Live log:

- สูงเพียง 1 บรรทัด
- ไม่ยืด layout
- แสดง status ล่าสุดแบบ ellipsis
- ปุ่ม `เปิด Logs`

### 13.9 Queue Process

Header actions:

- Retry All
- Clear Queue
- จำนวนรายการใน Queue

แสดงสูงสุด 8 rows/cards แล้ว scroll

Columns:

- Job ID
- รูปสินค้าเดิม
- ชื่อสินค้าแบบตัดสั้น
- Status
- Result
- Remove

Statuses:

- รอคิว
- กำลังเจนรูป
- กำลังเจนวิดีโอ
- กำลัง Extend Clip
- กำลังเตรียมคลิปสำหรับรวม
- กำลังรวมคลิป
- Complete
- ไม่สำเร็จ
- หยุดทำงาน

Retry behavior:

- Failed/stopped row มีปุ่ม Retry
- Auto retry สูงสุด 3 ครั้ง
- ครบ 3 ครั้งแล้วยังไม่สำเร็จ ให้ข้ามไปงานอื่น
- Queue manager ต้องทำงานจนไม่มี status รอคิว
- งานสามารถรันพร้อมกันทุก order ใน Queue Process

Result:

- Video thumbnail พร้อม play triangle กลางภาพ
- กดเปิด Video Player Modal
- Complete ได้เมื่อ final file พร้อมจริงเท่านั้น
- ระหว่าง merge ห้ามขึ้น Complete

### 13.10 Generation Workflow

```text
Original product image + image prompt
  -> Generate product image
  -> Generated image + video prompt
  -> Generate clip 1
  -> ถ้าจำนวนคลิป = 1: Final file
  -> ถ้าจำนวนคลิป > 1: Extend ด้วย mediaId + sceneId
  -> เก็บ clip 1 เต็ม
  -> clip 2 ขึ้นไปตัด 1 วินาทีแรก
  -> Merge พร้อมรักษาเสียง
  -> Final file
```

Storage contract:

- TikTok result: `Final-File/TikTok`
- Shopee result: `Final-File/Shopee`
- Metadata JS: `Final-File-JS`
- Video และ JS ใช้ชื่อเดียวกัน
- JS เก็บ product name, product ID, product URL, platform และ job metadata
- `flow-results` เป็น temp และต้องว่างหลัง order complete
- หากต่อหลายคลิปแล้วบางคลิปล้มเหลว ให้สร้าง partial final จากคลิปที่ได้
- Retry สำเร็จครบภายหลังจึงแทนที่ partial file เดิม

## 14. TikTok Web Post

### 14.1 Desktop Layout

- Left: Clips to Post และ Queue Post
- Right: Post Settings และ Live Log

### 14.2 Clips to Post

- Clip count
- Drop zone
- `Upload Clip` เปิด native file browser
- รองรับ multi-file: mp4, webm, mov, m4v และ video MIME
- Drag and drop
- `Pick Completed Job` เปิดรายการจาก `Final-File/TikTok` เป็น default
- Clip card มี thumbnail, filename/product name, Product ID และ remove

Completed Jobs Modal:

- Grid วิดีโอ
- กด card เลือกทีละคลิป
- เลือกทั้งหมด กดซ้ำเพื่อยกเลิกทั้งหมด
- ปุ่ม `เพิ่ม`
- Selected state ชัดเจน
- Close icon และ backdrop

### 14.3 Post Settings

Publish mode segmented control:

- โพสต์เลย
- ตั้งเวลา

Power switches:

- `ให้ AI คิดให้`: ใช้สินค้า/ข้อมูลจาก Final-File-JS
- `ปิดตะกร้า`: โพสต์โดยไม่ปักสินค้า

Schedule fields แสดงเฉพาะโหมดตั้งเวลา:

- วันที่และเวลา
- เว้นระยะต่อคลิปเป็นนาที

Account:

- ปุ่มเลือกบัญชี
- รายการบัญชีมาจาก Channel cache เท่านั้น
- Selected account mini card
- ใช้ Chrome profile identity ที่บันทึกไว้เพื่อเปิด profile ที่เลือกเพียงตัวเดียว

Text settings:

- Default caption
- Hashtags
- Save

สิ่งที่ไม่ต้องแสดง:

- Draft mode
- Upload ไว้ก่อน
- ร่างไว้ก่อน
- AI-generated label, Disclosure, Your brand, Branded content checkboxes

### 14.4 Queue Post

- Retry All
- Job count
- Stats: Total, Done, Failed
- Add to Queue
- Run
- Stop
- Clear
- Job table: Job ID, thumbnail, caption, publish mode, schedule, status, retry
- Failed row แสดง error สั้นและ Retry

### 14.5 Automation Contract

- Run ต้องเปิด Chrome profile ที่เลือกเท่านั้น
- ไป TikTok Studio upload
- Upload media
- ใส่ caption/hashtag
- ใช้ AI product หรือ disable cart ตาม switch
- ตั้งเวลาหรือโพสต์ทันที
- ส่ง status แบบ real-time กลับ Queue

## 15. Mobile Post - TikTok and Shopee

ใช้ UI และ queue engine เดียวกัน แยก platform, final folder และ metadata

### 15.1 Main Column

Summary:

- Channels
- Library
- Queue
- Issues

Queue toolbar:

- Scan Uploads
- Random Distribute
- Auto random OFF/ON
- Queue Selected
- Queue All
- Start All
- Stop All
- Clear Queue
- Clear Time Set
- Clear History

Schedule toolbar:

- Select All
- Clear Queue
- Datetime
- Interval minutes
- Set

Queue list:

- Checkbox
- Channel/device
- Video thumbnail and filename
- Product metadata
- Scheduled time
- Status
- Retry/error

### 15.2 Right Column Split

Top half `Channel`:

- Selected count
- Scan ADB
- Hide offline
- Channel name input
- UDID หรือ IP:port input
- Add
- Device list
- Channel list
- เลือกได้หลาย channel

Bottom half `Library`:

- Selected count
- Scan Library
- Clear Select
- Search
- Video cards selectable
- TikTok อ่าน Final-File/TikTok
- Shopee อ่าน Final-File/Shopee
- Product ID/link อ่านจาก Final-File-JS โดยจับคู่ชื่อไฟล์

### 15.3 Floating Logs

- Float Logs เปิด panel ลอย
- Refresh
- Clear
- เปิด Full Logs Modal
- Close/minimize
- แสดงเวลา, level, source, message และ detail ย่อ

## 16. ADB Connect - Managed Devices

หน้า ADB ไม่มี preview data และใช้ API จริง

### 16.1 Layout

- 2 columns
- Left Managed Devices กว้างประมาณ 68-72%
- Right Connected Devices แคบประมาณ 28-32%
- ไม่มี sidebar ซ้ำ

### 16.2 Managed Header

- Title `Managed Devices`
- Subtitle `Configured units in your workspace`
- Button `ซ่อน Offline` เปลี่ยนเป็น `แสดง Offline`
- Filter menu

Filter options:

- ลำดับเดิม
- ออนไลน์ก่อน
- ออฟไลน์ก่อน
- ชื่อ A-Z
- อัปเดตล่าสุด

### 16.3 Managed Device Card

- Device icon สะท้อน online/offline
- Editable display name
- Model/serial
- Online/Offline badge
- ADB socket/path
- Last check
- Selected device badge
- Terminal icon
- Refresh status icon
- Edit icon
- Move up/down

Interactions:

- กด card เพื่อ select
- Edit ต้องใช้ custom modal ไม่ใช้ browser prompt ใน UI ใหม่
- Refresh ตรวจสถานะ device จริง
- Offline ต้องแสดง Offline ทันทีหลัง scan ไม่ค้างค่า Online เก่า
- Move up/down บันทึกลำดับ

### 16.4 Connected Devices

- Title `Connected Devices (ADB)`
- Subtitle `Raw ADB socket detection`
- Button `Scan Bus`
- แสดงเฉพาะอุปกรณ์ raw ที่ยังไม่ได้อยู่ Managed
- Fields: serial, detection path/socket, ADB state
- States: DEVICE, UNAUTHORIZED, OFFLINE
- Button `MANAGE DEVICE`
- เมื่อ Manage สำเร็จ ย้าย card ไป Managed และหายจาก Connected ทันที

Empty state:

- `ยังไม่พบอุปกรณ์ ADB กด Scan Bus เพื่อเชื่อมต่ออุปกรณ์จริง`

## 17. Logs

เปิดได้จาก side menu, live log และ floating logs

### Modal Header

- Kicker `Backend Trace`
- Title `Logs`
- Description
- Refresh
- ล้าง Logs
- Close

### Summary

- Total log lines
- Info
- Warn
- Error

### Log Rows

- Level color dot
- `[level] [source] message`
- JSON/detail ใน preformatted block
- Timestamp
- Scroll ภายใน modal
- Auto refresh ทุกประมาณ 1.5 วินาทีขณะ modal เปิด
- Escape และ backdrop close
- เมื่อ modal เปิดพื้นหลัง blur ได้ แต่ dialog ห้ามถูก blur

## 18. Global Modals

| Modal | Trigger | Required content |
|---|---|---|
| Cookie detail | กด Channel card | Cookie/token/status/profile |
| Delete Channel | Delete icon | Account summary + confirm |
| Select TikTok account | Showcase/Post account button | Cached Channel cards |
| Showcase delete | Delete selected | Count + destructive confirmation |
| Prompt preview | check-prompt | Image prompt + video prompt |
| Video player | Result thumbnail | Playable video + open file |
| Completed jobs | Pick Completed Job | Multi-select videos |
| Shopee video rank | Rank button | Top 10 + metrics + placement |
| Logs | Logs/Open Logs | Backend trace |
| Edit ADB device | Edit icon | Name/path fields + save |

## 19. State System

ทุก data surface ต้องรองรับ:

| State | UI |
|---|---|
| Initial | Empty state ที่บอกสิ่งที่ต้องทำต่อแบบสั้น |
| Loading | Skeleton/spinner + progress text |
| Partial | แสดงข้อมูลที่สำเร็จ พร้อมจำนวนที่เหลือ |
| Success | Green state และ result controls |
| Warning | Amber, งานยังทำต่อได้ |
| Error | Red message + Retry เมื่อแก้ได้ |
| Disabled | ลด opacity แต่ข้อความยังอ่านได้ |
| Offline | Red/gray status, ไม่ปลอมเป็น online |
| Expired | Cookie expired พร้อมไปหน้า Channel |
| Queued | Amber badge |
| Running | Animated indicator และข้อความ step ปัจจุบัน |
| Paused | Pause badge + Resume action |
| Stopped | Retryable state |
| Complete | Green เฉพาะเมื่อ artifact พร้อม |

## 20. Persistence

ข้อมูลที่ต้องคงอยู่เมื่อ refresh หรือเปิดโปรแกรมใหม่:

- Channel accounts
- Chrome profile identity
- Cookie/token cache และ captured time
- Selected posting account
- Flow/Grok settings
- Clip Overview custom options
- Queue Items
- Queue Process jobs
- TikTok Web Post settings
- Post jobs
- Mobile channels, selections, queue, schedules และ history
- Managed ADB devices, names และลำดับ
- Floating log preference

## 21. API and Action Hooks to Preserve

Stitch อาจเปลี่ยน DOM layout แต่ห้ามทำ action เหล่านี้หาย:

| Feature | Endpoint/action |
|---|---|
| Extension status | `GET /api/extension-status` |
| TikTok capture | `GET /api/browser-capture/latest?provider=tiktok` |
| Logs | `GET /api/logs`, `DELETE /api/logs/clear`, `POST /api/ui-log` |
| Channel cache/scan | `GET /api/tiktok/accounts?cache=1`, `GET /api/tiktok/accounts?refresh=1` |
| Channel refresh | `POST /api/tiktok/accounts/profile` |
| Channel delete | `POST /api/tiktok/accounts/delete` |
| TikTok Showcase | `POST /api/tiktok/showcase/pull` |
| TikTok links | `POST /api/tiktok/links/check` |
| Add Showcase | `POST /api/tiktok/showcase/add` |
| Delete Showcase | `POST /api/tiktok/showcase/delete` |
| Shopee links | `POST /api/shopee/links/check` |
| Shopee progress | `GET /api/shopee/progress` |
| Shopee discovery | `POST /api/shopee/products/search` |
| Shopee video data | `POST /api/shopee/videos/rank` |
| Generate media | `POST /api/flow/generate` |
| Merge scenes | `POST /api/flow/finalize-scenes` |
| Flow results | `GET /api/flow/results?jobId=...` |
| Upload clip | `POST /api/upload-clip` |
| TikTok Web publish | `POST /api/tiktok/post-web/publish` |
| ADB scan | `POST /api/adb/devices` |
| Mobile library | `POST /api/mobile/library/scan` |
| Mobile posting | `POST /api/mobile/post/run` |

## 22. Placeholder Pages

หน้าต่อไปนี้คงเมนูไว้แต่พื้นที่เนื้อหาเป็น white/neutral blank state จนกว่าจะออกแบบภายหลัง:

- TikTok Remix วิดีโอรีวิว
- Shopee Remix วิดีโอรีวิว
- Downloads
- Settings

ห้ามใส่ demo controls, fake charts, sample queue หรือปุ่มที่ไม่มี handler

## 23. Responsive Rules

### Desktop 1280px ขึ้นไป

- Sidebar fixed width
- Workspace ใช้พื้นที่ที่เหลือเต็ม
- Flow/Post ใช้ 2 columns
- Product result 2 columns หรือ table ตามหน้า

### Tablet 768-1279px

- Sidebar ยุบเป็น icon rail หรือ drawer
- Topbar controls ห่อได้แต่ห้าม overlap
- Flow columns เป็น 55/45 หรือ stack หากพื้นที่ไม่พอ
- Table scroll แนวนอนใน container เท่านั้น

### Mobile ต่ำกว่า 768px

- Top navigation เป็น compact tabs/drawer
- Main content 1 column
- Primary action sticky bottom ได้
- Modal กว้างเกือบเต็ม viewport และ scroll body ภายใน
- Product card เปลี่ยนเป็น thumbnail ซ้าย ข้อมูลขวา
- ห้ามซ่อน action หลัก

## 24. Accessibility and UX

- Keyboard focus ชัดเจน
- Enter/Space ใช้กับ selectable card
- Escape ปิด modal
- aria-live สำหรับ status, queue และ progress
- สีไม่ใช่ตัวบอกสถานะเพียงอย่างเดียว ต้องมีข้อความ/icon
- Hit area icon button อย่างน้อย 36x36px
- Loading button disabled ระหว่าง request
- ป้องกัน double submit
- Confirmation ก่อน destructive API
- URL, Product ID และ Job ID copy/select ได้

## 25. Acceptance Checklist for Stitch

- [ ] Top navigation มี 3 เมนูเท่านั้น
- [ ] Story ไม่ปรากฏทุก viewport
- [ ] TikTok/Shopee/ADB มี side unit menu ถูกชุด
- [ ] Channel แสดงเฉพาะ TikTok
- [ ] Shopee ไม่มี Post(Web)
- [ ] ADB ไม่มี Post TikTok menu
- [ ] TikTok Showcase controls ครบ 5 bulk actions
- [ ] Product card เลือกได้ทั้ง card และ checkbox
- [ ] Shopee Discovery filters, rank switch, CSV และ table ครบ
- [ ] Video rank default OFF และไม่ใช้ 0/10 แทน error
- [ ] Channel scan/refresh/delete/cookie modal ครบ
- [ ] Flow/Grok Overview, per-card override, prompts และ settings ครบ
- [ ] Queue Items แสดง 5 แล้ว scroll
- [ ] Queue Process แสดง 8 แล้ว scroll
- [ ] Pause, Resume, Stop, Retry, Retry All, Clear Queue ครบ
- [ ] TikTok Web upload, completed jobs, post mode, account, queue ครบ
- [ ] Mobile Post controls ทุกปุ่มครบ
- [ ] ADB Managed/Connected, filter, hide offline, edit, reorder ครบ
- [ ] Logs modalมี Refresh และ Clear
- [ ] Live log สูง 1 บรรทัด
- [ ] ทุก modal มี close, backdrop และ Escape
- [ ] ภาษาไทย UTF-8 ไม่มี mojibake
- [ ] ไม่มี fake feature ใน placeholder pages
- [ ] ไม่มี login UI

## 26. Final Instruction to Google Stitch

ออกแบบหน้าจอทั้งหมดตามเอกสารนี้ด้วย design system เดียวกัน โดยให้ความสำคัญกับความหนาแน่นที่อ่านง่าย การมองเห็นสถานะคิว และการทำงานหลายรายการ ห้ามตัด action ใดออก ห้ามเปลี่ยนชื่อ route ห้ามรวม queue TikTok กับ Shopee และห้ามสร้างข้อมูลจำลองแทน state จริง หากพื้นที่ไม่พอให้ใช้ scroll, responsive stacking หรือ overflow menu โดยฟังก์ชันยังต้องเข้าถึงได้ครบทุก viewport
