/* z144 · 四门输出题库 300 -> 1000；本文件为 java 的 700 道变式题，expected 由 Python 参考实现生成。 */
(function (bank, tasks) {
  if (!bank || !Array.isArray(bank.tasks)) return;
  bank.tasks.push.apply(bank.tasks, tasks);
  bank.version = '20261201z144';
})(window.JAVA_OUTPUT_BANK, [
  {
    "id": "z144-j001",
    "level": "basic",
    "no": 301,
    "title": "数组元素和 · 变式 1",
    "subtitle": "求数组中所有元素的和。",
    "brief": "求数组中所有元素的和。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n2 3 4 5 6",
        "expected": "20"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n-2 1 5 0 9 3",
        "expected": "16"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n8",
        "expected": "8"
      }
    ],
    "sampleStdin": "5\n2 3 4 5 6",
    "sampleStdout": "20",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组元素和 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组元素和",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j002",
    "level": "basic",
    "no": 302,
    "title": "字符串长度 · 变式 1",
    "subtitle": "输出字符串的字符个数。",
    "brief": "输出字符串的字符个数。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "12"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "10"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "6"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "12",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：字符串长度 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "字符串长度",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j003",
    "level": "basic",
    "no": 303,
    "title": "判断偶数 · 变式 1",
    "subtitle": "判断整数是否为偶数。",
    "brief": "判断整数是否为偶数。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "13",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "8",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "101",
        "expected": "NO"
      }
    ],
    "sampleStdin": "13",
    "sampleStdout": "NO",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断偶数 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "整数",
      "判断偶数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j004",
    "level": "intermediate",
    "no": 304,
    "title": "十进制转三进制 · 变式 1",
    "subtitle": "把十进制非负整数转换成三进制字符",
    "brief": "把十进制非负整数转换成三进制字符串。（变式训练：换一组输入，解法不变。）",
    "goal": "一个非负整数 n。；一个三进制字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "13",
        "expected": "111"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "8",
        "expected": "22"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "101",
        "expected": "10202"
      }
    ],
    "sampleStdin": "13",
    "sampleStdout": "111",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：十进制转三进制 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "进制",
      "十进制转三进制",
      "变式"
    ],
    "input": "一个非负整数 n。",
    "output": "一个三进制字符串。",
    "docs": []
  },
  {
    "id": "z144-j005",
    "level": "intermediate",
    "no": 305,
    "title": "矩阵元素和 · 变式 1",
    "subtitle": "求矩阵所有元素的和。",
    "brief": "求矩阵所有元素的和。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，接下来 n 行每行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3\n2 3 4\n5 6 7\n8 9 10",
        "expected": "54"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "2\n0 3\n4 5",
        "expected": "12"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n6",
        "expected": "6"
      }
    ],
    "sampleStdin": "3\n2 3 4\n5 6 7\n8 9 10",
    "sampleStdout": "54",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：矩阵元素和 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "矩阵",
      "矩阵元素和",
      "变式"
    ],
    "input": "第一行 n，接下来 n 行每行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j006",
    "level": "basic",
    "no": 306,
    "title": "等差数列第 n 项 · 变式 1",
    "subtitle": "已知首项 a、公差 d，求第 n",
    "brief": "已知首项 a、公差 d，求第 n 项。（变式训练：换一组输入，解法不变。）",
    "goal": "一行 a、d、n。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3 4 6",
        "expected": "23"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "2 0 5",
        "expected": "2"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "11 1 8",
        "expected": "18"
      }
    ],
    "sampleStdin": "3 4 6",
    "sampleStdout": "23",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：等差数列第 n 项 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数列",
      "等差数列第 n 项",
      "变式"
    ],
    "input": "一行 a、d、n。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j007",
    "level": "basic",
    "no": 307,
    "title": "分钟转小时分钟 · 变式 1",
    "subtitle": "把分钟数转换成“小时和分钟”的形",
    "brief": "把分钟数转换成“小时和分钟”的形式。（变式训练：换一组输入，解法不变。）",
    "goal": "一个非负整数，表示分钟数。；形如 1小时30分钟。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "91",
        "expected": "1小时31分钟"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "60",
        "expected": "1小时0分钟"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "3662",
        "expected": "61小时2分钟"
      }
    ],
    "sampleStdin": "91",
    "sampleStdout": "1小时31分钟",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：分钟转小时分钟 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "时间",
      "分钟转小时分钟",
      "变式"
    ],
    "input": "一个非负整数，表示分钟数。",
    "output": "形如 1小时30分钟。",
    "docs": []
  },
  {
    "id": "z144-j008",
    "level": "basic",
    "no": 308,
    "title": "判断字符类型 · 变式 1",
    "subtitle": "判断一个字符是大写字母、小写字母",
    "brief": "判断一个字符是大写字母、小写字母、数字还是其他。（变式训练：换一组输入，解法不变。）",
    "goal": "一个字符。；大写字母/小写字母/数字/其他。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "Q",
        "expected": "大写字母"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Q",
        "expected": "大写字母"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "x",
        "expected": "小写字母"
      }
    ],
    "sampleStdin": "Q",
    "sampleStdout": "大写字母",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断字符类型 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符",
      "判断字符类型",
      "变式"
    ],
    "input": "一个字符。",
    "output": "大写字母/小写字母/数字/其他。",
    "docs": []
  },
  {
    "id": "z144-j009",
    "level": "challenge",
    "no": 309,
    "title": "三个数最大公约数 · 变式 1",
    "subtitle": "求三个正整数的最大公约数。",
    "brief": "求三个正整数的最大公约数。（变式训练：换一组输入，解法不变。）",
    "goal": "一行三个正整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "13 19 25",
        "expected": "1"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "8 6 4",
        "expected": "2"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "101 76 51",
        "expected": "1"
      }
    ],
    "sampleStdin": "13 19 25",
    "sampleStdout": "1",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：三个数最大公约数 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 230,
    "concepts": [
      "数论",
      "三个数最大公约数",
      "变式"
    ],
    "input": "一行三个正整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j010",
    "level": "basic",
    "no": 310,
    "title": "数组平均值 · 变式 1",
    "subtitle": "求数组所有元素的整数平均值，向下",
    "brief": "求数组所有元素的整数平均值，向下取整。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n2 3 4 5 6",
        "expected": "4"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n-2 1 5 0 9 3",
        "expected": "2"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n8",
        "expected": "8"
      }
    ],
    "sampleStdin": "5\n2 3 4 5 6",
    "sampleStdout": "4",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组平均值 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组平均值",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j011",
    "level": "basic",
    "no": 311,
    "title": "大写字母个数 · 变式 1",
    "subtitle": "统计字符串中大写字母的个数。",
    "brief": "统计字符串中大写字母的个数。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "0"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "1"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "0"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "0",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：大写字母个数 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "大写字母个数",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j012",
    "level": "basic",
    "no": 312,
    "title": "判断正数 · 变式 1",
    "subtitle": "判断整数是否大于 0。",
    "brief": "判断整数是否大于 0。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "-11",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "1",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "101",
        "expected": "YES"
      }
    ],
    "sampleStdin": "-11",
    "sampleStdout": "NO",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断正数 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "整数",
      "判断正数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j013",
    "level": "intermediate",
    "no": 313,
    "title": "三进制转十进制 · 变式 1",
    "subtitle": "把三进制字符串转换成十进制整数。",
    "brief": "把三进制字符串转换成十进制整数。（变式训练：换一组输入，解法不变。）",
    "goal": "一个三进制字符串。；一个十进制整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "121",
        "expected": "16"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "211",
        "expected": "22"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1001",
        "expected": "28"
      }
    ],
    "sampleStdin": "121",
    "sampleStdout": "16",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：三进制转十进制 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "进制",
      "三进制转十进制",
      "变式"
    ],
    "input": "一个三进制字符串。",
    "output": "一个十进制整数。",
    "docs": []
  },
  {
    "id": "z144-j014",
    "level": "intermediate",
    "no": 314,
    "title": "矩阵最大值 · 变式 1",
    "subtitle": "求矩阵中的最大元素。",
    "brief": "求矩阵中的最大元素。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，接下来 n 行每行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3\n2 3 4\n5 6 7\n8 9 10",
        "expected": "10"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "2\n0 3\n4 5",
        "expected": "5"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n6",
        "expected": "6"
      }
    ],
    "sampleStdin": "3\n2 3 4\n5 6 7\n8 9 10",
    "sampleStdout": "10",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：矩阵最大值 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "矩阵",
      "矩阵最大值",
      "变式"
    ],
    "input": "第一行 n，接下来 n 行每行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j015",
    "level": "intermediate",
    "no": 315,
    "title": "等比数列第 n 项 · 变式 1",
    "subtitle": "已知首项 a、公比 r，求第 n",
    "brief": "已知首项 a、公比 r，求第 n 项。（变式训练：换一组输入，解法不变。）",
    "goal": "一行 a、r、n。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3 4 5",
        "expected": "768"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "2 3 11",
        "expected": "118098"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "6 2 4",
        "expected": "48"
      }
    ],
    "sampleStdin": "3 4 5",
    "sampleStdout": "768",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：等比数列第 n 项 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数列",
      "等比数列第 n 项",
      "变式"
    ],
    "input": "一行 a、r、n。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j016",
    "level": "intermediate",
    "no": 316,
    "title": "星期几 · 变式 1",
    "subtitle": "输出指定日期是星期几，用 1 到",
    "brief": "输出指定日期是星期几，用 1 到 7 表示周一到周日。（变式训练：换一组输入，解法不变。）",
    "goal": "一行年、月、日。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "2024 3 1",
        "expected": "5"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "1900 3 2",
        "expected": "5"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "2001 1 1",
        "expected": "1"
      }
    ],
    "sampleStdin": "2024 3 1",
    "sampleStdout": "5",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：星期几 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "日期",
      "星期几",
      "变式"
    ],
    "input": "一行年、月、日。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j017",
    "level": "intermediate",
    "no": 317,
    "title": "两个时间相差分钟 · 变式 1",
    "subtitle": "求同一天内从第一个时间到第二个时",
    "brief": "求同一天内从第一个时间到第二个时间经过的分钟数。（变式训练：换一组输入，解法不变。）",
    "goal": "两行时间，格式 HH:MM。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "09:31\n11:16",
        "expected": "105"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "23:51\n00:21",
        "expected": "30"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "00:01\n00:01",
        "expected": "0"
      }
    ],
    "sampleStdin": "09:31\n11:16",
    "sampleStdout": "105",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：两个时间相差分钟 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "时间",
      "两个时间相差分钟",
      "变式"
    ],
    "input": "两行时间，格式 HH:MM。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j018",
    "level": "basic",
    "no": 318,
    "title": "数组最大值 · 变式 1",
    "subtitle": "找出数组中最大的元素。",
    "brief": "找出数组中最大的元素。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n2 3 4 5 6",
        "expected": "6"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n-2 1 5 0 9 3",
        "expected": "9"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n8",
        "expected": "8"
      }
    ],
    "sampleStdin": "5\n2 3 4 5 6",
    "sampleStdout": "6",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组最大值 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组最大值",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j019",
    "level": "basic",
    "no": 319,
    "title": "小写字母个数 · 变式 1",
    "subtitle": "统计字符串中小写字母的个数。",
    "brief": "统计字符串中小写字母的个数。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "11"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "4"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "4"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "11",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：小写字母个数 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "小写字母个数",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j020",
    "level": "intermediate",
    "no": 320,
    "title": "判断质数 · 变式 1",
    "subtitle": "判断整数是否为质数。",
    "brief": "判断整数是否为质数。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "13",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "8",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "101",
        "expected": "YES"
      }
    ],
    "sampleStdin": "13",
    "sampleStdout": "YES",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断质数 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "判断质数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j021",
    "level": "intermediate",
    "no": 321,
    "title": "十进制转五进制 · 变式 1",
    "subtitle": "把十进制非负整数转换成五进制字符",
    "brief": "把十进制非负整数转换成五进制字符串。（变式训练：换一组输入，解法不变。）",
    "goal": "一个非负整数 n。；一个五进制字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "13",
        "expected": "23"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "8",
        "expected": "13"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "101",
        "expected": "401"
      }
    ],
    "sampleStdin": "13",
    "sampleStdout": "23",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：十进制转五进制 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "进制",
      "十进制转五进制",
      "变式"
    ],
    "input": "一个非负整数 n。",
    "output": "一个五进制字符串。",
    "docs": []
  },
  {
    "id": "z144-j022",
    "level": "intermediate",
    "no": 322,
    "title": "矩阵最小值 · 变式 1",
    "subtitle": "求矩阵中的最小元素。",
    "brief": "求矩阵中的最小元素。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，接下来 n 行每行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3\n2 3 4\n5 6 7\n8 9 10",
        "expected": "2"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "2\n0 3\n4 5",
        "expected": "0"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n6",
        "expected": "6"
      }
    ],
    "sampleStdin": "3\n2 3 4\n5 6 7\n8 9 10",
    "sampleStdout": "2",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：矩阵最小值 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "矩阵",
      "矩阵最小值",
      "变式"
    ],
    "input": "第一行 n，接下来 n 行每行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j023",
    "level": "intermediate",
    "no": 323,
    "title": "日期年内第几天 · 变式 1",
    "subtitle": "输出指定日期是这一年的第几天。",
    "brief": "输出指定日期是这一年的第几天。（变式训练：换一组输入，解法不变。）",
    "goal": "一行年、月、日。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "2024 3 1",
        "expected": "61"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "1900 3 2",
        "expected": "61"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "2001 1 1",
        "expected": "1"
      }
    ],
    "sampleStdin": "2024 3 1",
    "sampleStdout": "61",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：日期年内第几天 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "日期",
      "日期年内第几天",
      "变式"
    ],
    "input": "一行年、月、日。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j024",
    "level": "intermediate",
    "no": 324,
    "title": "时间加分钟 · 变式 1",
    "subtitle": "给一个 HH:MM 时间加上若干",
    "brief": "给一个 HH:MM 时间加上若干分钟，输出新时间。（变式训练：换一组输入，解法不变。）",
    "goal": "一行时间 HH:MM 和分钟数。；HH:MM 格式的新时间。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "09:31 46",
        "expected": "10:17"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "23:51 21",
        "expected": "00:12"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "00:01 1",
        "expected": "00:02"
      }
    ],
    "sampleStdin": "09:31 46",
    "sampleStdout": "10:17",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：时间加分钟 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "时间",
      "时间加分钟",
      "变式"
    ],
    "input": "一行时间 HH:MM 和分钟数。",
    "output": "HH:MM 格式的新时间。",
    "docs": []
  },
  {
    "id": "z144-j025",
    "level": "basic",
    "no": 325,
    "title": "数组最小值 · 变式 1",
    "subtitle": "找出数组中最小的元素。",
    "brief": "找出数组中最小的元素。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n2 3 4 5 6",
        "expected": "2"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n-2 1 5 0 9 3",
        "expected": "-2"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n8",
        "expected": "8"
      }
    ],
    "sampleStdin": "5\n2 3 4 5 6",
    "sampleStdout": "2",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组最小值 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组最小值",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j026",
    "level": "basic",
    "no": 326,
    "title": "数字字符个数 · 变式 1",
    "subtitle": "统计字符串中数字字符的个数。",
    "brief": "统计字符串中数字字符的个数。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "0"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "4"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "0"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "0",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数字字符个数 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "数字字符个数",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j027",
    "level": "intermediate",
    "no": 327,
    "title": "判断合数 · 变式 1",
    "subtitle": "判断整数是否为合数。",
    "brief": "判断整数是否为合数。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "13",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "8",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "101",
        "expected": "NO"
      }
    ],
    "sampleStdin": "13",
    "sampleStdout": "NO",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断合数 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "判断合数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j028",
    "level": "intermediate",
    "no": 328,
    "title": "五进制转十进制 · 变式 1",
    "subtitle": "把五进制字符串转换成十进制整数。",
    "brief": "把五进制字符串转换成十进制整数。（变式训练：换一组输入，解法不变。）",
    "goal": "一个五进制字符串。；一个十进制整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "131",
        "expected": "41"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "241",
        "expected": "71"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1001",
        "expected": "126"
      }
    ],
    "sampleStdin": "131",
    "sampleStdout": "41",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：五进制转十进制 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "进制",
      "五进制转十进制",
      "变式"
    ],
    "input": "一个五进制字符串。",
    "output": "一个十进制整数。",
    "docs": []
  },
  {
    "id": "z144-j029",
    "level": "intermediate",
    "no": 329,
    "title": "矩阵正数个数 · 变式 1",
    "subtitle": "统计矩阵中大于 0 的元素个数。",
    "brief": "统计矩阵中大于 0 的元素个数。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，接下来 n 行每行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3\n2 3 4\n5 6 7\n8 9 10",
        "expected": "9"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "2\n0 3\n4 5",
        "expected": "3"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n6",
        "expected": "1"
      }
    ],
    "sampleStdin": "3\n2 3 4\n5 6 7\n8 9 10",
    "sampleStdout": "9",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：矩阵正数个数 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "矩阵",
      "矩阵正数个数",
      "变式"
    ],
    "input": "第一行 n，接下来 n 行每行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j030",
    "level": "basic",
    "no": 330,
    "title": "季节判断 · 变式 1",
    "subtitle": "按月份输出季节：3-5 春，6-",
    "brief": "按月份输出季节：3-5 春，6-8 夏，9-11 秋，其余冬。（变式训练：换一组输入，解法不变。）",
    "goal": "一个月份。；春、夏、秋、冬之一。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "4",
        "expected": "春"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "7",
        "expected": "夏"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1",
        "expected": "冬"
      }
    ],
    "sampleStdin": "4",
    "sampleStdout": "春",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：季节判断 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "日期",
      "季节判断",
      "变式"
    ],
    "input": "一个月份。",
    "output": "春、夏、秋、冬之一。",
    "docs": []
  },
  {
    "id": "z144-j031",
    "level": "intermediate",
    "no": 331,
    "title": "三角形类型 · 变式 1",
    "subtitle": "判断三边构成的三角形类型：等边、",
    "brief": "判断三边构成的三角形类型：等边、等腰、普通或不是。（变式训练：换一组输入，解法不变。）",
    "goal": "一行三个正整数。；等边/等腰/普通/不是。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "4 5 6",
        "expected": "普通"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6 6 6",
        "expected": "等边"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "2 3 4",
        "expected": "普通"
      }
    ],
    "sampleStdin": "4 5 6",
    "sampleStdout": "普通",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：三角形类型 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "逻辑",
      "三角形类型",
      "变式"
    ],
    "input": "一行三个正整数。",
    "output": "等边/等腰/普通/不是。",
    "docs": []
  },
  {
    "id": "z144-j032",
    "level": "basic",
    "no": 332,
    "title": "数组正数个数 · 变式 1",
    "subtitle": "统计数组中大于 0 的元素个数。",
    "brief": "统计数组中大于 0 的元素个数。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n2 3 4 5 6",
        "expected": "5"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n-2 1 5 0 9 3",
        "expected": "4"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n8",
        "expected": "1"
      }
    ],
    "sampleStdin": "5\n2 3 4 5 6",
    "sampleStdout": "5",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组正数个数 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组正数个数",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j033",
    "level": "basic",
    "no": 333,
    "title": "空格个数 · 变式 1",
    "subtitle": "统计字符串中空格字符的个数。",
    "brief": "统计字符串中空格字符的个数。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "1"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "1"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "2"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "1",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：空格个数 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "空格个数",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j034",
    "level": "intermediate",
    "no": 334,
    "title": "判断完全平方数 · 变式 2",
    "subtitle": "判断整数是否为完全平方数。",
    "brief": "判断整数是否为完全平方数。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "14",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "9",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "102",
        "expected": "NO"
      }
    ],
    "sampleStdin": "14",
    "sampleStdout": "NO",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断完全平方数 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "判断完全平方数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j035",
    "level": "intermediate",
    "no": 335,
    "title": "十进制转七进制 · 变式 1",
    "subtitle": "把十进制非负整数转换成七进制字符",
    "brief": "把十进制非负整数转换成七进制字符串。（变式训练：换一组输入，解法不变。）",
    "goal": "一个非负整数 n。；一个七进制字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "13",
        "expected": "16"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "8",
        "expected": "11"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "101",
        "expected": "203"
      }
    ],
    "sampleStdin": "13",
    "sampleStdout": "16",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：十进制转七进制 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "进制",
      "十进制转七进制",
      "变式"
    ],
    "input": "一个非负整数 n。",
    "output": "一个七进制字符串。",
    "docs": []
  },
  {
    "id": "z144-j036",
    "level": "intermediate",
    "no": 336,
    "title": "矩阵行和 · 变式 1",
    "subtitle": "分别求矩阵每一行的元素之和。",
    "brief": "分别求矩阵每一行的元素之和。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n、m，接下来 n 行每行 m 个整数。；一行 n 个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "2 3\n2 3 4\n5 6 7",
        "expected": "9 18"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "3 2\n0 3\n4 5\n6 7",
        "expected": "3 9 13"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1 1\n8",
        "expected": "8"
      }
    ],
    "sampleStdin": "2 3\n2 3 4\n5 6 7",
    "sampleStdout": "9 18",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：矩阵行和 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "矩阵",
      "矩阵行和",
      "变式"
    ],
    "input": "第一行 n、m，接下来 n 行每行 m 个整数。",
    "output": "一行 n 个整数。",
    "docs": []
  },
  {
    "id": "z144-j037",
    "level": "intermediate",
    "no": 337,
    "title": "判断日期先后 · 变式 1",
    "subtitle": "比较两个日期，输出较早、较晚或相",
    "brief": "比较两个日期，输出较早、较晚或相同。（变式训练：换一组输入，解法不变。）",
    "goal": "两行日期，格式 YYYY MM DD。；早/晚/相同。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "2024 1 2\n2024 1 3",
        "expected": "早"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "2024 5 2\n2024 5 2",
        "expected": "相同"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "2024 1 1\n2024 1 2",
        "expected": "早"
      }
    ],
    "sampleStdin": "2024 1 2\n2024 1 3",
    "sampleStdout": "早",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断日期先后 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "日期",
      "判断日期先后",
      "变式"
    ],
    "input": "两行日期，格式 YYYY MM DD。",
    "output": "早/晚/相同。",
    "docs": []
  },
  {
    "id": "z144-j038",
    "level": "basic",
    "no": 338,
    "title": "判断点象限 · 变式 1",
    "subtitle": "判断坐标点在第几象限；在坐标轴上",
    "brief": "判断坐标点在第几象限；在坐标轴上输出 0。（变式训练：换一组输入，解法不变。）",
    "goal": "一行 x、y。；1、2、3、4 或 0。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "2 2",
        "expected": "1"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "0 3",
        "expected": "0"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1 -2",
        "expected": "4"
      }
    ],
    "sampleStdin": "2 2",
    "sampleStdout": "1",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断点象限 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "逻辑",
      "判断点象限",
      "变式"
    ],
    "input": "一行 x、y。",
    "output": "1、2、3、4 或 0。",
    "docs": []
  },
  {
    "id": "z144-j039",
    "level": "basic",
    "no": 339,
    "title": "数组负数个数 · 变式 1",
    "subtitle": "统计数组中小于 0 的元素个数。",
    "brief": "统计数组中小于 0 的元素个数。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n2 3 4 5 6",
        "expected": "0"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n-2 1 5 0 9 3",
        "expected": "1"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n8",
        "expected": "0"
      }
    ],
    "sampleStdin": "5\n2 3 4 5 6",
    "sampleStdout": "0",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组负数个数 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组负数个数",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j040",
    "level": "basic",
    "no": 340,
    "title": "单词个数 · 变式 1",
    "subtitle": "统计字符串中由空格分隔的单词个数",
    "brief": "统计字符串中由空格分隔的单词个数。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "2"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "2"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "3"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "2",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：单词个数 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "单词个数",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j041",
    "level": "intermediate",
    "no": 341,
    "title": "七进制转十进制 · 变式 1",
    "subtitle": "把七进制字符串转换成十进制整数。",
    "brief": "把七进制字符串转换成十进制整数。（变式训练：换一组输入，解法不变。）",
    "goal": "一个七进制字符串。；一个十进制整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "151",
        "expected": "85"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "261",
        "expected": "141"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1001",
        "expected": "344"
      }
    ],
    "sampleStdin": "151",
    "sampleStdout": "85",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：七进制转十进制 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "进制",
      "七进制转十进制",
      "变式"
    ],
    "input": "一个七进制字符串。",
    "output": "一个十进制整数。",
    "docs": []
  },
  {
    "id": "z144-j042",
    "level": "intermediate",
    "no": 342,
    "title": "矩阵行最大值 · 变式 1",
    "subtitle": "分别求矩阵每一行的最大值。",
    "brief": "分别求矩阵每一行的最大值。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n、m，接下来 n 行每行 m 个整数。；一行 n 个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "2 3\n2 3 4\n5 6 7",
        "expected": "4 7"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "3 2\n0 3\n4 5\n6 7",
        "expected": "3 5 7"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1 1\n8",
        "expected": "8"
      }
    ],
    "sampleStdin": "2 3\n2 3 4\n5 6 7",
    "sampleStdout": "4 7",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：矩阵行最大值 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "矩阵",
      "矩阵行最大值",
      "变式"
    ],
    "input": "第一行 n、m，接下来 n 行每行 m 个整数。",
    "output": "一行 n 个整数。",
    "docs": []
  },
  {
    "id": "z144-j043",
    "level": "basic",
    "no": 343,
    "title": "判断坐标轴 · 变式 3",
    "subtitle": "判断点在哪条坐标轴上。",
    "brief": "判断点在哪条坐标轴上。（变式训练：换一组输入，解法不变。）",
    "goal": "一行 x、y。；X轴/Y轴/原点/不在轴。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3 8",
        "expected": "不在轴"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "0 3",
        "expected": "Y轴"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "3 3",
        "expected": "不在轴"
      }
    ],
    "sampleStdin": "3 8",
    "sampleStdout": "不在轴",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断坐标轴 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "逻辑",
      "判断坐标轴",
      "变式"
    ],
    "input": "一行 x、y。",
    "output": "X轴/Y轴/原点/不在轴。",
    "docs": []
  },
  {
    "id": "z144-j044",
    "level": "basic",
    "no": 344,
    "title": "数组零的个数 · 变式 1",
    "subtitle": "统计数组中等于 0 的元素个数。",
    "brief": "统计数组中等于 0 的元素个数。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n2 3 4 5 6",
        "expected": "0"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n-2 1 5 0 9 3",
        "expected": "1"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n8",
        "expected": "0"
      }
    ],
    "sampleStdin": "5\n2 3 4 5 6",
    "sampleStdout": "0",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组零的个数 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组零的个数",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j045",
    "level": "basic",
    "no": 345,
    "title": "最短单词长度 · 变式 1",
    "subtitle": "输出字符串中最短单词的字符数。",
    "brief": "输出字符串中最短单词的字符数。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "5"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "4"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "1"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "5",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：最短单词长度 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "最短单词长度",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j046",
    "level": "challenge",
    "no": 346,
    "title": "判断阿姆斯特朗数 · 变式 1",
    "subtitle": "判断整数是否等于各位数字的位数次",
    "brief": "判断整数是否等于各位数字的位数次方和。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "13",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "8",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "101",
        "expected": "NO"
      }
    ],
    "sampleStdin": "13",
    "sampleStdout": "NO",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断阿姆斯特朗数 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 230,
    "concepts": [
      "整数",
      "判断阿姆斯特朗数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j047",
    "level": "intermediate",
    "no": 347,
    "title": "二进制转八进制 · 变式 1",
    "subtitle": "把二进制字符串转换成八进制字符串",
    "brief": "把二进制字符串转换成八进制字符串。（变式训练：换一组输入，解法不变。）",
    "goal": "一个二进制字符串。；一个八进制字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "10101",
        "expected": "25"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "11111",
        "expected": "37"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1000001",
        "expected": "101"
      }
    ],
    "sampleStdin": "10101",
    "sampleStdout": "25",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：二进制转八进制 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "进制",
      "二进制转八进制",
      "变式"
    ],
    "input": "一个二进制字符串。",
    "output": "一个八进制字符串。",
    "docs": []
  },
  {
    "id": "z144-j048",
    "level": "intermediate",
    "no": 348,
    "title": "矩阵列最大值 · 变式 1",
    "subtitle": "分别求矩阵每一列的最大值。",
    "brief": "分别求矩阵每一列的最大值。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n、m，接下来 n 行每行 m 个整数。；一行 m 个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "2 3\n2 3 4\n5 6 7",
        "expected": "5 6 7"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "3 2\n0 3\n4 5\n6 7",
        "expected": "6 7"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1 1\n8",
        "expected": "8"
      }
    ],
    "sampleStdin": "2 3\n2 3 4\n5 6 7",
    "sampleStdout": "5 6 7",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：矩阵列最大值 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "矩阵",
      "矩阵列最大值",
      "变式"
    ],
    "input": "第一行 n、m，接下来 n 行每行 m 个整数。",
    "output": "一行 m 个整数。",
    "docs": []
  },
  {
    "id": "z144-j049",
    "level": "basic",
    "no": 349,
    "title": "判断整数区间 · 变式 1",
    "subtitle": "判断整数 n 是否在闭区间 [l",
    "brief": "判断整数 n 是否在闭区间 [l,r] 内。（变式训练：换一组输入，解法不变。）",
    "goal": "一行 n、l、r。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "6 2 11",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "1 -4 6",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "12 2 11",
        "expected": "NO"
      }
    ],
    "sampleStdin": "6 2 11",
    "sampleStdout": "YES",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断整数区间 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "逻辑",
      "判断整数区间",
      "变式"
    ],
    "input": "一行 n、l、r。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j050",
    "level": "basic",
    "no": 350,
    "title": "数组偶数个数 · 变式 1",
    "subtitle": "统计数组中偶数的个数。",
    "brief": "统计数组中偶数的个数。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n2 3 4 5 6",
        "expected": "3"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n-2 1 5 0 9 3",
        "expected": "2"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n8",
        "expected": "1"
      }
    ],
    "sampleStdin": "5\n2 3 4 5 6",
    "sampleStdout": "3",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组偶数个数 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组偶数个数",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j051",
    "level": "basic",
    "no": 351,
    "title": "指定字符出现次数 · 变式 1",
    "subtitle": "统计字符串中指定字符出现的次数。",
    "brief": "统计字符串中指定字符出现的次数。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行字符串，第二行一个字符。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "helloz\nl",
        "expected": "2"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "bananaz\na",
        "expected": "3"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "abcz\nz",
        "expected": "1"
      }
    ],
    "sampleStdin": "helloz\nl",
    "sampleStdout": "2",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：指定字符出现次数 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "计数",
      "变式"
    ],
    "input": "第一行字符串，第二行一个字符。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j052",
    "level": "intermediate",
    "no": 352,
    "title": "判断降序数 · 变式 1",
    "subtitle": "判断整数的各位数字是否从左到右不",
    "brief": "判断整数的各位数字是否从左到右不递增。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "13",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "8",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "101",
        "expected": "NO"
      }
    ],
    "sampleStdin": "13",
    "sampleStdout": "NO",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断降序数 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "判断降序数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j053",
    "level": "intermediate",
    "no": 353,
    "title": "八进制转二进制 · 变式 1",
    "subtitle": "把八进制字符串转换成二进制字符串",
    "brief": "把八进制字符串转换成二进制字符串。（变式训练：换一组输入，解法不变。）",
    "goal": "一个八进制字符串。；一个二进制字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "121",
        "expected": "1010001"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "171",
        "expected": "1111001"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "401",
        "expected": "100000001"
      }
    ],
    "sampleStdin": "121",
    "sampleStdout": "1010001",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：八进制转二进制 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "进制",
      "八进制转二进制",
      "变式"
    ],
    "input": "一个八进制字符串。",
    "output": "一个二进制字符串。",
    "docs": []
  },
  {
    "id": "z144-j054",
    "level": "intermediate",
    "no": 354,
    "title": "矩阵副对角线和 · 变式 1",
    "subtitle": "求矩阵副对角线（右上到左下）元素",
    "brief": "求矩阵副对角线（右上到左下）元素之和。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，接下来 n 行每行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3\n2 3 4\n5 6 7\n8 9 10",
        "expected": "18"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "2\n0 3\n4 5",
        "expected": "7"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n6",
        "expected": "6"
      }
    ],
    "sampleStdin": "3\n2 3 4\n5 6 7\n8 9 10",
    "sampleStdout": "18",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：矩阵副对角线和 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "矩阵",
      "矩阵副对角线和",
      "变式"
    ],
    "input": "第一行 n，接下来 n 行每行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j055",
    "level": "basic",
    "no": 355,
    "title": "数组奇数个数 · 变式 1",
    "subtitle": "统计数组中奇数的个数。",
    "brief": "统计数组中奇数的个数。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n2 3 4 5 6",
        "expected": "2"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n-2 1 5 0 9 3",
        "expected": "4"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n8",
        "expected": "0"
      }
    ],
    "sampleStdin": "5\n2 3 4 5 6",
    "sampleStdout": "2",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组奇数个数 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组奇数个数",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j056",
    "level": "intermediate",
    "no": 356,
    "title": "第一个不重复字符 · 变式 1",
    "subtitle": "输出字符串中第一个只出现一次的字",
    "brief": "输出字符串中第一个只出现一次的字符；没有则输出 -1。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；一个字符或 -1。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "h"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "J"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "a"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "h",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：第一个不重复字符 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "字符串",
      "第一个不重复字符",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "一个字符或 -1。",
    "docs": []
  },
  {
    "id": "z144-j057",
    "level": "intermediate",
    "no": 357,
    "title": "判断升序数 · 变式 1",
    "subtitle": "判断整数的各位数字是否从左到右不",
    "brief": "判断整数的各位数字是否从左到右不递减。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "13",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "8",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "101",
        "expected": "NO"
      }
    ],
    "sampleStdin": "13",
    "sampleStdout": "YES",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断升序数 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "判断升序数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j058",
    "level": "intermediate",
    "no": 358,
    "title": "十六进制转二进制 · 变式 1",
    "subtitle": "把十六进制字符串转换成二进制字符",
    "brief": "把十六进制字符串转换成二进制字符串。（变式训练：换一组输入，解法不变。）",
    "goal": "一个十六进制字符串。；一个二进制字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "1A1",
        "expected": "110100001"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "FF1",
        "expected": "111111110001"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "101",
        "expected": "100000001"
      }
    ],
    "sampleStdin": "1A1",
    "sampleStdout": "110100001",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：十六进制转二进制 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "进制",
      "十六进制转二进制",
      "变式"
    ],
    "input": "一个十六进制字符串。",
    "output": "一个二进制字符串。",
    "docs": []
  },
  {
    "id": "z144-j059",
    "level": "intermediate",
    "no": 359,
    "title": "矩阵四个角和 · 变式 1",
    "subtitle": "求矩阵左上、右上、左下、右下四个",
    "brief": "求矩阵左上、右上、左下、右下四个角元素之和。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，接下来 n 行每行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3\n2 3 4\n5 6 7\n8 9 10",
        "expected": "24"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "2\n0 3\n4 5",
        "expected": "12"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n6",
        "expected": "6"
      }
    ],
    "sampleStdin": "3\n2 3 4\n5 6 7\n8 9 10",
    "sampleStdout": "24",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：矩阵四个角和 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "矩阵",
      "矩阵四个角和",
      "变式"
    ],
    "input": "第一行 n，接下来 n 行每行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j060",
    "level": "intermediate",
    "no": 360,
    "title": "数组元素乘积 · 变式 1",
    "subtitle": "求数组中所有元素的乘积。",
    "brief": "求数组中所有元素的乘积。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n2 3 4 5 6",
        "expected": "720"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n-2 1 5 0 9 3",
        "expected": "0"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n8",
        "expected": "8"
      }
    ],
    "sampleStdin": "5\n2 3 4 5 6",
    "sampleStdout": "720",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组元素乘积 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数组",
      "数组元素乘积",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j061",
    "level": "basic",
    "no": 361,
    "title": "最后一个单词 · 变式 1",
    "subtitle": "输出字符串中最后一个单词。",
    "brief": "输出字符串中最后一个单词。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；一个单词。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "worldz"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "2026z"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "cz"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "worldz",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：最后一个单词 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "最后一个单词",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "一个单词。",
    "docs": []
  },
  {
    "id": "z144-j062",
    "level": "intermediate",
    "no": 362,
    "title": "判断哈沙德数 · 变式 1",
    "subtitle": "判断整数能否被它的数位和整除。",
    "brief": "判断整数能否被它的数位和整除。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "13",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "12",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "101",
        "expected": "NO"
      }
    ],
    "sampleStdin": "13",
    "sampleStdout": "NO",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断哈沙德数 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "判断哈沙德数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j063",
    "level": "intermediate",
    "no": 363,
    "title": "二进制转十六进制 · 变式 1",
    "subtitle": "把二进制字符串转换成十六进制字符",
    "brief": "把二进制字符串转换成十六进制字符串。（变式训练：换一组输入，解法不变。）",
    "goal": "一个二进制字符串。；一个大写十六进制字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "10101",
        "expected": "15"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "11111",
        "expected": "1F"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1000001",
        "expected": "41"
      }
    ],
    "sampleStdin": "10101",
    "sampleStdout": "15",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：二进制转十六进制 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "进制",
      "二进制转十六进制",
      "变式"
    ],
    "input": "一个二进制字符串。",
    "output": "一个大写十六进制字符串。",
    "docs": []
  },
  {
    "id": "z144-j064",
    "level": "challenge",
    "no": 364,
    "title": "矩阵是否对称 · 变式 1",
    "subtitle": "判断矩阵是否关于主对角线对称。",
    "brief": "判断矩阵是否关于主对角线对称。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，接下来 n 行每行 n 个整数。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3\n2 3 4\n5 6 7\n8 9 10",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "2\n0 3\n4 5",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n6",
        "expected": "YES"
      }
    ],
    "sampleStdin": "3\n2 3 4\n5 6 7\n8 9 10",
    "sampleStdout": "NO",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：矩阵是否对称 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 230,
    "concepts": [
      "矩阵",
      "矩阵是否对称",
      "变式"
    ],
    "input": "第一行 n，接下来 n 行每行 n 个整数。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j065",
    "level": "basic",
    "no": 365,
    "title": "数组平方和 · 变式 1",
    "subtitle": "求数组中每个元素平方后的总和。",
    "brief": "求数组中每个元素平方后的总和。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n2 3 4 5 6",
        "expected": "90"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n-2 1 5 0 9 3",
        "expected": "120"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n8",
        "expected": "64"
      }
    ],
    "sampleStdin": "5\n2 3 4 5 6",
    "sampleStdout": "90",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组平方和 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组平方和",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j066",
    "level": "basic",
    "no": 366,
    "title": "首字母缩写 · 变式 1",
    "subtitle": "把每个单词的首字母转成大写并拼接",
    "brief": "把每个单词的首字母转成大写并拼接输出。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；一个大写缩写。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "HW"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "J2"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "ABC"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "HW",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：首字母缩写 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "首字母缩写",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "一个大写缩写。",
    "docs": []
  },
  {
    "id": "z144-j067",
    "level": "challenge",
    "no": 367,
    "title": "判断快乐数 · 变式 1",
    "subtitle": "反复把数字换成各位平方和，判断最",
    "brief": "反复把数字换成各位平方和，判断最终能否到 1。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "13",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "8",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "101",
        "expected": "NO"
      }
    ],
    "sampleStdin": "13",
    "sampleStdout": "YES",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断快乐数 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 230,
    "concepts": [
      "整数",
      "判断快乐数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j068",
    "level": "basic",
    "no": 368,
    "title": "数组绝对值和 · 变式 1",
    "subtitle": "求数组中每个元素绝对值的总和。",
    "brief": "求数组中每个元素绝对值的总和。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n2 3 4 5 6",
        "expected": "20"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n-2 1 5 0 9 3",
        "expected": "20"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n8",
        "expected": "8"
      }
    ],
    "sampleStdin": "5\n2 3 4 5 6",
    "sampleStdout": "20",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组绝对值和 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组绝对值和",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j069",
    "level": "intermediate",
    "no": 369,
    "title": "判断 2 的幂 · 变式 1",
    "subtitle": "判断整数是否为 2 的正整数次幂",
    "brief": "判断整数是否为 2 的正整数次幂。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "9",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "11",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "2",
        "expected": "YES"
      }
    ],
    "sampleStdin": "9",
    "sampleStdout": "NO",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断 2 的幂 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "判断 2 的幂",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j070",
    "level": "intermediate",
    "no": 370,
    "title": "矩阵每行反转 · 变式 1",
    "subtitle": "把矩阵每一行左右反转后输出。",
    "brief": "把矩阵每一行左右反转后输出。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，接下来 n 行每行 n 个整数。；n 行，每行 m 个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3\n2 3 4\n5 6 7\n8 9 10",
        "expected": "4 3 2\n7 6 5\n10 9 8"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "2\n0 3\n4 5",
        "expected": "3 0\n5 4"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n6",
        "expected": "6"
      }
    ],
    "sampleStdin": "3\n2 3 4\n5 6 7\n8 9 10",
    "sampleStdout": "4 3 2\n7 6 5\n10 9 8",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：矩阵每行反转 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "矩阵",
      "矩阵每行反转",
      "变式"
    ],
    "input": "第一行 n，接下来 n 行每行 n 个整数。",
    "output": "n 行，每行 m 个整数。",
    "docs": []
  },
  {
    "id": "z144-j071",
    "level": "basic",
    "no": 371,
    "title": "数组极差 · 变式 1",
    "subtitle": "求数组最大值与最小值的差。",
    "brief": "求数组最大值与最小值的差。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n2 3 4 5 6",
        "expected": "4"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n-2 1 5 0 9 3",
        "expected": "11"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n8",
        "expected": "0"
      }
    ],
    "sampleStdin": "5\n2 3 4 5 6",
    "sampleStdout": "4",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组极差 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组极差",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j072",
    "level": "basic",
    "no": 372,
    "title": "判断 3 的倍数 · 变式 2",
    "subtitle": "判断整数是否为 3 的倍数。",
    "brief": "判断整数是否为 3 的倍数。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "14",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "9",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "102",
        "expected": "YES"
      }
    ],
    "sampleStdin": "14",
    "sampleStdout": "NO",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断 3 的倍数 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "整数",
      "判断 3 的倍数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j073",
    "level": "intermediate",
    "no": 373,
    "title": "矩阵主对角线最大值 · 变式 1",
    "subtitle": "求矩阵主对角线上的最大元素。",
    "brief": "求矩阵主对角线上的最大元素。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，接下来 n 行每行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3\n2 3 4\n5 6 7\n8 9 10",
        "expected": "10"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "2\n0 3\n4 5",
        "expected": "5"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n6",
        "expected": "6"
      }
    ],
    "sampleStdin": "3\n2 3 4\n5 6 7\n8 9 10",
    "sampleStdout": "10",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：矩阵主对角线最大值 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "矩阵",
      "矩阵主对角线最大值",
      "变式"
    ],
    "input": "第一行 n，接下来 n 行每行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j074",
    "level": "intermediate",
    "no": 374,
    "title": "数组第二大值 · 变式 1",
    "subtitle": "输出数组中第二大的不同元素。",
    "brief": "输出数组中第二大的不同元素。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n2 3 4 5 6",
        "expected": "5"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n-2 1 5 0 9 3",
        "expected": "5"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n8",
        "expected": "8"
      }
    ],
    "sampleStdin": "5\n2 3 4 5 6",
    "sampleStdout": "5",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组第二大值 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数组",
      "数组第二大值",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j075",
    "level": "basic",
    "no": 375,
    "title": "不同字符个数 · 变式 1",
    "subtitle": "统计字符串中不同的非空格字符个数",
    "brief": "统计字符串中不同的非空格字符个数。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "8"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "7"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "4"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "8",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：不同字符个数 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "不同字符个数",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j076",
    "level": "intermediate",
    "no": 376,
    "title": "判断互质 · 变式 1",
    "subtitle": "判断两个整数是否互质。",
    "brief": "判断两个整数是否互质。（变式训练：换一组输入，解法不变。）",
    "goal": "一行两个整数。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "13 19",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "8 6",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "101 76",
        "expected": "YES"
      }
    ],
    "sampleStdin": "13 19",
    "sampleStdout": "YES",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断互质 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数字",
      "判断互质",
      "变式"
    ],
    "input": "一行两个整数。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j077",
    "level": "intermediate",
    "no": 377,
    "title": "矩阵副对角线最大值 · 变式 1",
    "subtitle": "求矩阵副对角线上的最大元素。",
    "brief": "求矩阵副对角线上的最大元素。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，接下来 n 行每行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3\n2 3 4\n5 6 7\n8 9 10",
        "expected": "8"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "2\n0 3\n4 5",
        "expected": "4"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n6",
        "expected": "6"
      }
    ],
    "sampleStdin": "3\n2 3 4\n5 6 7\n8 9 10",
    "sampleStdout": "8",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：矩阵副对角线最大值 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "矩阵",
      "矩阵副对角线最大值",
      "变式"
    ],
    "input": "第一行 n，接下来 n 行每行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j078",
    "level": "intermediate",
    "no": 378,
    "title": "数组第二小值 · 变式 1",
    "subtitle": "输出数组中第二小的不同元素。",
    "brief": "输出数组中第二小的不同元素。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n2 3 4 5 6",
        "expected": "3"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n-2 1 5 0 9 3",
        "expected": "0"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n8",
        "expected": "8"
      }
    ],
    "sampleStdin": "5\n2 3 4 5 6",
    "sampleStdout": "3",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组第二小值 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数组",
      "数组第二小值",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j079",
    "level": "intermediate",
    "no": 379,
    "title": "最高频字符 · 变式 1",
    "subtitle": "输出字符串中出现次数最多的非空格",
    "brief": "输出字符串中出现次数最多的非空格字符；并列取 ASCII 较小者。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；一个字符。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "l"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "2"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "a"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "l",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：最高频字符 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "字符串",
      "最高频字符",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "一个字符。",
    "docs": []
  },
  {
    "id": "z144-j080",
    "level": "challenge",
    "no": 380,
    "title": "判断丰数 · 变式 2",
    "subtitle": "判断整数的真因子之和是否大于它本",
    "brief": "判断整数的真因子之和是否大于它本身。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "14",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "9",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "102",
        "expected": "YES"
      }
    ],
    "sampleStdin": "14",
    "sampleStdout": "NO",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断丰数 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 230,
    "concepts": [
      "整数",
      "判断丰数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j081",
    "level": "intermediate",
    "no": 381,
    "title": "矩阵每列最小值 · 变式 1",
    "subtitle": "分别求矩阵每一列的最小值。",
    "brief": "分别求矩阵每一列的最小值。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n、m，接下来 n 行每行 m 个整数。；一行 m 个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "2 3\n2 3 4\n5 6 7",
        "expected": "2 3 4"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "3 2\n0 3\n4 5\n6 7",
        "expected": "0 3"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1 1\n8",
        "expected": "8"
      }
    ],
    "sampleStdin": "2 3\n2 3 4\n5 6 7",
    "sampleStdout": "2 3 4",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：矩阵每列最小值 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "矩阵",
      "矩阵每列最小值",
      "变式"
    ],
    "input": "第一行 n、m，接下来 n 行每行 m 个整数。",
    "output": "一行 m 个整数。",
    "docs": []
  },
  {
    "id": "z144-j082",
    "level": "intermediate",
    "no": 382,
    "title": "数组频率最高元素 · 变式 1",
    "subtitle": "输出数组中出现次数最多的元素；并",
    "brief": "输出数组中出现次数最多的元素；并列时取较小的值。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n2 3 4 5 6",
        "expected": "2"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n-2 1 5 0 9 3",
        "expected": "-2"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n8",
        "expected": "8"
      }
    ],
    "sampleStdin": "5\n2 3 4 5 6",
    "sampleStdout": "2",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组频率最高元素 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数组",
      "数组频率最高元素",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j083",
    "level": "challenge",
    "no": 383,
    "title": "判断亏数 · 变式 2",
    "subtitle": "判断整数的真因子之和是否小于它本",
    "brief": "判断整数的真因子之和是否小于它本身。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "14",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "9",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "102",
        "expected": "NO"
      }
    ],
    "sampleStdin": "14",
    "sampleStdout": "YES",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断亏数 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 230,
    "concepts": [
      "整数",
      "判断亏数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j084",
    "level": "basic",
    "no": 384,
    "title": "数组指定值出现次数 · 变式 1",
    "subtitle": "统计数组中指定值 x 出现的次数",
    "brief": "统计数组中指定值 x 出现的次数。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n、x，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5 4\n2 3 4 5 6",
        "expected": "1"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6 2\n-2 1 5 0 9 3",
        "expected": "0"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "4 10\n10 9 8 7",
        "expected": "1"
      }
    ],
    "sampleStdin": "5 4\n2 3 4 5 6",
    "sampleStdout": "1",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组指定值出现次数 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "查找",
      "变式"
    ],
    "input": "第一行 n、x，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j085",
    "level": "basic",
    "no": 385,
    "title": "是否全字母 · 变式 1",
    "subtitle": "判断字符串是否只由字母组成。",
    "brief": "判断字符串是否只由字母组成。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "Helloz",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "abcz",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a1z",
        "expected": "NO"
      }
    ],
    "sampleStdin": "Helloz",
    "sampleStdout": "YES",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：是否全字母 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "是否全字母",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j086",
    "level": "intermediate",
    "no": 386,
    "title": "判断三角数 · 变式 2",
    "subtitle": "判断整数能否表示成 1+2+..",
    "brief": "判断整数能否表示成 1+2+...+k。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "12",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "9",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "10",
        "expected": "YES"
      }
    ],
    "sampleStdin": "12",
    "sampleStdout": "NO",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断三角数 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "判断三角数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j087",
    "level": "intermediate",
    "no": 387,
    "title": "数组高于平均值个数 · 变式 1",
    "subtitle": "统计数组中严格大于平均值的元素个",
    "brief": "统计数组中严格大于平均值的元素个数。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n2 3 4 5 6",
        "expected": "2"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n-2 1 5 0 9 3",
        "expected": "3"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n8",
        "expected": "0"
      }
    ],
    "sampleStdin": "5\n2 3 4 5 6",
    "sampleStdout": "2",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组高于平均值个数 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数组",
      "数组高于平均值个数",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j088",
    "level": "basic",
    "no": 388,
    "title": "判断两位数 · 变式 1",
    "subtitle": "判断整数是否为两位数。",
    "brief": "判断整数是否为两位数。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "13",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "8",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "101",
        "expected": "NO"
      }
    ],
    "sampleStdin": "13",
    "sampleStdout": "YES",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断两位数 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "整数",
      "判断两位数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j089",
    "level": "intermediate",
    "no": 389,
    "title": "数组整除元素个数 · 变式 1",
    "subtitle": "统计数组中能被 x 整除的元素个",
    "brief": "统计数组中能被 x 整除的元素个数。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n、x，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5 2\n2 3 4 5 6",
        "expected": "3"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6 3\n-2 1 5 0 9 3",
        "expected": "3"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "4 5\n10 9 8 7",
        "expected": "1"
      }
    ],
    "sampleStdin": "5 2\n2 3 4 5 6",
    "sampleStdout": "3",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组整除元素个数 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数组",
      "查找",
      "变式"
    ],
    "input": "第一行 n、x，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j090",
    "level": "intermediate",
    "no": 390,
    "title": "连续重复最大长度 · 变式 1",
    "subtitle": "输出字符串中同一个字符连续出现的",
    "brief": "输出字符串中同一个字符连续出现的最大长度。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "2"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "1"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "1"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "2",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：连续重复最大长度 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "字符串",
      "连续重复最大长度",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j091",
    "level": "challenge",
    "no": 391,
    "title": "判断丑数 · 变式 1",
    "subtitle": "判断整数的质因数是否只包含 2、",
    "brief": "判断整数的质因数是否只包含 2、3、5。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "13",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "8",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "101",
        "expected": "NO"
      }
    ],
    "sampleStdin": "13",
    "sampleStdout": "NO",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断丑数 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 230,
    "concepts": [
      "整数",
      "判断丑数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j092",
    "level": "intermediate",
    "no": 392,
    "title": "数组首尾配对最大和 · 变式 1",
    "subtitle": "把数组首尾两两配对，输出配对和的",
    "brief": "把数组首尾两两配对，输出配对和的最大值。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n2 3 4 5 6",
        "expected": "8"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n-2 1 5 0 9 3",
        "expected": "10"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n8",
        "expected": "16"
      }
    ],
    "sampleStdin": "5\n2 3 4 5 6",
    "sampleStdout": "8",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组首尾配对最大和 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数组",
      "数组首尾配对最大和",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j093",
    "level": "basic",
    "no": 393,
    "title": "字符串中字母个数 · 变式 1",
    "subtitle": "统计字符串中英文字母的总个数。",
    "brief": "统计字符串中英文字母的总个数。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "11"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "5"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "4"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "11",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：字符串中字母个数 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "字符串中字母个数",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j094",
    "level": "challenge",
    "no": 394,
    "title": "判断回文平方数 · 变式 4",
    "subtitle": "判断整数的平方的十进制表示是否回",
    "brief": "判断整数的平方的十进制表示是否回文。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "15",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "16",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "11",
        "expected": "YES"
      }
    ],
    "sampleStdin": "15",
    "sampleStdout": "NO",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断回文平方数 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 230,
    "concepts": [
      "整数",
      "判断回文平方数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j095",
    "level": "basic",
    "no": 395,
    "title": "数组升序排序 · 变式 1",
    "subtitle": "把数组按从小到大排序后输出。",
    "brief": "把数组按从小到大排序后输出。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一行升序排列的整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n2 3 4 5 6",
        "expected": "2 3 4 5 6"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n-2 1 5 0 9 3",
        "expected": "-2 0 1 3 5 9"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n8",
        "expected": "8"
      }
    ],
    "sampleStdin": "5\n2 3 4 5 6",
    "sampleStdout": "2 3 4 5 6",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组升序排序 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组升序排序",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一行升序排列的整数。",
    "docs": []
  },
  {
    "id": "z144-j096",
    "level": "basic",
    "no": 396,
    "title": "字符串转大写 · 变式 1",
    "subtitle": "把字符串中的字母全部转成大写。",
    "brief": "把字符串中的字母全部转成大写。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；转换后的字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "HELLO WORLDZ"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "JAVA 2026Z"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "A B CZ"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "HELLO WORLDZ",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：字符串转大写 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "字符串转大写",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "转换后的字符串。",
    "docs": []
  },
  {
    "id": "z144-j097",
    "level": "basic",
    "no": 397,
    "title": "数位最大值 · 变式 1",
    "subtitle": "输出整数各位数字中的最大值。",
    "brief": "输出整数各位数字中的最大值。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；一个数字字符。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "13",
        "expected": "3"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "8",
        "expected": "8"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "101",
        "expected": "1"
      }
    ],
    "sampleStdin": "13",
    "sampleStdout": "3",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数位最大值 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "整数",
      "数位最大值",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "一个数字字符。",
    "docs": []
  },
  {
    "id": "z144-j098",
    "level": "basic",
    "no": 398,
    "title": "数组降序排序 · 变式 1",
    "subtitle": "把数组按从大到小排序后输出。",
    "brief": "把数组按从大到小排序后输出。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一行降序排列的整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n2 3 4 5 6",
        "expected": "6 5 4 3 2"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n-2 1 5 0 9 3",
        "expected": "9 5 3 1 0 -2"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n8",
        "expected": "8"
      }
    ],
    "sampleStdin": "5\n2 3 4 5 6",
    "sampleStdout": "6 5 4 3 2",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组降序排序 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组降序排序",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一行降序排列的整数。",
    "docs": []
  },
  {
    "id": "z144-j099",
    "level": "basic",
    "no": 399,
    "title": "字符串转小写 · 变式 1",
    "subtitle": "把字符串中的字母全部转成小写。",
    "brief": "把字符串中的字母全部转成小写。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；转换后的字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "hello worldz"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "java 2026z"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "a b cz"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "hello worldz",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：字符串转小写 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "字符串转小写",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "转换后的字符串。",
    "docs": []
  },
  {
    "id": "z144-j100",
    "level": "basic",
    "no": 400,
    "title": "数位最小值 · 变式 1",
    "subtitle": "输出整数各位数字中的最小值。",
    "brief": "输出整数各位数字中的最小值。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；一个数字字符。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "13",
        "expected": "1"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "8",
        "expected": "8"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "101",
        "expected": "0"
      }
    ],
    "sampleStdin": "13",
    "sampleStdout": "1",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数位最小值 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "整数",
      "数位最小值",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "一个数字字符。",
    "docs": []
  },
  {
    "id": "z144-j101",
    "level": "intermediate",
    "no": 401,
    "title": "数组左旋 · 变式 1",
    "subtitle": "把数组整体向左旋转 k 个位置。",
    "brief": "把数组整体向左旋转 k 个位置。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n、k，第二行 n 个整数。；一行旋转后的数组。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5 2\n2 3 4 5 6",
        "expected": "4 5 6 2 3"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6 3\n-2 1 5 0 9 3",
        "expected": "0 9 3 -2 1 5"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "4 4\n10 9 8 7",
        "expected": "10 9 8 7"
      }
    ],
    "sampleStdin": "5 2\n2 3 4 5 6",
    "sampleStdout": "4 5 6 2 3",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组左旋 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数组",
      "参数",
      "变式"
    ],
    "input": "第一行 n、k，第二行 n 个整数。",
    "output": "一行旋转后的数组。",
    "docs": []
  },
  {
    "id": "z144-j102",
    "level": "basic",
    "no": 402,
    "title": "大小写互换 · 变式 1",
    "subtitle": "把大写字母转小写、小写字母转大写",
    "brief": "把大写字母转小写、小写字母转大写。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；转换后的字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "HELLO WORLDZ"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "jAVA 2026Z"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "A B CZ"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "HELLO WORLDZ",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：大小写互换 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "大小写互换",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "转换后的字符串。",
    "docs": []
  },
  {
    "id": "z144-j103",
    "level": "basic",
    "no": 403,
    "title": "数位个数 · 变式 1",
    "subtitle": "输出整数的十进制位数。",
    "brief": "输出整数的十进制位数。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "13",
        "expected": "2"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "8",
        "expected": "1"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "101",
        "expected": "3"
      }
    ],
    "sampleStdin": "13",
    "sampleStdout": "2",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数位个数 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "整数",
      "数位个数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j104",
    "level": "basic",
    "no": 404,
    "title": "数组右移一位 · 变式 1",
    "subtitle": "把数组整体向右移动一位，末尾元素",
    "brief": "把数组整体向右移动一位，末尾元素搬到开头。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一行移动后的数组。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n2 3 4 5 6",
        "expected": "6 2 3 4 5"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n-2 1 5 0 9 3",
        "expected": "3 -2 1 5 0 9"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n8",
        "expected": "8"
      }
    ],
    "sampleStdin": "5\n2 3 4 5 6",
    "sampleStdout": "6 2 3 4 5",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组右移一位 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组右移一位",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一行移动后的数组。",
    "docs": []
  },
  {
    "id": "z144-j105",
    "level": "basic",
    "no": 405,
    "title": "去除所有空格 · 变式 1",
    "subtitle": "删除字符串中的所有空格。",
    "brief": "删除字符串中的所有空格。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；删除空格后的字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "helloworldz"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "Java2026z"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "abcz"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "helloworldz",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：去除所有空格 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "去除所有空格",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "删除空格后的字符串。",
    "docs": []
  },
  {
    "id": "z144-j106",
    "level": "intermediate",
    "no": 406,
    "title": "数位偶数个数 · 变式 1",
    "subtitle": "统计整数各位数字中偶数的个数。",
    "brief": "统计整数各位数字中偶数的个数。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "13",
        "expected": "0"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "8",
        "expected": "1"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "101",
        "expected": "1"
      }
    ],
    "sampleStdin": "13",
    "sampleStdout": "0",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数位偶数个数 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "数位偶数个数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j107",
    "level": "intermediate",
    "no": 407,
    "title": "数组去重保序 · 变式 1",
    "subtitle": "删除重复元素，保留每个元素第一次",
    "brief": "删除重复元素，保留每个元素第一次出现的顺序。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一行去重后的数组。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n2 3 4 5 6",
        "expected": "2 3 4 5 6"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n-2 1 5 0 9 3",
        "expected": "-2 1 5 0 9 3"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n8",
        "expected": "8"
      }
    ],
    "sampleStdin": "5\n2 3 4 5 6",
    "sampleStdout": "2 3 4 5 6",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组去重保序 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数组",
      "数组去重保序",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一行去重后的数组。",
    "docs": []
  },
  {
    "id": "z144-j108",
    "level": "intermediate",
    "no": 408,
    "title": "去除所有元音 · 变式 1",
    "subtitle": "删除字符串中的 a、e、i、o、",
    "brief": "删除字符串中的 a、e、i、o、u（不区分大小写）。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；删除元音后的字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "hll wrldz"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "Jv 2026z"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": " b cz"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "hll wrldz",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：去除所有元音 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "字符串",
      "去除所有元音",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "删除元音后的字符串。",
    "docs": []
  },
  {
    "id": "z144-j109",
    "level": "intermediate",
    "no": 409,
    "title": "数位奇数个数 · 变式 1",
    "subtitle": "统计整数各位数字中奇数的个数。",
    "brief": "统计整数各位数字中奇数的个数。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "124",
        "expected": "1"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "8",
        "expected": "0"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "101",
        "expected": "2"
      }
    ],
    "sampleStdin": "124",
    "sampleStdout": "1",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数位奇数个数 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "数位奇数个数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j110",
    "level": "basic",
    "no": 410,
    "title": "数组去重排序 · 变式 1",
    "subtitle": "删除重复元素，并按从小到大排序输",
    "brief": "删除重复元素，并按从小到大排序输出。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一行去重排序后的数组。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n2 3 4 5 6",
        "expected": "2 3 4 5 6"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n-2 1 5 0 9 3",
        "expected": "-2 0 1 3 5 9"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n8",
        "expected": "8"
      }
    ],
    "sampleStdin": "5\n2 3 4 5 6",
    "sampleStdout": "2 3 4 5 6",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组去重排序 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组去重排序",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一行去重排序后的数组。",
    "docs": []
  },
  {
    "id": "z144-j111",
    "level": "intermediate",
    "no": 411,
    "title": "反转单词顺序 · 变式 1",
    "subtitle": "把字符串按单词倒序重新拼接。",
    "brief": "把字符串按单词倒序重新拼接。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；倒序后的字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "worldz hello"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "2026z Java"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "cz b a"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "worldz hello",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：反转单词顺序 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "字符串",
      "反转单词顺序",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "倒序后的字符串。",
    "docs": []
  },
  {
    "id": "z144-j112",
    "level": "intermediate",
    "no": 412,
    "title": "数位升序排列 · 变式 1",
    "subtitle": "把整数各位数字按从小到大重新排列",
    "brief": "把整数各位数字按从小到大重新排列。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；一个数字字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "13",
        "expected": "13"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "8",
        "expected": "8"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "101",
        "expected": "011"
      }
    ],
    "sampleStdin": "13",
    "sampleStdout": "13",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数位升序排列 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "数位升序排列",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "一个数字字符串。",
    "docs": []
  },
  {
    "id": "z144-j113",
    "level": "intermediate",
    "no": 413,
    "title": "数组后缀和 · 变式 1",
    "subtitle": "输出数组每个位置到末尾的元素之和",
    "brief": "输出数组每个位置到末尾的元素之和。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一行 n 个后缀和。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n2 3 4 5 6",
        "expected": "20 18 15 11 6"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n-2 1 5 0 9 3",
        "expected": "16 18 17 12 12 3"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n8",
        "expected": "8"
      }
    ],
    "sampleStdin": "5\n2 3 4 5 6",
    "sampleStdout": "20 18 15 11 6",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组后缀和 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数组",
      "数组后缀和",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一行 n 个后缀和。",
    "docs": []
  },
  {
    "id": "z144-j114",
    "level": "intermediate",
    "no": 414,
    "title": "每个单词反转 · 变式 1",
    "subtitle": "把每个单词内部字符反转，单词顺序",
    "brief": "把每个单词内部字符反转，单词顺序不变。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；处理后的字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "olleh zdlrow"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "avaJ z6202"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "a b zc"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "olleh zdlrow",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：每个单词反转 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "字符串",
      "每个单词反转",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "处理后的字符串。",
    "docs": []
  },
  {
    "id": "z144-j115",
    "level": "intermediate",
    "no": 415,
    "title": "数位降序排列 · 变式 1",
    "subtitle": "把整数各位数字按从大到小重新排列",
    "brief": "把整数各位数字按从大到小重新排列。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；一个数字字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "13",
        "expected": "31"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "8",
        "expected": "8"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "101",
        "expected": "110"
      }
    ],
    "sampleStdin": "13",
    "sampleStdout": "31",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数位降序排列 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "数位降序排列",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "一个数字字符串。",
    "docs": []
  },
  {
    "id": "z144-j116",
    "level": "intermediate",
    "no": 416,
    "title": "数组相邻差序列 · 变式 1",
    "subtitle": "输出数组中相邻两个元素差的绝对值",
    "brief": "输出数组中相邻两个元素差的绝对值序列。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一行 n-1 个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n2 3 4 5 6",
        "expected": "1 1 1 1"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n-2 1 5 0 9 3",
        "expected": "3 4 5 9 6"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "4\n10 9 8 7",
        "expected": "1 1 1"
      }
    ],
    "sampleStdin": "5\n2 3 4 5 6",
    "sampleStdout": "1 1 1 1",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组相邻差序列 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数组",
      "数组相邻差序列",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一行 n-1 个整数。",
    "docs": []
  },
  {
    "id": "z144-j117",
    "level": "basic",
    "no": 417,
    "title": "句子首字母大写 · 变式 1",
    "subtitle": "把整个字符串的第一个字母转成大写",
    "brief": "把整个字符串的第一个字母转成大写，其余保持不变。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；处理后的字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "Hello worldz"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "Java 2026z"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "A b cz"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "Hello worldz",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：句子首字母大写 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "句子首字母大写",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "处理后的字符串。",
    "docs": []
  },
  {
    "id": "z144-j118",
    "level": "intermediate",
    "no": 418,
    "title": "数位立方和 · 变式 1",
    "subtitle": "求整数各位数字的立方和。",
    "brief": "求整数各位数字的立方和。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "13",
        "expected": "28"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "8",
        "expected": "512"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "101",
        "expected": "2"
      }
    ],
    "sampleStdin": "13",
    "sampleStdout": "28",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数位立方和 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "数位立方和",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j119",
    "level": "intermediate",
    "no": 419,
    "title": "数组分块求和 · 变式 1",
    "subtitle": "把数组按 k 个一组分块，输出每",
    "brief": "把数组按 k 个一组分块，输出每一块的和。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n、k，第二行 n 个整数。；一行每块的和。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5 2\n2 3 4 5 6",
        "expected": "5 9 6"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6 3\n-2 1 5 0 9 3",
        "expected": "4 12"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "4 4\n10 9 8 7",
        "expected": "34"
      }
    ],
    "sampleStdin": "5 2\n2 3 4 5 6",
    "sampleStdout": "5 9 6",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组分块求和 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数组",
      "参数",
      "变式"
    ],
    "input": "第一行 n、k，第二行 n 个整数。",
    "output": "一行每块的和。",
    "docs": []
  },
  {
    "id": "z144-j120",
    "level": "basic",
    "no": 420,
    "title": "字符间插入空格 · 变式 1",
    "subtitle": "在字符串每两个字符之间插入一个空",
    "brief": "在字符串每两个字符之间插入一个空格。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；插入空格后的字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "h e l l o   w o r l d z"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "J a v a   2 0 2 6 z"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "a   b   c z"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "h e l l o   w o r l d z",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：字符间插入空格 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "字符间插入空格",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "插入空格后的字符串。",
    "docs": []
  },
  {
    "id": "z144-j121",
    "level": "intermediate",
    "no": 421,
    "title": "数位平均值 · 变式 1",
    "subtitle": "求整数各位数字的平均值，向下取整",
    "brief": "求整数各位数字的平均值，向下取整。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "13",
        "expected": "2"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "8",
        "expected": "8"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "101",
        "expected": "0"
      }
    ],
    "sampleStdin": "13",
    "sampleStdout": "2",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数位平均值 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "数位平均值",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j122",
    "level": "intermediate",
    "no": 422,
    "title": "数组合并排序 · 变式 1",
    "subtitle": "把两个数组的元素合并后按从小到大",
    "brief": "把两个数组的元素合并后按从小到大排序输出。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数；第三行 m，第四行 m 个整数。；一行合并排序后的数组。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3\n2 3 4\n3\n5 6 7",
        "expected": "2 3 4 5 6 7"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "4\n0 1 3 4\n4\n6 2 1 -1",
        "expected": "-1 0 1 1 2 3 4 6"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n8\n1\n9",
        "expected": "8 9"
      }
    ],
    "sampleStdin": "3\n2 3 4\n3\n5 6 7",
    "sampleStdout": "2 3 4 5 6 7",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组合并排序 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数组",
      "双数组",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数；第三行 m，第四行 m 个整数。",
    "output": "一行合并排序后的数组。",
    "docs": []
  },
  {
    "id": "z144-j123",
    "level": "basic",
    "no": 423,
    "title": "字符串重复 · 变式 1",
    "subtitle": "把字符串重复 n 次后输出。",
    "brief": "把字符串重复 n 次后输出。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行字符串，第二行整数 n。；重复后的字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "abz\n4",
        "expected": "abzabzabzabz"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "xz\n2",
        "expected": "xzxz"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "helloz\n3",
        "expected": "hellozhellozhelloz"
      }
    ],
    "sampleStdin": "abz\n4",
    "sampleStdout": "abzabzabzabz",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：字符串重复 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "字符串重复",
      "变式"
    ],
    "input": "第一行字符串，第二行整数 n。",
    "output": "重复后的字符串。",
    "docs": []
  },
  {
    "id": "z144-j124",
    "level": "intermediate",
    "no": 424,
    "title": "数位零的个数 · 变式 1",
    "subtitle": "统计整数各位数字中 0 的个数。",
    "brief": "统计整数各位数字中 0 的个数。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "13",
        "expected": "0"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "8",
        "expected": "0"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "101",
        "expected": "1"
      }
    ],
    "sampleStdin": "13",
    "sampleStdout": "0",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数位零的个数 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "数位零的个数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j125",
    "level": "intermediate",
    "no": 425,
    "title": "数组对应相加 · 变式 1",
    "subtitle": "两个等长数组对应位置相加，输出结",
    "brief": "两个等长数组对应位置相加，输出结果数组。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数；第三行 m，第四行 m 个整数。；一行结果数组。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3\n2 3 4\n3\n5 6 7",
        "expected": "7 9 11"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "4\n0 1 3 4\n4\n6 2 1 -1",
        "expected": "6 3 4 3"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n8\n1\n9",
        "expected": "17"
      }
    ],
    "sampleStdin": "3\n2 3 4\n3\n5 6 7",
    "sampleStdout": "7 9 11",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组对应相加 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数组",
      "双数组",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数；第三行 m，第四行 m 个整数。",
    "output": "一行结果数组。",
    "docs": []
  },
  {
    "id": "z144-j126",
    "level": "intermediate",
    "no": 426,
    "title": "替换子串 · 变式 1",
    "subtitle": "把文本中所有旧子串替换成新子串。",
    "brief": "把文本中所有旧子串替换成新子串。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行文本，第二行旧子串，第三行新子串。；替换后的文本。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "helloX\nl\nLY",
        "expected": "heLYLYoX"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "bananaX\na\noY",
        "expected": "boYnoYnoYX"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "abcX\nx\nyY",
        "expected": "abcX"
      }
    ],
    "sampleStdin": "helloX\nl\nLY",
    "sampleStdout": "heLYLYoX",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：替换子串 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "字符串",
      "替换子串",
      "变式"
    ],
    "input": "第一行文本，第二行旧子串，第三行新子串。",
    "output": "替换后的文本。",
    "docs": []
  },
  {
    "id": "z144-j127",
    "level": "intermediate",
    "no": 427,
    "title": "数位九的个数 · 变式 1",
    "subtitle": "统计整数各位数字中 9 的个数。",
    "brief": "统计整数各位数字中 9 的个数。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "100",
        "expected": "0"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "8",
        "expected": "0"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "910",
        "expected": "1"
      }
    ],
    "sampleStdin": "100",
    "sampleStdout": "0",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数位九的个数 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "数位九的个数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j128",
    "level": "intermediate",
    "no": 428,
    "title": "数组对应相乘 · 变式 1",
    "subtitle": "两个等长数组对应位置相乘，输出结",
    "brief": "两个等长数组对应位置相乘，输出结果数组。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数；第三行 m，第四行 m 个整数。；一行结果数组。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3\n2 3 4\n3\n5 6 7",
        "expected": "10 18 28"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "4\n0 1 3 4\n4\n6 2 1 -1",
        "expected": "0 2 3 -4"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n8\n1\n9",
        "expected": "72"
      }
    ],
    "sampleStdin": "3\n2 3 4\n3\n5 6 7",
    "sampleStdout": "10 18 28",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组对应相乘 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数组",
      "双数组",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数；第三行 m，第四行 m 个整数。",
    "output": "一行结果数组。",
    "docs": []
  },
  {
    "id": "z144-j129",
    "level": "basic",
    "no": 429,
    "title": "截取前 n 个字符 · 变式 1",
    "subtitle": "输出字符串的前 n 个字符；不足",
    "brief": "输出字符串的前 n 个字符；不足 n 个时输出全部。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串和一个整数 n。；截取结果。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "helloz 3",
        "expected": "hel"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "abcz 2",
        "expected": "ab"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "worldz 6",
        "expected": "worldz"
      }
    ],
    "sampleStdin": "helloz 3",
    "sampleStdout": "hel",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：截取前 n 个字符 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "截取前 n 个字符",
      "变式"
    ],
    "input": "一行字符串和一个整数 n。",
    "output": "截取结果。",
    "docs": []
  },
  {
    "id": "z144-j130",
    "level": "intermediate",
    "no": 430,
    "title": "删除数位零 · 变式 1",
    "subtitle": "删除整数中的所有数字 0 后输出",
    "brief": "删除整数中的所有数字 0 后输出。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；一个数字字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "13",
        "expected": "13"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "8",
        "expected": "8"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "101",
        "expected": "11"
      }
    ],
    "sampleStdin": "13",
    "sampleStdout": "13",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：删除数位零 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "删除数位零",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "一个数字字符串。",
    "docs": []
  },
  {
    "id": "z144-j131",
    "level": "intermediate",
    "no": 431,
    "title": "数组差集 · 变式 1",
    "subtitle": "输出只属于 A、不属于 B 的不",
    "brief": "输出只属于 A、不属于 B 的不同元素，按升序排列。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数；第三行 m，第四行 m 个整数。；一行差集元素；为空输出 -1。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3\n2 3 4\n3\n5 6 7",
        "expected": "2 3 4"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "4\n0 1 3 4\n4\n6 2 1 -1",
        "expected": "0 3 4"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n8\n1\n9",
        "expected": "8"
      }
    ],
    "sampleStdin": "3\n2 3 4\n3\n5 6 7",
    "sampleStdout": "2 3 4",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组差集 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数组",
      "双数组",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数；第三行 m，第四行 m 个整数。",
    "output": "一行差集元素；为空输出 -1。",
    "docs": []
  },
  {
    "id": "z144-j132",
    "level": "basic",
    "no": 432,
    "title": "截取后 n 个字符 · 变式 1",
    "subtitle": "输出字符串的后 n 个字符；不足",
    "brief": "输出字符串的后 n 个字符；不足 n 个时输出全部。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串和一个整数 n。；截取结果。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "helloz 3",
        "expected": "loz"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "abcz 2",
        "expected": "cz"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "worldz 6",
        "expected": "worldz"
      }
    ],
    "sampleStdin": "helloz 3",
    "sampleStdout": "loz",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：截取后 n 个字符 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "截取后 n 个字符",
      "变式"
    ],
    "input": "一行字符串和一个整数 n。",
    "output": "截取结果。",
    "docs": []
  },
  {
    "id": "z144-j133",
    "level": "intermediate",
    "no": 433,
    "title": "数位替换 · 变式 1",
    "subtitle": "把整数中所有数字 a 替换成 b",
    "brief": "把整数中所有数字 a 替换成 b。（变式训练：换一组输入，解法不变。）",
    "goal": "一行三个整数 n、a、b。；替换后的数字字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "12346 3 10",
        "expected": "121046"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "101 1 8",
        "expected": "808"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1000 10 2",
        "expected": "200"
      }
    ],
    "sampleStdin": "12346 3 10",
    "sampleStdout": "121046",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数位替换 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数字",
      "数位替换",
      "变式"
    ],
    "input": "一行三个整数 n、a、b。",
    "output": "替换后的数字字符串。",
    "docs": []
  },
  {
    "id": "z144-j134",
    "level": "challenge",
    "no": 434,
    "title": "数组对称差 · 变式 1",
    "subtitle": "输出只出现在 A 或 B 其中一",
    "brief": "输出只出现在 A 或 B 其中一个数组中的不同元素，按升序排列。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数；第三行 m，第四行 m 个整数。；一行对称差元素；为空输出 -1。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3\n2 3 4\n3\n5 6 7",
        "expected": "2 3 4 5 6 7"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "4\n0 1 3 4\n4\n6 2 1 -1",
        "expected": "-1 0 2 3 4 6"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n8\n1\n9",
        "expected": "8 9"
      }
    ],
    "sampleStdin": "3\n2 3 4\n3\n5 6 7",
    "sampleStdout": "2 3 4 5 6 7",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组对称差 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 230,
    "concepts": [
      "数组",
      "双数组",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数；第三行 m，第四行 m 个整数。",
    "output": "一行对称差元素；为空输出 -1。",
    "docs": []
  },
  {
    "id": "z144-j135",
    "level": "basic",
    "no": 435,
    "title": "左补零 · 变式 1",
    "subtitle": "把数字字符串左补 0，直到长度达",
    "brief": "把数字字符串左补 0，直到长度达到 n。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行数字字符串，第二行整数 n。；补零后的字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "77\n4",
        "expected": "0077"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "1237\n6",
        "expected": "001237"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "07\n2",
        "expected": "07"
      }
    ],
    "sampleStdin": "77\n4",
    "sampleStdout": "0077",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：左补零 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "左补零",
      "变式"
    ],
    "input": "第一行数字字符串，第二行整数 n。",
    "output": "补零后的字符串。",
    "docs": []
  },
  {
    "id": "z144-j136",
    "level": "basic",
    "no": 436,
    "title": "数位和奇偶 · 变式 1",
    "subtitle": "判断整数各位数字之和是偶数还是奇",
    "brief": "判断整数各位数字之和是偶数还是奇数。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；偶数输出 YES，否则 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "13",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "8",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "21",
        "expected": "NO"
      }
    ],
    "sampleStdin": "13",
    "sampleStdout": "YES",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数位和奇偶 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "整数",
      "数位和奇偶",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "偶数输出 YES，否则 NO。",
    "docs": []
  },
  {
    "id": "z144-j137",
    "level": "intermediate",
    "no": 437,
    "title": "数组唯一元素 · 变式 1",
    "subtitle": "按原顺序输出只出现一次的元素。",
    "brief": "按原顺序输出只出现一次的元素。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一行只出现一次的元素。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n2 3 3 4 4",
        "expected": "2"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n-2 1 5 0 9 3",
        "expected": "-2 1 5 0 9 3"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "4\n8 8 9 10",
        "expected": "9 10"
      }
    ],
    "sampleStdin": "5\n2 3 3 4 4",
    "sampleStdout": "2",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组唯一元素 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数组",
      "数组唯一元素",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一行只出现一次的元素。",
    "docs": []
  },
  {
    "id": "z144-j138",
    "level": "intermediate",
    "no": 438,
    "title": "删除指定子串 · 变式 1",
    "subtitle": "删除文本中所有指定的子串。",
    "brief": "删除文本中所有指定的子串。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行文本，第二行要删除的子串。；删除后的文本。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "helloX\nll",
        "expected": "heoX"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "bananaX\na",
        "expected": "bnnX"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "abcX\nz",
        "expected": "abcX"
      }
    ],
    "sampleStdin": "helloX\nll",
    "sampleStdout": "heoX",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：删除指定子串 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "字符串",
      "删除指定子串",
      "变式"
    ],
    "input": "第一行文本，第二行要删除的子串。",
    "output": "删除后的文本。",
    "docs": []
  },
  {
    "id": "z144-j139",
    "level": "basic",
    "no": 439,
    "title": "拼接两个数 · 变式 1",
    "subtitle": "把两个非负整数按先后顺序拼接成一",
    "brief": "把两个非负整数按先后顺序拼接成一个新数。（变式训练：换一组输入，解法不变。）",
    "goal": "一行两个整数。；拼接后的数字字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "13 35",
        "expected": "1335"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "8 1",
        "expected": "81"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "101 201",
        "expected": "101201"
      }
    ],
    "sampleStdin": "13 35",
    "sampleStdout": "1335",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：拼接两个数 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数字",
      "拼接两个数",
      "变式"
    ],
    "input": "一行两个整数。",
    "output": "拼接后的数字字符串。",
    "docs": []
  },
  {
    "id": "z144-j140",
    "level": "basic",
    "no": 440,
    "title": "数组是否递增 · 变式 1",
    "subtitle": "判断数组是否严格递增。",
    "brief": "判断数组是否严格递增。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n2 3 4 5 6",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n-2 1 5 0 9 3",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n8",
        "expected": "YES"
      }
    ],
    "sampleStdin": "5\n2 3 4 5 6",
    "sampleStdout": "YES",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组是否递增 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组是否递增",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j141",
    "level": "challenge",
    "no": 441,
    "title": "双阶乘 · 变式 1",
    "subtitle": "求 n 的双阶乘 n!!，即不超",
    "brief": "求 n 的双阶乘 n!!，即不超过 n 的同奇偶正整数乘积。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "13",
        "expected": "135135"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "8",
        "expected": "384"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "11",
        "expected": "10395"
      }
    ],
    "sampleStdin": "13",
    "sampleStdout": "135135",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：双阶乘 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 230,
    "concepts": [
      "整数",
      "双阶乘",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j142",
    "level": "basic",
    "no": 442,
    "title": "数组是否回文 · 变式 1",
    "subtitle": "判断数组正着读和反着读是否相同。",
    "brief": "判断数组正着读和反着读是否相同。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n2 3 4 5 6",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n-2 1 5 0 9 3",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n8",
        "expected": "YES"
      }
    ],
    "sampleStdin": "5\n2 3 4 5 6",
    "sampleStdout": "NO",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组是否回文 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组是否回文",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j143",
    "level": "basic",
    "no": 443,
    "title": "三角形数 · 变式 1",
    "subtitle": "求第 n 个三角形数 1+2+.",
    "brief": "求第 n 个三角形数 1+2+...+n。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "13",
        "expected": "91"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "8",
        "expected": "36"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "101",
        "expected": "5151"
      }
    ],
    "sampleStdin": "13",
    "sampleStdout": "91",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：三角形数 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "整数",
      "三角形数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j144",
    "level": "basic",
    "no": 444,
    "title": "数组最大值位置 · 变式 1",
    "subtitle": "输出数组中最大值第一次出现的位置",
    "brief": "输出数组中最大值第一次出现的位置（从 1 开始）。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n2 3 4 5 6",
        "expected": "5"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n-2 1 5 0 9 3",
        "expected": "5"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n8",
        "expected": "1"
      }
    ],
    "sampleStdin": "5\n2 3 4 5 6",
    "sampleStdout": "5",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组最大值位置 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组最大值位置",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j145",
    "level": "basic",
    "no": 445,
    "title": "判断两个字符串长度差 · 变式 1",
    "subtitle": "输出两个字符串长度差的绝对值。",
    "brief": "输出两个字符串长度差的绝对值。（变式训练：换一组输入，解法不变。）",
    "goal": "两行字符串。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "helloz\nworldq",
        "expected": "0"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "az\nabcq",
        "expected": "2"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "samez\nsameq",
        "expected": "0"
      }
    ],
    "sampleStdin": "helloz\nworldq",
    "sampleStdout": "0",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断两个字符串长度差 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "判断两个字符串长度差",
      "变式"
    ],
    "input": "两行字符串。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j146",
    "level": "intermediate",
    "no": 446,
    "title": "平方数序列和 · 变式 1",
    "subtitle": "求 1²+2²+...+n²。",
    "brief": "求 1²+2²+...+n²。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "13",
        "expected": "819"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "8",
        "expected": "204"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "101",
        "expected": "348551"
      }
    ],
    "sampleStdin": "13",
    "sampleStdout": "819",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：平方数序列和 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "平方数序列和",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j147",
    "level": "basic",
    "no": 447,
    "title": "数组最小值位置 · 变式 1",
    "subtitle": "输出数组中最小值第一次出现的位置",
    "brief": "输出数组中最小值第一次出现的位置（从 1 开始）。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n4 2 3 5 6",
        "expected": "2"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n-2 1 5 0 9 3",
        "expected": "1"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "4\n10 9 8 7",
        "expected": "4"
      }
    ],
    "sampleStdin": "5\n4 2 3 5 6",
    "sampleStdout": "2",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组最小值位置 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组最小值位置",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j148",
    "level": "intermediate",
    "no": 448,
    "title": "立方数序列和 · 变式 1",
    "subtitle": "求 1³+2³+...+n³。",
    "brief": "求 1³+2³+...+n³。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "13",
        "expected": "8281"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "8",
        "expected": "1296"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "101",
        "expected": "26532801"
      }
    ],
    "sampleStdin": "13",
    "sampleStdout": "8281",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：立方数序列和 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "立方数序列和",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j149",
    "level": "intermediate",
    "no": 449,
    "title": "数组奇偶重排 · 变式 1",
    "subtitle": "把所有奇数移到前面、偶数移到后面",
    "brief": "把所有奇数移到前面、偶数移到后面，保持各自相对顺序。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一行重排后的数组。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n2 3 4 5 6",
        "expected": "3 5 2 4 6"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n-2 1 5 0 9 3",
        "expected": "1 5 9 3 -2 0"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n8",
        "expected": "8"
      }
    ],
    "sampleStdin": "5\n2 3 4 5 6",
    "sampleStdout": "3 5 2 4 6",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组奇偶重排 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数组",
      "数组奇偶重排",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一行重排后的数组。",
    "docs": []
  },
  {
    "id": "z144-j150",
    "level": "intermediate",
    "no": 450,
    "title": "2 的幂次和 · 变式 1",
    "subtitle": "求 2⁰+2¹+...+2ⁿ。",
    "brief": "求 2⁰+2¹+...+2ⁿ。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "13",
        "expected": "16383"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "8",
        "expected": "511"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "21",
        "expected": "4194303"
      }
    ],
    "sampleStdin": "13",
    "sampleStdout": "16383",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：2 的幂次和 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "2 的幂次和",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j151",
    "level": "basic",
    "no": 451,
    "title": "判断数组包含元素 · 变式 1",
    "subtitle": "判断数组是否包含指定值 x。",
    "brief": "判断数组是否包含指定值 x。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n、x，第二行 n 个整数。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5 4\n2 3 4 5 6",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6 10\n-2 1 5 0 9 3",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "4 8\n10 9 8 7",
        "expected": "YES"
      }
    ],
    "sampleStdin": "5 4\n2 3 4 5 6",
    "sampleStdout": "YES",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断数组包含元素 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "查找",
      "变式"
    ],
    "input": "第一行 n、x，第二行 n 个整数。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j152",
    "level": "intermediate",
    "no": 452,
    "title": "交替和 · 变式 1",
    "subtitle": "求 1-2+3-4+...+(-",
    "brief": "求 1-2+3-4+...+(-1)ⁿ⁺¹n。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "13",
        "expected": "7"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "8",
        "expected": "-4"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "101",
        "expected": "51"
      }
    ],
    "sampleStdin": "13",
    "sampleStdout": "7",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：交替和 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "交替和",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j153",
    "level": "challenge",
    "no": 453,
    "title": "斐波那契模 · 变式 1",
    "subtitle": "求第 n 个斐波那契数对 100",
    "brief": "求第 n 个斐波那契数对 1000 取模的结果（F₁=1，F₂=1）。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "13",
        "expected": "233"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "8",
        "expected": "21"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "101",
        "expected": "101"
      }
    ],
    "sampleStdin": "13",
    "sampleStdout": "233",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：斐波那契模 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 230,
    "concepts": [
      "整数",
      "斐波那契模",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j154",
    "level": "challenge",
    "no": 454,
    "title": "卡特兰数 · 变式 1",
    "subtitle": "求第 n 个卡特兰数 Cₙ。",
    "brief": "求第 n 个卡特兰数 Cₙ。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "11",
        "expected": "58786"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "8",
        "expected": "1430"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "13",
        "expected": "742900"
      }
    ],
    "sampleStdin": "11",
    "sampleStdout": "58786",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：卡特兰数 · 变式 1\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 230,
    "concepts": [
      "整数",
      "卡特兰数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j155",
    "level": "basic",
    "no": 455,
    "title": "数组元素和 · 变式 2",
    "subtitle": "求数组中所有元素的和。",
    "brief": "求数组中所有元素的和。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n3 4 5 6 7",
        "expected": "25"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n-1 2 6 1 10 4",
        "expected": "22"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n9",
        "expected": "9"
      }
    ],
    "sampleStdin": "5\n3 4 5 6 7",
    "sampleStdout": "25",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组元素和 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组元素和",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j156",
    "level": "basic",
    "no": 456,
    "title": "字符串长度 · 变式 2",
    "subtitle": "输出字符串的字符个数。",
    "brief": "输出字符串的字符个数。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "12"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "10"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "6"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "12",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：字符串长度 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "字符串长度",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j157",
    "level": "basic",
    "no": 457,
    "title": "判断偶数 · 变式 2",
    "subtitle": "判断整数是否为偶数。",
    "brief": "判断整数是否为偶数。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "14",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "9",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "102",
        "expected": "YES"
      }
    ],
    "sampleStdin": "14",
    "sampleStdout": "YES",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断偶数 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "整数",
      "判断偶数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j158",
    "level": "intermediate",
    "no": 458,
    "title": "十进制转三进制 · 变式 2",
    "subtitle": "把十进制非负整数转换成三进制字符",
    "brief": "把十进制非负整数转换成三进制字符串。（变式训练：换一组输入，解法不变。）",
    "goal": "一个非负整数 n。；一个三进制字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "14",
        "expected": "112"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "9",
        "expected": "100"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "102",
        "expected": "10210"
      }
    ],
    "sampleStdin": "14",
    "sampleStdout": "112",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：十进制转三进制 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "进制",
      "十进制转三进制",
      "变式"
    ],
    "input": "一个非负整数 n。",
    "output": "一个三进制字符串。",
    "docs": []
  },
  {
    "id": "z144-j159",
    "level": "intermediate",
    "no": 459,
    "title": "矩阵元素和 · 变式 2",
    "subtitle": "求矩阵所有元素的和。",
    "brief": "求矩阵所有元素的和。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，接下来 n 行每行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3\n3 4 5\n6 7 8\n9 10 11",
        "expected": "63"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "2\n1 4\n5 6",
        "expected": "16"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n7",
        "expected": "7"
      }
    ],
    "sampleStdin": "3\n3 4 5\n6 7 8\n9 10 11",
    "sampleStdout": "63",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：矩阵元素和 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "矩阵",
      "矩阵元素和",
      "变式"
    ],
    "input": "第一行 n，接下来 n 行每行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j160",
    "level": "basic",
    "no": 460,
    "title": "等差数列第 n 项 · 变式 2",
    "subtitle": "已知首项 a、公差 d，求第 n",
    "brief": "已知首项 a、公差 d，求第 n 项。（变式训练：换一组输入，解法不变。）",
    "goal": "一行 a、d、n。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "4 5 7",
        "expected": "34"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "3 1 6",
        "expected": "8"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "12 2 9",
        "expected": "28"
      }
    ],
    "sampleStdin": "4 5 7",
    "sampleStdout": "34",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：等差数列第 n 项 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数列",
      "等差数列第 n 项",
      "变式"
    ],
    "input": "一行 a、d、n。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j161",
    "level": "basic",
    "no": 461,
    "title": "分钟转小时分钟 · 变式 2",
    "subtitle": "把分钟数转换成“小时和分钟”的形",
    "brief": "把分钟数转换成“小时和分钟”的形式。（变式训练：换一组输入，解法不变。）",
    "goal": "一个非负整数，表示分钟数。；形如 1小时30分钟。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "92",
        "expected": "1小时32分钟"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "61",
        "expected": "1小时1分钟"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "3663",
        "expected": "61小时3分钟"
      }
    ],
    "sampleStdin": "92",
    "sampleStdout": "1小时32分钟",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：分钟转小时分钟 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "时间",
      "分钟转小时分钟",
      "变式"
    ],
    "input": "一个非负整数，表示分钟数。",
    "output": "形如 1小时30分钟。",
    "docs": []
  },
  {
    "id": "z144-j162",
    "level": "basic",
    "no": 462,
    "title": "判断字符类型 · 变式 3",
    "subtitle": "判断一个字符是大写字母、小写字母",
    "brief": "判断一个字符是大写字母、小写字母、数字还是其他。（变式训练：换一组输入，解法不变。）",
    "goal": "一个字符。；大写字母/小写字母/数字/其他。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "Q",
        "expected": "大写字母"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Q",
        "expected": "大写字母"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "9",
        "expected": "数字"
      }
    ],
    "sampleStdin": "Q",
    "sampleStdout": "大写字母",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断字符类型 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符",
      "判断字符类型",
      "变式"
    ],
    "input": "一个字符。",
    "output": "大写字母/小写字母/数字/其他。",
    "docs": []
  },
  {
    "id": "z144-j163",
    "level": "challenge",
    "no": 463,
    "title": "三个数最大公约数 · 变式 2",
    "subtitle": "求三个正整数的最大公约数。",
    "brief": "求三个正整数的最大公约数。（变式训练：换一组输入，解法不变。）",
    "goal": "一行三个正整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "14 20 26",
        "expected": "2"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "9 7 5",
        "expected": "1"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "102 77 52",
        "expected": "1"
      }
    ],
    "sampleStdin": "14 20 26",
    "sampleStdout": "2",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：三个数最大公约数 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 230,
    "concepts": [
      "数论",
      "三个数最大公约数",
      "变式"
    ],
    "input": "一行三个正整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j164",
    "level": "basic",
    "no": 464,
    "title": "数组平均值 · 变式 2",
    "subtitle": "求数组所有元素的整数平均值，向下",
    "brief": "求数组所有元素的整数平均值，向下取整。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n3 4 5 6 7",
        "expected": "5"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n-1 2 6 1 10 4",
        "expected": "3"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n9",
        "expected": "9"
      }
    ],
    "sampleStdin": "5\n3 4 5 6 7",
    "sampleStdout": "5",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组平均值 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组平均值",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j165",
    "level": "basic",
    "no": 465,
    "title": "大写字母个数 · 变式 2",
    "subtitle": "统计字符串中大写字母的个数。",
    "brief": "统计字符串中大写字母的个数。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "0"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "1"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "0"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "0",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：大写字母个数 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "大写字母个数",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j166",
    "level": "basic",
    "no": 466,
    "title": "判断正数 · 变式 2",
    "subtitle": "判断整数是否大于 0。",
    "brief": "判断整数是否大于 0。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "-10",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "2",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "102",
        "expected": "YES"
      }
    ],
    "sampleStdin": "-10",
    "sampleStdout": "NO",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断正数 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "整数",
      "判断正数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j167",
    "level": "intermediate",
    "no": 467,
    "title": "三进制转十进制 · 变式 2",
    "subtitle": "把三进制字符串转换成十进制整数。",
    "brief": "把三进制字符串转换成十进制整数。（变式训练：换一组输入，解法不变。）",
    "goal": "一个三进制字符串。；一个十进制整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "121",
        "expected": "16"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "211",
        "expected": "22"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1001",
        "expected": "28"
      }
    ],
    "sampleStdin": "121",
    "sampleStdout": "16",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：三进制转十进制 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "进制",
      "三进制转十进制",
      "变式"
    ],
    "input": "一个三进制字符串。",
    "output": "一个十进制整数。",
    "docs": []
  },
  {
    "id": "z144-j168",
    "level": "intermediate",
    "no": 468,
    "title": "矩阵最大值 · 变式 2",
    "subtitle": "求矩阵中的最大元素。",
    "brief": "求矩阵中的最大元素。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，接下来 n 行每行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3\n3 4 5\n6 7 8\n9 10 11",
        "expected": "11"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "2\n1 4\n5 6",
        "expected": "6"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n7",
        "expected": "7"
      }
    ],
    "sampleStdin": "3\n3 4 5\n6 7 8\n9 10 11",
    "sampleStdout": "11",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：矩阵最大值 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "矩阵",
      "矩阵最大值",
      "变式"
    ],
    "input": "第一行 n，接下来 n 行每行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j169",
    "level": "intermediate",
    "no": 469,
    "title": "等比数列第 n 项 · 变式 2",
    "subtitle": "已知首项 a、公比 r，求第 n",
    "brief": "已知首项 a、公比 r，求第 n 项。（变式训练：换一组输入，解法不变。）",
    "goal": "一行 a、r、n。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "4 5 6",
        "expected": "12500"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "3 4 12",
        "expected": "12582912"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "7 3 5",
        "expected": "567"
      }
    ],
    "sampleStdin": "4 5 6",
    "sampleStdout": "12500",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：等比数列第 n 项 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数列",
      "等比数列第 n 项",
      "变式"
    ],
    "input": "一行 a、r、n。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j170",
    "level": "intermediate",
    "no": 470,
    "title": "星期几 · 变式 2",
    "subtitle": "输出指定日期是星期几，用 1 到",
    "brief": "输出指定日期是星期几，用 1 到 7 表示周一到周日。（变式训练：换一组输入，解法不变。）",
    "goal": "一行年、月、日。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "2024 3 2",
        "expected": "6"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "1900 3 3",
        "expected": "6"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "2001 1 2",
        "expected": "2"
      }
    ],
    "sampleStdin": "2024 3 2",
    "sampleStdout": "6",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：星期几 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "日期",
      "星期几",
      "变式"
    ],
    "input": "一行年、月、日。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j171",
    "level": "intermediate",
    "no": 471,
    "title": "两个时间相差分钟 · 变式 2",
    "subtitle": "求同一天内从第一个时间到第二个时",
    "brief": "求同一天内从第一个时间到第二个时间经过的分钟数。（变式训练：换一组输入，解法不变。）",
    "goal": "两行时间，格式 HH:MM。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "09:32\n11:17",
        "expected": "105"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "23:52\n00:22",
        "expected": "30"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "00:02\n00:02",
        "expected": "0"
      }
    ],
    "sampleStdin": "09:32\n11:17",
    "sampleStdout": "105",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：两个时间相差分钟 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "时间",
      "两个时间相差分钟",
      "变式"
    ],
    "input": "两行时间，格式 HH:MM。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j172",
    "level": "basic",
    "no": 472,
    "title": "数组最大值 · 变式 2",
    "subtitle": "找出数组中最大的元素。",
    "brief": "找出数组中最大的元素。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n3 4 5 6 7",
        "expected": "7"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n-1 2 6 1 10 4",
        "expected": "10"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n9",
        "expected": "9"
      }
    ],
    "sampleStdin": "5\n3 4 5 6 7",
    "sampleStdout": "7",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组最大值 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组最大值",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j173",
    "level": "basic",
    "no": 473,
    "title": "小写字母个数 · 变式 2",
    "subtitle": "统计字符串中小写字母的个数。",
    "brief": "统计字符串中小写字母的个数。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "11"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "4"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "4"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "11",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：小写字母个数 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "小写字母个数",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j174",
    "level": "intermediate",
    "no": 474,
    "title": "判断质数 · 变式 3",
    "subtitle": "判断整数是否为质数。",
    "brief": "判断整数是否为质数。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "15",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "10",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "103",
        "expected": "YES"
      }
    ],
    "sampleStdin": "15",
    "sampleStdout": "NO",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断质数 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "判断质数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j175",
    "level": "intermediate",
    "no": 475,
    "title": "十进制转五进制 · 变式 2",
    "subtitle": "把十进制非负整数转换成五进制字符",
    "brief": "把十进制非负整数转换成五进制字符串。（变式训练：换一组输入，解法不变。）",
    "goal": "一个非负整数 n。；一个五进制字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "14",
        "expected": "24"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "9",
        "expected": "14"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "102",
        "expected": "402"
      }
    ],
    "sampleStdin": "14",
    "sampleStdout": "24",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：十进制转五进制 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "进制",
      "十进制转五进制",
      "变式"
    ],
    "input": "一个非负整数 n。",
    "output": "一个五进制字符串。",
    "docs": []
  },
  {
    "id": "z144-j176",
    "level": "intermediate",
    "no": 476,
    "title": "矩阵最小值 · 变式 2",
    "subtitle": "求矩阵中的最小元素。",
    "brief": "求矩阵中的最小元素。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，接下来 n 行每行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3\n3 4 5\n6 7 8\n9 10 11",
        "expected": "3"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "2\n1 4\n5 6",
        "expected": "1"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n7",
        "expected": "7"
      }
    ],
    "sampleStdin": "3\n3 4 5\n6 7 8\n9 10 11",
    "sampleStdout": "3",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：矩阵最小值 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "矩阵",
      "矩阵最小值",
      "变式"
    ],
    "input": "第一行 n，接下来 n 行每行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j177",
    "level": "intermediate",
    "no": 477,
    "title": "日期年内第几天 · 变式 2",
    "subtitle": "输出指定日期是这一年的第几天。",
    "brief": "输出指定日期是这一年的第几天。（变式训练：换一组输入，解法不变。）",
    "goal": "一行年、月、日。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "2024 3 2",
        "expected": "62"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "1900 3 3",
        "expected": "62"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "2001 1 2",
        "expected": "2"
      }
    ],
    "sampleStdin": "2024 3 2",
    "sampleStdout": "62",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：日期年内第几天 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "日期",
      "日期年内第几天",
      "变式"
    ],
    "input": "一行年、月、日。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j178",
    "level": "intermediate",
    "no": 478,
    "title": "时间加分钟 · 变式 2",
    "subtitle": "给一个 HH:MM 时间加上若干",
    "brief": "给一个 HH:MM 时间加上若干分钟，输出新时间。（变式训练：换一组输入，解法不变。）",
    "goal": "一行时间 HH:MM 和分钟数。；HH:MM 格式的新时间。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "09:32 47",
        "expected": "10:19"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "23:52 22",
        "expected": "00:14"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "00:02 2",
        "expected": "00:04"
      }
    ],
    "sampleStdin": "09:32 47",
    "sampleStdout": "10:19",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：时间加分钟 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "时间",
      "时间加分钟",
      "变式"
    ],
    "input": "一行时间 HH:MM 和分钟数。",
    "output": "HH:MM 格式的新时间。",
    "docs": []
  },
  {
    "id": "z144-j179",
    "level": "basic",
    "no": 479,
    "title": "数组最小值 · 变式 2",
    "subtitle": "找出数组中最小的元素。",
    "brief": "找出数组中最小的元素。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n3 4 5 6 7",
        "expected": "3"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n-1 2 6 1 10 4",
        "expected": "-1"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n9",
        "expected": "9"
      }
    ],
    "sampleStdin": "5\n3 4 5 6 7",
    "sampleStdout": "3",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组最小值 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组最小值",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j180",
    "level": "basic",
    "no": 480,
    "title": "数字字符个数 · 变式 2",
    "subtitle": "统计字符串中数字字符的个数。",
    "brief": "统计字符串中数字字符的个数。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "0"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "4"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "0"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "0",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数字字符个数 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "数字字符个数",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j181",
    "level": "intermediate",
    "no": 481,
    "title": "判断合数 · 变式 3",
    "subtitle": "判断整数是否为合数。",
    "brief": "判断整数是否为合数。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "15",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "10",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "103",
        "expected": "NO"
      }
    ],
    "sampleStdin": "15",
    "sampleStdout": "YES",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断合数 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "判断合数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j182",
    "level": "intermediate",
    "no": 482,
    "title": "五进制转十进制 · 变式 2",
    "subtitle": "把五进制字符串转换成十进制整数。",
    "brief": "把五进制字符串转换成十进制整数。（变式训练：换一组输入，解法不变。）",
    "goal": "一个五进制字符串。；一个十进制整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "131",
        "expected": "41"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "241",
        "expected": "71"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1001",
        "expected": "126"
      }
    ],
    "sampleStdin": "131",
    "sampleStdout": "41",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：五进制转十进制 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "进制",
      "五进制转十进制",
      "变式"
    ],
    "input": "一个五进制字符串。",
    "output": "一个十进制整数。",
    "docs": []
  },
  {
    "id": "z144-j183",
    "level": "intermediate",
    "no": 483,
    "title": "矩阵正数个数 · 变式 2",
    "subtitle": "统计矩阵中大于 0 的元素个数。",
    "brief": "统计矩阵中大于 0 的元素个数。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，接下来 n 行每行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3\n3 4 5\n6 7 8\n9 10 11",
        "expected": "9"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "2\n1 4\n5 6",
        "expected": "4"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n7",
        "expected": "1"
      }
    ],
    "sampleStdin": "3\n3 4 5\n6 7 8\n9 10 11",
    "sampleStdout": "9",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：矩阵正数个数 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "矩阵",
      "矩阵正数个数",
      "变式"
    ],
    "input": "第一行 n，接下来 n 行每行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j184",
    "level": "basic",
    "no": 484,
    "title": "季节判断 · 变式 2",
    "subtitle": "按月份输出季节：3-5 春，6-",
    "brief": "按月份输出季节：3-5 春，6-8 夏，9-11 秋，其余冬。（变式训练：换一组输入，解法不变。）",
    "goal": "一个月份。；春、夏、秋、冬之一。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5",
        "expected": "春"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "8",
        "expected": "夏"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "2",
        "expected": "冬"
      }
    ],
    "sampleStdin": "5",
    "sampleStdout": "春",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：季节判断 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "日期",
      "季节判断",
      "变式"
    ],
    "input": "一个月份。",
    "output": "春、夏、秋、冬之一。",
    "docs": []
  },
  {
    "id": "z144-j185",
    "level": "intermediate",
    "no": 485,
    "title": "三角形类型 · 变式 2",
    "subtitle": "判断三边构成的三角形类型：等边、",
    "brief": "判断三边构成的三角形类型：等边、等腰、普通或不是。（变式训练：换一组输入，解法不变。）",
    "goal": "一行三个正整数。；等边/等腰/普通/不是。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5 6 7",
        "expected": "普通"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "7 7 7",
        "expected": "等边"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "3 4 5",
        "expected": "普通"
      }
    ],
    "sampleStdin": "5 6 7",
    "sampleStdout": "普通",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：三角形类型 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "逻辑",
      "三角形类型",
      "变式"
    ],
    "input": "一行三个正整数。",
    "output": "等边/等腰/普通/不是。",
    "docs": []
  },
  {
    "id": "z144-j186",
    "level": "basic",
    "no": 486,
    "title": "数组正数个数 · 变式 2",
    "subtitle": "统计数组中大于 0 的元素个数。",
    "brief": "统计数组中大于 0 的元素个数。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n3 4 5 6 7",
        "expected": "5"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n-1 2 6 1 10 4",
        "expected": "5"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n9",
        "expected": "1"
      }
    ],
    "sampleStdin": "5\n3 4 5 6 7",
    "sampleStdout": "5",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组正数个数 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组正数个数",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j187",
    "level": "basic",
    "no": 487,
    "title": "空格个数 · 变式 2",
    "subtitle": "统计字符串中空格字符的个数。",
    "brief": "统计字符串中空格字符的个数。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "1"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "1"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "2"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "1",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：空格个数 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "空格个数",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j188",
    "level": "intermediate",
    "no": 488,
    "title": "判断完全平方数 · 变式 4",
    "subtitle": "判断整数是否为完全平方数。",
    "brief": "判断整数是否为完全平方数。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "16",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "11",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "104",
        "expected": "NO"
      }
    ],
    "sampleStdin": "16",
    "sampleStdout": "YES",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断完全平方数 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "判断完全平方数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j189",
    "level": "intermediate",
    "no": 489,
    "title": "十进制转七进制 · 变式 2",
    "subtitle": "把十进制非负整数转换成七进制字符",
    "brief": "把十进制非负整数转换成七进制字符串。（变式训练：换一组输入，解法不变。）",
    "goal": "一个非负整数 n。；一个七进制字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "14",
        "expected": "20"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "9",
        "expected": "12"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "102",
        "expected": "204"
      }
    ],
    "sampleStdin": "14",
    "sampleStdout": "20",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：十进制转七进制 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "进制",
      "十进制转七进制",
      "变式"
    ],
    "input": "一个非负整数 n。",
    "output": "一个七进制字符串。",
    "docs": []
  },
  {
    "id": "z144-j190",
    "level": "intermediate",
    "no": 490,
    "title": "矩阵行和 · 变式 2",
    "subtitle": "分别求矩阵每一行的元素之和。",
    "brief": "分别求矩阵每一行的元素之和。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n、m，接下来 n 行每行 m 个整数。；一行 n 个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "2 3\n3 4 5\n6 7 8",
        "expected": "12 21"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "3 2\n1 4\n5 6\n7 8",
        "expected": "5 11 15"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1 1\n9",
        "expected": "9"
      }
    ],
    "sampleStdin": "2 3\n3 4 5\n6 7 8",
    "sampleStdout": "12 21",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：矩阵行和 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "矩阵",
      "矩阵行和",
      "变式"
    ],
    "input": "第一行 n、m，接下来 n 行每行 m 个整数。",
    "output": "一行 n 个整数。",
    "docs": []
  },
  {
    "id": "z144-j191",
    "level": "intermediate",
    "no": 491,
    "title": "判断日期先后 · 变式 2",
    "subtitle": "比较两个日期，输出较早、较晚或相",
    "brief": "比较两个日期，输出较早、较晚或相同。（变式训练：换一组输入，解法不变。）",
    "goal": "两行日期，格式 YYYY MM DD。；早/晚/相同。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "2024 1 3\n2024 1 4",
        "expected": "早"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "2024 5 3\n2024 5 3",
        "expected": "相同"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "2024 1 2\n2024 1 3",
        "expected": "早"
      }
    ],
    "sampleStdin": "2024 1 3\n2024 1 4",
    "sampleStdout": "早",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断日期先后 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "日期",
      "判断日期先后",
      "变式"
    ],
    "input": "两行日期，格式 YYYY MM DD。",
    "output": "早/晚/相同。",
    "docs": []
  },
  {
    "id": "z144-j192",
    "level": "basic",
    "no": 492,
    "title": "判断点象限 · 变式 2",
    "subtitle": "判断坐标点在第几象限；在坐标轴上",
    "brief": "判断坐标点在第几象限；在坐标轴上输出 0。（变式训练：换一组输入，解法不变。）",
    "goal": "一行 x、y。；1、2、3、4 或 0。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3 3",
        "expected": "1"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "1 4",
        "expected": "1"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "2 -1",
        "expected": "4"
      }
    ],
    "sampleStdin": "3 3",
    "sampleStdout": "1",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断点象限 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "逻辑",
      "判断点象限",
      "变式"
    ],
    "input": "一行 x、y。",
    "output": "1、2、3、4 或 0。",
    "docs": []
  },
  {
    "id": "z144-j193",
    "level": "basic",
    "no": 493,
    "title": "数组负数个数 · 变式 2",
    "subtitle": "统计数组中小于 0 的元素个数。",
    "brief": "统计数组中小于 0 的元素个数。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n3 4 5 6 7",
        "expected": "0"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n-1 2 6 1 10 4",
        "expected": "1"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n9",
        "expected": "0"
      }
    ],
    "sampleStdin": "5\n3 4 5 6 7",
    "sampleStdout": "0",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组负数个数 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组负数个数",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j194",
    "level": "basic",
    "no": 494,
    "title": "单词个数 · 变式 2",
    "subtitle": "统计字符串中由空格分隔的单词个数",
    "brief": "统计字符串中由空格分隔的单词个数。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "2"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "2"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "3"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "2",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：单词个数 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "单词个数",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j195",
    "level": "intermediate",
    "no": 495,
    "title": "七进制转十进制 · 变式 2",
    "subtitle": "把七进制字符串转换成十进制整数。",
    "brief": "把七进制字符串转换成十进制整数。（变式训练：换一组输入，解法不变。）",
    "goal": "一个七进制字符串。；一个十进制整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "151",
        "expected": "85"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "261",
        "expected": "141"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1001",
        "expected": "344"
      }
    ],
    "sampleStdin": "151",
    "sampleStdout": "85",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：七进制转十进制 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "进制",
      "七进制转十进制",
      "变式"
    ],
    "input": "一个七进制字符串。",
    "output": "一个十进制整数。",
    "docs": []
  },
  {
    "id": "z144-j196",
    "level": "intermediate",
    "no": 496,
    "title": "矩阵行最大值 · 变式 2",
    "subtitle": "分别求矩阵每一行的最大值。",
    "brief": "分别求矩阵每一行的最大值。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n、m，接下来 n 行每行 m 个整数。；一行 n 个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "2 3\n3 4 5\n6 7 8",
        "expected": "5 8"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "3 2\n1 4\n5 6\n7 8",
        "expected": "4 6 8"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1 1\n9",
        "expected": "9"
      }
    ],
    "sampleStdin": "2 3\n3 4 5\n6 7 8",
    "sampleStdout": "5 8",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：矩阵行最大值 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "矩阵",
      "矩阵行最大值",
      "变式"
    ],
    "input": "第一行 n、m，接下来 n 行每行 m 个整数。",
    "output": "一行 n 个整数。",
    "docs": []
  },
  {
    "id": "z144-j197",
    "level": "basic",
    "no": 497,
    "title": "数组零的个数 · 变式 3",
    "subtitle": "统计数组中等于 0 的元素个数。",
    "brief": "统计数组中等于 0 的元素个数。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n4 5 6 7 8",
        "expected": "0"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n0 3 7 2 11 5",
        "expected": "1"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n10",
        "expected": "0"
      }
    ],
    "sampleStdin": "5\n4 5 6 7 8",
    "sampleStdout": "0",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组零的个数 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组零的个数",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j198",
    "level": "basic",
    "no": 498,
    "title": "最短单词长度 · 变式 2",
    "subtitle": "输出字符串中最短单词的字符数。",
    "brief": "输出字符串中最短单词的字符数。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "5"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "4"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "1"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "5",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：最短单词长度 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "最短单词长度",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j199",
    "level": "challenge",
    "no": 499,
    "title": "判断阿姆斯特朗数 · 变式 2",
    "subtitle": "判断整数是否等于各位数字的位数次",
    "brief": "判断整数是否等于各位数字的位数次方和。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "14",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "9",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "102",
        "expected": "NO"
      }
    ],
    "sampleStdin": "14",
    "sampleStdout": "NO",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断阿姆斯特朗数 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 230,
    "concepts": [
      "整数",
      "判断阿姆斯特朗数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j200",
    "level": "intermediate",
    "no": 500,
    "title": "二进制转八进制 · 变式 2",
    "subtitle": "把二进制字符串转换成八进制字符串",
    "brief": "把二进制字符串转换成八进制字符串。（变式训练：换一组输入，解法不变。）",
    "goal": "一个二进制字符串。；一个八进制字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "10101",
        "expected": "25"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "11111",
        "expected": "37"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1000001",
        "expected": "101"
      }
    ],
    "sampleStdin": "10101",
    "sampleStdout": "25",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：二进制转八进制 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "进制",
      "二进制转八进制",
      "变式"
    ],
    "input": "一个二进制字符串。",
    "output": "一个八进制字符串。",
    "docs": []
  },
  {
    "id": "z144-j201",
    "level": "intermediate",
    "no": 501,
    "title": "矩阵列最大值 · 变式 2",
    "subtitle": "分别求矩阵每一列的最大值。",
    "brief": "分别求矩阵每一列的最大值。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n、m，接下来 n 行每行 m 个整数。；一行 m 个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "2 3\n3 4 5\n6 7 8",
        "expected": "6 7 8"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "3 2\n1 4\n5 6\n7 8",
        "expected": "7 8"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1 1\n9",
        "expected": "9"
      }
    ],
    "sampleStdin": "2 3\n3 4 5\n6 7 8",
    "sampleStdout": "6 7 8",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：矩阵列最大值 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "矩阵",
      "矩阵列最大值",
      "变式"
    ],
    "input": "第一行 n、m，接下来 n 行每行 m 个整数。",
    "output": "一行 m 个整数。",
    "docs": []
  },
  {
    "id": "z144-j202",
    "level": "basic",
    "no": 502,
    "title": "判断整数区间 · 变式 2",
    "subtitle": "判断整数 n 是否在闭区间 [l",
    "brief": "判断整数 n 是否在闭区间 [l,r] 内。（变式训练：换一组输入，解法不变。）",
    "goal": "一行 n、l、r。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "7 3 12",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "2 -3 7",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "13 3 12",
        "expected": "NO"
      }
    ],
    "sampleStdin": "7 3 12",
    "sampleStdout": "YES",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断整数区间 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "逻辑",
      "判断整数区间",
      "变式"
    ],
    "input": "一行 n、l、r。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j203",
    "level": "basic",
    "no": 503,
    "title": "数组偶数个数 · 变式 2",
    "subtitle": "统计数组中偶数的个数。",
    "brief": "统计数组中偶数的个数。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n3 4 5 6 7",
        "expected": "2"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n-1 2 6 1 10 4",
        "expected": "4"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n9",
        "expected": "0"
      }
    ],
    "sampleStdin": "5\n3 4 5 6 7",
    "sampleStdout": "2",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组偶数个数 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组偶数个数",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j204",
    "level": "basic",
    "no": 504,
    "title": "指定字符出现次数 · 变式 2",
    "subtitle": "统计字符串中指定字符出现的次数。",
    "brief": "统计字符串中指定字符出现的次数。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行字符串，第二行一个字符。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "helloz\nl",
        "expected": "2"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "bananaz\na",
        "expected": "3"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "abcz\nz",
        "expected": "1"
      }
    ],
    "sampleStdin": "helloz\nl",
    "sampleStdout": "2",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：指定字符出现次数 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "计数",
      "变式"
    ],
    "input": "第一行字符串，第二行一个字符。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j205",
    "level": "intermediate",
    "no": 505,
    "title": "判断降序数 · 变式 2",
    "subtitle": "判断整数的各位数字是否从左到右不",
    "brief": "判断整数的各位数字是否从左到右不递增。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "14",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "9",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "102",
        "expected": "NO"
      }
    ],
    "sampleStdin": "14",
    "sampleStdout": "NO",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断降序数 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "判断降序数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j206",
    "level": "intermediate",
    "no": 506,
    "title": "八进制转二进制 · 变式 2",
    "subtitle": "把八进制字符串转换成二进制字符串",
    "brief": "把八进制字符串转换成二进制字符串。（变式训练：换一组输入，解法不变。）",
    "goal": "一个八进制字符串。；一个二进制字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "121",
        "expected": "1010001"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "171",
        "expected": "1111001"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "401",
        "expected": "100000001"
      }
    ],
    "sampleStdin": "121",
    "sampleStdout": "1010001",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：八进制转二进制 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "进制",
      "八进制转二进制",
      "变式"
    ],
    "input": "一个八进制字符串。",
    "output": "一个二进制字符串。",
    "docs": []
  },
  {
    "id": "z144-j207",
    "level": "intermediate",
    "no": 507,
    "title": "矩阵副对角线和 · 变式 2",
    "subtitle": "求矩阵副对角线（右上到左下）元素",
    "brief": "求矩阵副对角线（右上到左下）元素之和。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，接下来 n 行每行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3\n3 4 5\n6 7 8\n9 10 11",
        "expected": "21"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "2\n1 4\n5 6",
        "expected": "9"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n7",
        "expected": "7"
      }
    ],
    "sampleStdin": "3\n3 4 5\n6 7 8\n9 10 11",
    "sampleStdout": "21",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：矩阵副对角线和 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "矩阵",
      "矩阵副对角线和",
      "变式"
    ],
    "input": "第一行 n，接下来 n 行每行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j208",
    "level": "basic",
    "no": 508,
    "title": "数组奇数个数 · 变式 2",
    "subtitle": "统计数组中奇数的个数。",
    "brief": "统计数组中奇数的个数。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n3 4 5 6 7",
        "expected": "3"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n-1 2 6 1 10 4",
        "expected": "2"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n9",
        "expected": "1"
      }
    ],
    "sampleStdin": "5\n3 4 5 6 7",
    "sampleStdout": "3",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组奇数个数 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组奇数个数",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j209",
    "level": "intermediate",
    "no": 509,
    "title": "第一个不重复字符 · 变式 2",
    "subtitle": "输出字符串中第一个只出现一次的字",
    "brief": "输出字符串中第一个只出现一次的字符；没有则输出 -1。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；一个字符或 -1。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "h"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "J"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "a"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "h",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：第一个不重复字符 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "字符串",
      "第一个不重复字符",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "一个字符或 -1。",
    "docs": []
  },
  {
    "id": "z144-j210",
    "level": "intermediate",
    "no": 510,
    "title": "判断升序数 · 变式 2",
    "subtitle": "判断整数的各位数字是否从左到右不",
    "brief": "判断整数的各位数字是否从左到右不递减。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "14",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "9",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "102",
        "expected": "NO"
      }
    ],
    "sampleStdin": "14",
    "sampleStdout": "YES",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断升序数 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "判断升序数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j211",
    "level": "intermediate",
    "no": 511,
    "title": "十六进制转二进制 · 变式 2",
    "subtitle": "把十六进制字符串转换成二进制字符",
    "brief": "把十六进制字符串转换成二进制字符串。（变式训练：换一组输入，解法不变。）",
    "goal": "一个十六进制字符串。；一个二进制字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "1A1",
        "expected": "110100001"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "FF1",
        "expected": "111111110001"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "101",
        "expected": "100000001"
      }
    ],
    "sampleStdin": "1A1",
    "sampleStdout": "110100001",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：十六进制转二进制 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "进制",
      "十六进制转二进制",
      "变式"
    ],
    "input": "一个十六进制字符串。",
    "output": "一个二进制字符串。",
    "docs": []
  },
  {
    "id": "z144-j212",
    "level": "intermediate",
    "no": 512,
    "title": "矩阵四个角和 · 变式 2",
    "subtitle": "求矩阵左上、右上、左下、右下四个",
    "brief": "求矩阵左上、右上、左下、右下四个角元素之和。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，接下来 n 行每行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3\n3 4 5\n6 7 8\n9 10 11",
        "expected": "28"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "2\n1 4\n5 6",
        "expected": "16"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n7",
        "expected": "7"
      }
    ],
    "sampleStdin": "3\n3 4 5\n6 7 8\n9 10 11",
    "sampleStdout": "28",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：矩阵四个角和 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "矩阵",
      "矩阵四个角和",
      "变式"
    ],
    "input": "第一行 n，接下来 n 行每行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j213",
    "level": "intermediate",
    "no": 513,
    "title": "数组元素乘积 · 变式 2",
    "subtitle": "求数组中所有元素的乘积。",
    "brief": "求数组中所有元素的乘积。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n3 4 5 6 7",
        "expected": "2520"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n-1 2 6 1 10 4",
        "expected": "-480"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n9",
        "expected": "9"
      }
    ],
    "sampleStdin": "5\n3 4 5 6 7",
    "sampleStdout": "2520",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组元素乘积 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数组",
      "数组元素乘积",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j214",
    "level": "basic",
    "no": 514,
    "title": "最后一个单词 · 变式 2",
    "subtitle": "输出字符串中最后一个单词。",
    "brief": "输出字符串中最后一个单词。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；一个单词。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "worldz"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "2026z"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "cz"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "worldz",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：最后一个单词 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "最后一个单词",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "一个单词。",
    "docs": []
  },
  {
    "id": "z144-j215",
    "level": "intermediate",
    "no": 515,
    "title": "判断哈沙德数 · 变式 2",
    "subtitle": "判断整数能否被它的数位和整除。",
    "brief": "判断整数能否被它的数位和整除。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "14",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "13",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "102",
        "expected": "YES"
      }
    ],
    "sampleStdin": "14",
    "sampleStdout": "NO",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断哈沙德数 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "判断哈沙德数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j216",
    "level": "intermediate",
    "no": 516,
    "title": "二进制转十六进制 · 变式 2",
    "subtitle": "把二进制字符串转换成十六进制字符",
    "brief": "把二进制字符串转换成十六进制字符串。（变式训练：换一组输入，解法不变。）",
    "goal": "一个二进制字符串。；一个大写十六进制字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "10101",
        "expected": "15"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "11111",
        "expected": "1F"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1000001",
        "expected": "41"
      }
    ],
    "sampleStdin": "10101",
    "sampleStdout": "15",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：二进制转十六进制 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "进制",
      "二进制转十六进制",
      "变式"
    ],
    "input": "一个二进制字符串。",
    "output": "一个大写十六进制字符串。",
    "docs": []
  },
  {
    "id": "z144-j217",
    "level": "challenge",
    "no": 517,
    "title": "矩阵是否对称 · 变式 2",
    "subtitle": "判断矩阵是否关于主对角线对称。",
    "brief": "判断矩阵是否关于主对角线对称。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，接下来 n 行每行 n 个整数。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3\n3 4 5\n6 7 8\n9 10 11",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "2\n1 4\n5 6",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n7",
        "expected": "YES"
      }
    ],
    "sampleStdin": "3\n3 4 5\n6 7 8\n9 10 11",
    "sampleStdout": "NO",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：矩阵是否对称 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 230,
    "concepts": [
      "矩阵",
      "矩阵是否对称",
      "变式"
    ],
    "input": "第一行 n，接下来 n 行每行 n 个整数。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j218",
    "level": "basic",
    "no": 518,
    "title": "数组平方和 · 变式 2",
    "subtitle": "求数组中每个元素平方后的总和。",
    "brief": "求数组中每个元素平方后的总和。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n3 4 5 6 7",
        "expected": "135"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n-1 2 6 1 10 4",
        "expected": "158"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n9",
        "expected": "81"
      }
    ],
    "sampleStdin": "5\n3 4 5 6 7",
    "sampleStdout": "135",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组平方和 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组平方和",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j219",
    "level": "basic",
    "no": 519,
    "title": "首字母缩写 · 变式 2",
    "subtitle": "把每个单词的首字母转成大写并拼接",
    "brief": "把每个单词的首字母转成大写并拼接输出。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；一个大写缩写。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "HW"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "J2"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "ABC"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "HW",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：首字母缩写 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "首字母缩写",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "一个大写缩写。",
    "docs": []
  },
  {
    "id": "z144-j220",
    "level": "challenge",
    "no": 520,
    "title": "判断快乐数 · 变式 3",
    "subtitle": "反复把数字换成各位平方和，判断最",
    "brief": "反复把数字换成各位平方和，判断最终能否到 1。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "15",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "10",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "103",
        "expected": "YES"
      }
    ],
    "sampleStdin": "15",
    "sampleStdout": "NO",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断快乐数 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 230,
    "concepts": [
      "整数",
      "判断快乐数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j221",
    "level": "basic",
    "no": 521,
    "title": "数组绝对值和 · 变式 2",
    "subtitle": "求数组中每个元素绝对值的总和。",
    "brief": "求数组中每个元素绝对值的总和。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n3 4 5 6 7",
        "expected": "25"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n-1 2 6 1 10 4",
        "expected": "24"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n9",
        "expected": "9"
      }
    ],
    "sampleStdin": "5\n3 4 5 6 7",
    "sampleStdout": "25",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组绝对值和 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组绝对值和",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j222",
    "level": "intermediate",
    "no": 522,
    "title": "判断 2 的幂 · 变式 3",
    "subtitle": "判断整数是否为 2 的正整数次幂",
    "brief": "判断整数是否为 2 的正整数次幂。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "11",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "13",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "4",
        "expected": "YES"
      }
    ],
    "sampleStdin": "11",
    "sampleStdout": "NO",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断 2 的幂 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "判断 2 的幂",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j223",
    "level": "intermediate",
    "no": 523,
    "title": "矩阵每行反转 · 变式 2",
    "subtitle": "把矩阵每一行左右反转后输出。",
    "brief": "把矩阵每一行左右反转后输出。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，接下来 n 行每行 n 个整数。；n 行，每行 m 个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3\n3 4 5\n6 7 8\n9 10 11",
        "expected": "5 4 3\n8 7 6\n11 10 9"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "2\n1 4\n5 6",
        "expected": "4 1\n6 5"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n7",
        "expected": "7"
      }
    ],
    "sampleStdin": "3\n3 4 5\n6 7 8\n9 10 11",
    "sampleStdout": "5 4 3\n8 7 6\n11 10 9",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：矩阵每行反转 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "矩阵",
      "矩阵每行反转",
      "变式"
    ],
    "input": "第一行 n，接下来 n 行每行 n 个整数。",
    "output": "n 行，每行 m 个整数。",
    "docs": []
  },
  {
    "id": "z144-j224",
    "level": "basic",
    "no": 524,
    "title": "数组极差 · 变式 2",
    "subtitle": "求数组最大值与最小值的差。",
    "brief": "求数组最大值与最小值的差。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n3 4 5 6 7",
        "expected": "4"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n-1 2 6 1 10 4",
        "expected": "11"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n9",
        "expected": "0"
      }
    ],
    "sampleStdin": "5\n3 4 5 6 7",
    "sampleStdout": "4",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组极差 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组极差",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j225",
    "level": "basic",
    "no": 525,
    "title": "判断 3 的倍数 · 变式 3",
    "subtitle": "判断整数是否为 3 的倍数。",
    "brief": "判断整数是否为 3 的倍数。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "15",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "10",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "103",
        "expected": "NO"
      }
    ],
    "sampleStdin": "15",
    "sampleStdout": "YES",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断 3 的倍数 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "整数",
      "判断 3 的倍数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j226",
    "level": "intermediate",
    "no": 526,
    "title": "矩阵主对角线最大值 · 变式 2",
    "subtitle": "求矩阵主对角线上的最大元素。",
    "brief": "求矩阵主对角线上的最大元素。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，接下来 n 行每行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3\n3 4 5\n6 7 8\n9 10 11",
        "expected": "11"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "2\n1 4\n5 6",
        "expected": "6"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n7",
        "expected": "7"
      }
    ],
    "sampleStdin": "3\n3 4 5\n6 7 8\n9 10 11",
    "sampleStdout": "11",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：矩阵主对角线最大值 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "矩阵",
      "矩阵主对角线最大值",
      "变式"
    ],
    "input": "第一行 n，接下来 n 行每行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j227",
    "level": "intermediate",
    "no": 527,
    "title": "数组第二大值 · 变式 2",
    "subtitle": "输出数组中第二大的不同元素。",
    "brief": "输出数组中第二大的不同元素。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n3 4 5 6 7",
        "expected": "6"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n-1 2 6 1 10 4",
        "expected": "6"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n9",
        "expected": "9"
      }
    ],
    "sampleStdin": "5\n3 4 5 6 7",
    "sampleStdout": "6",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组第二大值 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数组",
      "数组第二大值",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j228",
    "level": "basic",
    "no": 528,
    "title": "不同字符个数 · 变式 2",
    "subtitle": "统计字符串中不同的非空格字符个数",
    "brief": "统计字符串中不同的非空格字符个数。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "8"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "7"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "4"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "8",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：不同字符个数 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "不同字符个数",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j229",
    "level": "intermediate",
    "no": 529,
    "title": "判断互质 · 变式 2",
    "subtitle": "判断两个整数是否互质。",
    "brief": "判断两个整数是否互质。（变式训练：换一组输入，解法不变。）",
    "goal": "一行两个整数。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "14 20",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "9 7",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "102 77",
        "expected": "YES"
      }
    ],
    "sampleStdin": "14 20",
    "sampleStdout": "NO",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断互质 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数字",
      "判断互质",
      "变式"
    ],
    "input": "一行两个整数。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j230",
    "level": "intermediate",
    "no": 530,
    "title": "矩阵副对角线最大值 · 变式 2",
    "subtitle": "求矩阵副对角线上的最大元素。",
    "brief": "求矩阵副对角线上的最大元素。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，接下来 n 行每行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3\n3 4 5\n6 7 8\n9 10 11",
        "expected": "9"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "2\n1 4\n5 6",
        "expected": "5"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n7",
        "expected": "7"
      }
    ],
    "sampleStdin": "3\n3 4 5\n6 7 8\n9 10 11",
    "sampleStdout": "9",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：矩阵副对角线最大值 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "矩阵",
      "矩阵副对角线最大值",
      "变式"
    ],
    "input": "第一行 n，接下来 n 行每行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j231",
    "level": "intermediate",
    "no": 531,
    "title": "数组第二小值 · 变式 2",
    "subtitle": "输出数组中第二小的不同元素。",
    "brief": "输出数组中第二小的不同元素。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n3 4 5 6 7",
        "expected": "4"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n-1 2 6 1 10 4",
        "expected": "1"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n9",
        "expected": "9"
      }
    ],
    "sampleStdin": "5\n3 4 5 6 7",
    "sampleStdout": "4",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组第二小值 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数组",
      "数组第二小值",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j232",
    "level": "intermediate",
    "no": 532,
    "title": "最高频字符 · 变式 2",
    "subtitle": "输出字符串中出现次数最多的非空格",
    "brief": "输出字符串中出现次数最多的非空格字符；并列取 ASCII 较小者。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；一个字符。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "l"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "2"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "a"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "l",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：最高频字符 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "字符串",
      "最高频字符",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "一个字符。",
    "docs": []
  },
  {
    "id": "z144-j233",
    "level": "challenge",
    "no": 533,
    "title": "判断丰数 · 变式 4",
    "subtitle": "判断整数的真因子之和是否大于它本",
    "brief": "判断整数的真因子之和是否大于它本身。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "16",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "11",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "104",
        "expected": "YES"
      }
    ],
    "sampleStdin": "16",
    "sampleStdout": "NO",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断丰数 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 230,
    "concepts": [
      "整数",
      "判断丰数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j234",
    "level": "intermediate",
    "no": 534,
    "title": "矩阵每列最小值 · 变式 2",
    "subtitle": "分别求矩阵每一列的最小值。",
    "brief": "分别求矩阵每一列的最小值。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n、m，接下来 n 行每行 m 个整数。；一行 m 个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "2 3\n3 4 5\n6 7 8",
        "expected": "3 4 5"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "3 2\n1 4\n5 6\n7 8",
        "expected": "1 4"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1 1\n9",
        "expected": "9"
      }
    ],
    "sampleStdin": "2 3\n3 4 5\n6 7 8",
    "sampleStdout": "3 4 5",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：矩阵每列最小值 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "矩阵",
      "矩阵每列最小值",
      "变式"
    ],
    "input": "第一行 n、m，接下来 n 行每行 m 个整数。",
    "output": "一行 m 个整数。",
    "docs": []
  },
  {
    "id": "z144-j235",
    "level": "intermediate",
    "no": 535,
    "title": "数组频率最高元素 · 变式 2",
    "subtitle": "输出数组中出现次数最多的元素；并",
    "brief": "输出数组中出现次数最多的元素；并列时取较小的值。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n3 4 5 6 7",
        "expected": "3"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n-1 2 6 1 10 4",
        "expected": "-1"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n9",
        "expected": "9"
      }
    ],
    "sampleStdin": "5\n3 4 5 6 7",
    "sampleStdout": "3",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组频率最高元素 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数组",
      "数组频率最高元素",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j236",
    "level": "challenge",
    "no": 536,
    "title": "判断亏数 · 变式 4",
    "subtitle": "判断整数的真因子之和是否小于它本",
    "brief": "判断整数的真因子之和是否小于它本身。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "16",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "11",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "104",
        "expected": "NO"
      }
    ],
    "sampleStdin": "16",
    "sampleStdout": "YES",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断亏数 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 230,
    "concepts": [
      "整数",
      "判断亏数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j237",
    "level": "basic",
    "no": 537,
    "title": "数组指定值出现次数 · 变式 2",
    "subtitle": "统计数组中指定值 x 出现的次数",
    "brief": "统计数组中指定值 x 出现的次数。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n、x，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5 5\n3 4 5 6 7",
        "expected": "1"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6 3\n-1 2 6 1 10 4",
        "expected": "0"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "4 11\n11 10 9 8",
        "expected": "1"
      }
    ],
    "sampleStdin": "5 5\n3 4 5 6 7",
    "sampleStdout": "1",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组指定值出现次数 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "查找",
      "变式"
    ],
    "input": "第一行 n、x，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j238",
    "level": "basic",
    "no": 538,
    "title": "是否全字母 · 变式 2",
    "subtitle": "判断字符串是否只由字母组成。",
    "brief": "判断字符串是否只由字母组成。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "Helloz",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "abcz",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a1z",
        "expected": "NO"
      }
    ],
    "sampleStdin": "Helloz",
    "sampleStdout": "YES",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：是否全字母 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "是否全字母",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j239",
    "level": "intermediate",
    "no": 539,
    "title": "判断三角数 · 变式 3",
    "subtitle": "判断整数能否表示成 1+2+..",
    "brief": "判断整数能否表示成 1+2+...+k。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "13",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "10",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "11",
        "expected": "NO"
      }
    ],
    "sampleStdin": "13",
    "sampleStdout": "NO",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断三角数 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "判断三角数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j240",
    "level": "intermediate",
    "no": 540,
    "title": "数组高于平均值个数 · 变式 2",
    "subtitle": "统计数组中严格大于平均值的元素个",
    "brief": "统计数组中严格大于平均值的元素个数。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n3 4 5 6 7",
        "expected": "2"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n-1 2 6 1 10 4",
        "expected": "3"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n9",
        "expected": "0"
      }
    ],
    "sampleStdin": "5\n3 4 5 6 7",
    "sampleStdout": "2",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组高于平均值个数 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数组",
      "数组高于平均值个数",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j241",
    "level": "basic",
    "no": 541,
    "title": "判断两位数 · 变式 2",
    "subtitle": "判断整数是否为两位数。",
    "brief": "判断整数是否为两位数。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "14",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "9",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "102",
        "expected": "NO"
      }
    ],
    "sampleStdin": "14",
    "sampleStdout": "YES",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断两位数 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "整数",
      "判断两位数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j242",
    "level": "intermediate",
    "no": 542,
    "title": "数组整除元素个数 · 变式 2",
    "subtitle": "统计数组中能被 x 整除的元素个",
    "brief": "统计数组中能被 x 整除的元素个数。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n、x，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5 3\n3 4 5 6 7",
        "expected": "2"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6 4\n-1 2 6 1 10 4",
        "expected": "1"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "4 6\n11 10 9 8",
        "expected": "0"
      }
    ],
    "sampleStdin": "5 3\n3 4 5 6 7",
    "sampleStdout": "2",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组整除元素个数 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数组",
      "查找",
      "变式"
    ],
    "input": "第一行 n、x，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j243",
    "level": "intermediate",
    "no": 543,
    "title": "连续重复最大长度 · 变式 2",
    "subtitle": "输出字符串中同一个字符连续出现的",
    "brief": "输出字符串中同一个字符连续出现的最大长度。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "2"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "1"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "1"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "2",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：连续重复最大长度 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "字符串",
      "连续重复最大长度",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j244",
    "level": "challenge",
    "no": 544,
    "title": "判断丑数 · 变式 2",
    "subtitle": "判断整数的质因数是否只包含 2、",
    "brief": "判断整数的质因数是否只包含 2、3、5。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "14",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "9",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "102",
        "expected": "NO"
      }
    ],
    "sampleStdin": "14",
    "sampleStdout": "NO",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断丑数 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 230,
    "concepts": [
      "整数",
      "判断丑数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j245",
    "level": "intermediate",
    "no": 545,
    "title": "数组首尾配对最大和 · 变式 2",
    "subtitle": "把数组首尾两两配对，输出配对和的",
    "brief": "把数组首尾两两配对，输出配对和的最大值。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n3 4 5 6 7",
        "expected": "10"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n-1 2 6 1 10 4",
        "expected": "12"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n9",
        "expected": "18"
      }
    ],
    "sampleStdin": "5\n3 4 5 6 7",
    "sampleStdout": "10",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组首尾配对最大和 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数组",
      "数组首尾配对最大和",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j246",
    "level": "basic",
    "no": 546,
    "title": "字符串中字母个数 · 变式 2",
    "subtitle": "统计字符串中英文字母的总个数。",
    "brief": "统计字符串中英文字母的总个数。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "11"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "5"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "4"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "11",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：字符串中字母个数 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "字符串中字母个数",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j247",
    "level": "basic",
    "no": 547,
    "title": "数组升序排序 · 变式 2",
    "subtitle": "把数组按从小到大排序后输出。",
    "brief": "把数组按从小到大排序后输出。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一行升序排列的整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n3 4 5 6 7",
        "expected": "3 4 5 6 7"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n-1 2 6 1 10 4",
        "expected": "-1 1 2 4 6 10"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n9",
        "expected": "9"
      }
    ],
    "sampleStdin": "5\n3 4 5 6 7",
    "sampleStdout": "3 4 5 6 7",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组升序排序 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组升序排序",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一行升序排列的整数。",
    "docs": []
  },
  {
    "id": "z144-j248",
    "level": "basic",
    "no": 548,
    "title": "字符串转大写 · 变式 2",
    "subtitle": "把字符串中的字母全部转成大写。",
    "brief": "把字符串中的字母全部转成大写。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；转换后的字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "HELLO WORLDZ"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "JAVA 2026Z"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "A B CZ"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "HELLO WORLDZ",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：字符串转大写 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "字符串转大写",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "转换后的字符串。",
    "docs": []
  },
  {
    "id": "z144-j249",
    "level": "basic",
    "no": 549,
    "title": "数位最大值 · 变式 2",
    "subtitle": "输出整数各位数字中的最大值。",
    "brief": "输出整数各位数字中的最大值。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；一个数字字符。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "14",
        "expected": "4"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "9",
        "expected": "9"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "102",
        "expected": "2"
      }
    ],
    "sampleStdin": "14",
    "sampleStdout": "4",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数位最大值 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "整数",
      "数位最大值",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "一个数字字符。",
    "docs": []
  },
  {
    "id": "z144-j250",
    "level": "basic",
    "no": 550,
    "title": "数组降序排序 · 变式 2",
    "subtitle": "把数组按从大到小排序后输出。",
    "brief": "把数组按从大到小排序后输出。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一行降序排列的整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n3 4 5 6 7",
        "expected": "7 6 5 4 3"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n-1 2 6 1 10 4",
        "expected": "10 6 4 2 1 -1"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n9",
        "expected": "9"
      }
    ],
    "sampleStdin": "5\n3 4 5 6 7",
    "sampleStdout": "7 6 5 4 3",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组降序排序 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组降序排序",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一行降序排列的整数。",
    "docs": []
  },
  {
    "id": "z144-j251",
    "level": "basic",
    "no": 551,
    "title": "字符串转小写 · 变式 2",
    "subtitle": "把字符串中的字母全部转成小写。",
    "brief": "把字符串中的字母全部转成小写。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；转换后的字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "hello worldz"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "java 2026z"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "a b cz"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "hello worldz",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：字符串转小写 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "字符串转小写",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "转换后的字符串。",
    "docs": []
  },
  {
    "id": "z144-j252",
    "level": "basic",
    "no": 552,
    "title": "数位最小值 · 变式 2",
    "subtitle": "输出整数各位数字中的最小值。",
    "brief": "输出整数各位数字中的最小值。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；一个数字字符。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "14",
        "expected": "1"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "9",
        "expected": "9"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "102",
        "expected": "0"
      }
    ],
    "sampleStdin": "14",
    "sampleStdout": "1",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数位最小值 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "整数",
      "数位最小值",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "一个数字字符。",
    "docs": []
  },
  {
    "id": "z144-j253",
    "level": "intermediate",
    "no": 553,
    "title": "数组左旋 · 变式 2",
    "subtitle": "把数组整体向左旋转 k 个位置。",
    "brief": "把数组整体向左旋转 k 个位置。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n、k，第二行 n 个整数。；一行旋转后的数组。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5 2\n3 4 5 6 7",
        "expected": "5 6 7 3 4"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6 3\n-1 2 6 1 10 4",
        "expected": "1 10 4 -1 2 6"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "4 4\n11 10 9 8",
        "expected": "11 10 9 8"
      }
    ],
    "sampleStdin": "5 2\n3 4 5 6 7",
    "sampleStdout": "5 6 7 3 4",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组左旋 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数组",
      "参数",
      "变式"
    ],
    "input": "第一行 n、k，第二行 n 个整数。",
    "output": "一行旋转后的数组。",
    "docs": []
  },
  {
    "id": "z144-j254",
    "level": "basic",
    "no": 554,
    "title": "大小写互换 · 变式 2",
    "subtitle": "把大写字母转小写、小写字母转大写",
    "brief": "把大写字母转小写、小写字母转大写。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；转换后的字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "HELLO WORLDZ"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "jAVA 2026Z"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "A B CZ"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "HELLO WORLDZ",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：大小写互换 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "大小写互换",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "转换后的字符串。",
    "docs": []
  },
  {
    "id": "z144-j255",
    "level": "basic",
    "no": 555,
    "title": "数位个数 · 变式 2",
    "subtitle": "输出整数的十进制位数。",
    "brief": "输出整数的十进制位数。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "14",
        "expected": "2"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "9",
        "expected": "1"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "102",
        "expected": "3"
      }
    ],
    "sampleStdin": "14",
    "sampleStdout": "2",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数位个数 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "整数",
      "数位个数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j256",
    "level": "basic",
    "no": 556,
    "title": "数组右移一位 · 变式 2",
    "subtitle": "把数组整体向右移动一位，末尾元素",
    "brief": "把数组整体向右移动一位，末尾元素搬到开头。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一行移动后的数组。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n3 4 5 6 7",
        "expected": "7 3 4 5 6"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n-1 2 6 1 10 4",
        "expected": "4 -1 2 6 1 10"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n9",
        "expected": "9"
      }
    ],
    "sampleStdin": "5\n3 4 5 6 7",
    "sampleStdout": "7 3 4 5 6",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组右移一位 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组右移一位",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一行移动后的数组。",
    "docs": []
  },
  {
    "id": "z144-j257",
    "level": "basic",
    "no": 557,
    "title": "去除所有空格 · 变式 2",
    "subtitle": "删除字符串中的所有空格。",
    "brief": "删除字符串中的所有空格。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；删除空格后的字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "helloworldz"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "Java2026z"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "abcz"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "helloworldz",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：去除所有空格 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "去除所有空格",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "删除空格后的字符串。",
    "docs": []
  },
  {
    "id": "z144-j258",
    "level": "intermediate",
    "no": 558,
    "title": "数位偶数个数 · 变式 2",
    "subtitle": "统计整数各位数字中偶数的个数。",
    "brief": "统计整数各位数字中偶数的个数。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "14",
        "expected": "1"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "9",
        "expected": "0"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "102",
        "expected": "2"
      }
    ],
    "sampleStdin": "14",
    "sampleStdout": "1",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数位偶数个数 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "数位偶数个数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j259",
    "level": "intermediate",
    "no": 559,
    "title": "数组去重保序 · 变式 2",
    "subtitle": "删除重复元素，保留每个元素第一次",
    "brief": "删除重复元素，保留每个元素第一次出现的顺序。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一行去重后的数组。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n3 4 5 6 7",
        "expected": "3 4 5 6 7"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n-1 2 6 1 10 4",
        "expected": "-1 2 6 1 10 4"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n9",
        "expected": "9"
      }
    ],
    "sampleStdin": "5\n3 4 5 6 7",
    "sampleStdout": "3 4 5 6 7",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组去重保序 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数组",
      "数组去重保序",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一行去重后的数组。",
    "docs": []
  },
  {
    "id": "z144-j260",
    "level": "intermediate",
    "no": 560,
    "title": "去除所有元音 · 变式 2",
    "subtitle": "删除字符串中的 a、e、i、o、",
    "brief": "删除字符串中的 a、e、i、o、u（不区分大小写）。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；删除元音后的字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "hll wrldz"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "Jv 2026z"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": " b cz"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "hll wrldz",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：去除所有元音 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "字符串",
      "去除所有元音",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "删除元音后的字符串。",
    "docs": []
  },
  {
    "id": "z144-j261",
    "level": "intermediate",
    "no": 561,
    "title": "数位奇数个数 · 变式 2",
    "subtitle": "统计整数各位数字中奇数的个数。",
    "brief": "统计整数各位数字中奇数的个数。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "125",
        "expected": "2"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "9",
        "expected": "1"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "102",
        "expected": "1"
      }
    ],
    "sampleStdin": "125",
    "sampleStdout": "2",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数位奇数个数 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "数位奇数个数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j262",
    "level": "basic",
    "no": 562,
    "title": "数组去重排序 · 变式 2",
    "subtitle": "删除重复元素，并按从小到大排序输",
    "brief": "删除重复元素，并按从小到大排序输出。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一行去重排序后的数组。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n3 4 5 6 7",
        "expected": "3 4 5 6 7"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n-1 2 6 1 10 4",
        "expected": "-1 1 2 4 6 10"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n9",
        "expected": "9"
      }
    ],
    "sampleStdin": "5\n3 4 5 6 7",
    "sampleStdout": "3 4 5 6 7",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组去重排序 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组去重排序",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一行去重排序后的数组。",
    "docs": []
  },
  {
    "id": "z144-j263",
    "level": "intermediate",
    "no": 563,
    "title": "反转单词顺序 · 变式 2",
    "subtitle": "把字符串按单词倒序重新拼接。",
    "brief": "把字符串按单词倒序重新拼接。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；倒序后的字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "worldz hello"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "2026z Java"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "cz b a"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "worldz hello",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：反转单词顺序 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "字符串",
      "反转单词顺序",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "倒序后的字符串。",
    "docs": []
  },
  {
    "id": "z144-j264",
    "level": "intermediate",
    "no": 564,
    "title": "数位升序排列 · 变式 2",
    "subtitle": "把整数各位数字按从小到大重新排列",
    "brief": "把整数各位数字按从小到大重新排列。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；一个数字字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "14",
        "expected": "14"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "9",
        "expected": "9"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "102",
        "expected": "012"
      }
    ],
    "sampleStdin": "14",
    "sampleStdout": "14",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数位升序排列 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "数位升序排列",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "一个数字字符串。",
    "docs": []
  },
  {
    "id": "z144-j265",
    "level": "intermediate",
    "no": 565,
    "title": "数组后缀和 · 变式 2",
    "subtitle": "输出数组每个位置到末尾的元素之和",
    "brief": "输出数组每个位置到末尾的元素之和。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一行 n 个后缀和。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n3 4 5 6 7",
        "expected": "25 22 18 13 7"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n-1 2 6 1 10 4",
        "expected": "22 23 21 15 14 4"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n9",
        "expected": "9"
      }
    ],
    "sampleStdin": "5\n3 4 5 6 7",
    "sampleStdout": "25 22 18 13 7",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组后缀和 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数组",
      "数组后缀和",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一行 n 个后缀和。",
    "docs": []
  },
  {
    "id": "z144-j266",
    "level": "intermediate",
    "no": 566,
    "title": "每个单词反转 · 变式 2",
    "subtitle": "把每个单词内部字符反转，单词顺序",
    "brief": "把每个单词内部字符反转，单词顺序不变。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；处理后的字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "olleh zdlrow"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "avaJ z6202"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "a b zc"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "olleh zdlrow",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：每个单词反转 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "字符串",
      "每个单词反转",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "处理后的字符串。",
    "docs": []
  },
  {
    "id": "z144-j267",
    "level": "intermediate",
    "no": 567,
    "title": "数位降序排列 · 变式 2",
    "subtitle": "把整数各位数字按从大到小重新排列",
    "brief": "把整数各位数字按从大到小重新排列。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；一个数字字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "14",
        "expected": "41"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "9",
        "expected": "9"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "102",
        "expected": "210"
      }
    ],
    "sampleStdin": "14",
    "sampleStdout": "41",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数位降序排列 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "数位降序排列",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "一个数字字符串。",
    "docs": []
  },
  {
    "id": "z144-j268",
    "level": "intermediate",
    "no": 568,
    "title": "数组相邻差序列 · 变式 2",
    "subtitle": "输出数组中相邻两个元素差的绝对值",
    "brief": "输出数组中相邻两个元素差的绝对值序列。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一行 n-1 个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n3 4 5 6 7",
        "expected": "1 1 1 1"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n-1 2 6 1 10 4",
        "expected": "3 4 5 9 6"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "4\n11 10 9 8",
        "expected": "1 1 1"
      }
    ],
    "sampleStdin": "5\n3 4 5 6 7",
    "sampleStdout": "1 1 1 1",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组相邻差序列 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数组",
      "数组相邻差序列",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一行 n-1 个整数。",
    "docs": []
  },
  {
    "id": "z144-j269",
    "level": "basic",
    "no": 569,
    "title": "句子首字母大写 · 变式 2",
    "subtitle": "把整个字符串的第一个字母转成大写",
    "brief": "把整个字符串的第一个字母转成大写，其余保持不变。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；处理后的字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "Hello worldz"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "Java 2026z"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "A b cz"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "Hello worldz",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：句子首字母大写 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "句子首字母大写",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "处理后的字符串。",
    "docs": []
  },
  {
    "id": "z144-j270",
    "level": "intermediate",
    "no": 570,
    "title": "数位立方和 · 变式 2",
    "subtitle": "求整数各位数字的立方和。",
    "brief": "求整数各位数字的立方和。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "14",
        "expected": "65"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "9",
        "expected": "729"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "102",
        "expected": "9"
      }
    ],
    "sampleStdin": "14",
    "sampleStdout": "65",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数位立方和 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "数位立方和",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j271",
    "level": "intermediate",
    "no": 571,
    "title": "数组分块求和 · 变式 2",
    "subtitle": "把数组按 k 个一组分块，输出每",
    "brief": "把数组按 k 个一组分块，输出每一块的和。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n、k，第二行 n 个整数。；一行每块的和。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5 2\n3 4 5 6 7",
        "expected": "7 11 7"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6 3\n-1 2 6 1 10 4",
        "expected": "7 15"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "4 4\n11 10 9 8",
        "expected": "38"
      }
    ],
    "sampleStdin": "5 2\n3 4 5 6 7",
    "sampleStdout": "7 11 7",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组分块求和 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数组",
      "参数",
      "变式"
    ],
    "input": "第一行 n、k，第二行 n 个整数。",
    "output": "一行每块的和。",
    "docs": []
  },
  {
    "id": "z144-j272",
    "level": "basic",
    "no": 572,
    "title": "字符间插入空格 · 变式 2",
    "subtitle": "在字符串每两个字符之间插入一个空",
    "brief": "在字符串每两个字符之间插入一个空格。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；插入空格后的字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "h e l l o   w o r l d z"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "J a v a   2 0 2 6 z"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "a   b   c z"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "h e l l o   w o r l d z",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：字符间插入空格 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "字符间插入空格",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "插入空格后的字符串。",
    "docs": []
  },
  {
    "id": "z144-j273",
    "level": "intermediate",
    "no": 573,
    "title": "数位平均值 · 变式 2",
    "subtitle": "求整数各位数字的平均值，向下取整",
    "brief": "求整数各位数字的平均值，向下取整。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "14",
        "expected": "2"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "9",
        "expected": "9"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "102",
        "expected": "1"
      }
    ],
    "sampleStdin": "14",
    "sampleStdout": "2",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数位平均值 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "数位平均值",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j274",
    "level": "intermediate",
    "no": 574,
    "title": "数组合并排序 · 变式 2",
    "subtitle": "把两个数组的元素合并后按从小到大",
    "brief": "把两个数组的元素合并后按从小到大排序输出。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数；第三行 m，第四行 m 个整数。；一行合并排序后的数组。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3\n3 4 5\n3\n6 7 8",
        "expected": "3 4 5 6 7 8"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "4\n1 2 4 5\n4\n7 3 2 0",
        "expected": "0 1 2 2 3 4 5 7"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n9\n1\n10",
        "expected": "9 10"
      }
    ],
    "sampleStdin": "3\n3 4 5\n3\n6 7 8",
    "sampleStdout": "3 4 5 6 7 8",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组合并排序 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数组",
      "双数组",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数；第三行 m，第四行 m 个整数。",
    "output": "一行合并排序后的数组。",
    "docs": []
  },
  {
    "id": "z144-j275",
    "level": "basic",
    "no": 575,
    "title": "字符串重复 · 变式 2",
    "subtitle": "把字符串重复 n 次后输出。",
    "brief": "把字符串重复 n 次后输出。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行字符串，第二行整数 n。；重复后的字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "abz\n5",
        "expected": "abzabzabzabzabz"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "xz\n3",
        "expected": "xzxzxz"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "helloz\n4",
        "expected": "hellozhellozhellozhelloz"
      }
    ],
    "sampleStdin": "abz\n5",
    "sampleStdout": "abzabzabzabzabz",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：字符串重复 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "字符串重复",
      "变式"
    ],
    "input": "第一行字符串，第二行整数 n。",
    "output": "重复后的字符串。",
    "docs": []
  },
  {
    "id": "z144-j276",
    "level": "intermediate",
    "no": 576,
    "title": "数位零的个数 · 变式 2",
    "subtitle": "统计整数各位数字中 0 的个数。",
    "brief": "统计整数各位数字中 0 的个数。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "14",
        "expected": "0"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "9",
        "expected": "0"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "102",
        "expected": "1"
      }
    ],
    "sampleStdin": "14",
    "sampleStdout": "0",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数位零的个数 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "数位零的个数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j277",
    "level": "intermediate",
    "no": 577,
    "title": "数组对应相加 · 变式 2",
    "subtitle": "两个等长数组对应位置相加，输出结",
    "brief": "两个等长数组对应位置相加，输出结果数组。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数；第三行 m，第四行 m 个整数。；一行结果数组。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3\n3 4 5\n3\n6 7 8",
        "expected": "9 11 13"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "4\n1 2 4 5\n4\n7 3 2 0",
        "expected": "8 5 6 5"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n9\n1\n10",
        "expected": "19"
      }
    ],
    "sampleStdin": "3\n3 4 5\n3\n6 7 8",
    "sampleStdout": "9 11 13",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组对应相加 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数组",
      "双数组",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数；第三行 m，第四行 m 个整数。",
    "output": "一行结果数组。",
    "docs": []
  },
  {
    "id": "z144-j278",
    "level": "intermediate",
    "no": 578,
    "title": "替换子串 · 变式 2",
    "subtitle": "把文本中所有旧子串替换成新子串。",
    "brief": "把文本中所有旧子串替换成新子串。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行文本，第二行旧子串，第三行新子串。；替换后的文本。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "helloX\nl\nLY",
        "expected": "heLYLYoX"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "bananaX\na\noY",
        "expected": "boYnoYnoYX"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "abcX\nx\nyY",
        "expected": "abcX"
      }
    ],
    "sampleStdin": "helloX\nl\nLY",
    "sampleStdout": "heLYLYoX",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：替换子串 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "字符串",
      "替换子串",
      "变式"
    ],
    "input": "第一行文本，第二行旧子串，第三行新子串。",
    "output": "替换后的文本。",
    "docs": []
  },
  {
    "id": "z144-j279",
    "level": "intermediate",
    "no": 579,
    "title": "数位九的个数 · 变式 2",
    "subtitle": "统计整数各位数字中 9 的个数。",
    "brief": "统计整数各位数字中 9 的个数。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "101",
        "expected": "0"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "9",
        "expected": "1"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "911",
        "expected": "1"
      }
    ],
    "sampleStdin": "101",
    "sampleStdout": "0",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数位九的个数 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "数位九的个数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j280",
    "level": "intermediate",
    "no": 580,
    "title": "数组对应相乘 · 变式 2",
    "subtitle": "两个等长数组对应位置相乘，输出结",
    "brief": "两个等长数组对应位置相乘，输出结果数组。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数；第三行 m，第四行 m 个整数。；一行结果数组。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3\n3 4 5\n3\n6 7 8",
        "expected": "18 28 40"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "4\n1 2 4 5\n4\n7 3 2 0",
        "expected": "7 6 8 0"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n9\n1\n10",
        "expected": "90"
      }
    ],
    "sampleStdin": "3\n3 4 5\n3\n6 7 8",
    "sampleStdout": "18 28 40",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组对应相乘 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数组",
      "双数组",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数；第三行 m，第四行 m 个整数。",
    "output": "一行结果数组。",
    "docs": []
  },
  {
    "id": "z144-j281",
    "level": "basic",
    "no": 581,
    "title": "截取前 n 个字符 · 变式 2",
    "subtitle": "输出字符串的前 n 个字符；不足",
    "brief": "输出字符串的前 n 个字符；不足 n 个时输出全部。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串和一个整数 n。；截取结果。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "helloz 4",
        "expected": "hell"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "abcz 3",
        "expected": "abc"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "worldz 7",
        "expected": "worldz"
      }
    ],
    "sampleStdin": "helloz 4",
    "sampleStdout": "hell",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：截取前 n 个字符 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "截取前 n 个字符",
      "变式"
    ],
    "input": "一行字符串和一个整数 n。",
    "output": "截取结果。",
    "docs": []
  },
  {
    "id": "z144-j282",
    "level": "intermediate",
    "no": 582,
    "title": "删除数位零 · 变式 2",
    "subtitle": "删除整数中的所有数字 0 后输出",
    "brief": "删除整数中的所有数字 0 后输出。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；一个数字字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "14",
        "expected": "14"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "9",
        "expected": "9"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "102",
        "expected": "12"
      }
    ],
    "sampleStdin": "14",
    "sampleStdout": "14",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：删除数位零 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "删除数位零",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "一个数字字符串。",
    "docs": []
  },
  {
    "id": "z144-j283",
    "level": "intermediate",
    "no": 583,
    "title": "数组差集 · 变式 2",
    "subtitle": "输出只属于 A、不属于 B 的不",
    "brief": "输出只属于 A、不属于 B 的不同元素，按升序排列。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数；第三行 m，第四行 m 个整数。；一行差集元素；为空输出 -1。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3\n3 4 5\n3\n6 7 8",
        "expected": "3 4 5"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "4\n1 2 4 5\n4\n7 3 2 0",
        "expected": "1 4 5"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n9\n1\n10",
        "expected": "9"
      }
    ],
    "sampleStdin": "3\n3 4 5\n3\n6 7 8",
    "sampleStdout": "3 4 5",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组差集 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数组",
      "双数组",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数；第三行 m，第四行 m 个整数。",
    "output": "一行差集元素；为空输出 -1。",
    "docs": []
  },
  {
    "id": "z144-j284",
    "level": "basic",
    "no": 584,
    "title": "截取后 n 个字符 · 变式 2",
    "subtitle": "输出字符串的后 n 个字符；不足",
    "brief": "输出字符串的后 n 个字符；不足 n 个时输出全部。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串和一个整数 n。；截取结果。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "helloz 4",
        "expected": "lloz"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "abcz 3",
        "expected": "bcz"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "worldz 7",
        "expected": "worldz"
      }
    ],
    "sampleStdin": "helloz 4",
    "sampleStdout": "lloz",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：截取后 n 个字符 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "截取后 n 个字符",
      "变式"
    ],
    "input": "一行字符串和一个整数 n。",
    "output": "截取结果。",
    "docs": []
  },
  {
    "id": "z144-j285",
    "level": "intermediate",
    "no": 585,
    "title": "数位替换 · 变式 2",
    "subtitle": "把整数中所有数字 a 替换成 b",
    "brief": "把整数中所有数字 a 替换成 b。（变式训练：换一组输入，解法不变。）",
    "goal": "一行三个整数 n、a、b。；替换后的数字字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "12347 4 11",
        "expected": "123117"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "102 2 9",
        "expected": "109"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1001 11 3",
        "expected": "1001"
      }
    ],
    "sampleStdin": "12347 4 11",
    "sampleStdout": "123117",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数位替换 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数字",
      "数位替换",
      "变式"
    ],
    "input": "一行三个整数 n、a、b。",
    "output": "替换后的数字字符串。",
    "docs": []
  },
  {
    "id": "z144-j286",
    "level": "challenge",
    "no": 586,
    "title": "数组对称差 · 变式 2",
    "subtitle": "输出只出现在 A 或 B 其中一",
    "brief": "输出只出现在 A 或 B 其中一个数组中的不同元素，按升序排列。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数；第三行 m，第四行 m 个整数。；一行对称差元素；为空输出 -1。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3\n3 4 5\n3\n6 7 8",
        "expected": "3 4 5 6 7 8"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "4\n1 2 4 5\n4\n7 3 2 0",
        "expected": "0 1 3 4 5 7"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n9\n1\n10",
        "expected": "9 10"
      }
    ],
    "sampleStdin": "3\n3 4 5\n3\n6 7 8",
    "sampleStdout": "3 4 5 6 7 8",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组对称差 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 230,
    "concepts": [
      "数组",
      "双数组",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数；第三行 m，第四行 m 个整数。",
    "output": "一行对称差元素；为空输出 -1。",
    "docs": []
  },
  {
    "id": "z144-j287",
    "level": "basic",
    "no": 587,
    "title": "左补零 · 变式 2",
    "subtitle": "把数字字符串左补 0，直到长度达",
    "brief": "把数字字符串左补 0，直到长度达到 n。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行数字字符串，第二行整数 n。；补零后的字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "77\n5",
        "expected": "00077"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "1237\n7",
        "expected": "0001237"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "07\n3",
        "expected": "007"
      }
    ],
    "sampleStdin": "77\n5",
    "sampleStdout": "00077",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：左补零 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "左补零",
      "变式"
    ],
    "input": "第一行数字字符串，第二行整数 n。",
    "output": "补零后的字符串。",
    "docs": []
  },
  {
    "id": "z144-j288",
    "level": "basic",
    "no": 588,
    "title": "数位和奇偶 · 变式 2",
    "subtitle": "判断整数各位数字之和是偶数还是奇",
    "brief": "判断整数各位数字之和是偶数还是奇数。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；偶数输出 YES，否则 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "14",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "9",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "22",
        "expected": "YES"
      }
    ],
    "sampleStdin": "14",
    "sampleStdout": "NO",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数位和奇偶 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "整数",
      "数位和奇偶",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "偶数输出 YES，否则 NO。",
    "docs": []
  },
  {
    "id": "z144-j289",
    "level": "intermediate",
    "no": 589,
    "title": "数组唯一元素 · 变式 2",
    "subtitle": "按原顺序输出只出现一次的元素。",
    "brief": "按原顺序输出只出现一次的元素。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一行只出现一次的元素。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n3 4 4 5 5",
        "expected": "3"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n-1 2 6 1 10 4",
        "expected": "-1 2 6 1 10 4"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "4\n9 9 10 11",
        "expected": "10 11"
      }
    ],
    "sampleStdin": "5\n3 4 4 5 5",
    "sampleStdout": "3",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组唯一元素 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数组",
      "数组唯一元素",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一行只出现一次的元素。",
    "docs": []
  },
  {
    "id": "z144-j290",
    "level": "intermediate",
    "no": 590,
    "title": "删除指定子串 · 变式 2",
    "subtitle": "删除文本中所有指定的子串。",
    "brief": "删除文本中所有指定的子串。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行文本，第二行要删除的子串。；删除后的文本。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "helloX\nll",
        "expected": "heoX"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "bananaX\na",
        "expected": "bnnX"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "abcX\nz",
        "expected": "abcX"
      }
    ],
    "sampleStdin": "helloX\nll",
    "sampleStdout": "heoX",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：删除指定子串 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "字符串",
      "删除指定子串",
      "变式"
    ],
    "input": "第一行文本，第二行要删除的子串。",
    "output": "删除后的文本。",
    "docs": []
  },
  {
    "id": "z144-j291",
    "level": "basic",
    "no": 591,
    "title": "拼接两个数 · 变式 2",
    "subtitle": "把两个非负整数按先后顺序拼接成一",
    "brief": "把两个非负整数按先后顺序拼接成一个新数。（变式训练：换一组输入，解法不变。）",
    "goal": "一行两个整数。；拼接后的数字字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "14 36",
        "expected": "1436"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "9 2",
        "expected": "92"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "102 202",
        "expected": "102202"
      }
    ],
    "sampleStdin": "14 36",
    "sampleStdout": "1436",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：拼接两个数 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数字",
      "拼接两个数",
      "变式"
    ],
    "input": "一行两个整数。",
    "output": "拼接后的数字字符串。",
    "docs": []
  },
  {
    "id": "z144-j292",
    "level": "basic",
    "no": 592,
    "title": "数组是否递增 · 变式 2",
    "subtitle": "判断数组是否严格递增。",
    "brief": "判断数组是否严格递增。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n3 4 5 6 7",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n-1 2 6 1 10 4",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n9",
        "expected": "YES"
      }
    ],
    "sampleStdin": "5\n3 4 5 6 7",
    "sampleStdout": "YES",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组是否递增 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组是否递增",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j293",
    "level": "challenge",
    "no": 593,
    "title": "双阶乘 · 变式 2",
    "subtitle": "求 n 的双阶乘 n!!，即不超",
    "brief": "求 n 的双阶乘 n!!，即不超过 n 的同奇偶正整数乘积。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "14",
        "expected": "645120"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "9",
        "expected": "945"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "12",
        "expected": "46080"
      }
    ],
    "sampleStdin": "14",
    "sampleStdout": "645120",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：双阶乘 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 230,
    "concepts": [
      "整数",
      "双阶乘",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j294",
    "level": "basic",
    "no": 594,
    "title": "数组是否回文 · 变式 2",
    "subtitle": "判断数组正着读和反着读是否相同。",
    "brief": "判断数组正着读和反着读是否相同。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n3 4 5 6 7",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n-1 2 6 1 10 4",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n9",
        "expected": "YES"
      }
    ],
    "sampleStdin": "5\n3 4 5 6 7",
    "sampleStdout": "NO",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组是否回文 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组是否回文",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j295",
    "level": "basic",
    "no": 595,
    "title": "三角形数 · 变式 2",
    "subtitle": "求第 n 个三角形数 1+2+.",
    "brief": "求第 n 个三角形数 1+2+...+n。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "14",
        "expected": "105"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "9",
        "expected": "45"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "102",
        "expected": "5253"
      }
    ],
    "sampleStdin": "14",
    "sampleStdout": "105",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：三角形数 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "整数",
      "三角形数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j296",
    "level": "basic",
    "no": 596,
    "title": "数组最大值位置 · 变式 2",
    "subtitle": "输出数组中最大值第一次出现的位置",
    "brief": "输出数组中最大值第一次出现的位置（从 1 开始）。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n3 4 5 6 7",
        "expected": "5"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n-1 2 6 1 10 4",
        "expected": "5"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n9",
        "expected": "1"
      }
    ],
    "sampleStdin": "5\n3 4 5 6 7",
    "sampleStdout": "5",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组最大值位置 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组最大值位置",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j297",
    "level": "basic",
    "no": 597,
    "title": "判断两个字符串长度差 · 变式 2",
    "subtitle": "输出两个字符串长度差的绝对值。",
    "brief": "输出两个字符串长度差的绝对值。（变式训练：换一组输入，解法不变。）",
    "goal": "两行字符串。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "helloz\nworldq",
        "expected": "0"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "az\nabcq",
        "expected": "2"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "samez\nsameq",
        "expected": "0"
      }
    ],
    "sampleStdin": "helloz\nworldq",
    "sampleStdout": "0",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断两个字符串长度差 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "判断两个字符串长度差",
      "变式"
    ],
    "input": "两行字符串。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j298",
    "level": "intermediate",
    "no": 598,
    "title": "平方数序列和 · 变式 2",
    "subtitle": "求 1²+2²+...+n²。",
    "brief": "求 1²+2²+...+n²。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "14",
        "expected": "1015"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "9",
        "expected": "285"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "102",
        "expected": "358955"
      }
    ],
    "sampleStdin": "14",
    "sampleStdout": "1015",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：平方数序列和 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "平方数序列和",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j299",
    "level": "basic",
    "no": 599,
    "title": "数组最小值位置 · 变式 2",
    "subtitle": "输出数组中最小值第一次出现的位置",
    "brief": "输出数组中最小值第一次出现的位置（从 1 开始）。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n5 3 4 6 7",
        "expected": "2"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n-1 2 6 1 10 4",
        "expected": "1"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "4\n11 10 9 8",
        "expected": "4"
      }
    ],
    "sampleStdin": "5\n5 3 4 6 7",
    "sampleStdout": "2",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组最小值位置 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组最小值位置",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j300",
    "level": "intermediate",
    "no": 600,
    "title": "立方数序列和 · 变式 2",
    "subtitle": "求 1³+2³+...+n³。",
    "brief": "求 1³+2³+...+n³。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "14",
        "expected": "11025"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "9",
        "expected": "2025"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "102",
        "expected": "27594009"
      }
    ],
    "sampleStdin": "14",
    "sampleStdout": "11025",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：立方数序列和 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "立方数序列和",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j301",
    "level": "intermediate",
    "no": 601,
    "title": "数组奇偶重排 · 变式 2",
    "subtitle": "把所有奇数移到前面、偶数移到后面",
    "brief": "把所有奇数移到前面、偶数移到后面，保持各自相对顺序。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一行重排后的数组。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n3 4 5 6 7",
        "expected": "3 5 7 4 6"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n-1 2 6 1 10 4",
        "expected": "-1 1 2 6 10 4"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n9",
        "expected": "9"
      }
    ],
    "sampleStdin": "5\n3 4 5 6 7",
    "sampleStdout": "3 5 7 4 6",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组奇偶重排 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数组",
      "数组奇偶重排",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一行重排后的数组。",
    "docs": []
  },
  {
    "id": "z144-j302",
    "level": "intermediate",
    "no": 602,
    "title": "2 的幂次和 · 变式 2",
    "subtitle": "求 2⁰+2¹+...+2ⁿ。",
    "brief": "求 2⁰+2¹+...+2ⁿ。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "14",
        "expected": "32767"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "9",
        "expected": "1023"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "22",
        "expected": "8388607"
      }
    ],
    "sampleStdin": "14",
    "sampleStdout": "32767",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：2 的幂次和 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "2 的幂次和",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j303",
    "level": "basic",
    "no": 603,
    "title": "判断数组包含元素 · 变式 2",
    "subtitle": "判断数组是否包含指定值 x。",
    "brief": "判断数组是否包含指定值 x。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n、x，第二行 n 个整数。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5 5\n3 4 5 6 7",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6 11\n-1 2 6 1 10 4",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "4 9\n11 10 9 8",
        "expected": "YES"
      }
    ],
    "sampleStdin": "5 5\n3 4 5 6 7",
    "sampleStdout": "YES",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断数组包含元素 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "查找",
      "变式"
    ],
    "input": "第一行 n、x，第二行 n 个整数。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j304",
    "level": "intermediate",
    "no": 604,
    "title": "交替和 · 变式 2",
    "subtitle": "求 1-2+3-4+...+(-",
    "brief": "求 1-2+3-4+...+(-1)ⁿ⁺¹n。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "14",
        "expected": "-7"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "9",
        "expected": "5"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "102",
        "expected": "-51"
      }
    ],
    "sampleStdin": "14",
    "sampleStdout": "-7",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：交替和 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "交替和",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j305",
    "level": "challenge",
    "no": 605,
    "title": "斐波那契模 · 变式 2",
    "subtitle": "求第 n 个斐波那契数对 100",
    "brief": "求第 n 个斐波那契数对 1000 取模的结果（F₁=1，F₂=1）。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "14",
        "expected": "377"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "9",
        "expected": "34"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "102",
        "expected": "176"
      }
    ],
    "sampleStdin": "14",
    "sampleStdout": "377",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：斐波那契模 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 230,
    "concepts": [
      "整数",
      "斐波那契模",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j306",
    "level": "challenge",
    "no": 606,
    "title": "卡特兰数 · 变式 2",
    "subtitle": "求第 n 个卡特兰数 Cₙ。",
    "brief": "求第 n 个卡特兰数 Cₙ。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "12",
        "expected": "208012"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "9",
        "expected": "4862"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "14",
        "expected": "2674440"
      }
    ],
    "sampleStdin": "12",
    "sampleStdout": "208012",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：卡特兰数 · 变式 2\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 230,
    "concepts": [
      "整数",
      "卡特兰数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j307",
    "level": "basic",
    "no": 607,
    "title": "数组元素和 · 变式 3",
    "subtitle": "求数组中所有元素的和。",
    "brief": "求数组中所有元素的和。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n4 5 6 7 8",
        "expected": "30"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n0 3 7 2 11 5",
        "expected": "28"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n10",
        "expected": "10"
      }
    ],
    "sampleStdin": "5\n4 5 6 7 8",
    "sampleStdout": "30",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组元素和 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组元素和",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j308",
    "level": "basic",
    "no": 608,
    "title": "字符串长度 · 变式 3",
    "subtitle": "输出字符串的字符个数。",
    "brief": "输出字符串的字符个数。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "12"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "10"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "6"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "12",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：字符串长度 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "字符串长度",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j309",
    "level": "basic",
    "no": 609,
    "title": "判断偶数 · 变式 3",
    "subtitle": "判断整数是否为偶数。",
    "brief": "判断整数是否为偶数。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "15",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "10",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "103",
        "expected": "NO"
      }
    ],
    "sampleStdin": "15",
    "sampleStdout": "NO",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断偶数 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "整数",
      "判断偶数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j310",
    "level": "intermediate",
    "no": 610,
    "title": "十进制转三进制 · 变式 3",
    "subtitle": "把十进制非负整数转换成三进制字符",
    "brief": "把十进制非负整数转换成三进制字符串。（变式训练：换一组输入，解法不变。）",
    "goal": "一个非负整数 n。；一个三进制字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "15",
        "expected": "120"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "10",
        "expected": "101"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "103",
        "expected": "10211"
      }
    ],
    "sampleStdin": "15",
    "sampleStdout": "120",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：十进制转三进制 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "进制",
      "十进制转三进制",
      "变式"
    ],
    "input": "一个非负整数 n。",
    "output": "一个三进制字符串。",
    "docs": []
  },
  {
    "id": "z144-j311",
    "level": "intermediate",
    "no": 611,
    "title": "矩阵元素和 · 变式 3",
    "subtitle": "求矩阵所有元素的和。",
    "brief": "求矩阵所有元素的和。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，接下来 n 行每行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3\n4 5 6\n7 8 9\n10 11 12",
        "expected": "72"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "2\n2 5\n6 7",
        "expected": "20"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n8",
        "expected": "8"
      }
    ],
    "sampleStdin": "3\n4 5 6\n7 8 9\n10 11 12",
    "sampleStdout": "72",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：矩阵元素和 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "矩阵",
      "矩阵元素和",
      "变式"
    ],
    "input": "第一行 n，接下来 n 行每行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j312",
    "level": "basic",
    "no": 612,
    "title": "等差数列第 n 项 · 变式 3",
    "subtitle": "已知首项 a、公差 d，求第 n",
    "brief": "已知首项 a、公差 d，求第 n 项。（变式训练：换一组输入，解法不变。）",
    "goal": "一行 a、d、n。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5 6 8",
        "expected": "47"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "4 2 7",
        "expected": "16"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "13 3 10",
        "expected": "40"
      }
    ],
    "sampleStdin": "5 6 8",
    "sampleStdout": "47",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：等差数列第 n 项 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数列",
      "等差数列第 n 项",
      "变式"
    ],
    "input": "一行 a、d、n。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j313",
    "level": "basic",
    "no": 613,
    "title": "分钟转小时分钟 · 变式 3",
    "subtitle": "把分钟数转换成“小时和分钟”的形",
    "brief": "把分钟数转换成“小时和分钟”的形式。（变式训练：换一组输入，解法不变。）",
    "goal": "一个非负整数，表示分钟数。；形如 1小时30分钟。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "93",
        "expected": "1小时33分钟"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "62",
        "expected": "1小时2分钟"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "3664",
        "expected": "61小时4分钟"
      }
    ],
    "sampleStdin": "93",
    "sampleStdout": "1小时33分钟",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：分钟转小时分钟 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "时间",
      "分钟转小时分钟",
      "变式"
    ],
    "input": "一个非负整数，表示分钟数。",
    "output": "形如 1小时30分钟。",
    "docs": []
  },
  {
    "id": "z144-j314",
    "level": "basic",
    "no": 614,
    "title": "判断字符类型 · 变式 4",
    "subtitle": "判断一个字符是大写字母、小写字母",
    "brief": "判断一个字符是大写字母、小写字母、数字还是其他。（变式训练：换一组输入，解法不变。）",
    "goal": "一个字符。；大写字母/小写字母/数字/其他。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "Q",
        "expected": "大写字母"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Q",
        "expected": "大写字母"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a",
        "expected": "小写字母"
      }
    ],
    "sampleStdin": "Q",
    "sampleStdout": "大写字母",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断字符类型 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符",
      "判断字符类型",
      "变式"
    ],
    "input": "一个字符。",
    "output": "大写字母/小写字母/数字/其他。",
    "docs": []
  },
  {
    "id": "z144-j315",
    "level": "challenge",
    "no": 615,
    "title": "三个数最大公约数 · 变式 3",
    "subtitle": "求三个正整数的最大公约数。",
    "brief": "求三个正整数的最大公约数。（变式训练：换一组输入，解法不变。）",
    "goal": "一行三个正整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "15 21 27",
        "expected": "3"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "10 8 6",
        "expected": "2"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "103 78 53",
        "expected": "1"
      }
    ],
    "sampleStdin": "15 21 27",
    "sampleStdout": "3",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：三个数最大公约数 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 230,
    "concepts": [
      "数论",
      "三个数最大公约数",
      "变式"
    ],
    "input": "一行三个正整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j316",
    "level": "basic",
    "no": 616,
    "title": "数组平均值 · 变式 3",
    "subtitle": "求数组所有元素的整数平均值，向下",
    "brief": "求数组所有元素的整数平均值，向下取整。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n4 5 6 7 8",
        "expected": "6"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n0 3 7 2 11 5",
        "expected": "4"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n10",
        "expected": "10"
      }
    ],
    "sampleStdin": "5\n4 5 6 7 8",
    "sampleStdout": "6",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组平均值 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组平均值",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j317",
    "level": "basic",
    "no": 617,
    "title": "大写字母个数 · 变式 3",
    "subtitle": "统计字符串中大写字母的个数。",
    "brief": "统计字符串中大写字母的个数。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "0"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "1"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "0"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "0",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：大写字母个数 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "大写字母个数",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j318",
    "level": "basic",
    "no": 618,
    "title": "判断正数 · 变式 3",
    "subtitle": "判断整数是否大于 0。",
    "brief": "判断整数是否大于 0。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "-9",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "3",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "103",
        "expected": "YES"
      }
    ],
    "sampleStdin": "-9",
    "sampleStdout": "NO",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断正数 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "整数",
      "判断正数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j319",
    "level": "intermediate",
    "no": 619,
    "title": "三进制转十进制 · 变式 3",
    "subtitle": "把三进制字符串转换成十进制整数。",
    "brief": "把三进制字符串转换成十进制整数。（变式训练：换一组输入，解法不变。）",
    "goal": "一个三进制字符串。；一个十进制整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "121",
        "expected": "16"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "211",
        "expected": "22"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1001",
        "expected": "28"
      }
    ],
    "sampleStdin": "121",
    "sampleStdout": "16",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：三进制转十进制 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "进制",
      "三进制转十进制",
      "变式"
    ],
    "input": "一个三进制字符串。",
    "output": "一个十进制整数。",
    "docs": []
  },
  {
    "id": "z144-j320",
    "level": "intermediate",
    "no": 620,
    "title": "矩阵最大值 · 变式 3",
    "subtitle": "求矩阵中的最大元素。",
    "brief": "求矩阵中的最大元素。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，接下来 n 行每行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3\n4 5 6\n7 8 9\n10 11 12",
        "expected": "12"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "2\n2 5\n6 7",
        "expected": "7"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n8",
        "expected": "8"
      }
    ],
    "sampleStdin": "3\n4 5 6\n7 8 9\n10 11 12",
    "sampleStdout": "12",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：矩阵最大值 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "矩阵",
      "矩阵最大值",
      "变式"
    ],
    "input": "第一行 n，接下来 n 行每行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j321",
    "level": "intermediate",
    "no": 621,
    "title": "等比数列第 n 项 · 变式 3",
    "subtitle": "已知首项 a、公比 r，求第 n",
    "brief": "已知首项 a、公比 r，求第 n 项。（变式训练：换一组输入，解法不变。）",
    "goal": "一行 a、r、n。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5 6 7",
        "expected": "233280"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "4 5 13",
        "expected": "976562500"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "8 4 6",
        "expected": "8192"
      }
    ],
    "sampleStdin": "5 6 7",
    "sampleStdout": "233280",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：等比数列第 n 项 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数列",
      "等比数列第 n 项",
      "变式"
    ],
    "input": "一行 a、r、n。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j322",
    "level": "intermediate",
    "no": 622,
    "title": "星期几 · 变式 3",
    "subtitle": "输出指定日期是星期几，用 1 到",
    "brief": "输出指定日期是星期几，用 1 到 7 表示周一到周日。（变式训练：换一组输入，解法不变。）",
    "goal": "一行年、月、日。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "2024 3 3",
        "expected": "7"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "1900 3 4",
        "expected": "7"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "2001 1 3",
        "expected": "3"
      }
    ],
    "sampleStdin": "2024 3 3",
    "sampleStdout": "7",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：星期几 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "日期",
      "星期几",
      "变式"
    ],
    "input": "一行年、月、日。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j323",
    "level": "intermediate",
    "no": 623,
    "title": "两个时间相差分钟 · 变式 3",
    "subtitle": "求同一天内从第一个时间到第二个时",
    "brief": "求同一天内从第一个时间到第二个时间经过的分钟数。（变式训练：换一组输入，解法不变。）",
    "goal": "两行时间，格式 HH:MM。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "09:33\n11:18",
        "expected": "105"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "23:53\n00:23",
        "expected": "30"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "00:03\n00:03",
        "expected": "0"
      }
    ],
    "sampleStdin": "09:33\n11:18",
    "sampleStdout": "105",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：两个时间相差分钟 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "时间",
      "两个时间相差分钟",
      "变式"
    ],
    "input": "两行时间，格式 HH:MM。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j324",
    "level": "basic",
    "no": 624,
    "title": "数组最大值 · 变式 3",
    "subtitle": "找出数组中最大的元素。",
    "brief": "找出数组中最大的元素。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n4 5 6 7 8",
        "expected": "8"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n0 3 7 2 11 5",
        "expected": "11"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n10",
        "expected": "10"
      }
    ],
    "sampleStdin": "5\n4 5 6 7 8",
    "sampleStdout": "8",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组最大值 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组最大值",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j325",
    "level": "basic",
    "no": 625,
    "title": "小写字母个数 · 变式 3",
    "subtitle": "统计字符串中小写字母的个数。",
    "brief": "统计字符串中小写字母的个数。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "11"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "4"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "4"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "11",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：小写字母个数 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "小写字母个数",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j326",
    "level": "intermediate",
    "no": 626,
    "title": "判断质数 · 变式 4",
    "subtitle": "判断整数是否为质数。",
    "brief": "判断整数是否为质数。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "16",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "11",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "104",
        "expected": "NO"
      }
    ],
    "sampleStdin": "16",
    "sampleStdout": "NO",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断质数 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "判断质数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j327",
    "level": "intermediate",
    "no": 627,
    "title": "十进制转五进制 · 变式 3",
    "subtitle": "把十进制非负整数转换成五进制字符",
    "brief": "把十进制非负整数转换成五进制字符串。（变式训练：换一组输入，解法不变。）",
    "goal": "一个非负整数 n。；一个五进制字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "15",
        "expected": "30"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "10",
        "expected": "20"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "103",
        "expected": "403"
      }
    ],
    "sampleStdin": "15",
    "sampleStdout": "30",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：十进制转五进制 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "进制",
      "十进制转五进制",
      "变式"
    ],
    "input": "一个非负整数 n。",
    "output": "一个五进制字符串。",
    "docs": []
  },
  {
    "id": "z144-j328",
    "level": "intermediate",
    "no": 628,
    "title": "矩阵最小值 · 变式 3",
    "subtitle": "求矩阵中的最小元素。",
    "brief": "求矩阵中的最小元素。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，接下来 n 行每行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3\n4 5 6\n7 8 9\n10 11 12",
        "expected": "4"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "2\n2 5\n6 7",
        "expected": "2"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n8",
        "expected": "8"
      }
    ],
    "sampleStdin": "3\n4 5 6\n7 8 9\n10 11 12",
    "sampleStdout": "4",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：矩阵最小值 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "矩阵",
      "矩阵最小值",
      "变式"
    ],
    "input": "第一行 n，接下来 n 行每行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j329",
    "level": "intermediate",
    "no": 629,
    "title": "日期年内第几天 · 变式 3",
    "subtitle": "输出指定日期是这一年的第几天。",
    "brief": "输出指定日期是这一年的第几天。（变式训练：换一组输入，解法不变。）",
    "goal": "一行年、月、日。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "2024 3 3",
        "expected": "63"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "1900 3 4",
        "expected": "63"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "2001 1 3",
        "expected": "3"
      }
    ],
    "sampleStdin": "2024 3 3",
    "sampleStdout": "63",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：日期年内第几天 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "日期",
      "日期年内第几天",
      "变式"
    ],
    "input": "一行年、月、日。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j330",
    "level": "intermediate",
    "no": 630,
    "title": "时间加分钟 · 变式 3",
    "subtitle": "给一个 HH:MM 时间加上若干",
    "brief": "给一个 HH:MM 时间加上若干分钟，输出新时间。（变式训练：换一组输入，解法不变。）",
    "goal": "一行时间 HH:MM 和分钟数。；HH:MM 格式的新时间。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "09:33 48",
        "expected": "10:21"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "23:53 23",
        "expected": "00:16"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "00:03 3",
        "expected": "00:06"
      }
    ],
    "sampleStdin": "09:33 48",
    "sampleStdout": "10:21",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：时间加分钟 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "时间",
      "时间加分钟",
      "变式"
    ],
    "input": "一行时间 HH:MM 和分钟数。",
    "output": "HH:MM 格式的新时间。",
    "docs": []
  },
  {
    "id": "z144-j331",
    "level": "basic",
    "no": 631,
    "title": "数组最小值 · 变式 3",
    "subtitle": "找出数组中最小的元素。",
    "brief": "找出数组中最小的元素。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n4 5 6 7 8",
        "expected": "4"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n0 3 7 2 11 5",
        "expected": "0"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n10",
        "expected": "10"
      }
    ],
    "sampleStdin": "5\n4 5 6 7 8",
    "sampleStdout": "4",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组最小值 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组最小值",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j332",
    "level": "basic",
    "no": 632,
    "title": "数字字符个数 · 变式 3",
    "subtitle": "统计字符串中数字字符的个数。",
    "brief": "统计字符串中数字字符的个数。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "0"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "4"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "0"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "0",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数字字符个数 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "数字字符个数",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j333",
    "level": "intermediate",
    "no": 633,
    "title": "判断合数 · 变式 4",
    "subtitle": "判断整数是否为合数。",
    "brief": "判断整数是否为合数。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "16",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "11",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "104",
        "expected": "YES"
      }
    ],
    "sampleStdin": "16",
    "sampleStdout": "YES",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断合数 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "判断合数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j334",
    "level": "intermediate",
    "no": 634,
    "title": "五进制转十进制 · 变式 3",
    "subtitle": "把五进制字符串转换成十进制整数。",
    "brief": "把五进制字符串转换成十进制整数。（变式训练：换一组输入，解法不变。）",
    "goal": "一个五进制字符串。；一个十进制整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "131",
        "expected": "41"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "241",
        "expected": "71"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1001",
        "expected": "126"
      }
    ],
    "sampleStdin": "131",
    "sampleStdout": "41",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：五进制转十进制 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "进制",
      "五进制转十进制",
      "变式"
    ],
    "input": "一个五进制字符串。",
    "output": "一个十进制整数。",
    "docs": []
  },
  {
    "id": "z144-j335",
    "level": "intermediate",
    "no": 635,
    "title": "矩阵正数个数 · 变式 3",
    "subtitle": "统计矩阵中大于 0 的元素个数。",
    "brief": "统计矩阵中大于 0 的元素个数。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，接下来 n 行每行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3\n4 5 6\n7 8 9\n10 11 12",
        "expected": "9"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "2\n2 5\n6 7",
        "expected": "4"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n8",
        "expected": "1"
      }
    ],
    "sampleStdin": "3\n4 5 6\n7 8 9\n10 11 12",
    "sampleStdout": "9",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：矩阵正数个数 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "矩阵",
      "矩阵正数个数",
      "变式"
    ],
    "input": "第一行 n，接下来 n 行每行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j336",
    "level": "basic",
    "no": 636,
    "title": "季节判断 · 变式 3",
    "subtitle": "按月份输出季节：3-5 春，6-",
    "brief": "按月份输出季节：3-5 春，6-8 夏，9-11 秋，其余冬。（变式训练：换一组输入，解法不变。）",
    "goal": "一个月份。；春、夏、秋、冬之一。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "6",
        "expected": "夏"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "9",
        "expected": "秋"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "3",
        "expected": "春"
      }
    ],
    "sampleStdin": "6",
    "sampleStdout": "夏",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：季节判断 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "日期",
      "季节判断",
      "变式"
    ],
    "input": "一个月份。",
    "output": "春、夏、秋、冬之一。",
    "docs": []
  },
  {
    "id": "z144-j337",
    "level": "intermediate",
    "no": 637,
    "title": "三角形类型 · 变式 3",
    "subtitle": "判断三边构成的三角形类型：等边、",
    "brief": "判断三边构成的三角形类型：等边、等腰、普通或不是。（变式训练：换一组输入，解法不变。）",
    "goal": "一行三个正整数。；等边/等腰/普通/不是。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "6 7 8",
        "expected": "普通"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "8 8 8",
        "expected": "等边"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "4 5 6",
        "expected": "普通"
      }
    ],
    "sampleStdin": "6 7 8",
    "sampleStdout": "普通",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：三角形类型 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "逻辑",
      "三角形类型",
      "变式"
    ],
    "input": "一行三个正整数。",
    "output": "等边/等腰/普通/不是。",
    "docs": []
  },
  {
    "id": "z144-j338",
    "level": "basic",
    "no": 638,
    "title": "数组正数个数 · 变式 3",
    "subtitle": "统计数组中大于 0 的元素个数。",
    "brief": "统计数组中大于 0 的元素个数。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n4 5 6 7 8",
        "expected": "5"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n0 3 7 2 11 5",
        "expected": "5"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n10",
        "expected": "1"
      }
    ],
    "sampleStdin": "5\n4 5 6 7 8",
    "sampleStdout": "5",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组正数个数 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组正数个数",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j339",
    "level": "basic",
    "no": 639,
    "title": "空格个数 · 变式 3",
    "subtitle": "统计字符串中空格字符的个数。",
    "brief": "统计字符串中空格字符的个数。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "1"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "1"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "2"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "1",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：空格个数 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "空格个数",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j340",
    "level": "intermediate",
    "no": 640,
    "title": "十进制转七进制 · 变式 3",
    "subtitle": "把十进制非负整数转换成七进制字符",
    "brief": "把十进制非负整数转换成七进制字符串。（变式训练：换一组输入，解法不变。）",
    "goal": "一个非负整数 n。；一个七进制字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "15",
        "expected": "21"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "10",
        "expected": "13"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "103",
        "expected": "205"
      }
    ],
    "sampleStdin": "15",
    "sampleStdout": "21",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：十进制转七进制 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "进制",
      "十进制转七进制",
      "变式"
    ],
    "input": "一个非负整数 n。",
    "output": "一个七进制字符串。",
    "docs": []
  },
  {
    "id": "z144-j341",
    "level": "intermediate",
    "no": 641,
    "title": "矩阵行和 · 变式 3",
    "subtitle": "分别求矩阵每一行的元素之和。",
    "brief": "分别求矩阵每一行的元素之和。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n、m，接下来 n 行每行 m 个整数。；一行 n 个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "2 3\n4 5 6\n7 8 9",
        "expected": "15 24"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "3 2\n2 5\n6 7\n8 9",
        "expected": "7 13 17"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1 1\n10",
        "expected": "10"
      }
    ],
    "sampleStdin": "2 3\n4 5 6\n7 8 9",
    "sampleStdout": "15 24",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：矩阵行和 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "矩阵",
      "矩阵行和",
      "变式"
    ],
    "input": "第一行 n、m，接下来 n 行每行 m 个整数。",
    "output": "一行 n 个整数。",
    "docs": []
  },
  {
    "id": "z144-j342",
    "level": "intermediate",
    "no": 642,
    "title": "判断日期先后 · 变式 3",
    "subtitle": "比较两个日期，输出较早、较晚或相",
    "brief": "比较两个日期，输出较早、较晚或相同。（变式训练：换一组输入，解法不变。）",
    "goal": "两行日期，格式 YYYY MM DD。；早/晚/相同。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "2024 1 4\n2024 1 5",
        "expected": "早"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "2024 5 4\n2024 5 4",
        "expected": "相同"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "2024 1 3\n2024 1 4",
        "expected": "早"
      }
    ],
    "sampleStdin": "2024 1 4\n2024 1 5",
    "sampleStdout": "早",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断日期先后 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "日期",
      "判断日期先后",
      "变式"
    ],
    "input": "两行日期，格式 YYYY MM DD。",
    "output": "早/晚/相同。",
    "docs": []
  },
  {
    "id": "z144-j343",
    "level": "basic",
    "no": 643,
    "title": "判断点象限 · 变式 3",
    "subtitle": "判断坐标点在第几象限；在坐标轴上",
    "brief": "判断坐标点在第几象限；在坐标轴上输出 0。（变式训练：换一组输入，解法不变。）",
    "goal": "一行 x、y。；1、2、3、4 或 0。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "4 4",
        "expected": "1"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "2 5",
        "expected": "1"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "3 0",
        "expected": "0"
      }
    ],
    "sampleStdin": "4 4",
    "sampleStdout": "1",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断点象限 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "逻辑",
      "判断点象限",
      "变式"
    ],
    "input": "一行 x、y。",
    "output": "1、2、3、4 或 0。",
    "docs": []
  },
  {
    "id": "z144-j344",
    "level": "basic",
    "no": 644,
    "title": "单词个数 · 变式 3",
    "subtitle": "统计字符串中由空格分隔的单词个数",
    "brief": "统计字符串中由空格分隔的单词个数。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "2"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "2"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "3"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "2",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：单词个数 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "单词个数",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j345",
    "level": "intermediate",
    "no": 645,
    "title": "七进制转十进制 · 变式 3",
    "subtitle": "把七进制字符串转换成十进制整数。",
    "brief": "把七进制字符串转换成十进制整数。（变式训练：换一组输入，解法不变。）",
    "goal": "一个七进制字符串。；一个十进制整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "151",
        "expected": "85"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "261",
        "expected": "141"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1001",
        "expected": "344"
      }
    ],
    "sampleStdin": "151",
    "sampleStdout": "85",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：七进制转十进制 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "进制",
      "七进制转十进制",
      "变式"
    ],
    "input": "一个七进制字符串。",
    "output": "一个十进制整数。",
    "docs": []
  },
  {
    "id": "z144-j346",
    "level": "intermediate",
    "no": 646,
    "title": "矩阵行最大值 · 变式 3",
    "subtitle": "分别求矩阵每一行的最大值。",
    "brief": "分别求矩阵每一行的最大值。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n、m，接下来 n 行每行 m 个整数。；一行 n 个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "2 3\n4 5 6\n7 8 9",
        "expected": "6 9"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "3 2\n2 5\n6 7\n8 9",
        "expected": "5 7 9"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1 1\n10",
        "expected": "10"
      }
    ],
    "sampleStdin": "2 3\n4 5 6\n7 8 9",
    "sampleStdout": "6 9",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：矩阵行最大值 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "矩阵",
      "矩阵行最大值",
      "变式"
    ],
    "input": "第一行 n、m，接下来 n 行每行 m 个整数。",
    "output": "一行 n 个整数。",
    "docs": []
  },
  {
    "id": "z144-j347",
    "level": "basic",
    "no": 647,
    "title": "最短单词长度 · 变式 3",
    "subtitle": "输出字符串中最短单词的字符数。",
    "brief": "输出字符串中最短单词的字符数。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "5"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "4"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "1"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "5",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：最短单词长度 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "最短单词长度",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j348",
    "level": "intermediate",
    "no": 648,
    "title": "二进制转八进制 · 变式 3",
    "subtitle": "把二进制字符串转换成八进制字符串",
    "brief": "把二进制字符串转换成八进制字符串。（变式训练：换一组输入，解法不变。）",
    "goal": "一个二进制字符串。；一个八进制字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "10101",
        "expected": "25"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "11111",
        "expected": "37"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1000001",
        "expected": "101"
      }
    ],
    "sampleStdin": "10101",
    "sampleStdout": "25",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：二进制转八进制 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "进制",
      "二进制转八进制",
      "变式"
    ],
    "input": "一个二进制字符串。",
    "output": "一个八进制字符串。",
    "docs": []
  },
  {
    "id": "z144-j349",
    "level": "intermediate",
    "no": 649,
    "title": "矩阵列最大值 · 变式 3",
    "subtitle": "分别求矩阵每一列的最大值。",
    "brief": "分别求矩阵每一列的最大值。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n、m，接下来 n 行每行 m 个整数。；一行 m 个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "2 3\n4 5 6\n7 8 9",
        "expected": "7 8 9"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "3 2\n2 5\n6 7\n8 9",
        "expected": "8 9"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1 1\n10",
        "expected": "10"
      }
    ],
    "sampleStdin": "2 3\n4 5 6\n7 8 9",
    "sampleStdout": "7 8 9",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：矩阵列最大值 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "矩阵",
      "矩阵列最大值",
      "变式"
    ],
    "input": "第一行 n、m，接下来 n 行每行 m 个整数。",
    "output": "一行 m 个整数。",
    "docs": []
  },
  {
    "id": "z144-j350",
    "level": "basic",
    "no": 650,
    "title": "判断整数区间 · 变式 3",
    "subtitle": "判断整数 n 是否在闭区间 [l",
    "brief": "判断整数 n 是否在闭区间 [l,r] 内。（变式训练：换一组输入，解法不变。）",
    "goal": "一行 n、l、r。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "8 4 13",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "3 -2 8",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "14 4 13",
        "expected": "NO"
      }
    ],
    "sampleStdin": "8 4 13",
    "sampleStdout": "YES",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断整数区间 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "逻辑",
      "判断整数区间",
      "变式"
    ],
    "input": "一行 n、l、r。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j351",
    "level": "basic",
    "no": 651,
    "title": "数组偶数个数 · 变式 3",
    "subtitle": "统计数组中偶数的个数。",
    "brief": "统计数组中偶数的个数。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n4 5 6 7 8",
        "expected": "3"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n0 3 7 2 11 5",
        "expected": "2"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n10",
        "expected": "1"
      }
    ],
    "sampleStdin": "5\n4 5 6 7 8",
    "sampleStdout": "3",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组偶数个数 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组偶数个数",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j352",
    "level": "basic",
    "no": 652,
    "title": "指定字符出现次数 · 变式 3",
    "subtitle": "统计字符串中指定字符出现的次数。",
    "brief": "统计字符串中指定字符出现的次数。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行字符串，第二行一个字符。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "helloz\nl",
        "expected": "2"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "bananaz\na",
        "expected": "3"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "abcz\nz",
        "expected": "1"
      }
    ],
    "sampleStdin": "helloz\nl",
    "sampleStdout": "2",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：指定字符出现次数 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "计数",
      "变式"
    ],
    "input": "第一行字符串，第二行一个字符。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j353",
    "level": "intermediate",
    "no": 653,
    "title": "判断降序数 · 变式 3",
    "subtitle": "判断整数的各位数字是否从左到右不",
    "brief": "判断整数的各位数字是否从左到右不递增。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "15",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "10",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "103",
        "expected": "NO"
      }
    ],
    "sampleStdin": "15",
    "sampleStdout": "NO",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断降序数 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "判断降序数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j354",
    "level": "intermediate",
    "no": 654,
    "title": "八进制转二进制 · 变式 3",
    "subtitle": "把八进制字符串转换成二进制字符串",
    "brief": "把八进制字符串转换成二进制字符串。（变式训练：换一组输入，解法不变。）",
    "goal": "一个八进制字符串。；一个二进制字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "121",
        "expected": "1010001"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "171",
        "expected": "1111001"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "401",
        "expected": "100000001"
      }
    ],
    "sampleStdin": "121",
    "sampleStdout": "1010001",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：八进制转二进制 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "进制",
      "八进制转二进制",
      "变式"
    ],
    "input": "一个八进制字符串。",
    "output": "一个二进制字符串。",
    "docs": []
  },
  {
    "id": "z144-j355",
    "level": "intermediate",
    "no": 655,
    "title": "矩阵副对角线和 · 变式 3",
    "subtitle": "求矩阵副对角线（右上到左下）元素",
    "brief": "求矩阵副对角线（右上到左下）元素之和。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，接下来 n 行每行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3\n4 5 6\n7 8 9\n10 11 12",
        "expected": "24"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "2\n2 5\n6 7",
        "expected": "11"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n8",
        "expected": "8"
      }
    ],
    "sampleStdin": "3\n4 5 6\n7 8 9\n10 11 12",
    "sampleStdout": "24",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：矩阵副对角线和 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "矩阵",
      "矩阵副对角线和",
      "变式"
    ],
    "input": "第一行 n，接下来 n 行每行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j356",
    "level": "basic",
    "no": 656,
    "title": "数组奇数个数 · 变式 3",
    "subtitle": "统计数组中奇数的个数。",
    "brief": "统计数组中奇数的个数。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n4 5 6 7 8",
        "expected": "2"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n0 3 7 2 11 5",
        "expected": "4"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n10",
        "expected": "0"
      }
    ],
    "sampleStdin": "5\n4 5 6 7 8",
    "sampleStdout": "2",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组奇数个数 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组奇数个数",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j357",
    "level": "intermediate",
    "no": 657,
    "title": "第一个不重复字符 · 变式 3",
    "subtitle": "输出字符串中第一个只出现一次的字",
    "brief": "输出字符串中第一个只出现一次的字符；没有则输出 -1。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；一个字符或 -1。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "h"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "J"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "a"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "h",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：第一个不重复字符 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "字符串",
      "第一个不重复字符",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "一个字符或 -1。",
    "docs": []
  },
  {
    "id": "z144-j358",
    "level": "intermediate",
    "no": 658,
    "title": "判断升序数 · 变式 3",
    "subtitle": "判断整数的各位数字是否从左到右不",
    "brief": "判断整数的各位数字是否从左到右不递减。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "15",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "10",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "103",
        "expected": "NO"
      }
    ],
    "sampleStdin": "15",
    "sampleStdout": "YES",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断升序数 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "判断升序数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j359",
    "level": "intermediate",
    "no": 659,
    "title": "十六进制转二进制 · 变式 3",
    "subtitle": "把十六进制字符串转换成二进制字符",
    "brief": "把十六进制字符串转换成二进制字符串。（变式训练：换一组输入，解法不变。）",
    "goal": "一个十六进制字符串。；一个二进制字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "1A1",
        "expected": "110100001"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "FF1",
        "expected": "111111110001"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "101",
        "expected": "100000001"
      }
    ],
    "sampleStdin": "1A1",
    "sampleStdout": "110100001",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：十六进制转二进制 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "进制",
      "十六进制转二进制",
      "变式"
    ],
    "input": "一个十六进制字符串。",
    "output": "一个二进制字符串。",
    "docs": []
  },
  {
    "id": "z144-j360",
    "level": "intermediate",
    "no": 660,
    "title": "矩阵四个角和 · 变式 3",
    "subtitle": "求矩阵左上、右上、左下、右下四个",
    "brief": "求矩阵左上、右上、左下、右下四个角元素之和。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，接下来 n 行每行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3\n4 5 6\n7 8 9\n10 11 12",
        "expected": "32"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "2\n2 5\n6 7",
        "expected": "20"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n8",
        "expected": "8"
      }
    ],
    "sampleStdin": "3\n4 5 6\n7 8 9\n10 11 12",
    "sampleStdout": "32",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：矩阵四个角和 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "矩阵",
      "矩阵四个角和",
      "变式"
    ],
    "input": "第一行 n，接下来 n 行每行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j361",
    "level": "intermediate",
    "no": 661,
    "title": "数组元素乘积 · 变式 3",
    "subtitle": "求数组中所有元素的乘积。",
    "brief": "求数组中所有元素的乘积。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n4 5 6 7 8",
        "expected": "6720"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n0 3 7 2 11 5",
        "expected": "0"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n10",
        "expected": "10"
      }
    ],
    "sampleStdin": "5\n4 5 6 7 8",
    "sampleStdout": "6720",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组元素乘积 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数组",
      "数组元素乘积",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j362",
    "level": "basic",
    "no": 662,
    "title": "最后一个单词 · 变式 3",
    "subtitle": "输出字符串中最后一个单词。",
    "brief": "输出字符串中最后一个单词。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；一个单词。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "worldz"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "2026z"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "cz"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "worldz",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：最后一个单词 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "最后一个单词",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "一个单词。",
    "docs": []
  },
  {
    "id": "z144-j363",
    "level": "intermediate",
    "no": 663,
    "title": "判断哈沙德数 · 变式 6",
    "subtitle": "判断整数能否被它的数位和整除。",
    "brief": "判断整数能否被它的数位和整除。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "18",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "17",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "106",
        "expected": "NO"
      }
    ],
    "sampleStdin": "18",
    "sampleStdout": "YES",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断哈沙德数 · 变式 6\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "判断哈沙德数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j364",
    "level": "intermediate",
    "no": 664,
    "title": "二进制转十六进制 · 变式 3",
    "subtitle": "把二进制字符串转换成十六进制字符",
    "brief": "把二进制字符串转换成十六进制字符串。（变式训练：换一组输入，解法不变。）",
    "goal": "一个二进制字符串。；一个大写十六进制字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "10101",
        "expected": "15"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "11111",
        "expected": "1F"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1000001",
        "expected": "41"
      }
    ],
    "sampleStdin": "10101",
    "sampleStdout": "15",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：二进制转十六进制 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "进制",
      "二进制转十六进制",
      "变式"
    ],
    "input": "一个二进制字符串。",
    "output": "一个大写十六进制字符串。",
    "docs": []
  },
  {
    "id": "z144-j365",
    "level": "challenge",
    "no": 665,
    "title": "矩阵是否对称 · 变式 3",
    "subtitle": "判断矩阵是否关于主对角线对称。",
    "brief": "判断矩阵是否关于主对角线对称。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，接下来 n 行每行 n 个整数。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3\n4 5 6\n7 8 9\n10 11 12",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "2\n2 5\n6 7",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n8",
        "expected": "YES"
      }
    ],
    "sampleStdin": "3\n4 5 6\n7 8 9\n10 11 12",
    "sampleStdout": "NO",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：矩阵是否对称 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 230,
    "concepts": [
      "矩阵",
      "矩阵是否对称",
      "变式"
    ],
    "input": "第一行 n，接下来 n 行每行 n 个整数。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j366",
    "level": "basic",
    "no": 666,
    "title": "数组平方和 · 变式 3",
    "subtitle": "求数组中每个元素平方后的总和。",
    "brief": "求数组中每个元素平方后的总和。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n4 5 6 7 8",
        "expected": "190"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n0 3 7 2 11 5",
        "expected": "208"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n10",
        "expected": "100"
      }
    ],
    "sampleStdin": "5\n4 5 6 7 8",
    "sampleStdout": "190",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组平方和 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组平方和",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j367",
    "level": "basic",
    "no": 667,
    "title": "首字母缩写 · 变式 3",
    "subtitle": "把每个单词的首字母转成大写并拼接",
    "brief": "把每个单词的首字母转成大写并拼接输出。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；一个大写缩写。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "HW"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "J2"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "ABC"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "HW",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：首字母缩写 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "首字母缩写",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "一个大写缩写。",
    "docs": []
  },
  {
    "id": "z144-j368",
    "level": "challenge",
    "no": 668,
    "title": "判断快乐数 · 变式 6",
    "subtitle": "反复把数字换成各位平方和，判断最",
    "brief": "反复把数字换成各位平方和，判断最终能否到 1。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "18",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "13",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "106",
        "expected": "NO"
      }
    ],
    "sampleStdin": "18",
    "sampleStdout": "NO",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断快乐数 · 变式 6\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 230,
    "concepts": [
      "整数",
      "判断快乐数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j369",
    "level": "basic",
    "no": 669,
    "title": "数组绝对值和 · 变式 3",
    "subtitle": "求数组中每个元素绝对值的总和。",
    "brief": "求数组中每个元素绝对值的总和。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n4 5 6 7 8",
        "expected": "30"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n0 3 7 2 11 5",
        "expected": "28"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n10",
        "expected": "10"
      }
    ],
    "sampleStdin": "5\n4 5 6 7 8",
    "sampleStdout": "30",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组绝对值和 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组绝对值和",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j370",
    "level": "intermediate",
    "no": 670,
    "title": "判断 2 的幂 · 变式 6",
    "subtitle": "判断整数是否为 2 的正整数次幂",
    "brief": "判断整数是否为 2 的正整数次幂。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "14",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "16",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "7",
        "expected": "NO"
      }
    ],
    "sampleStdin": "14",
    "sampleStdout": "NO",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断 2 的幂 · 变式 6\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "判断 2 的幂",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j371",
    "level": "intermediate",
    "no": 671,
    "title": "矩阵每行反转 · 变式 3",
    "subtitle": "把矩阵每一行左右反转后输出。",
    "brief": "把矩阵每一行左右反转后输出。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，接下来 n 行每行 n 个整数。；n 行，每行 m 个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3\n4 5 6\n7 8 9\n10 11 12",
        "expected": "6 5 4\n9 8 7\n12 11 10"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "2\n2 5\n6 7",
        "expected": "5 2\n7 6"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n8",
        "expected": "8"
      }
    ],
    "sampleStdin": "3\n4 5 6\n7 8 9\n10 11 12",
    "sampleStdout": "6 5 4\n9 8 7\n12 11 10",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：矩阵每行反转 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "矩阵",
      "矩阵每行反转",
      "变式"
    ],
    "input": "第一行 n，接下来 n 行每行 n 个整数。",
    "output": "n 行，每行 m 个整数。",
    "docs": []
  },
  {
    "id": "z144-j372",
    "level": "basic",
    "no": 672,
    "title": "数组极差 · 变式 3",
    "subtitle": "求数组最大值与最小值的差。",
    "brief": "求数组最大值与最小值的差。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n4 5 6 7 8",
        "expected": "4"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n0 3 7 2 11 5",
        "expected": "11"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n10",
        "expected": "0"
      }
    ],
    "sampleStdin": "5\n4 5 6 7 8",
    "sampleStdout": "4",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组极差 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组极差",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j373",
    "level": "basic",
    "no": 673,
    "title": "判断 3 的倍数 · 变式 5",
    "subtitle": "判断整数是否为 3 的倍数。",
    "brief": "判断整数是否为 3 的倍数。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "17",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "12",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "105",
        "expected": "YES"
      }
    ],
    "sampleStdin": "17",
    "sampleStdout": "NO",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断 3 的倍数 · 变式 5\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "整数",
      "判断 3 的倍数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j374",
    "level": "intermediate",
    "no": 674,
    "title": "矩阵主对角线最大值 · 变式 3",
    "subtitle": "求矩阵主对角线上的最大元素。",
    "brief": "求矩阵主对角线上的最大元素。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，接下来 n 行每行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3\n4 5 6\n7 8 9\n10 11 12",
        "expected": "12"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "2\n2 5\n6 7",
        "expected": "7"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n8",
        "expected": "8"
      }
    ],
    "sampleStdin": "3\n4 5 6\n7 8 9\n10 11 12",
    "sampleStdout": "12",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：矩阵主对角线最大值 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "矩阵",
      "矩阵主对角线最大值",
      "变式"
    ],
    "input": "第一行 n，接下来 n 行每行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j375",
    "level": "intermediate",
    "no": 675,
    "title": "数组第二大值 · 变式 3",
    "subtitle": "输出数组中第二大的不同元素。",
    "brief": "输出数组中第二大的不同元素。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n4 5 6 7 8",
        "expected": "7"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n0 3 7 2 11 5",
        "expected": "7"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n10",
        "expected": "10"
      }
    ],
    "sampleStdin": "5\n4 5 6 7 8",
    "sampleStdout": "7",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组第二大值 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数组",
      "数组第二大值",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j376",
    "level": "basic",
    "no": 676,
    "title": "不同字符个数 · 变式 3",
    "subtitle": "统计字符串中不同的非空格字符个数",
    "brief": "统计字符串中不同的非空格字符个数。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "8"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "7"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "4"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "8",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：不同字符个数 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "不同字符个数",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j377",
    "level": "intermediate",
    "no": 677,
    "title": "判断互质 · 变式 3",
    "subtitle": "判断两个整数是否互质。",
    "brief": "判断两个整数是否互质。（变式训练：换一组输入，解法不变。）",
    "goal": "一行两个整数。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "15 21",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "10 8",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "103 78",
        "expected": "YES"
      }
    ],
    "sampleStdin": "15 21",
    "sampleStdout": "NO",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断互质 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数字",
      "判断互质",
      "变式"
    ],
    "input": "一行两个整数。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j378",
    "level": "intermediate",
    "no": 678,
    "title": "矩阵副对角线最大值 · 变式 3",
    "subtitle": "求矩阵副对角线上的最大元素。",
    "brief": "求矩阵副对角线上的最大元素。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，接下来 n 行每行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3\n4 5 6\n7 8 9\n10 11 12",
        "expected": "10"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "2\n2 5\n6 7",
        "expected": "6"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n8",
        "expected": "8"
      }
    ],
    "sampleStdin": "3\n4 5 6\n7 8 9\n10 11 12",
    "sampleStdout": "10",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：矩阵副对角线最大值 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "矩阵",
      "矩阵副对角线最大值",
      "变式"
    ],
    "input": "第一行 n，接下来 n 行每行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j379",
    "level": "intermediate",
    "no": 679,
    "title": "数组第二小值 · 变式 3",
    "subtitle": "输出数组中第二小的不同元素。",
    "brief": "输出数组中第二小的不同元素。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n4 5 6 7 8",
        "expected": "5"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n0 3 7 2 11 5",
        "expected": "2"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n10",
        "expected": "10"
      }
    ],
    "sampleStdin": "5\n4 5 6 7 8",
    "sampleStdout": "5",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组第二小值 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数组",
      "数组第二小值",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j380",
    "level": "intermediate",
    "no": 680,
    "title": "最高频字符 · 变式 3",
    "subtitle": "输出字符串中出现次数最多的非空格",
    "brief": "输出字符串中出现次数最多的非空格字符；并列取 ASCII 较小者。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；一个字符。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "l"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "2"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "a"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "l",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：最高频字符 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "字符串",
      "最高频字符",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "一个字符。",
    "docs": []
  },
  {
    "id": "z144-j381",
    "level": "challenge",
    "no": 681,
    "title": "判断丰数 · 变式 5",
    "subtitle": "判断整数的真因子之和是否大于它本",
    "brief": "判断整数的真因子之和是否大于它本身。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "17",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "12",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "105",
        "expected": "NO"
      }
    ],
    "sampleStdin": "17",
    "sampleStdout": "NO",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断丰数 · 变式 5\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 230,
    "concepts": [
      "整数",
      "判断丰数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j382",
    "level": "intermediate",
    "no": 682,
    "title": "矩阵每列最小值 · 变式 3",
    "subtitle": "分别求矩阵每一列的最小值。",
    "brief": "分别求矩阵每一列的最小值。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n、m，接下来 n 行每行 m 个整数。；一行 m 个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "2 3\n4 5 6\n7 8 9",
        "expected": "4 5 6"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "3 2\n2 5\n6 7\n8 9",
        "expected": "2 5"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1 1\n10",
        "expected": "10"
      }
    ],
    "sampleStdin": "2 3\n4 5 6\n7 8 9",
    "sampleStdout": "4 5 6",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：矩阵每列最小值 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "矩阵",
      "矩阵每列最小值",
      "变式"
    ],
    "input": "第一行 n、m，接下来 n 行每行 m 个整数。",
    "output": "一行 m 个整数。",
    "docs": []
  },
  {
    "id": "z144-j383",
    "level": "intermediate",
    "no": 683,
    "title": "数组频率最高元素 · 变式 3",
    "subtitle": "输出数组中出现次数最多的元素；并",
    "brief": "输出数组中出现次数最多的元素；并列时取较小的值。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n4 5 6 7 8",
        "expected": "4"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n0 3 7 2 11 5",
        "expected": "0"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n10",
        "expected": "10"
      }
    ],
    "sampleStdin": "5\n4 5 6 7 8",
    "sampleStdout": "4",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组频率最高元素 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数组",
      "数组频率最高元素",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j384",
    "level": "challenge",
    "no": 684,
    "title": "判断亏数 · 变式 5",
    "subtitle": "判断整数的真因子之和是否小于它本",
    "brief": "判断整数的真因子之和是否小于它本身。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "17",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "12",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "105",
        "expected": "YES"
      }
    ],
    "sampleStdin": "17",
    "sampleStdout": "YES",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断亏数 · 变式 5\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 230,
    "concepts": [
      "整数",
      "判断亏数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j385",
    "level": "basic",
    "no": 685,
    "title": "数组指定值出现次数 · 变式 3",
    "subtitle": "统计数组中指定值 x 出现的次数",
    "brief": "统计数组中指定值 x 出现的次数。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n、x，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5 6\n4 5 6 7 8",
        "expected": "1"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6 4\n0 3 7 2 11 5",
        "expected": "0"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "4 12\n12 11 10 9",
        "expected": "1"
      }
    ],
    "sampleStdin": "5 6\n4 5 6 7 8",
    "sampleStdout": "1",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组指定值出现次数 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "查找",
      "变式"
    ],
    "input": "第一行 n、x，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j386",
    "level": "basic",
    "no": 686,
    "title": "是否全字母 · 变式 3",
    "subtitle": "判断字符串是否只由字母组成。",
    "brief": "判断字符串是否只由字母组成。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "Helloz",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "abcz",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a1z",
        "expected": "NO"
      }
    ],
    "sampleStdin": "Helloz",
    "sampleStdout": "YES",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：是否全字母 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "是否全字母",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j387",
    "level": "intermediate",
    "no": 687,
    "title": "判断三角数 · 变式 5",
    "subtitle": "判断整数能否表示成 1+2+..",
    "brief": "判断整数能否表示成 1+2+...+k。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "15",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "12",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "13",
        "expected": "NO"
      }
    ],
    "sampleStdin": "15",
    "sampleStdout": "YES",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断三角数 · 变式 5\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "判断三角数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j388",
    "level": "intermediate",
    "no": 688,
    "title": "数组高于平均值个数 · 变式 3",
    "subtitle": "统计数组中严格大于平均值的元素个",
    "brief": "统计数组中严格大于平均值的元素个数。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n4 5 6 7 8",
        "expected": "2"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n0 3 7 2 11 5",
        "expected": "3"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n10",
        "expected": "0"
      }
    ],
    "sampleStdin": "5\n4 5 6 7 8",
    "sampleStdout": "2",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组高于平均值个数 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数组",
      "数组高于平均值个数",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j389",
    "level": "basic",
    "no": 689,
    "title": "判断两位数 · 变式 3",
    "subtitle": "判断整数是否为两位数。",
    "brief": "判断整数是否为两位数。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "15",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "10",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "103",
        "expected": "NO"
      }
    ],
    "sampleStdin": "15",
    "sampleStdout": "YES",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断两位数 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "整数",
      "判断两位数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j390",
    "level": "intermediate",
    "no": 690,
    "title": "数组整除元素个数 · 变式 3",
    "subtitle": "统计数组中能被 x 整除的元素个",
    "brief": "统计数组中能被 x 整除的元素个数。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n、x，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5 4\n4 5 6 7 8",
        "expected": "2"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6 5\n0 3 7 2 11 5",
        "expected": "2"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "4 7\n12 11 10 9",
        "expected": "0"
      }
    ],
    "sampleStdin": "5 4\n4 5 6 7 8",
    "sampleStdout": "2",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组整除元素个数 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数组",
      "查找",
      "变式"
    ],
    "input": "第一行 n、x，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j391",
    "level": "intermediate",
    "no": 691,
    "title": "连续重复最大长度 · 变式 3",
    "subtitle": "输出字符串中同一个字符连续出现的",
    "brief": "输出字符串中同一个字符连续出现的最大长度。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "2"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "1"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "1"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "2",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：连续重复最大长度 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "字符串",
      "连续重复最大长度",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j392",
    "level": "challenge",
    "no": 692,
    "title": "判断丑数 · 变式 3",
    "subtitle": "判断整数的质因数是否只包含 2、",
    "brief": "判断整数的质因数是否只包含 2、3、5。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "15",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "10",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "103",
        "expected": "NO"
      }
    ],
    "sampleStdin": "15",
    "sampleStdout": "YES",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断丑数 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 230,
    "concepts": [
      "整数",
      "判断丑数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j393",
    "level": "intermediate",
    "no": 693,
    "title": "数组首尾配对最大和 · 变式 3",
    "subtitle": "把数组首尾两两配对，输出配对和的",
    "brief": "把数组首尾两两配对，输出配对和的最大值。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n4 5 6 7 8",
        "expected": "12"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n0 3 7 2 11 5",
        "expected": "14"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n10",
        "expected": "20"
      }
    ],
    "sampleStdin": "5\n4 5 6 7 8",
    "sampleStdout": "12",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组首尾配对最大和 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数组",
      "数组首尾配对最大和",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j394",
    "level": "basic",
    "no": 694,
    "title": "字符串中字母个数 · 变式 3",
    "subtitle": "统计字符串中英文字母的总个数。",
    "brief": "统计字符串中英文字母的总个数。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "11"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "5"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "4"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "11",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：字符串中字母个数 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "字符串中字母个数",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j395",
    "level": "basic",
    "no": 695,
    "title": "数组升序排序 · 变式 3",
    "subtitle": "把数组按从小到大排序后输出。",
    "brief": "把数组按从小到大排序后输出。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一行升序排列的整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n4 5 6 7 8",
        "expected": "4 5 6 7 8"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n0 3 7 2 11 5",
        "expected": "0 2 3 5 7 11"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n10",
        "expected": "10"
      }
    ],
    "sampleStdin": "5\n4 5 6 7 8",
    "sampleStdout": "4 5 6 7 8",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组升序排序 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组升序排序",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一行升序排列的整数。",
    "docs": []
  },
  {
    "id": "z144-j396",
    "level": "basic",
    "no": 696,
    "title": "字符串转大写 · 变式 3",
    "subtitle": "把字符串中的字母全部转成大写。",
    "brief": "把字符串中的字母全部转成大写。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；转换后的字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "HELLO WORLDZ"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "JAVA 2026Z"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "A B CZ"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "HELLO WORLDZ",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：字符串转大写 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "字符串转大写",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "转换后的字符串。",
    "docs": []
  },
  {
    "id": "z144-j397",
    "level": "basic",
    "no": 697,
    "title": "数位最大值 · 变式 3",
    "subtitle": "输出整数各位数字中的最大值。",
    "brief": "输出整数各位数字中的最大值。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；一个数字字符。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "15",
        "expected": "5"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "10",
        "expected": "1"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "103",
        "expected": "3"
      }
    ],
    "sampleStdin": "15",
    "sampleStdout": "5",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数位最大值 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "整数",
      "数位最大值",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "一个数字字符。",
    "docs": []
  },
  {
    "id": "z144-j398",
    "level": "basic",
    "no": 698,
    "title": "数组降序排序 · 变式 3",
    "subtitle": "把数组按从大到小排序后输出。",
    "brief": "把数组按从大到小排序后输出。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一行降序排列的整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n4 5 6 7 8",
        "expected": "8 7 6 5 4"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n0 3 7 2 11 5",
        "expected": "11 7 5 3 2 0"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n10",
        "expected": "10"
      }
    ],
    "sampleStdin": "5\n4 5 6 7 8",
    "sampleStdout": "8 7 6 5 4",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组降序排序 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组降序排序",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一行降序排列的整数。",
    "docs": []
  },
  {
    "id": "z144-j399",
    "level": "basic",
    "no": 699,
    "title": "字符串转小写 · 变式 3",
    "subtitle": "把字符串中的字母全部转成小写。",
    "brief": "把字符串中的字母全部转成小写。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；转换后的字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "hello worldz"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "java 2026z"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "a b cz"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "hello worldz",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：字符串转小写 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "字符串转小写",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "转换后的字符串。",
    "docs": []
  },
  {
    "id": "z144-j400",
    "level": "basic",
    "no": 700,
    "title": "数位最小值 · 变式 3",
    "subtitle": "输出整数各位数字中的最小值。",
    "brief": "输出整数各位数字中的最小值。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；一个数字字符。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "15",
        "expected": "1"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "10",
        "expected": "0"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "103",
        "expected": "0"
      }
    ],
    "sampleStdin": "15",
    "sampleStdout": "1",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数位最小值 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "整数",
      "数位最小值",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "一个数字字符。",
    "docs": []
  },
  {
    "id": "z144-j401",
    "level": "intermediate",
    "no": 701,
    "title": "数组左旋 · 变式 3",
    "subtitle": "把数组整体向左旋转 k 个位置。",
    "brief": "把数组整体向左旋转 k 个位置。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n、k，第二行 n 个整数。；一行旋转后的数组。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5 2\n4 5 6 7 8",
        "expected": "6 7 8 4 5"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6 3\n0 3 7 2 11 5",
        "expected": "2 11 5 0 3 7"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "4 4\n12 11 10 9",
        "expected": "12 11 10 9"
      }
    ],
    "sampleStdin": "5 2\n4 5 6 7 8",
    "sampleStdout": "6 7 8 4 5",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组左旋 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数组",
      "参数",
      "变式"
    ],
    "input": "第一行 n、k，第二行 n 个整数。",
    "output": "一行旋转后的数组。",
    "docs": []
  },
  {
    "id": "z144-j402",
    "level": "basic",
    "no": 702,
    "title": "大小写互换 · 变式 3",
    "subtitle": "把大写字母转小写、小写字母转大写",
    "brief": "把大写字母转小写、小写字母转大写。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；转换后的字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "HELLO WORLDZ"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "jAVA 2026Z"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "A B CZ"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "HELLO WORLDZ",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：大小写互换 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "大小写互换",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "转换后的字符串。",
    "docs": []
  },
  {
    "id": "z144-j403",
    "level": "basic",
    "no": 703,
    "title": "数位个数 · 变式 3",
    "subtitle": "输出整数的十进制位数。",
    "brief": "输出整数的十进制位数。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "15",
        "expected": "2"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "10",
        "expected": "2"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "103",
        "expected": "3"
      }
    ],
    "sampleStdin": "15",
    "sampleStdout": "2",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数位个数 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "整数",
      "数位个数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j404",
    "level": "basic",
    "no": 704,
    "title": "数组右移一位 · 变式 3",
    "subtitle": "把数组整体向右移动一位，末尾元素",
    "brief": "把数组整体向右移动一位，末尾元素搬到开头。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一行移动后的数组。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n4 5 6 7 8",
        "expected": "8 4 5 6 7"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n0 3 7 2 11 5",
        "expected": "5 0 3 7 2 11"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n10",
        "expected": "10"
      }
    ],
    "sampleStdin": "5\n4 5 6 7 8",
    "sampleStdout": "8 4 5 6 7",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组右移一位 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组右移一位",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一行移动后的数组。",
    "docs": []
  },
  {
    "id": "z144-j405",
    "level": "basic",
    "no": 705,
    "title": "去除所有空格 · 变式 3",
    "subtitle": "删除字符串中的所有空格。",
    "brief": "删除字符串中的所有空格。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；删除空格后的字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "helloworldz"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "Java2026z"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "abcz"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "helloworldz",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：去除所有空格 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "去除所有空格",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "删除空格后的字符串。",
    "docs": []
  },
  {
    "id": "z144-j406",
    "level": "intermediate",
    "no": 706,
    "title": "数位偶数个数 · 变式 3",
    "subtitle": "统计整数各位数字中偶数的个数。",
    "brief": "统计整数各位数字中偶数的个数。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "15",
        "expected": "0"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "10",
        "expected": "1"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "103",
        "expected": "1"
      }
    ],
    "sampleStdin": "15",
    "sampleStdout": "0",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数位偶数个数 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "数位偶数个数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j407",
    "level": "intermediate",
    "no": 707,
    "title": "数组去重保序 · 变式 3",
    "subtitle": "删除重复元素，保留每个元素第一次",
    "brief": "删除重复元素，保留每个元素第一次出现的顺序。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一行去重后的数组。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n4 5 6 7 8",
        "expected": "4 5 6 7 8"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n0 3 7 2 11 5",
        "expected": "0 3 7 2 11 5"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n10",
        "expected": "10"
      }
    ],
    "sampleStdin": "5\n4 5 6 7 8",
    "sampleStdout": "4 5 6 7 8",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组去重保序 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数组",
      "数组去重保序",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一行去重后的数组。",
    "docs": []
  },
  {
    "id": "z144-j408",
    "level": "intermediate",
    "no": 708,
    "title": "去除所有元音 · 变式 3",
    "subtitle": "删除字符串中的 a、e、i、o、",
    "brief": "删除字符串中的 a、e、i、o、u（不区分大小写）。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；删除元音后的字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "hll wrldz"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "Jv 2026z"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": " b cz"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "hll wrldz",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：去除所有元音 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "字符串",
      "去除所有元音",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "删除元音后的字符串。",
    "docs": []
  },
  {
    "id": "z144-j409",
    "level": "intermediate",
    "no": 709,
    "title": "数位奇数个数 · 变式 3",
    "subtitle": "统计整数各位数字中奇数的个数。",
    "brief": "统计整数各位数字中奇数的个数。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "126",
        "expected": "1"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "10",
        "expected": "1"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "103",
        "expected": "2"
      }
    ],
    "sampleStdin": "126",
    "sampleStdout": "1",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数位奇数个数 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "数位奇数个数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j410",
    "level": "basic",
    "no": 710,
    "title": "数组去重排序 · 变式 3",
    "subtitle": "删除重复元素，并按从小到大排序输",
    "brief": "删除重复元素，并按从小到大排序输出。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一行去重排序后的数组。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n4 5 6 7 8",
        "expected": "4 5 6 7 8"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n0 3 7 2 11 5",
        "expected": "0 2 3 5 7 11"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n10",
        "expected": "10"
      }
    ],
    "sampleStdin": "5\n4 5 6 7 8",
    "sampleStdout": "4 5 6 7 8",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组去重排序 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组去重排序",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一行去重排序后的数组。",
    "docs": []
  },
  {
    "id": "z144-j411",
    "level": "intermediate",
    "no": 711,
    "title": "反转单词顺序 · 变式 3",
    "subtitle": "把字符串按单词倒序重新拼接。",
    "brief": "把字符串按单词倒序重新拼接。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；倒序后的字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "worldz hello"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "2026z Java"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "cz b a"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "worldz hello",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：反转单词顺序 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "字符串",
      "反转单词顺序",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "倒序后的字符串。",
    "docs": []
  },
  {
    "id": "z144-j412",
    "level": "intermediate",
    "no": 712,
    "title": "数位升序排列 · 变式 3",
    "subtitle": "把整数各位数字按从小到大重新排列",
    "brief": "把整数各位数字按从小到大重新排列。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；一个数字字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "15",
        "expected": "15"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "10",
        "expected": "01"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "103",
        "expected": "013"
      }
    ],
    "sampleStdin": "15",
    "sampleStdout": "15",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数位升序排列 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "数位升序排列",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "一个数字字符串。",
    "docs": []
  },
  {
    "id": "z144-j413",
    "level": "intermediate",
    "no": 713,
    "title": "数组后缀和 · 变式 3",
    "subtitle": "输出数组每个位置到末尾的元素之和",
    "brief": "输出数组每个位置到末尾的元素之和。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一行 n 个后缀和。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n4 5 6 7 8",
        "expected": "30 26 21 15 8"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n0 3 7 2 11 5",
        "expected": "28 28 25 18 16 5"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n10",
        "expected": "10"
      }
    ],
    "sampleStdin": "5\n4 5 6 7 8",
    "sampleStdout": "30 26 21 15 8",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组后缀和 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数组",
      "数组后缀和",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一行 n 个后缀和。",
    "docs": []
  },
  {
    "id": "z144-j414",
    "level": "intermediate",
    "no": 714,
    "title": "每个单词反转 · 变式 3",
    "subtitle": "把每个单词内部字符反转，单词顺序",
    "brief": "把每个单词内部字符反转，单词顺序不变。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；处理后的字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "olleh zdlrow"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "avaJ z6202"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "a b zc"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "olleh zdlrow",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：每个单词反转 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "字符串",
      "每个单词反转",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "处理后的字符串。",
    "docs": []
  },
  {
    "id": "z144-j415",
    "level": "intermediate",
    "no": 715,
    "title": "数位降序排列 · 变式 3",
    "subtitle": "把整数各位数字按从大到小重新排列",
    "brief": "把整数各位数字按从大到小重新排列。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；一个数字字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "15",
        "expected": "51"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "10",
        "expected": "10"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "103",
        "expected": "310"
      }
    ],
    "sampleStdin": "15",
    "sampleStdout": "51",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数位降序排列 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "数位降序排列",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "一个数字字符串。",
    "docs": []
  },
  {
    "id": "z144-j416",
    "level": "intermediate",
    "no": 716,
    "title": "数组相邻差序列 · 变式 3",
    "subtitle": "输出数组中相邻两个元素差的绝对值",
    "brief": "输出数组中相邻两个元素差的绝对值序列。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一行 n-1 个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n4 5 6 7 8",
        "expected": "1 1 1 1"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n0 3 7 2 11 5",
        "expected": "3 4 5 9 6"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "4\n12 11 10 9",
        "expected": "1 1 1"
      }
    ],
    "sampleStdin": "5\n4 5 6 7 8",
    "sampleStdout": "1 1 1 1",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组相邻差序列 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数组",
      "数组相邻差序列",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一行 n-1 个整数。",
    "docs": []
  },
  {
    "id": "z144-j417",
    "level": "basic",
    "no": 717,
    "title": "句子首字母大写 · 变式 3",
    "subtitle": "把整个字符串的第一个字母转成大写",
    "brief": "把整个字符串的第一个字母转成大写，其余保持不变。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；处理后的字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "Hello worldz"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "Java 2026z"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "A b cz"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "Hello worldz",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：句子首字母大写 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "句子首字母大写",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "处理后的字符串。",
    "docs": []
  },
  {
    "id": "z144-j418",
    "level": "intermediate",
    "no": 718,
    "title": "数位立方和 · 变式 3",
    "subtitle": "求整数各位数字的立方和。",
    "brief": "求整数各位数字的立方和。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "15",
        "expected": "126"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "10",
        "expected": "1"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "103",
        "expected": "28"
      }
    ],
    "sampleStdin": "15",
    "sampleStdout": "126",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数位立方和 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "数位立方和",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j419",
    "level": "intermediate",
    "no": 719,
    "title": "数组分块求和 · 变式 3",
    "subtitle": "把数组按 k 个一组分块，输出每",
    "brief": "把数组按 k 个一组分块，输出每一块的和。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n、k，第二行 n 个整数。；一行每块的和。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5 2\n4 5 6 7 8",
        "expected": "9 13 8"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6 3\n0 3 7 2 11 5",
        "expected": "10 18"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "4 4\n12 11 10 9",
        "expected": "42"
      }
    ],
    "sampleStdin": "5 2\n4 5 6 7 8",
    "sampleStdout": "9 13 8",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组分块求和 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数组",
      "参数",
      "变式"
    ],
    "input": "第一行 n、k，第二行 n 个整数。",
    "output": "一行每块的和。",
    "docs": []
  },
  {
    "id": "z144-j420",
    "level": "basic",
    "no": 720,
    "title": "字符间插入空格 · 变式 3",
    "subtitle": "在字符串每两个字符之间插入一个空",
    "brief": "在字符串每两个字符之间插入一个空格。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；插入空格后的字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "h e l l o   w o r l d z"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "J a v a   2 0 2 6 z"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "a   b   c z"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "h e l l o   w o r l d z",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：字符间插入空格 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "字符间插入空格",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "插入空格后的字符串。",
    "docs": []
  },
  {
    "id": "z144-j421",
    "level": "intermediate",
    "no": 721,
    "title": "数位平均值 · 变式 3",
    "subtitle": "求整数各位数字的平均值，向下取整",
    "brief": "求整数各位数字的平均值，向下取整。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "15",
        "expected": "3"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "10",
        "expected": "0"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "103",
        "expected": "1"
      }
    ],
    "sampleStdin": "15",
    "sampleStdout": "3",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数位平均值 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "数位平均值",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j422",
    "level": "intermediate",
    "no": 722,
    "title": "数组合并排序 · 变式 3",
    "subtitle": "把两个数组的元素合并后按从小到大",
    "brief": "把两个数组的元素合并后按从小到大排序输出。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数；第三行 m，第四行 m 个整数。；一行合并排序后的数组。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3\n4 5 6\n3\n7 8 9",
        "expected": "4 5 6 7 8 9"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "4\n2 3 5 6\n4\n8 4 3 1",
        "expected": "1 2 3 3 4 5 6 8"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n10\n1\n11",
        "expected": "10 11"
      }
    ],
    "sampleStdin": "3\n4 5 6\n3\n7 8 9",
    "sampleStdout": "4 5 6 7 8 9",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组合并排序 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数组",
      "双数组",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数；第三行 m，第四行 m 个整数。",
    "output": "一行合并排序后的数组。",
    "docs": []
  },
  {
    "id": "z144-j423",
    "level": "basic",
    "no": 723,
    "title": "字符串重复 · 变式 3",
    "subtitle": "把字符串重复 n 次后输出。",
    "brief": "把字符串重复 n 次后输出。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行字符串，第二行整数 n。；重复后的字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "abz\n6",
        "expected": "abzabzabzabzabzabz"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "xz\n4",
        "expected": "xzxzxzxz"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "helloz\n5",
        "expected": "hellozhellozhellozhellozhelloz"
      }
    ],
    "sampleStdin": "abz\n6",
    "sampleStdout": "abzabzabzabzabzabz",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：字符串重复 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "字符串重复",
      "变式"
    ],
    "input": "第一行字符串，第二行整数 n。",
    "output": "重复后的字符串。",
    "docs": []
  },
  {
    "id": "z144-j424",
    "level": "intermediate",
    "no": 724,
    "title": "数位零的个数 · 变式 3",
    "subtitle": "统计整数各位数字中 0 的个数。",
    "brief": "统计整数各位数字中 0 的个数。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "15",
        "expected": "0"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "10",
        "expected": "1"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "103",
        "expected": "1"
      }
    ],
    "sampleStdin": "15",
    "sampleStdout": "0",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数位零的个数 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "数位零的个数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j425",
    "level": "intermediate",
    "no": 725,
    "title": "数组对应相加 · 变式 3",
    "subtitle": "两个等长数组对应位置相加，输出结",
    "brief": "两个等长数组对应位置相加，输出结果数组。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数；第三行 m，第四行 m 个整数。；一行结果数组。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3\n4 5 6\n3\n7 8 9",
        "expected": "11 13 15"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "4\n2 3 5 6\n4\n8 4 3 1",
        "expected": "10 7 8 7"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n10\n1\n11",
        "expected": "21"
      }
    ],
    "sampleStdin": "3\n4 5 6\n3\n7 8 9",
    "sampleStdout": "11 13 15",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组对应相加 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数组",
      "双数组",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数；第三行 m，第四行 m 个整数。",
    "output": "一行结果数组。",
    "docs": []
  },
  {
    "id": "z144-j426",
    "level": "intermediate",
    "no": 726,
    "title": "替换子串 · 变式 3",
    "subtitle": "把文本中所有旧子串替换成新子串。",
    "brief": "把文本中所有旧子串替换成新子串。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行文本，第二行旧子串，第三行新子串。；替换后的文本。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "helloX\nl\nLY",
        "expected": "heLYLYoX"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "bananaX\na\noY",
        "expected": "boYnoYnoYX"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "abcX\nx\nyY",
        "expected": "abcX"
      }
    ],
    "sampleStdin": "helloX\nl\nLY",
    "sampleStdout": "heLYLYoX",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：替换子串 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "字符串",
      "替换子串",
      "变式"
    ],
    "input": "第一行文本，第二行旧子串，第三行新子串。",
    "output": "替换后的文本。",
    "docs": []
  },
  {
    "id": "z144-j427",
    "level": "intermediate",
    "no": 727,
    "title": "数位九的个数 · 变式 3",
    "subtitle": "统计整数各位数字中 9 的个数。",
    "brief": "统计整数各位数字中 9 的个数。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "102",
        "expected": "0"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "10",
        "expected": "0"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "912",
        "expected": "1"
      }
    ],
    "sampleStdin": "102",
    "sampleStdout": "0",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数位九的个数 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "数位九的个数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j428",
    "level": "intermediate",
    "no": 728,
    "title": "数组对应相乘 · 变式 3",
    "subtitle": "两个等长数组对应位置相乘，输出结",
    "brief": "两个等长数组对应位置相乘，输出结果数组。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数；第三行 m，第四行 m 个整数。；一行结果数组。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3\n4 5 6\n3\n7 8 9",
        "expected": "28 40 54"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "4\n2 3 5 6\n4\n8 4 3 1",
        "expected": "16 12 15 6"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n10\n1\n11",
        "expected": "110"
      }
    ],
    "sampleStdin": "3\n4 5 6\n3\n7 8 9",
    "sampleStdout": "28 40 54",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组对应相乘 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数组",
      "双数组",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数；第三行 m，第四行 m 个整数。",
    "output": "一行结果数组。",
    "docs": []
  },
  {
    "id": "z144-j429",
    "level": "basic",
    "no": 729,
    "title": "截取前 n 个字符 · 变式 3",
    "subtitle": "输出字符串的前 n 个字符；不足",
    "brief": "输出字符串的前 n 个字符；不足 n 个时输出全部。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串和一个整数 n。；截取结果。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "helloz 5",
        "expected": "hello"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "abcz 4",
        "expected": "abcz"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "worldz 8",
        "expected": "worldz"
      }
    ],
    "sampleStdin": "helloz 5",
    "sampleStdout": "hello",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：截取前 n 个字符 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "截取前 n 个字符",
      "变式"
    ],
    "input": "一行字符串和一个整数 n。",
    "output": "截取结果。",
    "docs": []
  },
  {
    "id": "z144-j430",
    "level": "intermediate",
    "no": 730,
    "title": "删除数位零 · 变式 3",
    "subtitle": "删除整数中的所有数字 0 后输出",
    "brief": "删除整数中的所有数字 0 后输出。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；一个数字字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "15",
        "expected": "15"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "10",
        "expected": "1"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "103",
        "expected": "13"
      }
    ],
    "sampleStdin": "15",
    "sampleStdout": "15",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：删除数位零 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "删除数位零",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "一个数字字符串。",
    "docs": []
  },
  {
    "id": "z144-j431",
    "level": "intermediate",
    "no": 731,
    "title": "数组差集 · 变式 3",
    "subtitle": "输出只属于 A、不属于 B 的不",
    "brief": "输出只属于 A、不属于 B 的不同元素，按升序排列。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数；第三行 m，第四行 m 个整数。；一行差集元素；为空输出 -1。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3\n4 5 6\n3\n7 8 9",
        "expected": "4 5 6"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "4\n2 3 5 6\n4\n8 4 3 1",
        "expected": "2 5 6"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n10\n1\n11",
        "expected": "10"
      }
    ],
    "sampleStdin": "3\n4 5 6\n3\n7 8 9",
    "sampleStdout": "4 5 6",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组差集 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数组",
      "双数组",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数；第三行 m，第四行 m 个整数。",
    "output": "一行差集元素；为空输出 -1。",
    "docs": []
  },
  {
    "id": "z144-j432",
    "level": "basic",
    "no": 732,
    "title": "截取后 n 个字符 · 变式 3",
    "subtitle": "输出字符串的后 n 个字符；不足",
    "brief": "输出字符串的后 n 个字符；不足 n 个时输出全部。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串和一个整数 n。；截取结果。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "helloz 5",
        "expected": "elloz"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "abcz 4",
        "expected": "abcz"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "worldz 8",
        "expected": "worldz"
      }
    ],
    "sampleStdin": "helloz 5",
    "sampleStdout": "elloz",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：截取后 n 个字符 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "截取后 n 个字符",
      "变式"
    ],
    "input": "一行字符串和一个整数 n。",
    "output": "截取结果。",
    "docs": []
  },
  {
    "id": "z144-j433",
    "level": "intermediate",
    "no": 733,
    "title": "数位替换 · 变式 3",
    "subtitle": "把整数中所有数字 a 替换成 b",
    "brief": "把整数中所有数字 a 替换成 b。（变式训练：换一组输入，解法不变。）",
    "goal": "一行三个整数 n、a、b。；替换后的数字字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "12348 5 12",
        "expected": "12348"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "103 3 10",
        "expected": "1010"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1002 12 4",
        "expected": "1002"
      }
    ],
    "sampleStdin": "12348 5 12",
    "sampleStdout": "12348",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数位替换 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数字",
      "数位替换",
      "变式"
    ],
    "input": "一行三个整数 n、a、b。",
    "output": "替换后的数字字符串。",
    "docs": []
  },
  {
    "id": "z144-j434",
    "level": "challenge",
    "no": 734,
    "title": "数组对称差 · 变式 3",
    "subtitle": "输出只出现在 A 或 B 其中一",
    "brief": "输出只出现在 A 或 B 其中一个数组中的不同元素，按升序排列。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数；第三行 m，第四行 m 个整数。；一行对称差元素；为空输出 -1。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3\n4 5 6\n3\n7 8 9",
        "expected": "4 5 6 7 8 9"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "4\n2 3 5 6\n4\n8 4 3 1",
        "expected": "1 2 4 5 6 8"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n10\n1\n11",
        "expected": "10 11"
      }
    ],
    "sampleStdin": "3\n4 5 6\n3\n7 8 9",
    "sampleStdout": "4 5 6 7 8 9",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组对称差 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 230,
    "concepts": [
      "数组",
      "双数组",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数；第三行 m，第四行 m 个整数。",
    "output": "一行对称差元素；为空输出 -1。",
    "docs": []
  },
  {
    "id": "z144-j435",
    "level": "basic",
    "no": 735,
    "title": "左补零 · 变式 3",
    "subtitle": "把数字字符串左补 0，直到长度达",
    "brief": "把数字字符串左补 0，直到长度达到 n。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行数字字符串，第二行整数 n。；补零后的字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "77\n6",
        "expected": "000077"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "1237\n8",
        "expected": "00001237"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "07\n4",
        "expected": "0007"
      }
    ],
    "sampleStdin": "77\n6",
    "sampleStdout": "000077",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：左补零 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "左补零",
      "变式"
    ],
    "input": "第一行数字字符串，第二行整数 n。",
    "output": "补零后的字符串。",
    "docs": []
  },
  {
    "id": "z144-j436",
    "level": "basic",
    "no": 736,
    "title": "数位和奇偶 · 变式 3",
    "subtitle": "判断整数各位数字之和是偶数还是奇",
    "brief": "判断整数各位数字之和是偶数还是奇数。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；偶数输出 YES，否则 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "15",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "10",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "23",
        "expected": "NO"
      }
    ],
    "sampleStdin": "15",
    "sampleStdout": "YES",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数位和奇偶 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "整数",
      "数位和奇偶",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "偶数输出 YES，否则 NO。",
    "docs": []
  },
  {
    "id": "z144-j437",
    "level": "intermediate",
    "no": 737,
    "title": "数组唯一元素 · 变式 3",
    "subtitle": "按原顺序输出只出现一次的元素。",
    "brief": "按原顺序输出只出现一次的元素。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一行只出现一次的元素。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n4 5 5 6 6",
        "expected": "4"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n0 3 7 2 11 5",
        "expected": "0 3 7 2 11 5"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "4\n10 10 11 12",
        "expected": "11 12"
      }
    ],
    "sampleStdin": "5\n4 5 5 6 6",
    "sampleStdout": "4",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组唯一元素 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数组",
      "数组唯一元素",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一行只出现一次的元素。",
    "docs": []
  },
  {
    "id": "z144-j438",
    "level": "intermediate",
    "no": 738,
    "title": "删除指定子串 · 变式 3",
    "subtitle": "删除文本中所有指定的子串。",
    "brief": "删除文本中所有指定的子串。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行文本，第二行要删除的子串。；删除后的文本。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "helloX\nll",
        "expected": "heoX"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "bananaX\na",
        "expected": "bnnX"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "abcX\nz",
        "expected": "abcX"
      }
    ],
    "sampleStdin": "helloX\nll",
    "sampleStdout": "heoX",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：删除指定子串 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "字符串",
      "删除指定子串",
      "变式"
    ],
    "input": "第一行文本，第二行要删除的子串。",
    "output": "删除后的文本。",
    "docs": []
  },
  {
    "id": "z144-j439",
    "level": "basic",
    "no": 739,
    "title": "拼接两个数 · 变式 3",
    "subtitle": "把两个非负整数按先后顺序拼接成一",
    "brief": "把两个非负整数按先后顺序拼接成一个新数。（变式训练：换一组输入，解法不变。）",
    "goal": "一行两个整数。；拼接后的数字字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "15 37",
        "expected": "1537"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "10 3",
        "expected": "103"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "103 203",
        "expected": "103203"
      }
    ],
    "sampleStdin": "15 37",
    "sampleStdout": "1537",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：拼接两个数 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数字",
      "拼接两个数",
      "变式"
    ],
    "input": "一行两个整数。",
    "output": "拼接后的数字字符串。",
    "docs": []
  },
  {
    "id": "z144-j440",
    "level": "basic",
    "no": 740,
    "title": "数组是否递增 · 变式 3",
    "subtitle": "判断数组是否严格递增。",
    "brief": "判断数组是否严格递增。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n4 5 6 7 8",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n0 3 7 2 11 5",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n10",
        "expected": "YES"
      }
    ],
    "sampleStdin": "5\n4 5 6 7 8",
    "sampleStdout": "YES",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组是否递增 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组是否递增",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j441",
    "level": "challenge",
    "no": 741,
    "title": "双阶乘 · 变式 3",
    "subtitle": "求 n 的双阶乘 n!!，即不超",
    "brief": "求 n 的双阶乘 n!!，即不超过 n 的同奇偶正整数乘积。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "15",
        "expected": "2027025"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "10",
        "expected": "3840"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "13",
        "expected": "135135"
      }
    ],
    "sampleStdin": "15",
    "sampleStdout": "2027025",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：双阶乘 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 230,
    "concepts": [
      "整数",
      "双阶乘",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j442",
    "level": "basic",
    "no": 742,
    "title": "数组是否回文 · 变式 3",
    "subtitle": "判断数组正着读和反着读是否相同。",
    "brief": "判断数组正着读和反着读是否相同。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n4 5 6 7 8",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n0 3 7 2 11 5",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n10",
        "expected": "YES"
      }
    ],
    "sampleStdin": "5\n4 5 6 7 8",
    "sampleStdout": "NO",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组是否回文 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组是否回文",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j443",
    "level": "basic",
    "no": 743,
    "title": "三角形数 · 变式 3",
    "subtitle": "求第 n 个三角形数 1+2+.",
    "brief": "求第 n 个三角形数 1+2+...+n。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "15",
        "expected": "120"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "10",
        "expected": "55"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "103",
        "expected": "5356"
      }
    ],
    "sampleStdin": "15",
    "sampleStdout": "120",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：三角形数 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "整数",
      "三角形数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j444",
    "level": "basic",
    "no": 744,
    "title": "数组最大值位置 · 变式 3",
    "subtitle": "输出数组中最大值第一次出现的位置",
    "brief": "输出数组中最大值第一次出现的位置（从 1 开始）。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n4 5 6 7 8",
        "expected": "5"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n0 3 7 2 11 5",
        "expected": "5"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n10",
        "expected": "1"
      }
    ],
    "sampleStdin": "5\n4 5 6 7 8",
    "sampleStdout": "5",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组最大值位置 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组最大值位置",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j445",
    "level": "basic",
    "no": 745,
    "title": "判断两个字符串长度差 · 变式 3",
    "subtitle": "输出两个字符串长度差的绝对值。",
    "brief": "输出两个字符串长度差的绝对值。（变式训练：换一组输入，解法不变。）",
    "goal": "两行字符串。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "helloz\nworldq",
        "expected": "0"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "az\nabcq",
        "expected": "2"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "samez\nsameq",
        "expected": "0"
      }
    ],
    "sampleStdin": "helloz\nworldq",
    "sampleStdout": "0",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断两个字符串长度差 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "判断两个字符串长度差",
      "变式"
    ],
    "input": "两行字符串。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j446",
    "level": "intermediate",
    "no": 746,
    "title": "平方数序列和 · 变式 3",
    "subtitle": "求 1²+2²+...+n²。",
    "brief": "求 1²+2²+...+n²。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "15",
        "expected": "1240"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "10",
        "expected": "385"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "103",
        "expected": "369564"
      }
    ],
    "sampleStdin": "15",
    "sampleStdout": "1240",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：平方数序列和 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "平方数序列和",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j447",
    "level": "basic",
    "no": 747,
    "title": "数组最小值位置 · 变式 3",
    "subtitle": "输出数组中最小值第一次出现的位置",
    "brief": "输出数组中最小值第一次出现的位置（从 1 开始）。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n6 4 5 7 8",
        "expected": "2"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n0 3 7 2 11 5",
        "expected": "1"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "4\n12 11 10 9",
        "expected": "4"
      }
    ],
    "sampleStdin": "5\n6 4 5 7 8",
    "sampleStdout": "2",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组最小值位置 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组最小值位置",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j448",
    "level": "intermediate",
    "no": 748,
    "title": "立方数序列和 · 变式 3",
    "subtitle": "求 1³+2³+...+n³。",
    "brief": "求 1³+2³+...+n³。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "15",
        "expected": "14400"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "10",
        "expected": "3025"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "103",
        "expected": "28686736"
      }
    ],
    "sampleStdin": "15",
    "sampleStdout": "14400",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：立方数序列和 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "立方数序列和",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j449",
    "level": "intermediate",
    "no": 749,
    "title": "数组奇偶重排 · 变式 3",
    "subtitle": "把所有奇数移到前面、偶数移到后面",
    "brief": "把所有奇数移到前面、偶数移到后面，保持各自相对顺序。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一行重排后的数组。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n4 5 6 7 8",
        "expected": "5 7 4 6 8"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n0 3 7 2 11 5",
        "expected": "3 7 11 5 0 2"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n10",
        "expected": "10"
      }
    ],
    "sampleStdin": "5\n4 5 6 7 8",
    "sampleStdout": "5 7 4 6 8",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组奇偶重排 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数组",
      "数组奇偶重排",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一行重排后的数组。",
    "docs": []
  },
  {
    "id": "z144-j450",
    "level": "intermediate",
    "no": 750,
    "title": "2 的幂次和 · 变式 3",
    "subtitle": "求 2⁰+2¹+...+2ⁿ。",
    "brief": "求 2⁰+2¹+...+2ⁿ。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "15",
        "expected": "65535"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "10",
        "expected": "2047"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "23",
        "expected": "16777215"
      }
    ],
    "sampleStdin": "15",
    "sampleStdout": "65535",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：2 的幂次和 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "2 的幂次和",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j451",
    "level": "basic",
    "no": 751,
    "title": "判断数组包含元素 · 变式 3",
    "subtitle": "判断数组是否包含指定值 x。",
    "brief": "判断数组是否包含指定值 x。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n、x，第二行 n 个整数。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5 6\n4 5 6 7 8",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6 12\n0 3 7 2 11 5",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "4 10\n12 11 10 9",
        "expected": "YES"
      }
    ],
    "sampleStdin": "5 6\n4 5 6 7 8",
    "sampleStdout": "YES",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断数组包含元素 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "查找",
      "变式"
    ],
    "input": "第一行 n、x，第二行 n 个整数。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j452",
    "level": "intermediate",
    "no": 752,
    "title": "交替和 · 变式 3",
    "subtitle": "求 1-2+3-4+...+(-",
    "brief": "求 1-2+3-4+...+(-1)ⁿ⁺¹n。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "15",
        "expected": "8"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "10",
        "expected": "-5"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "103",
        "expected": "52"
      }
    ],
    "sampleStdin": "15",
    "sampleStdout": "8",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：交替和 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "交替和",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j453",
    "level": "challenge",
    "no": 753,
    "title": "斐波那契模 · 变式 3",
    "subtitle": "求第 n 个斐波那契数对 100",
    "brief": "求第 n 个斐波那契数对 1000 取模的结果（F₁=1，F₂=1）。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "15",
        "expected": "610"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "10",
        "expected": "55"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "103",
        "expected": "277"
      }
    ],
    "sampleStdin": "15",
    "sampleStdout": "610",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：斐波那契模 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 230,
    "concepts": [
      "整数",
      "斐波那契模",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j454",
    "level": "challenge",
    "no": 754,
    "title": "卡特兰数 · 变式 3",
    "subtitle": "求第 n 个卡特兰数 Cₙ。",
    "brief": "求第 n 个卡特兰数 Cₙ。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "13",
        "expected": "742900"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "10",
        "expected": "16796"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "15",
        "expected": "9694845"
      }
    ],
    "sampleStdin": "13",
    "sampleStdout": "742900",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：卡特兰数 · 变式 3\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 230,
    "concepts": [
      "整数",
      "卡特兰数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j455",
    "level": "basic",
    "no": 755,
    "title": "数组元素和 · 变式 4",
    "subtitle": "求数组中所有元素的和。",
    "brief": "求数组中所有元素的和。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n5 6 7 8 9",
        "expected": "35"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n1 4 8 3 12 6",
        "expected": "34"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n11",
        "expected": "11"
      }
    ],
    "sampleStdin": "5\n5 6 7 8 9",
    "sampleStdout": "35",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组元素和 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组元素和",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j456",
    "level": "basic",
    "no": 756,
    "title": "字符串长度 · 变式 4",
    "subtitle": "输出字符串的字符个数。",
    "brief": "输出字符串的字符个数。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "12"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "10"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "6"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "12",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：字符串长度 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "字符串长度",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j457",
    "level": "basic",
    "no": 757,
    "title": "判断偶数 · 变式 4",
    "subtitle": "判断整数是否为偶数。",
    "brief": "判断整数是否为偶数。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "16",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "11",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "104",
        "expected": "YES"
      }
    ],
    "sampleStdin": "16",
    "sampleStdout": "YES",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断偶数 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "整数",
      "判断偶数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j458",
    "level": "intermediate",
    "no": 758,
    "title": "十进制转三进制 · 变式 4",
    "subtitle": "把十进制非负整数转换成三进制字符",
    "brief": "把十进制非负整数转换成三进制字符串。（变式训练：换一组输入，解法不变。）",
    "goal": "一个非负整数 n。；一个三进制字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "16",
        "expected": "121"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "11",
        "expected": "102"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "104",
        "expected": "10212"
      }
    ],
    "sampleStdin": "16",
    "sampleStdout": "121",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：十进制转三进制 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "进制",
      "十进制转三进制",
      "变式"
    ],
    "input": "一个非负整数 n。",
    "output": "一个三进制字符串。",
    "docs": []
  },
  {
    "id": "z144-j459",
    "level": "intermediate",
    "no": 759,
    "title": "矩阵元素和 · 变式 4",
    "subtitle": "求矩阵所有元素的和。",
    "brief": "求矩阵所有元素的和。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，接下来 n 行每行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3\n5 6 7\n8 9 10\n11 12 13",
        "expected": "81"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "2\n3 6\n7 8",
        "expected": "24"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n9",
        "expected": "9"
      }
    ],
    "sampleStdin": "3\n5 6 7\n8 9 10\n11 12 13",
    "sampleStdout": "81",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：矩阵元素和 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "矩阵",
      "矩阵元素和",
      "变式"
    ],
    "input": "第一行 n，接下来 n 行每行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j460",
    "level": "basic",
    "no": 760,
    "title": "等差数列第 n 项 · 变式 4",
    "subtitle": "已知首项 a、公差 d，求第 n",
    "brief": "已知首项 a、公差 d，求第 n 项。（变式训练：换一组输入，解法不变。）",
    "goal": "一行 a、d、n。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "6 7 9",
        "expected": "62"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "5 3 8",
        "expected": "26"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "14 4 11",
        "expected": "54"
      }
    ],
    "sampleStdin": "6 7 9",
    "sampleStdout": "62",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：等差数列第 n 项 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数列",
      "等差数列第 n 项",
      "变式"
    ],
    "input": "一行 a、d、n。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j461",
    "level": "basic",
    "no": 761,
    "title": "分钟转小时分钟 · 变式 4",
    "subtitle": "把分钟数转换成“小时和分钟”的形",
    "brief": "把分钟数转换成“小时和分钟”的形式。（变式训练：换一组输入，解法不变。）",
    "goal": "一个非负整数，表示分钟数。；形如 1小时30分钟。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "94",
        "expected": "1小时34分钟"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "63",
        "expected": "1小时3分钟"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "3665",
        "expected": "61小时5分钟"
      }
    ],
    "sampleStdin": "94",
    "sampleStdout": "1小时34分钟",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：分钟转小时分钟 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "时间",
      "分钟转小时分钟",
      "变式"
    ],
    "input": "一个非负整数，表示分钟数。",
    "output": "形如 1小时30分钟。",
    "docs": []
  },
  {
    "id": "z144-j462",
    "level": "basic",
    "no": 762,
    "title": "判断字符类型 · 变式 6",
    "subtitle": "判断一个字符是大写字母、小写字母",
    "brief": "判断一个字符是大写字母、小写字母、数字还是其他。（变式训练：换一组输入，解法不变。）",
    "goal": "一个字符。；大写字母/小写字母/数字/其他。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "Q",
        "expected": "大写字母"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Q",
        "expected": "大写字母"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "x",
        "expected": "小写字母"
      }
    ],
    "sampleStdin": "Q",
    "sampleStdout": "大写字母",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断字符类型 · 变式 6\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符",
      "判断字符类型",
      "变式"
    ],
    "input": "一个字符。",
    "output": "大写字母/小写字母/数字/其他。",
    "docs": []
  },
  {
    "id": "z144-j463",
    "level": "challenge",
    "no": 763,
    "title": "三个数最大公约数 · 变式 4",
    "subtitle": "求三个正整数的最大公约数。",
    "brief": "求三个正整数的最大公约数。（变式训练：换一组输入，解法不变。）",
    "goal": "一行三个正整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "16 22 28",
        "expected": "2"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "11 9 7",
        "expected": "1"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "104 79 54",
        "expected": "1"
      }
    ],
    "sampleStdin": "16 22 28",
    "sampleStdout": "2",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：三个数最大公约数 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 230,
    "concepts": [
      "数论",
      "三个数最大公约数",
      "变式"
    ],
    "input": "一行三个正整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j464",
    "level": "basic",
    "no": 764,
    "title": "数组平均值 · 变式 4",
    "subtitle": "求数组所有元素的整数平均值，向下",
    "brief": "求数组所有元素的整数平均值，向下取整。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n5 6 7 8 9",
        "expected": "7"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n1 4 8 3 12 6",
        "expected": "5"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n11",
        "expected": "11"
      }
    ],
    "sampleStdin": "5\n5 6 7 8 9",
    "sampleStdout": "7",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组平均值 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组平均值",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j465",
    "level": "basic",
    "no": 765,
    "title": "大写字母个数 · 变式 4",
    "subtitle": "统计字符串中大写字母的个数。",
    "brief": "统计字符串中大写字母的个数。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "0"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "1"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "0"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "0",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：大写字母个数 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "大写字母个数",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j466",
    "level": "basic",
    "no": 766,
    "title": "判断正数 · 变式 4",
    "subtitle": "判断整数是否大于 0。",
    "brief": "判断整数是否大于 0。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "-8",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "4",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "104",
        "expected": "YES"
      }
    ],
    "sampleStdin": "-8",
    "sampleStdout": "NO",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断正数 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "整数",
      "判断正数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j467",
    "level": "intermediate",
    "no": 767,
    "title": "三进制转十进制 · 变式 4",
    "subtitle": "把三进制字符串转换成十进制整数。",
    "brief": "把三进制字符串转换成十进制整数。（变式训练：换一组输入，解法不变。）",
    "goal": "一个三进制字符串。；一个十进制整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "121",
        "expected": "16"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "211",
        "expected": "22"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1001",
        "expected": "28"
      }
    ],
    "sampleStdin": "121",
    "sampleStdout": "16",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：三进制转十进制 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "进制",
      "三进制转十进制",
      "变式"
    ],
    "input": "一个三进制字符串。",
    "output": "一个十进制整数。",
    "docs": []
  },
  {
    "id": "z144-j468",
    "level": "intermediate",
    "no": 768,
    "title": "矩阵最大值 · 变式 4",
    "subtitle": "求矩阵中的最大元素。",
    "brief": "求矩阵中的最大元素。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，接下来 n 行每行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3\n5 6 7\n8 9 10\n11 12 13",
        "expected": "13"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "2\n3 6\n7 8",
        "expected": "8"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n9",
        "expected": "9"
      }
    ],
    "sampleStdin": "3\n5 6 7\n8 9 10\n11 12 13",
    "sampleStdout": "13",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：矩阵最大值 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "矩阵",
      "矩阵最大值",
      "变式"
    ],
    "input": "第一行 n，接下来 n 行每行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j469",
    "level": "intermediate",
    "no": 769,
    "title": "等比数列第 n 项 · 变式 4",
    "subtitle": "已知首项 a、公比 r，求第 n",
    "brief": "已知首项 a、公比 r，求第 n 项。（变式训练：换一组输入，解法不变。）",
    "goal": "一行 a、r、n。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "6 7 8",
        "expected": "4941258"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "5 6 14",
        "expected": "65303470080"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "9 5 7",
        "expected": "140625"
      }
    ],
    "sampleStdin": "6 7 8",
    "sampleStdout": "4941258",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：等比数列第 n 项 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数列",
      "等比数列第 n 项",
      "变式"
    ],
    "input": "一行 a、r、n。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j470",
    "level": "intermediate",
    "no": 770,
    "title": "星期几 · 变式 4",
    "subtitle": "输出指定日期是星期几，用 1 到",
    "brief": "输出指定日期是星期几，用 1 到 7 表示周一到周日。（变式训练：换一组输入，解法不变。）",
    "goal": "一行年、月、日。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "2024 3 4",
        "expected": "1"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "1900 3 5",
        "expected": "1"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "2001 1 4",
        "expected": "4"
      }
    ],
    "sampleStdin": "2024 3 4",
    "sampleStdout": "1",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：星期几 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "日期",
      "星期几",
      "变式"
    ],
    "input": "一行年、月、日。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j471",
    "level": "intermediate",
    "no": 771,
    "title": "两个时间相差分钟 · 变式 4",
    "subtitle": "求同一天内从第一个时间到第二个时",
    "brief": "求同一天内从第一个时间到第二个时间经过的分钟数。（变式训练：换一组输入，解法不变。）",
    "goal": "两行时间，格式 HH:MM。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "09:34\n11:19",
        "expected": "105"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "23:54\n00:24",
        "expected": "30"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "00:04\n00:04",
        "expected": "0"
      }
    ],
    "sampleStdin": "09:34\n11:19",
    "sampleStdout": "105",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：两个时间相差分钟 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "时间",
      "两个时间相差分钟",
      "变式"
    ],
    "input": "两行时间，格式 HH:MM。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j472",
    "level": "basic",
    "no": 772,
    "title": "数组最大值 · 变式 4",
    "subtitle": "找出数组中最大的元素。",
    "brief": "找出数组中最大的元素。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n5 6 7 8 9",
        "expected": "9"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n1 4 8 3 12 6",
        "expected": "12"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n11",
        "expected": "11"
      }
    ],
    "sampleStdin": "5\n5 6 7 8 9",
    "sampleStdout": "9",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组最大值 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组最大值",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j473",
    "level": "basic",
    "no": 773,
    "title": "小写字母个数 · 变式 4",
    "subtitle": "统计字符串中小写字母的个数。",
    "brief": "统计字符串中小写字母的个数。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "11"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "4"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "4"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "11",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：小写字母个数 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "小写字母个数",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j474",
    "level": "intermediate",
    "no": 774,
    "title": "判断质数 · 变式 5",
    "subtitle": "判断整数是否为质数。",
    "brief": "判断整数是否为质数。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "17",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "12",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "105",
        "expected": "NO"
      }
    ],
    "sampleStdin": "17",
    "sampleStdout": "YES",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断质数 · 变式 5\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "判断质数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j475",
    "level": "intermediate",
    "no": 775,
    "title": "十进制转五进制 · 变式 4",
    "subtitle": "把十进制非负整数转换成五进制字符",
    "brief": "把十进制非负整数转换成五进制字符串。（变式训练：换一组输入，解法不变。）",
    "goal": "一个非负整数 n。；一个五进制字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "16",
        "expected": "31"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "11",
        "expected": "21"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "104",
        "expected": "404"
      }
    ],
    "sampleStdin": "16",
    "sampleStdout": "31",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：十进制转五进制 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "进制",
      "十进制转五进制",
      "变式"
    ],
    "input": "一个非负整数 n。",
    "output": "一个五进制字符串。",
    "docs": []
  },
  {
    "id": "z144-j476",
    "level": "intermediate",
    "no": 776,
    "title": "矩阵最小值 · 变式 4",
    "subtitle": "求矩阵中的最小元素。",
    "brief": "求矩阵中的最小元素。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，接下来 n 行每行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3\n5 6 7\n8 9 10\n11 12 13",
        "expected": "5"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "2\n3 6\n7 8",
        "expected": "3"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n9",
        "expected": "9"
      }
    ],
    "sampleStdin": "3\n5 6 7\n8 9 10\n11 12 13",
    "sampleStdout": "5",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：矩阵最小值 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "矩阵",
      "矩阵最小值",
      "变式"
    ],
    "input": "第一行 n，接下来 n 行每行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j477",
    "level": "intermediate",
    "no": 777,
    "title": "日期年内第几天 · 变式 4",
    "subtitle": "输出指定日期是这一年的第几天。",
    "brief": "输出指定日期是这一年的第几天。（变式训练：换一组输入，解法不变。）",
    "goal": "一行年、月、日。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "2024 3 4",
        "expected": "64"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "1900 3 5",
        "expected": "64"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "2001 1 4",
        "expected": "4"
      }
    ],
    "sampleStdin": "2024 3 4",
    "sampleStdout": "64",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：日期年内第几天 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "日期",
      "日期年内第几天",
      "变式"
    ],
    "input": "一行年、月、日。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j478",
    "level": "intermediate",
    "no": 778,
    "title": "时间加分钟 · 变式 4",
    "subtitle": "给一个 HH:MM 时间加上若干",
    "brief": "给一个 HH:MM 时间加上若干分钟，输出新时间。（变式训练：换一组输入，解法不变。）",
    "goal": "一行时间 HH:MM 和分钟数。；HH:MM 格式的新时间。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "09:34 49",
        "expected": "10:23"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "23:54 24",
        "expected": "00:18"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "00:04 4",
        "expected": "00:08"
      }
    ],
    "sampleStdin": "09:34 49",
    "sampleStdout": "10:23",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：时间加分钟 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "时间",
      "时间加分钟",
      "变式"
    ],
    "input": "一行时间 HH:MM 和分钟数。",
    "output": "HH:MM 格式的新时间。",
    "docs": []
  },
  {
    "id": "z144-j479",
    "level": "basic",
    "no": 779,
    "title": "数组最小值 · 变式 4",
    "subtitle": "找出数组中最小的元素。",
    "brief": "找出数组中最小的元素。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n5 6 7 8 9",
        "expected": "5"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n1 4 8 3 12 6",
        "expected": "1"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n11",
        "expected": "11"
      }
    ],
    "sampleStdin": "5\n5 6 7 8 9",
    "sampleStdout": "5",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组最小值 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组最小值",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j480",
    "level": "basic",
    "no": 780,
    "title": "数字字符个数 · 变式 4",
    "subtitle": "统计字符串中数字字符的个数。",
    "brief": "统计字符串中数字字符的个数。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "0"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "4"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "0"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "0",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数字字符个数 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "数字字符个数",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j481",
    "level": "intermediate",
    "no": 781,
    "title": "判断合数 · 变式 5",
    "subtitle": "判断整数是否为合数。",
    "brief": "判断整数是否为合数。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "17",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "12",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "105",
        "expected": "YES"
      }
    ],
    "sampleStdin": "17",
    "sampleStdout": "NO",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断合数 · 变式 5\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "判断合数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j482",
    "level": "intermediate",
    "no": 782,
    "title": "五进制转十进制 · 变式 4",
    "subtitle": "把五进制字符串转换成十进制整数。",
    "brief": "把五进制字符串转换成十进制整数。（变式训练：换一组输入，解法不变。）",
    "goal": "一个五进制字符串。；一个十进制整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "131",
        "expected": "41"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "241",
        "expected": "71"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1001",
        "expected": "126"
      }
    ],
    "sampleStdin": "131",
    "sampleStdout": "41",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：五进制转十进制 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "进制",
      "五进制转十进制",
      "变式"
    ],
    "input": "一个五进制字符串。",
    "output": "一个十进制整数。",
    "docs": []
  },
  {
    "id": "z144-j483",
    "level": "intermediate",
    "no": 783,
    "title": "矩阵正数个数 · 变式 4",
    "subtitle": "统计矩阵中大于 0 的元素个数。",
    "brief": "统计矩阵中大于 0 的元素个数。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，接下来 n 行每行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3\n5 6 7\n8 9 10\n11 12 13",
        "expected": "9"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "2\n3 6\n7 8",
        "expected": "4"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n9",
        "expected": "1"
      }
    ],
    "sampleStdin": "3\n5 6 7\n8 9 10\n11 12 13",
    "sampleStdout": "9",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：矩阵正数个数 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "矩阵",
      "矩阵正数个数",
      "变式"
    ],
    "input": "第一行 n，接下来 n 行每行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j484",
    "level": "basic",
    "no": 784,
    "title": "季节判断 · 变式 4",
    "subtitle": "按月份输出季节：3-5 春，6-",
    "brief": "按月份输出季节：3-5 春，6-8 夏，9-11 秋，其余冬。（变式训练：换一组输入，解法不变。）",
    "goal": "一个月份。；春、夏、秋、冬之一。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "7",
        "expected": "夏"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "10",
        "expected": "秋"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "4",
        "expected": "春"
      }
    ],
    "sampleStdin": "7",
    "sampleStdout": "夏",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：季节判断 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "日期",
      "季节判断",
      "变式"
    ],
    "input": "一个月份。",
    "output": "春、夏、秋、冬之一。",
    "docs": []
  },
  {
    "id": "z144-j485",
    "level": "intermediate",
    "no": 785,
    "title": "三角形类型 · 变式 4",
    "subtitle": "判断三边构成的三角形类型：等边、",
    "brief": "判断三边构成的三角形类型：等边、等腰、普通或不是。（变式训练：换一组输入，解法不变。）",
    "goal": "一行三个正整数。；等边/等腰/普通/不是。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "7 8 9",
        "expected": "普通"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "9 9 9",
        "expected": "等边"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "5 6 7",
        "expected": "普通"
      }
    ],
    "sampleStdin": "7 8 9",
    "sampleStdout": "普通",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：三角形类型 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "逻辑",
      "三角形类型",
      "变式"
    ],
    "input": "一行三个正整数。",
    "output": "等边/等腰/普通/不是。",
    "docs": []
  },
  {
    "id": "z144-j486",
    "level": "basic",
    "no": 786,
    "title": "数组正数个数 · 变式 4",
    "subtitle": "统计数组中大于 0 的元素个数。",
    "brief": "统计数组中大于 0 的元素个数。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n5 6 7 8 9",
        "expected": "5"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n1 4 8 3 12 6",
        "expected": "6"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n11",
        "expected": "1"
      }
    ],
    "sampleStdin": "5\n5 6 7 8 9",
    "sampleStdout": "5",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组正数个数 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组正数个数",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j487",
    "level": "basic",
    "no": 787,
    "title": "空格个数 · 变式 4",
    "subtitle": "统计字符串中空格字符的个数。",
    "brief": "统计字符串中空格字符的个数。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "1"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "1"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "2"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "1",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：空格个数 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "空格个数",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j488",
    "level": "intermediate",
    "no": 788,
    "title": "十进制转七进制 · 变式 4",
    "subtitle": "把十进制非负整数转换成七进制字符",
    "brief": "把十进制非负整数转换成七进制字符串。（变式训练：换一组输入，解法不变。）",
    "goal": "一个非负整数 n。；一个七进制字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "16",
        "expected": "22"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "11",
        "expected": "14"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "104",
        "expected": "206"
      }
    ],
    "sampleStdin": "16",
    "sampleStdout": "22",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：十进制转七进制 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "进制",
      "十进制转七进制",
      "变式"
    ],
    "input": "一个非负整数 n。",
    "output": "一个七进制字符串。",
    "docs": []
  },
  {
    "id": "z144-j489",
    "level": "intermediate",
    "no": 789,
    "title": "矩阵行和 · 变式 4",
    "subtitle": "分别求矩阵每一行的元素之和。",
    "brief": "分别求矩阵每一行的元素之和。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n、m，接下来 n 行每行 m 个整数。；一行 n 个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "2 3\n5 6 7\n8 9 10",
        "expected": "18 27"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "3 2\n3 6\n7 8\n9 10",
        "expected": "9 15 19"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1 1\n11",
        "expected": "11"
      }
    ],
    "sampleStdin": "2 3\n5 6 7\n8 9 10",
    "sampleStdout": "18 27",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：矩阵行和 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "矩阵",
      "矩阵行和",
      "变式"
    ],
    "input": "第一行 n、m，接下来 n 行每行 m 个整数。",
    "output": "一行 n 个整数。",
    "docs": []
  },
  {
    "id": "z144-j490",
    "level": "intermediate",
    "no": 790,
    "title": "判断日期先后 · 变式 4",
    "subtitle": "比较两个日期，输出较早、较晚或相",
    "brief": "比较两个日期，输出较早、较晚或相同。（变式训练：换一组输入，解法不变。）",
    "goal": "两行日期，格式 YYYY MM DD。；早/晚/相同。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "2024 1 5\n2024 1 6",
        "expected": "早"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "2024 5 5\n2024 5 5",
        "expected": "相同"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "2024 1 4\n2024 1 5",
        "expected": "早"
      }
    ],
    "sampleStdin": "2024 1 5\n2024 1 6",
    "sampleStdout": "早",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断日期先后 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "日期",
      "判断日期先后",
      "变式"
    ],
    "input": "两行日期，格式 YYYY MM DD。",
    "output": "早/晚/相同。",
    "docs": []
  },
  {
    "id": "z144-j491",
    "level": "basic",
    "no": 791,
    "title": "单词个数 · 变式 4",
    "subtitle": "统计字符串中由空格分隔的单词个数",
    "brief": "统计字符串中由空格分隔的单词个数。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "2"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "2"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "3"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "2",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：单词个数 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "单词个数",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j492",
    "level": "intermediate",
    "no": 792,
    "title": "七进制转十进制 · 变式 4",
    "subtitle": "把七进制字符串转换成十进制整数。",
    "brief": "把七进制字符串转换成十进制整数。（变式训练：换一组输入，解法不变。）",
    "goal": "一个七进制字符串。；一个十进制整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "151",
        "expected": "85"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "261",
        "expected": "141"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1001",
        "expected": "344"
      }
    ],
    "sampleStdin": "151",
    "sampleStdout": "85",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：七进制转十进制 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "进制",
      "七进制转十进制",
      "变式"
    ],
    "input": "一个七进制字符串。",
    "output": "一个十进制整数。",
    "docs": []
  },
  {
    "id": "z144-j493",
    "level": "intermediate",
    "no": 793,
    "title": "矩阵行最大值 · 变式 4",
    "subtitle": "分别求矩阵每一行的最大值。",
    "brief": "分别求矩阵每一行的最大值。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n、m，接下来 n 行每行 m 个整数。；一行 n 个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "2 3\n5 6 7\n8 9 10",
        "expected": "7 10"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "3 2\n3 6\n7 8\n9 10",
        "expected": "6 8 10"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1 1\n11",
        "expected": "11"
      }
    ],
    "sampleStdin": "2 3\n5 6 7\n8 9 10",
    "sampleStdout": "7 10",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：矩阵行最大值 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "矩阵",
      "矩阵行最大值",
      "变式"
    ],
    "input": "第一行 n、m，接下来 n 行每行 m 个整数。",
    "output": "一行 n 个整数。",
    "docs": []
  },
  {
    "id": "z144-j494",
    "level": "basic",
    "no": 794,
    "title": "最短单词长度 · 变式 4",
    "subtitle": "输出字符串中最短单词的字符数。",
    "brief": "输出字符串中最短单词的字符数。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "5"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "4"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "1"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "5",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：最短单词长度 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "最短单词长度",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j495",
    "level": "intermediate",
    "no": 795,
    "title": "二进制转八进制 · 变式 4",
    "subtitle": "把二进制字符串转换成八进制字符串",
    "brief": "把二进制字符串转换成八进制字符串。（变式训练：换一组输入，解法不变。）",
    "goal": "一个二进制字符串。；一个八进制字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "10101",
        "expected": "25"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "11111",
        "expected": "37"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1000001",
        "expected": "101"
      }
    ],
    "sampleStdin": "10101",
    "sampleStdout": "25",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：二进制转八进制 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "进制",
      "二进制转八进制",
      "变式"
    ],
    "input": "一个二进制字符串。",
    "output": "一个八进制字符串。",
    "docs": []
  },
  {
    "id": "z144-j496",
    "level": "intermediate",
    "no": 796,
    "title": "矩阵列最大值 · 变式 4",
    "subtitle": "分别求矩阵每一列的最大值。",
    "brief": "分别求矩阵每一列的最大值。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n、m，接下来 n 行每行 m 个整数。；一行 m 个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "2 3\n5 6 7\n8 9 10",
        "expected": "8 9 10"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "3 2\n3 6\n7 8\n9 10",
        "expected": "9 10"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1 1\n11",
        "expected": "11"
      }
    ],
    "sampleStdin": "2 3\n5 6 7\n8 9 10",
    "sampleStdout": "8 9 10",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：矩阵列最大值 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "矩阵",
      "矩阵列最大值",
      "变式"
    ],
    "input": "第一行 n、m，接下来 n 行每行 m 个整数。",
    "output": "一行 m 个整数。",
    "docs": []
  },
  {
    "id": "z144-j497",
    "level": "basic",
    "no": 797,
    "title": "判断整数区间 · 变式 4",
    "subtitle": "判断整数 n 是否在闭区间 [l",
    "brief": "判断整数 n 是否在闭区间 [l,r] 内。（变式训练：换一组输入，解法不变。）",
    "goal": "一行 n、l、r。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "9 5 14",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "4 -1 9",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "15 5 14",
        "expected": "NO"
      }
    ],
    "sampleStdin": "9 5 14",
    "sampleStdout": "YES",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断整数区间 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "逻辑",
      "判断整数区间",
      "变式"
    ],
    "input": "一行 n、l、r。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j498",
    "level": "basic",
    "no": 798,
    "title": "数组偶数个数 · 变式 4",
    "subtitle": "统计数组中偶数的个数。",
    "brief": "统计数组中偶数的个数。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n5 6 7 8 9",
        "expected": "2"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n1 4 8 3 12 6",
        "expected": "4"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n11",
        "expected": "0"
      }
    ],
    "sampleStdin": "5\n5 6 7 8 9",
    "sampleStdout": "2",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组偶数个数 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组偶数个数",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j499",
    "level": "basic",
    "no": 799,
    "title": "指定字符出现次数 · 变式 4",
    "subtitle": "统计字符串中指定字符出现的次数。",
    "brief": "统计字符串中指定字符出现的次数。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行字符串，第二行一个字符。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "helloz\nl",
        "expected": "2"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "bananaz\na",
        "expected": "3"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "abcz\nz",
        "expected": "1"
      }
    ],
    "sampleStdin": "helloz\nl",
    "sampleStdout": "2",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：指定字符出现次数 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "计数",
      "变式"
    ],
    "input": "第一行字符串，第二行一个字符。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j500",
    "level": "intermediate",
    "no": 800,
    "title": "判断降序数 · 变式 4",
    "subtitle": "判断整数的各位数字是否从左到右不",
    "brief": "判断整数的各位数字是否从左到右不递增。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "16",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "11",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "104",
        "expected": "NO"
      }
    ],
    "sampleStdin": "16",
    "sampleStdout": "NO",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断降序数 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "判断降序数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j501",
    "level": "intermediate",
    "no": 801,
    "title": "八进制转二进制 · 变式 4",
    "subtitle": "把八进制字符串转换成二进制字符串",
    "brief": "把八进制字符串转换成二进制字符串。（变式训练：换一组输入，解法不变。）",
    "goal": "一个八进制字符串。；一个二进制字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "121",
        "expected": "1010001"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "171",
        "expected": "1111001"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "401",
        "expected": "100000001"
      }
    ],
    "sampleStdin": "121",
    "sampleStdout": "1010001",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：八进制转二进制 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "进制",
      "八进制转二进制",
      "变式"
    ],
    "input": "一个八进制字符串。",
    "output": "一个二进制字符串。",
    "docs": []
  },
  {
    "id": "z144-j502",
    "level": "intermediate",
    "no": 802,
    "title": "矩阵副对角线和 · 变式 4",
    "subtitle": "求矩阵副对角线（右上到左下）元素",
    "brief": "求矩阵副对角线（右上到左下）元素之和。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，接下来 n 行每行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3\n5 6 7\n8 9 10\n11 12 13",
        "expected": "27"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "2\n3 6\n7 8",
        "expected": "13"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n9",
        "expected": "9"
      }
    ],
    "sampleStdin": "3\n5 6 7\n8 9 10\n11 12 13",
    "sampleStdout": "27",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：矩阵副对角线和 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "矩阵",
      "矩阵副对角线和",
      "变式"
    ],
    "input": "第一行 n，接下来 n 行每行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j503",
    "level": "basic",
    "no": 803,
    "title": "数组奇数个数 · 变式 4",
    "subtitle": "统计数组中奇数的个数。",
    "brief": "统计数组中奇数的个数。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n5 6 7 8 9",
        "expected": "3"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n1 4 8 3 12 6",
        "expected": "2"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n11",
        "expected": "1"
      }
    ],
    "sampleStdin": "5\n5 6 7 8 9",
    "sampleStdout": "3",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组奇数个数 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组奇数个数",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j504",
    "level": "intermediate",
    "no": 804,
    "title": "第一个不重复字符 · 变式 4",
    "subtitle": "输出字符串中第一个只出现一次的字",
    "brief": "输出字符串中第一个只出现一次的字符；没有则输出 -1。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；一个字符或 -1。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "h"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "J"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "a"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "h",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：第一个不重复字符 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "字符串",
      "第一个不重复字符",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "一个字符或 -1。",
    "docs": []
  },
  {
    "id": "z144-j505",
    "level": "intermediate",
    "no": 805,
    "title": "判断升序数 · 变式 4",
    "subtitle": "判断整数的各位数字是否从左到右不",
    "brief": "判断整数的各位数字是否从左到右不递减。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "16",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "11",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "104",
        "expected": "NO"
      }
    ],
    "sampleStdin": "16",
    "sampleStdout": "YES",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断升序数 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "判断升序数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j506",
    "level": "intermediate",
    "no": 806,
    "title": "十六进制转二进制 · 变式 4",
    "subtitle": "把十六进制字符串转换成二进制字符",
    "brief": "把十六进制字符串转换成二进制字符串。（变式训练：换一组输入，解法不变。）",
    "goal": "一个十六进制字符串。；一个二进制字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "1A1",
        "expected": "110100001"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "FF1",
        "expected": "111111110001"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "101",
        "expected": "100000001"
      }
    ],
    "sampleStdin": "1A1",
    "sampleStdout": "110100001",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：十六进制转二进制 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "进制",
      "十六进制转二进制",
      "变式"
    ],
    "input": "一个十六进制字符串。",
    "output": "一个二进制字符串。",
    "docs": []
  },
  {
    "id": "z144-j507",
    "level": "intermediate",
    "no": 807,
    "title": "矩阵四个角和 · 变式 4",
    "subtitle": "求矩阵左上、右上、左下、右下四个",
    "brief": "求矩阵左上、右上、左下、右下四个角元素之和。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，接下来 n 行每行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3\n5 6 7\n8 9 10\n11 12 13",
        "expected": "36"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "2\n3 6\n7 8",
        "expected": "24"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n9",
        "expected": "9"
      }
    ],
    "sampleStdin": "3\n5 6 7\n8 9 10\n11 12 13",
    "sampleStdout": "36",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：矩阵四个角和 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "矩阵",
      "矩阵四个角和",
      "变式"
    ],
    "input": "第一行 n，接下来 n 行每行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j508",
    "level": "intermediate",
    "no": 808,
    "title": "数组元素乘积 · 变式 4",
    "subtitle": "求数组中所有元素的乘积。",
    "brief": "求数组中所有元素的乘积。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n5 6 7 8 9",
        "expected": "15120"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n1 4 8 3 12 6",
        "expected": "6912"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n11",
        "expected": "11"
      }
    ],
    "sampleStdin": "5\n5 6 7 8 9",
    "sampleStdout": "15120",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组元素乘积 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数组",
      "数组元素乘积",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j509",
    "level": "basic",
    "no": 809,
    "title": "最后一个单词 · 变式 4",
    "subtitle": "输出字符串中最后一个单词。",
    "brief": "输出字符串中最后一个单词。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；一个单词。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "worldz"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "2026z"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "cz"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "worldz",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：最后一个单词 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "最后一个单词",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "一个单词。",
    "docs": []
  },
  {
    "id": "z144-j510",
    "level": "intermediate",
    "no": 810,
    "title": "判断哈沙德数 · 变式 7",
    "subtitle": "判断整数能否被它的数位和整除。",
    "brief": "判断整数能否被它的数位和整除。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "19",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "18",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "107",
        "expected": "NO"
      }
    ],
    "sampleStdin": "19",
    "sampleStdout": "NO",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断哈沙德数 · 变式 7\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "判断哈沙德数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j511",
    "level": "intermediate",
    "no": 811,
    "title": "二进制转十六进制 · 变式 4",
    "subtitle": "把二进制字符串转换成十六进制字符",
    "brief": "把二进制字符串转换成十六进制字符串。（变式训练：换一组输入，解法不变。）",
    "goal": "一个二进制字符串。；一个大写十六进制字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "10101",
        "expected": "15"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "11111",
        "expected": "1F"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1000001",
        "expected": "41"
      }
    ],
    "sampleStdin": "10101",
    "sampleStdout": "15",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：二进制转十六进制 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "进制",
      "二进制转十六进制",
      "变式"
    ],
    "input": "一个二进制字符串。",
    "output": "一个大写十六进制字符串。",
    "docs": []
  },
  {
    "id": "z144-j512",
    "level": "challenge",
    "no": 812,
    "title": "矩阵是否对称 · 变式 4",
    "subtitle": "判断矩阵是否关于主对角线对称。",
    "brief": "判断矩阵是否关于主对角线对称。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，接下来 n 行每行 n 个整数。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3\n5 6 7\n8 9 10\n11 12 13",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "2\n3 6\n7 8",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n9",
        "expected": "YES"
      }
    ],
    "sampleStdin": "3\n5 6 7\n8 9 10\n11 12 13",
    "sampleStdout": "NO",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：矩阵是否对称 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 230,
    "concepts": [
      "矩阵",
      "矩阵是否对称",
      "变式"
    ],
    "input": "第一行 n，接下来 n 行每行 n 个整数。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j513",
    "level": "basic",
    "no": 813,
    "title": "数组平方和 · 变式 4",
    "subtitle": "求数组中每个元素平方后的总和。",
    "brief": "求数组中每个元素平方后的总和。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n5 6 7 8 9",
        "expected": "255"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n1 4 8 3 12 6",
        "expected": "270"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n11",
        "expected": "121"
      }
    ],
    "sampleStdin": "5\n5 6 7 8 9",
    "sampleStdout": "255",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组平方和 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组平方和",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j514",
    "level": "basic",
    "no": 814,
    "title": "首字母缩写 · 变式 4",
    "subtitle": "把每个单词的首字母转成大写并拼接",
    "brief": "把每个单词的首字母转成大写并拼接输出。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；一个大写缩写。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "HW"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "J2"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "ABC"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "HW",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：首字母缩写 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "首字母缩写",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "一个大写缩写。",
    "docs": []
  },
  {
    "id": "z144-j515",
    "level": "challenge",
    "no": 815,
    "title": "判断快乐数 · 变式 7",
    "subtitle": "反复把数字换成各位平方和，判断最",
    "brief": "反复把数字换成各位平方和，判断最终能否到 1。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "19",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "14",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "107",
        "expected": "NO"
      }
    ],
    "sampleStdin": "19",
    "sampleStdout": "YES",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断快乐数 · 变式 7\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 230,
    "concepts": [
      "整数",
      "判断快乐数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j516",
    "level": "basic",
    "no": 816,
    "title": "数组绝对值和 · 变式 4",
    "subtitle": "求数组中每个元素绝对值的总和。",
    "brief": "求数组中每个元素绝对值的总和。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n5 6 7 8 9",
        "expected": "35"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n1 4 8 3 12 6",
        "expected": "34"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n11",
        "expected": "11"
      }
    ],
    "sampleStdin": "5\n5 6 7 8 9",
    "sampleStdout": "35",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组绝对值和 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组绝对值和",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j517",
    "level": "intermediate",
    "no": 817,
    "title": "判断 2 的幂 · 变式 7",
    "subtitle": "判断整数是否为 2 的正整数次幂",
    "brief": "判断整数是否为 2 的正整数次幂。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "15",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "17",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "8",
        "expected": "YES"
      }
    ],
    "sampleStdin": "15",
    "sampleStdout": "NO",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断 2 的幂 · 变式 7\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "判断 2 的幂",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j518",
    "level": "intermediate",
    "no": 818,
    "title": "矩阵每行反转 · 变式 4",
    "subtitle": "把矩阵每一行左右反转后输出。",
    "brief": "把矩阵每一行左右反转后输出。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，接下来 n 行每行 n 个整数。；n 行，每行 m 个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3\n5 6 7\n8 9 10\n11 12 13",
        "expected": "7 6 5\n10 9 8\n13 12 11"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "2\n3 6\n7 8",
        "expected": "6 3\n8 7"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n9",
        "expected": "9"
      }
    ],
    "sampleStdin": "3\n5 6 7\n8 9 10\n11 12 13",
    "sampleStdout": "7 6 5\n10 9 8\n13 12 11",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：矩阵每行反转 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "矩阵",
      "矩阵每行反转",
      "变式"
    ],
    "input": "第一行 n，接下来 n 行每行 n 个整数。",
    "output": "n 行，每行 m 个整数。",
    "docs": []
  },
  {
    "id": "z144-j519",
    "level": "basic",
    "no": 819,
    "title": "数组极差 · 变式 4",
    "subtitle": "求数组最大值与最小值的差。",
    "brief": "求数组最大值与最小值的差。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n5 6 7 8 9",
        "expected": "4"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n1 4 8 3 12 6",
        "expected": "11"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n11",
        "expected": "0"
      }
    ],
    "sampleStdin": "5\n5 6 7 8 9",
    "sampleStdout": "4",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组极差 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组极差",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j520",
    "level": "basic",
    "no": 820,
    "title": "判断 3 的倍数 · 变式 6",
    "subtitle": "判断整数是否为 3 的倍数。",
    "brief": "判断整数是否为 3 的倍数。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "18",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "13",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "106",
        "expected": "NO"
      }
    ],
    "sampleStdin": "18",
    "sampleStdout": "YES",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断 3 的倍数 · 变式 6\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "整数",
      "判断 3 的倍数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j521",
    "level": "intermediate",
    "no": 821,
    "title": "矩阵主对角线最大值 · 变式 4",
    "subtitle": "求矩阵主对角线上的最大元素。",
    "brief": "求矩阵主对角线上的最大元素。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，接下来 n 行每行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3\n5 6 7\n8 9 10\n11 12 13",
        "expected": "13"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "2\n3 6\n7 8",
        "expected": "8"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n9",
        "expected": "9"
      }
    ],
    "sampleStdin": "3\n5 6 7\n8 9 10\n11 12 13",
    "sampleStdout": "13",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：矩阵主对角线最大值 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "矩阵",
      "矩阵主对角线最大值",
      "变式"
    ],
    "input": "第一行 n，接下来 n 行每行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j522",
    "level": "intermediate",
    "no": 822,
    "title": "数组第二大值 · 变式 4",
    "subtitle": "输出数组中第二大的不同元素。",
    "brief": "输出数组中第二大的不同元素。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n5 6 7 8 9",
        "expected": "8"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n1 4 8 3 12 6",
        "expected": "8"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n11",
        "expected": "11"
      }
    ],
    "sampleStdin": "5\n5 6 7 8 9",
    "sampleStdout": "8",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组第二大值 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数组",
      "数组第二大值",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j523",
    "level": "basic",
    "no": 823,
    "title": "不同字符个数 · 变式 4",
    "subtitle": "统计字符串中不同的非空格字符个数",
    "brief": "统计字符串中不同的非空格字符个数。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "8"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "7"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "4"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "8",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：不同字符个数 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "不同字符个数",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j524",
    "level": "intermediate",
    "no": 824,
    "title": "判断互质 · 变式 4",
    "subtitle": "判断两个整数是否互质。",
    "brief": "判断两个整数是否互质。（变式训练：换一组输入，解法不变。）",
    "goal": "一行两个整数。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "16 22",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "11 9",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "104 79",
        "expected": "YES"
      }
    ],
    "sampleStdin": "16 22",
    "sampleStdout": "NO",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断互质 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数字",
      "判断互质",
      "变式"
    ],
    "input": "一行两个整数。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j525",
    "level": "intermediate",
    "no": 825,
    "title": "矩阵副对角线最大值 · 变式 4",
    "subtitle": "求矩阵副对角线上的最大元素。",
    "brief": "求矩阵副对角线上的最大元素。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，接下来 n 行每行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3\n5 6 7\n8 9 10\n11 12 13",
        "expected": "11"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "2\n3 6\n7 8",
        "expected": "7"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n9",
        "expected": "9"
      }
    ],
    "sampleStdin": "3\n5 6 7\n8 9 10\n11 12 13",
    "sampleStdout": "11",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：矩阵副对角线最大值 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "矩阵",
      "矩阵副对角线最大值",
      "变式"
    ],
    "input": "第一行 n，接下来 n 行每行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j526",
    "level": "intermediate",
    "no": 826,
    "title": "数组第二小值 · 变式 4",
    "subtitle": "输出数组中第二小的不同元素。",
    "brief": "输出数组中第二小的不同元素。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n5 6 7 8 9",
        "expected": "6"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n1 4 8 3 12 6",
        "expected": "3"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n11",
        "expected": "11"
      }
    ],
    "sampleStdin": "5\n5 6 7 8 9",
    "sampleStdout": "6",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组第二小值 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数组",
      "数组第二小值",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j527",
    "level": "intermediate",
    "no": 827,
    "title": "最高频字符 · 变式 4",
    "subtitle": "输出字符串中出现次数最多的非空格",
    "brief": "输出字符串中出现次数最多的非空格字符；并列取 ASCII 较小者。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；一个字符。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "l"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "2"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "a"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "l",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：最高频字符 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "字符串",
      "最高频字符",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "一个字符。",
    "docs": []
  },
  {
    "id": "z144-j528",
    "level": "challenge",
    "no": 828,
    "title": "判断丰数 · 变式 6",
    "subtitle": "判断整数的真因子之和是否大于它本",
    "brief": "判断整数的真因子之和是否大于它本身。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "18",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "13",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "106",
        "expected": "NO"
      }
    ],
    "sampleStdin": "18",
    "sampleStdout": "YES",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断丰数 · 变式 6\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 230,
    "concepts": [
      "整数",
      "判断丰数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j529",
    "level": "intermediate",
    "no": 829,
    "title": "矩阵每列最小值 · 变式 4",
    "subtitle": "分别求矩阵每一列的最小值。",
    "brief": "分别求矩阵每一列的最小值。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n、m，接下来 n 行每行 m 个整数。；一行 m 个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "2 3\n5 6 7\n8 9 10",
        "expected": "5 6 7"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "3 2\n3 6\n7 8\n9 10",
        "expected": "3 6"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1 1\n11",
        "expected": "11"
      }
    ],
    "sampleStdin": "2 3\n5 6 7\n8 9 10",
    "sampleStdout": "5 6 7",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：矩阵每列最小值 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "矩阵",
      "矩阵每列最小值",
      "变式"
    ],
    "input": "第一行 n、m，接下来 n 行每行 m 个整数。",
    "output": "一行 m 个整数。",
    "docs": []
  },
  {
    "id": "z144-j530",
    "level": "intermediate",
    "no": 830,
    "title": "数组频率最高元素 · 变式 4",
    "subtitle": "输出数组中出现次数最多的元素；并",
    "brief": "输出数组中出现次数最多的元素；并列时取较小的值。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n5 6 7 8 9",
        "expected": "5"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n1 4 8 3 12 6",
        "expected": "1"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n11",
        "expected": "11"
      }
    ],
    "sampleStdin": "5\n5 6 7 8 9",
    "sampleStdout": "5",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组频率最高元素 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数组",
      "数组频率最高元素",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j531",
    "level": "challenge",
    "no": 831,
    "title": "判断亏数 · 变式 6",
    "subtitle": "判断整数的真因子之和是否小于它本",
    "brief": "判断整数的真因子之和是否小于它本身。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "18",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "13",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "106",
        "expected": "YES"
      }
    ],
    "sampleStdin": "18",
    "sampleStdout": "NO",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断亏数 · 变式 6\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 230,
    "concepts": [
      "整数",
      "判断亏数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j532",
    "level": "basic",
    "no": 832,
    "title": "数组指定值出现次数 · 变式 4",
    "subtitle": "统计数组中指定值 x 出现的次数",
    "brief": "统计数组中指定值 x 出现的次数。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n、x，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5 7\n5 6 7 8 9",
        "expected": "1"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6 5\n1 4 8 3 12 6",
        "expected": "0"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "4 13\n13 12 11 10",
        "expected": "1"
      }
    ],
    "sampleStdin": "5 7\n5 6 7 8 9",
    "sampleStdout": "1",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组指定值出现次数 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "查找",
      "变式"
    ],
    "input": "第一行 n、x，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j533",
    "level": "basic",
    "no": 833,
    "title": "是否全字母 · 变式 4",
    "subtitle": "判断字符串是否只由字母组成。",
    "brief": "判断字符串是否只由字母组成。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "Helloz",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "abcz",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a1z",
        "expected": "NO"
      }
    ],
    "sampleStdin": "Helloz",
    "sampleStdout": "YES",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：是否全字母 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "是否全字母",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j534",
    "level": "intermediate",
    "no": 834,
    "title": "判断三角数 · 变式 7",
    "subtitle": "判断整数能否表示成 1+2+..",
    "brief": "判断整数能否表示成 1+2+...+k。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "17",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "14",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "15",
        "expected": "YES"
      }
    ],
    "sampleStdin": "17",
    "sampleStdout": "NO",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断三角数 · 变式 7\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "判断三角数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j535",
    "level": "intermediate",
    "no": 835,
    "title": "数组高于平均值个数 · 变式 4",
    "subtitle": "统计数组中严格大于平均值的元素个",
    "brief": "统计数组中严格大于平均值的元素个数。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n5 6 7 8 9",
        "expected": "2"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n1 4 8 3 12 6",
        "expected": "3"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n11",
        "expected": "0"
      }
    ],
    "sampleStdin": "5\n5 6 7 8 9",
    "sampleStdout": "2",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组高于平均值个数 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数组",
      "数组高于平均值个数",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j536",
    "level": "basic",
    "no": 836,
    "title": "判断两位数 · 变式 4",
    "subtitle": "判断整数是否为两位数。",
    "brief": "判断整数是否为两位数。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "16",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "11",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "104",
        "expected": "NO"
      }
    ],
    "sampleStdin": "16",
    "sampleStdout": "YES",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断两位数 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "整数",
      "判断两位数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j537",
    "level": "intermediate",
    "no": 837,
    "title": "数组整除元素个数 · 变式 4",
    "subtitle": "统计数组中能被 x 整除的元素个",
    "brief": "统计数组中能被 x 整除的元素个数。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n、x，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5 5\n5 6 7 8 9",
        "expected": "1"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6 6\n1 4 8 3 12 6",
        "expected": "2"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "4 8\n13 12 11 10",
        "expected": "0"
      }
    ],
    "sampleStdin": "5 5\n5 6 7 8 9",
    "sampleStdout": "1",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组整除元素个数 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数组",
      "查找",
      "变式"
    ],
    "input": "第一行 n、x，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j538",
    "level": "intermediate",
    "no": 838,
    "title": "连续重复最大长度 · 变式 4",
    "subtitle": "输出字符串中同一个字符连续出现的",
    "brief": "输出字符串中同一个字符连续出现的最大长度。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "2"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "1"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "1"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "2",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：连续重复最大长度 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "字符串",
      "连续重复最大长度",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j539",
    "level": "challenge",
    "no": 839,
    "title": "判断丑数 · 变式 4",
    "subtitle": "判断整数的质因数是否只包含 2、",
    "brief": "判断整数的质因数是否只包含 2、3、5。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "16",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "11",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "104",
        "expected": "NO"
      }
    ],
    "sampleStdin": "16",
    "sampleStdout": "YES",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断丑数 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 230,
    "concepts": [
      "整数",
      "判断丑数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j540",
    "level": "intermediate",
    "no": 840,
    "title": "数组首尾配对最大和 · 变式 4",
    "subtitle": "把数组首尾两两配对，输出配对和的",
    "brief": "把数组首尾两两配对，输出配对和的最大值。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n5 6 7 8 9",
        "expected": "14"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n1 4 8 3 12 6",
        "expected": "16"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n11",
        "expected": "22"
      }
    ],
    "sampleStdin": "5\n5 6 7 8 9",
    "sampleStdout": "14",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组首尾配对最大和 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数组",
      "数组首尾配对最大和",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j541",
    "level": "basic",
    "no": 841,
    "title": "字符串中字母个数 · 变式 4",
    "subtitle": "统计字符串中英文字母的总个数。",
    "brief": "统计字符串中英文字母的总个数。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "11"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "5"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "4"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "11",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：字符串中字母个数 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "字符串中字母个数",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j542",
    "level": "basic",
    "no": 842,
    "title": "数组升序排序 · 变式 4",
    "subtitle": "把数组按从小到大排序后输出。",
    "brief": "把数组按从小到大排序后输出。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一行升序排列的整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n5 6 7 8 9",
        "expected": "5 6 7 8 9"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n1 4 8 3 12 6",
        "expected": "1 3 4 6 8 12"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n11",
        "expected": "11"
      }
    ],
    "sampleStdin": "5\n5 6 7 8 9",
    "sampleStdout": "5 6 7 8 9",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组升序排序 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组升序排序",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一行升序排列的整数。",
    "docs": []
  },
  {
    "id": "z144-j543",
    "level": "basic",
    "no": 843,
    "title": "字符串转大写 · 变式 4",
    "subtitle": "把字符串中的字母全部转成大写。",
    "brief": "把字符串中的字母全部转成大写。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；转换后的字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "HELLO WORLDZ"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "JAVA 2026Z"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "A B CZ"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "HELLO WORLDZ",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：字符串转大写 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "字符串转大写",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "转换后的字符串。",
    "docs": []
  },
  {
    "id": "z144-j544",
    "level": "basic",
    "no": 844,
    "title": "数位最大值 · 变式 4",
    "subtitle": "输出整数各位数字中的最大值。",
    "brief": "输出整数各位数字中的最大值。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；一个数字字符。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "16",
        "expected": "6"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "11",
        "expected": "1"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "104",
        "expected": "4"
      }
    ],
    "sampleStdin": "16",
    "sampleStdout": "6",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数位最大值 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "整数",
      "数位最大值",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "一个数字字符。",
    "docs": []
  },
  {
    "id": "z144-j545",
    "level": "basic",
    "no": 845,
    "title": "数组降序排序 · 变式 4",
    "subtitle": "把数组按从大到小排序后输出。",
    "brief": "把数组按从大到小排序后输出。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一行降序排列的整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n5 6 7 8 9",
        "expected": "9 8 7 6 5"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n1 4 8 3 12 6",
        "expected": "12 8 6 4 3 1"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n11",
        "expected": "11"
      }
    ],
    "sampleStdin": "5\n5 6 7 8 9",
    "sampleStdout": "9 8 7 6 5",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组降序排序 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组降序排序",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一行降序排列的整数。",
    "docs": []
  },
  {
    "id": "z144-j546",
    "level": "basic",
    "no": 846,
    "title": "字符串转小写 · 变式 4",
    "subtitle": "把字符串中的字母全部转成小写。",
    "brief": "把字符串中的字母全部转成小写。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；转换后的字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "hello worldz"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "java 2026z"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "a b cz"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "hello worldz",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：字符串转小写 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "字符串转小写",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "转换后的字符串。",
    "docs": []
  },
  {
    "id": "z144-j547",
    "level": "basic",
    "no": 847,
    "title": "数位最小值 · 变式 4",
    "subtitle": "输出整数各位数字中的最小值。",
    "brief": "输出整数各位数字中的最小值。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；一个数字字符。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "16",
        "expected": "1"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "11",
        "expected": "1"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "104",
        "expected": "0"
      }
    ],
    "sampleStdin": "16",
    "sampleStdout": "1",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数位最小值 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "整数",
      "数位最小值",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "一个数字字符。",
    "docs": []
  },
  {
    "id": "z144-j548",
    "level": "intermediate",
    "no": 848,
    "title": "数组左旋 · 变式 4",
    "subtitle": "把数组整体向左旋转 k 个位置。",
    "brief": "把数组整体向左旋转 k 个位置。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n、k，第二行 n 个整数。；一行旋转后的数组。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5 2\n5 6 7 8 9",
        "expected": "7 8 9 5 6"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6 3\n1 4 8 3 12 6",
        "expected": "3 12 6 1 4 8"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "4 4\n13 12 11 10",
        "expected": "13 12 11 10"
      }
    ],
    "sampleStdin": "5 2\n5 6 7 8 9",
    "sampleStdout": "7 8 9 5 6",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组左旋 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数组",
      "参数",
      "变式"
    ],
    "input": "第一行 n、k，第二行 n 个整数。",
    "output": "一行旋转后的数组。",
    "docs": []
  },
  {
    "id": "z144-j549",
    "level": "basic",
    "no": 849,
    "title": "大小写互换 · 变式 4",
    "subtitle": "把大写字母转小写、小写字母转大写",
    "brief": "把大写字母转小写、小写字母转大写。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；转换后的字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "HELLO WORLDZ"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "jAVA 2026Z"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "A B CZ"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "HELLO WORLDZ",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：大小写互换 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "大小写互换",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "转换后的字符串。",
    "docs": []
  },
  {
    "id": "z144-j550",
    "level": "basic",
    "no": 850,
    "title": "数位个数 · 变式 4",
    "subtitle": "输出整数的十进制位数。",
    "brief": "输出整数的十进制位数。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "16",
        "expected": "2"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "11",
        "expected": "2"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "104",
        "expected": "3"
      }
    ],
    "sampleStdin": "16",
    "sampleStdout": "2",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数位个数 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "整数",
      "数位个数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j551",
    "level": "basic",
    "no": 851,
    "title": "数组右移一位 · 变式 4",
    "subtitle": "把数组整体向右移动一位，末尾元素",
    "brief": "把数组整体向右移动一位，末尾元素搬到开头。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一行移动后的数组。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n5 6 7 8 9",
        "expected": "9 5 6 7 8"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n1 4 8 3 12 6",
        "expected": "6 1 4 8 3 12"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n11",
        "expected": "11"
      }
    ],
    "sampleStdin": "5\n5 6 7 8 9",
    "sampleStdout": "9 5 6 7 8",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组右移一位 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组右移一位",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一行移动后的数组。",
    "docs": []
  },
  {
    "id": "z144-j552",
    "level": "basic",
    "no": 852,
    "title": "去除所有空格 · 变式 4",
    "subtitle": "删除字符串中的所有空格。",
    "brief": "删除字符串中的所有空格。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；删除空格后的字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "helloworldz"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "Java2026z"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "abcz"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "helloworldz",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：去除所有空格 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "去除所有空格",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "删除空格后的字符串。",
    "docs": []
  },
  {
    "id": "z144-j553",
    "level": "intermediate",
    "no": 853,
    "title": "数位偶数个数 · 变式 4",
    "subtitle": "统计整数各位数字中偶数的个数。",
    "brief": "统计整数各位数字中偶数的个数。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "16",
        "expected": "1"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "11",
        "expected": "0"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "104",
        "expected": "2"
      }
    ],
    "sampleStdin": "16",
    "sampleStdout": "1",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数位偶数个数 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "数位偶数个数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j554",
    "level": "intermediate",
    "no": 854,
    "title": "数组去重保序 · 变式 4",
    "subtitle": "删除重复元素，保留每个元素第一次",
    "brief": "删除重复元素，保留每个元素第一次出现的顺序。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一行去重后的数组。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n5 6 7 8 9",
        "expected": "5 6 7 8 9"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n1 4 8 3 12 6",
        "expected": "1 4 8 3 12 6"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n11",
        "expected": "11"
      }
    ],
    "sampleStdin": "5\n5 6 7 8 9",
    "sampleStdout": "5 6 7 8 9",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组去重保序 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数组",
      "数组去重保序",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一行去重后的数组。",
    "docs": []
  },
  {
    "id": "z144-j555",
    "level": "intermediate",
    "no": 855,
    "title": "去除所有元音 · 变式 4",
    "subtitle": "删除字符串中的 a、e、i、o、",
    "brief": "删除字符串中的 a、e、i、o、u（不区分大小写）。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；删除元音后的字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "hll wrldz"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "Jv 2026z"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": " b cz"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "hll wrldz",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：去除所有元音 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "字符串",
      "去除所有元音",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "删除元音后的字符串。",
    "docs": []
  },
  {
    "id": "z144-j556",
    "level": "intermediate",
    "no": 856,
    "title": "数位奇数个数 · 变式 4",
    "subtitle": "统计整数各位数字中奇数的个数。",
    "brief": "统计整数各位数字中奇数的个数。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "127",
        "expected": "2"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "11",
        "expected": "2"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "104",
        "expected": "1"
      }
    ],
    "sampleStdin": "127",
    "sampleStdout": "2",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数位奇数个数 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "数位奇数个数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j557",
    "level": "basic",
    "no": 857,
    "title": "数组去重排序 · 变式 4",
    "subtitle": "删除重复元素，并按从小到大排序输",
    "brief": "删除重复元素，并按从小到大排序输出。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一行去重排序后的数组。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n5 6 7 8 9",
        "expected": "5 6 7 8 9"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n1 4 8 3 12 6",
        "expected": "1 3 4 6 8 12"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n11",
        "expected": "11"
      }
    ],
    "sampleStdin": "5\n5 6 7 8 9",
    "sampleStdout": "5 6 7 8 9",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组去重排序 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组去重排序",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一行去重排序后的数组。",
    "docs": []
  },
  {
    "id": "z144-j558",
    "level": "intermediate",
    "no": 858,
    "title": "反转单词顺序 · 变式 4",
    "subtitle": "把字符串按单词倒序重新拼接。",
    "brief": "把字符串按单词倒序重新拼接。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；倒序后的字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "worldz hello"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "2026z Java"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "cz b a"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "worldz hello",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：反转单词顺序 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "字符串",
      "反转单词顺序",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "倒序后的字符串。",
    "docs": []
  },
  {
    "id": "z144-j559",
    "level": "intermediate",
    "no": 859,
    "title": "数位升序排列 · 变式 4",
    "subtitle": "把整数各位数字按从小到大重新排列",
    "brief": "把整数各位数字按从小到大重新排列。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；一个数字字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "16",
        "expected": "16"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "11",
        "expected": "11"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "104",
        "expected": "014"
      }
    ],
    "sampleStdin": "16",
    "sampleStdout": "16",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数位升序排列 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "数位升序排列",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "一个数字字符串。",
    "docs": []
  },
  {
    "id": "z144-j560",
    "level": "intermediate",
    "no": 860,
    "title": "数组后缀和 · 变式 4",
    "subtitle": "输出数组每个位置到末尾的元素之和",
    "brief": "输出数组每个位置到末尾的元素之和。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一行 n 个后缀和。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n5 6 7 8 9",
        "expected": "35 30 24 17 9"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n1 4 8 3 12 6",
        "expected": "34 33 29 21 18 6"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n11",
        "expected": "11"
      }
    ],
    "sampleStdin": "5\n5 6 7 8 9",
    "sampleStdout": "35 30 24 17 9",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组后缀和 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数组",
      "数组后缀和",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一行 n 个后缀和。",
    "docs": []
  },
  {
    "id": "z144-j561",
    "level": "intermediate",
    "no": 861,
    "title": "每个单词反转 · 变式 4",
    "subtitle": "把每个单词内部字符反转，单词顺序",
    "brief": "把每个单词内部字符反转，单词顺序不变。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；处理后的字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "olleh zdlrow"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "avaJ z6202"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "a b zc"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "olleh zdlrow",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：每个单词反转 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "字符串",
      "每个单词反转",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "处理后的字符串。",
    "docs": []
  },
  {
    "id": "z144-j562",
    "level": "intermediate",
    "no": 862,
    "title": "数位降序排列 · 变式 4",
    "subtitle": "把整数各位数字按从大到小重新排列",
    "brief": "把整数各位数字按从大到小重新排列。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；一个数字字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "16",
        "expected": "61"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "11",
        "expected": "11"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "104",
        "expected": "410"
      }
    ],
    "sampleStdin": "16",
    "sampleStdout": "61",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数位降序排列 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "数位降序排列",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "一个数字字符串。",
    "docs": []
  },
  {
    "id": "z144-j563",
    "level": "intermediate",
    "no": 863,
    "title": "数组相邻差序列 · 变式 4",
    "subtitle": "输出数组中相邻两个元素差的绝对值",
    "brief": "输出数组中相邻两个元素差的绝对值序列。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一行 n-1 个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n5 6 7 8 9",
        "expected": "1 1 1 1"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n1 4 8 3 12 6",
        "expected": "3 4 5 9 6"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "4\n13 12 11 10",
        "expected": "1 1 1"
      }
    ],
    "sampleStdin": "5\n5 6 7 8 9",
    "sampleStdout": "1 1 1 1",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组相邻差序列 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数组",
      "数组相邻差序列",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一行 n-1 个整数。",
    "docs": []
  },
  {
    "id": "z144-j564",
    "level": "basic",
    "no": 864,
    "title": "句子首字母大写 · 变式 4",
    "subtitle": "把整个字符串的第一个字母转成大写",
    "brief": "把整个字符串的第一个字母转成大写，其余保持不变。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；处理后的字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "Hello worldz"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "Java 2026z"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "A b cz"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "Hello worldz",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：句子首字母大写 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "句子首字母大写",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "处理后的字符串。",
    "docs": []
  },
  {
    "id": "z144-j565",
    "level": "intermediate",
    "no": 865,
    "title": "数位立方和 · 变式 4",
    "subtitle": "求整数各位数字的立方和。",
    "brief": "求整数各位数字的立方和。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "16",
        "expected": "217"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "11",
        "expected": "2"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "104",
        "expected": "65"
      }
    ],
    "sampleStdin": "16",
    "sampleStdout": "217",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数位立方和 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "数位立方和",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j566",
    "level": "intermediate",
    "no": 866,
    "title": "数组分块求和 · 变式 4",
    "subtitle": "把数组按 k 个一组分块，输出每",
    "brief": "把数组按 k 个一组分块，输出每一块的和。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n、k，第二行 n 个整数。；一行每块的和。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5 2\n5 6 7 8 9",
        "expected": "11 15 9"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6 3\n1 4 8 3 12 6",
        "expected": "13 21"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "4 4\n13 12 11 10",
        "expected": "46"
      }
    ],
    "sampleStdin": "5 2\n5 6 7 8 9",
    "sampleStdout": "11 15 9",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组分块求和 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数组",
      "参数",
      "变式"
    ],
    "input": "第一行 n、k，第二行 n 个整数。",
    "output": "一行每块的和。",
    "docs": []
  },
  {
    "id": "z144-j567",
    "level": "basic",
    "no": 867,
    "title": "字符间插入空格 · 变式 4",
    "subtitle": "在字符串每两个字符之间插入一个空",
    "brief": "在字符串每两个字符之间插入一个空格。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；插入空格后的字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "h e l l o   w o r l d z"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "J a v a   2 0 2 6 z"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "a   b   c z"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "h e l l o   w o r l d z",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：字符间插入空格 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "字符间插入空格",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "插入空格后的字符串。",
    "docs": []
  },
  {
    "id": "z144-j568",
    "level": "intermediate",
    "no": 868,
    "title": "数位平均值 · 变式 4",
    "subtitle": "求整数各位数字的平均值，向下取整",
    "brief": "求整数各位数字的平均值，向下取整。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "16",
        "expected": "3"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "11",
        "expected": "1"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "104",
        "expected": "1"
      }
    ],
    "sampleStdin": "16",
    "sampleStdout": "3",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数位平均值 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "数位平均值",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j569",
    "level": "intermediate",
    "no": 869,
    "title": "数组合并排序 · 变式 4",
    "subtitle": "把两个数组的元素合并后按从小到大",
    "brief": "把两个数组的元素合并后按从小到大排序输出。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数；第三行 m，第四行 m 个整数。；一行合并排序后的数组。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3\n5 6 7\n3\n8 9 10",
        "expected": "5 6 7 8 9 10"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "4\n3 4 6 7\n4\n9 5 4 2",
        "expected": "2 3 4 4 5 6 7 9"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n11\n1\n12",
        "expected": "11 12"
      }
    ],
    "sampleStdin": "3\n5 6 7\n3\n8 9 10",
    "sampleStdout": "5 6 7 8 9 10",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组合并排序 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数组",
      "双数组",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数；第三行 m，第四行 m 个整数。",
    "output": "一行合并排序后的数组。",
    "docs": []
  },
  {
    "id": "z144-j570",
    "level": "basic",
    "no": 870,
    "title": "字符串重复 · 变式 4",
    "subtitle": "把字符串重复 n 次后输出。",
    "brief": "把字符串重复 n 次后输出。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行字符串，第二行整数 n。；重复后的字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "abz\n7",
        "expected": "abzabzabzabzabzabzabz"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "xz\n5",
        "expected": "xzxzxzxzxz"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "helloz\n6",
        "expected": "hellozhellozhellozhellozhellozhelloz"
      }
    ],
    "sampleStdin": "abz\n7",
    "sampleStdout": "abzabzabzabzabzabzabz",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：字符串重复 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "字符串重复",
      "变式"
    ],
    "input": "第一行字符串，第二行整数 n。",
    "output": "重复后的字符串。",
    "docs": []
  },
  {
    "id": "z144-j571",
    "level": "intermediate",
    "no": 871,
    "title": "数位零的个数 · 变式 4",
    "subtitle": "统计整数各位数字中 0 的个数。",
    "brief": "统计整数各位数字中 0 的个数。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "16",
        "expected": "0"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "11",
        "expected": "0"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "104",
        "expected": "1"
      }
    ],
    "sampleStdin": "16",
    "sampleStdout": "0",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数位零的个数 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "数位零的个数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j572",
    "level": "intermediate",
    "no": 872,
    "title": "数组对应相加 · 变式 4",
    "subtitle": "两个等长数组对应位置相加，输出结",
    "brief": "两个等长数组对应位置相加，输出结果数组。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数；第三行 m，第四行 m 个整数。；一行结果数组。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3\n5 6 7\n3\n8 9 10",
        "expected": "13 15 17"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "4\n3 4 6 7\n4\n9 5 4 2",
        "expected": "12 9 10 9"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n11\n1\n12",
        "expected": "23"
      }
    ],
    "sampleStdin": "3\n5 6 7\n3\n8 9 10",
    "sampleStdout": "13 15 17",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组对应相加 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数组",
      "双数组",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数；第三行 m，第四行 m 个整数。",
    "output": "一行结果数组。",
    "docs": []
  },
  {
    "id": "z144-j573",
    "level": "intermediate",
    "no": 873,
    "title": "替换子串 · 变式 4",
    "subtitle": "把文本中所有旧子串替换成新子串。",
    "brief": "把文本中所有旧子串替换成新子串。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行文本，第二行旧子串，第三行新子串。；替换后的文本。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "helloX\nl\nLY",
        "expected": "heLYLYoX"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "bananaX\na\noY",
        "expected": "boYnoYnoYX"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "abcX\nx\nyY",
        "expected": "abcX"
      }
    ],
    "sampleStdin": "helloX\nl\nLY",
    "sampleStdout": "heLYLYoX",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：替换子串 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "字符串",
      "替换子串",
      "变式"
    ],
    "input": "第一行文本，第二行旧子串，第三行新子串。",
    "output": "替换后的文本。",
    "docs": []
  },
  {
    "id": "z144-j574",
    "level": "intermediate",
    "no": 874,
    "title": "数位九的个数 · 变式 4",
    "subtitle": "统计整数各位数字中 9 的个数。",
    "brief": "统计整数各位数字中 9 的个数。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "103",
        "expected": "0"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "11",
        "expected": "0"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "913",
        "expected": "1"
      }
    ],
    "sampleStdin": "103",
    "sampleStdout": "0",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数位九的个数 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "数位九的个数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j575",
    "level": "intermediate",
    "no": 875,
    "title": "数组对应相乘 · 变式 4",
    "subtitle": "两个等长数组对应位置相乘，输出结",
    "brief": "两个等长数组对应位置相乘，输出结果数组。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数；第三行 m，第四行 m 个整数。；一行结果数组。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3\n5 6 7\n3\n8 9 10",
        "expected": "40 54 70"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "4\n3 4 6 7\n4\n9 5 4 2",
        "expected": "27 20 24 14"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n11\n1\n12",
        "expected": "132"
      }
    ],
    "sampleStdin": "3\n5 6 7\n3\n8 9 10",
    "sampleStdout": "40 54 70",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组对应相乘 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数组",
      "双数组",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数；第三行 m，第四行 m 个整数。",
    "output": "一行结果数组。",
    "docs": []
  },
  {
    "id": "z144-j576",
    "level": "basic",
    "no": 876,
    "title": "截取前 n 个字符 · 变式 4",
    "subtitle": "输出字符串的前 n 个字符；不足",
    "brief": "输出字符串的前 n 个字符；不足 n 个时输出全部。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串和一个整数 n。；截取结果。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "helloz 6",
        "expected": "helloz"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "abcz 5",
        "expected": "abcz"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "worldz 9",
        "expected": "worldz"
      }
    ],
    "sampleStdin": "helloz 6",
    "sampleStdout": "helloz",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：截取前 n 个字符 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "截取前 n 个字符",
      "变式"
    ],
    "input": "一行字符串和一个整数 n。",
    "output": "截取结果。",
    "docs": []
  },
  {
    "id": "z144-j577",
    "level": "intermediate",
    "no": 877,
    "title": "删除数位零 · 变式 4",
    "subtitle": "删除整数中的所有数字 0 后输出",
    "brief": "删除整数中的所有数字 0 后输出。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；一个数字字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "16",
        "expected": "16"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "11",
        "expected": "11"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "104",
        "expected": "14"
      }
    ],
    "sampleStdin": "16",
    "sampleStdout": "16",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：删除数位零 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "删除数位零",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "一个数字字符串。",
    "docs": []
  },
  {
    "id": "z144-j578",
    "level": "intermediate",
    "no": 878,
    "title": "数组差集 · 变式 4",
    "subtitle": "输出只属于 A、不属于 B 的不",
    "brief": "输出只属于 A、不属于 B 的不同元素，按升序排列。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数；第三行 m，第四行 m 个整数。；一行差集元素；为空输出 -1。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3\n5 6 7\n3\n8 9 10",
        "expected": "5 6 7"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "4\n3 4 6 7\n4\n9 5 4 2",
        "expected": "3 6 7"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n11\n1\n12",
        "expected": "11"
      }
    ],
    "sampleStdin": "3\n5 6 7\n3\n8 9 10",
    "sampleStdout": "5 6 7",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组差集 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数组",
      "双数组",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数；第三行 m，第四行 m 个整数。",
    "output": "一行差集元素；为空输出 -1。",
    "docs": []
  },
  {
    "id": "z144-j579",
    "level": "basic",
    "no": 879,
    "title": "截取后 n 个字符 · 变式 4",
    "subtitle": "输出字符串的后 n 个字符；不足",
    "brief": "输出字符串的后 n 个字符；不足 n 个时输出全部。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串和一个整数 n。；截取结果。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "helloz 6",
        "expected": "helloz"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "abcz 5",
        "expected": "abcz"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "worldz 9",
        "expected": "worldz"
      }
    ],
    "sampleStdin": "helloz 6",
    "sampleStdout": "helloz",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：截取后 n 个字符 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "截取后 n 个字符",
      "变式"
    ],
    "input": "一行字符串和一个整数 n。",
    "output": "截取结果。",
    "docs": []
  },
  {
    "id": "z144-j580",
    "level": "intermediate",
    "no": 880,
    "title": "数位替换 · 变式 4",
    "subtitle": "把整数中所有数字 a 替换成 b",
    "brief": "把整数中所有数字 a 替换成 b。（变式训练：换一组输入，解法不变。）",
    "goal": "一行三个整数 n、a、b。；替换后的数字字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "12349 6 13",
        "expected": "12349"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "104 4 11",
        "expected": "1011"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1003 13 5",
        "expected": "1003"
      }
    ],
    "sampleStdin": "12349 6 13",
    "sampleStdout": "12349",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数位替换 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数字",
      "数位替换",
      "变式"
    ],
    "input": "一行三个整数 n、a、b。",
    "output": "替换后的数字字符串。",
    "docs": []
  },
  {
    "id": "z144-j581",
    "level": "challenge",
    "no": 881,
    "title": "数组对称差 · 变式 4",
    "subtitle": "输出只出现在 A 或 B 其中一",
    "brief": "输出只出现在 A 或 B 其中一个数组中的不同元素，按升序排列。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数；第三行 m，第四行 m 个整数。；一行对称差元素；为空输出 -1。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3\n5 6 7\n3\n8 9 10",
        "expected": "5 6 7 8 9 10"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "4\n3 4 6 7\n4\n9 5 4 2",
        "expected": "2 3 5 6 7 9"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n11\n1\n12",
        "expected": "11 12"
      }
    ],
    "sampleStdin": "3\n5 6 7\n3\n8 9 10",
    "sampleStdout": "5 6 7 8 9 10",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组对称差 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 230,
    "concepts": [
      "数组",
      "双数组",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数；第三行 m，第四行 m 个整数。",
    "output": "一行对称差元素；为空输出 -1。",
    "docs": []
  },
  {
    "id": "z144-j582",
    "level": "basic",
    "no": 882,
    "title": "左补零 · 变式 4",
    "subtitle": "把数字字符串左补 0，直到长度达",
    "brief": "把数字字符串左补 0，直到长度达到 n。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行数字字符串，第二行整数 n。；补零后的字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "77\n7",
        "expected": "0000077"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "1237\n9",
        "expected": "000001237"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "07\n5",
        "expected": "00007"
      }
    ],
    "sampleStdin": "77\n7",
    "sampleStdout": "0000077",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：左补零 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "左补零",
      "变式"
    ],
    "input": "第一行数字字符串，第二行整数 n。",
    "output": "补零后的字符串。",
    "docs": []
  },
  {
    "id": "z144-j583",
    "level": "basic",
    "no": 883,
    "title": "数位和奇偶 · 变式 4",
    "subtitle": "判断整数各位数字之和是偶数还是奇",
    "brief": "判断整数各位数字之和是偶数还是奇数。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；偶数输出 YES，否则 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "16",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "11",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "24",
        "expected": "YES"
      }
    ],
    "sampleStdin": "16",
    "sampleStdout": "NO",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数位和奇偶 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "整数",
      "数位和奇偶",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "偶数输出 YES，否则 NO。",
    "docs": []
  },
  {
    "id": "z144-j584",
    "level": "intermediate",
    "no": 884,
    "title": "数组唯一元素 · 变式 4",
    "subtitle": "按原顺序输出只出现一次的元素。",
    "brief": "按原顺序输出只出现一次的元素。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一行只出现一次的元素。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n5 6 6 7 7",
        "expected": "5"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n1 4 8 3 12 6",
        "expected": "1 4 8 3 12 6"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "4\n11 11 12 13",
        "expected": "12 13"
      }
    ],
    "sampleStdin": "5\n5 6 6 7 7",
    "sampleStdout": "5",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组唯一元素 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数组",
      "数组唯一元素",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一行只出现一次的元素。",
    "docs": []
  },
  {
    "id": "z144-j585",
    "level": "intermediate",
    "no": 885,
    "title": "删除指定子串 · 变式 4",
    "subtitle": "删除文本中所有指定的子串。",
    "brief": "删除文本中所有指定的子串。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行文本，第二行要删除的子串。；删除后的文本。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "helloX\nll",
        "expected": "heoX"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "bananaX\na",
        "expected": "bnnX"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "abcX\nz",
        "expected": "abcX"
      }
    ],
    "sampleStdin": "helloX\nll",
    "sampleStdout": "heoX",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：删除指定子串 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "字符串",
      "删除指定子串",
      "变式"
    ],
    "input": "第一行文本，第二行要删除的子串。",
    "output": "删除后的文本。",
    "docs": []
  },
  {
    "id": "z144-j586",
    "level": "basic",
    "no": 886,
    "title": "拼接两个数 · 变式 4",
    "subtitle": "把两个非负整数按先后顺序拼接成一",
    "brief": "把两个非负整数按先后顺序拼接成一个新数。（变式训练：换一组输入，解法不变。）",
    "goal": "一行两个整数。；拼接后的数字字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "16 38",
        "expected": "1638"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "11 4",
        "expected": "114"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "104 204",
        "expected": "104204"
      }
    ],
    "sampleStdin": "16 38",
    "sampleStdout": "1638",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：拼接两个数 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数字",
      "拼接两个数",
      "变式"
    ],
    "input": "一行两个整数。",
    "output": "拼接后的数字字符串。",
    "docs": []
  },
  {
    "id": "z144-j587",
    "level": "basic",
    "no": 887,
    "title": "数组是否递增 · 变式 4",
    "subtitle": "判断数组是否严格递增。",
    "brief": "判断数组是否严格递增。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n5 6 7 8 9",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n1 4 8 3 12 6",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n11",
        "expected": "YES"
      }
    ],
    "sampleStdin": "5\n5 6 7 8 9",
    "sampleStdout": "YES",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组是否递增 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组是否递增",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j588",
    "level": "challenge",
    "no": 888,
    "title": "双阶乘 · 变式 4",
    "subtitle": "求 n 的双阶乘 n!!，即不超",
    "brief": "求 n 的双阶乘 n!!，即不超过 n 的同奇偶正整数乘积。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "16",
        "expected": "10321920"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "11",
        "expected": "10395"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "14",
        "expected": "645120"
      }
    ],
    "sampleStdin": "16",
    "sampleStdout": "10321920",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：双阶乘 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 230,
    "concepts": [
      "整数",
      "双阶乘",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j589",
    "level": "basic",
    "no": 889,
    "title": "数组是否回文 · 变式 4",
    "subtitle": "判断数组正着读和反着读是否相同。",
    "brief": "判断数组正着读和反着读是否相同。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n5 6 7 8 9",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n1 4 8 3 12 6",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n11",
        "expected": "YES"
      }
    ],
    "sampleStdin": "5\n5 6 7 8 9",
    "sampleStdout": "NO",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组是否回文 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组是否回文",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j590",
    "level": "basic",
    "no": 890,
    "title": "三角形数 · 变式 4",
    "subtitle": "求第 n 个三角形数 1+2+.",
    "brief": "求第 n 个三角形数 1+2+...+n。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "16",
        "expected": "136"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "11",
        "expected": "66"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "104",
        "expected": "5460"
      }
    ],
    "sampleStdin": "16",
    "sampleStdout": "136",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：三角形数 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "整数",
      "三角形数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j591",
    "level": "basic",
    "no": 891,
    "title": "数组最大值位置 · 变式 4",
    "subtitle": "输出数组中最大值第一次出现的位置",
    "brief": "输出数组中最大值第一次出现的位置（从 1 开始）。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n5 6 7 8 9",
        "expected": "5"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n1 4 8 3 12 6",
        "expected": "5"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n11",
        "expected": "1"
      }
    ],
    "sampleStdin": "5\n5 6 7 8 9",
    "sampleStdout": "5",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组最大值位置 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组最大值位置",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j592",
    "level": "basic",
    "no": 892,
    "title": "判断两个字符串长度差 · 变式 4",
    "subtitle": "输出两个字符串长度差的绝对值。",
    "brief": "输出两个字符串长度差的绝对值。（变式训练：换一组输入，解法不变。）",
    "goal": "两行字符串。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "helloz\nworldq",
        "expected": "0"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "az\nabcq",
        "expected": "2"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "samez\nsameq",
        "expected": "0"
      }
    ],
    "sampleStdin": "helloz\nworldq",
    "sampleStdout": "0",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断两个字符串长度差 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "判断两个字符串长度差",
      "变式"
    ],
    "input": "两行字符串。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j593",
    "level": "intermediate",
    "no": 893,
    "title": "平方数序列和 · 变式 4",
    "subtitle": "求 1²+2²+...+n²。",
    "brief": "求 1²+2²+...+n²。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "16",
        "expected": "1496"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "11",
        "expected": "506"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "104",
        "expected": "380380"
      }
    ],
    "sampleStdin": "16",
    "sampleStdout": "1496",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：平方数序列和 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "平方数序列和",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j594",
    "level": "basic",
    "no": 894,
    "title": "数组最小值位置 · 变式 4",
    "subtitle": "输出数组中最小值第一次出现的位置",
    "brief": "输出数组中最小值第一次出现的位置（从 1 开始）。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n7 5 6 8 9",
        "expected": "2"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n1 4 8 3 12 6",
        "expected": "1"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "4\n13 12 11 10",
        "expected": "4"
      }
    ],
    "sampleStdin": "5\n7 5 6 8 9",
    "sampleStdout": "2",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组最小值位置 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组最小值位置",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j595",
    "level": "intermediate",
    "no": 895,
    "title": "立方数序列和 · 变式 4",
    "subtitle": "求 1³+2³+...+n³。",
    "brief": "求 1³+2³+...+n³。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "16",
        "expected": "18496"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "11",
        "expected": "4356"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "104",
        "expected": "29811600"
      }
    ],
    "sampleStdin": "16",
    "sampleStdout": "18496",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：立方数序列和 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "立方数序列和",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j596",
    "level": "intermediate",
    "no": 896,
    "title": "数组奇偶重排 · 变式 4",
    "subtitle": "把所有奇数移到前面、偶数移到后面",
    "brief": "把所有奇数移到前面、偶数移到后面，保持各自相对顺序。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一行重排后的数组。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n5 6 7 8 9",
        "expected": "5 7 9 6 8"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n1 4 8 3 12 6",
        "expected": "1 3 4 8 12 6"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n11",
        "expected": "11"
      }
    ],
    "sampleStdin": "5\n5 6 7 8 9",
    "sampleStdout": "5 7 9 6 8",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组奇偶重排 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数组",
      "数组奇偶重排",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一行重排后的数组。",
    "docs": []
  },
  {
    "id": "z144-j597",
    "level": "intermediate",
    "no": 897,
    "title": "2 的幂次和 · 变式 4",
    "subtitle": "求 2⁰+2¹+...+2ⁿ。",
    "brief": "求 2⁰+2¹+...+2ⁿ。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "16",
        "expected": "131071"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "11",
        "expected": "4095"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "24",
        "expected": "33554431"
      }
    ],
    "sampleStdin": "16",
    "sampleStdout": "131071",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：2 的幂次和 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "2 的幂次和",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j598",
    "level": "basic",
    "no": 898,
    "title": "判断数组包含元素 · 变式 4",
    "subtitle": "判断数组是否包含指定值 x。",
    "brief": "判断数组是否包含指定值 x。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n、x，第二行 n 个整数。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5 7\n5 6 7 8 9",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6 13\n1 4 8 3 12 6",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "4 11\n13 12 11 10",
        "expected": "YES"
      }
    ],
    "sampleStdin": "5 7\n5 6 7 8 9",
    "sampleStdout": "YES",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断数组包含元素 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "查找",
      "变式"
    ],
    "input": "第一行 n、x，第二行 n 个整数。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j599",
    "level": "intermediate",
    "no": 899,
    "title": "交替和 · 变式 4",
    "subtitle": "求 1-2+3-4+...+(-",
    "brief": "求 1-2+3-4+...+(-1)ⁿ⁺¹n。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "16",
        "expected": "-8"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "11",
        "expected": "6"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "104",
        "expected": "-52"
      }
    ],
    "sampleStdin": "16",
    "sampleStdout": "-8",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：交替和 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "交替和",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j600",
    "level": "challenge",
    "no": 900,
    "title": "斐波那契模 · 变式 4",
    "subtitle": "求第 n 个斐波那契数对 100",
    "brief": "求第 n 个斐波那契数对 1000 取模的结果（F₁=1，F₂=1）。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "16",
        "expected": "987"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "11",
        "expected": "89"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "104",
        "expected": "453"
      }
    ],
    "sampleStdin": "16",
    "sampleStdout": "987",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：斐波那契模 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 230,
    "concepts": [
      "整数",
      "斐波那契模",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j601",
    "level": "challenge",
    "no": 901,
    "title": "卡特兰数 · 变式 4",
    "subtitle": "求第 n 个卡特兰数 Cₙ。",
    "brief": "求第 n 个卡特兰数 Cₙ。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "14",
        "expected": "2674440"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "11",
        "expected": "58786"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "16",
        "expected": "35357670"
      }
    ],
    "sampleStdin": "14",
    "sampleStdout": "2674440",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：卡特兰数 · 变式 4\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 230,
    "concepts": [
      "整数",
      "卡特兰数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j602",
    "level": "basic",
    "no": 902,
    "title": "数组元素和 · 变式 5",
    "subtitle": "求数组中所有元素的和。",
    "brief": "求数组中所有元素的和。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n6 7 8 9 10",
        "expected": "40"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n2 5 9 4 13 7",
        "expected": "40"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n12",
        "expected": "12"
      }
    ],
    "sampleStdin": "5\n6 7 8 9 10",
    "sampleStdout": "40",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组元素和 · 变式 5\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组元素和",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j603",
    "level": "basic",
    "no": 903,
    "title": "字符串长度 · 变式 5",
    "subtitle": "输出字符串的字符个数。",
    "brief": "输出字符串的字符个数。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "12"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "10"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "6"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "12",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：字符串长度 · 变式 5\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "字符串长度",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j604",
    "level": "basic",
    "no": 904,
    "title": "判断偶数 · 变式 5",
    "subtitle": "判断整数是否为偶数。",
    "brief": "判断整数是否为偶数。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "17",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "12",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "105",
        "expected": "NO"
      }
    ],
    "sampleStdin": "17",
    "sampleStdout": "NO",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断偶数 · 变式 5\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "整数",
      "判断偶数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j605",
    "level": "intermediate",
    "no": 905,
    "title": "十进制转三进制 · 变式 5",
    "subtitle": "把十进制非负整数转换成三进制字符",
    "brief": "把十进制非负整数转换成三进制字符串。（变式训练：换一组输入，解法不变。）",
    "goal": "一个非负整数 n。；一个三进制字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "17",
        "expected": "122"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "12",
        "expected": "110"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "105",
        "expected": "10220"
      }
    ],
    "sampleStdin": "17",
    "sampleStdout": "122",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：十进制转三进制 · 变式 5\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "进制",
      "十进制转三进制",
      "变式"
    ],
    "input": "一个非负整数 n。",
    "output": "一个三进制字符串。",
    "docs": []
  },
  {
    "id": "z144-j606",
    "level": "intermediate",
    "no": 906,
    "title": "矩阵元素和 · 变式 5",
    "subtitle": "求矩阵所有元素的和。",
    "brief": "求矩阵所有元素的和。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，接下来 n 行每行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3\n6 7 8\n9 10 11\n12 13 14",
        "expected": "90"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "2\n4 7\n8 9",
        "expected": "28"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n10",
        "expected": "10"
      }
    ],
    "sampleStdin": "3\n6 7 8\n9 10 11\n12 13 14",
    "sampleStdout": "90",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：矩阵元素和 · 变式 5\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "矩阵",
      "矩阵元素和",
      "变式"
    ],
    "input": "第一行 n，接下来 n 行每行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j607",
    "level": "basic",
    "no": 907,
    "title": "等差数列第 n 项 · 变式 5",
    "subtitle": "已知首项 a、公差 d，求第 n",
    "brief": "已知首项 a、公差 d，求第 n 项。（变式训练：换一组输入，解法不变。）",
    "goal": "一行 a、d、n。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "7 8 10",
        "expected": "79"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6 4 9",
        "expected": "38"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "15 5 12",
        "expected": "70"
      }
    ],
    "sampleStdin": "7 8 10",
    "sampleStdout": "79",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：等差数列第 n 项 · 变式 5\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数列",
      "等差数列第 n 项",
      "变式"
    ],
    "input": "一行 a、d、n。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j608",
    "level": "basic",
    "no": 908,
    "title": "分钟转小时分钟 · 变式 5",
    "subtitle": "把分钟数转换成“小时和分钟”的形",
    "brief": "把分钟数转换成“小时和分钟”的形式。（变式训练：换一组输入，解法不变。）",
    "goal": "一个非负整数，表示分钟数。；形如 1小时30分钟。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "95",
        "expected": "1小时35分钟"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "64",
        "expected": "1小时4分钟"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "3666",
        "expected": "61小时6分钟"
      }
    ],
    "sampleStdin": "95",
    "sampleStdout": "1小时35分钟",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：分钟转小时分钟 · 变式 5\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "时间",
      "分钟转小时分钟",
      "变式"
    ],
    "input": "一个非负整数，表示分钟数。",
    "output": "形如 1小时30分钟。",
    "docs": []
  },
  {
    "id": "z144-j609",
    "level": "basic",
    "no": 909,
    "title": "判断字符类型 · 变式 7",
    "subtitle": "判断一个字符是大写字母、小写字母",
    "brief": "判断一个字符是大写字母、小写字母、数字还是其他。（变式训练：换一组输入，解法不变。）",
    "goal": "一个字符。；大写字母/小写字母/数字/其他。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "Q",
        "expected": "大写字母"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Q",
        "expected": "大写字母"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "x",
        "expected": "小写字母"
      }
    ],
    "sampleStdin": "Q",
    "sampleStdout": "大写字母",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断字符类型 · 变式 7\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符",
      "判断字符类型",
      "变式"
    ],
    "input": "一个字符。",
    "output": "大写字母/小写字母/数字/其他。",
    "docs": []
  },
  {
    "id": "z144-j610",
    "level": "challenge",
    "no": 910,
    "title": "三个数最大公约数 · 变式 5",
    "subtitle": "求三个正整数的最大公约数。",
    "brief": "求三个正整数的最大公约数。（变式训练：换一组输入，解法不变。）",
    "goal": "一行三个正整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "17 23 29",
        "expected": "1"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "12 10 8",
        "expected": "2"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "105 80 55",
        "expected": "5"
      }
    ],
    "sampleStdin": "17 23 29",
    "sampleStdout": "1",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：三个数最大公约数 · 变式 5\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 230,
    "concepts": [
      "数论",
      "三个数最大公约数",
      "变式"
    ],
    "input": "一行三个正整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j611",
    "level": "basic",
    "no": 911,
    "title": "数组平均值 · 变式 5",
    "subtitle": "求数组所有元素的整数平均值，向下",
    "brief": "求数组所有元素的整数平均值，向下取整。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n6 7 8 9 10",
        "expected": "8"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n2 5 9 4 13 7",
        "expected": "6"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n12",
        "expected": "12"
      }
    ],
    "sampleStdin": "5\n6 7 8 9 10",
    "sampleStdout": "8",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组平均值 · 变式 5\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组平均值",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j612",
    "level": "basic",
    "no": 912,
    "title": "大写字母个数 · 变式 5",
    "subtitle": "统计字符串中大写字母的个数。",
    "brief": "统计字符串中大写字母的个数。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "0"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "1"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "0"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "0",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：大写字母个数 · 变式 5\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "大写字母个数",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j613",
    "level": "basic",
    "no": 913,
    "title": "判断正数 · 变式 5",
    "subtitle": "判断整数是否大于 0。",
    "brief": "判断整数是否大于 0。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "-7",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "5",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "105",
        "expected": "YES"
      }
    ],
    "sampleStdin": "-7",
    "sampleStdout": "NO",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断正数 · 变式 5\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "整数",
      "判断正数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j614",
    "level": "intermediate",
    "no": 914,
    "title": "三进制转十进制 · 变式 5",
    "subtitle": "把三进制字符串转换成十进制整数。",
    "brief": "把三进制字符串转换成十进制整数。（变式训练：换一组输入，解法不变。）",
    "goal": "一个三进制字符串。；一个十进制整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "121",
        "expected": "16"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "211",
        "expected": "22"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1001",
        "expected": "28"
      }
    ],
    "sampleStdin": "121",
    "sampleStdout": "16",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：三进制转十进制 · 变式 5\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "进制",
      "三进制转十进制",
      "变式"
    ],
    "input": "一个三进制字符串。",
    "output": "一个十进制整数。",
    "docs": []
  },
  {
    "id": "z144-j615",
    "level": "intermediate",
    "no": 915,
    "title": "矩阵最大值 · 变式 5",
    "subtitle": "求矩阵中的最大元素。",
    "brief": "求矩阵中的最大元素。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，接下来 n 行每行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3\n6 7 8\n9 10 11\n12 13 14",
        "expected": "14"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "2\n4 7\n8 9",
        "expected": "9"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n10",
        "expected": "10"
      }
    ],
    "sampleStdin": "3\n6 7 8\n9 10 11\n12 13 14",
    "sampleStdout": "14",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：矩阵最大值 · 变式 5\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "矩阵",
      "矩阵最大值",
      "变式"
    ],
    "input": "第一行 n，接下来 n 行每行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j616",
    "level": "intermediate",
    "no": 916,
    "title": "等比数列第 n 项 · 变式 5",
    "subtitle": "已知首项 a、公比 r，求第 n",
    "brief": "已知首项 a、公比 r，求第 n 项。（变式训练：换一组输入，解法不变。）",
    "goal": "一行 a、r、n。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "7 8 9",
        "expected": "117440512"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6 7 15",
        "expected": "4069338437094"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "10 6 8",
        "expected": "2799360"
      }
    ],
    "sampleStdin": "7 8 9",
    "sampleStdout": "117440512",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：等比数列第 n 项 · 变式 5\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数列",
      "等比数列第 n 项",
      "变式"
    ],
    "input": "一行 a、r、n。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j617",
    "level": "intermediate",
    "no": 917,
    "title": "星期几 · 变式 5",
    "subtitle": "输出指定日期是星期几，用 1 到",
    "brief": "输出指定日期是星期几，用 1 到 7 表示周一到周日。（变式训练：换一组输入，解法不变。）",
    "goal": "一行年、月、日。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "2024 3 5",
        "expected": "2"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "1900 3 6",
        "expected": "2"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "2001 1 5",
        "expected": "5"
      }
    ],
    "sampleStdin": "2024 3 5",
    "sampleStdout": "2",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：星期几 · 变式 5\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "日期",
      "星期几",
      "变式"
    ],
    "input": "一行年、月、日。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j618",
    "level": "intermediate",
    "no": 918,
    "title": "两个时间相差分钟 · 变式 5",
    "subtitle": "求同一天内从第一个时间到第二个时",
    "brief": "求同一天内从第一个时间到第二个时间经过的分钟数。（变式训练：换一组输入，解法不变。）",
    "goal": "两行时间，格式 HH:MM。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "09:35\n11:20",
        "expected": "105"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "23:55\n00:25",
        "expected": "30"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "00:05\n00:05",
        "expected": "0"
      }
    ],
    "sampleStdin": "09:35\n11:20",
    "sampleStdout": "105",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：两个时间相差分钟 · 变式 5\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "时间",
      "两个时间相差分钟",
      "变式"
    ],
    "input": "两行时间，格式 HH:MM。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j619",
    "level": "basic",
    "no": 919,
    "title": "数组最大值 · 变式 5",
    "subtitle": "找出数组中最大的元素。",
    "brief": "找出数组中最大的元素。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n6 7 8 9 10",
        "expected": "10"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n2 5 9 4 13 7",
        "expected": "13"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n12",
        "expected": "12"
      }
    ],
    "sampleStdin": "5\n6 7 8 9 10",
    "sampleStdout": "10",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组最大值 · 变式 5\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组最大值",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j620",
    "level": "basic",
    "no": 920,
    "title": "小写字母个数 · 变式 5",
    "subtitle": "统计字符串中小写字母的个数。",
    "brief": "统计字符串中小写字母的个数。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "11"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "4"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "4"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "11",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：小写字母个数 · 变式 5\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "小写字母个数",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j621",
    "level": "intermediate",
    "no": 921,
    "title": "判断质数 · 变式 6",
    "subtitle": "判断整数是否为质数。",
    "brief": "判断整数是否为质数。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "18",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "13",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "106",
        "expected": "NO"
      }
    ],
    "sampleStdin": "18",
    "sampleStdout": "NO",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断质数 · 变式 6\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "判断质数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j622",
    "level": "intermediate",
    "no": 922,
    "title": "十进制转五进制 · 变式 5",
    "subtitle": "把十进制非负整数转换成五进制字符",
    "brief": "把十进制非负整数转换成五进制字符串。（变式训练：换一组输入，解法不变。）",
    "goal": "一个非负整数 n。；一个五进制字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "17",
        "expected": "32"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "12",
        "expected": "22"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "105",
        "expected": "410"
      }
    ],
    "sampleStdin": "17",
    "sampleStdout": "32",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：十进制转五进制 · 变式 5\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "进制",
      "十进制转五进制",
      "变式"
    ],
    "input": "一个非负整数 n。",
    "output": "一个五进制字符串。",
    "docs": []
  },
  {
    "id": "z144-j623",
    "level": "intermediate",
    "no": 923,
    "title": "矩阵最小值 · 变式 5",
    "subtitle": "求矩阵中的最小元素。",
    "brief": "求矩阵中的最小元素。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，接下来 n 行每行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3\n6 7 8\n9 10 11\n12 13 14",
        "expected": "6"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "2\n4 7\n8 9",
        "expected": "4"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n10",
        "expected": "10"
      }
    ],
    "sampleStdin": "3\n6 7 8\n9 10 11\n12 13 14",
    "sampleStdout": "6",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：矩阵最小值 · 变式 5\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "矩阵",
      "矩阵最小值",
      "变式"
    ],
    "input": "第一行 n，接下来 n 行每行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j624",
    "level": "intermediate",
    "no": 924,
    "title": "日期年内第几天 · 变式 5",
    "subtitle": "输出指定日期是这一年的第几天。",
    "brief": "输出指定日期是这一年的第几天。（变式训练：换一组输入，解法不变。）",
    "goal": "一行年、月、日。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "2024 3 5",
        "expected": "65"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "1900 3 6",
        "expected": "65"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "2001 1 5",
        "expected": "5"
      }
    ],
    "sampleStdin": "2024 3 5",
    "sampleStdout": "65",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：日期年内第几天 · 变式 5\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "日期",
      "日期年内第几天",
      "变式"
    ],
    "input": "一行年、月、日。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j625",
    "level": "intermediate",
    "no": 925,
    "title": "时间加分钟 · 变式 5",
    "subtitle": "给一个 HH:MM 时间加上若干",
    "brief": "给一个 HH:MM 时间加上若干分钟，输出新时间。（变式训练：换一组输入，解法不变。）",
    "goal": "一行时间 HH:MM 和分钟数。；HH:MM 格式的新时间。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "09:35 50",
        "expected": "10:25"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "23:55 25",
        "expected": "00:20"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "00:05 5",
        "expected": "00:10"
      }
    ],
    "sampleStdin": "09:35 50",
    "sampleStdout": "10:25",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：时间加分钟 · 变式 5\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "时间",
      "时间加分钟",
      "变式"
    ],
    "input": "一行时间 HH:MM 和分钟数。",
    "output": "HH:MM 格式的新时间。",
    "docs": []
  },
  {
    "id": "z144-j626",
    "level": "basic",
    "no": 926,
    "title": "数组最小值 · 变式 5",
    "subtitle": "找出数组中最小的元素。",
    "brief": "找出数组中最小的元素。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n6 7 8 9 10",
        "expected": "6"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n2 5 9 4 13 7",
        "expected": "2"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n12",
        "expected": "12"
      }
    ],
    "sampleStdin": "5\n6 7 8 9 10",
    "sampleStdout": "6",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组最小值 · 变式 5\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组最小值",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j627",
    "level": "basic",
    "no": 927,
    "title": "数字字符个数 · 变式 5",
    "subtitle": "统计字符串中数字字符的个数。",
    "brief": "统计字符串中数字字符的个数。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "0"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "4"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "0"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "0",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数字字符个数 · 变式 5\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "数字字符个数",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j628",
    "level": "intermediate",
    "no": 928,
    "title": "判断合数 · 变式 6",
    "subtitle": "判断整数是否为合数。",
    "brief": "判断整数是否为合数。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "18",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "13",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "106",
        "expected": "YES"
      }
    ],
    "sampleStdin": "18",
    "sampleStdout": "YES",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断合数 · 变式 6\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "判断合数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j629",
    "level": "intermediate",
    "no": 929,
    "title": "五进制转十进制 · 变式 5",
    "subtitle": "把五进制字符串转换成十进制整数。",
    "brief": "把五进制字符串转换成十进制整数。（变式训练：换一组输入，解法不变。）",
    "goal": "一个五进制字符串。；一个十进制整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "131",
        "expected": "41"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "241",
        "expected": "71"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1001",
        "expected": "126"
      }
    ],
    "sampleStdin": "131",
    "sampleStdout": "41",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：五进制转十进制 · 变式 5\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "进制",
      "五进制转十进制",
      "变式"
    ],
    "input": "一个五进制字符串。",
    "output": "一个十进制整数。",
    "docs": []
  },
  {
    "id": "z144-j630",
    "level": "intermediate",
    "no": 930,
    "title": "矩阵正数个数 · 变式 5",
    "subtitle": "统计矩阵中大于 0 的元素个数。",
    "brief": "统计矩阵中大于 0 的元素个数。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，接下来 n 行每行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3\n6 7 8\n9 10 11\n12 13 14",
        "expected": "9"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "2\n4 7\n8 9",
        "expected": "4"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n10",
        "expected": "1"
      }
    ],
    "sampleStdin": "3\n6 7 8\n9 10 11\n12 13 14",
    "sampleStdout": "9",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：矩阵正数个数 · 变式 5\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "矩阵",
      "矩阵正数个数",
      "变式"
    ],
    "input": "第一行 n，接下来 n 行每行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j631",
    "level": "basic",
    "no": 931,
    "title": "季节判断 · 变式 5",
    "subtitle": "按月份输出季节：3-5 春，6-",
    "brief": "按月份输出季节：3-5 春，6-8 夏，9-11 秋，其余冬。（变式训练：换一组输入，解法不变。）",
    "goal": "一个月份。；春、夏、秋、冬之一。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "8",
        "expected": "夏"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "11",
        "expected": "秋"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "5",
        "expected": "春"
      }
    ],
    "sampleStdin": "8",
    "sampleStdout": "夏",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：季节判断 · 变式 5\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "日期",
      "季节判断",
      "变式"
    ],
    "input": "一个月份。",
    "output": "春、夏、秋、冬之一。",
    "docs": []
  },
  {
    "id": "z144-j632",
    "level": "intermediate",
    "no": 932,
    "title": "三角形类型 · 变式 5",
    "subtitle": "判断三边构成的三角形类型：等边、",
    "brief": "判断三边构成的三角形类型：等边、等腰、普通或不是。（变式训练：换一组输入，解法不变。）",
    "goal": "一行三个正整数。；等边/等腰/普通/不是。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "8 9 10",
        "expected": "普通"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "10 10 10",
        "expected": "等边"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "6 7 8",
        "expected": "普通"
      }
    ],
    "sampleStdin": "8 9 10",
    "sampleStdout": "普通",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：三角形类型 · 变式 5\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "逻辑",
      "三角形类型",
      "变式"
    ],
    "input": "一行三个正整数。",
    "output": "等边/等腰/普通/不是。",
    "docs": []
  },
  {
    "id": "z144-j633",
    "level": "basic",
    "no": 933,
    "title": "数组正数个数 · 变式 5",
    "subtitle": "统计数组中大于 0 的元素个数。",
    "brief": "统计数组中大于 0 的元素个数。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n6 7 8 9 10",
        "expected": "5"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n2 5 9 4 13 7",
        "expected": "6"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n12",
        "expected": "1"
      }
    ],
    "sampleStdin": "5\n6 7 8 9 10",
    "sampleStdout": "5",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组正数个数 · 变式 5\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组正数个数",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j634",
    "level": "basic",
    "no": 934,
    "title": "空格个数 · 变式 5",
    "subtitle": "统计字符串中空格字符的个数。",
    "brief": "统计字符串中空格字符的个数。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "1"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "1"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "2"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "1",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：空格个数 · 变式 5\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "空格个数",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j635",
    "level": "intermediate",
    "no": 935,
    "title": "十进制转七进制 · 变式 5",
    "subtitle": "把十进制非负整数转换成七进制字符",
    "brief": "把十进制非负整数转换成七进制字符串。（变式训练：换一组输入，解法不变。）",
    "goal": "一个非负整数 n。；一个七进制字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "17",
        "expected": "23"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "12",
        "expected": "15"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "105",
        "expected": "210"
      }
    ],
    "sampleStdin": "17",
    "sampleStdout": "23",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：十进制转七进制 · 变式 5\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "进制",
      "十进制转七进制",
      "变式"
    ],
    "input": "一个非负整数 n。",
    "output": "一个七进制字符串。",
    "docs": []
  },
  {
    "id": "z144-j636",
    "level": "intermediate",
    "no": 936,
    "title": "矩阵行和 · 变式 5",
    "subtitle": "分别求矩阵每一行的元素之和。",
    "brief": "分别求矩阵每一行的元素之和。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n、m，接下来 n 行每行 m 个整数。；一行 n 个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "2 3\n6 7 8\n9 10 11",
        "expected": "21 30"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "3 2\n4 7\n8 9\n10 11",
        "expected": "11 17 21"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1 1\n12",
        "expected": "12"
      }
    ],
    "sampleStdin": "2 3\n6 7 8\n9 10 11",
    "sampleStdout": "21 30",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：矩阵行和 · 变式 5\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "矩阵",
      "矩阵行和",
      "变式"
    ],
    "input": "第一行 n、m，接下来 n 行每行 m 个整数。",
    "output": "一行 n 个整数。",
    "docs": []
  },
  {
    "id": "z144-j637",
    "level": "intermediate",
    "no": 937,
    "title": "判断日期先后 · 变式 5",
    "subtitle": "比较两个日期，输出较早、较晚或相",
    "brief": "比较两个日期，输出较早、较晚或相同。（变式训练：换一组输入，解法不变。）",
    "goal": "两行日期，格式 YYYY MM DD。；早/晚/相同。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "2024 1 6\n2024 1 7",
        "expected": "早"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "2024 5 6\n2024 5 6",
        "expected": "相同"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "2024 1 5\n2024 1 6",
        "expected": "早"
      }
    ],
    "sampleStdin": "2024 1 6\n2024 1 7",
    "sampleStdout": "早",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断日期先后 · 变式 5\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "日期",
      "判断日期先后",
      "变式"
    ],
    "input": "两行日期，格式 YYYY MM DD。",
    "output": "早/晚/相同。",
    "docs": []
  },
  {
    "id": "z144-j638",
    "level": "basic",
    "no": 938,
    "title": "单词个数 · 变式 5",
    "subtitle": "统计字符串中由空格分隔的单词个数",
    "brief": "统计字符串中由空格分隔的单词个数。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "2"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "2"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "3"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "2",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：单词个数 · 变式 5\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "单词个数",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j639",
    "level": "intermediate",
    "no": 939,
    "title": "七进制转十进制 · 变式 5",
    "subtitle": "把七进制字符串转换成十进制整数。",
    "brief": "把七进制字符串转换成十进制整数。（变式训练：换一组输入，解法不变。）",
    "goal": "一个七进制字符串。；一个十进制整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "151",
        "expected": "85"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "261",
        "expected": "141"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1001",
        "expected": "344"
      }
    ],
    "sampleStdin": "151",
    "sampleStdout": "85",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：七进制转十进制 · 变式 5\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "进制",
      "七进制转十进制",
      "变式"
    ],
    "input": "一个七进制字符串。",
    "output": "一个十进制整数。",
    "docs": []
  },
  {
    "id": "z144-j640",
    "level": "intermediate",
    "no": 940,
    "title": "矩阵行最大值 · 变式 5",
    "subtitle": "分别求矩阵每一行的最大值。",
    "brief": "分别求矩阵每一行的最大值。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n、m，接下来 n 行每行 m 个整数。；一行 n 个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "2 3\n6 7 8\n9 10 11",
        "expected": "8 11"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "3 2\n4 7\n8 9\n10 11",
        "expected": "7 9 11"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1 1\n12",
        "expected": "12"
      }
    ],
    "sampleStdin": "2 3\n6 7 8\n9 10 11",
    "sampleStdout": "8 11",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：矩阵行最大值 · 变式 5\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "矩阵",
      "矩阵行最大值",
      "变式"
    ],
    "input": "第一行 n、m，接下来 n 行每行 m 个整数。",
    "output": "一行 n 个整数。",
    "docs": []
  },
  {
    "id": "z144-j641",
    "level": "basic",
    "no": 941,
    "title": "最短单词长度 · 变式 5",
    "subtitle": "输出字符串中最短单词的字符数。",
    "brief": "输出字符串中最短单词的字符数。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "5"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "4"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "1"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "5",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：最短单词长度 · 变式 5\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "最短单词长度",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j642",
    "level": "intermediate",
    "no": 942,
    "title": "二进制转八进制 · 变式 5",
    "subtitle": "把二进制字符串转换成八进制字符串",
    "brief": "把二进制字符串转换成八进制字符串。（变式训练：换一组输入，解法不变。）",
    "goal": "一个二进制字符串。；一个八进制字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "10101",
        "expected": "25"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "11111",
        "expected": "37"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1000001",
        "expected": "101"
      }
    ],
    "sampleStdin": "10101",
    "sampleStdout": "25",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：二进制转八进制 · 变式 5\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "进制",
      "二进制转八进制",
      "变式"
    ],
    "input": "一个二进制字符串。",
    "output": "一个八进制字符串。",
    "docs": []
  },
  {
    "id": "z144-j643",
    "level": "intermediate",
    "no": 943,
    "title": "矩阵列最大值 · 变式 5",
    "subtitle": "分别求矩阵每一列的最大值。",
    "brief": "分别求矩阵每一列的最大值。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n、m，接下来 n 行每行 m 个整数。；一行 m 个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "2 3\n6 7 8\n9 10 11",
        "expected": "9 10 11"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "3 2\n4 7\n8 9\n10 11",
        "expected": "10 11"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1 1\n12",
        "expected": "12"
      }
    ],
    "sampleStdin": "2 3\n6 7 8\n9 10 11",
    "sampleStdout": "9 10 11",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：矩阵列最大值 · 变式 5\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "矩阵",
      "矩阵列最大值",
      "变式"
    ],
    "input": "第一行 n、m，接下来 n 行每行 m 个整数。",
    "output": "一行 m 个整数。",
    "docs": []
  },
  {
    "id": "z144-j644",
    "level": "basic",
    "no": 944,
    "title": "判断整数区间 · 变式 5",
    "subtitle": "判断整数 n 是否在闭区间 [l",
    "brief": "判断整数 n 是否在闭区间 [l,r] 内。（变式训练：换一组输入，解法不变。）",
    "goal": "一行 n、l、r。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "10 6 15",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "5 0 10",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "16 6 15",
        "expected": "NO"
      }
    ],
    "sampleStdin": "10 6 15",
    "sampleStdout": "YES",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断整数区间 · 变式 5\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "逻辑",
      "判断整数区间",
      "变式"
    ],
    "input": "一行 n、l、r。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j645",
    "level": "basic",
    "no": 945,
    "title": "数组偶数个数 · 变式 5",
    "subtitle": "统计数组中偶数的个数。",
    "brief": "统计数组中偶数的个数。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n6 7 8 9 10",
        "expected": "3"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n2 5 9 4 13 7",
        "expected": "2"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n12",
        "expected": "1"
      }
    ],
    "sampleStdin": "5\n6 7 8 9 10",
    "sampleStdout": "3",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组偶数个数 · 变式 5\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组偶数个数",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j646",
    "level": "basic",
    "no": 946,
    "title": "指定字符出现次数 · 变式 5",
    "subtitle": "统计字符串中指定字符出现的次数。",
    "brief": "统计字符串中指定字符出现的次数。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行字符串，第二行一个字符。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "helloz\nl",
        "expected": "2"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "bananaz\na",
        "expected": "3"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "abcz\nz",
        "expected": "1"
      }
    ],
    "sampleStdin": "helloz\nl",
    "sampleStdout": "2",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：指定字符出现次数 · 变式 5\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "计数",
      "变式"
    ],
    "input": "第一行字符串，第二行一个字符。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j647",
    "level": "intermediate",
    "no": 947,
    "title": "判断降序数 · 变式 8",
    "subtitle": "判断整数的各位数字是否从左到右不",
    "brief": "判断整数的各位数字是否从左到右不递增。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "20",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "15",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "108",
        "expected": "NO"
      }
    ],
    "sampleStdin": "20",
    "sampleStdout": "YES",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断降序数 · 变式 8\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "判断降序数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j648",
    "level": "intermediate",
    "no": 948,
    "title": "八进制转二进制 · 变式 5",
    "subtitle": "把八进制字符串转换成二进制字符串",
    "brief": "把八进制字符串转换成二进制字符串。（变式训练：换一组输入，解法不变。）",
    "goal": "一个八进制字符串。；一个二进制字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "121",
        "expected": "1010001"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "171",
        "expected": "1111001"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "401",
        "expected": "100000001"
      }
    ],
    "sampleStdin": "121",
    "sampleStdout": "1010001",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：八进制转二进制 · 变式 5\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "进制",
      "八进制转二进制",
      "变式"
    ],
    "input": "一个八进制字符串。",
    "output": "一个二进制字符串。",
    "docs": []
  },
  {
    "id": "z144-j649",
    "level": "intermediate",
    "no": 949,
    "title": "矩阵副对角线和 · 变式 5",
    "subtitle": "求矩阵副对角线（右上到左下）元素",
    "brief": "求矩阵副对角线（右上到左下）元素之和。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，接下来 n 行每行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3\n6 7 8\n9 10 11\n12 13 14",
        "expected": "30"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "2\n4 7\n8 9",
        "expected": "15"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n10",
        "expected": "10"
      }
    ],
    "sampleStdin": "3\n6 7 8\n9 10 11\n12 13 14",
    "sampleStdout": "30",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：矩阵副对角线和 · 变式 5\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "矩阵",
      "矩阵副对角线和",
      "变式"
    ],
    "input": "第一行 n，接下来 n 行每行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j650",
    "level": "basic",
    "no": 950,
    "title": "数组奇数个数 · 变式 5",
    "subtitle": "统计数组中奇数的个数。",
    "brief": "统计数组中奇数的个数。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n6 7 8 9 10",
        "expected": "2"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n2 5 9 4 13 7",
        "expected": "4"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n12",
        "expected": "0"
      }
    ],
    "sampleStdin": "5\n6 7 8 9 10",
    "sampleStdout": "2",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组奇数个数 · 变式 5\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组奇数个数",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j651",
    "level": "intermediate",
    "no": 951,
    "title": "第一个不重复字符 · 变式 5",
    "subtitle": "输出字符串中第一个只出现一次的字",
    "brief": "输出字符串中第一个只出现一次的字符；没有则输出 -1。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；一个字符或 -1。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "h"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "J"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "a"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "h",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：第一个不重复字符 · 变式 5\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "字符串",
      "第一个不重复字符",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "一个字符或 -1。",
    "docs": []
  },
  {
    "id": "z144-j652",
    "level": "intermediate",
    "no": 952,
    "title": "判断升序数 · 变式 5",
    "subtitle": "判断整数的各位数字是否从左到右不",
    "brief": "判断整数的各位数字是否从左到右不递减。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "17",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "12",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "105",
        "expected": "NO"
      }
    ],
    "sampleStdin": "17",
    "sampleStdout": "YES",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断升序数 · 变式 5\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "判断升序数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j653",
    "level": "intermediate",
    "no": 953,
    "title": "十六进制转二进制 · 变式 5",
    "subtitle": "把十六进制字符串转换成二进制字符",
    "brief": "把十六进制字符串转换成二进制字符串。（变式训练：换一组输入，解法不变。）",
    "goal": "一个十六进制字符串。；一个二进制字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "1A1",
        "expected": "110100001"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "FF1",
        "expected": "111111110001"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "101",
        "expected": "100000001"
      }
    ],
    "sampleStdin": "1A1",
    "sampleStdout": "110100001",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：十六进制转二进制 · 变式 5\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "进制",
      "十六进制转二进制",
      "变式"
    ],
    "input": "一个十六进制字符串。",
    "output": "一个二进制字符串。",
    "docs": []
  },
  {
    "id": "z144-j654",
    "level": "intermediate",
    "no": 954,
    "title": "矩阵四个角和 · 变式 5",
    "subtitle": "求矩阵左上、右上、左下、右下四个",
    "brief": "求矩阵左上、右上、左下、右下四个角元素之和。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，接下来 n 行每行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3\n6 7 8\n9 10 11\n12 13 14",
        "expected": "40"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "2\n4 7\n8 9",
        "expected": "28"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n10",
        "expected": "10"
      }
    ],
    "sampleStdin": "3\n6 7 8\n9 10 11\n12 13 14",
    "sampleStdout": "40",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：矩阵四个角和 · 变式 5\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "矩阵",
      "矩阵四个角和",
      "变式"
    ],
    "input": "第一行 n，接下来 n 行每行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j655",
    "level": "intermediate",
    "no": 955,
    "title": "数组元素乘积 · 变式 5",
    "subtitle": "求数组中所有元素的乘积。",
    "brief": "求数组中所有元素的乘积。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n6 7 8 9 10",
        "expected": "30240"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n2 5 9 4 13 7",
        "expected": "32760"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n12",
        "expected": "12"
      }
    ],
    "sampleStdin": "5\n6 7 8 9 10",
    "sampleStdout": "30240",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组元素乘积 · 变式 5\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数组",
      "数组元素乘积",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j656",
    "level": "basic",
    "no": 956,
    "title": "最后一个单词 · 变式 5",
    "subtitle": "输出字符串中最后一个单词。",
    "brief": "输出字符串中最后一个单词。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；一个单词。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "worldz"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "2026z"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "cz"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "worldz",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：最后一个单词 · 变式 5\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "最后一个单词",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "一个单词。",
    "docs": []
  },
  {
    "id": "z144-j657",
    "level": "intermediate",
    "no": 957,
    "title": "判断哈沙德数 · 变式 8",
    "subtitle": "判断整数能否被它的数位和整除。",
    "brief": "判断整数能否被它的数位和整除。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "20",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "19",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "108",
        "expected": "YES"
      }
    ],
    "sampleStdin": "20",
    "sampleStdout": "YES",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断哈沙德数 · 变式 8\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "判断哈沙德数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j658",
    "level": "intermediate",
    "no": 958,
    "title": "二进制转十六进制 · 变式 5",
    "subtitle": "把二进制字符串转换成十六进制字符",
    "brief": "把二进制字符串转换成十六进制字符串。（变式训练：换一组输入，解法不变。）",
    "goal": "一个二进制字符串。；一个大写十六进制字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "10101",
        "expected": "15"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "11111",
        "expected": "1F"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1000001",
        "expected": "41"
      }
    ],
    "sampleStdin": "10101",
    "sampleStdout": "15",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：二进制转十六进制 · 变式 5\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "进制",
      "二进制转十六进制",
      "变式"
    ],
    "input": "一个二进制字符串。",
    "output": "一个大写十六进制字符串。",
    "docs": []
  },
  {
    "id": "z144-j659",
    "level": "challenge",
    "no": 959,
    "title": "矩阵是否对称 · 变式 5",
    "subtitle": "判断矩阵是否关于主对角线对称。",
    "brief": "判断矩阵是否关于主对角线对称。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，接下来 n 行每行 n 个整数。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3\n6 7 8\n9 10 11\n12 13 14",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "2\n4 7\n8 9",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n10",
        "expected": "YES"
      }
    ],
    "sampleStdin": "3\n6 7 8\n9 10 11\n12 13 14",
    "sampleStdout": "NO",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：矩阵是否对称 · 变式 5\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 230,
    "concepts": [
      "矩阵",
      "矩阵是否对称",
      "变式"
    ],
    "input": "第一行 n，接下来 n 行每行 n 个整数。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j660",
    "level": "basic",
    "no": 960,
    "title": "数组平方和 · 变式 5",
    "subtitle": "求数组中每个元素平方后的总和。",
    "brief": "求数组中每个元素平方后的总和。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n6 7 8 9 10",
        "expected": "330"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n2 5 9 4 13 7",
        "expected": "344"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n12",
        "expected": "144"
      }
    ],
    "sampleStdin": "5\n6 7 8 9 10",
    "sampleStdout": "330",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组平方和 · 变式 5\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组平方和",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j661",
    "level": "basic",
    "no": 961,
    "title": "首字母缩写 · 变式 5",
    "subtitle": "把每个单词的首字母转成大写并拼接",
    "brief": "把每个单词的首字母转成大写并拼接输出。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；一个大写缩写。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "HW"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "J2"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "ABC"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "HW",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：首字母缩写 · 变式 5\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "首字母缩写",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "一个大写缩写。",
    "docs": []
  },
  {
    "id": "z144-j662",
    "level": "basic",
    "no": 962,
    "title": "数组绝对值和 · 变式 5",
    "subtitle": "求数组中每个元素绝对值的总和。",
    "brief": "求数组中每个元素绝对值的总和。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n6 7 8 9 10",
        "expected": "40"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n2 5 9 4 13 7",
        "expected": "40"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n12",
        "expected": "12"
      }
    ],
    "sampleStdin": "5\n6 7 8 9 10",
    "sampleStdout": "40",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组绝对值和 · 变式 5\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组绝对值和",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j663",
    "level": "intermediate",
    "no": 963,
    "title": "判断 2 的幂 · 变式 8",
    "subtitle": "判断整数是否为 2 的正整数次幂",
    "brief": "判断整数是否为 2 的正整数次幂。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "16",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "18",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "9",
        "expected": "NO"
      }
    ],
    "sampleStdin": "16",
    "sampleStdout": "YES",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断 2 的幂 · 变式 8\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "判断 2 的幂",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j664",
    "level": "intermediate",
    "no": 964,
    "title": "矩阵每行反转 · 变式 5",
    "subtitle": "把矩阵每一行左右反转后输出。",
    "brief": "把矩阵每一行左右反转后输出。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，接下来 n 行每行 n 个整数。；n 行，每行 m 个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3\n6 7 8\n9 10 11\n12 13 14",
        "expected": "8 7 6\n11 10 9\n14 13 12"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "2\n4 7\n8 9",
        "expected": "7 4\n9 8"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n10",
        "expected": "10"
      }
    ],
    "sampleStdin": "3\n6 7 8\n9 10 11\n12 13 14",
    "sampleStdout": "8 7 6\n11 10 9\n14 13 12",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：矩阵每行反转 · 变式 5\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "矩阵",
      "矩阵每行反转",
      "变式"
    ],
    "input": "第一行 n，接下来 n 行每行 n 个整数。",
    "output": "n 行，每行 m 个整数。",
    "docs": []
  },
  {
    "id": "z144-j665",
    "level": "basic",
    "no": 965,
    "title": "数组极差 · 变式 5",
    "subtitle": "求数组最大值与最小值的差。",
    "brief": "求数组最大值与最小值的差。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n6 7 8 9 10",
        "expected": "4"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n2 5 9 4 13 7",
        "expected": "11"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n12",
        "expected": "0"
      }
    ],
    "sampleStdin": "5\n6 7 8 9 10",
    "sampleStdout": "4",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组极差 · 变式 5\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组极差",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j666",
    "level": "basic",
    "no": 966,
    "title": "判断 3 的倍数 · 变式 8",
    "subtitle": "判断整数是否为 3 的倍数。",
    "brief": "判断整数是否为 3 的倍数。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "20",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "15",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "108",
        "expected": "YES"
      }
    ],
    "sampleStdin": "20",
    "sampleStdout": "NO",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断 3 的倍数 · 变式 8\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "整数",
      "判断 3 的倍数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j667",
    "level": "intermediate",
    "no": 967,
    "title": "矩阵主对角线最大值 · 变式 5",
    "subtitle": "求矩阵主对角线上的最大元素。",
    "brief": "求矩阵主对角线上的最大元素。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，接下来 n 行每行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3\n6 7 8\n9 10 11\n12 13 14",
        "expected": "14"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "2\n4 7\n8 9",
        "expected": "9"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n10",
        "expected": "10"
      }
    ],
    "sampleStdin": "3\n6 7 8\n9 10 11\n12 13 14",
    "sampleStdout": "14",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：矩阵主对角线最大值 · 变式 5\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "矩阵",
      "矩阵主对角线最大值",
      "变式"
    ],
    "input": "第一行 n，接下来 n 行每行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j668",
    "level": "intermediate",
    "no": 968,
    "title": "数组第二大值 · 变式 5",
    "subtitle": "输出数组中第二大的不同元素。",
    "brief": "输出数组中第二大的不同元素。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n6 7 8 9 10",
        "expected": "9"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n2 5 9 4 13 7",
        "expected": "9"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n12",
        "expected": "12"
      }
    ],
    "sampleStdin": "5\n6 7 8 9 10",
    "sampleStdout": "9",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组第二大值 · 变式 5\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数组",
      "数组第二大值",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j669",
    "level": "basic",
    "no": 969,
    "title": "不同字符个数 · 变式 5",
    "subtitle": "统计字符串中不同的非空格字符个数",
    "brief": "统计字符串中不同的非空格字符个数。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "8"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "7"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "4"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "8",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：不同字符个数 · 变式 5\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "不同字符个数",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j670",
    "level": "intermediate",
    "no": 970,
    "title": "判断互质 · 变式 5",
    "subtitle": "判断两个整数是否互质。",
    "brief": "判断两个整数是否互质。（变式训练：换一组输入，解法不变。）",
    "goal": "一行两个整数。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "17 23",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "12 10",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "105 80",
        "expected": "NO"
      }
    ],
    "sampleStdin": "17 23",
    "sampleStdout": "YES",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断互质 · 变式 5\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数字",
      "判断互质",
      "变式"
    ],
    "input": "一行两个整数。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j671",
    "level": "intermediate",
    "no": 971,
    "title": "矩阵副对角线最大值 · 变式 5",
    "subtitle": "求矩阵副对角线上的最大元素。",
    "brief": "求矩阵副对角线上的最大元素。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，接下来 n 行每行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3\n6 7 8\n9 10 11\n12 13 14",
        "expected": "12"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "2\n4 7\n8 9",
        "expected": "8"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n10",
        "expected": "10"
      }
    ],
    "sampleStdin": "3\n6 7 8\n9 10 11\n12 13 14",
    "sampleStdout": "12",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：矩阵副对角线最大值 · 变式 5\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "矩阵",
      "矩阵副对角线最大值",
      "变式"
    ],
    "input": "第一行 n，接下来 n 行每行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j672",
    "level": "intermediate",
    "no": 972,
    "title": "数组第二小值 · 变式 5",
    "subtitle": "输出数组中第二小的不同元素。",
    "brief": "输出数组中第二小的不同元素。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n6 7 8 9 10",
        "expected": "7"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n2 5 9 4 13 7",
        "expected": "4"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n12",
        "expected": "12"
      }
    ],
    "sampleStdin": "5\n6 7 8 9 10",
    "sampleStdout": "7",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组第二小值 · 变式 5\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数组",
      "数组第二小值",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j673",
    "level": "intermediate",
    "no": 973,
    "title": "最高频字符 · 变式 5",
    "subtitle": "输出字符串中出现次数最多的非空格",
    "brief": "输出字符串中出现次数最多的非空格字符；并列取 ASCII 较小者。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；一个字符。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "l"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "2"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "a"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "l",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：最高频字符 · 变式 5\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "字符串",
      "最高频字符",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "一个字符。",
    "docs": []
  },
  {
    "id": "z144-j674",
    "level": "challenge",
    "no": 974,
    "title": "判断丰数 · 变式 8",
    "subtitle": "判断整数的真因子之和是否大于它本",
    "brief": "判断整数的真因子之和是否大于它本身。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "20",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "15",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "108",
        "expected": "YES"
      }
    ],
    "sampleStdin": "20",
    "sampleStdout": "YES",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断丰数 · 变式 8\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 230,
    "concepts": [
      "整数",
      "判断丰数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j675",
    "level": "intermediate",
    "no": 975,
    "title": "矩阵每列最小值 · 变式 5",
    "subtitle": "分别求矩阵每一列的最小值。",
    "brief": "分别求矩阵每一列的最小值。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n、m，接下来 n 行每行 m 个整数。；一行 m 个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "2 3\n6 7 8\n9 10 11",
        "expected": "6 7 8"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "3 2\n4 7\n8 9\n10 11",
        "expected": "4 7"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1 1\n12",
        "expected": "12"
      }
    ],
    "sampleStdin": "2 3\n6 7 8\n9 10 11",
    "sampleStdout": "6 7 8",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：矩阵每列最小值 · 变式 5\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "矩阵",
      "矩阵每列最小值",
      "变式"
    ],
    "input": "第一行 n、m，接下来 n 行每行 m 个整数。",
    "output": "一行 m 个整数。",
    "docs": []
  },
  {
    "id": "z144-j676",
    "level": "intermediate",
    "no": 976,
    "title": "数组频率最高元素 · 变式 5",
    "subtitle": "输出数组中出现次数最多的元素；并",
    "brief": "输出数组中出现次数最多的元素；并列时取较小的值。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n6 7 8 9 10",
        "expected": "6"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n2 5 9 4 13 7",
        "expected": "2"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n12",
        "expected": "12"
      }
    ],
    "sampleStdin": "5\n6 7 8 9 10",
    "sampleStdout": "6",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组频率最高元素 · 变式 5\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数组",
      "数组频率最高元素",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j677",
    "level": "challenge",
    "no": 977,
    "title": "判断亏数 · 变式 8",
    "subtitle": "判断整数的真因子之和是否小于它本",
    "brief": "判断整数的真因子之和是否小于它本身。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "20",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "15",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "108",
        "expected": "NO"
      }
    ],
    "sampleStdin": "20",
    "sampleStdout": "NO",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断亏数 · 变式 8\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 230,
    "concepts": [
      "整数",
      "判断亏数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j678",
    "level": "basic",
    "no": 978,
    "title": "数组指定值出现次数 · 变式 5",
    "subtitle": "统计数组中指定值 x 出现的次数",
    "brief": "统计数组中指定值 x 出现的次数。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n、x，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5 8\n6 7 8 9 10",
        "expected": "1"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6 6\n2 5 9 4 13 7",
        "expected": "0"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "4 14\n14 13 12 11",
        "expected": "1"
      }
    ],
    "sampleStdin": "5 8\n6 7 8 9 10",
    "sampleStdout": "1",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组指定值出现次数 · 变式 5\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "查找",
      "变式"
    ],
    "input": "第一行 n、x，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j679",
    "level": "basic",
    "no": 979,
    "title": "是否全字母 · 变式 5",
    "subtitle": "判断字符串是否只由字母组成。",
    "brief": "判断字符串是否只由字母组成。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "Helloz",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "abcz",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a1z",
        "expected": "NO"
      }
    ],
    "sampleStdin": "Helloz",
    "sampleStdout": "YES",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：是否全字母 · 变式 5\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "是否全字母",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j680",
    "level": "intermediate",
    "no": 980,
    "title": "判断三角数 · 变式 8",
    "subtitle": "判断整数能否表示成 1+2+..",
    "brief": "判断整数能否表示成 1+2+...+k。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "18",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "15",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "16",
        "expected": "NO"
      }
    ],
    "sampleStdin": "18",
    "sampleStdout": "NO",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断三角数 · 变式 8\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "判断三角数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j681",
    "level": "intermediate",
    "no": 981,
    "title": "数组高于平均值个数 · 变式 5",
    "subtitle": "统计数组中严格大于平均值的元素个",
    "brief": "统计数组中严格大于平均值的元素个数。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n6 7 8 9 10",
        "expected": "2"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n2 5 9 4 13 7",
        "expected": "3"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n12",
        "expected": "0"
      }
    ],
    "sampleStdin": "5\n6 7 8 9 10",
    "sampleStdout": "2",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组高于平均值个数 · 变式 5\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数组",
      "数组高于平均值个数",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j682",
    "level": "basic",
    "no": 982,
    "title": "判断两位数 · 变式 5",
    "subtitle": "判断整数是否为两位数。",
    "brief": "判断整数是否为两位数。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "17",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "12",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "105",
        "expected": "NO"
      }
    ],
    "sampleStdin": "17",
    "sampleStdout": "YES",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断两位数 · 变式 5\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "整数",
      "判断两位数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j683",
    "level": "intermediate",
    "no": 983,
    "title": "数组整除元素个数 · 变式 5",
    "subtitle": "统计数组中能被 x 整除的元素个",
    "brief": "统计数组中能被 x 整除的元素个数。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n、x，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5 6\n6 7 8 9 10",
        "expected": "1"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6 7\n2 5 9 4 13 7",
        "expected": "1"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "4 9\n14 13 12 11",
        "expected": "0"
      }
    ],
    "sampleStdin": "5 6\n6 7 8 9 10",
    "sampleStdout": "1",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组整除元素个数 · 变式 5\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数组",
      "查找",
      "变式"
    ],
    "input": "第一行 n、x，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j684",
    "level": "intermediate",
    "no": 984,
    "title": "连续重复最大长度 · 变式 5",
    "subtitle": "输出字符串中同一个字符连续出现的",
    "brief": "输出字符串中同一个字符连续出现的最大长度。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "2"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "1"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "1"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "2",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：连续重复最大长度 · 变式 5\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "字符串",
      "连续重复最大长度",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j685",
    "level": "challenge",
    "no": 985,
    "title": "判断丑数 · 变式 5",
    "subtitle": "判断整数的质因数是否只包含 2、",
    "brief": "判断整数的质因数是否只包含 2、3、5。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；YES 或 NO。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "17",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "12",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "105",
        "expected": "NO"
      }
    ],
    "sampleStdin": "17",
    "sampleStdout": "NO",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：判断丑数 · 变式 5\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 230,
    "concepts": [
      "整数",
      "判断丑数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z144-j686",
    "level": "intermediate",
    "no": 986,
    "title": "数组首尾配对最大和 · 变式 5",
    "subtitle": "把数组首尾两两配对，输出配对和的",
    "brief": "把数组首尾两两配对，输出配对和的最大值。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n6 7 8 9 10",
        "expected": "16"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n2 5 9 4 13 7",
        "expected": "18"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n12",
        "expected": "24"
      }
    ],
    "sampleStdin": "5\n6 7 8 9 10",
    "sampleStdout": "16",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组首尾配对最大和 · 变式 5\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数组",
      "数组首尾配对最大和",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j687",
    "level": "basic",
    "no": 987,
    "title": "字符串中字母个数 · 变式 5",
    "subtitle": "统计字符串中英文字母的总个数。",
    "brief": "统计字符串中英文字母的总个数。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "11"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "5"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "4"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "11",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：字符串中字母个数 · 变式 5\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "字符串中字母个数",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j688",
    "level": "basic",
    "no": 988,
    "title": "数组升序排序 · 变式 5",
    "subtitle": "把数组按从小到大排序后输出。",
    "brief": "把数组按从小到大排序后输出。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一行升序排列的整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n6 7 8 9 10",
        "expected": "6 7 8 9 10"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n2 5 9 4 13 7",
        "expected": "2 4 5 7 9 13"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n12",
        "expected": "12"
      }
    ],
    "sampleStdin": "5\n6 7 8 9 10",
    "sampleStdout": "6 7 8 9 10",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组升序排序 · 变式 5\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组升序排序",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一行升序排列的整数。",
    "docs": []
  },
  {
    "id": "z144-j689",
    "level": "basic",
    "no": 989,
    "title": "字符串转大写 · 变式 5",
    "subtitle": "把字符串中的字母全部转成大写。",
    "brief": "把字符串中的字母全部转成大写。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；转换后的字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "HELLO WORLDZ"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "JAVA 2026Z"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "A B CZ"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "HELLO WORLDZ",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：字符串转大写 · 变式 5\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "字符串转大写",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "转换后的字符串。",
    "docs": []
  },
  {
    "id": "z144-j690",
    "level": "basic",
    "no": 990,
    "title": "数位最大值 · 变式 5",
    "subtitle": "输出整数各位数字中的最大值。",
    "brief": "输出整数各位数字中的最大值。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；一个数字字符。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "17",
        "expected": "7"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "12",
        "expected": "2"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "105",
        "expected": "5"
      }
    ],
    "sampleStdin": "17",
    "sampleStdout": "7",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数位最大值 · 变式 5\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "整数",
      "数位最大值",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "一个数字字符。",
    "docs": []
  },
  {
    "id": "z144-j691",
    "level": "basic",
    "no": 991,
    "title": "数组降序排序 · 变式 5",
    "subtitle": "把数组按从大到小排序后输出。",
    "brief": "把数组按从大到小排序后输出。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一行降序排列的整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n6 7 8 9 10",
        "expected": "10 9 8 7 6"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n2 5 9 4 13 7",
        "expected": "13 9 7 5 4 2"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n12",
        "expected": "12"
      }
    ],
    "sampleStdin": "5\n6 7 8 9 10",
    "sampleStdout": "10 9 8 7 6",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组降序排序 · 变式 5\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组降序排序",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一行降序排列的整数。",
    "docs": []
  },
  {
    "id": "z144-j692",
    "level": "basic",
    "no": 992,
    "title": "字符串转小写 · 变式 5",
    "subtitle": "把字符串中的字母全部转成小写。",
    "brief": "把字符串中的字母全部转成小写。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；转换后的字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "hello worldz"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "java 2026z"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "a b cz"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "hello worldz",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：字符串转小写 · 变式 5\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "字符串转小写",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "转换后的字符串。",
    "docs": []
  },
  {
    "id": "z144-j693",
    "level": "basic",
    "no": 993,
    "title": "数位最小值 · 变式 5",
    "subtitle": "输出整数各位数字中的最小值。",
    "brief": "输出整数各位数字中的最小值。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；一个数字字符。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "17",
        "expected": "1"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "12",
        "expected": "1"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "105",
        "expected": "0"
      }
    ],
    "sampleStdin": "17",
    "sampleStdout": "1",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数位最小值 · 变式 5\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "整数",
      "数位最小值",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "一个数字字符。",
    "docs": []
  },
  {
    "id": "z144-j694",
    "level": "intermediate",
    "no": 994,
    "title": "数组左旋 · 变式 5",
    "subtitle": "把数组整体向左旋转 k 个位置。",
    "brief": "把数组整体向左旋转 k 个位置。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n、k，第二行 n 个整数。；一行旋转后的数组。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5 2\n6 7 8 9 10",
        "expected": "8 9 10 6 7"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6 3\n2 5 9 4 13 7",
        "expected": "4 13 7 2 5 9"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "4 4\n14 13 12 11",
        "expected": "14 13 12 11"
      }
    ],
    "sampleStdin": "5 2\n6 7 8 9 10",
    "sampleStdout": "8 9 10 6 7",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组左旋 · 变式 5\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数组",
      "参数",
      "变式"
    ],
    "input": "第一行 n、k，第二行 n 个整数。",
    "output": "一行旋转后的数组。",
    "docs": []
  },
  {
    "id": "z144-j695",
    "level": "basic",
    "no": 995,
    "title": "大小写互换 · 变式 5",
    "subtitle": "把大写字母转小写、小写字母转大写",
    "brief": "把大写字母转小写、小写字母转大写。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；转换后的字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "HELLO WORLDZ"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "jAVA 2026Z"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "A B CZ"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "HELLO WORLDZ",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：大小写互换 · 变式 5\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "大小写互换",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "转换后的字符串。",
    "docs": []
  },
  {
    "id": "z144-j696",
    "level": "basic",
    "no": 996,
    "title": "数位个数 · 变式 5",
    "subtitle": "输出整数的十进制位数。",
    "brief": "输出整数的十进制位数。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "17",
        "expected": "2"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "12",
        "expected": "2"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "105",
        "expected": "3"
      }
    ],
    "sampleStdin": "17",
    "sampleStdout": "2",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数位个数 · 变式 5\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "整数",
      "数位个数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j697",
    "level": "basic",
    "no": 997,
    "title": "数组右移一位 · 变式 5",
    "subtitle": "把数组整体向右移动一位，末尾元素",
    "brief": "把数组整体向右移动一位，末尾元素搬到开头。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一行移动后的数组。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n6 7 8 9 10",
        "expected": "10 6 7 8 9"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n2 5 9 4 13 7",
        "expected": "7 2 5 9 4 13"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n12",
        "expected": "12"
      }
    ],
    "sampleStdin": "5\n6 7 8 9 10",
    "sampleStdout": "10 6 7 8 9",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组右移一位 · 变式 5\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "数组右移一位",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一行移动后的数组。",
    "docs": []
  },
  {
    "id": "z144-j698",
    "level": "basic",
    "no": 998,
    "title": "去除所有空格 · 变式 5",
    "subtitle": "删除字符串中的所有空格。",
    "brief": "删除字符串中的所有空格。（变式训练：换一组输入，解法不变。）",
    "goal": "一行字符串。；删除空格后的字符串。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello worldz",
        "expected": "helloworldz"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "Java 2026z",
        "expected": "Java2026z"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b cz",
        "expected": "abcz"
      }
    ],
    "sampleStdin": "hello worldz",
    "sampleStdout": "helloworldz",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：去除所有空格 · 变式 5\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "去除所有空格",
      "变式"
    ],
    "input": "一行字符串。",
    "output": "删除空格后的字符串。",
    "docs": []
  },
  {
    "id": "z144-j699",
    "level": "intermediate",
    "no": 999,
    "title": "数位偶数个数 · 变式 5",
    "subtitle": "统计整数各位数字中偶数的个数。",
    "brief": "统计整数各位数字中偶数的个数。（变式训练：换一组输入，解法不变。）",
    "goal": "一个整数 n。；一个整数。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "17",
        "expected": "0"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "12",
        "expected": "1"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "105",
        "expected": "1"
      }
    ],
    "sampleStdin": "17",
    "sampleStdout": "0",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数位偶数个数 · 变式 5\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "整数",
      "数位偶数个数",
      "变式"
    ],
    "input": "一个整数 n。",
    "output": "一个整数。",
    "docs": []
  },
  {
    "id": "z144-j700",
    "level": "intermediate",
    "no": 1000,
    "title": "数组去重保序 · 变式 5",
    "subtitle": "删除重复元素，保留每个元素第一次",
    "brief": "删除重复元素，保留每个元素第一次出现的顺序。（变式训练：换一组输入，解法不变。）",
    "goal": "第一行 n，第二行 n 个整数。；一行去重后的数组。",
    "hints": [
      "先按格式把数据读完整。",
      "把边界值单独验证一次，再输出。",
      "先按新输入手算一组，再套原解法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n6 7 8 9 10",
        "expected": "6 7 8 9 10"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6\n2 5 9 4 13 7",
        "expected": "2 5 9 4 13 7"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n12",
        "expected": "12"
      }
    ],
    "sampleStdin": "5\n6 7 8 9 10",
    "sampleStdout": "6 7 8 9 10",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组去重保序 · 变式 5\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 170,
    "concepts": [
      "数组",
      "数组去重保序",
      "变式"
    ],
    "input": "第一行 n，第二行 n 个整数。",
    "output": "一行去重后的数组。",
    "docs": []
  }
]);
