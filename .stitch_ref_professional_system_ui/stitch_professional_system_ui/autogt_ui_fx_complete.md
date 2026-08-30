# AutoGT Pro UI / FX Complete Spec

เอกสารนี้ใช้เป็น ref สำหรับทำ UI ใหม่ใน Google Stitch หรือเครื่องมือออกแบบอื่น โดยมีเงื่อนไขสำคัญคือ **ทำ UI ให้สวยขึ้นได้ แต่ห้ามทำ function หาย ห้ามลบปุ่ม ห้ามเปลี่ยน `id` และ `data-*` ที่ JavaScript ใช้อยู่**

## กฎหลักสำหรับคนทำ UI

1. ใช้ UTF-8 ทุกไฟล์
2. ไม่มี login
3. เปลี่ยน layout, font, spacing, color, card, panel ได้
4. ห้ามลบปุ่มเดิม แม้บางปุ่มยังเป็น placeholder
5. ห้ามเปลี่ยนชื่อ `id` ของ element
6. ห้ามเปลี่ยน `data-route`, `data-mode-page`, `data-open-logs`, `data-*` ที่ใช้กับ click handler
7. ห้ามลบ `details` สำหรับ JSON Debug
8. ห้ามลบ Live log, Logs modal, Retry, Stop, Pause/Resume
9. ปุ่มทุกปุ่มต้องมี state ครบ: normal, hover, disabled, loading/running ถ้ามี
10. Card สินค้าต้องกดทั้ง card เพื่อ select ได้ ไม่ใช่กดได้เฉพาะ checkbox
11. Selection ใน Queue Item card ต้องกดได้ และเก็บค่าของ card นั้นแยกจาก Setting กลาง
12. Setting กลางใช้ตั้งค่าทุกคิว แต่ card แต่ละใบต้อง override ค่าเฉพาะตัวเองได้
13. UI ต้องรองรับหน้าจอ desktop เป็นหลัก และ responsive ได้

## Theme ที่ต้องการ

- Style: modern, clean, automation dashboard
- Tone: light theme, white/soft cream/gold/black, ใช้เขียวสำหรับ success และแดงสำหรับ failed
- Font: ใช้ font ที่รองรับไทย เช่น `Prompt`, `Noto Sans Thai`, `Segoe UI`
- Border radius: 8px เป็นหลัก
- Layout: โปร่ง อ่านง่าย แต่ไม่ใช่ landing page
- หลีกเลี่ยง card ซ้อน card มากเกินไป
- ปุ่มควรมี icon + label
- Logs และ Queue ต้อง scan ง่าย

## โครงสร้าง App

```text
AutoGT Pro
├─ Top Main Menu
│  ├─ ขายสินค้า TikTok
│  ├─ ขายสินค้า Shopee
│  ├─ สร้าง Story
│  └─ เชื่อม ADB
│
├─ Left Unit Menu
│  ├─ เปลี่ยนตาม main mode
│  ├─ TikTok unit menu
│  ├─ Shopee unit menu
│  ├─ Story unit menu
│  └─ ADB unit menu
│
└─ Main Content
   ├─ ดึงสินค้า
   ├─ สร้างวิดีโอ Flow
   ├─ สร้างวิดีโอ Grok
   ├─ Remixวิดีโอรีวิว
   ├─ Post Web
   ├─ Post Mobile
   └─ Logs / Downloads / Settings
```

## Top Main Menu

ต้องมีเสมอทุกหน้าใน workspace

| UI | Route / Attribute | FX |
|---|---|---|
| AutoGT Pro logo | `data-route="home"` | กลับหน้าแรก |
| ขายสินค้า TikTok | `data-route="tiktok-shop"` | เปิด TikTok workspace |
| ขายสินค้า Shopee | `data-route="shopee-shop"` | เปิด Shopee workspace |
| สร้าง Story | `data-route="story-maker"` | เปิด Story workspace |
| เชื่อม ADB | `data-route="adb-connect"` | เปิดหน้า ADB / Mobile bridge |
| Extension status pill | `data-extension-status`, `data-extension-label` | แสดง connected/offline |
| Search systems | input ใน `.search-box` | ช่องค้นหา UI/global placeholder ต้องคงไว้ |
| Connect Account | button ไม่มี id | คงไว้เป็นปุ่ม action placeholder |
| Notifications | `.icon-btn` | คงไว้ |
| Avatar A | `.avatar` | คงไว้ |

