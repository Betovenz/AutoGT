const ROUTES = {
  dashboard: ["Dashboard", "ศูนย์ควบคุมทุกโหมด งานเบื้องหลัง และสถานะระบบ", "ภาพรวม"],
  workflow: ["Workflow", "ติดตามและควบคุมงานเบื้องหลังจากทุกโหมด", "การทำงาน"],
  outputs: ["ไฟล์ผลลัพธ์", "ค้นหา ตรวจสอบ และส่งต่อไฟล์ที่ระบบสร้างเสร็จแล้ว", "การทำงาน"],
  accounts: ["บัญชีและช่องทาง", "จัดการบัญชี TikTok, ช่องทาง Shopee และการผูกอุปกรณ์", "การทำงาน"],
  logs: ["Logs", "ตรวจสอบเหตุการณ์จาก Server, Extension, Media Engine และอุปกรณ์", "ระบบ"],

  "tiktok/overview": ["TikTok Overview", "ภาพรวมการขายสินค้า สร้างวิดีโอ และการโพสต์ TikTok", "TikTok"],
  "tiktok/showcase": ["สินค้าและ Showcase", "ดึง คัดเลือก และส่งสินค้าจาก TikTok Showcase เข้าสู่ Workflow", "TikTok"],
  "tiktok/video": ["TikTok Video Studio", "สร้างวิดีโอสินค้าด้วย Google Flow หรือ Grok", "TikTok"],
  "tiktok/remix": ["TikTok Remix", "เรียบเรียงวิดีโอรีวิวใหม่และส่งออกเป็นคลิปพร้อมโพสต์", "TikTok"],
  "tiktok/web-post": ["Post TikTok Web", "จัดคิวโพสต์วิดีโอผ่านบัญชีและ Chrome Profile ที่เลือก", "TikTok"],
  "tiktok/mobile-post": ["Post TikTok Mobile", "กระจายและตั้งเวลางานโพสต์ผ่านอุปกรณ์ Android", "TikTok"],

  "shopee/overview": ["Shopee Overview", "ภาพรวมสินค้า Affiliate, งาน Remix และ Mobile Post", "Shopee"],
  "shopee/import": ["นำเข้าสินค้า Shopee", "ดึงรายละเอียดสินค้าจาก URL หรือ Product ID", "Shopee"],
  "shopee/discovery": ["ค้นหาสินค้า Affiliate", "ค้นหา กรอง และจัดอันดับสินค้าสำหรับสร้างคอนเทนต์", "Shopee"],
  "shopee/video": ["Shopee Video Studio", "สร้างวิดีโอสินค้าด้วย Google Flow หรือ Grok", "Shopee"],
  "shopee/remix": ["Shopee Remix", "ค้นหาคลิปรีวิวและสร้าง Smart Montage พร้อมใช้งาน", "Shopee"],
  "shopee/mobile-post": ["Post Shopee Mobile", "จัดคิวส่งวิดีโอไปยังอุปกรณ์และเปิด Share Intent", "Shopee"],

  "story/projects": ["Create Story", "จัดการโปรเจกต์เรื่องราวทุกความยาว", "Create Story"],
  "story/brief": ["Story Brief", "กำหนดแนวคิด เป้าหมาย ความยาว และข้อกำหนดของเรื่อง", "Create Story"],
  "story/characters": ["Characters", "สร้างหรือแนบตัวละครและล็อกความต่อเนื่องของภาพ", "Create Story"],
  "story/script": ["Story & Script", "วางโครงเรื่อง ฉาก บทพูด และเสียงบรรยาย", "Create Story"],
  "story/storyboard": ["Storyboard", "ตรวจภาพทุก Shot และจัดเวลาให้ตรงกับความยาวเป้าหมาย", "Create Story"],
  "story/generate": ["Generate", "เลือก Provider และส่ง Shot ที่อนุมัติเข้า Workflow", "Create Story"],
  "story/assemble": ["Assemble & Export", "รวม Shot เสียง เพลง คำบรรยาย และส่งออกไฟล์สุดท้าย", "Create Story"],

  "adb/overview": ["ADB Manager", "ภาพรวมอุปกรณ์ ช่องทาง Library และ Mobile Queue", "ADB Manager"],
  "adb/devices": ["Devices", "สแกน จัดกลุ่ม และตรวจสถานะอุปกรณ์ Android", "ADB Manager"],
  "adb/channels": ["Channel Mapping", "ผูกอุปกรณ์กับบัญชี แพลตฟอร์ม และข้อกำหนดการโพสต์", "ADB Manager"],
  "adb/library": ["Mobile Library", "ตรวจสอบไฟล์วิดีโอและการกระจายไฟล์สู่อุปกรณ์", "ADB Manager"],
  "adb/mobile-queue": ["Mobile Queue", "จัดตารางและติดตามงานโพสต์บนอุปกรณ์แต่ละเครื่อง", "ADB Manager"],

  "settings/general": ["การตั้งค่า", "กำหนดภาษา หน้าตา การเริ่มต้น และพฤติกรรมพื้นฐาน", "Settings"],
  "settings/workers": ["Workflow & Workers", "กำหนดจำนวนงานพร้อมกัน ลำดับความสำคัญ และ Recovery", "Settings"],
  "settings/ai": ["AI Providers & Prompt Engine", "เชื่อมต่อ AI สำหรับสร้าง Prompt และเรื่องราว พร้อม Local Fallback", "Settings"],
  "settings/prompts": ["Prompt Engine", "จัดการ Master Prompt, Template, Schema และเวอร์ชัน", "Settings"],
  "settings/extensions": ["Extensions", "ตรวจเวอร์ชัน การเชื่อมต่อ และ Chrome Profile", "Settings"],
  "settings/tiktok": ["TikTok Settings", "ตั้งค่าการดึงสินค้า การโพสต์ และข้อจำกัดบัญชี", "Settings"],
  "settings/shopee": ["Shopee Settings", "ตั้งค่าการค้นหา Remix และ Mobile Post", "Settings"],
  "settings/adb": ["ADB Settings", "ตั้งค่า ADB executable, scan interval และ device locks", "Settings"],
  "settings/storage": ["พื้นที่จัดเก็บ", "กำหนดโฟลเดอร์ปลายทาง ไฟล์ชั่วคราว และนโยบายล้างข้อมูล", "Settings"],
  "settings/notifications": ["การแจ้งเตือน", "เลือกเหตุการณ์ ช่องทาง และเวลาที่ระบบจะแจ้งเตือน", "Settings"],
  "settings/license": ["สิทธิ์การใช้งาน", "ตรวจสอบแผน เครดิต และหมายเลขสิทธิ์ของ AutoGT Pro", "Settings"]
};

const TABS = {
  tiktok: [
    ["tiktok/overview", "Overview"], ["tiktok/showcase", "สินค้าและ Showcase"], ["tiktok/video", "Video Studio"],
    ["tiktok/remix", "Remix"], ["tiktok/web-post", "Web Post"], ["tiktok/mobile-post", "Mobile Post"]
  ],
  shopee: [
    ["shopee/overview", "Overview"], ["shopee/import", "นำเข้าสินค้า"], ["shopee/discovery", "ค้นหา Affiliate"],
    ["shopee/video", "Video Studio"], ["shopee/remix", "Remix"], ["shopee/mobile-post", "Mobile Post"]
  ],
  story: [
    ["story/projects", "Projects"], ["story/brief", "1 Brief"], ["story/characters", "2 Characters"],
    ["story/script", "3 Story"], ["story/storyboard", "4 Storyboard"], ["story/generate", "5 Generate"],
    ["story/assemble", "6 Assemble"]
  ],
  adb: [
    ["adb/overview", "Overview"], ["adb/devices", "Devices"], ["adb/channels", "Channel Mapping"],
    ["adb/library", "Library"], ["adb/mobile-queue", "Mobile Queue"]
  ],
  settings: [
    ["settings/general", "ทั่วไป"], ["settings/workers", "Workflow & Workers"], ["settings/ai", "AI Providers"],
    ["settings/prompts", "Prompt Engine"], ["settings/extensions", "Extensions"], ["settings/tiktok", "TikTok"],
    ["settings/shopee", "Shopee"], ["settings/adb", "ADB Manager"], ["settings/storage", "พื้นที่จัดเก็บ"],
    ["settings/notifications", "การแจ้งเตือน"], ["settings/license", "สิทธิ์การใช้งาน"]
  ]
};

const jobs = [
  { icon:"T", mode:"TikTok", title:"ดึงสินค้า TikTok #1287", workflow:"Product Pull", stage:"ดึงข้อมูลสินค้า", worker:"W-01", progress:68, time:"14:31:02", tone:"tiktok" },
  { icon:"S", mode:"Shopee", title:"ค้นหาสินค้า #559", workflow:"Product Search", stage:"จัดผลลัพธ์", worker:"W-02", progress:54, time:"14:30:15", tone:"shopee" },
  { icon:"T", mode:"TikTok", title:"สร้างวิดีโอ Flow #1285", workflow:"Flow Generate", stage:"Video 2/4", worker:"W-03", progress:52, time:"14:29:41", tone:"tiktok", selected:true },
  { icon:"✦", mode:"Create Story", title:"คืนฝนพรำ — Summer Set", workflow:"Story Generate", stage:"Generate 3/8", worker:"W-04", progress:41, time:"14:28:55", tone:"story" },
  { icon:"S", mode:"Shopee", title:"รีมิกซ์วิดีโอ #557", workflow:"Remix", stage:"ตัดต่อ 1/2", worker:"W-05", progress:33, time:"14:27:30", tone:"shopee" },
  { icon:"A", mode:"ADB Manager", title:"Mobile Queue — Device 02", workflow:"Mobile Queue", stage:"ติดตั้งแอป 3/5", worker:"W-06", progress:60, time:"14:26:48", tone:"adb" },
  { icon:"T", mode:"TikTok", title:"สร้างวิดีโอ Grok #1286", workflow:"Grok Generate", stage:"กำลังอัปโหลด", worker:"W-01", progress:90, time:"14:26:10", tone:"tiktok" },
  { icon:"S", mode:"Shopee", title:"อัปโหลดสินค้า #560", workflow:"Upload Product", stage:"รอคิว", worker:"—", progress:0, time:"—", tone:"shopee" }
];

const products = [
  ["เซรั่มบำรุงผิว สูตรอ่อนโยน", "฿289", "12.5%", "2.4k", "🧴"],
  ["รองเท้าวิ่ง Urban Runner", "฿1,290", "9.8%", "986", "👟"],
  ["ครีมกันแดด Daily Shield", "฿359", "15.0%", "3.1k", "🧴"],
  ["กระเป๋าสะพาย Minimal", "฿790", "11.2%", "640", "👜"],
  ["พัดลมพกพา Premium", "฿499", "8.5%", "1.8k", "◉"],
  ["ชุดแก้วกาแฟ Ceramic", "฿620", "10.0%", "754", "☕"]
];

const outputs = [
  ["serum_story_final.mp4", "Create Story", "01:00", "92.1 MB", "วันนี้ 14:31", "🎬"],
  ["product_highlight.mp4", "TikTok", "00:31", "85.3 MB", "วันนี้ 14:22", "🧴"],
  ["bag_promo.mp4", "Shopee", "00:27", "78.4 MB", "วันนี้ 14:09", "👜"],
  ["shoes_review.mp4", "TikTok", "00:30", "66.7 MB", "วันนี้ 13:42", "👟"],
  ["skincare_tips.mp4", "Shopee", "00:26", "71.2 MB", "วันนี้ 12:55", "🧴"]
];

const $ = (selector, root=document) => root.querySelector(selector);
const $$ = (selector, root=document) => [...root.querySelectorAll(selector)];
const pct = value => `<div class="progress"><span style="width:${value}%"></span></div>`;
const badge = (text, tone="muted") => `<span class="badge ${tone}">${text}</span>`;
const button = (text, tone="", action="", extra="") => `<button class="btn ${tone}" data-action="${action}" ${extra}>${text}</button>`;
const routeButton = (text, route, tone="") => `<button class="btn ${tone}" data-route="${route}">${text}</button>`;

function panel(title, body, actions="", cls="") {
  return `<section class="panel ${cls}"><header class="panel-head"><div><h2>${title}</h2></div><div class="panel-actions">${actions}</div></header><div class="panel-body">${body}</div></section>`;
}

function metric(label, value, icon, tone="") {
  return `<article class="metric ${tone}"><div><span>${label}</span><strong>${value}</strong></div><i>${icon}</i></article>`;
}

function modeIcon(mode, label) {
  return `<i class="mode-icon ${mode}">${label}</i>`;
}

function jobRows(limit=jobs.length) {
  return jobs.slice(0,limit).map(job => `<tr class="${job.selected ? "selected" : ""}">
    <td><div class="cell-title"><span class="thumb ${job.tone}">${job.icon}</span><div><strong>${job.title}</strong><small>Job ${job.time.replaceAll(":","")}</small></div></div></td>
    <td>${badge(job.mode, job.tone === "story" ? "purple" : job.tone === "adb" ? "cyan" : "muted")}</td>
    <td>${job.workflow}</td><td>${job.stage}</td><td>${job.worker}</td>
    <td><div style="display:grid;gap:5px;min-width:130px"><span>${job.progress}%</span>${pct(job.progress)}</div></td>
    <td>${job.time}</td><td><div class="row-actions">${button(job.progress ? "Ⅱ" : "▶","icon","toggle-job")}${button("↗","icon","open-job")}${button("⋮","icon","job-menu")}</div></td>
  </tr>`).join("");
}

function productCards() {
  return products.map((item,index) => `<article class="product-card">
    <div class="product-visual">${item[4]}</div><div class="product-copy"><label><input type="checkbox" ${index < 2 ? "checked" : ""}> เลือกสินค้า</label>
    <h3>${item[0]}</h3><p>Product ID: ${12870+index} · ร้าน Official</p><div class="product-stats"><span>${item[1]}</span><span>คอม ${item[2]}</span><span>ขาย ${item[3]}</span></div>
    <div class="row-actions">${button("ดูรายละเอียด","","open-product")}${button("ส่งเข้า Queue","primary","queue-product")}</div></div></article>`).join("");
}

function field(label, control) { return `<label class="form-field"><span>${label}</span>${control}</label>`; }
function select(options, value="") { return `<select>${options.map(x => `<option ${x===value?"selected":""}>${x}</option>`).join("")}</select>`; }
function toggleRow(title, detail, on=true) { return `<div class="setting-row"><div class="setting-copy"><strong>${title}</strong><small>${detail}</small></div><button class="toggle ${on?"on":""}" data-action="toggle-setting" aria-label="${title}"></button></div>`; }

function commonTable(columns, rows) {
  return `<div class="table-wrap"><table class="data-table"><thead><tr>${columns.map(x=>`<th>${x}</th>`).join("")}</tr></thead><tbody>${rows}</tbody></table></div>`;
}

