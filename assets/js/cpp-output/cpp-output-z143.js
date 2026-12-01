/* z143 · 四门输出题库统一扩到 300 题；本文件为 cpp 的 118 道新题，expected 由 Python 参考实现生成。 */
(function (bank, tasks) {
  if (!bank || !Array.isArray(bank.tasks)) return;
  bank.tasks.push.apply(bank.tasks, tasks);
  bank.version = '20261201z143';
})(window.CPP_OUTPUT_BANK, [
  {
    "id": "z143-c001",
    "level": "basic",
    "no": 183,
    "title": "数组元素和",
    "subtitle": "求数组中所有元素的和。",
    "brief": "求数组中所有元素的和。",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n1 2 3 4 5",
        "expected": "15"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n-3 0 4 -1 8 2",
        "expected": "10"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n7",
        "expected": "7"
      }
    ],
    "sampleStdin": "5\n1 2 3 4 5",
    "sampleStdout": "15",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：数组元素和\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组元素和"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z143-c002",
    "level": "basic",
    "no": 184,
    "title": "字符串长度",
    "subtitle": "输出字符串的字符个数。",
    "brief": "输出字符串的字符个数。",
    "goal": "一行字符串。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello world",
        "expected": "11"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026",
        "expected": "9"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b c",
        "expected": "5"
      }
    ],
    "sampleStdin": "hello world",
    "sampleStdout": "11",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：字符串长度\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "字符串长度"
    ],
    "input": "一行字符串。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z143-c003",
    "level": "basic",
    "no": 185,
    "title": "判断偶数",
    "subtitle": "判断整数是否为偶数。",
    "brief": "判断整数是否为偶数。",
    "goal": "一个整数 n。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "12",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "7",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "100",
        "expected": "YES"
      }
    ],
    "sampleStdin": "12",
    "sampleStdout": "YES",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：判断偶数\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 120,
    "concepts": [
      "整数",
      "判断偶数"
    ],
    "input": "一个整数 n。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z143-c004",
    "level": "basic",
    "no": 186,
    "title": "等差数列第 n 项",
    "subtitle": "已知首项 a、公差 d，求第 n",
    "brief": "已知首项 a、公差 d，求第 n 项。",
    "goal": "一行 a、d、n。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "2 3 5",
        "expected": "14"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "1 -1 4",
        "expected": "-2"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "10 0 7",
        "expected": "10"
      }
    ],
    "sampleStdin": "2 3 5",
    "sampleStdout": "14",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：等差数列第 n 项\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 120,
    "concepts": [
      "数列",
      "等差数列第 n 项"
    ],
    "input": "一行 a、d、n。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z143-c005",
    "level": "basic",
    "no": 187,
    "title": "分钟转小时分钟",
    "subtitle": "把分钟数转换成“小时和分钟”的形",
    "brief": "把分钟数转换成“小时和分钟”的形式。",
    "goal": "一个非负整数，表示分钟数。；形如 1小时30分钟。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "90",
        "expected": "1小时30分钟"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "59",
        "expected": "0小时59分钟"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "3661",
        "expected": "61小时1分钟"
      }
    ],
    "sampleStdin": "90",
    "sampleStdout": "1小时30分钟",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：分钟转小时分钟\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 120,
    "concepts": [
      "时间",
      "分钟转小时分钟"
    ],
    "input": "一个非负整数，表示分钟数。",
    "output": "形如 1小时30分钟。",
    "docs": []
  },
  {
    "id": "z143-c006",
    "level": "basic",
    "no": 188,
    "title": "年龄分段",
    "subtitle": "按年龄输出 儿童/少年/青年/中",
    "brief": "按年龄输出 儿童/少年/青年/中年/老年。",
    "goal": "一个非负整数年龄。；一个年龄段。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "8",
        "expected": "儿童"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "15",
        "expected": "少年"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "70",
        "expected": "老年"
      }
    ],
    "sampleStdin": "8",
    "sampleStdout": "儿童",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：年龄分段\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 120,
    "concepts": [
      "逻辑",
      "年龄分段"
    ],
    "input": "一个非负整数年龄。",
    "output": "一个年龄段。",
    "docs": []
  },
  {
    "id": "z143-c007",
    "level": "basic",
    "no": 189,
    "title": "判断字符类型",
    "subtitle": "判断一个字符是大写字母、小写字母",
    "brief": "判断一个字符是大写字母、小写字母、数字还是其他。",
    "goal": "一个字符。；大写字母/小写字母/数字/其他。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "A",
        "expected": "大写字母"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "z",
        "expected": "小写字母"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "7",
        "expected": "数字"
      }
    ],
    "sampleStdin": "A",
    "sampleStdout": "大写字母",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：判断字符类型\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 120,
    "concepts": [
      "字符",
      "判断字符类型"
    ],
    "input": "一个字符。",
    "output": "大写字母/小写字母/数字/其他。",
    "docs": []
  },
  {
    "id": "z143-c008",
    "level": "basic",
    "no": 190,
    "title": "数组平均值",
    "subtitle": "求数组所有元素的整数平均值，向下",
    "brief": "求数组所有元素的整数平均值，向下取整。",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n1 2 3 4 5",
        "expected": "3"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n-3 0 4 -1 8 2",
        "expected": "1"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n7",
        "expected": "7"
      }
    ],
    "sampleStdin": "5\n1 2 3 4 5",
    "sampleStdout": "3",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：数组平均值\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组平均值"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z143-c009",
    "level": "basic",
    "no": 191,
    "title": "大写字母个数",
    "subtitle": "统计字符串中大写字母的个数。",
    "brief": "统计字符串中大写字母的个数。",
    "goal": "一行字符串。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello world",
        "expected": "0"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026",
        "expected": "1"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b c",
        "expected": "0"
      }
    ],
    "sampleStdin": "hello world",
    "sampleStdout": "0",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：大写字母个数\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "大写字母个数"
    ],
    "input": "一行字符串。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z143-c010",
    "level": "basic",
    "no": 192,
    "title": "判断正数",
    "subtitle": "判断整数是否大于 0。",
    "brief": "判断整数是否大于 0。",
    "goal": "一个整数 n。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "-12",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "0",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "100",
        "expected": "YES"
      }
    ],
    "sampleStdin": "-12",
    "sampleStdout": "NO",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：判断正数\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 120,
    "concepts": [
      "整数",
      "判断正数"
    ],
    "input": "一个整数 n。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z143-c011",
    "level": "basic",
    "no": 193,
    "title": "判断世纪年",
    "subtitle": "判断年份是否为整百年。",
    "brief": "判断年份是否为整百年。",
    "goal": "一个年份。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "12",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "7",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "100",
        "expected": "YES"
      }
    ],
    "sampleStdin": "12",
    "sampleStdout": "NO",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：判断世纪年\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 120,
    "concepts": [
      "逻辑",
      "判断世纪年"
    ],
    "input": "一个年份。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z143-c012",
    "level": "basic",
    "no": 194,
    "title": "数组最大值",
    "subtitle": "找出数组中最大的元素。",
    "brief": "找出数组中最大的元素。",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n1 2 3 4 5",
        "expected": "5"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n-3 0 4 -1 8 2",
        "expected": "8"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n7",
        "expected": "7"
      }
    ],
    "sampleStdin": "5\n1 2 3 4 5",
    "sampleStdout": "5",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：数组最大值\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组最大值"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z143-c013",
    "level": "basic",
    "no": 195,
    "title": "小写字母个数",
    "subtitle": "统计字符串中小写字母的个数。",
    "brief": "统计字符串中小写字母的个数。",
    "goal": "一行字符串。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello world",
        "expected": "10"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026",
        "expected": "3"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b c",
        "expected": "3"
      }
    ],
    "sampleStdin": "hello world",
    "sampleStdout": "10",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：小写字母个数\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "小写字母个数"
    ],
    "input": "一行字符串。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z143-c014",
    "level": "basic",
    "no": 196,
    "title": "判断成绩及格",
    "subtitle": "判断分数是否达到 60 分。",
    "brief": "判断分数是否达到 60 分。",
    "goal": "一个整数分数。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "95",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "60",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "59",
        "expected": "NO"
      }
    ],
    "sampleStdin": "95",
    "sampleStdout": "YES",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：判断成绩及格\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 120,
    "concepts": [
      "逻辑",
      "判断成绩及格"
    ],
    "input": "一个整数分数。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z143-c015",
    "level": "basic",
    "no": 197,
    "title": "数组最小值",
    "subtitle": "找出数组中最小的元素。",
    "brief": "找出数组中最小的元素。",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n1 2 3 4 5",
        "expected": "1"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n-3 0 4 -1 8 2",
        "expected": "-3"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n7",
        "expected": "7"
      }
    ],
    "sampleStdin": "5\n1 2 3 4 5",
    "sampleStdout": "1",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：数组最小值\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组最小值"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z143-c016",
    "level": "basic",
    "no": 198,
    "title": "数字字符个数",
    "subtitle": "统计字符串中数字字符的个数。",
    "brief": "统计字符串中数字字符的个数。",
    "goal": "一行字符串。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello world",
        "expected": "0"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026",
        "expected": "4"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b c",
        "expected": "0"
      }
    ],
    "sampleStdin": "hello world",
    "sampleStdout": "0",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：数字字符个数\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "数字字符个数"
    ],
    "input": "一行字符串。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z143-c017",
    "level": "basic",
    "no": 199,
    "title": "季节判断",
    "subtitle": "按月份输出季节：3-5 春，6-",
    "brief": "按月份输出季节：3-5 春，6-8 夏，9-11 秋，其余冬。",
    "goal": "一个月份。；春、夏、秋、冬之一。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3",
        "expected": "春"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6",
        "expected": "夏"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "12",
        "expected": "冬"
      }
    ],
    "sampleStdin": "3",
    "sampleStdout": "春",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：季节判断\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 120,
    "concepts": [
      "日期",
      "季节判断"
    ],
    "input": "一个月份。",
    "output": "春、夏、秋、冬之一。",
    "docs": []
  },
  {
    "id": "z143-c018",
    "level": "basic",
    "no": 200,
    "title": "数组正数个数",
    "subtitle": "统计数组中大于 0 的元素个数。",
    "brief": "统计数组中大于 0 的元素个数。",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n1 2 3 4 5",
        "expected": "5"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n-3 0 4 -1 8 2",
        "expected": "3"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n7",
        "expected": "1"
      }
    ],
    "sampleStdin": "5\n1 2 3 4 5",
    "sampleStdout": "5",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：数组正数个数\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组正数个数"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z143-c019",
    "level": "basic",
    "no": 201,
    "title": "空格个数",
    "subtitle": "统计字符串中空格字符的个数。",
    "brief": "统计字符串中空格字符的个数。",
    "goal": "一行字符串。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello world",
        "expected": "1"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026",
        "expected": "1"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b c",
        "expected": "2"
      }
    ],
    "sampleStdin": "hello world",
    "sampleStdout": "1",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：空格个数\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "空格个数"
    ],
    "input": "一行字符串。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z143-c020",
    "level": "basic",
    "no": 202,
    "title": "判断点象限",
    "subtitle": "判断坐标点在第几象限；在坐标轴上",
    "brief": "判断坐标点在第几象限；在坐标轴上输出 0。",
    "goal": "一行 x、y。；1、2、3、4 或 0。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "1 1",
        "expected": "1"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "-1 2",
        "expected": "2"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "0 -3",
        "expected": "0"
      }
    ],
    "sampleStdin": "1 1",
    "sampleStdout": "1",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：判断点象限\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 120,
    "concepts": [
      "逻辑",
      "判断点象限"
    ],
    "input": "一行 x、y。",
    "output": "1、2、3、4 或 0。",
    "docs": []
  },
  {
    "id": "z143-c021",
    "level": "basic",
    "no": 203,
    "title": "数组负数个数",
    "subtitle": "统计数组中小于 0 的元素个数。",
    "brief": "统计数组中小于 0 的元素个数。",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n1 2 3 4 5",
        "expected": "0"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n-3 0 4 -1 8 2",
        "expected": "2"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n7",
        "expected": "0"
      }
    ],
    "sampleStdin": "5\n1 2 3 4 5",
    "sampleStdout": "0",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：数组负数个数\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组负数个数"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z143-c022",
    "level": "basic",
    "no": 204,
    "title": "单词个数",
    "subtitle": "统计字符串中由空格分隔的单词个数",
    "brief": "统计字符串中由空格分隔的单词个数。",
    "goal": "一行字符串。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello world",
        "expected": "2"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026",
        "expected": "2"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b c",
        "expected": "3"
      }
    ],
    "sampleStdin": "hello world",
    "sampleStdout": "2",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：单词个数\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "单词个数"
    ],
    "input": "一行字符串。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z143-c023",
    "level": "basic",
    "no": 205,
    "title": "判断坐标轴",
    "subtitle": "判断点在哪条坐标轴上。",
    "brief": "判断点在哪条坐标轴上。",
    "goal": "一行 x、y。；X轴/Y轴/原点/不在轴。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "0 5",
        "expected": "Y轴"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "-3 0",
        "expected": "X轴"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "0 0",
        "expected": "原点"
      }
    ],
    "sampleStdin": "0 5",
    "sampleStdout": "Y轴",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：判断坐标轴\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 120,
    "concepts": [
      "逻辑",
      "判断坐标轴"
    ],
    "input": "一行 x、y。",
    "output": "X轴/Y轴/原点/不在轴。",
    "docs": []
  },
  {
    "id": "z143-c024",
    "level": "basic",
    "no": 206,
    "title": "数组零的个数",
    "subtitle": "统计数组中等于 0 的元素个数。",
    "brief": "统计数组中等于 0 的元素个数。",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n1 2 3 4 5",
        "expected": "0"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n-3 0 4 -1 8 2",
        "expected": "1"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n7",
        "expected": "0"
      }
    ],
    "sampleStdin": "5\n1 2 3 4 5",
    "sampleStdout": "0",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：数组零的个数\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组零的个数"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z143-c025",
    "level": "basic",
    "no": 207,
    "title": "最短单词长度",
    "subtitle": "输出字符串中最短单词的字符数。",
    "brief": "输出字符串中最短单词的字符数。",
    "goal": "一行字符串。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello world",
        "expected": "5"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026",
        "expected": "4"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b c",
        "expected": "1"
      }
    ],
    "sampleStdin": "hello world",
    "sampleStdout": "5",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：最短单词长度\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "最短单词长度"
    ],
    "input": "一行字符串。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z143-c026",
    "level": "basic",
    "no": 208,
    "title": "判断整数区间",
    "subtitle": "判断整数 n 是否在闭区间 [l",
    "brief": "判断整数 n 是否在闭区间 [l,r] 内。",
    "goal": "一行 n、l、r。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5 1 10",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "0 -5 5",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "11 1 10",
        "expected": "NO"
      }
    ],
    "sampleStdin": "5 1 10",
    "sampleStdout": "YES",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：判断整数区间\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 120,
    "concepts": [
      "逻辑",
      "判断整数区间"
    ],
    "input": "一行 n、l、r。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z143-c027",
    "level": "basic",
    "no": 209,
    "title": "数组偶数个数",
    "subtitle": "统计数组中偶数的个数。",
    "brief": "统计数组中偶数的个数。",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n1 2 3 4 5",
        "expected": "2"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n-3 0 4 -1 8 2",
        "expected": "4"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n7",
        "expected": "0"
      }
    ],
    "sampleStdin": "5\n1 2 3 4 5",
    "sampleStdout": "2",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：数组偶数个数\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组偶数个数"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z143-c028",
    "level": "basic",
    "no": 210,
    "title": "指定字符出现次数",
    "subtitle": "统计字符串中指定字符出现的次数。",
    "brief": "统计字符串中指定字符出现的次数。",
    "goal": "第一行字符串，第二行一个字符。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello\nl",
        "expected": "2"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "banana\na",
        "expected": "3"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "abc\nz",
        "expected": "0"
      }
    ],
    "sampleStdin": "hello\nl",
    "sampleStdout": "2",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：指定字符出现次数\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "计数"
    ],
    "input": "第一行字符串，第二行一个字符。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z143-c029",
    "level": "basic",
    "no": 211,
    "title": "数组奇数个数",
    "subtitle": "统计数组中奇数的个数。",
    "brief": "统计数组中奇数的个数。",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n1 2 3 4 5",
        "expected": "3"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n-3 0 4 -1 8 2",
        "expected": "2"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n7",
        "expected": "1"
      }
    ],
    "sampleStdin": "5\n1 2 3 4 5",
    "sampleStdout": "3",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：数组奇数个数\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组奇数个数"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z143-c030",
    "level": "basic",
    "no": 212,
    "title": "最后一个单词",
    "subtitle": "输出字符串中最后一个单词。",
    "brief": "输出字符串中最后一个单词。",
    "goal": "一行字符串。；一个单词。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello world",
        "expected": "world"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026",
        "expected": "2026"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b c",
        "expected": "c"
      }
    ],
    "sampleStdin": "hello world",
    "sampleStdout": "world",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：最后一个单词\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "最后一个单词"
    ],
    "input": "一行字符串。",
    "output": "一个单词。",
    "docs": []
  },
  {
    "id": "z143-c031",
    "level": "basic",
    "no": 213,
    "title": "数组平方和",
    "subtitle": "求数组中每个元素平方后的总和。",
    "brief": "求数组中每个元素平方后的总和。",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n1 2 3 4 5",
        "expected": "55"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n-3 0 4 -1 8 2",
        "expected": "94"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n7",
        "expected": "49"
      }
    ],
    "sampleStdin": "5\n1 2 3 4 5",
    "sampleStdout": "55",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：数组平方和\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组平方和"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z143-c032",
    "level": "basic",
    "no": 214,
    "title": "首字母缩写",
    "subtitle": "把每个单词的首字母转成大写并拼接",
    "brief": "把每个单词的首字母转成大写并拼接输出。",
    "goal": "一行字符串。；一个大写缩写。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello world",
        "expected": "HW"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026",
        "expected": "J2"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b c",
        "expected": "ABC"
      }
    ],
    "sampleStdin": "hello world",
    "sampleStdout": "HW",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：首字母缩写\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "首字母缩写"
    ],
    "input": "一行字符串。",
    "output": "一个大写缩写。",
    "docs": []
  },
  {
    "id": "z143-c033",
    "level": "basic",
    "no": 215,
    "title": "数组绝对值和",
    "subtitle": "求数组中每个元素绝对值的总和。",
    "brief": "求数组中每个元素绝对值的总和。",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n1 2 3 4 5",
        "expected": "15"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n-3 0 4 -1 8 2",
        "expected": "18"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n7",
        "expected": "7"
      }
    ],
    "sampleStdin": "5\n1 2 3 4 5",
    "sampleStdout": "15",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：数组绝对值和\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组绝对值和"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z143-c034",
    "level": "basic",
    "no": 216,
    "title": "数组极差",
    "subtitle": "求数组最大值与最小值的差。",
    "brief": "求数组最大值与最小值的差。",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n1 2 3 4 5",
        "expected": "4"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n-3 0 4 -1 8 2",
        "expected": "11"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n7",
        "expected": "0"
      }
    ],
    "sampleStdin": "5\n1 2 3 4 5",
    "sampleStdout": "4",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：数组极差\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组极差"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z143-c035",
    "level": "basic",
    "no": 217,
    "title": "判断 3 的倍数",
    "subtitle": "判断整数是否为 3 的倍数。",
    "brief": "判断整数是否为 3 的倍数。",
    "goal": "一个整数 n。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "12",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "7",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "100",
        "expected": "NO"
      }
    ],
    "sampleStdin": "12",
    "sampleStdout": "YES",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：判断 3 的倍数\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 120,
    "concepts": [
      "整数",
      "判断 3 的倍数"
    ],
    "input": "一个整数 n。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z143-c036",
    "level": "basic",
    "no": 218,
    "title": "不同字符个数",
    "subtitle": "统计字符串中不同的非空格字符个数",
    "brief": "统计字符串中不同的非空格字符个数。",
    "goal": "一行字符串。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello world",
        "expected": "7"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026",
        "expected": "6"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b c",
        "expected": "3"
      }
    ],
    "sampleStdin": "hello world",
    "sampleStdout": "7",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：不同字符个数\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "不同字符个数"
    ],
    "input": "一行字符串。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z143-c037",
    "level": "basic",
    "no": 219,
    "title": "是否全数字",
    "subtitle": "判断字符串是否只由数字字符组成。",
    "brief": "判断字符串是否只由数字字符组成。",
    "goal": "一行字符串。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "12345",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "12a",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "0",
        "expected": "YES"
      }
    ],
    "sampleStdin": "12345",
    "sampleStdout": "YES",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：是否全数字\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "是否全数字"
    ],
    "input": "一行字符串。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z143-c038",
    "level": "basic",
    "no": 220,
    "title": "数组指定值出现次数",
    "subtitle": "统计数组中指定值 x 出现的次数",
    "brief": "统计数组中指定值 x 出现的次数。",
    "goal": "第一行 n、x，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5 3\n1 2 3 4 5",
        "expected": "1"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6 1\n-3 0 4 -1 8 2",
        "expected": "0"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "4 9\n9 8 7 6",
        "expected": "1"
      }
    ],
    "sampleStdin": "5 3\n1 2 3 4 5",
    "sampleStdout": "1",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：数组指定值出现次数\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "查找"
    ],
    "input": "第一行 n、x，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z143-c039",
    "level": "basic",
    "no": 221,
    "title": "是否全字母",
    "subtitle": "判断字符串是否只由字母组成。",
    "brief": "判断字符串是否只由字母组成。",
    "goal": "一行字符串。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "Hello",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "abc",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a1",
        "expected": "NO"
      }
    ],
    "sampleStdin": "Hello",
    "sampleStdout": "YES",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：是否全字母\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "是否全字母"
    ],
    "input": "一行字符串。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z143-c040",
    "level": "basic",
    "no": 222,
    "title": "是否包含子串",
    "subtitle": "判断第一个字符串是否包含第二个字",
    "brief": "判断第一个字符串是否包含第二个字符串。",
    "goal": "两行字符串。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "helloworld\nworld",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "abc\nbc",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "abc\nx",
        "expected": "NO"
      }
    ],
    "sampleStdin": "helloworld\nworld",
    "sampleStdout": "YES",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：是否包含子串\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "是否包含子串"
    ],
    "input": "两行字符串。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z143-c041",
    "level": "basic",
    "no": 223,
    "title": "判断两位数",
    "subtitle": "判断整数是否为两位数。",
    "brief": "判断整数是否为两位数。",
    "goal": "一个整数 n。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "12",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "7",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "100",
        "expected": "NO"
      }
    ],
    "sampleStdin": "12",
    "sampleStdout": "YES",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：判断两位数\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 120,
    "concepts": [
      "整数",
      "判断两位数"
    ],
    "input": "一个整数 n。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z143-c042",
    "level": "basic",
    "no": 224,
    "title": "字符串中字母个数",
    "subtitle": "统计字符串中英文字母的总个数。",
    "brief": "统计字符串中英文字母的总个数。",
    "goal": "一行字符串。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello world",
        "expected": "10"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026",
        "expected": "4"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b c",
        "expected": "3"
      }
    ],
    "sampleStdin": "hello world",
    "sampleStdout": "10",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：字符串中字母个数\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "字符串中字母个数"
    ],
    "input": "一行字符串。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z143-c043",
    "level": "basic",
    "no": 225,
    "title": "数组升序排序",
    "subtitle": "把数组按从小到大排序后输出。",
    "brief": "把数组按从小到大排序后输出。",
    "goal": "第一行 n，第二行 n 个整数。；一行升序排列的整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n1 2 3 4 5",
        "expected": "1 2 3 4 5"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n-3 0 4 -1 8 2",
        "expected": "-3 -1 0 2 4 8"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n7",
        "expected": "7"
      }
    ],
    "sampleStdin": "5\n1 2 3 4 5",
    "sampleStdout": "1 2 3 4 5",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：数组升序排序\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组升序排序"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一行升序排列的整数。",
    "docs": []
  },
  {
    "id": "z143-c044",
    "level": "basic",
    "no": 226,
    "title": "字符串转大写",
    "subtitle": "把字符串中的字母全部转成大写。",
    "brief": "把字符串中的字母全部转成大写。",
    "goal": "一行字符串。；转换后的字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello world",
        "expected": "HELLO WORLD"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026",
        "expected": "JAVA 2026"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b c",
        "expected": "A B C"
      }
    ],
    "sampleStdin": "hello world",
    "sampleStdout": "HELLO WORLD",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：字符串转大写\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "字符串转大写"
    ],
    "input": "一行字符串。",
    "output": "转换后的字符串。",
    "docs": []
  },
  {
    "id": "z143-c045",
    "level": "basic",
    "no": 227,
    "title": "数位最大值",
    "subtitle": "输出整数各位数字中的最大值。",
    "brief": "输出整数各位数字中的最大值。",
    "goal": "一个整数 n。；一个数字字符。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "12",
        "expected": "2"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "7",
        "expected": "7"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "100",
        "expected": "1"
      }
    ],
    "sampleStdin": "12",
    "sampleStdout": "2",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：数位最大值\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 120,
    "concepts": [
      "整数",
      "数位最大值"
    ],
    "input": "一个整数 n。",
    "output": "一个数字字符。",
    "docs": []
  },
  {
    "id": "z143-c046",
    "level": "basic",
    "no": 228,
    "title": "数组降序排序",
    "subtitle": "把数组按从大到小排序后输出。",
    "brief": "把数组按从大到小排序后输出。",
    "goal": "第一行 n，第二行 n 个整数。；一行降序排列的整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n1 2 3 4 5",
        "expected": "5 4 3 2 1"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n-3 0 4 -1 8 2",
        "expected": "8 4 2 0 -1 -3"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n7",
        "expected": "7"
      }
    ],
    "sampleStdin": "5\n1 2 3 4 5",
    "sampleStdout": "5 4 3 2 1",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：数组降序排序\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组降序排序"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一行降序排列的整数。",
    "docs": []
  },
  {
    "id": "z143-c047",
    "level": "basic",
    "no": 229,
    "title": "字符串转小写",
    "subtitle": "把字符串中的字母全部转成小写。",
    "brief": "把字符串中的字母全部转成小写。",
    "goal": "一行字符串。；转换后的字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello world",
        "expected": "hello world"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026",
        "expected": "java 2026"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b c",
        "expected": "a b c"
      }
    ],
    "sampleStdin": "hello world",
    "sampleStdout": "hello world",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：字符串转小写\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "字符串转小写"
    ],
    "input": "一行字符串。",
    "output": "转换后的字符串。",
    "docs": []
  },
  {
    "id": "z143-c048",
    "level": "basic",
    "no": 230,
    "title": "数位最小值",
    "subtitle": "输出整数各位数字中的最小值。",
    "brief": "输出整数各位数字中的最小值。",
    "goal": "一个整数 n。；一个数字字符。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "12",
        "expected": "1"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "7",
        "expected": "7"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "100",
        "expected": "0"
      }
    ],
    "sampleStdin": "12",
    "sampleStdout": "1",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：数位最小值\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 120,
    "concepts": [
      "整数",
      "数位最小值"
    ],
    "input": "一个整数 n。",
    "output": "一个数字字符。",
    "docs": []
  },
  {
    "id": "z143-c049",
    "level": "basic",
    "no": 231,
    "title": "大小写互换",
    "subtitle": "把大写字母转小写、小写字母转大写",
    "brief": "把大写字母转小写、小写字母转大写。",
    "goal": "一行字符串。；转换后的字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello world",
        "expected": "HELLO WORLD"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026",
        "expected": "jAVA 2026"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b c",
        "expected": "A B C"
      }
    ],
    "sampleStdin": "hello world",
    "sampleStdout": "HELLO WORLD",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：大小写互换\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "大小写互换"
    ],
    "input": "一行字符串。",
    "output": "转换后的字符串。",
    "docs": []
  },
  {
    "id": "z143-c050",
    "level": "basic",
    "no": 232,
    "title": "数位个数",
    "subtitle": "输出整数的十进制位数。",
    "brief": "输出整数的十进制位数。",
    "goal": "一个整数 n。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "12",
        "expected": "2"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "7",
        "expected": "1"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "100",
        "expected": "3"
      }
    ],
    "sampleStdin": "12",
    "sampleStdout": "2",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：数位个数\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 120,
    "concepts": [
      "整数",
      "数位个数"
    ],
    "input": "一个整数 n。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z143-c051",
    "level": "basic",
    "no": 233,
    "title": "数组右移一位",
    "subtitle": "把数组整体向右移动一位，末尾元素",
    "brief": "把数组整体向右移动一位，末尾元素搬到开头。",
    "goal": "第一行 n，第二行 n 个整数。；一行移动后的数组。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n1 2 3 4 5",
        "expected": "5 1 2 3 4"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n-3 0 4 -1 8 2",
        "expected": "2 -3 0 4 -1 8"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n7",
        "expected": "7"
      }
    ],
    "sampleStdin": "5\n1 2 3 4 5",
    "sampleStdout": "5 1 2 3 4",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：数组右移一位\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组右移一位"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一行移动后的数组。",
    "docs": []
  },
  {
    "id": "z143-c052",
    "level": "basic",
    "no": 234,
    "title": "去除所有空格",
    "subtitle": "删除字符串中的所有空格。",
    "brief": "删除字符串中的所有空格。",
    "goal": "一行字符串。；删除空格后的字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello world",
        "expected": "helloworld"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026",
        "expected": "Java2026"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b c",
        "expected": "abc"
      }
    ],
    "sampleStdin": "hello world",
    "sampleStdout": "helloworld",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：去除所有空格\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "去除所有空格"
    ],
    "input": "一行字符串。",
    "output": "删除空格后的字符串。",
    "docs": []
  },
  {
    "id": "z143-c053",
    "level": "intermediate",
    "no": 235,
    "title": "十进制转三进制",
    "subtitle": "把十进制非负整数转换成三进制字符",
    "brief": "把十进制非负整数转换成三进制字符串。",
    "goal": "一个非负整数 n。；一个三进制字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "12",
        "expected": "110"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "7",
        "expected": "21"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "100",
        "expected": "10201"
      }
    ],
    "sampleStdin": "12",
    "sampleStdout": "110",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：十进制转三进制\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 170,
    "concepts": [
      "进制",
      "十进制转三进制"
    ],
    "input": "一个非负整数 n。",
    "output": "一个三进制字符串。",
    "docs": []
  },
  {
    "id": "z143-c054",
    "level": "intermediate",
    "no": 236,
    "title": "矩阵元素和",
    "subtitle": "求矩阵所有元素的和。",
    "brief": "求矩阵所有元素的和。",
    "goal": "第一行 n，接下来 n 行每行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3\n1 2 3\n4 5 6\n7 8 9",
        "expected": "45"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "2\n-1 2\n3 4",
        "expected": "8"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n5",
        "expected": "5"
      }
    ],
    "sampleStdin": "3\n1 2 3\n4 5 6\n7 8 9",
    "sampleStdout": "45",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：矩阵元素和\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 170,
    "concepts": [
      "矩阵",
      "矩阵元素和"
    ],
    "input": "第一行 n，接下来 n 行每行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z143-c055",
    "level": "intermediate",
    "no": 237,
    "title": "一个月天数",
    "subtitle": "输出指定年份和月份的天数。",
    "brief": "输出指定年份和月份的天数。",
    "goal": "一行年份和月份。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "2024 2",
        "expected": "29"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "1900 2",
        "expected": "28"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "2000 2",
        "expected": "29"
      }
    ],
    "sampleStdin": "2024 2",
    "sampleStdout": "29",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：一个月天数\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 170,
    "concepts": [
      "日期",
      "一个月天数"
    ],
    "input": "一行年份和月份。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z143-c056",
    "level": "intermediate",
    "no": 238,
    "title": "三进制转十进制",
    "subtitle": "把三进制字符串转换成十进制整数。",
    "brief": "把三进制字符串转换成十进制整数。",
    "goal": "一个三进制字符串。；一个十进制整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "12",
        "expected": "5"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "21",
        "expected": "7"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "100",
        "expected": "9"
      }
    ],
    "sampleStdin": "12",
    "sampleStdout": "5",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：三进制转十进制\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 170,
    "concepts": [
      "进制",
      "三进制转十进制"
    ],
    "input": "一个三进制字符串。",
    "output": "一个十进制整数。",
    "docs": []
  },
  {
    "id": "z143-c057",
    "level": "intermediate",
    "no": 239,
    "title": "矩阵最大值",
    "subtitle": "求矩阵中的最大元素。",
    "brief": "求矩阵中的最大元素。",
    "goal": "第一行 n，接下来 n 行每行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3\n1 2 3\n4 5 6\n7 8 9",
        "expected": "9"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "2\n-1 2\n3 4",
        "expected": "4"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n5",
        "expected": "5"
      }
    ],
    "sampleStdin": "3\n1 2 3\n4 5 6\n7 8 9",
    "sampleStdout": "9",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：矩阵最大值\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 170,
    "concepts": [
      "矩阵",
      "矩阵最大值"
    ],
    "input": "第一行 n，接下来 n 行每行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z143-c058",
    "level": "intermediate",
    "no": 240,
    "title": "等比数列第 n 项",
    "subtitle": "已知首项 a、公比 r，求第 n",
    "brief": "已知首项 a、公比 r，求第 n 项。",
    "goal": "一行 a、r、n。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "2 3 4",
        "expected": "54"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "1 2 10",
        "expected": "512"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "5 1 3",
        "expected": "5"
      }
    ],
    "sampleStdin": "2 3 4",
    "sampleStdout": "54",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：等比数列第 n 项\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 170,
    "concepts": [
      "数列",
      "等比数列第 n 项"
    ],
    "input": "一行 a、r、n。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z143-c059",
    "level": "intermediate",
    "no": 241,
    "title": "星期几",
    "subtitle": "输出指定日期是星期几，用 1 到",
    "brief": "输出指定日期是星期几，用 1 到 7 表示周一到周日。",
    "goal": "一行年、月、日。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "2024 2 29",
        "expected": "4"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "1900 3 1",
        "expected": "4"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "2000 12 31",
        "expected": "7"
      }
    ],
    "sampleStdin": "2024 2 29",
    "sampleStdout": "4",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：星期几\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 170,
    "concepts": [
      "日期",
      "星期几"
    ],
    "input": "一行年、月、日。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z143-c060",
    "level": "intermediate",
    "no": 242,
    "title": "两个时间相差分钟",
    "subtitle": "求同一天内从第一个时间到第二个时",
    "brief": "求同一天内从第一个时间到第二个时间经过的分钟数。",
    "goal": "两行时间，格式 HH:MM。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "09:30\n11:15",
        "expected": "105"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "23:50\n00:20",
        "expected": "30"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "00:00\n00:00",
        "expected": "0"
      }
    ],
    "sampleStdin": "09:30\n11:15",
    "sampleStdout": "105",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：两个时间相差分钟\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 170,
    "concepts": [
      "时间",
      "两个时间相差分钟"
    ],
    "input": "两行时间，格式 HH:MM。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z143-c061",
    "level": "intermediate",
    "no": 243,
    "title": "判断质数",
    "subtitle": "判断整数是否为质数。",
    "brief": "判断整数是否为质数。",
    "goal": "一个整数 n。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "12",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "7",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "100",
        "expected": "NO"
      }
    ],
    "sampleStdin": "12",
    "sampleStdout": "NO",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：判断质数\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "判断质数"
    ],
    "input": "一个整数 n。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z143-c062",
    "level": "intermediate",
    "no": 244,
    "title": "十进制转五进制",
    "subtitle": "把十进制非负整数转换成五进制字符",
    "brief": "把十进制非负整数转换成五进制字符串。",
    "goal": "一个非负整数 n。；一个五进制字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "12",
        "expected": "22"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "7",
        "expected": "12"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "100",
        "expected": "400"
      }
    ],
    "sampleStdin": "12",
    "sampleStdout": "22",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：十进制转五进制\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 170,
    "concepts": [
      "进制",
      "十进制转五进制"
    ],
    "input": "一个非负整数 n。",
    "output": "一个五进制字符串。",
    "docs": []
  },
  {
    "id": "z143-c063",
    "level": "intermediate",
    "no": 245,
    "title": "矩阵最小值",
    "subtitle": "求矩阵中的最小元素。",
    "brief": "求矩阵中的最小元素。",
    "goal": "第一行 n，接下来 n 行每行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3\n1 2 3\n4 5 6\n7 8 9",
        "expected": "1"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "2\n-1 2\n3 4",
        "expected": "-1"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n5",
        "expected": "5"
      }
    ],
    "sampleStdin": "3\n1 2 3\n4 5 6\n7 8 9",
    "sampleStdout": "1",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：矩阵最小值\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 170,
    "concepts": [
      "矩阵",
      "矩阵最小值"
    ],
    "input": "第一行 n，接下来 n 行每行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z143-c064",
    "level": "intermediate",
    "no": 246,
    "title": "日期年内第几天",
    "subtitle": "输出指定日期是这一年的第几天。",
    "brief": "输出指定日期是这一年的第几天。",
    "goal": "一行年、月、日。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "2024 2 29",
        "expected": "60"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "1900 3 1",
        "expected": "60"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "2000 12 31",
        "expected": "366"
      }
    ],
    "sampleStdin": "2024 2 29",
    "sampleStdout": "60",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：日期年内第几天\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 170,
    "concepts": [
      "日期",
      "日期年内第几天"
    ],
    "input": "一行年、月、日。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z143-c065",
    "level": "intermediate",
    "no": 247,
    "title": "时间加分钟",
    "subtitle": "给一个 HH:MM 时间加上若干",
    "brief": "给一个 HH:MM 时间加上若干分钟，输出新时间。",
    "goal": "一行时间 HH:MM 和分钟数。；HH:MM 格式的新时间。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "09:30 45",
        "expected": "10:15"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "23:50 20",
        "expected": "00:10"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "00:00 0",
        "expected": "00:00"
      }
    ],
    "sampleStdin": "09:30 45",
    "sampleStdout": "10:15",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：时间加分钟\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 170,
    "concepts": [
      "时间",
      "时间加分钟"
    ],
    "input": "一行时间 HH:MM 和分钟数。",
    "output": "HH:MM 格式的新时间。",
    "docs": []
  },
  {
    "id": "z143-c066",
    "level": "intermediate",
    "no": 248,
    "title": "判断合数",
    "subtitle": "判断整数是否为合数。",
    "brief": "判断整数是否为合数。",
    "goal": "一个整数 n。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "12",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "7",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "100",
        "expected": "YES"
      }
    ],
    "sampleStdin": "12",
    "sampleStdout": "YES",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：判断合数\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "判断合数"
    ],
    "input": "一个整数 n。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z143-c067",
    "level": "intermediate",
    "no": 249,
    "title": "五进制转十进制",
    "subtitle": "把五进制字符串转换成十进制整数。",
    "brief": "把五进制字符串转换成十进制整数。",
    "goal": "一个五进制字符串。；一个十进制整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "13",
        "expected": "8"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "24",
        "expected": "14"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "100",
        "expected": "25"
      }
    ],
    "sampleStdin": "13",
    "sampleStdout": "8",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：五进制转十进制\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 170,
    "concepts": [
      "进制",
      "五进制转十进制"
    ],
    "input": "一个五进制字符串。",
    "output": "一个十进制整数。",
    "docs": []
  },
  {
    "id": "z143-c068",
    "level": "intermediate",
    "no": 250,
    "title": "矩阵正数个数",
    "subtitle": "统计矩阵中大于 0 的元素个数。",
    "brief": "统计矩阵中大于 0 的元素个数。",
    "goal": "第一行 n，接下来 n 行每行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3\n1 2 3\n4 5 6\n7 8 9",
        "expected": "9"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "2\n-1 2\n3 4",
        "expected": "3"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n5",
        "expected": "1"
      }
    ],
    "sampleStdin": "3\n1 2 3\n4 5 6\n7 8 9",
    "sampleStdout": "9",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：矩阵正数个数\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 170,
    "concepts": [
      "矩阵",
      "矩阵正数个数"
    ],
    "input": "第一行 n，接下来 n 行每行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z143-c069",
    "level": "intermediate",
    "no": 251,
    "title": "三角形类型",
    "subtitle": "判断三边构成的三角形类型：等边、",
    "brief": "判断三边构成的三角形类型：等边、等腰、普通或不是。",
    "goal": "一行三个正整数。；等边/等腰/普通/不是。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3 4 5",
        "expected": "普通"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "5 5 5",
        "expected": "等边"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1 2 3",
        "expected": "不是"
      }
    ],
    "sampleStdin": "3 4 5",
    "sampleStdout": "普通",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：三角形类型\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 170,
    "concepts": [
      "逻辑",
      "三角形类型"
    ],
    "input": "一行三个正整数。",
    "output": "等边/等腰/普通/不是。",
    "docs": []
  },
  {
    "id": "z143-c070",
    "level": "intermediate",
    "no": 252,
    "title": "判断完全平方数",
    "subtitle": "判断整数是否为完全平方数。",
    "brief": "判断整数是否为完全平方数。",
    "goal": "一个整数 n。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "12",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "7",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "100",
        "expected": "YES"
      }
    ],
    "sampleStdin": "12",
    "sampleStdout": "NO",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：判断完全平方数\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "判断完全平方数"
    ],
    "input": "一个整数 n。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z143-c071",
    "level": "intermediate",
    "no": 253,
    "title": "十进制转七进制",
    "subtitle": "把十进制非负整数转换成七进制字符",
    "brief": "把十进制非负整数转换成七进制字符串。",
    "goal": "一个非负整数 n。；一个七进制字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "12",
        "expected": "15"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "7",
        "expected": "10"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "100",
        "expected": "202"
      }
    ],
    "sampleStdin": "12",
    "sampleStdout": "15",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：十进制转七进制\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 170,
    "concepts": [
      "进制",
      "十进制转七进制"
    ],
    "input": "一个非负整数 n。",
    "output": "一个七进制字符串。",
    "docs": []
  },
  {
    "id": "z143-c072",
    "level": "intermediate",
    "no": 254,
    "title": "矩阵行和",
    "subtitle": "分别求矩阵每一行的元素之和。",
    "brief": "分别求矩阵每一行的元素之和。",
    "goal": "第一行 n、m，接下来 n 行每行 m 个整数。；一行 n 个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "2 3\n1 2 3\n4 5 6",
        "expected": "6 15"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "3 2\n-1 2\n3 4\n5 6",
        "expected": "1 7 11"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1 1\n7",
        "expected": "7"
      }
    ],
    "sampleStdin": "2 3\n1 2 3\n4 5 6",
    "sampleStdout": "6 15",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：矩阵行和\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 170,
    "concepts": [
      "矩阵",
      "矩阵行和"
    ],
    "input": "第一行 n、m，接下来 n 行每行 m 个整数。",
    "output": "一行 n 个整数。",
    "docs": []
  },
  {
    "id": "z143-c073",
    "level": "intermediate",
    "no": 255,
    "title": "判断日期先后",
    "subtitle": "比较两个日期，输出较早、较晚或相",
    "brief": "比较两个日期，输出较早、较晚或相同。",
    "goal": "两行日期，格式 YYYY MM DD。；早/晚/相同。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "2024 1 1\n2024 1 2",
        "expected": "早"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "2024 5 1\n2024 5 1",
        "expected": "相同"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "2023 12 31\n2024 1 1",
        "expected": "早"
      }
    ],
    "sampleStdin": "2024 1 1\n2024 1 2",
    "sampleStdout": "早",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：判断日期先后\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 170,
    "concepts": [
      "日期",
      "判断日期先后"
    ],
    "input": "两行日期，格式 YYYY MM DD。",
    "output": "早/晚/相同。",
    "docs": []
  },
  {
    "id": "z143-c074",
    "level": "intermediate",
    "no": 256,
    "title": "判断完全立方数",
    "subtitle": "判断整数是否为完全立方数。",
    "brief": "判断整数是否为完全立方数。",
    "goal": "一个整数 n。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "8",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "27",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "100",
        "expected": "NO"
      }
    ],
    "sampleStdin": "8",
    "sampleStdout": "YES",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：判断完全立方数\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "判断完全立方数"
    ],
    "input": "一个整数 n。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z143-c075",
    "level": "intermediate",
    "no": 257,
    "title": "七进制转十进制",
    "subtitle": "把七进制字符串转换成十进制整数。",
    "brief": "把七进制字符串转换成十进制整数。",
    "goal": "一个七进制字符串。；一个十进制整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "15",
        "expected": "12"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "26",
        "expected": "20"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "100",
        "expected": "49"
      }
    ],
    "sampleStdin": "15",
    "sampleStdout": "12",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：七进制转十进制\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 170,
    "concepts": [
      "进制",
      "七进制转十进制"
    ],
    "input": "一个七进制字符串。",
    "output": "一个十进制整数。",
    "docs": []
  },
  {
    "id": "z143-c076",
    "level": "intermediate",
    "no": 258,
    "title": "矩阵行最大值",
    "subtitle": "分别求矩阵每一行的最大值。",
    "brief": "分别求矩阵每一行的最大值。",
    "goal": "第一行 n、m，接下来 n 行每行 m 个整数。；一行 n 个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "2 3\n1 2 3\n4 5 6",
        "expected": "3 6"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "3 2\n-1 2\n3 4\n5 6",
        "expected": "2 4 6"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1 1\n7",
        "expected": "7"
      }
    ],
    "sampleStdin": "2 3\n1 2 3\n4 5 6",
    "sampleStdout": "3 6",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：矩阵行最大值\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 170,
    "concepts": [
      "矩阵",
      "矩阵行最大值"
    ],
    "input": "第一行 n、m，接下来 n 行每行 m 个整数。",
    "output": "一行 n 个整数。",
    "docs": []
  },
  {
    "id": "z143-c077",
    "level": "intermediate",
    "no": 259,
    "title": "二进制转八进制",
    "subtitle": "把二进制字符串转换成八进制字符串",
    "brief": "把二进制字符串转换成八进制字符串。",
    "goal": "一个二进制字符串。；一个八进制字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "1010",
        "expected": "12"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "1111",
        "expected": "17"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "100000",
        "expected": "40"
      }
    ],
    "sampleStdin": "1010",
    "sampleStdout": "12",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：二进制转八进制\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 170,
    "concepts": [
      "进制",
      "二进制转八进制"
    ],
    "input": "一个二进制字符串。",
    "output": "一个八进制字符串。",
    "docs": []
  },
  {
    "id": "z143-c078",
    "level": "intermediate",
    "no": 260,
    "title": "矩阵列最大值",
    "subtitle": "分别求矩阵每一列的最大值。",
    "brief": "分别求矩阵每一列的最大值。",
    "goal": "第一行 n、m，接下来 n 行每行 m 个整数。；一行 m 个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "2 3\n1 2 3\n4 5 6",
        "expected": "4 5 6"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "3 2\n-1 2\n3 4\n5 6",
        "expected": "5 6"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1 1\n7",
        "expected": "7"
      }
    ],
    "sampleStdin": "2 3\n1 2 3\n4 5 6",
    "sampleStdout": "4 5 6",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：矩阵列最大值\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 170,
    "concepts": [
      "矩阵",
      "矩阵列最大值"
    ],
    "input": "第一行 n、m，接下来 n 行每行 m 个整数。",
    "output": "一行 m 个整数。",
    "docs": []
  },
  {
    "id": "z143-c079",
    "level": "intermediate",
    "no": 261,
    "title": "判断降序数",
    "subtitle": "判断整数的各位数字是否从左到右不",
    "brief": "判断整数的各位数字是否从左到右不递增。",
    "goal": "一个整数 n。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "12",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "7",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "100",
        "expected": "YES"
      }
    ],
    "sampleStdin": "12",
    "sampleStdout": "NO",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：判断降序数\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "判断降序数"
    ],
    "input": "一个整数 n。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z143-c080",
    "level": "intermediate",
    "no": 262,
    "title": "八进制转二进制",
    "subtitle": "把八进制字符串转换成二进制字符串",
    "brief": "把八进制字符串转换成二进制字符串。",
    "goal": "一个八进制字符串。；一个二进制字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "12",
        "expected": "1010"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "17",
        "expected": "1111"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "40",
        "expected": "100000"
      }
    ],
    "sampleStdin": "12",
    "sampleStdout": "1010",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：八进制转二进制\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 170,
    "concepts": [
      "进制",
      "八进制转二进制"
    ],
    "input": "一个八进制字符串。",
    "output": "一个二进制字符串。",
    "docs": []
  },
  {
    "id": "z143-c081",
    "level": "intermediate",
    "no": 263,
    "title": "矩阵副对角线和",
    "subtitle": "求矩阵副对角线（右上到左下）元素",
    "brief": "求矩阵副对角线（右上到左下）元素之和。",
    "goal": "第一行 n，接下来 n 行每行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3\n1 2 3\n4 5 6\n7 8 9",
        "expected": "15"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "2\n-1 2\n3 4",
        "expected": "5"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n5",
        "expected": "5"
      }
    ],
    "sampleStdin": "3\n1 2 3\n4 5 6\n7 8 9",
    "sampleStdout": "15",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：矩阵副对角线和\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 170,
    "concepts": [
      "矩阵",
      "矩阵副对角线和"
    ],
    "input": "第一行 n，接下来 n 行每行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z143-c082",
    "level": "intermediate",
    "no": 264,
    "title": "第一个不重复字符",
    "subtitle": "输出字符串中第一个只出现一次的字",
    "brief": "输出字符串中第一个只出现一次的字符；没有则输出 -1。",
    "goal": "一行字符串。；一个字符或 -1。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello world",
        "expected": "h"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026",
        "expected": "J"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b c",
        "expected": "a"
      }
    ],
    "sampleStdin": "hello world",
    "sampleStdout": "h",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：第一个不重复字符\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 170,
    "concepts": [
      "字符串",
      "第一个不重复字符"
    ],
    "input": "一行字符串。",
    "output": "一个字符或 -1。",
    "docs": []
  },
  {
    "id": "z143-c083",
    "level": "intermediate",
    "no": 265,
    "title": "判断升序数",
    "subtitle": "判断整数的各位数字是否从左到右不",
    "brief": "判断整数的各位数字是否从左到右不递减。",
    "goal": "一个整数 n。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "12",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "7",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "100",
        "expected": "NO"
      }
    ],
    "sampleStdin": "12",
    "sampleStdout": "YES",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：判断升序数\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "判断升序数"
    ],
    "input": "一个整数 n。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z143-c084",
    "level": "intermediate",
    "no": 266,
    "title": "十六进制转二进制",
    "subtitle": "把十六进制字符串转换成二进制字符",
    "brief": "把十六进制字符串转换成二进制字符串。",
    "goal": "一个十六进制字符串。；一个二进制字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "1A",
        "expected": "11010"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "FF",
        "expected": "11111111"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "10",
        "expected": "10000"
      }
    ],
    "sampleStdin": "1A",
    "sampleStdout": "11010",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：十六进制转二进制\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 170,
    "concepts": [
      "进制",
      "十六进制转二进制"
    ],
    "input": "一个十六进制字符串。",
    "output": "一个二进制字符串。",
    "docs": []
  },
  {
    "id": "z143-c085",
    "level": "intermediate",
    "no": 267,
    "title": "矩阵四个角和",
    "subtitle": "求矩阵左上、右上、左下、右下四个",
    "brief": "求矩阵左上、右上、左下、右下四个角元素之和。",
    "goal": "第一行 n，接下来 n 行每行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3\n1 2 3\n4 5 6\n7 8 9",
        "expected": "20"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "2\n-1 2\n3 4",
        "expected": "8"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n5",
        "expected": "5"
      }
    ],
    "sampleStdin": "3\n1 2 3\n4 5 6\n7 8 9",
    "sampleStdout": "20",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：矩阵四个角和\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 170,
    "concepts": [
      "矩阵",
      "矩阵四个角和"
    ],
    "input": "第一行 n，接下来 n 行每行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z143-c086",
    "level": "intermediate",
    "no": 268,
    "title": "数组元素乘积",
    "subtitle": "求数组中所有元素的乘积。",
    "brief": "求数组中所有元素的乘积。",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n1 2 3 4 5",
        "expected": "120"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n-3 0 4 -1 8 2",
        "expected": "0"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n7",
        "expected": "7"
      }
    ],
    "sampleStdin": "5\n1 2 3 4 5",
    "sampleStdout": "120",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：数组元素乘积\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 170,
    "concepts": [
      "数组",
      "数组元素乘积"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z143-c087",
    "level": "intermediate",
    "no": 269,
    "title": "判断哈沙德数",
    "subtitle": "判断整数能否被它的数位和整除。",
    "brief": "判断整数能否被它的数位和整除。",
    "goal": "一个整数 n。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "12",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "11",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "100",
        "expected": "YES"
      }
    ],
    "sampleStdin": "12",
    "sampleStdout": "YES",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：判断哈沙德数\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "判断哈沙德数"
    ],
    "input": "一个整数 n。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z143-c088",
    "level": "intermediate",
    "no": 270,
    "title": "二进制转十六进制",
    "subtitle": "把二进制字符串转换成十六进制字符",
    "brief": "把二进制字符串转换成十六进制字符串。",
    "goal": "一个二进制字符串。；一个大写十六进制字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "1010",
        "expected": "A"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "1111",
        "expected": "F"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "100000",
        "expected": "20"
      }
    ],
    "sampleStdin": "1010",
    "sampleStdout": "A",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：二进制转十六进制\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 170,
    "concepts": [
      "进制",
      "二进制转十六进制"
    ],
    "input": "一个二进制字符串。",
    "output": "一个大写十六进制字符串。",
    "docs": []
  },
  {
    "id": "z143-c089",
    "level": "intermediate",
    "no": 271,
    "title": "忽略大小写回文",
    "subtitle": "忽略空格和大小写，判断字符串是否",
    "brief": "忽略空格和大小写，判断字符串是否回文。",
    "goal": "一行字符串。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "A man, a plan, a canal: Panama",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "hello",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "No lemon, no melon",
        "expected": "YES"
      }
    ],
    "sampleStdin": "A man, a plan, a canal: Panama",
    "sampleStdout": "YES",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：忽略大小写回文\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 170,
    "concepts": [
      "字符串",
      "忽略大小写回文"
    ],
    "input": "一行字符串。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z143-c090",
    "level": "intermediate",
    "no": 272,
    "title": "判断 2 的幂",
    "subtitle": "判断整数是否为 2 的正整数次幂",
    "brief": "判断整数是否为 2 的正整数次幂。",
    "goal": "一个整数 n。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "8",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "10",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1",
        "expected": "YES"
      }
    ],
    "sampleStdin": "8",
    "sampleStdout": "YES",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：判断 2 的幂\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "判断 2 的幂"
    ],
    "input": "一个整数 n。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z143-c091",
    "level": "intermediate",
    "no": 273,
    "title": "矩阵每行反转",
    "subtitle": "把矩阵每一行左右反转后输出。",
    "brief": "把矩阵每一行左右反转后输出。",
    "goal": "第一行 n，接下来 n 行每行 n 个整数。；n 行，每行 m 个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3\n1 2 3\n4 5 6\n7 8 9",
        "expected": "3 2 1\n6 5 4\n9 8 7"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "2\n-1 2\n3 4",
        "expected": "2 -1\n4 3"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n5",
        "expected": "5"
      }
    ],
    "sampleStdin": "3\n1 2 3\n4 5 6\n7 8 9",
    "sampleStdout": "3 2 1\n6 5 4\n9 8 7",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：矩阵每行反转\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 170,
    "concepts": [
      "矩阵",
      "矩阵每行反转"
    ],
    "input": "第一行 n，接下来 n 行每行 n 个整数。",
    "output": "n 行，每行 m 个整数。",
    "docs": []
  },
  {
    "id": "z143-c092",
    "level": "intermediate",
    "no": 274,
    "title": "变位词判断",
    "subtitle": "判断两个字符串是否由相同字母重新",
    "brief": "判断两个字符串是否由相同字母重新排列而成。",
    "goal": "两行字符串。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "listen\nsilent",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "hello\nworld",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "Dormitory\ndirty room",
        "expected": "YES"
      }
    ],
    "sampleStdin": "listen\nsilent",
    "sampleStdout": "YES",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：变位词判断\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 170,
    "concepts": [
      "字符串",
      "变位词判断"
    ],
    "input": "两行字符串。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z143-c093",
    "level": "intermediate",
    "no": 275,
    "title": "矩阵主对角线最大值",
    "subtitle": "求矩阵主对角线上的最大元素。",
    "brief": "求矩阵主对角线上的最大元素。",
    "goal": "第一行 n，接下来 n 行每行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3\n1 2 3\n4 5 6\n7 8 9",
        "expected": "9"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "2\n-1 2\n3 4",
        "expected": "4"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n5",
        "expected": "5"
      }
    ],
    "sampleStdin": "3\n1 2 3\n4 5 6\n7 8 9",
    "sampleStdout": "9",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：矩阵主对角线最大值\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 170,
    "concepts": [
      "矩阵",
      "矩阵主对角线最大值"
    ],
    "input": "第一行 n，接下来 n 行每行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z143-c094",
    "level": "intermediate",
    "no": 276,
    "title": "数组第二大值",
    "subtitle": "输出数组中第二大的不同元素。",
    "brief": "输出数组中第二大的不同元素。",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n1 2 3 4 5",
        "expected": "4"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n-3 0 4 -1 8 2",
        "expected": "4"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n7",
        "expected": "7"
      }
    ],
    "sampleStdin": "5\n1 2 3 4 5",
    "sampleStdout": "4",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：数组第二大值\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 170,
    "concepts": [
      "数组",
      "数组第二大值"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z143-c095",
    "level": "intermediate",
    "no": 277,
    "title": "判断互质",
    "subtitle": "判断两个整数是否互质。",
    "brief": "判断两个整数是否互质。",
    "goal": "一行两个整数。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "12 18",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "7 5",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "100 75",
        "expected": "NO"
      }
    ],
    "sampleStdin": "12 18",
    "sampleStdout": "NO",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：判断互质\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 170,
    "concepts": [
      "数字",
      "判断互质"
    ],
    "input": "一行两个整数。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z143-c096",
    "level": "intermediate",
    "no": 278,
    "title": "矩阵副对角线最大值",
    "subtitle": "求矩阵副对角线上的最大元素。",
    "brief": "求矩阵副对角线上的最大元素。",
    "goal": "第一行 n，接下来 n 行每行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3\n1 2 3\n4 5 6\n7 8 9",
        "expected": "7"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "2\n-1 2\n3 4",
        "expected": "3"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n5",
        "expected": "5"
      }
    ],
    "sampleStdin": "3\n1 2 3\n4 5 6\n7 8 9",
    "sampleStdout": "7",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：矩阵副对角线最大值\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 170,
    "concepts": [
      "矩阵",
      "矩阵副对角线最大值"
    ],
    "input": "第一行 n，接下来 n 行每行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z143-c097",
    "level": "intermediate",
    "no": 279,
    "title": "数组第二小值",
    "subtitle": "输出数组中第二小的不同元素。",
    "brief": "输出数组中第二小的不同元素。",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n1 2 3 4 5",
        "expected": "2"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n-3 0 4 -1 8 2",
        "expected": "-1"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n7",
        "expected": "7"
      }
    ],
    "sampleStdin": "5\n1 2 3 4 5",
    "sampleStdout": "2",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：数组第二小值\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 170,
    "concepts": [
      "数组",
      "数组第二小值"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z143-c098",
    "level": "intermediate",
    "no": 280,
    "title": "最高频字符",
    "subtitle": "输出字符串中出现次数最多的非空格",
    "brief": "输出字符串中出现次数最多的非空格字符；并列取 ASCII 较小者。",
    "goal": "一行字符串。；一个字符。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello world",
        "expected": "l"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026",
        "expected": "2"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b c",
        "expected": "a"
      }
    ],
    "sampleStdin": "hello world",
    "sampleStdout": "l",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：最高频字符\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 170,
    "concepts": [
      "字符串",
      "最高频字符"
    ],
    "input": "一行字符串。",
    "output": "一个字符。",
    "docs": []
  },
  {
    "id": "z143-c099",
    "level": "intermediate",
    "no": 281,
    "title": "矩阵每列最小值",
    "subtitle": "分别求矩阵每一列的最小值。",
    "brief": "分别求矩阵每一列的最小值。",
    "goal": "第一行 n、m，接下来 n 行每行 m 个整数。；一行 m 个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "2 3\n1 2 3\n4 5 6",
        "expected": "1 2 3"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "3 2\n-1 2\n3 4\n5 6",
        "expected": "-1 2"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1 1\n7",
        "expected": "7"
      }
    ],
    "sampleStdin": "2 3\n1 2 3\n4 5 6",
    "sampleStdout": "1 2 3",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：矩阵每列最小值\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 170,
    "concepts": [
      "矩阵",
      "矩阵每列最小值"
    ],
    "input": "第一行 n、m，接下来 n 行每行 m 个整数。",
    "output": "一行 m 个整数。",
    "docs": []
  },
  {
    "id": "z143-c100",
    "level": "intermediate",
    "no": 282,
    "title": "数组频率最高元素",
    "subtitle": "输出数组中出现次数最多的元素；并",
    "brief": "输出数组中出现次数最多的元素；并列时取较小的值。",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n1 2 3 4 5",
        "expected": "1"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n-3 0 4 -1 8 2",
        "expected": "-3"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n7",
        "expected": "7"
      }
    ],
    "sampleStdin": "5\n1 2 3 4 5",
    "sampleStdout": "1",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：数组频率最高元素\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 170,
    "concepts": [
      "数组",
      "数组频率最高元素"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z143-c101",
    "level": "intermediate",
    "no": 283,
    "title": "判断三角数",
    "subtitle": "判断整数能否表示成 1+2+..",
    "brief": "判断整数能否表示成 1+2+...+k。",
    "goal": "一个整数 n。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "10",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "7",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "8",
        "expected": "NO"
      }
    ],
    "sampleStdin": "10",
    "sampleStdout": "YES",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：判断三角数\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "判断三角数"
    ],
    "input": "一个整数 n。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z143-c102",
    "level": "intermediate",
    "no": 284,
    "title": "数组高于平均值个数",
    "subtitle": "统计数组中严格大于平均值的元素个",
    "brief": "统计数组中严格大于平均值的元素个数。",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n1 2 3 4 5",
        "expected": "2"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n-3 0 4 -1 8 2",
        "expected": "3"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n7",
        "expected": "0"
      }
    ],
    "sampleStdin": "5\n1 2 3 4 5",
    "sampleStdout": "2",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：数组高于平均值个数\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 170,
    "concepts": [
      "数组",
      "数组高于平均值个数"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z143-c103",
    "level": "intermediate",
    "no": 285,
    "title": "数组整除元素个数",
    "subtitle": "统计数组中能被 x 整除的元素个",
    "brief": "统计数组中能被 x 整除的元素个数。",
    "goal": "第一行 n、x，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5 1\n1 2 3 4 5",
        "expected": "5"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6 2\n-3 0 4 -1 8 2",
        "expected": "4"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "4 4\n9 8 7 6",
        "expected": "1"
      }
    ],
    "sampleStdin": "5 1\n1 2 3 4 5",
    "sampleStdout": "5",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：数组整除元素个数\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 170,
    "concepts": [
      "数组",
      "查找"
    ],
    "input": "第一行 n、x，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z143-c104",
    "level": "intermediate",
    "no": 286,
    "title": "连续重复最大长度",
    "subtitle": "输出字符串中同一个字符连续出现的",
    "brief": "输出字符串中同一个字符连续出现的最大长度。",
    "goal": "一行字符串。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello world",
        "expected": "2"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026",
        "expected": "1"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b c",
        "expected": "1"
      }
    ],
    "sampleStdin": "hello world",
    "sampleStdout": "2",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：连续重复最大长度\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 170,
    "concepts": [
      "字符串",
      "连续重复最大长度"
    ],
    "input": "一行字符串。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z143-c105",
    "level": "intermediate",
    "no": 287,
    "title": "数组首尾配对最大和",
    "subtitle": "把数组首尾两两配对，输出配对和的",
    "brief": "把数组首尾两两配对，输出配对和的最大值。",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n1 2 3 4 5",
        "expected": "6"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n-3 0 4 -1 8 2",
        "expected": "8"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n7",
        "expected": "14"
      }
    ],
    "sampleStdin": "5\n1 2 3 4 5",
    "sampleStdout": "6",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：数组首尾配对最大和\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 170,
    "concepts": [
      "数组",
      "数组首尾配对最大和"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z143-c106",
    "level": "intermediate",
    "no": 288,
    "title": "数组左旋",
    "subtitle": "把数组整体向左旋转 k 个位置。",
    "brief": "把数组整体向左旋转 k 个位置。",
    "goal": "第一行 n、k，第二行 n 个整数。；一行旋转后的数组。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5 2\n1 2 3 4 5",
        "expected": "3 4 5 1 2"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6 3\n-3 0 4 -1 8 2",
        "expected": "-1 8 2 -3 0 4"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "4 4\n9 8 7 6",
        "expected": "9 8 7 6"
      }
    ],
    "sampleStdin": "5 2\n1 2 3 4 5",
    "sampleStdout": "3 4 5 1 2",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：数组左旋\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 170,
    "concepts": [
      "数组",
      "参数"
    ],
    "input": "第一行 n、k，第二行 n 个整数。",
    "output": "一行旋转后的数组。",
    "docs": []
  },
  {
    "id": "z143-c107",
    "level": "intermediate",
    "no": 289,
    "title": "数位偶数个数",
    "subtitle": "统计整数各位数字中偶数的个数。",
    "brief": "统计整数各位数字中偶数的个数。",
    "goal": "一个整数 n。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "12",
        "expected": "1"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "7",
        "expected": "0"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "100",
        "expected": "2"
      }
    ],
    "sampleStdin": "12",
    "sampleStdout": "1",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：数位偶数个数\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "数位偶数个数"
    ],
    "input": "一个整数 n。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z143-c108",
    "level": "intermediate",
    "no": 290,
    "title": "数组去重保序",
    "subtitle": "删除重复元素，保留每个元素第一次",
    "brief": "删除重复元素，保留每个元素第一次出现的顺序。",
    "goal": "第一行 n，第二行 n 个整数。；一行去重后的数组。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n1 2 3 4 5",
        "expected": "1 2 3 4 5"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n-3 0 4 -1 8 2",
        "expected": "-3 0 4 -1 8 2"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n7",
        "expected": "7"
      }
    ],
    "sampleStdin": "5\n1 2 3 4 5",
    "sampleStdout": "1 2 3 4 5",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：数组去重保序\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 170,
    "concepts": [
      "数组",
      "数组去重保序"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一行去重后的数组。",
    "docs": []
  },
  {
    "id": "z143-c109",
    "level": "intermediate",
    "no": 291,
    "title": "去除所有元音",
    "subtitle": "删除字符串中的 a、e、i、o、",
    "brief": "删除字符串中的 a、e、i、o、u（不区分大小写）。",
    "goal": "一行字符串。；删除元音后的字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello world",
        "expected": "hll wrld"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026",
        "expected": "Jv 2026"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b c",
        "expected": " b c"
      }
    ],
    "sampleStdin": "hello world",
    "sampleStdout": "hll wrld",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：去除所有元音\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 170,
    "concepts": [
      "字符串",
      "去除所有元音"
    ],
    "input": "一行字符串。",
    "output": "删除元音后的字符串。",
    "docs": []
  },
  {
    "id": "z143-c110",
    "level": "challenge",
    "no": 292,
    "title": "三个数最大公约数",
    "subtitle": "求三个正整数的最大公约数。",
    "brief": "求三个正整数的最大公约数。",
    "goal": "一行三个正整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "12 18 24",
        "expected": "6"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "7 5 3",
        "expected": "1"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "100 75 50",
        "expected": "25"
      }
    ],
    "sampleStdin": "12 18 24",
    "sampleStdout": "6",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：三个数最大公约数\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 230,
    "concepts": [
      "数论",
      "三个数最大公约数"
    ],
    "input": "一行三个正整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z143-c111",
    "level": "challenge",
    "no": 293,
    "title": "判断阿姆斯特朗数",
    "subtitle": "判断整数是否等于各位数字的位数次",
    "brief": "判断整数是否等于各位数字的位数次方和。",
    "goal": "一个整数 n。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "12",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "7",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "100",
        "expected": "NO"
      }
    ],
    "sampleStdin": "12",
    "sampleStdout": "NO",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：判断阿姆斯特朗数\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 230,
    "concepts": [
      "整数",
      "判断阿姆斯特朗数"
    ],
    "input": "一个整数 n。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z143-c112",
    "level": "challenge",
    "no": 294,
    "title": "矩阵是否对称",
    "subtitle": "判断矩阵是否关于主对角线对称。",
    "brief": "判断矩阵是否关于主对角线对称。",
    "goal": "第一行 n，接下来 n 行每行 n 个整数。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3\n1 2 3\n4 5 6\n7 8 9",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "2\n-1 2\n3 4",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n5",
        "expected": "YES"
      }
    ],
    "sampleStdin": "3\n1 2 3\n4 5 6\n7 8 9",
    "sampleStdout": "NO",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：矩阵是否对称\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 230,
    "concepts": [
      "矩阵",
      "矩阵是否对称"
    ],
    "input": "第一行 n，接下来 n 行每行 n 个整数。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z143-c113",
    "level": "challenge",
    "no": 295,
    "title": "判断快乐数",
    "subtitle": "反复把数字换成各位平方和，判断最",
    "brief": "反复把数字换成各位平方和，判断最终能否到 1。",
    "goal": "一个整数 n。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "12",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "7",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "100",
        "expected": "YES"
      }
    ],
    "sampleStdin": "12",
    "sampleStdout": "NO",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：判断快乐数\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 230,
    "concepts": [
      "整数",
      "判断快乐数"
    ],
    "input": "一个整数 n。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z143-c114",
    "level": "challenge",
    "no": 296,
    "title": "矩阵是否单位矩阵",
    "subtitle": "判断矩阵是否为单位矩阵。",
    "brief": "判断矩阵是否为单位矩阵。",
    "goal": "第一行 n，接下来 n 行每行 n 个整数。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3\n1 0 0\n0 1 0\n0 0 1",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "2\n-1 2\n3 4",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n1",
        "expected": "YES"
      }
    ],
    "sampleStdin": "3\n1 0 0\n0 1 0\n0 0 1",
    "sampleStdout": "YES",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：矩阵是否单位矩阵\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 230,
    "concepts": [
      "矩阵",
      "矩阵是否单位矩阵"
    ],
    "input": "第一行 n，接下来 n 行每行 n 个整数。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z143-c115",
    "level": "challenge",
    "no": 297,
    "title": "判断丰数",
    "subtitle": "判断整数的真因子之和是否大于它本",
    "brief": "判断整数的真因子之和是否大于它本身。",
    "goal": "一个整数 n。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "12",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "7",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "100",
        "expected": "YES"
      }
    ],
    "sampleStdin": "12",
    "sampleStdout": "YES",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：判断丰数\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 230,
    "concepts": [
      "整数",
      "判断丰数"
    ],
    "input": "一个整数 n。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z143-c116",
    "level": "challenge",
    "no": 298,
    "title": "判断亏数",
    "subtitle": "判断整数的真因子之和是否小于它本",
    "brief": "判断整数的真因子之和是否小于它本身。",
    "goal": "一个整数 n。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "12",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "7",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "100",
        "expected": "NO"
      }
    ],
    "sampleStdin": "12",
    "sampleStdout": "NO",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：判断亏数\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 230,
    "concepts": [
      "整数",
      "判断亏数"
    ],
    "input": "一个整数 n。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z143-c117",
    "level": "challenge",
    "no": 299,
    "title": "判断丑数",
    "subtitle": "判断整数的质因数是否只包含 2、",
    "brief": "判断整数的质因数是否只包含 2、3、5。",
    "goal": "一个整数 n。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "12",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "7",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "100",
        "expected": "YES"
      }
    ],
    "sampleStdin": "12",
    "sampleStdout": "YES",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：判断丑数\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 230,
    "concepts": [
      "整数",
      "判断丑数"
    ],
    "input": "一个整数 n。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z143-c118",
    "level": "challenge",
    "no": 300,
    "title": "判断回文平方数",
    "subtitle": "判断整数的平方的十进制表示是否回",
    "brief": "判断整数的平方的十进制表示是否回文。",
    "goal": "一个整数 n。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "11",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "12",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "7",
        "expected": "NO"
      }
    ],
    "sampleStdin": "11",
    "sampleStdout": "YES",
    "starter": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // 题目：判断回文平方数\n    // 读入后按题目要求输出\n    return 0;\n}",
    "fastMs": 230,
    "concepts": [
      "整数",
      "判断回文平方数"
    ],
    "input": "一个整数 n。",
    "output": "YES 或 NO。",
    "docs": []
  }
]);
