/* z143 · 四门输出题库统一扩到 300 题；本文件为 java 的 166 道新题，expected 由 Python 参考实现生成。 */
(function (bank, tasks) {
  if (!bank || !Array.isArray(bank.tasks)) return;
  bank.tasks.push.apply(bank.tasks, tasks);
  bank.version = '20261201z143';
})(window.JAVA_OUTPUT_BANK, [
  {
    "id": "z143-j001",
    "level": "basic",
    "no": 135,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组元素和\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j002",
    "level": "basic",
    "no": 136,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：字符串长度\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j003",
    "level": "basic",
    "no": 137,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断偶数\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j004",
    "level": "basic",
    "no": 138,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：等差数列第 n 项\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j005",
    "level": "basic",
    "no": 139,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：分钟转小时分钟\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j006",
    "level": "basic",
    "no": 140,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：年龄分段\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j007",
    "level": "basic",
    "no": 141,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断字符类型\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j008",
    "level": "basic",
    "no": 142,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组平均值\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j009",
    "level": "basic",
    "no": 143,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：大写字母个数\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j010",
    "level": "basic",
    "no": 144,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断正数\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j011",
    "level": "basic",
    "no": 145,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断世纪年\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j012",
    "level": "basic",
    "no": 146,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组最大值\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j013",
    "level": "basic",
    "no": 147,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：小写字母个数\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j014",
    "level": "basic",
    "no": 148,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断成绩及格\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j015",
    "level": "basic",
    "no": 149,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组最小值\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j016",
    "level": "basic",
    "no": 150,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数字字符个数\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j017",
    "level": "basic",
    "no": 151,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：季节判断\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j018",
    "level": "basic",
    "no": 152,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组正数个数\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j019",
    "level": "basic",
    "no": 153,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：空格个数\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j020",
    "level": "basic",
    "no": 154,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断点象限\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j021",
    "level": "basic",
    "no": 155,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组负数个数\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j022",
    "level": "basic",
    "no": 156,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：单词个数\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j023",
    "level": "basic",
    "no": 157,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断坐标轴\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j024",
    "level": "basic",
    "no": 158,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组零的个数\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j025",
    "level": "basic",
    "no": 159,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：最短单词长度\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j026",
    "level": "basic",
    "no": 160,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断整数区间\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j027",
    "level": "basic",
    "no": 161,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组偶数个数\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j028",
    "level": "basic",
    "no": 162,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：指定字符出现次数\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j029",
    "level": "basic",
    "no": 163,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组奇数个数\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j030",
    "level": "basic",
    "no": 164,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：最后一个单词\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j031",
    "level": "basic",
    "no": 165,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组平方和\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j032",
    "level": "basic",
    "no": 166,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：首字母缩写\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j033",
    "level": "basic",
    "no": 167,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组绝对值和\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j034",
    "level": "basic",
    "no": 168,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组极差\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j035",
    "level": "basic",
    "no": 169,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断 3 的倍数\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j036",
    "level": "basic",
    "no": 170,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：不同字符个数\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j037",
    "level": "basic",
    "no": 171,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：是否全数字\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j038",
    "level": "basic",
    "no": 172,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组指定值出现次数\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j039",
    "level": "basic",
    "no": 173,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：是否全字母\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j040",
    "level": "basic",
    "no": 174,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：是否包含子串\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j041",
    "level": "basic",
    "no": 175,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断两位数\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j042",
    "level": "basic",
    "no": 176,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：字符串中字母个数\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j043",
    "level": "basic",
    "no": 177,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组升序排序\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j044",
    "level": "basic",
    "no": 178,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：字符串转大写\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j045",
    "level": "basic",
    "no": 179,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数位最大值\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j046",
    "level": "basic",
    "no": 180,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组降序排序\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j047",
    "level": "basic",
    "no": 181,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：字符串转小写\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j048",
    "level": "basic",
    "no": 182,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数位最小值\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j049",
    "level": "basic",
    "no": 183,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：大小写互换\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j050",
    "level": "basic",
    "no": 184,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数位个数\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j051",
    "level": "basic",
    "no": 185,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组右移一位\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j052",
    "level": "basic",
    "no": 186,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：去除所有空格\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j053",
    "level": "basic",
    "no": 187,
    "title": "数组去重排序",
    "subtitle": "删除重复元素，并按从小到大排序输",
    "brief": "删除重复元素，并按从小到大排序输出。",
    "goal": "第一行 n，第二行 n 个整数。；一行去重排序后的数组。",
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组去重排序\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组去重排序"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一行去重排序后的数组。",
    "docs": []
  },
  {
    "id": "z143-j054",
    "level": "basic",
    "no": 188,
    "title": "句子首字母大写",
    "subtitle": "把整个字符串的第一个字母转成大写",
    "brief": "把整个字符串的第一个字母转成大写，其余保持不变。",
    "goal": "一行字符串。；处理后的字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello world",
        "expected": "Hello world"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026",
        "expected": "Java 2026"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b c",
        "expected": "A b c"
      }
    ],
    "sampleStdin": "hello world",
    "sampleStdout": "Hello world",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：句子首字母大写\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "句子首字母大写"
    ],
    "input": "一行字符串。",
    "output": "处理后的字符串。",
    "docs": []
  },
  {
    "id": "z143-j055",
    "level": "basic",
    "no": 189,
    "title": "字符间插入空格",
    "subtitle": "在字符串每两个字符之间插入一个空",
    "brief": "在字符串每两个字符之间插入一个空格。",
    "goal": "一行字符串。；插入空格后的字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello world",
        "expected": "h e l l o   w o r l d"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026",
        "expected": "J a v a   2 0 2 6"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b c",
        "expected": "a   b   c"
      }
    ],
    "sampleStdin": "hello world",
    "sampleStdout": "h e l l o   w o r l d",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：字符间插入空格\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "字符间插入空格"
    ],
    "input": "一行字符串。",
    "output": "插入空格后的字符串。",
    "docs": []
  },
  {
    "id": "z143-j056",
    "level": "basic",
    "no": 190,
    "title": "字符串重复",
    "subtitle": "把字符串重复 n 次后输出。",
    "brief": "把字符串重复 n 次后输出。",
    "goal": "第一行字符串，第二行整数 n。；重复后的字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "ab\n3",
        "expected": "ababab"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "x\n1",
        "expected": "x"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "hello\n2",
        "expected": "hellohello"
      }
    ],
    "sampleStdin": "ab\n3",
    "sampleStdout": "ababab",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：字符串重复\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "字符串重复"
    ],
    "input": "第一行字符串，第二行整数 n。",
    "output": "重复后的字符串。",
    "docs": []
  },
  {
    "id": "z143-j057",
    "level": "basic",
    "no": 191,
    "title": "截取前 n 个字符",
    "subtitle": "输出字符串的前 n 个字符；不足",
    "brief": "输出字符串的前 n 个字符；不足 n 个时输出全部。",
    "goal": "一行字符串和一个整数 n。；截取结果。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello 2",
        "expected": "he"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "abc 1",
        "expected": "a"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "world 5",
        "expected": "world"
      }
    ],
    "sampleStdin": "hello 2",
    "sampleStdout": "he",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：截取前 n 个字符\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "截取前 n 个字符"
    ],
    "input": "一行字符串和一个整数 n。",
    "output": "截取结果。",
    "docs": []
  },
  {
    "id": "z143-j058",
    "level": "basic",
    "no": 192,
    "title": "截取后 n 个字符",
    "subtitle": "输出字符串的后 n 个字符；不足",
    "brief": "输出字符串的后 n 个字符；不足 n 个时输出全部。",
    "goal": "一行字符串和一个整数 n。；截取结果。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello 2",
        "expected": "lo"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "abc 1",
        "expected": "c"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "world 5",
        "expected": "world"
      }
    ],
    "sampleStdin": "hello 2",
    "sampleStdout": "lo",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：截取后 n 个字符\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "截取后 n 个字符"
    ],
    "input": "一行字符串和一个整数 n。",
    "output": "截取结果。",
    "docs": []
  },
  {
    "id": "z143-j059",
    "level": "basic",
    "no": 193,
    "title": "左补零",
    "subtitle": "把数字字符串左补 0，直到长度达",
    "brief": "把数字字符串左补 0，直到长度达到 n。",
    "goal": "第一行数字字符串，第二行整数 n。；补零后的字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "7\n3",
        "expected": "007"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "123\n5",
        "expected": "00123"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "0\n1",
        "expected": "0"
      }
    ],
    "sampleStdin": "7\n3",
    "sampleStdout": "007",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：左补零\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "左补零"
    ],
    "input": "第一行数字字符串，第二行整数 n。",
    "output": "补零后的字符串。",
    "docs": []
  },
  {
    "id": "z143-j060",
    "level": "basic",
    "no": 194,
    "title": "数位和奇偶",
    "subtitle": "判断整数各位数字之和是偶数还是奇",
    "brief": "判断整数各位数字之和是偶数还是奇数。",
    "goal": "一个整数 n。；偶数输出 YES，否则 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": 12,
        "expected": "NO"
      },
      {
        "label": "隐藏用例 1",
        "stdin": 7,
        "expected": "NO"
      },
      {
        "label": "隐藏用例 2",
        "stdin": 20,
        "expected": "YES"
      }
    ],
    "sampleStdin": 12,
    "sampleStdout": "NO",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数位和奇偶\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "整数",
      "数位和奇偶"
    ],
    "input": "一个整数 n。",
    "output": "偶数输出 YES，否则 NO。",
    "docs": []
  },
  {
    "id": "z143-j061",
    "level": "basic",
    "no": 195,
    "title": "拼接两个数",
    "subtitle": "把两个非负整数按先后顺序拼接成一",
    "brief": "把两个非负整数按先后顺序拼接成一个新数。",
    "goal": "一行两个整数。；拼接后的数字字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "12 34",
        "expected": "1234"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "7 0",
        "expected": "70"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "100 200",
        "expected": "100200"
      }
    ],
    "sampleStdin": "12 34",
    "sampleStdout": "1234",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：拼接两个数\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数字",
      "拼接两个数"
    ],
    "input": "一行两个整数。",
    "output": "拼接后的数字字符串。",
    "docs": []
  },
  {
    "id": "z143-j062",
    "level": "basic",
    "no": 196,
    "title": "数组是否递增",
    "subtitle": "判断数组是否严格递增。",
    "brief": "判断数组是否严格递增。",
    "goal": "第一行 n，第二行 n 个整数。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n1 2 3 4 5",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n-3 0 4 -1 8 2",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n7",
        "expected": "YES"
      }
    ],
    "sampleStdin": "5\n1 2 3 4 5",
    "sampleStdout": "YES",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组是否递增\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组是否递增"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z143-j063",
    "level": "basic",
    "no": 197,
    "title": "判断前缀",
    "subtitle": "判断第一个字符串是否以第二个字符",
    "brief": "判断第一个字符串是否以第二个字符串开头。",
    "goal": "两行字符串。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "helloworld\nhello",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "abc\nbc",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "abc\nx",
        "expected": "NO"
      }
    ],
    "sampleStdin": "helloworld\nhello",
    "sampleStdout": "YES",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断前缀\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "判断前缀"
    ],
    "input": "两行字符串。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z143-j064",
    "level": "basic",
    "no": 198,
    "title": "数组是否回文",
    "subtitle": "判断数组正着读和反着读是否相同。",
    "brief": "判断数组正着读和反着读是否相同。",
    "goal": "第一行 n，第二行 n 个整数。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n1 2 3 4 5",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n-3 0 4 -1 8 2",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n7",
        "expected": "YES"
      }
    ],
    "sampleStdin": "5\n1 2 3 4 5",
    "sampleStdout": "NO",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组是否回文\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组是否回文"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z143-j065",
    "level": "basic",
    "no": 199,
    "title": "判断后缀",
    "subtitle": "判断第一个字符串是否以第二个字符",
    "brief": "判断第一个字符串是否以第二个字符串结尾。",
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断后缀\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "判断后缀"
    ],
    "input": "两行字符串。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z143-j066",
    "level": "basic",
    "no": 200,
    "title": "三角形数",
    "subtitle": "求第 n 个三角形数 1+2+.",
    "brief": "求第 n 个三角形数 1+2+...+n。",
    "goal": "一个整数 n。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "12",
        "expected": "78"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "7",
        "expected": "28"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "100",
        "expected": "5050"
      }
    ],
    "sampleStdin": "12",
    "sampleStdout": "78",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：三角形数\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "整数",
      "三角形数"
    ],
    "input": "一个整数 n。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z143-j067",
    "level": "basic",
    "no": 201,
    "title": "数组最大值位置",
    "subtitle": "输出数组中最大值第一次出现的位置",
    "brief": "输出数组中最大值第一次出现的位置（从 1 开始）。",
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
        "expected": "5"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n7",
        "expected": "1"
      }
    ],
    "sampleStdin": "5\n1 2 3 4 5",
    "sampleStdout": "5",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组最大值位置\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组最大值位置"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z143-j068",
    "level": "basic",
    "no": 202,
    "title": "判断两个字符串长度差",
    "subtitle": "输出两个字符串长度差的绝对值。",
    "brief": "输出两个字符串长度差的绝对值。",
    "goal": "两行字符串。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello\nworld",
        "expected": "0"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "a\nabc",
        "expected": "2"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "same\nsame",
        "expected": "0"
      }
    ],
    "sampleStdin": "hello\nworld",
    "sampleStdout": "0",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断两个字符串长度差\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "判断两个字符串长度差"
    ],
    "input": "两行字符串。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z143-j069",
    "level": "basic",
    "no": 203,
    "title": "数组最小值位置",
    "subtitle": "输出数组中最小值第一次出现的位置",
    "brief": "输出数组中最小值第一次出现的位置（从 1 开始）。",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n3 1 2 4 5",
        "expected": "2"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n-3 0 4 -1 8 2",
        "expected": "1"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "4\n9 8 7 6",
        "expected": "4"
      }
    ],
    "sampleStdin": "5\n3 1 2 4 5",
    "sampleStdout": "2",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组最小值位置\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组最小值位置"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z143-j070",
    "level": "basic",
    "no": 204,
    "title": "判断数组包含元素",
    "subtitle": "判断数组是否包含指定值 x。",
    "brief": "判断数组是否包含指定值 x。",
    "goal": "第一行 n、x，第二行 n 个整数。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5 3\n1 2 3 4 5",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6 9\n-3 0 4 -1 8 2",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "4 7\n9 8 7 6",
        "expected": "YES"
      }
    ],
    "sampleStdin": "5 3\n1 2 3 4 5",
    "sampleStdout": "YES",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断数组包含元素\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "查找"
    ],
    "input": "第一行 n、x，第二行 n 个整数。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z143-j071",
    "level": "intermediate",
    "no": 205,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：十进制转三进制\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j072",
    "level": "intermediate",
    "no": 206,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：矩阵元素和\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j073",
    "level": "intermediate",
    "no": 207,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：一个月天数\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j074",
    "level": "intermediate",
    "no": 208,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：三进制转十进制\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j075",
    "level": "intermediate",
    "no": 209,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：矩阵最大值\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j076",
    "level": "intermediate",
    "no": 210,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：等比数列第 n 项\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j077",
    "level": "intermediate",
    "no": 211,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：星期几\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j078",
    "level": "intermediate",
    "no": 212,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：两个时间相差分钟\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j079",
    "level": "intermediate",
    "no": 213,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断质数\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j080",
    "level": "intermediate",
    "no": 214,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：十进制转五进制\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j081",
    "level": "intermediate",
    "no": 215,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：矩阵最小值\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j082",
    "level": "intermediate",
    "no": 216,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：日期年内第几天\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j083",
    "level": "intermediate",
    "no": 217,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：时间加分钟\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j084",
    "level": "intermediate",
    "no": 218,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断合数\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j085",
    "level": "intermediate",
    "no": 219,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：五进制转十进制\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j086",
    "level": "intermediate",
    "no": 220,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：矩阵正数个数\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j087",
    "level": "intermediate",
    "no": 221,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：三角形类型\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j088",
    "level": "intermediate",
    "no": 222,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断完全平方数\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j089",
    "level": "intermediate",
    "no": 223,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：十进制转七进制\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j090",
    "level": "intermediate",
    "no": 224,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：矩阵行和\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j091",
    "level": "intermediate",
    "no": 225,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断日期先后\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j092",
    "level": "intermediate",
    "no": 226,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断完全立方数\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j093",
    "level": "intermediate",
    "no": 227,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：七进制转十进制\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j094",
    "level": "intermediate",
    "no": 228,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：矩阵行最大值\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j095",
    "level": "intermediate",
    "no": 229,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：二进制转八进制\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j096",
    "level": "intermediate",
    "no": 230,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：矩阵列最大值\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j097",
    "level": "intermediate",
    "no": 231,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断降序数\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j098",
    "level": "intermediate",
    "no": 232,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：八进制转二进制\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j099",
    "level": "intermediate",
    "no": 233,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：矩阵副对角线和\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j100",
    "level": "intermediate",
    "no": 234,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：第一个不重复字符\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j101",
    "level": "intermediate",
    "no": 235,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断升序数\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j102",
    "level": "intermediate",
    "no": 236,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：十六进制转二进制\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j103",
    "level": "intermediate",
    "no": 237,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：矩阵四个角和\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j104",
    "level": "intermediate",
    "no": 238,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组元素乘积\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j105",
    "level": "intermediate",
    "no": 239,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断哈沙德数\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j106",
    "level": "intermediate",
    "no": 240,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：二进制转十六进制\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j107",
    "level": "intermediate",
    "no": 241,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：忽略大小写回文\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j108",
    "level": "intermediate",
    "no": 242,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断 2 的幂\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j109",
    "level": "intermediate",
    "no": 243,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：矩阵每行反转\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j110",
    "level": "intermediate",
    "no": 244,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：变位词判断\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j111",
    "level": "intermediate",
    "no": 245,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：矩阵主对角线最大值\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j112",
    "level": "intermediate",
    "no": 246,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组第二大值\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j113",
    "level": "intermediate",
    "no": 247,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断互质\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j114",
    "level": "intermediate",
    "no": 248,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：矩阵副对角线最大值\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j115",
    "level": "intermediate",
    "no": 249,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组第二小值\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j116",
    "level": "intermediate",
    "no": 250,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：最高频字符\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j117",
    "level": "intermediate",
    "no": 251,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：矩阵每列最小值\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j118",
    "level": "intermediate",
    "no": 252,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组频率最高元素\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j119",
    "level": "intermediate",
    "no": 253,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断三角数\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j120",
    "level": "intermediate",
    "no": 254,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组高于平均值个数\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j121",
    "level": "intermediate",
    "no": 255,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组整除元素个数\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j122",
    "level": "intermediate",
    "no": 256,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：连续重复最大长度\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j123",
    "level": "intermediate",
    "no": 257,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组首尾配对最大和\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j124",
    "level": "intermediate",
    "no": 258,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组左旋\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j125",
    "level": "intermediate",
    "no": 259,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数位偶数个数\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j126",
    "level": "intermediate",
    "no": 260,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组去重保序\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j127",
    "level": "intermediate",
    "no": 261,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：去除所有元音\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j128",
    "level": "intermediate",
    "no": 262,
    "title": "数位奇数个数",
    "subtitle": "统计整数各位数字中奇数的个数。",
    "brief": "统计整数各位数字中奇数的个数。",
    "goal": "一个整数 n。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "123",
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
        "expected": "1"
      }
    ],
    "sampleStdin": "123",
    "sampleStdout": "2",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数位奇数个数\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "数位奇数个数"
    ],
    "input": "一个整数 n。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z143-j129",
    "level": "intermediate",
    "no": 263,
    "title": "反转单词顺序",
    "subtitle": "把字符串按单词倒序重新拼接。",
    "brief": "把字符串按单词倒序重新拼接。",
    "goal": "一行字符串。；倒序后的字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello world",
        "expected": "world hello"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026",
        "expected": "2026 Java"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b c",
        "expected": "c b a"
      }
    ],
    "sampleStdin": "hello world",
    "sampleStdout": "world hello",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：反转单词顺序\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "字符串",
      "反转单词顺序"
    ],
    "input": "一行字符串。",
    "output": "倒序后的字符串。",
    "docs": []
  },
  {
    "id": "z143-j130",
    "level": "intermediate",
    "no": 264,
    "title": "数位升序排列",
    "subtitle": "把整数各位数字按从小到大重新排列",
    "brief": "把整数各位数字按从小到大重新排列。",
    "goal": "一个整数 n。；一个数字字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "12",
        "expected": "12"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "7",
        "expected": "7"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "100",
        "expected": "001"
      }
    ],
    "sampleStdin": "12",
    "sampleStdout": "12",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数位升序排列\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "数位升序排列"
    ],
    "input": "一个整数 n。",
    "output": "一个数字字符串。",
    "docs": []
  },
  {
    "id": "z143-j131",
    "level": "intermediate",
    "no": 265,
    "title": "数组后缀和",
    "subtitle": "输出数组每个位置到末尾的元素之和",
    "brief": "输出数组每个位置到末尾的元素之和。",
    "goal": "第一行 n，第二行 n 个整数。；一行 n 个后缀和。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n1 2 3 4 5",
        "expected": "15 14 12 9 5"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n-3 0 4 -1 8 2",
        "expected": "10 13 13 9 10 2"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n7",
        "expected": "7"
      }
    ],
    "sampleStdin": "5\n1 2 3 4 5",
    "sampleStdout": "15 14 12 9 5",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组后缀和\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数组",
      "数组后缀和"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一行 n 个后缀和。",
    "docs": []
  },
  {
    "id": "z143-j132",
    "level": "intermediate",
    "no": 266,
    "title": "每个单词反转",
    "subtitle": "把每个单词内部字符反转，单词顺序",
    "brief": "把每个单词内部字符反转，单词顺序不变。",
    "goal": "一行字符串。；处理后的字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello world",
        "expected": "olleh dlrow"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026",
        "expected": "avaJ 6202"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b c",
        "expected": "a b c"
      }
    ],
    "sampleStdin": "hello world",
    "sampleStdout": "olleh dlrow",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：每个单词反转\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "字符串",
      "每个单词反转"
    ],
    "input": "一行字符串。",
    "output": "处理后的字符串。",
    "docs": []
  },
  {
    "id": "z143-j133",
    "level": "intermediate",
    "no": 267,
    "title": "数位降序排列",
    "subtitle": "把整数各位数字按从大到小重新排列",
    "brief": "把整数各位数字按从大到小重新排列。",
    "goal": "一个整数 n。；一个数字字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "12",
        "expected": "21"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "7",
        "expected": "7"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "100",
        "expected": "100"
      }
    ],
    "sampleStdin": "12",
    "sampleStdout": "21",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数位降序排列\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "数位降序排列"
    ],
    "input": "一个整数 n。",
    "output": "一个数字字符串。",
    "docs": []
  },
  {
    "id": "z143-j134",
    "level": "intermediate",
    "no": 268,
    "title": "数组相邻差序列",
    "subtitle": "输出数组中相邻两个元素差的绝对值",
    "brief": "输出数组中相邻两个元素差的绝对值序列。",
    "goal": "第一行 n，第二行 n 个整数。；一行 n-1 个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n1 2 3 4 5",
        "expected": "1 1 1 1"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n-3 0 4 -1 8 2",
        "expected": "3 4 5 9 6"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "4\n9 8 7 6",
        "expected": "1 1 1"
      }
    ],
    "sampleStdin": "5\n1 2 3 4 5",
    "sampleStdout": "1 1 1 1",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组相邻差序列\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数组",
      "数组相邻差序列"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一行 n-1 个整数。",
    "docs": []
  },
  {
    "id": "z143-j135",
    "level": "intermediate",
    "no": 269,
    "title": "数位立方和",
    "subtitle": "求整数各位数字的立方和。",
    "brief": "求整数各位数字的立方和。",
    "goal": "一个整数 n。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "12",
        "expected": "9"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "7",
        "expected": "343"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "100",
        "expected": "1"
      }
    ],
    "sampleStdin": "12",
    "sampleStdout": "9",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数位立方和\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "数位立方和"
    ],
    "input": "一个整数 n。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z143-j136",
    "level": "intermediate",
    "no": 270,
    "title": "数组分块求和",
    "subtitle": "把数组按 k 个一组分块，输出每",
    "brief": "把数组按 k 个一组分块，输出每一块的和。",
    "goal": "第一行 n、k，第二行 n 个整数。；一行每块的和。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5 2\n1 2 3 4 5",
        "expected": "3 7 5"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6 3\n-3 0 4 -1 8 2",
        "expected": "1 9"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "4 4\n9 8 7 6",
        "expected": "30"
      }
    ],
    "sampleStdin": "5 2\n1 2 3 4 5",
    "sampleStdout": "3 7 5",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组分块求和\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数组",
      "参数"
    ],
    "input": "第一行 n、k，第二行 n 个整数。",
    "output": "一行每块的和。",
    "docs": []
  },
  {
    "id": "z143-j137",
    "level": "intermediate",
    "no": 271,
    "title": "数位平均值",
    "subtitle": "求整数各位数字的平均值，向下取整",
    "brief": "求整数各位数字的平均值，向下取整。",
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数位平均值\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "数位平均值"
    ],
    "input": "一个整数 n。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z143-j138",
    "level": "intermediate",
    "no": 272,
    "title": "数组合并排序",
    "subtitle": "把两个数组的元素合并后按从小到大",
    "brief": "把两个数组的元素合并后按从小到大排序输出。",
    "goal": "第一行 n，第二行 n 个整数；第三行 m，第四行 m 个整数。；一行合并排序后的数组。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3\n1 2 3\n3\n4 5 6",
        "expected": "1 2 3 4 5 6"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "4\n-1 0 2 3\n4\n5 1 0 -2",
        "expected": "-2 -1 0 0 1 2 3 5"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n7\n1\n8",
        "expected": "7 8"
      }
    ],
    "sampleStdin": "3\n1 2 3\n3\n4 5 6",
    "sampleStdout": "1 2 3 4 5 6",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组合并排序\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数组",
      "双数组"
    ],
    "input": "第一行 n，第二行 n 个整数；第三行 m，第四行 m 个整数。",
    "output": "一行合并排序后的数组。",
    "docs": []
  },
  {
    "id": "z143-j139",
    "level": "intermediate",
    "no": 273,
    "title": "数位零的个数",
    "subtitle": "统计整数各位数字中 0 的个数。",
    "brief": "统计整数各位数字中 0 的个数。",
    "goal": "一个整数 n。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "12",
        "expected": "0"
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
    "sampleStdout": "0",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数位零的个数\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "数位零的个数"
    ],
    "input": "一个整数 n。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z143-j140",
    "level": "intermediate",
    "no": 274,
    "title": "数组对应相加",
    "subtitle": "两个等长数组对应位置相加，输出结",
    "brief": "两个等长数组对应位置相加，输出结果数组。",
    "goal": "第一行 n，第二行 n 个整数；第三行 m，第四行 m 个整数。；一行结果数组。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3\n1 2 3\n3\n4 5 6",
        "expected": "5 7 9"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "4\n-1 0 2 3\n4\n5 1 0 -2",
        "expected": "4 1 2 1"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n7\n1\n8",
        "expected": "15"
      }
    ],
    "sampleStdin": "3\n1 2 3\n3\n4 5 6",
    "sampleStdout": "5 7 9",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组对应相加\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数组",
      "双数组"
    ],
    "input": "第一行 n，第二行 n 个整数；第三行 m，第四行 m 个整数。",
    "output": "一行结果数组。",
    "docs": []
  },
  {
    "id": "z143-j141",
    "level": "intermediate",
    "no": 275,
    "title": "替换子串",
    "subtitle": "把文本中所有旧子串替换成新子串。",
    "brief": "把文本中所有旧子串替换成新子串。",
    "goal": "第一行文本，第二行旧子串，第三行新子串。；替换后的文本。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello\nl\nL",
        "expected": "heLLo"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "banana\na\no",
        "expected": "bonono"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "abc\nx\ny",
        "expected": "abc"
      }
    ],
    "sampleStdin": "hello\nl\nL",
    "sampleStdout": "heLLo",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：替换子串\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "字符串",
      "替换子串"
    ],
    "input": "第一行文本，第二行旧子串，第三行新子串。",
    "output": "替换后的文本。",
    "docs": []
  },
  {
    "id": "z143-j142",
    "level": "intermediate",
    "no": 276,
    "title": "数位九的个数",
    "subtitle": "统计整数各位数字中 9 的个数。",
    "brief": "统计整数各位数字中 9 的个数。",
    "goal": "一个整数 n。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "99",
        "expected": "2"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "7",
        "expected": "0"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "909",
        "expected": "2"
      }
    ],
    "sampleStdin": "99",
    "sampleStdout": "2",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数位九的个数\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "数位九的个数"
    ],
    "input": "一个整数 n。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z143-j143",
    "level": "intermediate",
    "no": 277,
    "title": "数组对应相乘",
    "subtitle": "两个等长数组对应位置相乘，输出结",
    "brief": "两个等长数组对应位置相乘，输出结果数组。",
    "goal": "第一行 n，第二行 n 个整数；第三行 m，第四行 m 个整数。；一行结果数组。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3\n1 2 3\n3\n4 5 6",
        "expected": "4 10 18"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "4\n-1 0 2 3\n4\n5 1 0 -2",
        "expected": "-5 0 0 -6"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n7\n1\n8",
        "expected": "56"
      }
    ],
    "sampleStdin": "3\n1 2 3\n3\n4 5 6",
    "sampleStdout": "4 10 18",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组对应相乘\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数组",
      "双数组"
    ],
    "input": "第一行 n，第二行 n 个整数；第三行 m，第四行 m 个整数。",
    "output": "一行结果数组。",
    "docs": []
  },
  {
    "id": "z143-j144",
    "level": "intermediate",
    "no": 278,
    "title": "删除数位零",
    "subtitle": "删除整数中的所有数字 0 后输出",
    "brief": "删除整数中的所有数字 0 后输出。",
    "goal": "一个整数 n。；一个数字字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "12",
        "expected": "12"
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
    "sampleStdout": "12",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：删除数位零\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "删除数位零"
    ],
    "input": "一个整数 n。",
    "output": "一个数字字符串。",
    "docs": []
  },
  {
    "id": "z143-j145",
    "level": "intermediate",
    "no": 279,
    "title": "数组差集",
    "subtitle": "输出只属于 A、不属于 B 的不",
    "brief": "输出只属于 A、不属于 B 的不同元素，按升序排列。",
    "goal": "第一行 n，第二行 n 个整数；第三行 m，第四行 m 个整数。；一行差集元素；为空输出 -1。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3\n1 2 3\n3\n4 5 6",
        "expected": "1 2 3"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "4\n-1 0 2 3\n4\n5 1 0 -2",
        "expected": "-1 2 3"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n7\n1\n8",
        "expected": "7"
      }
    ],
    "sampleStdin": "3\n1 2 3\n3\n4 5 6",
    "sampleStdout": "1 2 3",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组差集\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数组",
      "双数组"
    ],
    "input": "第一行 n，第二行 n 个整数；第三行 m，第四行 m 个整数。",
    "output": "一行差集元素；为空输出 -1。",
    "docs": []
  },
  {
    "id": "z143-j146",
    "level": "intermediate",
    "no": 280,
    "title": "数位替换",
    "subtitle": "把整数中所有数字 a 替换成 b",
    "brief": "把整数中所有数字 a 替换成 b。",
    "goal": "一行三个整数 n、a、b。；替换后的数字字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "12345 2 9",
        "expected": "19345"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "100 0 7",
        "expected": "177"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "999 9 1",
        "expected": "111"
      }
    ],
    "sampleStdin": "12345 2 9",
    "sampleStdout": "19345",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数位替换\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数字",
      "数位替换"
    ],
    "input": "一行三个整数 n、a、b。",
    "output": "替换后的数字字符串。",
    "docs": []
  },
  {
    "id": "z143-j147",
    "level": "intermediate",
    "no": 281,
    "title": "数组唯一元素",
    "subtitle": "按原顺序输出只出现一次的元素。",
    "brief": "按原顺序输出只出现一次的元素。",
    "goal": "第一行 n，第二行 n 个整数。；一行只出现一次的元素。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n1 2 2 3 3",
        "expected": "1"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n-3 0 4 -1 8 2",
        "expected": "-3 0 4 -1 8 2"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "4\n7 7 8 9",
        "expected": "8 9"
      }
    ],
    "sampleStdin": "5\n1 2 2 3 3",
    "sampleStdout": "1",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组唯一元素\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数组",
      "数组唯一元素"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一行只出现一次的元素。",
    "docs": []
  },
  {
    "id": "z143-j148",
    "level": "intermediate",
    "no": 282,
    "title": "删除指定子串",
    "subtitle": "删除文本中所有指定的子串。",
    "brief": "删除文本中所有指定的子串。",
    "goal": "第一行文本，第二行要删除的子串。；删除后的文本。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello\nll",
        "expected": "heo"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "banana\na",
        "expected": "bnn"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "abc\nz",
        "expected": "abc"
      }
    ],
    "sampleStdin": "hello\nll",
    "sampleStdout": "heo",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：删除指定子串\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "字符串",
      "删除指定子串"
    ],
    "input": "第一行文本，第二行要删除的子串。",
    "output": "删除后的文本。",
    "docs": []
  },
  {
    "id": "z143-j149",
    "level": "intermediate",
    "no": 283,
    "title": "平方数序列和",
    "subtitle": "求 1²+2²+...+n²。",
    "brief": "求 1²+2²+...+n²。",
    "goal": "一个整数 n。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "12",
        "expected": "650"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "7",
        "expected": "140"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "100",
        "expected": "338350"
      }
    ],
    "sampleStdin": "12",
    "sampleStdout": "650",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：平方数序列和\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "平方数序列和"
    ],
    "input": "一个整数 n。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z143-j150",
    "level": "intermediate",
    "no": 284,
    "title": "立方数序列和",
    "subtitle": "求 1³+2³+...+n³。",
    "brief": "求 1³+2³+...+n³。",
    "goal": "一个整数 n。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "12",
        "expected": "6084"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "7",
        "expected": "784"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "100",
        "expected": "25502500"
      }
    ],
    "sampleStdin": "12",
    "sampleStdout": "6084",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：立方数序列和\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "立方数序列和"
    ],
    "input": "一个整数 n。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z143-j151",
    "level": "intermediate",
    "no": 285,
    "title": "数组奇偶重排",
    "subtitle": "把所有奇数移到前面、偶数移到后面",
    "brief": "把所有奇数移到前面、偶数移到后面，保持各自相对顺序。",
    "goal": "第一行 n，第二行 n 个整数。；一行重排后的数组。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n1 2 3 4 5",
        "expected": "1 3 5 2 4"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n-3 0 4 -1 8 2",
        "expected": "-3 -1 0 4 8 2"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n7",
        "expected": "7"
      }
    ],
    "sampleStdin": "5\n1 2 3 4 5",
    "sampleStdout": "1 3 5 2 4",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组奇偶重排\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数组",
      "数组奇偶重排"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一行重排后的数组。",
    "docs": []
  },
  {
    "id": "z143-j152",
    "level": "intermediate",
    "no": 286,
    "title": "2 的幂次和",
    "subtitle": "求 2⁰+2¹+...+2ⁿ。",
    "brief": "求 2⁰+2¹+...+2ⁿ。",
    "goal": "一个整数 n。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "12",
        "expected": "8191"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "7",
        "expected": "255"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "20",
        "expected": "2097151"
      }
    ],
    "sampleStdin": "12",
    "sampleStdout": "8191",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：2 的幂次和\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "2 的幂次和"
    ],
    "input": "一个整数 n。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z143-j153",
    "level": "intermediate",
    "no": 287,
    "title": "交替和",
    "subtitle": "求 1-2+3-4+...+(-",
    "brief": "求 1-2+3-4+...+(-1)ⁿ⁺¹n。",
    "goal": "一个整数 n。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "12",
        "expected": "-6"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "7",
        "expected": "4"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "100",
        "expected": "-50"
      }
    ],
    "sampleStdin": "12",
    "sampleStdout": "-6",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：交替和\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "交替和"
    ],
    "input": "一个整数 n。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z143-j154",
    "level": "challenge",
    "no": 288,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：三个数最大公约数\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j155",
    "level": "challenge",
    "no": 289,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断阿姆斯特朗数\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j156",
    "level": "challenge",
    "no": 290,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：矩阵是否对称\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j157",
    "level": "challenge",
    "no": 291,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断快乐数\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j158",
    "level": "challenge",
    "no": 292,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：矩阵是否单位矩阵\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j159",
    "level": "challenge",
    "no": 293,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断丰数\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j160",
    "level": "challenge",
    "no": 294,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断亏数\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j161",
    "level": "challenge",
    "no": 295,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断丑数\n        // 读入输入，按题目要求输出\n    }\n}",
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
    "id": "z143-j162",
    "level": "challenge",
    "no": 296,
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
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断回文平方数\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 230,
    "concepts": [
      "整数",
      "判断回文平方数"
    ],
    "input": "一个整数 n。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z143-j163",
    "level": "challenge",
    "no": 297,
    "title": "数组对称差",
    "subtitle": "输出只出现在 A 或 B 其中一",
    "brief": "输出只出现在 A 或 B 其中一个数组中的不同元素，按升序排列。",
    "goal": "第一行 n，第二行 n 个整数；第三行 m，第四行 m 个整数。；一行对称差元素；为空输出 -1。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3\n1 2 3\n3\n4 5 6",
        "expected": "1 2 3 4 5 6"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "4\n-1 0 2 3\n4\n5 1 0 -2",
        "expected": "-2 -1 1 2 3 5"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n7\n1\n8",
        "expected": "7 8"
      }
    ],
    "sampleStdin": "3\n1 2 3\n3\n4 5 6",
    "sampleStdout": "1 2 3 4 5 6",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组对称差\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 230,
    "concepts": [
      "数组",
      "双数组"
    ],
    "input": "第一行 n，第二行 n 个整数；第三行 m，第四行 m 个整数。",
    "output": "一行对称差元素；为空输出 -1。",
    "docs": []
  },
  {
    "id": "z143-j164",
    "level": "challenge",
    "no": 298,
    "title": "双阶乘",
    "subtitle": "求 n 的双阶乘 n!!，即不超",
    "brief": "求 n 的双阶乘 n!!，即不超过 n 的同奇偶正整数乘积。",
    "goal": "一个整数 n。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "12",
        "expected": "46080"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "7",
        "expected": "105"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "10",
        "expected": "3840"
      }
    ],
    "sampleStdin": "12",
    "sampleStdout": "46080",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：双阶乘\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 230,
    "concepts": [
      "整数",
      "双阶乘"
    ],
    "input": "一个整数 n。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z143-j165",
    "level": "challenge",
    "no": 299,
    "title": "斐波那契模",
    "subtitle": "求第 n 个斐波那契数对 100",
    "brief": "求第 n 个斐波那契数对 1000 取模的结果（F₁=1，F₂=1）。",
    "goal": "一个整数 n。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "12",
        "expected": "144"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "7",
        "expected": "13"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "100",
        "expected": "75"
      }
    ],
    "sampleStdin": "12",
    "sampleStdout": "144",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：斐波那契模\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 230,
    "concepts": [
      "整数",
      "斐波那契模"
    ],
    "input": "一个整数 n。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z143-j166",
    "level": "challenge",
    "no": 300,
    "title": "卡特兰数",
    "subtitle": "求第 n 个卡特兰数 Cₙ。",
    "brief": "求第 n 个卡特兰数 Cₙ。",
    "goal": "一个整数 n。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "10",
        "expected": "16796"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "7",
        "expected": "429"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "12",
        "expected": "208012"
      }
    ],
    "sampleStdin": "10",
    "sampleStdout": "16796",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：卡特兰数\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 230,
    "concepts": [
      "整数",
      "卡特兰数"
    ],
    "input": "一个整数 n。",
    "output": "一个整数。",
    "docs": []
  }
]);
