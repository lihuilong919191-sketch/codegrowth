'use strict';

const REGIONS = {
  origin:    { name: '起源平原', en: 'ORIGIN PLAINS',      index: '01', labelX: 82,  labelY: 774 },
  logic:     { name: '逻辑森林', en: 'LOGIC FOREST',       index: '02', labelX: 292, labelY: 702 },
  array:     { name: '数组群岛', en: 'ARRAY ARCHIPELAGO',  index: '03', labelX: 455, labelY: 739 },
  function:  { name: '函数山脉', en: 'FUNCTION RANGE',     index: '04', labelX: 694, labelY: 111 },
  pointer:   { name: '指针迷宫', en: 'POINTER LABYRINTH',  index: '05', labelX: 861, labelY: 301 },
  memory:    { name: '内存遗迹', en: 'MEMORY RUINS',       index: '06', labelX: 989, labelY: 559 },
  algorithm: { name: '算法王国', en: 'ALGORITHM KINGDOM',  index: '07', labelX: 1040, labelY: 103 }
};

const NODES = [
  {
    id: 'var-village', name: '变量村庄', en: 'VARIABLE VILLAGE', region: 'origin', x: 118, y: 535,
    concepts: ['变量', '常量', '赋值'], difficulty: 1, xp: 40, initial: 'mastered', icon: '{}',
    description: '旅程开始的地方。变量是会变化的值，常量则在生命周期内保持稳定。理解“名字—类型—存储值”的关系，是读懂 C 程序的起点。',
    task: '交换两个变量的值，判断下一段程序会输出什么。',
    code: 'int a = 3, b = 5;\nint t = a;\na = b;\nb = t;\nprintf("%d %d", a, b);',
    choices: ['5 3', '3 5', '8 8'], answer: 0,
    prereqs: []
  },
  {
    id: 'type-spring', name: '类型之泉', en: 'SPRING OF TYPES', region: 'origin', x: 171, y: 645,
    concepts: ['数据类型', 'sizeof', '取值范围'], difficulty: 1, xp: 45, initial: 'mastered', icon: 'T',
    description: '泉水映出不同数据类型的真正大小。C 语言的类型不仅决定可表示的范围，也直接影响内存占用与运算方式。',
    task: '判断 char 类型在当前演示环境中的字节数。',
    code: 'printf("%zu", sizeof(char));',
    choices: ['1', '2', '4'], answer: 0,
    prereqs: ['var-village']
  },
  {
    id: 'operation-mine', name: '运算矿洞', en: 'ARITHMETIC MINE', region: 'origin', x: 238, y: 558,
    concepts: ['运算符', '优先级', '取模'], difficulty: 1, xp: 60, initial: 'mastered', icon: '+−',
    description: '矿洞里刻着表达式的计算顺序。乘法、取模与加法并非从左到右一律执行，优先级会改变最终结果。',
    task: '根据 C 运算符优先级，计算表达式的值。',
    code: 'int x = 2 + 3 * 4 % 5;\nprintf("%d", x);',
    choices: ['4', '2', '14'], answer: 0,
    prereqs: ['var-village', 'type-spring']
  },
  {
    id: 'io-camp', name: '输入输出营地', en: 'I/O CAMP', region: 'origin', x: 273, y: 659,
    concepts: ['scanf', 'printf', '格式控制'], difficulty: 1, xp: 65, initial: 'available', icon: '⇄',
    description: '营地是程序与外界交换信息的地方。输入读取用户数据，输出把结果送回世界；格式符必须与数据类型匹配。',
    task: '输入整数 7，程序会输出什么？',
    code: 'int n;\nscanf("%d", &n);\nprintf("%d", n * 2);',
    choices: ['14', '7', '不确定'], answer: 0,
    prereqs: ['operation-mine']
  },
  {
    id: 'judge-tree', name: '判断树屋', en: 'DECISION TREEHOUSE', region: 'logic', x: 374, y: 484,
    concepts: ['if', 'else if', '布尔表达式'], difficulty: 2, xp: 75, initial: 'exploring', icon: 'if',
    description: '树屋的枝干会在条件处分叉。if / else if 不是并列判断，而是自上而下逐层筛选，先命中的分支会截断后续检查。',
    task: '阅读成绩等级判断，选出程序输出。',
    code: 'int s = 82;\nif (s >= 90) puts("A");\nelse if (s >= 80) puts("B");\nelse puts("C");',
    choices: ['A', 'B', 'C'], answer: 1,
    prereqs: ['operation-mine']
  },
  {
    id: 'loop-camp', name: '循环营地', en: 'LOOP CAMP', region: 'logic', x: 327, y: 374,
    concepts: ['for', 'while', '累加器'], difficulty: 2, xp: 80, initial: 'unknown', icon: '↻',
    description: '循环营地让重复动作产生累积结果。识别初始值、终止条件和每次迭代的变化，是追踪循环结果的三把钥匙。',
    task: '计算循环结束后 sum 的值。',
    code: 'int sum = 0;\nfor (int i = 1; i <= 100; i++)\n    sum += i;',
    choices: ['5050', '4950', '100'], answer: 0,
    prereqs: ['judge-tree']
  },
  {
    id: 'branch-temple', name: '分支神殿', en: 'SWITCH TEMPLE', region: 'logic', x: 458, y: 423,
    concepts: ['switch', 'case', 'break'], difficulty: 2, xp: 85, initial: 'unknown', icon: '⑂',
    description: '神殿中的入口一旦打开，若没有 break，流程会继续坠入下一个 case。fall-through 既是陷阱，也是有意的控制手段。',
    task: '观察 switch 的贯穿行为，判断输出。',
    code: 'int x = 2;\nswitch (x) {\n  case 1: printf("A"); break;\n  case 2: printf("B");\n  case 3: printf("C"); break;\n  default: printf("D");\n}',
    choices: ['B', 'BC', 'ABC'], answer: 1,
    prereqs: ['judge-tree']
  },
  {
    id: 'array-isle', name: '一维岛', en: 'ONE-DIMENSIONAL ISLE', region: 'array', x: 526, y: 626,
    concepts: ['一维数组', '下标', '遍历'], difficulty: 2, xp: 90, initial: 'available', icon: '[]',
    description: '群岛的第一站。数组让一组同类型数据拥有连续编号的住所；下标从 0 开始，而越界访问会踏入危险海域。',
    task: '找出数组中最大值所在的位置，判断最终输出。',
    code: 'int a[] = {3, 8, 2, 5};\nint m = 0;\nfor (int i = 1; i < 4; i++)\n    if (a[i] > a[m]) m = i;\nprintf("%d", a[m]);',
    choices: ['8', '5', '3'], answer: 0,
    prereqs: ['type-spring']
  },
  {
    id: 'matrix-isle', name: '二维岛', en: 'MATRIX ISLE', region: 'array', x: 622, y: 669,
    concepts: ['二维数组', '行与列', '嵌套循环'], difficulty: 3, xp: 95, initial: 'unknown', icon: '▦',
    description: '二维岛由行与列组成网格。访问顺序决定了遍历结果，理解 a[row][col] 的两层结构才能稳定处理矩阵。',
    task: '计算矩阵第二行元素之和。',
    code: 'int a[2][3] = {{1,2,3},{4,5,6}};\nprintf("%d", a[1][0] + a[1][1] + a[1][2]);',
    choices: ['6', '15', '9'], answer: 1,
    prereqs: ['array-isle']
  }
];

