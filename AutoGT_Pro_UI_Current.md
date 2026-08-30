# AutoGT Pro: Current UI Specification

อัปเดต: 20 กรกฎาคม 2026  
สถานะเอกสาร: สรุปจาก UI และ route ที่มีอยู่ในโปรเจกต์ปัจจุบัน  
ไฟล์อ้างอิงหลัก: `index.html`, `app.js`, `styles.css`, `server.js`

## 1. วัตถุประสงค์

เอกสารนี้เป็น source of truth ของ UI ปัจจุบันสำหรับใช้ตรวจงาน ออกแบบใหม่ หรือส่งให้ Google Stitch โดยต้องรักษาฟังก์ชัน ปุ่ม สถานะ และ workflow ที่ระบุไว้ทั้งหมด

กติกาสำคัญสำหรับการออกแบบรอบถัดไป:

- เปลี่ยนรูปลักษณ์ การจัดวาง สี ระยะห่าง และ typography ได้
- ห้ามตัดปุ่ม ฟังก์ชัน สถานะ ตาราง modal หรือข้อมูลที่ผู้ใช้ต้องใช้งานออก
- ห้ามรวม TikTok และ Shopee เข้าด้วยกันจน queue หรือข้อมูลสินค้าปะปนกัน
- ต้องใช้ UTF-8 สำหรับ HTML, CSS, JavaScript, JSON และ Markdown
- ต้องรองรับชื่อสินค้าและข้อความภาษาไทยยาว โดยไม่ทำให้ card หรือ table แตก
- งาน operational ต้องเน้นอ่านง่าย กดซ้ำได้เร็ว และเห็นสถานะชัดเจน
- หน้าจอแรกต้องเป็นตัวโปรแกรม ไม่ใช้ landing page เชิงการตลาด

## 2. Design System ปัจจุบัน

### 2.1 ภาพรวม

- รูปแบบ: Desktop operational dashboard
- โครงหลัก: Top navigation + Left sidebar + Main workspace
- พื้นหลังหลัก: ขาวอมเทาและขาวอมครีม
- Card: สีขาว เส้นขอบบาง มุมประมาณ 8px
- สีเน้นเดิม: ทอง/มัสตาร์ด
- สีสถานะ: เขียวสำหรับสำเร็จ/ออนไลน์, แดงสำหรับผิดพลาด/ออฟไลน์, น้ำเงินสำหรับข้อมูล
- เงา: ใช้เบาเพื่อแยกชั้น ไม่ใช้เงาหนัก
- Icon: Material Symbols และ icon แบบเส้น

### 2.2 ตัวแปรสีที่พบใน CSS

| บทบาท | ค่าปัจจุบันโดยประมาณ |
|---|---|
| App background | `#f8f9ff`, `#f7f4ee` |
| Surface | `#ffffff` |
| Soft surface | `#fbf7ee`, `#f7f9ff` |
| Primary text | `#0b1c30`, `#17130d` |
| Muted text | `#4c4546`, `#6d6558` |
| Border | `#e2e8f0` หรือสีน้ำตาลโปร่งใส |
| Gold accent | `#d6b22d`, `#d7ad2f` |
| Deep gold | `#735c00`, `#80620b` |
| Success | `#10b981`, `#22a86b` |
| Error | `#ef4444`, `#d8524b` |

### 2.3 Typography

- ภาษาไทยหลัก: `Prompt`, `Noto Sans Thai`, `Segoe UI`
- ภาษาอังกฤษ UI: `Inter`, `Montserrat`
- ข้อมูลเชิงเทคนิค: `JetBrains Mono` หรือ monospace
- UI ใหม่ควรเลือก font family หลักเพียงชุดเดียวเพื่อลดความไม่สม่ำเสมอ

## 3. Global Application Shell

### 3.1 Top Navigation

ทุกหน้าหลักใช้ topbar เดียวกัน ประกอบด้วย:

| องค์ประกอบ | หน้าที่ |
|---|---|
| AutoGT Pro | กลับหน้า Home |
| TikTok Shop | เข้าโหมด TikTok |
| Shopee Shop | เข้าโหมด Shopee |
| ADB Connect | เข้าโหมดจัดการอุปกรณ์ Android |
| Extension status | แสดงสถานะ Main Extension เช่น Connected/Disconnected |
| Serial input | กรอก serial สำหรับ activation |
| Active status | แสดง Active/Inactive |
| Active button | เตรียมส่ง serial ไปตรวจสิทธิ์กับ server |
| Notification icon | จุดเข้า notification |
| Account avatar | จุดเข้าเมนูผู้ใช้ |

