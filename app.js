(function () {
  "use strict";

  const STORAGE_KEYS = {
    progress: "ai_roadmap_progress_v2",
    lang: "ai_roadmap_lang_v2",
    theme: "ai_roadmap_theme_v2",
    track: "ai_roadmap_track_v2"
  };

  const SYNC_IDS = [
    "d0s1", "d0s2", "d0s3",
    "m1w1", "m1w2", "m1w3", "m1w4",
    "m2w1", "m2w2", "m2w3", "m2w4",
    "m3w1", "m3w2", "m3w3", "m3w4",
    "m4w1", "m4w2", "m4w3", "m4w4",
    "m5w1", "m5w2", "m5w3", "m5w4",
    "m6w1", "m6w2", "m6w3", "m6w4"
  ];

  const WEEK_IDS = SYNC_IDS.slice(3);

  const THEME_ICONS = {
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>'
  };

  const STAT_ICONS = {
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    dollar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3v18M16 7.5c0-1.9-1.8-3.5-4-3.5s-4 1.6-4 3.5S9.8 11 12 11s4 1.6 4 3.5S14.2 18 12 18s-4-1.6-4-3.5"/></svg>',
    server: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/></svg>',
    trend: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 17l6-6 4 4 8-8"/><path d="M14 7h7v7"/></svg>'
  };

  const state = {
    lang: "uk",
    activeTab: "roadmap",
    activeMonthId: 1,
    activeTrack: "B",
    activeCourseFilter: "all",
    activeDemoIdx: 0,
    completed: {},
    expandedWeeks: { m1w1: true },
    syncRestored: false,
    preSyncBackup: null
  };

  let toastTimer = null;

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function safeUrl(raw) {
    try {
      const parsed = new URL(String(raw));
      if (parsed.protocol === "https:" || parsed.protocol === "http:") {
        return escapeHtml(parsed.href);
      }
    } catch (e) {}
    return "#";
  }

  function safeGet(key, fallback) {
    try {
      const val = localStorage.getItem(key);
      return val !== null ? val : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function safeSet(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (e) {}
  }

  function getData() {
    return (window.ROADMAP_DATA && window.ROADMAP_DATA[state.lang]) || window.ROADMAP_DATA.uk;
  }

  function restoreFocus(selector) {
    if (!selector) return;
    const el = document.querySelector(selector);
    if (el && typeof el.focus === "function") el.focus();
  }

  function saveProgress() {
    safeSet(STORAGE_KEYS.progress, JSON.stringify(state.completed));
  }

  function applyHashSync() {
    const hash = window.location.hash || "";
    const match = hash.match(/^#p=([01]{27})-([AB])$/);
    if (!match) return false;

    const bits = match[1];
    const track = match[2];
    const restored = {};
    SYNC_IDS.forEach((id, idx) => {
      if (bits[idx] === "1") restored[id] = true;
    });

    const hadExisting = Object.values(state.completed).some(Boolean);
    state.preSyncBackup = hadExisting
      ? { completed: { ...state.completed }, track: state.activeTrack }
      : null;

    state.completed = restored;
    state.activeTrack = track;
    state.syncRestored = true;
    saveProgress();
    safeSet(STORAGE_KEYS.track, track);

    try {
      if (window.history && window.history.replaceState) {
        window.history.replaceState(null, "", window.location.pathname + window.location.search);
      }
    } catch (e) {}

    return true;
  }

  function loadState() {
    const savedLang = safeGet(STORAGE_KEYS.lang, "uk");
    state.lang = savedLang === "en" ? "en" : "uk";

    const savedTrack = safeGet(STORAGE_KEYS.track, "B");
    state.activeTrack = savedTrack === "A" ? "A" : "B";

    try {
      const raw = safeGet(STORAGE_KEYS.progress, "{}");
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
        state.completed = parsed;
      }
    } catch (e) {
      state.completed = {};
    }

    applyHashSync();
  }

  function buildSyncUrl() {
    const bits = SYNC_IDS.map(id => (state.completed[id] ? "1" : "0")).join("");
    const base = window.location.href.split("#")[0];
    return `${base}#p=${bits}-${state.activeTrack}`;
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 3200);
  }

  function copyText(text, successMsg) {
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
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    ta.setSelectionRange(0, text.length);

    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (e) {
      ok = false;
    }
    document.body.removeChild(ta);

    if (ok) {
      showToast(successMsg);
    } else {
      window.prompt(getData().ui.manualCopyPrompt, text);
    }
  }

  function selectMonth(monthId, focusSelector) {
    const d = getData();
    if (monthId < 1 || monthId > d.months.length) return;
    state.activeMonthId = monthId;
    const firstWeek = `m${monthId}w1`;
    if (state.expandedWeeks[firstWeek] === undefined) {
      state.expandedWeeks[firstWeek] = true;
    }
    renderMonthSelector();
    renderMonthDetail();
    restoreFocus(focusSelector);
  }

  function renderTopBar() {
    const d = getData();
    document.documentElement.lang = d.langCode;
    document.getElementById("brand-title").textContent = d.brandTitle;

    document.querySelectorAll(".lang-btn").forEach(btn => {
      btn.setAttribute("aria-pressed", btn.dataset.lang === state.lang ? "true" : "false");
    });

    const theme = document.documentElement.getAttribute("data-theme") || "light";
    const themeBtn = document.getElementById("theme-toggle");
    const themeLabel = theme === "dark" ? d.ui.themeLight : d.ui.themeDark;
    themeBtn.innerHTML = theme === "dark" ? THEME_ICONS.sun : THEME_ICONS.moon;
    themeBtn.setAttribute("aria-label", themeLabel);
    themeBtn.setAttribute("title", themeLabel);
    themeBtn.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");

    const banner = document.getElementById("sync-banner");
    if (state.syncRestored) {
      banner.classList.remove("hidden");
      banner.innerHTML = `
        <span>✅ ${escapeHtml(d.ui.syncRestoredBanner)}</span>
        <span class="sync-banner-actions">
          ${state.preSyncBackup ? `<button type="button" class="link-btn" id="undo-sync">${escapeHtml(d.ui.undoSync)}</button>` : ""}
          <button type="button" class="link-btn" id="dismiss-sync">${escapeHtml(d.ui.dismiss)}</button>
        </span>
      `;
      const undoBtn = document.getElementById("undo-sync");
      if (undoBtn) {
        undoBtn.addEventListener("click", () => {
          if (!state.preSyncBackup) return;
          state.completed = { ...state.preSyncBackup.completed };
          state.activeTrack = state.preSyncBackup.track;
          state.preSyncBackup = null;
          state.syncRestored = false;
          saveProgress();
          safeSet(STORAGE_KEYS.track, state.activeTrack);
          renderAll();
          showToast(getData().ui.syncUndoneToast);
        });
      }
      document.getElementById("dismiss-sync").addEventListener("click", () => {
        state.syncRestored = false;
        state.preSyncBackup = null;
        banner.classList.add("hidden");
      });
    } else {
      banner.classList.add("hidden");
    }
  }

  function renderHeroAndProgress() {
    const d = getData();
    document.getElementById("hero-title").textContent = d.heroTitle;
    document.getElementById("hero-subtitle").textContent = d.heroSubtitle;

    const totalWeeks = WEEK_IDS.length;
    const doneWeeks = WEEK_IDS.filter(id => state.completed[id]).length;
    const pct = Math.round((doneWeeks / totalWeeks) * 100);

    document.getElementById("progress-label").textContent = d.ui.progressLabel;
    document.getElementById("progress-pct").textContent = `${pct}%`;
    document.getElementById("progress-bar").style.width = `${pct}%`;
    document.getElementById("progress-bar-wrap").setAttribute("aria-valuenow", String(pct));
    document.getElementById("progress-count").textContent = d.ui.progressCount(doneWeeks, totalWeeks);
    document.getElementById("reset-progress").textContent = d.ui.resetBtn;
    document.getElementById("copy-sync-link").textContent = d.ui.copySyncBtn;

    document.getElementById("stats-grid").innerHTML = d.stats
      .map(s => `
        <div class="stat-card">
          <span class="stat-icon chip-${s.tone}" aria-hidden="true">${STAT_ICONS[s.icon] || ""}</span>
          <div class="stat-body">
            <div class="stat-kicker">${escapeHtml(s.kicker)}</div>
            <div class="stat-value">${escapeHtml(s.value)}</div>
            <div class="stat-sub">${escapeHtml(s.sub)}</div>
          </div>
        </div>
      `)
      .join("");
  }

  function renderTabs(focusActive) {
    const d = getData();
    const nav = document.getElementById("main-tabs");
    nav.innerHTML = d.ui.tabs
      .map(t => {
        const selected = t.id === state.activeTab;
        return `
          <button type="button" role="tab" id="tab-${t.id}" class="tab-btn" data-tab="${t.id}"
            aria-controls="panel-${t.id}" aria-selected="${selected ? "true" : "false"}" tabindex="${selected ? "0" : "-1"}">
            ${escapeHtml(t.label)}
          </button>
        `;
      })
      .join("");

    const tabIds = d.ui.tabs.map(t => t.id);

    nav.querySelectorAll(".tab-btn").forEach((btn, idx) => {
      btn.addEventListener("click", () => {
        state.activeTab = btn.dataset.tab;
        renderTabs(true);
      });
      btn.addEventListener("keydown", e => {
        let nextIdx = null;
        if (e.key === "ArrowRight") nextIdx = (idx + 1) % tabIds.length;
        else if (e.key === "ArrowLeft") nextIdx = (idx - 1 + tabIds.length) % tabIds.length;
        else if (e.key === "Home") nextIdx = 0;
        else if (e.key === "End") nextIdx = tabIds.length - 1;
        if (nextIdx !== null) {
          e.preventDefault();
          state.activeTab = tabIds[nextIdx];
          renderTabs(true);
        }
      });
    });

    ["roadmap", "courses", "glossary", "practice"].forEach(id => {
      const panel = document.getElementById(`panel-${id}`);
      if (panel) panel.classList.toggle("hidden", id !== state.activeTab);
    });

    if (focusActive) restoreFocus(`#tab-${state.activeTab}`);
  }

  function renderDay0() {
    const d = getData();
    const d0 = d.day0;
    const done = d0.steps.filter(s => state.completed[s.id]).length;
    const container = document.getElementById("day0-card");

    container.innerHTML = `
      <div class="day0-title-wrap">
        <div class="badge-row">
          <span class="chip chip-blue">${escapeHtml(d0.badge)}</span>
          <span class="chip ${done === d0.steps.length ? "chip-green" : "chip-neutral"}">${escapeHtml(d0.doneCount(done, d0.steps.length))}</span>
        </div>
        <h2 class="day0-title">${escapeHtml(d0.title)}</h2>
        <p class="day0-sub">${escapeHtml(d0.sub)}</p>
      </div>
      <div class="day0-steps">
        ${d0.steps.map(step => {
          const isDone = !!state.completed[step.id];
          return `
            <div class="day0-step ${isDone ? "done" : ""}">
              <label class="day0-step-top">
                <input type="checkbox" data-day0="${step.id}" ${isDone ? "checked" : ""} />
                <span class="day0-step-title">${escapeHtml(step.title)}</span>
              </label>
              <p class="day0-step-desc">${escapeHtml(step.desc)}</p>
              <a class="day0-step-link" href="${safeUrl(step.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(step.linkText)}</a>
            </div>
          `;
        }).join("")}
      </div>
    `;

    container.querySelectorAll("[data-day0]").forEach(cb => {
      cb.addEventListener("change", () => {
        const id = cb.dataset.day0;
        state.completed[id] = cb.checked;
        saveProgress();
        renderDay0();
        restoreFocus(`[data-day0="${id}"]`);
      });
    });
  }

  function renderMonthSelector() {
    const d = getData();
    const container = document.getElementById("month-selector");
    container.innerHTML = d.months
      .map(m => {
        const done = m.weeks.filter(w => state.completed[w.id]).length;
        const pct = (done / m.weeks.length) * 100;
        const isComplete = done === m.weeks.length;
        return `
          <button type="button" class="month-pill" data-month="${m.id}" aria-pressed="${m.id === state.activeMonthId ? "true" : "false"}">
            <div class="month-pill-top">
              <span class="month-pill-name">${escapeHtml(m.short)}</span>
              <span class="month-pill-count ${isComplete ? "complete" : ""}">${done}/${m.weeks.length}</span>
            </div>
            <div class="month-pill-badge">${escapeHtml(m.badge)}</div>
            <div class="mini-bar"><div class="mini-bar-fill" style="width:${pct}%"></div></div>
          </button>
        `;
      })
      .join("");

    container.querySelectorAll("[data-month]").forEach(btn => {
      btn.addEventListener("click", () => {
        const nextId = Number(btn.dataset.month);
        selectMonth(nextId, `[data-month="${nextId}"]`);
      });
    });
  }

  function renderWorkflowPipeline(flow) {
    const arrowSvg = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="M13 6l6 6-6 6"/></svg>';
    return `
      <div class="workflow-pipeline">
        ${flow.map((node, idx) => `
          <div class="wf-node" style="--node-color: ${node.color};">
            <div class="wf-node-title">${escapeHtml(node.label)}</div>
            <div class="wf-node-sub">${escapeHtml(node.sub)}</div>
          </div>
          ${idx < flow.length - 1 ? `<div class="wf-arrow" aria-hidden="true">${arrowSvg}</div>` : ""}
        `).join("")}
      </div>
    `;
  }

  function renderMonthDetail() {
    const d = getData();
    const m = d.months.find(x => x.id === state.activeMonthId) || d.months[0];
    const container = document.getElementById("month-detail");

    let tracksHtml = "";
    if (m.tracks) {
      const tr = m.tracks[state.activeTrack] || m.tracks.B;
      tracksHtml = `
        <div class="track-box">
          <div class="track-header">
            <div>
              <div style="font-weight:800;font-size:14px;">${escapeHtml(d.ui.trackHeading)}</div>
              <div class="meta-note">${escapeHtml(d.ui.trackSub)}</div>
            </div>
            <div class="pill-group">
              <button type="button" class="pill-btn ${state.activeTrack === "A" ? "active" : ""}" data-track="A" aria-pressed="${state.activeTrack === "A" ? "true" : "false"}">${escapeHtml(d.ui.trackABtn)}</button>
              <button type="button" class="pill-btn ${state.activeTrack === "B" ? "active" : ""}" data-track="B" aria-pressed="${state.activeTrack === "B" ? "true" : "false"}">${escapeHtml(d.ui.trackBBtn)}</button>
            </div>
          </div>
          <div class="callout ${state.activeTrack === "A" ? "callout-blue" : "callout-green"}">
            <div style="font-weight:800;margin-bottom:4px;">${escapeHtml(tr.title)}</div>
            <div style="color:var(--text-muted);margin-bottom:6px;">${escapeHtml(tr.desc)}</div>
            <div style="font-weight:700;margin-bottom:4px;">${escapeHtml(tr.roles)}</div>
            <div class="meta-note">${escapeHtml(tr.tip)}</div>
          </div>
        </div>
      `;
    }

    const weeksHtml = m.weeks.map(w => {
      const isDone = !!state.completed[w.id];
      const isExpanded = !!state.expandedWeeks[w.id];
      return `
        <article class="week-card ${isDone ? "done" : ""}">
          <div class="week-head">
            <input type="checkbox" class="week-check" data-week-check="${w.id}" aria-label="${escapeHtml(w.title)}" ${isDone ? "checked" : ""} />
            <div class="week-summary-area">
              <div class="week-title-row">
                <button type="button" class="week-title" data-week-toggle="${w.id}" data-toggle-kind="title" aria-expanded="${isExpanded ? "true" : "false"}" aria-controls="week-body-${w.id}">
                  ${escapeHtml(w.title)}
                </button>
                <button type="button" class="week-expand-btn" data-week-toggle="${w.id}" data-toggle-kind="btn" aria-expanded="${isExpanded ? "true" : "false"}" aria-controls="week-body-${w.id}">
                  ${isExpanded ? `${escapeHtml(d.ui.collapseLabel)} ▲` : `${escapeHtml(d.ui.expandLabel)} ▼`}
                </button>
              </div>
              <p class="week-summary">${escapeHtml(w.summary)}</p>
            </div>
          </div>
          ${isExpanded ? `
            <div class="week-body" id="week-body-${w.id}">
              <div class="week-detail-grid">
                <div class="week-subbox">
                  <div class="week-subbox-label">${escapeHtml(d.ui.topicsLabel)}</div>
                  <ul>
                    ${w.topics.map(t => `<li>${escapeHtml(t)}</li>`).join("")}
                  </ul>
                </div>
                <div class="week-subbox stack-sm">
                  <div>
                    <div class="week-subbox-label">${escapeHtml(d.ui.practiceLabel)}</div>
                    <div>${escapeHtml(w.practice)}</div>
                  </div>
                  <div style="border-top:1px solid var(--border-subtle);padding-top:8px;">
                    <div class="week-subbox-label" style="color:var(--c-green);">${escapeHtml(d.ui.checkLabel)}</div>
                    <div>${escapeHtml(w.check)}</div>
                  </div>
                </div>
              </div>
              <div class="week-resource-bar">
                <span><strong>${escapeHtml(d.ui.resourceLabel)}</strong> <a href="${safeUrl(w.resource.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(w.resource.name)} ↗</a></span>
                <span class="chip chip-neutral">${escapeHtml(w.resource.tag)}</span>
              </div>
            </div>
          ` : ""}
        </article>
      `;
    }).join("");

    container.innerHTML = `
      <div class="month-header">
        <div>
          <div class="badge-row">
            <span class="chip chip-${m.tone}">${escapeHtml(m.short)} · ${escapeHtml(m.badge)}</span>
            <span class="chip chip-neutral">${escapeHtml(d.ui.budgetPrefix)} ${escapeHtml(m.budget)}</span>
          </div>
          <h2 class="month-title">${escapeHtml(m.title)}</h2>
          <p class="month-goal">${escapeHtml(m.goal)}</p>
        </div>
        <div class="nav-arrows">
          <button type="button" class="btn-outline" id="prev-month" ${m.id === 1 ? "disabled" : ""}>${escapeHtml(d.ui.prevMonth)}</button>
          <button type="button" class="btn-outline" id="next-month" ${m.id === d.months.length ? "disabled" : ""}>${escapeHtml(d.ui.nextMonth)}</button>
        </div>
      </div>

      <div>
        <div class="section-kicker-row">
          <span class="section-kicker">${escapeHtml(d.ui.flowHeading)}</span>
          <span class="meta-note">${escapeHtml(d.ui.flowHint)}</span>
        </div>
        ${renderWorkflowPipeline(m.flow)}
      </div>

      <div class="callout callout-blue">
        <strong>${escapeHtml(d.ui.whyPrefix)}</strong> <span style="color:var(--text-muted);">${escapeHtml(m.whyFirst)}</span>
      </div>

      ${tracksHtml}

      <div>
        <div class="section-kicker-row">
          <span class="section-kicker">${escapeHtml(d.ui.weeksHeading)}</span>
          <span class="meta-note">${escapeHtml(d.ui.paceTag)}</span>
        </div>
        <div class="weeks-list">${weeksHtml}</div>
      </div>

      <div class="two-col-grid">
        <div class="callout callout-green">
          <div class="section-kicker" style="color:var(--c-green);margin-bottom:6px;">${escapeHtml(d.ui.monthProjectHeading)}</div>
          <div>${escapeHtml(m.project)}</div>
        </div>
        <div class="stack-sm">
          <div class="section-kicker">${escapeHtml(d.ui.monthCoursesHeading)}</div>
          ${m.courses.map(c => `
            <a class="resource-link-row" href="${safeUrl(c.url)}" target="_blank" rel="noopener noreferrer">
              <span>${escapeHtml(c.name)} ↗</span>
              <span class="chip chip-neutral">${escapeHtml(c.tag)}</span>
            </a>
          `).join("")}
        </div>
      </div>
    `;

    container.querySelectorAll("[data-week-check]").forEach(cb => {
      cb.addEventListener("change", () => {
        const id = cb.dataset.weekCheck;
        state.completed[id] = cb.checked;
        saveProgress();
        renderHeroAndProgress();
        renderMonthSelector();
        renderMonthDetail();
        restoreFocus(`[data-week-check="${id}"]`);
      });
    });

    container.querySelectorAll("[data-week-toggle]").forEach(el => {
      el.addEventListener("click", () => {
        const id = el.dataset.weekToggle;
        const kind = el.dataset.toggleKind;
        state.expandedWeeks[id] = !state.expandedWeeks[id];
        renderMonthDetail();
        restoreFocus(`[data-week-toggle="${id}"][data-toggle-kind="${kind}"]`);
      });
    });

    container.querySelectorAll("[data-track]").forEach(btn => {
      btn.addEventListener("click", () => {
        const tr = btn.dataset.track;
        state.activeTrack = tr;
        safeSet(STORAGE_KEYS.track, state.activeTrack);
        renderMonthDetail();
        restoreFocus(`[data-track="${tr}"]`);
      });
    });

    document.getElementById("prev-month").addEventListener("click", () => {
      selectMonth(state.activeMonthId - 1, state.activeMonthId - 1 > 1 ? "#prev-month" : "#next-month");
    });

    document.getElementById("next-month").addEventListener("click", () => {
      selectMonth(state.activeMonthId + 1, state.activeMonthId + 1 < d.months.length ? "#next-month" : "#prev-month");
    });
  }

  function renderCourses() {
    const d = getData();
    const filtered = d.courses.filter(c => {
      if (state.activeCourseFilter === "free") return c.cost === "free";
      if (state.activeCourseFilter === "paid") return c.cost === "paid";
      if (state.activeCourseFilter === "ua") return c.lang === "ua";
      if (state.activeCourseFilter === "en") return c.lang === "en";
      return true;
    });

    const container = document.getElementById("courses-container");
    container.innerHTML = `
      <div class="section-head-row">
        <div>
          <h2 class="section-title">${escapeHtml(d.ui.coursesTitle)}</h2>
          <p class="section-sub">${escapeHtml(d.ui.coursesSub)}</p>
        </div>
        <div class="pill-group">
          ${d.ui.courseFilters.map(f => {
            const active = state.activeCourseFilter === f.id;
            return `
              <button type="button" class="pill-btn ${active ? "active" : ""}" data-course-filter="${f.id}" aria-pressed="${active ? "true" : "false"}">
                ${escapeHtml(f.label)}
              </button>
            `;
          }).join("")}
        </div>
      </div>

      <div class="callout callout-amber">
        ${escapeHtml(d.ui.udemyWarning)}
      </div>

      <div class="two-col-grid">
        ${filtered.map(c => `
          <article class="item-card">
            <div class="badge-row" style="align-items:center;">
              <span class="chip ${c.cost === "free" ? "chip-green" : "chip-amber"}">${escapeHtml(c.costLabel)}</span>
              <span class="chip ${c.lang === "ua" ? "chip-orange" : "chip-blue"}">${escapeHtml(c.langLabel)}</span>
              <span class="meta-note" style="margin-left:auto;font-family:ui-monospace,monospace;">${escapeHtml(c.month)}</span>
            </div>
            <div>
              <h3 class="item-title">${escapeHtml(c.title)}</h3>
              <div class="meta-note">${escapeHtml(c.provider)}</div>
            </div>
            <p class="item-desc">${escapeHtml(c.desc)}</p>
            <div class="tip-box"><strong>${escapeHtml(d.ui.tipPrefix)}</strong> ${escapeHtml(c.tip)}</div>
            <a class="cta-btn" href="${safeUrl(c.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(d.ui.openResource)}</a>
          </article>
        `).join("")}
      </div>
    `;

    container.querySelectorAll("[data-course-filter]").forEach(btn => {
      btn.addEventListener("click", () => {
        const nextFilter = btn.dataset.courseFilter;
        state.activeCourseFilter = nextFilter;
        renderCourses();
        restoreFocus(`[data-course-filter="${nextFilter}"]`);
      });
    });
  }

  function renderGlossaryTab() {
    const d = getData();
    const demo = d.demoCases[state.activeDemoIdx] || d.demoCases[0];

    const demoEl = document.getElementById("demo-container");
    demoEl.innerHTML = `
      <div>
        <div class="badge-row" style="align-items:center;margin-bottom:6px;">
          <span class="chip chip-violet">${escapeHtml(d.ui.demoBadge)}</span>
          <span class="meta-note">${escapeHtml(d.ui.demoHint)}</span>
        </div>
        <h2 class="section-title">${escapeHtml(d.ui.demoTitle)}</h2>
        <p class="section-sub">${escapeHtml(d.ui.demoSub)}</p>
      </div>

      <div class="pill-group">
        ${d.demoCases.map((c, idx) => {
          const active = idx === state.activeDemoIdx;
          return `
            <button type="button" class="pill-btn ${active ? "active" : ""}" data-demo-idx="${idx}" aria-pressed="${active ? "true" : "false"}">
              ${escapeHtml(c.btnLabel)}
            </button>
          `;
        }).join("")}
      </div>

      <div class="three-col-grid">
        <div class="item-card">
          <div class="row-between">
            <strong style="font-size:13px;">${escapeHtml(d.ui.demoCol1)}</strong>
            <span class="chip chip-green">${escapeHtml(d.ui.demoCol1Tag)}</span>
          </div>
          <p style="margin:0;font-style:italic;font-size:13.5px;">${escapeHtml(demo.input)}</p>
          <div class="meta-note" style="margin-top:auto;padding-top:8px;border-top:1px solid var(--border-subtle);">
            ${escapeHtml(d.ui.demoCol1Note)}
          </div>
        </div>

        <div class="item-card">
          <div class="row-between">
            <strong style="font-size:13px;">${escapeHtml(d.ui.demoCol2)}</strong>
            <span class="chip chip-blue">${escapeHtml(d.ui.demoCol2Tag)}</span>
          </div>
          <pre class="code-block">${escapeHtml(demo.json)}</pre>
        </div>

        <div class="item-card">
          <div class="row-between">
            <strong style="font-size:13px;">${escapeHtml(d.ui.demoCol3)}</strong>
            <span class="chip chip-orange">${escapeHtml(d.ui.demoCol3Tag)}</span>
          </div>
          <ul class="check-list">
            ${demo.actions.map(a => `<li><span style="color:var(--c-green);font-weight:800;">✓</span><span>${escapeHtml(a)}</span></li>`).join("")}
          </ul>
        </div>
      </div>
    `;

    demoEl.querySelectorAll("[data-demo-idx]").forEach(btn => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.demoIdx);
        state.activeDemoIdx = idx;
        renderGlossaryTab();
        restoreFocus(`[data-demo-idx="${idx}"]`);
      });
    });

    const promptsEl = document.getElementById("prompts-container");
    promptsEl.innerHTML = `
      <div>
        <h2 class="section-title">${escapeHtml(d.ui.promptsTitle)}</h2>
        <p class="section-sub">${escapeHtml(d.ui.promptsSub)}</p>
      </div>
      <div class="two-col-grid">
        ${d.aiPrompts.map((p, idx) => `
          <article class="item-card">
            <div class="row-between">
              <h3 class="item-title">${escapeHtml(p.title)}</h3>
              <span class="chip chip-${p.tone}">${escapeHtml(p.badge)}</span>
            </div>
            <blockquote class="prompt-quote">${escapeHtml(p.prompt)}</blockquote>
            <button type="button" class="cta-btn" data-copy-prompt="${idx}">${escapeHtml(d.ui.copyPromptBtn)}</button>
          </article>
        `).join("")}
      </div>
    `;

    promptsEl.querySelectorAll("[data-copy-prompt]").forEach(btn => {
      btn.addEventListener("click", () => {
        const promptObj = d.aiPrompts[Number(btn.dataset.copyPrompt)];
        if (promptObj) copyText(promptObj.prompt, d.ui.promptCopiedToast);
      });
    });

    const glossEl = document.getElementById("glossary-container");
    glossEl.innerHTML = `
      <div>
        <h2 class="section-title">${escapeHtml(d.ui.glossaryTitle)}</h2>
        <p class="section-sub">${escapeHtml(d.ui.glossarySub)}</p>
      </div>
      <div class="two-col-grid">
        ${d.glossary.map(g => `
          <article class="item-card">
            <div class="row-between">
              <span class="mono-strong" style="font-size:14px;">${escapeHtml(g.term)}</span>
              <span class="chip chip-${g.tone}">${escapeHtml(g.badge)}</span>
            </div>
            <div style="font-size:13px;font-weight:700;">${escapeHtml(d.ui.analogyPrefix)} ${escapeHtml(g.analogy)}</div>
            <p class="item-desc">${escapeHtml(g.explain)}</p>
          </article>
        `).join("")}
      </div>
    `;
  }

  function renderPracticeTab() {
    const d = getData();
    const p = d.practice;

    document.getElementById("routine-container").innerHTML = `
      <div>
        <h2 class="section-title">${escapeHtml(p.routineTitle)}</h2>
        <p class="section-sub">${escapeHtml(p.routineSub)}</p>
      </div>
      <div class="three-col-grid">
        ${p.routineSteps.map(s => `
          <article class="item-card">
            <div class="row-between">
              <span class="chip chip-${s.tone}">${escapeHtml(s.badge)}</span>
              <span class="meta-note" style="font-weight:700;">${escapeHtml(s.role)}</span>
            </div>
            <h3 class="item-title">${escapeHtml(s.title)}</h3>
            <p class="item-desc">${escapeHtml(s.desc)}</p>
          </article>
        `).join("")}
      </div>
    `;

    document.getElementById("budget-hardware-grid").innerHTML = `
      <div class="card section-card">
        <div>
          <h2 class="section-title">${escapeHtml(p.hardwareTitle)}</h2>
          <p class="section-sub">${escapeHtml(p.hardwareSub)}</p>
        </div>
        <div class="stack-sm">
          ${p.hardwareSpecs.map(spec => `
            <div class="spec-row" style="justify-content:flex-start;">
              <span class="chip chip-${spec.tone}" style="flex-shrink:0;">${escapeHtml(spec.tag)}</span>
              <span>${escapeHtml(spec.text)}</span>
            </div>
          `).join("")}
        </div>
      </div>

      <div class="card section-card">
        <div>
          <h2 class="section-title">${escapeHtml(p.budgetTitle)}</h2>
          <p class="section-sub">${escapeHtml(p.budgetSub)}</p>
        </div>
        <div class="stack-sm">
          ${p.budgetRows.map(row => `
            <div class="spec-row">
              <div>
                <div style="font-weight:700;">${escapeHtml(row.title)}</div>
                <div class="meta-note">${escapeHtml(row.sub)}</div>
              </div>
              <span class="mono-strong" style="${row.highlight ? "color:var(--c-green);" : ""}">${escapeHtml(row.price)}</span>
            </div>
          `).join("")}
          <div class="callout callout-green row-between" style="font-weight:800;">
            <span>${escapeHtml(p.budgetTotalLabel)}</span>
            <span class="mono-strong" style="font-size:15px;">${escapeHtml(p.budgetTotalValue)}</span>
          </div>
        </div>
      </div>
    `;

    document.getElementById("portfolio-container").innerHTML = `
      <div>
        <h2 class="section-title">${escapeHtml(p.portfolioTitle)}</h2>
        <p class="section-sub">${escapeHtml(p.portfolioSub)}</p>
      </div>
      <div class="three-col-grid">
        ${p.portfolioCases.map(c => `
          <article class="item-card">
            <span class="chip chip-${c.tone}" style="align-self:flex-start;">${escapeHtml(c.badge)}</span>
            <h3 class="item-title">${escapeHtml(c.title)}</h3>
            <p class="item-desc" style="flex:1;">${escapeHtml(c.desc)}</p>
            <div class="meta-note" style="padding-top:8px;border-top:1px solid var(--border-subtle);font-family:ui-monospace,monospace;">
              ${escapeHtml(c.stack)}
            </div>
          </article>
        `).join("")}
      </div>
    `;

    document.getElementById("pitfalls-container").innerHTML = `
      <h2 class="section-title">${escapeHtml(p.pitfallsTitle)}</h2>
      <div class="two-col-grid">
        ${p.pitfalls.map(item => `
          <div class="callout callout-amber">
            <div style="font-weight:800;margin-bottom:4px;">${escapeHtml(item.title)}</div>
            <div style="color:var(--text-muted);">${escapeHtml(item.desc)}</div>
          </div>
        `).join("")}
      </div>
    `;
  }

  function renderFooter() {
    document.getElementById("site-footer").textContent = getData().ui.footerText;
  }

  function renderAll() {
    renderTopBar();
    renderHeroAndProgress();
    renderTabs(false);
    renderDay0();
    renderMonthSelector();
    renderMonthDetail();
    renderCourses();
    renderGlossaryTab();
    renderPracticeTab();
    renderFooter();
  }

  function bindGlobalEvents() {
    document.querySelectorAll(".lang-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const nextLang = btn.dataset.lang === "en" ? "en" : "uk";
        if (nextLang !== state.lang) {
          state.lang = nextLang;
          safeSet(STORAGE_KEYS.lang, nextLang);
          renderAll();
        }
      });
    });

    document.getElementById("theme-toggle").addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") || "light";
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      safeSet(STORAGE_KEYS.theme, next);
      renderTopBar();
    });

    document.getElementById("reset-progress").addEventListener("click", () => {
      const d = getData();
      if (window.confirm(d.ui.resetConfirm)) {
        state.completed = {};
        state.syncRestored = false;
        state.preSyncBackup = null;
        saveProgress();
        renderTopBar();
        renderHeroAndProgress();
        renderDay0();
        renderMonthSelector();
        renderMonthDetail();
      }
    });

    document.getElementById("copy-sync-link").addEventListener("click", () => {
      const d = getData();
      copyText(buildSyncUrl(), d.ui.syncCopiedToast);
    });

    window.addEventListener("hashchange", () => {
      if (applyHashSync()) renderAll();
    });
  }

  loadState();
  bindGlobalEvents();
  renderAll();
})();