function renderDashboard() {
  const workflowRows = jobs.slice(0,7).map(job => `<tr><td><div class="cell-title"><span class="thumb ${job.tone}">${job.icon}</span><div><strong>${job.title}</strong><small>${job.workflow}</small></div></div></td><td>${job.stage}</td><td><div style="display:flex;align-items:center;gap:8px">${pct(job.progress)}<span>${job.progress}%</span></div></td><td>${button("Ⅱ","icon","toggle-job")}${button("↗","icon","open-job")}</td></tr>`).join("");
  return `
    <div class="grid four">
      <article class="mode-card tiktok"><div class="mode-title">${modeIcon("tiktok","T")}<div><strong>TikTok</strong><small>กำลังรัน 3 งาน</small></div></div><div class="quick-actions"><button data-route="tiktok/showcase">ดึงสินค้า</button><button data-route="tiktok/video">สร้างวิดีโอ</button><button data-route="tiktok/web-post">โพสต์</button></div></article>
      <article class="mode-card shopee"><div class="mode-title">${modeIcon("shopee","S")}<div><strong>Shopee</strong><small>กำลังรัน 2 งาน</small></div></div><div class="quick-actions"><button data-route="shopee/discovery">ค้นหาสินค้า</button><button data-route="shopee/remix">Remix</button><button data-route="shopee/mobile-post">โพสต์</button></div></article>
      <article class="mode-card story"><div class="mode-title">${modeIcon("story","✦")}<div><strong>Create Story</strong><small>กำลังรัน 1 โปรเจกต์</small></div></div><div class="quick-actions"><button data-route="story/brief">สร้างเรื่องใหม่</button><button data-route="story/storyboard">Storyboard</button><button data-route="story/generate">Generate</button></div></article>
      <article class="mode-card adb"><div class="mode-title">${modeIcon("adb","A")}<div><strong>ADB Manager</strong><small>ออนไลน์ 2 อุปกรณ์</small></div></div><div class="quick-actions"><button data-route="adb/devices">สแกนอุปกรณ์</button><button data-route="adb/channels">จัดการเครื่อง</button><button data-route="adb/mobile-queue">Mobile Queue</button></div></article>
    </div>
    <div class="grid aside">
      <section class="panel"><header class="panel-head"><h2>Workflow ที่กำลังทำ</h2>${routeButton("ดูทั้งหมด","workflow","")}</header>${commonTable(["งาน","ขั้นตอน","ความคืบหน้า","จัดการ"],workflowRows)}</section>
      ${panel("สถานะระบบ", `<div class="stack">${["Server","Main Extension","TikTok Extension","Media Engine","ADB","AI Prompt Provider"].map((x,i)=>`<div class="setting-row"><div class="setting-copy"><strong>${x}</strong><small>${i===4?"2 Devices · 1 Offline":i===5?"Gemini · Local Fallback":"Connected · Healthy"}</small></div>${badge(i===4?"เตือน":"ปกติ",i===4?"warning":"success")}</div>`).join("")}</div>`, button("ตรวจสอบทั้งหมด","","health-check"))}
    </div>
    <div class="grid two">
      ${panel("งานที่ต้องตรวจสอบ", `<div class="stack">
        <div class="setting-row"><div class="cell-title"><span class="thumb shopee">S</span><div><strong>โพสต์ Shopee #556</strong><small>อัปโหลดภาพไม่สำเร็จ</small></div></div>${badge("ล้มเหลว","danger")}${button("ดูรายละเอียด","","open-job")}</div>
        <div class="setting-row"><div class="cell-title"><span class="thumb tiktok">T</span><div><strong>สร้างวิดีโอ TikTok #1284</strong><small>รออนุมัติ Script</small></div></div>${badge("ต้องอนุมัติ","warning")}${button("ตรวจสอบ","","review-job")}</div>
        <div class="setting-row"><div class="cell-title"><span class="thumb story">✦</span><div><strong>โปรเจกต์ Story — Review</strong><small>รออนุมัติ Storyboard</small></div></div>${badge("ต้องอนุมัติ","warning")}${button("ตรวจสอบ","","review-job")}</div>
      </div>`, routeButton("จัดการทั้งหมด","workflow"))}
      ${panel("ไฟล์ล่าสุด", `<div class="product-grid" style="grid-template-columns:repeat(5,1fr);padding:0">${outputs.map(x=>`<article class="product-card"><div class="product-visual" style="height:82px">${x[5]}</div><div class="product-copy"><h3>${x[0]}</h3><p>${x[2]} · ${x[3]}</p>${button("เปิดไฟล์","","open-output")}</div></article>`).join("")}</div>`, routeButton("ดูทั้งหมด","outputs"))}
    </div>`;
}