ข้อกำหนด:

- สถานะ Connected ของโปรแกรมอ้างอิง Main Extension
- Story ถูกซ่อนจาก top navigation ในเวอร์ชันปัจจุบัน
- Top navigation เป็นเมนูระดับ platform ห้ามใช้ logic เดียวกับ sidebar

### 3.2 Left Sidebar

Sidebar เปลี่ยนรายการตาม platform ปัจจุบัน และมีเมนูระบบอยู่ด้านล่าง

เมนูระบบร่วม:

- Logs
- Downloads
- Settings

เมนู Channel แสดงเฉพาะ TikTok เท่านั้น

### 3.3 Main Workspace

- เป็นพื้นที่เลื่อนแนวตั้งหลัก
- หน้า workflow ใช้ card หรือ panel แบบเต็มพื้นที่ ไม่ซ้อน card หลายชั้นเกินจำเป็น
- ตารางและ queue ที่ยาวต้องมี scroll ภายใน ไม่ขยาย layout จนล้นหน้าจอ
- หัวข้อภายใน panel ต้องใช้ขนาดเหมาะกับ dashboard ไม่ใช้ hero typography

## 4. Route Map ปัจจุบัน

| Route | หน้า |
|---|---|
| `#home` | เลือกโหมดหลัก |
| `#tiktok-shop` | ดึงสินค้า TikTok Showcase |
| `#tiktok-flow-video` | สร้างวิดีโอ TikTok ด้วย Flow |
| `#tiktok-grok-video` | สร้างวิดีโอ TikTok ด้วย Grok |
| `#tiktok-remix-review` | Remix วิดีโอรีวิว TikTok |
| `#tiktok-post-web` | Post TikTok ผ่าน Web |
| `#tiktok-post-mobile` | Post TikTok ผ่านมือถือ |
| `#channel` | จัดการ TikTok Channel และ cookie |
| `#shopee-shop` | ดึงสินค้า Shopee จากลิงก์ |
| `#shopee-product-search` | ค้นสินค้า Shopee Affiliate |
| `#shopee-flow-video` | สร้างวิดีโอ Shopee ด้วย Flow |
| `#shopee-grok-video` | สร้างวิดีโอ Shopee ด้วย Grok |
| `#shopee-remix-review` | Remix วิดีโอรีวิว Shopee |
| `#shopee-post-mobile` | Post Shopee ผ่านมือถือ |
| `#adb-connect` | จัดการ ADB devices |

## 5. Home

หน้า Home ใช้เลือก automation unit ที่ต้องการใช้งาน

Card ที่แสดง:

- TikTok Shop
- Shopee Shop
- ADB Connect

พฤติกรรม:

- กด card แล้วเข้า route ของ platform นั้นทันที
- ไม่แสดง Story card ใน UI ปัจจุบัน
- ต้องเห็นชื่อ product/platform ชัดใน viewport แรก

## 6. TikTok Mode

### 6.1 TikTok Sidebar

ลำดับเมนู:

1. ดึงสินค้าShowcase
2. สร้างวิดีโอ Flow
3. สร้างวิดีโอ Grok
4. Remixวิดีโอรีวิว
5. Post TikTok(Web)
6. Post TikTok(มือถือ)
7. Logs
8. Downloads
9. Channel
10. Settings

### 6.2 ดึงสินค้า Showcase

#### Header

- Eyebrow: `TIKTOKCART SHOWCASE FLOW`
- Title: `ดึงสินค้า Showcase`
- Description: ดึงสินค้าจาก TikTok Shop Showcase ด้วย cookie/token ที่บันทึกไว้ใน Channel
- Selected counter: แสดงจำนวนสินค้าที่เลือก

#### Product Input Panel