## Left Unit Menu

### TikTok Unit Menu

| Label | Route | FX |
|---|---|---|
| ดึงสินค้าShowcase | `tiktok-shop` | หน้าโหลดสินค้า TikTok |
| สร้างวิดีโอ Flow | `tiktok-flow-video` | หน้า Gen Flow สำหรับ TikTok |
| สร้างวิดีโอ Grok | `tiktok-grok-video` | หน้า Gen Grok สำหรับ TikTok |
| Remixวิดีโอรีวิว | `tiktok-remix-review` | หน้า remix review |
| Post TikTok(Web) | `tiktok-post-web` | หน้าโพสต์เว็บ TikTok |
| Post TikTok(มือถือ) | `tiktok-post-mobile` | หน้าโพสต์มือถือ TikTok |

### Shopee Unit Menu

| Label | Route | FX |
|---|---|---|
| ดึงสินค้าShopee | `shopee-shop` | หน้าโหลดสินค้า Shopee |
| สร้างวิดีโอ Flow | `shopee-flow-video` | หน้า Gen Flow สำหรับ Shopee |
| สร้างวิดีโอ Grok | `shopee-grok-video` | หน้า Gen Grok สำหรับ Shopee |
| Remixวิดีโอรีวิว | `shopee-remix-review` | หน้า remix review |
| Post Shopee(Web) | `shopee-post-web` | หน้าโพสต์เว็บ Shopee |
| Post Shopee(มือถือ) | `shopee-post-mobile` | หน้าโพสต์มือถือ Shopee |

### Bottom Menu

ต้องอยู่ล่างสุดของ sidebar ทุก mode

| Label | Attribute | FX |
|---|---|---|
| Logs | `data-open-logs` | เปิด Logs modal |
| Downloads | `href="#downloads"` | พื้นที่ดาวน์โหลด / route placeholder |
| Settings | `href="#settings"` | พื้นที่ตั้งค่า / route placeholder |

## Page: ดึงสินค้า TikTok Showcase

Route: `#tiktok-shop`

### Header

- Eyebrow: `TiktokCart Showcase Flow`
- Title: `ดึงสินค้า Showcase`
- Selected count: `#selectedCount`
- Warning bar:
  - `data-tiktok-warning`
  - `data-open-tiktok`
  - ถ้า extension มี TikTok cookie แล้ว warning ต้องซ่อน

### Inputs

| Element | ID | FX |
|---|---|---|
| Product URLs textarea | `tiktokLinkUrls` | ใส่ลิงก์หลายบรรทัด / product id |
| Search product | `productSearch` | ค้นหาสินค้าที่ดึงมา |
| Raw JSON | `rawJson` | แสดงผล debug JSON |

### Buttons

| Button | ID / Attribute | Endpoint / Function |
|---|---|---|
| ดึงสินค้าจากลิงก์ | `checkLinksBtn` | `checkTikTokLinks()` → `/api/tiktok/links/check` |
| ดึงข้อมูล Showcase | `loadShowcaseBtn` | `loadShowcaseProducts()` → `/api/tiktok/showcase/pull` |
| ล้าง | `clearShowcaseBtn` | ล้างรายการ TikTok |
| เลือกทั้งหมด | `toggleSelectBtn` | select/unselect product cards |
| คัดลอกลิงก์ที่เลือก | `copySelectedBtn` | copy selected product links |
| เพิ่มไปยังโชว์เคส | `addShowcaseSelectedBtn` | `/api/tiktok/showcase/add` |
| ส่งสินค้าไป Queue | `queueSelectedBtn` | ส่งสินค้าที่เลือกไป Queue Items ของ TikTok |
| ลบสินค้าที่เลือก | `deleteSelectedBtn` | ลบรายการที่เลือก |
| ดูผลลัพธ์ JSON Debug | `<details data-debug-json>` | เปิด/ปิด JSON debug |

### Product Card ต้องแสดง

- Checkbox
- รูปสินค้า
- ชื่อสินค้า
- Product ID
- ราคา
- ค่าคอม
- % คอม
- stock/status
- source link
- platform badge: TikTok
- กดตรงไหนของ card ก็ select ได้

