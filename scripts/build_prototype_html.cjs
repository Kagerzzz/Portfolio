const fs = require('fs');
const path = require('path');

const screensData = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'prototype', 'screens_data.json'), 'utf8'));

// Build Sidebar Items HTML
const sidebarItemsHtml = screensData.map((screen, idx) => {
  return `
      <div class="proto-screen-item" data-screen-target="${screen.id}" data-flow="${screen.flow}">
        <div class="proto-screen-icon">${screen.icon}</div>
        <div class="proto-screen-info">
          <div class="proto-screen-name">${screen.title}</div>
          <div class="proto-screen-flow">${screen.category}</div>
        </div>
      </div>`;
}).join('\n');

// Build Screen Views HTML
const screenViewsHtml = screensData.map((screen) => {
  return `
        <!-- Screen: ${screen.id} (${screen.title}) -->
        <div class="screen-view" id="screen-${screen.id}" data-screen="${screen.id}">
          ${screen.body}
        </div>`;
}).join('\n');

const fullHtml = `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>TaskSync Mobile OS — Interactive High-Fidelity Prototype</title>
  <link rel="icon" type="image/svg+xml" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%233E79F7'><path d='M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z'/></svg>">
  <link rel="stylesheet" href="prototype/screens.css">
  <link rel="stylesheet" href="prototype/prototype.css">
</head>
<body>

  <!-- Top Studio Bar -->
  <header class="proto-topbar">
    <div class="proto-topbar-left">
      <a href="index.html" class="proto-back-link" title="Quay lại trang chủ Portfolio">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
        Trang chủ Portfolio
      </a>
      <div class="proto-title-badge">
        <span class="proto-app-name">TaskSync Mobile OS</span>
        <span class="proto-status-pill">Interactive Prototype</span>
      </div>
    </div>

    <div class="proto-topbar-controls">
      <button class="proto-btn" id="btn-toggle-hotspots" title="Bật/Tắt viền gợi ý các vị trí bấm được">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/></svg>
        Gợi ý điểm bấm
      </button>

      <div style="display:flex; align-items:center; gap:6px;">
        <span style="font-size:11px; color:var(--proto-muted);">Tỉ lệ:</span>
        <select class="proto-btn" id="select-scale" style="padding:6px 10px; background:rgba(255,255,255,0.06); outline:none;">
          <option value="0.85">85%</option>
          <option value="0.92">92%</option>
          <option value="1" selected>100% (Chuẩn)</option>
          <option value="1.08">108%</option>
        </select>
      </div>

      <div style="display:flex; align-items:center; gap:6px;">
        <span style="font-size:11px; color:var(--proto-muted);">Vỏ máy:</span>
        <select class="proto-btn" id="select-chassis-color" style="padding:6px 10px; background:rgba(255,255,255,0.06); outline:none;">
          <option value="titanium" selected>Titanium Tự nhiên</option>
          <option value="black">Đen Không gian</option>
          <option value="blue">Xanh Biển sâu</option>
        </select>
      </div>

      <button class="proto-btn" id="btn-toggle-fullscreen" title="Xem dạng ứng dụng toàn màn hình không có viền điện thoại">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/></svg>
        Toàn màn hình
      </button>

      <button class="proto-btn tour-btn" id="btn-auto-tour" title="Tự động dẫn tour qua các màn hình chính">
        <span>▶</span> Bắt đầu Tour
      </button>

      <button class="proto-btn" id="btn-toggle-sidebar" title="Ẩn/Hiện danh sách màn hình" style="padding:7px 10px;">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="9" y1="3" x2="9" y2="21"/></svg>
      </button>
    </div>
  </header>

  <!-- Main Studio Workspace -->
  <div class="proto-main-stage">

    <!-- Left Sidebar: Flow Navigator -->
    <aside class="proto-sidebar" id="proto-sidebar">
      <div class="proto-sidebar-header">
        <div class="proto-sidebar-title">
          <span>Danh sách Màn hình (20)</span>
          <span style="font-size:11px; color:#60A5FA;" id="proto-active-screen-label">Trang chủ</span>
        </div>
        <div class="proto-flow-chips">
          <button class="proto-flow-chip active" data-flow-filter="all">Tất cả (20)</button>
          <button class="proto-flow-chip" data-flow-filter="flow-auth">Khởi động (4)</button>
          <button class="proto-flow-chip" data-flow-filter="flow-core">Công việc (4)</button>
          <button class="proto-flow-chip" data-flow-filter="flow-collab">Giao tiếp (4)</button>
          <button class="proto-flow-chip" data-flow-filter="flow-hr">Hành chính (4)</button>
          <button class="proto-flow-chip" data-flow-filter="flow-admin">Quản trị (4)</button>
        </div>
      </div>

      <nav class="proto-screen-list">
        ${sidebarItemsHtml}
      </nav>

      <div class="proto-sidebar-footer">
        <div class="proto-tip-box">
          <strong>💡 Hướng dẫn tương tác:</strong><br>
          Bấm trực tiếp vào các nút bấm, tab bar, thẻ task hoặc nút Điểm danh trên màn hình điện thoại để điều hướng tự nhiên như trên app thật.
        </div>
      </div>
    </aside>

    <!-- Center Canvas: iPhone 16 Pro Frame -->
    <main class="proto-center-canvas">
      <div class="phone-wrapper" id="phone-wrapper">
        <div class="iphone-frame">
          <div class="power-button"></div>

          <!-- Interactive Dynamic Island -->
          <div class="dynamic-island" id="dynamic-island" title="Bấm để mở rộng Live Activity">
            <div class="dynamic-island-collapsed">
              <span style="font-size:10px; color:#00F5D4;">📍 Online</span>
              <div class="dynamic-island-camera"></div>
              <span style="font-size:10.5px; color:#FFFFFF;" id="dynamic-island-time">09:41</span>
            </div>
            <div class="dynamic-island-expanded-view">
              <div style="width:28px; height:28px; border-radius:50%; background:#1E293B; display:flex; align-items:center; justify-content:center; font-size:14px;">📍</div>
              <div style="flex:1; min-width:0;">
                <div style="font-size:11.5px; font-weight:700; color:#FFFFFF;">Ca làm việc: Đang hoạt động</div>
                <div style="font-size:10px; color:#94A3B8;">GPS: Trụ sở TechCenter • 12 Tasks</div>
              </div>
            </div>
          </div>

          <!-- Inside Screen Viewport -->
          <div class="phone-viewport" id="phone-viewport">

            <!-- Toast Feedback -->
            <div class="proto-toast" id="proto-toast">
              <span>✅</span>
              <span>Thao tác thành công!</span>
            </div>

            <!-- All 20 Screens -->
            ${screenViewsHtml}

          </div>
        </div>
      </div>
    </main>

  </div>

  <script src="prototype/prototype.js"></script>
</body>
</html>`;

fs.writeFileSync(path.join(__dirname, '..', 'tasksync-prototype.html'), fullHtml, 'utf8');
console.log('✅ Generated Portfolio/tasksync-prototype.html (' + fullHtml.length + ' bytes)');