| Control | พฤติกรรม |
|---|---|
| Product URLs textarea | รับหลายบรรทัด ทั้ง TikTok URL และ Product ID |
| เลือกบัญชีที่จะดึงสินค้า | เปิดตัวเลือกจาก Channel cache |
| Selected account card | แสดง avatar, `@uniqueId`, nickname, Chrome profile และ follower |
| ดึงสินค้าจากลิงก์ | ตรวจ URL/ID แล้วดึงรายละเอียดสินค้า |
| ดึงข้อมูล Showcase | ดึงรายการ Showcase ของบัญชีที่เลือก |
| ล้าง | ล้าง input และสถานะชั่วคราว |
| Status strip | แสดงกำลังทำงาน สำเร็จ คำเตือน หรือ error |

หลักการบัญชี:

- ตัวเลือกบัญชีอ่านจากหน้า Channel ไม่สแกน extension ใหม่ทุกครั้ง
- ใช้ cookie/token cache ของ account ที่เลือก
- ถ้า cookie หมดอายุจึงแจ้งให้ไป Refresh หรือ Scan ที่ Channel

#### Result Workspace

แสดงผลลัพธ์เมื่อดึงข้อมูลแล้ว ประกอบด้วย:

- Total Products
- Search products
- เลือกทั้งหมด
- คัดลอกลิงก์ที่เลือก
- เพิ่มไปยังโชว์เคส
- ส่งสินค้าไป Queue
- ลบสินค้าที่เลือก
- Product result cards
- JSON Debug แบบเปิด/ปิดได้

ข้อมูลบน product card:

- Checkbox
- รูปสินค้า
- ชื่อสินค้าแบบตัดบรรทัด ไม่แสดงยาวจน card เสียรูป
- Product ID
- ราคา
- ค่าคอมมิชชัน
- เปอร์เซ็นต์คอมมิชชัน
- คงเหลือ/สถานะ stock
- ชื่อร้านจาก `store_name`
- ลิงก์สินค้า

Interaction:

- กดที่ card หรือ checkbox ต้องเลือกสินค้าได้เหมือนกัน
- Selected card ต้องมี visual state ชัดเจน
- ลบสินค้าต้องเรียกการลบจาก Showcase จริง ไม่ลบเฉพาะ UI
- ก่อนลบต้องเปิด custom confirmation modal ห้ามใช้ browser `confirm()`

### 6.3 Channel

Channel เป็น page เต็ม แสดงเฉพาะใน TikTok mode

#### Header และคำสั่ง

- Eyebrow: `TIKTOK CHANNEL`
- Title: `Channel`
- Description: จัดการบัญชี Chrome/TikTok พร้อม cookie/token ล่าสุด
- ปุ่ม `สแกนหา Account`
- Status strip แสดงจำนวน account หรือขั้นตอน scan

#### Channel Card

แต่ละ card แสดง:

- Avatar
- `@uniqueId`
- Nickname
- Chrome profile ID ที่คงที่
- Follower count
- Cookie status: `ใช้ได้` หรือ `หมดอายุ`
- ปุ่ม Refresh เฉพาะ channel
- ปุ่ม Delete

#### Channel Modal

กดที่ card แล้วเปิด custom modal แสดง:

- ข้อมูลบัญชี
- Chrome profile ที่ผูกไว้
- cookie/token ที่ cache ไว้
- เวลาที่บันทึกล่าสุด
- สถานะใช้งานได้/หมดอายุ

Security:

- ไม่แสดง cookie/token แบบเปิดโล่งบน card
- ข้อมูลละเอียดแสดงเฉพาะใน modal
- ปุ่ม Delete ต้องมี custom confirmation modal

#### Manual Scan Flow

`กด Scan Account -> ปลุก Chrome profiles ที่ติดตั้ง Main/Sub TikTok Extension -> เปิด TikTok tab ชั่วคราว -> เก็บ cookie/token -> ส่งกลับโปรแกรม -> บันทึก cache -> ดึง account API -> แสดง card -> ปิด tab ชั่วคราว`

กติกา:

- ไม่สแกนอัตโนมัติเมื่อเปิดโปรแกรม
- ไม่เปิด TikTok อัตโนมัติหากผู้ใช้ไม่ได้กด Scan หรือ Refresh
- Refresh card ต้องเปิดเฉพาะ Chrome profile ของ card นั้น
- Cached cards แสดงทันทีเมื่อเปิดโปรแกรม
- เมื่อสแกนใหม่สำเร็จ ให้แทนข้อมูลเก่าของ Chrome profile เดิม ไม่สร้าง card ซ้ำ

### 6.4 Post TikTok(Web)

#### Clips to Post