## Page: ดึงสินค้า Shopee

Route: `#shopee-shop`

### Inputs

| Element | ID | FX |
|---|---|---|
| Product URLs textarea | `shopeeLinkUrls` | ใส่ Shopee links หลายบรรทัด |
| Search product | `shopeeProductSearch` | ค้นหาสินค้าที่ดึงมา |
| Raw JSON | `shopeeRawJson` | แสดงผล debug JSON |

### Buttons

| Button | ID | Endpoint / Function |
|---|---|---|
| ดึงสินค้าจากลิงก์ | `checkShopeeLinksBtn` | `checkShopeeLinks()` → `/api/shopee/links/check` |
| ล้าง | `clearShopeeBtn` | ล้างรายการ Shopee |
| เลือกทั้งหมด | `shopeeToggleSelectBtn` | select/unselect product cards |
| คัดลอกลิงก์ที่เลือก | `shopeeCopySelectedBtn` | copy selected Shopee links |
| ส่งสินค้าไป Queue | `shopeeQueueSelectedBtn` | ส่งสินค้าที่เลือกไป Queue Items ของ Shopee |
| ลบสินค้าที่เลือก | `shopeeDeleteSelectedBtn` | ลบรายการที่เลือก |
| ดูผลลัพธ์ JSON Debug | `<details data-debug-json>` | เปิด/ปิด JSON debug |

### Product Card ต้องแสดง

- Checkbox
- รูปสินค้า
- ชื่อสินค้า
- Product ID / item id
- ราคา
- ค่าคอม
- % คอม
- shop/sales ถ้ามี
- source link
- platform badge: Shopee
- กดตรงไหนของ card ก็ select ได้

## Page: สร้างวิดีโอ Flow

Routes:

- `#tiktok-flow-video`
- `#shopee-flow-video`

หน้าของ TikTok และ Shopee ใช้ layout เดียวกัน แต่ queue แยก platform กัน

### Layout

```text
Main Content
├─ Left column
│  ├─ ภาพรวมคลิป
│  ├─ ปุ่ม Setทุกคิว
│  ├─ Action row: ล้าง Queue / สร้างคลิป / Pause / Stop
│  └─ Queue Items cards
│
└─ Right column
   ├─ Setting
   ├─ Stats cards
   ├─ Live log
   └─ Queue Process
```

### ภาพรวมคลิป

ใช้ตั้งค่าทุกคิว

| Field | ID | Rule |
|---|---|---|
| รูปแบบตัวละคร | `clipCharacterStyle` | selection + เพิ่มเอง |
| ฉากสำหรับ Gen รูปสมจริง | `clipSceneStyle` | selection + เพิ่มเอง |
| ตัวละคร | `clipCharacter` | selection + เพิ่มเอง |
| อารมณ์ของคลิป | `clipMood` | selection + เพิ่มเอง |
| อารมณ์การพูด | `clipVoiceMood` | selection + เพิ่มเอง |

### ปุ่มลบ option custom

ปุ่มลบต้องขึ้นเฉพาะกรณีเลือก option ที่เพิ่มเองเท่านั้น

| Button | Attribute | FX |
|---|---|---|
| ลบ custom รูปแบบตัวละคร | `data-delete-option="clipCharacterStyle"` | ลบ option custom |
| ลบ custom ฉาก | `data-delete-option="clipSceneStyle"` | ลบ option custom |
| ลบ custom ตัวละคร | `data-delete-option="clipCharacter"` | ลบ option custom |
| ลบ custom อารมณ์คลิป | `data-delete-option="clipMood"` | ลบ option custom |
| ลบ custom อารมณ์การพูด | `data-delete-option="clipVoiceMood"` | ลบ option custom |

### Buttons หลักของ Queue Items

| Button | ID | FX |
|---|---|---|
| Setทุกคิว | `applyClipOverviewBtn` | เอาค่า overview ไปใส่ทุก card ใน Queue Items |
| ล้าง Queue | `clearFlowQueueBtn` | ล้าง Queue Items |
| สร้างคลิป | `createFlowClipsBtn` | สร้าง Queue Process จากสินค้าที่เลือก |
| Pause / Resume | `pauseFlowQueueBtn` | หยุดหลัง step ปัจจุบัน / เริ่มต่อ |
| Stop | `stopFlowQueueBtn` | หยุดทันที |