NODES.push(
  {
    id: 'string-harbor', name: '字符串港口', en: 'STRING HARBOR', region: 'array', x: 568, y: 535,
    concepts: ['char 数组', '结束符', 'strlen'], difficulty: 3, xp: 100, initial: 'unknown', icon: '""',
    description: '港口记录着字符串的秘密：C 字符串以空字符作为终点，而 strlen 只计算第一个结束符之前的内容。',
    task: '判断 strlen 的返回值。',
    code: 'char s[] = {\'C\', \'G\', \'\\0\', \'X\'};\nprintf("%zu", strlen(s));',
    choices: ['2', '3', '4'], answer: 0,
    prereqs: ['array-isle', 'loop-camp']
  },
  {
    id: 'function-village', name: '函数村', en: 'FUNCTION VILLAGE', region: 'function', x: 682, y: 332,
    concepts: ['函数', '参数', '返回值'], difficulty: 3, xp: 100, initial: 'unknown', icon: 'ƒx',
    description: '函数村把复杂任务拆成可复用的工坊。参数传入原料，return 返还结果，局部变量只在工坊内部生活。',
    task: '追踪函数调用和参数传递，判断输出。',
    code: 'int f(int x) { return x * x; }\nint main(void) {\n    printf("%d", f(3 + 1));\n}',
    choices: ['7', '16', '9'], answer: 1,
    prereqs: ['loop-camp', 'array-isle']
  },
  {
    id: 'recursion-peak', name: '递归峰', en: 'RECURSION PEAK', region: 'function', x: 786, y: 239,
    concepts: ['递归', '基准情形', '调用栈'], difficulty: 4, xp: 120, initial: 'unknown', icon: '↺',
    description: '山峰上一个函数会呼唤自己。递归必须拥有清晰的基准情形和不断缩小的子问题，否则会坠入无尽的调用栈。',
    task: '计算阶乘递归的返回值。',
    code: 'int f(int n) {\n    return n <= 1 ? 1 : n * f(n - 1);\n}\nprintf("%d", f(5));',
    choices: ['24', '120', '720'], answer: 1,
    prereqs: ['function-village']
  },
  {
    id: 'address-gate', name: '地址之门', en: 'GATE OF ADDRESSES', region: 'pointer', x: 879, y: 473,
    concepts: ['取地址', '解引用', '& 与 *'], difficulty: 4, xp: 110, initial: 'unknown', icon: '&',
    description: '门的另一侧展示变量的地址。& 取得变量所在位置，* 则沿着地址访问那个位置上的值；两者方向相反。',
    task: '通过指针修改原变量，判断最终输出。',
    code: 'int a = 7;\nint *p = &a;\n*p += 3;\nprintf("%d", a);',
    choices: ['7', '10', '地址值'], answer: 1,
    prereqs: ['array-isle', 'operation-mine']
  },
  {
    id: 'pointer-maze', name: '指针迷宫', en: 'POINTER LABYRINTH', region: 'pointer', x: 972, y: 391,
    concepts: ['指针运算', '指针与数组', '偏移'], difficulty: 5, xp: 130, initial: 'unknown', icon: '*',
    description: '迷宫里的道路不是直线，而是地址偏移。数组名在表达式中会退化为首元素地址，p + 2 指向向后两个元素的地址。',
    task: '判断指针偏移后解引用的结果。',
    code: 'int a[] = {1, 2, 3};\nint *p = a;\nprintf("%d", *(p + 2));',
    choices: ['1', '2', '3'], answer: 2,
    prereqs: ['address-gate']
  },
  {
    id: 'memory-temple', name: '内存神殿', en: 'TEMPLE OF MEMORY', region: 'memory', x: 1050, y: 616,
    concepts: ['malloc', 'free', '动态数组'], difficulty: 5, xp: 135, initial: 'unknown', icon: 'M',
    description: '神殿里的空间不在地图上预先画好，而是在运行时由 malloc 请求。每一块被请求的空间最终都必须由 free 归还。',
    task: '判断动态数组中写入并读取的值。',
    code: 'int *p = malloc(3 * sizeof(int));\np[1] = 9;\nprintf("%d", p[1]);\nfree(p);',
    choices: ['0', '9', '随机值'], answer: 1,
    prereqs: ['pointer-maze']
  },
  {
    id: 'linked-ruins', name: '链表遗迹', en: 'LINKED-LIST RUINS', region: 'memory', x: 1115, y: 701,
    concepts: ['结构体', '链表', '节点连接'], difficulty: 5, xp: 145, initial: 'unknown', icon: '∞',
    description: '遗迹由散落的节点和看不见的线索连成。链表不要求连续内存，每个节点保存数据与通往下一节点的地址。',
    task: '沿 next 指针读取链表第二个节点的值。',
    code: 'Node b = {2, NULL};\nNode a = {1, &b};\nNode *p = &a;\nprintf("%d", p->next->data);',
    choices: ['1', '2', 'NULL'], answer: 1,
    prereqs: ['memory-temple', 'matrix-isle']
  },
  {
    id: 'sort-arena', name: '排序竞技场', en: 'SORTING ARENA', region: 'algorithm', x: 1086, y: 263,
    concepts: ['排序', '比较', '交换'], difficulty: 5, xp: 150, initial: 'unknown', icon: '↕',
    description: '竞技场用比较和交换重排数据。算法选择不仅影响正确性，也影响时间与空间代价。',
    task: '观察排序过程，判断数组最终顺序。',
    code: 'int a[] = {4, 1, 3, 2};\n/* 从小到大排序后 */\nprintf("%d%d%d%d", a[0],a[1],a[2],a[3]);',
    choices: ['1234', '4321', '1324'], answer: 0,
    prereqs: ['loop-camp', 'function-village', 'array-isle']
  },
  {
    id: 'algorithm-throne', name: '算法王座', en: 'THRONE OF ALGORITHMS', region: 'algorithm', x: 1150, y: 148,
    concepts: ['查找', '复杂度', '综合编程'], difficulty: 6, xp: 180, initial: 'unknown', icon: '♛',
    description: '王座考验的不再是单一语法，而是知识之间的组合。把循环、数组、函数和指针组织起来，才能形成可靠的问题解法。',
    task: '在升序数组中进行二分查找，返回目标值 7 的下标。',
    code: 'int a[] = {1, 3, 5, 7, 9};\nint target = 7;\n/* 二分查找 */',
    choices: ['2', '3', '4'], answer: 1,
    prereqs: ['recursion-peak', 'pointer-maze', 'sort-arena']
  }
);

const NODE_BY_ID = Object.fromEntries(NODES.map(node => [node.id, node]));
const STORAGE_KEY = 'codegrowth-map-demo-v1';
const STATE_LABELS = { mastered: '已掌握', exploring: '正在探索', available: '待解锁', unknown: '未知' };
const STATE_ICONS = { mastered: '✓', exploring: '◎', available: '◇', unknown: '?' };

function defaultProgress() {
  return {
    states: Object.fromEntries(NODES.map(node => [node.id, node.initial])),
    xp: 420,
    completedToday: 2,
    completedOrder: ['var-village', 'type-spring', 'operation-mine']
  };
}

function loadProgress() {
  const seed = new URLSearchParams(location.search).get('seed');
  if (seed) {
    const base = defaultProgress();
    const states = { ...base.states };
    for (const pair of seed.split(',')) {
      const [id, value] = pair.split(':');
      if (NODES.some(node => node.id === id) && ['mastered', 'exploring', 'available', 'unknown'].includes(value)) {
        states[id] = value;
      }
    }
    const completedOrder = Object.keys(states).filter(id => states[id] === 'mastered');
    return { states, xp: 420 + completedOrder.length * 45, completedToday: 0, completedOrder };
  }
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!saved || !saved.states) return defaultProgress();
    const base = defaultProgress();
    for (const node of NODES) {
      if (!['mastered', 'exploring', 'available', 'unknown'].includes(saved.states[node.id])) {
        saved.states[node.id] = base.states[node.id];
      }
    }
    return {
      states: saved.states,
      xp: Number.isFinite(saved.xp) ? saved.xp : base.xp,
      completedToday: Number.isFinite(saved.completedToday) ? saved.completedToday : base.completedToday,
      completedOrder: Array.isArray(saved.completedOrder) ? saved.completedOrder : base.completedOrder
    };
  } catch (_) {
    return defaultProgress();
  }
}