- Selected clip count
- Clip list
- `Upload Clip`
- `Pick Completed Job`
- Status strip

พฤติกรรม Upload:

- เปิด native file picker
- รองรับ `video/*`, `.mp4`, `.webm`, `.mov`, `.m4v`
- เลือกหลายไฟล์ได้

พฤติกรรม Pick Completed Job:

- อ่านไฟล์สำเร็จจาก `Final-File/TikTok`
- แสดง thumbnail, ชื่อสินค้า และ Product ID จากไฟล์ JS ที่ชื่อคู่กับวิดีโอ
- เลือกทีละคลิปได้
- มีปุ่มเลือกทั้งหมด กดซ้ำเพื่อยกเลิกทั้งหมด
- ปุ่มยืนยันใช้ข้อความ `เพิ่ม`

#### Queue Post

| Control | หน้าที่ |
|---|---|
| Retry All | ลองงานที่ล้มเหลวใหม่ |
| Total | จำนวนทั้งหมด |
| Done | จำนวนสำเร็จ |
| Failed | จำนวนล้มเหลว |
| Add to Queue | ส่งคลิปที่เลือกเข้า queue |
| Run | เริ่มโพสต์ |
| Stop | หยุดการทำงาน |
| Clear | ล้าง queue |
| Queue table | แสดง Job ID, clip, caption, mode และ status |

#### Post Settings

วิธีลงคลิป:

- โพสต์เลย
- ตั้งเวลา

Toggle:

- `ให้ AI คิดให้`: อ่านสินค้า/ข้อมูลจากไฟล์ JS ของคลิปเพื่อช่วยสร้าง caption
- `ปิดตะกร้า`: โพสต์วิดีโอโดยไม่ผูกสินค้า

Schedule controls แสดงเมื่อเลือกตั้งเวลา:

- วันและเวลาเริ่ม
- ระยะห่างระหว่างโพสต์ หน่วยนาที ขั้นต่ำ 5 นาที

Account controls:

- เลือกบัญชีที่โพสต์จาก Channel
- Selected account card แบบ compact
- การกด Run ต้องเรียก Chrome profile ที่ผูกกับ account ที่เลือกเท่านั้น

Text settings:

- Default caption
- Hashtags
- Save
- Saved status

ด้านล่างมี Live log แบบบรรทัดเดียวและปุ่ม Open Logs

หมายเหตุ: โหมด `ร่างไว้ก่อน` และ `อัปโหลดไว้ก่อน` ถูกเอาออกจาก UI ปัจจุบัน

### 6.5 Post TikTok(มือถือ)

ใช้ Mobile/ADB posting workspace ร่วมกับ Shopee โดยเปลี่ยน platform และข้อความตาม TikTok

องค์ประกอบหลัก:

- Channels, Library, Queue, Issues counters
- Scan Uploads
- Random Distribute
- Auto random ON/OFF
- Queue Selected
- Queue All
- Start All
- Stop All
- Clear Queue
- Clear Time Set
- Clear History
- Select All
- Date/time
- Interval minutes
- Set
- Queue list
- Live log
- Float Logs

ฝั่งขวาแบ่งสองส่วน:

- Channel: Scan ADB, Hide offline, Add channel, device/channel list
- Library: Scan Library, Clear Select, Search library, video list

## 7. Shopee Mode

### 7.1 Shopee Sidebar

ลำดับเมนู:

1. ดึงสินค้าShopee
2. หาสินค้า
3. สร้างวิดีโอ Flow
4. สร้างวิดีโอ Grok
5. Remixวิดีโอรีวิว
6. Post Shopee(มือถือ)
7. Logs
8. Downloads
9. Settings

ข้อกำหนด:

- Shopee ไม่มีเมนู Post(Web)
- Shopee ไม่มีเมนู Channel

### 7.2 ดึงสินค้า Shopee

#### Input Panel

- Product URLs textarea รับหลายบรรทัด
- รองรับ Shopee URL หลายรูปแบบและ Product ID
- ปุ่มดึงสินค้าจากลิงก์
- ปุ่มล้าง
- Status strip

#### Result Workspace

- Total Products
- Search
- เลือกทั้งหมด
- คัดลอกลิงก์ที่เลือก
- ส่งสินค้าไป Queue
- ลบสินค้าที่เลือก
- Product cards
- JSON Debug