### Queue Item Card

ทุก card ต้องมี

- Checkbox เลือกส่งสร้าง
- รูปสินค้า
- ปุ่ม `check-prompt`
- platform badge: TikTok / Shopee
- ชื่อสินค้า
- Selection ของ card เอง
- ปุ่มลบ card

### Selection ใน Queue Item Card

ต้องแก้ได้ทุก card และบันทึกค่าเฉพาะ card นั้น

| Field | Meaning |
|---|---|
| รูปแบบตัวละคร | character style |
| ฉาก | scene style |
| ตัวละคร | character |
| อารมณ์คลิป | mood |
| อารมณ์การพูด | voice mood |
| จำนวนคลิป | 1-10 clip |

### ปุ่มใน Queue Item Card

| Button / Control | Attribute / Class | FX |
|---|---|---|
| Checkbox | `.flow-create-check input` | เลือกว่าจะส่งสร้างหรือไม่ |
| check-prompt | `.flow-card-prompt-btn` / dynamic button | เปิด prompt modal |
| Remove | `.flow-remove-btn` | ลบ card ออกจาก Queue Items |
| Select fields | `.flow-card-select-field select` | เปลี่ยนค่าเฉพาะ card |

### Check Prompt Modal

Dynamic modal: `#flowPromptModal`

ต้องมี

- รูปสินค้า
- ชื่อสินค้า
- meta ของ selection
- Prompt เจนรูป
- Prompt เจนวิดีโอ
- ปุ่มปิด `data-flow-prompt-close`
- กด Esc ปิดได้

### Setting Panel

หัวข้อ: `Setting`

#### Google Flow Setting

| Field | ID | FX |
|---|---|---|
| Model เจนภาพ | `flowImageModel` | เลือก image model |
| Model เจนวิดีโอ | `flowVideoModel` | เลือก video model |
| ขนาด Aspect | `flowAspect` | เช่น 9:16 |
| จำนวนคลิป (1-10) | `flowSceneCount` | ค่า default สำหรับ Queue Item |
| บันทึก | `saveFlowSettingsBtn` | save settings |

#### จำนวนคลิป Logic

```text
1 คลิป
→ Flow ปกติ
→ Gen image
→ Gen video
→ Download result
→ Complete

2-10 คลิป
→ Flow Extend Clip
→ Gen image
→ Gen video clip 1
→ Extend clip ต่อจาก mediaId + sceneId เดิม
→ Download clip 1, clip 2, ... clip N
→ Merge final
   - clip 1 เก็บเต็ม
   - clip 2 ขึ้นไปตัด 1 วินาทีแรกออก
→ Save final mp4
→ Save JS metadata
→ Complete
```

### Queue Process

ต้องแสดงด้านขวาใต้ Live log

| Column | Meaning |
|---|---|
| Job-ID | id งาน เช่น `#FJ-xxxxx-01` |
| รูปสินค้า | ตอนแรกใช้รูปสินค้า, หลังเจนรูปแล้วแสดงรูปที่เจนได้ |
| ชื่อสินค้า | ชื่อสินค้าจาก Queue Item |
| สถานะ | queued / กำลังเจนรูป / กำลังเจนวิดีโอ / กำลังรวมคลิป / complete / ไม่สำเร็จ |
| ผลลัพธ์ | thumbnail video มีปุ่ม play |

### Stats เหนือ Queue Process

| Metric | ID |
|---|---|
| ทั้งหมด | `flowTotalJobs` |
| สำเร็จ | `flowDoneJobs` |
| ไม่สำเร็จ | `flowFailedJobs` |

### Live Log

| Element | ID / Attribute | FX |
|---|---|---|
| Live log text | `flowLiveLogText` | แสดง log ล่าสุดแบบไม่ยืด UI |
| เปิด Logs | `data-open-logs` | เปิด logs modal |

### Queue Process Buttons

| Button | ID / Attribute | FX |
|---|---|---|
| Retry All | `retryAllFlowJobsBtn` | retry งาน failed/stopped ทั้งหมด |
| Retry รายงาน | `data-flow-job-retry` | retry เฉพาะ job |
| ลบ job | `data-flow-job-remove` | ลบ job |
| Thumbnail video | `data-media`, `data-media-type="video"` | เปิด video lightbox |

