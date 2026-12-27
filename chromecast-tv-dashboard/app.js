(() => {
  "use strict";

  const STORAGE_KEY = "hk_tv_dashboard_settings_v1";
  const DEFAULT_CFG = window.TV_DASHBOARD_CONFIG || {};

  const NEWS_FEEDS = {
    local: {
      label: "港聞",
      rssUrl: "https://rthk.hk/rthk/news/rss/c_expressnews_clocal.xml"
    },
    international: {
      label: "國際",
      rssUrl: "https://rthk.hk/rthk/news/rss/c_expressnews_cinternational.xml"
    },
    finance: {
      label: "財經",
      rssUrl: "https://rthk.hk/rthk/news/rss/c_expressnews_cfinance.xml"
    }
  };
  const CAT_ORDER = ["local", "international", "finance"];

  const HKO_DESC = {
    50: "陽光充沛", 51: "間有陽光", 52: "短暫陽光",
    53: "間有陽光 · 幾陣驟雨", 54: "短暫陽光 · 有驟雨",
    60: "多雲", 61: "密雲", 62: "微雨", 63: "有雨", 64: "大雨", 65: "雷暴",
    70: "天色良好", 71: "天色良好", 72: "天色良好", 73: "天色良好",
    74: "天色良好", 75: "天色良好", 76: "大致多雲", 77: "天色大致良好",
    80: "大風", 81: "乾燥", 82: "潮濕", 83: "有霧", 84: "薄霧", 85: "煙霞",
    90: "天氣炎熱", 91: "天氣和暖", 92: "天氣清涼", 93: "天氣寒冷"
  };

  const state = {
    settings: loadSettings(),
    districts: ["香港天文台"],
    weatherData: null,
    forecastData: null,
    newsByCat: { local: [], international: [], finance: [] },
    activeCat: "local",
    activeStoryIdx: 0,
    storyTimer: null,
    categoryTimer: null,
    hasLocalApi: location.hostname === "localhost" || location.hostname === "127.0.0.1" || /^(192\.168\.|10\.|172\.(1[6-9]|2\d|3[01])\.)/.test(location.hostname)
  };

  const $ = (id) => document.getElementById(id);

  function loadSettings() {
    const base = {
      district: DEFAULT_CFG.defaultDistrict || "香港天文台",
      announcements: Array.isArray(DEFAULT_CFG.customAnnouncements)
        ? [...DEFAULT_CFG.customAnnouncements]
        : [],
      tickerDurationSec: DEFAULT_CFG.tickerDurationSec || 65,
      autoRotate: true
    };
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return base;
      const parsed = JSON.parse(raw);
      return {
        district: parsed.district || base.district,
        announcements: Array.isArray(parsed.announcements) ? parsed.announcements : base.announcements,
        tickerDurationSec: Number(parsed.tickerDurationSec) || base.tickerDurationSec,
        autoRotate: typeof parsed.autoRotate === "boolean" ? parsed.autoRotate : base.autoRotate
      };
    } catch {
      return base;
    }
  }

  function saveSettings() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.settings));
    } catch {
      // ignore storage quota errors
    }
  }

  /* ===================== 精緻 Apple 風格天氣 SVG ===================== */
  function getWeatherSvg(code) {
    const c = Number(code);
    if (c === 50 || c === 90 || c === 91 || c === 81) {
      return `<svg viewBox="0 0 64 64" fill="none">
        <defs><radialGradient id="sunG" cx="40%" cy="35%" r="60%"><stop offset="0%" stop-color="#FEF08A"/><stop offset="65%" stop-color="#FBBF24"/><stop offset="100%" stop-color="#F59E0B"/></radialGradient></defs>
        <circle cx="32" cy="32" r="15" fill="url(#sunG)"/>
        <g stroke="#FCD34D" stroke-width="3.2" stroke-linecap="round">
          <line x1="32" y1="7" x2="32" y2="12"/><line x1="32" y1="52" x2="32" y2="57"/>
          <line x1="7" y1="32" x2="12" y2="32"/><line x1="52" y1="32" x2="57" y2="32"/>
          <line x1="14.3" y1="14.3" x2="17.8" y2="17.8"/><line x1="46.2" y1="46.2" x2="49.7" y2="49.7"/>
          <line x1="49.7" y1="14.3" x2="46.2" y2="17.8"/><line x1="17.8" y1="46.2" x2="14.3" y2="49.7"/>
        </g>
      </svg>`;
    }
    if (c === 51 || c === 52) {
      return `<svg viewBox="0 0 64 64" fill="none">
        <defs>
          <radialGradient id="psun" cx="40%" cy="35%" r="60%"><stop offset="0%" stop-color="#FEF08A"/><stop offset="100%" stop-color="#F59E0B"/></radialGradient>
          <linearGradient id="pcloud" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#FFFFFF"/><stop offset="100%" stop-color="#CBD5E1"/></linearGradient>
        </defs>
        <circle cx="24" cy="24" r="11" fill="url(#psun)"/>
        <path d="M22 46h24a10 10 0 0 0 1.4-19.9A13 13 0 0 0 22.3 29a9 9 0 0 0-.3 17Z" fill="url(#pcloud)"/>
      </svg>`;
    }
    if (c === 53 || c === 54) {
      return `<svg viewBox="0 0 64 64" fill="none">
        <circle cx="22" cy="21" r="10" fill="#FBBF24"/>
        <path d="M21 41h24a9 9 0 0 0 1.2-17.9A12 12 0 0 0 23 25a8.5 8.5 0 0 0-2 16Z" fill="#E2E8F0"/>
        <g stroke="#38BDF8" stroke-width="3" stroke-linecap="round">
          <line x1="25" y1="47" x2="22" y2="54"/><line x1="34" y1="47" x2="31" y2="54"/><line x1="43" y1="47" x2="40" y2="54"/>
        </g>
      </svg>`;
    }
    if (c === 65) {
      return `<svg viewBox="0 0 64 64" fill="none">
        <path d="M18 39h29a9.5 9.5 0 0 0 1.4-18.9A13 13 0 0 0 23 22a9 9 0 0 0-5 17Z" fill="#94A3B8"/>
        <polygon points="34,37 25,49 32,49 29,59 41,45 34,45" fill="#FACC15"/>
      </svg>`;
    }
    if (c === 62 || c === 63 || c === 64) {
      return `<svg viewBox="0 0 64 64" fill="none">
        <path d="M18 40h28a9.5 9.5 0 0 0 1.4-18.9A13 13 0 0 0 22.5 23a9 9 0 0 0-4.5 17Z" fill="#CBD5E1"/>
        <g stroke="#38BDF8" stroke-width="3.2" stroke-linecap="round">
          <line x1="23" y1="46" x2="19" y2="55"/><line x1="33" y1="46" x2="29" y2="55"/><line x1="43" y1="46" x2="39" y2="55"/>
        </g>
      </svg>`;
    }
    if (c >= 70 && c <= 77 && c !== 76) {
      return `<svg viewBox="0 0 64 64" fill="none">
        <defs><linearGradient id="moonG" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#E0E7FF"/><stop offset="100%" stop-color="#93C5FD"/></linearGradient></defs>
        <path d="M40.5 14a18 18 0 1 0 11.5 27.6A14.5 14.5 0 0 1 40.5 14Z" fill="url(#moonG)"/>
        <circle cx="48" cy="18" r="2" fill="#FEF08A"/><circle cx="53" cy="26" r="1.4" fill="#E0E7FF"/>
      </svg>`;
    }
    // 預設多雲 / 霧 / 夜間多雲
    return `<svg viewBox="0 0 64 64" fill="none">
      <defs><linearGradient id="cG" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#F8FAFC"/><stop offset="100%" stop-color="#94A3B8"/></linearGradient></defs>
      <path d="M17 45h30a10 10 0 0 0 1.5-19.9A13.5 13.5 0 0 0 22.5 27a9.5 9.5 0 0 0-5.5 18Z" fill="url(#cG)"/>
    </svg>`;
  }

  /* ===================== 動態主題色調 ===================== */
  function updateAmbientTheme(iconCode) {
    const hour = new Date().getHours();
    const isNight = hour < 6 || hour >= 19 || (iconCode >= 70 && iconCode <= 77);
    let cls = "theme-cloudy";
    if (iconCode === 62 || iconCode === 63 || iconCode === 64 || iconCode === 65 || iconCode === 53 || iconCode === 54) {
      cls = "theme-rain";
    } else if (isNight) {
      cls = "theme-night";
    } else if (iconCode === 50 || iconCode === 51 || iconCode === 52 || iconCode === 90) {
      cls = "theme-sunny";
    }
    document.body.className = cls;
  }

  /* ===================== 即時時鐘與日期（香港時間） ===================== */
  function tickClock() {
    const now = new Date();
    const hm = new Intl.DateTimeFormat("zh-HK", {
      timeZone: "Asia/Hong_Kong",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23"
    }).format(now);
    const sec = new Intl.DateTimeFormat("zh-HK", {
      timeZone: "Asia/Hong_Kong",
      second: "2-digit"
    }).format(now).padStart(2, "0");

    const parts = new Intl.DateTimeFormat("zh-HK", {
      timeZone: "Asia/Hong_Kong",
      year: "numeric",
      month: "numeric",
      day: "numeric",
      weekday: "long"
    }).formatToParts(now);

    const getP = (t) => (parts.find((p) => p.type === t) || {}).value || "";
    const monthNum = getP("month").replace(/\D/g, "");
    const dayNum = getP("day").replace(/\D/g, "");
    const yearNum = getP("year").replace(/\D/g, "");
    $("clock-hm").textContent = hm;
    $("clock-sec").textContent = sec;
    $("date-text").textContent = `${yearNum}年${monthNum}月${dayNum}日 · ${getP("weekday")}`;
  }

  /* ===================== 香港天文台天氣 ===================== */
  async function fetchWeather() {
    try {
      const [rhrRes, fndRes, warnRes] = await Promise.all([
        fetch("https://data.weather.gov.hk/weatherAPI/opendata/weather.php?dataType=rhrread&lang=tc"),
        fetch("https://data.weather.gov.hk/weatherAPI/opendata/weather.php?dataType=fnd&lang=tc"),
        fetch("https://data.weather.gov.hk/weatherAPI/opendata/weather.php?dataType=warnsum&lang=tc")
      ]);

      const [rhr, fnd, warn] = await Promise.all([rhrRes.json(), fndRes.json(), warnRes.json()]);
      state.weatherData = rhr;
      state.forecastData = fnd;

      if (rhr.temperature && Array.isArray(rhr.temperature.data)) {
        state.districts = rhr.temperature.data.map((d) => d.place);
        populateDistrictSelect();
      }

      renderWeather(rhr, fnd, warn);
      setSyncStatus("已同步香港天文台");
    } catch (err) {
      console.error("Weather fetch failed:", err);
      setSyncStatus("天氣連線重試中…");
    }
  }

  function renderWeather(rhr, fnd, warn) {
    const target = state.settings.district;
    const tempList = (rhr.temperature && rhr.temperature.data) || [];
    const matchedTemp =
      tempList.find((d) => d.place === target) ||
      tempList.find((d) => d.place === "香港天文台") ||
      tempList[0];

    const iconCode = Array.isArray(rhr.icon) && rhr.icon.length ? rhr.icon[0] : 60;
    const humidity = rhr.humidity && rhr.humidity.data && rhr.humidity.data[0]
      ? `${rhr.humidity.data[0].value}%`
      : "--%";

    const uvObj = rhr.uvindex && Array.isArray(rhr.uvindex.data) && rhr.uvindex.data[0];
    const uvText = uvObj ? `${uvObj.value} (${uvObj.desc})` : "夜間 / 無";

    const rainList = (rhr.rainfall && rhr.rainfall.data) || [];
    const matchedRain =
      rainList.find((d) => target.includes(d.place.replace("區", ""))) ||
      rainList.find((d) => d.place === "油尖旺") ||
      rainList[0];
    const rainVal = matchedRain ? `${matchedRain.max} mm` : "0 mm";

    $("district-badge").textContent = `📍 ${matchedTemp ? matchedTemp.place : target}`;
    $("weather-temp").textContent = matchedTemp ? matchedTemp.value : "--";
    $("weather-icon").innerHTML = getWeatherSvg(iconCode);
    $("weather-desc").textContent = HKO_DESC[iconCode] || "香港即時天氣";
    $("weather-humidity").textContent = humidity;
    $("weather-uv").textContent = uvText;
    $("weather-rain").textContent = rainVal;

    updateAmbientTheme(iconCode);

    // 警告訊號
    const warnValues = warn && typeof warn === "object" ? Object.values(warn) : [];
    const warnEl = $("warning-badge");
    if (warnValues.length > 0) {
      const names = warnValues.map((w) => w.type || w.name).filter(Boolean);
      warnEl.textContent = `⚠️ ${names.join(" · ")}`;
      warnEl.classList.remove("hidden");
    } else {
      warnEl.classList.add("hidden");
    }

    // 天氣概況與未來 5 日預報
    if (fnd) {
      $("weather-general").textContent = fnd.generalSituation || "香港天文台即時更新中。";
      const days = (fnd.weatherForecast || []).slice(0, 5);
      $("forecast-grid").innerHTML = days
        .map((d, i) => {
          const mm = d.forecastDate.slice(4, 6);
          const dd = d.forecastDate.slice(6, 8);
          const weekLabel = i === 0 ? "明日" : d.week.replace("星期", "週");
          const psr = d.PSR ? `降雨 ${d.PSR}` : "預報";
          return `
            <div class="forecast-day">
              <div>
                <div class="f-week">${escapeHtml(weekLabel)}</div>
                <div class="f-date">${mm}/${dd}</div>
              </div>
              <div class="f-icon">${getWeatherSvg(d.ForecastIcon)}</div>
              <div class="f-psr">${escapeHtml(psr)}</div>
              <div class="f-temps">
                <span class="f-high">${d.forecastMaxtemp.value}°</span>
                <span class="f-low">${d.forecastMintemp.value}°</span>
              </div>
            </div>
          `;
        })
        .join("");

      if (rhr.updateTime) {
        const t = new Date(rhr.updateTime);
        const hm = t.toLocaleTimeString("zh-HK", { hour: "2-digit", minute: "2-digit", hour12: false });
        $("weather-updated").textContent = `香港天文台 · ${hm} 更新`;
      }
    }
  }

  /* ===================== 香港即時新聞（本地 Proxy 優先 + rss2json 雲端模式） ===================== */
  async function fetchNewsCategory(cat) {
    // 若運行於區域網絡本地伺服器，優先用 /api/news；放上雲端靜態託管時直接用 rss2json
    if (state.hasLocalApi && location.protocol.startsWith("http")) {
      try {
        const res = await fetch(`/api/news?cat=${encodeURIComponent(cat)}`);
        if (res.ok) {
          const json = await res.json();
          if (json.items && json.items.length) {
            return json.items;
          }
        } else if (res.status === 404) {
          state.hasLocalApi = false;
        }
      } catch {
        state.hasLocalApi = false;
      }
    }

    const rssUrl = NEWS_FEEDS[cat].rssUrl;
    const url = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(rssUrl)}`;
    const res = await fetch(url);
    const json = await res.json();
    if (json.status === "ok" && Array.isArray(json.items)) {
      return json.items.slice(0, 10).map((it) => ({
        title: cleanText(it.title),
        description: cleanText(it.description || it.content || ""),
        pubDate: it.pubDate,
        link: it.link
      }));
    }
    return [];
  }

  async function fetchAllNews() {
    try {
      const results = await Promise.allSettled(
        CAT_ORDER.map(async (cat) => ({ cat, items: await fetchNewsCategory(cat) }))
      );
      let loadedAny = false;
      for (const r of results) {
        if (r.status === "fulfilled" && r.value.items.length) {
          state.newsByCat[r.value.cat] = r.value.items;
          loadedAny = true;
        }
      }
      if (loadedAny) {
        renderNewsPanel();
        renderTicker();
      } else {
        $("featured-title").textContent = "暫時未能載入即時新聞";
        $("featured-desc").textContent = "請檢查網絡連線，或使用隨附嘅「啟動電視看板.bat」經區域網絡開啟。";
      }
    } catch (err) {
      console.error("News fetch failed:", err);
    }
  }

  function renderNewsPanel() {
    const items = state.newsByCat[state.activeCat] || [];
    document.querySelectorAll(".news-tab").forEach((btn) => {
      const active = btn.dataset.cat === state.activeCat;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    if (!items.length) return;
    if (state.activeStoryIdx >= items.length) state.activeStoryIdx = 0;

    const current = items[state.activeStoryIdx];
    $("featured-cat-pill").textContent = `${NEWS_FEEDS[state.activeCat].label} · 焦點`;
    $("featured-time").textContent = formatRelTime(current.pubDate);
    $("featured-title").textContent = current.title;
    $("featured-desc").textContent = current.description || "香港電台 RTHK 即時新聞快訊。";

    // 重設進度條動畫
    const bar = $("story-progress-bar");
    bar.style.transition = "none";
    bar.style.width = "0%";
    if (state.settings.autoRotate) {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          bar.style.transition = `width ${DEFAULT_CFG.headlineRotateMs || 12000}ms linear`;
          bar.style.width = "100%";
        });
      });
    }

    const visibleItems = items.slice(0, 6);
    $("news-list").innerHTML = visibleItems
      .map((it, idx) => `
        <div class="news-row ${idx === state.activeStoryIdx ? "active" : ""}" data-idx="${idx}" role="listitem">
          <span class="news-num">${idx + 1}</span>
          <span class="news-row-title">${escapeHtml(it.title)}</span>
          <span class="news-row-time">${escapeHtml(formatShortTime(it.pubDate))}</span>
        </div>
      `)
      .join("");

    document.querySelectorAll(".news-row").forEach((row) => {
      row.addEventListener("click", () => {
        state.activeStoryIdx = Number(row.dataset.idx);
        renderNewsPanel();
        restartTimers();
      });
    });
  }

  function renderTicker() {
    const entries = [];
    for (const msg of state.settings.announcements) {
      const trimmed = msg.trim();
      if (trimmed) {
        entries.push({ tag: "自訂公告", text: trimmed, isCustom: true });
      }
    }
    for (const cat of CAT_ORDER) {
      const label = NEWS_FEEDS[cat].label;
      const top = (state.newsByCat[cat] || []).slice(0, 5);
      for (const item of top) {
        entries.push({ tag: label, text: item.title, isCustom: false });
      }
    }

    if (!entries.length) return;

    const buildChunk = () =>
      entries
        .map(
          (e) => `
          <span class="ticker-item">
            <span class="ticker-tag ${e.isCustom ? "is-custom" : ""}">${escapeHtml(e.tag)}</span>
            <span>${escapeHtml(e.text)}</span>
          </span>
          <span class="ticker-sep">•</span>
        `
        )
        .join("");

    // 重複兩組達致無縫循環跑馬燈
    const html = buildChunk() + buildChunk();
    const track = $("ticker-track");
    document.documentElement.style.setProperty("--ticker-duration", `${state.settings.tickerDurationSec}s`);
    track.innerHTML = html;
  }

  function switchCategory(cat) {
    if (!NEWS_FEEDS[cat]) return;
    state.activeCat = cat;
    state.activeStoryIdx = 0;
    renderNewsPanel();
    restartTimers();
  }

  function restartTimers() {
    if (state.storyTimer) clearInterval(state.storyTimer);
    if (state.categoryTimer) clearInterval(state.categoryTimer);
    if (!state.settings.autoRotate) return;

    const storyMs = DEFAULT_CFG.headlineRotateMs || 12000;
    state.storyTimer = setInterval(() => {
      const items = (state.newsByCat[state.activeCat] || []).slice(0, 6);
      if (!items.length) return;
      state.activeStoryIdx = (state.activeStoryIdx + 1) % items.length;
      renderNewsPanel();
    }, storyMs);

    const catMs = DEFAULT_CFG.categoryRotateMs || 48000;
    if (catMs > 0) {
      state.categoryTimer = setInterval(() => {
        const nextIdx = (CAT_ORDER.indexOf(state.activeCat) + 1) % CAT_ORDER.length;
        state.activeCat = CAT_ORDER[nextIdx];
        state.activeStoryIdx = 0;
        renderNewsPanel();
      }, catMs);
    }
  }

  /* ===================== 設定彈窗與遙控器鍵盤支援 ===================== */
  function populateDistrictSelect() {
    const sel = $("select-district");
    sel.innerHTML = state.districts
      .map((d) => `<option value="${escapeHtml(d)}" ${d === state.settings.district ? "selected" : ""}>${escapeHtml(d)}</option>`)
      .join("");
  }

  function openSettings() {
    populateDistrictSelect();
    $("input-announcements").value = state.settings.announcements.join("\n");
    $("input-ticker-speed").value = state.settings.tickerDurationSec;
    $("input-autorotate").checked = state.settings.autoRotate;
    $("settings-modal").classList.remove("hidden");
  }

  function closeSettings() {
    $("settings-modal").classList.add("hidden");
  }

  function applySettingsFromModal() {
    state.settings.district = $("select-district").value || "香港天文台";
    state.settings.announcements = $("input-announcements")
      .value.split("\n")
      .map((s) => s.trim())
      .filter(Boolean);
    const speed = Number($("input-ticker-speed").value);
    state.settings.tickerDurationSec = Number.isFinite(speed) && speed >= 20 ? speed : 65;
    state.settings.autoRotate = $("input-autorotate").checked;

    saveSettings();
    if (state.weatherData) {
      renderWeather(state.weatherData, state.forecastData, {});
      fetchWeather();
    }
    renderTicker();
    renderNewsPanel();
    restartTimers();
    closeSettings();
  }

  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }

  function bindEvents() {
    document.querySelectorAll(".news-tab").forEach((btn) => {
      btn.addEventListener("click", () => switchCategory(btn.dataset.cat));
    });

    $("btn-settings").addEventListener("click", openSettings);
    $("btn-close-settings").addEventListener("click", closeSettings);
    $("btn-fullscreen").addEventListener("click", toggleFullscreen);
    $("btn-save-settings").addEventListener("click", applySettingsFromModal);
    $("btn-reset-settings").addEventListener("click", () => {
      localStorage.removeItem(STORAGE_KEY);
      state.settings = loadSettings();
      openSettings();
    });

    $("settings-modal").addEventListener("click", (e) => {
      if (e.target === $("settings-modal")) closeSettings();
    });

    // 支援電視遙控／iPhone 虛擬遙控方向鍵、鍵盤快捷鍵
    window.addEventListener("keydown", (e) => {
      const modalOpen = !$("settings-modal").classList.contains("hidden");
      if (e.key === "Escape" && modalOpen) {
        closeSettings();
        return;
      }
      if (modalOpen) return;

      if (e.key === "ArrowRight") {
        const next = (CAT_ORDER.indexOf(state.activeCat) + 1) % CAT_ORDER.length;
        switchCategory(CAT_ORDER[next]);
      } else if (e.key === "ArrowLeft") {
        const prev = (CAT_ORDER.indexOf(state.activeCat) - 1 + CAT_ORDER.length) % CAT_ORDER.length;
        switchCategory(CAT_ORDER[prev]);
      } else if (e.key === "ArrowDown") {
        const max = Math.min(6, (state.newsByCat[state.activeCat] || []).length);
        if (max) {
          state.activeStoryIdx = (state.activeStoryIdx + 1) % max;
          renderNewsPanel();
          restartTimers();
        }
      } else if (e.key === "ArrowUp") {
        const max = Math.min(6, (state.newsByCat[state.activeCat] || []).length);
        if (max) {
          state.activeStoryIdx = (state.activeStoryIdx - 1 + max) % max;
          renderNewsPanel();
          restartTimers();
        }
      } else if (e.key.toLowerCase() === "s") {
        openSettings();
      } else if (e.key.toLowerCase() === "f") {
        toggleFullscreen();
      }
    });
  }

  /* ===================== 工具函式 ===================== */
  function setSyncStatus(text) {
    $("sync-text").textContent = text;
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function cleanText(str) {
    return String(str || "")
      .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
      .replace(/<[^>]+>/g, " ")
      .replace(/&nbsp;/g, " ")
      .replace(/&amp;/g, "&")
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .replace(/\s+/g, " ")
      .trim();
  }

  function formatRelTime(dateStr) {
    if (!dateStr) return "即時";
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return "即時";
    const diffMin = Math.max(0, Math.floor((Date.now() - d.getTime()) / 60000));
    if (diffMin < 1) return "剛剛";
    if (diffMin < 60) return `${diffMin} 分鐘前`;
    const hrs = Math.floor(diffMin / 60);
    if (hrs < 24) return `${hrs} 小時前`;
    return formatShortTime(dateStr);
  }

  function formatShortTime(dateStr) {
    if (!dateStr) return "";
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return "";
    return d.toLocaleTimeString("zh-HK", {
      timeZone: "Asia/Hong_Kong",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23"
    });
  }

  /* ===================== 初始化 ===================== */
  function init() {
    tickClock();
    setInterval(tickClock, 1000);
    bindEvents();
    fetchWeather();
    fetchAllNews();
    restartTimers();

    setInterval(fetchWeather, (DEFAULT_CFG.weatherRefreshMin || 10) * 60 * 1000);
    setInterval(fetchAllNews, (DEFAULT_CFG.newsRefreshMin || 5) * 60 * 1000);
  }

  init();
})();
