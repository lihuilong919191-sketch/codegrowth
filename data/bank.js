/* Generated from CodeGrowth_C语言能力测评题库_v2.0.json. Answers and tests are omitted except six clearly-labelled demo reviews. */
window.CODEGROWTH_BANK = {
  "meta": {
    "schemaVersion": "2.0",
    "title": "CodeGrowth C 语言初学者多源能力测评题库",
    "standard": "C11",
    "compilerReference": "x86_64-w64-mingw32-gcc 16.2.0；平台差异题均以题目约束或静态断言消除歧义",
    "sourceFile": "CodeGrowth_C语言能力测评题库_v2.0.json",
    "sourceItems": 217,
    "itemCount": 100,
    "chapterCount": 20,
    "difficulty": {
      "L1": 11,
      "L2": 28,
      "L3": 32,
      "L4": 20,
      "L5": 9
    },
    "types": {
      "single_choice": 19,
      "output_prediction": 19,
      "code_repair": 20,
      "coding": 39,
      "short_answer": 3
    },
    "dimensionCounts": {
      "concept": 20,
      "tracing": 19,
      "repair": 21,
      "implementation": 38,
      "robustness": 57,
      "algorithm": 9
    },
    "dimensions": [
      {
        "key": "concept",
        "name": "概念理解"
      },
      {
        "key": "tracing",
        "name": "代码追踪"
      },
      {
        "key": "repair",
        "name": "诊断改错"
      },
      {
        "key": "implementation",
        "name": "编码实现"
      },
      {
        "key": "robustness",
        "name": "边界与测试"
      },
      {
        "key": "algorithm",
        "name": "算法与复杂度"
      }
    ],
    "difficultyStandard": [
      {
        "level": "L1",
        "name": "入门",
        "ability_band": "30-50 分",
        "definition": "单点回忆或直接模仿；通常 1 个知识点、无复杂控制流；建议 3-5 分钟。"
      },
      {
        "level": "L2",
        "name": "基础应用",
        "ability_band": "50-60 分",
        "definition": "1-2 个基础知识点；标准分支/循环/函数调用；建议 6-10 分钟。"
      },
      {
        "level": "L3",
        "name": "综合应用",
        "ability_band": "60-75 分",
        "definition": "至少 2 个知识点；需要拆解、常见边界或调试；建议 12-20 分钟。"
      },
      {
        "level": "L4",
        "name": "进阶挑战",
        "ability_band": "75-90 分",
        "definition": "多知识点综合；涉及指针、内存、文件、算法或健壮性；建议 25-35 分钟。"
      },
      {
        "level": "L5",
        "name": "高阶综合",
        "ability_band": "90-100 分",
        "definition": "跨章节设计与实现；含接口、错误处理、复杂度或完整测试；建议 40-60 分钟。"
      }
    ],
    "scoringPolicy": {
      "code": "自动测试 80 分 + 静态质量 20 分",
      "repair": "自动测试 60 分 + 根因说明 20 分 + 回归质量 20 分",
      "single_choice": "答案键 100 分",
      "output_prediction": "固定输出 100 分",
      "short_answer": "量规评分 100 分",
      "normalization": "比较前统一 CRLF/LF，忽略文件末尾多余空行；行内空格和大小写保持严格。"
    }
  },
  "chapters": [
    {
      "id": "C01",
      "name": "程序结构、编译与基础 I/O",
      "count": 5,
      "difficulty": {
        "L1": 3,
        "L2": 1,
        "L3": 1
      },
      "item_ids": [
        "CG-C01-01",
        "CG-C01-02",
        "CG-C01-03",
        "CG-C01-04",
        "CG-C01-05"
      ]
    },
    {
      "id": "C02",
      "name": "数据类型、运算符与表达式",
      "count": 5,
      "difficulty": {
        "L1": 1,
        "L2": 2,
        "L3": 1,
        "L4": 1
      },
      "item_ids": [
        "CG-C02-01",
        "CG-C02-02",
        "CG-C02-03",
        "CG-C02-04",
        "CG-C02-05"
      ]
    },
    {
      "id": "C03",
      "name": "分支结构与逻辑判断",
      "count": 5,
      "difficulty": {
        "L1": 1,
        "L2": 2,
        "L3": 2
      },
      "item_ids": [
        "CG-C03-01",
        "CG-C03-02",
        "CG-C03-03",
        "CG-C03-04",
        "CG-C03-05"
      ]
    },
    {
      "id": "C04",
      "name": "循环与嵌套循环",
      "count": 5,
      "difficulty": {
        "L1": 1,
        "L2": 2,
        "L3": 1,
        "L4": 1
      },
      "item_ids": [
        "CG-C04-01",
        "CG-C04-02",
        "CG-C04-03",
        "CG-C04-04",
        "CG-C04-05"
      ]
    },
    {
      "id": "C05",
      "name": "函数、参数与作用域",
      "count": 5,
      "difficulty": {
        "L1": 1,
        "L2": 1,
        "L3": 2,
        "L4": 1
      },
      "item_ids": [
        "CG-C05-01",
        "CG-C05-02",
        "CG-C05-03",
        "CG-C05-04",
        "CG-C05-05"
      ]
    },
    {
      "id": "C06",
      "name": "递归",
      "count": 5,
      "difficulty": {
        "L2": 1,
        "L3": 2,
        "L4": 2
      },
      "item_ids": [
        "CG-C06-01",
        "CG-C06-02",
        "CG-C06-03",
        "CG-C06-04",
        "CG-C06-05"
      ]
    },
    {
      "id": "C07",
      "name": "数组与二维数组",
      "count": 5,
      "difficulty": {
        "L1": 1,
        "L2": 1,
        "L3": 2,
        "L4": 1
      },
      "item_ids": [
        "CG-C07-01",
        "CG-C07-02",
        "CG-C07-03",
        "CG-C07-04",
        "CG-C07-05"
      ]
    },
    {
      "id": "C08",
      "name": "字符数组与字符串",
      "count": 5,
      "difficulty": {
        "L1": 1,
        "L2": 1,
        "L3": 2,
        "L4": 1
      },
      "item_ids": [
        "CG-C08-01",
        "CG-C08-02",
        "CG-C08-03",
        "CG-C08-04",
        "CG-C08-05"
      ]
    },
    {
      "id": "C09",
      "name": "指针、地址与 const",
      "count": 5,
      "difficulty": {
        "L2": 2,
        "L3": 3
      },
      "item_ids": [
        "CG-C09-01",
        "CG-C09-02",
        "CG-C09-03",
        "CG-C09-04",
        "CG-C09-05"
      ]
    },
    {
      "id": "C10",
      "name": "结构体、联合体与枚举",
      "count": 5,
      "difficulty": {
        "L2": 2,
        "L3": 1,
        "L4": 2
      },
      "item_ids": [
        "CG-C10-01",
        "CG-C10-02",
        "CG-C10-03",
        "CG-C10-04",
        "CG-C10-05"
      ]
    },
    {
      "id": "C11",
      "name": "动态内存与链表",
      "count": 5,
      "difficulty": {
        "L2": 1,
        "L3": 2,
        "L4": 1,
        "L5": 1
      },
      "item_ids": [
        "CG-C11-01",
        "CG-C11-02",
        "CG-C11-03",
        "CG-C11-04",
        "CG-C11-05"
      ]
    },
    {
      "id": "C12",
      "name": "文件读写与错误处理",
      "count": 5,
      "difficulty": {
        "L1": 1,
        "L2": 1,
        "L3": 1,
        "L4": 2
      },
      "item_ids": [
        "CG-C12-01",
        "CG-C12-02",
        "CG-C12-03",
        "CG-C12-04",
        "CG-C12-05"
      ]
    },
    {
      "id": "C13",
      "name": "预处理、模块化与构建",
      "count": 5,
      "difficulty": {
        "L1": 1,
        "L2": 1,
        "L3": 2,
        "L4": 1
      },
      "item_ids": [
        "CG-C13-01",
        "CG-C13-02",
        "CG-C13-03",
        "CG-C13-04",
        "CG-C13-05"
      ]
    },
    {
      "id": "C14",
      "name": "位运算与位标志",
      "count": 5,
      "difficulty": {
        "L2": 2,
        "L3": 1,
        "L4": 1,
        "L5": 1
      },
      "item_ids": [
        "CG-C14-01",
        "CG-C14-02",
        "CG-C14-03",
        "CG-C14-04",
        "CG-C14-05"
      ]
    },
    {
      "id": "C15",
      "name": "算法与复杂度",
      "count": 5,
      "difficulty": {
        "L2": 2,
        "L3": 1,
        "L4": 1,
        "L5": 1
      },
      "item_ids": [
        "CG-C15-01",
        "CG-C15-02",
        "CG-C15-03",
        "CG-C15-04",
        "CG-C15-05"
      ]
    },
    {
      "id": "C16",
      "name": "调试、未定义行为与测试",
      "count": 5,
      "difficulty": {
        "L2": 1,
        "L3": 2,
        "L4": 1,
        "L5": 1
      },
      "item_ids": [
        "CG-C16-01",
        "CG-C16-02",
        "CG-C16-03",
        "CG-C16-04",
        "CG-C16-05"
      ]
    },
    {
      "id": "C17",
      "name": "基础综合应用",
      "count": 5,
      "difficulty": {
        "L2": 1,
        "L3": 3,
        "L4": 1
      },
      "item_ids": [
        "CG-C17-01",
        "CG-C17-02",
        "CG-C17-03",
        "CG-C17-04",
        "CG-C17-05"
      ]
    },
    {
      "id": "C18",
      "name": "指针、内存与数据结构综合",
      "count": 5,
      "difficulty": {
        "L2": 2,
        "L3": 1,
        "L4": 1,
        "L5": 1
      },
      "item_ids": [
        "CG-C18-01",
        "CG-C18-02",
        "CG-C18-03",
        "CG-C18-04",
        "CG-C18-05"
      ]
    },
    {
      "id": "C19",
      "name": "文件、模块与数据持久化综合",
      "count": 5,
      "difficulty": {
        "L2": 2,
        "L3": 1,
        "L4": 1,
        "L5": 1
      },
      "item_ids": [
        "CG-C19-01",
        "CG-C19-02",
        "CG-C19-03",
        "CG-C19-04",
        "CG-C19-05"
      ]
    },
    {
      "id": "C20",
      "name": "跨章节综合设计与评测",
      "count": 5,
      "difficulty": {
        "L5": 3,
        "L3": 1,
        "L4": 1
      },
      "item_ids": [
        "CG-C20-01",
        "CG-C20-02",
        "CG-C20-03",
        "CG-C20-04",
        "CG-C20-05"
      ]
    }
  ],
  "items": [
    {
      "id": "CG-C01-01",
      "legacy_ids": [
        "ch01-q01"
      ],
      "chapter": "C01",
      "chapter_name": "程序结构、编译与基础 I/O",
      "title": "C 程序的组成与入口",
      "type": "single_choice",
      "difficulty": "L1",
      "dimensions": [
        "concept"
      ],
      "knowledge": [
        "预处理指令",
        "main",
        "stdio.h",
        "可执行程序"
      ],
      "prerequisites": [],
      "stem": "关于标准 C 程序，下列说法正确的是哪一项？\n\nA. 预处理指令在程序运行时才执行\nB. 托管的 C 程序从 main 函数开始执行，printf 需要 stdio.h 中的声明\nC. 一个源文件只能定义一条函数\nD. printf 会自动在输出末尾添加换行",
      "input_spec": null,
      "output_spec": null,
      "constraints": [],
      "examples": [],
      "estimated_minutes": 5,
      "level_name": "入门"
    },
    {
      "id": "CG-C01-02",
      "legacy_ids": [
        "ch01-q02"
      ],
      "chapter": "C01",
      "chapter_name": "程序结构、编译与基础 I/O",
      "title": "后缀自增与输出顺序",
      "type": "output_prediction",
      "difficulty": "L1",
      "dimensions": [
        "tracing"
      ],
      "knowledge": [
        "自增",
        "printf",
        "表达式求值"
      ],
      "prerequisites": [],
      "stem": "阅读程序，写出标准输出。",
      "input_spec": null,
      "output_spec": "给出程序运行后的完整标准输出；除行末换行外，空格与大小写需一致。",
      "constraints": [],
      "examples": [],
      "code_block": "#include <stdio.h>\nint main(void) {\n    int a = 3;\n    printf(\"%d \", a++);\n    printf(\"%d\\n\", a);\n    return 0;\n}",
      "estimated_minutes": 5,
      "level_name": "入门"
    },
    {
      "id": "CG-C01-03",
      "legacy_ids": [
        "ch01-q05"
      ],
      "chapter": "C01",
      "chapter_name": "程序结构、编译与基础 I/O",
      "title": "修复缺失分号与完整程序结构",
      "type": "code_repair",
      "difficulty": "L2",
      "dimensions": [
        "repair",
        "robustness"
      ],
      "knowledge": [
        "分号",
        "if-else",
        "编译错误"
      ],
      "prerequisites": [],
      "stem": "下面的程序无法编译。指出导致错误的行，并给出修复后的完整程序。输入一个整数：大于 0 输出 positive，否则输出 non-positive。",
      "input_spec": "按题目说明从标准输入读取。",
      "output_spec": "仅输出题目要求的最终结果。",
      "constraints": [
        "使用 C11；不得修改输入输出格式。"
      ],
      "examples": [],
      "code_block": "#include <stdio.h>\nint main(void) {\n    int x;\n    scanf(\"%d\", &x);\n    if (x > 0)\n        printf(\"positive\\n\");\n    else\n        printf(\"non-positive\\n\")\n    return 0;\n}",
      "estimated_minutes": 10,
      "level_name": "基础应用"
    },
    {
      "id": "CG-C01-04",
      "legacy_ids": [
        "ch01-q02"
      ],
      "chapter": "C01",
      "chapter_name": "程序结构、编译与基础 I/O",
      "title": "安全读取姓名并问候",
      "type": "coding",
      "difficulty": "L1",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "scanf 宽度限制",
        "字符数组",
        "格式化输出"
      ],
      "prerequisites": [],
      "stem": "读入一个不含空白字符的姓名（1–31 个 ASCII 可见字符），输出 Hello, 姓名!。",
      "input_spec": "标准输入只有一个不含空白的单词。",
      "output_spec": "输出一行：Hello, <姓名>!",
      "constraints": [
        "姓名长度 1–31；输入保证不含空白。",
        "不得读取越界。"
      ],
      "examples": [
        {
          "input": "Tom\n",
          "output": "Hello, Tom!\n"
        }
      ],
      "estimated_minutes": 5,
      "level_name": "入门"
    },
    {
      "id": "CG-C01-05",
      "legacy_ids": [
        "ch02-q11",
        "ch03-q10"
      ],
      "chapter": "C01",
      "chapter_name": "程序结构、编译与基础 I/O",
      "title": "多整数统计：和与平均值",
      "type": "coding",
      "difficulty": "L3",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "循环读取",
        "长整型累加",
        "定点格式输出"
      ],
      "prerequisites": [],
      "stem": "先读入整数 n（1≤n≤100），再读入 n 个整数。输出它们的和与算术平均值，平均值保留两位小数。",
      "input_spec": "第一行 n；第二行 n 个用空白分隔的整数。",
      "output_spec": "第一行 `sum=<和>`；第二行 `avg=<平均值>`。",
      "constraints": [
        "n 在 1–100 之间。",
        "每个整数绝对值不超过 10^9；和必须使用至少 64 位有符号整数。",
        "保证总和可放入 long long。"
      ],
      "examples": [
        {
          "input": "3\n1 2 3\n",
          "output": "sum=6\navg=2.00\n"
        }
      ],
      "estimated_minutes": 20,
      "level_name": "综合应用"
    },
    {
      "id": "CG-C02-01",
      "legacy_ids": [
        "ch02-q02",
        "ch02-q03"
      ],
      "chapter": "C02",
      "chapter_name": "数据类型、运算符与表达式",
      "title": "标准保证的整数类型性质",
      "type": "single_choice",
      "difficulty": "L1",
      "dimensions": [
        "concept"
      ],
      "knowledge": [
        "sizeof",
        "整数类型",
        "标准保证"
      ],
      "prerequisites": [],
      "stem": "下列哪一项是 C 标准对基础整数类型的可靠保证？\n\nA. int 一定占 4 字节\nB. char 一定占 1 字节，sizeof 的单位是 char 的字节数\nC. long 一定比 int 宽\nD. unsigned int 一定占 2 字节",
      "input_spec": null,
      "output_spec": null,
      "constraints": [],
      "examples": [],
      "estimated_minutes": 5,
      "level_name": "入门"
    },
    {
      "id": "CG-C02-02",
      "legacy_ids": [],
      "chapter": "C02",
      "chapter_name": "数据类型、运算符与表达式",
      "title": "整数除法与显式转换",
      "type": "output_prediction",
      "difficulty": "L2",
      "dimensions": [
        "tracing"
      ],
      "knowledge": [
        "整数除法",
        "强制类型转换",
        "浮点输出"
      ],
      "prerequisites": [],
      "stem": "阅读程序，写出标准输出。",
      "input_spec": null,
      "output_spec": "给出程序运行后的完整标准输出；除行末换行外，空格与大小写需一致。",
      "constraints": [],
      "examples": [],
      "code_block": "#include <stdio.h>\nint main(void) {\n    int a = 5, b = 2;\n    double x = a / b;\n    printf(\"%.1f %.1f\\n\", x, (double)a / b);\n    return 0;\n}",
      "estimated_minutes": 10,
      "level_name": "基础应用"
    },
    {
      "id": "CG-C02-03",
      "legacy_ids": [
        "ch02-q11",
        "ch04-q11"
      ],
      "chapter": "C02",
      "chapter_name": "数据类型、运算符与表达式",
      "title": "修复平均值中的整数除法与溢出",
      "type": "code_repair",
      "difficulty": "L2",
      "dimensions": [
        "repair",
        "robustness"
      ],
      "knowledge": [
        "整数除法",
        "类型转换",
        "数值溢出"
      ],
      "prerequisites": [],
      "stem": "下面的函数本应返回两个整数的平均值，但小整数会截断，大整数可能溢出。修复 average；main 输出平均值并保留两位小数。",
      "input_spec": "按题目说明从标准输入读取。",
      "output_spec": "仅输出题目要求的最终结果。",
      "constraints": [
        "使用 C11；不得修改输入输出格式。"
      ],
      "examples": [],
      "code_block": "#include <stdio.h>\ndouble average(int a, int b) {\n    return (a + b) / 2;\n}\nint main(void) {\n    int a, b;\n    scanf(\"%d%d\", &a, &b);\n    printf(\"%.2f\\n\", average(a, b));\n    return 0;\n}",
      "estimated_minutes": 10,
      "level_name": "基础应用"
    },
    {
      "id": "CG-C02-04",
      "legacy_ids": [],
      "chapter": "C02",
      "chapter_name": "数据类型、运算符与表达式",
      "title": "秒数拆分为时分秒",
      "type": "coding",
      "difficulty": "L3",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "整数除法",
        "取模",
        "长整型",
        "格式输出"
      ],
      "prerequisites": [],
      "stem": "读入非负整数秒数 s（0≤s≤10^9），输出 `h m sec`，分别表示小时、分钟、秒。",
      "input_spec": "一个整数 s。",
      "output_spec": "一行三个整数，以单个空格分隔。",
      "constraints": [
        "0≤s≤10^9。",
        "小时不取模，可大于 23。"
      ],
      "examples": [
        {
          "input": "3661\n",
          "output": "1 1 1\n"
        }
      ],
      "estimated_minutes": 20,
      "level_name": "综合应用"
    },
    {
      "id": "CG-C02-05",
      "legacy_ids": [
        "ch02-q10"
      ],
      "chapter": "C02",
      "chapter_name": "数据类型、运算符与表达式",
      "title": "无溢出模乘",
      "type": "coding",
      "difficulty": "L4",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "无符号整数",
        "模运算",
        "二进制倍增",
        "溢出"
      ],
      "prerequisites": [],
      "stem": "读入三个非负整数 a、b、m（m>0，a、b、m 均不超过 10^18），输出 (a×b) mod m。不得依赖有符号整数溢出。",
      "input_spec": "三个无符号十进制整数。",
      "output_spec": "输出一个整数。",
      "constraints": [
        "0≤a,b≤10^18；1≤m≤10^18。",
        "仅使用 C11 标准整数类型；不得假设 unsigned long long 的乘法不会溢出。",
        "允许 O(log b) 时间。"
      ],
      "examples": [
        {
          "input": "3 4 5\n",
          "output": "2\n"
        }
      ],
      "estimated_minutes": 35,
      "level_name": "进阶挑战"
    },
    {
      "id": "CG-C03-01",
      "legacy_ids": [],
      "chapter": "C03",
      "chapter_name": "分支结构与逻辑判断",
      "title": "相等比较与赋值表达式",
      "type": "single_choice",
      "difficulty": "L1",
      "dimensions": [
        "concept"
      ],
      "knowledge": [
        "关系运算符",
        "赋值",
        "if"
      ],
      "prerequisites": [],
      "stem": "要判断整数 x 是否等于 0，下列条件表达式正确的是哪一项？\n\nA. if (x = 0)\nB. if (x == 0)\nC. if (x != 0)\nD. if (0 = x)",
      "input_spec": null,
      "output_spec": null,
      "constraints": [],
      "examples": [],
      "estimated_minutes": 5,
      "level_name": "入门"
    },
    {
      "id": "CG-C03-02",
      "legacy_ids": [],
      "chapter": "C03",
      "chapter_name": "分支结构与逻辑判断",
      "title": "switch 的贯穿行为",
      "type": "output_prediction",
      "difficulty": "L2",
      "dimensions": [
        "tracing"
      ],
      "knowledge": [
        "switch",
        "break",
        "贯穿"
      ],
      "prerequisites": [],
      "stem": "阅读程序，写出标准输出。",
      "input_spec": null,
      "output_spec": "给出程序运行后的完整标准输出；除行末换行外，空格与大小写需一致。",
      "constraints": [],
      "examples": [],
      "code_block": "#include <stdio.h>\nint main(void) {\n    int x = 2;\n    switch (x) {\n        case 1: puts(\"one\");\n        case 2: puts(\"two\");\n        case 3: puts(\"three\"); break;\n        default: puts(\"other\");\n    }\n    return 0;\n}",
      "estimated_minutes": 10,
      "level_name": "基础应用"
    },
    {
      "id": "CG-C03-03",
      "legacy_ids": [
        "ch04-q12",
        "ch05-q08"
      ],
      "chapter": "C03",
      "chapter_name": "分支结构与逻辑判断",
      "title": "修复闰年条件",
      "type": "code_repair",
      "difficulty": "L2",
      "dimensions": [
        "repair",
        "robustness"
      ],
      "knowledge": [
        "逻辑运算符",
        "闰年",
        "优先级"
      ],
      "prerequisites": [],
      "stem": "函数 is_leap 对闰年判断错误。修复它并保持 main 不变。闰年定义：能被 4 整除且不能被 100 整除，或能被 400 整除。",
      "input_spec": "按题目说明从标准输入读取。",
      "output_spec": "仅输出题目要求的最终结果。",
      "constraints": [
        "使用 C11；不得修改输入输出格式。"
      ],
      "examples": [],
      "code_block": "#include <stdio.h>\nint is_leap(int y) {\n    return y % 4 == 0 || y % 100 != 0 || y % 400 == 0;\n}\nint main(void) {\n    int y; scanf(\"%d\", &y);\n    puts(is_leap(y) ? \"leap\" : \"common\");\n    return 0;\n}",
      "estimated_minutes": 10,
      "level_name": "基础应用"
    },
    {
      "id": "CG-C03-04",
      "legacy_ids": [
        "ch05-q08"
      ],
      "chapter": "C03",
      "chapter_name": "分支结构与逻辑判断",
      "title": "日期合法性与当月天数",
      "type": "coding",
      "difficulty": "L3",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "switch",
        "闰年",
        "边界条件"
      ],
      "prerequisites": [],
      "stem": "读入年、月、日三个整数。若日期合法，输出 `valid YYYY-MM-DD days=N`，否则输出 `invalid`。",
      "input_spec": "三个整数 year month day。",
      "output_spec": "合法时输出一行；否则只输出 `invalid`。",
      "constraints": [
        "1≤year≤9999。",
        "月份 1–12，日期 1–31；2 月天数按公历闰年规则。",
        "年份按四位输出。"
      ],
      "examples": [
        {
          "input": "2024 2 29\n",
          "output": "valid 2024-02-29 days=29\n"
        }
      ],
      "estimated_minutes": 20,
      "level_name": "综合应用"
    },
    {
      "id": "CG-C03-05",
      "legacy_ids": [
        "ch05-q05"
      ],
      "chapter": "C03",
      "chapter_name": "分支结构与逻辑判断",
      "title": "带错误处理的四则运算器",
      "type": "coding",
      "difficulty": "L3",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "switch",
        "浮点除法",
        "输入校验"
      ],
      "prerequisites": [],
      "stem": "读入一个整数、一个运算符和一个整数，例如 `7 + 3`。输出计算结果（保留两位小数）；除数为 0 输出 `divide by zero`，运算符非法输出 `invalid operator`。",
      "input_spec": "两个整数和一个运算符，用空白分隔。",
      "output_spec": "合法运算输出一行数值，保留两位小数；否则输出指定错误信息。",
      "constraints": [
        "运算数在 32 位 int 范围内。",
        "加、减、乘使用 long long 计算，避免中间溢出。",
        "除法按浮点计算。"
      ],
      "examples": [
        {
          "input": "7 + 3\n",
          "output": "10.00\n"
        }
      ],
      "estimated_minutes": 20,
      "level_name": "综合应用"
    },
    {
      "id": "CG-C04-01",
      "legacy_ids": [
        "ch06-q01",
        "ch06-q02"
      ],
      "chapter": "C04",
      "chapter_name": "循环与嵌套循环",
      "title": "循环迭代次数",
      "type": "single_choice",
      "difficulty": "L1",
      "dimensions": [
        "concept"
      ],
      "knowledge": [
        "for",
        "循环条件",
        "continue"
      ],
      "prerequisites": [],
      "stem": "下列循环执行完以后，count 的值是多少？\n\n```c\nint count = 0;\nfor (int i = 1; i <= 6; ++i) {\n    if (i % 2 == 0) continue;\n    ++count;\n}\n```\n\nA. 2\nB. 3\nC. 4\nD. 6",
      "input_spec": null,
      "output_spec": null,
      "constraints": [],
      "examples": [],
      "estimated_minutes": 5,
      "level_name": "入门"
    },
    {
      "id": "CG-C04-02",
      "legacy_ids": [],
      "chapter": "C04",
      "chapter_name": "循环与嵌套循环",
      "title": "嵌套循环中的 break 与 continue",
      "type": "output_prediction",
      "difficulty": "L2",
      "dimensions": [
        "tracing"
      ],
      "knowledge": [
        "嵌套循环",
        "break",
        "continue"
      ],
      "prerequisites": [],
      "stem": "阅读程序，写出标准输出。",
      "input_spec": null,
      "output_spec": "给出程序运行后的完整标准输出；除行末换行外，空格与大小写需一致。",
      "constraints": [],
      "examples": [],
      "code_block": "#include <stdio.h>\nint main(void) {\n    int s = 0;\n    for (int i = 1; i <= 3; ++i) {\n        for (int j = 1; j <= 3; ++j) {\n            if (i == 2 && j == 2) continue;\n            if (j == 3) break;\n            s += i * j;\n        }\n    }\n    printf(\"%d\\n\", s);\n    return 0;\n}",
      "estimated_minutes": 10,
      "level_name": "基础应用"
    },
    {
      "id": "CG-C04-03",
      "legacy_ids": [
        "ch06-q09",
        "ch06-q10"
      ],
      "chapter": "C04",
      "chapter_name": "循环与嵌套循环",
      "title": "修复阶乘和循环的边界",
      "type": "code_repair",
      "difficulty": "L2",
      "dimensions": [
        "repair",
        "robustness"
      ],
      "knowledge": [
        "阶乘",
        "累加",
        "循环边界"
      ],
      "prerequisites": [],
      "stem": "factorial_sum(n) 应返回 1!+2!+…+n!。当前程序遗漏最后一项。修复后输出结果。",
      "input_spec": "按题目说明从标准输入读取。",
      "output_spec": "仅输出题目要求的最终结果。",
      "constraints": [
        "使用 C11；不得修改输入输出格式。"
      ],
      "examples": [],
      "code_block": "#include <stdio.h>\nlong long factorial_sum(int n) {\n    long long term = 1, sum = 0;\n    for (int i = 1; i < n; ++i) {\n        term *= i;\n        sum += term;\n    }\n    return sum;\n}\nint main(void) {\n    int n; scanf(\"%d\", &n);\n    printf(\"%lld\\n\", factorial_sum(n));\n    return 0;\n}",
      "estimated_minutes": 10,
      "level_name": "基础应用"
    },
    {
      "id": "CG-C04-04",
      "legacy_ids": [
        "ch05-q10"
      ],
      "chapter": "C04",
      "chapter_name": "循环与嵌套循环",
      "title": "质数判断的完整边界",
      "type": "coding",
      "difficulty": "L3",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "循环",
        "质数",
        "平方根",
        "边界"
      ],
      "prerequisites": [],
      "stem": "读入整数 n（-2^31≤n≤2^31-1），若为质数输出 `prime`，否则输出 `not prime`。",
      "input_spec": "一个 32 位有符号整数。",
      "output_spec": "输出 `prime` 或 `not prime`。",
      "constraints": [
        "n≤1 不是质数。",
        "应避免对负数取模形成错误判断；循环可试到 floor(sqrt(n))。"
      ],
      "examples": [
        {
          "input": "97\n",
          "output": "prime\n"
        }
      ],
      "estimated_minutes": 20,
      "level_name": "综合应用"
    },
    {
      "id": "CG-C04-05",
      "legacy_ids": [
        "ch07-q06"
      ],
      "chapter": "C04",
      "chapter_name": "循环与嵌套循环",
      "title": "空心菱形",
      "type": "coding",
      "difficulty": "L4",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "嵌套循环",
        "图案输出",
        "边界"
      ],
      "prerequisites": [],
      "stem": "读入一个奇数 n（1≤n≤19），输出由星号和空格组成的空心菱形。菱形共 n 行，首尾两行为居中的单个星号，中间行只有两个边界星号。",
      "input_spec": "一个奇数 n。",
      "output_spec": "输出恰好 n 行；每行末尾不得有不可见字符（行尾换行除外）。",
      "constraints": [
        "n 为 1–19 的奇数。",
        "空格数量按示例精确控制。"
      ],
      "examples": [
        {
          "input": "5\n",
          "output": "  *\n * *\n*   *\n * *\n  *\n"
        }
      ],
      "estimated_minutes": 35,
      "level_name": "进阶挑战"
    },
    {
      "id": "CG-C05-01",
      "legacy_ids": [
        "ch08-q03"
      ],
      "chapter": "C05",
      "chapter_name": "函数、参数与作用域",
      "title": "值传递与地址传递",
      "type": "single_choice",
      "difficulty": "L1",
      "dimensions": [
        "concept"
      ],
      "knowledge": [
        "函数参数",
        "值传递",
        "指针"
      ],
      "prerequisites": [],
      "stem": "要在被调函数中修改调用者的一个 int 变量，参数设计最合适的是哪一项？\n\nA. void f(int x)\nB. void f(int *x)\nC. void f(const int x)\nD. void f(int x[])",
      "input_spec": null,
      "output_spec": null,
      "constraints": [],
      "examples": [],
      "estimated_minutes": 5,
      "level_name": "入门"
    },
    {
      "id": "CG-C05-02",
      "legacy_ids": [
        "ch08-q05"
      ],
      "chapter": "C05",
      "chapter_name": "函数、参数与作用域",
      "title": "静态局部变量的生命周期",
      "type": "output_prediction",
      "difficulty": "L2",
      "dimensions": [
        "tracing"
      ],
      "knowledge": [
        "static",
        "局部变量",
        "生命周期"
      ],
      "prerequisites": [],
      "stem": "阅读程序，写出标准输出。",
      "input_spec": null,
      "output_spec": "给出程序运行后的完整标准输出；除行末换行外，空格与大小写需一致。",
      "constraints": [],
      "examples": [],
      "code_block": "#include <stdio.h>\nint next(void) {\n    static int x = 0;\n    return ++x;\n}\nint main(void) {\n    int a = next();\n    int b = next();\n    int c = next();\n    printf(\"%d %d %d\\n\", a, b, c);\n    return 0;\n}",
      "estimated_minutes": 10,
      "level_name": "基础应用"
    },
    {
      "id": "CG-C05-03",
      "legacy_ids": [
        "ch08-q03"
      ],
      "chapter": "C05",
      "chapter_name": "函数、参数与作用域",
      "title": "修复交换函数",
      "type": "code_repair",
      "difficulty": "L3",
      "dimensions": [
        "repair",
        "robustness"
      ],
      "knowledge": [
        "指针参数",
        "交换",
        "值传递"
      ],
      "prerequisites": [],
      "stem": "下面的 swap 看似交换两个整数，调用后却没有效果。修复函数，使 main 输出交换后的两个数。",
      "input_spec": "按题目说明从标准输入读取。",
      "output_spec": "仅输出题目要求的最终结果。",
      "constraints": [
        "使用 C11；不得修改输入输出格式。"
      ],
      "examples": [],
      "code_block": "#include <stdio.h>\nvoid swap(int a, int b) {\n    int t = a; a = b; b = t;\n}\nint main(void) {\n    int x, y; scanf(\"%d%d\", &x, &y);\n    swap(x, y);\n    printf(\"%d %d\\n\", x, y);\n    return 0;\n}",
      "estimated_minutes": 20,
      "level_name": "综合应用"
    },
    {
      "id": "CG-C05-04",
      "legacy_ids": [
        "ch09-q13"
      ],
      "chapter": "C05",
      "chapter_name": "函数、参数与作用域",
      "title": "用指针参数返回多项统计量",
      "type": "coding",
      "difficulty": "L3",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "函数接口",
        "指针输出参数",
        "数组统计"
      ],
      "prerequisites": [],
      "stem": "实现函数 `void analyze(const int a[], int n, int *min, int *max, double *avg, int *pass)`。读入 n 个 0–100 的分数，输出最低分、最高分、平均分（两位小数）和及格人数（≥60）。",
      "input_spec": "第一行 n（1≤n≤100），第二行 n 个整数。",
      "output_spec": "四行：`min=...`、`max=...`、`avg=...`、`pass=...`。",
      "constraints": [
        "n 在 1–100。",
        "analyze 不得使用全局变量。",
        "平均分保留两位小数。"
      ],
      "examples": [
        {
          "input": "4\n59 60 80 100\n",
          "output": "min=59\nmax=100\navg=74.75\npass=3\n"
        }
      ],
      "estimated_minutes": 20,
      "level_name": "综合应用"
    },
    {
      "id": "CG-C05-05",
      "legacy_ids": [],
      "chapter": "C05",
      "chapter_name": "函数、参数与作用域",
      "title": "带错误检查的整数解析函数",
      "type": "coding",
      "difficulty": "L4",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "strtol",
        "errno",
        "函数接口",
        "输入验证"
      ],
      "prerequisites": [],
      "stem": "实现函数 `int parse_int_range(const char *s, int lo, int hi, int *out)`：整个字符串必须是合法十进制整数且位于闭区间 [lo,hi]；成功返回 1 并写入 *out，否则返回 0 且不修改 *out。main 读入一个不含空白的 token 和两个 int 边界，输出 `ok 值` 或 `invalid`。",
      "input_spec": "第一行一个 token，第二行两个整数 lo hi。",
      "output_spec": "成功输出 `ok <值>`；失败输出 `invalid`。",
      "constraints": [
        "token 最长 63 个字符。",
        "必须拒绝空串、尾随垃圾和 long 溢出。",
        "失败时不得修改 out 指向的对象。"
      ],
      "examples": [
        {
          "input": "42\n0 100\n",
          "output": "ok 42\n"
        }
      ],
      "estimated_minutes": 35,
      "level_name": "进阶挑战"
    },
    {
      "id": "CG-C06-01",
      "legacy_ids": [],
      "chapter": "C06",
      "chapter_name": "递归",
      "title": "递归的两个必要条件",
      "type": "single_choice",
      "difficulty": "L2",
      "dimensions": [
        "concept"
      ],
      "knowledge": [
        "递归",
        "基线条件",
        "递归调用"
      ],
      "prerequisites": [],
      "stem": "一个递归函数要能终止，最关键的条件是什么？\n\nA. 每次递归调用都必须改变参数，并且存在可达的基线条件\nB. 递归函数必须返回 int\nC. 递归深度必须小于 10\nD. 递归函数中不能有循环",
      "input_spec": null,
      "output_spec": null,
      "constraints": [],
      "examples": [],
      "estimated_minutes": 10,
      "level_name": "基础应用"
    },
    {
      "id": "CG-C06-02",
      "legacy_ids": [
        "ch08-q12"
      ],
      "chapter": "C06",
      "chapter_name": "递归",
      "title": "辗转相除递归追踪",
      "type": "output_prediction",
      "difficulty": "L3",
      "dimensions": [
        "tracing"
      ],
      "knowledge": [
        "递归",
        "gcd",
        "取模"
      ],
      "prerequisites": [],
      "stem": "阅读程序，写出标准输出。",
      "input_spec": null,
      "output_spec": "给出程序运行后的完整标准输出；除行末换行外，空格与大小写需一致。",
      "constraints": [],
      "examples": [],
      "code_block": "#include <stdio.h>\nint gcd(int a, int b) {\n    return b == 0 ? a : gcd(b, a % b);\n}\nint main(void) {\n    printf(\"%d\\n\", gcd(48, 18));\n    return 0;\n}",
      "estimated_minutes": 20,
      "level_name": "综合应用"
    },
    {
      "id": "CG-C06-03",
      "legacy_ids": [
        "ch08-q08"
      ],
      "chapter": "C06",
      "chapter_name": "递归",
      "title": "修复递归阶乘的基线条件",
      "type": "code_repair",
      "difficulty": "L3",
      "dimensions": [
        "repair",
        "robustness"
      ],
      "knowledge": [
        "递归",
        "阶乘",
        "基线条件",
        "溢出"
      ],
      "prerequisites": [],
      "stem": "下面的递归阶乘在 n=0 时错误返回 0。修复 fact，并保证结果使用 64 位有符号整数。",
      "input_spec": "按题目说明从标准输入读取。",
      "output_spec": "仅输出题目要求的最终结果。",
      "constraints": [
        "使用 C11；不得修改输入输出格式。"
      ],
      "examples": [],
      "code_block": "#include <stdio.h>\nlong long fact(int n) {\n    if (n == 0) return 0;\n    return n * fact(n - 1);\n}\nint main(void) {\n    int n; scanf(\"%d\", &n);\n    printf(\"%lld\\n\", fact(n));\n    return 0;\n}",
      "estimated_minutes": 20,
      "level_name": "综合应用"
    },
    {
      "id": "CG-C06-04",
      "legacy_ids": [],
      "chapter": "C06",
      "chapter_name": "递归",
      "title": "递归求十进制数字和",
      "type": "coding",
      "difficulty": "L4",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "递归",
        "十进制分解",
        "负数边界"
      ],
      "prerequisites": [],
      "stem": "用递归实现整数十进制数字和：忽略负号，0 的数字和为 0。读入一个 64 位有符号整数并输出结果。",
      "input_spec": "一个整数 n（-2^31≤n≤2^31-1）。",
      "output_spec": "输出一个非负整数。",
      "constraints": [
        "必须使用递归函数完成数字分解。",
        "正确处理 0 与最小值边界。",
        "不得先把整数转成字符串。"
      ],
      "examples": [
        {
          "input": "1234\n",
          "output": "10\n"
        }
      ],
      "estimated_minutes": 35,
      "level_name": "进阶挑战"
    },
    {
      "id": "CG-C06-05",
      "legacy_ids": [
        "ch08-q11"
      ],
      "chapter": "C06",
      "chapter_name": "递归",
      "title": "汉诺塔移动序列",
      "type": "coding",
      "difficulty": "L4",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "递归",
        "汉诺塔",
        "输出序列"
      ],
      "prerequisites": [],
      "stem": "用递归输出 n 个圆盘从 A 柱借助 B 柱移动到 C 柱的每一步，格式为 `A->C`；最后一行输出 `moves=<步数>`。",
      "input_spec": "一个整数 n（1≤n≤10）。",
      "output_spec": "先输出 2^n-1 行移动，再输出步数。",
      "constraints": [
        "必须使用递归。",
        "移动规则：每次一个盘，大盘不能压在小盘上。"
      ],
      "examples": [
        {
          "input": "2\n",
          "output": "A->B\nA->C\nB->C\nmoves=3\n"
        }
      ],
      "estimated_minutes": 35,
      "level_name": "进阶挑战"
    },
    {
      "id": "CG-C07-01",
      "legacy_ids": [
        "ch09-q01",
        "ch09-q09"
      ],
      "chapter": "C07",
      "chapter_name": "数组与二维数组",
      "title": "数组参数的退化",
      "type": "single_choice",
      "difficulty": "L1",
      "dimensions": [
        "concept"
      ],
      "knowledge": [
        "数组参数",
        "sizeof",
        "指针退化"
      ],
      "prerequisites": [],
      "stem": "函数 `void f(int a[])` 中的参数 a 在函数体内最准确的理解是哪一个？\n\nA. 一个长度与实参数组相同的数组\nB. 一个指向 int 的指针，函数内 sizeof(a) 通常等于指针大小\nC. 一个只读数组\nD. 一个动态数组",
      "input_spec": null,
      "output_spec": null,
      "constraints": [],
      "examples": [],
      "estimated_minutes": 5,
      "level_name": "入门"
    },
    {
      "id": "CG-C07-02",
      "legacy_ids": [],
      "chapter": "C07",
      "chapter_name": "数组与二维数组",
      "title": "前缀和追踪",
      "type": "output_prediction",
      "difficulty": "L2",
      "dimensions": [
        "tracing"
      ],
      "knowledge": [
        "数组遍历",
        "累加",
        "前缀和"
      ],
      "prerequisites": [],
      "stem": "阅读程序，写出标准输出。",
      "input_spec": null,
      "output_spec": "给出程序运行后的完整标准输出；除行末换行外，空格与大小写需一致。",
      "constraints": [],
      "examples": [],
      "code_block": "#include <stdio.h>\nint main(void) {\n    int a[] = {-2, 5, 0, -1, 3};\n    int s = 0;\n    for (int i = 0; i < 5; ++i) {\n        s += a[i];\n        printf(\"%d%c\", s, i == 4 ? '\\n' : ' ');\n    }\n    return 0;\n}",
      "estimated_minutes": 10,
      "level_name": "基础应用"
    },
    {
      "id": "CG-C07-03",
      "legacy_ids": [
        "ch08-q04",
        "ch09-q06"
      ],
      "chapter": "C07",
      "chapter_name": "数组与二维数组",
      "title": "修复数组最大值中的越界访问",
      "type": "code_repair",
      "difficulty": "L3",
      "dimensions": [
        "repair",
        "robustness"
      ],
      "knowledge": [
        "数组边界",
        "最大值",
        "循环条件"
      ],
      "prerequisites": [],
      "stem": "max_value 返回数组最大值，但当前循环越界读取了一个元素。修复函数，保持 n≥1。",
      "input_spec": "按题目说明从标准输入读取。",
      "output_spec": "仅输出题目要求的最终结果。",
      "constraints": [
        "使用 C11；不得修改输入输出格式。"
      ],
      "examples": [],
      "code_block": "#include <stdio.h>\nint max_value(int a[], int n) {\n    int m = a[0];\n    for (int i = 1; i <= n; ++i)\n        if (a[i] > m) m = a[i];\n    return m;\n}\nint main(void) {\n    int a[5] = {-3, -9, -1, -7, -2};\n    printf(\"%d\\n\", max_value(a, 5));\n    return 0;\n}",
      "estimated_minutes": 20,
      "level_name": "综合应用"
    },
    {
      "id": "CG-C07-04",
      "legacy_ids": [
        "ch09-q08"
      ],
      "chapter": "C07",
      "chapter_name": "数组与二维数组",
      "title": "矩形矩阵转置",
      "type": "coding",
      "difficulty": "L3",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "二维数组",
        "转置",
        "输入输出"
      ],
      "prerequisites": [],
      "stem": "读入 r 行 c 列的整数矩阵（1≤r,c≤20），输出它的转置矩阵，共 c 行、每行 r 个整数。",
      "input_spec": "第一行 r c，随后 r 行每行 c 个整数。",
      "output_spec": "输出 c 行；每行元素用单个空格分隔。",
      "constraints": [
        "矩阵元素为 32 位整数。",
        "不得假定矩阵是方阵。"
      ],
      "examples": [
        {
          "input": "2 3\n1 2 3\n4 5 6\n",
          "output": "1 4\n2 5\n3 6\n"
        }
      ],
      "estimated_minutes": 20,
      "level_name": "综合应用"
    },
    {
      "id": "CG-C07-05",
      "legacy_ids": [],
      "chapter": "C07",
      "chapter_name": "数组与二维数组",
      "title": "数组循环右移",
      "type": "coding",
      "difficulty": "L4",
      "dimensions": [
        "implementation",
        "algorithm"
      ],
      "knowledge": [
        "数组",
        "取模",
        "边界",
        "辅助空间"
      ],
      "prerequisites": [],
      "stem": "读入 n、k 和 n 个整数，将数组循环右移 k 位后输出。要求 O(n) 时间；k 可以大于 n。",
      "input_spec": "第一行 n k（1≤n≤10^5，0≤k≤10^9），第二行 n 个整数。",
      "output_spec": "一行 n 个整数，用单个空格分隔。",
      "constraints": [
        "数组元素绝对值不超过 10^9。",
        "不得逐位移动 k 次。",
        "时间复杂度 O(n)，额外空间 O(n)。"
      ],
      "examples": [
        {
          "input": "5 2\n1 2 3 4 5\n",
          "output": "4 5 1 2 3\n"
        }
      ],
      "estimated_minutes": 35,
      "level_name": "进阶挑战"
    },
    {
      "id": "CG-C08-01",
      "legacy_ids": [
        "ch10-q01"
      ],
      "chapter": "C08",
      "chapter_name": "字符数组与字符串",
      "title": "字符串长度与终止符",
      "type": "single_choice",
      "difficulty": "L1",
      "dimensions": [
        "concept"
      ],
      "knowledge": [
        "字符串字面量",
        "终止符",
        "strlen"
      ],
      "prerequisites": [],
      "stem": "对于 `char s[] = \"abc\";`，下列哪项正确？\n\nA. sizeof(s)==3，strlen(s)==3\nB. sizeof(s)==4，strlen(s)==3\nC. sizeof(s)==4，strlen(s)==4\nD. sizeof(s) 无法计算",
      "input_spec": null,
      "output_spec": null,
      "constraints": [],
      "examples": [],
      "estimated_minutes": 5,
      "level_name": "入门"
    },
    {
      "id": "CG-C08-02",
      "legacy_ids": [
        "ch10-q04"
      ],
      "chapter": "C08",
      "chapter_name": "字符数组与字符串",
      "title": "指针遍历字符串",
      "type": "output_prediction",
      "difficulty": "L2",
      "dimensions": [
        "tracing"
      ],
      "knowledge": [
        "字符指针",
        "字符串终止符",
        "遍历"
      ],
      "prerequisites": [],
      "stem": "阅读程序，写出标准输出。",
      "input_spec": null,
      "output_spec": "给出程序运行后的完整标准输出；除行末换行外，空格与大小写需一致。",
      "constraints": [],
      "examples": [],
      "code_block": "#include <stdio.h>\nint main(void) {\n    char s[] = \"abc\";\n    char *p = s;\n    while (*p != '\\0') {\n        printf(\"[%c]\", *p++);\n    }\n    putchar('\\n');\n    return 0;\n}",
      "estimated_minutes": 10,
      "level_name": "基础应用"
    },
    {
      "id": "CG-C08-03",
      "legacy_ids": [
        "ch10-q08"
      ],
      "chapter": "C08",
      "chapter_name": "字符数组与字符串",
      "title": "把不安全的字符串拼接改为有界拼接",
      "type": "code_repair",
      "difficulty": "L3",
      "dimensions": [
        "repair",
        "robustness"
      ],
      "knowledge": [
        "strcat",
        "缓冲区",
        "snprintf",
        "边界"
      ],
      "prerequisites": [],
      "stem": "读入两个不含空白的单词。若拼接后（中间一个空格）不超过 12 个字符，输出拼接结果；否则输出 too long。当前程序使用 strcat，可能越界。修复它。",
      "input_spec": "按题目说明从标准输入读取。",
      "output_spec": "仅输出题目要求的最终结果。",
      "constraints": [
        "使用 C11；不得修改输入输出格式。"
      ],
      "examples": [],
      "code_block": "#include <stdio.h>\n#include <string.h>\nint main(void) {\n    char a[32], b[32], out[13];\n    scanf(\"%31s%31s\", a, b);\n    strcpy(out, a);\n    strcat(out, \" \");\n    strcat(out, b);\n    puts(out);\n    return 0;\n}",
      "estimated_minutes": 20,
      "level_name": "综合应用"
    },
    {
      "id": "CG-C08-04",
      "legacy_ids": [
        "ch10-q09"
      ],
      "chapter": "C08",
      "chapter_name": "字符数组与字符串",
      "title": "忽略大小写与标点的回文判断",
      "type": "coding",
      "difficulty": "L3",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "双指针",
        "字符分类",
        "大小写转换"
      ],
      "prerequisites": [],
      "stem": "读入一行（最多 200 个字符），忽略非字母数字字符及字母大小写，判断是否为回文。输出 `yes` 或 `no`。",
      "input_spec": "一行文本，可包含空格和标点。",
      "output_spec": "输出 `yes` 或 `no`。",
      "constraints": [
        "行长度不超过 200。",
        "只比较字母和数字。",
        "空行或无字母数字的行视为回文。"
      ],
      "examples": [
        {
          "input": "A man, a plan, a canal: Panama\n",
          "output": "yes\n"
        }
      ],
      "estimated_minutes": 20,
      "level_name": "综合应用"
    },
    {
      "id": "CG-C08-05",
      "legacy_ids": [
        "ch10-q11"
      ],
      "chapter": "C08",
      "chapter_name": "字符数组与字符串",
      "title": "解析 name,age 并安全加一",
      "type": "coding",
      "difficulty": "L4",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "strchr",
        "strtol",
        "字符串处理",
        "错误检查"
      ],
      "prerequisites": [],
      "stem": "读入一行 `name,age`。name 不含逗号，长度 1–30；age 是 0–150 的十进制整数。输出两行：`name=<name>` 和 `age=<age+1>`。格式非法则输出 `invalid`。",
      "input_spec": "一行字符串。",
      "output_spec": "合法时输出两行；否则输出 `invalid`。",
      "constraints": [
        "name 前后不得有额外空白。",
        "必须检查逗号、数字格式和范围。",
        "不得使用 gets。"
      ],
      "examples": [
        {
          "input": "Tom,19\n",
          "output": "name=Tom\nage=20\n"
        }
      ],
      "estimated_minutes": 35,
      "level_name": "进阶挑战"
    },
    {
      "id": "CG-C09-01",
      "legacy_ids": [
        "ch11-q12"
      ],
      "chapter": "C09",
      "chapter_name": "指针、地址与 const",
      "title": "const 与指针的相对位置",
      "type": "single_choice",
      "difficulty": "L2",
      "dimensions": [
        "concept"
      ],
      "knowledge": [
        "const",
        "指向常量的指针",
        "常量指针"
      ],
      "prerequisites": [],
      "stem": "声明 `const int *p;` 与 `int *const p = &x;` 的关键区别是什么？\n\nA. 前者不能修改 p 的指向，后者不能通过 p 修改 x\nB. 前者不能通过 p 修改所指向的 int；后者不能修改 p 本身\nC. 两者完全等价\nD. 两者都要求 p 必须为 NULL",
      "input_spec": null,
      "output_spec": null,
      "constraints": [],
      "examples": [],
      "estimated_minutes": 10,
      "level_name": "基础应用"
    },
    {
      "id": "CG-C09-02",
      "legacy_ids": [
        "ch11-q05"
      ],
      "chapter": "C09",
      "chapter_name": "指针、地址与 const",
      "title": "指针算术与下标",
      "type": "output_prediction",
      "difficulty": "L2",
      "dimensions": [
        "tracing"
      ],
      "knowledge": [
        "指针算术",
        "数组下标",
        "ptrdiff_t"
      ],
      "prerequisites": [],
      "stem": "阅读程序，写出标准输出。",
      "input_spec": null,
      "output_spec": "给出程序运行后的完整标准输出；除行末换行外，空格与大小写需一致。",
      "constraints": [],
      "examples": [],
      "code_block": "#include <stdio.h>\nint main(void) {\n    int a[] = {10, 20, 30, 40};\n    int *p = a + 1;\n    printf(\"%d %d %td\\n\", *p, p[2], p - a);\n    return 0;\n}",
      "estimated_minutes": 10,
      "level_name": "基础应用"
    },
    {
      "id": "CG-C09-03",
      "legacy_ids": [
        "ch11-q13"
      ],
      "chapter": "C09",
      "chapter_name": "指针、地址与 const",
      "title": "通过二级指针置空调用者指针",
      "type": "code_repair",
      "difficulty": "L3",
      "dimensions": [
        "repair",
        "robustness"
      ],
      "knowledge": [
        "二级指针",
        "NULL",
        "值传递"
      ],
      "prerequisites": [],
      "stem": "函数 clear 本应把调用者的指针设为 NULL，但当前只修改了副本。修复函数与调用，使 p 变为 NULL 时输出 null。",
      "input_spec": "按题目说明从标准输入读取。",
      "output_spec": "仅输出题目要求的最终结果。",
      "constraints": [
        "使用 C11；不得修改输入输出格式。"
      ],
      "examples": [],
      "code_block": "#include <stdio.h>\nvoid clear(int *p) {\n    p = NULL;\n}\nint main(void) {\n    int x = 7;\n    int *p = &x;\n    clear(p);\n    puts(p == NULL ? \"null\" : \"not null\");\n    return 0;\n}",
      "estimated_minutes": 20,
      "level_name": "综合应用"
    },
    {
      "id": "CG-C09-04",
      "legacy_ids": [
        "ch11-q08"
      ],
      "chapter": "C09",
      "chapter_name": "指针、地址与 const",
      "title": "通过指针返回商和余数",
      "type": "coding",
      "difficulty": "L3",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "指针输出参数",
        "整数除法",
        "余数"
      ],
      "prerequisites": [],
      "stem": "实现 `int divmod(int a, int b, int *q, int *r)`：b 非 0 时返回 1，并把 C 语言定义的商和余数写入 *q、*r；b 为 0 时返回 0。main 读入 a b，输出 `q r` 或 `divide by zero`。",
      "input_spec": "两个整数 a b。",
      "output_spec": "成功输出两个整数；失败输出指定错误。",
      "constraints": [
        "b 可为负数；余数的符号与 a 相同，遵循 C 的 / 与 %。",
        "失败时不得写入 q 或 r。"
      ],
      "examples": [
        {
          "input": "17 5\n",
          "output": "3 2\n"
        }
      ],
      "estimated_minutes": 20,
      "level_name": "综合应用"
    },
    {
      "id": "CG-C09-05",
      "legacy_ids": [
        "ch11-q03",
        "ch11-q09"
      ],
      "chapter": "C09",
      "chapter_name": "指针、地址与 const",
      "title": "用首尾指针原地反转数组",
      "type": "coding",
      "difficulty": "L3",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "指针范围",
        "原地反转",
        "边界"
      ],
      "prerequisites": [],
      "stem": "读入 n 个整数，实现 `void reverse_range(int *first, int *last)`，其中范围是左闭右开 [first,last)。调用后输出反转结果。",
      "input_spec": "第一行 n（1≤n≤100000），第二行 n 个整数。",
      "output_spec": "一行 n 个整数，以单个空格分隔。",
      "constraints": [
        "必须使用 first/last 指针推进完成反转。",
        "时间复杂度 O(n)，额外空间 O(1)。",
        "不得使用数组下标访问 first 所在数组。"
      ],
      "examples": [
        {
          "input": "5\n1 2 3 4 5\n",
          "output": "5 4 3 2 1\n"
        }
      ],
      "estimated_minutes": 20,
      "level_name": "综合应用"
    },
    {
      "id": "CG-C10-01",
      "legacy_ids": [
        "ch13-q08",
        "ch13-q09"
      ],
      "chapter": "C10",
      "chapter_name": "结构体、联合体与枚举",
      "title": "union、struct 与可移植性",
      "type": "single_choice",
      "difficulty": "L2",
      "dimensions": [
        "concept"
      ],
      "knowledge": [
        "struct",
        "union",
        "bit-field",
        "对象表示"
      ],
      "prerequisites": [],
      "stem": "关于结构体、联合体和位域，下列说法正确的是哪一项？\n\nA. struct 的所有成员一定从同一地址开始\nB. union 同一时刻只应读取最近写入的成员；读取其他成员通常依赖对象表示\nC. 位域的位序和填充在 C 标准中完全固定\nD. enum 变量的底层类型一定是 int",
      "input_spec": null,
      "output_spec": null,
      "constraints": [],
      "examples": [],
      "estimated_minutes": 10,
      "level_name": "基础应用"
    },
    {
      "id": "CG-C10-02",
      "legacy_ids": [
        "ch13-q04"
      ],
      "chapter": "C10",
      "chapter_name": "结构体、联合体与枚举",
      "title": "结构体指针修改成员",
      "type": "output_prediction",
      "difficulty": "L2",
      "dimensions": [
        "tracing"
      ],
      "knowledge": [
        "struct",
        "箭头运算符",
        "指针"
      ],
      "prerequisites": [],
      "stem": "阅读程序，写出标准输出。",
      "input_spec": null,
      "output_spec": "给出程序运行后的完整标准输出；除行末换行外，空格与大小写需一致。",
      "constraints": [],
      "examples": [],
      "code_block": "#include <stdio.h>\ntypedef struct { int id; double score; } Student;\nint main(void) {\n    Student s = {1, 80.0};\n    Student *p = &s;\n    p->score += 5.0;\n    printf(\"%d %.1f\\n\", s.id, s.score);\n    return 0;\n}",
      "estimated_minutes": 10,
      "level_name": "基础应用"
    },
    {
      "id": "CG-C10-03",
      "legacy_ids": [
        "ch13-q04"
      ],
      "chapter": "C10",
      "chapter_name": "结构体、联合体与枚举",
      "title": "修复按值传递导致的结构体更新丢失",
      "type": "code_repair",
      "difficulty": "L3",
      "dimensions": [
        "repair",
        "robustness"
      ],
      "knowledge": [
        "结构体参数",
        "结构体指针",
        "成员访问"
      ],
      "prerequisites": [],
      "stem": "函数 raise_score 应修改调用者的学生分数，但当前修改的是副本。修复函数和调用；输入 id score delta，输出 `id=<id> score=<score>`，分数保留一位小数。",
      "input_spec": "按题目说明从标准输入读取。",
      "output_spec": "仅输出题目要求的最终结果。",
      "constraints": [
        "使用 C11；不得修改输入输出格式。"
      ],
      "examples": [],
      "code_block": "#include <stdio.h>\ntypedef struct { int id; double score; } Student;\nvoid raise_score(Student s, double delta) {\n    s.score += delta;\n}\nint main(void) {\n    Student s; double d;\n    scanf(\"%d%lf%lf\", &s.id, &s.score, &d);\n    raise_score(s, d);\n    printf(\"id=%d score=%.1f\\n\", s.id, s.score);\n    return 0;\n}",
      "estimated_minutes": 20,
      "level_name": "综合应用"
    },
    {
      "id": "CG-C10-04",
      "legacy_ids": [
        "ch13-q03",
        "ch19-q03"
      ],
      "chapter": "C10",
      "chapter_name": "结构体、联合体与枚举",
      "title": "学生成绩排序的确定性规则",
      "type": "coding",
      "difficulty": "L4",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "结构体数组",
        "qsort",
        "比较函数",
        "排序稳定性"
      ],
      "prerequisites": [],
      "stem": "读入 n 名学生（id、score）。按 score 从高到低排序；分数相同时按 id 从小到大。输出排序后的 `id score`，分数保留一位小数。比较必须提供全序，不依赖排序是否稳定。",
      "input_spec": "第一行 n（1≤n≤1000），随后 n 行：id score。",
      "output_spec": "输出 n 行：`id score`。",
      "constraints": [
        "id 唯一，范围 1–10^9；0≤score≤100。",
        "必须使用 qsort 或自己实现 O(n log n) 排序。",
        "比较函数不得直接用 `return a->score-b->score` 截断浮点差。"
      ],
      "examples": [
        {
          "input": "4\n3 88.5\n1 92.0\n2 88.5\n4 70.0\n",
          "output": "1 92.0\n2 88.5\n3 88.5\n4 70.0\n"
        }
      ],
      "estimated_minutes": 35,
      "level_name": "进阶挑战"
    },
    {
      "id": "CG-C10-05",
      "legacy_ids": [],
      "chapter": "C10",
      "chapter_name": "结构体、联合体与枚举",
      "title": "带标签联合体的事件记录",
      "type": "coding",
      "difficulty": "L4",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "enum",
        "tagged union",
        "输入解析",
        "格式化输出"
      ],
      "prerequisites": [],
      "stem": "定义枚举类型和带标签联合体，读入 n 条事件。事件格式为 `i 整数` 或 `d 实数`。按输入顺序输出 `int:<值>` 或 `double:<保留两位小数的值>`。",
      "input_spec": "第一行 n（1≤n≤1000）；随后 n 行，每行一个类型字符和值。",
      "output_spec": "输出 n 行规范化结果。",
      "constraints": [
        "整数在 int 范围；实数使用 double。",
        "必须用 enum 标签区分 union 当前有效成员。",
        "不得把两种类型同时塞进同一个无标签 union 后盲目读取。"
      ],
      "examples": [
        {
          "input": "2\ni 42\nd 3.5\n",
          "output": "int:42\ndouble:3.50\n"
        }
      ],
      "estimated_minutes": 35,
      "level_name": "进阶挑战"
    },
    {
      "id": "CG-C11-01",
      "legacy_ids": [
        "ch14-q01",
        "ch14-q02"
      ],
      "chapter": "C11",
      "chapter_name": "动态内存与链表",
      "title": "动态内存 API 的配对与检查",
      "type": "single_choice",
      "difficulty": "L2",
      "dimensions": [
        "concept"
      ],
      "knowledge": [
        "malloc",
        "calloc",
        "realloc",
        "free"
      ],
      "prerequisites": [],
      "stem": "下列哪项动态内存使用方式是正确且健壮的？\n\nA. malloc 返回 NULL 时仍然写入第一个元素\nB. free(p) 后继续通过 p 写数据，以提高缓存利用率\nC. realloc 的返回值先保存到临时指针，成功后再替换原指针；若失败则保留原块并处理错误\nD. 对同一非 NULL 指针 free 两次以确保释放",
      "input_spec": null,
      "output_spec": null,
      "constraints": [],
      "examples": [],
      "estimated_minutes": 10,
      "level_name": "基础应用"
    },
    {
      "id": "CG-C11-02",
      "legacy_ids": [
        "ch13-q07"
      ],
      "chapter": "C11",
      "chapter_name": "动态内存与链表",
      "title": "头插法的遍历顺序",
      "type": "output_prediction",
      "difficulty": "L3",
      "dimensions": [
        "tracing"
      ],
      "knowledge": [
        "链表",
        "头插法",
        "遍历"
      ],
      "prerequisites": [],
      "stem": "阅读程序，写出标准输出。",
      "input_spec": null,
      "output_spec": "给出程序运行后的完整标准输出；除行末换行外，空格与大小写需一致。",
      "constraints": [],
      "examples": [],
      "code_block": "#include <stdio.h>\nstruct Node { int v; struct Node *next; };\nint main(void) {\n    struct Node n[3];\n    struct Node *head = NULL;\n    for (int i = 0; i < 3; ++i) {\n        n[i].v = i + 1;\n        n[i].next = head;\n        head = &n[i];\n    }\n    for (struct Node *p = head; p; p = p->next)\n        printf(\"%d%c\", p->v, p->next ? ' ' : '\\n');\n    return 0;\n}",
      "estimated_minutes": 20,
      "level_name": "综合应用"
    },
    {
      "id": "CG-C11-03",
      "legacy_ids": [
        "ch14-q03"
      ],
      "chapter": "C11",
      "chapter_name": "动态内存与链表",
      "title": "修复动态数组扩容逻辑",
      "type": "code_repair",
      "difficulty": "L3",
      "dimensions": [
        "repair",
        "robustness"
      ],
      "knowledge": [
        "realloc",
        "动态数组",
        "容量"
      ],
      "prerequisites": [],
      "stem": "程序读取 n 个整数并保存到动态数组。当前扩容时只增加了容量变量，却没有重新分配内存。修复后在末尾输出元素的平方和。",
      "input_spec": "按题目说明从标准输入读取。",
      "output_spec": "仅输出题目要求的最终结果。",
      "constraints": [
        "使用 C11；不得修改输入输出格式。"
      ],
      "examples": [],
      "code_block": "#include <stdio.h>\n#include <stdlib.h>\nint main(void) {\n    int n, cap = 2, len = 0;\n    scanf(\"%d\", &n);\n    int *a = malloc((size_t)cap * sizeof *a);\n    if (!a) return 1;\n    for (int i = 0; i < n; ++i) {\n        if (len == cap) cap *= 2;\n        scanf(\"%d\", &a[len++]);\n    }\n    long long sum = 0;\n    for (int i = 0; i < len; ++i) sum += (long long)a[i] * a[i];\n    printf(\"%lld\\n\", sum);\n    free(a);\n    return 0;\n}",
      "estimated_minutes": 20,
      "level_name": "综合应用"
    },
    {
      "id": "CG-C11-04",
      "legacy_ids": [],
      "chapter": "C11",
      "chapter_name": "动态内存与链表",
      "title": "实现带容量检查的字符串复制",
      "type": "coding",
      "difficulty": "L4",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "malloc",
        "strlen",
        "字符串复制",
        "内存释放"
      ],
      "prerequisites": [],
      "stem": "实现 `char *my_strdup(const char *s)`：分配足够空间并复制完整字符串（含终止符）。main 读入一行最多 120 个字符，调用后输出 `len=<长度>` 和 `copy=<副本>`。分配失败输出 `allocation failed`。",
      "input_spec": "一行文本（可含空格）。",
      "output_spec": "分配成功输出两行；失败输出指定错误。",
      "constraints": [
        "不得调用非标准 strdup。",
        "必须处理空字符串。",
        "副本必须可被 free。"
      ],
      "examples": [
        {
          "input": "hello world\n",
          "output": "len=11\ncopy=hello world\n"
        }
      ],
      "estimated_minutes": 35,
      "level_name": "进阶挑战"
    },
    {
      "id": "CG-C11-05",
      "legacy_ids": [
        "ch14-q11"
      ],
      "chapter": "C11",
      "chapter_name": "动态内存与链表",
      "title": "链表反转并完整释放",
      "type": "coding",
      "difficulty": "L5",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "链表",
        "原地反转",
        "malloc",
        "free"
      ],
      "prerequisites": [],
      "stem": "读入 n 个整数，按输入顺序建立单链表，原地反转后输出；最后释放全部结点。n=0 时不输出任何内容。",
      "input_spec": "第一行 n（0≤n≤10000），第二行 n 个整数（n>0 时）。",
      "output_spec": "反转后的链表值，以单个空格分隔，行末换行；n=0 时无输出。",
      "constraints": [
        "必须使用动态分配结点。",
        "反转不得创建新结点。",
        "所有结点必须释放，且不得访问已释放内存。"
      ],
      "examples": [
        {
          "input": "5\n1 2 3 4 5\n",
          "output": "5 4 3 2 1\n"
        }
      ],
      "estimated_minutes": 50,
      "level_name": "高阶综合"
    },
    {
      "id": "CG-C12-01",
      "legacy_ids": [
        "ch15-q01",
        "ch15-q10"
      ],
      "chapter": "C12",
      "chapter_name": "文件读写与错误处理",
      "title": "fopen 模式与返回检查",
      "type": "single_choice",
      "difficulty": "L1",
      "dimensions": [
        "concept"
      ],
      "knowledge": [
        "fopen",
        "文本模式",
        "错误处理"
      ],
      "prerequisites": [],
      "stem": "若要以只读方式打开已有文本文件，并在文件不存在时得到 NULL，应使用哪一项？\n\nA. fopen(\"data.txt\", \"w\")\nB. fopen(\"data.txt\", \"r\")\nC. fopen(\"data.txt\", \"a\")\nD. fopen(\"data.txt\", \"r+\") 且不检查返回值",
      "input_spec": null,
      "output_spec": null,
      "constraints": [],
      "examples": [],
      "estimated_minutes": 5,
      "level_name": "入门"
    },
    {
      "id": "CG-C12-02",
      "legacy_ids": [
        "ch15-q02"
      ],
      "chapter": "C12",
      "chapter_name": "文件读写与错误处理",
      "title": "无末尾换行时的行数",
      "type": "output_prediction",
      "difficulty": "L2",
      "dimensions": [
        "tracing"
      ],
      "knowledge": [
        "fgets",
        "行数统计",
        "EOF"
      ],
      "prerequisites": [],
      "stem": "程序先写入文件 data.txt，再统计非空读取次数。写出标准输出。",
      "input_spec": null,
      "output_spec": "给出程序运行后的完整标准输出；除行末换行外，空格与大小写需一致。",
      "constraints": [],
      "examples": [],
      "code_block": "#include <stdio.h>\nint main(void) {\n    FILE *fp = fopen(\"data.txt\", \"w\");\n    fputs(\"alpha\\nbeta\", fp);\n    fclose(fp);\n    fp = fopen(\"data.txt\", \"r\");\n    char line[32];\n    int n = 0;\n    while (fgets(line, sizeof line, fp)) ++n;\n    fclose(fp);\n    printf(\"%d\\n\", n);\n    return 0;\n}",
      "estimated_minutes": 10,
      "level_name": "基础应用"
    },
    {
      "id": "CG-C12-03",
      "legacy_ids": [
        "ch15-q04"
      ],
      "chapter": "C12",
      "chapter_name": "文件读写与错误处理",
      "title": "修复结构体二进制写入长度",
      "type": "code_repair",
      "difficulty": "L3",
      "dimensions": [
        "repair",
        "robustness"
      ],
      "knowledge": [
        "fwrite",
        "fread",
        "结构体",
        "二进制文件"
      ],
      "prerequisites": [],
      "stem": "程序把一个 Student 记录写入临时文件再读回。当前 fwrite 的 size/count 参数写反，可能读写越界。修复后输出读回的 id 与 score。",
      "input_spec": "按题目说明从标准输入读取。",
      "output_spec": "仅输出题目要求的最终结果。",
      "constraints": [
        "使用 C11；不得修改输入输出格式。"
      ],
      "examples": [],
      "code_block": "#include <stdio.h>\ntypedef struct { int id; double score; } Student;\nint main(void) {\n    Student a = {7, 88.5}, b = {0, 0};\n    FILE *fp = fopen(\"one.dat\", \"wb\");\n    if (!fp) return 1;\n    fwrite(&a, sizeof a, sizeof a, fp);\n    fclose(fp);\n    fp = fopen(\"one.dat\", \"rb\");\n    if (!fp) return 1;\n    fread(&b, sizeof a, sizeof a, fp);\n    fclose(fp);\n    printf(\"%d %.1f\\n\", b.id, b.score);\n    return 0;\n}",
      "estimated_minutes": 20,
      "level_name": "综合应用"
    },
    {
      "id": "CG-C12-04",
      "legacy_ids": [
        "ch15-q07"
      ],
      "chapter": "C12",
      "chapter_name": "文件读写与错误处理",
      "title": "追加带编号的日志",
      "type": "coding",
      "difficulty": "L4",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "fopen append",
        "fgets",
        "文件计数",
        "错误处理"
      ],
      "prerequisites": [],
      "stem": "程序读取一行消息（最多 60 个字符），向当前目录的 log.txt 末尾追加一行 `[N] 消息`；N 为当前文件已有行数加 1。最后重新读取并输出整个文件内容。文件不存在时按 0 行处理。",
      "input_spec": "一行消息。",
      "output_spec": "先完成追加，再把完整的 log.txt 原样输出到标准输出。",
      "constraints": [
        "消息最多 60 个字符。",
        "必须使用追加模式，不能覆盖旧日志。",
        "任何文件打开失败输出 `file error` 并返回非 0。"
      ],
      "examples": [
        {
          "input": "start\n",
          "files": {
            "log.txt": "[1] old\n"
          },
          "output": "[1] old\n[2] start\n"
        }
      ],
      "estimated_minutes": 35,
      "level_name": "进阶挑战"
    },
    {
      "id": "CG-C12-05",
      "legacy_ids": [
        "ch15-q09"
      ],
      "chapter": "C12",
      "chapter_name": "文件读写与错误处理",
      "title": "CSV 学生数据排序与文件输出",
      "type": "coding",
      "difficulty": "L4",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "文件读取",
        "CSV",
        "排序",
        "文件写入"
      ],
      "prerequisites": [],
      "stem": "当前目录有 students.csv，每行格式为 `id,name,score`，行数 1–1000。按 score 降序、id 升序排序，写入 sorted.csv；向标准输出打印 `count=N`。",
      "input_spec": "无标准输入；从 students.csv 读取。",
      "output_spec": "生成 sorted.csv；标准输出仅一行 `count=N`。",
      "constraints": [
        "name 不含逗号，长度 1–30。",
        "score 为 0–100 的一位小数。",
        "必须检查所有文件操作。",
        "输出文件不包含表头。"
      ],
      "examples": [
        {
          "input": "",
          "files": {
            "students.csv": "3,Amy,88.5\n1,Bob,92.0\n2,Cara,88.5\n"
          },
          "output": "count=3\n"
        }
      ],
      "estimated_minutes": 35,
      "level_name": "进阶挑战"
    },
    {
      "id": "CG-C13-01",
      "legacy_ids": [
        "ch16-q03"
      ],
      "chapter": "C13",
      "chapter_name": "预处理、模块化与构建",
      "title": "函数式宏的括号与副作用",
      "type": "single_choice",
      "difficulty": "L1",
      "dimensions": [
        "concept"
      ],
      "knowledge": [
        "宏",
        "参数求值",
        "优先级"
      ],
      "prerequisites": [],
      "stem": "定义 `#define SQUARE(x) x*x` 后，`SQUARE(i+1)` 实际展开成什么？\n\nA. (i+1)*(i+1)\nB. i+1*i+1\nC. ((i+1))*((i+1))\nD. 函数调用 SQUARE(i+1)",
      "input_spec": null,
      "output_spec": null,
      "constraints": [],
      "examples": [],
      "estimated_minutes": 5,
      "level_name": "入门"
    },
    {
      "id": "CG-C13-02",
      "legacy_ids": [],
      "chapter": "C13",
      "chapter_name": "预处理、模块化与构建",
      "title": "宏展开与括号",
      "type": "output_prediction",
      "difficulty": "L2",
      "dimensions": [
        "tracing"
      ],
      "knowledge": [
        "预处理",
        "宏替换",
        "运算符优先级"
      ],
      "prerequisites": [],
      "stem": "阅读程序，写出标准输出。",
      "input_spec": null,
      "output_spec": "给出程序运行后的完整标准输出；除行末换行外，空格与大小写需一致。",
      "constraints": [],
      "examples": [],
      "code_block": "#include <stdio.h>\n#define N 3\n#define M N + 1\nint main(void) {\n    printf(\"%d %d\\n\", M * 2, (M) * 2);\n    return 0;\n}",
      "estimated_minutes": 10,
      "level_name": "基础应用"
    },
    {
      "id": "CG-C13-03",
      "legacy_ids": [
        "ch16-q02"
      ],
      "chapter": "C13",
      "chapter_name": "预处理、模块化与构建",
      "title": "用内联函数消除宏的重复求值",
      "type": "code_repair",
      "difficulty": "L3",
      "dimensions": [
        "repair",
        "robustness"
      ],
      "knowledge": [
        "宏副作用",
        "static inline",
        "参数求值"
      ],
      "prerequisites": [],
      "stem": "MIN 宏在实参带副作用时会重复求值。把实现改成 `static inline int min_int(int a, int b)`，保证每个实参只求值一次。输出最小值以及自增后的两个计数器。初始 i=3、j=2。",
      "input_spec": "按题目说明从标准输入读取。",
      "output_spec": "仅输出题目要求的最终结果。",
      "constraints": [
        "使用 C11；不得修改输入输出格式。"
      ],
      "examples": [],
      "code_block": "#include <stdio.h>\n#define MIN(a,b) ((a) < (b) ? (a) : (b))\nint main(void) {\n    int i = 3, j = 2;\n    int m = MIN(i++, j++);\n    printf(\"%d %d %d\\n\", m, i, j);\n    return 0;\n}",
      "estimated_minutes": 20,
      "level_name": "综合应用"
    },
    {
      "id": "CG-C13-04",
      "legacy_ids": [],
      "chapter": "C13",
      "chapter_name": "预处理、模块化与构建",
      "title": "三文件统计模块与头文件保护",
      "type": "coding",
      "difficulty": "L3",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "头文件保护",
        "多文件编译",
        "extern",
        "const",
        "模块接口"
      ],
      "prerequisites": [],
      "stem": "完成三个文件：stats.h、stats.c、main.c。stats 模块提供 `int min_value(const int *a,int n)` 与 `int max_value(const int *a,int n)`；头文件必须有 include guard，main 读取 n 和数组后输出 `min=<值>`、`max=<值>`。",
      "input_spec": "第一行 n（1≤n≤100000），第二行 n 个整数。",
      "output_spec": "输出两行，格式固定。",
      "constraints": [
        "必须至少拆成 .h/.c/main.c 三个文件。",
        "头文件不得定义函数实体。",
        "编译命令会同时编译 main.c 与 stats.c，使用 C11。"
      ],
      "examples": [
        {
          "input": "4\n-3 -9 -1 -7\n",
          "output": "min=-9\nmax=-1\n"
        }
      ],
      "estimated_minutes": 20,
      "level_name": "综合应用"
    },
    {
      "id": "CG-C13-05",
      "legacy_ids": [],
      "chapter": "C13",
      "chapter_name": "预处理、模块化与构建",
      "title": "命令行参数的安全解析",
      "type": "coding",
      "difficulty": "L4",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "argc",
        "argv",
        "strtol",
        "错误处理"
      ],
      "prerequisites": [],
      "stem": "程序从命令行接收两个十进制整数参数。合法时输出 `sum=<64位和>`；参数数量不对输出 `usage`；参数格式非法或超出 int 范围输出 `invalid`。不得从标准输入读取。",
      "input_spec": "无标准输入；使用命令行参数。",
      "output_spec": "输出一行结果并以 0 退出；错误时输出一行并以非 0 退出。",
      "constraints": [
        "参数必须整体可解析为 int。",
        "两个 int 的和可能超过 32 位，必须用 long long。",
        "不得直接使用 atoi。"
      ],
      "examples": [],
      "estimated_minutes": 35,
      "level_name": "进阶挑战"
    },
    {
      "id": "CG-C14-01",
      "legacy_ids": [
        "ch12-q08",
        "ch12-q09"
      ],
      "chapter": "C14",
      "chapter_name": "位运算与位标志",
      "title": "无符号位运算与掩码",
      "type": "single_choice",
      "difficulty": "L2",
      "dimensions": [
        "concept"
      ],
      "knowledge": [
        "按位与",
        "移位",
        "无符号整数"
      ],
      "prerequisites": [],
      "stem": "对 unsigned int 执行 `(x >> 4) & 0xF`，其含义最准确的是哪一项？\n\nA. 取 x 的低 4 位\nB. 取 x 的第 4 位\nC. 先右移 4 位，再保留最低 4 位\nD. 把 x 乘以 4",
      "input_spec": null,
      "output_spec": null,
      "constraints": [],
      "examples": [],
      "estimated_minutes": 10,
      "level_name": "基础应用"
    },
    {
      "id": "CG-C14-02",
      "legacy_ids": [
        "ch12-q06"
      ],
      "chapter": "C14",
      "chapter_name": "位运算与位标志",
      "title": "十六进制掩码提取",
      "type": "output_prediction",
      "difficulty": "L2",
      "dimensions": [
        "tracing"
      ],
      "knowledge": [
        "十六进制",
        "移位",
        "掩码"
      ],
      "prerequisites": [],
      "stem": "阅读程序，写出标准输出。",
      "input_spec": null,
      "output_spec": "给出程序运行后的完整标准输出；除行末换行外，空格与大小写需一致。",
      "constraints": [],
      "examples": [],
      "code_block": "#include <stdio.h>\nint main(void) {\n    unsigned x = 0xA5u;\n    printf(\"%u %u\\n\", (x >> 4) & 0xFu, x & 1u);\n    return 0;\n}",
      "estimated_minutes": 10,
      "level_name": "基础应用"
    },
    {
      "id": "CG-C14-03",
      "legacy_ids": [
        "ch12-q03"
      ],
      "chapter": "C14",
      "chapter_name": "位运算与位标志",
      "title": "修复位计数漏掉高位的问题",
      "type": "code_repair",
      "difficulty": "L3",
      "dimensions": [
        "repair",
        "robustness"
      ],
      "knowledge": [
        "popcount",
        "sizeof",
        "CHAR_BIT",
        "无符号右移"
      ],
      "prerequisites": [],
      "stem": "count_bits 应统计 unsigned int 的所有值位中 1 的个数，但循环只检查了 `sizeof(x)` 个位。修复后输入一个无符号整数并输出计数。",
      "input_spec": "按题目说明从标准输入读取。",
      "output_spec": "仅输出题目要求的最终结果。",
      "constraints": [
        "使用 C11；不得修改输入输出格式。"
      ],
      "examples": [],
      "code_block": "#include <stdio.h>\nint count_bits(unsigned x) {\n    int count = 0;\n    for (int i = 0; i < (int)sizeof(x); ++i)\n        count += (x >> i) & 1u;\n    return count;\n}\nint main(void) {\n    unsigned x; scanf(\"%u\", &x);\n    printf(\"%d\\n\", count_bits(x));\n    return 0;\n}",
      "estimated_minutes": 20,
      "level_name": "综合应用"
    },
    {
      "id": "CG-C14-04",
      "legacy_ids": [
        "ch12-q07"
      ],
      "chapter": "C14",
      "chapter_name": "位运算与位标志",
      "title": "8 位循环左移",
      "type": "coding",
      "difficulty": "L4",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "循环移位",
        "掩码",
        "取模"
      ],
      "prerequisites": [],
      "stem": "实现 `unsigned char rol8(unsigned char x, unsigned k)`，将 8 位值循环左移 k 位。读入整数 x（0–255）和 k（0–10^9），输出结果。",
      "input_spec": "两个整数 x k。",
      "output_spec": "输出一个 0–255 的整数。",
      "constraints": [
        "只旋转低 8 位。",
        "k 先对 8 取模。",
        "避免对有符号数进行移位。"
      ],
      "examples": [
        {
          "input": "129 1\n",
          "output": "3\n"
        }
      ],
      "estimated_minutes": 35,
      "level_name": "进阶挑战"
    },
    {
      "id": "CG-C14-05",
      "legacy_ids": [
        "ch12-q08"
      ],
      "chapter": "C14",
      "chapter_name": "位运算与位标志",
      "title": "位标志命令处理器",
      "type": "coding",
      "difficulty": "L5",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "位标志",
        "set/clear/toggle/test",
        "输入解析",
        "无符号"
      ],
      "prerequisites": [],
      "stem": "维护一个 32 位无符号 flags（初始 0）。依次执行 q 条命令：`set i`、`clear i`、`toggle i`、`test i`。set/clear/toggle 修改第 i 位；test 输出该位当前值。所有命令执行完后输出 `flags=<十进制值>`。",
      "input_spec": "第一行 q（1≤q≤10000），随后 q 行命令。",
      "output_spec": "每条 test 输出 0 或 1；最后一行输出 flags。",
      "constraints": [
        "0≤i≤31。",
        "仅使用无符号整数与位运算。",
        "非法命令按输入错误处理，返回非 0。"
      ],
      "examples": [
        {
          "input": "4\nset 3\ntest 3\ntoggle 3\ntest 3\n",
          "output": "1\n0\nflags=0\n"
        }
      ],
      "estimated_minutes": 50,
      "level_name": "高阶综合"
    },
    {
      "id": "CG-C15-01",
      "legacy_ids": [
        "ch17-q01",
        "ch17-q02",
        "ch17-q03"
      ],
      "chapter": "C15",
      "chapter_name": "算法与复杂度",
      "title": "稳定排序与复杂度",
      "type": "single_choice",
      "difficulty": "L2",
      "dimensions": [
        "concept"
      ],
      "knowledge": [
        "排序",
        "稳定性",
        "时间复杂度"
      ],
      "prerequisites": [],
      "stem": "关于常见比较排序，下列哪项正确？\n\nA. 冒泡排序平均 O(n log n)，且不稳定\nB. 插入排序在最坏情况下 O(n^2)，在近有序数据上可接近 O(n)\nC. 选择排序通常稳定\nD. 归并排序最坏 O(n^2)",
      "input_spec": null,
      "output_spec": null,
      "constraints": [],
      "examples": [],
      "estimated_minutes": 10,
      "level_name": "基础应用"
    },
    {
      "id": "CG-C15-02",
      "legacy_ids": [],
      "chapter": "C15",
      "chapter_name": "算法与复杂度",
      "title": "插入排序后的数组",
      "type": "output_prediction",
      "difficulty": "L2",
      "dimensions": [
        "tracing"
      ],
      "knowledge": [
        "插入排序",
        "数组状态",
        "循环"
      ],
      "prerequisites": [],
      "stem": "阅读程序，写出标准输出。",
      "input_spec": null,
      "output_spec": "给出程序运行后的完整标准输出；除行末换行外，空格与大小写需一致。",
      "constraints": [],
      "examples": [],
      "code_block": "#include <stdio.h>\nint main(void) {\n    int a[] = {3, 1, 2};\n    for (int i = 1; i < 3; ++i) {\n        int key = a[i], j = i - 1;\n        while (j >= 0 && a[j] > key) { a[j + 1] = a[j]; --j; }\n        a[j + 1] = key;\n    }\n    for (int i = 0; i < 3; ++i) printf(\"%d%c\", a[i], i == 2 ? '\\n' : ' ');\n    return 0;\n}",
      "estimated_minutes": 10,
      "level_name": "基础应用"
    },
    {
      "id": "CG-C15-03",
      "legacy_ids": [
        "ch17-q04"
      ],
      "chapter": "C15",
      "chapter_name": "算法与复杂度",
      "title": "修复二分查找的区间更新",
      "type": "code_repair",
      "difficulty": "L3",
      "dimensions": [
        "repair",
        "algorithm"
      ],
      "knowledge": [
        "二分查找",
        "循环不变量",
        "边界"
      ],
      "prerequisites": [],
      "stem": "binary_search 在升序数组中查找目标，但当前更新区间错误，可能死循环。修复后返回下标，找不到返回 -1。",
      "input_spec": "按题目说明从标准输入读取。",
      "output_spec": "仅输出题目要求的最终结果。",
      "constraints": [
        "使用 C11；不得修改输入输出格式。"
      ],
      "examples": [],
      "code_block": "#include <stdio.h>\nint binary_search(const int a[], int n, int x) {\n    int lo = 0, hi = n - 1;\n    while (lo <= hi) {\n        int mid = (lo + hi) / 2;\n        if (a[mid] == x) return mid;\n        if (a[mid] < x) hi = mid;\n        else lo = mid;\n    }\n    return -1;\n}\nint main(void) {\n    int a[] = {1, 3, 5, 7, 9};\n    printf(\"%d\\n\", binary_search(a, 5, 7));\n    return 0;\n}",
      "estimated_minutes": 20,
      "level_name": "综合应用"
    },
    {
      "id": "CG-C15-04",
      "legacy_ids": [],
      "chapter": "C15",
      "chapter_name": "算法与复杂度",
      "title": "归并排序实现",
      "type": "coding",
      "difficulty": "L4",
      "dimensions": [
        "implementation",
        "algorithm"
      ],
      "knowledge": [
        "归并排序",
        "递归",
        "辅助数组",
        "O(n log n)"
      ],
      "prerequisites": [],
      "stem": "读入 n 个整数，使用归并排序按升序输出。要求最坏时间复杂度 O(n log n)。",
      "input_spec": "第一行 n（1≤n≤100000），第二行 n 个整数。",
      "output_spec": "一行 n 个整数，以单个空格分隔。",
      "constraints": [
        "元素在 int 范围。",
        "必须自行实现归并排序，不得调用 qsort。",
        "额外空间 O(n)。"
      ],
      "examples": [
        {
          "input": "6\n5 2 9 1 5 6\n",
          "output": "1 2 5 5 6 9\n"
        }
      ],
      "estimated_minutes": 35,
      "level_name": "进阶挑战"
    },
    {
      "id": "CG-C15-05",
      "legacy_ids": [
        "ch17-q08"
      ],
      "chapter": "C15",
      "chapter_name": "算法与复杂度",
      "title": "最大子段和与全负数边界",
      "type": "coding",
      "difficulty": "L5",
      "dimensions": [
        "algorithm",
        "robustness"
      ],
      "knowledge": [
        "Kadane",
        "动态规划",
        "64 位",
        "复杂度"
      ],
      "prerequisites": [],
      "stem": "读入 n 个整数，求非空连续子数组的最大和。必须正确处理全负数与单元素数组，要求 O(n) 时间。",
      "input_spec": "第一行 n（1≤n≤200000），第二行 n 个整数。",
      "output_spec": "输出一个整数，表示最大子段和。",
      "constraints": [
        "元素绝对值不超过 10^9，和可能超过 32 位。",
        "时间复杂度 O(n)，额外空间 O(1)。",
        "子段不能为空。"
      ],
      "examples": [
        {
          "input": "8\n-2 1 -3 4 -1 2 1 -5\n",
          "output": "6\n"
        }
      ],
      "estimated_minutes": 50,
      "level_name": "高阶综合"
    },
    {
      "id": "CG-C16-01",
      "legacy_ids": [
        "ch18-q09",
        "ch18-q10"
      ],
      "chapter": "C16",
      "chapter_name": "调试、未定义行为与测试",
      "title": "未定义行为、未指定行为与实现定义",
      "type": "single_choice",
      "difficulty": "L2",
      "dimensions": [
        "concept"
      ],
      "knowledge": [
        "未定义行为",
        "未指定行为",
        "实现定义行为"
      ],
      "prerequisites": [],
      "stem": "下列哪一项属于 C 标准所称的未定义行为？\n\nA. 函数参数按从右到左求值\nB. 读取数组边界之外的对象\nC. sizeof(int) 为 4 或 8\nD. 函数实参的求值顺序未指定",
      "input_spec": null,
      "output_spec": null,
      "constraints": [],
      "examples": [],
      "estimated_minutes": 10,
      "level_name": "基础应用"
    },
    {
      "id": "CG-C16-02",
      "legacy_ids": [
        "ch18-q08"
      ],
      "chapter": "C16",
      "chapter_name": "调试、未定义行为与测试",
      "title": "识别代码中的未定义行为",
      "type": "short_answer",
      "difficulty": "L3",
      "dimensions": [
        "repair",
        "robustness"
      ],
      "knowledge": [
        "未定义行为",
        "越界",
        "有符号溢出",
        "use-after-free"
      ],
      "prerequisites": [],
      "stem": "找出下面代码中至少四处未定义行为，并说明触发的具体位置。\n\n```c\n#include <limits.h>\n#include <stdlib.h>\n#include <string.h>\nvoid f(void) {\n    int a[3];\n    for (int i = 0; i <= 3; ++i) a[i] = i;\n    int x = INT_MAX;\n    x = x + 1;\n    int *p = malloc(sizeof *p);\n    free(p);\n    *p = 5;\n    char s[4];\n    strcpy(s, \"hello\");\n}\n```",
      "input_spec": null,
      "output_spec": null,
      "constraints": [],
      "examples": [],
      "estimated_minutes": 20,
      "level_name": "综合应用"
    },
    {
      "id": "CG-C16-03",
      "legacy_ids": [
        "ch18-q09"
      ],
      "chapter": "C16",
      "chapter_name": "调试、未定义行为与测试",
      "title": "修复 scanf 失败后的死循环",
      "type": "code_repair",
      "difficulty": "L3",
      "dimensions": [
        "repair",
        "robustness"
      ],
      "knowledge": [
        "scanf 返回值",
        "输入循环",
        "strtol",
        "错误处理"
      ],
      "prerequisites": [],
      "stem": "下面的循环在输入非数字时会反复失败并陷入死循环。改为逐 token 解析：全部 token 都是完整整数时输出总和；遇到非法 token 输出 invalid。",
      "input_spec": "按题目说明从标准输入读取。",
      "output_spec": "仅输出题目要求的最终结果。",
      "constraints": [
        "使用 C11；不得修改输入输出格式。"
      ],
      "examples": [],
      "code_block": "#include <stdio.h>\nint main(void) {\n    int x; long long sum = 0;\n    while (scanf(\"%d\", &x) != EOF) sum += x;\n    printf(\"%lld\\n\", sum);\n    return 0;\n}",
      "estimated_minutes": 20,
      "level_name": "综合应用"
    },
    {
      "id": "CG-C16-04",
      "legacy_ids": [],
      "chapter": "C16",
      "chapter_name": "调试、未定义行为与测试",
      "title": "无溢出的有符号加法检查",
      "type": "coding",
      "difficulty": "L4",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "有符号溢出",
        "INT_MIN",
        "INT_MAX",
        "函数接口"
      ],
      "prerequisites": [],
      "stem": "实现 `int checked_add(int a,int b,int *out)`：若 a+b 可表示为 int，返回 1 并写入 *out；否则返回 0 且不修改 *out。main 读入 a b，输出 `ok <sum>` 或 `overflow`。",
      "input_spec": "两个 32 位有符号整数。",
      "output_spec": "成功输出 `ok <sum>`；失败输出 `overflow`。",
      "constraints": [
        "不得通过先执行 a+b 再判断结果实现。",
        "失败时 out 的值不变。"
      ],
      "examples": [
        {
          "input": "7 8\n",
          "output": "ok 15\n"
        }
      ],
      "estimated_minutes": 35,
      "level_name": "进阶挑战"
    },
    {
      "id": "CG-C16-05",
      "legacy_ids": [],
      "chapter": "C16",
      "chapter_name": "调试、未定义行为与测试",
      "title": "为边界密集型函数设计测试集",
      "type": "short_answer",
      "difficulty": "L5",
      "dimensions": [
        "robustness",
        "algorithm"
      ],
      "knowledge": [
        "测试设计",
        "边界值",
        "等价类",
        "评分依据"
      ],
      "prerequisites": [],
      "stem": "某函数要求：n≥1；a 中元素范围 0–100；0≤p≤100；返回升序后第 ceil(p*(n-1)/100) 个元素（0 基下标）。请设计不少于 8 个测试用例，覆盖正常、边界、空数组、非法 p、重复值、全相同值和大 n；并说明每个用例预期结果或预期错误行为。",
      "input_spec": null,
      "output_spec": null,
      "constraints": [],
      "examples": [],
      "estimated_minutes": 50,
      "level_name": "高阶综合"
    },
    {
      "id": "CG-C17-01",
      "legacy_ids": [],
      "chapter": "C17",
      "chapter_name": "基础综合应用",
      "title": "先验证规模再处理数据",
      "type": "single_choice",
      "difficulty": "L2",
      "dimensions": [
        "concept"
      ],
      "knowledge": [
        "输入校验",
        "数组",
        "循环",
        "健壮性"
      ],
      "prerequisites": [],
      "stem": "题目要求“读入 n，再读入 n 个整数”。最稳妥的处理顺序是哪一项？\n\nA. 先固定用 1000 个元素读入，再检查 n\nB. 先读 n 并验证 0≤n≤上限，再按 n 读取恰好 n 个值\nC. 不读取 n，直接读到 EOF\nD. 先创建长度为 n 的数组，再检查 n 是否合法",
      "input_spec": null,
      "output_spec": null,
      "constraints": [],
      "examples": [],
      "estimated_minutes": 10,
      "level_name": "基础应用"
    },
    {
      "id": "CG-C17-02",
      "legacy_ids": [],
      "chapter": "C17",
      "chapter_name": "基础综合应用",
      "title": "分支与循环综合追踪",
      "type": "output_prediction",
      "difficulty": "L3",
      "dimensions": [
        "tracing"
      ],
      "knowledge": [
        "循环",
        "if-else",
        "累加"
      ],
      "prerequisites": [],
      "stem": "阅读程序，写出标准输出。",
      "input_spec": null,
      "output_spec": "给出程序运行后的完整标准输出；除行末换行外，空格与大小写需一致。",
      "constraints": [],
      "examples": [],
      "code_block": "#include <stdio.h>\nint f(int n) {\n    int s = 0;\n    for (int i = 1; i <= n; ++i) {\n        if (i % 2 == 0) s += i;\n        else if (i % 3 == 0) s += i;\n    }\n    return s;\n}\nint main(void) { printf(\"%d\\n\", f(10)); return 0; }\n",
      "estimated_minutes": 20,
      "level_name": "综合应用"
    },
    {
      "id": "CG-C17-03",
      "legacy_ids": [
        "ch10-q07"
      ],
      "chapter": "C17",
      "chapter_name": "基础综合应用",
      "title": "修复凯撒位移的字母回绕",
      "type": "code_repair",
      "difficulty": "L3",
      "dimensions": [
        "repair",
        "robustness"
      ],
      "knowledge": [
        "字符分类",
        "字母回绕",
        "大小写",
        "fgets"
      ],
      "prerequisites": [],
      "stem": "程序把一行英文字母循环右移 k 位，其他字符不变。当前版本只做加法，超过 'z' 或 'Z' 后会输出非字母。修复它。",
      "input_spec": "按题目说明从标准输入读取。",
      "output_spec": "仅输出题目要求的最终结果。",
      "constraints": [
        "使用 C11；不得修改输入输出格式。"
      ],
      "examples": [],
      "code_block": "#include <stdio.h>\nint main(void) {\n    char s[201]; int k;\n    fgets(s, 201, stdin);\n    scanf(\"%d\", &k);\n    for (int i = 0; s[i]; ++i) {\n        if (s[i] >= 'a' && s[i] <= 'z') s[i] += k;\n        else if (s[i] >= 'A' && s[i] <= 'Z') s[i] += k;\n    }\n    printf(\"%s\", s);\n    return 0;\n}",
      "estimated_minutes": 20,
      "level_name": "综合应用"
    },
    {
      "id": "CG-C17-04",
      "legacy_ids": [],
      "chapter": "C17",
      "chapter_name": "基础综合应用",
      "title": "跨行统计字母频次",
      "type": "coding",
      "difficulty": "L4",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "fgets",
        "字符分类",
        "频次数组",
        "EOF"
      ],
      "prerequisites": [],
      "stem": "从标准输入读取若干行（直到 EOF），统计英文字母出现次数，不区分大小写。按 a–z 顺序只输出计数非零的字母，格式 `a=次数`。",
      "input_spec": "多行文本，正文总长度不超过 100000 字节。",
      "output_spec": "每个出现过至少一次的小写字母输出一行。",
      "constraints": [
        "只统计 A–Z 和 a–z。",
        "不区分大小写。",
        "行内可能包含空格与标点。"
      ],
      "examples": [
        {
          "input": "Aa b!\n",
          "output": "a=2\nb=1\n"
        }
      ],
      "estimated_minutes": 35,
      "level_name": "进阶挑战"
    },
    {
      "id": "CG-C17-05",
      "legacy_ids": [],
      "chapter": "C17",
      "chapter_name": "基础综合应用",
      "title": "游程编码",
      "type": "coding",
      "difficulty": "L3",
      "dimensions": [
        "implementation",
        "algorithm"
      ],
      "knowledge": [
        "字符串",
        "连续段",
        "编码",
        "边界"
      ],
      "prerequisites": [],
      "stem": "读入一个只含大写字母的非空字符串（长度≤100000），进行游程编码：每组连续相同字符输出“字符+次数”。例如 `AAABCC` 输出 `A3B1C2`。",
      "input_spec": "一行大写字母字符串。",
      "output_spec": "输出一行游程编码。",
      "constraints": [
        "字符串非空，只含 A–Z。",
        "时间复杂度 O(n)。"
      ],
      "examples": [
        {
          "input": "AAABCC\n",
          "output": "A3B1C2\n"
        }
      ],
      "estimated_minutes": 20,
      "level_name": "综合应用"
    },
    {
      "id": "CG-C18-01",
      "legacy_ids": [
        "ch14-q04",
        "ch14-q12"
      ],
      "chapter": "C18",
      "chapter_name": "指针、内存与数据结构综合",
      "title": "所有权与释放责任",
      "type": "single_choice",
      "difficulty": "L2",
      "dimensions": [
        "concept"
      ],
      "knowledge": [
        "所有权",
        "malloc",
        "free",
        "悬空指针"
      ],
      "prerequisites": [],
      "stem": "函数把一个 malloc 得到的指针返回给调用者。关于释放责任，最合理的约定是？\n\nA. 函数负责 free，调用者仍可继续使用\nB. 调用者取得所有权，负责在不再使用时 free；函数不得提前释放\nC. 双方都可以 free 一次\nD. 不需要 free，因为函数返回后会自动释放",
      "input_spec": null,
      "output_spec": null,
      "constraints": [],
      "examples": [],
      "estimated_minutes": 10,
      "level_name": "基础应用"
    },
    {
      "id": "CG-C18-02",
      "legacy_ids": [],
      "chapter": "C18",
      "chapter_name": "指针、内存与数据结构综合",
      "title": "动态二维数组的指针视图",
      "type": "output_prediction",
      "difficulty": "L2",
      "dimensions": [
        "tracing"
      ],
      "knowledge": [
        "动态内存",
        "二维数组",
        "指针算术"
      ],
      "prerequisites": [],
      "stem": "阅读程序，写出标准输出。",
      "input_spec": null,
      "output_spec": "给出程序运行后的完整标准输出；除行末换行外，空格与大小写需一致。",
      "constraints": [],
      "examples": [],
      "code_block": "#include <stdio.h>\n#include <stdlib.h>\nint main(void) {\n    int rows = 2, cols = 3;\n    int *a = malloc((size_t)rows * cols * sizeof *a);\n    for (int i = 0; i < rows; ++i)\n        for (int j = 0; j < cols; ++j)\n            a[i * cols + j] = i * 10 + j;\n    int (*p)[3] = (int (*)[3])a;\n    printf(\"%d %d\\n\", p[1][2], *(a + 1 * cols + 0));\n    free(a);\n    return 0;\n}",
      "estimated_minutes": 10,
      "level_name": "基础应用"
    },
    {
      "id": "CG-C18-03",
      "legacy_ids": [
        "ch14-q07"
      ],
      "chapter": "C18",
      "chapter_name": "指针、内存与数据结构综合",
      "title": "修复链表按值删除的释放错误",
      "type": "code_repair",
      "difficulty": "L3",
      "dimensions": [
        "repair",
        "robustness"
      ],
      "knowledge": [
        "链表",
        "删除结点",
        "free",
        "悬空指针"
      ],
      "prerequisites": [],
      "stem": "remove_all 应删除链表中所有值等于 v 的结点，并释放它们。当前版本在删除后仍访问已释放结点。修复后输出剩余链表。",
      "input_spec": "按题目说明从标准输入读取。",
      "output_spec": "仅输出题目要求的最终结果。",
      "constraints": [
        "使用 C11；不得修改输入输出格式。"
      ],
      "examples": [],
      "code_block": "#include <stdio.h>\n#include <stdlib.h>\ntypedef struct Node { int v; struct Node *next; } Node;\nvoid remove_all(Node **head, int v) {\n    Node **pp = head;\n    while (*pp) {\n        if ((*pp)->v == v) {\n            Node *dead = *pp;\n            *pp = dead->next;\n            free(dead);\n            if (*pp) pp = &(*pp)->next;\n        } else pp = &(*pp)->next;\n    }\n}\nint main(void) {\n    int n, v; scanf(\"%d%d\", &n, &v);\n    Node *h = NULL, **t = &h;\n    for (int i = 0; i < n; ++i) { Node *p = malloc(sizeof *p); scanf(\"%d\", &p->v); p->next = NULL; *t = p; t = &p->next; }\n    remove_all(&h, v);\n    for (Node *p = h; p; p = p->next) printf(\"%d%c\", p->v, p->next ? ' ' : '\\n');\n    while (h) { Node *q = h->next; free(h); h = q; }\n    return 0;\n}",
      "estimated_minutes": 20,
      "level_name": "综合应用"
    },
    {
      "id": "CG-C18-04",
      "legacy_ids": [],
      "chapter": "C18",
      "chapter_name": "指针、内存与数据结构综合",
      "title": "动态矩阵乘法",
      "type": "coding",
      "difficulty": "L4",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "动态二维数组",
        "矩阵乘法",
        "内存分配",
        "64 位累加"
      ],
      "prerequisites": [],
      "stem": "读入 m、n、p，再读入 m×n 矩阵 A 和 n×p 矩阵 B。输出 A×B。矩阵元素为 0–1000，m,n,p≤200。",
      "input_spec": "第一行 m n p，随后 A 的 m 行，再 B 的 n 行。",
      "output_spec": "输出 m 行，每行 p 个整数，以单个空格分隔。",
      "constraints": [
        "使用动态内存或静态上限均可。",
        "累加必须使用 long long。",
        "所有分配失败路径都不得泄漏。"
      ],
      "examples": [
        {
          "input": "2 3 2\n1 2 3\n4 5 6\n7 8\n9 10\n11 12\n",
          "output": "58 64\n139 154\n"
        }
      ],
      "estimated_minutes": 35,
      "level_name": "进阶挑战"
    },
    {
      "id": "CG-C18-05",
      "legacy_ids": [],
      "chapter": "C18",
      "chapter_name": "指针、内存与数据结构综合",
      "title": "环形队列命令处理",
      "type": "coding",
      "difficulty": "L5",
      "dimensions": [
        "implementation",
        "algorithm",
        "robustness"
      ],
      "knowledge": [
        "环形队列",
        "指针或下标",
        "状态机",
        "边界"
      ],
      "prerequisites": [],
      "stem": "实现容量为 cap 的整数环形队列，处理 q 条命令：`enq x`、`deq`、`peek`、`size`。队列满时 enq 输出 `full`；空时 deq/peek 输出 `empty`；成功的 deq 输出 `deq=<值>`，peek 输出 `peek=<值>`，size 输出 `size=<个数>`。",
      "input_spec": "第一行 cap q（1≤cap,q≤10000），随后 q 行命令。",
      "output_spec": "按命令产生对应输出；其他成功操作不额外输出。",
      "constraints": [
        "实现必须支持首尾回绕，不能通过整体搬移模拟。",
        "所有操作 O(1)。",
        "不得越界访问。"
      ],
      "examples": [
        {
          "input": "2 8\nenq 1\nenq 2\ndeq\nenq 3\npeek\nsize\ndeq\ndeq\n",
          "output": "deq=1\npeek=2\nsize=2\ndeq=2\ndeq=3\n"
        }
      ],
      "estimated_minutes": 50,
      "level_name": "高阶综合"
    },
    {
      "id": "CG-C19-01",
      "legacy_ids": [
        "ch15-q05",
        "ch15-q10"
      ],
      "chapter": "C19",
      "chapter_name": "文件、模块与数据持久化综合",
      "title": "可信的文件操作顺序",
      "type": "single_choice",
      "difficulty": "L2",
      "dimensions": [
        "concept"
      ],
      "knowledge": [
        "fopen",
        "写文件",
        "fclose",
        "错误处理"
      ],
      "prerequisites": [],
      "stem": "一次“写入文件并检查是否成功”的操作，最可靠的顺序是哪一项？\n\nA. 调用 fwrite 后立即假设成功，不检查返回值\nB. 检查 fopen；逐次检查 fwrite；最后检查 fclose；任一步失败都处理错误\nC. 只要程序退出，操作系统会报告 C 层错误\nD. 先 fclose，再检查 fopen 返回值",
      "input_spec": null,
      "output_spec": null,
      "constraints": [],
      "examples": [],
      "estimated_minutes": 10,
      "level_name": "基础应用"
    },
    {
      "id": "CG-C19-02",
      "legacy_ids": [
        "ch15-q02"
      ],
      "chapter": "C19",
      "chapter_name": "文件、模块与数据持久化综合",
      "title": "使用 feof 控制输入的重复值",
      "type": "output_prediction",
      "difficulty": "L2",
      "dimensions": [
        "tracing"
      ],
      "knowledge": [
        "feof",
        "fscanf",
        "EOF",
        "文件读取"
      ],
      "prerequisites": [],
      "stem": "程序把 10 和 20 写入文件后，用 `while (!feof(fp))` 控制读取。写出标准输出。",
      "input_spec": null,
      "output_spec": "给出程序运行后的完整标准输出；除行末换行外，空格与大小写需一致。",
      "constraints": [],
      "examples": [],
      "code_block": "#include <stdio.h>\nint main(void) {\n    FILE *fp = fopen(\"nums.txt\", \"w\");\n    fputs(\"10 20\\n\", fp);\n    fclose(fp);\n    fp = fopen(\"nums.txt\", \"r\");\n    int x = 0;\n    while (!feof(fp)) {\n        fscanf(fp, \"%d\", &x);\n        printf(\"%d;\", x);\n    }\n    fclose(fp);\n    return 0;\n}",
      "estimated_minutes": 10,
      "level_name": "基础应用"
    },
    {
      "id": "CG-C19-03",
      "legacy_ids": [
        "ch15-q05"
      ],
      "chapter": "C19",
      "chapter_name": "文件、模块与数据持久化综合",
      "title": "用读取返回值替代 feof 判断",
      "type": "code_repair",
      "difficulty": "L3",
      "dimensions": [
        "repair",
        "robustness"
      ],
      "knowledge": [
        "feof",
        "fscanf",
        "EOF",
        "循环条件"
      ],
      "prerequisites": [],
      "stem": "下面的程序会重复最后一个数。改成以 fscanf 的返回值控制循环，输入文件 nums.txt 中是一串整数，输出每个数后用分号分隔。",
      "input_spec": "按题目说明从标准输入读取。",
      "output_spec": "仅输出题目要求的最终结果。",
      "constraints": [
        "使用 C11；不得修改输入输出格式。"
      ],
      "examples": [],
      "code_block": "#include <stdio.h>\nint main(void) {\n    FILE *fp = fopen(\"nums.txt\", \"r\");\n    int x;\n    while (!feof(fp)) {\n        fscanf(fp, \"%d\", &x);\n        printf(\"%d;\", x);\n    }\n    fclose(fp);\n    return 0;\n}",
      "estimated_minutes": 20,
      "level_name": "综合应用"
    },
    {
      "id": "CG-C19-04",
      "legacy_ids": [],
      "chapter": "C19",
      "chapter_name": "文件、模块与数据持久化综合",
      "title": "成绩文件统计与摘要输出",
      "type": "coding",
      "difficulty": "L4",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "fscanf",
        "文件写入",
        "统计",
        "错误处理"
      ],
      "prerequisites": [],
      "stem": "当前目录有 scores.txt，每行一个 0–100 的整数，至少一个。计算人数、最低分、最高分和平均分（两位小数），向标准输出打印 `count=N` 与 `avg=...`，并写 summary.txt：三行 `min=...`、`max=...`、`avg=...`。",
      "input_spec": "从 scores.txt 读取，无标准输入。",
      "output_spec": "标准输出两行；同时生成 summary.txt。",
      "constraints": [
        "文件可能没有末尾换行。",
        "必须检查 fopen、读取和写入错误。",
        "平均值保留两位小数。"
      ],
      "examples": [
        {
          "input": "",
          "files": {
            "scores.txt": "90\n80\n70\n"
          },
          "output": "count=3\navg=80.00\n"
        }
      ],
      "estimated_minutes": 35,
      "level_name": "进阶挑战"
    },
    {
      "id": "CG-C19-05",
      "legacy_ids": [
        "ch15-q04",
        "ch16-q04"
      ],
      "chapter": "C19",
      "chapter_name": "文件、模块与数据持久化综合",
      "title": "多文件记录存储与回读",
      "type": "coding",
      "difficulty": "L5",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "多文件",
        "头文件保护",
        "文本持久化",
        "错误处理",
        "结构体"
      ],
      "prerequisites": [],
      "stem": "完成 store.h、store.c、main.c 三个文件。记录为 `id name score`。实现：`int save_records(const char *path,const Student *a,int n)` 与 `int load_records(const char *path,Student *a,int cap)`。main 读取 n 条记录，保存到 records.txt，清零内存后回读并输出 `id name score`。",
      "input_spec": "第一行 n（0≤n≤1000），随后 n 行记录；name 不含空白。",
      "output_spec": "输出回读的记录，每行 `id name score`，分数一位小数。",
      "constraints": [
        "必须拆成三个文件并使用 include guard。",
        "保存和读取都必须检查文件与格式。",
        "n=0 时创建空文件，不输出记录。"
      ],
      "examples": [
        {
          "input": "2\n1 Tom 88.5\n2 Amy 92.0\n",
          "output": "1 Tom 88.5\n2 Amy 92.0\n"
        }
      ],
      "estimated_minutes": 50,
      "level_name": "高阶综合"
    },
    {
      "id": "CG-C20-01",
      "legacy_ids": [
        "ch19-q06"
      ],
      "chapter": "C20",
      "chapter_name": "跨章节综合设计与评测",
      "title": "学生成绩系统的数据模型与边界设计",
      "type": "short_answer",
      "difficulty": "L5",
      "dimensions": [
        "concept",
        "algorithm",
        "robustness"
      ],
      "knowledge": [
        "需求分析",
        "数据模型",
        "所有权",
        "错误处理",
        "测试设计"
      ],
      "prerequisites": [],
      "stem": "请为一个小型学生成绩管理程序设计数据结构与接口。需求：学生 id 唯一；name 最长 30；score 为 0–100；支持添加、按 id 删除、更新分数、按分数降序/同分按 id 升序输出、按 id 查找、保存与加载。请说明：①结构体与容器选择；②每个操作的时间复杂度；③动态内存所有权；④文件错误与非法输入如何处理；⑤至少 6 个测试场景。无需编写完整代码。",
      "input_spec": null,
      "output_spec": null,
      "constraints": [],
      "examples": [],
      "estimated_minutes": 50,
      "level_name": "高阶综合"
    },
    {
      "id": "CG-C20-02",
      "legacy_ids": [],
      "chapter": "C20",
      "chapter_name": "跨章节综合设计与评测",
      "title": "递归与数组的跨章节追踪",
      "type": "output_prediction",
      "difficulty": "L3",
      "dimensions": [
        "tracing"
      ],
      "knowledge": [
        "递归",
        "数组",
        "返回顺序"
      ],
      "prerequisites": [],
      "stem": "阅读程序，写出标准输出。",
      "input_spec": null,
      "output_spec": "给出程序运行后的完整标准输出；除行末换行外，空格与大小写需一致。",
      "constraints": [],
      "examples": [],
      "code_block": "#include <stdio.h>\nint g(const int *a, int n) {\n    if (n == 0) return 0;\n    int left = g(a, n - 1);\n    return left * 2 + a[n - 1];\n}\nint main(void) {\n    int a[] = {1, 2, 3};\n    printf(\"%d\\n\", g(a, 3));\n    return 0;\n}",
      "estimated_minutes": 20,
      "level_name": "综合应用"
    },
    {
      "id": "CG-C20-03",
      "legacy_ids": [
        "ch19-q06"
      ],
      "chapter": "C20",
      "chapter_name": "跨章节综合设计与评测",
      "title": "修复按 id 删除学生后的数组搬移",
      "type": "code_repair",
      "difficulty": "L4",
      "dimensions": [
        "repair",
        "robustness"
      ],
      "knowledge": [
        "结构体数组",
        "删除",
        "元素搬移",
        "边界"
      ],
      "prerequisites": [],
      "stem": "remove_student 应在结构体数组中删除指定 id，保留其他记录原顺序，并让计数减一。当前版本只把后一个元素前移一次，删除中间元素时会留下重复记录。修复函数。输出 deleted/not found，再输出剩余人数和记录。",
      "input_spec": "按题目说明从标准输入读取。",
      "output_spec": "仅输出题目要求的最终结果。",
      "constraints": [
        "使用 C11；不得修改输入输出格式。"
      ],
      "examples": [],
      "code_block": "#include <stdio.h>\ntypedef struct { int id; double score; } Student;\nint remove_student(Student a[], int *n, int id) {\n    for (int i = 0; i < *n; ++i) {\n        if (a[i].id == id) {\n            a[i] = a[i + 1];\n            --*n;\n            return 1;\n        }\n    }\n    return 0;\n}\nint main(void) {\n    int n, id; scanf(\"%d%d\", &n, &id);\n    Student a[100];\n    for (int i = 0; i < n; ++i) scanf(\"%d%lf\", &a[i].id, &a[i].score);\n    puts(remove_student(a, &n, id) ? \"deleted\" : \"not found\");\n    printf(\"count=%d\\n\", n);\n    for (int i = 0; i < n; ++i) printf(\"%d %.1f\\n\", a[i].id, a[i].score);\n    return 0;\n}",
      "estimated_minutes": 35,
      "level_name": "进阶挑战"
    },
    {
      "id": "CG-C20-04",
      "legacy_ids": [
        "ch19-q06"
      ],
      "chapter": "C20",
      "chapter_name": "跨章节综合设计与评测",
      "title": "成绩记录命令处理器",
      "type": "coding",
      "difficulty": "L5",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "动态数组",
        "结构体",
        "qsort",
        "命令解析",
        "错误处理",
        "内存管理"
      ],
      "prerequisites": [],
      "stem": "维护一组唯一 id 的学生记录。依次处理 q 条命令：`add id name score`、`del id`、`update id score`、`best`、`count`、`list`。add 成功输出 added，重复 id 输出 exists；del 成功输出 deleted，否则 not found；update 成功输出 updated，否则 not found；score 不在 0–100 或格式非法输出 invalid。best 输出分数最高者（同分 id 小者优先），空集合输出 empty；count 输出 `count=N`；list 按分数降序、id 升序输出 `<id> <name> <score>`。",
      "input_spec": "第一行 q（1≤q≤10000），随后 q 行命令。name 不含空白，长度 1–30。",
      "output_spec": "按命令输出结果；list 每条记录一行，分数保留一位小数。",
      "constraints": [
        "id 为 32 位正整数且唯一。",
        "必须动态扩容或预先分配足够空间。",
        "所有测试结束后释放动态内存。",
        "排序规则必须形成全序。"
      ],
      "examples": [
        {
          "input": "6\nadd 1 A 90\nadd 2 B 88.5\nadd 1 C 70\nbest\ncount\nlist\n",
          "output": "added\nadded\nexists\nbest=1 A 90.0\ncount=2\n1 A 90.0\n2 B 88.5\n"
        }
      ],
      "estimated_minutes": 50,
      "level_name": "高阶综合"
    },
    {
      "id": "CG-C20-05",
      "legacy_ids": [],
      "chapter": "C20",
      "chapter_name": "跨章节综合设计与评测",
      "title": "词频统计与双关键字排序",
      "type": "coding",
      "difficulty": "L5",
      "dimensions": [
        "implementation",
        "algorithm"
      ],
      "knowledge": [
        "字符串数组",
        "排序",
        "词频",
        "比较函数",
        "内存管理"
      ],
      "prerequisites": [],
      "stem": "读入 n 个仅含小写字母的单词和整数 k（1≤k≤n），统计每个不同单词的出现次数，输出词频最高的 k 项。排序规则：次数从高到低；次数相同时按字典序从小到大。",
      "input_spec": "第一行 n k（1≤n≤5000）；第二行 n 个用空白分隔的单词，每个长度 1–20。",
      "output_spec": "输出最多 k 行，每行 `word count`。若不同单词少于 k，输出全部。",
      "constraints": [
        "必须处理大量重复单词。",
        "建议先按字典序排序再统计相邻频次，整体 O(n log n)。",
        "输出顺序必须确定。"
      ],
      "examples": [
        {
          "input": "7 3\na b a c b a d\n",
          "output": "a 3\nb 2\nc 1\n"
        }
      ],
      "estimated_minutes": 50,
      "level_name": "高阶综合"
    }
  ],
  "demoReviews": {
    "CG-C01-02": {
      "kind": "text",
      "content": "3 4\n",
      "explanation": "a++ 先取得旧值 3，再把 a 增加到 4；第二个 printf 输出 4。"
    },
    "CG-C03-03": {
      "kind": "code",
      "content": "#include <stdio.h>\n\nint is_leap(int y) {\n    return (y % 4 == 0 && y % 100 != 0) || y % 400 == 0;\n}\n\nint main(void) {\n    int y;\n    if (scanf(\"%d\", &y) != 1) return 1;\n    puts(is_leap(y) ? \"leap\" : \"common\");\n    return 0;\n}",
      "explanation": "原条件把几乎所有年份都判为闰年；必须保留 `(4 的倍数 && 非 100 的倍数) || 400 的倍数` 的括号结构。"
    },
    "CG-C04-04": {
      "kind": "code",
      "content": "#include <stdio.h>\n#include <math.h>\n\nint main(void) {\n    long long n;\n    if (scanf(\"%lld\", &n) != 1) return 1;\n    if (n <= 1) { puts(\"not prime\"); return 0; }\n    int prime = 1;\n    for (long long d = 2; d * d <= n; ++d) {\n        if (n % d == 0) { prime = 0; break; }\n    }\n    puts(prime ? \"prime\" : \"not prime\");\n    return 0;\n}",
      "explanation": "先用 n<=1 排除边界，再只试除到 d*d<=n；用 long long 避免 d*d 溢出。"
    },
    "CG-C09-03": {
      "kind": "code",
      "content": "#include <stdio.h>\n\nvoid clear(int **pp) {\n    if (pp) *pp = NULL;\n}\n\nint main(void) {\n    int x = 7;\n    int *p = &x;\n    clear(&p);\n    puts(p == NULL ? \"null\" : \"not null\");\n    return 0;\n}",
      "explanation": "要修改类型为 int* 的指针变量，必须传入 int**；函数内写 *pp=NULL。"
    },
    "CG-C12-04": {
      "kind": "code",
      "content": "#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n    char msg[61];\n    if (!fgets(msg, sizeof msg, stdin)) return 1;\n    msg[strcspn(msg, \"\\r\\n\")] = '\\0';\n    int n = 0;\n    FILE *fp = fopen(\"log.txt\", \"r\");\n    if (fp) {\n        char line[256];\n        while (fgets(line, sizeof line, fp)) ++n;\n        fclose(fp);\n    }\n    fp = fopen(\"log.txt\", \"a\");\n    if (!fp) { puts(\"file error\"); return 1; }\n    if (fprintf(fp, \"[%d] %s\\n\", n + 1, msg) < 0) { fclose(fp); puts(\"file error\"); return 1; }\n    if (fclose(fp) != 0) { puts(\"file error\"); return 1; }\n    fp = fopen(\"log.txt\", \"r\");\n    if (!fp) { puts(\"file error\"); return 1; }\n    char line[256];\n    while (fgets(line, sizeof line, fp)) fputs(line, stdout);\n    fclose(fp);\n    return 0;\n}",
      "explanation": "先用只读模式统计已有行数，再用追加模式写一行；最后重新打开输出完整文件。"
    },
    "CG-C16-05": {
      "kind": "text",
      "content": "建议测试包括：n=1 且 p=0/100 返回唯一元素；p=0 和 p=100；全相同值；重复值；空数组或 n=0 返回错误码；p<0 或 p>100 返回错误码；大 n 检查乘除与下标边界。应先统一非法输入的返回约定，例如成功返回 0、失败返回 -1 并通过 out 参数给结果。",
      "explanation": "建议测试包括：n=1 且 p=0/100 返回唯一元素；p=0 和 p=100；全相同值；重复值；空数组或 n=0 返回错误码；p<0 或 p>100 返回错误码；大 n 检查乘除与下标边界。应先统一非法输入的返回约定，例如成功返回 0、失败返回 -1 并通过 out 参数给结果。"
    }
  }
};