### Flow Endpoints

| Step | Endpoint |
|---|---|
| Gen image / video / extend | `/api/flow/generate` |
| Recover result | `/api/flow/results?jobId=...` |
| Merge scenes | `/api/flow/finalize-scenes` |
| Logs | `/api/ui-log`, `/api/logs` |

### Output Files

| Type | Folder |
|---|---|
| Flow temp results | `lib/media-core/flow-results` |
| Final video | `Final-File` |
| Final metadata JS | `Final-File-JS` |

JS metadata ต้องชื่อเดียวกับ final video และเก็บข้อมูล:

- productName
- productId
- sourceUrl
- platform
- caption / prompt summary
- final video path
- jobId

## Page: สร้างวิดีโอ Grok

Routes:

- `#tiktok-grok-video`
- `#shopee-grok-video`

หน้าตาเหมือน Flow ทุกอย่าง แต่ Setting ใช้ของ Grok

### Grok Setting

| Field | ID |
|---|---|
| Image quality | `grokImageQuality` |
| Aspect | `grokAspect` |
| Resolution | `grokResolution` |
| Duration | `grokDuration` |
| บันทึก | `saveFlowSettingsBtn` |

### Grok FX

- ใช้ Queue Items เหมือน Flow
- ใช้ Queue Process เหมือน Flow
- ใช้ Check Prompt เหมือน Flow
- ใช้ Logs เหมือน Flow
- แยก storage จาก Flow ด้วย generator mode = `grok`

## Page: Post TikTok(Web)

Route: `#tiktok-post-web`

### Clips to Post

| Button / Input | ID | FX |
|---|---|---|
| Upload file | `postClipUploadBtn` | เปิด file picker |
| File input | `postClipFileInput` | รับ video multiple |
| Pick from generated clips | `postClipPickBtn` | เปิด modal เลือกคลิปที่สร้างเสร็จแล้ว |
| Clip count | `postClipCount` | จำนวน clips |
| Clip list | `postClipList` | แสดง clips ที่เตรียมโพสต์ |

Endpoint:

- `/api/upload-clip`

### Post Settings

| Field | ID | FX |
|---|---|---|
| Publish mode | `postPublishMode` | โพสต์เลย / schedule / draft ตาม logic |
| Schedule at | `postScheduleAt` | วันที่เวลา |
| Schedule gap | `postScheduleGap` | ระยะห่าง schedule |
| Product select | `postProductSelect` | เลือกสินค้าที่จะผูกกับคลิป |
| Caption template | `postCaptionTemplate` | caption default |
| Hashtags | `postHashtags` | hashtag |
| AI-generated label | `postAiLabel` | checkbox |
| Disclosure | `postDisclose` | checkbox |
| Your brand | `postYourBrand` | checkbox |
| Branded content | `postBrandedContent` | checkbox |
| Save settings | `postSaveSettingsBtn` | save local setting |

### Queue Post

| Button | ID / Attribute | FX |
|---|---|---|
| Retry All | `postRetryAllBtn` | retry failed/stopped post jobs |
| Add Queue | `postAddQueueBtn` | เพิ่ม clips เข้า Queue Post |
| Run | `postRunQueueBtn` | เริ่มโพสต์ |
| Stop | `postStopQueueBtn` | หยุด queue |
| Clear | `postClearQueueBtn` | ล้าง queue |
| Retry per job | `data-post-job-retry` | retry ราย job |
| Remove per job | `data-post-job-remove` | ลบ job |
| Thumbnail video | `data-media` | เปิด video lightbox |

Endpoint:

- `/api/tiktok/post-web/publish`

### Stats

| Metric | ID |
|---|---|
| Total jobs | `postTotalJobs` |
| Done jobs | `postDoneJobs` |
| Failed jobs | `postFailedJobs` |
| Queue count | `postQueueCount` |

## Page: Post TikTok(มือถือ)

Route: `#tiktok-post-mobile`

ใช้ ADB mobile automation

### Top Summary