Product card แสดงรูป ชื่อ Item ID ราคา ค่าคอม เปอร์เซ็นต์คอม สถิติขาย stock ร้าน และลิงก์สินค้า

### 7.3 หาสินค้า Shopee Affiliate

#### Header

- Eyebrow: `SHOPEE AFFILIATE DISCOVERY`
- Title: `หาสินค้า`
- Description: ค้นหา Affiliate พร้อมวิเคราะห์ยอดขาย ราคา ค่าคอม และความพร้อมทำคอนเทนต์
- ปุ่มดาวน์โหลด CSV

#### Search and Filters

| Control | Options/Behavior |
|---|---|
| Search input | ชื่อสินค้า แบรนด์ ร้านค้า หรือคีย์เวิร์ด |
| ค้นหาสินค้า | เริ่มเรียก API ค้นหา |
| แหล่งสินค้า | ข้อเสนอพิเศษทั้งหมด, ค่าคอมพิเศษ, สินค้ารีวิวฟรี, สินค้าขายดี และหมวดสินค้า |
| จำนวนสูงสุด | แสดงทั้งหมด, 20, 100, 300, 600 |
| เรียงตาม | เกี่ยวข้อง, คอมมิชชัน, ขายดี, ราคา |
| ตัวกรองเพิ่มเติม | ค่าคอมพิเศษ, สินค้ารีวิวฟรี |
| เช็คอันดับวิดีโอ | Power switch ปิดเป็นค่าเริ่มต้น |

หมวดสินค้าที่มีใน selector ครอบคลุม:

- ความงาม
- สุขภาพ
- แฟชั่นผู้ชาย/ผู้หญิง
- กระเป๋า
- รองเท้า
- เครื่องประดับ
- นาฬิกา/แว่นตา
- บ้าน
- อิเล็กทรอนิกส์
- เครื่องใช้ไฟฟ้า
- คอมพิวเตอร์
- กล้อง
- อาหารและเครื่องดื่ม
- ของเล่น แม่และเด็ก
- กีฬา
- สัตว์เลี้ยง
- เกม
- ยานยนต์
- เครื่องเขียน หนังสือ และงานอดิเรก
- ตั๋วและคูปอง

Video ranking switch:

- ปิดเป็นค่าเริ่มต้นเพื่อไม่ให้การค้นหาช้า
- เปิดเฉพาะเมื่อต้องการตรวจวิดีโอสินค้า
- ผลลัพธ์แสดง `x/10`
- กดค่าอันดับแล้วเปิด modal แสดงวิดีโอและอันดับสูงสุด 10 รายการ
- ระหว่างตรวจต้องมี progress ต่อสินค้าและปุ่มลองใหม่เมื่อพลาด

#### Insight Cards

- ผลลัพธ์
- เลือกแล้ว
- ค่าคอมเฉลี่ย
- ยอดขายรวม

#### Product Table Toolbar

- เลือกทั้งหมด
- คัดลอกลิงก์
- ส่งไป Queue
- กรองผลลัพธ์ที่โหลดมา

#### Product Table Columns

- Checkbox
- สินค้า
- ราคา
- ยอดขาย/เดือน
- ขายแล้ว
- ค่าคอม
- สต็อก
- ร้านค้า
- อันดับวิดีโอ เมื่อเปิด switch
- ปุ่มเปิดลิงก์สินค้า

### 7.4 Remix วิดีโอรีวิว Shopee

หน้าแบ่งเป็น Control rail ด้านซ้ายและ Workspace ด้านขวา

#### Step 1: ค้นหาสินค้า

- Textarea คีย์เวิร์ดแบบหนึ่งบรรทัดต่อหนึ่งคำ
- ระบบทำงานเรียงจากบรรทัดแรกลงมา
- จำนวนลิงก์ต่อคำค้น: 10, 50, 100, 200, ไม่จำกัด
- ปุ่มเริ่มค้นหาสินค้า
- Status/progress ต่อ keyword

#### Step 2: ตั้งค่าวิดีโอ

- จำนวนวิดีโอต่อสินค้า 1-10 ค่าเริ่มต้น 3
- ความยาว Final 10, 15, 20, 25, 30 วินาที ค่าเริ่มต้น 15
- Smart Montage: สลับช็อตสั้นตามจังหวะ
- ต่อคลิปแบบเดิม
- Smart Montage รักษาเสียงต้นฉบับและสุ่มช็อตจาก Rating API

