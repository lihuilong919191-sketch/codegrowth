(() => {
  "use strict";

  const BANK = window.CODEGROWTH_BANK;
  const THEORY_UI = window.CGTheoryCenter;
  if (!BANK || !THEORY_UI) {
    document.getElementById("app").innerHTML = '<section class="page-content"><div class="empty-state">学习数据未载入，请通过本地服务器打开原型。</div></section>';
    return;
  }

  const ICONS = {
    home: '<path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10.5V20h13v-9.5"/><path d="M9.5 20v-6h5v6"/>',
    scan: '<path d="M8 3H4a1 1 0 0 0-1 1v4M16 3h4a1 1 0 0 1 1 1v4M21 16v4a1 1 0 0 1-1 1h-4M8 21H4a1 1 0 0 1-1-1v-4"/><path d="M8 12h8M12 8v8"/>',
    radar: '<path d="M12 3a9 9 0 1 0 9 9"/><path d="M12 7a5 5 0 1 0 5 5"/><path d="M12 12 19 5"/><circle cx="12" cy="12" r="1"/>',
    map: '<path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3z"/><path d="M9 3v15M15 6v15"/>',
    book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 0 4 22z"/><path d="M4 5.5V22M8 7h8M8 11h8"/>',
    message: '<path d="M21 12a8 8 0 0 1-8 8H5l-2 2v-7a8 8 0 0 1 8-8h2a8 8 0 0 1 8 5z"/><path d="M8 11h8M8 15h5"/>',
    agent: '<rect x="4" y="6" width="16" height="13" rx="3"/><path d="M9 6V3h6v3M8 11h.01M16 11h.01M8 15h8"/>',
    more: '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
    pulse: '<path d="M3 12h4l2-6 4 12 2-6h6"/>',
    bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/>',
    shield: '<path d="M12 3 20 6v5c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6z"/><path d="m9 12 2 2 4-5"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    arrow: '<path d="M5 12h14M14 7l5 5-5 5"/>',
    chevron: '<path d="m9 6 6 6-6 6"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    minus: '<path d="M5 12h14"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    upload: '<path d="M12 16V4M8 8l4-4 4 4"/><path d="M4 15v4a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-4"/>',
    code: '<path d="m8 8-4 4 4 4M16 8l4 4-4 4M14 4l-4 16"/>',
    test: '<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3l-5-9V3"/><path d="M8 15h8"/>',
    play: '<path d="m8 5 11 7-11 7z"/>',
    pause: '<path d="M8 5v14M16 5v14"/>',
    lock: '<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    file: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',
    alert: '<path d="M12 3 2.5 20h19z"/><path d="M12 9v5M12 17h.01"/>',
    brain: '<path d="M9 4a3 3 0 0 0-5 2 3 3 0 0 0-1 5 3 3 0 0 0 2 5 3 3 0 0 0 4 2V4zM15 4a3 3 0 0 1 5 2 3 3 0 0 1 1 5 3 3 0 0 1-2 5 3 3 0 0 1-4 2V4z"/>',
    terminal: '<path d="m4 7 5 5-5 5M11 17h9"/>',
    refresh: '<path d="M20 11a8 8 0 0 0-14.7-4L3 10M3 4v6h6M4 13a8 8 0 0 0 14.7 4L21 14m0 6v-6h-6"/>',
    filter: '<path d="M4 6h16M7 12h10M10 18h4"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2.8 2.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6v.2h-4V21a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1L4.2 17l.1-.1a1.7 1.7 0 0 0 .3-1.9A1.7 1.7 0 0 0 3 14H2.8v-4H3a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9L4.2 7 7 4.2l.1.1a1.7 1.7 0 0 0 1.9.3A1.7 1.7 0 0 0 10 3V2.8h4V3a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1L19.8 7l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.2v4H21a1.7 1.7 0 0 0-1.6 1z"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    eye: '<path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12z"/><circle cx="12" cy="12" r="2.5"/>',
    send: '<path d="m3 3 18 9-18 9 4-9zM7 12h14"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
    arrowLeft: '<path d="M19 12H5M10 7l-5 5 5 5"/>'
  };

  const ROUTES = {
    start: "初始测评",
    home: "学习与画像",
    assessment: "能力评测",
    route: "学习路线",
    learning: "C 语言学习",
    tutor: "AI 编程导师",
    agent: "Agent 工作中心"
  };

  const API_CONFIG_KEY = "cg-api-config";
  const DEFAULT_API_BASE = "https://api.openai.com/v1";
  const DEFAULT_API_MODEL = "gpt-4.1-mini";
  const ASSESSMENT_PROGRESS_KEY = "cg-assessment-progress";
  const ASSESSMENT_HISTORY_KEY = "cg-assessment-history";
  const ASSESSMENT_MODE_KEY = "cg-assessment-mode";
  const LEARNING_EVIDENCE_KEY = "cg-learning-evidence";
  function loadApiConfig() {
    try {
      const saved = JSON.parse(sessionStorage.getItem(API_CONFIG_KEY) || "null");
      return saved?.apiKey ? saved : null;
    } catch {
      return null;
    }
  }
  const SECURE_DB_NAME = "codegrowth-secure-vault";
  const SECURE_STORE_NAME = "credentials";
  const SECURE_RECORD_ID = "api-config";
  let secureDbPromise = null;
  function openSecureDb() {
    if (!("indexedDB" in window) || !window.crypto?.subtle) return Promise.reject(new Error("当前浏览器不支持 WebCrypto 安全存储。"));
    if (secureDbPromise) return secureDbPromise;
    secureDbPromise = new Promise((resolve, reject) => {
      const request = indexedDB.open(SECURE_DB_NAME, 1);
      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains(SECURE_STORE_NAME)) db.createObjectStore(SECURE_STORE_NAME);
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error || new Error("无法打开安全存储。"));
    });
    return secureDbPromise;
  }
  async function saveSecureApiConfig(config) {
    const db = await openSecureDb();
    const key = await crypto.subtle.generateKey({ name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const encoded = new TextEncoder().encode(JSON.stringify(config));
    const cipher = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, encoded);
    await new Promise((resolve, reject) => {
      const tx = db.transaction(SECURE_STORE_NAME, "readwrite");
      tx.objectStore(SECURE_STORE_NAME).put({ key, iv, cipher }, SECURE_RECORD_ID);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error || new Error("无法保存加密凭据。"));
    });
  }
  async function loadSecureApiConfig() {
    try {
      const db = await openSecureDb();
      const record = await new Promise((resolve, reject) => {
        const tx = db.transaction(SECURE_STORE_NAME, "readonly");
        const request = tx.objectStore(SECURE_STORE_NAME).get(SECURE_RECORD_ID);
        request.onsuccess = () => resolve(request.result || null);
        request.onerror = () => reject(request.error || new Error("无法读取加密凭据。"));
      });
      if (!record?.key || !record?.iv || !record?.cipher) return null;
      const plain = await crypto.subtle.decrypt({ name: "AES-GCM", iv: record.iv }, record.key, record.cipher);
      return JSON.parse(new TextDecoder().decode(plain));
    } catch {
      return null;
    }
  }
  async function clearSecureApiConfig() {
    try {
      const db = await openSecureDb();
      await new Promise((resolve, reject) => {
        const tx = db.transaction(SECURE_STORE_NAME, "readwrite");
        tx.objectStore(SECURE_STORE_NAME).delete(SECURE_RECORD_ID);
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error || new Error("无法清除安全凭据。"));
      });
    } catch {}
  }
  let apiConfig = { serverProxy: true, baseUrl: "/api/model", model: "deepseek-flash", reasoningEffort: "low", sandboxUrl: "/api/sandbox/run" };
  const desktopBridge = window.CodeGrowthDesktop || null;
  const dimensions = [
    { key: "concept", label: "概念理解", value: 0 },
    { key: "tracing", label: "代码追踪", value: 0 },
    { key: "repair", label: "诊断改错", value: 0 },
    { key: "implementation", label: "编码实现", value: 0 },
    { key: "robustness", label: "边界与测试", value: 0 },
    { key: "algorithm", label: "算法与复杂度", value: 0 }
  ];

  const baseDimensionValues = dimensions.map((dimension) => dimension.value);
  const aiSkills = [
    { label: "问题拆解", value: 0 },
    { label: "提示表达", value: 0 },
    { label: "结果验证", value: 0 },
    { label: "代码主导权", value: 0 }
  ];

  function loadLearningEvidence() {
    try {
      const stored = JSON.parse(localStorage.getItem(LEARNING_EVIDENCE_KEY) || "[]");
      return Array.isArray(stored)
        ? stored.filter((record) => record && typeof record === "object" && record.completedAt).slice(-100)
        : [];
    } catch {
      return [];
    }
  }

  function saveLearningEvidence(records) {
    try { localStorage.setItem(LEARNING_EVIDENCE_KEY, JSON.stringify(records.slice(-100))); } catch {}
  }

  function evidenceScore(record) {
    const level = Number(String(record?.level || "L1").replace(/\D/g, "")) || 1;
    if (record?.correct === true) return Math.min(100, 62 + level * 6);
    if (record?.correct === false) return Math.max(20, 34 + level * 2);
    return Math.max(30, 48 + level * 3);
  }

  function applyEvidenceScores(records = loadLearningEvidence()) {
    dimensions.forEach((dimension) => {
      const matched = records
        .filter((record) => Array.isArray(record.dimensions) && record.dimensions.includes(dimension.key))
        .slice(-12);
      dimension.value = matched.length
        ? Math.round(matched.reduce((sum, record) => sum + evidenceScore(record), 0) / matched.length)
        : 0;
    });
  }

  function applySavedProfileValues(profile) {
    if (!profile || !Array.isArray(profile.values) || profile.values.length !== dimensions.length) return false;
    dimensions.forEach((dimension, index) => {
      const value = Number(profile.values[index]);
      dimension.value = Number.isFinite(value) ? Math.max(0, Math.min(100, Math.round(value))) : 0;
    });
    return true;
  }

  function resetEmptyAnalysis() {
    dimensions.forEach((dimension) => { dimension.value = 0; });
    aiSkills.forEach((skill) => { skill.value = 0; });
  }

  function buildEvidenceSummary(records) {
    const graded = records.filter((record) => typeof record.correct === "boolean");
    const correctCount = graded.filter((record) => record.correct).length;
    const conceptResults = graded.filter((record) => Array.isArray(record.dimensions) && record.dimensions.includes("concept"));
    const codingResults = graded.filter((record) => Array.isArray(record.dimensions) && record.dimensions.some((key) => ["repair", "implementation", "robustness", "algorithm"].includes(key)));
    const conceptRate = conceptResults.length ? Math.round(conceptResults.filter((record) => record.correct).length / conceptResults.length * 100) : 0;
    const codingRate = codingResults.length ? Math.round(codingResults.filter((record) => record.correct).length / codingResults.length * 100) : 0;
    const weakPoints = dimensions.filter((dimension) => dimension.value > 0).sort((a, b) => a.value - b.value).slice(0, 3).map((dimension) => dimension.label);
    return {
      score: correctCount,
      total: graded.length || records.length,
      gradedCount: graded.length,
      conceptRate,
      codingRate,
      evidenceCount: records.length,
      profileTraits: ["真实作答已记录", "分析已启用", "继续补充证据"],
      advice: {
        title: graded.length ? "真实作答分析已启用" : "真实练习已记录，等待可判分证据",
        summary: graded.length
          ? `你已完成 ${records.length} 道真实题目，其中 ${graded.length} 道获得可判分结果。当前分析只基于这些作答，继续练习后会继续更新。`
          : `你已完成 ${records.length} 道真实题目并记录了作答。当前题目没有自动判分，因此图表只显示活动证据，不伪造正确率。`,
        weakPoints: weakPoints.length ? weakPoints : ["继续练习后更新"],
        nextStep: "优先完成同知识点的一道新题，再回到学习首页查看更新。"
      }
    };
  }

  function buildEvidenceLearningQueue(records) {
    const latest = records[records.length - 1];
    if (!latest) return [];
    const sourceItem = getItem(latest.itemId);
    const dimensionKeys = Array.isArray(latest.dimensions) ? latest.dimensions : [];
    const matching = BANK.items
      .filter((item) => item.id !== latest.itemId && Array.isArray(item.dimensions) && item.dimensions.some((key) => dimensionKeys.includes(key)))
      .sort((a, b) => String(a.difficulty).localeCompare(String(b.difficulty)));
    const nextItem = matching[0] || BANK.items.find((item) => item.id !== latest.itemId) || sourceItem;
    const secondItem = matching[1] || nextItem;
    const reviewItem = sourceItem || nextItem;
    if (!nextItem) return [];
    return [
      { title: "继续完成同知识点练习", detail: `基于 ${latest.title || latest.itemId} 的真实作答继续积累证据。`, status: "进行中", action: "practice", itemId: nextItem.id },
      { title: "复盘本题的边界与错误", detail: "回看刚完成的题目，说明一个边界条件和一个可能出错的位置。", status: "待开始", action: "review", itemId: reviewItem.id },
      { title: "积累更多证据后做阶段复测", detail: "完成更多真实题目后，再生成更稳定的能力判断。", status: "待安排", action: "retest", itemId: secondItem.id }
    ];
  }

  function buildEvidenceTrend(records, fallback = 0) {
    const recent = records.slice(-7);
    if (!recent.length) return Array(7).fill(fallback);
    const values = recent.map((_, index) => {
      const subset = recent.slice(0, index + 1);
      return Math.round(subset.reduce((sum, record) => sum + evidenceScore(record), 0) / subset.length);
    });
    while (values.length < 7) values.unshift(values[0] || fallback);
    return values;
  }

  function recordLearningEvidence({ itemId, title, source = "practice", dimensions: evidenceDimensions = [], correct = null, level = "L1" }) {
    const validKeys = new Set(dimensions.map((dimension) => dimension.key));
    const normalizedDimensions = [...new Set(evidenceDimensions.filter((key) => validKeys.has(key)))];
    if (!normalizedDimensions.length) return loadLearningEvidence();
    const records = loadLearningEvidence();
    records.push({
      id: `evidence-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      itemId: String(itemId || ""),
      title: String(title || "真实练习"),
      source,
      dimensions: normalizedDimensions,
      correct: typeof correct === "boolean" ? correct : null,
      level,
      completedAt: new Date().toISOString()
    });
    const trimmed = records.slice(-100);
    saveLearningEvidence(trimmed);
    applyEvidenceScores(trimmed);
    return trimmed;
  }

  const initialSavedProfile = (() => {
    try { return JSON.parse(localStorage.getItem("cg-generated-profile") || "null"); } catch { return null; }
  })();
  if (!applySavedProfileValues(initialSavedProfile)) applyEvidenceScores(loadLearningEvidence());

  const generatedKnowledgeQuestions = [
    {
      id: "kg-01",
      point: "整数类型与 sizeof",
      difficulty: "L1",
      prompt: "C 标准能够可靠保证的整数类型性质是哪一项？",
      options: ["int 一定占用 4 字节", "char 一定占用 1 字节，sizeof 的单位是 char 的字节数", "long 一定比 int 更宽", "unsigned int 一定占用 2 字节"],
      correctIndex: 1,
      explanation: "C 标准保证 sizeof(char) == 1；int、long 的具体宽度由实现决定，只保证最小范围和相对顺序。"
    },
    {
      id: "kg-02",
      point: "整数除法",
      difficulty: "L2",
      prompt: "在 C99 及以后的标准中，两个整数进行除法时，结果的小数部分如何处理？",
      options: ["四舍五入到最近整数", "向零截断", "总是向下取整", "自动转换为浮点数"],
      correctIndex: 1,
      explanation: "整数除法结果仍为整数，C99 起要求商向零截断；除法和转换是先后两个步骤。"
    },
    {
      id: "kg-03",
      point: "逻辑运算符",
      difficulty: "L1",
      prompt: "关于逻辑与运算符 &&，下列说法正确的是？",
      options: ["左右两边总会被完整求值", "左侧为假时右侧可能不会被求值", "只能用于整数运算", "优先级低于赋值运算符"],
      correctIndex: 1,
      explanation: "&& 具有短路语义：左侧为假时，右侧不会继续求值。"
    },
    {
      id: "kg-04",
      point: "存储期与生命周期",
      difficulty: "L2",
      prompt: "函数内部用 static 修饰的局部变量，其生命周期是什么？",
      options: ["每次函数调用重新创建", "只在当前代码块内短暂存在", "贯穿整个程序执行期", "由调用栈自动决定"],
      correctIndex: 2,
      explanation: "static 局部变量具有静态存储期，整个程序运行期间都存在，并且只初始化一次。"
    },
    {
      id: "kg-05",
      point: "数组与指针",
      difficulty: "L2",
      prompt: "在多数表达式中，数组名会发生什么转换？",
      options: ["转换为数组首元素的指针", "始终转换为整数", "自动复制整个数组", "转换为数组最后一个元素的地址"],
      correctIndex: 0,
      explanation: "数组名在多数表达式中退化为指向首元素的指针，但它本身不是可修改的指针变量。"
    },
    {
      id: "kg-06",
      point: "const 与指针",
      difficulty: "L2",
      prompt: "声明 const int *p 时，const 直接约束的是什么？",
      options: ["p 这个指针变量不能改变", "通过 p 不能修改它所指向的 int", "p 必须指向常量表达式", "p 只能指向 char"],
      correctIndex: 1,
      explanation: "const int *p 表示“指向只读 int 的指针”；指针 p 本身仍可被修改。"
    },
    {
      id: "kg-07",
      point: "const 与指针",
      difficulty: "L2",
      prompt: "声明 int * const p 时，哪一部分不能被修改？",
      options: ["p 指向的 int", "p 中保存的地址", "p 所指对象的类型", "sizeof(p) 的结果"],
      correctIndex: 1,
      explanation: "int * const p 表示 p 是指针常量，初始化后不能再指向其他对象，但可以通过 p 修改目标值。"
    },
    {
      id: "kg-08",
      point: "sizeof 运算符",
      difficulty: "L2",
      prompt: "关于 sizeof 运算符，下列说法正确的是？",
      options: ["它返回结果类型 size_t", "它会执行括号中的表达式", "它只用于数组", "它返回的是元素个数"],
      correctIndex: 0,
      explanation: "sizeof 的结果类型是 size_t，单位是字节；一般情况下不会执行用于确定类型的表达式。"
    },
    {
      id: "kg-09",
      point: "volatile 限定符",
      difficulty: "L3",
      prompt: "volatile 限定符主要向编译器表达什么？",
      options: ["变量只能被一个线程访问", "变量的值可能在正常控制流之外改变", "变量一定存放在寄存器中", "变量不能被初始化"],
      correctIndex: 1,
      explanation: "volatile 提示编译器每次访问都应重新读取或写入，不能随意省略或合并这些访问。"
    },
    {
      id: "kg-10",
      point: "预处理与宏",
      difficulty: "L2",
      prompt: "与 const 变量相比，#define 定义的常量最本质的区别是什么？",
      options: ["宏在预处理阶段进行文本替换", "宏有严格的类型检查", "宏只能保存整数", "宏一定占用静态存储空间"],
      correctIndex: 0,
      explanation: "#define 由预处理器做文本替换，不经过类型检查；const 变量则参与正常的编译和类型系统。"
    }
  ];
  const mapStatus = {
    C01: "complete", C02: "complete", C03: "partial", C04: "partial", C05: "partial",
    C06: "locked", C07: "complete", C08: "partial", C09: "partial", C10: "locked",
    C11: "locked", C12: "locked", C13: "locked", C14: "locked", C15: "locked",
    C16: "locked", C17: "locked", C18: "locked", C19: "locked", C20: "locked"
  };

  const mapPositions = {
    C01: [9, 72], C02: [19, 58], C03: [31, 55], C04: [24, 31], C05: [41, 25],
    C06: [51, 13], C07: [47, 56], C08: [58, 49], C09: [38, 80], C10: [58, 76],
    C11: [72, 65], C12: [83, 76], C13: [72, 27], C14: [85, 31], C15: [85, 14],
    C16: [68, 89], C17: [91, 54], C18: [95, 18], C19: [95, 68], C20: [88, 89]
  };

  const mapLinks = [
    ["C01", "C02"], ["C02", "C03"], ["C03", "C04"], ["C04", "C05"], ["C05", "C06"],
    ["C03", "C07"], ["C07", "C08"], ["C08", "C13"], ["C07", "C09"], ["C09", "C10"],
    ["C10", "C11"], ["C11", "C12"], ["C05", "C13"], ["C13", "C14"], ["C14", "C15"],
    ["C09", "C16"], ["C11", "C17"], ["C13", "C18"], ["C17", "C19"], ["C19", "C20"]
  ];

  const evidenceItems = [
    {
      id: "ev-01",
      title: "闰年条件修复",
      source: "代码修复 · CG-C03-03 · 12 月 1 日",
      verdict: "候选中",
      detail: "识别出运算符优先级问题，但第一次修复遗漏了 400 年规则。第二版通过 6 个边界用例，因此计入“诊断改错”正证据。",
      dimension: "诊断改错 / 边界与测试",
      confidence: "中",
      correction: "如果这次修改来自外部提示，可改为“协作完成”。"
    },
    {
      id: "ev-02",
      title: "二级指针置空",
      source: "现场编程 · CG-C09-03 · 11 月 30 日",
      verdict: "待补证",
      detail: "能说明“函数拿到的是副本”，但第一次仍只传入 int*。当前只形成部分证据，不直接下调画像。",
      dimension: "概念理解 / 编码实现",
      confidence: "低",
      correction: "如果你已能独立完成，可补充一次无辅助复测。"
    },
    {
      id: "ev-03",
      title: "知识测试：指针与 const",
      source: "知识测试 · 18 题 · 11 月 28 日",
      verdict: "已确认",
      detail: "const 修饰位置判断正确，指针步长题有 2 题误判。证据经过多题交叉验证，已用于画像更新。",
      dimension: "概念理解",
      confidence: "高",
      correction: "如题目理解存在歧义，可提交纠正理由。"
    },
    {
      id: "ev-04",
      title: "AI 辅助后的代码验证",
      source: "现场编程 · CG-C04-04 · 11 月 27 日",
      verdict: "已记录",
      detail: "使用 AI 解释根因后自行重写循环边界，并添加了 n≤1 的检查。辅助程度记录为“第 2 层”，未强制答辩验证。",
      dimension: "AI 协作 / 边界与测试",
      confidence: "中",
      correction: "可把本次记录改为“独立完成”或“主要依赖 AI”。"
    }
  ];

  const learningPath = [
    { id: "C03", title: "分支结构与逻辑判断", meta: "条件组合、switch、闰年与日期边界", progress: 82 },
    { id: "C09", title: "指针、地址与 const", meta: "值传递、二级指针、只读视图", progress: 46 },
    { id: "C16", title: "调试、未定义行为与测试", meta: "边界用例、编译器反馈、回归验证", progress: 18 }
  ];

  const wrongAnswerRecords = [
    {
      id: "wa-01",
      itemId: "CG-C03-03",
      title: "闰年条件被写成“或”关系",
      source: "CG-C03-03 · 代码修复",
      errorType: "boundary",
      errorLabel: "边界条件",
      severity: "高频",
      difficulty: "L2",
      question: "修复 is_leap 函数：能被 4 整除且不能被 100 整除，或能被 400 整除的年份才是闰年。",
      userAnswer: "return y % 4 == 0 || y % 100 != 0 || y % 400 == 0;",
      correctAnswer: "return (y % 4 == 0 && y % 100 != 0) || y % 400 == 0;",
      answerMode: "code",
      diagnosis: "单看每个条件都能理解，但把“例外条件”误写成了并列的充分条件，导致 1900 等非闰年通过。",
      rootCause: "复合条件中的互斥关系没有转成真值表，也没有用 1900 / 2000 这组边界输入验证。",
      evidence: "知识测试 2 题；代码修复 1 次；缺少世纪年对照用例",
      knowledge: ["逻辑运算符", "闰年", "边界测试"],
      nextStep: "先列出 1900、2000、2024、2023 的真值表，再做 3 道条件组合题和 1 次无提示复测。",
      confidence: 92,
      status: "待复测",
      practiceIds: ["CG-C03-03", "CG-C03-04"]
    },
    {
      id: "wa-02",
      itemId: "CG-C09-03",
      title: "函数内修改的是指针副本",
      source: "CG-C09-03 · 现场编程",
      errorType: "concept",
      errorLabel: "指针语义",
      severity: "重复出现",
      difficulty: "L3",
      question: "编写 clear 函数，把调用者持有的 int* 指针置为 NULL。",
      userAnswer: "void clear(int *p) {\n    p = NULL;\n}",
      correctAnswer: "void clear(int **pp) {\n    if (pp) *pp = NULL;\n}",
      answerMode: "code",
      diagnosis: "你知道函数参数按值传递，但还没有把它应用到“指针变量本身”上，修改的是函数内的局部副本。",
      rootCause: "混淆了“指针指向的对象”和“指针变量自身的地址”，因此没有传入 int**。",
      evidence: "现场编程 1 次；AI 辅助层级 2；复测尚未完成",
      knowledge: ["值传递", "二级指针", "函数参数"],
      nextStep: "画出 p、&p、*pp 三个地址关系，再手写两次 clear 与 reset 的对照代码。",
      confidence: 88,
      status: "待复测",
      practiceIds: ["CG-C09-03", "CG-C09-04"]
    },
    {
      id: "wa-03",
      itemId: "CG-C02-02",
      title: "整数除法先截断再赋值",
      source: "CG-C02-02 · 输出预测",
      errorType: "tracing",
      errorLabel: "表达式求值",
      severity: "概念混淆",
      difficulty: "L2",
      question: "预测程序输出：两处都输出 a 除以 b 的结果，但第一处先赋给 double。",
      userAnswer: "2.5 2.5",
      correctAnswer: "2.0 2.5",
      answerMode: "text",
      diagnosis: "你看到了 double 接收结果，却忽略了整数除法在执行前已经完成截断。",
      rootCause: "求值顺序判断错误：先算 a / b，再把结果转换为 double，而不是先把操作数转成 double。",
      evidence: "输出预测 2 题；同类整数除法错误出现 2 次",
      knowledge: ["整数除法", "显式转换", "求值顺序"],
      nextStep: "比较 (double)a / b 与 (double)(a / b)，再完成 2 道输出追踪题。",
      confidence: 84,
      status: "待复测",
      practiceIds: ["CG-C02-02", "CG-C02-03"]
    },
    {
      id: "wa-04",
      itemId: "CG-C04-04",
      title: "试除边界漏掉完全平方数",
      source: "CG-C04-04 · 代码修复",
      errorType: "boundary",
      errorLabel: "边界条件",
      severity: "低频但高风险",
      difficulty: "L4",
      question: "判断一个 long long 整数是否为素数，并处理 0、1、完全平方数与极大输入。",
      userAnswer: "for (int d = 2; d * d < n; ++d)",
      correctAnswer: "for (long long d = 2; d * d <= n; ++d)",
      answerMode: "code",
      diagnosis: "主逻辑方向正确，但循环条件和变量类型同时留下了边界缺口。",
      rootCause: "使用 < 而不是 <= 会漏判平方数；int 类型的 d*d 在大输入下还可能溢出。",
      evidence: "代码修复 1 次；边界用例覆盖 1 / 5",
      knowledge: ["循环边界", "完全平方数", "整数溢出"],
      nextStep: "用 4、9、25、2^31-1 附近的数建立测试表，再比较 d*d <= n 的两种安全写法。",
      confidence: 95,
      status: "待复测",
      practiceIds: ["CG-C04-04", "CG-C16-05"]
    }
  ];

  const mistakes = wrongAnswerRecords.map((record) => ({
    id: record.id,
    itemId: record.itemId,
    title: record.title,
    source: record.source,
    reason: `根因：${record.rootCause}`,
    status: record.status
  }));
  const agentLogs = [
    { id: "evt-03", index: "03", title: "合并了两条重复的指针复习任务", time: "09:42", summary: "减少重复练习，保留一次带证据的复测。", why: "两次练习覆盖同一知识点，且难度相同。", evidence: "CG-C09-02 与 CG-C09-03 的错因标签重合 80%。", result: "学习队列从 4 项调整为 3 项。" },
    { id: "evt-02", index: "02", title: "请求确认路线调整", time: "08:15", summary: "建议把边界与测试前置，等待用户确认。", why: "边界与测试连续三次成为最短能力板。", evidence: "最近 9 条证据中，6 条出现边界遗漏或测试不足。", result: "未执行，等待确认。" },
    { id: "evt-01", index: "01", title: "更新能力画像置信度", time: "昨天 21:06", summary: "只更新置信度，未改变六维分数。", why: "新增 3 条来自不同题型的交叉证据。", evidence: "知识测试、代码修复、现场编程各 1 条。", result: "画像置信度从 72% 提升到 78%。" }
  ];

  const state = {
    route: routeFromHash(),
    initialComplete: (() => { try { return localStorage.getItem('cg-initial-complete') === '1'; } catch { return false; } })(),
    routeComplete: (() => { try { return localStorage.getItem('cg-route-unlocked') === '1'; } catch { return false; } })(),
    selectedMap: "C03",
    learningTab: location.hash.split("?")[0] === "#practice" ? "practice" : "knowledge",
    theoryProgress: THEORY_UI.loadProgress(),
    theoryQuery: "",
    theoryStageFilter: "all",
    theoryStatusFilter: "all",
    theoryDetailId: null,
    theoryCollapsedStages: ["s2", "s3", "s4", "s5", "s6", "s7", "s8"],
    practiceFilter: "all",
    practiceChapter: "all",
    trendRange: "30d",
    agentTab: "tasks",
    agentPaused: false,
    wrongAnswerFilter: "all",
    selectedWrongId: "wa-01",
    wrongAnalysisState: "done",
    wrongAnalysisProgress: 100,
    wrongAnalysisRuns: 1,
    wrongTrainingIds: [],
    wrongRetestIds: [],
    knowledgeTestGeneration: 0,
    gradientAssessmentGeneration: 0,
    gradientRequestId: 0,
    skippedItems: [],
    lastTutorTopic: null,
    agentRunState: "idle",
    agentApproved: false,
    agentRejected: false,
    agentTasks: [
      { id: "task-1", title: "边界与测试专项训练", detail: "来自 CG-C03-03 的闰年边界错误", status: "可开始", itemId: "CG-C03-03" },
      { id: "task-2", title: "二级指针概念复盘", detail: "来自现场编程辅助层级记录", status: "待完成", itemId: "CG-C09-03" },
      { id: "task-3", title: "阶段复测", detail: "复测后更新画像与学习路线", status: "待安排", itemId: "CG-C16-05" }
    ],
    agentRunLogs: [],
    proactivePaused: false,
    tutorMessages: [],
    tutorLoading: false,
    agentKnowledgeSummary: null,
    agentKnowledgeLoading: false,
    agentKnowledgeError: null
  };

  function loadAssessmentHistory() {
    try {
      const stored = JSON.parse(localStorage.getItem(ASSESSMENT_HISTORY_KEY) || "[]");
      return Array.isArray(stored) ? stored : [];
    } catch {
      return [];
    }
  }

  function loadAssessmentProgress() {
    try {
      const envelope = JSON.parse(localStorage.getItem(ASSESSMENT_PROGRESS_KEY) || "null");
      const quiz = envelope?.version === 1 ? envelope.quiz : null;
      if (!quiz || !Array.isArray(quiz.questions) || quiz.questions.length !== 10) return null;
      const results = Array.isArray(quiz.results) ? quiz.results.slice(0, quiz.questions.length) : [];
      const rawIndex = Number(quiz.index);
      const index = Number.isInteger(rawIndex) ? Math.max(0, Math.min(rawIndex, quiz.questions.length - 1)) : 0;
      const generation = Number(quiz.generation);
      if (Number.isInteger(generation)) state.gradientAssessmentGeneration = Math.max(state.gradientAssessmentGeneration, generation);
      return {
        ...quiz,
        index,
        selectedIndex: Number.isInteger(quiz.selectedIndex) ? quiz.selectedIndex : null,
        answered: Boolean(quiz.answered),
        grading: false,
        draftCode: typeof quiz.draftCode === "string" ? quiz.draftCode : null,
        submittedCode: typeof quiz.submittedCode === "string" ? quiz.submittedCode : null,
        score: Math.max(0, Math.min(results.length, Number(quiz.score) || 0)),
        results,
        complete: Boolean(quiz.complete) || results.length === quiz.questions.length,
        modelError: quiz.grading ? "上次批改被中断，请重新提交本题。" : (quiz.modelError || null)
      };
    } catch {
      return null;
    }
  }

  function saveAssessmentProgress(quiz = activeGradientQuiz) {
    if (!quiz || !Array.isArray(quiz.questions) || !quiz.questions.length) return;
    localStorage.setItem(ASSESSMENT_PROGRESS_KEY, JSON.stringify({
      version: 1,
      savedAt: new Date().toISOString(),
      quiz
    }));
  }

  function clearAssessmentProgress() {
    activeGradientQuiz = null;
    try {
      localStorage.removeItem(ASSESSMENT_PROGRESS_KEY);
    } catch {}
  }

  function saveAssessmentAttempt(quiz, profile) {
    const history = loadAssessmentHistory();
    const entry = {
      id: quiz.attemptId,
      startedAt: quiz.startedAt || null,
      completedAt: quiz.completedAt || new Date().toISOString(),
      savedAt: new Date().toISOString(),
      score: quiz.score,
      total: quiz.questions.length,
      conceptRate: profile.conceptRate,
      codingRate: profile.codingRate,
      results: quiz.results,
      mistakes: profile.mistakes,
      profile
    };
    const existingIndex = history.findIndex((item) => item.id === entry.id);
    if (existingIndex >= 0) history[existingIndex] = entry;
    else history.push(entry);
    localStorage.setItem(ASSESSMENT_HISTORY_KEY, JSON.stringify(history));
  }

  function assessmentProgressDisplay() {
    const quiz = activeGradientQuiz || loadAssessmentProgress();
    const total = quiz?.questions?.length || 10;
    const completed = quiz ? Math.max(0, Math.min(total, quiz.results?.length || 0)) : 0;
    return {
      completed,
      total,
      percent: total ? Math.round((completed / total) * 100) : 0,
      label: `${completed} / ${total}`
    };
  }

  const app = document.getElementById("app");
  const routeTitle = document.getElementById("routeTitle");
  const sidebar = document.getElementById("sidebar");
  const scrim = document.getElementById("scrim");
  const modalBackdrop = document.getElementById("modalBackdrop");
  const modal = document.getElementById("modal");
  const notificationDrawer = document.getElementById("notificationDrawer");
  let lastFocused = null;
  let currentMapScale = 1;

  function icon(name, className = "") {
    return `<svg class="${className}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name] || ICONS.radar}</svg>`;
  }

  function routeFromHash() {
    const raw = (location.hash || "").replace("#", "").split("?")[0];
    if (raw === "practice") return "learning";
    if (raw === "map") return "route";
    if (raw === "profile") return "home";
    if (ROUTES[raw]) return raw;
    try {
      const initial = localStorage.getItem("cg-initial-complete") === "1";
      const unlocked = localStorage.getItem("cg-route-unlocked") === "1";
      return initial ? "home" : "start";
    } catch {
      return "start";
    }
  }

  function escapeHtml(value) {
    return String(value ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function normalizeApiCredential(value, label = "API 凭据") {
    const cleaned = String(value || "").replace(/[\u200B-\u200D\uFEFF]/g, "").trim();
    if (!cleaned) throw new Error(`${label}不能为空。`);
    if (!/^[\x21-\x7E]+$/.test(cleaned)) {
      throw new Error(`${label}包含中文、全角符号或其他非英文字符。请重新复制纯 ASCII 的密钥，并确保没有隐藏空格。`);
    }
    return cleaned;
  }
  function apiConfigIsReady() {
    return Boolean(apiConfig?.serverProxy || (apiConfig?.baseUrl && apiConfig?.model && (apiConfig?.apiKey || apiConfig?.hasKey || apiConfig?.secure)));
  }

  function apiChatEndpoint(baseUrl) {
    const base = String(baseUrl || DEFAULT_API_BASE).trim().replace(/\/+$/, "");
    return base.endsWith("/chat/completions") ? base : `${base}/chat/completions`;
  }

  function repairJsonControlCharacters(text) {
    let output = "";
    let inString = false;
    let escaped = false;
    for (const char of String(text || "")) {
      if (escaped) {
        output += char;
        escaped = false;
        continue;
      }
      if (char === "\\") {
        output += char;
        escaped = true;
        continue;
      }
      if (char === '"') {
        inString = !inString;
        output += char;
        continue;
      }
      if (inString && char === "\n") { output += "\\n"; continue; }
      if (inString && char === "\r") { output += "\\r"; continue; }
      if (inString && char === "\t") { output += "\\t"; continue; }
      output += char;
    }
    return output;
  }
  function parseModelJson(content) {
    const raw = String(content || "").trim();
    if (!raw) throw new Error("模型返回了空内容。");
    const unfenced = raw.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/i, "").trim();
    try {
      return JSON.parse(unfenced);
    } catch {
      try { return JSON.parse(repairJsonControlCharacters(unfenced)); } catch {}
    }
    const objectStart = unfenced.indexOf("{");
    const arrayStart = unfenced.indexOf("[");
    const starts = [objectStart, arrayStart].filter((index) => index >= 0);
    if (!starts.length) throw new Error("模型返回内容不是有效 JSON。");
    const start = Math.min(...starts);
    const end = unfenced[start] === "[" ? unfenced.lastIndexOf("]") : unfenced.lastIndexOf("}");
    if (end <= start) throw new Error("模型返回的 JSON 不完整。");
    return JSON.parse(unfenced.slice(start, end + 1));
  }

  async function callCodeGrowthModel({ system = "", user = "", messages = null, json = false, temperature = 0.35, maxTokens = 1600 }) {
    if (!apiConfigIsReady()) throw new Error("模型服务暂时不可用，请稍后重试。");
    const requestMessages = Array.isArray(messages) ? messages : [
      ...(system ? [{ role: "system", content: system }] : []),
      { role: "user", content: user }
    ];
    if (desktopBridge?.chatCompletion) {
      const desktopContent = await desktopBridge.chatCompletion({ messages: requestMessages, json, temperature, maxTokens });
      const content = typeof desktopContent === "string" ? desktopContent : String(desktopContent?.content || "");
      if (!content.trim()) throw new Error("桌面端 API 没有返回有效内容。");
      return json ? parseModelJson(content) : content.trim();
    }
    if (apiConfig.serverProxy) {
      const response = await fetch("/api/model/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: requestMessages, json, temperature, maxTokens })
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data?.error || `模型服务请求失败（${response.status}）`);
      const content = String(data?.content || "");
      if (!content.trim()) throw new Error("模型服务没有返回有效内容。");
      return json ? parseModelJson(content) : content.trim();
    }
    const requestApiKey = normalizeApiCredential(apiConfig.apiKey, "API Key");
    const send = async (includeJsonMode) => {
      const payload = {
        model: apiConfig.model,
        messages: requestMessages,
        temperature,
        max_tokens: maxTokens
      };
      if (includeJsonMode && json) payload.response_format = { type: "json_object" };
      return fetch(apiChatEndpoint(apiConfig.baseUrl), {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${requestApiKey}`
        },
        body: JSON.stringify(payload)
      });
    };
    let response = await send(true);
    if (!response.ok && json && [400, 404, 422].includes(response.status)) response = await send(false);
    if (!response.ok) {
      let detail = "";
      try {
        const errorBody = await response.json();
        detail = errorBody?.error?.message || errorBody?.message || "";
      } catch {}
      throw new Error(`API 请求失败（${response.status}）${detail ? `：${detail}` : ""}`);
    }
    const data = await response.json();
    const message = data?.choices?.[0]?.message?.content;
    const content = Array.isArray(message) ? message.map((part) => part?.text || part?.content || "").join("") : String(message || "");
    if (!content.trim()) throw new Error("API 没有返回有效内容。");
    return json ? parseModelJson(content) : content.trim();
  }

  async function callJsonModelWithRetry(options, attempts = 2) {
    let lastError;
    for (let attempt = 0; attempt < attempts; attempt += 1) {
      try {
        return await callCodeGrowthModel({ ...options, json: true });
      } catch (error) {
        lastError = error;
        const retryable = /JSON|空内容|没有返回有效内容/.test(error.message || "");
        if (!retryable || attempt === attempts - 1) throw error;
        await new Promise((resolve) => setTimeout(resolve, 450));
      }
    }
    throw lastError;
  }

  async function verifyApiConfiguration(candidate) {
    if (desktopBridge?.saveAndTestApiConfig) {
      const saved = await desktopBridge.saveAndTestApiConfig(candidate);
      apiConfig = { baseUrl: saved?.baseUrl || candidate.baseUrl, model: saved?.model || candidate.model, hasKey: true, secure: true };
      return true;
    }
    const previous = apiConfig;
    apiConfig = candidate;
    try {
      await callCodeGrowthModel({
        messages: [
          { role: "system", content: "你是 API 连通性检查助手。" },
          { role: "user", content: "只回复 OK" }
        ],
        json: false,
        temperature: 0,
        maxTokens: 8
      });
      return true;
    } catch (error) {
      apiConfig = previous;
      throw error;
    }
  }
  function formatType(type) {
    return ({
      single_choice: "单项选择",
      output_prediction: "输出预测",
      code_repair: "代码修复",
      coding: "编程实现",
      short_answer: "简答 / 设计"
    })[type] || type;
  }

  function difficultyName(level) {
    return ({ L1: "入门", L2: "基础应用", L3: "综合应用", L4: "进阶挑战", L5: "高阶综合" })[level] || level;
  }

  function difficultyClass(level) {
    return level === "L4" || level === "L5" ? "tag-accent" : level === "L3" ? "tag-gold" : "tag-green";
  }

  function getItem(id) {
    return BANK.items.find((item) => item.id === id);
  }

  function getChapter(id) {
    return BANK.chapters.find((chapter) => chapter.id === id);
  }

  function renderStaticIcons() {
    document.querySelectorAll("[data-icon]").forEach((node) => {
      node.innerHTML = icon(node.dataset.icon);
    });
  }

  function pageHeading(context, title, copy, actions = "") {
    return `
      <header class="page-heading">
        <div class="page-heading-copy">
          <p class="context-label">${context}</p>
          <h1>${title}</h1>
          <p>${copy}</p>
        </div>
        ${actions ? `<div class="heading-actions">${actions}</div>` : ""}
      </header>`;
  }

  function lineChart(current, previous, labels) {
    const w = 760, h = 190, left = 22, right = 14, top = 18, bottom = 28;
    const all = [...current, ...previous];
    const min = Math.max(0, Math.min(...all) - 8);
    const max = Math.min(100, Math.max(...all) + 8);
    const px = (i) => left + (i * (w - left - right)) / (current.length - 1);
    const py = (v) => top + ((max - v) / (max - min)) * (h - top - bottom);
    const path = (values) => values.map((v, i) => `${i ? "L" : "M"}${px(i).toFixed(1)} ${py(v).toFixed(1)}`).join(" ");
    const area = `${path(current)} L${px(current.length - 1)} ${h - bottom} L${px(0)} ${h - bottom} Z`;
    const grid = [25, 50, 75, 100].map((tick) => {
      const y = py(tick);
      return `<line x1="${left}" y1="${y}" x2="${w - right}" y2="${y}" stroke="var(--line-soft)" stroke-width="1"/><text x="0" y="${y + 3}" fill="var(--text-faint)" font-size="8">${tick}</text>`;
    }).join("");
    const xLabels = labels.map((label, i) => `<text x="${px(i)}" y="${h - 7}" text-anchor="middle" fill="var(--text-faint)" font-size="8">${label}</text>`).join("");
    const dots = current.map((value, i) => `<circle cx="${px(i)}" cy="${py(value)}" r="3.5" fill="var(--surface)" stroke="var(--accent)" stroke-width="2"><title>${labels[i]}：${value}</title></circle>`).join("");
    return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="能力趋势折线图">
      ${grid}
      <path d="${area}" fill="var(--lime-soft)" opacity=".78"/>
      <path d="${path(previous)}" fill="none" stroke="var(--ink-soft)" stroke-width="1.5" stroke-dasharray="5 5" opacity=".7"/>
      <path d="${path(current)}" fill="none" stroke="var(--accent)" stroke-width="2.5"/>
      ${dots}${xLabels}
    </svg>`;
  }

  function radarChart(values, previousValues) {
    const size = 420, cx = 210, cy = 205, radius = 132;
    const angle = (i) => -Math.PI / 2 + (i * Math.PI * 2) / 6;
    const point = (i, value) => [cx + Math.cos(angle(i)) * radius * value / 100, cy + Math.sin(angle(i)) * radius * value / 100];
    const poly = (vals) => vals.map((value, i) => point(i, value).map((n) => n.toFixed(1)).join(",")).join(" ");
    const grids = [25, 50, 75, 100].map((level) => `<polygon points="${poly([level, level, level, level, level, level])}" fill="none" stroke="var(--line)" stroke-width="${level === 100 ? 1.2 : .65}" opacity="${level === 100 ? .9 : .6}"/>`).join("");
    const axes = dimensions.map((_, i) => {
      const [x, y] = point(i, 100);
      return `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="var(--line)" stroke-width=".7"/>`;
    }).join("");
    const labels = dimensions.map((dimension, i) => {
      const [x, y] = point(i, 123);
      const anchor = Math.abs(x - cx) < 10 ? "middle" : x > cx ? "start" : "end";
      return `<text x="${x}" y="${y}" text-anchor="${anchor}" fill="#ffffff" font-size="13" font-weight="700" font-family="var(--font-body)">${dimension.label}</text><text x="${x}" y="${y + 17}" text-anchor="${anchor}" fill="#d9ebff" font-size="11" font-weight="700" font-family="var(--font-mono)">${values[i]}</text>`;
    }).join("");
    const dots = values.every((value) => value === 0)
      ? `<circle cx="${cx}" cy="${cy}" r="3" fill="var(--lime)" stroke="var(--ink-deep)" stroke-width="1.5"><title>暂无真实作答证据</title></circle>`
      : values.map((value, i) => {
        const [x, y] = point(i, value);
        return `<circle cx="${x}" cy="${y}" r="3" fill="var(--lime)" stroke="var(--ink-deep)" stroke-width="1.5"><title>${dimensions[i].label}：${value}</title></circle>`;
      }).join("");
    return `<svg viewBox="-75 -18 610 496" role="img" aria-label="六维编程能力雷达图" style="overflow:visible">
      ${grids}${axes}
      <polygon points="${poly(previousValues)}" fill="none" stroke="var(--line-strong)" stroke-width="1.2" stroke-dasharray="4 5"/>
      <polygon points="${poly(values)}" fill="var(--lime-soft)" stroke="var(--accent)" stroke-width="2" opacity=".92"/>
      ${dots}${labels}
    </svg>`;
  }

  function sparkline(values) {
    const w = 260, h = 68, min = Math.min(...values) - 3, max = Math.max(...values) + 3;
    const points = values.map((value, i) => {
      const x = (i * w) / (values.length - 1);
      const y = h - 7 - ((value - min) / (max - min)) * (h - 14);
      return [x, y];
    });
    const d = points.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
    return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="最近七次能力变化">
      <path d="${d}" fill="none" stroke="var(--lime)" stroke-width="2"/>
      ${points.slice(-1).map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.5" fill="var(--lime)"/>`).join("")}
    </svg>`;
  }


  async function restorePersistedApiConfig() {
    if (apiConfig?.serverProxy) {
      try {
        const health = await fetch("/api/health", { cache: "no-store" }).then((response) => response.json());
        if (health?.model) apiConfig.model = health.model;
        if (health?.reasoningEffort) apiConfig.reasoningEffort = health.reasoningEffort;
        apiConfig.sandboxUrl = health?.sandboxConfigured ? "/api/sandbox/run" : "";
      } catch {}
      return;
    }
    if (desktopBridge?.getApiConfig) {
      try {
        const config = await desktopBridge.getApiConfig();
        apiConfig = config?.hasKey ? { baseUrl: config.baseUrl, model: config.model, hasKey: true, secure: true } : null;
      } catch {
        apiConfig = null;
      }
      return;
    }
    if (!apiConfig) {
      const secureConfig = await loadSecureApiConfig();
      if (secureConfig?.apiKey) apiConfig = secureConfig;
    }
  }
  async function connectApiConfiguration(button) {
    const baseUrl = document.getElementById("apiBaseUrl")?.value.trim();
    const apiKey = document.getElementById("apiKey")?.value.trim();
    const model = document.getElementById("apiModel")?.value.trim();
    const sandboxUrl = document.getElementById("sandboxUrl")?.value.trim() || "";
    const sandboxToken = document.getElementById("sandboxToken")?.value.trim() || "";
    const secureSave = document.getElementById("apiSecureSave")?.checked ?? true;
    const status = document.getElementById("apiSetupStatus");
    if (!baseUrl || !apiKey || !model) {
      if (status) { status.textContent = "请填写 API Base URL、API Key 和模型名称。"; status.className = "api-setup-status is-error"; }
      return;
    }
    if (sandboxUrl) { try { const parsed = new URL(sandboxUrl); if (!["http:", "https:"].includes(parsed.protocol)) throw new Error(); } catch { if (status) { status.textContent = "沙箱 URL 必须是有效的 http 或 https 地址。"; status.className = "api-setup-status is-error"; } return; } }
    const candidate = { baseUrl, apiKey, model, sandboxUrl, sandboxToken };
    button.disabled = true;
    button.innerHTML = `<span class="agent-spinner"></span> 正在测试连接`;
    if (status) { status.textContent = "正在请求模型服务，请稍候…"; status.className = "api-setup-status is-loading"; }
    try {
      await verifyApiConfiguration(candidate);
      if (!desktopBridge?.saveAndTestApiConfig) {
        apiConfig = candidate;
        if (secureSave) {
          await saveSecureApiConfig(candidate);
          sessionStorage.removeItem(API_CONFIG_KEY);
        } else {
          sessionStorage.setItem(API_CONFIG_KEY, JSON.stringify(candidate));
          await clearSecureApiConfig();
        }
      }
      document.body.classList.remove("api-setup-mode");
      renderRoute();
    } catch (error) {
      if (status) { status.textContent = `连接失败：${error.message}`; status.className = "api-setup-status is-error"; }
      button.disabled = false;
      button.innerHTML = `${icon("shield")} 测试连接并进入应用`;
    }
  }
  function skipInitialAssessment() {
    const evidenceRecords = loadLearningEvidence();
    const savedProfile = (() => {
      try { return JSON.parse(localStorage.getItem("cg-generated-profile") || "null"); } catch { return null; }
    })();
    state.initialComplete = true;
    state.assessmentSkipped = true;
    try {
      localStorage.setItem("cg-initial-complete", "1");
      localStorage.setItem(ASSESSMENT_MODE_KEY, "skipped");
      if (!evidenceRecords.length && !savedProfile) {
        localStorage.removeItem("cg-generated-profile");
        resetEmptyAnalysis();
      }
    } catch {}
    navigate("home");
    showToast(evidenceRecords.length || savedProfile
      ? "已进入自由学习；分析仅基于已有真实作答。"
      : "已跳过初始测评；完成第一道真实题目后才会生成分析。");
  }

  function renderStart() {
    return `
      <div class="page-content onboarding-start">
        <section class="onboarding-hero">
          <p class="context-label">CODEGROWTH · C 语言首版</p>
          <h1>先理解你的能力，<br><span>再开放你的知识世界。</span></h1>
          <p>通过代码上传、知识测试和浏览器现场编程建立真实能力坐标。完成初始画像与学习路线后，知识地图会作为路线的一部分打开。</p>
          <div class="onboarding-actions">
            <button class="button button-primary" data-action="begin-assessment">${icon("scan")} 开始初始测评</button>
            <button class="button button-secondary" data-action="skip-initial-assessment">${icon("arrow")} 跳过测评，先自由学习</button>
            <span class="muted mono">约 2 分钟 · 自由选择</span>
          </div>
          <p class="onboarding-choice-note">你可以先跳过测评。跳过不会生成雷达图或每日推荐；只有提交第一道真实题目后，系统才会根据实际作答启用分析。</p>
          <div class="journey-rail">
            <div class="journey-step is-active"><b>01</b><span>多源采集</span></div>
            <div class="journey-step"><b>02</b><span>能力画像</span></div>
            <div class="journey-step"><b>03</b><span>路线地图</span></div>
            <div class="journey-step"><b>04</b><span>开始学习</span></div>
          </div>
        </section>
        <aside class="onboarding-console" aria-label="初始能力观测舱">
          <div class="console-orbit"><div class="console-core"><strong>能力坐标</strong><span>尚未建立</span></div><i></i><i></i><i></i></div>
          <div class="console-sources">
            <span><b>代码</b><small>结构与测试线索</small></span>
            <span><b>知识</b><small>概念与代码追踪</small></span>
            <span><b>现场</b><small>调试与 AI 协作</small></span>
          </div>
          <p>这里展示的是能力建立过程。参考图中的分数与人物仅用于视觉示意，本原型不会把演示数据当作用户真实结论。</p>
        </aside>
      </div>`;
  }

  function renderRoadmap() {
    return renderMap();
  }
  function renderLearnerProfileCard(summary, meta = {}) {
    const hasAnalysis = Boolean(meta.analysisAvailable);
    const evidenceCount = Number(meta.count) || 0;
    const gradedCount = Number(summary?.gradedCount ?? summary?.total ?? 0) || 0;
    const score = Number(summary?.score) || 0;
    const ratio = hasAnalysis && gradedCount ? score / gradedCount : 0;
    const happy = hasAnalysis && ratio >= 0.8;
    const focused = hasAnalysis && ratio > 0 && ratio < 0.5;
    const traits = Array.isArray(summary?.profileTraits) && summary.profileTraits.length
      ? summary.profileTraits.slice(0, 3)
      : (hasAnalysis ? ["真实作答已记录", "分析已启用", "继续补充证据"] : ["画像待生成", "推荐保持为空", "等待首条证据"]);
    const weakPoints = Array.isArray(summary?.advice?.weakPoints) && summary.advice.weakPoints.length
      ? summary.advice.weakPoints.slice(0, 3)
      : (hasAnalysis ? ["继续练习后更新"] : ["完成题目后生成"]);
    const level = !hasAnalysis ? "尚未建立学习画像" : ratio >= 0.8 ? "稳健型学习者" : ratio >= 0.5 ? "成长型学习者" : "基础补强阶段";
    const caption = summary?.advice?.summary || (hasAnalysis ? "当前分析会随真实作答继续更新。" : "你已跳过初始测评。完成第一道真实题目后，这里才会显示分析。");
    return `
      <section class="panel learner-profile-panel" id="learner-profile-visual">
        <div class="learner-avatar-wrap">
          <svg class="learner-avatar-svg" viewBox="0 0 300 240" role="img" aria-label="代码绘制的学习画像卡通人物">
            <defs><linearGradient id="hoodieGradient" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4c96e8"/><stop offset="1" stop-color="#6f73dd"/></linearGradient></defs>
            <circle cx="238" cy="55" r="26" fill="#eaf5ff"/><circle cx="54" cy="54" r="13" fill="#e6f8ef"/><circle cx="250" cy="172" r="17" fill="#f2edff"/>
            <rect x="20" y="202" width="260" height="16" rx="8" fill="#d9e7f3"/>
            <path d="M85 205c0-38 22-66 65-66s65 28 65 66" fill="url(#hoodieGradient)"/>
            <path d="M110 151c9 15 24 24 40 24s31-9 40-24" fill="none" stroke="#c8ddff" stroke-width="4" stroke-linecap="round"/>
            <path d="M138 115h-4c-20 0-36-16-36-36v-8c0-29 22-52 52-52s52 23 52 52v8c0 20-16 36-36 36h-4v12c0 15-12 27-27 27h-3" fill="#ffd7bd"/>
            <path d="M103 76c0-29 19-49 47-49 27 0 45 18 45 45 0 4-1 8-2 11-13-18-32-24-55-23-12 1-23 6-31 16z" fill="#263c55"/>
            <ellipse cx="129" cy="79" rx="5" ry="7" fill="#263c55"/><ellipse cx="177" cy="79" rx="5" ry="7" fill="#263c55"/>
            <path d="M117 66c7-5 15-5 22 0M168 66c7-5 15-5 22 0" fill="none" stroke="#263c55" stroke-width="3" stroke-linecap="round"/>
            <path d="M140 93c5 3 10 3 15 0" fill="none" stroke="#bd796c" stroke-width="3" stroke-linecap="round"/>
            ${focused ? '<path d="M136 104c7-4 14-4 21 0" fill="none" stroke="#8d4f58" stroke-width="3" stroke-linecap="round"/>' : happy ? '<path d="M134 99c6 9 15 12 24 5" fill="none" stroke="#8d4f58" stroke-width="3" stroke-linecap="round"/>' : '<path d="M136 101c8 3 15 3 22 0" fill="none" stroke="#8d4f58" stroke-width="3" stroke-linecap="round"/>'}
            <path d="M205 203h-14l-11-31h10l8 20h-7l7-20h10z" fill="#223650"/><path d="M87 203h14l10-31H101l-7 20h7l-7-20H84z" fill="#223650"/>
            <rect x="104" y="169" width="100" height="44" rx="8" fill="#203653"/><rect x="110" y="175" width="88" height="28" rx="3" fill="#12243d"/><path d="m121 183 8 6-8 6M139 195h17" fill="none" stroke="#7fe2ff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
            <rect x="33" y="40" width="62" height="22" rx="11" fill="#fff" stroke="#c9dceb"/><text x="64" y="55" text-anchor="middle" fill="#315d87" font-size="9">${hasAnalysis ? (happy ? "状态不错" : focused ? "先补基础" : "继续探索") : "等待作答"}</text>
            <path d="M95 51c9 0 15 4 21 10" fill="none" stroke="#b9cfe2" stroke-width="2" stroke-dasharray="3 3"/>
          </svg>
        </div>
        <div class="learner-profile-copy">
          <p class="context-label">我的学习画像 · 代码绘制</p>
          <h2>${level}</h2>
          <p>${escapeHtml(caption)}</p>
          <div class="learner-traits">${traits.map((trait) => `<span>${escapeHtml(trait)}</span>`).join("")}</div>
          <div class="learner-profile-bottom"><div><span>当前薄弱点</span><strong>${weakPoints.map((point) => escapeHtml(point)).join(" · ")}</strong></div><div><span>真实证据</span><strong>${hasAnalysis ? (gradedCount ? `${score} / ${gradedCount} 题可判分` : `${evidenceCount} 条已记录`) : "0 条"}</strong></div></div>
        </div>
      </section>`;
  }

  function renderHome() {
    const assessmentSummary = (() => {
      try { return JSON.parse(localStorage.getItem("cg-generated-profile") || "null"); } catch { return null; }
    })();
    const evidenceRecords = loadLearningEvidence();
    if (assessmentSummary) applySavedProfileValues(assessmentSummary);
    else applyEvidenceScores(evidenceRecords);
    const hasAnalysis = Boolean(assessmentSummary) || evidenceRecords.length > 0;
    if (!hasAnalysis) resetEmptyAnalysis();
    const evidenceSummary = assessmentSummary || (hasAnalysis ? buildEvidenceSummary(evidenceRecords) : null);
    const profileValues = dimensions.map((dimension) => dimension.value);
    const profilePrevious = Array(dimensions.length).fill(0);
    const profileAverage = Math.round(profileValues.reduce((sum, value) => sum + value, 0) / dimensions.length);
    const gradedEvidence = evidenceRecords.filter((record) => typeof record.correct === "boolean");
    const correctEvidence = gradedEvidence.filter((record) => record.correct).length;
    const savedQueue = Array.isArray(assessmentSummary?.learningQueue) ? assessmentSummary.learningQueue.slice(0, 3) : [];
    const learningQueue = hasAnalysis ? (savedQueue.length ? savedQueue : buildEvidenceLearningQueue(evidenceRecords)) : [];
    const missedPoints = [...new Set((assessmentSummary?.mistakes || []).map((item) => item.point))];
    const focusIsConcept = Number(evidenceSummary?.conceptRate ?? 0) <= Number(evidenceSummary?.codingRate ?? 0);
    const nextFocus = missedPoints[0] || (focusIsConcept ? "概念规则" : "编程边界");
    const modelAdvice = assessmentSummary?.advice || null;
    const agentTitle = !hasAnalysis
      ? "先完成第一道真实题目，再生成分析"
      : modelAdvice?.title || (assessmentSummary
        ? (missedPoints.length ? `先复习“${nextFocus}”，再重做同类题` : "本次测评全部正确，继续提高难度")
        : "真实作答分析已启用");
    const agentCopy = !hasAnalysis
      ? "你选择了自由学习。雷达图、每日推荐和综合分数都保持为 0；提交任意一道真实题目后，系统才会根据作答启用分析。"
      : modelAdvice?.summary
        ? `${modelAdvice.summary}${modelAdvice.nextStep ? ` 下一步：${modelAdvice.nextStep}` : ""}`
        : assessmentSummary
          ? `本次答对 ${assessmentSummary.score}/${assessmentSummary.total}；概念正确率 ${assessmentSummary.conceptRate}%，编程正确率 ${assessmentSummary.codingRate}%。${missedPoints.length ? `错题集中在：${missedPoints.slice(0, 3).join("、")}。下一步先复习“${nextFocus}”，再做一次同类题验证。` : "没有明显失分点，建议下一轮提高题目难度。"}`
          : `你已完成 ${evidenceRecords.length} 道真实题目并提交作答。当前图表只使用这些真实证据，继续练习后会更新。`;
    const scoreCell = assessmentSummary
      ? `${assessmentSummary.score}/${assessmentSummary.total}`
      : gradedEvidence.length
        ? `${correctEvidence}/${gradedEvidence.length}`
        : `${evidenceRecords.length} 题已记录`;
    const conceptCell = Number(evidenceSummary?.conceptRate) ? `${evidenceSummary.conceptRate}%` : "0%";
    const codingCell = Number(evidenceSummary?.codingRate) ? `${evidenceSummary.codingRate}%` : "0%";
    const current = hasAnalysis
      ? (evidenceRecords.length ? buildEvidenceTrend(evidenceRecords) : Array(7).fill(profileAverage))
      : Array(7).fill(0);
    const previous = Array(7).fill(0);
    const rangeLabels = state.trendRange === "7d" ? ["26", "27", "28", "29", "30", "1", "今天"] : ["10/16", "10/21", "10/26", "10/31", "11/5", "11/10", "今天"];
    const queueSubtitle = !hasAnalysis
      ? "尚未完成真实题目，每日推荐保持为 0"
      : savedQueue.length
        ? "由模型根据最近一次测评和错题动态生成"
        : "根据你已完成题目的真实作答生成";
    const strongestDimension = [...dimensions].sort((a, b) => b.value - a.value)[0];
    const trendNote = !hasAnalysis
      ? `<div class="analysis-zero-note"><strong>趋势保持为 0</strong><span>没有真实作答证据，系统不会生成成长曲线。</span></div>`
      : "";
    return `
      <div class="page-content">
        ${pageHeading("学习首页 / 今天", "早上好，林屿。", hasAnalysis ? "继续用真实作答更新能力画像。Agent 会根据证据安排下一步。" : "你已选择先自由学习。完成第一道真实题目后，系统才会启用能力分析。", `<button class="button button-primary" data-route-jump="learning">${icon("play")} ${hasAnalysis ? "继续学习" : "去自由练习"}</button>`)}
        <section class="home-overview home-overview-two home-overview-radar" aria-label="能力概览">
          <article class="panel radar-panel home-radar-overview" id="home-profile-summary">
            <div class="section-head"><div><h3>六维能力画像</h3><p>只展示来自真实作答的证据</p></div><div class="tag-row"><span class="tag tag-blue">综合 ${hasAnalysis ? profileAverage : 0}</span><span class="tag tag-green">${hasAnalysis ? (assessmentSummary ? "测评已生成" : `${evidenceRecords.length} 条真实证据`) : "0 条证据"}</span></div></div>
            <div class="radar-wrap">${radarChart(profileValues, profilePrevious)}</div>
            <div class="radar-key">${dimensions.map((dimension) => `<span>${dimension.label} <strong>${hasAnalysis ? dimension.value : 0}</strong></span>`).join("")}</div>
            ${hasAnalysis ? "" : `<div class="analysis-zero-note"><strong>分析尚未启用</strong><span>完成任意一道真实题目并提交后，雷达图才会根据你的作答更新。</span></div>`}
          </article>
          <article class="agent-brief">
            <div class="panel-label"><span>Agent 主动建议</span><span>${hasAnalysis ? "基于真实作答" : "等待真实作答"}</span></div>
            <h2>${agentTitle}</h2>
            <p>${agentCopy}</p>
            <div class="agent-proof">
              <div class="proof-cell"><strong>${hasAnalysis ? scoreCell : "0"}</strong><span>${assessmentSummary ? "本次正确" : "已记录作答"}</span></div>
              <div class="proof-cell"><strong>${hasAnalysis ? conceptCell : "0%"}</strong><span>概念正确率</span></div>
              <div class="proof-cell"><strong>${hasAnalysis ? codingCell : "0%"}</strong><span>编程正确率</span></div>
            </div>
          </article>
        </section>

        <div class="home-lower">
          <section class="panel plan-panel">
            <div class="section-head"><div><h2>今天的学习队列</h2><p>${queueSubtitle}</p></div><button class="section-link" data-route-jump="learning">查看所有练习 ${icon("arrow")}</button></div>
            <div class="plan-list">
              ${!hasAnalysis
                ? `<div class="plan-row is-current"><span class="plan-index">00</span><div class="plan-main"><strong>每日推荐尚未生成</strong><small>完成任意一道真实题目后，系统才会显示学习分析和推荐。</small></div><div class="plan-actions"><span class="plan-state">0 项</span><button class="button button-primary button-small" data-route-jump="learning">去自由练习</button></div></div>`
                : learningQueue.length
                  ? learningQueue.map((task, index) => {
                    const item = getItem(task.itemId);
                    const isRetest = task.action === "retest";
                    const buttonAction = isRetest ? "start-stage" : "open-item";
                    const buttonAttrs = item && !isRetest ? ` data-item="${item.id}"` : "";
                    const buttonLabel = isRetest ? "开始复测" : index === 0 ? "继续" : "开始";
                    return `<div class="plan-row ${index === 0 ? "is-current" : ""}"><span class="plan-index">${String(index + 1).padStart(2, "0")}</span><div class="plan-main"><strong>${escapeHtml(task.title)}</strong><small>${escapeHtml(task.detail)}</small></div><div class="plan-actions"><span class="plan-state">${escapeHtml(task.status)}</span><button class="button ${index === 0 ? "button-primary" : "button-ghost"} button-small" data-action="${buttonAction}"${buttonAttrs}>${buttonLabel}</button></div></div>`;
                  }).join("")
                  : `<div class="empty-state">已记录真实作答，但还没有足够证据生成任务队列。</div>`}
            </div>
          </section>
          <aside class="panel dimension-panel">
            <div class="section-head"><div><h3>六维能力</h3><p>技术和 AI 协作分开统计</p></div><button class="section-link" data-action="scroll-home-profile">查看画像</button></div>
            <div class="dimension-list">${dimensions.map((dimension) => `<div class="dimension-line"><span>${dimension.label}</span><div class="dimension-bar"><i class="${dimension.value < 50 ? "is-low" : ""}" style="width:${hasAnalysis ? dimension.value : 0}%"></i></div><strong>${hasAnalysis ? dimension.value : 0}</strong></div>`).join("")}</div>
            <div class="ai-collar"><div class="ai-collar-head"><strong>AI 协作能力</strong><span>独立档案</span></div><div class="ai-collar-score"><strong>0</strong><span>${hasAnalysis ? "待补足协作证据" : "尚未建立"}</span></div></div>
          </aside>
        </div>

        ${renderLearnerProfileCard(evidenceSummary, { count: evidenceRecords.length, analysisAvailable: hasAnalysis })}

        <section class="panel trend-panel">
          <div class="trend-head"><div><h2 style="color:var(--ink-deep);font-family:var(--font-display);font-size:22px;font-weight:500">成长趋势</h2><p class="muted" style="margin-top:5px;font-size:11px">只使用真实作答生成，不预填演示曲线</p></div><div class="segmented" aria-label="趋势范围"><button data-action="trend-range" data-range="7d" class="${state.trendRange === "7d" ? "is-active" : ""}">近 7 天</button><button data-action="trend-range" data-range="30d" class="${state.trendRange === "30d" ? "is-active" : ""}">近 30 天</button><button data-action="trend-range" data-range="90d" class="${state.trendRange === "90d" ? "is-active" : ""}">近 90 天</button></div></div>
          ${trendNote}
          <div class="trend-chart">${lineChart(current, previous, rangeLabels)}</div>
          <div class="chart-legend"><span><i></i>真实作答趋势</span><span><i></i>零基线</span></div>
          <div class="evidence-strip">${hasAnalysis ? `<div class="evidence-mini"><strong>有效证据</strong><span>${assessmentSummary ? `${assessmentSummary.total || 10} 题测评` : `${evidenceRecords.length} 条真实作答`}</span></div><div class="evidence-mini"><strong>当前最高维度</strong><span>${strongestDimension?.label || "待更新"} · ${strongestDimension?.value || 0}</span></div><div class="evidence-mini"><strong>下一次更新</strong><span>完成下一道真实题目后自动刷新</span></div>` : `<div class="evidence-mini"><strong>有效证据</strong><span>0 条</span></div><div class="evidence-mini"><strong>每日推荐</strong><span>0 项</span></div><div class="evidence-mini"><strong>下一次更新</strong><span>完成第一道真实题目后</span></div>`}</div>
        </section>
        <p class="muted" style="margin-top:16px;font-size:10px">${hasAnalysis ? "页面中的能力分析仅基于当前已记录的真实作答。" : "当前没有真实作答证据，因此所有能力分数和每日推荐都保持为 0。"}</p>
      </div>`;
  }

  function renderAssessment() {
    const sourceCards = [
      { id: "upload", icon: "upload", title: "代码上传（可选）", copy: "可选补充已有代码证据；不上传也可以直接完成 10 题知识与现场编程测评。", tags: ["可选", "补充证据"], meta: "约 8 分钟" },
      { id: "combined", icon: "test", title: "知识与现场编程 · 10 题", copy: "由大模型实时生成 10 道混合题：概念题与编程题交替出现，难度从 L1 逐步提升到 L4。", tags: ["10 道", "概念 + 编程", "难度梯度"], meta: "约 20 分钟" }
    ];
    const initialStageData = state.initialComplete
      ? [["阶段 01","可选代码","补充证据"],["阶段 02","概念题","L1 → L4"],["阶段 03","编程题","L1 → L4"],["阶段 04","能力画像","完成 10 题后更新"]]
      : [["阶段 01","可选代码","补充证据"],["阶段 02","概念题","L1 → L4"],["阶段 03","编程题","L1 → L4"],["阶段 04","画像生成","完成 10 题后开放"]];
    const stageStrip = `<section class="stage-strip" aria-label="评测阶段">${initialStageData.map((row,index)=>`<div class="stage-step ${state.initialComplete ? (index===0?"is-done":index===1?"is-current":"") : (index===0?"is-current":"")}"><span class="stage-number">${row[0]}</span><strong>${row[1]}</strong><span>${row[2]}</span></div>`).join("")}</section>`;
    const mainProgress = assessmentProgressDisplay();
    const hasActiveAssessment = Boolean(activeGradientQuiz);
    const assessmentAction = activeGradientQuiz?.complete ? "查看本轮结果" : hasActiveAssessment ? "继续 10 题测评" : "开始 10 题测评";
    const sessionPanel = `<section class="session-panel"><div><strong>${state.initialComplete ? "主测评：10 题知识与现场编程 · L1 → L4" : "初始测评尚未完成"}</strong><p>概念题与编程题交替出现；代码上传是可选项，不影响开始本次测评。</p><div class="session-progress"><div class="progress-track"><div class="progress-fill accent" style="width:${mainProgress.percent}%"></div></div><span>${mainProgress.label}</span></div></div><button class="button button-secondary" data-action="start-stage">${icon("play")} ${assessmentAction}</button></section>`;
    return `
      <div class="page-content">
        ${pageHeading(state.initialComplete ? "多源评测 / C11 首版" : "初始测评 / 首次进入", state.initialComplete ? "能力评测" : "建立你的初始能力坐标", state.initialComplete ? "分阶段、多来源地建立可信能力证据。正式画像自动更新，但每条判断都可以被你纠正。" : "完成 10 道概念与编程混合题即可生成能力画像；代码上传为可选补充。也可以跳过测评，先自由练习。", `<button class="button button-secondary" data-action="skip-initial-assessment">${icon("arrow")} 跳过测评，先自由学习</button>${state.initialComplete ? `<button class="button button-primary" data-action="start-stage">${icon("play")} 继续阶段评测</button>` : ""}`)}
        ${stageStrip}
        <div class="assessment-grid">
          <div>
            <div class="source-grid">
              ${sourceCards.map((card) => `<button class="source-card" type="button" data-action="open-source" data-source="${card.id}"><span class="source-icon">${icon(card.icon)}</span><span class="source-body"><strong>${card.title}</strong><p>${card.copy}</p><span class="source-meta">${card.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}<span class="tag tag-gold">${card.meta}</span></span></span><span class="button button-ghost button-small">进入 ${icon("arrow")}</span></button>`).join("")}
            </div>
            ${sessionPanel}
          </div>
          <aside class="rule-panel panel">
            <div class="section-head"><div><h2>评测如何工作</h2><p>Continuous 事件驱动持续监测</p></div></div>
            <div class="rule-list"><div class="rule-item"><span>01</span><div><strong>多源信号交叉验证</strong><p>知识测试、代码修复和现场编程分别提供不同类型的证据，不靠一次考试定性。</p></div></div><div class="rule-item"><span>02</span><div><strong>技术画像与 AI 协作分开</strong><p>六个编程能力维度不混入“会不会用 AI”；AI 协作单独记录问题拆解、验证和主导权。</p></div></div><div class="rule-item"><span>03</span><div><strong>辅助程度清楚记录</strong><p>现场编程允许完整 AI 辅助，但不强制答辩。记录的是实际协作方式，不把辅助直接等同于失分。</p></div></div><div class="rule-item"><span>04</span><div><strong>重大路线变化需要确认</strong><p>短期任务可自动调整，长期目标和大范围路线变化会进入待确认队列。</p></div></div></div>
          </aside>
        </div>
      </div>`;
  }

  function renderProfile() {
    const values = dimensions.map((dimension) => dimension.value);
    const previous = values.map((value) => Math.max(20, value - 7));
    return `
      <div class="page-content">
        ${pageHeading("自动更新 / 可纠正", "能力画像", "把每次评测、修复、现场编程与复测变成可追溯的证据。分数重要，证据更重要。", `<button class="button button-secondary" data-action="open-assist-record">${icon("shield")} 查看 AI 辅助档案</button><button class="button button-primary" data-route-jump="route">${icon("arrow")} 查看学习路线</button>`)}
        <section class="profile-top-grid">
          <article class="profile-score"><div class="panel-label"><span>六维编程能力</span><span class="mono">更新于 09:42</span></div><div><div class="profile-score-value"><strong>58.4</strong><span>/ 100</span></div><p style="margin-top:12px">当前最稳的是概念理解与编码实现；边界与测试仍是最小短板，但本周已有 7 条新证据。AI 协作能力不并入这组分值。</p></div><div class="confidence-row"><div class="confidence-cell"><strong>78%</strong><span>画像置信度</span></div><div class="confidence-cell"><strong>24</strong><span>有效证据</span></div><div class="confidence-cell"><strong>4</strong><span>来源类型</span></div></div></article>
          <article class="ai-profile-panel"><div class="panel-label"><span>独立的 AI 协作能力</span><span>70 / 100</span></div><h2>会用 AI，也能保留判断权</h2><p>记录问题拆解、提示表达、结果验证与代码主导权。辅助程度不会直接压入六维技术分数。</p><div class="ai-skill-list">${aiSkills.map((skill) => `<div class="ai-skill"><span>${skill.label}</span><div class="dimension-bar"><i style="width:${skill.value}%"></i></div><strong>${skill.value}</strong></div>`).join("")}</div></article>
        </section>
        <div class="profile-panels">
          <section class="panel radar-panel"><div class="section-head"><div><h2>六维能力雷达</h2><p>实线为当前，虚线为初始基线</p></div><div class="tag-row"><span class="tag tag-blue">综合 58.4</span><span class="tag tag-green">+7 平均提升</span></div></div><div class="radar-wrap">${radarChart(values, previous)}</div><div class="radar-key">${dimensions.map((dimension) => `<span>${dimension.label} <strong>${dimension.value}</strong></span>`).join("")}</div></section>
          <section class="panel evidence-panel"><div class="section-head"><div><h2>证据详情</h2><p>每条判断都能回看来源</p></div><button class="section-link" data-action="open-correction">纠正画像</button></div><div class="evidence-list">${evidenceItems.map((item, index) => `<div class="evidence-row"><span class="evidence-mark ${index === 1 ? "warn" : index === 2 ? "info" : ""}"></span><div class="evidence-main"><strong>${item.title}</strong><p>${item.source}</p><span class="tag ${item.verdict === "待补证" ? "tag-accent" : item.verdict === "已确认" ? "tag-green" : "tag-blue"}" style="margin-top:6px">${item.verdict}</span></div><button class="icon-button" data-action="open-evidence" data-evidence="${item.id}" aria-label="查看 ${item.title} 的证据">${icon("eye")}</button></div>`).join("")}</div><div class="correction-note">${icon("shield")}<span>自动更新不等于不可更改。你可以对单条证据标记“协作完成”“题目歧义”或“判断不准确”。</span></div></section>
        </div>
        <section class="panel history-panel"><div class="section-head"><div><h2>历史变化</h2><p>画像由事件驱动更新，不按固定考试节点覆盖旧结果</p></div><div class="segmented"><button class="is-active">近 30 天</button><button>近 90 天</button><button>全部</button></div></div><div class="history-grid"><div class="history-chart">${lineChart(values, previous, ["11/2", "11/7", "11/12", "11/17", "11/22", "11/27", "今天"])}</div><div class="history-events"><div class="history-event"><strong>12 月 1 日 · 置信度更新</strong><span>新增 3 条边界与测试证据，六维分数暂不变化。</span></div><div class="history-event"><strong>11 月 28 日 · 知识测试</strong><span>概念理解 +3，代码追踪 -1。</span></div><div class="history-event"><strong>11 月 24 日 · 基线评测</strong><span>建立首版六维能力与 AI 协作档案。</span></div></div></div></section>
        <p class="muted" style="margin-top:16px;font-size:10px">画像分数、历史节点与 AI 协作指标均为可信结构下的演示数据，不代表真实个人结论。</p>
      </div>`;
  }

  function mapConnectors() {
    return `<svg class="map-connectors" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${mapLinks.map(([a, b]) => { const [x1, y1] = mapPositions[a]; const [x2, y2] = mapPositions[b]; const cx = (x1 + x2) / 2; const cy = (y1 + y2) / 2 - 5; return `<path d="M${x1} ${y1} Q${cx} ${cy} ${x2} ${y2}" fill="none" stroke="var(--line-strong)" stroke-width=".55" stroke-dasharray="1.6 1.6" opacity=".55"/>`; }).join("")}</svg>`;
  }

  function mapStatusLabel(status) {
    return ({ complete: "已掌握", partial: "部分掌握", locked: "未解锁" })[status] || "未知";
  }

  function renderMap() {
    const seed = ["var-village:mastered","type-spring:mastered","operation-mine:mastered","judge-tree:exploring","io-camp:available","array-isle:available","loop-camp:unknown"].join(",");
    return `
      <div class="map-full-page">
        <iframe class="map-iframe-full" title="CodeGrowth C 语言失落大陆探索地图" src="./legacy-map/index.html?embed=1&seed=${encodeURIComponent(seed)}&v=20261201-25"></iframe>
      </div>`;
  }

  function openTheoryConcept(id) {
    const concept = THEORY_UI.getConcept(id);
    if (!concept) return;
    THEORY_UI.markStudied(state.theoryProgress, id);
    state.learningTab = "knowledge";
    state.theoryDetailId = id;
    if (state.route !== "learning") navigate("learning");
    else renderRoute();
    window.setTimeout(() => window.scrollTo({ top: 0, behavior: "smooth" }), 0);
  }

  function renderLearning() {
    const tabs = [
      ["knowledge", "理论概念"],
      ["practice", "题目练习"],
      ["mistakes", "错题"],
      ["retest", "复测"]
    ];
    const orderedPracticeItems = [...BANK.items].sort((a, b) => Number(b.source === "chapter_bank") - Number(a.source === "chapter_bank"));
    const filtered = orderedPracticeItems.filter((item) => {
      if (state.practiceChapter !== "all" && item.chapter !== state.practiceChapter) return false;
      if (state.practiceFilter === "all") return true;
      if (state.practiceFilter === "chapter") return item.source === "chapter_bank";
      return item.difficulty === state.practiceFilter;
    });
    const practiceChapters = BANK.chapters.filter((chapter) => chapter.id.startsWith("M"));
    if (state.learningTab === "knowledge") {
      const detailConcept = state.theoryDetailId ? THEORY_UI.getConcept(state.theoryDetailId) : null;
      if (detailConcept) {
        const neighbors = THEORY_UI.getNeighbors(detailConcept.id);
        return `<div class="page-content theory-detail-page">${THEORY_UI.renderDetail({ concept: detailConcept, progress: state.theoryProgress, Icon: icon, previous: neighbors.previous, next: neighbors.next })}</div>`;
      }
      if (state.theoryDetailId) state.theoryDetailId = null;
      const theoryOverview = THEORY_UI.renderOverview({
        progress: state.theoryProgress,
        query: state.theoryQuery,
        stageFilter: state.theoryStageFilter,
        statusFilter: state.theoryStatusFilter,
        collapsedStages: state.theoryCollapsedStages,
        Icon: icon
      });
      return `
        <div class="page-content">
          ${pageHeading("纯理论 / 分阶段知识体系", "C 语言理论概念学习中心", "按照 8 个阶段系统学习定义、原理、语法、示例与易错点。理论掌握状态独立记录，不把刷题进度当作理论学习进度。")}
          <div class="learning-tabs" role="tablist" aria-label="学习中心栏目">${tabs.map(([id, label]) => `<button class="learning-tab ${state.learningTab === id ? "is-active" : ""}" role="tab" aria-selected="${state.learningTab === id}" data-action="learning-tab" data-tab="${id}">${label}</button>`).join("")}</div>
          ${theoryOverview}
          <p class="muted" style="margin-top:16px;font-size:10px">理论进度保存在独立记录中；题目练习、错题和复测不会自动改变理论学习状态。</p>
        </div>`;
    }
    let content = "";
    if (state.learningTab === "knowledge") {
      content = `<section class="panel learning-panel"><div class="section-head"><div><h2>本周学习路径</h2><p>Hybrid：标准概念库提供结构，AI 根据证据补个性化讲解</p></div><span class="tag tag-green">47%</span></div><div class="path-list">${learningPath.map((item, index) => `<div class="path-row"><span class="path-index">0${index + 1}</span><div class="path-main"><strong>${item.title}</strong><span>${item.meta}</span></div><div class="path-progress"><div class="progress-track"><div class="progress-fill ${index === 1 ? "accent" : ""}" style="width:${item.progress}%"></div></div><span>${item.progress}%</span></div></div>`).join("")}</div></section><section class="panel learning-panel"><div class="section-head"><div><h2>概念条目</h2><p>来自标准 C11 概念库，按难度与题目模块组织</p></div><button class="section-link" data-action="open-bank-summary">题库覆盖</button></div><div class="practice-list">${["CG-C02-01", "CG-C07-03", "CG-C13-02"].map((id) => getItem(id)).filter(Boolean).map((item) => `<div class="practice-row"><div class="practice-body"><strong>${escapeHtml(item.knowledge.slice(0, 2).join(" / "))}</strong><p>${escapeHtml(item.chapter_name)} / 预计 ${item.estimated_minutes} 分钟</p><div class="practice-meta"><span class="tag ${difficultyClass(item.difficulty)}">${item.difficulty}</span><span class="tag">标准概念库</span></div></div><div class="practice-actions"><button class="button button-ghost button-small" data-action="open-lesson" data-lesson="${item.id}">开始学习</button></div></div>`).join("")}</div></section>`;
    } else if (state.learningTab === "practice") {
      content = `<section class="panel learning-panel"><div class="section-head"><div><h2>练习队列</h2><p>已合并 v2.0 题库与分章完整编程题库，共 ${BANK.items.length} 题</p></div><span class="tag tag-blue">${filtered.length} 项</span></div><div class="practice-controls"><div class="practice-filter">${[["all", "全部"], ["L1", "L1"], ["L2", "L2"], ["L3", "L3"], ["L4", "L4"], ["L5", "L5"], ["chapter", "分章题库"]].map(([value, label]) => `<button class="filter-chip ${state.practiceFilter === value ? "is-active" : ""}" data-action="practice-filter" data-filter="${value}">${label}</button>`).join("")}</div><label class="practice-chapter-filter"><span>章节目录</span><select id="practiceChapterFilter"><option value="all">全部分章</option>${practiceChapters.map((chapter) => `<option value="${chapter.id}" ${state.practiceChapter === chapter.id ? "selected" : ""}>${escapeHtml(chapter.name)}（${chapter.count}）</option>`).join("")}</select></label></div><div class="practice-list">${filtered.map((item) => `<div class="practice-row"><div class="practice-body"><strong>${escapeHtml(item.title)}</strong><p>${escapeHtml(item.chapter_name)} / ${formatType(item.type)}</p><div class="practice-meta"><span class="tag ${difficultyClass(item.difficulty)}">${item.difficulty === "练习" ? "分章练习" : `${item.difficulty} ${difficultyName(item.difficulty)}`}</span><span class="tag">${item.estimated_minutes} 分钟</span><span class="tag">${escapeHtml(item.knowledge[0] || "C 语言")}</span><span class="tag tag-blue">${item.source === "chapter_bank" ? "分章题库" : "v2.0 题库"}</span></div></div><div class="practice-actions"><button class="button button-secondary button-small" data-action="open-item" data-item="${item.id}">${item.type === "coding" ? "进入现场" : "开始练习"}</button></div></div>`).join("")}</div></section>`;
    } else if (state.learningTab === "mistakes") {
      content = `<section class="panel learning-panel"><div class="section-head"><div><h2>错题与本因</h2><p>不是只记录答案，而是保留错因、修复状态与复测证据</p></div><span class="tag tag-accent">3 条待处理</span></div><div class="mistake-list">${mistakes.map((mistake) => `<article class="mistake-card"><header><h3>${mistake.title}</h3><span class="tag ${mistake.status === "待复测" ? "tag-accent" : mistake.status === "已修复" ? "tag-green" : "tag-gold"}">${mistake.status}</span></header><p>${mistake.reason}</p><footer><span class="mono">${mistake.source}</span><div class="mistake-actions"><button class="button button-ghost button-small" data-action="analyze-wrong-from-learning" data-wrong-id="${mistake.id}">AI 分析</button><button class="button button-ghost button-small" data-action="start-stage">加入复测</button></div></footer></article>`).join("")}</div></section>`;
    } else {
      content = `<section class="panel learning-panel"><div class="section-head"><div><h2>复测计划</h2><p>短间隔复测用于确认修复是否迁移到新题</p></div><span class="tag tag-gold">2 个窗口</span></div><div class="practice-list"><div class="practice-row"><div class="practice-body"><strong>指针与 const 复测</strong><p>覆盖 CG-C09-02 至 CG-C09-05 / 6 题</p><div class="practice-meta"><span class="tag tag-gold">3 天后到期</span><span class="tag">事件触发</span></div></div><div class="practice-actions"><button class="button button-secondary button-small" data-action="start-stage">开始</button></div></div><div class="practice-row"><div class="practice-body"><strong>边界与测试阶段复测</strong><p>按当前证据缺口动态组卷 / 12 题</p><div class="practice-meta"><span class="tag tag-accent">今天到期</span><span class="tag">自适应</span></div></div><div class="practice-actions"><button class="button button-secondary button-small" data-action="start-stage">开始</button></div></div></div></section><section class="panel learning-panel"><div class="section-head"><div><h2>复测记录</h2><p>每次复测都会写回能力画像与错题状态</p></div></div><div class="history-events"><div class="history-event"><strong>11 月 28 日 · 指针基础复测</strong><span>3 / 6 通过，新增两条待补证记录。</span></div><div class="history-event"><strong>11 月 24 日 · 基线复测</strong><span>完成 18 题，画像置信度 72%。</span></div></div></section>`;
    }
    return `
      <div class="page-content">
        ${pageHeading("概念 / 练习 / 错题 / 复测", "学习中心", "把标准概念、个性化讲解与真实练习放在同一条学习回路里。短期任务由 Agent 调整，长期目标保持稳定。", `<button class="button button-primary" data-action="open-lesson" data-lesson="CG-C03-03">${icon("book")} 开始学习 C 语言</button><button class="button button-secondary" data-action="start-stage">${icon("refresh")} 开始复测</button>`)}
        <div class="learning-tabs" role="tablist" aria-label="学习中心栏目">${tabs.map(([id, label]) => `<button class="learning-tab ${state.learningTab === id ? "is-active" : ""}" role="tab" aria-selected="${state.learningTab === id}" data-action="learning-tab" data-tab="${id}">${label}</button>`).join("")}</div>
        <div class="learning-grid">
          <div class="learning-main">${content}</div>
          <aside class="side-stack">
            <article class="path-card"><h2>本周学习回路</h2><p>知识输入、练习证据、错因修正与复测状态保持联动。</p><div class="path-ring"><div class="path-ring-inner"><strong>47%</strong><span>本周路径</span></div></div></article>
            <article class="panel retest-card"><div class="section-head"><div><h3>题库覆盖</h3><p>v2.0 + 分章完整题库</p></div></div><div class="retest-list"><div class="retest-item"><span class="tag tag-green">${BANK.meta.itemCount}</span><p><strong>可练习题目</strong>已全部接入题目练习</p></div><div class="retest-item"><span class="tag tag-blue">${BANK.meta.chapterCount}</span><p><strong>知识单元</strong>包含 20 个分章编程单元</p></div><div class="retest-item"><span class="tag tag-gold">${BANK.items.filter((item) => item.source === "chapter_bank").length}</span><p><strong>分章编程题</strong>按原题库完整导入</p></div></div><button class="button button-secondary full-width" style="margin-top:14px" data-action="open-bank-summary">查看题库说明</button></article>
          </aside>
        </div>
        <p class="muted" style="margin-top:16px;font-size:10px">练习与题目元数据来自修订后的题库；学习进度、错因和复测状态为演示数据。</p>
      </div>`;
  }

  function renderTutorMessages() {
    if (!state.tutorMessages.length && !state.tutorLoading) {
      return `<div class="tutor-empty" id="tutorEmpty"><span class="tutor-avatar">${icon("brain")}</span><strong>我是 CodeGrowth 的 AI 编程导师</strong><p>我会先诊断你的卡点，再给出最小提示，不会一开始替你写完。你现在是在学概念、追踪代码、修复错误，还是准备自己写一段程序？请把题目、当前代码和报错中最关键的一部分发给我。</p></div>`;
    }
    const messages = state.tutorMessages.map((message) => `<div class="message ${message.role === "user" ? "is-user" : ""}"><span class="message-avatar">${message.role === "user" ? "你" : "AI"}</span><div class="message-body">${message.text}${message.note ? `<div class="message-note">${message.note}</div>` : ""}</div></div>`).join("");
    return messages + (state.tutorLoading ? `<div class="message"><span class="message-avatar">AI</span><div class="message-body tutor-typing"><span></span><span></span><span></span><small>正在分析你的问题…</small></div></div>` : "");
  }

  function renderTutor() {
    return `
      <div class="page-content tutor-only-page">
        <section class="tutor-panel tutor-dialogue-only">
          <div class="tutor-only-head"><span class="tutor-avatar">${icon("brain")}</span><div><h1>AI 编程导师</h1><p>你可以直接提问。导师会先追问，再逐步给出提示。</p></div></div>
          <div class="chat-log" id="chatLog">${renderTutorMessages()}</div>
          <div class="composer"><div class="composer-box"><textarea id="chatInput" placeholder="输入你的问题、代码或思路…" aria-label="给 AI 导师发送消息" autocomplete="off" lang="zh-CN" inputmode="text"></textarea><button class="button button-primary button-small" data-action="send-chat">${icon("send")} 发送</button></div><div class="composer-note"><span>使用你配置的模型 API · 教学提示词已启用</span><span>Enter 发送 / Shift + Enter 换行</span></div></div>
        </section>
      </div>`;
  }

  async function loadAgentKnowledgeSummary(force = false) {
    if (state.agentKnowledgeLoading) return;
    if (!force && state.agentKnowledgeSummary) return;
    state.agentKnowledgeLoading = true;
    state.agentKnowledgeError = null;
    if (force) state.agentKnowledgeSummary = null;
    if (state.route === "agent") renderRoute();
    try {
      const payload = await callCodeGrowthModel({
        system: "你是 CodeGrowth 的错题分析 Agent。你必须根据学生真实错题提炼知识点、错误模式和下一步掌握建议。不要使用固定模板，不要编造题目中不存在的信息。只返回合法 JSON。",
        user: `请分析以下错题并总结知识点：
${JSON.stringify(wrongAnswerRecords.map((record) => ({ id: record.id, title: record.title, itemId: record.itemId, errorType: record.errorType, question: record.question, userAnswer: record.userAnswer, rootCause: record.rootCause, evidence: record.evidence, knowledge: record.knowledge })), null, 2)}

返回 JSON：
{"summary":"总体薄弱点总结","knowledgePoints":[{"title":"知识点名称","errorLabel":"错误类型","pattern":"具体错因","takeaway":"必须掌握的方法","mastery":0到100,"wrongIds":["对应错题id"],"itemIds":["对应题目id"]}]}`,
        json: true,
        temperature: 0.25,
        maxTokens: 1600
      });
      const points = Array.isArray(payload.knowledgePoints) ? payload.knowledgePoints : [];
      if (!points.length) throw new Error("模型没有返回知识点。");
      state.agentKnowledgeSummary = {
        summary: String(payload.summary || "请优先复习下面这些知识点。"),
        knowledgePoints: points.map((point, index) => ({
          id: `ai-kp-${Date.now()}-${index}`,
          title: String(point.title || `知识点 ${index + 1}`),
          errorLabel: String(point.errorLabel || "错题知识点"),
          pattern: String(point.pattern || "模型未提供具体错因。"),
          takeaway: String(point.takeaway || "根据错因重新检查实现并完成同类题。"),
          mastery: Math.max(0, Math.min(100, Number(point.mastery) || 50)),
          wrongIds: Array.isArray(point.wrongIds) ? point.wrongIds.map(String).filter((id) => wrongAnswerRecords.some((record) => record.id === id)) : [],
          itemIds: Array.isArray(point.itemIds) ? point.itemIds.map(String).filter((id) => Boolean(getItem(id))) : []
        })).map((point, index) => point.itemIds.length ? point : { ...point, itemIds: [wrongAnswerRecords[index % wrongAnswerRecords.length]?.itemId].filter(Boolean) })
      };
    } catch (error) {
      state.agentKnowledgeError = error.message || "知识点总结失败";
    } finally {
      state.agentKnowledgeLoading = false;
      if (state.route === "agent") renderRoute();
    }
  }
  function renderWrongKnowledgePoints() {
    const summary = state.agentKnowledgeSummary;
    const loading = state.agentKnowledgeLoading || (!summary && !state.agentKnowledgeError);
    const error = state.agentKnowledgeError;
    const points = summary?.knowledgePoints || [];
    return `
      <section class="panel wrong-knowledge-panel">
        <div class="wrong-knowledge-head">
          <div>
            <p class="context-label">AI 错题知识点总结</p>
            <h2>${loading ? "正在分析错题知识点" : error ? "知识点分析失败" : `AI 从 ${wrongAnswerRecords.length} 道错题中提炼了 ${points.length} 个知识点`}</h2>
            <p>${loading ? "正在调用你的模型 API，结合题目、作答、错因和证据进行总结。" : error ? escapeHtml(error) : escapeHtml(summary?.summary || "请优先复习下面这些知识点。")}</p>
          </div>
          <button class="button button-primary button-small" data-action="run-wrong-analysis" ${loading ? "disabled" : ""}>${icon("refresh")} ${loading ? "分析中" : error ? "重试" : "重新分析"}</button>
        </div>
        ${loading ? `<div class="api-loading-panel"><span class="agent-spinner"></span><div><strong>模型正在读取错题</strong><p>生成知识点、错误模式和掌握建议。</p></div></div>` : error ? `<div class="api-error-panel">${icon("alert")}<div><strong>无法完成知识点总结</strong><p>请稍后重试。</p></div></div>` : `<div class="wrong-knowledge-list">${points.map((point, index) => `<article class="wrong-knowledge-card"><span class="wrong-knowledge-index">${String(index + 1).padStart(2, "0")}</span><div class="wrong-knowledge-body"><div class="wrong-knowledge-title"><h3>${escapeHtml(point.title)}</h3><span class="tag ${point.errorLabel === "边界条件" ? "tag-accent" : point.errorLabel === "指针语义" ? "tag-blue" : "tag-gold"}">${escapeHtml(point.errorLabel)}</span><b>${point.wrongIds.length} 道错题</b></div><p class="wrong-knowledge-pattern"><strong>错因</strong>${escapeHtml(point.pattern)}</p><p class="wrong-knowledge-takeaway"><strong>掌握</strong>${escapeHtml(point.takeaway)}</p><div class="wrong-knowledge-meta"><span>掌握度</span><div class="progress-track"><div class="progress-fill ${point.mastery < 50 ? "accent" : ""}" style="width:${point.mastery}%"></div></div><strong>${point.mastery}%</strong><small>${point.itemIds.join(" / ")}</small></div></div><button class="button button-ghost button-small" data-action="open-item" data-item="${point.itemIds[0]}">${icon("book")} 练习</button></article>`).join("")}</div>`}
      </section>`;
  }
  function renderWrongQuestionBank() {
    return `
      <section class="panel wrong-question-bank">
        <div class="section-head"><div><h2>错题库</h2><p>${wrongAnswerRecords.length} 道错题，点开可查看原题、你的答案与正确答案</p></div><span class="tag tag-blue">${wrongAnswerRecords.length} 道</span></div>
        <div class="wrong-question-list">
          ${wrongAnswerRecords.map((record, index) => {
            const point = state.agentKnowledgeSummary?.knowledgePoints?.find((item) => item.wrongIds.includes(record.id));
            return `<details class="wrong-question-item">
              <summary>
                <span class="wrong-question-index">${String(index + 1).padStart(2, "0")}</span>
                <span class="wrong-question-summary"><strong>${record.title}</strong><small>${record.source}${point ? ` · ${point.title}` : ""}</small></span>
                <span class="tag ${record.errorLabel === "边界条件" ? "tag-accent" : record.errorLabel === "指针语义" ? "tag-blue" : "tag-gold"}">${record.errorLabel}</span>
                <span class="wrong-question-open">查看</span>
              </summary>
              <div class="wrong-question-detail">
                <p class="wrong-question-ask">${record.question}</p>
                <div class="wrong-question-answers">
                  <div><b>你的答案</b><pre><code>${escapeHtml(record.userAnswer)}</code></pre></div>
                  <div><b>正确答案</b><pre><code>${escapeHtml(record.correctAnswer)}</code></pre></div>
                </div>
                <div class="wrong-question-footer"><p><strong>错因</strong>${record.rootCause}</p><button class="button button-secondary button-small" data-action="open-item" data-item="${record.itemId}">${icon("book")} 练习</button></div>
              </div>
            </details>`;
          }).join("")}
        </div>
      </section>`;
  }
  function renderAgent() {
    return `
      <div class="page-wrap agent-center">
        ${pageHeading("AI Agent / 错题知识点 / 直接总结", "Agent 工作中心", "AI 直接提取错题背后的知识点，说明错在哪里，并给出下一步掌握建议。")}
        <div class="agent-work-main">${renderWrongKnowledgePoints()}${renderWrongQuestionBank()}</div>
        <p class="muted demo-footnote">错题记录来自当前数据；知识点总结由你配置的模型 API 实时生成。</p>
      </div>`;
  }
  function openModal({ title, subtitle = "", body, footer = "", wide = false, onOpen = null }) {
    lastFocused = document.activeElement;
    modal.className = `modal${wide ? " modal-wide" : ""}`;
    modal.innerHTML = `<div class="modal-head"><div><h2 id="modalTitle">${title}</h2>${subtitle ? `<p>${subtitle}</p>` : ""}</div><button class="icon-button" type="button" data-action="close-modal" aria-label="关闭弹窗">${icon("close")}</button></div><div class="modal-body">${body}</div>${footer ? `<div class="modal-foot">${footer}</div>` : ""}`;
    modalBackdrop.hidden = false;
    document.body.style.overflow = "hidden";
    if (onOpen) onOpen();
    const firstFocusable = modal.querySelector("button, input, textarea, select, [tabindex]");
    if (firstFocusable) firstFocusable.focus();
  }

  function closeModal() {
    modalBackdrop.hidden = true;
    modal.innerHTML = "";
    document.body.style.overflow = "";
    if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
  }

  function showToast(message) {
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    document.getElementById("toastRegion").appendChild(toast);
    window.setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(5px)";
      window.setTimeout(() => toast.remove(), 180);
    }, 3200);
  }

  function splitChoiceStem(stem) {
    const lines = String(stem).split("\n");
    const options = [];
    const prompt = [];
    for (const line of lines) {
      const match = line.match(/^([A-D])[.、]\s*(.+)$/);
      if (match) options.push({ key: match[1], text: match[2] });
      else prompt.push(line);
    }
    return { prompt: prompt.join("\n").trim(), options };
  }

  function openItem(itemId) {
    const item = getItem(itemId);
    if (!item) {
      showToast("未找到该演示题目。");
      return;
    }
    const review = BANK.demoReviews[item.id];
    const choice = item.type === "single_choice" ? splitChoiceStem(item.stem) : null;
    activeRunner = { itemId: item.id, option: "", submitted: false };
    let interaction = "";
    if (choice) {
      interaction = `<div class="choice-list">${choice.options.map((option) => `<button class="choice-option" data-action="select-choice" data-choice="${option.key}"><span class="choice-key">${option.key}</span><span>${escapeHtml(option.text)}</span></button>`).join("")}</div>`;
    } else if (item.type === "output_prediction") {
      interaction = `<textarea class="runner-area" id="runnerAnswer" aria-label="填写预测输出" placeholder="填写程序运行后的完整输出"></textarea>`;
    } else if (item.type === "short_answer") {
      interaction = `<textarea class="runner-area" id="runnerAnswer" aria-label="填写设计答案" placeholder="写出测试集、预期结果和错误行为"></textarea>`;
    } else {
      const starter = item.code_block || "#include <stdio.h>\n\nint main(void) {\n    // 在这里完成实现\n    return 0;\n}";
      interaction = `<textarea class="runner-area" id="runnerAnswer" spellcheck="false" aria-label="代码编辑区">${escapeHtml(starter)}</textarea>`;
    }
    const requirementBlock = Array.isArray(item.constraints) && item.constraints.length
      ? `<div class="runner-requirements"><strong>硬性要求</strong><ul>${item.constraints.map((value) => `<li>${escapeHtml(value)}</li>`).join("")}</ul></div>`
      : "";
    const exampleBlock = Array.isArray(item.examples) && item.examples.length
      ? `<div class="runner-examples"><strong>样例</strong>${item.examples.map((example) => `<div><span>输入</span><pre>${escapeHtml(example.input || "（无）")}</pre><span>输出</span><pre>${escapeHtml(example.output || "（见题目说明）")}</pre></div>`).join("")}</div>`
      : "";
    const body = `<div class="tag-row"><span class="tag ${difficultyClass(item.difficulty)}">${item.difficulty === "练习" ? "分章练习" : `${item.difficulty} ${difficultyName(item.difficulty)}`}</span><span class="tag">${formatType(item.type)}</span><span class="tag">${item.estimated_minutes} 分钟</span><span class="tag tag-blue">${escapeHtml(item.chapter_name)}</span>${item.source === "chapter_bank" ? `<span class="tag tag-gold">${escapeHtml(item.source_number || "分章题库")}</span>` : ""}</div><p class="runner-question" style="margin-top:15px">${escapeHtml(choice ? choice.prompt : item.stem)}</p>${item.code_block && !["code_repair", "coding"].includes(item.type) ? `<pre class="runner-code">${escapeHtml(item.code_block)}</pre>` : ""}${["code_repair", "coding"].includes(item.type) ? `<div class="code-purpose">${item.code_block ? "题目提供的代码已放入编辑区；请补全或修正后提交。" : "请在编辑区完成满足输入、输出和硬性要求的 C11 程序。"}</div>` : ""}${item.input_spec ? `<p class="muted" style="margin-top:10px;font-size:10px"><strong>输入：</strong>${escapeHtml(item.input_spec)}</p>` : ""}${item.output_spec ? `<p class="muted" style="margin-top:5px;font-size:10px"><strong>输出：</strong>${escapeHtml(item.output_spec)}</p>` : ""}${requirementBlock}${exampleBlock}${interaction}<div class="runner-actions"><span>${review ? "本题已配置演示判分与解析" : "本题来自完整题库，原型只记录作答，不伪装自动判分"}</span><div><button class="button button-secondary button-small" data-action="run-demo">${icon("play")} 演示运行</button><button class="button button-primary button-small" data-action="submit-runner">提交记录</button></div></div><div class="runner-feedback" id="runnerFeedback"></div>`;
    openModal({
      title: escapeHtml(item.title),
      subtitle: `${item.id} / ${escapeHtml(item.chapter_name)} / ${item.type === "coding" ? "允许完整 AI 辅助并记录程度" : "分阶段评测演示"}`,
      body,
      footer: `<p>可以跳过本题；跳过不会计入能力结论。</p><div class="modal-foot-actions"><button class="button button-primary" data-action="skip-item">${icon("arrow")} 跳过本题</button></div>`,
      wide: item.type === "coding" || item.type === "code_repair"
    });
  }

  function submitRunner() {
    if (!activeRunner) return;
    if (activeRunner.submitted) {
      showToast("本题已经提交，学习分析已根据这次作答更新。");
      return;
    }
    const item = getItem(activeRunner.itemId);
    const review = BANK.demoReviews[item.id];
    const feedback = document.getElementById("runnerFeedback");
    let content = "";
    let correct = null;
    if (!review) {
      content = `<strong>作答已记录。</strong><br>这道题来自 v2.0 题库，本次原型没有开放自动判分。你的真实作答已进入分析证据，但不会伪造正确率。`;
    } else if (item.type === "single_choice") {
      if (!activeRunner.option) {
        showToast("先选择一个选项，再提交。");
        return;
      }
      correct = activeRunner.option === String(review.content).trim();
      content = `<strong>${correct ? "演示判定：正确" : "演示判定：需要再看一步"}。</strong><br>${escapeHtml(review.explanation)}`;
    } else if (item.type === "output_prediction") {
      const answer = (document.getElementById("runnerAnswer")?.value || "").replaceAll("\r", "").trimEnd();
      const expected = String(review.content).replaceAll("\r", "").trimEnd();
      correct = answer === expected;
      content = `<strong>${correct ? "演示判定：输出一致" : "演示判定：输出不一致"}。</strong><br>标准输出为 <span class="mono">${escapeHtml(expected.replaceAll("\n", " / "))}</span>。<br>${escapeHtml(review.explanation)}`;
    } else if (item.type === "code_repair" || item.type === "coding") {
      content = `<strong>作答已提交并记录。</strong><br>本原型不编译代码，也不会把这次提交伪装成通过。可参考本题的评分意图：${escapeHtml(review.explanation)}`;
    } else {
      content = `<strong>作答已提交并记录。</strong><br>简答与设计题需要量规评分。本题演示解析：${escapeHtml(review.explanation)}`;
    }
    activeRunner.submitted = true;
    recordLearningEvidence({
      itemId: item.id,
      title: item.title,
      source: "practice",
      dimensions: item.dimensions || [],
      correct,
      level: item.difficulty
    });
    feedback.innerHTML = content;
    feedback.classList.add("is-visible");
    showToast("真实作答已记录；学习分析已根据本次提交更新。");
  }

  function buildKnowledgeQuizRound() {
    const total = 5;
    const offset = (state.knowledgeTestGeneration * total) % generatedKnowledgeQuestions.length;
    const questions = Array.from({ length: total }, (_, index) => generatedKnowledgeQuestions[(offset + index) % generatedKnowledgeQuestions.length]);
    return { questions, index: 0, selectedIndex: null, answered: false, score: 0, results: [], complete: false };
  }

  async function runOptionalCSandbox(question, code) {
    if (!apiConfig?.sandboxUrl) return { configured: false, status: "not-configured" };
    if (!Array.isArray(question.tests) || !question.tests.length) return { configured: true, status: "no-tests" };
    try {
      const sandboxToken = apiConfig.sandboxToken ? normalizeApiCredential(apiConfig.sandboxToken, "沙箱 Token") : "";
      const response = await fetch(apiConfig.sandboxUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(sandboxToken ? { "Authorization": `Bearer ${sandboxToken}` } : {})
        },
        body: JSON.stringify({ language: "c", standard: "c11", code, tests: question.tests })
      });
      if (!response.ok) throw new Error(`沙箱请求失败（${response.status}）`);
      const data = await response.json();
      return {
        configured: true,
        status: data.passed ? "passed" : "failed",
        compiles: Boolean(data.compiles),
        runs: Boolean(data.runs),
        passed: Boolean(data.passed),
        stdout: String(data.stdout || ""),
        stderr: String(data.stderr || ""),
        results: Array.isArray(data.results) ? data.results : []
      };
    } catch (error) {
      return { configured: true, status: "error", error: error.message || "沙箱不可用" };
    }
  }
  async function requestModelCodingEvaluation(question, code) {
    const sandbox = await runOptionalCSandbox(question, code);
    const result = await callJsonModelWithRetry({
      system: "你是 C11 代码评审器。根据题目规格、代码和可选沙箱结果判断正确性。只输出单行合法 JSON，不输出 Markdown、解释或代码块。",
      user: `题目与提交：${JSON.stringify({ title: question.title, point: question.point, level: question.level, prompt: question.prompt, tests: question.tests || [], code, sandbox })}
输出紧凑 JSON：{"correct":true,"compiles":true,"runs":true,"summary":"核心判断","issues":["具体问题"],"suggestions":["最小修改建议"],"failedCases":["失败输入与原因"]}
判断规则：能够编译、运行并满足核心要求即 correct=true；不同实现不能仅因写法不同判错；所有字符串必须单行。`,
      json: true,
      temperature: 0.1,
      maxTokens: 5000
    });
    return {
      correct: Boolean(result.correct),
      compiles: Boolean(result.compiles),
      runs: Boolean(result.runs),
      summary: String(result.summary || (result.correct ? "代码满足题目要求。" : "代码没有满足题目要求。")),
      issues: Array.isArray(result.issues) ? result.issues.map(String) : [],
      suggestions: Array.isArray(result.suggestions) ? result.suggestions.map(String) : [],
      failedCases: Array.isArray(result.failedCases) ? result.failedCases.map(String) : [],
      sandbox
    };
  }
  async function generateProfileFromAssessment() {
    if (!activeGradientQuiz || !activeGradientQuiz.complete) {
      showToast("请先完成本轮 10 题测评。");
      return;
    }
    const quiz = activeGradientQuiz;
    const total = quiz.questions.length;
    const conceptResults = quiz.results.filter((result) => result.type === "concept");
    const codingResults = quiz.results.filter((result) => result.type === "coding");
    const conceptRate = conceptResults.length ? conceptResults.filter((result) => result.correct).length / conceptResults.length : 0.5;
    const codingRate = codingResults.length ? codingResults.filter((result) => result.correct).length / codingResults.length : 0.5;
    const mistakes = quiz.results.filter((result) => !result.correct).map((result) => ({ title: result.title, type: result.type, level: result.level, point: result.point }));
    openModal({
      title: "AI 正在生成能力画像",
      subtitle: "结合本轮 10 题作答生成针对性建议",
      body: `<div class="api-loading-panel"><span class="agent-spinner"></span><div><strong>正在分析答题表现</strong><p>模型会结合正确率、题型、难度和错题知识点，生成下一次练习建议。</p></div></div>`,
      footer: `<p>画像建议由 CodeGrowth 内置模型生成。</p><div class="modal-foot-actions"><button class="button button-ghost" data-action="close-modal">取消</button></div>`
    });
    try {
      const queueCandidates = ["CG-C01-02", "CG-C02-02", "CG-C03-03", "CG-C04-04", "CG-C07-03", "CG-C09-03", "CG-C12-04", "CG-C16-05"].map((id) => getItem(id)).filter(Boolean).map((item) => ({ id: item.id, title: item.title, point: item.knowledge?.[0] || item.chapter_name, level: item.difficulty, type: item.type }));
      const advice = await callJsonModelWithRetry({
        system: "你是 CodeGrowth 学习分析器。只输出单行合法 JSON，不输出 Markdown、解释或代码块。",
        user: `测评数据：${JSON.stringify({ score: quiz.score, total, conceptRate: Math.round(conceptRate * 100), codingRate: Math.round(codingRate * 100), results: quiz.results, queueCandidates }, null, 2)}
输出紧凑 JSON，字段必须齐全：
{"title":"具体建议标题","summary":"结合错题说明能力状况","weakPoints":["薄弱点"],"nextStep":"下一步动作","dimensionScores":{"concept":0,"tracing":0,"repair":0,"implementation":0,"robustness":0,"algorithm":0},"profileTraits":["画像特征1","画像特征2","画像特征3"],"learningQueue":[{"title":"任务标题","detail":"安排原因","status":"进行中","action":"practice","itemId":"从 queueCandidates 中选择","reason":"对应错题或证据"},{"title":"任务标题","detail":"安排原因","status":"待开始","action":"review","itemId":"从 queueCandidates 中选择","reason":"对应错题或证据"},{"title":"任务标题","detail":"安排原因","status":"待复测","action":"retest","itemId":"从 queueCandidates 中选择","reason":"对应错题或证据"}]}
dimensionScores 为 0-100 整数；learningQueue 必须正好 3 项；所有字符串必须单行，不能有真实换行。`,
        json: true,
        temperature: 0.2,
        maxTokens: 5000
      });
      const scoreKeys = ["concept", "tracing", "repair", "implementation", "robustness", "algorithm"];
      const modelScores = advice?.dimensionScores || {};
      const normalizedScores = scoreKeys.map((key) => {
        const value = Number(modelScores[key]);
        if (!Number.isFinite(value)) throw new Error(`模型没有返回 ${key} 的有效评分。`);
        return Math.max(0, Math.min(100, Math.round(value)));
      });
      const generatedQueue = Array.isArray(advice?.learningQueue) ? advice.learningQueue.slice(0, 3).map((task, index) => ({
        title: String(task.title || `学习任务 ${index + 1}`),
        detail: String(task.detail || task.reason || "针对本次错题生成的学习任务"),
        status: String(task.status || (index === 0 ? "进行中" : "待开始")),
        action: ["practice", "review", "retest"].includes(task.action) ? task.action : "practice",
        itemId: getItem(task.itemId) ? task.itemId : queueCandidates[index % queueCandidates.length]?.id
      })) : [];
      if (generatedQueue.length !== 3) throw new Error("模型没有返回完整的 3 项学习队列。");
      dimensions.forEach((dimension, index) => { dimension.value = normalizedScores[index]; });
      const values = normalizedScores.slice();
      const generatedProfile = {
        attemptId: quiz.attemptId,
        values,
        score: quiz.score,
        total,
        conceptRate: Math.round(conceptRate * 100),
        codingRate: Math.round(codingRate * 100),
        mistakes,
        strengths: quiz.results.filter((result) => result.correct).map((result) => result.point),
        learningQueue: generatedQueue,
        profileTraits: Array.isArray(advice.profileTraits) ? advice.profileTraits.map(String).slice(0, 3) : [],
        advice: {
          title: String(advice.title || "根据本次测评为您安排下一步"),
          summary: String(advice.summary || "请结合错题知识点进行针对性复习。"),
          weakPoints: Array.isArray(advice.weakPoints) ? advice.weakPoints.map(String) : mistakes.map((item) => item.point),
          nextStep: String(advice.nextStep || "先复习错题知识点，再完成同类题复测。")
        },
        generatedAt: new Date().toISOString()
      };
      quiz.completedAt = quiz.completedAt || new Date().toISOString();
      localStorage.setItem("cg-initial-complete", "1");
      localStorage.setItem(ASSESSMENT_MODE_KEY, "assessed");
      localStorage.setItem("cg-generated-profile", JSON.stringify(generatedProfile));
      state.assessmentSkipped = false;
      saveAssessmentAttempt(quiz, generatedProfile);
      state.initialComplete = true;
      clearAssessmentProgress();
      closeModal();
      navigate("home");
      showToast(`能力画像已生成：综合 ${quiz.score}/${total}，概念 ${generatedProfile.conceptRate}%，编程 ${generatedProfile.codingRate}%。`);
    } catch (error) {
      openModal({
        title: "画像生成失败",
        subtitle: "内置模型没有返回有效分析",
        body: `<div class="api-error-panel">${icon("alert")}<div><strong>无法生成能力画像</strong><p>${escapeHtml(error.message || "未知错误")}</p></div></div>`,
        footer: `<p>本轮作答仍保留，可以直接重试。</p><div class="modal-foot-actions"><button class="button button-ghost" data-action="close-modal">关闭</button><button class="button button-primary" data-action="generate-profile-from-assessment">${icon("refresh")} 重试</button></div>`
      });
    }
  }
  function normalizeGeneratedAssessment(payload) {
    const rawQuestions = Array.isArray(payload) ? payload : payload?.questions;
    if (!Array.isArray(rawQuestions) || rawQuestions.length < 10) throw new Error("模型没有生成完整的 10 道题。");
    const normalized = rawQuestions.slice(0, 10).map((item, index) => {
      const type = item?.type === "coding" ? "coding" : item?.type === "concept" ? "concept" : null;
      if (!type) throw new Error(`第 ${index + 1} 题缺少有效类型。`);
      const rawLevel = String(item.level ?? item.difficulty ?? "1").replace(/[^0-9]/g, "");
      const level = Math.max(1, Math.min(4, Number(rawLevel) || 1));
      const title = String(item.title || `第 ${index + 1} 题`).trim();
      const prompt = String(item.prompt || item.question || "").trim();
      const point = String(item.point || item.knowledgePoint || "C 语言").trim();
      if (!prompt) throw new Error(`第 ${index + 1} 题缺少题干。`);
      if (type === "concept") {
        const options = Array.isArray(item.options) ? item.options.map(String).filter(Boolean) : [];
        if (options.length < 2) throw new Error(`第 ${index + 1} 道概念题缺少选项。`);
        let correctIndex = Number(item.correctIndex);
        if (!Number.isInteger(correctIndex) || correctIndex < 0 || correctIndex >= options.length) {
          const answerText = String(item.correctAnswer || item.answer || "").trim();
          correctIndex = options.findIndex((option) => option.trim() === answerText);
        }
        if (correctIndex < 0 || correctIndex >= options.length) throw new Error(`第 ${index + 1} 道概念题缺少有效答案。`);
        return { id: `ai-${state.gradientAssessmentGeneration}-${index + 1}`, type, level, difficulty: `L${level}`, title, point, prompt, options, correctIndex, explanation: String(item.explanation || "请回看题目涉及的核心规则。") };
      }
      return { id: `ai-${state.gradientAssessmentGeneration}-${index + 1}`, type, level, difficulty: `L${level}`, title, point, prompt, starterCode: String(item.starterCode || item.code || "#include <stdio.h>\n\nint main(void) {\n    // 在这里完成实现\n    return 0;\n}"), tests: Array.isArray(item.tests) ? item.tests.map((test) => ({ input: String(test.input || ""), expectedOutput: String(test.expectedOutput || test.expected || "") })) : [], explanation: String(item.explanation || "") };
    });
    const conceptCount = normalized.filter((question) => question.type === "concept").length;
    const codingCount = normalized.filter((question) => question.type === "coding").length;
    if (conceptCount !== 5 || codingCount !== 5) throw new Error(`模型生成的题型比例不正确：概念 ${conceptCount} 道，编程 ${codingCount} 道。`);
    return normalized.sort((a, b) => a.level - b.level);
  }

  function buildAssessmentVariation() {
    const seed = globalThis.crypto?.randomUUID?.() || `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
    const conceptPool = ["整数类型与溢出", "运算符优先级与表达式", "分支与短路求值", "循环边界与迭代", "数组下标与越界", "字符串结尾与缓冲区", "指针值传递与解引用", "const 与只读视图", "结构体与内存布局", "递归终止条件", "动态内存生命周期", "未定义行为识别", "代码追踪与输出预测", "函数返回值与错误处理", "位运算基础", "文件读写边界"];
    const codingPool = ["整数范围判断", "日期与闰年边界", "数组统计与极值", "字符串反转或规范化", "回文与字符分类", "指针交换或置空", "结构体排序与查找", "递归改迭代", "动态数组扩容", "位掩码与状态标记", "矩阵边界遍历", "栈或队列的数组实现", "二分查找边界", "素数或因数判断", "输入校验与错误返回", "文件行处理"];
    const shuffle = (items) => {
      const copy = items.slice();
      for (let i = copy.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return copy;
    };
    const recentTitles = loadAssessmentHistory()
      .slice(-3)
      .flatMap((entry) => Array.isArray(entry.results) ? entry.results.map((result) => result.title) : [])
      .filter(Boolean)
      .slice(-16)
      .map((title) => String(title).slice(0, 40));
    return {
      seed,
      conceptTopics: shuffle(conceptPool).slice(0, 5),
      codingTopics: shuffle(codingPool).slice(0, 5),
      recentTitles
    };
  }

  async function openCombinedAssessment() {
    activeGradientQuiz = activeGradientQuiz || loadAssessmentProgress();
    if (activeGradientQuiz) {
      renderGradientAssessmentModal();
      return;
    }
    state.gradientAssessmentGeneration += 1;
    const variation = buildAssessmentVariation();
    const requestId = ++state.gradientRequestId;
    openModal({
      title: "AI 正在生成测评",
      subtitle: "10 道概念 + 编程梯度题",
      body: `<div class="api-loading-panel"><span class="agent-spinner"></span><div><strong>正在生成测评</strong><p>CodeGrowth 内置模型正在设计 5 道概念题和 5 道编程题，并按 L1 → L4 排列难度。</p></div></div>`,
      footer: `<p>题目由 CodeGrowth 内置模型实时生成。</p><div class="modal-foot-actions"><button class="button button-ghost" data-action="close-modal">取消</button></div>`
    });
    try {
      const generationSystem = "你是 CodeGrowth 的 C11 测评出题器。题目必须准确、适合计算机专业大一学生、不能照搬固定题库。只输出合法 JSON，不要 Markdown。";
      const [conceptSet, codingSet] = await Promise.all([
        callJsonModelWithRetry({
          system: generationSystem,
          user: `只生成 5 道 C11 概念题，levels 分别为 1、2、2、3、4。不要生成编程实现题。题干和选项保持简短，每题 explanation 不超过 60 个汉字。
本轮唯一随机种子：${variation.seed}
本轮优先覆盖方向：${variation.conceptTopics.join("、")}
最近已经出现过、必须换新题目的标题：${JSON.stringify(variation.recentTitles)}
每个方向最多 1 题，禁止照搬固定题库或复用常见模板；即使相似知识点也必须使用新的情境、输入和问法。
返回 JSON：
{"questions":[{"type":"concept","level":1,"title":"...","point":"...","prompt":"...","options":["A","B","C","D"],"correctIndex":0,"explanation":"..."}]}`,
          json: true,
          temperature: 0.9,
          maxTokens: 8000
        }),
        callJsonModelWithRetry({
          system: generationSystem,
          user: `只生成 5 道 C11 现场编程题，levels 分别为 1、2、2、3、4。每题给出简洁规格和 2 个测试用例，不要给固定标准答案。不要返回 starterCode；前端会提供统一编辑模板。所有字符串必须单行，prompt 不超过 100 个汉字，测试输入中的换行用反斜杠 n 表示。
本轮唯一随机种子：${variation.seed}
本轮必须各选一个不同方向：${variation.codingTopics.join("、")}
最近已经出现过、必须换新任务的标题：${JSON.stringify(variation.recentTitles)}
5 道题必须使用不同业务场景和不同输入输出，不能只是替换函数名或变量名；禁止复用固定题库模板。
返回 JSON：
{"questions":[{"type":"coding","level":1,"title":"...","point":"...","prompt":"完整题目规格、输入输出与约束","tests":[{"input":"...","expectedOutput":"..."}],"explanation":"评分关注点"}]}`,
          json: true,
          temperature: 0.9,
          maxTokens: 8000
        })
      ]);
      const generated = { questions: [...(conceptSet?.questions || []), ...(codingSet?.questions || [])] };      if (requestId !== state.gradientRequestId || modalBackdrop.hidden) return;
      const questions = normalizeGeneratedAssessment(generated);
      activeGradientQuiz = {
        attemptId: `assessment-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        generation: state.gradientAssessmentGeneration,
        generationSeed: variation.seed,
        startedAt: new Date().toISOString(),
        completedAt: null,
        questions,
        index: 0,
        selectedIndex: null,
        answered: false,
        draftCode: null,
        submittedCode: null,
        grading: false,
        modelVerdict: null,
        modelError: null,
        score: 0,
        results: [],
        complete: false
      };
      saveAssessmentProgress(activeGradientQuiz);
      renderGradientAssessmentModal();
    } catch (error) {
      if (requestId !== state.gradientRequestId || modalBackdrop.hidden) return;
      openModal({
        title: "测评生成失败",
        subtitle: "模型 API 没有返回可用题目",
        body: `<div class="api-error-panel">${icon("alert")}<div><strong>无法生成 10 道题</strong><p>${escapeHtml(error.message || "未知错误")}</p><p>模型服务暂时不可用，请稍后重试。</p></div></div>`,
        footer: `<p>不会使用本地固定题库替代。</p><div class="modal-foot-actions"><button class="button button-ghost" data-action="close-modal">关闭</button><button class="button button-primary" data-action="open-combined-assessment">${icon("refresh")} 重试</button></div>`
      });
    }
  }
  function renderGradientAssessmentModal() {
    if (!activeGradientQuiz) return;
    const quiz = activeGradientQuiz;
    if (quiz.complete) {
      const total = quiz.questions.length;
      const accuracy = Math.round(quiz.score / total * 100);
      const conceptResults = quiz.results.filter((result) => result.type === "concept");
      const codingResults = quiz.results.filter((result) => result.type === "coding");
      const correctIn = (results) => results.filter((result) => result.correct).length;
      openModal({
        title: "梯度测评结果",
        subtitle: "大模型实时生成与批改 · 概念题与编程题分开统计",
        wide: true,
        body: `<div class="gradient-result-hero"><span class="knowledge-result-icon">${icon("brain")}</span><div><span class="context-label">综合得分</span><strong>${quiz.score} / ${total}</strong><p>本组题覆盖 L1 到 L4。概念题检查规则理解，编程题检查将规则转成可运行代码的能力。</p></div></div><div class="gradient-result-grid"><div><span>总正确率</span><strong>${accuracy}%</strong></div><div><span>概念题</span><strong>${correctIn(conceptResults)} / ${conceptResults.length}</strong></div><div><span>编程题</span><strong>${correctIn(codingResults)} / ${codingResults.length}</strong></div></div><div class="gradient-result-list">${quiz.results.map((result, index) => `<div class="gradient-result-row ${result.correct ? "is-correct" : "is-wrong"}"><span>${String(index + 1).padStart(2, "0")}</span><div><strong>${result.title}</strong><small>${result.type === "coding" ? "编程题" : "概念题"} · L${result.level} · ${result.point}</small></div><b>${result.correct ? "通过" : "需复习"}</b></div>`).join("")}</div>`,
        footer: `<p>本轮 10 道题由大模型实时生成，难度按 L1 → L4 递进。</p><div class="modal-foot-actions"><button class="button button-ghost" data-action="close-modal">关闭</button><button class="button button-secondary" data-action="regenerate-combined-assessment">${icon("refresh")} 再生成一组</button><button class="button button-primary" data-action="generate-profile-from-assessment">${icon("radar")} 生成能力画像</button></div>`
      });
      return;
    }
    const question = quiz.questions[quiz.index];
    const selected = quiz.selectedIndex;
    const isCoding = question.type === "coding";
    const optionHtml = !isCoding ? question.options.map((option, index) => {
      const classes = ["knowledge-option"];
      if (quiz.answered) {
        if (index === question.correctIndex) classes.push("is-correct");
        else if (index === selected) classes.push("is-wrong");
      } else if (index === selected) classes.push("is-selected");
      return `<button class="${classes.join(" ")}" data-action="gradient-select-option" data-index="${index}" ${quiz.answered || quiz.grading ? "disabled" : ""}><span>${String.fromCharCode(65 + index)}</span><b>${escapeHtml(option)}</b></button>`;
    }).join("") : "";
    const currentResult = quiz.results.length > quiz.index ? quiz.results[quiz.index] : null;
    const correct = Boolean(currentResult?.correct);
    const verdict = quiz.modelVerdict;
    const feedbackHtml = quiz.grading
      ? `<div class="gradient-feedback is-grading"><span class="agent-spinner"></span><div><strong>大模型正在实时批改</strong><p>正在检查代码能否编译、运行并满足题目要求。</p></div></div>`
      : quiz.modelError ? `<div class="gradient-feedback is-error"><strong>大模型批改失败</strong><p>${escapeHtml(quiz.modelError)}</p><p>请稍后重试。</p></div>`
      : quiz.answered ? `<div class="gradient-feedback ${correct ? "is-correct" : "is-wrong"}"><strong>${correct ? "大模型判定：正确" : "大模型判定：仍有问题"}</strong><p>${escapeHtml(verdict?.summary || question.explanation)}</p>${question.type === "coding" ? `<div class="gradient-diagnostics"><span class="${verdict?.compiles ? "is-pass" : "is-fail"}">编译：${verdict?.compiles ? "可编译" : "不可编译"}</span><span class="${verdict?.runs ? "is-pass" : "is-fail"}">运行：${verdict?.runs ? "可运行" : "运行失败"}</span><span class="${verdict?.sandbox?.status === "passed" ? "is-pass" : verdict?.sandbox?.status === "failed" ? "is-fail" : ""}">沙箱：${verdict?.sandbox?.status === "passed" ? "通过" : verdict?.sandbox?.status === "failed" ? "未通过" : verdict?.sandbox?.status === "error" ? "不可用" : verdict?.sandbox?.status === "no-tests" ? "无测试用例" : "未配置"}</span></div>` : ""}${verdict?.issues?.length ? `<ul>${verdict.issues.map((issue) => `<li>${escapeHtml(issue)}</li>`).join("")}</ul>` : ""}${verdict?.failedCases?.length ? `<div class="gradient-failed-cases"><b>失败用例</b>${verdict.failedCases.map((item) => `<span>${escapeHtml(item)}</span>`).join("")}</div>` : ""}${verdict?.suggestions?.length ? `<div class="gradient-suggestions"><b>修改建议</b>${verdict.suggestions.map((suggestion) => `<span>${escapeHtml(suggestion)}</span>`).join("")}</div>` : ""}</div>` : "";
    const difficultyRail = [1, 2, 3, 4].map((level) => `<span class="${question.level >= level ? "is-active" : ""}">L${level}</span>`).join("");
    openModal({
      title: "知识与现场编程 · 10 题",
      subtitle: "大模型实时生成与批改 · L1 → L4 难度梯度 · 概念题 + 编程题",
      wide: isCoding,
      body: `<div class="gradient-quiz-head"><div class="tag-row"><span class="tag tag-blue">大模型实时生成</span><span class="tag ${isCoding ? "tag-gold" : "tag-green"}">${isCoding ? "编程题" : "概念题"}</span><span class="tag">${question.point}</span><span class="tag ${difficultyClass(question.difficulty)}">${question.difficulty}</span></div><span class="knowledge-question-count">${quiz.index + 1} / ${quiz.questions.length}</span></div><div class="gradient-progress"><div class="progress-track"><div class="progress-fill accent" style="width:${(quiz.index + (quiz.answered ? 1 : 0)) / quiz.questions.length * 100}%"></div></div><div class="gradient-levels">${difficultyRail}</div><span>${escapeHtml(apiConfig.model || "内置模型")} · 批次 ${escapeHtml(String(quiz.generationSeed || state.gradientAssessmentGeneration).slice(0, 8))}</span></div><h3 class="gradient-question-title">${escapeHtml(question.title)}</h3><p class="gradient-question-prompt">${escapeHtml(question.prompt)}</p>${isCoding ? `<div class="gradient-editor-head"><span>${icon("terminal")} 现场编程</span><small>本题由大模型生成，提交后实时判断是否正确</small></div><textarea class="gradient-code-editor" id="gradientCodeInput" spellcheck="false" aria-label="编程题答案" ${quiz.answered || quiz.grading ? "disabled" : ""}>${escapeHtml(quiz.answered ? quiz.submittedCode : (quiz.draftCode ?? question.starterCode))}</textarea>` : `<div class="knowledge-option-list">${optionHtml}</div>`}${feedbackHtml}`,
      footer: `<p>概念题由选项判定，编程题由大模型实时批改。</p><div class="modal-foot-actions"><button class="button button-ghost" data-action="close-modal">退出</button>${quiz.grading ? `<button class="button button-primary" disabled><span class="agent-spinner"></span> 大模型批改中</button>` : quiz.answered ? `<button class="button button-primary" data-action="gradient-next-question">${quiz.index === quiz.questions.length - 1 ? "查看结果" : "下一题"} ${icon("arrow")}</button>` : `<button class="button button-primary" data-action="gradient-submit-answer">提交本题</button>`}</div>`
    });
  }
  function openKnowledgeTest() {
    state.knowledgeTestGeneration += 1;
    activeKnowledgeQuiz = buildKnowledgeQuizRound();
    renderKnowledgeQuizModal();
  }

  function renderKnowledgeQuizModal() {
    if (!activeKnowledgeQuiz) return;
    const quiz = activeKnowledgeQuiz;
    if (quiz.complete) {
      const total = quiz.questions.length;
      const accuracy = Math.round(quiz.score / total * 100);
      const missed = [...new Set(quiz.results.filter((result) => !result.correct).map((result) => result.point))];
      openModal({
        title: "知识测试结果",
        subtitle: "大模型生成 · 纯知识题",
        body: `<div class="knowledge-result-hero"><span class="knowledge-result-icon">${icon("brain")}</span><div><span class="context-label">本轮得分</span><strong>${quiz.score} / ${total}</strong><p>${accuracy >= 80 ? "知识基础较稳，可以进入更细的规则辨析。" : accuracy >= 60 ? "基础概念已经建立，但仍有规则边界需要补齐。" : "建议先回顾术语、规则和限制条件，再进入编程练习。"}</p></div></div><div class="knowledge-result-grid"><div><span>正确率</span><strong>${accuracy}%</strong></div><div><span>正确</span><strong>${quiz.score}</strong></div><div><span>待补知识点</span><strong>${missed.length}</strong></div></div><div class="knowledge-result-details">${quiz.results.map((result, index) => `<div class="knowledge-result-row ${result.correct ? "is-correct" : "is-wrong"}"><span>${String(index + 1).padStart(2, "0")}</span><div><strong>${result.point}</strong><small>${result.correct ? "回答正确" : `未掌握：${result.explanation}`}</small></div><b>${result.correct ? "正确" : "需复习"}</b></div>`).join("")}</div>`,
        footer: `<p>本轮题目由大模型生成，全部为纯知识题。</p><div class="modal-foot-actions"><button class="button button-secondary" data-action="close-modal">关闭</button><button class="button button-primary" data-action="knowledge-regenerate">${icon("refresh")} 再来一组</button></div>`
      });
      return;
    }
    const question = quiz.questions[quiz.index];
    const selected = quiz.selectedIndex;
    const options = question.options.map((option, index) => {
      const classes = ["knowledge-option"];
      if (quiz.answered) {
        if (index === question.correctIndex) classes.push("is-correct");
        else if (index === selected) classes.push("is-wrong");
      } else if (index === selected) classes.push("is-selected");
      return `<button class="${classes.join(" ")}" data-action="knowledge-select-option" data-index="${index}" ${quiz.answered || quiz.grading ? "disabled" : ""}><span>${String.fromCharCode(65 + index)}</span><b>${escapeHtml(option)}</b></button>`;
    }).join("");
    const correct = quiz.answered && selected === question.correctIndex;
    openModal({
      title: "知识测试",
      subtitle: "大模型生成 · 纯知识题 · 不包含编程实现",
      body: `<div class="knowledge-quiz-head"><div class="tag-row"><span class="tag tag-blue">大模型生成</span><span class="tag">${question.point}</span><span class="tag ${difficultyClass(question.difficulty)}">${question.difficulty}</span></div><span class="knowledge-question-count">${quiz.index + 1} / ${quiz.questions.length}</span></div><div class="knowledge-progress"><div class="progress-track"><div class="progress-fill accent" style="width:${(quiz.index + (quiz.answered ? 1 : 0)) / quiz.questions.length * 100}%"></div></div><span>生成批次 ${state.knowledgeTestGeneration}</span></div><p class="knowledge-question-text">${escapeHtml(question.prompt)}</p><div class="knowledge-option-list">${options}</div>${quiz.answered ? `<div class="knowledge-answer-feedback ${correct ? "is-correct" : "is-wrong"}"><strong>${correct ? "回答正确" : "回答错误"}</strong><p>${escapeHtml(question.explanation)}</p></div>` : `<p class="knowledge-quiz-note">请选择一个答案。本轮只测试知识理解，不要求写代码或修复程序。</p>`}`,
      footer: `<p>纯知识选择 · 大模型生成</p><div class="modal-foot-actions"><button class="button button-ghost" data-action="close-modal">退出</button>${quiz.answered ? `<button class="button button-primary" data-action="knowledge-next-question">${quiz.index === quiz.questions.length - 1 ? "查看结果" : "下一题"} ${icon("arrow")}</button>` : `<button class="button button-primary" data-action="knowledge-submit-answer" ${selected === null ? "disabled" : ""}>提交答案</button>`}</div>`
    });
  }
  function openUpload() {
    openModal({
      title: "代码上传",
      subtitle: "从已有代码中抽取能力信号",
      body: `<div class="upload-zone" id="uploadZone"><div>${icon("upload")}<strong>拖入 .c / .h / .zip 文件</strong><p>原型不会上传到服务器，只读取本地文件名用于演示。</p><button class="button button-secondary button-small" data-action="pick-file" style="margin-top:12px">选择文件</button><input id="codeFile" type="file" accept=".c,.h,.zip" /></div></div><div class="upload-result" id="uploadResult"></div><div class="panel panel-pad" style="margin-top:14px;background:var(--paper)"><strong style="color:var(--ink-deep);font-size:12px">会分析什么</strong><p class="muted" style="margin-top:5px;font-size:10px">函数结构、代码追踪线索、潜在边界缺口、测试覆盖与文件组织。真实环境会运行静态分析和受控测试，本原型只展示流程。</p></div>`,
      footer: `<p>文件不会离开浏览器。</p><div class="modal-foot-actions"><button class="button button-ghost" data-action="close-modal">取消</button><button class="button button-primary" id="analyzeUpload" data-action="analyze-upload" disabled>开始分析</button></div>`,
      onOpen: () => {
        const input = document.getElementById("codeFile");
        const zone = document.getElementById("uploadZone");
        const result = document.getElementById("uploadResult");
        const analyze = document.getElementById("analyzeUpload");
        const setFile = (file) => {
          if (!file) return;
          result.innerHTML = `<strong>已选择：${escapeHtml(file.name)}</strong><br>大小约 ${Math.max(1, Math.round(file.size / 1024))} KB。点击“开始分析”进入演示流程。`;
          result.classList.add("is-visible");
          analyze.disabled = false;
        };
        input.addEventListener("change", () => setFile(input.files[0]));
        zone.addEventListener("dragover", (event) => { event.preventDefault(); zone.classList.add("is-dragging"); });
        zone.addEventListener("dragleave", () => zone.classList.remove("is-dragging"));
        zone.addEventListener("drop", (event) => { event.preventDefault(); zone.classList.remove("is-dragging"); setFile(event.dataTransfer.files[0]); });
      }
    });
  }

  function openCodingLab() {
    const item = getItem("CG-C09-03");
    activeLab = { assistance: 2 };
    openModal({
      title: "浏览器现场编程",
      subtitle: "CG-C09-03 / 指针与地址 / 允许完整 AI 辅助",
      wide: true,
      body: `<div class="stream-status">${icon("shield")} 本次编辑、运行和 AI 辅助程度会一起记录；不强制答辩验证。</div><div class="lab-grid" style="margin-top:14px"><section><div class="editor-shell"><div class="editor-head"><strong>lab_pointer.c</strong><span>C11</span><span style="margin-left:auto">演示编辑器</span></div><textarea class="editor-area" id="labEditor" spellcheck="false">${escapeHtml(item.code_block)}</textarea></div><div class="editor-actions"><button class="button button-primary button-small" data-action="run-lab">${icon("play")} 演示运行</button><button class="button button-secondary button-small" data-action="submit-lab">提交现场记录</button><button class="button button-ghost button-small" data-action="open-tutor-from-lab">${icon("message")} 请求导师提示</button></div></section><aside class="lab-side"><div class="lab-card"><h3>允许的 AI 辅助</h3><p>需要明确记录当前辅助程度。</p><div class="assist-levels"><button class="assist-level ${activeLab.assistance === 0 ? "is-selected" : ""}" data-action="set-assist" data-level="0">0 · 完全独立</button><button class="assist-level ${activeLab.assistance === 1 ? "is-selected" : ""}" data-action="set-assist" data-level="1">1 · 概念提示</button><button class="assist-level ${activeLab.assistance === 2 ? "is-selected" : ""}" data-action="set-assist" data-level="2">2 · 分层追问</button><button class="assist-level ${activeLab.assistance === 3 ? "is-selected" : ""}" data-action="set-assist" data-level="3">3 · 完整辅助</button></div></div><div class="lab-card"><h3>运行输出</h3><div class="lab-output" id="labOutput">等待运行。原型不连接真实编译器。</div></div><div class="pending-policy">${icon("alert")}<span>提交后只记录为演示证据，不计入正式能力画像。</span></div></aside></div>`,
      footer: `<p>题目来自题库 v2.0；当前代码为可复现的演示起点。</p><div class="modal-foot-actions"><button class="button button-ghost" data-action="close-modal">关闭</button></div>`
    });
  }

  function openLesson(id) {
    const item = getItem(id);
    const lesson = {
      title: item ? item.title : "C 语言知识学习",
      subtitle: item ? `${item.chapter_name} · 标准知识` : "C 语言学习",
      goal: item ? `理解并应用：${item.knowledge.join("、")}。` : "学习当前 C 语言知识点。",
      points: item ? item.knowledge.slice(0, 3).map((point) => `掌握 ${point} 的核心用法与常见错误。`) : [],
      code: item?.code_block || "#include <stdio.h>\n\nint main(void) {\n    return 0;\n}",
      itemId: id
    };
    openModal({
      title: escapeHtml(lesson.title), subtitle: escapeHtml(lesson.subtitle), wide: true,
      body: `<div class="lesson-goal"><span>学习目标</span><p>${escapeHtml(lesson.goal)}</p></div><div class="lesson-points">${lesson.points.map((point,index)=>`<div><b>0${index+1}</b><span>${escapeHtml(point)}</span></div>`).join("")}</div><p class="context-label" style="margin-top:16px">示例代码</p><pre class="runner-code">${escapeHtml(lesson.code)}</pre><div class="correction-note" style="margin-top:14px">${icon("shield")}<span>先读懂代码，再进入对应练习。演示版不连接真实编译器。</span></div>`,
      footer: `<p>课程内容来自当前 C 语言学习路线。</p><div class="modal-foot-actions"><button class="button button-ghost" data-action="close-modal">关闭</button><button class="button button-primary" data-action="open-item" data-item="${lesson.itemId}">进入练习 ${icon("arrow")}</button></div>`
    });
  }

  function openEvidence(evidenceId) {
    const evidence = evidenceItems.find((item) => item.id === evidenceId);
    if (!evidence) return;
    openModal({
      title: evidence.title,
      subtitle: evidence.source,
      body: `<div class="tag-row"><span class="tag tag-blue">${evidence.dimension}</span><span class="tag ${evidence.confidence === "高" ? "tag-green" : evidence.confidence === "中" ? "tag-gold" : "tag-accent"}">置信度 ${evidence.confidence}</span><span class="tag">${evidence.verdict}</span></div><p class="runner-question" style="margin-top:16px">${evidence.detail}</p><div class="correction-note" style="margin-top:18px">${icon("shield")}<span>${evidence.correction}</span></div>`,
      footer: `<p>画像自动更新，但你可以纠正单条判断。</p><div class="modal-foot-actions"><button class="button button-secondary" data-action="close-modal">关闭</button><button class="button button-primary" data-action="open-correction">纠正这条判断</button></div>`
    });
  }

  function openCorrection() {
    openModal({
      title: "纠正能力判断",
      subtitle: "纠正会留下记录，不会静默覆盖历史",
      body: `<label class="context-label" for="correctionDimension">要纠正的内容</label><select id="correctionDimension" class="runner-area" style="min-height:42px;font-family:var(--font-body);margin-top:4px"><option>边界与测试：任务难度被低估</option><option>诊断改错：本次修改主要来自 AI</option><option>概念理解：题目本身存在歧义</option><option>AI 协作：辅助层级记录不准确</option></select><label class="context-label" for="correctionReason" style="margin-top:14px">补充理由</label><textarea id="correctionReason" class="runner-area" style="min-height:110px;font-family:var(--font-body);margin-top:4px" placeholder="说明发生了什么，以及你希望如何修正判断。"></textarea><div class="correction-note">${icon("shield")}<span>本次原型只演示交互流程。真实系统会将纠正原因、证据来源和时间写入审计记录。</span></div>`,
      footer: `<p>重大画像重置仍需要单独确认。</p><div class="modal-foot-actions"><button class="button button-ghost" data-action="close-modal">取消</button><button class="button button-primary" data-action="submit-correction">提交纠正</button></div>`
    });
  }

  let activeRunner = null;
  let activeLab = null;
  let activeKnowledgeQuiz = null;
  let activeGradientQuiz = loadAssessmentProgress();

  function openStageAssessment() {
    if (state.agentPaused) {
      showToast("自动干预虽已暂停，但评测仍可由你主动开始。");
    }
    openModal({
      title: "阶段诊断评测",
      subtitle: "第 2 阶段 / 自适应组卷 / 12 题",
      body: `<div class="stream-status">${icon("pulse")} 评测会按你的作答动态调整难度，整个过程允许 AI 辅助并记录程度。</div><div class="stage-strip" style="margin-top:16px;margin-bottom:0"><div class="stage-step is-done"><span class="stage-number">阶段 01</span><strong>基线</strong><span>已完成</span></div><div class="stage-step is-current"><span class="stage-number">阶段 02</span><strong>诊断</strong><span>6 / 12</span></div><div class="stage-step"><span class="stage-number">阶段 03</span><strong>现场</strong><span>待开始</span></div><div class="stage-step"><span class="stage-number">阶段 04</span><strong>复测</strong><span>待开始</span></div></div><div class="panel panel-pad" style="margin-top:16px;background:var(--paper)"><div class="section-head"><div><h3>本次重点</h3><p>依据当前最小能力板动态生成</p></div><span class="tag tag-accent">边界与测试</span></div><div class="history-events"><div class="history-event"><strong>代码修复</strong><span>检查根因说明、边界用例和回归质量。</span></div><div class="history-event"><strong>输出预测</strong><span>检查表达式求值与代码追踪。</span></div><div class="history-event"><strong>现场编程</strong><span>允许完整 AI 辅助，不强制答辩。</span></div></div></div><div class="pending-policy" style="margin-top:14px">${icon("shield")}<span>提交后画像自动更新，但单条判断可纠正；长路线调整仍会进入待确认队列。</span></div>`,
      footer: `<p>演示模式，不连接真实 Judge。</p><div class="modal-foot-actions"><button class="button button-ghost" data-action="close-modal">稍后再开始</button><button class="button button-primary" data-action="launch-stage-item">${icon("play")} 开始第 7 题</button></div>`
    });
  }

  function openAgentLog(logId) {
    const log = agentLogs.find((item) => item.id === logId) || agentLogs[0];
    openModal({
      title: "Agent 决策依据",
      subtitle: `${log.time} / ${log.id}`,
      body: `<div class="tag-row"><span class="tag tag-green">可追溯</span><span class="tag tag-blue">${log.title}</span></div><div class="panel panel-pad" style="margin-top:16px;background:var(--paper)"><p class="context-label">为什么行动</p><p class="runner-question" style="font-size:12px">${log.why}</p><p class="context-label" style="margin-top:16px">使用了什么证据</p><p class="runner-question" style="font-size:12px">${log.evidence}</p><p class="context-label" style="margin-top:16px">执行了什么</p><p class="runner-question" style="font-size:12px">${log.result}</p></div><div class="pending-policy" style="margin-top:14px">${icon("shield")}<span>若你发现判断有误，可纠正证据；若涉及长期路线，Agent 只会提出建议，不会自行执行。</span></div>`,
      footer: `<p>日志不可静默删除；只支持纠正与审计。</p><div class="modal-foot-actions"><button class="button button-secondary" data-action="close-modal">关闭</button><button class="button button-primary" data-action="open-correction">纠正判断</button></div>`
    });
  }

  function getWrongAnswerRecord(id) {
    return wrongAnswerRecords.find((record) => record.id === id) || wrongAnswerRecords[0];
  }

  function generateWrongAnswerTraining(recordId) {
    const record = getWrongAnswerRecord(recordId);
    if (!record) return;
    if (!state.wrongTrainingIds.includes(record.id)) state.wrongTrainingIds.push(record.id);
    const taskId = `wrong-task-${record.id}`;
    if (!state.agentTasks.some((task) => task.id === taskId)) {
      state.agentTasks.unshift({
        id: taskId,
        title: `${record.errorLabel}专项训练`,
        detail: `AI 错题分析：${record.title}`,
        status: "可开始",
        itemId: record.itemId
      });
    }
    state.agentRunLogs.unshift({
      title: `生成“${record.errorLabel}”专项训练`,
      summary: record.title,
      why: record.rootCause,
      result: `已关联 ${record.practiceIds.join("、")}，可从错题详情直接打开。`
    });
    renderRoute();
    showToast("专项训练已生成，并关联到当前错题。");
  }

  function queueWrongAnswerRetest(recordId) {
    const record = getWrongAnswerRecord(recordId);
    if (!record) return;
    if (!state.wrongRetestIds.includes(record.id)) state.wrongRetestIds.push(record.id);
    state.agentRunLogs.unshift({
      title: "将错题加入复测",
      summary: record.title,
      why: `当前状态为“${record.status}”，需要用新题验证是否迁移。`,
      result: "已加入复测队列，等待下一次阶段评测。"
    });
    renderRoute();
    showToast("已加入复测队列；下一次会用新题验证。");
  }
  function openAssistRecord() {
    const rows = [
      ["CG-C09-03", "现场编程", "层级 2 · 分层追问", "已记录", "11 月 30 日"],
      ["CG-C04-04", "现场编程", "层级 2 · 根因解释", "已记录", "11 月 27 日"],
      ["CG-C03-03", "代码修复", "层级 1 · 语法提醒", "已记录", "12 月 1 日"],
      ["CG-C16-05", "简答 / 设计", "独立完成", "待复测", "11 月 26 日"]
    ];
    openModal({
      title: "AI 辅助档案",
      subtitle: "辅助程度独立记录，不等同于技术能力减分",
      wide: true,
      body: `<div class="stream-status">${icon("shield")} 允许完整 AI 辅助；画像会区分独立完成、提示型协作与完整辅助，不强制答辩验证。</div><div class="practice-list" style="margin-top:16px">${rows.map(([id, type, level, result, time]) => `<div class="practice-row"><div class="practice-body"><strong>${id} / ${type}</strong><p>${time} / ${level}</p><div class="practice-meta"><span class="tag ${result === "已记录" ? "tag-green" : "tag-gold"}">${result}</span></div></div><button class="button button-ghost button-small" data-action="open-assist-detail" data-id="${id}">查看记录</button></div>`).join("")}</div>`,
      footer: `<p>每条记录都可以纠正辅助层级。</p><div class="modal-foot-actions"><button class="button button-secondary" data-action="close-modal">关闭</button><button class="button button-primary" data-action="open-correction">纠正记录</button></div>`
    });
  }

  function openBankSummary() {
    const meta = BANK.meta;
    const diffRows = Object.entries(meta.difficulty).sort(([a], [b]) => a.localeCompare(b));
    openModal({
      title: "题库来源与覆盖",
      subtitle: `${meta.sourceFile} / schema ${meta.schemaVersion}`,
      wide: true,
      body: `<div class="agent-summary" style="margin-bottom:16px"><div class="agent-summary-card"><span>可练习题目</span><strong>${meta.itemCount}</strong><small>原题库 + 分章题库 ${meta.supplementalChapterBankCount || 0} 题</small></div><div class="agent-summary-card"><span>知识模块</span><strong>${meta.chapterCount}</strong><small>C01 至 C20 + M01 至 M20</small></div><div class="agent-summary-card"><span>标准</span><strong style="font-size:20px">${meta.standard}</strong><small>${escapeHtml(meta.compilerReference.split("；")[0])}</small></div><div class="agent-summary-card"><span>本地演示判分</span><strong>${Object.keys(BANK.demoReviews).length}</strong><small>其余题目记录真实作答</small></div></div><div class="history-grid"><div><div class="section-head"><div><h3>难度分布</h3><p>分章题按原题库要求标注为“练习”</p></div></div><div class="dimension-list">${diffRows.map(([level, count]) => `<div class="dimension-line"><span>${level === "练习" ? "分章练习" : `${level} ${difficultyName(level)}`}</span><div class="dimension-bar"><i style="width:${(count / meta.itemCount) * 100}%"></i></div><strong>${count}</strong></div>`).join("")}</div></div><div><div class="section-head"><div><h3>能力维度</h3><p>一题可覆盖多个维度</p></div></div><div class="dimension-list">${meta.dimensions.map((dimension) => `<div class="dimension-line"><span>${dimension.name}</span><div class="dimension-bar"><i style="width:${(meta.dimensionCounts[dimension.key] / meta.itemCount) * 100}%"></i></div><strong>${meta.dimensionCounts[dimension.key]}</strong></div>`).join("")}</div></div></div><p class="muted" style="margin-top:18px;font-size:10px">全部题目均已接入“题目练习”。仅 6 道题包含本地演示判分与解析；其余题目会记录真实作答，不伪装自动判分。</p>`,
      footer: `<p>当前题库：v2.0 + 分章完整编程题库。</p><div class="modal-foot-actions"><button class="button button-primary" data-action="close-modal">知道了</button></div>`
    });
  }

  function openProfileMenu() {
    openModal({
      title: "林屿",
      subtitle: "计算机科学 · 大一 / CodeGrowth 首版演示账号",
      body: `<div class="history-events"><div class="history-event"><strong>长期目标</strong><span>建立可靠的 C 语言基础，能独立完成课程项目中的模块。</span></div><div class="history-event"><strong>通知偏好</strong><span>站内通知 + AI 导师主动对话，每天最多 1 次。</span></div><div class="history-event"><strong>自动干预</strong><span>${state.agentPaused ? "已暂停" : "已开启"}，重大路线调整需要确认。</span></div></div>`,
      footer: `<p>演示资料。</p><div class="modal-foot-actions"><button class="button button-secondary" data-action="close-modal">关闭</button><button class="button button-primary" data-route-jump="agent">打开 Agent 工作中心</button></div>`
    });
  }

  function openNotifications() {
    notificationDrawer.classList.add("is-open");
    notificationDrawer.setAttribute("aria-hidden", "false");
    scrim.hidden = false;
    scrim.classList.add("is-visible");
  }

  function closeNotifications() {
    notificationDrawer.classList.remove("is-open");
    notificationDrawer.setAttribute("aria-hidden", "true");
    if (!sidebar.classList.contains("is-open")) {
      scrim.classList.remove("is-visible");
      scrim.hidden = true;
    }
  }

  function closeMobileMenu() {
    sidebar.classList.remove("is-open");
    document.getElementById("mobileMenu").setAttribute("aria-expanded", "false");
    if (!notificationDrawer.classList.contains("is-open")) {
      scrim.classList.remove("is-visible");
      scrim.hidden = true;
    }
  }

  function renderRoute() {
    state.route = routeFromHash();
    document.body.classList.remove("api-setup-mode");
    if (!state.initialComplete && !["start", "assessment"].includes(state.route)) state.route = "start";
    if (state.initialComplete && state.route === "start") state.route = "assessment";
    document.body.classList.toggle("onboarding-mode", state.route === "start" || (state.route === "assessment" && !state.initialComplete));
    routeTitle.textContent = ROUTES[state.route];
    document.title = `${ROUTES[state.route]} · CodeGrowth`;
    document.querySelectorAll(".nav-link[data-route]").forEach((link) => {
      const active = link.dataset.route === state.route;
      link.classList.toggle("is-active", active);
      if (active) link.setAttribute("aria-current", "page"); else link.removeAttribute("aria-current");
    });
    const renderers = {
      start: renderStart,
      home: renderHome,
      assessment: renderAssessment,
      route: renderRoadmap,
      learning: renderLearning,
      tutor: renderTutor,
      agent: renderAgent
    };
    app.innerHTML = renderers[state.route]();
    if (state.route === "agent" && !state.agentKnowledgeSummary && !state.agentKnowledgeLoading && !state.agentKnowledgeError) window.setTimeout(() => loadAgentKnowledgeSummary(), 0);
    if (state.route === "tutor") window.setTimeout(() => { document.getElementById("chatInput")?.focus(); document.getElementById("chatLog")?.scrollTo?.({ top: 99999 }); }, 0);
    closeMobileMenu();
    closeNotifications();
  }

  function navigate(route) {
    const target = route === "profile" ? "home" : route === "map" ? "route" : route;
    if (!ROUTES[target]) return;
    if (state.route === target) renderRoute();
    else location.hash = `#${target}`;
  }

  function updateChatLog() {
    const log = document.getElementById("chatLog");
    if (!log) return;
    log.innerHTML = renderTutorMessages();
    log.scrollTop = log.scrollHeight;
  }

  let tutorSystemPromptCache = "";
  async function loadTutorSystemPrompt() {
    if (tutorSystemPromptCache) return tutorSystemPromptCache;
    const response = await fetch("./data/tutor-prompt.txt", { cache: "no-store" });
    if (!response.ok) throw new Error("无法加载 AI 编程导师提示词。");
    tutorSystemPromptCache = await response.text();
    return tutorSystemPromptCache;
  }

  function formatTutorText(text) {
    const codeBlocks = [];
    let html = escapeHtml(String(text || ""));
    html = html.replace(/```(?:c|cpp)?\s*\n?([\s\S]*?)```/gi, (_, code) => {
      const index = codeBlocks.push(code.trim()) - 1;
      return `__CODE_BLOCK_${index}__`;
    });
    html = html.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/\n/g, "<br>");
    return html.replace(/__CODE_BLOCK_(\d+)__/g, (_, index) => `<pre class="chat-code">${codeBlocks[Number(index)] || ""}</pre>`);
  }

  async function sendChatMessage() {
    const input = document.getElementById("chatInput");
    if (!input || state.tutorLoading) return;
    const text = input.value.trim();
    if (!text) {
      showToast("先写下你目前的想法。");
      input.focus();
      return;
    }
    state.tutorMessages.push({ role: "user", text: escapeHtml(text), plain: text });
    input.value = "";
    state.tutorLoading = true;
    updateChatLog();
    try {
      const systemPrompt = await loadTutorSystemPrompt();
      const history = state.tutorMessages.slice(-12).map((message) => ({
        role: message.role,
        content: message.plain || message.text.replace(/<[^>]+>/g, "")
      }));
      const reply = await callCodeGrowthModel({
        messages: [
          { role: "system", content: systemPrompt },
          ...history
        ],
        json: false,
        temperature: 0.4,
        maxTokens: 1600
      });
      state.tutorMessages.push({ role: "assistant", text: formatTutorText(reply), plain: reply, note: `由 ${apiConfig.model} 生成 · 静态分析不代表实际编译运行` });
    } catch (error) {
      state.tutorMessages.push({ role: "assistant", text: `模型调用失败：${escapeHtml(error.message || "未知错误")}<br>请稍后重试。`, note: "API 错误" });
    } finally {
      state.tutorLoading = false;
      updateChatLog();
    }
  }
  function handleAction(actionEl, event) {
    const action = actionEl.dataset.action;
    switch (action) {
      case "close-modal": closeModal(); break;
      case "skip-item": {
        if (activeRunner?.itemId && !state.skippedItems.includes(activeRunner.itemId)) {
          state.skippedItems.push(activeRunner.itemId);
          state.agentRunLogs.unshift({ title: "用户跳过题目", summary: `跳过 ${activeRunner.itemId}，不写入能力正负证据。`, why: "用户选择跳过当前题目。", result: "题目已关闭，画像与置信度保持不变。" });
        }
        closeModal();
        showToast("已跳过本题，不计入能力画像。");
        break;
      }
      case "start-today": case "open-item": openItem(actionEl.dataset.item || "CG-C03-03"); break;
      case "begin-assessment": navigate("assessment"); break;
      case "skip-initial-assessment": skipInitialAssessment(); break;
      case "finish-initial": state.initialComplete = true; try { localStorage.setItem("cg-initial-complete", "1"); localStorage.setItem(ASSESSMENT_MODE_KEY, "assessed"); } catch {} navigate("home"); showToast("能力画像已生成，并合并到学习首页。"); break;
      case "unlock-route": state.initialComplete = true; state.routeComplete = true; try { localStorage.setItem("cg-initial-complete", "1"); localStorage.setItem("cg-route-unlocked", "1"); } catch {} navigate("route"); showToast("学习路线已确认，知识地图已随路线启用。"); break;
      case "go-map": navigate("map"); break;
      case "start-stage": openCombinedAssessment(); break;
      case "launch-stage-item": closeModal(); window.setTimeout(() => openItem("CG-C03-03"), 80); break;
      case "open-source": {
        const source = actionEl.dataset.source;
        if (source === "combined") openCombinedAssessment();
        else if (source === "upload") openUpload();
        else if (source === "live") openCodingLab();
        else if (source === "knowledge") openKnowledgeTest();
        break;
      }
      case "open-coding": openCodingLab(); break;
      case "open-knowledge-quiz": closeModal(); window.setTimeout(openKnowledgeTest, 80); break;
      case "open-live-coding": closeModal(); window.setTimeout(openCodingLab, 80); break;
      case "open-combined-assessment": openCombinedAssessment(); break;
      case "regenerate-combined-assessment": clearAssessmentProgress(); openCombinedAssessment(); break;
      case "generate-profile-from-assessment": generateProfileFromAssessment(); break;
      case "gradient-select-option": {
        if (!activeGradientQuiz || activeGradientQuiz.answered) break;
        activeGradientQuiz.selectedIndex = Number(actionEl.dataset.index);
        saveAssessmentProgress();
        renderGradientAssessmentModal();
        break;
      }
      case "gradient-submit-answer": {
        if (!activeGradientQuiz || activeGradientQuiz.answered || activeGradientQuiz.grading) break;
        const question = activeGradientQuiz.questions[activeGradientQuiz.index];
        if (question.type === "coding") {
          const code = document.getElementById("gradientCodeInput")?.value || "";
          if (!code.trim()) { showToast("先写下你的代码，再提交本题。"); break; }
          const quiz = activeGradientQuiz;
          quiz.draftCode = code;
          quiz.submittedCode = code;
          quiz.grading = true;
          saveAssessmentProgress(quiz);
          renderGradientAssessmentModal();
          requestModelCodingEvaluation(question, code).then((verdict) => {
            if (activeGradientQuiz !== quiz || !quiz.grading) return;
            quiz.grading = false;
            quiz.answered = true;
            quiz.modelVerdict = verdict;
            if (verdict.correct) quiz.score += 1;
            quiz.results.push({ title: question.title, type: question.type, level: question.level, point: question.point, correct: verdict.correct });
            recordLearningEvidence({
              itemId: question.id,
              title: question.title,
              source: "assessment",
              dimensions: ["implementation", "robustness"],
              correct: verdict.correct,
              level: `L${question.level}`
            });
            saveAssessmentProgress(quiz);
            renderGradientAssessmentModal();
          }).catch((error) => {
            if (activeGradientQuiz !== quiz) return;
            quiz.grading = false;
            quiz.answered = false;
            quiz.modelError = error.message || "API 批改失败";
            saveAssessmentProgress(quiz);
            renderGradientAssessmentModal();
          });
          break;
        }
        if (activeGradientQuiz.selectedIndex === null) { showToast("先选择一个答案。"); break; }
        const correct = activeGradientQuiz.selectedIndex === question.correctIndex;
        activeGradientQuiz.answered = true;
        activeGradientQuiz.modelVerdict = { correct, summary: question.explanation, issues: [], suggestions: [] };
        if (correct) activeGradientQuiz.score += 1;
        activeGradientQuiz.results.push({ title: question.title, type: question.type, level: question.level, point: question.point, correct });
        recordLearningEvidence({
          itemId: question.id,
          title: question.title,
          source: "assessment",
          dimensions: ["concept", "tracing"],
          correct,
          level: `L${question.level}`
        });
        saveAssessmentProgress();
        renderGradientAssessmentModal();
        break;
      }
      case "gradient-next-question": {
        if (!activeGradientQuiz) break;
        if (activeGradientQuiz.index >= activeGradientQuiz.questions.length - 1) {
          activeGradientQuiz.complete = true;
          activeGradientQuiz.completedAt = new Date().toISOString();
        } else {
          activeGradientQuiz.index += 1;
          activeGradientQuiz.selectedIndex = null;
          activeGradientQuiz.answered = false;
          activeGradientQuiz.draftCode = null;
          activeGradientQuiz.submittedCode = null;
          activeGradientQuiz.grading = false;
          activeGradientQuiz.modelVerdict = null;
          activeGradientQuiz.modelError = null;
        }
        saveAssessmentProgress();
        renderGradientAssessmentModal();
        break;
      }
      case "knowledge-select-option": {
        if (!activeKnowledgeQuiz || activeKnowledgeQuiz.answered) break;
        activeKnowledgeQuiz.selectedIndex = Number(actionEl.dataset.index);
        renderKnowledgeQuizModal();
        break;
      }
      case "knowledge-submit-answer": {
        if (!activeKnowledgeQuiz || activeKnowledgeQuiz.answered || activeKnowledgeQuiz.selectedIndex === null) break;
        const question = activeKnowledgeQuiz.questions[activeKnowledgeQuiz.index];
        const correct = activeKnowledgeQuiz.selectedIndex === question.correctIndex;
        activeKnowledgeQuiz.answered = true;
        activeKnowledgeQuiz.results.push({ point: question.point, correct, explanation: question.explanation });
        recordLearningEvidence({
          itemId: question.id || `knowledge-${Date.now()}`,
          title: question.point,
          source: "knowledge",
          dimensions: ["concept"],
          correct,
          level: question.difficulty || "L1"
        });
        if (correct) activeKnowledgeQuiz.score += 1;
        renderKnowledgeQuizModal();
        break;
      }
      case "knowledge-next-question": {
        if (!activeKnowledgeQuiz) break;
        if (activeKnowledgeQuiz.index >= activeKnowledgeQuiz.questions.length - 1) activeKnowledgeQuiz.complete = true;
        else {
          activeKnowledgeQuiz.index += 1;
          activeKnowledgeQuiz.selectedIndex = null;
          activeKnowledgeQuiz.answered = false;
        }
        renderKnowledgeQuizModal();
        break;
      }
      case "knowledge-regenerate":
        state.knowledgeTestGeneration += 1;
        activeKnowledgeQuiz = buildKnowledgeQuizRound();
        renderKnowledgeQuizModal();
        break;
      case "trend-range": state.trendRange = actionEl.dataset.range; renderRoute(); break;
      case "scroll-home-profile": document.getElementById("home-profile-summary")?.scrollIntoView({ behavior: "smooth", block: "start" }); break;
      case "select-map": state.selectedMap = actionEl.dataset.map; renderRoute(); break;
      case "map-zoom": currentMapScale = Math.max(.8, Math.min(1.2, currentMapScale + Number(actionEl.dataset.delta) * .1)); renderRoute(); showToast(`地图缩放 ${Math.round(currentMapScale * 100)}%`); break;
      case "learning-tab": state.learningTab = actionEl.dataset.tab; state.theoryDetailId = null; renderRoute(); break;
      case "theory-filter-stage": {
        state.theoryStageFilter = actionEl.dataset.stage;
        if (state.theoryStageFilter !== "all") state.theoryCollapsedStages = state.theoryCollapsedStages.filter((id) => id !== state.theoryStageFilter);
        renderRoute();
        break;
      }
      case "theory-toggle-stage": {
        const stageId = actionEl.dataset.stage;
        state.theoryCollapsedStages = state.theoryCollapsedStages.includes(stageId)
          ? state.theoryCollapsedStages.filter((id) => id !== stageId)
          : [...state.theoryCollapsedStages, stageId];
        renderRoute();
        break;
      }
      case "theory-expand-all": state.theoryCollapsedStages = []; renderRoute(); break;
      case "theory-collapse-all": state.theoryCollapsedStages = (window.CODEGROWTH_THEORY?.stages || []).map((stage) => stage.id); renderRoute(); break;
      case "theory-clear-filters": state.theoryQuery = ""; state.theoryStageFilter = "all"; state.theoryStatusFilter = "all"; renderRoute(); break;
      case "theory-continue": {
        const last = state.theoryProgress.lastConceptId || THEORY_UI.firstConcept()?.id;
        if (last) openTheoryConcept(last);
        break;
      }
      case "theory-open-first": {
        const first = THEORY_UI.firstConcept();
        if (first) openTheoryConcept(first.id);
        break;
      }
      case "theory-open": openTheoryConcept(actionEl.dataset.concept); break;
      case "theory-back": state.theoryDetailId = null; renderRoute(); window.scrollTo({ top: 0, behavior: "smooth" }); break;
      case "theory-set-status": {
        THEORY_UI.setStatus(state.theoryProgress, actionEl.dataset.concept, actionEl.dataset.status);
        renderRoute();
        showToast("理论概念学习状态已保存。");
        break;
      }
      case "practice-filter": state.practiceFilter = actionEl.dataset.filter; renderRoute(); break;
      case "open-evidence": openEvidence(actionEl.dataset.evidence); break;
      case "open-correction": closeModal(); window.setTimeout(openCorrection, 80); break;
      case "open-lesson": openLesson(actionEl.dataset.lesson); break;
      case "submit-correction": closeModal(); showToast("纠正已记录，画像将在下一次事件更新时重新计算（演示）。"); break;
      case "open-assist-record": openAssistRecord(); break;
      case "open-bank-summary": openBankSummary(); break;
      case "open-assist-detail": showToast(`${actionEl.dataset.id} 的辅助记录已打开为演示详情。`); break;
      case "accept-agent-brief": navigate("agent"); showToast("短期任务顺序已接受，并写入演示队列。"); break;
      case "pause-proactive": state.proactivePaused = !state.proactivePaused; renderRoute(); showToast(state.proactivePaused ? "AI 导师主动对话已暂停。" : "AI 导师主动对话已恢复，每天仍最多 1 次。"); break;
      case "send-chat": sendChatMessage(); break;
      case "agent-tab": state.agentTab = actionEl.dataset.tab; renderRoute(); break;
      case "wrong-filter": {
        state.wrongAnswerFilter = actionEl.dataset.filter;
        const candidate = wrongAnswerRecords.find((record) => state.wrongAnswerFilter === "all" || record.errorType === state.wrongAnswerFilter);
        if (candidate) state.selectedWrongId = candidate.id;
        renderRoute();
        break;
      }
      case "select-wrong": state.selectedWrongId = actionEl.dataset.wrongId; renderRoute(); break;
      case "run-wrong-analysis": loadAgentKnowledgeSummary(true); break;
      case "generate-wrong-training": generateWrongAnswerTraining(actionEl.dataset.wrongId); break;
      case "queue-wrong-retest": queueWrongAnswerRetest(actionEl.dataset.wrongId); break;
      case "analyze-wrong-from-learning": {
        state.selectedWrongId = actionEl.dataset.wrongId;
        state.wrongAnswerFilter = "all";
        navigate("agent");
        showToast("已把这道错题交给 AI 分析。");
        break;
      }      case "toggle-log": { const entry = actionEl.closest(".log-entry"); if (entry) entry.classList.toggle("is-open"); break; }
      case "run-agent-cycle": {
        if (state.agentPaused) { showToast("自动干预已暂停，请先恢复监测。"); break; }
        state.agentRunState = "running"; renderRoute();
        window.setTimeout(() => {
          state.agentRunState = "done";
          if (!state.agentTasks.some((task) => task.id === "task-1")) {
            state.agentTasks.unshift({ id: "task-1", title: "边界与测试专项训练", detail: "来自 CG-C03-03 的闰年边界错误", status: "可开始", itemId: "CG-C03-03" });
          }
          state.agentRunLogs.unshift({ title: "生成边界与测试专项训练", summary: "Agent 自动创建针对性训练并写入学习队列。", why: "最近 6 条证据中 4 条出现边界遗漏。", result: "已创建训练任务，等待用户开始。" });
          if (state.route === "agent") renderRoute();
          showToast("分析完成：已创建专项训练并写入学习队列。");
        }, 1100);
        break;
      }
      case "approve-agent-route":
        state.agentApproved = true; state.agentRejected = false;
        state.agentRunLogs.unshift({ title: "用户确认路线调整", summary: "边界与测试已前置，长期目标保持不变。", why: "用户确认了 Agent 提出的短期路线调整。", result: "学习路线与知识地图状态同步更新。" });
        renderRoute(); showToast("路线调整已确认并写入决策日志。"); break;
      case "reject-agent-route":
        state.agentApproved = false; state.agentRejected = true;
        renderRoute(); showToast("已保留原路线，建议和理由仍保留在日志中。"); break;
      case "toggle-agent-pause": state.agentPaused = !state.agentPaused; renderRoute(); showToast(state.agentPaused ? "自动干预已暂停；你仍可主动开始评测。" : "持续监测已恢复。"); break;
      case "toggle-switch": {
        const checked = actionEl.getAttribute("aria-checked") === "true";
        actionEl.setAttribute("aria-checked", String(!checked));
        showToast(checked ? "该项自动权限已关闭（演示）。" : "该项自动权限已开启（演示）。");
        break;
      }
      case "confirm-adjustment": {
        const card = actionEl.closest(".pending-card");
        if (card) card.innerHTML = `<h3>调整已确认</h3><p>“边界与测试”已前置到下一阶段，原长期目标保持不变。本次操作已写入决策日志。</p><div class="pending-policy" style="margin-top:13px">${icon("check")}<span>演示状态：已确认，可回看依据，也可在 Agent 工作中心暂停后续自动调整。</span></div>`;
        document.getElementById("agentPendingCount").textContent = "1";
        showToast("调整已确认并写入演示队列。");
        break;
      }
      case "reject-adjustment": {
        const card = actionEl.closest(".pending-card");
        if (card) card.innerHTML = `<h3>已保留原计划</h3><p>Agent 不会执行本次路线调整。该建议会留在决策日志中，供后续复测后重新评估。</p>`;
        showToast("已拒绝调整，原路线保持不变。");
        break;
      }
      case "pick-file": document.getElementById("codeFile")?.click(); break;
      case "analyze-upload": {
        const result = document.getElementById("uploadResult");
        if (result) {
          result.innerHTML = `<strong>演示分析完成。</strong><br>已模拟抽取函数结构、1 处潜在边界缺口和 2 条测试线索。真实系统会运行静态分析与受控测试。`;
          result.classList.add("is-visible");
        }
        showToast("代码分析已记录为演示证据。");
        break;
      }
      case "select-choice": {
        if (!activeRunner) break;
        activeRunner.option = actionEl.dataset.choice;
        modal.querySelectorAll(".choice-option").forEach((button) => button.classList.toggle("is-selected", button === actionEl));
        break;
      }
      case "run-demo": {
        const feedback = document.getElementById("runnerFeedback");
        if (!feedback) break;
        const item = getItem(activeRunner.itemId);
        const review = BANK.demoReviews[item.id];
        feedback.innerHTML = review && item.type === "output_prediction" ? `<strong>演示输出：</strong><span class="mono">${escapeHtml(String(review.content).replaceAll("\n", " / "))}</span>` : `<strong>演示运行未连接编译器。</strong><br>已记录本次编辑和 AI 辅助程度；正式环境会生成可比较的测试结果。`;
        feedback.classList.add("is-visible");
        break;
      }
      case "submit-runner": submitRunner(); break;
      case "set-assist": activeLab.assistance = Number(actionEl.dataset.level); modal.querySelectorAll(".assist-level").forEach((button) => button.classList.toggle("is-selected", button === actionEl)); break;
      case "run-lab": {
        const output = document.getElementById("labOutput");
        const editor = document.getElementById("labEditor");
        if (output) output.textContent = `$ cg demo-run lab_pointer.c\n未连接编译器。\n\n记录：\n- 代码字符数：${editor?.value.length || 0}\n- AI 辅助层级：${activeLab?.assistance ?? 0} / 3\n- 事件：editor_run（演示）`;
        showToast("运行事件已记录为演示数据。");
        break;
      }
      case "submit-lab": showToast("现场记录已提交为演示证据，不计入正式画像。"); break;
      case "run-inline-lab": { const out=document.getElementById("inlineLabResult"); if(out){ out.className="result-success"; out.innerHTML="<strong>演示运行已记录</strong><br>当前原型未接入编译器，不显示伪造的通过结果。"; } showToast("已记录运行事件与 AI 辅助层级。"); break; }
      case "submit-inline-lab": showToast("现场记录已保存为演示证据，不计入正式画像。"); break;
      case "open-tutor-from-lab": closeModal(); navigate("tutor"); showToast("已把当前代码上下文带入导师对话。"); break;
      default: break;
    }
  }

  document.addEventListener("input", (event) => {
    if (event.target.id === "theorySearch") {
      const cursor = event.target.selectionStart ?? event.target.value.length;
      state.theoryQuery = event.target.value;
      renderRoute();
      const nextInput = document.getElementById("theorySearch");
      if (nextInput) {
        nextInput.focus();
        nextInput.setSelectionRange(cursor, cursor);
      }
      return;
    }
    if (event.target.id !== "gradientCodeInput" || !activeGradientQuiz || activeGradientQuiz.answered || activeGradientQuiz.grading) return;
    activeGradientQuiz.draftCode = event.target.value;
    saveAssessmentProgress();
  });

  document.addEventListener("change", (event) => {
    if (event.target.id === "theoryStatusFilter") {
      state.theoryStatusFilter = event.target.value;
      renderRoute();
    }
    if (event.target.id === "practiceChapterFilter") {
      state.practiceChapter = event.target.value;
      if (event.target.value !== "all") state.practiceFilter = "chapter";
      renderRoute();
    }
  });

  document.addEventListener("click", (event) => {
    const actionEl = event.target.closest("[data-action]");
    if (actionEl) {
      event.preventDefault();
      handleAction(actionEl, event);
      return;
    }
    const routeJump = event.target.closest("[data-route-jump]");
    if (routeJump) {
      event.preventDefault();
      navigate(routeJump.dataset.routeJump);
      return;
    }
    const agentLogButton = event.target.closest("[data-open-agent-log]");
    if (agentLogButton) {
      event.preventDefault();
      openAgentLog(agentLogButton.dataset.openAgentLog);
      return;
    }
    const notificationRoute = event.target.closest("[data-notification-route]");
    if (notificationRoute) {
      event.preventDefault();
      closeNotifications();
      navigate(notificationRoute.dataset.notificationRoute);
      return;
    }
    if (event.target.closest("[data-close-notifications]")) {
      event.preventDefault();
      closeNotifications();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (!modalBackdrop.hidden) closeModal();
      else if (notificationDrawer.classList.contains("is-open")) closeNotifications();
      else if (sidebar.classList.contains("is-open")) closeMobileMenu();
    }
    if (event.key === "Tab" && !modalBackdrop.hidden) {
      const focusable = [...modal.querySelectorAll("button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex='-1'])")];
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
    if (event.target.id === "chatInput" && event.key === "Enter" && !event.shiftKey) {
      if (event.isComposing || event.keyCode === 229 || event.target.dataset.composing === "true") return;
      event.preventDefault();
      sendChatMessage();
    }
  });

  document.addEventListener("compositionstart", (event) => {
    if (event.target.id === "chatInput") event.target.dataset.composing = "true";
  });
  document.addEventListener("compositionend", (event) => {
    if (event.target.id === "chatInput") {
      event.target.dataset.composing = "false";
    }
  });

  modalBackdrop.addEventListener("click", (event) => {
    if (event.target === modalBackdrop) closeModal();
  });
  scrim.addEventListener("click", () => { closeNotifications(); closeMobileMenu(); });

  document.getElementById("notificationButton").addEventListener("click", openNotifications);
  document.getElementById("assistRecordButton").addEventListener("click", openAssistRecord);
  document.getElementById("compactProfile").addEventListener("click", openProfileMenu);
  document.getElementById("profileChip").addEventListener("click", openProfileMenu);
  document.getElementById("mobileMenu").addEventListener("click", () => {
    const open = sidebar.classList.toggle("is-open");
    document.getElementById("mobileMenu").setAttribute("aria-expanded", String(open));
    scrim.hidden = !open;
    scrim.classList.toggle("is-visible", open);
  });
  window.addEventListener("hashchange", () => {
    if (location.hash.split("?")[0] === "#practice") state.learningTab = "practice";
    renderRoute();
    window.scrollTo(0, 0);
  });

  (async () => {
    await restorePersistedApiConfig();
    renderStaticIcons();
    renderRoute();
  })();
})();