| Metric | ID |
|---|---|
| Channels | `mobileChannelMetric` |
| Library videos | `mobileVideoMetric` |
| Queue | `mobileQueueMetric` |
| Error | `mobileErrorMetric` |
| ADB status | `mobileAdbStatus` |

### Mobile Queue Buttons

| Button | ID | FX |
|---|---|---|
| Scan Uploads | `mobileScanUploadsBtn` | scan library/upload folder |
| Random Distribute | `mobileRandomBtn` | random assign videos/channels |
| Auto random ON/OFF | `mobileAutoRandomBtn` | toggle auto random |
| Queue Selected | `mobileQueueSelectedBtn` | ส่ง selected library + channel เข้า queue |
| Queue All | `mobileQueueAllBtn` | ส่งทั้งหมดเข้า queue |
| Start All | `mobileStartAllBtn` | เริ่ม automation ทุก queue |
| Stop All | `mobileStopAllBtn` | หยุด automation |
| Clear Queue | `mobileClearQueueBtn` | ล้าง queue |
| Clear Time Set | `mobileClearTimeSetBtn` | ล้างเวลาที่ตั้ง |
| Clear History | `mobileClearHistoryBtn` | ล้าง history |

### Schedule Tools

| Control | ID | FX |
|---|---|---|
| Select All | `mobileSelectAllQueueBtn` | เลือก queue ทั้งหมด |
| Clear Queue | `mobileScheduleClearQueueBtn` | ล้าง queue |
| Date time | `mobileScheduleAt` | ตั้งเวลาโพสต์ |
| Interval minute | `mobileIntervalMinutes` | ตั้ง interval |
| Set | `mobileSetScheduleBtn` | apply time set |

### Live Logs

| Button / Element | ID / Attribute | FX |
|---|---|---|
| Mobile live log | `mobileLiveLogText` | แสดง log ล่าสุด |
| Floating logs | `mobileToggleFloatLogsBtn` | เปิด log ลอย |
| Refresh floating logs | `data-mobile-refresh-float-logs` | refresh |
| Clear floating logs | `data-mobile-clear-float-logs` | clear |
| Open modal logs | `data-mobile-open-modal-logs` | เปิด Logs modal |
| Close floating logs | `data-mobile-close-float-logs` | ปิด floating logs |

### Channel Panel

ต้องอยู่ฝั่งเดียวกับ Library และแบ่งพื้นที่:

```text
Right column
├─ Channel ครึ่งบน
└─ Library ครึ่งล่าง
```

| Control | ID | FX |
|---|---|---|
| Scan ADB | `mobileScanAdbBtn` | `/api/adb/devices` |
| Hide offline | `mobileHideOffline` | ซ่อน channel offline |
| Channel name | `mobileChannelName` | ชื่อ channel |
| UDID | `mobileChannelUdid` | device id / ip |
| Add channel | submit `mobileChannelForm` | เพิ่ม channel |
| Device list | `mobileDeviceList` | แสดง device ที่ scan เจอ |
| Channel list | `mobileChannelList` | แสดง channels |

### Library Panel

| Control | ID | FX |
|---|---|---|
| Scan Library | `mobileScanLibraryBtn` | `/api/mobile/library/scan` |
| Clear Selection | `mobileClearSelectionBtn` | clear selected videos |
| Search library | `mobileLibrarySearch` | ค้นหาวิดีโอ |
| Library list | `mobileLibraryList` | แสดงวิดีโอจาก Final-File |

### Mobile Queue Row

ต้องแสดง:

- checkbox
- video thumbnail
- video name
- product info จาก `Final-File-JS`
- channel
- schedule
- status
- result/action
- remove

Endpoint:

- `/api/mobile/post/run`

## Page: Post Shopee(มือถือ)

Route: `#shopee-post-mobile`

ใช้ UI และ function เดียวกับ TikTok mobile แต่ platform = Shopee

ต้องต่างกัน:

- label เป็น Shopee
- package/app target เป็น Shopee
- queue storage แยกจาก TikTok
- ใช้ metadata จาก `Final-File-JS`

Endpoint:

- `/api/mobile/post/run`

## Page: Post Shopee(Web)

Route: `#shopee-post-web`

ใช้ layout แบบ Post Web ได้ แต่ต้องแยก Shopee platform ไว้สำหรับต่อยอด

ต้องคงไว้:

- Route
- Sidebar item
- Placeholder content ถ้ายังไม่ implement
- ห้ามลบออกจากเมนู

## Page: Remixวิดีโอรีวิว

Routes:

- `#tiktok-remix-review`
- `#shopee-remix-review`

ยังเป็น unit ที่ต้องคง route และ menu ไว้ ห้ามลบ

UI ที่ควรเตรียม:

- Input video/source
- Extract script
- Remix prompt
- Output queue
- Result video
- Logs

## Page: สร้าง Story

Route: `#story-maker`

ยังเป็น main mode ที่ต้องคงไว้ ห้ามลบ

UI ที่ควรเตรียม:

- Story source
- Product/story queue
- Generate story
- Result list
- Export/Post

## Page: เชื่อม ADB

Route: `#adb-connect`

ใช้ Mobile Post workspace เป็นหลัก

ต้องมี:

- Scan ADB
- Channel
- Library
- Queue
- Logs
- Start/Stop mobile automation

## Logs Modal

Dynamic modal: `#logsModal`

เปิดได้จากทุก `data-open-logs`

### Buttons

| Button | Attribute | FX |
|---|---|---|
| Close | `data-close-logs` | ปิด modal |
| Refresh | `data-refresh-logs` | refresh logs |
| Clear | `data-clear-logs` | `/api/logs/clear` |

### Content

- Summary: log lines, info, warn, error
- Log rows จาก `/api/logs?limit=300`
- backend detail JSON
- ต้องแสดงข้อความ code เบื้องหลัง ไม่ใช่ข้อความสรุปสวย ๆ อย่างเดียว

## Video / Media Lightbox

Dynamic modal: `#flowMediaLightbox`

ใช้กับ Flow result, Post clips, Mobile library/queue

### Controls

| Control | Attribute | FX |
|---|---|---|
| Close | `data-flow-media-close` | ปิด video modal |
| Open file | `data-flow-media-open` | เปิดไฟล์วิดีโอ |
| Video player | `<video controls autoplay playsinline preload="metadata">` | เล่นวิดีโอ |

## Extension Status

Endpoints:

- `/api/extension-status`
- `/api/browser-capture/latest?provider=tiktok`
- `/api/browser-capture/latest?provider=shopee`

ต้องแสดง:

- Extension connected/offline
- TikTok cookie status
- Shopee cookie status
- Flow / labs.google signed-in status
- Re-connect จาก extension popup

## API / Endpoint Summary

| Area | Endpoint | Used by |
|---|---|---|
| Health | `/api/health` | server status |
| Extension status | `/api/extension-status` | status pill |
| Browser capture | `/api/browser-capture` | extension post capture |
| Latest capture | `/api/browser-capture/latest` | app checks cookies |
| Logs | `/api/logs` | Logs modal |
| Clear logs | `/api/logs/clear` | Logs modal clear |
| UI log | `/api/ui-log` | live log |
| TikTok showcase | `/api/tiktok/showcase/pull` | ดึง Showcase |
| TikTok add showcase | `/api/tiktok/showcase/add` | เพิ่มไปยังโชว์เคส |
| TikTok link check | `/api/tiktok/links/check` | ดึงจากลิงก์ |
| Shopee link check | `/api/shopee/links/check` | ดึงสินค้า Shopee |
| Shopee progress | `/api/shopee/progress` | progress check |
| Flow generate | `/api/flow/generate` | image/video/extend |
| Flow results | `/api/flow/results` | recover media |
| Flow finalize | `/api/flow/finalize-scenes` | merge scenes |
| Upload clip | `/api/upload-clip` | Post Web clips |
| TikTok web post | `/api/tiktok/post-web/publish` | Post TikTok Web |
| ADB devices | `/api/adb/devices` | Scan ADB |
| Mobile library | `/api/mobile/library/scan` | Scan Final-File |
| Mobile post | `/api/mobile/post/run` | Post mobile TikTok/Shopee |

## Status Text Standard

ใช้สถานะเหล่านี้ให้ชัดเจน และเปลี่ยนบ่อยใน Live log