let progress = loadProgress();
let selectedId = progress.states['judge-tree'] === 'mastered' ? 'loop-camp' : 'judge-tree';
let activeChallengeId = null;
let selectedChoice = null;
let toastTimer = null;
function defaultView() {
  return window.innerWidth <= 820 ? { scale: 1, x: 190, y: 0 } : { scale: 1, x: 0, y: 0 };
}
let view = defaultView();

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const nodeState = id => progress.states[id] || 'unknown';
const prereqsMet = node => node.prereqs.every(id => nodeState(id) === 'mastered');
const successorsOf = id => NODES.filter(node => node.prereqs.includes(id));

function saveProgress() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

function countStates() {
  const counts = { mastered: 0, exploring: 0, available: 0, unknown: 0 };
  NODES.forEach(node => { counts[nodeState(node.id)] += 1; });
  return counts;
}

function levelFromXp(xp) {
  return Math.max(1, Math.floor(xp / 70) + 1);
}

function recommendedNodes(node) {
  const direct = successorsOf(node.id).filter(candidate => nodeState(candidate.id) !== 'mastered');
  if (direct.length) return direct.slice(0, 2);
  return NODES.filter(candidate => nodeState(candidate.id) !== 'mastered' && prereqsMet(candidate))
    .filter(candidate => candidate.id !== node.id)
    .slice(0, 2);
}

const LAND_PATH = 'M 84 332 C 65 235 149 172 252 150 C 327 133 389 157 458 124 C 527 90 594 128 667 108 C 744 86 827 103 902 94 C 981 84 1039 143 1092 199 C 1148 258 1135 334 1159 407 C 1185 485 1139 554 1099 615 C 1060 674 986 705 918 682 C 852 659 818 705 749 693 C 692 683 662 715 598 699 C 540 684 478 715 411 691 C 347 667 299 705 235 672 C 172 640 100 614 74 546 C 53 492 64 408 84 332 Z';
const BAY_PATH = 'M 487 558 C 524 518 604 505 680 518 C 760 530 798 590 765 663 C 735 731 644 767 558 740 C 494 719 466 656 479 604 Z';
const LABEL_ABOVE = new Set(['loop-camp', 'branch-temple', 'string-harbor', 'function-village', 'address-gate']);

function escapeXml(value) {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' }[char]));
}

function buildDefs() {
  return [
    '<defs>',
      '<linearGradient id="seaBase" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#071817"/><stop offset=".52" stop-color="#0b2728"/><stop offset="1" stop-color="#061311"/></linearGradient>',
      '<radialGradient id="seaGlow" cx="48%" cy="44%" r="58%"><stop offset="0" stop-color="#1a4640" stop-opacity=".35"/><stop offset=".7" stop-color="#0a2220" stop-opacity=".05"/><stop offset="1" stop-color="#04100e" stop-opacity=".55"/></radialGradient>',
      '<linearGradient id="landBase" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d8cd9b"/><stop offset=".35" stop-color="#c9c086"/><stop offset=".72" stop-color="#b9b176"/><stop offset="1" stop-color="#978f61"/></linearGradient>',
      '<linearGradient id="originWash" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8cab68"/><stop offset=".6" stop-color="#b9b974"/><stop offset="1" stop-color="#8e9f62"/></linearGradient>',
      '<linearGradient id="logicWash" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#385543"/><stop offset="1" stop-color="#627552"/></linearGradient>',
      '<linearGradient id="functionWash" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7e8179"/><stop offset=".6" stop-color="#9a947a"/><stop offset="1" stop-color="#656d64"/></linearGradient>',
      '<linearGradient id="pointerWash" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7b6c55"/><stop offset="1" stop-color="#9b8061"/></linearGradient>',
      '<linearGradient id="memoryWash" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4f5550"/><stop offset="1" stop-color="#71665b"/></linearGradient>',
      '<linearGradient id="algorithmWash" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#b39f68"/><stop offset="1" stop-color="#c6ad71"/></linearGradient>',
      '<linearGradient id="bayWater" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1f5f5c"/><stop offset=".55" stop-color="#174d4b"/><stop offset="1" stop-color="#0d3737"/></linearGradient>',
      '<radialGradient id="fogGradient"><stop offset="0" stop-color="#d9ddd2" stop-opacity=".6"/><stop offset=".52" stop-color="#b7c0b6" stop-opacity=".35"/><stop offset="1" stop-color="#9aa89d" stop-opacity="0"/></radialGradient>',
      '<radialGradient id="nodeAura" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#f1cf86" stop-opacity=".24"/><stop offset="1" stop-color="#f1cf86" stop-opacity="0"/></radialGradient>',
      '<filter id="softBlur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="7"/></filter>',
      '<filter id="fogBlur" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="9"/></filter>',
      '<filter id="edgeGlow" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="2" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>',
      '<filter id="paperGrain" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".55" numOctaves="3" seed="9" result="noise"/><feColorMatrix in="noise" type="saturate" values="0" result="mono"/><feComponentTransfer in="mono" result="faded"><feFuncA type="table" tableValues="0 .06"/></feComponentTransfer><feBlend in="SourceGraphic" in2="faded" mode="multiply"/></filter>',
      '<clipPath id="landClip"><path d="' + LAND_PATH + '"/></clipPath>',
      '<pattern id="wavePattern" width="52" height="22" patternUnits="userSpaceOnUse"><path d="M0 11 C8 5 16 17 24 11 S40 5 52 11" fill="none" stroke="#b7d0c1" stroke-width=".5" opacity=".17"/></pattern>',
      '<marker id="edgeArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#8eaa98" opacity=".55"/></marker>',
    '</defs>'
  ].join('');
}

function waveField() {
  const parts = ['<g opacity=".65">'];
  for (let row = 0; row < 22; row++) {
    const y = 40 + row * 36;
    const offset = row % 2 ? 28 : 0;
    parts.push('<path d="M ' + (24 + offset) + ' ' + y + ' C ' + (84 + offset) + ' ' + (y - 8) + ', ' + (148 + offset) + ' ' + (y + 9) + ', ' + (214 + offset) + ' ' + y + ' S ' + (342 + offset) + ' ' + (y - 8) + ', ' + (414 + offset) + ' ' + y + '" stroke="#9ebeb1" fill="none" stroke-width=".55" opacity=".12"/>');
    parts.push('<path d="M ' + (740 + offset) + ' ' + (y + 10) + ' C ' + (794 + offset) + ' ' + (y + 2) + ', ' + (862 + offset) + ' ' + (y + 18) + ', ' + (932 + offset) + ' ' + (y + 10) + ' S ' + (1064 + offset) + ' ' + (y + 3) + ', ' + (1138 + offset) + ' ' + (y + 10) + '" stroke="#9ebeb1" fill="none" stroke-width=".5" opacity=".1"/>');
  }
  parts.push('</g>');
  return parts.join('');
}

function makeTree(x, y, scale, tone) {
  const colors = tone === 'dark' ? ['#40593d', '#57704a', '#2f4634'] : ['#63784a', '#7b8b54', '#4d6743'];
  return '<g transform="translate(' + x + ' ' + y + ') scale(' + scale + ')" opacity=".82">' +
    '<path d="M0 5 L0 -7" stroke="#4d4e32" stroke-width="1.5" stroke-linecap="round"/>' +
    '<path d="M-5 1 L0 -11 L5 1 Z" fill="' + colors[0] + '"/>' +
    '<path d="M-4 -4 L0 -14 L4 -4 Z" fill="' + colors[1] + '"/>' +
    '<path d="M-3 -8 L0 -16 L3 -8 Z" fill="' + colors[2] + '"/>' +
    '</g>';
}