#### Product Links Panel

- จำนวนสินค้าที่ค้นพบ
- จำนวนเลือกแล้ว
- จำนวนใน Queue
- จำนวนสำเร็จ
- เลือกทั้งหมด
- ส่งที่เลือกเข้า Queue
- ล้างรายการ
- Product list พร้อมชื่อ Shop ID Item ID และลิงก์

#### Queue Process

ปุ่มควบคุม:

- เริ่ม Queue
- พัก
- หยุด
- ลองงานที่พลาดใหม่
- ล้างงานสำเร็จ
- ล้าง Queue

สถานะสรุป:

- ทั้งหมด
- รอคิว
- กำลังทำ
- สำเร็จ
- ล้มเหลว
- Progress percentage

ตัวกรอง Queue:

- ทั้งหมด
- รอคิว
- กำลังทำ
- สำเร็จ
- ล้มเหลว

Queue card แสดงสินค้า thumbnail จำนวนวิดีโอ ความยาว ขั้นตอนปัจจุบัน ผลลัพธ์ และ error/retry

Workflow ที่ UI ต้องสื่อ:

`ค้นลิงก์สินค้า -> เรียก get_ratings ทีละหน้า offset เพิ่ม 6 -> สุ่ม MP4 สูงสุด 10 ไฟล์ -> เลือกข้อความรีวิว 5 ดาวแบบสั้น -> Remix ด้วย FFmpeg -> สร้าง Final video 10-30 วินาที`

### 7.5 Post Shopee(มือถือ)

ใช้ Mobile/ADB posting workspace แบบเดียวกับ TikTok Mobile แต่:

- Label และปลายทางเป็น Shopee
- อ่าน Product ID/ลิงก์จากไฟล์ JS คู่กับ Final video
- ไม่มีหน้า Post Shopee(Web)

## 8. Flow and Grok Video Generation

TikTok และ Shopee แยก queue คนละชุด แต่ใช้ UI pattern เดียวกัน

### 8.1 Main Layout

- คอลัมน์ซ้าย: ภาพรวมคลิป + Queue Items
- คอลัมน์ขวา: Settings + counters + live log + Queue Process
- ความกว้างต้องใช้พื้นที่ desktop อย่างสมดุลและไม่ทำให้ตารางบีบจนอ่านไม่ได้

### 8.2 ภาพรวมคลิป

ตัวเลือกหลัก:

- รูปแบบตัวละคร
- ฉากสำหรับ Gen รูปสมจริง
- ตัวละคร
- อารมณ์ของคลิป
- อารมณ์การพูด

พฤติกรรม:

- แต่ละ selector มี preset ประมาณ 10 แบบ
- ตัวเลือกสุดท้ายคือเพิ่มเอง
- ค่า custom ที่เพิ่มแล้วลบได้
- ปุ่มบันทึกอยู่มุมขวาล่างของ panel
- การบันทึกค่ารวมใช้กับทุก Queue Item

### 8.3 Queue Items

ปุ่มควบคุมด้านบน:

- สร้าง Queue
- สร้างคลิป
- Pause เปลี่ยนเป็น Resume เมื่อหยุดชั่วคราว
- Stop

Product card ต่อรายการ:

- Checkbox สำหรับเลือกส่งสร้าง
- Thumbnail
- Platform badge
- ชื่อสินค้าแบบตัดข้อความ
- Per-card selectors สำหรับ override ค่ารวม
- จำนวนคลิป
- ปุ่ม check-prompt ใต้รูป
- ปุ่มเอา card ออก

กติกา:

- ค่าใน Settings ภาพรวมเป็น default ของทุก card
- ผู้ใช้แก้เฉพาะ card ได้ก่อนกด Run
- ตอน Run ต้องอ่านค่าล่าสุดจาก card
- แสดงประมาณ 5 card แล้วใช้ internal scroll

### 8.4 Check Prompt Modal

- แสดงรูปสินค้าและชื่อสินค้า
- แสดงค่าที่เลือกบน card
- คอลัมน์ซ้าย: Prompt เจนรูป
- คอลัมน์ขวา: Prompt เจนวิดีโอ
- ปิดด้วยปุ่ม X หรือ click outside ตามพฤติกรรม modal มาตรฐาน