```text
รอเริ่มงาน
กำลังเจนรูป
เจนรูปสำเร็จ
กำลังเจนวิดีโอ
กำลังโหลดวิดีโอ
กำลังเตรียมคลิปสำหรับรวม
กำลังรวมคลิป
รวมคลิปเสร็จแล้ว
Complete
ไม่สำเร็จ
หยุดแล้ว
```

กฎสำคัญ:

- ถ้ายัง merge ไม่เสร็จ ห้ามขึ้น `Complete`
- ถ้า error หรือ stopped ต้องขึ้นปุ่ม `Retry`
- ถ้ามี error หลายงาน ต้องเปิด `Retry All`
- กำลังรวมคลิปใช้เฉพาะจำนวนคลิปมากกว่า 1

## Flow แบบลูกศร

### 1 คลิป

```text
เลือกสินค้า
→ ส่งเข้า Queue Items
→ กดสร้างคลิป
→ Queue Process created
→ ส่งรูปสินค้า + prompt ไป /api/flow/generate mediaType=image
→ ได้ generated image
→ แสดง generated image ใน Queue Process
→ ส่ง generated image + video prompt ไป /api/flow/generate mediaType=video
→ ดาวน์โหลดวิดีโอ
→ บันทึกลง lib/media-core/flow-results
→ copy/metadata ไป Final-File และ Final-File-JS
→ Complete
```

### 2-10 คลิป

```text
เลือกสินค้า
→ ส่งเข้า Queue Items
→ ตั้งจำนวนคลิป 2-10
→ กดสร้างคลิป
→ Gen image
→ Gen video clip 1
→ Extend clip 2 จาก mediaId + sceneId ของคลิปก่อนหน้า
→ Extend clip 3...N
→ Download ทุกคลิป
→ /api/flow/finalize-scenes
→ media-core merge
   → clip 1 ไม่ตัด
   → clip 2-N ตัด 1 วินาทีแรก
   → concat เป็น final mp4
→ Save Final-File
→ Save Final-File-JS
→ Complete
```

## ห้ามทำหายเด็ดขาด

รายการนี้ต้องอยู่ครบหลังออกแบบใหม่

- Main menu: TikTok, Shopee, Story, ADB
- Sidebar unit menu ทุก route
- Logs / Downloads / Settings ด้านล่าง
- Extension status
- Search systems
- Connect Account
- Notifications
- Avatar
- TikTok warning + เปิด TikTok เพื่อจับ cookie
- TikTok link textarea
- TikTok ดึงสินค้าจากลิงก์
- TikTok ดึงข้อมูล Showcase
- TikTok ล้าง
- TikTok เลือกทั้งหมด
- TikTok คัดลอกลิงก์
- TikTok เพิ่มไปยังโชว์เคส
- TikTok ส่งสินค้าไป Queue
- TikTok ลบสินค้า
- TikTok JSON Debug
- Shopee link textarea
- Shopee ดึงสินค้าจากลิงก์
- Shopee ล้าง
- Shopee เลือกทั้งหมด
- Shopee คัดลอกลิงก์
- Shopee ส่งสินค้าไป Queue
- Shopee ลบสินค้า
- Shopee JSON Debug
- Flow/Grok ภาพรวมคลิป
- Flow/Grok Setทุกคิว
- Flow/Grok ล้าง Queue
- Flow/Grok สร้างคลิป
- Flow/Grok Pause/Resume
- Flow/Grok Stop
- Flow/Grok Save Setting
- Flow/Grok Retry All
- Flow/Grok Retry per job
- Flow/Grok check-prompt per card
- Flow/Grok remove card
- Flow/Grok video result lightbox
- Logs modal Refresh
- Logs modal Clear
- Logs modal Close
- Post Web upload
- Post Web pick clips
- Post Web add queue
- Post Web run
- Post Web stop
- Post Web clear queue
- Post Web retry all
- Post Web save settings
- Mobile scan uploads
- Mobile random distribute
- Mobile auto random
- Mobile queue selected
- Mobile queue all
- Mobile start all
- Mobile stop all
- Mobile clear queue
- Mobile clear time set
- Mobile clear history
- Mobile select all
- Mobile schedule clear queue
- Mobile schedule datetime
- Mobile interval
- Mobile set schedule
- Mobile floating logs
- Mobile scan ADB
- Mobile add channel
- Mobile hide offline
- Mobile scan library
- Mobile clear selection
- Mobile library search

