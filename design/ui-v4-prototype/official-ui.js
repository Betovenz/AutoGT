(() => {
  const paths = {
    home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M9 21v-7h6v7"/>',
    workflow: '<path d="M6 4h12"/><path d="M6 12h12"/><path d="M6 20h12"/><circle cx="3" cy="4" r="1"/><circle cx="3" cy="12" r="1"/><circle cx="3" cy="20" r="1"/>',
    folder: '<path d="M3 6h7l2 2h9v11H3z"/><path d="M3 9h18"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    logs: '<path d="M5 3h14v18H5z"/><path d="M8 7h8M8 11h8M8 15h5"/>',
    settings: '<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>',
    bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M10 21h4"/>',
    chevron: '<path d="m9 18 6-6-6-6"/>',
    panel: '<path d="M4 4h16v16H4z"/><path d="M9 4v16"/>',
    play: '<path d="m8 5 11 7-11 7z"/>',
    pause: '<path d="M8 5v14M16 5v14"/>',
    external: '<path d="M14 3h7v7"/><path d="m10 14 11-11"/><path d="M21 14v7H3V3h7"/>',
    package: '<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 8 9 5 9-5"/><path d="M3 8v9l9 5 9-5V8"/><path d="M12 13v9"/>',
    film: '<path d="M3 5h18v14H3z"/><path d="M7 5v14M17 5v14M3 9h4M17 9h4M3 15h4M17 15h4"/>',
    device: '<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>',
    camera: '<path d="M4 7h4l2-3h4l2 3h4v12H4z"/><circle cx="12" cy="13" r="4"/>',
    activity: '<path d="M3 12h4l2-7 4 14 2-7h6"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    warning: '<path d="M12 3 2 21h20z"/><path d="M12 9v5M12 18h.01"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    inbox: '<path d="M4 4h16v14H4z"/><path d="M4 14h5l2 3h2l2-3h5"/>',
    menu: '<path d="M5 7h14M5 12h14M5 17h14"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
    refresh: '<path d="M20 7v5h-5"/><path d="M4 17v-5h5"/><path d="M6.1 8A7 7 0 0 1 18 6l2 6M4 12l2 6a7 7 0 0 0 11.9-2"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>'
  };

  const icon = (name, label = '') => `<svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="${label ? 'false' : 'true'}"${label ? ` aria-label="${label}" role="img"` : ''}>${paths[name] || paths.panel}</svg>`;
  const actionIcons = {
    'toggle-job': 'pause',
    'open-job': 'external',
    'open-output': 'external',
    'retry-job': 'refresh',
    'cancel-job': 'close'
  };
  const actionLabels = {
    'toggle-job': 'พักหรือทำงานต่อ',
    'open-job': 'เปิดรายละเอียดงาน',
    'open-output': 'เปิดไฟล์ผลลัพธ์',
    'retry-job': 'ลองทำงานอีกครั้ง',
    'cancel-job': 'ยกเลิกงาน'
  };

  function replaceContent(element, name) {
    if (!element || element.querySelector('.ui-icon')) return;
    element.innerHTML = icon(name);
  }

  function applyOfficialUI() {
    document.title = document.title.replace('UI V3', 'Official V4').replace('Unified Interface V3', 'Official V4');
    const routeIcons = {
      dashboard: 'home', workflow: 'workflow', outputs: 'folder', accounts: 'users', logs: 'logs', 'settings/general': 'settings'
    };
    document.querySelectorAll('.nav-item[data-route]').forEach(item => {
      const iconBox = item.querySelector('i:not(.mode-icon)');
      if (iconBox) replaceContent(iconBox, routeIcons[item.dataset.route] || 'panel');
      if (item.classList.contains('active')) item.setAttribute('aria-current', 'page');
      else item.removeAttribute('aria-current');
      const label = item.querySelector('span')?.textContent?.trim();
      if (label) item.title = label;
    });

    const storyModeIcons = document.querySelectorAll('.mode-icon.story');
    storyModeIcons.forEach(box => {
      if (!box.querySelector('.ui-icon') && box.textContent !== 'C') box.textContent = 'C';
    });

    const bell = document.querySelector('.icon-button[data-action="open-notifications"]');
    if (bell && !bell.querySelector('.ui-icon')) {
      const count = bell.querySelector('b');
      bell.childNodes.forEach(node => { if (node.nodeType === Node.TEXT_NODE) node.remove(); });
      bell.insertAdjacentHTML('afterbegin', icon('bell'));
      if (count) bell.appendChild(count);
    }

    document.querySelectorAll('.row-actions .btn, .btn.icon').forEach(button => {
      const name = actionIcons[button.dataset.action];
      if (!name || button.querySelector('.ui-icon')) return;
      const accessibleLabel = actionLabels[button.dataset.action] || button.textContent.trim() || button.dataset.action;
      button.title = accessibleLabel;
      button.setAttribute('aria-label', accessibleLabel);
      button.classList.add('icon-only');
      button.innerHTML = icon(name);
    });

    document.querySelectorAll('.metric i').forEach(box => {
      const token = box.textContent.trim();
      const name = token.includes('!') ? 'warning' : token.includes('✓') ? 'check' : token.includes('▶') ? 'play' : token.includes('◉') ? 'activity' : token.includes('⌁') ? 'clock' : 'chart';
      replaceContent(box, name);
    });

    document.querySelectorAll('.thumb').forEach(box => {
      const name = box.classList.contains('product') ? 'package' : box.classList.contains('story') ? 'film' : box.classList.contains('device') ? 'device' : 'folder';
      replaceContent(box, name);
    });

    document.querySelectorAll('.product-visual').forEach(box => {
      const route = document.body.dataset.route || '';
      replaceContent(box, route.startsWith('story/') || route === 'outputs' ? 'film' : 'package');
    });
    document.querySelectorAll('.empty-state i').forEach(box => replaceContent(box, 'inbox'));
    document.querySelectorAll('.shot-image').forEach(box => {
      if (box.querySelector('.ui-icon')) return;
      const badges = [...box.children];
      box.childNodes.forEach(node => { if (node.nodeType === Node.TEXT_NODE) node.remove(); });
      box.insertAdjacentHTML('beforeend', icon('camera'));
      badges.forEach(badge => box.appendChild(badge));
    });

    document.querySelectorAll('button').forEach(button => {
      if (!button.getAttribute('aria-label') && !button.textContent.trim()) button.setAttribute('aria-label', button.dataset.action || 'Action');
      if (button.dataset.action && !button.title) button.title = button.textContent.trim() || button.dataset.action;
    });
  }

  const brandVersion = document.querySelector('.brand-row small');
  if (brandVersion) brandVersion.textContent = 'v4';

  const userChevron = document.querySelector('.user-card > span:last-child');
  if (userChevron) userChevron.innerHTML = icon('chevron');

  const skipLink = document.createElement('a');
  skipLink.className = 'skip-link';
  skipLink.href = '#screen';
  skipLink.textContent = 'ข้ามไปยังเนื้อหาหลัก';
  document.body.prepend(skipLink);

  const brandRow = document.querySelector('.brand-row');
  if (brandRow && !brandRow.querySelector('.sidebar-toggle')) {
    const toggle = document.createElement('button');
    toggle.className = 'sidebar-toggle';
    toggle.dataset.action = 'toggle-sidebar';
    toggle.title = 'ย่อหรือขยายเมนูหลัก';
    toggle.setAttribute('aria-label', toggle.title);
    toggle.setAttribute('aria-expanded', 'true');
    toggle.innerHTML = icon('menu');
    brandRow.appendChild(toggle);
    toggle.addEventListener('click', () => {
      const collapsed = document.body.classList.toggle('sidebar-collapsed');
      toggle.setAttribute('aria-expanded', String(!collapsed));
    });
  }

  const resource = document.querySelector('.resource-pill');
  if (resource && !document.querySelector('.sync-stamp')) {
    const stamp = document.createElement('span');
    stamp.className = 'sync-stamp';
    stamp.textContent = 'อัปเดตล่าสุด 14:32';
    resource.insertAdjacentElement('afterend', stamp);
  }

  let scheduled = false;
  const observer = new MutationObserver(() => {
    if (scheduled) return;
    scheduled = true;
    queueMicrotask(() => {
      scheduled = false;
      applyOfficialUI();
    });
  });
  observer.observe(document.getElementById('screen'), { childList: true, subtree: true });
  observer.observe(document.getElementById('pageActions'), { childList: true, subtree: true });
  observer.observe(document.getElementById('sectionTabs'), { childList: true, subtree: true });
  window.addEventListener('hashchange', applyOfficialUI);
  applyOfficialUI();
})();