### 8.5 Flow Settings

- Provider badge: Google Flow
- Model ภาพ
- Model วิดีโอ
- Aspect
- จำนวนคลิป 1-10
- Save

ค่าเริ่มต้นที่พบ:

- Image model: Nano Banana 2
- Video model: Lite (5 credits)
- Aspect: 9:16
- จำนวนคลิป: 1

### 8.6 Grok Settings

- Provider badge: SuperGrok
- Quality
- Aspect
- Resolution
- Duration
- Save

### 8.7 Queue Process

ส่วนสรุป:

- Total
- Success
- Failed
- Live log หนึ่งบรรทัด
- Open Logs

Queue controls:

- Retry All
- Clear Queue
- Queue count

แต่ละ job แสดง:

- Job ID
- รูปสินค้า
- ชื่อสินค้า
- Status
- Result thumbnail
- Retry เมื่อ failed
- Remove

Status sequence:

`รอคิว -> กำลังเจนรูป -> กำลังเจนวิดีโอ -> กำลัง Extend/รวมคลิปเมื่อมีหลายคลิป -> Complete`

Error sequence:

`Failed -> Retry ได้สูงสุดตาม policy -> ข้ามไปงานถัดไปเมื่อยังไม่สำเร็จ`

ผลลัพธ์:

- วิดีโอสำเร็จแสดง thumbnail พร้อม play icon
- กดแล้วเปิด video player modal
- TikTok ส่งไป `Final-File/TikTok`
- Shopee ส่งไป `Final-File/Shopee`
- ไฟล์ JS metadata ต้องชื่อคู่กับวิดีโอ
- Temp files ใน `flow-results` ล้างหลังจบ order
- หลายคลิปใช้คลิปแรกเต็มและตัด 1 วินาทีแรกของคลิปถัดไปก่อน merge

## 9. ADB Connect

หน้า ADB ใช้สองคอลัมน์:

- ซ้ายกว้าง: Managed Devices
- ขวาแคบ: Connected Devices (ADB)

Sidebar ของ ADB มีเฉพาะ:

- เชื่อม ADB
- Logs
- Downloads
- Settings

ไม่มีเมนู Post TikTok ใน ADB sidebar

### 9.1 Managed Devices

Header controls:

- ซ่อน Offline / แสดง Offline
- Filter

Filter options:

- ลำดับเดิม
- ออนไลน์ก่อน
- ออฟไลน์ก่อน
- ชื่อ A-Z
- อัปเดตล่าสุด

Managed device card:

- ชื่ออุปกรณ์ที่แก้ไขได้
- Model
- Serial/UDID
- ADB socket
- Last check
- Online/Offline badge
- เปิด shell/device command
- Refresh
- Edit
- Move up
- Move down

### 9.2 Connected Devices (ADB)

- Header: Connected Devices (ADB)
- Description: Raw ADB socket detection
- Scan Bus
- Raw device list
- ADB state เช่น device, unauthorized, offline
- Manage Device

กติกา:

- Scan Bus ต้องอ่านสถานะจริงจาก ADB
- Device ที่ย้ายเข้า Managed แล้วต้องหายจาก Connected list
- Managed card ต้องเปลี่ยน Offline เมื่อ device ไม่อยู่ในผล scan ล่าสุด
- ลำดับ Managed cards บันทึกได้

## 10. Logs

Logs ใช้ custom modal ไม่ใช้หน้าต่าง browser มาตรฐาน

องค์ประกอบ:

- Backend Trace
- Total log lines
- Info count
- Warning count
- Error count
- Refresh
- Clear
- Close
- Scrollable log cards

Log card แสดง:

- Level
- Source เช่น server, extension, flow, mobile
- Message
- Time
- JSON payload หรือรายละเอียดเบื้องหลัง

Live log ในหน้า workflow ต้องมีความสูงหนึ่งบรรทัดและ ellipsis ไม่ดัน layout ให้สูง

## 11. Downloads and Settings

- Downloads เป็น entry point สำหรับไฟล์ผลลัพธ์
- Settings เป็น entry point สำหรับค่าระบบ
- ใน UI ปัจจุบันสองเมนูนี้เป็นเมนูถาวรด้านล่าง sidebar
- ห้ามเอาออก แม้เนื้อหาบางส่วนยังเป็น placeholder หรือกำลังพัฒนา

