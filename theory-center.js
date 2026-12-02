/* CodeGrowth 纯理论概念学习中心：UI、筛选和独立学习进度。 */
(function () {
  "use strict";

  const DATA = window.CODEGROWTH_THEORY;
  const KEY = "cg-theory-progress-v1";
  const STATUS = {
    "not-started": { label: "未开始", short: "未开始" },
    learning: { label: "学习中", short: "学习中" },
    completed: { label: "已学完", short: "已学完" },
    mastered: { label: "已掌握", short: "已掌握" }
  };
  const stageById = new Map((DATA?.stages || []).map((stage) => [stage.id, stage]));
  const conceptById = new Map((DATA?.concepts || []).map((concept) => [concept.id, concept]));
  for (const concept of DATA?.concepts || []) {
    const stage = stageById.get(concept.stageId);
    if (stage) { concept.stageTitle = stage.title; concept.stageNumber = stage.number; }
  }
  for (const stage of DATA?.stages || []) {
    const stageConcepts = DATA.concepts.filter((concept) => concept.stageId === stage.id);
    stageConcepts.forEach((concept, index) => {
      if ((!concept.prerequisiteIds || !concept.prerequisiteIds.length) && index > 0) concept.prerequisiteIds = [stageConcepts[index - 1].id];
    });
  }

  function escapeHtml(value) {
    return String(value ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function normalizeProgress(raw) {
    const progress = raw && typeof raw === "object" ? raw : {};
    if (!progress.concepts || typeof progress.concepts !== "object") progress.concepts = {};
    progress.lastConceptId = conceptById.has(progress.lastConceptId) ? progress.lastConceptId : null;
    for (const [id, record] of Object.entries(progress.concepts)) {
      if (!conceptById.has(id) || !record || !STATUS[record.status]) delete progress.concepts[id];
    }
    return progress;
  }

  function loadProgress() {
    try {
      return normalizeProgress(JSON.parse(localStorage.getItem(KEY) || "{}"));
    } catch {
      return normalizeProgress({});
    }
  }

  function saveProgress(progress) {
    try {
      localStorage.setItem(KEY, JSON.stringify(normalizeProgress(progress)));
      return true;
    } catch {
      return false;
    }
  }

  function getStatus(progress, id) {
    return progress?.concepts?.[id]?.status || "not-started";
  }

  function markStudied(progress, id) {
    if (!conceptById.has(id)) return progress;
    const current = progress.concepts[id] || { status: "not-started" };
    const now = new Date().toISOString();
    progress.concepts[id] = {
      ...current,
      status: current.status === "not-started" ? "learning" : current.status,
      lastStudiedAt: now,
      studyCount: (Number(current.studyCount) || 0) + 1
    };
    progress.lastConceptId = id;
    progress.updatedAt = now;
    saveProgress(progress);
    return progress;
  }

  function setStatus(progress, id, status) {
    if (!conceptById.has(id) || !STATUS[status]) return progress;
    const now = new Date().toISOString();
    if (status === "not-started") {
      delete progress.concepts[id];
    } else {
      const current = progress.concepts[id] || {};
      progress.concepts[id] = {
        ...current,
        status,
        lastStudiedAt: now,
        completedAt: status === "completed" || status === "mastered" ? now : (current.completedAt || null),
        masteredAt: status === "mastered" ? now : null
      };
    }
    progress.lastConceptId = id;
    progress.updatedAt = now;
    saveProgress(progress);
    return progress;
  }

  function statsForConcepts(concepts, progress) {
    const result = { total: concepts.length, notStarted: 0, learning: 0, completed: 0, mastered: 0, done: 0, percent: 0 };
    for (const concept of concepts) {
      const status = getStatus(progress, concept.id);
      if (status === "learning") result.learning += 1;
      else if (status === "completed") result.completed += 1;
      else if (status === "mastered") result.mastered += 1;
      else result.notStarted += 1;
    }
    result.done = result.completed + result.mastered;
    result.percent = result.total ? Math.round((result.done / result.total) * 100) : 0;
    return result;
  }

  function stageStats(stageId, progress) {
    const stage = stageById.get(stageId);
    const concepts = stage ? DATA.concepts.filter((concept) => concept.stageId === stageId) : [];
    return { ...statsForConcepts(concepts, progress), stage };
  }

  function overallStats(progress) {
    return statsForConcepts(DATA?.concepts || [], progress);
  }

  function formatDate(value) {
    if (!value) return "尚未学习";
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "记录时间未知";
    return date.toLocaleString("zh-CN", { month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" });
  }

  function statusBadge(status) {
    return `<span class="theory-status theory-status-${escapeHtml(status)}">${STATUS[status]?.label || "未开始"}</span>`;
  }

  function progressBar(percent, tone = "") {
    return `<div class="theory-progress-track"><div class="theory-progress-fill ${tone}" style="width:${Math.max(0, Math.min(100, percent))}%"></div></div>`;
  }

  function matches(concept, query, statusFilter, progress) {
    const status = getStatus(progress, concept.id);
    if (statusFilter !== "all" && status !== statusFilter) return false;
    if (!query) return true;
    const haystack = [concept.title, concept.definition, concept.plainExplanation, concept.stageTitle, concept.level, ...(concept.applications || []), ...(concept.corePrinciples || [])].join(" ").toLowerCase();
    return haystack.includes(query.toLowerCase());
  }

  function renderConceptCard(concept, progress) {
    const status = getStatus(progress, concept.id);
    const record = progress.concepts[concept.id];
    const actionLabel = status === "not-started" ? "开始学习" : status === "mastered" ? "复习概念" : "继续学习";
    return `<article class="theory-concept-card theory-card-${status} ${concept.focus ? "is-focus" : ""}">
      <div class="theory-card-top"><span class="theory-card-number">${String(concept.order).padStart(2, "0")}</span><span class="theory-type-badge">纯理论</span>${concept.focus ? '<span class="theory-focus-badge">重点</span>' : ""}</div>
      <h4>${escapeHtml(concept.title)}</h4>
      <p>${escapeHtml(concept.definition)}</p>
      <div class="theory-card-meta"><span class="tag ${concept.level === "L4" ? "tag-accent" : concept.level === "L3" ? "tag-gold" : "tag-green"}">${escapeHtml(concept.level)}</span><span class="tag">${concept.minutes} 分钟</span>${statusBadge(status)}</div>
      <footer><small>${record?.lastStudiedAt ? `上次学习 ${formatDate(record.lastStudiedAt)}` : `所属：${escapeHtml(concept.stageTitle)}`}</small><button class="button button-secondary button-small" data-action="theory-open" data-concept="${concept.id}">${actionLabel}</button></footer>
    </article>`;
  }

  function renderOverview({ progress, query = "", stageFilter = "all", statusFilter = "all", collapsedStages = [], Icon }) {
    const overall = overallStats(progress);
    const q = String(query || "").trim();
    const stages = DATA.stages.filter((stage) => stageFilter === "all" || stage.id === stageFilter);
    const icon = typeof Icon === "function" ? Icon : () => "";
    const stageButtons = [`<button class="theory-filter-chip ${stageFilter === "all" ? "is-active" : ""}" data-action="theory-filter-stage" data-stage="all">全部阶段</button>`]
      .concat(DATA.stages.map((stage) => `<button class="theory-filter-chip ${stageFilter === stage.id ? "is-active" : ""}" data-action="theory-filter-stage" data-stage="${stage.id}">S${stage.number} ${escapeHtml(stage.title)}</button>`))
      .join("");
    const statusOptions = [["all", "全部状态"], ["not-started", "未开始"], ["learning", "学习中"], ["completed", "已学完"], ["mastered", "已掌握"]]
      .map(([value, label]) => `<option value="${value}" ${statusFilter === value ? "selected" : ""}>${label}</option>`).join("");
    let visibleStages = 0;

    const stageHtml = stages.map((stage) => {
      const stageConcepts = DATA.concepts.filter((concept) => concept.stageId === stage.id && matches(concept, q, statusFilter, progress));
      if (!stageConcepts.length) return "";
      visibleStages += 1;
      const stats = stageStats(stage.id, progress);
      const forceOpen = Boolean(q) || stageFilter === stage.id;
      const open = forceOpen || !collapsedStages.includes(stage.id);
      return `<section class="theory-stage ${stage.focus ? "is-focus" : ""} ${open ? "is-open" : ""}">
        <button class="theory-stage-toggle" type="button" data-action="theory-toggle-stage" data-stage="${stage.id}" aria-expanded="${open}">
          <span class="theory-stage-index">S${stage.number}</span>
          <span class="theory-stage-copy"><span class="theory-stage-kicker">${stage.focus ? "重点阶段" : "理论阶段"}</span><strong>${escapeHtml(stage.title)}</strong><small>${escapeHtml(stage.description)}</small></span>
          <span class="theory-stage-metrics"><span>${stats.done} / ${stats.total} 已学完</span><span>${stage.estimatedMinutes} 分钟</span><b>${stats.percent}%</b></span>
          <span class="theory-stage-chevron">${icon(open ? "minus" : "plus")}</span>
        </button>
        <div class="theory-stage-progress">${progressBar(stats.percent, stage.focus ? "is-core" : "")}</div>
        ${open ? `<div class="theory-stage-body"><div class="theory-stage-intro"><p>${escapeHtml(stage.outcome)}</p><span class="tag ${stage.difficulty === "L4" ? "tag-accent" : stage.difficulty === "L3" ? "tag-gold" : "tag-green"}">${stage.difficulty}</span></div><div class="theory-concept-grid">${stageConcepts.map((concept) => renderConceptCard(concept, progress)).join("")}</div></div>` : ""}
      </section>`;
    }).join("");

    return `<div class="theory-overview">
      <section class="theory-hero">
        <div class="theory-hero-copy"><span class="theory-eyebrow">PURE THEORY / 8 STAGES</span><h2>C 语言理论概念学习体系</h2><p>从语言基础到工程实践，按阶段阅读定义、原理、语法、示例和易错点。这里只记录理论学习状态，不把刷题结果当作掌握证据。</p><div class="theory-hero-actions"><button class="button button-primary" data-action="theory-continue">${icon("play")} 继续上次学习</button><button class="button button-secondary" data-action="theory-open-first">${icon("book")} 从第一阶段开始</button></div></div>
        <div class="theory-summary"><div class="theory-summary-ring" style="--ring-progress:${overall.percent}%"><strong>${overall.percent}%</strong><span>理论完成</span></div><div class="theory-stat-grid"><div><strong>${overall.total}</strong><span>概念总数</span></div><div><strong>${overall.learning}</strong><span>学习中</span></div><div><strong>${overall.done}</strong><span>已学完</span></div><div><strong>${overall.mastered}</strong><span>已掌握</span></div></div></div>
      </section>
      <section class="theory-controls">
        <label class="theory-search"><span>${icon("search")} 搜索概念</span><input id="theorySearch" type="search" value="${escapeHtml(q)}" placeholder="搜索名称、定义、应用场景…" autocomplete="off" /></label>
        <label class="theory-status-filter"><span>学习状态</span><select id="theoryStatusFilter" data-theory-status-filter>${statusOptions}</select></label>
        <div class="theory-view-actions"><button class="text-link" data-action="theory-expand-all">展开全部</button><button class="text-link" data-action="theory-collapse-all">收起全部</button>${q || stageFilter !== "all" || statusFilter !== "all" ? `<button class="text-link" data-action="theory-clear-filters">清除筛选</button>` : ""}</div>
        <div class="theory-stage-filters">${stageButtons}</div>
      </section>
      <div class="theory-results-note"><span>共 ${overall.total} 个理论概念，覆盖 8 个阶段</span><span>仅理论学习进度独立保存</span></div>
      <div class="theory-stages">${stageHtml || `<div class="theory-empty">${icon("search")}<strong>没有匹配的概念</strong><p>尝试更换关键词或清除筛选条件。</p><button class="button button-secondary" data-action="theory-clear-filters">清除筛选</button></div>`}</div>
      ${visibleStages ? "" : ""}
    </div>`;
  }

  function section(title, body, className = "") {
    return `<section class="theory-article-section ${className}"><h3>${escapeHtml(title)}</h3>${body}</section>`;
  }

  function renderDetail({ concept, progress, Icon, previous, next }) {
    if (!concept) return `<div class="theory-empty">概念不存在。</div>`;
    const icon = typeof Icon === "function" ? Icon : () => "";
    const status = getStatus(progress, concept.id);
    const record = progress.concepts[concept.id] || {};
    const stage = conceptById.get(concept.id)?.stageId ? DATA.stages.find((item) => item.id === concept.stageId) : null;
    const stats = stageStats(concept.stageId, progress);
    const related = [...new Set([...(concept.prerequisiteIds || []), ...(concept.relatedIds || [])])].map((id) => conceptById.get(id)).filter(Boolean);
    const statusButtons = Object.entries(STATUS).map(([value, item]) => `<button class="theory-status-option ${status === value ? "is-active" : ""}" data-action="theory-set-status" data-concept="${concept.id}" data-status="${value}">${item.label}</button>`).join("");
    const lineNotes = (concept.lineExplanations || []).length ? `<ol class="theory-line-notes">${concept.lineExplanations.map((line) => `<li>${escapeHtml(line)}</li>`).join("")}</ol>` : "";
    const relatedHtml = related.length ? `<div class="theory-related-list">${related.map((item) => `<button type="button" class="theory-related-item" data-action="theory-open" data-concept="${item.id}"><span>${escapeHtml(item.stageTitle)}</span><strong>${escapeHtml(item.title)}</strong><small>${item.minutes} 分钟</small></button>`).join("")}</div>` : `<p class="muted">本概念暂未配置关联条目。</p>`;
    return `<div class="theory-detail">
      <div class="theory-detail-toolbar"><button class="text-link" data-action="theory-back">${icon("arrowLeft")} 返回概念总览</button><span>纯理论 · 不计入题目能力画像</span></div>
      <header class="theory-detail-head"><div class="theory-detail-kicker"><span>S${stage?.number || ""}.${String(concept.order).padStart(2, "0")}</span><span>${escapeHtml(stage?.title || "")}</span>${concept.focus ? "<b>重点概念</b>" : ""}</div><h2>${escapeHtml(concept.title)}</h2><p>${escapeHtml(concept.definition)}</p><div class="theory-detail-meta"><span class="tag ${concept.level === "L4" ? "tag-accent" : concept.level === "L3" ? "tag-gold" : "tag-green"}">${escapeHtml(concept.level)}</span><span class="tag">${concept.minutes} 分钟</span>${statusBadge(status)}</div></header>
      <div class="theory-detail-layout"><main class="theory-detail-main">
        ${section("概念定义", `<p>${escapeHtml(concept.definition)}</p>`)}
        ${section("通俗解释", `<p>${escapeHtml(concept.plainExplanation)}</p>`)}
        ${section("核心原理", `<ul class="theory-point-list">${(concept.corePrinciples || []).map((point) => `<li>${escapeHtml(point)}</li>`).join("")}</ul>`)}
        ${section("语法形式", `<pre class="theory-syntax"><code>${escapeHtml(concept.syntax)}</code></pre>`)}
        ${section("完整示例", `<div class="theory-code-head"><span>${icon("terminal")} 示例代码</span><span>C11</span></div><pre class="theory-code"><code>${escapeHtml(concept.codeExample)}</code></pre>`)}
        ${lineNotes ? section("代码逐行解释", lineNotes) : ""}
        ${concept.memoryDiagram ? section("内存示意图", `<pre class="theory-memory">${escapeHtml(concept.memoryDiagram)}</pre>`, "is-memory") : ""}
        ${concept.execution ? section("执行过程分析", `<p>${escapeHtml(concept.execution)}</p>`) : ""}
        ${section("易错点", `<ul class="theory-warning-list">${(concept.commonMistakes || []).map((point) => `<li>${escapeHtml(point)}</li>`).join("")}</ul>`)}
        ${concept.wrongExample ? section("常见错误示例", `<pre class="theory-code is-wrong"><code>${escapeHtml(concept.wrongExample)}</code></pre>`) : ""}
        ${concept.correctExample ? section("正确示例", `<pre class="theory-code is-correct"><code>${escapeHtml(concept.correctExample)}</code></pre>`) : ""}
        ${section("相似概念对比", `<p>${escapeHtml(concept.comparison)}</p>`)}
        ${section("实际应用场景", `<div class="theory-app-list">${(concept.applications || []).map((item) => `<span>${escapeHtml(item)}</span>`).join("") || "<span>结合课程项目和工程上下文理解。</span>"}</div>`)}
        ${section("相关知识点", relatedHtml)}
        ${section("本节核心总结", `<div class="theory-summary-callout">${icon("brain")}<p>${escapeHtml(concept.summary)}</p></div>`, "is-summary")}
      </main><aside class="theory-detail-side">
        <section class="theory-side-card"><h3>学习状态</h3><div class="theory-status-grid">${statusButtons}</div><p>${record.lastStudiedAt ? `上次学习：${formatDate(record.lastStudiedAt)}` : "尚未记录学习时间"}</p></section>
        <section class="theory-side-card"><h3>阶段进度</h3><div class="theory-side-stage"><strong>${escapeHtml(stage?.title || "")}</strong><span>${stats.done} / ${stats.total} 已学完</span></div>${progressBar(stats.percent, stage?.focus ? "is-core" : "")}<p>${stats.percent}% 完成 · 预计 ${stage?.estimatedMinutes || 0} 分钟</p></section>
        ${related.length ? `<section class="theory-side-card"><h3>相关知识</h3><div class="theory-side-links">${related.map((item) => `<button data-action="theory-open" data-concept="${item.id}">${escapeHtml(item.title)}</button>`).join("")}</div></section>` : ""}
        <section class="theory-side-card theory-nav-card"><h3>继续阅读</h3><div class="theory-detail-nav">${previous ? `<button data-action="theory-open" data-concept="${previous.id}"><span>上一个</span><strong>${escapeHtml(previous.title)}</strong></button>` : ""}${next ? `<button data-action="theory-open" data-concept="${next.id}"><span>下一个</span><strong>${escapeHtml(next.title)}</strong></button>` : ""}</div></section>
      </aside></div>
    </div>`;
  }

  function getConcept(id) { return conceptById.get(id) || null; }
  function getNeighbors(id) {
    const index = DATA.concepts.findIndex((concept) => concept.id === id);
    return { previous: index > 0 ? DATA.concepts[index - 1] : null, next: index >= 0 && index < DATA.concepts.length - 1 ? DATA.concepts[index + 1] : null };
  }
  function firstConcept() { return DATA.concepts[0] || null; }

  window.CGTheoryCenter = { loadProgress, saveProgress, getStatus, markStudied, setStatus, stageStats, overallStats, renderOverview, renderDetail, getConcept, getNeighbors, firstConcept };
})();