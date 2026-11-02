/**
 * TaskSync Interactive Mobile Prototype: Controller Engine
 * Features: Screen Routing, State Machine, Live Clock, Micro-interactions, Auto Tour
 */

(function () {
  'use strict';

  // Navigation History Stack
  let currentScreenId = 'home';
  const historyStack = [];
  let isTransitioning = false;
  let autoTourInterval = null;

  // DOM Elements
  const screenViews = document.querySelectorAll('.screen-view');
  const sidebarItems = document.querySelectorAll('.proto-screen-item');
  const toastEl = document.getElementById('proto-toast');
  const dynamicIsland = document.getElementById('dynamic-island');
  const phoneWrapper = document.getElementById('phone-wrapper');

  /* ==========================================================================
     Screen Routing & Navigation
     ========================================================================== */
  function navigateTo(targetId, direction = 'forward') {
    if (isTransitioning || targetId === currentScreenId) return;

    const currentScreen = document.getElementById(`screen-${currentScreenId}`);
    const targetScreen = document.getElementById(`screen-${targetId}`);

    if (!targetScreen) {
      console.warn(`Screen with id "screen-${targetId}" not found.`);
      return;
    }

    isTransitioning = true;

    // Push to history stack if navigating forward
    if (direction === 'forward') {
      historyStack.push(currentScreenId);
    }

    // Reset transition animation classes
    screenViews.forEach(s => {
      s.classList.remove('sliding-in-right', 'sliding-out-left', 'sliding-in-left', 'sliding-out-right');
    });

    if (direction === 'forward') {
      if (currentScreen) currentScreen.classList.add('sliding-out-left');
      targetScreen.classList.add('sliding-in-right', 'active');
    } else if (direction === 'back') {
      if (currentScreen) currentScreen.classList.add('sliding-out-right');
      targetScreen.classList.add('sliding-in-left', 'active');
    } else {
      // Direct / Tab switch
      if (currentScreen) currentScreen.classList.remove('active');
      targetScreen.classList.add('active');
    }

    setTimeout(() => {
      if (currentScreen && direction !== 'direct') {
        currentScreen.classList.remove('active', 'sliding-out-left', 'sliding-out-right');
      }
      targetScreen.classList.remove('sliding-in-right', 'sliding-in-left');
      currentScreenId = targetId;
      isTransitioning = false;

      // Sync active state in sidebar
      updateSidebarActiveItem(targetId);

      // Sync bottom navigation tabs across screens
      syncBottomNavActiveTab(targetId);
    }, 280);
  }

  function navigateBack() {
    if (historyStack.length > 0) {
      const prevScreenId = historyStack.pop();
      navigateTo(prevScreenId, 'back');
    } else {
      navigateTo('home', 'back');
    }
  }

  function updateSidebarActiveItem(screenId) {
    sidebarItems.forEach(item => {
      if (item.dataset.screenTarget === screenId) {
        item.classList.add('active');
        item.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      } else {
        item.classList.remove('active');
      }
    });

    const activeBadge = document.getElementById('proto-active-screen-label');
    if (activeBadge) {
      const activeItem = document.querySelector(`.proto-screen-item[data-screen-target="${screenId}"] .proto-screen-name`);
      if (activeItem) {
        activeBadge.textContent = activeItem.textContent;
      }
    }
  }

  function syncBottomNavActiveTab(screenId) {
    document.querySelectorAll('.floating-bottom-nav').forEach(nav => {
      const tabBtns = nav.querySelectorAll('.nav-tab-btn');
      tabBtns.forEach(btn => {
        const target = btn.dataset.nav;
        if (target === screenId) {
          btn.classList.add('active');
        } else {
          btn.classList.remove('active');
        }
      });
    });
  }

  /* ==========================================================================
     Toast Notifications
     ========================================================================== */
  let toastTimer = null;
  function showToast(message, icon = '✅') {
    if (!toastEl) return;
    toastEl.innerHTML = `<span>${icon}</span> <span>${message}</span>`;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('show');
    }, 2800);
  }

  /* ==========================================================================
     Real-time Clock
     ========================================================================== */
  function updateLiveClock() {
    const now = new Date();
    let hours = now.getHours();
    let minutes = now.getMinutes();
    hours = hours < 10 ? '0' + hours : hours;
    minutes = minutes < 10 ? '0' + minutes : minutes;
    const timeStr = `${hours}:${minutes}`;

    document.querySelectorAll('.status-bar > span:first-child').forEach(span => {
      span.textContent = timeStr;
    });

    const dynamicTime = document.getElementById('dynamic-island-time');
    if (dynamicTime) {
      dynamicTime.textContent = timeStr;
    }
  }

  /* ==========================================================================
     Interactive Micro-interactions
     ========================================================================== */
  function initInteractions() {
    // 1. Click delegation on document
    document.addEventListener('click', (e) => {
      // Navigation target
      const navTarget = e.target.closest('[data-nav]');
      if (navTarget) {
        e.preventDefault();
        const targetId = navTarget.dataset.nav;
        if (targetId) navigateTo(targetId, 'forward');
        return;
      }

      // Back action
      const backAction = e.target.closest('[data-action="back"]');
      if (backAction) {
        e.preventDefault();
        navigateBack();
        return;
      }

      // Attendance Punch
      const punchBtn = e.target.closest('[data-action="punch-in"]');
      if (punchBtn) {
        e.preventDefault();
        handleAttendancePunch(punchBtn);
        return;
      }

      // Toggle Task Complete
      const taskCard = e.target.closest('[data-action="toggle-task"], .task-item-card, .task-card-mini');
      if (taskCard && (e.target.matches('input[type="checkbox"]') || e.target.classList.contains('task-checkbox-circle') || e.target.closest('.task-checkbox-circle'))) {
        e.preventDefault();
        taskCard.classList.toggle('is-completed');
        const isDone = taskCard.classList.contains('is-completed');
        showToast(isDone ? 'Đã hoàn thành công việc! (1 task xong)' : 'Đã chuyển lại công việc cần làm', isDone ? '🎉' : '↩️');
        return;
      }

      // Toggle Switch
      const toggleSwitch = e.target.closest('.ios-switch, [data-action="toggle-switch"]');
      if (toggleSwitch) {
        e.preventDefault();
        toggleSwitch.classList.toggle('active');
        showToast('Đã lưu cấu hình thiết bị', '⚙️');
        return;
      }

      // Dynamic Island expand/collapse
      const island = e.target.closest('#dynamic-island');
      if (island) {
        island.classList.toggle('expanded');
        return;
      }

      // Home indicator click -> return home
      const homeIndicator = e.target.closest('.home-indicator');
      if (homeIndicator) {
        e.preventDefault();
        navigateTo('home', 'direct');
        return;
      }
    });

    // 2. Chat Send Action
    document.querySelectorAll('.chat-send-btn, [data-action="send-chat"]').forEach(btn => {
      btn.addEventListener('click', handleChatSend);
    });

    document.querySelectorAll('.chat-input, input[placeholder*="Type a message"]').forEach(input => {
      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          handleChatSend();
        }
      });
    });
  }

  function handleAttendancePunch(btn) {
    btn.classList.add('punching');
    setTimeout(() => btn.classList.remove('punching'), 800);

    const now = new Date();
    const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    btn.innerHTML = `<span style="font-size:24px;">✅</span><span style="font-size:13px; font-weight:700;">ĐÃ CHECK-IN</span><span style="font-size:11px; opacity:0.85;">${timeStr}</span>`;
    btn.style.background = 'linear-gradient(135deg, #00BA88 0%, #10B981 100%)';

    showToast(`Check-in thành công lúc ${timeStr} • Trụ sở TechCenter (Sai số 3m)`, '📍');

    // Expand Dynamic Island momentarily to show check-in success
    if (dynamicIsland) {
      dynamicIsland.classList.add('expanded');
      setTimeout(() => dynamicIsland.classList.remove('expanded'), 3200);
    }
  }

  function handleChatSend() {
    const input = document.querySelector('#screen-chat input[type="text"]');
    if (!input || !input.value.trim()) return;

    const text = input.value.trim();
    input.value = '';

    const chatContainer = document.querySelector('#screen-chat .content-area, #screen-chat .chat-messages');
    if (chatContainer) {
      const bubble = document.createElement('div');
      bubble.style.cssText = 'display:flex; justify-content:flex-end; margin-bottom:12px; animation:protoFadeUp 0.2s ease both;';
      bubble.innerHTML = `
        <div style="background:#3E79F7; color:#FFFFFF; padding:10px 14px; border-radius:18px 18px 4px 18px; max-width:80%; font-size:13px; box-shadow:0 2px 8px rgba(62,121,247,0.3);">
          ${escapeHtml(text)}
          <div style="font-size:10px; color:rgba(255,255,255,0.7); text-align:right; margin-top:4px;">Vừa xong</div>
        </div>
      `;
      chatContainer.appendChild(bubble);
      chatContainer.scrollTop = chatContainer.scrollHeight;
      showToast('Đã gửi tin nhắn!', '💬');
    }
  }

  function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  /* ==========================================================================
     Top Controls: Scale, Theme, Hotspots, Tour
     ========================================================================== */
  function initControls() {
    // Hotspots Toggle
    const hotspotBtn = document.getElementById('btn-toggle-hotspots');
    if (hotspotBtn) {
      hotspotBtn.addEventListener('click', () => {
        document.body.classList.toggle('show-hotspots');
        hotspotBtn.classList.toggle('active');
        showToast(document.body.classList.contains('show-hotspots') ? 'Đã bật gợi ý điểm bấm tương tác' : 'Đã tắt gợi ý điểm bấm', '💡');
      });
    }

    // Scale Picker
    const scaleSelect = document.getElementById('select-scale');
    if (scaleSelect) {
      scaleSelect.addEventListener('change', (e) => {
        const scaleVal = e.target.value;
        if (phoneWrapper) {
          phoneWrapper.style.transform = `scale(${scaleVal})`;
        }
      });
    }

    // Device Finish Picker
    const colorSelect = document.getElementById('select-chassis-color');
    if (colorSelect) {
      colorSelect.addEventListener('change', (e) => {
        const val = e.target.value;
        const root = document.documentElement;
        if (val === 'black') {
          root.style.setProperty('--chassis-border', '#1A1C23');
        } else if (val === 'blue') {
          root.style.setProperty('--chassis-border', '#1E2D4A');
        } else {
          root.style.setProperty('--chassis-border', '#383E4C'); // Natural Titanium
        }
      });
    }

    // Fullscreen Mode Toggle
    const fsBtn = document.getElementById('btn-toggle-fullscreen');
    if (fsBtn) {
      fsBtn.addEventListener('click', () => {
        document.body.classList.toggle('fullscreen-mode');
        fsBtn.classList.toggle('active');
      });
    }

    // Sidebar Toggle (Mobile / Desktop)
    const toggleSidebarBtn = document.getElementById('btn-toggle-sidebar');
    const sidebar = document.getElementById('proto-sidebar');
    if (toggleSidebarBtn && sidebar) {
      toggleSidebarBtn.addEventListener('click', () => {
        sidebar.classList.toggle('collapsed');
      });
    }

    // Flow Filter Chips in Sidebar
    document.querySelectorAll('.proto-flow-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        document.querySelectorAll('.proto-flow-chip').forEach(c => c.classList.remove('active'));
        chip.classList.add('active');

        const flow = chip.dataset.flowFilter;
        sidebarItems.forEach(item => {
          if (flow === 'all' || item.dataset.flow === flow) {
            item.style.display = 'flex';
          } else {
            item.style.display = 'none';
          }
        });
      });
    });

    // Sidebar Screen Item Click
    sidebarItems.forEach(item => {
      item.addEventListener('click', () => {
        const targetId = item.dataset.screenTarget;
        if (targetId) navigateTo(targetId, 'direct');
      });
    });

    // Auto Tour Demo
    const tourBtn = document.getElementById('btn-auto-tour');
    if (tourBtn) {
      tourBtn.addEventListener('click', toggleAutoTour);
    }
  }

  function toggleAutoTour() {
    const tourBtn = document.getElementById('btn-auto-tour');
    if (autoTourInterval) {
      clearInterval(autoTourInterval);
      autoTourInterval = null;
      if (tourBtn) {
        tourBtn.innerHTML = `<span>▶</span> Bắt đầu Tour`;
        tourBtn.classList.remove('active');
      }
      showToast('Đã dừng chế độ Auto Demo Tour', '⏸️');
    } else {
      const tourScreens = ['onboarding', 'login', 'workspace-switch', 'home', 'tasks', 'task-detail', 'attendance', 'chat', 'video', 'salary', 'admin', 'settings'];
      let tourIndex = 0;
      navigateTo(tourScreens[tourIndex], 'direct');
      showToast('Đang chạy Auto Demo Tour qua các màn hình chính...', '🚀');

      if (tourBtn) {
        tourBtn.innerHTML = `<span>⏹</span> Dừng Tour`;
        tourBtn.classList.add('active');
      }

      autoTourInterval = setInterval(() => {
        tourIndex = (tourIndex + 1) % tourScreens.length;
        navigateTo(tourScreens[tourIndex], 'forward');
      }, 3500);
    }
  }

  /* ==========================================================================
     Initialization on DOM Ready
     ========================================================================== */
  document.addEventListener('DOMContentLoaded', () => {
    // 1. Initial screen
    navigateTo('home', 'direct');

    // 2. Setup live clock
    updateLiveClock();
    setInterval(updateLiveClock, 10000);

    // 3. Setup interactions and controls
    initInteractions();
    initControls();
  });

})();