function makeMountain(x, y, scale, snow) {
  const cap = snow ? '<path d="M-8 -26 L0 -38 L8 -26 L4 -28 L1 -23 L-2 -28 Z" fill="#ece3c6" opacity=".8"/>' : '';
  return '<g transform="translate(' + x + ' ' + y + ') scale(' + scale + ')">' +
    '<path d="M-32 0 L-8 -37 L4 -19 L18 -43 L43 0 Z" fill="#6a6c61" stroke="#575a51" stroke-width="1"/>' +
    '<path d="M-8 -37 L0 -27 L8 -32 L18 -43 L24 -31 L13 -23 L6 -28 L-2 -18 L-14 -18 Z" fill="#888674" opacity=".55"/>' +
    cap +
    '</g>';
}

function makeHouse(x, y, scale, color) {
  return '<g transform="translate(' + x + ' ' + y + ') scale(' + scale + ')">' +
    '<path d="M-9 1 L0 -8 L9 1 L7 2 L7 10 L-7 10 L-7 2 Z" fill="' + color + '" stroke="#514d39" stroke-width=".8"/>' +
    '<path d="M-11 1 L0 -10 L11 1" fill="none" stroke="#544b35" stroke-width="2"/><rect x="-2" y="4" width="4" height="6" fill="#c8ad70"/>' +
    '</g>';
}

function renderTerrain() {
  const parts = [];
  parts.push('<g clip-path="url(#landClip)">');
  parts.push('<path d="' + LAND_PATH + '" fill="url(#landBase)"/>');
  parts.push('<path d="M 30 530 C 120 470 200 520 250 610 C 300 700 410 700 470 620 L 470 800 L 0 800 Z" fill="url(#originWash)" opacity=".62"/>');
  parts.push('<path d="M 240 470 C 270 320 330 260 445 250 C 540 240 540 390 520 510 C 500 620 415 675 330 630 C 270 600 220 550 240 470 Z" fill="url(#logicWash)" opacity=".68"/>');
  parts.push('<path d="M 550 120 C 620 80 780 70 875 130 C 900 220 865 365 800 438 C 705 425 585 360 540 285 C 510 230 515 165 550 120 Z" fill="url(#functionWash)" opacity=".58"/>');
  parts.push('<path d="M 795 300 C 880 250 1030 280 1100 355 C 1135 420 1100 530 1025 560 C 930 570 815 525 780 445 C 765 395 765 335 795 300 Z" fill="url(#pointerWash)" opacity=".6"/>');
  parts.push('<path d="M 930 525 C 1010 470 1125 525 1180 610 C 1200 680 1125 735 1030 730 C 940 735 890 650 900 600 C 905 570 915 545 930 525 Z" fill="url(#memoryWash)" opacity=".72"/>');
  parts.push('<path d="M 1010 90 C 1080 80 1165 120 1200 190 L 1195 365 C 1120 400 1045 370 1005 310 C 980 250 975 150 1010 90 Z" fill="url(#algorithmWash)" opacity=".64"/>');

  for (let i = 0; i < 17; i++) {
    const x = 90 + i * 69;
    const y = 130 + (i % 4) * 41;
    parts.push('<path class="contour-line" d="M ' + x + ' ' + y + ' C ' + (x + 65) + ' ' + (y - 50) + ', ' + (x + 140) + ' ' + (y + 20) + ', ' + (x + 170) + ' ' + (y - 16) + '"/>');
  }
  for (let i = 0; i < 11; i++) {
    const x = 110 + i * 105;
    const y = 560 + (i % 3) * 45;
    parts.push('<path class="contour-line" d="M ' + x + ' ' + y + ' C ' + (x + 110) + ' ' + (y - 45) + ', ' + (x + 170) + ' ' + (y + 18) + ', ' + (x + 240) + ' ' + (y - 12) + '"/>');
  }

  const forests = [
    { cx: 340, cy: 475, rx: 92, ry: 72, count: 33, seed: 2, tone: 'dark' },
    { cx: 410, cy: 560, rx: 70, ry: 55, count: 23, seed: 4, tone: 'dark' },
    { cx: 618, cy: 275, rx: 76, ry: 65, count: 24, seed: 9, tone: 'light' },
    { cx: 725, cy: 385, rx: 68, ry: 48, count: 17, seed: 6, tone: 'light' },
    { cx: 210, cy: 600, rx: 105, ry: 70, count: 13, seed: 7, tone: 'light' },
    { cx: 706, cy: 642, rx: 75, ry: 45, count: 12, seed: 12, tone: 'dark' }
  ];
  forests.forEach(cluster => {
    for (let i = 0; i < cluster.count; i++) {
      const a = i * 2.399 + cluster.seed;
      const radius = Math.sqrt((i + 1) / cluster.count);
      const x = cluster.cx + Math.cos(a) * cluster.rx * radius;
      const y = cluster.cy + Math.sin(a) * cluster.ry * radius;
      parts.push(makeTree(x, y, 0.72 + (i % 4) * 0.12, cluster.tone));
    }
  });

  [
    [700, 185, .92, true], [738, 208, 1.05, true], [784, 184, .84, true], [824, 223, .7, false],
    [882, 299, .68, false], [923, 333, .82, false], [955, 315, .62, false],
    [258, 720, .52, false], [756, 490, .58, false]
  ].forEach(item => parts.push(makeMountain(item[0], item[1], item[2], item[3])));

  parts.push('<g opacity=".34">');
  for (let i = 0; i < 40; i++) {
    const x = 90 + (i * 83) % 1050;
    const y = 470 + (i * 53) % 220;
    parts.push('<path d="M ' + x + ' ' + y + ' q 4 -8 8 0 M ' + (x + 10) + ' ' + y + ' q 4 -6 8 0" fill="none" stroke="#69714e" stroke-width=".75"/>');
  }
  parts.push('</g>');

  parts.push('<path class="river-line" d="M 735 196 C 716 270 694 318 642 371 C 600 413 592 460 604 512 C 612 555 602 600 584 665"/>');
  parts.push('<path class="river-shine" d="M 735 196 C 716 270 694 318 642 371 C 600 413 592 460 604 512 C 612 555 602 600 584 665"/>');
  parts.push('<path class="river-line" d="M 898 247 C 860 295 812 317 766 353 C 727 383 704 423 697 465"/>');
  parts.push('<path class="river-shine" d="M 898 247 C 860 295 812 317 766 353 C 727 383 704 423 697 465"/>');
  parts.push('<ellipse cx="663" cy="391" rx="16" ry="7" fill="#357875" stroke="#8cc1ad" stroke-width="1" opacity=".7"/>');

  parts.push('<g opacity=".38">');
  for (let i = 0; i < 14; i++) {
    const x = 115 + i * 13;
    parts.push('<path d="M ' + x + ' 590 C ' + (x + 20) + ' 600 ' + (x + 32) + ' 603 ' + (x + 55) + ' 591" fill="none" stroke="#7d753e" stroke-width=".8"/>');
  }
  parts.push('</g>');
  parts.push(makeHouse(102, 568, .9, '#a49561'));
  parts.push(makeHouse(126, 571, 1.1, '#897b50'));
  parts.push(makeHouse(145, 603, .8, '#b6a36c'));
  parts.push(makeHouse(88, 606, .72, '#8f8355'));

  parts.push('<g opacity=".82">');
  parts.push('<path d="M 646 291 L 664 265 L 682 291 Z" fill="#5e604f" stroke="#4e5144" stroke-width=".8"/>');
  parts.push('<path d="M 662 292 L 658 314 L 668 314 Z" fill="#79725a"/>');
  parts.push('<circle cx="831" cy="269" r="14" fill="#6b6c5d" stroke="#474d43" stroke-width="2"/>');
  parts.push('<path d="M 821 281 L 841 281 L 847 301 L 815 301 Z" fill="#7f7c65" stroke="#4a4d43" stroke-width="1"/>');
  parts.push('</g>');

  parts.push('</g>');
  return parts.join('');
}