function renderWorkflow() {
  const resourceRows = [["Workers","6 / 8",75],["Flow","2 / 2",100],["Grok","1 / 2",50],["Render","2 / 3",67],["ADB Devices","2 / 4",50]].map(x=>`<div class="setting-row"><div class="setting-copy"><strong>${x[0]}</strong><small>${x[1]}</small></div><div style="width:120px">${pct(x[2])}</div></div>`).join("");
  return `
    <div class="metric-row">${metric("กำลังรัน","7","▶","purple")}${metric("รอคิว","9","◷","warning")}${metric("รอตรวจสอบ","3","◉")}${metric("สำเร็จวันนี้","38","✓","success")}${metric("ผิดพลาด","2","!","danger")}</div>
    <div class="grid aside">
      <div class="stack">
        <section class="panel"><div class="toolbar"><button class="btn primary" data-action="filter-all">ทั้งหมด 18</button>${button("TikTok 7","","filter-tiktok")}${button("Shopee 5","","filter-shopee")}${button("Create Story 3","","filter-story")}${button("ADB Manager 3","","filter-adb")}<select><option>สถานะ: ทั้งหมด</option><option>กำลังรัน</option><option>รอคิว</option><option>ผิดพลาด</option></select><input class="search" type="search" placeholder="ค้นหางาน, ID, รายละเอียด..."><select><option>ลำดับ: ความสำคัญ</option><option>ใหม่ล่าสุด</option></select></div>${commonTable(["งาน","โหมด","Workflow","ขั้นตอนปัจจุบัน","Worker","ความคืบหน้า","เริ่มเมื่อ","จัดการ"],jobRows())}</section>
        <div class="grid two">${panel("กิจกรรมระบบล่าสุด", `<div class="timeline">${["Extension เชื่อมต่อ Google Flow สำเร็จ","Flow latency สูงกว่าปกติ 4.2s","Mobile upload ล้มเหลว — Network timeout","สร้างคิวใหม่ Story Generate","ดึงข้อมูล Shopee สำเร็จ"].map((x,i)=>`<div class="timeline-row"><time>14:${31-i}:0${i}</time><span class="timeline-dot" style="background:${i===2?'var(--red)':i===1?'var(--amber)':'var(--cyan)'}"></span><div class="timeline-copy"><strong>${x}</strong><small>${i===2?'Error':i===1?'Warning':'Info'} · Worker ${i+1}</small></div></div>`).join("")}</div>`, button("เปิด Logs","","open-logs"))}${panel("ทรัพยากร & คิวงาน",resourceRows,routeButton("ตั้งค่า Workers","settings/workers"))}</div>
      </div>
      <div class="stack">
        ${panel("รายละเอียดงาน", `<div class="stack"><div class="cell-title"><span class="thumb product">👟</span><div><strong>สร้างวิดีโอ Flow #1285</strong><small>Job ID: job_7f2a9c8d1e4b</small></div></div><div class="setting-row"><span>ความสำคัญ</span>${badge("สูง","danger")}</div><div><div style="display:flex;justify-content:space-between;margin-bottom:7px"><span>ความคืบหน้า</span><strong>52%</strong></div>${pct(52)}</div><div class="stage-line"><span class="stage done">Image</span><span>→</span><span class="stage active">Video</span><span>→</span><span class="stage">Extend</span><span>→</span><span class="stage">Merge</span></div><div class="timeline"><div class="timeline-row"><time>14:28</time><span class="timeline-dot"></span><div class="timeline-copy"><strong>เริ่มงาน</strong><small>Worker W-03 รับงาน</small></div></div><div class="timeline-row"><time>14:29</time><span class="timeline-dot"></span><div class="timeline-copy"><strong>สร้างภาพสำเร็จ</strong><small>กำลังสร้าง Video 2/4</small></div></div></div><div class="product-card"><div class="product-visual" style="height:110px">▶</div><div class="product-copy"><h3>scene_02.mp4</h3><p>00:08 · 1280×720</p>${button("เปิดไฟล์","","open-output")}</div></div></div>`, `<div class="row-actions">${routeButton("เปิดในโหมด","tiktok/video","primary")}${button("ลองใหม่","","retry-job")}${button("ยกเลิก","danger","cancel-job")}</div>`)}
        ${panel("Workers", `<div class="stack">${resourceRows}</div>`, `<span>${badge("Queue Health ปกติ","success")}</span>`)}
      </div>
    </div>`;
}

function renderOutputs() {
  const cards = outputs.concat([["remix_coffee.mp4","Shopee","00:18","55.2 MB","เมื่อวาน 22:14","☕"]]).map((x,i)=>`<article class="product-card"><div class="product-visual" style="height:130px">${x[5]}<span style="font-size:13px;margin-left:8px">▶</span></div><div class="product-copy"><label><input type="checkbox" ${i<2?"checked":""}> เลือก</label><h3>${x[0]}</h3><p>${x[1]} · ${x[2]} · ${x[3]}</p><p>${x[4]}</p><div class="row-actions">${button("เปิด","","open-output")}${button("เปิดโฟลเดอร์","","open-folder")}${button("⋮","icon","output-menu")}</div></div></article>`).join("");
  return `<div class="metric-row">${metric("ไฟล์ทั้งหมด","248","□")}${metric("วิดีโอวันนี้","38","▶","success")}${metric("รอตรวจสอบ","5","◉","warning")}${metric("พื้นที่ใช้ไป","128 GB","▰","purple")}</div><section class="panel"><div class="toolbar"><input class="search" type="search" placeholder="ค้นหาชื่อไฟล์ โปรเจกต์ หรือ Product ID"><select><option>ทุกโหมด</option><option>TikTok</option><option>Shopee</option><option>Create Story</option></select><select><option>ล่าสุดก่อน</option><option>เก่าสุดก่อน</option><option>ขนาดไฟล์</option></select>${button("เลือกทั้งหมด","","select-all")}${button("ส่งไปโพสต์","primary","send-to-post")}${button("ลบที่เลือก","danger","delete-outputs")}</div><div class="product-grid">${cards}</div></section>`;
}

function renderAccounts() {
  const rows = [["@autogt.beauty","TikTok","Chrome Profile 1","พร้อมใช้งาน","วันนี้ 14:20"],["@review.lab","TikTok","Chrome Profile 3","Cookie ใกล้หมดอายุ","วันนี้ 13:05"],["AutoGT Official","Shopee","Device 01","พร้อมใช้งาน","วันนี้ 12:58"],["Review Station","Shopee","Device 02","ออฟไลน์","เมื่อวาน 21:44"]].map((x,i)=>`<tr><td><div class="cell-title"><span class="thumb ${x[1]==='TikTok'?'tiktok':'shopee'}">${x[1][0]}</span><div><strong>${x[0]}</strong><small>Account ${1001+i}</small></div></div></td><td>${badge(x[1],x[1]==='TikTok'?'cyan':'warning')}</td><td>${x[2]}</td><td>${badge(x[3],x[3]==='พร้อมใช้งาน'?'success':x[3]==='ออฟไลน์'?'danger':'warning')}</td><td>${x[4]}</td><td><div class="row-actions">${button("Refresh","","refresh-account")}${button("รายละเอียด","","open-account")}${button("⋮","icon","account-menu")}</div></td></tr>`).join("");
  return `<div class="metric-row">${metric("บัญชีทั้งหมด","4","♙")}${metric("พร้อมใช้งาน","2","✓","success")}${metric("ต้องตรวจสอบ","1","!","warning")}${metric("ออฟไลน์","1","×","danger")}</div><div class="grid aside"><section class="panel"><div class="toolbar"><input class="search" type="search" placeholder="ค้นหาบัญชีหรือ Chrome Profile"><select><option>ทุกแพลตฟอร์ม</option><option>TikTok</option><option>Shopee</option></select>${button("สแกนบัญชี","primary","scan-accounts")}${button("เพิ่มช่องทาง","","add-account")}</div>${commonTable(["บัญชี","แพลตฟอร์ม","การเชื่อมต่อ","สถานะ","อัปเดตล่าสุด","จัดการ"],rows)}</section>${panel("รายละเอียดช่องทาง", `<div class="stack"><div class="cell-title"><span class="thumb tiktok">T</span><div><strong>@autogt.beauty</strong><small>TikTok · 128K followers</small></div></div>${toggleRow("Cookie ใช้งานได้","บันทึกล่าสุด 14:20",true)}${toggleRow("อนุญาต Product Pull","ใช้บัญชีนี้ดึง Showcase",true)}${toggleRow("อนุญาต Web Post","Chrome Profile 1",true)}${field("อุปกรณ์ Mobile",select(["ไม่ผูก","Device 01","Device 02"],"Device 01"))}<div class="alert info">ข้อมูล cookie/token แสดงแบบปิดบังและใช้เฉพาะ Backend</div></div>`, `<div class="row-actions">${button("ทดสอบ","","test-account")}${button("บันทึก","primary","save-account")}</div>` )}</div>`;
}

function renderLogs() {
  const rows = Array.from({length:11},(_,i)=>{const level=i===2||i===8?"Error":i===4||i===7?"Warning":"Info";return `<tr><td>14:${31-Math.min(i,9)}:${String(i*4).padStart(2,"0")}</td><td>${badge(level,level==="Error"?"danger":level==="Warning"?"warning":"cyan")}</td><td>${["server","extension","flow","grok","adb","render"][i%6]}</td><td>${["เริ่ม Background Worker สำเร็จ","สร้างงานใหม่และส่งเข้า Queue","ดาวน์โหลดผลลัพธ์ไม่สำเร็จ","เชื่อมต่อ Provider สำเร็จ","Latency สูงกว่าปกติ","บันทึก Final File สำเร็จ"][i%6]}</td><td>${button("รายละเอียด","","inspect-log")}</td></tr>`}).join("");
  return `<div class="metric-row">${metric("ทั้งหมด","1,284","≡")}${metric("Info","1,241","i")}${metric("Warning","31","!","warning")}${metric("Error","12","×","danger")}</div><section class="panel"><div class="toolbar"><button class="btn primary" data-action="filter-logs">ทั้งหมด</button>${button("Info","","filter-info")}${button("Warning","warning","filter-warning")}${button("Error","danger","filter-error")}<input class="search" type="search" placeholder="ค้นหา source, job ID หรือข้อความ"><select><option>Live · Auto refresh</option><option>หยุด Auto refresh</option></select>${button("ดาวน์โหลด Log","","download-logs")}${button("ล้าง Logs","danger","clear-logs")}</div>${commonTable(["เวลา","ระดับ","แหล่งที่มา","ข้อความ","ข้อมูล"],rows)}</section>`;
}

function renderModeOverview(mode) {
  const tik = mode === "tiktok";
  const name = tik ? "TikTok" : "Shopee";
  const color = tik ? "cyan" : "warning";
  const actions = tik
    ? [["ดึงสินค้า Showcase","tiktok/showcase"],["สร้างวิดีโอ","tiktok/video"],["Post Web","tiktok/web-post"],["Post Mobile","tiktok/mobile-post"]]
    : [["นำเข้าสินค้า","shopee/import"],["ค้นหา Affiliate","shopee/discovery"],["สร้างวิดีโอ","shopee/video"],["Remix","shopee/remix"]];
  return `<div class="metric-row">${metric("สินค้าในระบบ",tik?"1,284":"842","□")}${metric("งานกำลังรัน",tik?"3":"2","▶","purple")}${metric("วิดีโอวันนี้",tik?"24":"14","✓","success")}${metric(tik?"โพสต์สำเร็จ":"คอมมิชชันเฉลี่ย",tik?"18":"12.8%",tik?"↑":"%",color)}</div>
    <div class="grid aside"><div class="stack">
      ${panel("เริ่มงานด่วน", `<div class="grid four">${actions.map((x,i)=>`<button class="mode-card ${mode}" data-route="${x[1]}" style="min-height:98px;cursor:pointer;text-align:left"><div class="mode-title">${modeIcon(mode,tik?"T":"S")}<div><strong style="font-size:14px">${x[0]}</strong><small>${["เปิด Workspace","ไปยัง Queue","พร้อมเริ่มงาน","ดูการตั้งค่า"][i]}</small></div></div></button>`).join("")}</div>`)}
      ${panel(`Workflow ${name} ที่กำลังทำ`, commonTable(["งาน","Workflow","ขั้นตอน","ความคืบหน้า","จัดการ"], jobs.filter(x=>x.mode===name).map(j=>`<tr><td><div class="cell-title"><span class="thumb ${mode}">${j.icon}</span><div><strong>${j.title}</strong><small>${j.worker}</small></div></div></td><td>${j.workflow}</td><td>${j.stage}</td><td>${pct(j.progress)}</td><td>${button("เปิด","","open-job")}</td></tr>`).join("")), routeButton("ดู Workflow ทั้งหมด","workflow"))}
      ${panel("สินค้าล่าสุด", `<div class="product-grid" style="padding:0">${productCards()}</div>`, routeButton(tik?"เปิด Showcase":"เปิดค้นหาสินค้า",tik?"tiktok/showcase":"shopee/discovery"))}
    </div><div class="stack">
      ${panel("สถานะช่องทาง", `<div class="stack"><div class="cell-title"><span class="thumb ${mode}">${tik?"T":"S"}</span><div><strong>${tik?"@autogt.beauty":"AutoGT Official"}</strong><small>${tik?"Chrome Profile 1":"Device 01"}</small></div></div>${toggleRow("พร้อมใช้งาน","ตรวจล่าสุดวันนี้ 14:20",true)}${toggleRow(tik?"Web Post":"Mobile Post","มีสิทธิ์ส่งงาน",true)}${toggleRow("Auto retry","สูงสุด 3 ครั้ง",true)}</div>`,routeButton("จัดการบัญชี","accounts"))}
      ${panel("ประสิทธิภาพ 7 วัน", `<div class="stack"><div class="setting-row"><span>งานสำเร็จ</span><strong>${tik?"92":"74"}</strong></div><div class="setting-row"><span>อัตราสำเร็จ</span><strong>${tik?"96.8%":"94.2%"}</strong></div><div class="setting-row"><span>เวลาเฉลี่ย</span><strong>${tik?"03:42":"04:18"}</strong></div><div class="setting-row"><span>Retry</span><strong>${tik?"7":"5"}</strong></div></div>`)}
      ${panel("เหตุการณ์ล่าสุด", `<div class="timeline"><div class="timeline-row"><time>14:31</time><span class="timeline-dot"></span><div class="timeline-copy"><strong>เริ่มงานใหม่</strong><small>${name} Queue</small></div></div><div class="timeline-row"><time>14:20</time><span class="timeline-dot"></span><div class="timeline-copy"><strong>ตรวจบัญชีสำเร็จ</strong><small>Connection healthy</small></div></div><div class="timeline-row"><time>13:58</time><span class="timeline-dot"></span><div class="timeline-copy"><strong>สร้างวิดีโอสำเร็จ</strong><small>Final file saved</small></div></div></div>`)}
    </div></div>`;
}

function renderTikTokShowcase() {
  return `<div class="grid aside"><div class="stack">
    ${panel("ดึงสินค้า Showcase", `<div class="form-grid">${field("บัญชี TikTok",select(["@autogt.beauty · พร้อมใช้งาน","@review.lab · ต้อง Refresh"]))}${field("แหล่งข้อมูล",select(["Showcase ของบัญชี","URL / Product ID"]))}</div><div style="height:10px"></div>${field("Product URLs หรือ Product ID",`<textarea placeholder="วาง URL หรือ Product ID หนึ่งรายการต่อบรรทัด"></textarea>`)}<div class="row-actions" style="margin-top:10px">${button("ดึงสินค้าจากลิงก์","primary","pull-tiktok-links")}${button("ดึงข้อมูล Showcase","cyan","pull-showcase")}${button("ล้าง","","clear-input")}</div>`)}
    <section class="panel"><header class="panel-head"><div><h2>สินค้าใน Showcase</h2><p>พบ 1,284 รายการ · เลือกแล้ว 2 รายการ</p></div><div class="panel-actions">${button("คัดลอกลิงก์","","copy-links")}${button("ส่งเข้า Video Queue","primary","queue-products")}${button("ลบจาก Showcase","danger","delete-showcase")}</div></header><div class="toolbar"><input class="search" type="search" placeholder="ค้นหาชื่อสินค้า, Product ID หรือร้านค้า"><select><option>ทั้งหมด</option><option>มีสต๊อก</option><option>คอมมิชชันสูง</option></select>${button("เลือกทั้งหมด","","select-all")}</div><div class="product-grid">${productCards()}</div></section>
  </div><div class="stack">${panel("บัญชีที่เลือก", `<div class="cell-title"><span class="thumb tiktok">T</span><div><strong>@autogt.beauty</strong><small>Chrome Profile 1 · Cookie ใช้งานได้</small></div></div><div style="height:10px"></div>${button("เปลี่ยนบัญชี","","change-account")}`)}${panel("สรุปผล", `<div class="stack"><div class="setting-row"><span>ทั้งหมด</span><strong>1,284</strong></div><div class="setting-row"><span>เลือกแล้ว</span><strong>2</strong></div><div class="setting-row"><span>มีสต๊อก</span><strong>1,241</strong></div><div class="setting-row"><span>คอมเฉลี่ย</span><strong>11.7%</strong></div></div>`)}${panel("สถานะการดึงข้อมูล", `<div class="alert success">ดึงข้อมูลสำเร็จ · อัปเดตล่าสุด 14:31</div><div style="height:10px">${pct(100)}</div>`,button("ดู Raw JSON","","open-json"))}</div></div>`;
}

function renderShopeeImport() {
  return `<div class="grid aside"><div class="stack">${panel("นำเข้าสินค้าจากลิงก์", `${field("Shopee URLs หรือ Product ID",`<textarea placeholder="วาง URL หนึ่งรายการต่อบรรทัด&#10;https://shopee.co.th/product/..." ></textarea>`)}<div class="row-actions" style="margin-top:10px">${button("ดึงสินค้าจากลิงก์","primary","pull-shopee-links")}${button("ตรวจสอบลิงก์","","validate-links")}${button("ล้าง","","clear-input")}</div><div class="alert info" style="margin-top:10px">รองรับ URL แบบ Product, Affiliate short link และ Shop ID / Item ID</div>`)}<section class="panel"><header class="panel-head"><div><h2>สินค้าที่นำเข้า</h2><p>พบ 6 รายการ · เลือกแล้ว 2</p></div><div class="panel-actions">${button("คัดลอกลิงก์","","copy-links")}${button("ส่งเข้า Queue","primary","queue-products")}${button("ล้างผลลัพธ์","danger","clear-results")}</div></header><div class="product-grid">${productCards()}</div></section></div><div class="stack">${panel("สถานะ Session", `<div class="setting-row"><span>Shopee Session</span>${badge("พร้อมใช้งาน","success")}</div><div class="setting-row"><span>Captcha</span>${badge("ไม่พบ","success")}</div><div class="setting-row"><span>ภูมิภาค</span><strong>Thailand</strong></div>`,button("ตรวจอีกครั้ง","","check-shopee-session"))}${panel("ข้อมูลที่ตรวจสอบ", `<div class="stack"><span>ราคาและส่วนลด</span><span>ยอดขายและสต๊อก</span><span>ค่าคอมมิชชัน</span><span>ร้านค้าและ Rating</span><span>รูปและลิงก์สินค้า</span></div>`)}</div></div>`;
}

function renderShopeeDiscovery() {
  const rows = products.map((x,i)=>`<tr><td><input type="checkbox" ${i<2?"checked":""}></td><td><div class="cell-title"><span class="thumb product">${x[4]}</span><div><strong>${x[0]}</strong><small>Official Store · Item ${8800+i}</small></div></div></td><td>${x[1]}</td><td>${x[3]}</td><td>${x[2]}</td><td>${800-i*41}</td><td>${i%2?badge("8/10","cyan"):badge("—","muted")}</td><td>${button("เปิด","","open-product")}</td></tr>`).join("");
  return `<section class="panel"><header class="panel-head"><div><h2>ค้นหาสินค้า Affiliate</h2><p>วิเคราะห์ราคา ยอดขาย คอมมิชชัน และความพร้อมทำคอนเทนต์</p></div>${button("ดาวน์โหลด CSV","","export-csv")}</header><div class="panel-body"><div class="form-grid three">${field("คำค้น",`<input type="search" value="รองเท้าวิ่ง" placeholder="ชื่อสินค้า แบรนด์ หรือ keyword">`)}${field("แหล่งสินค้า",select(["ข้อเสนอทั้งหมด","คอมมิชชันพิเศษ","สินค้ารับรีวิวฟรี","สินค้าขายดี"]))}${field("หมวดหมู่",select(["ทุกหมวด","ความงาม","แฟชั่น","บ้าน","อิเล็กทรอนิกส์"]))}${field("จำนวนสูงสุด",select(["20","100","300","600","ทั้งหมด"],"100"))}${field("เรียงตาม",select(["เกี่ยวข้อง","คอมมิชชัน","ยอดขาย","ราคา"],"คอมมิชชัน"))}<label class="form-field"><span>ตรวจอันดับวิดีโอ</span><div style="display:flex;gap:8px;align-items:center"><button class="toggle on" data-action="toggle-video-rank"></button><small>เปิด</small></div></label></div><div class="row-actions" style="margin-top:12px">${button("ค้นหาสินค้า","primary","search-shopee")}${button("ล้างตัวกรอง","","reset-filters")}</div></div></section><div class="metric-row">${metric("ผลลัพธ์","100","□")}${metric("เลือกแล้ว","2","✓","purple")}${metric("คอมเฉลี่ย","12.8%","%","success")}${metric("ยอดขายรวม","9.7k","↑")}</div><section class="panel"><div class="toolbar">${button("เลือกทั้งหมด","","select-all")}${button("คัดลอกลิงก์","","copy-links")}${button("ส่งเข้า Queue","primary","queue-products")}<input class="search" type="search" placeholder="กรองผลลัพธ์ที่โหลดมา"></div>${commonTable(["","สินค้า","ราคา","ขาย/เดือน","คอม","สต๊อก","Video Rank","จัดการ"],rows)}</section>`;
}

function renderVideoStudio(platform) {
  const name = platform === "tiktok" ? "TikTok" : "Shopee";
  const sceneCards = [1,2,3,4].map((n)=>`<article class="shot-card ${n===2?"selected":""}"><div class="shot-image"><b>${n}</b><span>8s</span>${["🧴","✋","◉","✓"][n-1]}</div><div class="shot-copy"><strong>${["Hook","Demonstration","Product Detail","Soft Close"][n-1]}</strong><div class="shot-meta"><span>${n%2?"Flow":"Grok"}</span>${badge(n===4?"รอ":"พร้อม",n===4?"warning":"success")}</div></div></article>`).join("");
  return `<div class="grid rail"><div class="stack">${panel("คิวสินค้า", `<input class="search" style="width:100%" type="search" placeholder="ค้นหาในคิว"><div class="stack" style="margin-top:10px">${products.slice(0,4).map((x,i)=>`<div class="cell-title" style="padding:8px;border:1px solid ${i===0?'var(--purple)':'var(--line)'};border-radius:7px"><span class="thumb product">${x[4]}</span><div><strong>${x[0]}</strong><small>${name} · 4 Shot</small></div></div>`).join("")}</div>`,button("เพิ่มสินค้า","","add-product"))}${panel("Queue", `<div class="setting-row"><span>ทั้งหมด</span><strong>4</strong></div><div class="setting-row"><span>กำลังทำ</span><strong>1</strong></div><div class="setting-row"><span>สำเร็จ</span><strong>2</strong></div><div class="setting-row"><span>ผิดพลาด</span><strong>1</strong></div>`,routeButton("เปิด Workflow","workflow"))}</div>
  <div class="stack">${panel("กำหนดคลิป", `<div class="form-grid three">${field("รูปแบบตัวละคร",select(["UGC สมจริง","Studio Presenter","ไม่แสดงตัวละคร"]))}${field("ฉาก",select(["ห้องนั่งเล่น","โต๊ะสินค้า","คาเฟ่","กลางแจ้ง"]))}${field("ตัวละคร",select(["ผู้หญิงวัยทำงาน","ผู้ชายวัยทำงาน","Creator รีวิว"]))}${field("อารมณ์คลิป",select(["สดใส เป็นธรรมชาติ","พรีเมียม","จริงใจ","เร่งด่วน"]))}${field("โทนเสียง",select(["เป็นมิตร น่าเชื่อถือ","มืออาชีพ","สนุก มีพลัง"]))}${field("จำนวน Shot",select(["1","2","3","4","5","6","7","8"],"4"))}</div><div class="row-actions" style="margin-top:11px">${button("บันทึกค่าทั้งหมด","primary","save-video-brief")}${button("ตรวจ Prompt","","inspect-prompt")}</div>`)}${panel("Storyboard & Prompt", `<div class="storyboard-grid">${sceneCards}</div><div class="alert info" style="margin-top:10px">Prompt ใช้ข้อมูลสินค้าที่ตรวจสอบแล้ว และรักษาตัวละคร สถานที่ สินค้า และเสียงให้ต่อเนื่อง</div>`,button("สร้าง Storyboard ใหม่","","regenerate-storyboard"))}${panel("Queue Process", commonTable(["งาน","สถานะ","ขั้นตอน","ความคืบหน้า","เวลา","จัดการ"],jobs.filter(x=>x.mode===name).map(j=>`<tr><td>${j.title}</td><td>${badge(j.progress===100?"สำเร็จ":"กำลังทำ",j.progress===100?"success":"warning")}</td><td>${j.stage}</td><td>${pct(j.progress)}</td><td>00:03:18</td><td>${button("เปิด","","open-job")}</td></tr>`).join("")),`<div class="row-actions">${button("พัก","","pause-queue")}${button("หยุด","danger","stop-queue")}${button("Retry","","retry-all")}</div>`)}</div>
  <div class="stack">${panel("ผู้ให้บริการ", `<div class="provider-card selected"><div class="provider-head"><strong>Google Flow</strong>${badge("พร้อม","success")}</div><small>Image + Video + Extend</small></div><div class="provider-card" style="margin-top:8px"><div class="provider-head"><strong>Grok</strong>${badge("พร้อม","success")}</div><small>Image + Video + Extension</small></div>`)}${panel("การตั้งค่า", `<div class="stack">${field("Image Model",select(["Nano Banana 2","Imagen 4","Imagen 3"]))}${field("Video Model",select(["Veo Lite","Veo Standard","Veo Quality"]))}${field("Aspect",select(["9:16","16:9","1:1","4:5"]))}${field("Duration",select(["6 วินาที","8 วินาที","10 วินาที"]))}</div>`,button("บันทึก","primary","save-provider-settings"))}${panel("ประมาณการ", `<div class="setting-row"><span>4 Shot</span><strong>32 วินาที</strong></div><div class="setting-row"><span>เครดิต</span><strong>ประมาณ 80</strong></div><div class="setting-row"><span>เวลา</span><strong>6–12 นาที</strong></div>`)}</div></div>`;
}

function renderRemix(platform) {
  const shopee = platform === "shopee";
  return `<div class="grid rail"><div class="stack">${panel("1. ค้นหาแหล่งวิดีโอ", `${field(shopee?"Keyword สินค้า":"Product URLs",`<textarea placeholder="หนึ่งรายการต่อบรรทัด">${shopee?"รองเท้าวิ่ง\nครีมกันแดด":"https://tiktok.com/product/..."}</textarea>`)}${field("จำนวนผลลัพธ์",select(["10","50","100","200","ไม่จำกัด"],"50"))}<div class="row-actions" style="margin-top:10px">${button("เริ่มค้นหา","primary","search-remix-source")}${button("หยุด","danger","stop-remix-search")}</div>`)}${panel("2. ตั้งค่าวิดีโอ", `<div class="stack">${field("วิดีโอต่อสินค้า",select(["1","2","3","4","5","10"],"3"))}${field("ความยาว Final",select(["10 วินาที","15 วินาที","20 วินาที","25 วินาที","30 วินาที"],"15 วินาที"))}${toggleRow("Smart Montage","สุ่ม Shot สั้นตามจังหวะ",true)}${toggleRow("รักษาเสียงต้นฉบับ","Normalize ระดับเสียง",true)}${toggleRow("ข้อความรีวิว 5 ดาว","เลือกข้อความสั้นที่ตรวจสอบแล้ว",true)}</div>`,button("บันทึก","primary","save-remix-settings"))}</div><div class="stack"><div class="metric-row">${metric("สินค้าที่พบ","12","□")}${metric("เลือกแล้ว","3","✓","purple")}${metric("ใน Queue","3","◷","warning")}${metric("สำเร็จ","1","✓","success")}</div>${panel("Product Links", commonTable(["","สินค้า","Shop / Item ID","วิดีโอ","สถานะ","จัดการ"],products.slice(0,5).map((x,i)=>`<tr><td><input type="checkbox" ${i<3?"checked":""}></td><td>${x[0]}</td><td>${880+i} / ${1200+i}</td><td>${i+3}</td><td>${badge(i<3?"พร้อม":"ยังไม่เลือก",i<3?"success":"muted")}</td><td>${button("ดูคลิป","","preview-source")}</td></tr>`).join("")),`<div class="row-actions">${button("เลือกทั้งหมด","","select-all")}${button("ส่งเข้า Queue","primary","queue-remix")}${button("ล้าง","danger","clear-results")}</div>`)}${panel("Queue Process", commonTable(["งาน","จำนวน","ความยาว","สถานะ","ความคืบหน้า","จัดการ"],products.slice(0,4).map((x,i)=>`<tr><td>${x[0]}</td><td>3 คลิป</td><td>15s</td><td>${badge(i===0?"กำลัง Render":i===1?"สำเร็จ":"รอคิว",i===0?"warning":i===1?"success":"muted")}</td><td>${pct(i===0?64:i===1?100:0)}</td><td>${button("เปิด","","open-job")}</td></tr>`).join("")),`<div class="row-actions">${button("เริ่ม Queue","primary","run-remix")}${button("พัก","","pause-queue")}${button("หยุด","danger","stop-queue")}${button("Retry Failed","","retry-all")}</div>`)}</div><div class="stack">${panel("Preview", `<div class="product-card"><div class="product-visual" style="height:190px">▶</div><div class="product-copy"><h3>remix_preview.mp4</h3><p>00:15 · 1080×1920 · Smart Montage</p><div class="row-actions">${button("เล่น","primary","play-preview")}${button("เปิดไฟล์","","open-output")}</div></div></div>`)}${panel("Media Engine", `<div class="setting-row"><span>FFmpeg</span>${badge("พร้อม","success")}</div><div class="setting-row"><span>Render Workers</span><strong>2 / 3</strong></div><div class="setting-row"><span>Temp Storage</span><strong>18.4 GB</strong></div>`,routeButton("ตั้งค่า","settings/workers"))}</div></div>`;
}

function renderTikTokWebPost() {
  const rows=outputs.slice(0,4).map((x,i)=>`<tr><td><input type="checkbox" ${i<2?"checked":""}></td><td><div class="cell-title"><span class="thumb product">${x[5]}</span><div><strong>${x[0]}</strong><small>${x[2]} · ${x[3]}</small></div></div></td><td><input type="text" value="รีวิวสินค้าที่ใช้จริง #ของดีบอกต่อ"></td><td>${i===0?"โพสต์ทันที":"วันนี้ 18:00"}</td><td>${badge(i===0?"พร้อม":"รอคิว",i===0?"success":"warning")}</td><td>${button("แก้ไข","","edit-post")}</td></tr>`).join("");
  return `<div class="grid aside"><div class="stack">${panel("Clips to Post", `<div class="toolbar" style="padding:0 0 10px;border:0">${button("Upload Clip","primary","upload-clips")}${button("เลือกจากไฟล์สำเร็จ","","pick-completed")}${button("ล้างรายการ","danger","clear-post-clips")}</div>${commonTable(["","คลิป","Caption","เวลาโพสต์","สถานะ","จัดการ"],rows)}`)}${panel("Queue Post", commonTable(["Job","Clip","บัญชี","Mode","สถานะ","ความคืบหน้า","จัดการ"],outputs.slice(0,3).map((x,i)=>`<tr><td>POST-${100+i}</td><td>${x[0]}</td><td>@autogt.beauty</td><td>${i?"Schedule":"Now"}</td><td>${badge(i===0?"กำลังโพสต์":"รอคิว",i===0?"warning":"muted")}</td><td>${pct(i===0?42:0)}</td><td>${button("เปิด","","open-job")}</td></tr>`).join("")),`<div class="row-actions">${button("เพิ่มเข้า Queue","","queue-posts")}${button("เริ่มโพสต์","primary","run-web-post")}${button("หยุด","danger","stop-queue")}${button("Retry All","","retry-all")}</div>`)}</div><div class="stack">${panel("Post Settings", `<div class="stack">${field("วิธีลงคลิป",select(["โพสต์ทันที","ตั้งเวลา"]))}${field("บัญชี TikTok",select(["@autogt.beauty · Profile 1","@review.lab · Profile 3"]))}${toggleRow("ให้ AI ช่วยคิด Caption","ใช้ข้อมูลจากไฟล์ metadata",true)}${toggleRow("ปิดตะกร้า","โพสต์โดยไม่ผูกสินค้า",false)}${field("Default Caption",`<textarea>รีวิวจากการใช้งานจริง ดูรายละเอียดเพิ่มเติมได้ที่ตะกร้า</textarea>`)}${field("Hashtags",`<input type="text" value="#รีวิวสินค้า #ของดีบอกต่อ">`)}${field("เริ่มโพสต์",`<input type="datetime-local" value="2026-07-28T18:00">`)}${field("ระยะห่าง",`<input type="number" value="30">`)}</div>`,button("บันทึก","primary","save-post-settings"))}${panel("Chrome Profile", `<div class="cell-title"><span class="thumb tiktok">T</span><div><strong>@autogt.beauty</strong><small>Profile 1 · Cookie ใช้งานได้</small></div></div>`,button("เปลี่ยนบัญชี","","change-account"))}</div></div>`;
}

function renderMobilePost(platform) {
  const name=platform==="tiktok"?"TikTok":"Shopee";
  const rows=outputs.slice(0,4).map((x,i)=>`<tr><td><input type="checkbox" ${i<3?"checked":""}></td><td><div class="cell-title"><span class="thumb product">${x[5]}</span><div><strong>${x[0]}</strong><small>${x[3]}</small></div></div></td><td>${i%2?"Device 02":"Device 01"}</td><td>${i===0?"วันนี้ 18:00":"วันนี้ 18:"+(30+i*5)}</td><td>${badge(i===0?"กำลังส่ง":"รอคิว",i===0?"warning":"muted")}</td><td>${button("แก้ไข","","edit-mobile-job")}</td></tr>`).join("");
  return `<div class="metric-row">${metric("Channels","2","♙")}${metric("Library","48","□")}${metric("Queue","6","◷","warning")}${metric("Issues","1","!","danger")}</div><div class="grid aside"><div class="stack">${panel(`${name} Mobile Queue`, `<div class="toolbar" style="padding:0 0 10px;border:0">${button("Queue Selected","","queue-selected")}${button("Queue All","","queue-all")}${button("Random Distribute","primary","random-distribute")}${button("Start All","success","start-mobile")}${button("Stop All","danger","stop-mobile")}</div>${commonTable(["","วิดีโอ","อุปกรณ์","เวลาส่ง","สถานะ","จัดการ"],rows)}`)}${panel("Schedule", `<div class="form-grid three">${field("วันและเวลา",`<input type="datetime-local" value="2026-07-28T18:00">`)}${field("ช่วงห่าง (นาที)",`<input type="number" value="30">`)}${field("วิธีกระจาย",select(["วนตามลำดับอุปกรณ์","สุ่มสมดุล","เลือกเอง"]))}</div><div class="row-actions" style="margin-top:10px">${button("ตั้งเวลาให้ที่เลือก","primary","set-mobile-time")}${button("ล้างเวลา","","clear-time")}${button("ล้าง History","danger","clear-history")}</div>`)}</div><div class="stack">${panel("Devices & Channels", `<div class="stack"><div class="setting-row"><div class="cell-title"><span class="thumb device">A</span><div><strong>Device 01</strong><small>${name} · ออนไลน์</small></div></div>${badge("พร้อม","success")}</div><div class="setting-row"><div class="cell-title"><span class="thumb device">A</span><div><strong>Device 02</strong><small>${name} · ออนไลน์</small></div></div>${badge("กำลังทำงาน","warning")}</div><div class="row-actions">${button("Scan ADB","","scan-adb")}${routeButton("จัดการอุปกรณ์","adb/devices")}</div></div>`)}${panel("Video Library", `<input class="search" style="width:100%" type="search" placeholder="ค้นหาวิดีโอ"><div class="stack" style="margin-top:10px">${outputs.slice(0,3).map(x=>`<div class="cell-title"><span class="thumb product">${x[5]}</span><div><strong>${x[0]}</strong><small>${x[2]} · ${x[3]}</small></div></div>`).join("")}</div>`,button("Scan Library","","scan-library"))}</div></div>`;
}

function storyProjectRail(active="") {
  const items=[["Brief","story/brief"],["Characters","story/characters"],["Story & Script","story/script"],["Storyboard","story/storyboard"],["Generate","story/generate"],["Assemble","story/assemble"]];
  return panel("โปรเจกต์ปัจจุบัน", `<div class="product-card"><div class="product-visual" style="height:120px;background:linear-gradient(135deg,#182b48,#603858)">☂</div><div class="product-copy"><h3>คืนฝนพรำ</h3><p>01:00 · 9:16 · AI Guided</p></div></div><div class="stack" style="margin-top:10px">${items.map((x,i)=>`<button class="btn ${active===x[1]?"primary":""}" style="text-align:left" data-route="${x[1]}">${i+1}. ${x[0]}</button>`).join("")}</div>`, routeButton("Projects","story/projects"));
}

function renderStoryProjects() {
  const cards=[
    ["คืนฝนพรำ","Romance / Drama","01:00","Storyboard 6/8","☂",72],
    ["หนึ่งวันกับ Urban Runner","Product Story","00:30","Generate 3/4","👟",58],
    ["The Last Message","Mini Drama","02:30","Script Draft","✉",34],
    ["Summer Skincare","Lifestyle","00:45","Complete","🧴",100]
  ].map((x,i)=>`<article class="product-card"><div class="product-visual" style="height:150px;background:linear-gradient(135deg,#182f4c,#5b355f)">${x[4]}</div><div class="product-copy"><div style="display:flex;justify-content:space-between">${badge(x[1],"purple")}${badge(x[3],x[5]===100?"success":"warning")}</div><h3>${x[0]}</h3><p>${x[2]} · แก้ไขล่าสุดวันนี้ ${14-i}:2${i}</p>${pct(x[5])}<div class="row-actions">${routeButton("เปิดโปรเจกต์",i===3?"story/assemble":"story/storyboard","primary")}${button("⋮","icon","project-menu")}</div></div></article>`).join("");
  return `<div class="metric-row">${metric("โปรเจกต์ทั้งหมด","12","□")}${metric("กำลังทำ","3","▶","purple")}${metric("รอตรวจสอบ","2","◉","warning")}${metric("เสร็จแล้ว","7","✓","success")}</div><section class="panel"><div class="toolbar"><input class="search" type="search" placeholder="ค้นหาชื่อโปรเจกต์"><select><option>ทุกสถานะ</option><option>Draft</option><option>Generating</option><option>Complete</option></select><select><option>แก้ไขล่าสุด</option><option>สร้างล่าสุด</option><option>ความยาว</option></select>${routeButton("สร้างโปรเจกต์ใหม่","story/brief","primary")}${button("นำเข้า StoryPlan","","import-story")}</div><div class="product-grid" style="grid-template-columns:repeat(4,1fr)">${cards}</div></section>`;
}

function renderStoryBrief() {
  return `<div class="grid rail"><div>${storyProjectRail("story/brief")}</div><div class="stack">${panel("1. Story Brief", `<div class="form-grid">${field("ชื่อโปรเจกต์",`<input type="text" value="คืนฝนพรำ">`)}${field("โหมดการสร้าง",select(["AI Auto","AI Guided","Manual"],"AI Guided"))}${field("รูปแบบความยาว",select(["Short 6–15s","Medium 16–60s","Long 61–119s","Story 2 นาทีขึ้นไป"],"Medium 16–60s"))}${field("ความยาวเป้าหมาย",`<div style="display:flex;gap:7px"><button class="btn" data-action="duration-minus">−</button><input type="text" value="01:00" style="flex:1;text-align:center"><button class="btn" data-action="duration-plus">+</button></div>`)}${field("แนวเรื่อง",select(["Mini Drama","Product Story","Tutorial","Lifestyle","Comedy","Cinematic"],"Mini Drama"))}${field("Aspect Ratio",select(["9:16","16:9","1:1","4:5"]))}${field("ภาษา",select(["ไทย","English","ไม่มีบทพูด"]))}${field("กลุ่มผู้ชม",select(["ทั่วไป","วัยทำงาน","วัยรุ่น","ครอบครัว"]))}</div><div style="height:11px"></div>${field("แนวคิดหรือเรื่องที่ต้องการ",`<textarea>หญิงสาวพบข้อความเก่าจากคนที่จากไปในคืนฝนตก และตัดสินใจกลับไปยังร้านกาแฟที่เคยพบกันครั้งแรก</textarea>`)}<div style="height:11px"></div>${field("ข้อกำหนดสำคัญ",`<textarea placeholder="สิ่งที่ต้องมี สิ่งที่ห้ามเปลี่ยน และข้อจำกัดของเรื่อง">โทนอบอุ่นปนเศร้า ไม่มีความรุนแรง จบแบบมีความหวัง</textarea>`)}` , button("ให้ AI วิเคราะห์ Brief","primary","analyze-brief"))}${panel("Story Direction", `<div class="grid three"><div class="provider-card selected"><strong>Emotional</strong><small>เน้นความรู้สึกและความสัมพันธ์</small></div><div class="provider-card"><strong>Cinematic</strong><small>ภาพและจังหวะแบบภาพยนตร์</small></div><div class="provider-card"><strong>Commercial</strong><small>กระชับและเชื่อมกับสินค้า</small></div></div>`)}</div><div class="stack">${panel("Prompt Source", `<div class="provider-card selected"><div class="provider-head"><strong>AI Provider</strong>${badge("Gemini","success")}</div><small>ใช้ Local Fallback อัตโนมัติ</small></div><div class="provider-card" style="margin-top:8px"><strong>Local Template</strong><small>ใช้งานได้โดยไม่ต้องมี API</small></div>`,routeButton("ตั้งค่า AI","settings/ai"))}${panel("ประมาณการ", `<div class="setting-row"><span>จำนวน Shot</span><strong>8</strong></div><div class="setting-row"><span>ความยาวรวม</span><strong>00:58–01:02</strong></div><div class="setting-row"><span>ตัวละครแนะนำ</span><strong>2</strong></div><div class="setting-row"><span>เครดิตวิดีโอ</span><strong>ประมาณ 160</strong></div>`)}${panel("ตรวจสอบ", `<div class="alert success">Brief พร้อมสร้าง Story Plan</div><div style="height:8px"></div><div class="alert info">ข้อมูลจะถูกบันทึกเป็น Version 1</div>`,routeButton("บันทึกและไป Characters","story/characters","primary"))}</div></div>`;
}

function renderStoryCharacters() {
  const character=(name,role,icon,selected=false)=>`<article class="product-card ${selected?'selected':''}" style="border-color:${selected?'var(--purple)':'var(--line)'}"><div class="product-visual" style="height:170px;background:linear-gradient(135deg,#d7b6a2,#554b63)">${icon}</div><div class="product-copy"><div style="display:flex;justify-content:space-between">${badge(role,"purple")}${badge("ล็อกแล้ว","success")}</div><h3>${name}</h3><p>Reference 3 ภาพ · Voice 1</p><div class="row-actions">${button("แก้ไข","","edit-character")}${button("ดู Reference","","view-character-refs")}</div></div></article>`;
  return `<div class="grid rail"><div>${storyProjectRail("story/characters")}</div><div class="stack">${panel("2. Characters", `<div class="toolbar" style="padding:0 0 10px;border:0">${button("แนบรูปตัวละคร","primary","upload-character")}${button("ให้ AI สร้างตัวละคร","cyan","generate-character")}${button("เลือกจาก Library","","pick-character")}</div><div class="grid three">${character("แพร","ตัวละครหลัก","👩",true)}${character("นนท์","ตัวละครรอง","👨")}${`<button class="empty-state panel" data-action="add-character" style="cursor:pointer"><div><i>＋</i><h2>เพิ่มตัวละคร</h2><p>แนะนำไม่เกิน 3 ตัวสำหรับ MVP</p></div></button>`}</div>`,button("สร้าง Character Sheet","","generate-character-sheet"))}${panel("Character Reference Set", `<div class="grid four">${["หน้าตรง","มุม 3/4","เต็มตัว","Expression"].map((x,i)=>`<article class="shot-card"><div class="shot-image" style="height:130px">👩<span>${i+1}</span></div><div class="shot-copy"><strong>${x}</strong><div class="shot-meta"><span>Reference</span>${badge("อนุมัติ","success")}</div></div></article>`).join("")}</div>`,button("Regenerate Set","","regenerate-character-set"))}</div><div class="stack">${panel("ตัวละคร — แพร", `<div class="stack">${field("ชื่อ",`<input type="text" value="แพร">`)}${field("บทบาท",select(["ตัวละครหลัก","ตัวละครรอง","ผู้บรรยาย"]))}${field("บุคลิก",`<textarea>เงียบ สุขุม เก็บความรู้สึก แต่มีความหวัง</textarea>`)}${field("รูปลักษณ์",`<textarea>หญิงไทยวัย 28 ปี ผมยาวสีดำ เสื้อโค้ตสีน้ำเงินเข้ม</textarea>`)}${field("เสียง",select(["Voice Reference — Prae 01","สร้างเสียงใหม่","ไม่มีบทพูด"]))}${toggleRow("Lock Identity","ใบหน้าและสัดส่วน",true)}${toggleRow("Lock Wardrobe","เสื้อโค้ตสีน้ำเงิน",true)}${toggleRow("Lock Voice","โทนเสียงเดียวทุกฉาก",true)}</div>`,button("บันทึกตัวละคร","primary","save-character"))}${panel("Continuity Check", `<div class="alert success">Reference ครบสำหรับสร้าง Storyboard</div><div class="setting-row"><span>ใบหน้า</span>${badge("ผ่าน","success")}</div><div class="setting-row"><span>เสื้อผ้า</span>${badge("ผ่าน","success")}</div><div class="setting-row"><span>เสียง</span>${badge("ผ่าน","success")}</div>`,routeButton("ไป Story & Script","story/script","primary"))}</div></div>`;
}

function renderStoryScript() {
  const sceneRows=[
    ["1","Hook","แพรเดินกลางฝนและเห็นข้อความเก่า","8s","พร้อม"],
    ["2","Setup","ย้อนถึงร้านกาแฟที่เคยพบกัน","8s","พร้อม"],
    ["3","Conflict","แพรลังเลว่าจะกลับไปหรือไม่","8s","พร้อม"],
    ["4","Discovery","ข้อความเผยความจริงที่ไม่เคยรู้","8s","ตรวจสอบ"],
    ["5","Resolution","แพรกลับไปยังร้านกาแฟ","8s","พร้อม"],
    ["6","Closing","เธอเลือกเริ่มต้นใหม่","10s","พร้อม"]
  ].map(x=>`<tr><td>${x[0]}</td><td>${badge(x[1],"purple")}</td><td>${x[2]}</td><td>${x[3]}</td><td>${badge(x[4],x[4]==="พร้อม"?"success":"warning")}</td><td>${button("แก้ไข","","edit-scene")}</td></tr>`).join("");
  return `<div class="grid rail"><div>${storyProjectRail("story/script")}</div><div class="stack">${panel("3. Story & Script", `<div class="form-grid">${field("Logline",`<textarea>ในคืนฝนตก หญิงสาวได้รับข้อความเก่าที่พาเธอกลับไปเผชิญความทรงจำและเริ่มต้นใหม่</textarea>`)}${field("Synopsis",`<textarea>แพรพบข้อความที่ถูกตั้งเวลาไว้จากคนสำคัญ เธอเดินทางกลับไปยังร้านกาแฟเก่าและพบความจริงที่ช่วยให้เธอปล่อยวาง</textarea>`)}</div><div class="row-actions" style="margin-top:10px">${button("ให้ AI เขียนใหม่","","rewrite-story")}${button("ขยายเรื่อง","","expand-story")}${button("ตรวจ Continuity","primary","validate-story")}</div>`)}${panel("Scene List",commonTable(["ฉาก","Beat","เหตุการณ์","เวลา","สถานะ","จัดการ"],sceneRows),`<div class="row-actions">${button("เพิ่มฉาก","","add-scene")}${button("จัดเวลาอัตโนมัติ","","auto-duration")}</div>`)}${panel("Story Arc", `<div class="story-arc"><div class="act one">Act 1 — Setup · 0:00–0:16</div><div class="act two">Act 2 — Conflict & Discovery · 0:17–0:42</div><div class="act three">Act 3 — Resolution · 0:43–1:00</div></div>`)}</div><div class="stack">${panel("Scene 04 — Discovery", `<div class="stack">${field("Purpose",select(["Discovery","Conflict","Turning Point"]))}${field("Action",`<textarea>แพรอ่านข้อความและหยุดนิ่งเมื่อเข้าใจความจริง</textarea>`)}${field("Dialogue",`<textarea>บางคำตอบไม่ได้มาช้าเกินไป ถ้าเรายังพร้อมจะฟัง</textarea>`)}${field("Voice-over",`<textarea placeholder="เว้นว่างหากไม่ใช้"></textarea>`)}${field("Mood",select(["เศร้าแต่เริ่มเข้าใจ","อบอุ่น","ตึงเครียด"]))}${toggleRow("ใช้ตัวละคร แพร","Character Lock",true)}${toggleRow("ใช้สถานที่ ร้านกาแฟ","Location Lock",true)}</div>`,button("บันทึกฉาก","primary","save-scene"))}${panel("Duration Budget", `<div class="setting-row"><span>เป้าหมาย</span><strong>01:00</strong></div><div class="setting-row"><span>รวมปัจจุบัน</span><strong>00:58</strong></div><div class="setting-row"><span>เหลือ</span>${badge("+00:02","warning")}</div>${pct(97)}`,routeButton("สร้าง Storyboard","story/storyboard","primary"))}</div></div>`;
}

function storyboardCards() {
  const beats=["Hook","Setup","Conflict","Discovery","Resolution","Turning Point","CTA","Closing"];
  return beats.map((x,i)=>`<article class="shot-card ${i===3?"selected":""}"><div class="shot-image"><b>${String(i+1).padStart(2,"0")}</b><span>${i===0||i===5||i===7?"6s":"8s"}</span>${["☂","☕","◐","✉","☕","☂","▣","☂"][i]}</div><div class="shot-copy"><strong>${x}</strong><div class="shot-meta"><span>${i%2?"Grok":"Flow"}</span>${badge(i===3||i===6?"ตรวจสอบ":"พร้อมสร้าง",i===3||i===6?"warning":"success")}</div></div></article>`).join("");
}

function renderStoryboard() {
  return `<div class="grid rail"><div>${storyProjectRail("story/storyboard")}</div><div class="stack">${panel("4. Storyboard", `<div class="toolbar" style="padding:0 0 10px;border:0">${button("สร้าง Storyboard","primary","generate-storyboard")}${button("Regenerate ทั้งหมด","","regenerate-storyboard")}<span style="margin-left:auto">รวม <strong>00:58</strong> / เป้าหมาย 01:00</span>${button("จัดสรรเวลาอัตโนมัติ","cyan","auto-duration")}</div><div class="storyboard-grid">${storyboardCards()}</div>`)}${panel("โครงเรื่อง (Story Arc)", `<div class="story-arc"><div class="act one">Act 1 — แนะนำ & ปูพื้น</div><div class="act two">Act 2 — จุดเปลี่ยน & ความขัดแย้ง</div><div class="act three">Act 3 — คลี่คลาย & ปิดเรื่อง</div></div><div class="stage-line" style="margin-top:10px">${[1,2,3,4,5,6,7,8].map((x,i)=>`<span class="stage ${i===3?"active":i<3?"done":""}" style="flex:1;text-align:center">${String(x).padStart(2,"0")} · ${i===0||i===5||i===7?6:8}s</span>`).join("")}</div>`)} </div><div class="stack">${panel("Shot 04 — จุดเปลี่ยน", `<div class="stack">${field("Purpose",select(["Discovery","Turning Point","Conflict"]))}${field("Action",`<textarea>เธอหยุดเดิน มองคน และได้ใจความจริง</textarea>`)}${field("Dialogue",`<textarea>(ไม่มีคำพูด)</textarea>`)}${field("Camera",select(["Medium Close-up, Eye level","Wide shot","Handheld Close-up"]))}${field("Mood",select(["เศร้า แต่เริ่มเข้าใจ","ตึงเครียด","อบอุ่น"]))}${field("Provider",select(["Grok","Google Flow"]))}<div class="grid four">${["ใบหน้า","เสื้อผ้า","สถานที่","สินค้า"].map(x=>`<label class="form-field"><span>${x}</span><button class="toggle on" data-action="toggle-continuity"></button></label>`).join("")}</div>${field("Prompt Preview",`<textarea>หญิงสาวยืนอยู่ริมถนนสายฝนในคืนเมือง แสงไฟสะท้อนบนพื้นเปียก...</textarea>`)}</div>`, `<div class="row-actions">${button("แก้ Prompt","","edit-prompt")}${button("สร้างภาพใหม่","","regenerate-shot")}${button("อนุมัติ Shot","primary","approve-shot")}</div>`)}${panel("สถานะ", `<div class="setting-row"><span>ทั้งหมด</span><strong>8 Shot</strong></div><div class="setting-row"><span>อนุมัติแล้ว</span><strong style="color:var(--green)">6</strong></div><div class="setting-row"><span>ต้องตรวจสอบ</span><strong style="color:var(--amber)">2</strong></div>`,routeButton("ไป Generate","story/generate","primary"))}</div></div>`;
}

function renderStoryGenerate() {
  const rows=[1,2,3,4,5,6,7,8].map((n,i)=>`<tr><td><input type="checkbox" ${i<6?"checked":""}></td><td><div class="cell-title"><span class="thumb story">${String(n).padStart(2,"0")}</span><div><strong>Shot ${String(n).padStart(2,"0")} — ${["Hook","Setup","Conflict","Discovery","Resolution","Turning Point","CTA","Closing"][i]}</strong><small>${i===0||i===5||i===7?"6":"8"} วินาที</small></div></div></td><td>${badge(i%2?"Grok":"Flow",i%2?"muted":"cyan")}</td><td>${badge(i<6?"อนุมัติ":"ต้องตรวจสอบ",i<6?"success":"warning")}</td><td>${i<3?pct(100):i===3?pct(42):pct(0)}</td><td>${button(i<3?"เปิดผล":"ตั้งค่า","","open-shot")}</td></tr>`).join("");
  return `<div class="grid rail"><div>${storyProjectRail("story/generate")}</div><div class="stack">${panel("5. Generate", `<div class="alert info">เลือกเฉพาะ Shot ที่อนุมัติแล้ว ระบบจะส่งเป็นงานแยกเข้าสู่ Background Workflow</div><div class="toolbar" style="padding:10px 0 0;border:0">${button("เลือกที่อนุมัติแล้ว","","select-approved")}${button("ตรวจ Provider","","validate-providers")}${button("ส่งเข้า Workflow","primary","queue-story-shots")}</div>`)}${panel("Shot Generation",commonTable(["","Shot","Provider","สถานะ","ความคืบหน้า","จัดการ"],rows),`<div class="row-actions">${button("Pause Project","","pause-project")}${button("Retry Failed","","retry-failed")}${button("Cancel Pending","danger","cancel-pending")}</div>`)}</div><div class="stack">${panel("Provider Routing", `<div class="provider-card selected"><div class="provider-head"><strong>Auto Routing</strong>${badge("เปิด","success")}</div><small>เลือก Provider ตาม Reference, Duration และ Availability</small></div><div class="setting-row"><span>Character shots</span><strong>Flow</strong></div><div class="setting-row"><span>Motion shots</span><strong>Grok</strong></div><div class="setting-row"><span>Fallback</span><strong>Flow Lite</strong></div>`,routeButton("ตั้งค่า AI","settings/ai"))}${panel("Generation Budget", `<div class="setting-row"><span>Shot ทั้งหมด</span><strong>8</strong></div><div class="setting-row"><span>ส่งสร้าง</span><strong>6</strong></div><div class="setting-row"><span>เครดิตประมาณ</span><strong>120</strong></div><div class="setting-row"><span>เวลาประมาณ</span><strong>12–18 นาที</strong></div>${pct(42)}`)}${panel("Continuity QA", `<div class="setting-row"><span>Character Reference</span>${badge("ครบ","success")}</div><div class="setting-row"><span>Start/End Frames</span>${badge("7/8","warning")}</div><div class="setting-row"><span>Duration Budget</span>${badge("ผ่าน","success")}</div>`,routeButton("ไป Assemble","story/assemble","primary"))}</div></div>`;
}

function renderStoryAssemble() {
  const track=(label,items,color)=>`<div style="display:grid;grid-template-columns:110px 1fr;gap:8px;align-items:center"><strong style="font-size:11px">${label}</strong><div style="display:flex;gap:4px">${items.map((x,i)=>`<div style="flex:${x};height:38px;border:1px solid ${color};background:${color}22;border-radius:5px;display:grid;place-items:center;font-size:9px">${String(i+1).padStart(2,"0")}</div>`).join("")}</div></div>`;
  return `<div class="grid rail"><div>${storyProjectRail("story/assemble")}</div><div class="stack">${panel("6. Assemble & Export", `<div class="product-card"><div class="product-visual" style="height:310px;background:linear-gradient(135deg,#172d49,#563653)">▶</div><div class="product-copy"><div style="display:flex;justify-content:space-between"><h3>คืนฝนพรำ — Final Preview</h3><span>00:58 / 01:00</span></div>${pct(97)}<div class="row-actions">${button("เล่นตั้งแต่ต้น","primary","play-final")}${button("Full Screen","","fullscreen")}${button("Render Preview","","render-preview")}</div></div></div>`)}${panel("Timeline", `<div class="stack">${track("Video",[1,1,1,1,1,1,1,1],"#7c3cff")}${track("Voice",[2,1,2,1,2],"#27b8f2")}${track("Music",[3,3,2],"#28d17c")}${track("Subtitle",[1,2,1,2,2],"#ffad32")}</div><div class="row-actions" style="margin-top:11px">${button("เพิ่ม Voice-over","","add-voice")}${button("เพิ่มเพลง","","add-music")}${button("สร้าง Subtitle","","generate-subtitles")}${button("Normalize Audio","","normalize-audio")}</div>`)} </div><div class="stack">${panel("Export Settings", `<div class="stack">${field("Format",select(["MP4 H.264","MP4 H.265","WebM"]))}${field("Resolution",select(["1080×1920","720×1280","1920×1080"]))}${field("Frame Rate",select(["30 fps","24 fps","60 fps"]))}${field("Audio",select(["AAC 192 kbps","AAC 128 kbps","ไม่มีเสียง"]))}${toggleRow("Burn-in Subtitle","ฝังคำบรรยายในภาพ",true)}${toggleRow("สร้างไฟล์ Metadata","StoryPlan และ Prompt Version",true)}${toggleRow("เก็บ Master Project","สำหรับแก้ไขภายหลัง",true)}</div>`,button("บันทึก Preset","","save-export-preset"))}${panel("Final QA", `<div class="setting-row"><span>ความยาว</span>${badge("ผ่าน","success")}</div><div class="setting-row"><span>Missing Shot</span>${badge("ไม่พบ","success")}</div><div class="setting-row"><span>Character Drift</span>${badge("ผ่าน","success")}</div><div class="setting-row"><span>Audio Peaks</span>${badge("ผ่าน","success")}</div><div class="setting-row"><span>Subtitle Overflow</span>${badge("1 จุด","warning")}</div>`,button("ตรวจทั้งหมดอีกครั้ง","","run-final-qa"))}${panel("ส่งออก", `<div class="alert success">พร้อม Render Final File</div><div style="height:8px"></div><div class="setting-row"><span>ไฟล์ปลายทาง</span><strong>Final-File/Story</strong></div>`,button("ส่ง Render เข้า Workflow","primary","queue-final-render"))}</div></div>`;
}

const devices = [
  ["Device 01","Samsung A54","R58W21A91","192.168.1.101:5555","ออนไลน์","TikTok"],
  ["Device 02","Pixel 8","9A221FF8","192.168.1.102:5555","กำลังทำงาน","Shopee"],
  ["Device 03","OPPO Reno","OP9X0021","USB:3-1","ออฟไลน์","ไม่ผูก"],
  ["Device 04","Samsung S22","RF8R31H2","192.168.1.104:5555","Unauthorized","TikTok"]
];

function deviceRows() {
  return devices.map((x,i)=>`<tr><td><div class="cell-title"><span class="thumb device">A</span><div><strong>${x[0]}</strong><small>${x[1]}</small></div></div></td><td><code>${x[2]}</code></td><td><code>${x[3]}</code></td><td>${badge(x[4],x[4]==="ออนไลน์"?"success":x[4]==="กำลังทำงาน"?"warning":"danger")}</td><td>${x[5]}</td><td>วันนี้ 14:${20-i*3}</td><td><div class="row-actions">${button("Refresh","","refresh-device")}${button("จัดการ","","manage-device")}${button("⋮","icon","device-menu")}</div></td></tr>`).join("");
}

function renderAdbOverview() {
  return `<div class="metric-row">${metric("Managed Devices","4","A")}${metric("ออนไลน์","2","✓","success")}${metric("กำลังทำงาน","1","▶","warning")}${metric("Issues","2","!","danger")}${metric("Mobile Queue","6","◷","purple")}</div><div class="grid aside"><div class="stack">${panel("Device Fleet",commonTable(["อุปกรณ์","Serial","ADB Socket","สถานะ","ช่องทาง","ตรวจล่าสุด","จัดการ"],deviceRows()),`<div class="row-actions">${button("Scan ADB Bus","primary","scan-adb")}${routeButton("จัดการทั้งหมด","adb/devices")}</div>`)}${panel("Mobile Queue ที่กำลังทำ",commonTable(["งาน","อุปกรณ์","แพลตฟอร์ม","ขั้นตอน","ความคืบหน้า","จัดการ"],outputs.slice(0,4).map((x,i)=>`<tr><td>${x[0]}</td><td>Device 0${i%2+1}</td><td>${i%2?"Shopee":"TikTok"}</td><td>${i===0?"กำลังอัปโหลด":"รอคิว"}</td><td>${pct(i===0?60:0)}</td><td>${button("เปิด","","open-job")}</td></tr>`).join("")),routeButton("เปิด Mobile Queue","adb/mobile-queue"))}</div><div class="stack">${panel("ADB Server", `<div class="setting-row"><span>Server</span>${badge("กำลังทำงาน","success")}</div><div class="setting-row"><span>Executable</span><strong>adb.exe</strong></div><div class="setting-row"><span>Scan Interval</span><strong>30s</strong></div><div class="setting-row"><span>Device Locks</span><strong>1 active</strong></div>`,routeButton("ตั้งค่า","settings/adb"))}${panel("ปัญหาที่ต้องแก้", `<div class="alert danger">Device 04 ต้องยืนยัน USB debugging</div><div class="alert" style="margin-top:8px">Device 03 ไม่ตอบสนองตั้งแต่ 13:42</div><div class="row-actions" style="margin-top:9px">${button("ดูวิธีแก้","","open-adb-help")}${button("ลองใหม่","","retry-devices")}</div>`)}${panel("Storage", `<div class="setting-row"><span>ไฟล์ใน Library</span><strong>48</strong></div><div class="setting-row"><span>กำลัง Sync</span><strong>2</strong></div><div class="setting-row"><span>พื้นที่อุปกรณ์ต่ำ</span><strong>1</strong></div>`,routeButton("เปิด Library","adb/library"))}</div></div>`;
}

function renderAdbDevices() {
  return `<div class="metric-row">${metric("Managed","4","A")}${metric("Connected","3","⇄","success")}${metric("Offline","1","×","danger")}${metric("Unauthorized","1","!","warning")}</div><section class="panel"><div class="toolbar">${button("Scan ADB Bus","primary","scan-adb")}${button("เพิ่มด้วย IP","","add-device-ip")}${button("ซ่อน Offline","","hide-offline")}<input class="search" type="search" placeholder="ค้นหาชื่อ รุ่น Serial หรือ Socket"><select><option>เรียงตาม: ลำดับเดิม</option><option>ออนไลน์ก่อน</option><option>ชื่อ A–Z</option></select></div>${commonTable(["อุปกรณ์","Serial / UDID","ADB Socket","สถานะ","Channel","Last Check","จัดการ"],deviceRows())}</section><div class="grid two">${panel("Connected Devices (Raw ADB)", `<div class="stack">${devices.slice(0,3).map(x=>`<div class="setting-row"><div class="cell-title"><span class="thumb device">A</span><div><strong>${x[2]}</strong><small>${x[3]}</small></div></div>${badge(x[4],x[4]==="ออนไลน์"?"success":x[4]==="กำลังทำงาน"?"warning":"danger")}${button("Manage","","manage-device")}</div>`).join("")}</div>`,button("Refresh Raw List","","scan-adb"))}${panel("Device Inspector", `<div class="stack">${field("ชื่ออุปกรณ์",`<input type="text" value="Device 01">`)}${field("Model",`<input type="text" value="Samsung A54" disabled>`)}${field("ADB Socket",`<input type="text" value="192.168.1.101:5555">`)}${field("กลุ่ม",select(["Production","Testing","สำรอง"]))}${toggleRow("อนุญาต Mobile Queue","รับงานโพสต์อัตโนมัติ",true)}${toggleRow("Auto reconnect","เชื่อมใหม่เมื่อหลุด",true)}</div>`,`<div class="row-actions">${button("เปิด Shell","","open-shell")}${button("บันทึก","primary","save-device")}</div>`)}</div>`;
}

function renderAdbChannels() {
  const rows=devices.map((x,i)=>`<tr><td><div class="cell-title"><span class="thumb device">A</span><div><strong>${x[0]}</strong><small>${x[1]}</small></div></div></td><td>${select(["TikTok","Shopee","ไม่ผูก"],x[5])}</td><td>${select(["@autogt.beauty","@review.lab","AutoGT Official","ไม่เลือก"],i%2?"AutoGT Official":"@autogt.beauty")}</td><td>${select(["Default Mobile","Safe Post","High Volume"])}</td><td>${badge(x[4],x[4]==="ออนไลน์"?"success":x[4]==="กำลังทำงาน"?"warning":"danger")}</td><td>${button("ทดสอบ","","test-channel")}</td></tr>`).join("");
  return `<div class="grid aside"><section class="panel"><div class="toolbar">${button("Auto Map","primary","auto-map-channels")}${button("ล้าง Mapping","danger","clear-mapping")}<input class="search" type="search" placeholder="ค้นหาอุปกรณ์หรือบัญชี"></div>${commonTable(["อุปกรณ์","แพลตฟอร์ม","บัญชี / ช่องทาง","Posting Profile","สถานะ","ตรวจสอบ"],rows)}</section><div class="stack">${panel("Mapping Rules", `<div class="stack">${toggleRow("หนึ่งบัญชีต่อหนึ่งอุปกรณ์","ป้องกัน session ชนกัน",true)}${toggleRow("ล็อกอุปกรณ์ระหว่างโพสต์","งานอื่นต้องรอคิว",true)}${toggleRow("Fallback Device","ย้ายงานเมื่อเครื่องออฟไลน์",true)}${field("อุปกรณ์สำรอง",select(["Device 03","Device 04","ไม่กำหนด"]))}</div>`,button("บันทึก Rules","primary","save-mapping-rules"))}${panel("Conflict Check", `<div class="alert success">ไม่พบ Mapping ซ้ำ</div><div class="setting-row"><span>บัญชีที่ผูกแล้ว</span><strong>3</strong></div><div class="setting-row"><span>อุปกรณ์ว่าง</span><strong>1</strong></div>`,button("ตรวจอีกครั้ง","","validate-mapping"))}</div></div>`;
}

function renderAdbLibrary() {
  const cards=outputs.concat(outputs.slice(0,2)).map((x,i)=>`<article class="product-card"><div class="product-visual" style="height:120px">${x[5]}</div><div class="product-copy"><label><input type="checkbox" ${i<2?"checked":""}> เลือก</label><h3>${x[0]}</h3><p>${x[2]} · ${x[3]}</p><div style="display:flex;justify-content:space-between">${badge(i%2?"Shopee":"TikTok",i%2?"warning":"cyan")}${badge(i<2?"Synced":"Local",i<2?"success":"muted")}</div><div class="row-actions">${button("Preview","","open-output")}${button("ส่งไปเครื่อง","","push-to-device")}</div></div></article>`).join("");
  return `<div class="metric-row">${metric("ไฟล์ทั้งหมด","48","□")}${metric("เลือกแล้ว","2","✓","purple")}${metric("Synced","26","⇄","success")}${metric("รอ Sync","3","◷","warning")}</div><section class="panel"><div class="toolbar"><input class="search" type="search" placeholder="ค้นหาวิดีโอ Product ID หรือโปรเจกต์"><select><option>ทุกแพลตฟอร์ม</option><option>TikTok</option><option>Shopee</option></select><select><option>ทุกสถานะ</option><option>Local</option><option>Synced</option></select>${button("Scan Library","primary","scan-library")}${button("ส่งที่เลือกไปเครื่อง","","push-selected")}${button("ล้างที่เลือก","danger","clear-device-files")}</div><div class="product-grid">${cards}</div></section>`;
}

function renderAdbMobileQueue() {
  const rows=outputs.concat(outputs.slice(0,1)).map((x,i)=>`<tr><td><input type="checkbox" ${i<4?"checked":""}></td><td><div class="cell-title"><span class="thumb product">${x[5]}</span><div><strong>${x[0]}</strong><small>${x[2]} · ${x[3]}</small></div></div></td><td>Device 0${i%2+1}</td><td>${i%2?"Shopee":"TikTok"}</td><td>${i===0?"วันนี้ 18:00":"วันนี้ "+(18+Math.floor(i/2))+":"+(i%2?"30":"00")}</td><td>${badge(i===0?"กำลังโพสต์":i===1?"ส่งไฟล์แล้ว":"รอคิว",i===0?"warning":i===1?"cyan":"muted")}</td><td>${pct(i===0?60:i===1?25:0)}</td><td>${button("เปิด","","open-job")}</td></tr>`).join("");
  return `<div class="metric-row">${metric("ทั้งหมด","6","□")}${metric("กำลังทำ","1","▶","purple")}${metric("รอคิว","4","◷","warning")}${metric("สำเร็จวันนี้","18","✓","success")}${metric("ผิดพลาด","1","!","danger")}</div><section class="panel"><div class="toolbar">${button("Queue Selected","","queue-selected")}${button("Random Distribute","primary","random-distribute")}${button("Start All","success","start-mobile")}${button("Pause All","","pause-queue")}${button("Stop All","danger","stop-mobile")}<select><option>ทุกอุปกรณ์</option><option>Device 01</option><option>Device 02</option></select><select><option>ทุกสถานะ</option><option>กำลังทำ</option><option>รอคิว</option></select></div>${commonTable(["","วิดีโอ","อุปกรณ์","แพลตฟอร์ม","กำหนดเวลา","สถานะ","ความคืบหน้า","จัดการ"],rows)}</section><div class="grid two">${panel("Device Locks", `<div class="setting-row"><span>Device 01</span>${badge("ว่าง","success")}</div><div class="setting-row"><span>Device 02</span>${badge("ล็อกโดย JOB-102","warning")}</div>`)}${panel("Queue Policy", `<div class="setting-row"><span>งานต่ออุปกรณ์</span><strong>1</strong></div><div class="setting-row"><span>Retry สูงสุด</span><strong>3</strong></div><div class="setting-row"><span>Fallback Device</span>${badge("เปิด","success")}</div>`,routeButton("ตั้งค่า Workers","settings/workers"))}</div>`;
}

function settingsStatusPanel() {
  return panel("สถานะระบบ", `<div class="setting-row"><span>Server</span>${badge("ปกติ","success")}</div><div class="setting-row"><span>Main Extension</span>${badge("ปกติ","success")}</div><div class="setting-row"><span>TikTok Extension</span>${badge("ปกติ","success")}</div><div class="setting-row"><span>Media Engine</span>${badge("ปกติ","success")}</div><div class="setting-row"><span>ADB Server</span>${badge("เตือน","warning")}</div>`,button("ตรวจสอบอีกครั้ง","","health-check"));
}

function renderSettingsGeneral() {
  return `<div class="grid aside"><div class="stack">${panel("ภาษาและหน้าตา", `<div class="form-grid three">${field("ภาษา",select(["ไทย","English"]))}${field("ธีม",select(["Midnight Operations","System"]))}${field("ความหนาแน่น UI",select(["กระชับ","สบายตา"],"กระชับ"))}</div>`)}${panel("การเริ่มต้นระบบ", `${toggleRow("เปิดหน้าล่าสุดเมื่อเริ่มโปรแกรม","จำ Route ล่าสุด",true)}${toggleRow("ตรวจสอบ Extension อัตโนมัติ","แจ้งเตือนเมื่อเวอร์ชันไม่ตรง",true)}${toggleRow("เริ่ม Background Worker อัตโนมัติ","กู้คืนงานที่ค้างหลัง Restart",true)}${toggleRow("เปิด Live Logs อัตโนมัติ","ใช้ทรัพยากรเพิ่มเล็กน้อย",false)}`)}${panel("พฤติกรรมทั่วไป", `${toggleRow("ยืนยันก่อนหยุดงานทั้งหมด","ป้องกันการหยุดโดยไม่ตั้งใจ",true)}${toggleRow("Auto save","บันทึก Project และ Setting อัตโนมัติ",true)}${toggleRow("เปิดไฟล์เมื่อสร้างเสร็จ","เปิดเฉพาะงานที่เริ่มด้วยตนเอง",false)}${field("หน้าเริ่มต้น",select(["Dashboard","Workflow","TikTok Overview","Shopee Overview"]))}`)}${panel("รีเซ็ตข้อมูลในเครื่อง", `<div class="alert danger">รีเซ็ตการตั้งค่าจะไม่ลบ Final File และ Project ที่บันทึกไว้</div><div class="row-actions" style="margin-top:10px">${button("รีเซ็ตการตั้งค่า","danger","reset-settings")}${button("ล้าง UI Cache","","clear-ui-cache")}</div>`)}</div><div class="stack">${settingsStatusPanel()}${panel("เวอร์ชัน", `<div class="setting-row"><span>AutoGT Pro</span><strong>v2.0.0</strong></div><div class="setting-row"><span>Main Extension</span><strong>v2.4.1</strong></div><div class="setting-row"><span>TikTok Extension</span><strong>v2.4.1</strong></div><div class="setting-row"><span>Schema</span><strong>v3</strong></div>`)}${panel("บันทึก", `<div class="alert success">การเปลี่ยนแปลงบันทึกอัตโนมัติ</div>`,button("บันทึกตอนนี้","primary","save-settings"))}</div></div>`;
}

function renderSettingsWorkers() {
  const workerRows=[["Flow Worker",2,2,"Provider limit"],["Grok Worker",1,2,"พร้อมรับงาน"],["Render Worker",2,3,"CPU/GPU"],["Prompt AI",1,4,"พร้อมรับงาน"],["ADB Worker",2,4,"ต่ออุปกรณ์"]].map(x=>`<tr><td>${x[0]}</td><td>${x[1]}</td><td><input type="number" value="${x[2]}" style="width:70px"></td><td>${badge(x[3],x[1]===x[2]?"warning":"success")}</td><td>${button("Restart","","restart-worker")}</td></tr>`).join("");
  return `<div class="grid aside"><div class="stack">${panel("Concurrency", `<div class="form-grid">${field("จำนวนงานพร้อมกันสูงสุด",`<input type="number" value="8">`)}${field("Queue polling interval",select(["1 วินาที","2 วินาที","5 วินาที"]))}</div><div style="height:10px"></div>${commonTable(["Worker Pool","กำลังใช้","สูงสุด","สถานะ","จัดการ"],workerRows)}`,button("ใช้ค่าแนะนำ","","apply-worker-defaults"))}${panel("Queue Policy", `${toggleRow("ทำงานเบื้องหลังเมื่อเปลี่ยนหน้า","งานไม่ผูกกับ Route",true)}${toggleRow("กู้คืนงานหลัง Server Restart","Resume จาก checkpoint ล่าสุด",true)}${toggleRow("ข้ามงานที่ล้มเหลว","ไม่ขวางงานถัดไป",true)}${field("จำนวน Retry อัตโนมัติ",`<input type="number" value="3">`)}${field("Retry delay",select(["30 วินาที","1 นาที","5 นาที"]))}`)}${panel("Locks & Rate Limits", `${toggleRow("หนึ่งงานโพสต์ต่อบัญชี","ป้องกัน session ชนกัน",true)}${toggleRow("หนึ่ง Mobile Job ต่ออุปกรณ์","ใช้ Device Lock",true)}${toggleRow("Provider circuit breaker","พัก Provider เมื่อ error ต่อเนื่อง",true)}${field("Timeout ต่อ Generation",select(["10 นาที","15 นาที","30 นาที"]))}`)}</div><div class="stack">${panel("Queue Health", `<div class="setting-row"><span>กำลังรัน</span><strong>7 / 8</strong></div><div class="setting-row"><span>รอคิว</span><strong>9</strong></div><div class="setting-row"><span>Oldest wait</span><strong>01:18</strong></div><div class="setting-row"><span>Stalled</span>${badge("0","success")}</div>${pct(87)}`,routeButton("เปิด Workflow","workflow"))}${panel("Background Service", `<div class="setting-row"><span>สถานะ</span>${badge("Running","success")}</div><div class="setting-row"><span>PID</span><strong>12844</strong></div><div class="setting-row"><span>Uptime</span><strong>7d 14h</strong></div><div class="setting-row"><span>Heartbeats</span>${badge("Healthy","success")}</div>`,`<div class="row-actions">${button("Restart Service","warning","restart-service")}${button("Stop","danger","stop-service")}</div>`)}${panel("บันทึก", `<div class="alert info">ค่าที่เปลี่ยนจะใช้กับงานใหม่ งานที่กำลังทำจะไม่ถูกย้าย Worker</div>`,button("บันทึกการเปลี่ยนแปลง","primary","save-settings"))}</div></div>`;
}

function renderSettingsAI() {
  const mapping=[["Story Planning","Gemini","gemini-pro","0.60","8,192"],["Prompt Refinement","Gemini","gemini-flash","0.40","8,192"],["Character Design","Gemini","gemini-flash","0.70","4,096"],["Dialogue","Gemini","gemini-pro","0.45","8,192"],["Storyboard Description","Gemini","gemini-flash","0.50","4,096"],["Caption","Gemini","gemini-flash","0.35","2,048"]].map(x=>`<tr><td>${x[0]}</td><td>${select(["Gemini","OpenAI","xAI","Local"],x[1])}</td><td><input type="text" value="${x[2]}"></td><td><input type="number" value="${x[3]}" step="0.05"></td><td>${x[4]}</td></tr>`).join("");
  return `<div class="grid aside"><div class="stack">${panel("แหล่งสร้าง Prompt", `<div class="grid three"><div class="provider-card selected"><strong>Auto</strong><small>ใช้ AI ก่อน หากล้มเหลวใช้ Local</small></div><div class="provider-card"><strong>AI Provider</strong><small>ใช้ AI เท่านั้น</small></div><div class="provider-card"><strong>Local Only</strong><small>ไม่เรียก API</small></div></div><div class="alert success" style="margin-top:10px">Local Prompt Engine พร้อมใช้งานเสมอ</div>`)}${panel("Primary Provider", `<div class="grid four"><div class="provider-card"><strong>OpenAI</strong><small>ไม่ได้ตั้งค่า</small></div><div class="provider-card selected"><strong>Google Gemini</strong><small style="color:var(--green)">เชื่อมต่อแล้ว</small></div><div class="provider-card"><strong>xAI</strong><small>ไม่ได้ตั้งค่า</small></div><div class="provider-card"><strong>OpenAI-compatible</strong><small>Custom endpoint</small></div></div><div class="form-grid" style="margin-top:12px">${field("API Base URL",`<input type="text" value="https://generativelanguage.googleapis.com/v1beta/openai/">`)}${field("API Key",`<input type="password" value="••••••••••••••••••••••••">`)}${field("Fast Model",`<input type="text" value="gemini-flash-latest">`)}${field("Quality Model",`<input type="text" value="gemini-pro-latest">`)}</div><div class="row-actions" style="margin-top:10px">${button("ทดสอบการเชื่อมต่อ","","test-ai-provider")}${button("จัดการ Key","","manage-api-key")}${button("บันทึก","primary","save-ai-provider")}</div>`)}${panel("Fallback Policy", `<div class="flow-chain"><span class="flow-node primary">Primary AI</span><span class="flow-arrow">→</span><span class="flow-node">Retry 1 ครั้ง</span><span class="flow-arrow">→</span><span class="flow-node">Secondary AI</span><span class="flow-arrow">→</span><span class="flow-node fallback">Local Prompt Engine</span></div>${toggleRow("ใช้ Local Fallback อัตโนมัติ","เมื่อ AI ล้มเหลวหรือไม่ตอบสนอง",true)}${toggleRow("ซ่อม JSON อัตโนมัติ","พยายามแก้ Structured Output หนึ่งครั้ง",true)}${toggleRow("ห้ามหยุด Workflow เมื่อ AI ล้มเหลว","ใช้ Template ภายในแทน",true)}`)}${panel("Model Routing",commonTable(["งาน","Provider","Model","Creativity","Max Tokens"],mapping),button("รีเซ็ตเป็นค่าเริ่มต้น","","reset-model-routing"))}</div><div class="stack">${panel("สถานะ Provider", `<div class="setting-row"><span>Local Prompt Engine</span>${badge("พร้อม","success")}</div><div class="setting-row"><span>Google Gemini</span>${badge("เชื่อมต่อแล้ว","success")}</div><div class="setting-row"><span>OpenAI</span>${badge("ไม่ได้ตั้งค่า","danger")}</div><div class="setting-row"><span>xAI</span>${badge("ไม่ได้ตั้งค่า","danger")}</div>`)}${panel("การใช้งานวันนี้", `<div class="setting-row"><span>Requests</span><strong>1,284</strong></div><div class="setting-row"><span>Tokens โดยประมาณ</span><strong>2.36M</strong></div><div class="setting-row"><span>ค่าใช้จ่ายโดยประมาณ</span><strong>$0.21</strong></div><div class="setting-row"><span>Fallback used</span><strong>14</strong></div>`)}${panel("ความปลอดภัย", `<div class="alert success">API key เก็บในเครื่องและเข้ารหัส</div>${toggleRow("ไม่ส่ง Key ไป Frontend","Backend proxy only",true)}${toggleRow("ปิดบังข้อมูลใน Logs","Authorization และ Secret",true)}`)}${panel("บันทึก", `<div class="alert info">หากไม่ตั้งค่า AI ระบบจะใช้ Local Prompt Engine โดยอัตโนมัติ</div>`,button("บันทึกการเปลี่ยนแปลง","primary","save-settings"))}</div></div>`;
}

function renderSettingsPrompts() {
  const templates=[["story-director.v1","Story Planning","Active","12 routes"],["product-review.v3","Product Video","Active","Flow, Grok"],["continuity-director.v1","Character Lock","Active","Story"],["caption-th.v2","Caption","Active","TikTok"],["safety-product.v2","Claim Validation","Active","All"]].map(x=>`<tr><td><strong>${x[0]}</strong></td><td>${x[1]}</td><td>${badge(x[2],"success")}</td><td>${x[3]}</td><td>${button("แก้ไข","","edit-template")}${button("Duplicate","","duplicate-template")}</td></tr>`).join("");
  return `<div class="grid aside"><div class="stack">${panel("Prompt Library", `<div class="toolbar" style="padding:0 0 10px;border:0"><input class="search" type="search" placeholder="ค้นหา Template หรือ Version"><select><option>ทุกประเภท</option><option>Story</option><option>Product Video</option><option>Caption</option></select>${button("สร้าง Template","primary","create-template")}${button("Import","","import-template")}</div>${commonTable(["Version","ประเภท","สถานะ","ใช้งานกับ","จัดการ"],templates)}`)}${panel("Master Prompt Editor", `<div class="form-grid">${field("Prompt Version",`<input type="text" value="story-director.v1">`)}${field("Output Schema",select(["story-plan.schema.v1","shot-plan.schema.v1"]))}</div><div style="height:10px"></div>${field("System Prompt",`<textarea style="min-height:220px">You are the AutoGT Pro Story Director. Return only structured JSON that follows the selected schema. Respect target duration, verified product facts, character continuity and provider capabilities...</textarea>`)}<div class="row-actions" style="margin-top:10px">${button("Validate","","validate-prompt")}${button("ทดสอบกับข้อมูลตัวอย่าง","","test-prompt")}${button("บันทึกเป็น Version ใหม่","primary","save-prompt-version")}</div>`)} </div><div class="stack">${panel("Prompt Engine", `<div class="setting-row"><span>Active Version</span><strong>story-director.v1</strong></div><div class="setting-row"><span>Templates</span><strong>12</strong></div><div class="setting-row"><span>Schema Validation</span>${badge("ON","success")}</div><div class="setting-row"><span>Local Fallback</span>${badge("Ready","success")}</div>`)}${panel("Test Result", `<div class="alert success">JSON ผ่าน Schema Validation</div><div class="setting-row"><span>Duration</span><strong>00:58 / 01:00</strong></div><div class="setting-row"><span>Characters</span><strong>2 / 3</strong></div><div class="setting-row"><span>Shots</span><strong>8</strong></div><div class="setting-row"><span>Warnings</span>${badge("1","warning")}</div>`,button("ดู JSON","","open-json"))}${panel("Version Control", `<div class="timeline"><div class="timeline-row"><time>v1</time><span class="timeline-dot"></span><div class="timeline-copy"><strong>Active</strong><small>28 ก.ค. 2026 · Nattawat</small></div></div><div class="timeline-row"><time>draft</time><span class="timeline-dot"></span><div class="timeline-copy"><strong>Pending changes</strong><small>ยังไม่ Publish</small></div></div></div>`,button("Publish","primary","publish-prompt"))}</div></div>`;
}

function renderSettingsExtensions() {
  const rows=[["Main Extension","2.4.1","Connected","Chrome Profile 1, 2, 3"],["TikTok Extension","2.4.1","Connected","Profile 1, 3"],["Flow Bridge","1.8.0","Connected","Profile 2"],["Grok Bridge","1.5.2","Warning","Profile 3"]].map(x=>`<tr><td><strong>${x[0]}</strong></td><td>${x[1]}</td><td>${badge(x[2],x[2]==="Connected"?"success":"warning")}</td><td>${x[3]}</td><td>${button("ตรวจสอบ","","check-extension")}${button("เปิด Profile","","open-profile")}</td></tr>`).join("");
  return `<div class="grid aside"><div class="stack">${panel("Extensions",commonTable(["Extension","Version","สถานะ","Chrome Profiles","จัดการ"],rows),`<div class="row-actions">${button("ตรวจสอบทั้งหมด","primary","check-extension")}${button("Reload Extension","","reload-extension")}</div>`)}${panel("Chrome Profiles", `<div class="stack">${[1,2,3].map((x,i)=>`<div class="setting-row"><div class="cell-title"><span class="thumb">C</span><div><strong>Chrome Profile ${x}</strong><small>${i===0?"TikTok Account":i===1?"Google Flow":"Grok"}</small></div></div>${badge("Ready","success")}${button("เปิด Chrome","","open-profile")}</div>`).join("")}</div>`)} </div><div class="stack">${panel("Connection Health", `<div class="setting-row"><span>Heartbeat</span><strong>5s</strong></div><div class="setting-row"><span>Last command</span><strong>14:31:02</strong></div><div class="setting-row"><span>Pending replies</span><strong>0</strong></div><div class="setting-row"><span>Version mismatch</span>${badge("0","success")}</div>`)}${panel("Troubleshooting", `<div class="alert">Grok Bridge latency สูงกว่าปกติ</div><div class="row-actions" style="margin-top:10px">${button("ทดสอบคำสั่ง","","test-extension-command")}${button("เปิด Logs","","open-logs")}</div>`)}${panel("Extension Policy", `${toggleRow("ตรวจเวอร์ชันเมื่อเริ่มระบบ","เตือนเมื่อไม่ตรงกับ App",true)}${toggleRow("Auto reconnect","เชื่อมใหม่เมื่อ heartbeat ขาด",true)}${toggleRow("เปิด Profile ตามงาน","ไม่ใช้ Profile อื่นแทน",true)}`,button("บันทึก","primary","save-settings"))}</div></div>`;
}

function renderPlatformSettings(platform) {
  const tik=platform==="tiktok";
  return `<div class="grid aside"><div class="stack">${panel(`${tik?"TikTok":"Shopee"} Connection`, `<div class="form-grid">${field("Default Account",select(tik?["@autogt.beauty","@review.lab"]:["AutoGT Official","Review Station"]))}${field(tik?"Default Chrome Profile":"Default Device",select(tik?["Profile 1","Profile 3"]:["Device 01","Device 02"]))}</div>${toggleRow("ตรวจ Session ก่อนเริ่มงาน","หยุดและแจ้งเตือนหากใช้งานไม่ได้",true)}${toggleRow("Auto refresh session","เฉพาะเมื่อผู้ใช้อนุญาต",false)}`,button("ทดสอบการเชื่อมต่อ","","test-platform"))}${panel(tik?"Product & Showcase":"Product Discovery", `${toggleRow("ดึงข้อมูลรูปและราคา","ใช้ข้อมูลล่าสุด",true)}${toggleRow("ตรวจ stock","ข้ามสินค้าที่หมด",true)}${toggleRow("ตรวจคอมมิชชัน","บันทึกลง metadata",true)}${field("จำนวนผลลัพธ์ต่อหน้า",select(["20","50","100"]))}${field("Timeout",select(["30 วินาที","60 วินาที","120 วินาที"]))}`)}${panel(tik?"Posting Policy":"Remix & Mobile Post", `${toggleRow(tik?"ผูกสินค้าอัตโนมัติ":"ใช้ Smart Montage",tik?"เมื่อ metadata มี Product ID":"สุ่ม Shot ตามจังหวะ",true)}${toggleRow("AI Caption","ใช้ Prompt Engine กลาง",true)}${toggleRow("Rate limit guard","เว้นช่วงระหว่างคำสั่ง",true)}${field("ระยะห่างเริ่มต้น",select(["15 นาที","30 นาที","60 นาที"]))}`)}</div><div class="stack">${panel("สถานะ", `<div class="setting-row"><span>Connection</span>${badge("Ready","success")}</div><div class="setting-row"><span>Account</span><strong>${tik?"@autogt.beauty":"AutoGT Official"}</strong></div><div class="setting-row"><span>${tik?"Extension":"ADB Device"}</span>${badge("Connected","success")}</div>`)}${panel("Defaults", `<div class="stack">${field("Video Aspect",select(["9:16","16:9","1:1"]))}${field("Caption Language",select(["ไทย","English"]))}${field("Output Folder",`<input type="text" value="Final-File/${tik?"TikTok":"Shopee"}">`)}</div>`)}${panel("บันทึก", `<div class="alert info">ค่าจะใช้กับงานใหม่เท่านั้น</div>`,button("บันทึกการเปลี่ยนแปลง","primary","save-settings"))}</div></div>`;
}

function renderSettingsADB() {
  return `<div class="grid aside"><div class="stack">${panel("ADB Server", `<div class="form-grid">${field("ADB Executable",`<input type="text" value="runtime/platform-tools/adb.exe">`)}${field("Server Port",`<input type="number" value="5037">`)}${field("Scan Interval",select(["10 วินาที","30 วินาที","60 วินาที"],"30 วินาที"))}${field("Command Timeout",select(["30 วินาที","60 วินาที","120 วินาที"]))}</div><div class="row-actions" style="margin-top:10px">${button("ตรวจ ADB","primary","test-adb")}${button("Restart Server","warning","restart-adb")}</div>`)}${panel("Device Policy", `${toggleRow("Auto reconnect Wi-Fi devices","เมื่อ socket หลุด",true)}${toggleRow("Device Lock","หนึ่ง Mobile Job ต่อเครื่อง",true)}${toggleRow("ซ่อน Offline เริ่มต้น","ยังค้นหาได้จาก Filter",false)}${toggleRow("ตรวจพื้นที่ก่อนส่งไฟล์","หยุดเมื่อพื้นที่ไม่พอ",true)}${field("พื้นที่ว่างขั้นต่ำ",select(["1 GB","2 GB","5 GB"],"2 GB"))}`)}${panel("Mobile Share", `${field("TikTok Package",`<input type="text" value="com.zhiliaoapp.musically">`)}${field("Shopee Package",`<input type="text" value="com.shopee.th">`)}${toggleRow("Fallback package candidates","ลอง package สำรอง",true)}${toggleRow("Clear temp after post","ลบไฟล์จากเครื่องหลังสำเร็จ",true)}`)}</div><div class="stack">${panel("ADB Health", `<div class="setting-row"><span>Server</span>${badge("Running","success")}</div><div class="setting-row"><span>Connected</span><strong>3</strong></div><div class="setting-row"><span>Unauthorized</span><strong>1</strong></div><div class="setting-row"><span>Active locks</span><strong>1</strong></div>`,routeButton("เปิด Devices","adb/devices"))}${panel("Command Test", `<code style="display:block;padding:10px;background:#06121f;border-radius:6px;color:#8ce6b6">adb devices -l<br>R58W21A91 device model:SM_A546E<br>9A221FF8 device model:Pixel_8</code>`,button("Run Again","","test-adb"))}${panel("บันทึก", `<div class="alert success">ADB configuration valid</div>`,button("บันทึกการเปลี่ยนแปลง","primary","save-settings"))}</div></div>`;
}

function renderSettingsStorage() {
  return `<div class="grid aside"><div class="stack">${panel("โฟลเดอร์", `<div class="stack">${field("Final Files",`<div style="display:flex;gap:7px"><input type="text" value="C:\\AutoGT Pro\\Final-File" style="flex:1">${button("เลือกโฟลเดอร์","","pick-folder")}</div>`)}${field("Projects",`<div style="display:flex;gap:7px"><input type="text" value="C:\\AutoGT Pro\\Projects" style="flex:1">${button("เลือกโฟลเดอร์","","pick-folder")}</div>`)}${field("Temporary Files",`<div style="display:flex;gap:7px"><input type="text" value="C:\\AutoGT Pro\\Temp" style="flex:1">${button("เลือกโฟลเดอร์","","pick-folder")}</div>`)}</div>`)}${panel("Cleanup Policy", `${toggleRow("ลบ Temp หลังรวมคลิปสำเร็จ","เก็บเฉพาะ Final File",true)}${toggleRow("เก็บไฟล์ Generation ต้นฉบับ","ใช้พื้นที่เพิ่ม",false)}${toggleRow("ล้าง Cache อัตโนมัติ","เมื่อเกินขีดจำกัด",true)}${field("ขนาด Cache สูงสุด",select(["10 GB","25 GB","50 GB"],"25 GB"))}${field("เก็บ Logs",select(["7 วัน","30 วัน","90 วัน"],"30 วัน"))}`)}${panel("Backup", `${toggleRow("Backup Story Project","รวม StoryPlan และ Assets",true)}${toggleRow("Backup Prompt Versions","เก็บทุก Version ที่ Publish",true)}${field("Backup Folder",`<input type="text" value="D:\\AutoGT-Backup">`)}`)}</div><div class="stack">${panel("การใช้พื้นที่", `<div class="setting-row"><span>Final Files</span><strong>92 GB</strong></div><div class="setting-row"><span>Projects</span><strong>18 GB</strong></div><div class="setting-row"><span>Temporary</span><strong>12 GB</strong></div><div class="setting-row"><span>Logs & Cache</span><strong>6 GB</strong></div>${pct(25)}<small style="color:var(--muted)">128 GB จาก 512 GB</small>`,button("สแกนอีกครั้ง","","scan-storage"))}${panel("ทำความสะอาด", `<div class="alert info">ลบได้ประมาณ 14.6 GB โดยไม่กระทบ Final File</div><div class="row-actions" style="margin-top:10px">${button("ดูรายละเอียด","","inspect-cleanup")}${button("ล้างไฟล์ชั่วคราว","warning","cleanup-temp")}</div>`)}${panel("บันทึก", `<div class="alert success">ทุกโฟลเดอร์เขียนไฟล์ได้</div>`,button("บันทึกการเปลี่ยนแปลง","primary","save-settings"))}</div></div>`;
}

function renderSettingsNotifications() {
  const events=[["งานสำเร็จ","Dashboard, Desktop","ON"],["งานล้มเหลว","Desktop, Sound","ON"],["ต้องอนุมัติ","Dashboard, Desktop","ON"],["Provider Offline","Desktop, Sound","ON"],["อุปกรณ์ Offline","Dashboard","ON"],["เครดิตใกล้หมด","Dashboard, Desktop","ON"],["งานเริ่มทำ","Dashboard","OFF"]].map(x=>`<tr><td>${x[0]}</td><td>${x[1]}</td><td><button class="toggle ${x[2]==="ON"?"on":""}" data-action="toggle-notification"></button></td><td>${button("ทดสอบ","","test-notification")}</td></tr>`).join("");
  return `<div class="grid aside"><div class="stack">${panel("เหตุการณ์",commonTable(["เหตุการณ์","ช่องทาง","เปิดใช้งาน","ทดสอบ"],events))}${panel("Quiet Hours", `<div class="form-grid">${field("เริ่ม",`<input type="text" value="22:00">`)}${field("สิ้นสุด",`<input type="text" value="08:00">`)}</div>${toggleRow("อนุญาต Critical alerts","Error ที่หยุด Workflow",true)}${toggleRow("สรุปเหตุการณ์เมื่อ Quiet Hours จบ","รวมเป็นหนึ่งข้อความ",true)}`)}${panel("เสียง", `<div class="form-grid">${field("Success",select(["Soft chime","ไม่มีเสียง"]))}${field("Error",select(["Alert","Soft chime","ไม่มีเสียง"]))}</div>`)}</div><div class="stack">${panel("ช่องทาง", `${toggleRow("In-app Dashboard","แสดงใน Notification Center",true)}${toggleRow("Desktop Notification","แจ้งเตือนของ Windows",true)}${toggleRow("Sound","เล่นเสียงตามระดับ",true)}${toggleRow("Webhook","ส่งไป Endpoint ภายนอก",false)}`)}${panel("Notification Center", `<div class="setting-row"><span>ยังไม่อ่าน</span><strong>3</strong></div><div class="setting-row"><span>Critical</span><strong>1</strong></div><div class="setting-row"><span>เก็บประวัติ</span><strong>30 วัน</strong></div>`,button("เปิด Notifications","","open-notifications"))}${panel("บันทึก", `<div class="alert info">การแจ้งเตือนจะไม่หยุด Background Worker</div>`,button("บันทึกการเปลี่ยนแปลง","primary","save-settings"))}</div></div>`;
}

function renderSettingsLicense() {
  return `<div class="grid aside"><div class="stack">${panel("AutoGT Pro License", `<div class="grid two"><div class="provider-card selected"><div class="provider-head"><strong>Pro Plan</strong>${badge("ใช้งานอยู่","success")}</div><small>Background Workflow, Story Studio, 8 Workers</small><strong style="font-size:24px">Active</strong></div><div class="provider-card"><strong>Serial Number</strong><small>AGT-••••-••••-7821</small><strong>หมดอายุ 20 มิ.ย. 2027</strong></div></div><div class="row-actions" style="margin-top:10px">${button("จัดการสิทธิ์","primary","manage-license")}${button("เปลี่ยน Serial","","change-serial")}${button("ตรวจสอบออนไลน์","","verify-license")}</div>`)}${panel("Feature Access", `<div class="setting-row"><span>Concurrent Workers</span><strong>8</strong></div><div class="setting-row"><span>Create Story</span>${badge("เปิดใช้งาน","success")}</div><div class="setting-row"><span>AI Provider Routing</span>${badge("เปิดใช้งาน","success")}</div><div class="setting-row"><span>ADB Devices</span><strong>สูงสุด 20</strong></div><div class="setting-row"><span>Project Backup</span>${badge("เปิดใช้งาน","success")}</div>`)}${panel("เครดิต", `<div class="setting-row"><span>คงเหลือ</span><strong>1,240</strong></div><div class="setting-row"><span>ทั้งหมด</span><strong>2,000</strong></div>${pct(62)}<div class="row-actions" style="margin-top:10px">${button("ดูประวัติ","","credit-history")}${button("เพิ่มเครดิต","primary","add-credits")}</div>`)}</div><div class="stack">${panel("สถานะ", `<div class="setting-row"><span>License Server</span>${badge("Connected","success")}</div><div class="setting-row"><span>Last verification</span><strong>วันนี้ 14:20</strong></div><div class="setting-row"><span>Device ID</span><strong>AGT-WIN-7821</strong></div><div class="setting-row"><span>Offline grace</span><strong>29 วัน</strong></div>`)}${panel("ข้อมูลผู้ใช้", `<div class="cell-title"><span class="avatar" style="width:44px;height:44px;display:grid;place-items:center;border-radius:50%;background:#27394b">NC</span><div><strong>Nattawat C.</strong><small>Administrator · Owner</small></div></div><div style="height:10px"></div>${button("จัดการโปรไฟล์","","manage-profile")}`)}${panel("Support", `<p style="color:var(--muted);font-size:11px">License ID และ System Report จะถูกแนบโดยอัตโนมัติเมื่อขอความช่วยเหลือ</p><div class="row-actions">${button("สร้าง System Report","","create-system-report")}${button("ติดต่อ Support","","contact-support")}</div>`)}</div></div>`;
}

const RENDERERS = {
  dashboard: renderDashboard,
  workflow: renderWorkflow,
  outputs: renderOutputs,
  accounts: renderAccounts,
  logs: renderLogs,
  "tiktok/overview": () => renderModeOverview("tiktok"),
  "tiktok/showcase": renderTikTokShowcase,
  "tiktok/video": () => renderVideoStudio("tiktok"),
  "tiktok/remix": () => renderRemix("tiktok"),
  "tiktok/web-post": renderTikTokWebPost,
  "tiktok/mobile-post": () => renderMobilePost("tiktok"),
  "shopee/overview": () => renderModeOverview("shopee"),
  "shopee/import": renderShopeeImport,
  "shopee/discovery": renderShopeeDiscovery,
  "shopee/video": () => renderVideoStudio("shopee"),
  "shopee/remix": () => renderRemix("shopee"),
  "shopee/mobile-post": () => renderMobilePost("shopee"),
  "story/projects": renderStoryProjects,
  "story/brief": renderStoryBrief,
  "story/characters": renderStoryCharacters,
  "story/script": renderStoryScript,
  "story/storyboard": renderStoryboard,
  "story/generate": renderStoryGenerate,
  "story/assemble": renderStoryAssemble,
  "adb/overview": renderAdbOverview,
  "adb/devices": renderAdbDevices,
  "adb/channels": renderAdbChannels,
  "adb/library": renderAdbLibrary,
  "adb/mobile-queue": renderAdbMobileQueue,
  "settings/general": renderSettingsGeneral,
  "settings/workers": renderSettingsWorkers,
  "settings/ai": renderSettingsAI,
  "settings/prompts": renderSettingsPrompts,
  "settings/extensions": renderSettingsExtensions,
  "settings/tiktok": () => renderPlatformSettings("tiktok"),
  "settings/shopee": () => renderPlatformSettings("shopee"),
  "settings/adb": renderSettingsADB,
  "settings/storage": renderSettingsStorage,
  "settings/notifications": renderSettingsNotifications,
  "settings/license": renderSettingsLicense
};

const PAGE_ACTIONS = {
  dashboard: `${routeButton("สร้างงานใหม่","workflow","")}${button("เปิด Command","primary","open-command")}`,
  workflow: `${button("พักทั้งหมด","","pause-all")}${button("หยุดทั้งหมด","danger","stop-all")}`,
  outputs: `${button("เปิดโฟลเดอร์ Final-File","","open-folder")}${button("Scan Files","primary","scan-outputs")}`,
  accounts: `${button("สแกนบัญชี","primary","scan-accounts")}`,
  logs: `${button("Refresh","","refresh-logs")}${button("Clear","danger","clear-logs")}`,
  "tiktok/overview": routeButton("เริ่มดึงสินค้า","tiktok/showcase","primary"),
  "tiktok/showcase": `${button("Refresh Account","","refresh-account")}${button("ดึง Showcase","primary","pull-showcase")}`,
  "tiktok/video": `${button("เพิ่มสินค้า","","add-product")}${button("เริ่มสร้าง","primary","run-video")}`,
  "tiktok/remix": button("เริ่ม Queue","primary","run-remix"),
  "tiktok/web-post": button("เริ่มโพสต์","primary","run-web-post"),
  "tiktok/mobile-post": button("Start All","primary","start-mobile"),
  "shopee/overview": routeButton("ค้นหาสินค้า","shopee/discovery","primary"),
  "shopee/import": button("ดึงสินค้าจากลิงก์","primary","pull-shopee-links"),
  "shopee/discovery": button("ค้นหาสินค้า","primary","search-shopee"),
  "shopee/video": `${button("เพิ่มสินค้า","","add-product")}${button("เริ่มสร้าง","primary","run-video")}`,
  "shopee/remix": button("เริ่ม Queue","primary","run-remix"),
  "shopee/mobile-post": button("Start All","primary","start-mobile"),
  "story/projects": routeButton("สร้างโปรเจกต์ใหม่","story/brief","primary"),
  "story/brief": `${button("บันทึกแบบร่าง","","save-draft")}${routeButton("ถัดไป: Characters","story/characters","primary")}`,
  "story/characters": `${button("บันทึกแบบร่าง","","save-draft")}${routeButton("ถัดไป: Story","story/script","primary")}`,
  "story/script": `${button("บันทึกแบบร่าง","","save-draft")}${routeButton("สร้าง Storyboard","story/storyboard","primary")}`,
  "story/storyboard": `${button("บันทึกแบบร่าง","","save-draft")}${routeButton("ไป Generate","story/generate","primary")}`,
  "story/generate": button("ส่งเข้า Workflow","primary","queue-story-shots"),
  "story/assemble": button("Render Final","primary","queue-final-render"),
  "adb/overview": `${button("Scan ADB","primary","scan-adb")}`,
  "adb/devices": `${button("เพิ่มด้วย IP","","add-device-ip")}${button("Scan Bus","primary","scan-adb")}`,
  "adb/channels": button("บันทึก Mapping","primary","save-mapping-rules"),
  "adb/library": button("Scan Library","primary","scan-library"),
  "adb/mobile-queue": button("Start All","primary","start-mobile")
};

function routeGroup(route) {
  if (route.startsWith("tiktok/")) return "tiktok";
  if (route.startsWith("shopee/")) return "shopee";
  if (route.startsWith("story/")) return "story";
  if (route.startsWith("adb/")) return "adb";
  if (route.startsWith("settings/")) return "settings";
  return "";
}

function activeNavRoute(route) {
  const group = routeGroup(route);
  if (group === "tiktok") return "tiktok/overview";
  if (group === "shopee") return "shopee/overview";
  if (group === "story") return "story/projects";
  if (group === "adb") return "adb/overview";
  if (group === "settings") return "settings/general";
  return route;
}

function renderTabs(route) {
  const group = routeGroup(route);
  const tabs = TABS[group];
  const el = $("#sectionTabs");
  if (!tabs) { el.hidden = true; el.innerHTML = ""; return; }
  el.hidden = false;
  el.innerHTML = tabs.map(([key,label])=>`<button data-route="${key}" class="${key===route?"active":""}">${label}</button>`).join("");
}

function renderRoute(route) {
  if (!ROUTES[route] || !RENDERERS[route]) route = "dashboard";
  const [title,description,crumb] = ROUTES[route];
  document.title = `${title} — AutoGT Pro UI V3`;
  document.body.dataset.route = route;
  $("#pageTitle").textContent = title;
  $("#pageDescription").textContent = description;
  $("#breadcrumb").textContent = `${crumb} / ${title}`;
  $("#pageActions").innerHTML = PAGE_ACTIONS[route] || (route.startsWith("settings/") ? button("บันทึกการเปลี่ยนแปลง","primary","save-settings") : "");
  $("#screen").innerHTML = RENDERERS[route]();
  renderTabs(route);
  const active = activeNavRoute(route);
  $$(".nav-item").forEach(item=>item.classList.toggle("active",item.dataset.route===active));
  $(".main-area").scrollTop = 0;
  if (location.hash.slice(1) !== route) history.replaceState(null,"",`#${route}`);
}

