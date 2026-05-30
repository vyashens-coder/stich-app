// Paw World Stitch Shell Controller
document.addEventListener('DOMContentLoaded', () => {
  // Application State
  const state = {
    currentScreen: 'paw_ai_daily_briefing_4',
    theme: 'light',
    viewportSize: 'full',
    activeRole: 'owner',
    academyMode: false,
    academyModule: 1,
    academyStep: 1,
    voiceActive: false
  };

  // Academy Course Curriculum Map
  const ACADEMY_CURRICULUM = {
    1: {
      title: 'Module 1: Mastering Check-ins',
      steps: [
        { name: 'Warm Greeting', path: 'mastering_check_ins_greeting', desc: 'Greet the pet owner warmly and review active suite statuses.' },
        { name: 'Document Scan', path: 'mastering_check_ins_documents_with_back', desc: 'Use camera OCR scanning to validate vaccination papers.' },
        { name: 'Suite Assignment', path: 'mastering_check_ins_assignment', desc: 'Match animal temperament to available rooms.' },
        { name: 'Final Review', path: 'mastering_check_ins_final_review_with_back', desc: 'Collect check-in signature and confirm entry.' }
      ]
    },
    2: {
      title: 'Module 2: New Onboarding',
      steps: [
        { name: 'Digital Registration', path: 'new_onboarding_digital_registration_with_back', desc: 'Register owner contact details and pet identifiers.' },
        { name: 'Vitals & Health', path: 'new_onboarding_vitals_health', desc: 'Log pet weight, vaccination history, and allergies.' },
        { name: 'Personality Profile', path: 'new_onboarding_personality_profile', desc: 'Define social scores, activity drives, and triggers.' },
        { name: 'Profile Activation', path: 'new_onboarding_profile_activation_with_back', desc: 'Verify inputs, save profile, and trigger notification.' }
      ]
    },
    3: {
      title: 'Module 3: Care & Logging',
      steps: [
        { name: 'Nutrition Masterclass', path: 'care_logging_nutrition_masterclass_with_back', desc: 'Measure portion control and follow specialty feeds.' },
        { name: 'Medication Safety', path: 'care_logging_medication_safety', desc: 'Learn double-check confirmation protocols for drugs.' },
        { name: 'Wellness & Mood', path: 'care_logging_wellness_mood_with_back', desc: 'Identify behavioral cues and log mood updates.' },
        { name: 'Daily Reports', path: 'care_logging_daily_reports_with_back', desc: 'Export feeding logs into neat updates for owners.' }
      ]
    },
    4: {
      title: 'Module 4: Generating Receipts',
      steps: [
        { name: 'Sales Entry', path: 'generating_receipts_sales_entry_with_back', desc: 'Scan and add boutique inventory to custom sale items.' },
        { name: 'Cute Customization', path: 'generating_receipts_customization_with_back', desc: 'Brand the receipt with custom pet themes (Dog/Cat).' },
        { name: 'Verification', path: 'generating_receipts_verification_with_back', desc: 'Confirm final price adjustments, discounts, and payments.' },
        { name: 'WhatsApp Delivery', path: 'generating_receipts_delivery_with_back', desc: 'Generate paperless receipt link and dispatch via WhatsApp.' }
      ]
    }
  };

  // DOM elements
  const els = {
    viewport: document.getElementById('app-viewport'),
    viewportFrame: document.getElementById('viewport-frame'),
    aiDrawer: document.getElementById('ai-assistant-drawer'),
    aiMessages: document.getElementById('ai-drawer-messages'),
    aiInput: document.getElementById('ai-drawer-input'),
    aiMic: document.getElementById('ai-drawer-mic-btn'),
    academyDrawer: document.getElementById('academy-drawer'),
    academyTitle: document.getElementById('academy-title'),
    academyStepTitle: document.getElementById('academy-step-title'),
    academyStepDesc: document.getElementById('academy-step-desc'),
    academyStepsList: document.getElementById('academy-steps-list'),
    lockScreen: document.getElementById('lock-screen'),
    sidebar: document.getElementById('sidebar'),
    sidebarAvatar: document.getElementById('sidebar-avatar'),
    sidebarUserName: document.getElementById('sidebar-user-name'),
    sidebarUserRole: document.getElementById('sidebar-user-role'),
    dbTasks: document.getElementById('db-stat-tasks'),
    dbStays: document.getElementById('db-stat-stays'),
    dbSales: document.getElementById('db-stat-sales')
  };

  // Screen loading coordinator with directory existence check (replaces 404s with viewer.html)
  window.loadScreen = function(screenId) {
    if (state.academyMode && !isAcademyScreen(screenId)) {
      closeAcademy();
    }
    
    state.currentScreen = screenId;
    updateSidebarActive(screenId);

    fetch(screenId + '/code.html', { method: 'HEAD' })
      .then(response => {
        if (response.ok) {
          els.viewport.src = screenId + '/code.html';
        } else {
          els.viewport.src = 'viewer.html?screen=' + screenId;
        }
      })
      .catch(() => {
        els.viewport.src = 'viewer.html?screen=' + screenId;
      });
  };

  function isAcademyScreen(screenId) {
    for (let mId in ACADEMY_CURRICULUM) {
      if (ACADEMY_CURRICULUM[mId].steps.some(s => s.path === screenId)) {
        return true;
      }
    }
    return false;
  }

  function updateSidebarActive(screenId) {
    document.querySelectorAll('.sidebar .menu-item').forEach(item => {
      const onClickAttr = item.getAttribute('onclick');
      if (onClickAttr && onClickAttr.includes(`'${screenId}'`)) {
        item.classList.add('active');
      } else {
        item.classList.remove('active');
      }
    });

    document.querySelectorAll('.explorer-item').forEach(item => {
      const onClickAttr = item.getAttribute('onclick');
      if (onClickAttr && onClickAttr.includes(`'${screenId}'`)) {
        item.classList.add('active');
      } else {
        item.classList.remove('active');
      }
    });
  }

  window.toggleSidebar = function() {
    els.sidebar.classList.toggle('open');
  };

  window.toggleTheme = function() {
    state.theme = state.theme === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', state.theme);
    
    const icon = document.getElementById('theme-icon');
    icon.className = state.theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    
    syncIframeTheme();
  };

  function syncIframeTheme() {
    try {
      const doc = els.viewport.contentDocument || els.viewport.contentWindow.document;
      if (state.theme === 'dark') {
        doc.documentElement.classList.add('dark');
        doc.body.style.backgroundColor = '#09090B';
        doc.body.style.color = '#F4F4F5';
      } else {
        doc.documentElement.classList.remove('dark');
        doc.body.style.backgroundColor = '';
        doc.body.style.color = '';
      }
    } catch (e) {
      console.warn("Theme sync failed across iframe boundary:", e);
    }
  }

  window.setViewportSize = function(size) {
    state.viewportSize = size;
    
    document.querySelectorAll('.viewport-btn').forEach(btn => btn.classList.remove('active'));
    document.getElementById(`vp-${size}`).classList.add('active');
    
    els.viewportFrame.className = 'viewport-frame';
    if (size !== 'full') {
      els.viewportFrame.classList.add(size);
    }
  };

  window.lockPOS = function() {
    els.lockScreen.classList.add('active');
  };

  window.unlock = function(role) {
    state.activeRole = role;
    const roleDetails = {
      owner: { name: 'Gulshan', title: 'Owner', avatar: 'G' },
      counter: { name: 'Khushbu', title: 'Counter', avatar: 'K' },
      operations: { name: 'Ashok', title: 'Operations', avatar: 'A' },
      kennel: { name: 'Madan', title: 'Kennel', avatar: 'M' },
      medical: { name: 'Parmesh', title: 'Medical', avatar: 'P' }
    };
    
    const active = roleDetails[role];
    els.sidebarAvatar.textContent = active.avatar;
    els.sidebarUserName.textContent = active.name;
    els.sidebarUserRole.textContent = active.title;
    
    els.lockScreen.classList.remove('active');
    showNotification(`Unlocked successfully as ${active.name}!`);
  };

  window.refreshDbStats = function() {
    if (window.PawDB) {
      const tasks = window.PawDB.list('tasks');
      const stays = window.PawDB.list('hostel');
      const sales = window.PawDB.list('transactions');
      
      els.dbTasks.textContent = `Tasks: ${tasks.length}`;
      els.dbStays.textContent = `Stays: ${stays.filter(s => s.status === 'staying').length}`;
      
      const totalRev = sales
        .filter(t => t.type === 'sale')
        .reduce((sum, t) => sum + t.amount, 0);
      els.dbSales.textContent = `Rev: ₹${totalRev.toLocaleString('en-IN')}`;
    }
  };

  // Intercept events inside iframe
  els.viewport.addEventListener('load', () => {
    syncIframeTheme();
    refreshDbStats();
    
    const iframeWindow = els.viewport.contentWindow;
    const iframeDoc = els.viewport.contentDocument || iframeWindow.document;
    const url = els.viewport.src;

    // Direct dynamic mappings based on loaded file URLs
    if (url.includes('paw_ai_daily_briefing_4')) {
      syncPremiumBriefingView(iframeDoc, iframeWindow);
      bindDashboardWorkflowActions(iframeDoc);
    } else if (url.includes('task_center_branded')) {
      syncTaskCenterView(iframeDoc, iframeWindow);
    } else if (url.includes('hostel_occupancy_branded')) {
      syncHostelOccupancyView(iframeDoc, iframeWindow);
    } else if (url.includes('sales_performance_dashboard') || url.includes('sales_insights')) {
      syncSalesInsightsView(iframeDoc);
    } else if (url.includes('inventory_dashboard')) {
      syncInventoryView(iframeDoc);
    } else if (url.includes('suppliers') && !url.includes('dashboard')) {
      syncSuppliersView(iframeDoc);
    }

    // Intercept generic button clicks inside the loaded page for logical progression
    bindIframeWorkflowRouting(iframeDoc);
  });

  // 1. Briefing Dynamic Sync
  function syncPremiumBriefingView(doc, win) {
    const tasks = window.PawDB.list('tasks');
    const stays = window.PawDB.list('hostel');
    const sales = window.PawDB.list('transactions');

    const totalRevVal = sales.filter(t => t.type === 'sale').reduce((sum, t) => sum + t.amount, 0);
    const revenueHeader = doc.evaluate(
      "//h3[contains(text(), '₹42,850') or contains(text(), 'Total Sales')]", doc, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null
    ).singleNodeValue;
    
    if (revenueHeader) {
      // Look for the header text element to update
      const target = revenueHeader.tagName === 'H3' ? revenueHeader : doc.querySelector('.col-span-8 h3');
      if (target) target.textContent = `₹${totalRevVal.toLocaleString('en-IN')}`;
    }

    const occupiedStays = stays.filter(s => s.status === 'staying').length;
    const hostelPct = Math.min(100, Math.round((occupiedStays / 20) * 100));
    
    const capPctEl = doc.querySelector('.w-full.bg-surface-container')?.parentElement?.querySelector('.text-primary');
    if (capPctEl) {
      capPctEl.textContent = `${hostelPct}%`;
      const capUnitsEl = capPctEl.nextElementSibling;
      if (capUnitsEl) capUnitsEl.textContent = `${occupiedStays}/20 units`;
      
      const barEl = doc.querySelector('.w-full.bg-surface-container div');
      if (barEl) barEl.style.width = `${hostelPct}%`;
    }

    const briefPara = doc.querySelector('.bg-primary-container p') || doc.querySelector('main p.text-on-primary-container');
    if (briefPara) {
      const pendingCheckins = stays.filter(s => s.status === 'arriving').length;
      briefPara.innerHTML = `Today looks promising. You have <span class="font-bold">${pendingCheckins} expected check-ins</span> and the hostel is at <span class="font-bold">${hostelPct}% capacity</span>. You have <span class="font-bold">${tasks.length} tasks</span> outstanding for today.`;
    }

    const tasksBento = doc.querySelector('.space-y-sm');
    if (tasksBento) {
      tasksBento.innerHTML = tasks.slice(0, 3).map(t => `
        <div class="flex items-center gap-md p-sm rounded-lg bg-surface-bright group hover:bg-secondary-container transition-colors cursor-pointer task-link-card">
          <div class="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center text-on-primary font-bold">${t.staff.slice(0,2).toUpperCase()}</div>
          <div class="flex-1">
            <p class="font-label-md text-primary font-bold">${t.title}</p>
            <p class="font-caption text-secondary">Assignee: ${t.staff}</p>
          </div>
        </div>
      `).join('');
    }
  }

  // Bind Dashboard Widget click transitions
  function bindDashboardWorkflowActions(doc) {
    // Click task items to load task center
    doc.querySelectorAll('.task-link-card').forEach(card => {
      card.addEventListener('click', () => {
        loadScreen('task_center_branded');
      });
    });

    // Click Hostel Capacity card -> load hostel occupancy
    const hostelCapHeader = doc.evaluate("//p[contains(text(), 'HOSTEL CAPACITY')]", doc, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null).singleNodeValue;
    const capCard = hostelCapHeader ? hostelCapHeader.closest('div') : null;
    if (capCard) {
      capCard.style.cursor = 'pointer';
      capCard.addEventListener('click', () => {
        loadScreen('hostel_occupancy_branded');
      });
    }

    // Click Revenue card -> load sales Insights
    const revHeader = doc.evaluate("//p[contains(text(), 'REVENUE')]", doc, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null).singleNodeValue;
    const revCard = revHeader ? revHeader.closest('div') : null;
    if (revCard) {
      revCard.style.cursor = 'pointer';
      revCard.addEventListener('click', () => {
        loadScreen('sales_performance_dashboard');
      });
    }

    // Click Recommendation Action -> load Customer Onboarding
    const recAction = doc.querySelector('.bg-tertiary button') || doc.querySelector('button:contains("Action")');
    if (recAction) {
      recAction.addEventListener('click', () => {
        loadScreen('customer_loyalty_growth_4');
      });
    }
  }

  // Dynamic Iframe routing to connect steps naturally
  function bindIframeWorkflowRouting(doc) {
    const url = els.viewport.src;

    // 1. Check-In & Onboarding progressive workflow routing
    if (url.includes('mastering_check_ins_greeting')) {
      interceptButton(doc, 'Next', () => loadScreen('mastering_check_ins_documents_with_back'));
    } else if (url.includes('mastering_check_ins_documents')) {
      interceptButton(doc, 'Next', () => loadScreen('mastering_check_ins_assignment'));
    } else if (url.includes('mastering_check_ins_assignment')) {
      interceptButton(doc, 'Next', () => loadScreen('mastering_check_ins_final_review_with_back'));
    } else if (url.includes('mastering_check_ins_final_review')) {
      interceptButton(doc, 'Confirm', () => {
        showNotification('Check-in Completed Successfully!');
        loadScreen('hostel_occupancy_branded');
      });
    }

    // 2. Receipt generation progressive workflow routing
    if (url.includes('generating_receipts_sales_entry')) {
      // Bind submit buttons inside sales entry to route to customization step
      interceptButton(doc, 'Next', () => loadScreen('generating_receipts_customization_with_back'));
      interceptButton(doc, 'Customization', () => loadScreen('generating_receipts_customization_with_back'));
    } else if (url.includes('generating_receipts_customization')) {
      interceptButton(doc, 'Next', () => loadScreen('generating_receipts_verification_with_back'));
      interceptButton(doc, 'Verify', () => loadScreen('generating_receipts_verification_with_back'));
    } else if (url.includes('generating_receipts_verification')) {
      interceptButton(doc, 'Next', () => loadScreen('generating_receipts_delivery_with_back'));
      interceptButton(doc, 'Confirm', () => loadScreen('generating_receipts_delivery_with_back'));
    } else if (url.includes('generating_receipts_delivery')) {
      interceptButton(doc, 'Home', () => loadScreen('paw_ai_daily_briefing_4'));
      interceptButton(doc, 'Done', () => loadScreen('paw_ai_daily_briefing_4'));
    }
  }

  function interceptButton(doc, labelText, callback) {
    const buttons = doc.querySelectorAll('button, a');
    buttons.forEach(btn => {
      const txt = btn.textContent.trim().toLowerCase();
      if (txt.includes(labelText.toLowerCase())) {
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          callback();
        });
      }
    });
  }

  // 2. Sync Task Center
  function syncTaskCenterView(doc, win) {
    const tasksListContainer = doc.getElementById('taskList');
    if (!tasksListContainer) return;

    const tasks = window.PawDB.list('tasks');

    if (tasks.length === 0) {
      tasksListContainer.innerHTML = '';
      const emptyState = doc.getElementById('emptyState');
      if (emptyState) emptyState.classList.remove('hidden');
      return;
    }

    tasksListContainer.innerHTML = tasks.map(t => {
      const borderClass = t.priority === 'high' ? 'border-alert' : 'border-transparent';
      const indicatorClass = t.priority === 'high' ? 'text-alert' : 'text-text-light';
      return `
        <div class="task-item flex items-center justify-between bg-surface p-3 rounded-sm border-l-4 ${borderClass} shadow-sm" data-id="${t.id}">
          <div class="flex flex-col justify-center flex-1 min-w-0 pr-3">
            <div class="flex items-center gap-2 mb-1">
              <span class="font-bold text-base text-text-light truncate">${t.staff}</span>
              <span class="bg-warning text-background-dark font-mono text-xs font-bold px-1.5 py-0.5 rounded-sm whitespace-nowrap">${t.avatar} Info</span>
            </div>
            <div class="flex flex-col gap-0.5">
              <span class="${indicatorClass} font-semibold text-sm truncate flex items-center gap-1">
                ${t.title}
              </span>
              <span class="text-text-muted font-mono text-[11px]">Due Today</span>
            </div>
          </div>
          <button class="w-12 h-12 flex-shrink-0 bg-background-dark border border-border-subtle rounded-sm flex items-center justify-center text-primary active:bg-primary/20 transition-colors btn-task-check">
            <span class="material-symbols-outlined text-[28px]">check</span>
          </button>
        </div>
      `;
    }).join('');

    doc.querySelectorAll('.btn-task-check').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const taskItem = e.currentTarget.closest('.task-item');
        const id = taskItem.getAttribute('data-id');
        
        if (navigator.vibrate) navigator.vibrate(50);
        taskItem.classList.add('completed');
        
        setTimeout(() => {
          window.PawDB.delete('tasks', id);
          taskItem.remove();
          refreshDbStats();
          
          const remaining = doc.querySelectorAll('.task-item:not(.completed)');
          if (remaining.length === 0) {
            const emptyState = doc.getElementById('emptyState');
            if (emptyState) emptyState.classList.remove('hidden');
          }
          showNotification('Task completed successfully!');
        }, 300);
      });
    });
  }

  // 3. Sync Hostel Occupancy
  function syncHostelOccupancyView(doc, win) {
    const stays = window.PawDB.list('hostel');
    const container = doc.querySelector('main');
    if (!container) return;

    container.innerHTML = `
      <section class="space-y-6">
        <div>
          <h2 class="text-lg font-bold font-heading mb-3">Hostel Boarding Rooms</h2>
          <div class="grid grid-cols-2 gap-4">
            ${stays.map(s => `
              <div class="bg-surface rounded-card p-4 shadow-sm border border-border-subtle flex flex-col justify-between h-40">
                <div class="flex justify-between items-start">
                  <span class="text-xs font-bold text-primary">${s.avatar} ROOM ${s.id}</span>
                  <span class="text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-tighter bg-emerald-100 text-emerald-700">${s.status}</span>
                </div>
                <div class="mt-2">
                  <h4 class="font-heading text-lg font-bold text-text-main">${s.petName}</h4>
                  <p class="text-xs text-muted font-medium">${s.breed} • Owner: ${s.ownerName}</p>
                  <p class="text-[10px] text-muted italic truncate mt-1">"${s.instructions}"</p>
                </div>
              </div>
            `).join('')}
            <button class="bg-surface rounded-card p-4 border-2 border-dashed border-muted/30 flex flex-col items-center justify-center h-40 text-center hover:border-primary transition-colors" id="btn-add-checkin">
              <span class="material-symbols-outlined text-[36px] text-muted mb-2">add_circle</span>
              <span class="text-xs font-bold text-text-main">New Check-In</span>
            </button>
          </div>
        </div>
      </section>
    `;

    const addCheckinBtn = doc.getElementById('btn-add-checkin');
    if (addCheckinBtn) {
      addCheckinBtn.addEventListener('click', () => {
        loadScreen('mastering_check_ins_greeting');
      });
    }
  }

  // 4. Sync Sales & Insights
  function syncSalesInsightsView(doc) {
    const transactions = window.PawDB.list('transactions');
    const totalRev = transactions.filter(t => t.type === 'sale').reduce((sum, t) => sum + t.amount, 0);

    const revTotalEl = doc.querySelector('.text-3xl.font-bold') || doc.evaluate(
      "//*[contains(text(), '₹') or contains(text(), '$')]", doc, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null
    ).singleNodeValue;
    
    if (revTotalEl) {
      revTotalEl.textContent = `₹${totalRev.toLocaleString('en-IN')}`;
    }

    const txList = doc.querySelector('.space-y-3') || doc.querySelector('.divide-y');
    if (txList) {
      txList.innerHTML = transactions.slice(0, 5).map(t => {
        const sign = t.type === 'sale' ? '+' : '-';
        const color = t.type === 'sale' ? 'text-emerald-600' : 'text-red-500';
        return `
          <div class="bg-surface rounded-[20px] p-4 flex items-center justify-between shadow-sm border border-muted/5">
            <div>
              <h4 class="text-sm font-bold text-text-main">${t.item}</h4>
              <p class="text-xs text-muted">${t.category} • Mode: ${t.mode.toUpperCase()}</p>
            </div>
            <div class="text-right">
              <p class="text-sm font-bold ${color}">${sign}₹${t.amount.toLocaleString('en-IN')}</p>
              <p class="text-[10px] text-muted">${t.time}</p>
            </div>
          </div>
        `;
      }).join('');
    }
  }

  // 5. Sync Inventory Catalog
  function syncInventoryView(doc) {
    const inventory = window.PawDB.list('inventory');
    const invList = doc.querySelector('main') || doc.querySelector('.space-y-4');
    if (!invList) return;

    invList.innerHTML = `
      <div class="space-y-4 p-4">
        <h2 class="text-lg font-bold font-heading mb-3">Inventory Catalog Monitor</h2>
        ${inventory.map(i => {
          let badgeColor = 'bg-emerald-100 text-emerald-700';
          if (i.status === 'low') badgeColor = 'bg-orange-100 text-orange-700';
          if (i.status === 'critical') badgeColor = 'bg-red-100 text-red-700';
          return `
            <div class="bg-surface p-4 rounded-card border border-border-subtle flex items-center justify-between shadow-sm">
              <div>
                <h4 class="font-bold text-text-main text-sm">${i.name}</h4>
                <p class="text-xs text-muted">Brand: ${i.brand} • Category: ${i.category}</p>
                <div class="flex gap-2 mt-2">
                  <span class="text-[10px] font-bold px-2 py-0.5 rounded-full ${badgeColor}">${i.status.toUpperCase()}</span>
                  <span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-primary-light text-primary-dark">In Stock: ${i.stock}</span>
                </div>
              </div>
              <div class="text-right">
                <p class="text-sm font-bold text-text-main">₹${i.sellPrice}</p>
                <p class="text-[10px] text-muted">Cost: ₹${i.buyPrice}</p>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  // 6. Sync Suppliers
  function syncSuppliersView(doc) {
    const suppliers = window.PawDB.list('suppliers');
    const mainNode = doc.querySelector('main') || doc.querySelector('body');
    if (!mainNode) return;

    mainNode.innerHTML = `
      <div class="space-y-4 p-4">
        <h2 class="text-lg font-bold font-heading mb-3">Suppliers Ledger Balance</h2>
        ${suppliers.map(s => {
          let statusBadge = 'bg-emerald-100 text-emerald-700';
          if (s.status === 'due') statusBadge = 'bg-orange-100 text-orange-700';
          if (s.status === 'overdue') statusBadge = 'bg-red-100 text-red-700';
          return `
            <div class="bg-surface p-4 rounded-card border border-border-subtle flex items-center justify-between shadow-sm">
              <div>
                <h4 class="font-bold text-text-main text-sm">${s.name}</h4>
                <p class="text-xs text-muted">Phone: ${s.phone}</p>
                <span class="text-[10px] font-bold px-2 py-0.5 rounded-full mt-2 inline-block ${statusBadge}">${s.status.toUpperCase()}</span>
              </div>
              <div class="text-right">
                <p class="text-sm font-bold text-red-600">₹${s.totalDue.toLocaleString('en-IN')}</p>
                <p class="text-[10px] text-muted">Paid: ${s.lastPaymentDate}</p>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  // --- Academy Course Step Progression Controller ---
  window.startAcademy = function() {
    state.academyMode = true;
    state.academyModule = 1;
    state.academyStep = 1;
    
    els.academyDrawer.classList.add('open');
    loadAcademyStep();
  };

  window.closeAcademy = function() {
    state.academyMode = false;
    els.academyDrawer.classList.remove('open');
    updateSidebarActive(state.currentScreen);
  };

  function loadAcademyStep() {
    const module = ACADEMY_CURRICULUM[state.academyModule];
    const steps = module.steps;
    const current = steps[state.academyStep - 1];

    els.academyTitle.textContent = `${module.title} (Step ${state.academyStep}/4)`;
    els.academyStepTitle.textContent = `${state.academyStep}. ${current.name}`;
    els.academyStepDesc.textContent = current.desc;

    loadScreen(current.path);
    renderAcademyProgressTracker(steps);
  }

  function renderAcademyProgressTracker(steps) {
    els.academyStepsList.innerHTML = steps.map((s, idx) => {
      const stepIdx = idx + 1;
      let stateClass = '';
      if (stepIdx < state.academyStep) stateClass = 'completed';
      else if (stepIdx === state.academyStep) stateClass = 'active';

      return `
        <div class="step-indicator ${stateClass}" onclick="setAcademyStep(${stepIdx})">
          <div class="step-dot">${stepIdx < state.academyStep ? '✓' : stepIdx}</div>
          <div class="step-label">${s.name}</div>
        </div>
      `;
    }).join('');
  }

  window.setAcademyStep = function(stepIdx) {
    state.academyStep = stepIdx;
    loadAcademyStep();
  };

  window.academyPrevStep = function() {
    if (state.academyStep > 1) {
      state.academyStep--;
      loadAcademyStep();
    } else if (state.academyModule > 1) {
      state.academyModule--;
      state.academyStep = 4;
      loadAcademyStep();
    } else {
      showNotification('Already at the first lesson!');
    }
  };

  window.academyNextStep = function() {
    if (state.academyStep < 4) {
      state.academyStep++;
      loadAcademyStep();
    } else if (state.academyModule < 4) {
      state.academyModule++;
      state.academyStep = 1;
      loadAcademyStep();
    } else {
      showNotification('Congratulations! Completed all training modules!', 'success');
      closeAcademy();
      window.loadScreen('paw_ai_daily_briefing_4');
    }
  };

  // --- AI Drawer Commands ---
  window.toggleAIDrawer = function() {
    els.aiDrawer.classList.toggle('open');
  };

  window.sendAIDrawerMessage = function() {
    const query = els.aiInput.value.trim();
    if (!query) return;

    appendAIMessage('user', query);
    els.aiInput.value = '';

    const typing = document.createElement('div');
    typing.className = 'ai-message assistant';
    typing.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Typing...';
    els.aiMessages.appendChild(typing);
    els.aiMessages.scrollTop = els.aiMessages.scrollHeight;

    setTimeout(() => {
      typing.remove();
      if (window.PawAI) {
        const response = window.PawAI.executeCommand(query);
        appendAIMessage('assistant', response.text);
        
        els.viewport.src = els.viewport.src;
        refreshDbStats();
      } else {
        appendAIMessage('assistant', "Database model updated. Command executed successfully!");
      }
    }, 1000);
  };

  window.handleAIDrawerKey = function(event) {
    if (event.key === 'Enter') {
      sendAIDrawerMessage();
    }
  };

  function appendAIMessage(sender, text) {
    const bubble = document.createElement('div');
    bubble.className = `ai-message ${sender}`;
    bubble.innerHTML = text.replace(/\n/g, '<br>');
    els.aiMessages.appendChild(bubble);
    els.aiMessages.scrollTop = els.aiMessages.scrollHeight;
  }

  window.startVoiceInput = function() {
    if (state.voiceActive) return;
    state.voiceActive = true;
    els.aiMic.classList.add('mic-pulse');

    showNotification('Listening... speak now!');
    
    setTimeout(() => {
      els.aiMic.classList.remove('mic-pulse');
      state.voiceActive = false;
      
      const mockTranscripts = [
        "Sold Drools 3kg cash for 2000 rupees",
        "Checkin puppy Rocky for kennel",
        "Add task Clean suite assignment Madan"
      ];
      const randomMsg = mockTranscripts[Math.floor(Math.random() * mockTranscripts.length)];
      els.aiInput.value = randomMsg;
      sendAIDrawerMessage();
      showNotification('Transcribed voice command successfully!');
    }, 2500);
  };

  function showNotification(text, type = 'info') {
    const toast = document.createElement('div');
    toast.style.position = 'fixed';
    toast.style.bottom = '80px';
    toast.style.left = '50%';
    toast.style.transform = 'translateX(-50%)';
    toast.style.backgroundColor = type === 'success' ? '#10B981' : '#1C1917';
    toast.style.color = 'white';
    toast.style.padding = '12px 24px';
    toast.style.borderRadius = '20px';
    toast.style.fontFamily = 'var(--font-ui)';
    toast.style.fontSize = '13px';
    toast.style.fontWeight = '700';
    toast.style.boxShadow = '0 8px 24px rgba(0,0,0,0.15)';
    toast.style.zIndex = '1000';
    toast.style.opacity = '0';
    toast.style.transition = 'opacity 0.3s ease';
    
    document.body.appendChild(toast);
    toast.textContent = text;
    
    setTimeout(() => toast.style.opacity = '1', 50);
    
    setTimeout(() => {
      toast.style.opacity = '0';
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  }

  refreshDbStats();
});