function renderBayAndIslands() {
  return [
    '<path d="' + BAY_PATH + '" fill="url(#bayWater)" stroke="#2e7370" stroke-width="1.3"/>',
    '<path d="' + BAY_PATH + '" fill="url(#wavePattern)" opacity=".9"/>',
    '<path d="M 493 574 C 537 541 602 530 663 539 C 728 548 762 590 742 647" fill="none" stroke="#9cc6b6" stroke-width=".8" opacity=".25"/>',
    '<path d="M 518 707 C 566 737 653 742 710 700" fill="none" stroke="#9cc6b6" stroke-width=".7" opacity=".22"/>',
    '<g>',
      '<path d="M 490 612 C 498 583 535 566 568 574 C 599 580 610 613 596 640 C 579 675 531 680 506 650 C 493 635 484 626 490 612 Z" fill="#b8b47d" stroke="#e3d49d" stroke-width="1.4"/>',
      '<path d="M 575 631 C 596 603 641 607 660 631 C 680 657 666 694 637 700 C 603 708 574 689 572 661 Z" fill="#aaa773" stroke="#e3d49d" stroke-width="1.4"/>',
      '<path d="M 528 535 C 546 514 590 520 601 542 C 612 564 592 582 568 578 C 543 574 518 557 528 535 Z" fill="#b7b77e" stroke="#e3d49d" stroke-width="1.3"/>',
      '<path d="M 548 609 L 576 627 M 581 607 L 588 631" stroke="#796b45" stroke-width="4"/>',
      '<path d="M 548 609 L 576 627 M 581 607 L 588 631" stroke="#d2bd7d" stroke-width="1.3" stroke-dasharray="2 2"/>',
      '<path d="M 548 613 L 576 631 M 581 611 L 588 635" stroke="#604f35" stroke-width="1"/>',
      '<circle cx="553" cy="600" r="2" fill="#6e714d"/><circle cx="608" cy="649" r="2.5" fill="#6e714d"/><circle cx="580" cy="552" r="1.7" fill="#6e714d"/>',
    '</g>',
    '<g opacity=".65"><path d="M 460 742 C 493 748 518 741 538 724" fill="none" stroke="#a9cdbd" stroke-width=".7"/><path d="M 710 545 C 742 546 766 562 780 585" fill="none" stroke="#a9cdbd" stroke-width=".7"/></g>'
  ].join('');
}

function renderRoads() {
  const roads = [
    'M 158 548 C 235 510 292 500 348 492',
    'M 253 581 C 334 617 418 654 501 635',
    'M 402 463 C 489 409 559 358 651 342',
    'M 566 594 C 607 527 625 442 662 354',
    'M 727 320 C 766 298 795 280 822 280',
    'M 900 465 C 930 435 944 416 952 404',
    'M 985 410 C 1015 455 1029 516 1041 584',
    'M 1054 628 C 1074 661 1091 682 1102 693',
    'M 1002 277 C 1019 263 1032 239 1045 206',
    'M 1088 257 C 1103 264 1122 279 1138 293'
  ];
  return '<g opacity=".62">' + roads.map(d => '<path class="route-road" d="' + d + '"/><path class="route-road-inner" d="' + d + '"/>').join('') + '</g>';
}

function renderLandmarks() {
  return [
    '<g class="landmark" opacity=".88">',
      '<g transform="translate(387 535)"><path d="M-20 12 L0 -6 L21 12 Z" fill="#485540" stroke="#384435" stroke-width="1"/><rect x="-11" y="8" width="22" height="20" rx="1" fill="#6b684d" stroke="#444635" stroke-width="1"/><rect x="-3" y="16" width="6" height="12" fill="#c7ab72"/><path d="M-18 8 L-18 22 M18 8 L18 22" stroke="#4b4a38" stroke-width="2"/></g>',
      '<g transform="translate(502 478)"><circle cx="0" cy="0" r="17" fill="none" stroke="#64563e" stroke-width="2" stroke-dasharray="2 4"/><path d="M0 -22 L0 22 M-22 0 L22 0" stroke="#75664a" stroke-width="1"/><circle cx="0" cy="0" r="5" fill="#c6ad72" stroke="#594e3a" stroke-width="1"/></g>',
      '<g transform="translate(670 235)"><path d="M-13 19 L-8 -10 L0 -25 L8 -10 L13 19 Z" fill="#777569" stroke="#4f544e" stroke-width="1.2"/><path d="M-7 19 L-3 1 L0 -8 L3 1 L7 19" fill="#c2b17e" opacity=".65"/><path d="M-1 -26 L0 -37 L2 -26" fill="none" stroke="#bda366" stroke-width="2"/></g>',
      '<g transform="translate(923 418)"><circle cx="0" cy="0" r="31" fill="none" stroke="#5a604f" stroke-width="2"/><circle cx="0" cy="0" r="22" fill="none" stroke="#6b6d57" stroke-width="1.2" stroke-dasharray="5 4"/><path d="M-31 0 L-6 0 L-6 20 L13 20 L13 -14 L31 -14 M-22 0 L-22 -22 L8 -22 L8 9" fill="none" stroke="#75715b" stroke-width="1.4"/><circle cx="0" cy="0" r="5" fill="#d0b978"/></g>',
      '<g transform="translate(1068 666)"><path d="M-24 20 L-20 -13 L-13 -13 L-10 20 Z M-3 20 L0 -21 L7 -21 L10 20 Z M15 20 L18 -8 L25 -8 L27 20 Z" fill="#6f6758" stroke="#514e44" stroke-width="1"/><path d="M-31 22 L30 22" stroke="#504d42" stroke-width="3"/><path d="M-15 -13 L-4 -17 L5 -12" fill="none" stroke="#c0aa71" stroke-width="1.2"/></g>',
      '<g transform="translate(1133 198)"><path d="M-27 22 L-27 -8 L-19 -8 L-19 22 M-12 22 L-12 -20 L-5 -20 L-5 22 M2 22 L2 -28 L9 -28 L9 22 M16 22 L16 -10 L24 -10 L24 22" fill="#8d8063" stroke="#535044" stroke-width="1.2"/><path d="M-31 -7 L-23 -19 L-15 -7 M-16 -19 L-8 -34 L0 -19 M5 -27 L9 -43 L14 -27" fill="#8e8060" stroke="#535044" stroke-width="1"/><path d="M-2 22 L4 35 L10 22" fill="#594d39"/></g>',
      '<g transform="translate(306 675)"><path d="M-12 17 C-12 5 -5 0 0 0 C6 0 12 5 12 17 M-18 18 L18 18" fill="none" stroke="#7a6849" stroke-width="2"/><path d="M-8 2 L0 -7 L8 2" fill="#8a744c" stroke="#554b36" stroke-width="1"/></g>',
    '</g>'
  ].join('');
}

function renderRegionBanners() {
  return Object.entries(REGIONS).map(([key, region]) => {
    return '<g class="region-banner" transform="translate(' + region.labelX + ' ' + region.labelY + ')">' +
      '<path d="M 0 0 H 138 L 148 12 L 138 24 H 0 L 9 12 Z" fill="rgba(20,38,31,.72)" stroke="rgba(232,206,151,.24)" stroke-width=".8"/>' +
      '<text class="region-cn" x="17" y="15">' + region.name + '</text>' +
      '<text class="region-en" x="18" y="34">' + region.index + ' · ' + region.en + '</text>' +
      '<path class="banner-rule" d="M 17 28 H 118"/>' +
      '</g>';
  }).join('');
}

