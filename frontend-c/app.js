/* ==========================================================================
   奶盖爪爪 MilkCap Paws — Interactive Static Application
   Zero external runtime dependencies · Vanilla ES6+
   ========================================================================== */

(function () {
  'use strict';

  const STORAGE_KEY = 'milkcap_paws_bookings_v1';

  /* ------------------------------------------------------------------------
     Domain Data
     ------------------------------------------------------------------------ */
  const SIZE_INFO = {
    S: {
      code: 'S',
      label: '小型 (≤5kg)',
      short: '小型',
      hint: '参考品种：吉娃娃、约克夏、茶杯贵宾、短腿幼犬及多数猫咪',
      colIndex: 1,
    },
    M: {
      code: 'M',
      label: '中型 (5–12kg)',
      short: '中型',
      hint: '参考品种：西高地白梗、奶油法斗、迷你腊肠、柯基、银虎斑美短',
      colIndex: 2,
    },
    L: {
      code: 'L',
      label: '大型 (12–25kg)',
      short: '大型',
      hint: '参考品种：杏色标准贵宾（轻体）、边牧、柴犬、萨摩耶幼犬',
      colIndex: 3,
    },
    XL: {
      code: 'XL',
      label: '特大型 (>25kg)',
      short: '特大型',
      hint: '参考品种：标准贵宾、金毛、拉布拉多、阿拉斯加等厚毛大体型宝贝',
      colIndex: 4,
    },
  };

  const PACKAGES = {
    basic: {
      id: 'basic',
      name: '轻柔基础浴',
      prices: { S: 118, M: 158, L: 218, XL: 288 },
      durations: { S: '约 60 分钟', M: '约 75 分钟', L: '约 90 分钟', XL: '约 110 分钟' },
      minutes: { S: 60, M: 75, L: 90, XL: 110 },
      note: '含胶体燕麦泡泡浴 · 低温吹烘 · 剪甲清耳',
    },
    signature: {
      id: 'signature',
      name: '奶油精修',
      prices: { S: 188, M: 248, L: 328, XL: 428 },
      durations: { S: '约 90 分钟', M: '约 110 分钟', L: '约 130 分钟', XL: '约 155 分钟' },
      minutes: { S: 90, M: 110, L: 130, XL: 155 },
      note: '含基础浴全部项目 · 品种手剪精修 · 脚底毛剃整',
    },
    spa: {
      id: 'spa',
      name: '奶盖 SPA 全套',
      prices: { S: 258, M: 328, L: 418, XL: 538 },
      durations: { S: '约 120 分钟', M: '约 140 分钟', L: '约 160 分钟', XL: '约 185 分钟' },
      minutes: { S: 120, M: 140, L: 160, XL: 185 },
      note: '含精修全部项目 · 深层奶泡SPA · 护毛泥膜 · 爪部护理',
    },
  };

  const ADDONS = {
    pawbalm: { id: 'pawbalm', name: '芝士护足霜', price: 35, minutes: 10 },
    teeth: { id: 'teeth', name: '温感刷牙护理', price: 45, minutes: 15 },
    ear: { id: 'ear', name: '深层耳道护理', price: 30, minutes: 10 },
    oilbath: { id: 'oilbath', name: '洋甘菊精油泡泡', price: 55, minutes: 20 },
  };

  const COAT_SURCHARGE = {
    short: { label: '短毛', price: 0, minutes: 0 },
    medium: { label: '中长毛', price: 20, minutes: 10 },
    long: { label: '长毛易打结', price: 40, minutes: 20 },
  };

  const PICKUP_OPTIONS = {
    none: { label: '自行到店', price: 0 },
    oneway: { label: '单程上门接送', price: 25 },
    roundtrip: { label: '往返上门接送', price: 45 },
  };

  const GALLERY_ITEMS = {
    corgi: {
      id: 'corgi',
      name: '土豆 · 彭布罗克柯基',
      breed: '彭布罗克威尔士柯基 · 中型 M',
      tag: '蓬松 SPA · 洗护对比',
      img: 'assets/gallery-corgi-after.png',
      alt: '洗护后蓬松洁白的彭布罗克柯基',
      packageId: 'spa',
      size: 'M',
      duration: '135 分钟',
      temp: '38°C 恒温柔水',
      finish: '圆润桃子臀 · 云朵级蓬松',
      note: '重点处理颈周与臀部厚重浮毛，采用双遍胶体燕麦舒缓洁净配合低温柔风梳吹，洗后毛流顺滑蓬松不塌陷。',
    },
    westie: {
      id: 'westie',
      name: '棉花糖 · 西高地白梗',
      breed: '西高地白梗 · 中型 M',
      tag: '精致修剪',
      img: 'assets/gallery-westie.png',
      alt: '刚修剪出圆润造型的白色西高地白梗',
      packageId: 'signature',
      size: 'M',
      duration: '115 分钟',
      temp: '37.5°C 低敏温水',
      finish: '圆弧小熊脸 · 净白护色',
      note: '选用无荧光增白剂植物净白洗露，保留耳尖立体绒感，脸周采用纯手工圆剪，凸显亮晶晶的眼神。',
    },
    poodle: {
      id: 'poodle',
      name: '焦糖 · 杏色标准贵宾',
      breed: '杏色标准贵宾 · 大型 L',
      tag: '精致修剪',
      img: 'assets/gallery-poodle-apricot.png',
      alt: '刚完成蓬松沙龙修剪的杏色标准贵宾',
      packageId: 'signature',
      size: 'L',
      duration: '135 分钟',
      temp: '38°C 恒温柔水',
      finish: '云朵泰迪圆头 · 弹润卷度',
      note: '分区分层开结吹拉，避免拉扯皮肤；耳朵保留自然蓬垂感，四肢修出流畅柱状线条，活泼又高级。',
    },
    shorthair: {
      id: 'shorthair',
      name: '芝麻 · 银虎斑美短',
      breed: '美国短毛猫（银虎斑） · 小型 S',
      tag: '猫咪洗护',
      img: 'assets/gallery-american-shorthair.png',
      alt: '刚梳理完成安静放松的银虎斑美国短毛猫',
      packageId: 'basic',
      size: 'S',
      duration: '75 分钟',
      temp: '38.5°C 静音温浴',
      finish: '去油去浮毛 · 丝缎柔亮',
      note: '独立猫咪静音洗护间，无犬类气味与吹水噪音；重点去油清洁尾根与下巴区域，搭配防静电柔毛护理。',
    },
    dachshund: {
      id: 'dachshund',
      name: '肉桂 · 红棕色迷你腊肠',
      breed: '迷你腊肠犬（短毛） · 中型 M',
      tag: '蓬松 SPA',
      img: 'assets/gallery-dachshund.png',
      alt: '刚洗完澡毛发泛着温暖光泽的红棕色迷你腊肠',
      packageId: 'spa',
      size: 'M',
      duration: '95 分钟',
      temp: '38°C 舒缓泡泡浴',
      finish: '缎面健康光泽 · 柔嫩肉垫',
      note: '短毛犬容易因过度清洁发干，我们采用椰油与洋甘菊舒缓配方，配合肉垫护足霜和温感耳道清洁。',
    },
  };

  /* ------------------------------------------------------------------------
     State
     ------------------------------------------------------------------------ */
  const state = {
    size: 'M',
    species: 'dog',
    packageId: 'signature',
    coat: 'short',
    pickup: 'none',
    addons: new Set(),
    temperament: new Set(),
    dateIso: '',
    slot: '15:00',
    lastFocused: null,
  };

  /* ------------------------------------------------------------------------
     Helpers
     ------------------------------------------------------------------------ */
  function $(sel, ctx = document) {
    return ctx.querySelector(sel);
  }

  function $$(sel, ctx = document) {
    return Array.from(ctx.querySelectorAll(sel));
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function showToast(msg) {
    const toast = $('#toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('is-visible');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      toast.classList.remove('is-visible');
    }, 2600);
  }

  function copyText(text, successMsg = '已复制到剪贴板') {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showToast(successMsg),
        () => fallbackCopy(text, successMsg)
      );
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast(successMsg);
    } catch (err) {
      showToast('复制失败，请手动选中编号');
    }
    document.body.removeChild(ta);
  }

  function generateBookingCode() {
    const now = new Date();
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    const dd = String(now.getDate()).padStart(2, '0');
    const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
    return `MCP-${now.getFullYear()}${mm}${dd}-${rand}`;
  }

  function loadBookings() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function saveBookings(list) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch (e) {
      // Ignore storage quota errors gracefully
    }
  }

  /* ------------------------------------------------------------------------
     Header & Navigation
     ------------------------------------------------------------------------ */
  function initHeader() {
    const header = $('.site-header');
    const toggle = $('#mobileMenuToggle');
    const drawer = $('#mobileDrawer');

    const updateScroll = () => {
      if (!header) return;
      header.classList.toggle('is-scrolled', window.scrollY > 18);
    };
    window.addEventListener('scroll', updateScroll, { passive: true });
    updateScroll();

    if (toggle && drawer) {
      const closeDrawer = () => {
        drawer.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', '打开菜单');
      };

      toggle.addEventListener('click', () => {
        const isOpen = drawer.classList.toggle('is-open');
        toggle.setAttribute('aria-expanded', String(isOpen));
        toggle.setAttribute('aria-label', isOpen ? '关闭菜单' : '打开菜单');
      });

      $$('a, button', drawer).forEach((el) => {
        el.addEventListener('click', closeDrawer);
      });

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
          closeDrawer();
          toggle.focus();
        }
      });
    }

    // Active section highlight
    const sections = ['#process', '#pricing', '#gallery', '#reviews', '#booking']
      .map((id) => $(id))
      .filter(Boolean);
    const navLinks = $$('.nav-links a');

    if ('IntersectionObserver' in window && sections.length) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = `#${entry.target.id}`;
              navLinks.forEach((link) => {
                link.classList.toggle('is-active', link.getAttribute('href') === id);
              });
            }
          });
        },
        { rootMargin: '-32% 0px -56% 0px' }
      );
      sections.forEach((sec) => io.observe(sec));
    }
  }

  /* ------------------------------------------------------------------------
     Pricing & Add-ons Sync
     ------------------------------------------------------------------------ */
  function calculateTotals() {
    const pkg = PACKAGES[state.packageId];
    const basePrice = pkg.prices[state.size];
    const baseMinutes = pkg.minutes[state.size];
    const coatInfo = COAT_SURCHARGE[state.coat];
    const pickupInfo = PICKUP_OPTIONS[state.pickup];

    let addonTotal = 0;
    let addonMinutes = 0;
    const addonList = [];
    state.addons.forEach((id) => {
      const item = ADDONS[id];
      if (item) {
        addonTotal += item.price;
        addonMinutes += item.minutes;
        addonList.push(item);
      }
    });

    const total = basePrice + coatInfo.price + addonTotal + pickupInfo.price;
    const totalMinutes = baseMinutes + coatInfo.minutes + addonMinutes;

    return {
      pkg,
      basePrice,
      coatInfo,
      pickupInfo,
      addonList,
      addonTotal,
      total,
      totalMinutes,
    };
  }

  function renderPricingAndReceipt() {
    const sizeMeta = SIZE_INFO[state.size];

    // 1. Pricing section size tabs
    $$('.size-tab').forEach((btn) => {
      const active = btn.dataset.size === state.size;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
    const hint = $('#sizeHintLine');
    if (hint) hint.textContent = sizeMeta.hint;

    // 2. Package cards dynamic prices + selected state
    Object.keys(PACKAGES).forEach((pkgId) => {
      const pkg = PACKAGES[pkgId];
      const priceEl = $(`[data-pkg-price="${pkgId}"]`);
      const durEl = $(`[data-pkg-duration="${pkgId}"]`);
      const card = $(`[data-pkg-card="${pkgId}"]`);
      const bookingOpt = $(`[data-booking-pkg="${pkgId}"]`);
      const bookingOptPrice = $(`[data-booking-pkg-price="${pkgId}"]`);
      const addonExtra = Array.from(state.addons).reduce((sum, id) => sum + (ADDONS[id]?.price || 0), 0);
      const noteEl = $(`[data-pkg-note="${pkgId}"]`);

      if (priceEl) priceEl.textContent = pkg.prices[state.size];
      if (durEl) durEl.textContent = `${pkg.durations[state.size]} · ${sizeMeta.label}`;
      if (noteEl) {
        noteEl.textContent =
          addonExtra > 0
            ? `已叠加加购 +¥${addonExtra}（到店共约 ¥${pkg.prices[state.size] + addonExtra} 起）`
            : `含 ${sizeMeta.short} 标准洗护工时 · 透明一口价`;
      }
      if (card) card.classList.toggle('is-selected', pkgId === state.packageId);
      if (bookingOpt) {
        bookingOpt.classList.toggle('is-active', pkgId === state.packageId);
        bookingOpt.setAttribute('aria-pressed', String(pkgId === state.packageId));
      }
      if (bookingOptPrice) bookingOptPrice.textContent = `¥${pkg.prices[state.size]}`;
    });

    // 3. Matrix table active column highlight
    $$('.matrix-table td[data-col-size]').forEach((td) => {
      td.classList.toggle('is-col-active', td.dataset.colSize === state.size);
    });

    // 4. Add-ons chips & booking checkboxes sync
    $$('[data-addon-btn]').forEach((btn) => {
      const id = btn.dataset.addonBtn;
      const checked = state.addons.has(id);
      btn.classList.toggle('is-active', checked);
      btn.setAttribute('aria-pressed', String(checked));
    });
    $$('[data-addon-check]').forEach((input) => {
      const id = input.dataset.addonCheck;
      const checked = state.addons.has(id);
      input.checked = checked;
      const label = input.closest('.check-clay');
      if (label) label.classList.toggle('is-checked', checked);
    });

    // 5. Booking form size pills / species / coat / pickup
    $$('[data-booking-size]').forEach((btn) => {
      const active = btn.dataset.bookingSize === state.size;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
    $$('[data-species]').forEach((btn) => {
      const active = btn.dataset.species === state.species;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
    $$('[data-coat]').forEach((btn) => {
      const active = btn.dataset.coat === state.coat;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
    $$('[data-pickup]').forEach((btn) => {
      const active = btn.dataset.pickup === state.pickup;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    // 6. Live Clay Receipt
    const calc = calculateTotals();
    const petName = ($('#petName')?.value || '').trim() || '待填写昵称';
    const petSpecies = state.species === 'cat' ? '猫咪' : '狗狗';

    const rcPetName = $('#rcPetName');
    const rcPetSpec = $('#rcPetSpec');
    const rcDateTime = $('#rcDateTime');
    const rcDuration = $('#rcDuration');
    const rcLines = $('#rcLines');
    const rcTotal = $('#rcTotal');

    if (rcPetName) rcPetName.textContent = `${petName}（${petSpecies}）`;
    if (rcPetSpec) rcPetSpec.textContent = `${sizeMeta.short} · ${calc.coatInfo.label}`;
    if (rcDateTime) rcDateTime.textContent = `${formatDateShort(state.dateIso)} ${state.slot}`;
    if (rcDuration) rcDuration.textContent = `约 ${calc.totalMinutes} 分钟`;

    if (rcLines) {
      const rows = [
        `<div class="receipt-line">
          <div class="receipt-line-name">${escapeHtml(calc.pkg.name)}<small>${escapeHtml(sizeMeta.label)}</small></div>
          <div class="receipt-line-price">¥${calc.basePrice}</div>
        </div>`,
      ];

      if (calc.coatInfo.price > 0) {
        rows.push(
          `<div class="receipt-line">
            <div class="receipt-line-name">毛发护理工时（${escapeHtml(calc.coatInfo.label)}）</div>
            <div class="receipt-line-price">+¥${calc.coatInfo.price}</div>
          </div>`
        );
      }

      calc.addonList.forEach((a) => {
        rows.push(
          `<div class="receipt-line">
            <div class="receipt-line-name">加购 · ${escapeHtml(a.name)}</div>
            <div class="receipt-line-price">+¥${a.price}</div>
          </div>`
        );
      });

      if (calc.pickupInfo.price > 0) {
        rows.push(
          `<div class="receipt-line">
            <div class="receipt-line-name">${escapeHtml(calc.pickupInfo.label)}</div>
            <div class="receipt-line-price">+¥${calc.pickupInfo.price}</div>
          </div>`
        );
      }

      rcLines.innerHTML = rows.join('');
    }

    if (rcTotal) rcTotal.textContent = `¥${calc.total}`;
  }

  function initPricing() {
    $$('.size-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.size = btn.dataset.size;
        renderPricingAndReceipt();
      });
    });

    $$('[data-addon-btn]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.addonBtn;
        if (state.addons.has(id)) {
          state.addons.delete(id);
        } else {
          state.addons.add(id);
        }
        renderPricingAndReceipt();
      });
    });

    $$('[data-select-pkg]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.packageId = btn.dataset.selectPkg;
        renderPricingAndReceipt();
        const bookingSec = $('#booking');
        if (bookingSec) {
          bookingSec.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        showToast(`已选中「${PACKAGES[state.packageId].name}」，请确认宠物与预约时间`);
      });
    });
  }

  /* ------------------------------------------------------------------------
     Gallery Filter, Before/After Slider, Lightbox
     ------------------------------------------------------------------------ */
  function initGallery() {
    const filterBtns = $$('[data-gallery-filter]');
    const cards = $$('[data-gallery-card]');

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.dataset.galleryFilter;
        filterBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });

        cards.forEach((card) => {
          const tags = (card.dataset.tags || '').split(/\s+/);
          const show = filter === 'all' || tags.includes(filter);
          card.hidden = !show;
        });
      });
    });

    // Before/After Slider (range + pointer/touch + keyboard)
    const stage = $('#compareStage');
    const range = $('#compareRange');
    if (stage && range) {
      const setSplit = (val) => {
        const clamped = Math.max(4, Math.min(96, Number(val)));
        stage.style.setProperty('--split', `${clamped}%`);
        range.value = String(clamped);
      };
      range.addEventListener('input', (e) => setSplit(e.target.value));
      setSplit(52);
    }

    // Lightbox modal
    const modal = $('#lightboxModal');
    const closeBtn = $('#lightboxClose');
    const bookBtn = $('#lightboxBookBtn');

    function openLightbox(itemId, triggerEl) {
      const item = GALLERY_ITEMS[itemId];
      if (!item || !modal) return;
      state.lastFocused = triggerEl || document.activeElement;

      $('#lightboxImg').src = item.img;
      $('#lightboxImg').alt = item.alt;
      $('#lightboxTag').textContent = item.tag;
      $('#lightboxTitle').textContent = item.name;
      $('#lightboxBreed').textContent = item.breed;
      $('#lightboxDesc').textContent = item.note;
      $('#lightboxDuration').textContent = item.duration;
      $('#lightboxTemp').textContent = item.temp;
      $('#lightboxFinish').textContent = item.finish;
      $('#lightboxPackage').textContent = PACKAGES[item.packageId].name;

      bookBtn.dataset.itemId = item.id;
      modal.hidden = false;
      document.body.style.overflow = 'hidden';
      closeBtn.focus();
    }

    function closeLightbox() {
      if (!modal || modal.hidden) return;
      modal.hidden = true;
      document.body.style.overflow = '';
      if (state.lastFocused && typeof state.lastFocused.focus === 'function') {
        state.lastFocused.focus();
      }
    }

    $$('[data-open-lightbox]').forEach((btn) => {
      btn.addEventListener('click', () => openLightbox(btn.dataset.openLightbox, btn));
    });

    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeLightbox();
      });
    }
    if (bookBtn) {
      bookBtn.addEventListener('click', () => {
        const item = GALLERY_ITEMS[bookBtn.dataset.itemId];
        if (item) {
          state.packageId = item.packageId;
          state.size = item.size;
          if (item.id === 'shorthair') state.species = 'cat';
          else state.species = 'dog';
          renderPricingAndReceipt();
          closeLightbox();
          $('#booking')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
          showToast(`已填入「${PACKAGES[item.packageId].name} · ${SIZE_INFO[item.size].short}」`);
        }
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (modal && !modal.hidden) closeLightbox();
      }
    });
  }

  /* ------------------------------------------------------------------------
     Reviews Filter
     ------------------------------------------------------------------------ */
  function initReviews() {
    const filterBtns = $$('[data-review-filter]');
    const cards = $$('[data-review-card]');
    const toggleBtn = $('#reviewsToggleBtn');
    let expanded = true;

    function applyReviews() {
      const activeFilter = filterBtns.find((b) => b.classList.contains('is-active'))?.dataset.reviewFilter || 'all';
      let visibleCount = 0;

      cards.forEach((card) => {
        const tags = (card.dataset.reviewTags || '').split(/\s+/);
        const match = activeFilter === 'all' || tags.includes(activeFilter);
        if (!match) {
          card.hidden = true;
        } else {
          visibleCount += 1;
          card.hidden = !expanded && visibleCount > 3;
        }
      });

      if (toggleBtn) {
        const totalMatch = cards.filter((card) => {
          const tags = (card.dataset.reviewTags || '').split(/\s+/);
          return activeFilter === 'all' || tags.includes(activeFilter);
        }).length;
        toggleBtn.hidden = totalMatch <= 3;
        toggleBtn.textContent = expanded ? '收起至精选 3 条评价' : `展开全部 ${totalMatch} 条宠主评价`;
      }
    }

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        filterBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });
        expanded = true;
        applyReviews();
      });
    });

    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        expanded = !expanded;
        applyReviews();
      });
    }

    applyReviews();
  }

  /* ------------------------------------------------------------------------
     Visual Date & Slot Pickers
     ------------------------------------------------------------------------ */
  const WEEKDAYS = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
  let dateOptions = [];

  function buildDateOptions() {
    const list = [];
    const base = new Date();
    let offset = 0;
    while (list.length < 7) {
      const d = new Date(base.getFullYear(), base.getMonth(), base.getDate() + offset);
      // Skip Monday (store rest day) if > today, or mark rest? Better show open days directly.
      if (d.getDay() !== 1) {
        const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
        list.push({
          iso,
          week: offset === 0 ? '今天' : offset === 1 ? '明天' : WEEKDAYS[d.getDay()],
          day: `${d.getMonth() + 1}/${d.getDate()}`,
          tag: d.getDay() === 0 || d.getDay() === 6 ? '余 2' : '充裕',
        });
      }
      offset += 1;
    }
    return list;
  }

  function formatDateShort(iso) {
    const found = dateOptions.find((d) => d.iso === iso);
    if (!found) return iso || '未选择';
    return `${found.day}（${found.week}）`;
  }

  const SLOTS = [
    { time: '09:30', status: '充裕', cls: '' },
    { time: '11:00', status: '余 1 位', cls: 'is-low' },
    { time: '13:30', status: '已约满', cls: 'is-full', disabled: true },
    { time: '15:00', status: '可约', cls: '' },
    { time: '16:30', status: '余 1 位', cls: 'is-low' },
    { time: '18:00', status: '充裕', cls: '' },
    { time: '19:00', status: '晚间静音', cls: '' },
  ];

  function initDateAndSlots() {
    dateOptions = buildDateOptions();
    if (!state.dateIso && dateOptions.length) {
      state.dateIso = dateOptions[0].iso;
    }

    const dateGrid = $('#dateGrid');
    const slotGrid = $('#slotGrid');

    if (dateGrid) {
      dateGrid.innerHTML = dateOptions
        .map(
          (d) => `<button type="button" class="date-chip${d.iso === state.dateIso ? ' is-active' : ''}" data-date-iso="${d.iso}" aria-pressed="${d.iso === state.dateIso}">
            <span class="date-chip-week">${d.week}</span>
            <span class="date-chip-day">${d.day}</span>
            <span class="date-chip-tag">${d.tag}</span>
          </button>`
        )
        .join('');

      $$('[data-date-iso]', dateGrid).forEach((btn) => {
        btn.addEventListener('click', () => {
          state.dateIso = btn.dataset.dateIso;
          $$('[data-date-iso]', dateGrid).forEach((b) => {
            const active = b === btn;
            b.classList.toggle('is-active', active);
            b.setAttribute('aria-pressed', String(active));
          });
          clearFieldError('errDate');
          renderPricingAndReceipt();
        });
      });
    }

    if (slotGrid) {
      slotGrid.innerHTML = SLOTS.map(
        (s) => `<button type="button" class="slot-chip ${s.cls}${s.time === state.slot ? ' is-active' : ''}" data-slot="${s.time}" ${s.disabled ? 'disabled aria-disabled="true"' : ''} aria-pressed="${s.time === state.slot}">
          <strong>${s.time}</strong>
          <span>${s.status}</span>
        </button>`
      ).join('');

      $$('[data-slot]:not(:disabled)', slotGrid).forEach((btn) => {
        btn.addEventListener('click', () => {
          state.slot = btn.dataset.slot;
          $$('[data-slot]', slotGrid).forEach((b) => {
            const active = b === btn;
            b.classList.toggle('is-active', active);
            b.setAttribute('aria-pressed', String(active));
          });
          clearFieldError('errSlot');
          renderPricingAndReceipt();
        });
      });
    }
  }

  /* ------------------------------------------------------------------------
     Form Validation, Submission, Confirmation & Saved Bookings (localStorage)
     ------------------------------------------------------------------------ */
  function setFieldError(id, msg, inputEl) {
    const el = document.getElementById(id);
    if (el) el.textContent = msg;
    if (inputEl) inputEl.classList.add('is-invalid');
  }

  function clearFieldError(id, inputEl) {
    const el = document.getElementById(id);
    if (el) el.textContent = '';
    if (inputEl) inputEl.classList.remove('is-invalid');
  }

  function updateSavedCountUI() {
    const bookings = loadBookings();
    const count = bookings.length;
    $$('.booking-count-badge').forEach((badge) => {
      badge.textContent = String(count);
      badge.dataset.count = String(count);
    });
    const banner = $('#savedBookingsBanner');
    const bannerText = $('#savedBannerText');
    if (banner && bannerText) {
      banner.hidden = count === 0;
      bannerText.textContent = `您当前有 ${count} 条已保存的洗护预约记录`;
    }
  }

  function renderSavedBookingsList() {
    const container = $('#savedBookingsList');
    if (!container) return;
    const bookings = loadBookings();
    if (!bookings.length) {
      container.innerHTML = `<div class="empty-bookings">还没有保存的预约记录。<br>提交预约后，凭证编号与护理明细会自动保存在本地浏览器中。</div>`;
      return;
    }

    container.innerHTML = bookings
      .map((b) => {
        const addonText = b.addons && b.addons.length ? b.addons.join('、') : '无额外加购';
        return `<article class="booking-item-card" data-booking-id="${escapeHtml(b.code)}">
          <div class="booking-item-head">
            <span class="booking-item-code">${escapeHtml(b.code)}</span>
            <span class="booking-status-pill">已确认</span>
          </div>
          <div class="booking-item-details">
            <div><strong>宝贝：</strong>${escapeHtml(b.petName)}（${escapeHtml(b.speciesLabel)} · ${escapeHtml(b.sizeLabel)} · ${escapeHtml(b.coatLabel)}）</div>
            <div><strong>服务：</strong>${escapeHtml(b.packageName)} ｜ <strong>加购：</strong>${escapeHtml(addonText)}</div>
            <div><strong>时间：</strong>${escapeHtml(b.dateLabel)} ${escapeHtml(b.slot)} ｜ <strong>方式：</strong>${escapeHtml(b.pickupLabel)}</div>
            <div><strong>预估总价：</strong>¥${escapeHtml(b.total)} ｜ <strong>宠主：</strong>${escapeHtml(b.ownerName)}（${escapeHtml(b.phone)}）</div>
          </div>
          <div class="booking-item-actions">
            <button type="button" class="btn btn-secondary btn-sm" data-copy-code="${escapeHtml(b.code)}">复制编号</button>
            <button type="button" class="btn btn-ghost-danger" data-cancel-booking="${escapeHtml(b.code)}" data-confirm="0">取消预约</button>
          </div>
        </article>`;
      })
      .join('');

    $$('[data-copy-code]', container).forEach((btn) => {
      btn.addEventListener('click', () => {
        copyText(btn.dataset.copyCode, `已复制预约编号 ${btn.dataset.copyCode}`);
      });
    });

    $$('[data-cancel-booking]', container).forEach((btn) => {
      btn.addEventListener('click', () => {
        if (btn.dataset.confirm !== '1') {
          btn.dataset.confirm = '1';
          btn.textContent = '确认取消？';
          setTimeout(() => {
            if (btn.isConnected && btn.dataset.confirm === '1') {
              btn.dataset.confirm = '0';
              btn.textContent = '取消预约';
            }
          }, 3500);
          return;
        }
        const code = btn.dataset.cancelBooking;
        const next = loadBookings().filter((item) => item.code !== code);
        saveBookings(next);
        updateSavedCountUI();
        renderSavedBookingsList();
        showToast(`已取消预约 ${code}`);
      });
    });
  }

  function initBookingForm() {
    const form = $('#bookingForm');
    const petNameInput = $('#petName');
    const ownerNameInput = $('#ownerName');
    const ownerPhoneInput = $('#ownerPhone');
    const receiptAlert = $('#receiptAlert');
    const confirmModal = $('#confirmModal');
    const savedModal = $('#savedBookingsModal');

    // Sync interactive controls
    $$('[data-species]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.species = btn.dataset.species;
        if (state.species === 'cat' && state.size === 'XL') state.size = 'M';
        renderPricingAndReceipt();
      });
    });

    $$('[data-booking-size]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.size = btn.dataset.bookingSize;
        renderPricingAndReceipt();
      });
    });

    $$('[data-coat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.coat = btn.dataset.coat;
        renderPricingAndReceipt();
      });
    });

    $$('[data-pickup]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.pickup = btn.dataset.pickup;
        renderPricingAndReceipt();
      });
    });

    $$('[data-booking-pkg]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.packageId = btn.dataset.bookingPkg;
        renderPricingAndReceipt();
      });
    });

    $$('[data-addon-check]').forEach((input) => {
      input.addEventListener('change', () => {
        const id = input.dataset.addonCheck;
        if (input.checked) state.addons.add(id);
        else state.addons.delete(id);
        renderPricingAndReceipt();
      });
    });

    $$('[data-temperament]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.temperament;
        const active = btn.classList.toggle('is-active');
        btn.setAttribute('aria-pressed', String(active));
        if (active) state.temperament.add(key);
        else state.temperament.delete(key);
      });
    });

    if (petNameInput) {
      petNameInput.addEventListener('input', () => {
        clearFieldError('errPetName', petNameInput);
        renderPricingAndReceipt();
      });
    }
    if (ownerNameInput) {
      ownerNameInput.addEventListener('input', () => clearFieldError('errOwnerName', ownerNameInput));
    }
    if (ownerPhoneInput) {
      ownerPhoneInput.addEventListener('input', () => clearFieldError('errOwnerPhone', ownerPhoneInput));
    }

    // Submit handler
    const submitBooking = () => {
      let firstInvalid = null;
      const petName = (petNameInput?.value || '').trim();
      const ownerName = (ownerNameInput?.value || '').trim();
      const phone = (ownerPhoneInput?.value || '').trim().replace(/\s+/g, '');
      const note = ($('#bookingNote')?.value || '').trim();

      if (!petName) {
        setFieldError('errPetName', '请填写毛孩子的昵称', petNameInput);
        firstInvalid = firstInvalid || petNameInput;
      } else {
        clearFieldError('errPetName', petNameInput);
      }

      if (!state.dateIso) {
        setFieldError('errDate', '请选择预约日期');
        firstInvalid = firstInvalid || $('#dateGrid');
      } else {
        clearFieldError('errDate');
      }

      if (!state.slot) {
        setFieldError('errSlot', '请选择可用时段');
        firstInvalid = firstInvalid || $('#slotGrid');
      } else {
        clearFieldError('errSlot');
      }

      if (!ownerName) {
        setFieldError('errOwnerName', '请填写您的称呼或姓名', ownerNameInput);
        firstInvalid = firstInvalid || ownerNameInput;
      } else {
        clearFieldError('errOwnerName', ownerNameInput);
      }

      if (!/^1[3-9]\d{9}$/.test(phone)) {
        setFieldError('errOwnerPhone', '请输入有效的 11 位手机号码', ownerPhoneInput);
        firstInvalid = firstInvalid || ownerPhoneInput;
      } else {
        clearFieldError('errOwnerPhone', ownerPhoneInput);
      }

      if (firstInvalid) {
        if (receiptAlert) {
          receiptAlert.hidden = false;
          receiptAlert.textContent = '还有必填信息未完善，请检查左侧红色提示项。';
        }
        firstInvalid.scrollIntoView({ behavior: 'smooth', block: 'center' });
        if (typeof firstInvalid.focus === 'function') firstInvalid.focus();
        return;
      }

      if (receiptAlert) receiptAlert.hidden = true;

      const calc = calculateTotals();
      const code = generateBookingCode();
      const booking = {
        code,
        createdAt: new Date().toISOString(),
        petName,
        species: state.species,
        speciesLabel: state.species === 'cat' ? '猫咪' : '狗狗',
        size: state.size,
        sizeLabel: SIZE_INFO[state.size].label,
        coatLabel: calc.coatInfo.label,
        temperament: Array.from(state.temperament),
        packageName: calc.pkg.name,
        addons: calc.addonList.map((a) => a.name),
        pickupLabel: calc.pickupInfo.label,
        dateIso: state.dateIso,
        dateLabel: formatDateShort(state.dateIso),
        slot: state.slot,
        total: calc.total,
        durationMinutes: calc.totalMinutes,
        ownerName,
        phone,
        note,
      };

      const existing = loadBookings();
      existing.unshift(booking);
      saveBookings(existing);
      updateSavedCountUI();

      // Open confirmation modal
      openConfirmModal(booking);

      // Clear text inputs lightly while keeping chosen package/date convenient
      if (petNameInput) petNameInput.value = '';
      if ($('#bookingNote')) $('#bookingNote').value = '';
      renderPricingAndReceipt();
    };

    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        submitBooking();
      });
    }

    const receiptSubmitBtn = $('#receiptSubmitBtn');
    if (receiptSubmitBtn) {
      receiptSubmitBtn.addEventListener('click', submitBooking);
    }

    // Confirmation modal
    function openConfirmModal(b) {
      if (!confirmModal) return;
      $('#confirmCodeVal').textContent = b.code;
      $('#confirmSummaryList').innerHTML = `
        <div class="confirm-summary-row"><span>预约宝贝</span><span>${escapeHtml(b.petName)}（${escapeHtml(b.speciesLabel)} · ${escapeHtml(b.sizeLabel)}）</span></div>
        <div class="confirm-summary-row"><span>洗护套餐</span><span>${escapeHtml(b.packageName)}（${escapeHtml(b.coatLabel)}）</span></div>
        <div class="confirm-summary-row"><span>可选加购</span><span>${b.addons.length ? escapeHtml(b.addons.join('、')) : '无'}</span></div>
        <div class="confirm-summary-row"><span>到店时间</span><span>${escapeHtml(b.dateLabel)} ${escapeHtml(b.slot)}</span></div>
        <div class="confirm-summary-row"><span>接送方式</span><span>${escapeHtml(b.pickupLabel)}</span></div>
        <div class="confirm-summary-row"><span>联系人</span><span>${escapeHtml(b.ownerName)}（${escapeHtml(b.phone)}）</span></div>
        <div class="confirm-summary-row"><span>预估总价</span><span style="color:#CA6026">¥${escapeHtml(b.total)}（约 ${escapeHtml(b.durationMinutes)} 分钟）</span></div>
      `;

      const copyBtn = $('#confirmCopyBtn');
      copyBtn.onclick = () => {
        const text = `【奶盖爪爪预约凭证】编号：${b.code}\n宝贝：${b.petName}（${b.speciesLabel}·${b.sizeLabel}）\n服务：${b.packageName}\n时间：${b.dateLabel} ${b.slot}\n预估总价：¥${b.total}`;
        copyText(text, '预约凭证已复制，到店出示即可');
      };

      confirmModal.hidden = false;
      document.body.style.overflow = 'hidden';
      $('#confirmCloseBtn')?.focus();
    }

    function closeConfirmModal() {
      if (!confirmModal || confirmModal.hidden) return;
      confirmModal.hidden = true;
      document.body.style.overflow = '';
    }

    $('#confirmCloseBtn')?.addEventListener('click', closeConfirmModal);
    $('#confirmViewBookingsBtn')?.addEventListener('click', () => {
      closeConfirmModal();
      openSavedModal();
    });
    confirmModal?.addEventListener('click', (e) => {
      if (e.target === confirmModal) closeConfirmModal();
    });

    // Saved Bookings modal
    function openSavedModal() {
      if (!savedModal) return;
      renderSavedBookingsList();
      savedModal.hidden = false;
      document.body.style.overflow = 'hidden';
      $('#savedCloseBtn')?.focus();
    }

    function closeSavedModal() {
      if (!savedModal || savedModal.hidden) return;
      savedModal.hidden = true;
      document.body.style.overflow = '';
    }

    $$('[data-open-saved-bookings]').forEach((btn) => {
      btn.addEventListener('click', openSavedModal);
    });
    $('#savedCloseBtn')?.addEventListener('click', closeSavedModal);
    savedModal?.addEventListener('click', (e) => {
      if (e.target === savedModal) closeSavedModal();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (confirmModal && !confirmModal.hidden) closeConfirmModal();
        if (savedModal && !savedModal.hidden) closeSavedModal();
      }
    });
  }

  /* ------------------------------------------------------------------------
     Init
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    initHeader();
    initDateAndSlots();
    initPricing();
    initGallery();
    initReviews();
    initBookingForm();
    renderPricingAndReceipt();
    updateSavedCountUI();
  });
})();