function navigate(route) {
  if (!ROUTES[route]) route = "dashboard";
  location.hash = route;
}

const ACTION_MESSAGES = {
  "check-extension":"ตรวจสอบ Extension แล้ว — การเชื่อมต่อปกติ",
  "pause-all":"ส่งคำสั่งพักทุก Workflow แล้ว",
  "stop-all":"คำสั่งหยุดทั้งหมดต้องยืนยันในระบบจริง",
  "toggle-job":"เปลี่ยนสถานะ Pause/Resume ของงานนี้",
  "open-job":"เปิดรายละเอียด Workflow ที่เลือก",
  "retry-job":"ส่งงานกลับเข้า Retry Queue",
  "cancel-job":"คำสั่งยกเลิกงานต้องยืนยันก่อนดำเนินการ",
  "queue-products":"ส่งสินค้าที่เลือกเข้า Video Queue",
  "run-video":"สร้าง Jobs และส่งเข้า Background Workflow",
  "queue-story-shots":"ส่ง Shot ที่อนุมัติเข้า Background Workflow",
  "queue-final-render":"ส่ง Final Render เข้า Media Worker",
  "scan-adb":"เริ่มสแกน ADB Bus และอัปเดต Device Fleet",
  "save-settings":"บันทึกการตั้งค่าแล้ว",
  "save-draft":"บันทึก Draft และสร้าง Version ใหม่แล้ว",
  "open-command":"เปิด Command Palette",
  "open-notifications":"เปิด Notification Center",
  "open-output":"เปิด Preview ไฟล์ผลลัพธ์",
  "open-folder":"เปิดโฟลเดอร์ที่ตั้งค่าไว้",
  "test-ai-provider":"กำลังทดสอบ AI Provider และ Structured Output",
  "save-ai-provider":"บันทึก Provider โดยไม่ส่ง API Key ไป Frontend",
  "toggle-setting":"เปลี่ยนค่าการตั้งค่า",
  "toggle-continuity":"เปลี่ยน Continuity Lock ของ Shot",
  "toggle-notification":"เปลี่ยนกฎการแจ้งเตือน",
  "default":"คำสั่งนี้จะเชื่อมกับ Action/API จริงในขั้นพัฒนา"
};