function renderAmbientFog() {
  const parts = ['<g pointer-events="none">'];
  const fogs = [
    [934, 460, 86, 38, .23], [1042, 574, 110, 48, .23], [1134, 650, 100, 42, .27],
    [1055, 318, 85, 36, .17], [819, 287, 70, 30, .12], [438, 411, 56, 27, .11]
  ];
  fogs.forEach((f, i) => {
    parts.push('<g class="fog-wisp"><ellipse cx="' + f[0] + '" cy="' + f[1] + '" rx="' + f[2] + '" ry="' + f[3] + '" fill="url(#fogGradient)" filter="url(#fogBlur)" opacity="' + f[4] + '"/>');
    parts.push('<ellipse cx="' + (f[0] + 25) + '" cy="' + (f[1] - 8) + '" rx="' + (f[2] * .7) + '" ry="' + (f[3] * .75) + '" fill="url(#fogGradient)" filter="url(#fogBlur)" opacity="' + (f[4] * .7) + '"/></g>');
  });
  parts.push('</g>');
  return parts.join('');
}

function edgePath(from, to) {
  const midX = (from.x + to.x) / 2 - (to.y - from.y) * .12;
  const midY = (from.y + to.y) / 2 + (to.x - from.x) * .07;
  return 'M ' + from.x + ' ' + from.y + ' Q ' + midX + ' ' + midY + ' ' + to.x + ' ' + to.y;
}

function renderEdges() {
  const parts = [];
  NODES.forEach(target => {
    target.prereqs.forEach(prereqId => {
      const from = NODE_BY_ID[prereqId];
      if (!from) return;
      const state = nodeState(target.id);
      const edgeClass = state === 'mastered' ? 'edge-mastered' :
        state === 'exploring' ? 'edge-active' :
        state === 'available' ? 'edge-available' : 'edge-unknown';
      parts.push('<path class="edge-line ' + edgeClass + '" d="' + edgePath(from, target) + '" marker-end="url(#edgeArrow)"/>');
    });
  });
  return '<g aria-hidden="true">' + parts.join('') + '</g>';
}

function renderNode(node) {
  const state = nodeState(node.id);
  const region = REGIONS[node.region];
  const above = LABEL_ABOVE.has(node.id);
  const labelWidth = Math.max(66, node.name.length * 14 + 18);
  const labelY = above ? -70 : 29;
  const iconMarkup = state === 'mastered'
    ? '<text class="node-icon" x="0" y="0">' + node.icon + '</text><circle cx="18" cy="-18" r="6.5" fill="#315f43" stroke="#c7edce" stroke-width="1"/><text class="node-check" x="18" y="-17.5">✓</text>'
    : state === 'unknown'
      ? '<text class="node-icon" x="0" y="0">?</text>'
      : '<text class="node-icon" x="0" y="0">' + node.icon + '</text>';
  const pulse = state === 'exploring' ? '<circle class="pulse-ring" r="28"/>' : '';
  const fog = state === 'unknown'
    ? '<ellipse class="fog-veil" cx="0" cy="-5" rx="57" ry="42" fill="url(#fogGradient)" filter="url(#fogBlur)"/><ellipse class="fog-veil" cx="26" cy="9" rx="34" ry="25" fill="url(#fogGradient)" filter="url(#fogBlur)" opacity=".6"/>'
    : '';
  return '<g class="map-node ' + state + (node.id === selectedId ? ' selected' : '') + '" data-node-id="' + node.id + '" transform="translate(' + node.x + ' ' + node.y + ')" role="button" tabindex="0" aria-label="' + node.name + '，' + STATE_LABELS[state] + '">' +
    fog +
    '<g class="node-inner">' +
      '<circle class="node-aura" r="45" fill="url(#nodeAura)"/>' +
      '<circle class="selected-ring" r="37"/>' +
      pulse +
      '<circle class="node-ring" r="28" fill="rgba(9,23,19,.78)"/>' +
      '<circle class="node-core" r="21"/>' +
      iconMarkup +
      '<g class="node-label" transform="translate(0 ' + labelY + ')">' +
        '<rect class="node-label-bg" x="' + (-labelWidth / 2) + '" y="0" width="' + labelWidth + '" height="31" rx="4"/>' +
        '<text class="node-label-text" x="0" y="14" text-anchor="middle">' + node.name + '</text>' +
        '<text class="node-region-text" x="0" y="25" text-anchor="middle">' + region.name + ' · ' + STATE_LABELS[state] + '</text>' +
      '</g>' +
    '</g>' +
  '</g>';
}

function renderSparkles() {
  const points = [[250,270],[420,190],[580,415],[742,130],[902,182],[1010,360],[1040,490],[1160,535],[360,690],[640,725]];
  return '<g pointer-events="none">' + points.map((p, i) => '<circle class="map-spark" cx="' + p[0] + '" cy="' + p[1] + '" r="' + (1.2 + (i % 3) * .5) + '"/>').join('') + '</g>';
}

function buildMap() {
  const svg = $('#worldMap');
  svg.innerHTML = buildDefs() +
    '<rect width="1200" height="820" fill="url(#seaBase)"/>' +
    '<rect width="1200" height="820" fill="url(#seaGlow)"/>' +
    '<rect width="1200" height="820" fill="url(#wavePattern)" opacity=".55"/>' +
    waveField() +
    '<text class="sea-label" x="62" y="164" font-size="11">THE SUNDERED SEA</text>' +
    '<text class="sea-label" x="944" y="778" font-size="9">ASHEN EXPANSE</text>' +
    '<path class="coastline-shadow" d="' + LAND_PATH + '"/>' +
    '<path class="coastline" d="' + LAND_PATH + '"/>' +
    renderTerrain() +
    renderBayAndIslands() +
    renderRoads() +
    renderLandmarks() +
    renderRegionBanners() +
    renderAmbientFog() +
    renderEdges() +
    '<g class="node-layer">' + NODES.map(renderNode).join('') + '</g>' +
    renderSparkles();
}

function statePillMarkup(state) {
  return '<span class="state-pill ' + state + '"><i></i>' + STATE_LABELS[state] + '</span>';
}

function renderStats() {
  const counts = countStates();
  const percent = Math.round((counts.mastered / NODES.length) * 100);
  $('#progressPercent').textContent = percent + '%';
  $('#masteredCount').textContent = counts.mastered;
  $('#statMastered').textContent = counts.mastered;
  $('#statExploring').textContent = counts.exploring;
  $('#statAvailable').textContent = counts.available;
  $('#statUnknown').textContent = counts.unknown;
  $('#todayCount').textContent = progress.completedToday;
  $('#headerXp').textContent = progress.xp;
  $('#headerLevel').textContent = 'Lv. ' + String(levelFromXp(progress.xp)).padStart(2, '0');
  $('#miniProgressBar').style.width = percent + '%';
  $('#miniProgressText').textContent = percent + '%';
  $('#progressOrbit').style.setProperty('--progress', percent);
}

function relationMarkup(id, mode) {
  const node = NODE_BY_ID[id];
  if (!node) return '';
  const state = nodeState(id);
  const prefix = mode === 'prereq' ? '前置' : '建议';
  return '<button class="relation-item clickable" type="button" data-select-node="' + id + '">' +
    '<span class="relation-icon ' + state + '">' + STATE_ICONS[state] + '</span>' +
    '<span class="relation-copy"><strong>' + node.name + '</strong><small>' + REGIONS[node.region].name + ' · ' + prefix + '知识</small></span>' +
    '<span class="relation-state ' + state + '">' + STATE_LABELS[state] + '</span>' +
  '</button>';
}

