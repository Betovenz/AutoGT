(function rebuildAutoGTProShell() {
  'use strict';

  const legacyTikTokMain = document.querySelector('[data-mode-page="tiktok-shop"] .tiktok-content');
  const legacyShopeeMain = document.querySelector('[data-mode-page="shopee-shop"] .tiktok-content');
  const legacyGenericMain = document.querySelector('[data-mode-page="generic"] .blank-main');

  if (!legacyTikTokMain || !legacyShopeeMain || !legacyGenericMain) {
    console.error('[ui-shell] Required functional panels were not found.');
    return;
  }

  legacyTikTokMain.classList.add('platform-main', 'platform-main-tiktok');
  legacyShopeeMain.classList.add('platform-main', 'platform-main-shopee');
  legacyGenericMain.classList.add('platform-main', 'platform-main-generic');

  document.querySelector('body > main.page')?.remove();
  document.querySelector('body > header.topbar')?.remove();
  document.querySelector('body > footer.footer')?.remove();

  const template = document.createElement('template');
  template.innerHTML = `
    <section class="start-view" data-view="home">
      <div class="start-view__inner">
        <div class="start-brand" aria-label="AutoGT Pro">
          <span class="start-brand__mark">AG</span>
          <span><strong>AutoGT <em>Pro</em></strong><small>Automation Studio</small></span>
        </div>
        <div class="start-copy">
          <p class="eyebrow">AUTOMATION WORKSPACE</p>
          <h1>เลือกพื้นที่ทำงาน</h1>
          <p>จัดการสินค้า สร้างวิดีโอ และเผยแพร่คอนเทนต์จากหน้าจอเดียว</p>
        </div>
        <div class="start-modes">
          <button type="button" class="start-mode" data-route="tiktok-shop">
            <span class="material-symbols-outlined">music_note</span>
            <span><strong>TikTok Shop</strong><small>Showcase, AI video และการโพสต์</small></span>
            <span class="material-symbols-outlined">arrow_forward</span>
          </button>
          <button type="button" class="start-mode" data-route="shopee-shop">
            <span class="material-symbols-outlined">shopping_bag</span>
            <span><strong>Shopee Shop</strong><small>ค้นหาสินค้า รีวิว และงาน Affiliate</small></span>
            <span class="material-symbols-outlined">arrow_forward</span>
          </button>
          <button type="button" class="start-mode" data-route="adb-connect">
            <span class="material-symbols-outlined">android</span>
            <span><strong>ADB Connect</strong><small>จัดการอุปกรณ์ Android</small></span>
            <span class="material-symbols-outlined">arrow_forward</span>
          </button>
        </div>
        <footer class="start-footer">
          <span>&copy; 2026 AutoGT Pro</span>
          <span>Quiet automation workspace</span>
        </footer>
      </div>
    </section>

    <section class="autogt-app" data-view="mode" hidden>
      <header class="app-topbar">
        <button class="app-brand" type="button" data-route="home" aria-label="กลับหน้าหลัก">
          <span class="app-brand__mark">AG</span>
          <span class="app-brand__name">AutoGT <em>Pro</em></span>
          <span class="app-brand__badge">PRO</span>
        </button>

        <nav class="mode-tabs" aria-label="เมนูหลัก">
          <button type="button" data-route="tiktok-shop">
            <span class="material-symbols-outlined">music_note</span>TikTok Shop
          </button>
          <button type="button" data-route="shopee-shop">
            <span class="material-symbols-outlined">shopping_bag</span>Shopee Shop
          </button>
          <button type="button" data-route="adb-connect">
            <span class="material-symbols-outlined">android</span>ADB Connect
          </button>
        </nav>

        <div class="topbar-spacer"></div>
        <div class="extension-pill" data-extension-status="offline">
          <span class="extension-pill__label">Extension</span>
          <span class="extension-pill__state"><i class="status-dot"></i><b data-extension-label>Offline</b></span>
        </div>
        <label class="serial-control">
          <span>Serial Number</span>
          <input type="text" data-serial-input placeholder="AGT-********" autocomplete="off">
        </label>
        <button type="button" class="activate-button" data-serial-activate>Activate</button>
        <span class="license-state" data-serial-state>Inactive</span>
        <button type="button" class="icon-button" title="การแจ้งเตือน" aria-label="การแจ้งเตือน">
          <span class="material-symbols-outlined">notifications</span>
        </button>
        <button type="button" class="icon-button" title="ช่วยเหลือ" aria-label="ช่วยเหลือ">
          <span class="material-symbols-outlined">help</span>
        </button>
        <button type="button" class="icon-button" data-route="settings" title="ตั้งค่า" aria-label="ตั้งค่า">
          <span class="material-symbols-outlined">settings</span>
        </button>
        <span class="profile-avatar" aria-label="ผู้ใช้งาน">A</span>
      </header>

      <div class="app-frame">
        <aside class="app-sidebar">
          <div class="sidebar-context">
            <span class="sidebar-context__mode" id="modeEyebrow">TIKTOK MODE</span>
            <h2 id="modeTitle">TikTok Shop</h2>
            <p id="modeDesc">Automation workspace</p>
          </div>
          <nav class="side-nav" aria-label="เมนูฟังก์ชัน"></nav>
          <nav class="side-nav side-bottom" aria-label="เมนูระบบ">
            <span class="side-section-label">SYSTEM</span>
            <button type="button" data-open-logs><span class="material-symbols-outlined">article</span><span class="side-nav-label">Logs</span></button>
            <button type="button" data-route="downloads"><span class="material-symbols-outlined">download</span><span class="side-nav-label">Downloads</span></button>
            <button type="button" data-route="channel"><span class="material-symbols-outlined">account_circle</span><span class="side-nav-label">Channel</span></button>
            <button type="button" data-route="settings"><span class="material-symbols-outlined">settings</span><span class="side-nav-label">Settings</span></button>
          </nav>
          <div class="system-health">
            <span><i></i>System Status</span>
            <strong>All Systems Operational</strong>
          </div>
        </aside>

        <main class="app-content">
          <div class="route-meta" aria-hidden="true"><span id="routeMetaTitle"></span></div>
          <section class="mode-page mode-page-tiktok" data-mode-page="tiktok-shop"></section>
          <section class="mode-page mode-page-shopee" data-mode-page="shopee-shop" hidden></section>
          <section class="mode-page mode-page-generic" data-mode-page="generic" hidden></section>
        </main>
      </div>
    </section>
  `;

  document.body.prepend(template.content);
  document.querySelector('[data-mode-page="tiktok-shop"]').append(legacyTikTokMain);
  document.querySelector('[data-mode-page="shopee-shop"]').append(legacyShopeeMain);
  document.querySelector('[data-mode-page="generic"]').append(legacyGenericMain);

  const routePanels = [
    'channelPage',
    'shopeeProductSearchPanel',
    'shopeeRemixPanel',
    'tiktokPostWebPanel',
    'mobilePostPanel',
    'adbDevicePanel'
  ].map((id) => document.getElementById(id)).filter(Boolean);

  document.querySelectorAll('[data-flow-workbench]').forEach((panel) => {
    panel.classList.add('route-panel', 'route-panel-flow');
    panel.hidden = true;
    routePanels.push(panel);
  });

  routePanels.forEach((panel) => {
    panel.classList.add('route-panel');
    panel.hidden = true;
  });

  function makeWorkspaceHeading(eyebrow, title, description, className = '') {
    const heading = document.createElement('header');
    heading.className = `workspace-heading ${className}`.trim();
    heading.innerHTML = `
      <div>
        <p class="workspace-eyebrow">${eyebrow}</p>
        <h1>${title}</h1>
        <p class="workspace-description">${description}</p>
      </div>
    `;
    return heading;
  }

  function makeWorkspaceColumn(className) {
    const column = document.createElement('div');
    column.className = `workspace-column ${className}`;
    return column;
  }

  function createShowcaseInspector(platformLabel) {
    const inspector = document.createElement('aside');
    inspector.className = 'workspace-panel showcase-inspector';
    inspector.innerHTML = `
      <div class="showcase-inspector-tabs" role="tablist" aria-label="ข้อมูลสินค้า">
        <button type="button" class="is-active" data-inspector-tab="details">รายละเอียดสินค้า</button>
        <button type="button" data-inspector-tab="json">JSON Debug</button>
      </div>
      <div class="showcase-inspector-view" data-inspector-view="details">
        <div class="showcase-inspector-empty">
          <span class="material-symbols-outlined" aria-hidden="true">inventory_2</span>
          <strong>เลือกสินค้าเพื่อดูรายละเอียด</strong>
          <p>คลิกแถวสินค้าในตารางเพื่อดูรูป ราคา ค่าคอม และข้อมูลร้านค้า</p>
        </div>
        <div class="showcase-inspector-content" hidden>
          <div class="showcase-inspector-gallery">
            <img class="showcase-inspector-main-image" alt="" />
            <div class="showcase-inspector-thumbs" aria-hidden="true"></div>
          </div>
          <h2 class="showcase-inspector-title"></h2>
          <dl class="showcase-inspector-data">
            <div><dt>Product ID</dt><dd data-field="id">-</dd></div>
            <div><dt>ราคา</dt><dd data-field="price">-</dd></div>
            <div><dt>ค่าคอมมิชชัน</dt><dd data-field="commission">-</dd></div>
            <div><dt>คอมมิชชัน (%)</dt><dd data-field="commissionRate">-</dd></div>
            <div><dt>สต็อก</dt><dd data-field="stock">-</dd></div>
            <div><dt>ร้านค้า</dt><dd data-field="shop">-</dd></div>
          </dl>
          <div class="showcase-inspector-actions">
            <a class="secondary-btn" data-field="openUrl" target="_blank" rel="noreferrer">${platformLabel === 'Shopee' ? 'ดูใน Shopee' : 'ดูใน TikTok'}</a>
            <button class="primary-btn" type="button" data-field="copyUrl">คัดลอกลิงก์สินค้า</button>
          </div>
        </div>
      </div>
      <div class="showcase-inspector-view" data-inspector-view="json" hidden>
        <pre class="showcase-inspector-json">เลือกสินค้าเพื่อดู JSON</pre>
      </div>
    `;

    let currentUrl = '';
    const tabs = [...inspector.querySelectorAll('[data-inspector-tab]')];
    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        tabs.forEach((item) => item.classList.toggle('is-active', item === tab));
        inspector.querySelectorAll('[data-inspector-view]').forEach((view) => {
          view.hidden = view.dataset.inspectorView !== tab.dataset.inspectorTab;
        });
      });
    });

    inspector.querySelector('[data-field="copyUrl"]').addEventListener('click', async () => {
      if (!currentUrl) return;
      try {
        await navigator.clipboard.writeText(currentUrl);
      } catch {
        // Clipboard permission can be unavailable in a desktop webview.
      }
    });

    window.addEventListener('autogt:showcase-product-focus', (event) => {
      const detail = event.detail || {};
      if (detail.platform && detail.platform !== platformLabel) return;

      const product = detail.product || {};
      const value = (key, fallback = '-') => {
        const raw = product[key];
        return raw === undefined || raw === null || raw === '' ? fallback : String(raw);
      };

      currentUrl = detail.url || '';
      inspector.querySelector('.showcase-inspector-empty').hidden = true;
      inspector.querySelector('.showcase-inspector-content').hidden = false;
      inspector.querySelector('.showcase-inspector-title').textContent = value('title', 'ไม่พบชื่อสินค้า');

      const imageUrl = value('image', '');
      const mainImage = inspector.querySelector('.showcase-inspector-main-image');
      mainImage.src = imageUrl;
      mainImage.alt = value('title', '');

      const thumbs = inspector.querySelector('.showcase-inspector-thumbs');
      thumbs.replaceChildren();
      if (imageUrl) {
        for (let index = 0; index < 3; index += 1) {
          const thumb = document.createElement('img');
          thumb.src = imageUrl;
          thumb.alt = '';
          thumbs.append(thumb);
        }
      }

      ['id', 'price', 'commission', 'commissionRate', 'stock', 'shop'].forEach((key) => {
        inspector.querySelector(`[data-field="${key}"]`).textContent = value(key);
      });

      const openLink = inspector.querySelector('[data-field="openUrl"]');
      openLink.href = currentUrl || '#';
      inspector.querySelector('.showcase-inspector-json').textContent = JSON.stringify(product, null, 2);
    });

    return inspector;
  }

  function migrateShowcase(workbench, platformLabel) {
    if (!workbench || workbench.dataset.uiMigrated === 'true') return;

    const heading = workbench.querySelector(':scope > .mode-topline');
    const sourcePanel = workbench.querySelector(':scope > .showcase-loader-panel');
    const resultsPanel = workbench.querySelector(':scope > .results-section');
    if (!heading || !sourcePanel || !resultsPanel) return;

    workbench.classList.add('ui-showcase-route');
    heading.classList.add('workspace-heading', 'showcase-heading');
    sourcePanel.classList.add('workspace-panel', 'showcase-source-panel');
    resultsPanel.classList.add('workspace-panel', 'showcase-results-panel');
    resultsPanel.dataset.platform = platformLabel;
    resultsPanel.hidden = false;

    const layout = document.createElement('div');
    layout.className = 'showcase-layout';
    layout.append(sourcePanel, resultsPanel, createShowcaseInspector(platformLabel));
    workbench.replaceChildren(heading, layout);
    workbench.dataset.uiMigrated = 'true';
  }

  function migrateFlowWorkbench() {
    const workbench = document.querySelector('[data-flow-workbench]');
    if (!workbench || workbench.dataset.uiMigrated === 'true') return;

    const editor = workbench.querySelector('.flow-editor');
    const overview = workbench.querySelector('#clipOverviewPanel');
    const settings = workbench.querySelector('.flow-provider-settings');
    const stats = workbench.querySelector('.flow-process-stats');
    const liveLog = workbench.querySelector('#flowLiveLog');
    const process = workbench.querySelector('.flow-queue-panel');
    if (!editor || !overview || !settings || !stats || !liveLog || !process) return;

    workbench.classList.add('ui-flow-route');

    const heading = makeWorkspaceHeading(
      'AI VIDEO WORKSPACE',
      'สร้างวิดีโอ AI',
      'จัดคิวสินค้า ตั้งค่าภาพรวม และติดตามการสร้างวิดีโอจาก Google Flow หรือ SuperGrok',
      'flow-workspace-heading'
    );
    const providerTabs = document.createElement('div');
    providerTabs.className = 'flow-provider-tabs';
    providerTabs.innerHTML = `
      <span>Provider</span>
      <button class="flow-provider-tab" type="button" data-provider="flow"><b>G</b> Google Flow</button>
      <button class="flow-provider-tab" type="button" data-provider="grok"><b>G</b> SuperGrok</button>
    `;
    editor.classList.add('workspace-panel', 'flow-queue-items-panel');
    overview.classList.add('workspace-panel', 'flow-overview-panel');
    settings.classList.add('workspace-panel', 'flow-settings-panel');
    stats.classList.add('flow-metric-grid');
    liveLog.classList.add('workspace-panel', 'flow-log-panel');
    process.classList.add('workspace-panel', 'flow-process-panel');

    const queueColumn = makeWorkspaceColumn('flow-layout-queue');
    const configColumn = makeWorkspaceColumn('flow-layout-config');
    const processColumn = makeWorkspaceColumn('flow-layout-process');

    queueColumn.append(editor);
    configColumn.append(providerTabs, overview, settings);
    processColumn.append(stats, liveLog, process);

    const layout = document.createElement('div');
    layout.className = 'flow-workspace-layout';
    layout.append(queueColumn, configColumn, processColumn);
    workbench.replaceChildren(heading, layout);
    workbench.dataset.uiMigrated = 'true';
  }

  function migratePostWorkbench() {
    const workbench = document.getElementById('tiktokPostWebPanel');
    if (!workbench || workbench.dataset.uiMigrated === 'true') return;

    const clips = workbench.querySelector('.post-clips-panel');
    const settings = workbench.querySelector('.post-settings-panel');
    const queue = workbench.querySelector('.post-queue-panel');
    const liveLog = workbench.querySelector('.post-live-log');
    if (!clips || !settings || !queue) return;

    workbench.classList.add('ui-post-route');

    const heading = makeWorkspaceHeading(
      'TIKTOK WEB POST',
      'Post TikTok (Web)',
      'เลือกคลิป กำหนดค่าการโพสต์ และติดตามทุกงานในคิวจากหน้าเดียว',
      'post-workspace-heading'
    );
    const clipsColumn = makeWorkspaceColumn('post-layout-clips');
    const settingsColumn = makeWorkspaceColumn('post-layout-settings');
    const processColumn = makeWorkspaceColumn('post-layout-process');

    clips.classList.add('workspace-panel');
    settings.classList.add('workspace-panel');
    queue.classList.add('workspace-panel');
    if (liveLog) liveLog.classList.add('workspace-panel');

    clipsColumn.append(clips);
    settingsColumn.append(settings);
    if (liveLog) settingsColumn.append(liveLog);
    processColumn.append(queue);

    const layout = document.createElement('div');
    layout.className = 'post-workspace-layout';
    layout.append(clipsColumn, settingsColumn, processColumn);
    workbench.replaceChildren(heading, layout);
    workbench.dataset.uiMigrated = 'true';
  }

  function migrateMobileWorkbench() {
    const workbench = document.getElementById('mobilePostPanel');
    if (!workbench || workbench.dataset.uiMigrated === 'true') return;

    const main = workbench.querySelector('.mobile-main-column');
    const side = workbench.querySelector('.mobile-side-column');
    if (!main || !side) return;

    workbench.classList.add('ui-mobile-route');

    const heading = makeWorkspaceHeading(
      'ADB MOBILE AUTOMATION',
      'Post TikTok (มือถือ)',
      'จัดการอุปกรณ์ ช่องทาง วิดีโอ และกำหนดเวลาสำหรับการโพสต์ผ่าน Android',
      'mobile-workspace-heading'
    );
    const layout = document.createElement('div');
    layout.className = 'mobile-workspace-layout';
    main.classList.add('workspace-column');
    side.classList.add('workspace-column');
    layout.append(main, side);
    workbench.replaceChildren(heading, layout);
    workbench.dataset.uiMigrated = 'true';
  }

  migrateShowcase(legacyTikTokMain, 'TikTok');
  migrateShowcase(legacyShopeeMain, 'Shopee');
  migrateFlowWorkbench();
  migratePostWorkbench();
  migrateMobileWorkbench();

  document.querySelector('.flow-provider-tabs')?.addEventListener('click', (event) => {
    const button = event.target.closest('[data-provider]');
    if (!button) return;
    const platform = document.body.dataset.platform === 'shopee' ? 'shopee' : 'tiktok';
    document.querySelector(`[data-route="${platform}-${button.dataset.provider}-video"]`)?.click();
  });

  document.documentElement.classList.add('autogt-ui-v2');
})();