## 12. Shared Modals and States

Modal ที่ระบบต้องมี:

- Account picker
- Channel cookie detail
- Delete channel confirmation
- Delete Showcase confirmation
- Completed video picker
- Check Prompt
- Video player
- Logs
- Shopee video ranking
- Error detail

สถานะมาตรฐาน:

| State | รูปแบบ |
|---|---|
| Idle | เทากลาง/ข้อความพร้อมทำงาน |
| Loading | Spinner + ข้อความว่ากำลังทำอะไร |
| Queued | Badge สีอ่อน |
| Running | Accent + progress |
| Paused | Warning tone |
| Complete | เขียว |
| Failed | แดง + Retry |
| Online | จุดเขียว + Online |
| Offline | จุดแดง + Offline |
| Cookie valid | ใช้ได้ |
| Cookie expired | หมดอายุ + Refresh |

ทุก action ที่ใช้เวลาต้องแสดงข้อความแบบระบุขั้นตอน เช่น:

- กำลังดึงสินค้า
- กำลังค้นหาลิงก์
- กำลังโหลดวิดีโอ
- กำลังเจนรูป
- กำลังเจนวิดีโอ
- กำลังรวมคลิป
- กำลังโพสต์
- Complete

## 13. Responsive and Layout Rules

- Desktop เป็น viewport หลัก
- Sidebar ต้องคงความกว้างคงที่และไม่ทับ content
- Topbar ต้องไม่บีบ Serial/Active controls จนข้อความล้น
- Panel สองคอลัมน์ต้อง stack เมื่อพื้นที่แคบ
- ตารางต้องเลื่อนแนวนอนภายใน panel เมื่อจำเป็น
- Queue Item แสดงประมาณ 5 card ก่อน scroll
- Queue Process แสดงประมาณ 8 card ก่อน scroll
- Modal ต้องมี max-width/max-height และ scroll ภายใน
- ชื่อสินค้าต้องใช้ line clamp
- Button text ต้องไม่ล้นหรือเปลี่ยนความสูงโดยไม่ตั้งใจ
- ไม่ใช้ font size ที่ scale ตาม viewport width

## 14. Google Stitch Handoff Rules

ให้ Google Stitch ปรับ UI ได้ภายใต้เงื่อนไขต่อไปนี้:

1. รักษา route และ platform separation ทั้งหมด
2. รักษาปุ่มและ controls ทุกตัวในเอกสาร
3. รักษา queue, retry, pause, stop, clear และ status ทุกหน้า
4. รักษา Channel cache/cookie flow แบบ manual
5. รักษา account picker จาก Channel ใน TikTok Showcase และ TikTok Post Web
6. รักษา Shopee search filters และ video ranking switch
7. รักษา Shopee Remix keyword-to-final workflow
8. รักษา ADB Managed/Connected separation
9. รักษา Logs, Downloads และ Settings
10. ห้ามสร้าง card ซ้อน card โดยไม่จำเป็น
11. ห้ามเพิ่ม marketing hero บนหน้าปฏิบัติงาน
12. ใช้ภาษาไทย UTF-8 และตรวจ mojibake ทุกหน้า

## 15. Acceptance Checklist

- [ ] Home มี TikTok, Shopee และ ADB ครบ
- [ ] TikTok sidebar มี 6 workflow pages ครบ
- [ ] Shopee sidebar มี 6 workflow pagesครบ และไม่มี Post Web
- [ ] Channel แสดงเฉพาะ TikTok
- [ ] Story ไม่แสดงใน navigation
- [ ] Serial activation controls ยังอยู่บน topbar
- [ ] Showcase input, account picker, actions และ results ครบ
- [ ] Shopee product search filters, CSV, table และ ranking switch ครบ
- [ ] Flow/Grok Queue Items, Settings, Logs และ Queue Process ครบ
- [ ] TikTok Web upload, completed picker, queue และ post settings ครบ
- [ ] Shopee Remix search, rating videos, FFmpeg settings และ queue ครบ
- [ ] Mobile posting controls ครบ
- [ ] ADB Managed/Connected device controls ครบ
- [ ] Custom confirmation modal ใช้แทน browser confirm
- [ ] Live log ไม่เกินหนึ่งบรรทัด
- [ ] ไม่มี mojibake
- [ ] ไม่มีข้อความล้น card, button, modal หรือ table