function renderInspector() {
  const node = NODE_BY_ID[selectedId];
  if (!node) return;
  const state = nodeState(node.id);
  const region = REGIONS[node.region];
  const missing = node.prereqs.filter(id => nodeState(id) !== 'mastered');
  const recommendations = recommendedNodes(node);
  const difficulty = Array.from({ length: 6 }, (_, i) => '<i class="' + (i < node.difficulty ? 'on' : '') + '"></i>').join('');
  const concepts = node.concepts.map(concept => '<span class="meta-chip">' + concept + '</span>').join('');
  const prereqsMarkup = node.prereqs.length
    ? node.prereqs.map(id => relationMarkup(id, 'prereq')).join('')
    : '<div class="mastered-note"><span>✦</span><div>这里是整张知识地图的起点。没有前置地点，适合作为第一次探索。</div></div>';
  const recommendationsMarkup = recommendations.length
    ? recommendations.map((candidate, index) => '<button class="recommendation" type="button" data-select-node="' + candidate.id + '">' +
        '<span class="rec-index">' + String(index + 1).padStart(2, '0') + '</span>' +
        '<span class="rec-copy"><strong>' + candidate.name + '</strong><small>' + REGIONS[candidate.region].name + ' · ' + STATE_LABELS[nodeState(candidate.id)] + '</small></span>' +
        '<span class="rec-arrow">›</span></button>').join('')
    : '<div class="locked-note"><span>⌁</span><div>这是当前已开放路径的末端。继续点亮其他区域，新的知识关系会在地图上显现。</div></div>';
  const actionMarkup = state === 'unknown'
    ? '<button class="card-action locked-action" type="button" disabled>前置知识尚未满足</button>'
    : state === 'mastered'
      ? '<button class="card-action mastered-action" type="button" data-action="open-challenge">回顾挑战记录</button>'
      : '<button class="card-action" type="button" data-action="open-challenge">进入挑战 · 模拟完成</button>';
  const stateNote = state === 'unknown'
    ? '<div class="locked-note"><span>⌁</span><div><b>迷雾尚未散去。</b><br>点击前置地点查看学习路径。完成 ' + (missing.map(id => NODE_BY_ID[id].name).join('、') || '必要前置知识') + ' 后，此地点会进入可探索状态。</div></div>'
    : state === 'mastered'
      ? '<div class="mastered-note"><span>✓</span><div><b>地点已点亮。</b><br>这里记录的是演示完成状态；真实产品中应由代码运行、追问与多源证据共同确认掌握程度。</div></div>'
      : '<div class="locked-note"><span>◎</span><div><b>这是一条可探索路径。</b><br>完成挑战会点亮地点，并可能揭开后续区域的迷雾。</div></div>';
  const completionIndex = progress.completedOrder.includes(node.id) ? '探索记录 #' + String(progress.completedOrder.indexOf(node.id) + 1).padStart(2, '0') : '尚未点亮';

  const html = [
    '<div class="detail-topline">',
      statePillMarkup(state),
      '<span class="detail-index">' + region.index + ' / 07 · ' + completionIndex + '</span>',
    '</div>',
    '<div class="detail-title-wrap">',
      '<span class="detail-region">' + region.name + ' · ' + region.en + '</span>',
      '<h2 class="detail-title">' + node.name + '</h2>',
      '<p class="detail-en">' + node.en + '</p>',
      '<p class="detail-description">' + node.description + '</p>',
      '<div class="detail-meta-row">',
        '<span class="meta-chip">难度 <span class="difficulty">' + difficulty + '</span></span>',
        '<span class="meta-chip">奖励 <b>+' + node.xp + ' XP</b></span>',
        concepts,
      '</div>',
    '</div>',
    '<section class="inspector-section">',
      '<div class="section-label">本次挑战 <span>KNOWLEDGE TASK</span></div>',
      '<div class="challenge-card">',
        '<div class="challenge-card-head"><div class="challenge-type"><small>DEMO ASSESSMENT</small><strong>' + node.task + '</strong></div><span class="xp-reward">+' + node.xp + ' XP</span></div>',
        '<p>先观察知识关系，再进入交互挑战。演示模式会根据所选答案更新地图状态。</p>',
        '<pre class="mini-code">' + escapeXml(node.code) + '</pre>',
        actionMarkup,
      '</div>',
    '</section>',
    '<section class="inspector-section">',
      '<div class="section-label">前置知识关系 <span>PREREQUISITES</span></div>',
      '<div class="relation-list">' + prereqsMarkup + '</div>',
    '</section>',
    '<section class="inspector-section">',
      '<div class="section-label">推荐下一步 <span>NEXT PATHS</span></div>',
      '<div class="recommendation-list">' + recommendationsMarkup + '</div>',
    '</section>',
    '<div class="inspector-section">' + stateNote + '</div>',
    '<div class="inspector-disclaimer"><b>关于演示数据：</b>本原型的探索进度、XP、地点状态和推荐路径均为预设交互数据，不代表真实 C 语言能力评测。真实版本需要结合代码运行、静态分析、现场追问与多次证据校准。</div>'
  ].join('');
  $('#inspectorContent').innerHTML = html;
}

function showToast(title, text) {
  const toast = $('#toast');
  $('#toastTitle').textContent = title;
  $('#toastText').textContent = text;
  toast.classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('visible'), 3800);
}