let toastTimer = null;
function showToast(message) {
  const toast=$("#toast");
  toast.textContent=message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer=setTimeout(()=>toast.classList.remove("show"),2200);
}

function openCommandPalette() {
  const palette=$("#commandPalette");
  palette.hidden=false;
  $("#commandSearch").value="";
  renderCommandResults("");
  setTimeout(()=>$("#commandSearch").focus(),0);
}

function renderCommandResults(query) {
  const q=query.trim().toLowerCase();
  const items=Object.entries(ROUTES).filter(([,meta])=>!q||meta.join(" ").toLowerCase().includes(q)).slice(0,10);
  $("#commandResults").innerHTML=items.map(([route,meta])=>`<button class="btn" data-route="${route}"><strong>${meta[0]}</strong><br><small style="color:var(--muted)">${meta[1]}</small></button>`).join("");
}

document.addEventListener("click",event=>{
  const routeTarget=event.target.closest("[data-route]");
  if (routeTarget) {
    event.preventDefault();
    $("#commandPalette").hidden=true;
    navigate(routeTarget.dataset.route);
    return;
  }
  const actionTarget=event.target.closest("[data-action]");
  if (actionTarget) {
    const action=actionTarget.dataset.action;
    if (action==="open-command") return openCommandPalette();
    if (actionTarget.classList.contains("toggle")) actionTarget.classList.toggle("on");
    showToast(ACTION_MESSAGES[action]||ACTION_MESSAGES.default);
    return;
  }
  if (!event.target.closest(".command-dialog")) $("#commandPalette").hidden=true;
});

$("#commandSearch").addEventListener("input",event=>renderCommandResults(event.target.value));
document.addEventListener("keydown",event=>{
  if ((event.ctrlKey||event.metaKey)&&event.key.toLowerCase()==="k") { event.preventDefault(); openCommandPalette(); }
  if (event.key==="Escape") $("#commandPalette").hidden=true;
});
window.addEventListener("hashchange",()=>renderRoute(location.hash.slice(1)||"dashboard"));
renderRoute(location.hash.slice(1)||"dashboard");
