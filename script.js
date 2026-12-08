/* ==========================================================================
   雙北寵物運動公園｜全站共用原生腳本 (script.js)
   技術護欄：純原生 ES6+ Vanilla JS、DOM 防呆檢查、跨頁零報錯
   ========================================================================== */

(() => {
  'use strict';

  const REPORT_STORAGE_KEY = 'taipei_pet_parks_reports_v1';
  const TWENTY_FOUR_HOURS_MS = 24 * 60 * 60 * 1000;
  const REPORT_FIELDS = ['weather', 'grass', 'lighting', 'crowd', 'openStatus'];

  const FIELD_LABELS = {
    weather: '天氣',
    grass: '草地',
    lighting: '照明',
    crowd: '狗口',
    openStatus: '園區'
  };

  const FIELD_ICONS = {
    晴朗: '☀️',
    多雲涼爽: '⛅',
    雨天: '🌧️',
    草地乾燥: '🌿',
    草地微濕: '💧',
    泥濘積水: '⚠️',
    有亮燈: '💡',
    部分路燈: '🔅',
    昏暗無燈: '🌑',
    狗口少: '🐕',
    狗口適中: '🐕‍🦺',
    現場擁擠: '🐾',
    正常開放: '✅',
    部分維護: '🚧',
    暫停開放: '⛔'
  };

  /* 雙北 6 座安全圍欄寵物運動公園結構化資料 */
  const PARKS_DATA = [
    {
      id: 'yingfeng',
      district: '台北市松山區',
      name: '迎風狗運動公園',
      address: '台北市松山區莊敬里基隆河迎風河濱公園（近塔悠路基 6 號水門）',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=%E8%BF%8E%E9%A2%A8%E7%8B%97%E9%81%8B%E5%8B%95%E5%85%AC%E5%9C%92+%E5%81%9C%E8%BB%8A%E5%A0%B4',
      zoned: true,
      water: true,
      parking: true,
      lighting: true,
      zoningText: '有嚴格大小犬分區（雙層圍欄完整）',
      waterText: '有沖洗水源（園區旁低矮洗腳台）',
      parkingText: '基 6 號疏散門駛入，附設迎風河濱計次停車場',
      image: './img/placeholder.svg',
      targetImage: './img/park-yingfeng.jpg',
      alt: '迎風狗運動公園基隆河畔草坪與雙層安全圍欄實景示意圖'
    },
    {
      id: 'huashan',
      district: '台北市中正區',
      name: '華山公園狗活動區',
      address: '台北市中正區市民大道二段與林森北路口（華山公園內）',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=%E8%8F%AF%E5%B1%B1%E5%85%AC%E5%9C%92%E7%8B%97%E6%B4%BB%E5%8B%95%E5%8D%80',
      zoned: true,
      water: true,
      parking: false,
      lighting: true,
      zoningText: '有嚴格大小犬分區（市區獨立雙區圍籬）',
      waterText: '有沖洗水源（入口旁飲水與沖洗龍頭）',
      parkingText: '無專屬平面停車場，建議搭乘捷運至善導寺站或停市民大道地下停車場',
      image: './img/placeholder.svg',
      targetImage: './img/park-huashan.jpg',
      alt: '華山公園狗活動區大小型犬分區圍欄草地示意圖'
    },
    {
      id: 'wanxing',
      district: '台北市文山區',
      name: '萬興狗活動區',
      address: '台北市文山區秀明路二段道南河濱公園（近萬壽橋與政大水門）',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=%E8%90%AC%E8%88%88%E7%8B%97%E6%B4%BB%E5%8B%95%E5%8D%80+%E9%81%93%E5%8D%97%E6%B2%B3%E6%BF%B1',
      zoned: false,
      water: false,
      parking: true,
      lighting: true,
      zoningText: '全犬種共享單區（具完整雙層安全門）',
      waterText: '園區內無專屬洗腳台（請自備飲用水）',
      parkingText: '近道南右岸河濱停車場與萬壽橋下停車格',
      image: './img/placeholder.svg',
      targetImage: './img/park-wanxing.jpg',
      alt: '萬興狗活動區道南河濱綠地與山景圍欄示意圖'
    },
    {
      id: 'emerald',
      district: '新北市永和區',
      name: '永和綠寶石寵物公園',
      address: '新北市永和區環河西路一段（中正橫移門內綠寶石河濱公園）',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=%E6%B0%B8%E5%92%8C%E7%B6%A0%E5%AF%B6%E7%9F%B3%E5%AF%B5%E7%89%A9%E5%85%AC%E5%9C%92+%E5%81%9C%E8%BB%8A%E5%A0%B4',
      zoned: true,
      water: true,
      parking: true,
      lighting: true,
      zoningText: '有嚴格大小犬分區（雙層緩衝門完整）',
      waterText: '有沖洗水源（戶外低矮洗腳水龍頭）',
      parkingText: '由中正橫移門進入，緊鄰綠寶石河濱平面停車場',
      image: './img/placeholder.svg',
      targetImage: './img/park-emerald.jpg',
      alt: '永和綠寶石寵物公園翠綠草皮與沖洗水源區示意圖'
    },
    {
      id: 'no4',
      district: '新北市中和區',
      name: '中和四號公園遛狗區',
      address: '新北市中和區中安街 85 號旁（八二三紀念公園內林蔭圍欄區）',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=%E4%B8%AD%E5%92%8C%E5%9B%9B%E8%99%9F%E5%85%AC%E5%9C%92+%E9%81%9B%E7%8B%97%E5%8D%80',
      zoned: false,
      water: false,
      parking: false,
      lighting: true,
      zoningText: '全犬種共享林蔭單區（雙層安全門完整）',
      waterText: '圍欄內無水源（可至鄰近公園公廁取水）',
      parkingText: '捷運永安市場站步行 4 分鐘；鄰近台灣圖書館地下收費停車場',
      image: './img/placeholder.svg',
      targetImage: './img/park-no4.jpg',
      alt: '中和四號公園遛狗區樹蔭草坪與夜間照明燈桿示意圖'
    },
    {
      id: 'qinqing',
      district: '新北市新店區',
      name: '新店親情寵物公園',
      address: '新北市新店區環河路親情河濱公園內（近碧潭水門）',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=%E6%96%B0%E5%BA%97%E8%A6%AA%E6%83%85%E5%AF%B5%E7%89%A9%E5%85%AC%E5%9C%92+%E5%81%9C%E8%BB%8A%E5%A0%B4',
      zoned: true,
      water: true,
      parking: true,
      lighting: true,
      zoningText: '有嚴格大小犬分區（開闊平坦草坪）',
      waterText: '有沖洗水源（園區入口低矮沖洗台）',
      parkingText: '親情河濱水門進入後即有寬敞平面停車場',
      image: './img/placeholder.svg',
      targetImage: './img/park-qinqing.jpg',
      alt: '新店親情寵物公園河濱平坦草坪與停車空間示意圖'
    }
  ];

  /* ========================================================================
     模組一：全站共用｜手機版導覽列漢堡選單開合控制器
     ======================================================================== */
  function initNavbar() {
    const toggleBtn = document.querySelector('.navbar__toggle');
    const navMenu = document.querySelector('.navbar__menu');

    if (!toggleBtn || !navMenu) {
      return;
    }

    const closeMenu = (restoreFocus = false) => {
      navMenu.classList.remove('is-open');
      toggleBtn.classList.remove('is-open');
      toggleBtn.setAttribute('aria-expanded', 'false');
      toggleBtn.setAttribute('aria-label', '開啟主選單');
      if (restoreFocus) {
        toggleBtn.focus();
      }
    };

    const openMenu = () => {
      navMenu.classList.add('is-open');
      toggleBtn.classList.add('is-open');
      toggleBtn.setAttribute('aria-expanded', 'true');
      toggleBtn.setAttribute('aria-label', '關閉主選單');
    };

    toggleBtn.addEventListener('click', () => {
      const isExpanded = toggleBtn.getAttribute('aria-expanded') === 'true';
      if (isExpanded) {
        closeMenu(false);
      } else {
        openMenu();
      }
    });

    navMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        if (window.innerWidth < 768) {
          closeMenu(false);
        }
      });
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && navMenu.classList.contains('is-open')) {
        closeMenu(true);
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth >= 768 && navMenu.classList.contains('is-open')) {
        closeMenu(false);
      }
    });
  }

  /* ========================================================================
     模組二 & 三：首頁公園篩選引擎與 localStorage 24 小時過期即時回報
     ======================================================================== */
  function createSeedReports(now) {
    const hoursAgo = (h) => now - h * 60 * 60 * 1000;
    return {
      yingfeng: {
        weather: { value: '晴朗', tone: 'ok', updatedAt: hoursAgo(1) },
        grass: { value: '草地乾燥', tone: 'ok', updatedAt: hoursAgo(2) },
        lighting: { value: '有亮燈', tone: 'ok', updatedAt: hoursAgo(2) },
        crowd: { value: '狗口適中', tone: 'warn', updatedAt: hoursAgo(1) },
        openStatus: { value: '正常開放', tone: 'ok', updatedAt: hoursAgo(2) }
      },
      huashan: {
        weather: { value: '多雲涼爽', tone: 'warn', updatedAt: hoursAgo(2) },
        grass: { value: '草地乾燥', tone: 'ok', updatedAt: hoursAgo(3) },
        lighting: { value: '有亮燈', tone: 'ok', updatedAt: hoursAgo(3) },
        crowd: { value: '狗口少', tone: 'ok', updatedAt: hoursAgo(2) },
        openStatus: { value: '正常開放', tone: 'ok', updatedAt: hoursAgo(3) }
      },
      wanxing: {
        weather: { value: '多雲涼爽', tone: 'warn', updatedAt: hoursAgo(3) },
        grass: { value: '草地微濕', tone: 'warn', updatedAt: hoursAgo(4) },
        lighting: { value: '部分路燈', tone: 'warn', updatedAt: hoursAgo(4) },
        crowd: { value: '狗口少', tone: 'ok', updatedAt: hoursAgo(3) },
        openStatus: { value: '正常開放', tone: 'ok', updatedAt: hoursAgo(4) }
      },
      emerald: {
        weather: { value: '晴朗', tone: 'ok', updatedAt: hoursAgo(2) },
        grass: { value: '草地乾燥', tone: 'ok', updatedAt: hoursAgo(2) },
        lighting: { value: '有亮燈', tone: 'ok', updatedAt: hoursAgo(2) },
        crowd: { value: '現場擁擠', tone: 'alert', updatedAt: hoursAgo(1) },
        openStatus: { value: '正常開放', tone: 'ok', updatedAt: hoursAgo(2) }
      },
      no4: {
        weather: { value: '多雲涼爽', tone: 'warn', updatedAt: hoursAgo(3) },
        grass: { value: '草地微濕', tone: 'warn', updatedAt: hoursAgo(3) },
        lighting: { value: '有亮燈', tone: 'ok', updatedAt: hoursAgo(3) },
        crowd: { value: '狗口適中', tone: 'warn', updatedAt: hoursAgo(3) },
        openStatus: { value: '正常開放', tone: 'ok', updatedAt: hoursAgo(3) }
      },
      qinqing: {
        weather: { value: '晴朗', tone: 'ok', updatedAt: hoursAgo(2) },
        grass: { value: '草地乾燥', tone: 'ok', updatedAt: hoursAgo(2) },
        lighting: { value: '有亮燈', tone: 'ok', updatedAt: hoursAgo(2) },
        crowd: { value: '狗口少', tone: 'ok', updatedAt: hoursAgo(2) },
        openStatus: { value: '正常開放', tone: 'ok', updatedAt: hoursAgo(2) }
      }
    };
  }

  function loadAndPurgeReports() {
    const now = Date.now();
    let store = null;

    try {
      const raw = window.localStorage.getItem(REPORT_STORAGE_KEY);
      if (raw === null) {
        store = createSeedReports(now);
        window.localStorage.setItem(REPORT_STORAGE_KEY, JSON.stringify(store));
      } else {
        store = JSON.parse(raw);
      }
    } catch (_err) {
      return createSeedReports(now);
    }

    if (!store || typeof store !== 'object') {
      return {};
    }

    let didMutate = false;
    const cleaned = {};

    Object.keys(store).forEach((parkId) => {
      const parkReport = store[parkId];
      if (!parkReport || typeof parkReport !== 'object') {
        didMutate = true;
        return;
      }

      const validFields = {};
      REPORT_FIELDS.forEach((field) => {
        const entry = parkReport[field];
        if (
          entry &&
          typeof entry.value === 'string' &&
          typeof entry.updatedAt === 'number' &&
          now - entry.updatedAt < TWENTY_FOUR_HOURS_MS
        ) {
          validFields[field] = entry;
        } else if (entry !== undefined) {
          didMutate = true;
        }
      });

      if (Object.keys(validFields).length > 0) {
        cleaned[parkId] = validFields;
      } else {
        didMutate = true;
      }
    });

    if (didMutate) {
      try {
        window.localStorage.setItem(REPORT_STORAGE_KEY, JSON.stringify(cleaned));
      } catch (_err) {
        // 忽略無痕模式或配額限制寫入錯誤
      }
    }

    return cleaned;
  }

  function formatRelativeTime(timestamp) {
    if (!timestamp) {
      return '尚無近 24 小時回報';
    }
    const diffMs = Math.max(0, Date.now() - timestamp);
    const diffMin = Math.floor(diffMs / 60000);
    if (diffMin < 1) {
      return '剛剛更新';
    }
    if (diffMin < 60) {
      return `${diffMin} 分鐘前更新`;
    }
    const diffHour = Math.floor(diffMin / 60);
    return `約 ${diffHour} 小時前更新`;
  }

  function getLatestTimestamp(parkReport) {
    if (!parkReport) {
      return null;
    }
    let latest = 0;
    REPORT_FIELDS.forEach((field) => {
      if (parkReport[field] && parkReport[field].updatedAt > latest) {
        latest = parkReport[field].updatedAt;
      }
    });
    return latest > 0 ? latest : null;
  }

  function createStatusPill(fieldKey, entry) {
    const span = document.createElement('span');
    if (!entry) {
      span.className = 'status-pill status-pill--neutral';
      span.textContent = `${FIELD_LABELS[fieldKey]}：待現場回報`;
      return span;
    }

    const tone = entry.tone === 'ok' || entry.tone === 'warn' || entry.tone === 'alert'
      ? entry.tone
      : 'neutral';
    const icon = FIELD_ICONS[entry.value] || '📌';
    span.className = `status-pill status-pill--${tone}`;
    span.textContent = `${icon} ${entry.value}`;
    return span;
  }

  function buildParkCard(park, parkReport, onOpenModal) {
    const article = document.createElement('article');
    article.className = 'park-card';

    /* 1. 頂部標題與行政區定位 */
    const header = document.createElement('div');
    header.className = 'park-card__header';

    const topRow = document.createElement('div');
    topRow.className = 'park-card__top-row';

    const districtBadge = document.createElement('span');
    districtBadge.className = 'park-card__district';
    districtBadge.textContent = park.district;

    const latestTs = getLatestTimestamp(parkReport);
    const updatedEl = document.createElement(latestTs ? 'time' : 'span');
    updatedEl.className = 'park-card__updated';
    if (latestTs) {
      updatedEl.setAttribute('datetime', new Date(latestTs).toISOString());
    }
    updatedEl.textContent = formatRelativeTime(latestTs);

    topRow.append(districtBadge, updatedEl);

    const title = document.createElement('h3');
    title.className = 'park-card__title';
    title.textContent = park.name;

    const address = document.createElement('p');
    address.className = 'park-card__address';
    address.textContent = park.address;

    header.append(topRow, title, address);

    /* 2. 獨立圖示即時狀態標籤列 */
    const statuses = document.createElement('div');
    statuses.className = 'park-card__statuses';
    statuses.setAttribute('aria-label', `${park.name}即時現場狀態`);
    REPORT_FIELDS.forEach((fieldKey) => {
      statuses.appendChild(createStatusPill(fieldKey, parkReport ? parkReport[fieldKey] : null));
    });

    /* 3. 設施與停車摘要 */
    const meta = document.createElement('div');
    meta.className = 'park-card__meta';

    const metaRows = [
      ['分區', park.zoningText],
      ['水源', park.waterText],
      ['停車', park.parkingText]
    ];

    metaRows.forEach(([label, value]) => {
      const row = document.createElement('div');
      row.className = 'park-card__meta-item';

      const labelSpan = document.createElement('span');
      labelSpan.className = 'park-card__meta-label';
      labelSpan.textContent = `${label}｜`;

      const valueSpan = document.createElement('span');
      valueSpan.textContent = value;

      row.append(labelSpan, valueSpan);
      meta.appendChild(row);
    });

    /* 4. 場地實景照片（先資訊、後圖片） */
    const media = document.createElement('div');
    media.className = 'park-card__media';

    const img = document.createElement('img');
    img.src = park.image;
    img.setAttribute('data-target-src', park.targetImage);
    img.alt = park.alt;
    img.loading = 'lazy';
    media.appendChild(img);

    /* 5. 底部雙行動按鈕列 */
    const actions = document.createElement('div');
    actions.className = 'park-card__actions';

    const navLink = document.createElement('a');
    navLink.href = park.mapsUrl;
    navLink.target = '_blank';
    navLink.rel = 'noopener noreferrer';
    navLink.className = 'btn-pill btn-pill--accent';
    navLink.textContent = '一鍵開啟 Google Maps 導航';

    const reportBtn = document.createElement('button');
    reportBtn.type = 'button';
    reportBtn.className = 'btn-pill btn-pill--outline-primary';
    reportBtn.textContent = '我要回報現場';
    reportBtn.addEventListener('click', () => onOpenModal(park, reportBtn));

    actions.append(navLink, reportBtn);

    article.append(header, statuses, meta, media, actions);
    return article;
  }

  function initParkBoard() {
    const parkGrid = document.getElementById('park-grid');
    const districtSelect = document.getElementById('district-filter');
    const filterChips = Array.from(document.querySelectorAll('.filter-chip'));
    const filterStatus = document.getElementById('filter-status');
    const filterReset = document.getElementById('filter-reset');
    const emptyState = document.getElementById('empty-state');
    const emptyResetBtn = document.getElementById('empty-reset-btn');

    const modal = document.getElementById('report-modal');
    const modalTitle = document.getElementById('report-modal-title');
    const reportForm = document.getElementById('report-form');
    const reportParkIdInput = document.getElementById('report-park-id');
    const modalParkNameInput = document.getElementById('modal-park-name');
    const modalReportTypeSelect = document.getElementById('modal-report-type');
    const modalReportDetailInput = document.getElementById('modal-report-detail');
    const homeToast = document.getElementById('home-report-toast');
    const homeToastCloseBtn = document.getElementById('home-toast-close');

    if (!parkGrid || !districtSelect || !filterStatus) {
      return;
    }

    let toastTimerId = null;

    const hideCenterToast = () => {
      if (!homeToast) {
        return;
      }
      homeToast.hidden = true;
      if (toastTimerId) {
        window.clearTimeout(toastTimerId);
        toastTimerId = null;
      }
    };

    const showCenterToast = () => {
      if (!homeToast) {
        return;
      }
      if (toastTimerId) {
        window.clearTimeout(toastTimerId);
      }
      homeToast.hidden = false;
      if (homeToastCloseBtn && typeof homeToastCloseBtn.focus === 'function') {
        homeToastCloseBtn.focus();
      }
      toastTimerId = window.setTimeout(hideCenterToast, 4500);
    };

    if (homeToastCloseBtn) {
      homeToastCloseBtn.addEventListener('click', hideCenterToast);
    }

    if (homeToast) {
      homeToast.addEventListener('click', (event) => {
        if (event.target === homeToast) {
          hideCenterToast();
        }
      });
    }

    const activeFilters = {
      district: 'all',
      zoned: false,
      water: false,
      parking: false,
      lighting: false
    };

    let lastFocusedTrigger = null;

    const renderParks = () => {
      const reportsStore = loadAndPurgeReports();
      const filtered = PARKS_DATA.filter((park) => {
        if (activeFilters.district !== 'all' && park.district !== activeFilters.district) {
          return false;
        }
        if (activeFilters.zoned && !park.zoned) {
          return false;
        }
        if (activeFilters.water && !park.water) {
          return false;
        }
        if (activeFilters.parking && !park.parking) {
          return false;
        }
        if (activeFilters.lighting && !park.lighting) {
          return false;
        }
        return true;
      });

      parkGrid.textContent = '';
      filterStatus.textContent = `目前顯示 ${filtered.length} / ${PARKS_DATA.length} 座公園`;

      if (filtered.length === 0) {
        if (emptyState) {
          emptyState.hidden = false;
        }
        return;
      }

      if (emptyState) {
        emptyState.hidden = true;
      }

      const fragment = document.createDocumentFragment();
      filtered.forEach((park) => {
        fragment.appendChild(buildParkCard(park, reportsStore[park.id], openReportModal));
      });
      parkGrid.appendChild(fragment);
    };

    const resetAllFilters = () => {
      activeFilters.district = 'all';
      activeFilters.zoned = false;
      activeFilters.water = false;
      activeFilters.parking = false;
      activeFilters.lighting = false;

      districtSelect.value = 'all';
      filterChips.forEach((chip) => {
        chip.classList.remove('is-active');
        chip.setAttribute('aria-pressed', 'false');
      });

      renderParks();
    };

    const closeReportModal = (restoreFocus = true) => {
      if (!modal) {
        return;
      }
      modal.hidden = true;
      document.body.style.overflow = '';
      if (
        restoreFocus &&
        lastFocusedTrigger &&
        document.body.contains(lastFocusedTrigger) &&
        typeof lastFocusedTrigger.focus === 'function'
      ) {
        lastFocusedTrigger.focus();
      }
    };

    function openReportModal(park, triggerBtn) {
      if (!modal || !reportForm || !reportParkIdInput || !modalTitle) {
        return;
      }
      lastFocusedTrigger = triggerBtn || null;
      reportParkIdInput.value = park.id;
      modalTitle.textContent = `回報現場：${park.name}`;

      if (modalParkNameInput) {
        modalParkNameInput.value = park.name;
      }
      if (modalReportTypeSelect) {
        modalReportTypeSelect.value = '';
      }
      if (modalReportDetailInput) {
        modalReportDetailInput.value = '';
      }
      clearFormErrors([
        { input: modalParkNameInput, errorId: 'error-modal-park-name' }
      ]);

      const currentReports = loadAndPurgeReports()[park.id] || {};
      reportForm.querySelectorAll('.report-fieldset').forEach((fieldset) => {
        const fieldName = fieldset.dataset.field;
        const currentEntry = currentReports[fieldName];
        fieldset.querySelectorAll('.option-chip').forEach((btn) => {
          const isMatch = Boolean(currentEntry && btn.dataset.value === currentEntry.value);
          btn.classList.toggle('is-selected', isMatch);
          btn.setAttribute('aria-pressed', isMatch ? 'true' : 'false');
        });
      });

      modal.hidden = false;
      document.body.style.overflow = 'hidden';
      const closeBtn = modal.querySelector('.report-modal__close');
      if (closeBtn) {
        closeBtn.focus();
      }
    }

    districtSelect.addEventListener('change', (event) => {
      activeFilters.district = event.target.value;
      renderParks();
    });

    if (filterChips.length > 0) {
      filterChips.forEach((chip) => {
        chip.addEventListener('click', () => {
          const key = chip.dataset.filter;
          if (!key || !(key in activeFilters)) {
            return;
          }
          activeFilters[key] = !activeFilters[key];
          chip.classList.toggle('is-active', activeFilters[key]);
          chip.setAttribute('aria-pressed', activeFilters[key] ? 'true' : 'false');
          renderParks();
        });
      });
    }

    if (filterReset) {
      filterReset.addEventListener('click', resetAllFilters);
    }

    if (emptyResetBtn) {
      emptyResetBtn.addEventListener('click', resetAllFilters);
    }

    if (modal && reportForm) {
      modal.querySelectorAll('[data-modal-close]').forEach((el) => {
        el.addEventListener('click', closeReportModal);
      });

      document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
          if (!modal.hidden) {
            closeReportModal();
          }
          if (homeToast && !homeToast.hidden) {
            hideCenterToast();
          }
        }
      });

      reportForm.querySelectorAll('.report-fieldset').forEach((fieldset) => {
        const chips = Array.from(fieldset.querySelectorAll('.option-chip'));
        chips.forEach((chip) => {
          chip.addEventListener('click', () => {
            const wasSelected = chip.getAttribute('aria-pressed') === 'true';
            chips.forEach((item) => {
              item.classList.remove('is-selected');
              item.setAttribute('aria-pressed', 'false');
            });
            if (!wasSelected) {
              chip.classList.add('is-selected');
              chip.setAttribute('aria-pressed', 'true');
            }
          });
        });
      });

      reportForm.addEventListener('submit', (event) => {
        event.preventDefault();

        const isValid = validateFormRules([
          {
            input: modalParkNameInput,
            errorId: 'error-modal-park-name',
            requiredMessage: '請填寫公園名稱。'
          }
        ]);

        if (!isValid) {
          return;
        }

        const parkId = reportParkIdInput ? reportParkIdInput.value : '';
        if (parkId) {
          const reportsStore = loadAndPurgeReports();
          const parkEntry = reportsStore[parkId] ? { ...reportsStore[parkId] } : {};
          const now = Date.now();
          let hasChipSelection = false;

          reportForm.querySelectorAll('.report-fieldset').forEach((fieldset) => {
            const fieldName = fieldset.dataset.field;
            const selected = fieldset.querySelector('.option-chip[aria-pressed="true"]');
            if (fieldName && selected) {
              hasChipSelection = true;
              /* 新天氣回報或現場回報皆直接覆蓋並重設時間戳記 */
              parkEntry[fieldName] = {
                value: selected.dataset.value,
                tone: selected.dataset.tone || 'neutral',
                updatedAt: now
              };
            }
          });

          if (hasChipSelection) {
            reportsStore[parkId] = parkEntry;
            try {
              window.localStorage.setItem(REPORT_STORAGE_KEY, JSON.stringify(reportsStore));
            } catch (_err) {
              // 忽略寫入失敗
            }
            renderParks();
          }
        }

        reportForm.reset();
        closeReportModal(false);
        showCenterToast();
      });
    }

    renderParks();
  }

  /* ========================================================================
     共用表單欄位錯誤與成功提示輔助函式
     ========================================================================== */
  function setFieldError(inputEl, errorId, message) {
    const errorEl = errorId ? document.getElementById(errorId) : null;
    if (inputEl) {
      if (message) {
        inputEl.setAttribute('aria-invalid', 'true');
      } else {
        inputEl.removeAttribute('aria-invalid');
      }
    }
    if (errorEl) {
      errorEl.textContent = message;
    }
  }

  function clearFormErrors(rules) {
    rules.forEach((rule) => setFieldError(rule.input, rule.errorId, ''));
  }

  function validateFormRules(rules) {
    let firstInvalid = null;

    rules.forEach((rule) => {
      if (!rule.input) {
        return;
      }
      const value = rule.input.value.trim();

      if (rule.requiredMessage && !value) {
        setFieldError(rule.input, rule.errorId, rule.requiredMessage);
        firstInvalid = firstInvalid || rule.input;
        return;
      }

      if (rule.pattern && value && !rule.pattern.test(value)) {
        setFieldError(rule.input, rule.errorId, rule.patternMessage || '格式不正確。');
        firstInvalid = firstInvalid || rule.input;
        return;
      }

      setFieldError(rule.input, rule.errorId, '');
    });

    if (firstInvalid && typeof firstInvalid.focus === 'function') {
      firstInvalid.focus();
      return false;
    }
    return true;
  }

  function showSuccessBox(successBox) {
    if (!successBox) {
      return;
    }
    successBox.hidden = false;
    successBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  /* ========================================================================
     模組四：聯絡頁勘誤通報表單前端驗證 (contact.html)
     ========================================================================== */
  function initContactForm() {
    const form = document.getElementById('issue-report-form');
    const successBox = document.getElementById('form-success');

    if (!form) {
      return;
    }

    const parkNameInput = document.getElementById('park-name');
    const issueTypeSelect = document.getElementById('issue-type');
    const issueDetailInput = document.getElementById('issue-detail');
    const emailInput = document.getElementById('contact-email');

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (successBox) {
        successBox.hidden = true;
      }

      const isValid = validateFormRules([
        {
          input: parkNameInput,
          errorId: 'error-park-name',
          requiredMessage: '請選擇欲通報的公園名稱。'
        },
        {
          input: issueTypeSelect,
          errorId: 'error-issue-type',
          requiredMessage: '請選擇一項通報類型。'
        },
        {
          input: issueDetailInput,
          errorId: 'error-issue-detail',
          requiredMessage: '請簡述現場遇到的問題或設施狀況。'
        },
        {
          input: emailInput,
          errorId: 'error-contact-email',
          pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
          patternMessage: '請輸入有效的 Email 格式，或留白不填。'
        }
      ]);

      if (!isValid) {
        return;
      }

      form.reset();
      showSuccessBox(successBox);
    });
  }

  /* ========================================================================
     模組五：聯絡頁 FAQ 手風琴開合控制器 (contact.html)
     ======================================================================== */
  function initFaqAccordion() {
    const triggers = Array.from(document.querySelectorAll('.faq-trigger'));
    if (triggers.length === 0) {
      return;
    }

    triggers.forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const panelId = trigger.getAttribute('aria-controls');
        const targetPanel = panelId ? document.getElementById(panelId) : null;
        if (!targetPanel) {
          return;
        }

        const isCurrentlyExpanded = trigger.getAttribute('aria-expanded') === 'true';

        triggers.forEach((otherTrigger) => {
          const otherPanelId = otherTrigger.getAttribute('aria-controls');
          const otherPanel = otherPanelId ? document.getElementById(otherPanelId) : null;
          otherTrigger.setAttribute('aria-expanded', 'false');
          if (otherPanel) {
            otherPanel.hidden = true;
          }
        });

        if (!isCurrentlyExpanded) {
          trigger.setAttribute('aria-expanded', 'true');
          targetPanel.hidden = false;
        }
      });
    });
  }

  /* 全站統一啟動入口 */
  document.addEventListener('DOMContentLoaded', () => {
    initNavbar();
    initParkBoard();
    initContactForm();
    initFaqAccordion();
  });
})();