function selectNode(id, options = {}) {
  const node = NODE_BY_ID[id];
  if (!node) return;
  const state = nodeState(id);
  if (state === 'available') {
    NODES.forEach(candidate => {
      if (nodeState(candidate.id) === 'exploring' && prereqsMet(candidate)) {
        progress.states[candidate.id] = 'available';
      }
    });
    progress.states[id] = 'exploring';
    saveProgress();
  }
  selectedId = id;
  buildMap();
  renderStats();
  renderInspector();
  if (options.scroll && window.innerWidth <= 820) {
    $('.inspector').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function unlockDependents() {
  const newlyUnlocked = [];
  NODES.forEach(node => {
    if (nodeState(node.id) === 'unknown' && prereqsMet(node)) {
      progress.states[node.id] = 'available';
      newlyUnlocked.push(node);
    }
  });
  const currentExploring = NODES.find(node => nodeState(node.id) === 'exploring');
  if (!currentExploring && newlyUnlocked.length) {
    progress.states[newlyUnlocked[0].id] = 'exploring';
  }
  return newlyUnlocked;
}

function completeNode(id) {
  const node = NODE_BY_ID[id];
  if (!node) return;
  const state = nodeState(id);
  if (state === 'unknown') {
    showToast('道路仍被迷雾覆盖', '请先完成前置知识：' + node.prereqs.map(prereqId => NODE_BY_ID[prereqId].name).join('、'));
    return;
  }
  if (state === 'mastered') {
    closeChallenge();
    showToast('地点已经点亮', node.name + ' 已处于已掌握状态。演示模式不会重复累计 XP。');
    return;
  }
  progress.states[id] = 'mastered';
  progress.xp += node.xp;
  progress.completedToday += 1;
  if (!progress.completedOrder.includes(id)) progress.completedOrder.push(id);
  const newlyUnlocked = unlockDependents();
  saveProgress();
  closeChallenge();
  buildMap();
  renderStats();
  renderInspector();
  const unlockedText = newlyUnlocked.length
    ? '迷雾散开，已发现：' + newlyUnlocked.map(item => item.name).join('、') + '。'
    : '当前路径已被记录，可继续查看相邻知识。';
  showToast('✦ ' + node.name + ' 已点亮', '+' + node.xp + ' XP · ' + unlockedText);
}

function openChallenge(id) {
  const node = NODE_BY_ID[id];
  if (!node) return;
  if (nodeState(id) === 'unknown') {
    showToast('挑战尚未开放', '先沿知识关系完成前置地点，才能驱散这里的迷雾。');
    return;
  }
  activeChallengeId = id;
  selectedChoice = null;
  $('#challengeRegion').textContent = REGIONS[node.region].name + ' · ' + REGIONS[node.region].en;
  $('#challengeTitle').textContent = node.name;
  $('#challengePrompt').textContent = node.task;
  $('#challengeCode').textContent = node.code;
  $('#challengeXp').textContent = nodeState(id) === 'mastered' ? '已点亮' : '+' + node.xp + ' XP';
  $('#choiceList').innerHTML = node.choices.map((choice, index) =>
    '<button class="choice" type="button" data-choice="' + index + '" role="radio" aria-checked="false">' +
      '<span class="choice-key">' + String.fromCharCode(65 + index) + '</span><span>' + escapeXml(choice) + '</span>' +
    '</button>'
  ).join('');
  const feedback = $('#challengeFeedback');
  feedback.hidden = true;
  feedback.className = 'challenge-feedback';
  feedback.textContent = '';
  $('#submitAnswer').textContent = nodeState(id) === 'mastered' ? '查看记录' : '提交答案';
  $('#challengeModal').hidden = false;
  requestAnimationFrame(() => $('#closeChallenge').focus());
}

function closeChallenge() {
  $('#challengeModal').hidden = true;
  activeChallengeId = null;
  selectedChoice = null;
}

function chooseChoice(index) {
  if (!activeChallengeId) return;
  selectedChoice = Number(index);
  $$('.choice').forEach((button, buttonIndex) => {
    button.classList.toggle('selected', buttonIndex === selectedChoice);
    button.classList.remove('wrong', 'correct');
    button.setAttribute('aria-checked', String(buttonIndex === selectedChoice));
  });
  const feedback = $('#challengeFeedback');
  feedback.hidden = true;
  feedback.className = 'challenge-feedback';
}

function submitChallenge() {
  if (!activeChallengeId) return;
  const node = NODE_BY_ID[activeChallengeId];
  if (nodeState(node.id) === 'mastered') {
    closeChallenge();
    showToast('回顾完成', node.name + ' 已在你的探索档案中。');
    return;
  }
  if (selectedChoice === null) {
    const feedback = $('#challengeFeedback');
    feedback.hidden = false;
    feedback.className = 'challenge-feedback error';
    feedback.textContent = '先从三个答案中选择一个，再提交判定。';
    return;
  }
  const feedback = $('#challengeFeedback');
  const choiceButton = $('[data-choice="' + selectedChoice + '"]');
  if (selectedChoice === node.answer) {
    choiceButton.classList.add('correct');
    feedback.hidden = false;
    feedback.className = 'challenge-feedback success';
    feedback.textContent = '判断正确。正在用演示结果点亮地点并更新地图关系…';
    $('#submitAnswer').disabled = true;
    setTimeout(() => {
      $('#submitAnswer').disabled = false;
      completeNode(node.id);
    }, 720);
  } else {
    choiceButton.classList.add('wrong');
    feedback.hidden = false;
    feedback.className = 'challenge-feedback error';
    feedback.textContent = '这个答案还不对。提示：先写出中间结果，再确认条件或地址的指向关系；也可以使用“模拟完成”直接演示状态变化。';
  }
}

function resetDemo() {
  progress = defaultProgress();
  selectedId = 'judge-tree';
  saveProgress();
  buildMap();
  renderStats();
  renderInspector();
  showToast('演示进度已重置', '地图已回到初始状态：三个地点已掌握，判断树屋正在探索。');
}

function applyView() {
  $('#mapCanvas').style.transform = 'translate(' + view.x + 'px,' + view.y + 'px) scale(' + view.scale + ')';
  $('#zoomLabel').textContent = Math.round(view.scale * 100) + '%';
}

function setZoom(nextScale) {
  view.scale = clamp(nextScale, .85, 1.75);
  if (view.scale <= 1) {
    view.x = defaultView().x;
    view.y = 0;
  }
  applyView();
}

let dragging = false;
let dragStart = null;
let dragMoved = false;

function setupInteractions() {
  $('#worldMap').addEventListener('click', event => {
    const node = event.target.closest('.map-node');
    if (!node) return;
    if (dragMoved) {
      dragMoved = false;
      return;
    }
    selectNode(node.dataset.nodeId);
  });

  $('#worldMap').addEventListener('keydown', event => {
    const node = event.target.closest('.map-node');
    if (!node || (event.key !== 'Enter' && event.key !== ' ')) return;
    event.preventDefault();
    selectNode(node.dataset.nodeId);
  });

  $('#inspectorContent').addEventListener('click', event => {
    const selectButton = event.target.closest('[data-select-node]');
    if (selectButton) {
      selectNode(selectButton.dataset.selectNode, { scroll: true });
      return;
    }
    const actionButton = event.target.closest('[data-action="open-challenge"]');
    if (actionButton) openChallenge(selectedId);
  });

  $('#choiceList').addEventListener('click', event => {
    const button = event.target.closest('[data-choice]');
    if (button) chooseChoice(button.dataset.choice);
  });

  $('#submitAnswer').addEventListener('click', submitChallenge);
  $('#simulateComplete').addEventListener('click', () => {
    if (activeChallengeId) completeNode(activeChallengeId);
  });
  $('#closeChallenge').addEventListener('click', closeChallenge);
  $('#challengeModal').addEventListener('click', event => {
    if (event.target === $('#challengeModal')) closeChallenge();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !$('#challengeModal').hidden) closeChallenge();
  });

  $('#zoomIn').addEventListener('click', () => setZoom(view.scale + .15));
  $('#zoomOut').addEventListener('click', () => setZoom(view.scale - .15));
  $('#resetView').addEventListener('click', () => {
    view = defaultView();
    applyView();
  });
  $('#resetDemo').addEventListener('click', resetDemo);

  $('#mapViewport').addEventListener('wheel', event => {
    event.preventDefault();
    setZoom(view.scale + (event.deltaY < 0 ? .08 : -.08));
  }, { passive: false });

  $('#mapViewport').addEventListener('pointerdown', event => {
    if (event.button !== 0 || event.target.closest('.map-node')) return;
    dragging = true;
    dragMoved = false;
    dragStart = { x: event.clientX, y: event.clientY, originX: view.x, originY: view.y };
    $('#mapViewport').classList.add('dragging');
    $('#mapCanvas').classList.add('dragging');
    $('#mapViewport').setPointerCapture(event.pointerId);
  });
  $('#mapViewport').addEventListener('pointermove', event => {
    if (!dragging || !dragStart) return;
    const dx = event.clientX - dragStart.x;
    const dy = event.clientY - dragStart.y;
    if (Math.abs(dx) + Math.abs(dy) > 5) dragMoved = true;
    view.x = dragStart.originX + dx;
    view.y = dragStart.originY + dy;
    applyView();
  });
  const endDrag = event => {
    if (!dragging) return;
    dragging = false;
    dragStart = null;
    $('#mapViewport').classList.remove('dragging');
    $('#mapCanvas').classList.remove('dragging');
    if ($('#mapViewport').hasPointerCapture(event.pointerId)) $('#mapViewport').releasePointerCapture(event.pointerId);
  };
  $('#mapViewport').addEventListener('pointerup', endDrag);
  $('#mapViewport').addEventListener('pointercancel', endDrag);

  $('.help-button').addEventListener('click', () => {
    $('#helpPopover').hidden = !$('#helpPopover').hidden;
  });
  $('#closeHelp').addEventListener('click', () => { $('#helpPopover').hidden = true; });
  document.addEventListener('click', event => {
    if (!event.target.closest('.help-button') && !event.target.closest('#helpPopover')) {
      $('#helpPopover').hidden = true;
    }
  });
}

function init() {
  setupInteractions();
  buildMap();
  renderStats();
  renderInspector();
  applyView();
  if (!progress.completedOrder.length) saveProgress();
}

init();

