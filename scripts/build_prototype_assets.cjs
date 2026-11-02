const fs = require('fs');
const path = require('path');
const vm = require('vm');

const s1 = fs.readFileSync(path.join(__dirname, 'redesign_original_10_screens.cjs'), 'utf8');
const s2 = fs.readFileSync(path.join(__dirname, 'generate_all_10_screens.cjs'), 'utf8');

const code1 = s1.split('const SCREENS = [')[0];
const code2 = s2.split('const SCREENS = [')[0];

const ctx1 = { console, require, __dirname, module: {}, exports: {} };
vm.createContext(ctx1);
vm.runInContext(code1, ctx1);

const ctx2 = { console, require, __dirname, module: {}, exports: {} };
vm.createContext(ctx2);
vm.runInContext(code2, ctx2);

const commonCss = ctx1.getCommonCSS();

const SCREEN_DEFS = [
  { id: 'onboarding', fn: 'getOnboardingHTML', ctx: ctx1, title: 'Onboarding & Chào mừng', category: 'Khởi động & Đăng nhập', icon: '👋', flow: 'flow-auth' },
  { id: 'login', fn: 'getLoginHTML', ctx: ctx1, title: 'Đăng nhập Tài khoản', category: 'Khởi động & Đăng nhập', icon: '🔐', flow: 'flow-auth' },
  { id: 'otp', fn: 'getOTPHTML', ctx: ctx1, title: 'Xác thực mã OTP', category: 'Khởi động & Đăng nhập', icon: '📱', flow: 'flow-auth' },
  { id: 'workspace-switch', fn: 'getWorkspaceSwitchHTML', ctx: ctx1, title: 'Chuyển đổi Workspace', category: 'Khởi động & Đăng nhập', icon: '🏢', flow: 'flow-auth' },
  { id: 'home', fn: 'getHomeHTML', ctx: ctx1, title: 'Trang chủ Workspace', category: 'Công việc & Điểm danh', icon: '🏠', flow: 'flow-core' },
  { id: 'tasks', fn: 'getTasksHTML', ctx: ctx1, title: 'Quản lý Công việc', category: 'Công việc & Điểm danh', icon: '📋', flow: 'flow-core' },
  { id: 'task-detail', fn: 'getTaskDetailHTML', ctx: ctx2, title: 'Chi tiết Công việc', category: 'Công việc & Điểm danh', icon: '📝', flow: 'flow-core' },
  { id: 'attendance', fn: 'getAttendanceHTML', ctx: ctx1, title: 'Điểm danh GPS Thực tế', category: 'Công việc & Điểm danh', icon: '📍', flow: 'flow-core' },
  { id: 'mailbox', fn: 'getMailboxHTML', ctx: ctx1, title: 'Hòm thư & Thông báo', category: 'Giao tiếp & Họp', icon: '📬', flow: 'flow-collab' },
  { id: 'calendar', fn: 'getCalendarHTML', ctx: ctx2, title: 'Lịch biểu & Lịch họp', category: 'Giao tiếp & Họp', icon: '📅', flow: 'flow-collab' },
  { id: 'chat', fn: 'getChatHTML', ctx: ctx2, title: 'Tin nhắn Đội nhóm', category: 'Giao tiếp & Họp', icon: '💬', flow: 'flow-collab' },
  { id: 'video', fn: 'getVideoHTML', ctx: ctx2, title: 'Cuộc gọi Video Trực tuyến', category: 'Giao tiếp & Họp', icon: '📹', flow: 'flow-collab' },
  { id: 'docs', fn: 'getDocsHTML', ctx: ctx2, title: 'Kho Tài liệu Dự án', category: 'Hành chính & Báo cáo', icon: '📁', flow: 'flow-hr' },
  { id: 'request', fn: 'getRequestHTML', ctx: ctx2, title: 'Gửi Đơn & Đề xuất', category: 'Hành chính & Báo cáo', icon: '📝', flow: 'flow-hr' },
  { id: 'salary', fn: 'getSalaryHTML', ctx: ctx2, title: 'Phiếu lương & Thu nhập', category: 'Hành chính & Báo cáo', icon: '💰', flow: 'flow-hr' },
  { id: 'report', fn: 'getReportHTML', ctx: ctx2, title: 'Báo cáo Hiệu suất', category: 'Hành chính & Báo cáo', icon: '📊', flow: 'flow-hr' },
  { id: 'goals', fn: 'getGoalsHTML', ctx: ctx2, title: 'Mục tiêu & OKRs', category: 'Quản trị & Cài đặt', icon: '🎯', flow: 'flow-admin' },
  { id: 'reminder', fn: 'getReminderHTML', ctx: ctx2, title: 'Nhắc nhở Thông minh', category: 'Quản trị & Cài đặt', icon: '⏰', flow: 'flow-admin' },
  { id: 'admin', fn: 'getAdminHTML', ctx: ctx1, title: 'Bảng Điều khiển Quản trị', category: 'Quản trị & Cài đặt', icon: '⚡', flow: 'flow-admin' },
  { id: 'settings', fn: 'getSettingsHTML', ctx: ctx1, title: 'Cài đặt Tài khoản & Bảo mật', category: 'Quản trị & Cài đặt', icon: '⚙️', flow: 'flow-admin' }
];

