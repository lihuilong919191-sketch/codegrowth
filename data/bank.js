/* Generated from CodeGrowth C-language assessment bank plus the complete chapter programming bank. */
window.CODEGROWTH_BANK = {
  "meta": {
    "schemaVersion": "2.0",
    "title": "CodeGrowth C 语言初学者多源能力测评题库",
    "standard": "C11",
    "compilerReference": "x86_64-w64-mingw32-gcc 16.2.0；平台差异题均以题目约束或静态断言消除歧义",
    "sourceFile": "CodeGrowth_C语言能力测评题库_v2.0.json；C语言分章节完整编程题库.md",
    "sourceItems": 437,
    "itemCount": 320,
    "chapterCount": 40,
    "difficulty": {
      "L1": 11,
      "L2": 28,
      "L3": 32,
      "L4": 20,
      "L5": 9,
      "练习": 220
    },
    "types": {
      "single_choice": 19,
      "output_prediction": 19,
      "code_repair": 20,
      "coding": 259,
      "short_answer": 3
    },
    "dimensionCounts": {
      "concept": 75,
      "tracing": 63,
      "repair": 32,
      "robustness": 167,
      "implementation": 236,
      "algorithm": 42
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
    },
    "supplementalChapterBankCount": 220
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
    },
    {
      "id": "M01",
      "name": "程序结构、编译与基础 I/O",
      "count": 11,
      "difficulty": {
        "练习": 11
      },
      "item_ids": [
        "CG-M01-01",
        "CG-M01-02",
        "CG-M01-03",
        "CG-M01-04",
        "CG-M01-05",
        "CG-M01-06",
        "CG-M01-07",
        "CG-M01-08",
        "CG-M01-09",
        "CG-M01-10",
        "CG-M01-11"
      ]
    },
    {
      "id": "M02",
      "name": "数据类型、变量与常量",
      "count": 11,
      "difficulty": {
        "练习": 11
      },
      "item_ids": [
        "CG-M02-01",
        "CG-M02-02",
        "CG-M02-03",
        "CG-M02-04",
        "CG-M02-05",
        "CG-M02-06",
        "CG-M02-07",
        "CG-M02-08",
        "CG-M02-09",
        "CG-M02-10",
        "CG-M02-11"
      ]
    },
    {
      "id": "M03",
      "name": "输入与输出",
      "count": 11,
      "difficulty": {
        "练习": 11
      },
      "item_ids": [
        "CG-M03-01",
        "CG-M03-02",
        "CG-M03-03",
        "CG-M03-04",
        "CG-M03-05",
        "CG-M03-06",
        "CG-M03-07",
        "CG-M03-08",
        "CG-M03-09",
        "CG-M03-10",
        "CG-M03-11"
      ]
    },
    {
      "id": "M04",
      "name": "运算符与表达式",
      "count": 11,
      "difficulty": {
        "练习": 11
      },
      "item_ids": [
        "CG-M04-01",
        "CG-M04-02",
        "CG-M04-03",
        "CG-M04-04",
        "CG-M04-05",
        "CG-M04-06",
        "CG-M04-07",
        "CG-M04-08",
        "CG-M04-09",
        "CG-M04-10",
        "CG-M04-11"
      ]
    },
    {
      "id": "M05",
      "name": "分支结构",
      "count": 11,
      "difficulty": {
        "练习": 11
      },
      "item_ids": [
        "CG-M05-01",
        "CG-M05-02",
        "CG-M05-03",
        "CG-M05-04",
        "CG-M05-05",
        "CG-M05-06",
        "CG-M05-07",
        "CG-M05-08",
        "CG-M05-09",
        "CG-M05-10",
        "CG-M05-11"
      ]
    },
    {
      "id": "M06",
      "name": "循环结构",
      "count": 11,
      "difficulty": {
        "练习": 11
      },
      "item_ids": [
        "CG-M06-01",
        "CG-M06-02",
        "CG-M06-03",
        "CG-M06-04",
        "CG-M06-05",
        "CG-M06-06",
        "CG-M06-07",
        "CG-M06-08",
        "CG-M06-09",
        "CG-M06-10",
        "CG-M06-11"
      ]
    },
    {
      "id": "M07",
      "name": "嵌套循环",
      "count": 11,
      "difficulty": {
        "练习": 11
      },
      "item_ids": [
        "CG-M07-01",
        "CG-M07-02",
        "CG-M07-03",
        "CG-M07-04",
        "CG-M07-05",
        "CG-M07-06",
        "CG-M07-07",
        "CG-M07-08",
        "CG-M07-09",
        "CG-M07-10",
        "CG-M07-11"
      ]
    },
    {
      "id": "M08",
      "name": "函数与递归",
      "count": 11,
      "difficulty": {
        "练习": 11
      },
      "item_ids": [
        "CG-M08-01",
        "CG-M08-02",
        "CG-M08-03",
        "CG-M08-04",
        "CG-M08-05",
        "CG-M08-06",
        "CG-M08-07",
        "CG-M08-08",
        "CG-M08-09",
        "CG-M08-10",
        "CG-M08-11"
      ]
    },
    {
      "id": "M09",
      "name": "数组（一维/二维）",
      "count": 11,
      "difficulty": {
        "练习": 11
      },
      "item_ids": [
        "CG-M09-01",
        "CG-M09-02",
        "CG-M09-03",
        "CG-M09-04",
        "CG-M09-05",
        "CG-M09-06",
        "CG-M09-07",
        "CG-M09-08",
        "CG-M09-09",
        "CG-M09-10",
        "CG-M09-11"
      ]
    },
    {
      "id": "M10",
      "name": "字符数组与字符串",
      "count": 11,
      "difficulty": {
        "练习": 11
      },
      "item_ids": [
        "CG-M10-01",
        "CG-M10-02",
        "CG-M10-03",
        "CG-M10-04",
        "CG-M10-05",
        "CG-M10-06",
        "CG-M10-07",
        "CG-M10-08",
        "CG-M10-09",
        "CG-M10-10",
        "CG-M10-11"
      ]
    },
    {
      "id": "M11",
      "name": "指针",
      "count": 11,
      "difficulty": {
        "练习": 11
      },
      "item_ids": [
        "CG-M11-01",
        "CG-M11-02",
        "CG-M11-03",
        "CG-M11-04",
        "CG-M11-05",
        "CG-M11-06",
        "CG-M11-07",
        "CG-M11-08",
        "CG-M11-09",
        "CG-M11-10",
        "CG-M11-11"
      ]
    },
    {
      "id": "M12",
      "name": "位运算",
      "count": 11,
      "difficulty": {
        "练习": 11
      },
      "item_ids": [
        "CG-M12-01",
        "CG-M12-02",
        "CG-M12-03",
        "CG-M12-04",
        "CG-M12-05",
        "CG-M12-06",
        "CG-M12-07",
        "CG-M12-08",
        "CG-M12-09",
        "CG-M12-10",
        "CG-M12-11"
      ]
    },
    {
      "id": "M13",
      "name": "结构体、共用体与枚举",
      "count": 11,
      "difficulty": {
        "练习": 11
      },
      "item_ids": [
        "CG-M13-01",
        "CG-M13-02",
        "CG-M13-03",
        "CG-M13-04",
        "CG-M13-05",
        "CG-M13-06",
        "CG-M13-07",
        "CG-M13-08",
        "CG-M13-09",
        "CG-M13-10",
        "CG-M13-11"
      ]
    },
    {
      "id": "M14",
      "name": "动态内存与链表",
      "count": 11,
      "difficulty": {
        "练习": 11
      },
      "item_ids": [
        "CG-M14-01",
        "CG-M14-02",
        "CG-M14-03",
        "CG-M14-04",
        "CG-M14-05",
        "CG-M14-06",
        "CG-M14-07",
        "CG-M14-08",
        "CG-M14-09",
        "CG-M14-10",
        "CG-M14-11"
      ]
    },
    {
      "id": "M15",
      "name": "文件操作",
      "count": 11,
      "difficulty": {
        "练习": 11
      },
      "item_ids": [
        "CG-M15-01",
        "CG-M15-02",
        "CG-M15-03",
        "CG-M15-04",
        "CG-M15-05",
        "CG-M15-06",
        "CG-M15-07",
        "CG-M15-08",
        "CG-M15-09",
        "CG-M15-10",
        "CG-M15-11"
      ]
    },
    {
      "id": "M16",
      "name": "预处理指令与宏",
      "count": 11,
      "difficulty": {
        "练习": 11
      },
      "item_ids": [
        "CG-M16-01",
        "CG-M16-02",
        "CG-M16-03",
        "CG-M16-04",
        "CG-M16-05",
        "CG-M16-06",
        "CG-M16-07",
        "CG-M16-08",
        "CG-M16-09",
        "CG-M16-10",
        "CG-M16-11"
      ]
    },
    {
      "id": "M17",
      "name": "算法：排序、查找与复杂度",
      "count": 11,
      "difficulty": {
        "练习": 11
      },
      "item_ids": [
        "CG-M17-01",
        "CG-M17-02",
        "CG-M17-03",
        "CG-M17-04",
        "CG-M17-05",
        "CG-M17-06",
        "CG-M17-07",
        "CG-M17-08",
        "CG-M17-09",
        "CG-M17-10",
        "CG-M17-11"
      ]
    },
    {
      "id": "M18",
      "name": "调试、未定义行为与常见陷阱",
      "count": 11,
      "difficulty": {
        "练习": 11
      },
      "item_ids": [
        "CG-M18-01",
        "CG-M18-02",
        "CG-M18-03",
        "CG-M18-04",
        "CG-M18-05",
        "CG-M18-06",
        "CG-M18-07",
        "CG-M18-08",
        "CG-M18-09",
        "CG-M18-10",
        "CG-M18-11"
      ]
    },
    {
      "id": "M19",
      "name": "综合项目：学生成绩管理系统",
      "count": 11,
      "difficulty": {
        "练习": 11
      },
      "item_ids": [
        "CG-M19-01",
        "CG-M19-02",
        "CG-M19-03",
        "CG-M19-04",
        "CG-M19-05",
        "CG-M19-06",
        "CG-M19-07",
        "CG-M19-08",
        "CG-M19-09",
        "CG-M19-10",
        "CG-M19-11"
      ]
    },
    {
      "id": "M20",
      "name": "综合复习编程题",
      "count": 11,
      "difficulty": {
        "练习": 11
      },
      "item_ids": [
        "CG-M20-01",
        "CG-M20-02",
        "CG-M20-03",
        "CG-M20-04",
        "CG-M20-05",
        "CG-M20-06",
        "CG-M20-07",
        "CG-M20-08",
        "CG-M20-09",
        "CG-M20-10",
        "CG-M20-11"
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
    },
    {
      "id": "CG-M01-01",
      "legacy_ids": [
        "MD-1-01"
      ],
      "chapter": "M01",
      "chapter_name": "程序结构、编译与基础 I/O",
      "title": "编译并运行 Hello",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "concept",
        "implementation"
      ],
      "knowledge": [
        "main 与程序结构",
        "预处理指令",
        "编译链接运行",
        "printf/scanf 基础",
        "标准流与重定向",
        "命令行参数"
      ],
      "prerequisites": [],
      "stem": "编写程序，在屏幕上输出一行 Hello, C! 并换行。保存为 hello.c，用 gcc -std=c11 -Wall -Wextra hello.c -o hello 编译并运行，终端只出现这一行。",
      "input_spec": "无",
      "output_spec": "Hello, C!",
      "constraints": [
        "只用 printf；程序正常返回 0；编译无警告。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "1-01"
    },
    {
      "id": "CG-M01-02",
      "legacy_ids": [
        "MD-1-02"
      ],
      "chapter": "M01",
      "chapter_name": "程序结构、编译与基础 I/O",
      "title": "读入名字并问候",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "concept",
        "implementation"
      ],
      "knowledge": [
        "main 与程序结构",
        "预处理指令",
        "编译链接运行",
        "printf/scanf 基础",
        "标准流与重定向",
        "命令行参数"
      ],
      "prerequisites": [],
      "stem": "读入一个不含空格的名字（最长 31 个字符），输出 Hello, 名字!。",
      "input_spec": "一行，如 Tom",
      "output_spec": "Hello, Tom!",
      "constraints": [
        "用 fgets 读入；必须去掉行尾换行符；名字恰好 31 个字符时也不能越界。"
      ],
      "examples": [
        {
          "input": "Tom",
          "output": "Hello, Tom!"
        }
      ],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "1-02"
    },
    {
      "id": "CG-M01-03",
      "legacy_ids": [
        "MD-1-03"
      ],
      "chapter": "M01",
      "chapter_name": "程序结构、编译与基础 I/O",
      "title": "用退出码汇报结果",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "concept",
        "implementation"
      ],
      "knowledge": [
        "main 与程序结构",
        "预处理指令",
        "编译链接运行",
        "printf/scanf 基础",
        "标准流与重定向",
        "命令行参数"
      ],
      "prerequisites": [],
      "stem": "程序不做任何输出，直接以退出码 3 结束。运行后用 echo $? 验证。",
      "input_spec": "无",
      "output_spec": "无",
      "constraints": [
        "return 3; 或 exit(3)；在 shell 中实测退出码为 3。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "1-03"
    },
    {
      "id": "CG-M01-04",
      "legacy_ids": [
        "MD-1-04"
      ],
      "chapter": "M01",
      "chapter_name": "程序结构、编译与基础 I/O",
      "title": "转义字符与三行输出",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "concept",
        "implementation"
      ],
      "knowledge": [
        "main 与程序结构",
        "预处理指令",
        "编译链接运行",
        "printf/scanf 基础",
        "标准流与重定向",
        "命令行参数"
      ],
      "prerequisites": [],
      "stem": "用三条 printf 分别输出三行，每行内容由你安排，但必须分别演示 \\n、\\t、\\\\、\\\" 四个转义序列。",
      "input_spec": "无",
      "output_spec": "三行，其中一行含制表符对齐，一行含反斜杠与双引号",
      "constraints": [
        "不能使用 puts；输出中真正出现的字符与转义写法要能对应上。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "1-04"
    },
    {
      "id": "CG-M01-05",
      "legacy_ids": [
        "MD-1-05"
      ],
      "chapter": "M01",
      "chapter_name": "程序结构、编译与基础 I/O",
      "title": "补全缺失主函数的程序",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "concept",
        "implementation"
      ],
      "knowledge": [
        "main 与程序结构",
        "预处理指令",
        "编译链接运行",
        "printf/scanf 基础",
        "标准流与重定向",
        "命令行参数"
      ],
      "prerequisites": [],
      "stem": "下面的代码缺少外层函数，gcc 报 expected identifier or '(' before 'printf'。请补成可编译运行的完整程序，功能不变：若 x > 0 打印 positive，否则打印 non-positive。",
      "input_spec": "无",
      "output_spec": "positive",
      "constraints": [
        "保留变量 x；说明原报错为什么指向 printf 这一行。"
      ],
      "examples": [],
      "code_block": "#include <stdio.h>\nint x = 5;\nprintf(\"%s\\n\", x > 0 ? \"positive\" : \"non-positive\");",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "1-05"
    },
    {
      "id": "CG-M01-06",
      "legacy_ids": [
        "MD-1-06"
      ],
      "chapter": "M01",
      "chapter_name": "程序结构、编译与基础 I/O",
      "title": "命令行参数清单",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "concept",
        "implementation"
      ],
      "knowledge": [
        "main 与程序结构",
        "预处理指令",
        "编译链接运行",
        "printf/scanf 基础",
        "标准流与重定向",
        "命令行参数"
      ],
      "prerequisites": [],
      "stem": "写程序输出参数个数 argc，再逐行输出每个 argv[i] 及其长度。用 ./args alpha beta 运行。",
      "input_spec": "命令行参数",
      "output_spec": "第一行 argc=3，随后三行 argv[0]=./args (len=6) 之类",
      "constraints": [
        "用 argv 遍历；argc 为 1 时也要正常输出；不得假设参数个数。"
      ],
      "examples": [
        {
          "input": "./args alpha beta",
          "output": "argc=3、三个参数各一行"
        }
      ],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "1-06"
    },
    {
      "id": "CG-M01-07",
      "legacy_ids": [
        "MD-1-07"
      ],
      "chapter": "M01",
      "chapter_name": "程序结构、编译与基础 I/O",
      "title": "三文件拆分与头文件",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "concept",
        "implementation"
      ],
      "knowledge": [
        "main 与程序结构",
        "预处理指令",
        "编译链接运行",
        "printf/scanf 基础",
        "标准流与重定向",
        "命令行参数"
      ],
      "prerequisites": [],
      "stem": "把「两数相加」拆成三个文件：util.h 声明 int add(int, int);，util.c 实现，main.c 调用并输出 add(3, 5)。用一条命令编译链接。",
      "input_spec": "无",
      "output_spec": "8",
      "constraints": [
        "util.h 必须写头文件卫士；编译命令为 gcc -std=c11 -Wall -Wextra main.c util.c -o app；解释为什么不写卫士会在重复包含时出错。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "1-07"
    },
    {
      "id": "CG-M01-08",
      "legacy_ids": [
        "MD-1-08"
      ],
      "chapter": "M01",
      "chapter_name": "程序结构、编译与基础 I/O",
      "title": "printf 的返回值",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "concept",
        "implementation"
      ],
      "knowledge": [
        "main 与程序结构",
        "预处理指令",
        "编译链接运行",
        "printf/scanf 基础",
        "标准流与重定向",
        "命令行参数"
      ],
      "prerequisites": [],
      "stem": "先输出 hello 加换行，再用 int n = printf(...) 接住返回值，把 n 单独输出一行；最后用 fprintf(stderr, ...) 输出一句提示。",
      "input_spec": "无",
      "output_spec": "第一行 hello，第二行 6，stderr 一行提示",
      "constraints": [
        "n 是实际写出的字符数（含换行）；用 2>/dev/null 重跑一次，确认提示消失而前两行仍在。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "1-08"
    },
    {
      "id": "CG-M01-09",
      "legacy_ids": [
        "MD-1-09"
      ],
      "chapter": "M01",
      "chapter_name": "程序结构、编译与基础 I/O",
      "title": "标准输入重定向",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "concept",
        "implementation"
      ],
      "knowledge": [
        "main 与程序结构",
        "预处理指令",
        "编译链接运行",
        "printf/scanf 基础",
        "标准流与重定向",
        "命令行参数"
      ],
      "prerequisites": [],
      "stem": "从标准输入读若干个整数直到文件结束，输出整数个数与总和。用 ./sum < nums.txt 运行。",
      "input_spec": "若干整数，空白分隔",
      "output_spec": "两行，count=N、sum=S",
      "constraints": [
        "用 while (scanf(\"%d\", &x) == 1)；不得用数组；输入为空时输出 count=0、sum=0。"
      ],
      "examples": [
        {
          "input": "1 2 3",
          "output": "count=3、sum=6"
        }
      ],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "1-09"
    },
    {
      "id": "CG-M01-10",
      "legacy_ids": [
        "MD-1-10"
      ],
      "chapter": "M01",
      "chapter_name": "程序结构、编译与基础 I/O",
      "title": "参数错误走 stderr",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "concept",
        "implementation"
      ],
      "knowledge": [
        "main 与程序结构",
        "预处理指令",
        "编译链接运行",
        "printf/scanf 基础",
        "标准流与重定向",
        "命令行参数"
      ],
      "prerequisites": [],
      "stem": "程序要求且只接受一个整数参数。参数个数不对时，向 stderr 打印 usage: <程序名> <number> 并返回 1；参数正确时把它平方后输出到 stdout 并返回 0。",
      "input_spec": "命令行参数",
      "output_spec": "正确时一行平方值；错误时 stderr 一行用法提示",
      "constraints": [
        "提示里必须带 argv[0]；用 echo $? 分别验证两种退出码。"
      ],
      "examples": [
        {
          "input": "./sq 7",
          "output": "49；./sq → 退出码 1，提示行"
        }
      ],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "1-10"
    },
    {
      "id": "CG-M01-11",
      "legacy_ids": [
        "MD-1-11"
      ],
      "chapter": "M01",
      "chapter_name": "程序结构、编译与基础 I/O",
      "title": "修正三处语法错误",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "concept",
        "implementation"
      ],
      "knowledge": [
        "main 与程序结构",
        "预处理指令",
        "编译链接运行",
        "printf/scanf 基础",
        "标准流与重定向",
        "命令行参数"
      ],
      "prerequisites": [],
      "stem": "下面的程序有三处独立的语法错误，gcc 修完一处才会报下一处。请先修到能通过 -Wall -Wextra -Werror，再说明每处错误分别是什么。",
      "input_spec": "无",
      "output_spec": "3",
      "constraints": [
        "只改必要的地方；逐个写出三处错误（第一个 int a = 1 缺分号、printf 两个实参之间缺逗号、main 缺右花括号），并说明为什么编译器一次只报第一处。"
      ],
      "examples": [],
      "code_block": "#include <stdio.h>\nint main(void)\n{\n    int a = 1\n    int b = 2;\n    printf(\"%d\\n\" a + b);",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "1-11"
    },
    {
      "id": "CG-M02-01",
      "legacy_ids": [
        "MD-2-01"
      ],
      "chapter": "M02",
      "chapter_name": "数据类型、变量与常量",
      "title": "四种整型的值与字节数",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "concept",
        "implementation"
      ],
      "knowledge": [
        "整型家族与取值范围",
        "浮点类型",
        "char 与 ASCII",
        "sizeof",
        "const 与 #define",
        "整数提升与类型转换"
      ],
      "prerequisites": [],
      "stem": "定义 short、int、long、long long 四个变量，值依次为 10、100、1000、10000，每行输出值和 sizeof。",
      "input_spec": "无",
      "output_spec": "short=10 size=2 这样四行（字节数按本机实际结果）",
      "constraints": [
        "sizeof 用 %zu；不得硬编码字节数；说明为什么不同平台可能不同。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "2-01"
    },
    {
      "id": "CG-M02-02",
      "legacy_ids": [
        "MD-2-02"
      ],
      "chapter": "M02",
      "chapter_name": "数据类型、变量与常量",
      "title": "unsigned short 的回绕",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "concept",
        "implementation"
      ],
      "knowledge": [
        "整型家族与取值范围",
        "浮点类型",
        "char 与 ASCII",
        "sizeof",
        "const 与 #define",
        "整数提升与类型转换"
      ],
      "prerequisites": [],
      "stem": "用 unsigned short 保存 65535 并输出，再自增一次输出。",
      "input_spec": "无",
      "output_spec": "65535 与 0",
      "constraints": [
        "用 %u 打印；解释回绕是标准规定的模运算，不是「溢出错误」。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "2-02"
    },
    {
      "id": "CG-M02-03",
      "legacy_ids": [
        "MD-2-03"
      ],
      "chapter": "M02",
      "chapter_name": "数据类型、变量与常量",
      "title": "有符号上界与无符号上界",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "concept",
        "implementation"
      ],
      "knowledge": [
        "整型家族与取值范围",
        "浮点类型",
        "char 与 ASCII",
        "sizeof",
        "const 与 #define",
        "整数提升与类型转换"
      ],
      "prerequisites": [],
      "stem": "把 INT_MAX 赋给 int 输出后加 1 再输出；把同一数值赋给 unsigned int 加 1 再输出。",
      "input_spec": "无",
      "output_spec": "2147483647、随后一行结果、2147483648",
      "constraints": [
        "包含 <limits.h>；明确说明有符号那一步是未定义行为，不能把某次运行结果当规律。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "2-03"
    },
    {
      "id": "CG-M02-04",
      "legacy_ids": [
        "MD-2-04"
      ],
      "chapter": "M02",
      "chapter_name": "数据类型、变量与常量",
      "title": "超出 char 范围的赋值",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "concept",
        "implementation"
      ],
      "knowledge": [
        "整型家族与取值范围",
        "浮点类型",
        "char 与 ASCII",
        "sizeof",
        "const 与 #define",
        "整数提升与类型转换"
      ],
      "prerequisites": [],
      "stem": "声明 char c = 200;，分别用 %d、%u、(unsigned char)c 输出。",
      "input_spec": "无",
      "output_spec": "三个不同的数值",
      "constraints": [
        "解释 %u 读到的是整型提升后的值；说明 200 存进 char 属实现定义，不能写进可移植结论。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "2-04"
    },
    {
      "id": "CG-M02-05",
      "legacy_ids": [
        "MD-2-05"
      ],
      "chapter": "M02",
      "chapter_name": "数据类型、变量与常量",
      "title": "三种浮点的精度",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "concept",
        "implementation"
      ],
      "knowledge": [
        "整型家族与取值范围",
        "浮点类型",
        "char 与 ASCII",
        "sizeof",
        "const 与 #define",
        "整数提升与类型转换"
      ],
      "prerequisites": [],
      "stem": "定义 float a = 3.14F;、double b = 1.78;、long double c = 3.15926535L;，输出三者的 sizeof，再用 %.10f、%.20Lf 观察末尾数字。",
      "input_spec": "无",
      "output_spec": "三行，每行含类型名、字节数、高精度值",
      "constraints": [
        "long double 用 %Lf；指出哪些末尾数字是二进制无法精确表示造成的。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "2-05"
    },
    {
      "id": "CG-M02-06",
      "legacy_ids": [
        "MD-2-06"
      ],
      "chapter": "M02",
      "chapter_name": "数据类型、变量与常量",
      "title": "sizeof 的各种写法",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "concept",
        "implementation"
      ],
      "knowledge": [
        "整型家族与取值范围",
        "浮点类型",
        "char 与 ASCII",
        "sizeof",
        "const 与 #define",
        "整数提升与类型转换"
      ],
      "prerequisites": [],
      "stem": "输出 sizeof(3.14)、sizeof(3.14f)、sizeof('a')、sizeof(\"abc\")、sizeof(int) 五个值。",
      "input_spec": "无",
      "output_spec": "五个值",
      "constraints": [
        "说明 'a' 在 C 中是 int 类型、\"abc\" 含结尾 '\\0'；不要用 strlen 混淆。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "2-06"
    },
    {
      "id": "CG-M02-07",
      "legacy_ids": [
        "MD-2-07"
      ],
      "chapter": "M02",
      "chapter_name": "数据类型、变量与常量",
      "title": "const 与 #define 的区别",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "concept",
        "implementation"
      ],
      "knowledge": [
        "整型家族与取值范围",
        "浮点类型",
        "char 与 ASCII",
        "sizeof",
        "const 与 #define",
        "整数提升与类型转换"
      ],
      "prerequisites": [],
      "stem": "用 #define PI 3.14159 与 const double PI2 = 3.14159; 各定义一份，输出两者值与 sizeof，再对 PI2 尝试赋值（注释掉）。",
      "input_spec": "无",
      "output_spec": "两行",
      "constraints": [
        "说明 #define 是文本替换、没有类型、不占存储；const 有类型、受作用域约束；赋值那行编译器报什么错。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "2-07"
    },
    {
      "id": "CG-M02-08",
      "legacy_ids": [
        "MD-2-08"
      ],
      "chapter": "M02",
      "chapter_name": "数据类型、变量与常量",
      "title": "两个 short 相加",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "concept",
        "implementation"
      ],
      "knowledge": [
        "整型家族与取值范围",
        "浮点类型",
        "char 与 ASCII",
        "sizeof",
        "const 与 #define",
        "整数提升与类型转换"
      ],
      "prerequisites": [],
      "stem": "两个 short 相加，结果先直接输出，再强制转回 short 后输出值与 sizeof。",
      "input_spec": "无",
      "output_spec": "30 与 30 2",
      "constraints": [
        "说明运算前发生了整型提升；sizeof(a + b) 是 4 而不是 2，并解释原因。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "2-08"
    },
    {
      "id": "CG-M02-09",
      "legacy_ids": [
        "MD-2-09"
      ],
      "chapter": "M02",
      "chapter_name": "数据类型、变量与常量",
      "title": "整数除法与真实平均值",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "concept",
        "implementation"
      ],
      "knowledge": [
        "整型家族与取值范围",
        "浮点类型",
        "char 与 ASCII",
        "sizeof",
        "const 与 #define",
        "整数提升与类型转换"
      ],
      "prerequisites": [],
      "stem": "读入两个整数，输出它们的真实平均值，保留两位小数。",
      "input_spec": "1 2",
      "output_spec": "1.50",
      "constraints": [
        "必须做显式转换；再写一行注释说明 sum / 2 会得到什么。"
      ],
      "examples": [
        {
          "input": "3 4",
          "output": "3.50"
        }
      ],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "2-09"
    },
    {
      "id": "CG-M02-10",
      "legacy_ids": [
        "MD-2-10"
      ],
      "chapter": "M02",
      "chapter_name": "数据类型、变量与常量",
      "title": "字符常量参与运算",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "concept",
        "implementation"
      ],
      "knowledge": [
        "整型家族与取值范围",
        "浮点类型",
        "char 与 ASCII",
        "sizeof",
        "const 与 #define",
        "整数提升与类型转换"
      ],
      "prerequisites": [],
      "stem": "输出 'a'、'A'、'0' 的整数值，以及 'a' - 'A'、'9' - '0' 的差。",
      "input_spec": "无",
      "output_spec": "五行数值",
      "constraints": [
        "解释大小写换算与数字字符转数值的原理；不得直接写 97、65 之类的硬编码。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "2-10"
    },
    {
      "id": "CG-M02-11",
      "legacy_ids": [
        "MD-2-11"
      ],
      "chapter": "M02",
      "chapter_name": "数据类型、变量与常量",
      "title": "进制字面量互转",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "concept",
        "implementation"
      ],
      "knowledge": [
        "整型家族与取值范围",
        "浮点类型",
        "char 与 ASCII",
        "sizeof",
        "const 与 #define",
        "整数提升与类型转换"
      ],
      "prerequisites": [],
      "stem": "定义 0x1F、037、0b1010、1e3 四个常量，各输出十进制、八进制、十六进制三种形式。",
      "input_spec": "无",
      "output_spec": "四行，每行三个值",
      "constraints": [
        "用 %d、%o、%x；说明 0b 前缀是 GCC 扩展还是 C11 标准，并给出可移植写法。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "2-11"
    },
    {
      "id": "CG-M03-01",
      "legacy_ids": [
        "MD-3-01"
      ],
      "chapter": "M03",
      "chapter_name": "输入与输出",
      "title": "两数求和并检查输入",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "scanf 返回值与格式匹配",
        "fgets 读整行",
        "printf 宽度/精度/对齐",
        "EOF 与控制台结束输入",
        "输入校验",
        "sscanf 解析。"
      ],
      "prerequisites": [],
      "stem": "读入两个整数输出和；scanf 返回值不等于 2 时，向 stderr 报 invalid input 并返回 1。",
      "input_spec": "3 4",
      "output_spec": "7",
      "constraints": [
        "必须检查返回值，不能假设读入成功。"
      ],
      "examples": [
        {
          "input": "3 x",
          "output": "退出码 1，stderr 一行 invalid input"
        }
      ],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "3-01"
    },
    {
      "id": "CG-M03-02",
      "legacy_ids": [
        "MD-3-02"
      ],
      "chapter": "M03",
      "chapter_name": "输入与输出",
      "title": "三列对齐表",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "scanf 返回值与格式匹配",
        "fgets 读整行",
        "printf 宽度/精度/对齐",
        "EOF 与控制台结束输入",
        "输入校验",
        "sscanf 解析。"
      ],
      "prerequisites": [],
      "stem": "输出一个 3 行 3 列的表：第一列学号左对齐宽 6，第二列姓名左对齐宽 8，第三列分数右对齐宽 5、保留 1 位小数。",
      "input_spec": "无（数据写死在程序里）",
      "output_spec": "表头加三行数据，列边缘对齐",
      "constraints": [
        "用 %-6s、%-8s、%5.1f；说明宽度不够时会发生什么。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "3-02"
    },
    {
      "id": "CG-M03-03",
      "legacy_ids": [
        "MD-3-03"
      ],
      "chapter": "M03",
      "chapter_name": "输入与输出",
      "title": "逗号分隔读三个数",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "scanf 返回值与格式匹配",
        "fgets 读整行",
        "printf 宽度/精度/对齐",
        "EOF 与控制台结束输入",
        "输入校验",
        "sscanf 解析。"
      ],
      "prerequisites": [],
      "stem": "用 scanf(\"%d,%d,%d\", ...) 读入三个整数（输入必须带逗号，如 2,3,4），输出三数之和与乘积。",
      "input_spec": "2,3,4",
      "output_spec": "sum=9 prod=24",
      "constraints": [
        "检查返回值是否为 3；解释格式串里的逗号是「必须匹配的字面字符」。"
      ],
      "examples": [
        {
          "input": "2 3 4（空格）",
          "output": "应识别为失败，输出 bad format"
        }
      ],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "3-03"
    },
    {
      "id": "CG-M03-04",
      "legacy_ids": [
        "MD-3-04"
      ],
      "chapter": "M03",
      "chapter_name": "输入与输出",
      "title": "读整行并原样输出",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "scanf 返回值与格式匹配",
        "fgets 读整行",
        "printf 宽度/精度/对齐",
        "EOF 与控制台结束输入",
        "输入校验",
        "sscanf 解析。"
      ],
      "prerequisites": [],
      "stem": "读入一行可含空格的文本（最多 99 字符），去掉行尾换行后原样输出，并在下一行输出字符数。",
      "input_spec": "hello world",
      "output_spec": "hello world 与 11",
      "constraints": [
        "用 fgets；不得用 scanf(\"%s\")；输入恰好占满缓冲区时也要处理。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "3-04"
    },
    {
      "id": "CG-M03-05",
      "legacy_ids": [
        "MD-3-05"
      ],
      "chapter": "M03",
      "chapter_name": "输入与输出",
      "title": "读到 EOF 统计",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "scanf 返回值与格式匹配",
        "fgets 读整行",
        "printf 宽度/精度/对齐",
        "EOF 与控制台结束输入",
        "输入校验",
        "sscanf 解析。"
      ],
      "prerequisites": [],
      "stem": "循环读整数直到文件结束，输出个数、总和与平均值（两位小数）。",
      "input_spec": "1 2 3 4",
      "output_spec": "count=4 sum=10 avg=2.50",
      "constraints": [
        "Windows 控制台用 Ctrl+Z 回车结束；个数为 0 时输出 no data 且不做除法。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "3-05"
    },
    {
      "id": "CG-M03-06",
      "legacy_ids": [
        "MD-3-06"
      ],
      "chapter": "M03",
      "chapter_name": "输入与输出",
      "title": "范围校验与重读",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "scanf 返回值与格式匹配",
        "fgets 读整行",
        "printf 宽度/精度/对齐",
        "EOF 与控制台结束输入",
        "输入校验",
        "sscanf 解析。"
      ],
      "prerequisites": [],
      "stem": "用 do-while 反复读入数字，直到落在 1–10；读到合法值后输出 你选的是 N，非法时提示 请输入 1-10。",
      "input_spec": "99 0 7",
      "output_spec": "两行提示加一行 你选的是 7",
      "constraints": [
        "必须处理 scanf 返回 0（输入了字母）的情况，否则会死循环；给出清空输入缓冲的写法。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "3-06"
    },
    {
      "id": "CG-M03-07",
      "legacy_ids": [
        "MD-3-07"
      ],
      "chapter": "M03",
      "chapter_name": "输入与输出",
      "title": "三种浮点格式对比",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "scanf 返回值与格式匹配",
        "fgets 读整行",
        "printf 宽度/精度/对齐",
        "EOF 与控制台结束输入",
        "输入校验",
        "sscanf 解析。"
      ],
      "prerequisites": [],
      "stem": "读入一个浮点数，分别用 %f、%e、%g 输出，再用 %8.3f 输出一次。",
      "input_spec": "1234.5678",
      "output_spec": "四行",
      "constraints": [
        "说明三种格式各自的默认精度与适用场景；%8.3f 的宽度不足时会发生什么。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "3-07"
    },
    {
      "id": "CG-M03-08",
      "legacy_ids": [
        "MD-3-08"
      ],
      "chapter": "M03",
      "chapter_name": "输入与输出",
      "title": "十六进制与八进制读写",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "scanf 返回值与格式匹配",
        "fgets 读整行",
        "printf 宽度/精度/对齐",
        "EOF 与控制台结束输入",
        "输入校验",
        "sscanf 解析。"
      ],
      "prerequisites": [],
      "stem": "读入一个十六进制整数（如 1A），用十进制、八进制、带前缀十六进制各输出一次。",
      "input_spec": "1A（用 %x 读）",
      "output_spec": "26、32、0x1a",
      "constraints": [
        "读入用 %x；输出用 %d、%o、%#x；说明 %#x 的前缀是小写。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "3-08"
    },
    {
      "id": "CG-M03-09",
      "legacy_ids": [
        "MD-3-09"
      ],
      "chapter": "M03",
      "chapter_name": "输入与输出",
      "title": "清掉换行残留",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "scanf 返回值与格式匹配",
        "fgets 读整行",
        "printf 宽度/精度/对齐",
        "EOF 与控制台结束输入",
        "输入校验",
        "sscanf 解析。"
      ],
      "prerequisites": [],
      "stem": "先读一个整数，再读一个字符，输出该字符的 ASCII 码。输入 5 A。",
      "input_spec": "5 A",
      "output_spec": "65",
      "constraints": [
        "说明为什么直接 scanf(\"%c\") 会读到换行；给出两种修法（前导空格 \" %c\" 或 getchar() 吃掉换行）。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "3-09"
    },
    {
      "id": "CG-M03-10",
      "legacy_ids": [
        "MD-3-10"
      ],
      "chapter": "M03",
      "chapter_name": "输入与输出",
      "title": "sscanf 解析一行记录",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "scanf 返回值与格式匹配",
        "fgets 读整行",
        "printf 宽度/精度/对齐",
        "EOF 与控制台结束输入",
        "输入校验",
        "sscanf 解析。"
      ],
      "prerequisites": [],
      "stem": "读入一行 姓名,年龄（如 Tom,19），用 sscanf 拆成字符串与整数，年龄加 1 后输出 Tom 20。",
      "input_spec": "Tom,19",
      "output_spec": "Tom 20",
      "constraints": [
        "检查 sscanf 返回 2；姓名缓冲区不小于 32 字节；格式不匹配时输出 bad record。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "3-10"
    },
    {
      "id": "CG-M03-11",
      "legacy_ids": [
        "MD-3-11"
      ],
      "chapter": "M03",
      "chapter_name": "输入与输出",
      "title": "动态宽度与补零",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "scanf 返回值与格式匹配",
        "fgets 读整行",
        "printf 宽度/精度/对齐",
        "EOF 与控制台结束输入",
        "输入校验",
        "sscanf 解析。"
      ],
      "prerequisites": [],
      "stem": "读入一个整数 w 和一个整数 n，先按宽度 w 右对齐输出 n，再按宽度 w 左侧补零输出。",
      "input_spec": "6 42",
      "output_spec": "42 与 000042",
      "constraints": [
        "用 %*d 与 %0*d；宽度小于数字位数时按实际位数输出。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "3-11"
    },
    {
      "id": "CG-M04-01",
      "legacy_ids": [
        "MD-4-01"
      ],
      "chapter": "M04",
      "chapter_name": "运算符与表达式",
      "title": "五则运算",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "concept",
        "tracing"
      ],
      "knowledge": [
        "算术与取余",
        "优先级与结合性",
        "自增自减副作用",
        "短路求值",
        "三目与逗号运算符",
        "复合赋值"
      ],
      "prerequisites": [],
      "stem": "读入两个整数 a、b（b 不为 0），各输出一行 a+b、a-b、a*b、a/b、a%b。",
      "input_spec": "7 2",
      "output_spec": "五行，分别为 9、5、14、3、1",
      "constraints": [
        "说明整数除法向零截断；-7 / 2 与 -7 % 2 的结果也要在注释里写出并验证。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "4-01"
    },
    {
      "id": "CG-M04-02",
      "legacy_ids": [
        "MD-4-02"
      ],
      "chapter": "M04",
      "chapter_name": "运算符与表达式",
      "title": "先手算再验证",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "concept",
        "tracing"
      ],
      "knowledge": [
        "算术与取余",
        "优先级与结合性",
        "自增自减副作用",
        "短路求值",
        "三目与逗号运算符",
        "复合赋值"
      ],
      "prerequisites": [],
      "stem": "输出下面六个表达式的值，先在注释里写手算结果，再运行核对：\n2 + 3 * 4、(2 + 3) * 4、10 / 3 * 3、10 % 3 + 2、1 << 2 + 1、5 & 3 | 4。",
      "input_spec": "无",
      "output_spec": "六行",
      "constraints": [
        "最后两个必须解释优先级（移位低于加法、位与高于位或）。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "4-02"
    },
    {
      "id": "CG-M04-03",
      "legacy_ids": [
        "MD-4-03"
      ],
      "chapter": "M04",
      "chapter_name": "运算符与表达式",
      "title": "自增自减的顺序",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "concept",
        "tracing"
      ],
      "knowledge": [
        "算术与取余",
        "优先级与结合性",
        "自增自减副作用",
        "短路求值",
        "三目与逗号运算符",
        "复合赋值"
      ],
      "prerequisites": [],
      "stem": "执行 int i = 5; 后输出 i++、i、++i、i--、--i 每一步的值，每步一行。",
      "input_spec": "无",
      "output_spec": "六行数值",
      "constraints": [
        "说明前置与后置的区别；不得写 i = i++ + ++i 这类同一表达式内多次修改同一变量的代码，并解释为什么它是未定义行为。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "4-03"
    },
    {
      "id": "CG-M04-04",
      "legacy_ids": [
        "MD-4-04"
      ],
      "chapter": "M04",
      "chapter_name": "运算符与表达式",
      "title": "短路求值",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "concept",
        "tracing"
      ],
      "knowledge": [
        "算术与取余",
        "优先级与结合性",
        "自增自减副作用",
        "短路求值",
        "三目与逗号运算符",
        "复合赋值"
      ],
      "prerequisites": [],
      "stem": "读入两个整数 a、b，若 b != 0 输出 a / b，否则输出 cannot divide。要求用 && 的短路特性一行完成判断。",
      "input_spec": "10 2",
      "output_spec": "5",
      "constraints": [
        "写出 b != 0 && printf(...) 的写法；说明若把 && 换成 & 会发生什么。"
      ],
      "examples": [
        {
          "input": "10 0",
          "output": "cannot divide"
        }
      ],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "4-04"
    },
    {
      "id": "CG-M04-05",
      "legacy_ids": [
        "MD-4-05"
      ],
      "chapter": "M04",
      "chapter_name": "运算符与表达式",
      "title": "三目运算符求最值",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "concept",
        "tracing"
      ],
      "knowledge": [
        "算术与取余",
        "优先级与结合性",
        "自增自减副作用",
        "短路求值",
        "三目与逗号运算符",
        "复合赋值"
      ],
      "prerequisites": [],
      "stem": "读入三个整数，用嵌套三目运算符输出最大值与最小值，各一行。",
      "input_spec": "3 9 5",
      "output_spec": "max=9、min=3",
      "constraints": [
        "只能用一个表达式求每个结果；说明嵌套三目的结合方向与可读性问题。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "4-05"
    },
    {
      "id": "CG-M04-06",
      "legacy_ids": [
        "MD-4-06"
      ],
      "chapter": "M04",
      "chapter_name": "运算符与表达式",
      "title": "逗号运算符",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "concept",
        "tracing"
      ],
      "knowledge": [
        "算术与取余",
        "优先级与结合性",
        "自增自减副作用",
        "短路求值",
        "三目与逗号运算符",
        "复合赋值"
      ],
      "prerequisites": [],
      "stem": "用逗号运算符完成 i = 5, i++, i++ 后输出 i；再写 int a; printf(\"%d\\n\", (a = 2, a + 3)); 并输出结果。",
      "input_spec": "无",
      "output_spec": "7 与 5",
      "constraints": [
        "解释逗号表达式的值是最后一个子表达式的值；说明它与函数参数分隔符的区别。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "4-06"
    },
    {
      "id": "CG-M04-07",
      "legacy_ids": [
        "MD-4-07"
      ],
      "chapter": "M04",
      "chapter_name": "运算符与表达式",
      "title": "位运算不是逻辑运算",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "concept",
        "tracing"
      ],
      "knowledge": [
        "算术与取余",
        "优先级与结合性",
        "自增自减副作用",
        "短路求值",
        "三目与逗号运算符",
        "复合赋值"
      ],
      "prerequisites": [],
      "stem": "对 x = 6, y = 3 输出 x & y、x && y、x | y、x || y、!x、~x 六个值。",
      "input_spec": "无",
      "output_spec": "六行",
      "constraints": [
        "逐行标注每个结果是按位算还是按真假算；说明 ~x 的结果为什么是负数。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "4-07"
    },
    {
      "id": "CG-M04-08",
      "legacy_ids": [
        "MD-4-08"
      ],
      "chapter": "M04",
      "chapter_name": "运算符与表达式",
      "title": "复合赋值与副作用",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "concept",
        "tracing"
      ],
      "knowledge": [
        "算术与取余",
        "优先级与结合性",
        "自增自减副作用",
        "短路求值",
        "三目与逗号运算符",
        "复合赋值"
      ],
      "prerequisites": [],
      "stem": "从 int x = 10; 开始，依次执行 x += 5; x -= 3; x *= 2; x /= 4; x %= 4;，每步输出 x。",
      "input_spec": "无",
      "output_spec": "五行",
      "constraints": [
        "手算一遍再核对；说明 x /= 4 用的是整数除法。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "4-08"
    },
    {
      "id": "CG-M04-09",
      "legacy_ids": [
        "MD-4-09"
      ],
      "chapter": "M04",
      "chapter_name": "运算符与表达式",
      "title": "隐式转换与截断",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "concept",
        "tracing"
      ],
      "knowledge": [
        "算术与取余",
        "优先级与结合性",
        "自增自减副作用",
        "短路求值",
        "三目与逗号运算符",
        "复合赋值"
      ],
      "prerequisites": [],
      "stem": "读入一个 double，分别赋给 int、float、char 后输出，再输出原值。",
      "input_spec": "3.99",
      "output_spec": "3、3.990000、3（char 打印为不可见字符，用 %d 看码值）",
      "constraints": [
        "说明 double → int 是截断不是四舍五入；超出 char 范围时行为由实现定义。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "4-09"
    },
    {
      "id": "CG-M04-10",
      "legacy_ids": [
        "MD-4-10"
      ],
      "chapter": "M04",
      "chapter_name": "运算符与表达式",
      "title": "闰年判断表达式",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "concept",
        "tracing"
      ],
      "knowledge": [
        "算术与取余",
        "优先级与结合性",
        "自增自减副作用",
        "短路求值",
        "三目与逗号运算符",
        "复合赋值"
      ],
      "prerequisites": [],
      "stem": "读入年份，用一条逻辑表达式判断是否闰年（能被 4 整除且不能被 100 整除，或能被 400 整除），输出 leap 或 common。",
      "input_spec": "2000",
      "output_spec": "leap",
      "constraints": [
        "只能用一条 if；解释 && 优先级高于 ||，不加括号也正确的原因。"
      ],
      "examples": [
        {
          "input": "1900",
          "output": "common；2024 → leap"
        }
      ],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "4-10"
    },
    {
      "id": "CG-M04-11",
      "legacy_ids": [
        "MD-4-11"
      ],
      "chapter": "M04",
      "chapter_name": "运算符与表达式",
      "title": "浮点数不能直接比相等",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "concept",
        "tracing"
      ],
      "knowledge": [
        "算术与取余",
        "优先级与结合性",
        "自增自减副作用",
        "短路求值",
        "三目与逗号运算符",
        "复合赋值"
      ],
      "prerequisites": [],
      "stem": "读入两个 double，判断它们是否「足够接近」（差值绝对值小于 1e-9），输出 equal 或 different。",
      "input_spec": "0.1 0.1000000001",
      "output_spec": "different",
      "constraints": [
        "自己写绝对值，不引入 math.h；再用 0.1 + 0.2 与 0.3 直接 == 对比，说明结果并解释原因。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "4-11"
    },
    {
      "id": "CG-M05-01",
      "legacy_ids": [
        "MD-5-01"
      ],
      "chapter": "M05",
      "chapter_name": "分支结构",
      "title": "成绩等级",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "tracing",
        "implementation"
      ],
      "knowledge": [
        "if/else if 链",
        "switch 与贯穿",
        "嵌套分支与悬空 else",
        "字符分类",
        "边界条件（0",
        "1"
      ],
      "prerequisites": [],
      "stem": "读入 0–100 的分数，输出等级：≥90 为 A，≥80 为 B，≥70 为 C，≥60 为 D，否则 F。",
      "input_spec": "85",
      "output_spec": "B",
      "constraints": [
        "输入小于 0 或大于 100 时输出 invalid；说明为什么从高到低判断可以省掉上界。"
      ],
      "examples": [
        {
          "input": "90",
          "output": "A；59 → F"
        }
      ],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "5-01"
    },
    {
      "id": "CG-M05-02",
      "legacy_ids": [
        "MD-5-02"
      ],
      "chapter": "M05",
      "chapter_name": "分支结构",
      "title": "三个数的最大值",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "tracing",
        "implementation"
      ],
      "knowledge": [
        "if/else if 链",
        "switch 与贯穿",
        "嵌套分支与悬空 else",
        "字符分类",
        "边界条件（0",
        "1"
      ],
      "prerequisites": [],
      "stem": "读入三个整数，用 else if 输出最大值。",
      "input_spec": "3 9 5",
      "output_spec": "9",
      "constraints": [
        "不得使用数组与三目；三个数相等时也要输出正确结果。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "5-02"
    },
    {
      "id": "CG-M05-03",
      "legacy_ids": [
        "MD-5-03"
      ],
      "chapter": "M05",
      "chapter_name": "分支结构",
      "title": "星期与 switch 贯穿",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "tracing",
        "implementation"
      ],
      "knowledge": [
        "if/else if 链",
        "switch 与贯穿",
        "嵌套分支与悬空 else",
        "字符分类",
        "边界条件（0",
        "1"
      ],
      "prerequisites": [],
      "stem": "读入 1–7 输出 今天是星期 N，其他值输出 输入错误。必须用 switch，每个分支正确结束。",
      "input_spec": "3",
      "output_spec": "今天是星期 3",
      "constraints": [
        "故意先写一个漏 break 的版本，说明贯穿（fall-through）会输出什么，再修正。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "5-03"
    },
    {
      "id": "CG-M05-04",
      "legacy_ids": [
        "MD-5-04"
      ],
      "chapter": "M05",
      "chapter_name": "分支结构",
      "title": "四则运算器",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "tracing",
        "implementation"
      ],
      "knowledge": [
        "if/else if 链",
        "switch 与贯穿",
        "嵌套分支与悬空 else",
        "字符分类",
        "边界条件（0",
        "1"
      ],
      "prerequisites": [],
      "stem": "读入「整数 运算符 整数」（如 7 + 3），用 switch 输出结果；除数为 0 时输出 divide by zero。",
      "input_spec": "7 + 3",
      "output_spec": "10",
      "constraints": [
        "switch 的 default 必须处理未知运算符；除法分支先判零。"
      ],
      "examples": [
        {
          "input": "7 / 0",
          "output": "divide by zero；7 x 3 → unknown operator"
        }
      ],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "5-04"
    },
    {
      "id": "CG-M05-05",
      "legacy_ids": [
        "MD-5-05"
      ],
      "chapter": "M05",
      "chapter_name": "分支结构",
      "title": "三数排序",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "tracing",
        "implementation"
      ],
      "knowledge": [
        "if/else if 链",
        "switch 与贯穿",
        "嵌套分支与悬空 else",
        "字符分类",
        "边界条件（0",
        "1"
      ],
      "prerequisites": [],
      "stem": "读入三个整数，用交换把它们的值按从小到大排序后输出。",
      "input_spec": "3 1 2",
      "output_spec": "1 2 3",
      "constraints": [
        "只能定义三个变量，用 if 两两交换；说明为什么三次比较足以覆盖所有顺序。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "5-05"
    },
    {
      "id": "CG-M05-06",
      "legacy_ids": [
        "MD-5-06"
      ],
      "chapter": "M05",
      "chapter_name": "分支结构",
      "title": "字符分类 switch",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "tracing",
        "implementation"
      ],
      "knowledge": [
        "if/else if 链",
        "switch 与贯穿",
        "嵌套分支与悬空 else",
        "字符分类",
        "边界条件（0",
        "1"
      ],
      "prerequisites": [],
      "stem": "读入一个字符，用 switch 输出 digit（0–9）、upper（A–Z）、lower（a–z）或 other。",
      "input_spec": "G",
      "output_spec": "upper",
      "constraints": [
        "用 case '0' ... '9' 这种 GCC 范围扩展时要在注释里标明不可移植；另给一版标准写法。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "5-06"
    },
    {
      "id": "CG-M05-07",
      "legacy_ids": [
        "MD-5-07"
      ],
      "chapter": "M05",
      "chapter_name": "分支结构",
      "title": "悬空 else",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "tracing",
        "implementation"
      ],
      "knowledge": [
        "if/else if 链",
        "switch 与贯穿",
        "嵌套分支与悬空 else",
        "字符分类",
        "边界条件（0",
        "1"
      ],
      "prerequisites": [],
      "stem": "下面的代码缩进看起来是「x 大于 0 且 y 大于 0」，实际 else 绑到了内层 if。请说明 x=1, y=0 时的实际输出，并改写成真正想要的意思。",
      "input_spec": "写死 x=1, y=0",
      "output_spec": "先给出原代码输出，再给出修正后的输出",
      "constraints": [
        "用大括号修正；解释「else 与最近的未配对 if 结合」。"
      ],
      "examples": [],
      "code_block": "if (x > 0)\n    if (y > 0)\n        printf(\"both positive\\n\");\nelse\n    printf(\"x not positive\\n\");",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "5-07"
    },
    {
      "id": "CG-M05-08",
      "legacy_ids": [
        "MD-5-08"
      ],
      "chapter": "M05",
      "chapter_name": "分支结构",
      "title": "年月天数",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "tracing",
        "implementation"
      ],
      "knowledge": [
        "if/else if 链",
        "switch 与贯穿",
        "嵌套分支与悬空 else",
        "字符分类",
        "边界条件（0",
        "1"
      ],
      "prerequisites": [],
      "stem": "读入「年,月」（逗号分隔），输出该月天数；2 月按闰年规则判断。",
      "input_spec": "2024,2",
      "output_spec": "29",
      "constraints": [
        "月份非法要报错；闰年条件写全，不得只判「能被 4 整除」。"
      ],
      "examples": [
        {
          "input": "1900,2",
          "output": "28；2023,13 → invalid"
        }
      ],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "5-08"
    },
    {
      "id": "CG-M05-09",
      "legacy_ids": [
        "MD-5-09"
      ],
      "chapter": "M05",
      "chapter_name": "分支结构",
      "title": "阶梯计费",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "tracing",
        "implementation"
      ],
      "knowledge": [
        "if/else if 链",
        "switch 与贯穿",
        "嵌套分支与悬空 else",
        "字符分类",
        "边界条件（0",
        "1"
      ],
      "prerequisites": [],
      "stem": "实现 calculateFee(n)：第 1–100 单位每单位 1 元，第 101–200 单位每单位 2 元，超过 200 的部分每单位 3 元。读入用电量输出费用（整数）。",
      "input_spec": "250",
      "output_spec": "450",
      "constraints": [
        "n < 0 时输出 invalid；分段边界 100、200 各测一次。"
      ],
      "examples": [
        {
          "input": "100",
          "output": "100；150 → 200"
        }
      ],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "5-09"
    },
    {
      "id": "CG-M05-10",
      "legacy_ids": [
        "MD-5-10"
      ],
      "chapter": "M05",
      "chapter_name": "分支结构",
      "title": "质数判断的完整边界",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "tracing",
        "implementation"
      ],
      "knowledge": [
        "if/else if 链",
        "switch 与贯穿",
        "嵌套分支与悬空 else",
        "字符分类",
        "边界条件（0",
        "1"
      ],
      "prerequisites": [],
      "stem": "读入一个整数，输出 prime 或 not prime。",
      "input_spec": "97",
      "output_spec": "prime",
      "constraints": [
        "循环只试到 i * i <= n；说明为什么 0、1、负数和 2 都必须单独考虑。"
      ],
      "examples": [
        {
          "input": "1",
          "output": "not prime；0 → not prime；-7 → not prime；2 → prime"
        }
      ],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "5-10"
    },
    {
      "id": "CG-M05-11",
      "legacy_ids": [
        "MD-5-11"
      ],
      "chapter": "M05",
      "chapter_name": "分支结构",
      "title": "三角形判定",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "tracing",
        "implementation"
      ],
      "knowledge": [
        "if/else if 链",
        "switch 与贯穿",
        "嵌套分支与悬空 else",
        "字符分类",
        "边界条件（0",
        "1"
      ],
      "prerequisites": [],
      "stem": "读入三条边长（可为浮点），判断能否构成三角形：任意两边之和大于第三边。能则再判断等边、等腰或普通。",
      "input_spec": "3 4 5",
      "output_spec": "scalene",
      "constraints": [
        "边长 ≤ 0 时输出 invalid；浮点比较要考虑精度误差。"
      ],
      "examples": [
        {
          "input": "2 2 2",
          "output": "equilateral；2 2 3 → isosceles；1 2 3 → not a triangle"
        }
      ],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "5-11"
    },
    {
      "id": "CG-M06-01",
      "legacy_ids": [
        "MD-6-01"
      ],
      "chapter": "M06",
      "chapter_name": "循环结构",
      "title": "while 输出 1 到 5",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "tracing"
      ],
      "knowledge": [
        "while/for/do-while",
        "循环三要素",
        "累加与累乘",
        "break/continue",
        "EOF 驱动循环",
        "迭代法求近似值"
      ],
      "prerequisites": [],
      "stem": "用 while 输出 1 2 3 4 5，数字间一个空格，行末换行，循环变量从 1 开始。",
      "input_spec": "无",
      "output_spec": "1 2 3 4 5",
      "constraints": [
        "循环体内必须更新循环变量；再写一个故意漏掉 i++ 的版本（不要运行），说明它会怎样。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "6-01"
    },
    {
      "id": "CG-M06-02",
      "legacy_ids": [
        "MD-6-02"
      ],
      "chapter": "M06",
      "chapter_name": "循环结构",
      "title": "for 版本与两种求和",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "tracing"
      ],
      "knowledge": [
        "while/for/do-while",
        "循环三要素",
        "累加与累乘",
        "break/continue",
        "EOF 驱动循环",
        "迭代法求近似值"
      ],
      "prerequisites": [],
      "stem": "用 for 输出 1 2 3 4 5；再用循环累加求 1+2+…+100，最后用公式 n*(n+1)/2 算一遍，两个结果都要输出。",
      "input_spec": "无",
      "output_spec": "1 2 3 4 5、5050、5050",
      "constraints": [
        "for 的初始化、条件、步进写在同一行；说明如果循环条件写成 i < 100 会少算哪一项。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "6-02"
    },
    {
      "id": "CG-M06-03",
      "legacy_ids": [
        "MD-6-03"
      ],
      "chapter": "M06",
      "chapter_name": "循环结构",
      "title": "奇数与偶数的和",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "tracing"
      ],
      "knowledge": [
        "while/for/do-while",
        "循环三要素",
        "累加与累乘",
        "break/continue",
        "EOF 驱动循环",
        "迭代法求近似值"
      ],
      "prerequisites": [],
      "stem": "用 while 输出 1 到 10 的奇数（每行一个），再求 1 到 100 所有偶数的和并输出。",
      "input_spec": "无",
      "output_spec": "五行奇数，最后一行 2550",
      "constraints": [
        "奇数输出不得用数组；偶数和用 i += 2 与 if (i % 2 == 0) 两种写法各算一次并对比。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "6-03"
    },
    {
      "id": "CG-M06-04",
      "legacy_ids": [
        "MD-6-04"
      ],
      "chapter": "M06",
      "chapter_name": "循环结构",
      "title": "阶乘和",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "tracing"
      ],
      "knowledge": [
        "while/for/do-while",
        "循环三要素",
        "累加与累乘",
        "break/continue",
        "EOF 驱动循环",
        "迭代法求近似值"
      ],
      "prerequisites": [],
      "stem": "计算 1! + 2! + 3! + 4! 并输出；再改写为读入 n（1 ≤ n ≤ 12）求 1!+…+n!。",
      "input_spec": "4",
      "output_spec": "33",
      "constraints": [
        "累乘器必须放在循环体内每轮重新初始化；说明把它放到循环外会算成什么。"
      ],
      "examples": [
        {
          "input": "5",
          "output": "153"
        }
      ],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "6-04"
    },
    {
      "id": "CG-M06-05",
      "legacy_ids": [
        "MD-6-05"
      ],
      "chapter": "M06",
      "chapter_name": "循环结构",
      "title": "拆位与逆序",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "tracing"
      ],
      "knowledge": [
        "while/for/do-while",
        "循环三要素",
        "累加与累乘",
        "break/continue",
        "EOF 驱动循环",
        "迭代法求近似值"
      ],
      "prerequisites": [],
      "stem": "读入一个非负整数，输出它的位数，并把各位数字逆序输出（不转字符串）。",
      "input_spec": "12345",
      "output_spec": "5 与 54321",
      "constraints": [
        "用 % 10 与 / 10；输入为 0 时位数按 1 算。"
      ],
      "examples": [
        {
          "input": "0",
          "output": "1 与 0"
        }
      ],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "6-05"
    },
    {
      "id": "CG-M06-06",
      "legacy_ids": [
        "MD-6-06"
      ],
      "chapter": "M06",
      "chapter_name": "循环结构",
      "title": "回文数判断",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "tracing"
      ],
      "knowledge": [
        "while/for/do-while",
        "循环三要素",
        "累加与累乘",
        "break/continue",
        "EOF 驱动循环",
        "迭代法求近似值"
      ],
      "prerequisites": [],
      "stem": "读入一个整数，判断它正着读与倒着读是否相同，输出 yes 或 no。",
      "input_spec": "12321",
      "output_spec": "yes",
      "constraints": [
        "用整数反转实现，不转字符串；反转后的数要用 long long 防溢出。"
      ],
      "examples": [
        {
          "input": "-121",
          "output": "no（负数不算回文）；10 → no"
        }
      ],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "6-06"
    },
    {
      "id": "CG-M06-07",
      "legacy_ids": [
        "MD-6-07"
      ],
      "chapter": "M06",
      "chapter_name": "循环结构",
      "title": "辗转相除求最大公约数",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "tracing"
      ],
      "knowledge": [
        "while/for/do-while",
        "循环三要素",
        "累加与累乘",
        "break/continue",
        "EOF 驱动循环",
        "迭代法求近似值"
      ],
      "prerequisites": [],
      "stem": "读入两个正整数，用辗转相除法输出最大公约数与最小公倍数。",
      "input_spec": "48 18",
      "output_spec": "gcd=6 lcm=144",
      "constraints": [
        "循环版与递归版各写一个函数；输入含 0 时输出 invalid。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "6-07"
    },
    {
      "id": "CG-M06-08",
      "legacy_ids": [
        "MD-6-08"
      ],
      "chapter": "M06",
      "chapter_name": "循环结构",
      "title": "斐波那契数列前 20 项",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "tracing"
      ],
      "knowledge": [
        "while/for/do-while",
        "循环三要素",
        "累加与累乘",
        "break/continue",
        "EOF 驱动循环",
        "迭代法求近似值"
      ],
      "prerequisites": [],
      "stem": "用循环输出斐波那契数列前 20 项，每行 5 个，用 %10lld 对齐。",
      "input_spec": "无",
      "output_spec": "4 行，前两项为 1",
      "constraints": [
        "不得用递归；用 long long；说明为什么递归版算到第 45 项会很慢。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "6-08"
    },
    {
      "id": "CG-M06-09",
      "legacy_ids": [
        "MD-6-09"
      ],
      "chapter": "M06",
      "chapter_name": "循环结构",
      "title": "以 0 为终止条件的统计",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "tracing"
      ],
      "knowledge": [
        "while/for/do-while",
        "循环三要素",
        "累加与累乘",
        "break/continue",
        "EOF 驱动循环",
        "迭代法求近似值"
      ],
      "prerequisites": [],
      "stem": "循环读入整数，读到 0 停止（0 只作终止符，不参与统计），输出正数个数、负数个数与总和。",
      "input_spec": "3 -1 5 -2 0",
      "output_spec": "pos=2 neg=2 sum=5",
      "constraints": [
        "用 while (scanf(\"%d\", &x) == 1 && x != 0)；说明「0 既当数据又当终止符」为什么会把统计搞歧义，以及先读个数再读数据的设计怎么写。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "6-09"
    },
    {
      "id": "CG-M06-10",
      "legacy_ids": [
        "MD-6-10"
      ],
      "chapter": "M06",
      "chapter_name": "循环结构",
      "title": "牛顿迭代开平方",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "tracing"
      ],
      "knowledge": [
        "while/for/do-while",
        "循环三要素",
        "累加与累乘",
        "break/continue",
        "EOF 驱动循环",
        "迭代法求近似值"
      ],
      "prerequisites": [],
      "stem": "读入一个正数 x，用牛顿迭代 g = (g + x/g) / 2 求平方根，直到相邻两次结果之差小于 1e-6，输出 6 位小数与迭代次数。",
      "input_spec": "2",
      "output_spec": "1.414214 与迭代次数",
      "constraints": [
        "初值取 x/2；x <= 0 时输出 invalid；用 fabs 判断收敛。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "6-10"
    },
    {
      "id": "CG-M06-11",
      "legacy_ids": [
        "MD-6-11"
      ],
      "chapter": "M06",
      "chapter_name": "循环结构",
      "title": "break 与 continue",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "tracing"
      ],
      "knowledge": [
        "while/for/do-while",
        "循环三要素",
        "累加与累乘",
        "break/continue",
        "EOF 驱动循环",
        "迭代法求近似值"
      ],
      "prerequisites": [],
      "stem": "输出 1 到 100 中第一个能同时被 7 和 11 整除的数；再输出 1 到 100 中所有不能被 3 整除的数的和。",
      "input_spec": "无",
      "output_spec": "77 与 3367",
      "constraints": [
        "第一问找到后必须 break；第二问用 continue 跳过 3 的倍数；两问分开写。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "6-11"
    },
    {
      "id": "CG-M07-01",
      "legacy_ids": [
        "MD-7-01"
      ],
      "chapter": "M07",
      "chapter_name": "嵌套循环",
      "title": "星号方阵",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "tracing"
      ],
      "knowledge": [
        "双重循环的行列关系",
        "图形打印的空格/星号公式",
        "循环内 break 的作用范围",
        "二维数组初始化",
        "穷举法。"
      ],
      "prerequisites": [],
      "stem": "用两层 for 输出 3 行 3 列的星号方阵，每个星号后跟一个空格。",
      "input_spec": "无",
      "output_spec": "三行 * * *",
      "constraints": [
        "外层控制行、内层控制列；行末换行只能在内层循环结束后执行。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "7-01"
    },
    {
      "id": "CG-M07-02",
      "legacy_ids": [
        "MD-7-02"
      ],
      "chapter": "M07",
      "chapter_name": "嵌套循环",
      "title": "九九乘法表下三角",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "tracing"
      ],
      "knowledge": [
        "双重循环的行列关系",
        "图形打印的空格/星号公式",
        "循环内 break 的作用范围",
        "二维数组初始化",
        "穷举法。"
      ],
      "prerequisites": [],
      "stem": "输出九九乘法表的下三角：第 1 行只有 1*1=1，第 2 行两项，……第 9 行 9 项，列间用制表符对齐。",
      "input_spec": "无",
      "output_spec": "9 行",
      "constraints": [
        "内层循环上界等于当前行号；每项格式 j*i=积；说明为什么不能写成固定的 9。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "7-02"
    },
    {
      "id": "CG-M07-03",
      "legacy_ids": [
        "MD-7-03"
      ],
      "chapter": "M07",
      "chapter_name": "嵌套循环",
      "title": "右对齐星号三角",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "tracing"
      ],
      "knowledge": [
        "双重循环的行列关系",
        "图形打印的空格/星号公式",
        "循环内 break 的作用范围",
        "二维数组初始化",
        "穷举法。"
      ],
      "prerequisites": [],
      "stem": "读入 n，输出右对齐三角：第 i 行有 n-i 个空格加 i 个星号。",
      "input_spec": "4",
      "output_spec": "四行，最后一行四个星号",
      "constraints": [
        "空格与星号分别用两个内层循环打印；n <= 0 时不输出任何内容。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "7-03"
    },
    {
      "id": "CG-M07-04",
      "legacy_ids": [
        "MD-7-04"
      ],
      "chapter": "M07",
      "chapter_name": "嵌套循环",
      "title": "星号金字塔",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "tracing"
      ],
      "knowledge": [
        "双重循环的行列关系",
        "图形打印的空格/星号公式",
        "循环内 break 的作用范围",
        "二维数组初始化",
        "穷举法。"
      ],
      "prerequisites": [],
      "stem": "读入 n，输出金字塔：第 i 行有 n-i 个空格与 2i-1 个星号。",
      "input_spec": "3",
      "output_spec": "三行，分别为 1、3、5 个星号且居中",
      "constraints": [
        "星号之间不加空格；n 最大按 20 处理。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "7-04"
    },
    {
      "id": "CG-M07-05",
      "legacy_ids": [
        "MD-7-05"
      ],
      "chapter": "M07",
      "chapter_name": "嵌套循环",
      "title": "空心菱形",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "tracing"
      ],
      "knowledge": [
        "双重循环的行列关系",
        "图形打印的空格/星号公式",
        "循环内 break 的作用范围",
        "二维数组初始化",
        "穷举法。"
      ],
      "prerequisites": [],
      "stem": "读入奇数 n（如 5），输出空心菱形：第一行与最后一行各 1 个星号居中，中间行两端各 1 个星号、中间留空。",
      "input_spec": "5",
      "output_spec": "5 行，菱形轮廓",
      "constraints": [
        "n 为偶数或负数时输出 invalid；上下两半用两个外层循环分别处理。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "7-05"
    },
    {
      "id": "CG-M07-06",
      "legacy_ids": [
        "MD-7-06"
      ],
      "chapter": "M07",
      "chapter_name": "嵌套循环",
      "title": "数字金字塔",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "tracing"
      ],
      "knowledge": [
        "双重循环的行列关系",
        "图形打印的空格/星号公式",
        "循环内 break 的作用范围",
        "二维数组初始化",
        "穷举法。"
      ],
      "prerequisites": [],
      "stem": "读入 n，第 i 行输出从 1 递增到 i 再递减回 1 的数字序列，居中排列。",
      "input_spec": "4",
      "output_spec": "1 / 1 2 1 / 1 2 3 2 1 / 1 2 3 4 3 2 1",
      "constraints": [
        "先打空格，再打升序，再打降序；不得用数组。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "7-06"
    },
    {
      "id": "CG-M07-07",
      "legacy_ids": [
        "MD-7-07"
      ],
      "chapter": "M07",
      "chapter_name": "嵌套循环",
      "title": "筛出 2 到 100 的质数",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "tracing"
      ],
      "knowledge": [
        "双重循环的行列关系",
        "图形打印的空格/星号公式",
        "循环内 break 的作用范围",
        "二维数组初始化",
        "穷举法。"
      ],
      "prerequisites": [],
      "stem": "用嵌套循环输出 2–100 之间所有质数，每个一行；内层循环一旦发现因子立即 break。",
      "input_spec": "无",
      "output_spec": "25 个质数",
      "constraints": [
        "内层条件写 j * j <= i；说明 break 只跳出内层循环。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "7-07"
    },
    {
      "id": "CG-M07-08",
      "legacy_ids": [
        "MD-7-08"
      ],
      "chapter": "M07",
      "chapter_name": "嵌套循环",
      "title": "杨辉三角前 8 行",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "tracing"
      ],
      "knowledge": [
        "双重循环的行列关系",
        "图形打印的空格/星号公式",
        "循环内 break 的作用范围",
        "二维数组初始化",
        "穷举法。"
      ],
      "prerequisites": [],
      "stem": "用二维数组存杨辉三角前 8 行（每行首尾为 1，中间等于上一行相邻两数之和），再逐行打印。",
      "input_spec": "无",
      "output_spec": "8 行，数字间一个空格",
      "constraints": [
        "数组按 a[8][8] 定义；先算后打印；不得用阶乘公式硬算。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "7-08"
    },
    {
      "id": "CG-M07-09",
      "legacy_ids": [
        "MD-7-09"
      ],
      "chapter": "M07",
      "chapter_name": "嵌套循环",
      "title": "螺旋矩阵",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "tracing"
      ],
      "knowledge": [
        "双重循环的行列关系",
        "图形打印的空格/星号公式",
        "循环内 break 的作用范围",
        "二维数组初始化",
        "穷举法。"
      ],
      "prerequisites": [],
      "stem": "读入 n（1 ≤ n ≤ 10），生成 n×n 的螺旋矩阵：从左上角开始按右、下、左、上顺序填 1 到 n²，再逐行输出。",
      "input_spec": "3",
      "output_spec": "1 2 3 / 8 9 4 / 7 6 5",
      "constraints": [
        "用方向数组或四个边界变量控制；不得为每个 n 写死数据。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "7-09"
    },
    {
      "id": "CG-M07-10",
      "legacy_ids": [
        "MD-7-10"
      ],
      "chapter": "M07",
      "chapter_name": "嵌套循环",
      "title": "百钱百鸡",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "tracing"
      ],
      "knowledge": [
        "双重循环的行列关系",
        "图形打印的空格/星号公式",
        "循环内 break 的作用范围",
        "二维数组初始化",
        "穷举法。"
      ],
      "prerequisites": [],
      "stem": "公鸡 5 钱一只，母鸡 3 钱一只，小鸡 1 钱三只。100 钱买 100 只鸡，输出所有方案（公鸡、母鸡、小鸡数量）。",
      "input_spec": "无",
      "output_spec": "4 行方案",
      "constraints": [
        "用两重循环穷举公鸡与母鸡，小鸡由数量差算出；第三层循环能不用就不用，并说明理由。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "7-10"
    },
    {
      "id": "CG-M07-11",
      "legacy_ids": [
        "MD-7-11"
      ],
      "chapter": "M07",
      "chapter_name": "嵌套循环",
      "title": "沙漏图形",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "tracing"
      ],
      "knowledge": [
        "双重循环的行列关系",
        "图形打印的空格/星号公式",
        "循环内 break 的作用范围",
        "二维数组初始化",
        "穷举法。"
      ],
      "prerequisites": [],
      "stem": "读入奇数 n，先输出一个倒三角再接一个正三角，形成沙漏；中间行只有 1 个星号。",
      "input_spec": "5",
      "output_spec": "9 行沙漏",
      "constraints": [
        "上下两部分共用同一套空格/星号公式；n <= 0 或偶数时输出 invalid。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "7-11"
    },
    {
      "id": "CG-M08-01",
      "legacy_ids": [
        "MD-8-01"
      ],
      "chapter": "M08",
      "chapter_name": "函数与递归",
      "title": "两个最简单的函数",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "algorithm"
      ],
      "knowledge": [
        "函数定义/声明/调用",
        "值传递与地址传递",
        "数组作为参数",
        "static 局部变量",
        "递归出口与递归式",
        "递归转迭代。"
      ],
      "prerequisites": [],
      "stem": "写 int add(int a, int b) 返回两数之和，int sumto(int n) 用循环返回 1+…+n；main 中输出 add(3, 5) 与 sumto(100)。",
      "input_spec": "无",
      "output_spec": "8 与 5050",
      "constraints": [
        "每个函数只做一件事；sumto(0) 返回 0。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "8-01"
    },
    {
      "id": "CG-M08-02",
      "legacy_ids": [
        "MD-8-02"
      ],
      "chapter": "M08",
      "chapter_name": "函数与递归",
      "title": "值传递与地址传递",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "algorithm"
      ],
      "knowledge": [
        "函数定义/声明/调用",
        "值传递与地址传递",
        "数组作为参数",
        "static 局部变量",
        "递归出口与递归式",
        "递归转迭代。"
      ],
      "prerequisites": [],
      "stem": "写 void swap_bad(int a, int b) 与 void swap_ok(int *a, int *b)；main 中先调前者再调后者，各输出一次。",
      "input_spec": "无（写死 x=1, y=2）",
      "output_spec": "1 2（没换成）与 2 1（换成）",
      "constraints": [
        "解释形参是实参的副本；swap_ok 内部必须解引用。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "8-02"
    },
    {
      "id": "CG-M08-03",
      "legacy_ids": [
        "MD-8-03"
      ],
      "chapter": "M08",
      "chapter_name": "函数与递归",
      "title": "数组传参",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "algorithm"
      ],
      "knowledge": [
        "函数定义/声明/调用",
        "值传递与地址传递",
        "数组作为参数",
        "static 局部变量",
        "递归出口与递归式",
        "递归转迭代。"
      ],
      "prerequisites": [],
      "stem": "写 int maxarray(int a[], int n) 与 double average(int a[], int n)；对 {-3, -9, -1, -7} 输出最大值与平均值。",
      "input_spec": "无",
      "output_spec": "-1 与 -5.00",
      "constraints": [
        "数组长度必须单独传；解释函数内 sizeof(a) 为什么不是数组总字节数。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "8-03"
    },
    {
      "id": "CG-M08-04",
      "legacy_ids": [
        "MD-8-04"
      ],
      "chapter": "M08",
      "chapter_name": "函数与递归",
      "title": "static 局部变量",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "algorithm"
      ],
      "knowledge": [
        "函数定义/声明/调用",
        "值传递与地址传递",
        "数组作为参数",
        "static 局部变量",
        "递归出口与递归式",
        "递归转迭代。"
      ],
      "prerequisites": [],
      "stem": "写 int counter(void)，内部用 static int c = 0; 每次调用自增并返回；main 调用三次输出三个值。",
      "input_spec": "无",
      "output_spec": "1、2、3",
      "constraints": [
        "再写一个不用 static 的版本对比输出；说明静态局部变量的生命周期与作用域。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "8-04"
    },
    {
      "id": "CG-M08-05",
      "legacy_ids": [
        "MD-8-05"
      ],
      "chapter": "M08",
      "chapter_name": "函数与递归",
      "title": "函数原型与定义顺序",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "algorithm"
      ],
      "knowledge": [
        "函数定义/声明/调用",
        "值传递与地址传递",
        "数组作为参数",
        "static 局部变量",
        "递归出口与递归式",
        "递归转迭代。"
      ],
      "prerequisites": [],
      "stem": "把函数定义写在 main 之后，通过函数原型让编译器提前知道签名；实现 int is_even(int) 与 int is_odd(int)，后者调用前者。",
      "input_spec": "7",
      "output_spec": "odd",
      "constraints": [
        "原型必须写在文件顶部；说明不写原型时 C99 之后会发生什么。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "8-05"
    },
    {
      "id": "CG-M08-06",
      "legacy_ids": [
        "MD-8-06"
      ],
      "chapter": "M08",
      "chapter_name": "函数与递归",
      "title": "递归阶乘",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "algorithm"
      ],
      "knowledge": [
        "函数定义/声明/调用",
        "值传递与地址传递",
        "数组作为参数",
        "static 局部变量",
        "递归出口与递归式",
        "递归转迭代。"
      ],
      "prerequisites": [],
      "stem": "用递归写 long long fact(int n) 计算 n!（n ≤ 20），输出 fact(5) 与 fact(20)。",
      "input_spec": "无",
      "output_spec": "120 与 2432902008176640000",
      "constraints": [
        "递归出口 n <= 1 返回 1；说明为什么 int 存不下 20!。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "8-06"
    },
    {
      "id": "CG-M08-07",
      "legacy_ids": [
        "MD-8-07"
      ],
      "chapter": "M08",
      "chapter_name": "函数与递归",
      "title": "递归斐波那契与记忆化",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "algorithm"
      ],
      "knowledge": [
        "函数定义/声明/调用",
        "值传递与地址传递",
        "数组作为参数",
        "static 局部变量",
        "递归出口与递归式",
        "递归转迭代。"
      ],
      "prerequisites": [],
      "stem": "用朴素递归写 fib(n) 输出 fib(10)；再改为带记忆化的版本，使 fib(40) 能在 1 秒内算出。",
      "input_spec": "无",
      "output_spec": "55 与 102334155",
      "constraints": [
        "记忆化用 static long long memo[41]，未算过标记为 -1；说明朴素递归的调用次数为什么是指数级。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "8-07"
    },
    {
      "id": "CG-M08-08",
      "legacy_ids": [
        "MD-8-08"
      ],
      "chapter": "M08",
      "chapter_name": "函数与递归",
      "title": "递归求最大公约数",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "algorithm"
      ],
      "knowledge": [
        "函数定义/声明/调用",
        "值传递与地址传递",
        "数组作为参数",
        "static 局部变量",
        "递归出口与递归式",
        "递归转迭代。"
      ],
      "prerequisites": [],
      "stem": "用递归写 int gcd(int a, int b)，公式 gcd(a,b) = gcd(b, a%b)，出口 b == 0 返回 a。",
      "input_spec": "48 18",
      "output_spec": "6",
      "constraints": [
        "先处理负数与 0；再写一个非递归版本，两个结果一致。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "8-08"
    },
    {
      "id": "CG-M08-09",
      "legacy_ids": [
        "MD-8-09"
      ],
      "chapter": "M08",
      "chapter_name": "函数与递归",
      "title": "汉诺塔",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "algorithm"
      ],
      "knowledge": [
        "函数定义/声明/调用",
        "值传递与地址传递",
        "数组作为参数",
        "static 局部变量",
        "递归出口与递归式",
        "递归转迭代。"
      ],
      "prerequisites": [],
      "stem": "用递归写 void hanoi(int n, char from, char to, char via)，输出每一步移动与总步数；n = 3。",
      "input_spec": "3",
      "output_spec": "7 行移动步骤，最后一行 moves=7",
      "constraints": [
        "三根柱命名为 A、B、C；步数不得用计数器以外的公式凑；说明 n 增大一倍步数如何变化。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "8-09"
    },
    {
      "id": "CG-M08-10",
      "legacy_ids": [
        "MD-8-10"
      ],
      "chapter": "M08",
      "chapter_name": "函数与递归",
      "title": "递归拆位与进制转换",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "algorithm"
      ],
      "knowledge": [
        "函数定义/声明/调用",
        "值传递与地址传递",
        "数组作为参数",
        "static 局部变量",
        "递归出口与递归式",
        "递归转迭代。"
      ],
      "prerequisites": [],
      "stem": "用递归写 int digits(int n) 返回十进制位数，以及 void to_binary(unsigned n) 输出二进制。",
      "input_spec": "1234",
      "output_spec": "4 与 10011010010",
      "constraints": [
        "digits(0) 必须返回 1；to_binary(0) 输出 0；不得用数组存位。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "8-10"
    },
    {
      "id": "CG-M08-11",
      "legacy_ids": [
        "MD-8-11"
      ],
      "chapter": "M08",
      "chapter_name": "函数与递归",
      "title": "递归全排列",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "algorithm"
      ],
      "knowledge": [
        "函数定义/声明/调用",
        "值传递与地址传递",
        "数组作为参数",
        "static 局部变量",
        "递归出口与递归式",
        "递归转迭代。"
      ],
      "prerequisites": [],
      "stem": "用递归输出 1、2、3 的全排列，每个排列一行。",
      "input_spec": "无",
      "output_spec": "6 行",
      "constraints": [
        "用交换法回溯，交换后必须换回来；说明递归树有多少个叶子。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "8-11"
    },
    {
      "id": "CG-M09-01",
      "legacy_ids": [
        "MD-9-01"
      ],
      "chapter": "M09",
      "chapter_name": "数组（一维/二维）",
      "title": "逆序输出",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "数组定义与初始化",
        "下标越界",
        "遍历与统计",
        "前缀和",
        "去重",
        "二分查找"
      ],
      "prerequisites": [],
      "stem": "读入 5 个整数存入数组，按逆序输出，数字间一个空格。",
      "input_spec": "1 2 3 4 5",
      "output_spec": "5 4 3 2 1",
      "constraints": [
        "必须先存后倒着遍历，不得边读边打。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "9-01"
    },
    {
      "id": "CG-M09-02",
      "legacy_ids": [
        "MD-9-02"
      ],
      "chapter": "M09",
      "chapter_name": "数组（一维/二维）",
      "title": "和与平均值",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "数组定义与初始化",
        "下标越界",
        "遍历与统计",
        "前缀和",
        "去重",
        "二分查找"
      ],
      "prerequisites": [],
      "stem": "用数组 {3, 7, 1, 9, 5} 求元素之和与平均值（两位小数）。",
      "input_spec": "无",
      "output_spec": "sum=25、avg=5.00",
      "constraints": [
        "平均值必须转 double；再用 sizeof 算出元素个数，不硬编码 5。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "9-02"
    },
    {
      "id": "CG-M09-03",
      "legacy_ids": [
        "MD-9-03"
      ],
      "chapter": "M09",
      "chapter_name": "数组（一维/二维）",
      "title": "最大值与下标",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "数组定义与初始化",
        "下标越界",
        "遍历与统计",
        "前缀和",
        "去重",
        "二分查找"
      ],
      "prerequisites": [],
      "stem": "找出 {4, 9, 2, 7, 9, 5} 中最大元素及其下标（有重复时输出第一个）。",
      "input_spec": "无",
      "output_spec": "max=9 index=1",
      "constraints": [
        "初始最大值取 a[0] 而不是 0；说明为什么取 0 在全是负数时会错。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "9-03"
    },
    {
      "id": "CG-M09-04",
      "legacy_ids": [
        "MD-9-04"
      ],
      "chapter": "M09",
      "chapter_name": "数组（一维/二维）",
      "title": "前缀和",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "数组定义与初始化",
        "下标越界",
        "遍历与统计",
        "前缀和",
        "去重",
        "二分查找"
      ],
      "prerequisites": [],
      "stem": "对 {1, 2, 3, 4} 求前缀和数组（每个位置是它及之前所有元素之和），用一遍循环输出。",
      "input_spec": "无",
      "output_spec": "1 3 6 10",
      "constraints": [
        "时间 O(n)；说明前缀和能用来做什么（举一个区间求和例子）。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "9-04"
    },
    {
      "id": "CG-M09-05",
      "legacy_ids": [
        "MD-9-05"
      ],
      "chapter": "M09",
      "chapter_name": "数组（一维/二维）",
      "title": "去重并保持顺序",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "数组定义与初始化",
        "下标越界",
        "遍历与统计",
        "前缀和",
        "去重",
        "二分查找"
      ],
      "prerequisites": [],
      "stem": "读入 n（≤ 20）个整数，删除重复值，按首次出现的顺序输出。",
      "input_spec": "5 换行 3 1 3 2 1",
      "output_spec": "3 1 2",
      "constraints": [
        "用双循环判断是否出现过；不得先排序；说明时间复杂度。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "9-05"
    },
    {
      "id": "CG-M09-06",
      "legacy_ids": [
        "MD-9-06"
      ],
      "chapter": "M09",
      "chapter_name": "数组（一维/二维）",
      "title": "二分查找",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "数组定义与初始化",
        "下标越界",
        "遍历与统计",
        "前缀和",
        "去重",
        "二分查找"
      ],
      "prerequisites": [],
      "stem": "读入一个已升序的数组（长度 n ≤ 20）与目标 x，用二分查找返回下标，找不到输出 -1。",
      "input_spec": "5 / 1 3 5 7 9 / 7",
      "output_spec": "3",
      "constraints": [
        "用 lo <= hi 与 mid = lo + (hi - lo) / 2；说明为什么不用 (lo + hi) / 2。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "9-06"
    },
    {
      "id": "CG-M09-07",
      "legacy_ids": [
        "MD-9-07"
      ],
      "chapter": "M09",
      "chapter_name": "数组（一维/二维）",
      "title": "冒泡排序与交换次数",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "数组定义与初始化",
        "下标越界",
        "遍历与统计",
        "前缀和",
        "去重",
        "二分查找"
      ],
      "prerequisites": [],
      "stem": "对 {5, 2, 9, 1, 5, 6} 用冒泡排序从小到大排序，输出结果与总交换次数。",
      "input_spec": "无",
      "output_spec": "1 2 5 5 6 9 与交换次数",
      "constraints": [
        "外层循环可以加「本轮无交换则提前结束」的优化；说明排序是否稳定。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "9-07"
    },
    {
      "id": "CG-M09-08",
      "legacy_ids": [
        "MD-9-08"
      ],
      "chapter": "M09",
      "chapter_name": "数组（一维/二维）",
      "title": "二维数组的行和与列和",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "数组定义与初始化",
        "下标越界",
        "遍历与统计",
        "前缀和",
        "去重",
        "二分查找"
      ],
      "prerequisites": [],
      "stem": "定义一个 3×4 的二维数组并自行初始化，输出每一行的和与每一列的和。",
      "input_spec": "无",
      "output_spec": "3 行行和、4 行列和",
      "constraints": [
        "行列和分别用两个循环计算；说明为什么列和不能在一次行遍历里直接输出。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "9-08"
    },
    {
      "id": "CG-M09-09",
      "legacy_ids": [
        "MD-9-09"
      ],
      "chapter": "M09",
      "chapter_name": "数组（一维/二维）",
      "title": "矩阵转置",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "数组定义与初始化",
        "下标越界",
        "遍历与统计",
        "前缀和",
        "去重",
        "二分查找"
      ],
      "prerequisites": [],
      "stem": "把 3×2 的矩阵 {{1,2},{3,4},{5,6}} 转置成 2×3，按行输出。",
      "input_spec": "无",
      "output_spec": "1 3 5 与 2 4 6",
      "constraints": [
        "结果存到另一个数组；说明原地转置只对方阵可行。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "9-09"
    },
    {
      "id": "CG-M09-10",
      "legacy_ids": [
        "MD-9-10"
      ],
      "chapter": "M09",
      "chapter_name": "数组（一维/二维）",
      "title": "井字棋判定",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "数组定义与初始化",
        "下标越界",
        "遍历与统计",
        "前缀和",
        "去重",
        "二分查找"
      ],
      "prerequisites": [],
      "stem": "读入 3×3 的 0/1 矩阵，判断行、列、两条对角线是否有三连，输出 1 wins、0 wins 或 draw。",
      "input_spec": "3 行，每行 3 个 0/1",
      "output_spec": "三种结果之一",
      "constraints": [
        "八条线的检查写成循环或独立判断均可；说明平局与「非法棋局」的区别。"
      ],
      "examples": [
        {
          "input": "1 1 1 / 0 0 1 / 0 1 0",
          "output": "1 wins"
        }
      ],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "9-10"
    },
    {
      "id": "CG-M09-11",
      "legacy_ids": [
        "MD-9-11"
      ],
      "chapter": "M09",
      "chapter_name": "数组（一维/二维）",
      "title": "数组循环右移",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "数组定义与初始化",
        "下标越界",
        "遍历与统计",
        "前缀和",
        "去重",
        "二分查找"
      ],
      "prerequisites": [],
      "stem": "读入 n（≤ 20）与 k，把数组循环右移 k 位后输出。",
      "input_spec": "5 / 1 2 3 4 5 / 2",
      "output_spec": "4 5 1 2 3",
      "constraints": [
        "k 先对 n 取模；用额外数组实现，再挑战原地三次翻转的写法。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "9-11"
    },
    {
      "id": "CG-M10-01",
      "legacy_ids": [
        "MD-10-01"
      ],
      "chapter": "M10",
      "chapter_name": "字符数组与字符串",
      "title": "sizeof 与 strlen",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "'\\0' 结尾",
        "sizeof 与 strlen",
        "手写字符串函数",
        "双指针",
        "有界操作防越界",
        "字符串与数值互转"
      ],
      "prerequisites": [],
      "stem": "定义 char s[] = \"hello\";，输出 sizeof(s)、strlen(s)、s[0]、s[5]（用 %d 看结尾字符）。",
      "input_spec": "无",
      "output_spec": "6、5、104、0",
      "constraints": [
        "说明 sizeof 在编译期算、strlen 运行期数到 '\\0' 为止；char *p = \"hello\" 时 sizeof(p) 又是多少。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "10-01"
    },
    {
      "id": "CG-M10-02",
      "legacy_ids": [
        "MD-10-02"
      ],
      "chapter": "M10",
      "chapter_name": "字符数组与字符串",
      "title": "手写 strlen 与原地反转",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "'\\0' 结尾",
        "sizeof 与 strlen",
        "手写字符串函数",
        "双指针",
        "有界操作防越界",
        "字符串与数值互转"
      ],
      "prerequisites": [],
      "stem": "不用 string.h，自己求字符串长度并把字符串原地反转。",
      "input_spec": "hello",
      "output_spec": "len=5 与 olleh",
      "constraints": [
        "反转用双指针交换；不得申请新数组；输入为空串时输出 len=0 且不崩。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "10-02"
    },
    {
      "id": "CG-M10-03",
      "legacy_ids": [
        "MD-10-03"
      ],
      "chapter": "M10",
      "chapter_name": "字符数组与字符串",
      "title": "手写 strcmp",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "'\\0' 结尾",
        "sizeof 与 strlen",
        "手写字符串函数",
        "双指针",
        "有界操作防越界",
        "字符串与数值互转"
      ],
      "prerequisites": [],
      "stem": "不用 strcmp，自己实现字符串比较：输入两个单词，按字典序输出 less、equal 或 greater。",
      "input_spec": "apple banana",
      "output_spec": "less",
      "constraints": [
        "逐字符比较，遇到不同就返回差值符号；说明为什么不能直接比较两个数组名。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "10-03"
    },
    {
      "id": "CG-M10-04",
      "legacy_ids": [
        "MD-10-04"
      ],
      "chapter": "M10",
      "chapter_name": "字符数组与字符串",
      "title": "大小写互换",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "'\\0' 结尾",
        "sizeof 与 strlen",
        "手写字符串函数",
        "双指针",
        "有界操作防越界",
        "字符串与数值互转"
      ],
      "prerequisites": [],
      "stem": "读入一行，把大写字母转小写、小写转大写，其他字符不变，输出结果。",
      "input_spec": "Hello, World 2024!",
      "output_spec": "hELLO, wORLD 2024!",
      "constraints": [
        "用 isupper/islower 或手写范围判断；不得用 strupr 这类非标准函数。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "10-04"
    },
    {
      "id": "CG-M10-05",
      "legacy_ids": [
        "MD-10-05"
      ],
      "chapter": "M10",
      "chapter_name": "字符数组与字符串",
      "title": "回文判断",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "'\\0' 结尾",
        "sizeof 与 strlen",
        "手写字符串函数",
        "双指针",
        "有界操作防越界",
        "字符串与数值互转"
      ],
      "prerequisites": [],
      "stem": "判断输入的单词是否回文（忽略大小写），输出 yes 或 no；要求双指针从两端向中间比较。",
      "input_spec": "Level",
      "output_spec": "yes",
      "constraints": [
        "只用下标或指针，不申请新串；空串视为回文。"
      ],
      "examples": [
        {
          "input": "hello",
          "output": "no；A → yes"
        }
      ],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "10-05"
    },
    {
      "id": "CG-M10-06",
      "legacy_ids": [
        "MD-10-06"
      ],
      "chapter": "M10",
      "chapter_name": "字符数组与字符串",
      "title": "统计单词个数",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "'\\0' 结尾",
        "sizeof 与 strlen",
        "手写字符串函数",
        "双指针",
        "有界操作防越界",
        "字符串与数值互转"
      ],
      "prerequisites": [],
      "stem": "读入一行英文，统计单词个数：以空格分隔，连续空格算一个分隔符，首尾空格忽略。",
      "input_spec": "hello   world  again",
      "output_spec": "3",
      "constraints": [
        "用状态标记「当前是否在单词内」；不得用 strtok 之外的非标准函数，用不用 strtok 都可。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "10-06"
    },
    {
      "id": "CG-M10-07",
      "legacy_ids": [
        "MD-10-07"
      ],
      "chapter": "M10",
      "chapter_name": "字符数组与字符串",
      "title": "有界拼接",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "'\\0' 结尾",
        "sizeof 与 strlen",
        "手写字符串函数",
        "双指针",
        "有界操作防越界",
        "字符串与数值互转"
      ],
      "prerequisites": [],
      "stem": "把两个字符串拼到只有 10 字节的目标缓冲区，超长时截断而不是越界崩溃。",
      "input_spec": "hello 与 world!!!",
      "output_spec": "截断后的 9 个字符加结尾符",
      "constraints": [
        "用 strncat 或手动限制长度；必须保证目标串以 '\\0' 结尾；说明 strcat 为什么会溢出。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "10-07"
    },
    {
      "id": "CG-M10-08",
      "legacy_ids": [
        "MD-10-08"
      ],
      "chapter": "M10",
      "chapter_name": "字符数组与字符串",
      "title": "拆分 name,age",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "'\\0' 结尾",
        "sizeof 与 strlen",
        "手写字符串函数",
        "双指针",
        "有界操作防越界",
        "字符串与数值互转"
      ],
      "prerequisites": [],
      "stem": "读入 姓名,年龄 形式的一行（如 Tom,19），拆成两个字符串分别输出，再把年龄转整数加 1 输出。",
      "input_spec": "Tom,19",
      "output_spec": "name=Tom、age=20",
      "constraints": [
        "用 strchr 找逗号或自己遍历；用 strtol 或 atoi 转换；没有逗号时输出 bad record。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "10-08"
    },
    {
      "id": "CG-M10-09",
      "legacy_ids": [
        "MD-10-09"
      ],
      "chapter": "M10",
      "chapter_name": "字符数组与字符串",
      "title": "删除指定字符",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "'\\0' 结尾",
        "sizeof 与 strlen",
        "手写字符串函数",
        "双指针",
        "有界操作防越界",
        "字符串与数值互转"
      ],
      "prerequisites": [],
      "stem": "读入一行与一个字符，删除行中所有该字符，输出结果。",
      "input_spec": "banana 与 a",
      "output_spec": "bnn",
      "constraints": [
        "原地覆盖，用读写两个下标；不得申请第二个数组。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "10-09"
    },
    {
      "id": "CG-M10-10",
      "legacy_ids": [
        "MD-10-10"
      ],
      "chapter": "M10",
      "chapter_name": "字符数组与字符串",
      "title": "整数转字符串",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "'\\0' 结尾",
        "sizeof 与 strlen",
        "手写字符串函数",
        "双指针",
        "有界操作防越界",
        "字符串与数值互转"
      ],
      "prerequisites": [],
      "stem": "把整数 -1234 转成字符串输出，不用 sprintf，要支持负数与 0。",
      "input_spec": "-1234",
      "output_spec": "-1234",
      "constraints": [
        "先取绝对值逐位取模存入临时数组再反转；说明 INT_MIN 取绝对值会溢出，如何处理。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "10-10"
    },
    {
      "id": "CG-M10-11",
      "legacy_ids": [
        "MD-10-11"
      ],
      "chapter": "M10",
      "chapter_name": "字符数组与字符串",
      "title": "统计子串出现次数",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "'\\0' 结尾",
        "sizeof 与 strlen",
        "手写字符串函数",
        "双指针",
        "有界操作防越界",
        "字符串与数值互转"
      ],
      "prerequisites": [],
      "stem": "读入一个主串与一个子串（都不含空格），输出子串出现的次数（可重叠）。",
      "input_spec": "aaaa 与 aa",
      "output_spec": "3",
      "constraints": [
        "可重叠计数时每次只前进 1 个字符；说明不重叠版本会输出几。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "10-11"
    },
    {
      "id": "CG-M11-01",
      "legacy_ids": [
        "MD-11-01"
      ],
      "chapter": "M11",
      "chapter_name": "指针",
      "title": "指针基础",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "取地址与解引用",
        "指针与数组",
        "指针作为函数参数",
        "指针算术与步长",
        "多级指针",
        "const 与指针"
      ],
      "prerequisites": [],
      "stem": "定义 int x = 10;，用指针 p 指向它，分别输出 x、*p、&x（%p）与 sizeof(p)。",
      "input_spec": "无",
      "output_spec": "10、10、地址、8（64 位环境）",
      "constraints": [
        "说明 *p 与 &x 是互逆操作；sizeof(p) 是地址宽度不是 int 宽度。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "11-01"
    },
    {
      "id": "CG-M11-02",
      "legacy_ids": [
        "MD-11-02"
      ],
      "chapter": "M11",
      "chapter_name": "指针",
      "title": "通过指针修改实参",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "取地址与解引用",
        "指针与数组",
        "指针作为函数参数",
        "指针算术与步长",
        "多级指针",
        "const 与指针"
      ],
      "prerequisites": [],
      "stem": "写 void change(int *x) { *x += 5; }，main 中 int a = 10; change(&a); 后输出 a。",
      "input_spec": "无",
      "output_spec": "15",
      "constraints": [
        "再写一个 void change_bad(int x) 对比；说明为什么必须传地址。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "11-02"
    },
    {
      "id": "CG-M11-03",
      "legacy_ids": [
        "MD-11-03"
      ],
      "chapter": "M11",
      "chapter_name": "指针",
      "title": "指针遍历数组求和",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "取地址与解引用",
        "指针与数组",
        "指针作为函数参数",
        "指针算术与步长",
        "多级指针",
        "const 与指针"
      ],
      "prerequisites": [],
      "stem": "用指针遍历 {1, 2, 3, 4, 5} 求和，输出 15。",
      "input_spec": "无",
      "output_spec": "15",
      "constraints": [
        "用 int *p = a; for (; p < a + 5; ++p)；说明 a + 5 是尾后指针，不能解引用。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "11-03"
    },
    {
      "id": "CG-M11-04",
      "legacy_ids": [
        "MD-11-04"
      ],
      "chapter": "M11",
      "chapter_name": "指针",
      "title": "四种等价写法",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "取地址与解引用",
        "指针与数组",
        "指针作为函数参数",
        "指针算术与步长",
        "多级指针",
        "const 与指针"
      ],
      "prerequisites": [],
      "stem": "int a[3] = {10, 20, 30}; int *p = a;，分别用 *p、p[0]、*a、a[0] 输出第一个元素，再输出 *(p+2) 与 p[2]。",
      "input_spec": "无",
      "output_spec": "四个 10 与两个 30",
      "constraints": [
        "说明 p[i] 等价于 *(p+i)；数组名在表达式中退化为首元素地址。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "11-04"
    },
    {
      "id": "CG-M11-05",
      "legacy_ids": [
        "MD-11-05"
      ],
      "chapter": "M11",
      "chapter_name": "指针",
      "title": "指针返回多个结果",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "取地址与解引用",
        "指针与数组",
        "指针作为函数参数",
        "指针算术与步长",
        "多级指针",
        "const 与指针"
      ],
      "prerequisites": [],
      "stem": "写 void minmax(int a[], int n, int *min, int *max)，对 {4, 1, 9, 3} 输出最小值与最大值。",
      "input_spec": "无",
      "output_spec": "min=1 max=9",
      "constraints": [
        "调用方先定义两个变量取地址传入；n <= 0 时函数直接返回并不改动输出参数。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "11-05"
    },
    {
      "id": "CG-M11-06",
      "legacy_ids": [
        "MD-11-06"
      ],
      "chapter": "M11",
      "chapter_name": "指针",
      "title": "商与余数",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "取地址与解引用",
        "指针与数组",
        "指针作为函数参数",
        "指针算术与步长",
        "多级指针",
        "const 与指针"
      ],
      "prerequisites": [],
      "stem": "写 void divmod(int a, int b, int *q, int *r)，通过指针返回商和余数；divmod(17, 5, &q, &r) 后输出。",
      "input_spec": "无",
      "output_spec": "q=3 r=2",
      "constraints": [
        "b == 0 时不能除；说明负数的商与余数在 C99 之后的取整规则。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "11-06"
    },
    {
      "id": "CG-M11-07",
      "legacy_ids": [
        "MD-11-07"
      ],
      "chapter": "M11",
      "chapter_name": "指针",
      "title": "指针算术的步长",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "取地址与解引用",
        "指针与数组",
        "指针作为函数参数",
        "指针算术与步长",
        "多级指针",
        "const 与指针"
      ],
      "prerequisites": [],
      "stem": "char *p 与 int *q 分别指向同类型数组首元素，输出 p+1 - p 与 (char *)(q+1) - (char *)q。",
      "input_spec": "无",
      "output_spec": "1 与 4",
      "constraints": [
        "说明指针减法先按元素个数折算；强转成 char * 后按字节算。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "11-07"
    },
    {
      "id": "CG-M11-08",
      "legacy_ids": [
        "MD-11-08"
      ],
      "chapter": "M11",
      "chapter_name": "指针",
      "title": "三个地址是否相同",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "取地址与解引用",
        "指针与数组",
        "指针作为函数参数",
        "指针算术与步长",
        "多级指针",
        "const 与指针"
      ],
      "prerequisites": [],
      "stem": "int a[10]，用 %p 输出 &a、a、&a[0]，再输出 (char *)&a 与 (char *)(&a + 1) 的差。",
      "input_spec": "无",
      "output_spec": "前三个地址相同，最后一个差为 40",
      "constraints": [
        "说明 &a 的类型是「数组指针」，+1 跳过整个数组。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "11-08"
    },
    {
      "id": "CG-M11-09",
      "legacy_ids": [
        "MD-11-09"
      ],
      "chapter": "M11",
      "chapter_name": "指针",
      "title": "指针数组与数组指针",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "取地址与解引用",
        "指针与数组",
        "指针作为函数参数",
        "指针算术与步长",
        "多级指针",
        "const 与指针"
      ],
      "prerequisites": [],
      "stem": "定义 const char *names[] = {\"Tom\", \"Jerry\", \"Lucy\"}; 遍历输出每个字符串与长度；再定义 int (*row)[4] 指向二维数组的一行并输出该行元素。",
      "input_spec": "无",
      "output_spec": "三行姓名与长度，一行四个整数",
      "constraints": [
        "说清 char *names[3] 与 char (*names)[3] 的区别；用 sizeof 验证。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "11-09"
    },
    {
      "id": "CG-M11-10",
      "legacy_ids": [
        "MD-11-10"
      ],
      "chapter": "M11",
      "chapter_name": "指针",
      "title": "返回局部数组的地址",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "取地址与解引用",
        "指针与数组",
        "指针作为函数参数",
        "指针算术与步长",
        "多级指针",
        "const 与指针"
      ],
      "prerequisites": [],
      "stem": "下面的函数返回局部数组地址，调用后打印是未定义行为。请说明为什么危险，并给出两种正确写法（static 数组 / 调用者传缓冲区）。",
      "input_spec": "无",
      "output_spec": "两种正确写法各自能打印 Tom",
      "constraints": [
        "第一种用 static，第二种改成 void get_name(char *out, size_t n)；说明栈帧销毁后那块内存的状态。"
      ],
      "examples": [],
      "code_block": "char *get_name(void) {\n    char buf[16] = \"Tom\";\n    return buf;\n}",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "11-10"
    },
    {
      "id": "CG-M11-11",
      "legacy_ids": [
        "MD-11-11"
      ],
      "chapter": "M11",
      "chapter_name": "指针",
      "title": "二级指针与 const 三种写法",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "取地址与解引用",
        "指针与数组",
        "指针作为函数参数",
        "指针算术与步长",
        "多级指针",
        "const 与指针"
      ],
      "prerequisites": [],
      "stem": "写 void set_null(int **pp) 把调用者的指针置空；再写三种 const 指针声明并解释区别：const int *p、int *const p、const int *const p。",
      "input_spec": "无",
      "output_spec": "置空后打印 p is NULL；三种声明各配一行注释",
      "constraints": [
        "set_null 必须传 &p；说明哪种写法指针本身不能改、哪种指向的值不能改。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "11-11"
    },
    {
      "id": "CG-M12-01",
      "legacy_ids": [
        "MD-12-01"
      ],
      "chapter": "M12",
      "chapter_name": "位运算",
      "title": "输出 8 位二进制",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "concept",
        "implementation"
      ],
      "knowledge": [
        "按位与/或/异或/取反",
        "移位",
        "掩码与置位清位",
        "无符号回绕",
        "位运算优先级",
        "二进制输出"
      ],
      "prerequisites": [],
      "stem": "读入 0–255 的整数，用位运算从高位到低位输出 8 位二进制。",
      "input_spec": "5",
      "output_spec": "00000101",
      "constraints": [
        "用 (x >> i) & 1 或左移掩码；不得用 itoa；输入越界输出 invalid。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "12-01"
    },
    {
      "id": "CG-M12-02",
      "legacy_ids": [
        "MD-12-02"
      ],
      "chapter": "M12",
      "chapter_name": "位运算",
      "title": "四个位操作宏",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "concept",
        "implementation"
      ],
      "knowledge": [
        "按位与/或/异或/取反",
        "移位",
        "掩码与置位清位",
        "无符号回绕",
        "位运算优先级",
        "二进制输出"
      ],
      "prerequisites": [],
      "stem": "写四个宏 SET_BIT(x,n)、CLEAR_BIT(x,n)、FLIP_BIT(x,n)、TEST_BIT(x,n)，对 x = 0b1010 的 bit0 与 bit1 依次测试。",
      "input_spec": "无",
      "output_spec": "每步操作后的 4 位二进制",
      "constraints": [
        "宏参数必须整体加括号；TEST_BIT 返回 0 或 1，不能返回掩码本身。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "12-02"
    },
    {
      "id": "CG-M12-03",
      "legacy_ids": [
        "MD-12-03"
      ],
      "chapter": "M12",
      "chapter_name": "位运算",
      "title": "统计 1 的个数",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "concept",
        "implementation"
      ],
      "knowledge": [
        "按位与/或/异或/取反",
        "移位",
        "掩码与置位清位",
        "无符号回绕",
        "位运算优先级",
        "二进制输出"
      ],
      "prerequisites": [],
      "stem": "写 int count_bits(unsigned x) 统计二进制中 1 的个数，输出 count_bits(0xF0)。",
      "input_spec": "无",
      "output_spec": "4",
      "constraints": [
        "先写移位版，再写 x &= x - 1 的加速版；说明后者循环次数等于 1 的个数。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "12-03"
    },
    {
      "id": "CG-M12-04",
      "legacy_ids": [
        "MD-12-04"
      ],
      "chapter": "M12",
      "chapter_name": "位运算",
      "title": "判断 2 的幂",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "concept",
        "implementation"
      ],
      "knowledge": [
        "按位与/或/异或/取反",
        "移位",
        "掩码与置位清位",
        "无符号回绕",
        "位运算优先级",
        "二进制输出"
      ],
      "prerequisites": [],
      "stem": "写 int is_pow2(unsigned x) 用 x && !(x & (x - 1)) 判断是否为 2 的幂。",
      "input_spec": "8",
      "output_spec": "yes",
      "constraints": [
        "必须排除 0；说明为什么 x & (x-1) 能清掉最低位的 1。"
      ],
      "examples": [
        {
          "input": "0",
          "output": "no；1 → yes；6 → no"
        }
      ],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "12-04"
    },
    {
      "id": "CG-M12-05",
      "legacy_ids": [
        "MD-12-05"
      ],
      "chapter": "M12",
      "chapter_name": "位运算",
      "title": "异或交换两个数",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "concept",
        "implementation"
      ],
      "knowledge": [
        "按位与/或/异或/取反",
        "移位",
        "掩码与置位清位",
        "无符号回绕",
        "位运算优先级",
        "二进制输出"
      ],
      "prerequisites": [],
      "stem": "不用临时变量，用异或交换两个整数，输入 3 5 输出 5 3。",
      "input_spec": "3 5",
      "output_spec": "5 3",
      "constraints": [
        "再说明两个风险：同一变量自交换会归零、可读性差；给出带临时变量的标准写法。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "12-05"
    },
    {
      "id": "CG-M12-06",
      "legacy_ids": [
        "MD-12-06"
      ],
      "chapter": "M12",
      "chapter_name": "位运算",
      "title": "取高低 16 位",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "concept",
        "implementation"
      ],
      "knowledge": [
        "按位与/或/异或/取反",
        "移位",
        "掩码与置位清位",
        "无符号回绕",
        "位运算优先级",
        "二进制输出"
      ],
      "prerequisites": [],
      "stem": "读入 0x12345678，用移位与掩码分别输出高 16 位与低 16 位（十六进制）。",
      "input_spec": "12345678（用 %x 读）",
      "output_spec": "high=1234 low=5678",
      "constraints": [
        "用 x >> 16 与 x & 0xFFFF；说明右移有符号数时的实现定义问题，改用 unsigned。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "12-06"
    },
    {
      "id": "CG-M12-07",
      "legacy_ids": [
        "MD-12-07"
      ],
      "chapter": "M12",
      "chapter_name": "位运算",
      "title": "8 位循环左移",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "concept",
        "implementation"
      ],
      "knowledge": [
        "按位与/或/异或/取反",
        "移位",
        "掩码与置位清位",
        "无符号回绕",
        "位运算优先级",
        "二进制输出"
      ],
      "prerequisites": [],
      "stem": "写 unsigned rol8(unsigned x, int k) 把 8 位数循环左移 k 位。",
      "input_spec": "129 1（即 0b10000001 左移 1）",
      "output_spec": "3（0b00000011）",
      "constraints": [
        "k 先对 8 取模；只用 8 位有效位；说明普通左移与循环左移在最高位丢失时的差别。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "12-07"
    },
    {
      "id": "CG-M12-08",
      "legacy_ids": [
        "MD-12-08"
      ],
      "chapter": "M12",
      "chapter_name": "位运算",
      "title": "位标志开关",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "concept",
        "implementation"
      ],
      "knowledge": [
        "按位与/或/异或/取反",
        "移位",
        "掩码与置位清位",
        "无符号回绕",
        "位运算优先级",
        "二进制输出"
      ],
      "prerequisites": [],
      "stem": "用 unsigned flags 的 bit0–bit3 表示四个开关，读入四个 0/1 设置它们，再用掩码输出十六进制值与每个开关状态。",
      "input_spec": "1 0 1 1",
      "output_spec": "flags=0x0b 与四行 sw0=1 之类",
      "constraints": [
        "设置用 |=、清除用 &= ~；不得用四个独立变量模拟。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "12-08"
    },
    {
      "id": "CG-M12-09",
      "legacy_ids": [
        "MD-12-09"
      ],
      "chapter": "M12",
      "chapter_name": "位运算",
      "title": "无符号回绕与有符号溢出",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "concept",
        "implementation"
      ],
      "knowledge": [
        "按位与/或/异或/取反",
        "移位",
        "掩码与置位清位",
        "无符号回绕",
        "位运算优先级",
        "二进制输出"
      ],
      "prerequisites": [],
      "stem": "输出 ~0u、5u - 10u、(unsigned)-1 三个值。",
      "input_spec": "无",
      "output_spec": "4294967295、4294967291、4294967295",
      "constraints": [
        "说明无符号运算按模 2³² 回绕是标准行为；有符号溢出则是未定义行为，不能类比。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "12-09"
    },
    {
      "id": "CG-M12-10",
      "legacy_ids": [
        "MD-12-10"
      ],
      "chapter": "M12",
      "chapter_name": "位运算",
      "title": "优先级陷阱",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "concept",
        "implementation"
      ],
      "knowledge": [
        "按位与/或/异或/取反",
        "移位",
        "掩码与置位清位",
        "无符号回绕",
        "位运算优先级",
        "二进制输出"
      ],
      "prerequisites": [],
      "stem": "下面代码本意是「若 x 是 2 的幂则打印 yes」，但 == 优先级高于 &，实际行为不对。请修正并对 x = 8 与 x = 7 各运行一次。",
      "input_spec": "无（写死 8 与 7 各跑一次）",
      "output_spec": "修正后 8 打 yes、7 不打",
      "constraints": [
        "给出加括号的修法；说明原表达式实际被解析成什么。"
      ],
      "examples": [],
      "code_block": "if (x & (x - 1) == 0) printf(\"yes\\n\");",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "12-10"
    },
    {
      "id": "CG-M12-11",
      "legacy_ids": [
        "MD-12-11"
      ],
      "chapter": "M12",
      "chapter_name": "位运算",
      "title": "判断字节序",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "concept",
        "implementation"
      ],
      "knowledge": [
        "按位与/或/异或/取反",
        "移位",
        "掩码与置位清位",
        "无符号回绕",
        "位运算优先级",
        "二进制输出"
      ],
      "prerequisites": [],
      "stem": "用 union { unsigned int i; unsigned char c[4]; } 或 unsigned char * 判断本机是小端还是大端，输出 little 或 big。",
      "input_spec": "无",
      "output_spec": "一行 little（或 big，按实机）",
      "constraints": [
        "把 0x01020304 存入后逐字节按十六进制打印；说明为什么这个结果不可跨平台假设。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "12-11"
    },
    {
      "id": "CG-M13-01",
      "legacy_ids": [
        "MD-13-01"
      ],
      "chapter": "M13",
      "chapter_name": "结构体、共用体与枚举",
      "title": "定义并输出一个学生",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "结构体定义与初始化",
        "结构体指针",
        "结构体数组与排序",
        "内存对齐",
        "typedef",
        "枚举"
      ],
      "prerequisites": [],
      "stem": "定义 struct Student { int id; char name[16]; double score; };，创建一个学生（1001, \"Tom\", 92.5）并输出三个字段。",
      "input_spec": "无",
      "output_spec": "1001 Tom 92.5",
      "constraints": [
        "分别用初始化列表与逐字段赋值各写一次；说明 name 为什么不能用 = 直接赋值字符串。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "13-01"
    },
    {
      "id": "CG-M13-02",
      "legacy_ids": [
        "MD-13-02"
      ],
      "chapter": "M13",
      "chapter_name": "结构体、共用体与枚举",
      "title": "结构体指针传参",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "结构体定义与初始化",
        "结构体指针",
        "结构体数组与排序",
        "内存对齐",
        "typedef",
        "枚举"
      ],
      "prerequisites": [],
      "stem": "写 void raise_score(struct Student *s, double delta) 给学生加分，main 中调用后输出新分数。",
      "input_spec": "无",
      "output_spec": "加分前后的分数",
      "constraints": [
        "函数内用 s->score；说明传结构体本身与传指针在拷贝成本上的差别。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "13-02"
    },
    {
      "id": "CG-M13-03",
      "legacy_ids": [
        "MD-13-03"
      ],
      "chapter": "M13",
      "chapter_name": "结构体、共用体与枚举",
      "title": "结构体数组排序",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "结构体定义与初始化",
        "结构体指针",
        "结构体数组与排序",
        "内存对齐",
        "typedef",
        "枚举"
      ],
      "prerequisites": [],
      "stem": "定义 3 个学生的结构体数组，按分数从高到低排序（整体交换结构体），输出姓名与分数。",
      "input_spec": "无（写死三个学生）",
      "output_spec": "按分数降序三行",
      "constraints": [
        "交换用临时结构体变量；说明为什么不能只交换姓名指针。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "13-03"
    },
    {
      "id": "CG-M13-04",
      "legacy_ids": [
        "MD-13-04"
      ],
      "chapter": "M13",
      "chapter_name": "结构体、共用体与枚举",
      "title": "内存对齐与 sizeof",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "结构体定义与初始化",
        "结构体指针",
        "结构体数组与排序",
        "内存对齐",
        "typedef",
        "枚举"
      ],
      "prerequisites": [],
      "stem": "分别定义 struct A { char c; int i; char d; }; 与 struct B { int i; char c; char d; };，输出两者 sizeof 与各成员偏移（用 offsetof）。",
      "input_spec": "无",
      "output_spec": "sizeof(A)=12、sizeof(B)=8 及偏移表",
      "constraints": [
        "解释填充字节从哪来；说明把 int 放前面为什么能省空间。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "13-04"
    },
    {
      "id": "CG-M13-05",
      "legacy_ids": [
        "MD-13-05"
      ],
      "chapter": "M13",
      "chapter_name": "结构体、共用体与枚举",
      "title": "typedef 与点坐标",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "结构体定义与初始化",
        "结构体指针",
        "结构体数组与排序",
        "内存对齐",
        "typedef",
        "枚举"
      ],
      "prerequisites": [],
      "stem": "用 typedef struct { int x; int y; } Point; 定义点，写 void mid(const Point *a, const Point *b, Point *out) 求中点，输出结果。",
      "input_spec": "无（(0,0) 与 (4,6)）",
      "output_spec": "(2,3)",
      "constraints": [
        "out 用指针返回；const 修饰输入参数；说明 typedef 后为什么不用再写 struct。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "13-05"
    },
    {
      "id": "CG-M13-06",
      "legacy_ids": [
        "MD-13-06"
      ],
      "chapter": "M13",
      "chapter_name": "结构体、共用体与枚举",
      "title": "枚举与星期",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "结构体定义与初始化",
        "结构体指针",
        "结构体数组与排序",
        "内存对齐",
        "typedef",
        "枚举"
      ],
      "prerequisites": [],
      "stem": "定义 enum Weekday { MON = 1, TUE, WED, THU, FRI, SAT, SUN };，写函数把枚举转成英文名，读入 1–7 输出对应名字。",
      "input_spec": "3",
      "output_spec": "WED",
      "constraints": [
        "用 switch 覆盖全部枚举值；说明枚举常量本质是 int，以及越界输入如何处理。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "13-06"
    },
    {
      "id": "CG-M13-07",
      "legacy_ids": [
        "MD-13-07"
      ],
      "chapter": "M13",
      "chapter_name": "结构体、共用体与枚举",
      "title": "手工链表节点",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "结构体定义与初始化",
        "结构体指针",
        "结构体数组与排序",
        "内存对齐",
        "typedef",
        "枚举"
      ],
      "prerequisites": [],
      "stem": "定义自引用结构体 struct Node { int val; struct Node *next; };，手工创建三个节点（10→20→30），遍历输出并释放。",
      "input_spec": "无",
      "output_spec": "10 20 30",
      "constraints": [
        "节点可放栈上，但必须演示「遍历用指针、释放只对 malloc 的内存」；说明为什么栈节点不能 free。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "13-07"
    },
    {
      "id": "CG-M13-08",
      "legacy_ids": [
        "MD-13-08"
      ],
      "chapter": "M13",
      "chapter_name": "结构体、共用体与枚举",
      "title": "union 的字节视图",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "结构体定义与初始化",
        "结构体指针",
        "结构体数组与排序",
        "内存对齐",
        "typedef",
        "枚举"
      ],
      "prerequisites": [],
      "stem": "定义 union U { unsigned int i; unsigned char c[4]; };，把 0x41424344 存入 i，逐字节输出 c 的十六进制与字符。",
      "input_spec": "无",
      "output_spec": "四个字节值（小端机器上为 44 43 42 41，字符 D C B A）",
      "constraints": [
        "明确写出结果依赖字节序；再说明 union 的大小为什么等于最大成员。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "13-08"
    },
    {
      "id": "CG-M13-09",
      "legacy_ids": [
        "MD-13-09"
      ],
      "chapter": "M13",
      "chapter_name": "结构体、共用体与枚举",
      "title": "位域打包开关",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "结构体定义与初始化",
        "结构体指针",
        "结构体数组与排序",
        "内存对齐",
        "typedef",
        "枚举"
      ],
      "prerequisites": [],
      "stem": "用位域定义 struct Flags { unsigned a : 1; unsigned b : 1; unsigned c : 2; unsigned d : 4; };，赋值后输出各字段与 sizeof。",
      "input_spec": "无",
      "output_spec": "字段值与结构体大小",
      "constraints": [
        "说明位域布局由实现定义，不能用于跨平台二进制协议；给出用掩码的替代写法。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "13-09"
    },
    {
      "id": "CG-M13-10",
      "legacy_ids": [
        "MD-13-10"
      ],
      "chapter": "M13",
      "chapter_name": "结构体、共用体与枚举",
      "title": "嵌套结构体",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "结构体定义与初始化",
        "结构体指针",
        "结构体数组与排序",
        "内存对齐",
        "typedef",
        "枚举"
      ],
      "prerequisites": [],
      "stem": "定义 struct Date { int y, m, d; }; 与 struct Student { int id; char name[16]; struct Date birth; };，读入一个学生并输出 Tom 2005-03-08 形式。",
      "input_spec": "1001 Tom 2005 3 8",
      "output_spec": "1001 Tom 2005-03-08",
      "constraints": [
        "成员访问用两级点号；再写函数比较两个日期谁更早。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "13-10"
    },
    {
      "id": "CG-M13-11",
      "legacy_ids": [
        "MD-13-11"
      ],
      "chapter": "M13",
      "chapter_name": "结构体、共用体与枚举",
      "title": "结构体的返回与比较",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "结构体定义与初始化",
        "结构体指针",
        "结构体数组与排序",
        "内存对齐",
        "typedef",
        "枚举"
      ],
      "prerequisites": [],
      "stem": "写 Point make_point(int x, int y) 返回结构体，写 int point_equal(Point a, Point b) 比较两点是否相同；输出 (1,2) 与比较结果。",
      "input_spec": "无",
      "output_spec": "(1,2) 与 equal",
      "constraints": [
        "说明结构体可以按值返回与传参，但大结构体应传 const 指针；不能用 memcmp 比较含填充字节的结构体。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "13-11"
    },
    {
      "id": "CG-M14-01",
      "legacy_ids": [
        "MD-14-01"
      ],
      "chapter": "M14",
      "chapter_name": "动态内存与链表",
      "title": "malloc 分配数组求最大值",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "malloc/calloc/realloc/free",
        "分配失败检查",
        "越界与释放后使用",
        "动态数组扩容",
        "单链表增删改查",
        "链表反转与合并"
      ],
      "prerequisites": [],
      "stem": "读入 n，用 malloc 分配 n 个 int，读入 n 个数，输出最大值，最后 free。",
      "input_spec": "5 换行 3 9 1 7 5",
      "output_spec": "9",
      "constraints": [
        "检查 malloc 是否返回 NULL；n <= 0 时直接返回；只 free 一次。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "14-01"
    },
    {
      "id": "CG-M14-02",
      "legacy_ids": [
        "MD-14-02"
      ],
      "chapter": "M14",
      "chapter_name": "动态内存与链表",
      "title": "calloc 与 malloc 的区别",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "malloc/calloc/realloc/free",
        "分配失败检查",
        "越界与释放后使用",
        "动态数组扩容",
        "单链表增删改查",
        "链表反转与合并"
      ],
      "prerequisites": [],
      "stem": "用 calloc 分配 10 个 int 直接输出全部元素；再用 malloc 做同样的事并输出，对比两者。",
      "input_spec": "无",
      "output_spec": "calloc 10 个 0；malloc 一行不确定值",
      "constraints": [
        "说明 calloc 会清零、malloc 不清零；两块内存都要 free。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "14-02"
    },
    {
      "id": "CG-M14-03",
      "legacy_ids": [
        "MD-14-03"
      ],
      "chapter": "M14",
      "chapter_name": "动态内存与链表",
      "title": "动态数组翻倍扩容",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "malloc/calloc/realloc/free",
        "分配失败检查",
        "越界与释放后使用",
        "动态数组扩容",
        "单链表增删改查",
        "链表反转与合并"
      ],
      "prerequisites": [],
      "stem": "动态数组从容量 2 开始，循环读入整数直到输入 0，容量满就 realloc 翻倍；输出最终元素个数与全部元素。",
      "input_spec": "1 2 3 4 5 0",
      "output_spec": "count=5 与 1 2 3 4 5",
      "constraints": [
        "realloc 必须用临时指针接返回值，失败时保留原指针；说明为什么不能直接 p = realloc(p, ...)。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "14-03"
    },
    {
      "id": "CG-M14-04",
      "legacy_ids": [
        "MD-14-04"
      ],
      "chapter": "M14",
      "chapter_name": "动态内存与链表",
      "title": "越界与释放后使用",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "malloc/calloc/realloc/free",
        "分配失败检查",
        "越界与释放后使用",
        "动态数组扩容",
        "单链表增删改查",
        "链表反转与合并"
      ],
      "prerequisites": [],
      "stem": "下面两段代码分别越界写和 use-after-free。请指出错在哪，给出正确写法，并用 ASan 各跑一次。",
      "input_spec": "无",
      "output_spec": "两段修正版各能正常结束",
      "constraints": [
        "编译加 -fsanitize=address -g；说明 ASan 分别报什么；修正版不得只是删掉出错行。"
      ],
      "examples": [],
      "code_block": "int *a = malloc(5 * sizeof(int));\na[5] = 1;\n\n/* --- 下一段代码 --- */\n\nint *p = malloc(sizeof *p);\nfree(p);\n*p = 1;",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "14-04"
    },
    {
      "id": "CG-M14-05",
      "legacy_ids": [
        "MD-14-05"
      ],
      "chapter": "M14",
      "chapter_name": "动态内存与链表",
      "title": "单链表尾插与释放",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "malloc/calloc/realloc/free",
        "分配失败检查",
        "越界与释放后使用",
        "动态数组扩容",
        "单链表增删改查",
        "链表反转与合并"
      ],
      "prerequisites": [],
      "stem": "实现 push_back（维护 tail 指针）插入 1、2、3，遍历输出，再 free_all 释放全部节点。",
      "input_spec": "无",
      "output_spec": "1 2 3",
      "constraints": [
        "空链表插入第一个节点时 head 与 tail 都要更新；释放后把 head 置 NULL。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "14-05"
    },
    {
      "id": "CG-M14-06",
      "legacy_ids": [
        "MD-14-06"
      ],
      "chapter": "M14",
      "chapter_name": "动态内存与链表",
      "title": "链表头插",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "malloc/calloc/realloc/free",
        "分配失败检查",
        "越界与释放后使用",
        "动态数组扩容",
        "单链表增删改查",
        "链表反转与合并"
      ],
      "prerequisites": [],
      "stem": "实现 void push_front(struct Node **head, int v)，用 malloc 创建节点插到链表头部，依次插入 1、2、3 后遍历。",
      "input_spec": "无",
      "output_spec": "3 2 1",
      "constraints": [
        "必须传二级指针，否则头指针改动传不出去；说明为什么不能只传 head。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "14-06"
    },
    {
      "id": "CG-M14-07",
      "legacy_ids": [
        "MD-14-07"
      ],
      "chapter": "M14",
      "chapter_name": "动态内存与链表",
      "title": "原地反转单链表",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "malloc/calloc/realloc/free",
        "分配失败检查",
        "越界与释放后使用",
        "动态数组扩容",
        "单链表增删改查",
        "链表反转与合并"
      ],
      "prerequisites": [],
      "stem": "实现 struct Node *reverse(struct Node *head) 原地反转，对 1→2→3 输出 3 2 1。",
      "input_spec": "无",
      "output_spec": "3 2 1",
      "constraints": [
        "用 prev/cur/next 三个指针；不得新建节点；说明返回的新头是谁。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "14-07"
    },
    {
      "id": "CG-M14-08",
      "legacy_ids": [
        "MD-14-08"
      ],
      "chapter": "M14",
      "chapter_name": "动态内存与链表",
      "title": "删除所有指定值",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "malloc/calloc/realloc/free",
        "分配失败检查",
        "越界与释放后使用",
        "动态数组扩容",
        "单链表增删改查",
        "链表反转与合并"
      ],
      "prerequisites": [],
      "stem": "实现 void remove_value(struct Node **head, int v)，删除链表中所有值为 v 的节点（可能删头节点）。",
      "input_spec": "1 2 1 3 1 与 1",
      "output_spec": "2 3",
      "constraints": [
        "用二级指针或「哑节点」简化删头；每删一个节点只 free 一次；删空后输出 empty。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "14-08"
    },
    {
      "id": "CG-M14-09",
      "legacy_ids": [
        "MD-14-09"
      ],
      "chapter": "M14",
      "chapter_name": "动态内存与链表",
      "title": "合并两个有序链表",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "malloc/calloc/realloc/free",
        "分配失败检查",
        "越界与释放后使用",
        "动态数组扩容",
        "单链表增删改查",
        "链表反转与合并"
      ],
      "prerequisites": [],
      "stem": "实现 struct Node *merge(struct Node *a, struct Node *b)，合并两个升序链表为一个升序链表（不新建节点，改指针）。",
      "input_spec": "1 3 5 与 2 4 6",
      "output_spec": "1 2 3 4 5 6",
      "constraints": [
        "用哑节点（dummy）简化边界；合并后原两条链表不再单独使用；最后统一释放。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "14-09"
    },
    {
      "id": "CG-M14-10",
      "legacy_ids": [
        "MD-14-10"
      ],
      "chapter": "M14",
      "chapter_name": "动态内存与链表",
      "title": "动态二维数组两种写法",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "malloc/calloc/realloc/free",
        "分配失败检查",
        "越界与释放后使用",
        "动态数组扩容",
        "单链表增删改查",
        "链表反转与合并"
      ],
      "prerequisites": [],
      "stem": "用 malloc 创建 3×4 的二维数组，填 i*4+j 后打印，最后释放。分别实现「连续分配」与「逐行分配」。",
      "input_spec": "无",
      "output_spec": "三行，0 1 2 3 等",
      "constraints": [
        "两种写法的 free 方式不同，逐行分配要先释放每行再释放行指针数组；说明各自优缺点。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "14-10"
    },
    {
      "id": "CG-M14-11",
      "legacy_ids": [
        "MD-14-11"
      ],
      "chapter": "M14",
      "chapter_name": "动态内存与链表",
      "title": "链表排序并释放",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "malloc/calloc/realloc/free",
        "分配失败检查",
        "越界与释放后使用",
        "动态数组扩容",
        "单链表增删改查",
        "链表反转与合并"
      ],
      "prerequisites": [],
      "stem": "读入 n 个整数建链表，用插入排序把链表按升序排好，输出后释放全部节点。",
      "input_spec": "5 换行 4 2 5 1 3",
      "output_spec": "1 2 3 4 5",
      "constraints": [
        "排序只能改指针，不许把值读进数组排完再写回；用 ASan 跑一次，确认无泄漏。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "14-11"
    },
    {
      "id": "CG-M15-01",
      "legacy_ids": [
        "MD-15-01"
      ],
      "chapter": "M15",
      "chapter_name": "文件操作",
      "title": "写入再读出",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "fopen 模式与失败检查",
        "文本读写",
        "fgets/fprintf",
        "二进制读写",
        "fseek/ftell",
        "feof 正确用法"
      ],
      "prerequisites": [],
      "stem": "把 hello\\nworld\\n 写入 out.txt，关闭后以只读方式重新打开，逐字符读出打印到屏幕。",
      "input_spec": "无",
      "output_spec": "hello 与 world 两行",
      "constraints": [
        "两个 fopen 都要判 NULL；写完必须 fclose 再读；说明不关闭可能读到什么。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "15-01"
    },
    {
      "id": "CG-M15-02",
      "legacy_ids": [
        "MD-15-02"
      ],
      "chapter": "M15",
      "chapter_name": "文件操作",
      "title": "统计行数",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "fopen 模式与失败检查",
        "文本读写",
        "fgets/fprintf",
        "二进制读写",
        "fseek/ftell",
        "feof 正确用法"
      ],
      "prerequisites": [],
      "stem": "统计 out.txt 的行数并输出，要求兼容「最后一行没有换行符」的情况。",
      "input_spec": "无（文件内容 hello\\nworld，末尾无换行）",
      "output_spec": "lines=2",
      "constraints": [
        "用 fgets 逐行读计数；说明为什么不能只数 '\\n' 的个数。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "15-02"
    },
    {
      "id": "CG-M15-03",
      "legacy_ids": [
        "MD-15-03"
      ],
      "chapter": "M15",
      "chapter_name": "文件操作",
      "title": "带行号输出",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "fopen 模式与失败检查",
        "文本读写",
        "fgets/fprintf",
        "二进制读写",
        "fseek/ftell",
        "feof 正确用法"
      ],
      "prerequisites": [],
      "stem": "逐行读 out.txt，每行前加行号输出到屏幕（1: hello），超长行截断但不崩。",
      "input_spec": "无",
      "output_spec": "带行号的两行",
      "constraints": [
        "缓冲区固定 128 字节；用 fgets 判断是否读满一行；说明超长行会被拆成多次读入。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "15-03"
    },
    {
      "id": "CG-M15-04",
      "legacy_ids": [
        "MD-15-04"
      ],
      "chapter": "M15",
      "chapter_name": "文件操作",
      "title": "追加日志",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "fopen 模式与失败检查",
        "文本读写",
        "fgets/fprintf",
        "二进制读写",
        "fseek/ftell",
        "feof 正确用法"
      ],
      "prerequisites": [],
      "stem": "每次运行在 log.txt 末尾追加一行 [运行] 第 N 次（N 为当前行数 + 1）。连续运行三次。",
      "input_spec": "无",
      "output_spec": "文件内三行，N 依次为 1、2、3",
      "constraints": [
        "用 \"a\" 模式；先读一遍数行数再追加，或先以 \"r\" 打开计数；说明 \"w\" 模式会怎样。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "15-04"
    },
    {
      "id": "CG-M15-05",
      "legacy_ids": [
        "MD-15-05"
      ],
      "chapter": "M15",
      "chapter_name": "文件操作",
      "title": "文件打不开的处理",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "fopen 模式与失败检查",
        "文本读写",
        "fgets/fprintf",
        "二进制读写",
        "fseek/ftell",
        "feof 正确用法"
      ],
      "prerequisites": [],
      "stem": "读入一个文件名，打开并输出第一行；文件不存在时打印 cannot open 文件名 并返回非 0。",
      "input_spec": "nope.txt",
      "output_spec": "cannot open nope.txt，退出码 1",
      "constraints": [
        "用 perror 或 strerror(errno)；不得在 fopen 失败后继续 fgets。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "15-05"
    },
    {
      "id": "CG-M15-06",
      "legacy_ids": [
        "MD-15-06"
      ],
      "chapter": "M15",
      "chapter_name": "文件操作",
      "title": "二进制读写结构体",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "fopen 模式与失败检查",
        "文本读写",
        "fgets/fprintf",
        "二进制读写",
        "fseek/ftell",
        "feof 正确用法"
      ],
      "prerequisites": [],
      "stem": "把 3 个学生结构体（id、name、score）以二进制写入 stu.dat，再读回来逐条打印。",
      "input_spec": "无（写死三个学生）",
      "output_spec": "三条记录",
      "constraints": [
        "用 \"wb\"/\"rb\" 与 fwrite/fread；检查读写条数；说明二进制文件为什么不能直接换平台或换编译器使用。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "15-06"
    },
    {
      "id": "CG-M15-07",
      "legacy_ids": [
        "MD-15-07"
      ],
      "chapter": "M15",
      "chapter_name": "文件操作",
      "title": "按块复制文件",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "fopen 模式与失败检查",
        "文本读写",
        "fgets/fprintf",
        "二进制读写",
        "fseek/ftell",
        "feof 正确用法"
      ],
      "prerequisites": [],
      "stem": "把 out.txt 复制为 out2.txt，用 fread/fwrite 按块复制，并报告复制的字节数。",
      "input_spec": "无",
      "output_spec": "copied=N bytes",
      "constraints": [
        "块大小 512 字节；循环直到 fread 返回 0；两个文件都要关闭并检查错误。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "15-07"
    },
    {
      "id": "CG-M15-08",
      "legacy_ids": [
        "MD-15-08"
      ],
      "chapter": "M15",
      "chapter_name": "文件操作",
      "title": "fseek 与 ftell 求大小",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "fopen 模式与失败检查",
        "文本读写",
        "fgets/fprintf",
        "二进制读写",
        "fseek/ftell",
        "feof 正确用法"
      ],
      "prerequisites": [],
      "stem": "用 fseek(fp, 0, SEEK_END) 与 ftell 求 out.txt 的字节数，再把读写位置移回开头读第一行。",
      "input_spec": "无",
      "output_spec": "字节数与第一行",
      "constraints": [
        "用 long 接 ftell 返回值；说明文本模式下 ftell 的值为什么不一定是字符数。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "15-08"
    },
    {
      "id": "CG-M15-09",
      "legacy_ids": [
        "MD-15-09"
      ],
      "chapter": "M15",
      "chapter_name": "文件操作",
      "title": "读整数文件并跳过坏行",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "fopen 模式与失败检查",
        "文本读写",
        "fgets/fprintf",
        "二进制读写",
        "fseek/ftell",
        "feof 正确用法"
      ],
      "prerequisites": [],
      "stem": "读取 nums.txt（每行一个整数），输出总和、个数与平均值；跳过无法解析的行并报告跳过了几行。",
      "input_spec": "文件内容 10\\nabc\\n20\\n\\n30\\n",
      "output_spec": "sum=60 count=3 avg=20.00 skipped=2",
      "constraints": [
        "用 fgets + strtol 判断整行是否合法；不得用 scanf 直接读导致卡住。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "15-09"
    },
    {
      "id": "CG-M15-10",
      "legacy_ids": [
        "MD-15-10"
      ],
      "chapter": "M15",
      "chapter_name": "文件操作",
      "title": "feof 误用",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "fopen 模式与失败检查",
        "文本读写",
        "fgets/fprintf",
        "二进制读写",
        "fseek/ftell",
        "feof 正确用法"
      ],
      "prerequisites": [],
      "stem": "下面的循环会多输出一行（最后一行重复）。请说明原因并改成正确写法。",
      "input_spec": "无（文件两行）",
      "output_spec": "修正后只输出两行",
      "constraints": [
        "改成判断 fgets 返回值；说明 feof 只在「读失败之后」才为真。"
      ],
      "examples": [],
      "code_block": "while (!feof(fp)) {\n    fgets(buf, sizeof buf, fp);\n    printf(\"%s\", buf);\n}",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "15-10"
    },
    {
      "id": "CG-M15-11",
      "legacy_ids": [
        "MD-15-11"
      ],
      "chapter": "M15",
      "chapter_name": "文件操作",
      "title": "学生记录文件查询",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "fopen 模式与失败检查",
        "文本读写",
        "fgets/fprintf",
        "二进制读写",
        "fseek/ftell",
        "feof 正确用法"
      ],
      "prerequisites": [],
      "stem": "把学生记录（每行 学号 姓名 分数）写入 students.txt，再读回并按学号查询，找到输出姓名与分数，找不到输出 not found。",
      "input_spec": "查询学号 1002",
      "output_spec": "Tom 92.5",
      "constraints": [
        "写与读分成两个函数；逐行解析用 sscanf 并检查返回 3；文件不存在时给出提示。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "15-11"
    },
    {
      "id": "CG-M16-01",
      "legacy_ids": [
        "MD-16-01"
      ],
      "chapter": "M16",
      "chapter_name": "预处理指令与宏",
      "title": "#define 与 const",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "concept",
        "implementation"
      ],
      "knowledge": [
        "#define 常量与带参宏",
        "括号陷阱",
        "头文件卫士",
        "多文件编译",
        "extern",
        "条件编译"
      ],
      "prerequisites": [],
      "stem": "用 #define PI 3.14159 与 const double PI2 = 3.14159; 各定义圆周率，输出两者值与 sizeof。",
      "input_spec": "无",
      "output_spec": "两行",
      "constraints": [
        "说明宏没有类型、不占存储、不做类型检查；const 有类型、受作用域限制。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "16-01"
    },
    {
      "id": "CG-M16-02",
      "legacy_ids": [
        "MD-16-02"
      ],
      "chapter": "M16",
      "chapter_name": "预处理指令与宏",
      "title": "带参宏的括号陷阱",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "concept",
        "implementation"
      ],
      "knowledge": [
        "#define 常量与带参宏",
        "括号陷阱",
        "头文件卫士",
        "多文件编译",
        "extern",
        "条件编译"
      ],
      "prerequisites": [],
      "stem": "写 #define SQUARE(x) x * x，对 SQUARE(3 + 1) 输出结果；再改成正确版本。",
      "input_spec": "无",
      "output_spec": "错误版 7，正确版 16",
      "constraints": [
        "给出 ((x) * (x)) 的修法；说明带副作用的参数（如 SQUARE(i++)）为什么即使加括号也危险。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "16-02"
    },
    {
      "id": "CG-M16-03",
      "legacy_ids": [
        "MD-16-03"
      ],
      "chapter": "M16",
      "chapter_name": "预处理指令与宏",
      "title": "头文件卫士与多文件编译",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "concept",
        "implementation"
      ],
      "knowledge": [
        "#define 常量与带参宏",
        "括号陷阱",
        "头文件卫士",
        "多文件编译",
        "extern",
        "条件编译"
      ],
      "prerequisites": [],
      "stem": "写 util.h（声明 int add(int, int);，带头文件卫士）、util.c、main.c，用一条 gcc 命令编译。",
      "input_spec": "无",
      "output_spec": "8",
      "constraints": [
        "卫士用 #ifndef/#define/#endif；再故意去掉卫士并在 main.c 里包含两次，观察报错。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "16-03"
    },
    {
      "id": "CG-M16-04",
      "legacy_ids": [
        "MD-16-04"
      ],
      "chapter": "M16",
      "chapter_name": "预处理指令与宏",
      "title": "extern 跨文件共享变量",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "concept",
        "implementation"
      ],
      "knowledge": [
        "#define 常量与带参宏",
        "括号陷阱",
        "头文件卫士",
        "多文件编译",
        "extern",
        "条件编译"
      ],
      "prerequisites": [],
      "stem": "在 util.c 定义 int g_count = 0; 并在函数里累加，main.c 用 extern 声明后读取。",
      "input_spec": "无",
      "output_spec": "累加后的值",
      "constraints": [
        "区分「声明」与「定义」；说明在头文件里写 int g_count; 会被多个 .c 包含时发生什么。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "16-04"
    },
    {
      "id": "CG-M16-05",
      "legacy_ids": [
        "MD-16-05"
      ],
      "chapter": "M16",
      "chapter_name": "预处理指令与宏",
      "title": "#ifdef DEBUG 控制日志",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "concept",
        "implementation"
      ],
      "knowledge": [
        "#define 常量与带参宏",
        "括号陷阱",
        "头文件卫士",
        "多文件编译",
        "extern",
        "条件编译"
      ],
      "prerequisites": [],
      "stem": "用 #ifdef DEBUG 控制是否打印调试信息。同一份源码，加 -DDEBUG 与不加，运行输出不同。",
      "input_spec": "无",
      "output_spec": "加宏时多一行 debug: ...",
      "constraints": [
        "给出编译命令；说明 #ifdef 与 #if defined(...) 的等价写法。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "16-05"
    },
    {
      "id": "CG-M16-06",
      "legacy_ids": [
        "MD-16-06"
      ],
      "chapter": "M16",
      "chapter_name": "预处理指令与宏",
      "title": "static 的文件私有函数",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "concept",
        "implementation"
      ],
      "knowledge": [
        "#define 常量与带参宏",
        "括号陷阱",
        "头文件卫士",
        "多文件编译",
        "extern",
        "条件编译"
      ],
      "prerequisites": [],
      "stem": "用 static 定义文件内私有函数 next_id()，main 中调用三次输出 1、2、3。",
      "input_spec": "无",
      "output_spec": "1 2 3",
      "constraints": [
        "再在另一个 .c 里定义同名函数，验证不冲突；说明 static 在函数与全局变量上的链接含义。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "16-06"
    },
    {
      "id": "CG-M16-07",
      "legacy_ids": [
        "MD-16-07"
      ],
      "chapter": "M16",
      "chapter_name": "预处理指令与宏",
      "title": "# 与 ## 运算符",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "concept",
        "implementation"
      ],
      "knowledge": [
        "#define 常量与带参宏",
        "括号陷阱",
        "头文件卫士",
        "多文件编译",
        "extern",
        "条件编译"
      ],
      "prerequisites": [],
      "stem": "用 # 与 ## 实现 STR(x)（转字符串）与 CAT(a, b)（拼接标识符），输出 STR(hello) 的结果与 CAT(var, 1) 变量的值。",
      "input_spec": "无",
      "output_spec": "hello 与变量的值",
      "constraints": [
        "说明这两步发生在预处理阶段；CAT 常用于生成批量变量名或函数名。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "16-07"
    },
    {
      "id": "CG-M16-08",
      "legacy_ids": [
        "MD-16-08"
      ],
      "chapter": "M16",
      "chapter_name": "预处理指令与宏",
      "title": "条件编译适配平台",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "concept",
        "implementation"
      ],
      "knowledge": [
        "#define 常量与带参宏",
        "括号陷阱",
        "头文件卫士",
        "多文件编译",
        "extern",
        "条件编译"
      ],
      "prerequisites": [],
      "stem": "用 #if defined(_WIN32) / #elif defined(__linux__) / #else 输出当前平台名，并给出一个跨平台的换行或路径分隔符宏。",
      "input_spec": "无",
      "output_spec": "platform=windows（按实机）",
      "constraints": [
        "说明为什么不能用运行期 if 代替；给出 #error 处理未知平台的写法。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "16-08"
    },
    {
      "id": "CG-M16-09",
      "legacy_ids": [
        "MD-16-09"
      ],
      "chapter": "M16",
      "chapter_name": "预处理指令与宏",
      "title": "宏与 inline 函数",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "concept",
        "implementation"
      ],
      "knowledge": [
        "#define 常量与带参宏",
        "括号陷阱",
        "头文件卫士",
        "多文件编译",
        "extern",
        "条件编译"
      ],
      "prerequisites": [],
      "stem": "用宏与 static inline 分别实现 min，对 -1 与 0u 两种参数调用，输出结果并解释差异。",
      "input_spec": "无",
      "output_spec": "两组结果",
      "constraints": [
        "说明宏在混合有符号/无符号比较时的隐式转换陷阱；inline 版本为什么能靠类型检查避开。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "16-09"
    },
    {
      "id": "CG-M16-10",
      "legacy_ids": [
        "MD-16-10"
      ],
      "chapter": "M16",
      "chapter_name": "预处理指令与宏",
      "title": "引号与尖括号包含",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "concept",
        "implementation"
      ],
      "knowledge": [
        "#define 常量与带参宏",
        "括号陷阱",
        "头文件卫士",
        "多文件编译",
        "extern",
        "条件编译"
      ],
      "prerequisites": [],
      "stem": "分别用 #include \"local.h\" 与 #include <stdio.h>，说明搜索路径差异；再写 #include \"sub/local.h\" 的目录结构。",
      "input_spec": "无",
      "output_spec": "能编译运行",
      "constraints": [
        "给出 -I 指定头文件目录的编译命令；说明双引号找不到时是否会回退到系统路径。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "16-10"
    },
    {
      "id": "CG-M16-11",
      "legacy_ids": [
        "MD-16-11"
      ],
      "chapter": "M16",
      "chapter_name": "预处理指令与宏",
      "title": "预定义宏做日志",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "concept",
        "implementation"
      ],
      "knowledge": [
        "#define 常量与带参宏",
        "括号陷阱",
        "头文件卫士",
        "多文件编译",
        "extern",
        "条件编译"
      ],
      "prerequisites": [],
      "stem": "用 __FILE__、__LINE__、__func__ 写一个 LOG(fmt, ...) 宏，输出 文件:行:函数: 消息。",
      "input_spec": "无",
      "output_spec": "至少三行日志，行号与实际一致",
      "constraints": [
        "用 fprintf(stderr, ...)；说明 __LINE__ 展开的是宏调用处还是宏定义处。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "16-11"
    },
    {
      "id": "CG-M17-01",
      "legacy_ids": [
        "MD-17-01"
      ],
      "chapter": "M17",
      "chapter_name": "算法：排序、查找与复杂度",
      "title": "冒泡排序",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "algorithm",
        "implementation"
      ],
      "knowledge": [
        "冒泡/选择/插入/快速/归并排序",
        "二分查找与边界",
        "筛法",
        "Kadane",
        "复杂度分析与实测",
        "稳定性。"
      ],
      "prerequisites": [],
      "stem": "实现 void bubble(int a[], int n)，对 {5, 2, 9, 1, 5, 6} 排序后输出，并在注释里写时间复杂度。",
      "input_spec": "无",
      "output_spec": "1 2 5 5 6 9",
      "constraints": [
        "加「本轮无交换则提前结束」的优化；说明最好与最坏情况各是多少。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "17-01"
    },
    {
      "id": "CG-M17-02",
      "legacy_ids": [
        "MD-17-02"
      ],
      "chapter": "M17",
      "chapter_name": "算法：排序、查找与复杂度",
      "title": "选择排序",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "algorithm",
        "implementation"
      ],
      "knowledge": [
        "冒泡/选择/插入/快速/归并排序",
        "二分查找与边界",
        "筛法",
        "Kadane",
        "复杂度分析与实测",
        "稳定性。"
      ],
      "prerequisites": [],
      "stem": "实现 void selection(int a[], int n)，对同一组数据排序；统计交换次数并与冒泡对比。",
      "input_spec": "无",
      "output_spec": "排序结果与交换次数",
      "constraints": [
        "每轮只交换一次；说明选择排序为什么不稳定。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "17-02"
    },
    {
      "id": "CG-M17-03",
      "legacy_ids": [
        "MD-17-03"
      ],
      "chapter": "M17",
      "chapter_name": "算法：排序、查找与复杂度",
      "title": "插入排序",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "algorithm",
        "implementation"
      ],
      "knowledge": [
        "冒泡/选择/插入/快速/归并排序",
        "二分查找与边界",
        "筛法",
        "Kadane",
        "复杂度分析与实测",
        "稳定性。"
      ],
      "prerequisites": [],
      "stem": "实现 void insertion(int a[], int n)，并说明为什么它对「基本有序」的数据接近 O(n)。",
      "input_spec": "5 换行 1 2 4 3 5",
      "output_spec": "1 2 3 4 5",
      "constraints": [
        "用「挪位」而不是反复交换；统计比较次数。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "17-03"
    },
    {
      "id": "CG-M17-04",
      "legacy_ids": [
        "MD-17-04"
      ],
      "chapter": "M17",
      "chapter_name": "算法：排序、查找与复杂度",
      "title": "二分查找",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "algorithm",
        "implementation"
      ],
      "knowledge": [
        "冒泡/选择/插入/快速/归并排序",
        "二分查找与边界",
        "筛法",
        "Kadane",
        "复杂度分析与实测",
        "稳定性。"
      ],
      "prerequisites": [],
      "stem": "实现 int bsearch_int(const int a[], int n, int key)，返回下标或 -1；对 {1, 3, 5, 7, 9} 查 7 与 4。",
      "input_spec": "无",
      "output_spec": "3 与 -1",
      "constraints": [
        "必须写循环版；说明数组必须先有序；mid 用 lo + (hi - lo) / 2。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "17-04"
    },
    {
      "id": "CG-M17-05",
      "legacy_ids": [
        "MD-17-05"
      ],
      "chapter": "M17",
      "chapter_name": "算法：排序、查找与复杂度",
      "title": "埃拉托斯特尼筛法",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "algorithm",
        "implementation"
      ],
      "knowledge": [
        "冒泡/选择/插入/快速/归并排序",
        "二分查找与边界",
        "筛法",
        "Kadane",
        "复杂度分析与实测",
        "稳定性。"
      ],
      "prerequisites": [],
      "stem": "用筛法输出 2–100 的所有质数，并说明复杂度。",
      "input_spec": "无",
      "output_spec": "25 个质数",
      "constraints": [
        "用 char is_composite[101] 标记；从 i*i 开始划；给出时间复杂度 O(n log log n) 的理由。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "17-05"
    },
    {
      "id": "CG-M17-06",
      "legacy_ids": [
        "MD-17-06"
      ],
      "chapter": "M17",
      "chapter_name": "算法：排序、查找与复杂度",
      "title": "快速排序",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "algorithm",
        "implementation"
      ],
      "knowledge": [
        "冒泡/选择/插入/快速/归并排序",
        "二分查找与边界",
        "筛法",
        "Kadane",
        "复杂度分析与实测",
        "稳定性。"
      ],
      "prerequisites": [],
      "stem": "实现 void quick(int a[], int lo, int hi)（Lomuto 分区），对 10 个整数排序；说明最坏情况。",
      "input_spec": "10 个整数",
      "output_spec": "升序结果",
      "constraints": [
        "递归写左右两段；说明已有序数组会退化到 O(n²)，以及随机选主元/三数取中的缓解办法。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "17-06"
    },
    {
      "id": "CG-M17-07",
      "legacy_ids": [
        "MD-17-07"
      ],
      "chapter": "M17",
      "chapter_name": "算法：排序、查找与复杂度",
      "title": "归并排序",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "algorithm",
        "implementation"
      ],
      "knowledge": [
        "冒泡/选择/插入/快速/归并排序",
        "二分查找与边界",
        "筛法",
        "Kadane",
        "复杂度分析与实测",
        "稳定性。"
      ],
      "prerequisites": [],
      "stem": "实现 void merge_sort(int a[], int n)（需要临时数组），说明它为什么稳定、空间复杂度是多少。",
      "input_spec": "8 个整数",
      "output_spec": "升序结果",
      "constraints": [
        "合并时相等元素取左边；临时数组只申请一次；给出 O(n log n) 的推导。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "17-07"
    },
    {
      "id": "CG-M17-08",
      "legacy_ids": [
        "MD-17-08"
      ],
      "chapter": "M17",
      "chapter_name": "算法：排序、查找与复杂度",
      "title": "最大子段和",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "algorithm",
        "implementation"
      ],
      "knowledge": [
        "冒泡/选择/插入/快速/归并排序",
        "二分查找与边界",
        "筛法",
        "Kadane",
        "复杂度分析与实测",
        "稳定性。"
      ],
      "prerequisites": [],
      "stem": "实现 int max_subarray(const int a[], int n)，用 Kadane 算法 O(n) 求解；对 {-2, 1, -3, 4, -1, 2, 1, -5, 4} 输出 6。",
      "input_spec": "无",
      "output_spec": "6",
      "constraints": [
        "处理全负数数组（返回最大单元素）；说明 cur = max(x, cur + x) 的含义。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "17-08"
    },
    {
      "id": "CG-M17-09",
      "legacy_ids": [
        "MD-17-09"
      ],
      "chapter": "M17",
      "chapter_name": "算法：排序、查找与复杂度",
      "title": "lower_bound",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "algorithm",
        "implementation"
      ],
      "knowledge": [
        "冒泡/选择/插入/快速/归并排序",
        "二分查找与边界",
        "筛法",
        "Kadane",
        "复杂度分析与实测",
        "稳定性。"
      ],
      "prerequisites": [],
      "stem": "实现 int lower_bound(const int a[], int n, int x)：返回第一个 >= x 的元素下标（不存在返回 n）。",
      "input_spec": "{1, 3, 3, 5, 7} 查 3 与 4",
      "output_spec": "1 与 3",
      "constraints": [
        "用左闭右开区间 [lo, hi)；说明它与「找到任意一个 3」的区别。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "17-09"
    },
    {
      "id": "CG-M17-10",
      "legacy_ids": [
        "MD-17-10"
      ],
      "chapter": "M17",
      "chapter_name": "算法：排序、查找与复杂度",
      "title": "复杂度实测",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "algorithm",
        "implementation"
      ],
      "knowledge": [
        "冒泡/选择/插入/快速/归并排序",
        "二分查找与边界",
        "筛法",
        "Kadane",
        "复杂度分析与实测",
        "稳定性。"
      ],
      "prerequisites": [],
      "stem": "对 n = 1000、5000、10000 分别用冒泡排序与 qsort 排序同一组随机数据，用 clock() 输出耗时，验证增长趋势。",
      "input_spec": "无（程序内生成随机数）",
      "output_spec": "两列耗时",
      "constraints": [
        "同一份数据复制两份再分别排序；用 srand 固定种子；说明 clock() 测的是 CPU 时间。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "17-10"
    },
    {
      "id": "CG-M17-11",
      "legacy_ids": [
        "MD-17-11"
      ],
      "chapter": "M17",
      "chapter_name": "算法：排序、查找与复杂度",
      "title": "计数排序与去重",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "algorithm",
        "implementation"
      ],
      "knowledge": [
        "冒泡/选择/插入/快速/归并排序",
        "二分查找与边界",
        "筛法",
        "Kadane",
        "复杂度分析与实测",
        "稳定性。"
      ],
      "prerequisites": [],
      "stem": "读入 n（≤ 1000）个 0–100 的整数，用计数排序输出升序结果，并输出去重后的序列。",
      "input_spec": "6 换行 3 1 3 0 100 1",
      "output_spec": "0 1 1 3 3 100 与 0 1 3 100",
      "constraints": [
        "计数数组大小 101；说明计数排序的适用条件与空间换时间。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "17-11"
    },
    {
      "id": "CG-M18-01",
      "legacy_ids": [
        "MD-18-01"
      ],
      "chapter": "M18",
      "chapter_name": "调试、未定义行为与常见陷阱",
      "title": "数组越界（off-by-one）",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "repair",
        "robustness"
      ],
      "knowledge": [
        "越界",
        "未初始化",
        "空指针与野指针",
        "有符号溢出",
        "浮点比较",
        "scanf 返回值"
      ],
      "prerequisites": [],
      "stem": "下面代码本意读 10 个数并输出，但循环多写一个元素。找出错误、修正，并用 ASan 验证修正前后。",
      "input_spec": "1 2 3 4 5 6 7 8 9 10",
      "output_spec": "1 2 3 4 5 6 7 8 9 10",
      "constraints": [
        "改成 i < 10；说明越界写可能覆盖什么、为什么有时「看起来正常」；给 ASan 报错原文。"
      ],
      "examples": [],
      "code_block": "int a[10];\nfor (int i = 0; i <= 10; i++) scanf(\"%d\", &a[i]);",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "18-01"
    },
    {
      "id": "CG-M18-02",
      "legacy_ids": [
        "MD-18-02"
      ],
      "chapter": "M18",
      "chapter_name": "调试、未定义行为与常见陷阱",
      "title": "未初始化变量",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "repair",
        "robustness"
      ],
      "knowledge": [
        "越界",
        "未初始化",
        "空指针与野指针",
        "有符号溢出",
        "浮点比较",
        "scanf 返回值"
      ],
      "prerequisites": [],
      "stem": "下面代码在某些编译器下输出随机值。说明原因并改成确定行为。",
      "input_spec": "无",
      "output_spec": "15",
      "constraints": [
        "给 sum 初始化为 0；说明自动变量不初始化时其值不确定（不是 0）；用 -Wall -Wextra 看警告。"
      ],
      "examples": [],
      "code_block": "int sum;\nfor (int i = 1; i <= 5; i++) sum += i;\nprintf(\"%d\\n\", sum);",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "18-02"
    },
    {
      "id": "CG-M18-03",
      "legacy_ids": [
        "MD-18-03"
      ],
      "chapter": "M18",
      "chapter_name": "调试、未定义行为与常见陷阱",
      "title": "空指针与野指针",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "repair",
        "robustness"
      ],
      "knowledge": [
        "越界",
        "未初始化",
        "空指针与野指针",
        "有符号溢出",
        "浮点比较",
        "scanf 返回值"
      ],
      "prerequisites": [],
      "stem": "写两个函数：一个对 NULL 解引用，一个使用已 free 的指针。分别用 assert/判断修复，并用 ASan 复现原始崩溃信息。",
      "input_spec": "无",
      "output_spec": "修复后两段都正常结束",
      "constraints": [
        "解引用前判空；free 后立即置 NULL；说明野指针（未初始化）与悬空指针的区别。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "18-03"
    },
    {
      "id": "CG-M18-04",
      "legacy_ids": [
        "MD-18-04"
      ],
      "chapter": "M18",
      "chapter_name": "调试、未定义行为与常见陷阱",
      "title": "整数溢出",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "repair",
        "robustness"
      ],
      "knowledge": [
        "越界",
        "未初始化",
        "空指针与野指针",
        "有符号溢出",
        "浮点比较",
        "scanf 返回值"
      ],
      "prerequisites": [],
      "stem": "输出 INT_MAX + 1 与 2147483647 * 2 的结果，解释为什么是未定义行为；再用 unsigned 与 long long 各写一版对照。",
      "input_spec": "无",
      "output_spec": "三组结果",
      "constraints": [
        "说明有符号溢出 UB、无符号按模回绕；用 -ftrapv 或 UBSan 观察；给出「运算前判断」的写法。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "18-04"
    },
    {
      "id": "CG-M18-05",
      "legacy_ids": [
        "MD-18-05"
      ],
      "chapter": "M18",
      "chapter_name": "调试、未定义行为与常见陷阱",
      "title": "浮点数不能用 == 比较",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "repair",
        "robustness"
      ],
      "knowledge": [
        "越界",
        "未初始化",
        "空指针与野指针",
        "有符号溢出",
        "浮点比较",
        "scanf 返回值"
      ],
      "prerequisites": [],
      "stem": "读入两个 double（0.1 + 0.2 与 0.3），用 == 比较输出 equal/not equal，再用误差比较修正。",
      "input_spec": "无（程序内算 0.1 + 0.2）",
      "output_spec": "not equal 与修正后的 equal（误差 1e-9）",
      "constraints": [
        "用 fabs(a - b) < 1e-9；说明为什么二进制浮点无法精确表示 0.1；给出比较整数化（放大 1e6 取整）的替代。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "18-05"
    },
    {
      "id": "CG-M18-06",
      "legacy_ids": [
        "MD-18-06"
      ],
      "chapter": "M18",
      "chapter_name": "调试、未定义行为与常见陷阱",
      "title": "scanf 的返回值与死循环",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "repair",
        "robustness"
      ],
      "knowledge": [
        "越界",
        "未初始化",
        "空指针与野指针",
        "有符号溢出",
        "浮点比较",
        "scanf 返回值"
      ],
      "prerequisites": [],
      "stem": "下面代码输入字母时会无限循环。说明原因并修复。",
      "input_spec": "abc 然后 5",
      "output_spec": "提示一次后读到 5 并结束",
      "constraints": [
        "失败后清空输入缓冲（scanf(\"%*s\") 或读字符丢弃）；说明 scanf 返回成功赋值个数，EOF 时返回 -1。"
      ],
      "examples": [],
      "code_block": "int x;\nwhile (scanf(\"%d\", &x) != 1) {\n    printf(\"retry\\n\");\n}",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "18-06"
    },
    {
      "id": "CG-M18-07",
      "legacy_ids": [
        "MD-18-07"
      ],
      "chapter": "M18",
      "chapter_name": "调试、未定义行为与常见陷阱",
      "title": "作用域遮蔽",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "repair",
        "robustness"
      ],
      "knowledge": [
        "越界",
        "未初始化",
        "空指针与野指针",
        "有符号溢出",
        "浮点比较",
        "scanf 返回值"
      ],
      "prerequisites": [],
      "stem": "下面代码内层 x 遮蔽外层，main 最后输出的不是 20。请说明输出并改成预期行为。",
      "input_spec": "无",
      "output_spec": "30 与 20，并说明全局 x 始终没被用到",
      "constraints": [
        "改成三个不同变量名；说明块作用域从声明处开始、到 } 结束。"
      ],
      "examples": [],
      "code_block": "int x = 10;\nint main(void) {\n    int x = 20;\n    { int x = 30; printf(\"%d\\n\", x); }\n    printf(\"%d\\n\", x);\n    return 0;\n}",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "18-07"
    },
    {
      "id": "CG-M18-08",
      "legacy_ids": [
        "MD-18-08"
      ],
      "chapter": "M18",
      "chapter_name": "调试、未定义行为与常见陷阱",
      "title": "用断言与调试打印定位",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "repair",
        "robustness"
      ],
      "knowledge": [
        "越界",
        "未初始化",
        "空指针与野指针",
        "有符号溢出",
        "浮点比较",
        "scanf 返回值"
      ],
      "prerequisites": [],
      "stem": "写一个求数组平均值的函数，要求：n <= 0 时用 assert 拦下，调试模式下打印数组内容与前缀和，NDEBUG 时断言不生效。",
      "input_spec": "5 换行 1 2 3 4 5",
      "output_spec": "avg=3.00",
      "constraints": [
        "用 assert(n > 0)；用 #ifndef NDEBUG 包住调试打印；分别用带/不带 -DNDEBUG 编译运行。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "18-08"
    },
    {
      "id": "CG-M18-09",
      "legacy_ids": [
        "MD-18-09"
      ],
      "chapter": "M18",
      "chapter_name": "调试、未定义行为与常见陷阱",
      "title": "短路求值与副作用",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "repair",
        "robustness"
      ],
      "knowledge": [
        "越界",
        "未初始化",
        "空指针与野指针",
        "有符号溢出",
        "浮点比较",
        "scanf 返回值"
      ],
      "prerequisites": [],
      "stem": "下面这段代码很多人以为打印 1，实际打印 2。请先手推 i 的每一步变化，解释这些变化从哪来，再改写成不依赖自增副作用的版本。",
      "input_spec": "无",
      "output_spec": "2",
      "constraints": [
        "说清 i++ 返回旧值、|| 左侧为 0（假）时才会求值右侧；改写成先自增再判断，或直接写 i = 2; 之类不含副作用的清晰代码。"
      ],
      "examples": [],
      "code_block": "int i = 0;\nif (i++ || i++) printf(\"%d\\n\", i);",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "18-09"
    },
    {
      "id": "CG-M18-10",
      "legacy_ids": [
        "MD-18-10"
      ],
      "chapter": "M18",
      "chapter_name": "调试、未定义行为与常见陷阱",
      "title": "printf 格式与参数不匹配",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "repair",
        "robustness"
      ],
      "knowledge": [
        "越界",
        "未初始化",
        "空指针与野指针",
        "有符号溢出",
        "浮点比较",
        "scanf 返回值"
      ],
      "prerequisites": [],
      "stem": "下面代码在 64 位下输出错误。说明原因并修正，再用编译器警告验证。",
      "input_spec": "无",
      "output_spec": "正确值 1234567890123",
      "constraints": [
        "用 %lld；说明 %d 只读 4 字节导致后续参数错位；开启 -Wall -Wformat 观察警告。"
      ],
      "examples": [],
      "code_block": "long long v = 1234567890123LL;\nprintf(\"%d\\n\", v);",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "18-10"
    },
    {
      "id": "CG-M18-11",
      "legacy_ids": [
        "MD-18-11"
      ],
      "chapter": "M18",
      "chapter_name": "调试、未定义行为与常见陷阱",
      "title": "安全的整数加法",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "repair",
        "robustness"
      ],
      "knowledge": [
        "越界",
        "未初始化",
        "空指针与野指针",
        "有符号溢出",
        "浮点比较",
        "scanf 返回值"
      ],
      "prerequisites": [],
      "stem": "实现 int safe_add(int a, int b, int *out)：不溢出时写入结果返回 0，溢出返回 -1 且不改 *out。",
      "input_spec": "2147483647 1",
      "output_spec": "overflow",
      "constraints": [
        "不依赖 UB 的溢出检测（用 __builtin_add_overflow 或做边界判断）；再写一个 safe_mul。"
      ],
      "examples": [
        {
          "input": "2 3",
          "output": "5"
        }
      ],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "18-11"
    },
    {
      "id": "CG-M19-01",
      "legacy_ids": [
        "MD-19-01"
      ],
      "chapter": "M19",
      "chapter_name": "综合项目：学生成绩管理系统",
      "title": "定义数据结构与菜单骨架",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "把结构体",
        "数组",
        "函数",
        "文件",
        "菜单循环",
        "输入校验组合成一个可运行的小系统"
      ],
      "prerequisites": [],
      "stem": "定义上述结构体与全局数组，打印菜单并循环读入命令（1 添加 2 列表 3 查询 4 修改 5 删除 6 排序 7 统计 8 保存 9 加载 0 退出），未知命令提示 unknown command。",
      "input_spec": "1 之后依次录入学生，0 退出",
      "output_spec": "每次操作后有反馈，退出打印 bye",
      "constraints": [
        "菜单用 switch；scanf 返回值不为 1 时清空缓冲；数组满时提示 full。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "19-01"
    },
    {
      "id": "CG-M19-02",
      "legacy_ids": [
        "MD-19-02"
      ],
      "chapter": "M19",
      "chapter_name": "综合项目：学生成绩管理系统",
      "title": "添加与列表",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "把结构体",
        "数组",
        "函数",
        "文件",
        "菜单循环",
        "输入校验组合成一个可运行的小系统"
      ],
      "prerequisites": [],
      "stem": "实现添加学生（校验学号不重复、分数 0–100）与列表输出（表头 + 每行 id name score）。",
      "input_spec": "1 1001 Tom 92、1 1002 Jerry 78、2",
      "output_spec": "两行学生记录",
      "constraints": [
        "学号重复输出 duplicate id；分数越界输出 bad score；姓名超长截断。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "19-02"
    },
    {
      "id": "CG-M19-03",
      "legacy_ids": [
        "MD-19-03"
      ],
      "chapter": "M19",
      "chapter_name": "综合项目：学生成绩管理系统",
      "title": "按学号与姓名查询",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "把结构体",
        "数组",
        "函数",
        "文件",
        "菜单循环",
        "输入校验组合成一个可运行的小系统"
      ],
      "prerequisites": [],
      "stem": "实现按学号精确查询与按姓名子串查询（不区分大小写），各输出匹配记录数。",
      "input_spec": "3 1002 与 3 Tom",
      "output_spec": "匹配记录",
      "constraints": [
        "姓名子串查询用 strstr 或手写；未找到输出 not found；查询不修改数据。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "19-03"
    },
    {
      "id": "CG-M19-04",
      "legacy_ids": [
        "MD-19-04"
      ],
      "chapter": "M19",
      "chapter_name": "综合项目：学生成绩管理系统",
      "title": "修改记录",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "把结构体",
        "数组",
        "函数",
        "文件",
        "菜单循环",
        "输入校验组合成一个可运行的小系统"
      ],
      "prerequisites": [],
      "stem": "按学号找到学生，允许修改姓名与分数，修改前打印旧记录。",
      "input_spec": "4 1002 后输入新姓名与新分数",
      "output_spec": "old: ... 与 new: ...",
      "constraints": [
        "学号不可改；分数校验；未找到输出 not found 且不改任何数据。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "19-04"
    },
    {
      "id": "CG-M19-05",
      "legacy_ids": [
        "MD-19-05"
      ],
      "chapter": "M19",
      "chapter_name": "综合项目：学生成绩管理系统",
      "title": "删除记录",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "把结构体",
        "数组",
        "函数",
        "文件",
        "菜单循环",
        "输入校验组合成一个可运行的小系统"
      ],
      "prerequisites": [],
      "stem": "按学号删除，后面的元素前移一位，n 减一，并输出被删记录。",
      "input_spec": "5 1001",
      "output_spec": "deleted 1001 Tom 92，再列表只剩另一条",
      "constraints": [
        "数组删除用挪位而不是置 0；未找到输出 not found；删除后 n 正确。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "19-05"
    },
    {
      "id": "CG-M19-06",
      "legacy_ids": [
        "MD-19-06"
      ],
      "chapter": "M19",
      "chapter_name": "综合项目：学生成绩管理系统",
      "title": "排序",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "把结构体",
        "数组",
        "函数",
        "文件",
        "菜单循环",
        "输入校验组合成一个可运行的小系统"
      ],
      "prerequisites": [],
      "stem": "实现按分数降序排序，分数相同时按学号升序；用整体结构体交换。",
      "input_spec": "若干学生后执行 6",
      "output_spec": "排序后的列表",
      "constraints": [
        "给出排序前后对比；说明为什么不能只交换姓名。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "19-06"
    },
    {
      "id": "CG-M19-07",
      "legacy_ids": [
        "MD-19-07"
      ],
      "chapter": "M19",
      "chapter_name": "综合项目：学生成绩管理系统",
      "title": "统计报表",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "把结构体",
        "数组",
        "函数",
        "文件",
        "菜单循环",
        "输入校验组合成一个可运行的小系统"
      ],
      "prerequisites": [],
      "stem": "输出人数、平均分、最高分与最低分（含学生）、及格率（≥60）、以及 60 以下/60–79/80–89/90–100 四档人数。",
      "input_spec": "若干学生后执行 7",
      "output_spec": "完整报表",
      "constraints": [
        "空数组时输出 no students；平均分保留两位小数；给出与手算一致的样例。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "19-07"
    },
    {
      "id": "CG-M19-08",
      "legacy_ids": [
        "MD-19-08"
      ],
      "chapter": "M19",
      "chapter_name": "综合项目：学生成绩管理系统",
      "title": "文本文件保存与加载",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "把结构体",
        "数组",
        "函数",
        "文件",
        "菜单循环",
        "输入校验组合成一个可运行的小系统"
      ],
      "prerequisites": [],
      "stem": "把全部记录保存到 students.txt（每行 id name score），启动时能从该文件加载；加载失败不崩。",
      "input_spec": "先录入两条，8 保存，退出；再启动 9 加载，2 列表",
      "output_spec": "两条记录原样恢复",
      "constraints": [
        "保存用 \"w\"、加载用 \"r\"；用 fscanf 或 fgets+sscanf 并检查返回 3；文件不存在输出 no file。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "19-08"
    },
    {
      "id": "CG-M19-09",
      "legacy_ids": [
        "MD-19-09"
      ],
      "chapter": "M19",
      "chapter_name": "综合项目：学生成绩管理系统",
      "title": "二进制文件保存与加载",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "把结构体",
        "数组",
        "函数",
        "文件",
        "菜单循环",
        "输入校验组合成一个可运行的小系统"
      ],
      "prerequisites": [],
      "stem": "把整个数组与 n 以二进制写入 students.dat，再读回；对比文本方案的优缺点。",
      "input_spec": "录入后 8 保存，重启后 9 加载",
      "output_spec": "两条记录恢复且 n 正确",
      "constraints": [
        "用 fwrite(&n, sizeof n, 1, fp) 与 fwrite(stu, sizeof(struct Student), n, fp)；读回时校验 n 不超过 MAX_STU；说明结构体含填充字节的移植风险。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "19-09"
    },
    {
      "id": "CG-M19-10",
      "legacy_ids": [
        "MD-19-10"
      ],
      "chapter": "M19",
      "chapter_name": "综合项目：学生成绩管理系统",
      "title": "输入校验与菜单循环的健壮性",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "把结构体",
        "数组",
        "函数",
        "文件",
        "菜单循环",
        "输入校验组合成一个可运行的小系统"
      ],
      "prerequisites": [],
      "stem": "让整个系统在任何输入下都不崩：非数字菜单、学号 0、分数 101、超长姓名、EOF 退出。",
      "input_spec": "依次输入 abc、1、1001、Tom、101、0",
      "output_spec": "每次非法输入都有提示，最后正常 bye",
      "constraints": [
        "所有读入都检查返回值；姓名用 %19s 限制宽度；EOF 时退出循环；用 ASan 跑一遍无越界。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "19-10"
    },
    {
      "id": "CG-M19-11",
      "legacy_ids": [
        "MD-19-11"
      ],
      "chapter": "M19",
      "chapter_name": "综合项目：学生成绩管理系统",
      "title": "完整验收与错误处理清单",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "把结构体",
        "数组",
        "函数",
        "文件",
        "菜单循环",
        "输入校验组合成一个可运行的小系统"
      ],
      "prerequisites": [],
      "stem": "把 19-01～19-10 合并为单文件程序，按验收清单逐项自测并记录结果：增删改查、排序、统计、两种保存方式、非法输入、满容量、空列表。",
      "input_spec": "一份覆盖全部功能的操作序列",
      "output_spec": "每步输出正确、无崩溃、无泄漏",
      "constraints": [
        "提交前用 -Wall -Wextra -fsanitize=address,undefined 编译；验收表逐行写「通过/不通过/原因」；不通过项必须修完再交。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "19-11"
    },
    {
      "id": "CG-M20-01",
      "legacy_ids": [
        "MD-20-01"
      ],
      "chapter": "M20",
      "chapter_name": "综合复习编程题",
      "title": "通讯录",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "algorithm",
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "跨章节综合——数据结构 + 算法 + 文件 + 字符串 + 位运算",
        "每题都要求完整可运行",
        "边界清楚",
        "有样例自测。"
      ],
      "prerequisites": [],
      "stem": "实现通讯录：联系人（姓名、电话、备注）的增删改查 + 文本文件持久化 + 按姓名排序输出。",
      "input_spec": "一组菜单操作",
      "output_spec": "每次操作的结果，重启后数据仍在",
      "constraints": [
        "用结构体数组；姓名唯一；文件每行 name phone memo；非法输入不崩。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "20-01"
    },
    {
      "id": "CG-M20-02",
      "legacy_ids": [
        "MD-20-02"
      ],
      "chapter": "M20",
      "chapter_name": "综合复习编程题",
      "title": "矩阵运算库",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "algorithm",
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "跨章节综合——数据结构 + 算法 + 文件 + 字符串 + 位运算",
        "每题都要求完整可运行",
        "边界清楚",
        "有样例自测。"
      ],
      "prerequisites": [],
      "stem": "实现 n×n 矩阵（n ≤ 8）的加法、乘法、转置、求迹与行列式（用高斯消元），用函数指针数组分发命令。",
      "input_spec": "2 阶两个矩阵，命令 add、mul、tr、det",
      "output_spec": "对应结果矩阵或标量",
      "constraints": [
        "乘法的三重循环；消元时主元为 0 要换行；行列式输出保留两位小数。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "20-02"
    },
    {
      "id": "CG-M20-03",
      "legacy_ids": [
        "MD-20-03"
      ],
      "chapter": "M20",
      "chapter_name": "综合复习编程题",
      "title": "成绩统计与排名",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "algorithm",
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "跨章节综合——数据结构 + 算法 + 文件 + 字符串 + 位运算",
        "每题都要求完整可运行",
        "边界清楚",
        "有样例自测。"
      ],
      "prerequisites": [],
      "stem": "从文件读入若干学生的多科成绩（id name c math en），计算总分与均分，按总分降序排名，输出名次、各科与总分，并写回 rank.txt。",
      "input_spec": "文件 scores.txt",
      "output_spec": "控制台排名表与 rank.txt",
      "constraints": [
        "总分相同按学号升序；缺考（分数 -1）不计入均分；输出居中对齐或至少列对齐。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "20-03"
    },
    {
      "id": "CG-M20-04",
      "legacy_ids": [
        "MD-20-04"
      ],
      "chapter": "M20",
      "chapter_name": "综合复习编程题",
      "title": "文本词频统计",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "algorithm",
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "跨章节综合——数据结构 + 算法 + 文件 + 字符串 + 位运算",
        "每题都要求完整可运行",
        "边界清楚",
        "有样例自测。"
      ],
      "prerequisites": [],
      "stem": "读入一个文本文件，统计每个单词出现次数（只算字母，统一转小写），输出出现次数最多的前 10 个单词及其次数。",
      "input_spec": "文件 text.txt",
      "output_spec": "the 12 等十行",
      "constraints": [
        "用结构体数组存词与次数（或排序后统计）；按次数降序、次数相同按字典序；说明为什么不能简单用 26 个桶。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "20-04"
    },
    {
      "id": "CG-M20-05",
      "legacy_ids": [
        "MD-20-05"
      ],
      "chapter": "M20",
      "chapter_name": "综合复习编程题",
      "title": "用链表实现栈与队列",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "algorithm",
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "跨章节综合——数据结构 + 算法 + 文件 + 字符串 + 位运算",
        "每题都要求完整可运行",
        "边界清楚",
        "有样例自测。"
      ],
      "prerequisites": [],
      "stem": "用单链表分别实现栈（push/pop/peek）与队列（enqueue/dequeue/front），完成「括号匹配」与「模拟银行排队」两个小应用。",
      "input_spec": "([]{()}) 与一组到达/服务时间",
      "output_spec": "balanced 与平均等待时间",
      "constraints": [
        "栈与队列复用节点结构但操作不同；所有节点都要释放；空结构上的操作要返回错误而不是崩溃。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "20-05"
    },
    {
      "id": "CG-M20-06",
      "legacy_ids": [
        "MD-20-06"
      ],
      "chapter": "M20",
      "chapter_name": "综合复习编程题",
      "title": "二叉搜索树",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "algorithm",
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "跨章节综合——数据结构 + 算法 + 文件 + 字符串 + 位运算",
        "每题都要求完整可运行",
        "边界清楚",
        "有样例自测。"
      ],
      "prerequisites": [],
      "stem": "实现 BST 的插入、中序遍历、查找、求高度与释放，读入一组数建树后输出中序序列与高度。",
      "input_spec": "5 3 8 1 4 7 9",
      "output_spec": "1 3 4 5 7 8 9 与 height=3",
      "constraints": [
        "中序有序可验证 BST 正确；高度按「根为 1、空为 0」定义；释放用后序遍历。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "20-06"
    },
    {
      "id": "CG-M20-07",
      "legacy_ids": [
        "MD-20-07"
      ],
      "chapter": "M20",
      "chapter_name": "综合复习编程题",
      "title": "位打包与解包",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "algorithm",
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "跨章节综合——数据结构 + 算法 + 文件 + 字符串 + 位运算",
        "每题都要求完整可运行",
        "边界清楚",
        "有样例自测。"
      ],
      "prerequisites": [],
      "stem": "读入 8 个 0/1，按「第一位为最高位」打包成一个字节输出十六进制；再把该字节解包回 8 个位。",
      "input_spec": "1 0 1 0 0 1 1 1",
      "output_spec": "0xa7 与 1 0 1 0 0 1 1 1",
      "constraints": [
        "只用移位与或；解包用 (byte >> i) & 1 从高到低；说明与 unsigned char 的取值范围关系。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "20-07"
    },
    {
      "id": "CG-M20-08",
      "legacy_ids": [
        "MD-20-08"
      ],
      "chapter": "M20",
      "chapter_name": "综合复习编程题",
      "title": "日期计算",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "algorithm",
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "跨章节综合——数据结构 + 算法 + 文件 + 字符串 + 位运算",
        "每题都要求完整可运行",
        "边界清楚",
        "有样例自测。"
      ],
      "prerequisites": [],
      "stem": "实现：判断闰年、给定年月日算星期几（Zeller 或基姆拉尔森公式）、算两个日期相差天数。",
      "input_spec": "2024 2 28 与 2024 3 1",
      "output_spec": "2024-02-28 is Wednesday（按公式实际结果）、diff=2",
      "constraints": [
        "闰年规则含百年与四百年；日期合法性校验（2 月 30 日非法）；差值用「转成自公元 1 年的天数再相减」。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "20-08"
    },
    {
      "id": "CG-M20-09",
      "legacy_ids": [
        "MD-20-09"
      ],
      "chapter": "M20",
      "chapter_name": "综合复习编程题",
      "title": "大整数加法",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "algorithm",
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "跨章节综合——数据结构 + 算法 + 文件 + 字符串 + 位运算",
        "每题都要求完整可运行",
        "边界清楚",
        "有样例自测。"
      ],
      "prerequisites": [],
      "stem": "读入两个不超过 100 位的非负整数（字符串形式），实现加法并输出结果。",
      "input_spec": "123 与 456789",
      "output_spec": "456912",
      "constraints": [
        "倒序逐位相加、处理进位与不等长；前导零输入要正确；不能转成 long long。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "20-09"
    },
    {
      "id": "CG-M20-10",
      "legacy_ids": [
        "MD-20-10"
      ],
      "chapter": "M20",
      "chapter_name": "综合复习编程题",
      "title": "简易表达式求值",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "algorithm",
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "跨章节综合——数据结构 + 算法 + 文件 + 字符串 + 位运算",
        "每题都要求完整可运行",
        "边界清楚",
        "有样例自测。"
      ],
      "prerequisites": [],
      "stem": "读入只含非负整数、+ - * / ( ) 与空格的表达式，按整数除法求值并输出；除零输出 error。",
      "input_spec": "3 + 4 * (2 - 1)",
      "output_spec": "7",
      "constraints": [
        "用双栈（操作数栈 + 运算符栈）或递归下降；运算符优先级与括号；除零与非法表达式要报错。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "20-10"
    },
    {
      "id": "CG-M20-11",
      "legacy_ids": [
        "MD-20-11"
      ],
      "chapter": "M20",
      "chapter_name": "综合复习编程题",
      "title": "迷宫最短路",
      "type": "coding",
      "difficulty": "练习",
      "dimensions": [
        "algorithm",
        "implementation",
        "robustness"
      ],
      "knowledge": [
        "跨章节综合——数据结构 + 算法 + 文件 + 字符串 + 位运算",
        "每题都要求完整可运行",
        "边界清楚",
        "有样例自测。"
      ],
      "prerequisites": [],
      "stem": "读入 n×m 迷宫（# 墙、. 通路、S 起点、E 终点），输出从起点到终点的最短步数，不可达输出 no path。",
      "input_spec": "5 5 与迷宫",
      "output_spec": "最短步数",
      "constraints": [
        "BFS 用数组模拟队列；记录 dist 数组；四个方向；起点等于终点输出 0。"
      ],
      "examples": [],
      "code_block": "",
      "estimated_minutes": 15,
      "level_name": "分章练习",
      "source": "chapter_bank",
      "source_number": "20-11"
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