// Helper to scope CSS to #screen-[id]
function scopeCSS(rawCss, screenId) {
  return rawCss.replace(/([^\r\n,{}]+)(,(?=[^}]*\{)|\s*\{)/g, (match, selector, ending) => {
    if (selector.trim().startsWith('@') || selector.trim().startsWith('from') || selector.trim().startsWith('to') || selector.trim().includes('%')) {
      return match;
    }
    const scoped = selector.split(',').map(sel => {
      sel = sel.trim();
      if (!sel) return '';
      if (sel === 'body' || sel === 'html') return `#screen-${screenId}`;
      return `#screen-${screenId} ${sel}`;
    }).join(', ');
    return scoped + ending;
  });
}

let compiledCss = `/* ==========================================================================
   TaskSync Interactive Prototype: Compiled Stylesheet
   ========================================================================== */

/* Base Design System Tokens & Global Component Styles */
${commonCss.replace(/body\s*\{/g, '.screen-view {')}

/* Screen Viewport Transitions */
.screen-view {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  overflow-y: auto;
  overflow-x: hidden;
  background: #F8F9FD;
  display: flex;
  flex-direction: column;
  opacity: 0;
  pointer-events: none;
  visibility: hidden;
  transform: scale(0.98);
  transition: opacity 0.24s cubic-bezier(0.16, 1, 0.3, 1), transform 0.24s cubic-bezier(0.16, 1, 0.3, 1), visibility 0.24s;
  z-index: 1;
}

.screen-view.active {
  opacity: 1;
  pointer-events: auto;
  visibility: visible;
  transform: scale(1);
  z-index: 5;
}

.screen-view.sliding-in-right {
  visibility: visible;
  animation: protoSlideInRight 0.28s cubic-bezier(0.16, 1, 0.3, 1) forwards;
  z-index: 6;
}

.screen-view.sliding-out-left {
  visibility: visible;
  animation: protoSlideOutLeft 0.28s cubic-bezier(0.16, 1, 0.3, 1) forwards;
  z-index: 4;
}

.screen-view.sliding-in-left {
  visibility: visible;
  animation: protoSlideInLeft 0.28s cubic-bezier(0.16, 1, 0.3, 1) forwards;
  z-index: 6;
}

.screen-view.sliding-out-right {
  visibility: visible;
  animation: protoSlideOutRight 0.28s cubic-bezier(0.16, 1, 0.3, 1) forwards;
  z-index: 4;
}

@keyframes protoSlideInRight {
  from { transform: translateX(100%); opacity: 0.9; }
  to { transform: translateX(0); opacity: 1; }
}

@keyframes protoSlideOutLeft {
  from { transform: translateX(0); opacity: 1; }
  to { transform: translateX(-22%); opacity: 0.6; }
}

@keyframes protoSlideInLeft {
  from { transform: translateX(-22%); opacity: 0.6; }
  to { transform: translateX(0); opacity: 1; }
}

@keyframes protoSlideOutRight {
  from { transform: translateX(0); opacity: 1; }
  to { transform: translateX(100%); opacity: 0.9; }
}

/* Interactive Clickable Hotspots */
[data-nav], [data-action], .nav-tab-btn, .back-btn, .primary-btn, .module-item, .stat-card-pill, .task-card-mini, .task-item-card {
  cursor: pointer;
  transition: transform 0.14s ease, filter 0.14s ease, opacity 0.14s ease;
}

[data-nav]:active, [data-action]:active, .nav-tab-btn:active, .back-btn:active, .primary-btn:active, .module-item:active {
  transform: scale(0.96) !important;
}

/* Hotspots Highlight Mode */
body.show-hotspots [data-nav],
body.show-hotspots [data-action] {
  position: relative;
  outline: 2px dashed rgba(62, 121, 247, 0.75) !important;
  outline-offset: 2px;
}

/* Checked Task Item Styling */
.task-item-card.is-completed {
  opacity: 0.55;
  background: #F1F5F9 !important;
}

.task-item-card.is-completed .task-title {
  text-decoration: line-through;
  color: #94A3B8 !important;
}

.task-checkbox-circle.checked {
  background: #00BA88 !important;
  border-color: #00BA88 !important;
}

/* Punch Attendance Wave Animation */
@keyframes punchPulseWave {
  0% { transform: scale(1); box-shadow: 0 0 0 0 rgba(78, 106, 243, 0.6); }
  50% { transform: scale(1.08); box-shadow: 0 0 0 24px rgba(78, 106, 243, 0); }
  100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(78, 106, 243, 0); }
}

.attendance-circle-btn.punching {
  animation: punchPulseWave 0.75s ease;
}

/* Interactive Toggle Switch */
.ios-switch {
  width: 44px;
  height: 26px;
  background: #E2E8F0;
  border-radius: 13px;
  position: relative;
  cursor: pointer;
  transition: background 0.22s ease;
}

.ios-switch.active {
  background: #3E79F7;
}

.ios-switch::after {
  content: '';
  position: absolute;
  top: 2px;
  left: 2px;
  width: 22px;
  height: 22px;
  background: #FFFFFF;
  border-radius: 50%;
  box-shadow: 0 2px 5px rgba(0,0,0,0.2);
  transition: transform 0.22s cubic-bezier(0.16, 1, 0.3, 1);
}

.ios-switch.active::after {
  transform: translateX(18px);
}
`;

const processedScreens = SCREEN_DEFS.map(def => {
  let fullHtml = def.ctx[def.fn]();
  
  // Clean paths
  fullHtml = fullHtml.replace(/C:\/Users\/thanh\/Documents\/antigravity\/wonderful-hopper\/Portfolio\/assets\//g, 'assets/');
  fullHtml = fullHtml.replace(/file:\/\/\/C:\/Users\/thanh\/Documents\/antigravity\/wonderful-hopper\/Portfolio\/assets\/tasksync\//g, 'assets/tasksync/');
  fullHtml = fullHtml.replace(/file:\/\/\/[^"']+\/tasksync-home\.png/g, 'assets/tasksync/tasksync-home.png');
  
  // Extract style
  const styleMatch = fullHtml.match(/<style>([\s\S]*?)<\/style>/i);
  let rawCss = styleMatch ? styleMatch[1] : '';
  let specificCss = rawCss.replace(commonCss, '').trim();

  // Scope specific CSS
  if (specificCss) {
    compiledCss += `\n/* --- Screen: ${def.id} --- */\n` + scopeCSS(specificCss, def.id);
  }

  // Extract body
  const bodyMatch = fullHtml.match(/<body>([\s\S]*?)<\/body>/i);
  let body = bodyMatch ? bodyMatch[1] : '';

  // Enrich Body with Interactive Click Data Attributes
  // 1. Back buttons
  body = body.replace(/<button class="back-btn"/gi, '<button class="back-btn" data-action="back"');
  body = body.replace(/<div class="back-btn"/gi, '<div class="back-btn" data-action="back"');

  // 2. Bottom Nav Bar Items
  body = body.replace(/<div class="nav-tab-btn([^>]*)>([\s\S]*?)Home([\s\S]*?)<\/div>/gi, (m, cls, pre, post) => {
    return `<div class="nav-tab-btn${cls}" data-nav="home" title="Trang chủ">${pre}Home${post}</div>`;
  });
  body = body.replace(/<div class="nav-tab-btn([^>]*)>([\s\S]*?)Mail box([\s\S]*?)<\/div>/gi, (m, cls, pre, post) => {
    return `<div class="nav-tab-btn${cls}" data-nav="mailbox" title="Hòm thư">${pre}Mail box${post}</div>`;
  });
  body = body.replace(/<div class="nav-tab-btn([^>]*)>([\s\S]*?)Calendar([\s\S]*?)<\/div>/gi, (m, cls, pre, post) => {
    return `<div class="nav-tab-btn${cls}" data-nav="calendar" title="Lịch họp">${pre}Calendar${post}</div>`;
  });
  body = body.replace(/<div class="nav-tab-btn([^>]*)>([\s\S]*?)Setting([\s\S]*?)<\/div>/gi, (m, cls, pre, post) => {
    return `<div class="nav-tab-btn${cls}" data-nav="settings" title="Cài đặt">${pre}Setting${post}</div>`;
  });
  body = body.replace(/<div class="nav-tab-btn([^>]*)>([\s\S]*?)Task([\s\S]*?)<\/div>/gi, (m, cls, pre, post) => {
    return `<div class="nav-tab-btn${cls}" data-nav="tasks" title="Công việc">${pre}Task${post}</div>`;
  });
  body = body.replace(/<div class="nav-tab-btn([^>]*)>([\s\S]*?)Attendance([\s\S]*?)<\/div>/gi, (m, cls, pre, post) => {
    return `<div class="nav-tab-btn${cls}" data-nav="attendance" title="Điểm danh">${pre}Attendance${post}</div>`;
  });

  // 3. Screen Specific Wiring
  if (def.id === 'onboarding') {
    body = body.replace(/<button class="primary-btn"/i, '<button class="primary-btn" data-nav="login"');
    body = body.replace(/<button style="background:none; border:none; color:#8F9CAE;/i, '<button data-nav="login" style="background:none; border:none; color:#8F9CAE;');
  }

  if (def.id === 'login') {
    body = body.replace(/<button class="primary-btn"/i, '<button class="primary-btn" data-nav="home"');
    body = body.replace(/<span>Forgot password\?<\/span>/i, '<span data-nav="otp" style="cursor:pointer; color:#3E79F7; text-decoration:underline;">Forgot password?</span>');
  }

  if (def.id === 'otp') {
    body = body.replace(/<button class="primary-btn"/i, '<button class="primary-btn" data-nav="workspace-switch"');
  }

  if (def.id === 'workspace-switch') {
    body = body.replace(/<div class="org-card"/gi, '<div class="org-card" data-nav="home"');
    body = body.replace(/<div class="drag-pill"><\/div>/i, '<div class="drag-pill" data-nav="home" title="Bấm để đóng và vào Trang chủ"></div>');
  }

  if (def.id === 'home') {
    body = body.replace(/<div class="home-avatar">/i, '<div class="home-avatar" data-nav="settings" title="Xem Cài đặt & Hồ sơ">');
    body = body.replace(/<span class="module-label">Admin suite<\/span>/i, '<span class="module-label">Admin suite</span>');
    // Wire modules
    body = body.replace(/<div class="module-item"><div class="module-squircle" style="background:#3954DB;">🏢<\/div><span class="module-label">Admin suite<\/span><\/div>/i,
      '<div class="module-item" data-nav="admin"><div class="module-squircle" style="background:#3954DB;">🏢</div><span class="module-label">Admin suite</span></div>');
    body = body.replace(/<div class="module-item"><div class="module-squircle" style="background:#00BA88;">📋<\/div><span class="module-label">Task<\/span><\/div>/i,
      '<div class="module-item" data-nav="tasks"><div class="module-squircle" style="background:#00BA88;">📋</div><span class="module-label">Task</span></div>');
    body = body.replace(/<div class="module-item"><div class="module-squircle" style="background:#7B2CBF;">📍<\/div><span class="module-label">Attendance<\/span><\/div>/i,
      '<div class="module-item" data-nav="attendance"><div class="module-squircle" style="background:#7B2CBF;">📍</div><span class="module-label">Attendance</span></div>');
    body = body.replace(/<div class="module-item"><div class="module-squircle" style="background:#17C3B2;">⏰<\/div><span class="module-label">Reminder<\/span><\/div>/i,
      '<div class="module-item" data-nav="reminder"><div class="module-squircle" style="background:#17C3B2;">⏰</div><span class="module-label">Reminder</span></div>');
    body = body.replace(/<div class="module-item"><div class="module-squircle" style="background:#FF4D4D;">💬<\/div><span class="module-label">Request<\/span><\/div>/i,
      '<div class="module-item" data-nav="request"><div class="module-squircle" style="background:#FF4D4D;">💬</div><span class="module-label">Request</span></div>');
    body = body.replace(/<div class="module-item"><div class="module-squircle" style="background:#FF9F1C;">📬<\/div><span class="module-label">Mailbox<\/span><\/div>/i,
      '<div class="module-item" data-nav="mailbox"><div class="module-squircle" style="background:#FF9F1C;">📬</div><span class="module-label">Mailbox</span></div>');
    body = body.replace(/<div class="module-item"><div class="module-squircle" style="background:#FFC107;">💰<\/div><span class="module-label">Salary<\/span><\/div>/i,
      '<div class="module-item" data-nav="salary"><div class="module-squircle" style="background:#FFC107;">💰</div><span class="module-label">Salary</span></div>');
    body = body.replace(/<div class="module-item"><div class="module-squircle" style="background:#A855F7;">📊<\/div><span class="module-label">Report<\/span><\/div>/i,
      '<div class="module-item" data-nav="report"><div class="module-squircle" style="background:#A855F7;">📊</div><span class="module-label">Report</span></div>');

    // Stat cards
    body = body.replace(/<div class="stat-card-pill">/gi, '<div class="stat-card-pill" data-nav="tasks" title="Bấm xem công việc">');
    // Task item in home
    body = body.replace(/<div style="background:#FFFFFF; border-radius:16px; padding:16px; border:1px solid #EDF1F7; box-shadow:0 6px 20px rgba\(0,0,0,0\.03\); margin-bottom:12px;">/i,
      '<div style="background:#FFFFFF; border-radius:16px; padding:16px; border:1px solid #EDF1F7; box-shadow:0 6px 20px rgba(0,0,0,0.03); margin-bottom:12px;" data-nav="task-detail" title="Bấm xem chi tiết Task">');
  }

  if (def.id === 'tasks') {
    body = body.replace(/<div style="background:#FFFFFF; border-radius:16px; padding:16px; border:1px solid #EDF1F7; box-shadow:0 4px 16px rgba\(0,0,0,0\.04\);/gi,
      '<div style="background:#FFFFFF; border-radius:16px; padding:16px; border:1px solid #EDF1F7; box-shadow:0 4px 16px rgba(0,0,0,0.04);" data-nav="task-detail"');
    body = body.replace(/<div class="fab-btn"/i, '<div class="fab-btn" data-action="new-task" title="Thêm Task mới"');
  }

  if (def.id === 'attendance') {
    body = body.replace(/<div class="attendance-btn"/i, '<div class="attendance-btn" data-action="punch-in" id="attendance-punch-btn"');
  }

  if (def.id === 'chat') {
    body = body.replace(/<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M23 7l-7 5 7 5V7z"\/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"\/><\/svg>/i,
      '<span data-nav="video" title="Bấm để vào Cuộc gọi Video" style="cursor:pointer; display:flex;"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M23 7l-7 5 7 5V7z"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/></svg></span>');
  }

  if (def.id === 'video') {
    body = body.replace(/<div style="width:48px; height:48px; border-radius:50%; background:#FF3B30;/i,
      '<div data-nav="chat" title="Kết thúc cuộc gọi" style="width:48px; height:48px; border-radius:50%; background:#FF3B30; cursor:pointer;');
  }

  if (def.id === 'calendar') {
    body = body.replace(/<button style="background:#EDF3FF; color:#3E79F7; border:none;/i,
      '<button data-nav="video" title="Bấm tham gia cuộc họp" style="background:#EDF3FF; color:#3E79F7; border:none;');
  }

  if (def.id === 'settings') {
    body = body.replace(/Log out/i, '<span data-nav="login" style="color:#FF3B30; cursor:pointer;">Log out</span>');
  }

  return {
    ...def,
    body
  };
});

// Write screens.css
fs.writeFileSync(path.join(__dirname, '..', 'prototype', 'screens.css'), compiledCss, 'utf8');
console.log('✅ Generated prototype/screens.css (' + compiledCss.length + ' bytes)');

// Write screens data JSON for prototype builder
fs.writeFileSync(path.join(__dirname, '..', 'prototype', 'screens_data.json'), JSON.stringify(processedScreens, null, 2), 'utf8');
console.log('✅ Generated prototype/screens_data.json with ' + processedScreens.length + ' screens');
