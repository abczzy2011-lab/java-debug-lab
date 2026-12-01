/* z142 · +50 道输出实现题（基础 17 / 进阶 17 / 挑战 16），expected 由 Python 参考实现生成。 */
(function (bank, tasks) {
  if (!bank || !Array.isArray(bank.tasks)) return;
  bank.tasks.push.apply(bank.tasks, tasks);
  bank.version = '20261201z142';
})(window.JAVA_OUTPUT_BANK, [
  {
    "id": "z142-j01",
    "level": "basic",
    "no": 85,
    "title": "数组逆序",
    "subtitle": "从后往前读一遍",
    "brief": "把读入的 n 个整数按相反顺序输出。",
    "goal": "第一行整数 n，第二行 n 个整数；按从最后一个到第一个的顺序输出，空格分隔。",
    "hints": [
      "先读入整个数组，再从 n-1 倒着访问。",
      "输出末尾不要多打空格。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n1 2 3 4 5",
        "expected": "5 4 3 2 1"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "1\n7",
        "expected": "7"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "6\n-1 0 3 -2 8 4",
        "expected": "4 8 -2 3 0 -1"
      }
    ],
    "sampleStdin": "5\n1 2 3 4 5",
    "sampleStdout": "5 4 3 2 1",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组逆序\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "逆序遍历"
    ],
    "input": "第一行一个整数 n（1 ≤ n ≤ 1000）；第二行 n 个整数。",
    "output": "一行 n 个整数，为逆序后的数组。",
    "docs": []
  },
  {
    "id": "z142-j02",
    "level": "basic",
    "no": 86,
    "title": "第 k 小元素",
    "subtitle": "排序后直接取",
    "brief": "在一组整数中找出第 k 小的元素。",
    "goal": "第一行 n 和 k，第二行 n 个整数；输出从小到大排第 k 个的数。",
    "hints": [
      "可以先排序再取下标 k-1。",
      "k 从 1 开始计数，不要越界。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5 2\n5 1 4 2 3",
        "expected": "2"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "6 6\n9 8 7 6 5 4",
        "expected": "9"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "3 1\n3 1 2",
        "expected": "1"
      }
    ],
    "sampleStdin": "5 2\n5 1 4 2 3",
    "sampleStdout": "2",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：第 k 小元素\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "排序",
      "下标"
    ],
    "input": "第一行两个整数 n、k（1 ≤ k ≤ n ≤ 1000）；第二行 n 个整数。",
    "output": "一个整数，表示第 k 小的元素。",
    "docs": []
  },
  {
    "id": "z142-j03",
    "level": "basic",
    "no": 87,
    "title": "奇偶位置和",
    "subtitle": "按 1 开始的位置分组",
    "brief": "分别求奇数位置和偶数位置上的元素之和。",
    "goal": "第一行 n，第二行 n 个整数；输出“奇数位置和 偶数位置和”。",
    "hints": [
      "位置从 1 开始，数组下标 0 对应奇数位置。",
      "两个和都要初始化为 0。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n1 2 3 4 5",
        "expected": "9 6"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "4\n-1 5 2 8",
        "expected": "1 13"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n7",
        "expected": "7 0"
      }
    ],
    "sampleStdin": "5\n1 2 3 4 5",
    "sampleStdout": "9 6",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：奇偶位置和\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "遍历",
      "分类求和"
    ],
    "input": "第一行一个整数 n（1 ≤ n ≤ 1000）；第二行 n 个整数。",
    "output": "一行两个整数，用空格分隔。",
    "docs": []
  },
  {
    "id": "z142-j04",
    "level": "basic",
    "no": 88,
    "title": "字符串反转",
    "subtitle": "整行倒过来",
    "brief": "把输入的一行字符串完全反转后输出。",
    "goal": "读入一行可见字符（可能含空格），输出反转后的字符串。",
    "hints": [
      "按整行读入，不要用 split 丢掉空格。",
      "可以双指针交换，也可以直接倒序。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello",
        "expected": "olleh"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "abc123",
        "expected": "321cba"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "racecar",
        "expected": "racecar"
      }
    ],
    "sampleStdin": "hello",
    "sampleStdout": "olleh",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：字符串反转\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "双指针"
    ],
    "input": "一行字符串，长度不超过 1000。",
    "output": "反转后的字符串。",
    "docs": []
  },
  {
    "id": "z142-j05",
    "level": "basic",
    "no": 89,
    "title": "元音计数",
    "subtitle": "只数 a e i o u",
    "brief": "统计字符串中元音字母的个数。",
    "goal": "读入一行小写字母和空格，统计 a、e、i、o、u 出现次数（不区分大小写）。",
    "hints": [
      "统一转小写后再判断。",
      "空格和标点不计入。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "education",
        "expected": "5"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "hello",
        "expected": "2"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "rhythm",
        "expected": "0"
      }
    ],
    "sampleStdin": "education",
    "sampleStdout": "5",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：元音计数\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "计数"
    ],
    "input": "一行字符串，长度不超过 1000。",
    "output": "一个整数，表示元音个数。",
    "docs": []
  },
  {
    "id": "z142-j06",
    "level": "basic",
    "no": 90,
    "title": "辅音计数",
    "subtitle": "元音之外的字母",
    "brief": "统计字符串中辅音字母的个数。",
    "goal": "读入一行小写字母，统计不是 a、e、i、o、u 的字母个数。",
    "hints": [
      "只统计字母，空格不参与。",
      "可以先判断 isalpha，再排除元音。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello",
        "expected": "3"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "rhythm",
        "expected": "6"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "abc",
        "expected": "2"
      }
    ],
    "sampleStdin": "hello",
    "sampleStdout": "3",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：辅音计数\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "条件判断"
    ],
    "input": "一行字符串，长度不超过 1000。",
    "output": "一个整数，表示辅音个数。",
    "docs": []
  },
  {
    "id": "z142-j07",
    "level": "basic",
    "no": 91,
    "title": "最长单词长度",
    "subtitle": "按空格切分",
    "brief": "求一行英文中最长单词的字符数。",
    "goal": "读入一行由空格分隔的单词，输出最长单词的长度。",
    "hints": [
      "用 split 把单词分开。",
      "空输入时长度按 0 处理。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "the quick brown fox",
        "expected": "5"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "a bb ccc",
        "expected": "3"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "hello",
        "expected": "5"
      }
    ],
    "sampleStdin": "the quick brown fox",
    "sampleStdout": "5",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：最长单词长度\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "split"
    ],
    "input": "一行英文单词，单词之间用空格分隔。",
    "output": "一个整数，表示最长单词长度。",
    "docs": []
  },
  {
    "id": "z142-j08",
    "level": "basic",
    "no": 92,
    "title": "单词首字母大写",
    "subtitle": "每个词只改首字母",
    "brief": "把每个单词的首字母变成大写，其余字母变小写。",
    "goal": "读入一行空格分隔的单词，输出同样顺序的标题格式。",
    "hints": [
      "对每个单词取第一个字符 upper。",
      "其余部分统一 lower。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello world",
        "expected": "Hello World"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "java script",
        "expected": "Java Script"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a b c",
        "expected": "A B C"
      }
    ],
    "sampleStdin": "hello world",
    "sampleStdout": "Hello World",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：单词首字母大写\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "大小写"
    ],
    "input": "一行英文单词，单词之间用空格分隔。",
    "output": "一行处理后的单词。",
    "docs": []
  },
  {
    "id": "z142-j09",
    "level": "basic",
    "no": 93,
    "title": "字符替换",
    "subtitle": "一行文本，一行规则",
    "brief": "把文本中出现的某个字符全部替换成另一个字符。",
    "goal": "第一行原文本，第二行两个字符 a b；把文本中的 a 全部换成 b。",
    "hints": [
      "第二行按空格拆成两个字符。",
      "替换是全局的，不是只换第一个。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello\nl L",
        "expected": "heLLo"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "banana\na o",
        "expected": "bonono"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "abc\nx y",
        "expected": "abc"
      }
    ],
    "sampleStdin": "hello\nl L",
    "sampleStdout": "heLLo",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：字符替换\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "replace"
    ],
    "input": "第一行原文本；第二行两个字符，用空格分隔。",
    "output": "替换后的文本。",
    "docs": []
  },
  {
    "id": "z142-j10",
    "level": "basic",
    "no": 94,
    "title": "子串出现次数",
    "subtitle": "不允许重叠",
    "brief": "统计一个短字符串在长字符串中出现了多少次。",
    "goal": "第一行文本，第二行模式串；按不重叠方式计数。",
    "hints": [
      "可以直接用语言自带的 count。",
      "模式串为空时按 0 处理。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "aaaa\naa",
        "expected": "2"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "hello\nll",
        "expected": "1"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "abcabc\nabc",
        "expected": "2"
      }
    ],
    "sampleStdin": "aaaa\naa",
    "sampleStdout": "2",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：子串出现次数\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "模式匹配"
    ],
    "input": "第一行文本；第二行模式串，长度不超过文本。",
    "output": "一个整数，表示出现次数。",
    "docs": []
  },
  {
    "id": "z142-j11",
    "level": "basic",
    "no": 95,
    "title": "移除指定字符",
    "subtitle": "只删一种字符",
    "brief": "删除文本中所有指定的字符，其余字符保持原顺序。",
    "goal": "第一行文本，第二行一个字符；输出删除该字符后的结果。",
    "hints": [
      "逐字符拼接，跳过节目标字符。",
      "不要误删其他字符。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello\nl",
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
    "sampleStdin": "hello\nl",
    "sampleStdout": "heo",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：移除指定字符\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "过滤"
    ],
    "input": "第一行文本；第二行一个字符。",
    "output": "删除后的文本。",
    "docs": []
  },
  {
    "id": "z142-j12",
    "level": "basic",
    "no": 96,
    "title": "全字母句",
    "subtitle": "26 个字母都要出现",
    "brief": "判断一句话是否包含全部 26 个英文字母。",
    "goal": "读入一行小写字母和空格；若 a 到 z 都至少出现一次输出 YES，否则输出 NO。",
    "hints": [
      "用集合收集出现过的字母。",
      "最后比较集合大小是否为 26。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "the quick brown fox jumps over the lazy dog",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "hello world",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "abcdefghijklmnopqrstuvwxyz",
        "expected": "YES"
      }
    ],
    "sampleStdin": "the quick brown fox jumps over the lazy dog",
    "sampleStdout": "YES",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：全字母句\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "集合",
      "字符串"
    ],
    "input": "一行字符串，只含小写字母和空格。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z142-j13",
    "level": "basic",
    "no": 97,
    "title": "同构字符串",
    "subtitle": "字符映射要一一对应",
    "brief": "判断两个等长字符串是否同构。",
    "goal": "第一行 s，第二行 t；如果 s 中每个字符都能唯一映射到 t 中对应字符，输出 YES，否则 NO。",
    "hints": [
      "需要同时检查 s→t 和 t→s 两个方向。",
      "相同字符必须映射到相同字符。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "egg\nadd",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "foo\nbar",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "paper\ntitle",
        "expected": "YES"
      }
    ],
    "sampleStdin": "egg\nadd",
    "sampleStdout": "YES",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：同构字符串\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "哈希表",
      "双射"
    ],
    "input": "两行等长字符串，长度不超过 1000。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z142-j14",
    "level": "basic",
    "no": 98,
    "title": "字符串数字和",
    "subtitle": "把数字字符加起来",
    "brief": "求字符串中所有数字字符所代表数字的和。",
    "goal": "读入一行字符，把其中每个数字字符转成整数后求和。",
    "hints": [
      "用 isdigit 判断。",
      "连续数字按单个数字字符处理，不拼成多位数。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "a1b2c3",
        "expected": "6"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "abc",
        "expected": "0"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "9x9",
        "expected": "18"
      }
    ],
    "sampleStdin": "a1b2c3",
    "sampleStdout": "6",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：字符串数字和\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "累加"
    ],
    "input": "一行字符串，长度不超过 1000。",
    "output": "一个整数，表示数字字符之和。",
    "docs": []
  },
  {
    "id": "z142-j15",
    "level": "basic",
    "no": 99,
    "title": "二进制 1 的个数",
    "subtitle": "数二进制里的 1",
    "brief": "统计一个非负整数二进制表示中 1 的个数。",
    "goal": "读入一个非负整数 n，输出其二进制表示中 1 的个数。",
    "hints": [
      "可以用 bin(n).count('1')。",
      "n=0 时结果也是 0。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5",
        "expected": "2"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "15",
        "expected": "4"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "0",
        "expected": "0"
      }
    ],
    "sampleStdin": "5",
    "sampleStdout": "2",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：二进制 1 的个数\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "二进制",
      "位运算"
    ],
    "input": "一个非负整数 n（0 ≤ n ≤ 10^9）。",
    "output": "一个整数，表示 1 的个数。",
    "docs": []
  },
  {
    "id": "z142-j16",
    "level": "basic",
    "no": 100,
    "title": "十进制转八进制",
    "subtitle": "除 8 取余",
    "brief": "把十进制非负整数转换成八进制字符串。",
    "goal": "读入一个非负整数 n，输出它的八进制表示。",
    "hints": [
      "可以用 format(n, 'o')。",
      "不要输出前导 0。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "8",
        "expected": "10"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "15",
        "expected": "17"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "64",
        "expected": "100"
      }
    ],
    "sampleStdin": "8",
    "sampleStdout": "10",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：十进制转八进制\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "进制转换",
      "取余"
    ],
    "input": "一个非负整数 n（0 ≤ n ≤ 10^9）。",
    "output": "一个八进制字符串。",
    "docs": []
  },
  {
    "id": "z142-j17",
    "level": "basic",
    "no": 101,
    "title": "八进制转十进制",
    "subtitle": "按 8 的幂展开",
    "brief": "把八进制字符串转换成十进制整数。",
    "goal": "读入一个只含 0-7 的字符串，输出对应的十进制数。",
    "hints": [
      "可以用 int(s, 8)。",
      "注意不要把它当成十进制读入。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "10",
        "expected": "8"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "17",
        "expected": "15"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "100",
        "expected": "64"
      }
    ],
    "sampleStdin": "10",
    "sampleStdout": "8",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：八进制转十进制\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "进制转换",
      "按权展开"
    ],
    "input": "一个八进制字符串，长度不超过 12。",
    "output": "一个十进制整数。",
    "docs": []
  },
  {
    "id": "z142-j18",
    "level": "intermediate",
    "no": 102,
    "title": "十六进制转十进制",
    "subtitle": "A-F 也要会读",
    "brief": "把十六进制字符串转换成十进制整数。",
    "goal": "读入一个十六进制字符串（可含 A-F），输出对应的十进制数。",
    "hints": [
      "可以用 int(s, 16)。",
      "大小写字母都按同一数值处理。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "1A",
        "expected": "26"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "FF",
        "expected": "255"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "10",
        "expected": "16"
      }
    ],
    "sampleStdin": "1A",
    "sampleStdout": "26",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：十六进制转十进制\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 160,
    "concepts": [
      "进制转换",
      "字符编码"
    ],
    "input": "一个十六进制字符串，长度不超过 12。",
    "output": "一个十进制整数。",
    "docs": []
  },
  {
    "id": "z142-j19",
    "level": "intermediate",
    "no": 103,
    "title": "最小公倍数",
    "subtitle": "先求最大公约数",
    "brief": "求两个正整数的的最小公倍数。",
    "goal": "读入两个正整数 a、b，输出它们的最小公倍数。",
    "hints": [
      "lcm(a,b)=a/gcd(a,b)*b。",
      "先除后乘可以减小溢出风险。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "4 6",
        "expected": "12"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "21 6",
        "expected": "42"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "7 5",
        "expected": "35"
      }
    ],
    "sampleStdin": "4 6",
    "sampleStdout": "12",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：最小公倍数\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 160,
    "concepts": [
      "数论",
      "gcd"
    ],
    "input": "一行两个正整数 a、b（1 ≤ a,b ≤ 10^6）。",
    "output": "一个整数，表示最小公倍数。",
    "docs": []
  },
  {
    "id": "z142-j20",
    "level": "intermediate",
    "no": 104,
    "title": "三数排序",
    "subtitle": "小到大排好",
    "brief": "把三个整数按从小到大的顺序输出。",
    "goal": "读入三个整数，输出排序后的结果，空格分隔。",
    "hints": [
      "可以直接排序。",
      "注意负数的大小关系。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3 1 2",
        "expected": "1 2 3"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "-1 5 0",
        "expected": "-1 0 5"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "9 9 1",
        "expected": "1 9 9"
      }
    ],
    "sampleStdin": "3 1 2",
    "sampleStdout": "1 2 3",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：三数排序\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 160,
    "concepts": [
      "排序",
      "比较"
    ],
    "input": "一行三个整数。",
    "output": "一行三个整数，从小到大。",
    "docs": []
  },
  {
    "id": "z142-j21",
    "level": "intermediate",
    "no": 105,
    "title": "数组去重计数",
    "subtitle": "重复只算一次",
    "brief": "统计数组中不同元素的个数。",
    "goal": "第一行 n，第二行 n 个整数；输出去重后的元素个数。",
    "hints": [
      "用集合去重。",
      "重复元素不能重复计数。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "6\n1 2 2 3 3 3",
        "expected": "3"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "1\n7",
        "expected": "1"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "5\n-1 0 0 1 -1",
        "expected": "3"
      }
    ],
    "sampleStdin": "6\n1 2 2 3 3 3",
    "sampleStdout": "3",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组去重计数\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 160,
    "concepts": [
      "集合",
      "去重"
    ],
    "input": "第一行一个整数 n（1 ≤ n ≤ 1000）；第二行 n 个整数。",
    "output": "一个整数，表示不同元素个数。",
    "docs": []
  },
  {
    "id": "z142-j22",
    "level": "intermediate",
    "no": 106,
    "title": "数组交集",
    "subtitle": "两个数组都有的元素",
    "brief": "求两个数组的交集，按升序输出去重结果。",
    "goal": "第一行 n，第二行 n 个整数；第三行 m，第四行 m 个整数；输出两个数组共有的不同元素。",
    "hints": [
      "先分别转成集合再取交集。",
      "结果为空时输出 -1。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n1 2 2 3 4\n4\n2 2 4 5",
        "expected": "2 4"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "3\n1 2 3\n3\n4 5 6",
        "expected": "-1"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "4\n1 1 2 2\n2\n2 2",
        "expected": "2"
      }
    ],
    "sampleStdin": "5\n1 2 2 3 4\n4\n2 2 4 5",
    "sampleStdout": "2 4",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组交集\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 160,
    "concepts": [
      "集合",
      "交集"
    ],
    "input": "第一行 n，第二行 n 个整数；第三行 m，第四行 m 个整数。",
    "output": "一行升序排列的交集元素；为空输出 -1。",
    "docs": []
  },
  {
    "id": "z142-j23",
    "level": "intermediate",
    "no": 107,
    "title": "数组并集",
    "subtitle": "合并后去重",
    "brief": "求两个数组的并集，按升序输出去重结果。",
    "goal": "第一行 n，第二行 n 个整数；第三行 m，第四行 m 个整数；输出两个数组所有不同元素。",
    "hints": [
      "转成集合后取并集。",
      "输出前排序。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3\n1 2 3\n3\n3 4 5",
        "expected": "1 2 3 4 5"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "2\n-1 0\n2\n0 1",
        "expected": "-1 0 1"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n7\n1\n7",
        "expected": "7"
      }
    ],
    "sampleStdin": "3\n1 2 3\n3\n3 4 5",
    "sampleStdout": "1 2 3 4 5",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组并集\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 160,
    "concepts": [
      "集合",
      "并集"
    ],
    "input": "第一行 n，第二行 n 个整数；第三行 m，第四行 m 个整数。",
    "output": "一行升序排列的并集元素。",
    "docs": []
  },
  {
    "id": "z142-j24",
    "level": "intermediate",
    "no": 108,
    "title": "数组右旋",
    "subtitle": "尾部搬到开头",
    "brief": "把数组整体向右旋转 k 个位置。",
    "goal": "第一行 n、k，第二行 n 个整数；输出右旋 k 位后的数组。",
    "hints": [
      "k 可能大于 n，先对 n 取模。",
      "右旋 k 位等于取后 k 个元素放到前面。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5 2\n1 2 3 4 5",
        "expected": "4 5 1 2 3"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "4 1\n-1 0 1 2",
        "expected": "2 -1 0 1"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "3 5\n7 8 9",
        "expected": "8 9 7"
      }
    ],
    "sampleStdin": "5 2\n1 2 3 4 5",
    "sampleStdout": "4 5 1 2 3",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组右旋\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 160,
    "concepts": [
      "数组",
      "切片"
    ],
    "input": "第一行两个整数 n、k（1 ≤ n ≤ 1000，0 ≤ k ≤ 10^9）；第二行 n 个整数。",
    "output": "一行旋转后的数组。",
    "docs": []
  },
  {
    "id": "z142-j25",
    "level": "intermediate",
    "no": 109,
    "title": "数组分块",
    "subtitle": "每块固定大小",
    "brief": "把数组按固定大小分块，最后一块可以不满。",
    "goal": "第一行 n、size，第二行 n 个整数；每块输出一行。",
    "hints": [
      "用步长 size 遍历数组。",
      "最后一块只输出实际剩余元素。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5 2\n1 2 3 4 5",
        "expected": "1 2\n3 4\n5"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "4 4\n1 2 3 4",
        "expected": "1 2 3 4"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "6 3\n-1 0 1 2 3 4",
        "expected": "-1 0 1\n2 3 4"
      }
    ],
    "sampleStdin": "5 2\n1 2 3 4 5",
    "sampleStdout": "1 2\n3 4\n5",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数组分块\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 160,
    "concepts": [
      "数组",
      "分组"
    ],
    "input": "第一行两个整数 n、size（1 ≤ size ≤ n ≤ 1000）；第二行 n 个整数。",
    "output": "若干行，每行一块元素，空格分隔。",
    "docs": []
  },
  {
    "id": "z142-j26",
    "level": "intermediate",
    "no": 110,
    "title": "相邻最大差",
    "subtitle": "看相邻两项的距离",
    "brief": "求数组中相邻两个元素差的绝对值的最大值。",
    "goal": "第一行 n，第二行 n 个整数；输出相邻差绝对值的最大值。",
    "hints": [
      "从第二个元素开始逐个比较。",
      "只有一个元素时结果为 0。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n1 4 2 9 3",
        "expected": "7"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "1\n5",
        "expected": "0"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "4\n-3 -1 -7 2",
        "expected": "9"
      }
    ],
    "sampleStdin": "5\n1 4 2 9 3",
    "sampleStdout": "7",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：相邻最大差\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 160,
    "concepts": [
      "数组",
      "绝对值"
    ],
    "input": "第一行一个整数 n（1 ≤ n ≤ 1000）；第二行 n 个整数。",
    "output": "一个整数，表示最大相邻差。",
    "docs": []
  },
  {
    "id": "z142-j27",
    "level": "intermediate",
    "no": 111,
    "title": "第一个峰值",
    "subtitle": "比左右都大",
    "brief": "找出数组中第一个严格大于左右相邻元素的元素位置。",
    "goal": "第一行 n，第二行 n 个互不相同的整数；输出第一个峰值的位置（从 1 开始）。",
    "hints": [
      "峰值不能在端点。",
      "从左到右找到第一个就停。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n1 3 2 4 1",
        "expected": "2"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "3\n1 5 2",
        "expected": "2"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "7\n1 2 3 4 3 2 1",
        "expected": "4"
      }
    ],
    "sampleStdin": "5\n1 3 2 4 1",
    "sampleStdout": "2",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：第一个峰值\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 160,
    "concepts": [
      "数组",
      "局部极值"
    ],
    "input": "第一行一个整数 n（3 ≤ n ≤ 1000）；第二行 n 个互不相同的整数，保证存在峰值。",
    "output": "一个整数，表示第一个峰值的 1-based 位置。",
    "docs": []
  },
  {
    "id": "z142-j28",
    "level": "intermediate",
    "no": 112,
    "title": "前缀和",
    "subtitle": "每个位置之前的总和",
    "brief": "输出数组的每一个前缀和。",
    "goal": "第一行 n，第二行 n 个整数；输出 n 个前缀和，空格分隔。",
    "hints": [
      "维护一个累加变量。",
      "第 i 个前缀和包含当前元素。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n1 2 3 4 5",
        "expected": "1 3 6 10 15"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "1\n7",
        "expected": "7"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "4\n-1 0 1 2",
        "expected": "-1 -1 0 2"
      }
    ],
    "sampleStdin": "5\n1 2 3 4 5",
    "sampleStdout": "1 3 6 10 15",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：前缀和\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 160,
    "concepts": [
      "数组",
      "累加"
    ],
    "input": "第一行一个整数 n（1 ≤ n ≤ 1000）；第二行 n 个整数。",
    "output": "一行 n 个整数，表示前缀和。",
    "docs": []
  },
  {
    "id": "z142-j29",
    "level": "intermediate",
    "no": 113,
    "title": "矩阵主对角线和",
    "subtitle": "行号等于列号",
    "brief": "求 n×n 矩阵主对角线上元素的和。",
    "goal": "第一行 n，接下来 n 行每行 n 个整数；输出主对角线元素之和。",
    "hints": [
      "主对角线元素满足行号等于列号。",
      "按行读入后取每行第 i 个。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3\n1 2 3\n4 5 6\n7 8 9",
        "expected": "15"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "1\n5",
        "expected": "5"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "2\n1 2\n3 4",
        "expected": "5"
      }
    ],
    "sampleStdin": "3\n1 2 3\n4 5 6\n7 8 9",
    "sampleStdout": "15",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：矩阵主对角线和\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 160,
    "concepts": [
      "矩阵",
      "遍历"
    ],
    "input": "第一行一个整数 n（1 ≤ n ≤ 100）；接下来 n 行，每行 n 个整数。",
    "output": "一个整数，表示主对角线和。",
    "docs": []
  },
  {
    "id": "z142-j30",
    "level": "intermediate",
    "no": 114,
    "title": "矩阵列求和",
    "subtitle": "一列一列加",
    "brief": "分别求矩阵每一列的元素之和。",
    "goal": "第一行 n、m，接下来 n 行每行 m 个整数；输出 m 个列和。",
    "hints": [
      "用长度为 m 的数组保存列和。",
      "读入时按下标累加到对应列。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "2 3\n1 2 3\n4 5 6",
        "expected": "5 7 9"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "1 1\n7",
        "expected": "7"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "3 2\n1 2\n3 4\n5 6",
        "expected": "9 12"
      }
    ],
    "sampleStdin": "2 3\n1 2 3\n4 5 6",
    "sampleStdout": "5 7 9",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：矩阵列求和\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 160,
    "concepts": [
      "矩阵",
      "列遍历"
    ],
    "input": "第一行两个整数 n、m（1 ≤ n,m ≤ 100）；接下来 n 行，每行 m 个整数。",
    "output": "一行 m 个整数，表示各列和。",
    "docs": []
  },
  {
    "id": "z142-j31",
    "level": "intermediate",
    "no": 115,
    "title": "上三角元素和",
    "subtitle": "行号不大于列号",
    "brief": "求 n×n 矩阵上三角（含主对角线）元素之和。",
    "goal": "第一行 n，接下来 n 行每行 n 个整数；输出满足 i≤j 的元素和。",
    "hints": [
      "行号 i 从 0 开始，列号 j 从 i 开始。",
      "只累加对角线及其右上方。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3\n1 2 3\n4 5 6\n7 8 9",
        "expected": "26"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "2\n1 2\n3 4",
        "expected": "7"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n5",
        "expected": "5"
      }
    ],
    "sampleStdin": "3\n1 2 3\n4 5 6\n7 8 9",
    "sampleStdout": "26",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：上三角元素和\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 160,
    "concepts": [
      "矩阵",
      "上三角"
    ],
    "input": "第一行一个整数 n（1 ≤ n ≤ 100）；接下来 n 行，每行 n 个整数。",
    "output": "一个整数，表示上三角元素和。",
    "docs": []
  },
  {
    "id": "z142-j32",
    "level": "intermediate",
    "no": 116,
    "title": "完数判断",
    "subtitle": "真因子之和等于自己",
    "brief": "判断一个正整数是否为完数。",
    "goal": "读入 n；如果 n 的所有真因子（不含自身）之和等于 n，输出 YES，否则 NO。",
    "hints": [
      "1 不是完数。",
      "只需枚举到 sqrt(n)，成对累加因子。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "6",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "28",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "12",
        "expected": "NO"
      }
    ],
    "sampleStdin": "6",
    "sampleStdout": "YES",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：完数判断\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 160,
    "concepts": [
      "数论",
      "因子"
    ],
    "input": "一个正整数 n（1 ≤ n ≤ 10^6）。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z142-j33",
    "level": "intermediate",
    "no": 117,
    "title": "水仙花数",
    "subtitle": "三位 Armstrong 数",
    "brief": "判断一个三位数是否等于各位数字立方和。",
    "goal": "读入一个三位正整数；若等于各位数字的立方和输出 YES，否则 NO。",
    "hints": [
      "分别取出百位、十位、个位。",
      "立方和要与原数比较。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "153",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "370",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "123",
        "expected": "NO"
      }
    ],
    "sampleStdin": "153",
    "sampleStdout": "YES",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：水仙花数\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 160,
    "concepts": [
      "数位",
      "枚举"
    ],
    "input": "一个三位正整数（100 ≤ n ≤ 999）。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z142-j34",
    "level": "intermediate",
    "no": 118,
    "title": "自守数",
    "subtitle": "平方的尾巴是自己",
    "brief": "判断一个数的平方是否以它本身结尾。",
    "goal": "读入非负整数 n；若 n² 的十进制表示以 n 结尾，输出 YES，否则 NO。",
    "hints": [
      "把平方转成字符串再判断后缀。",
      "0 和 1 也是自守数。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "76",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "7",
        "expected": "NO"
      }
    ],
    "sampleStdin": "5",
    "sampleStdout": "YES",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：自守数\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 160,
    "concepts": [
      "字符串",
      "平方"
    ],
    "input": "一个非负整数 n（0 ≤ n ≤ 10^5）。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z142-j35",
    "level": "challenge",
    "no": 119,
    "title": "回文数",
    "subtitle": "正着读反着读一样",
    "brief": "判断一个整数是否为回文数。",
    "goal": "读入一个整数 n；若十进制表示正反相同输出 YES，否则 NO。负数一律不是回文数。",
    "hints": [
      "负数直接输出 NO。",
      "可以转成字符串比较。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "121",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "-121",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "10",
        "expected": "NO"
      }
    ],
    "sampleStdin": "121",
    "sampleStdout": "YES",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：回文数\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 220,
    "concepts": [
      "字符串",
      "回文"
    ],
    "input": "一个整数 n（-10^9 ≤ n ≤ 10^9）。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z142-j36",
    "level": "challenge",
    "no": 120,
    "title": "数字反转",
    "subtitle": "去掉前导零",
    "brief": "把一个整数的十进制数字顺序反转。",
    "goal": "读入整数 n（可能为负）；输出反转后的整数，负号保留，前导零去掉。",
    "hints": [
      "先取绝对值反转，再加上符号。",
      "0 反转后仍是 0。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "1230",
        "expected": "321"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "-120",
        "expected": "-21"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "0",
        "expected": "0"
      }
    ],
    "sampleStdin": "1230",
    "sampleStdout": "321",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数字反转\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 220,
    "concepts": [
      "数位",
      "字符串"
    ],
    "input": "一个整数 n（-10^9 ≤ n ≤ 10^9）。",
    "output": "一个整数，表示反转结果。",
    "docs": []
  },
  {
    "id": "z142-j37",
    "level": "challenge",
    "no": 121,
    "title": "各位数字乘积",
    "subtitle": "遇到 0 就归零",
    "brief": "求一个非负整数各位数字的乘积。",
    "goal": "读入 n；输出其十进制各位数字相乘的结果。",
    "hints": [
      "逐位取余并累乘。",
      "数字中含 0 时乘积为 0。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "234",
        "expected": "24"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "101",
        "expected": "0"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "7",
        "expected": "7"
      }
    ],
    "sampleStdin": "234",
    "sampleStdout": "24",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：各位数字乘积\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 220,
    "concepts": [
      "数位",
      "累乘"
    ],
    "input": "一个非负整数 n（0 ≤ n ≤ 10^9）。",
    "output": "一个整数，表示各位数字乘积。",
    "docs": []
  },
  {
    "id": "z142-j38",
    "level": "challenge",
    "no": 122,
    "title": "二进制回文",
    "subtitle": "只看 0 和 1",
    "brief": "判断一个非负整数的二进制表示是否为回文。",
    "goal": "读入 n；若去掉前导零后的二进制串正反相同输出 YES，否则 NO。",
    "hints": [
      "先转成二进制字符串。",
      "0 的二进制是 \"0\"，也是回文。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "9",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "6",
        "expected": "NO"
      }
    ],
    "sampleStdin": "5",
    "sampleStdout": "YES",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：二进制回文\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 220,
    "concepts": [
      "二进制",
      "回文"
    ],
    "input": "一个非负整数 n（0 ≤ n ≤ 10^9）。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z142-j39",
    "level": "challenge",
    "no": 123,
    "title": "闰年判断",
    "subtitle": "四年一闰，百年不闰",
    "brief": "判断给定年份是否为闰年。",
    "goal": "读入年份 y；按公历规则输出 YES 或 NO。",
    "hints": [
      "能被 4 整除但不能被 100 整除是闰年。",
      "能被 400 整除的年份也是闰年。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "2024",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "1900",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "2000",
        "expected": "YES"
      }
    ],
    "sampleStdin": "2024",
    "sampleStdout": "YES",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：闰年判断\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 220,
    "concepts": [
      "条件判断",
      "日期"
    ],
    "input": "一个正整数 y（1 ≤ y ≤ 9999）。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z142-j40",
    "level": "challenge",
    "no": 124,
    "title": "简单计算器",
    "subtitle": "两个数一个运算符",
    "brief": "实现只含 +、-、*、/ 的整数计算器。",
    "goal": "读入 a、运算符、b；输出整数结果，除法按整数除法截断。",
    "hints": [
      "按空格拆成三个记号。",
      "除法要避免除以 0，测试数据保证合法。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "7 + 5",
        "expected": "12"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "9 / 3",
        "expected": "3"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "6 * 7",
        "expected": "42"
      }
    ],
    "sampleStdin": "7 + 5",
    "sampleStdout": "12",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：简单计算器\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 220,
    "concepts": [
      "分支",
      "整数运算"
    ],
    "input": "一行 a op b，op 为 + - * / 之一，b 不为 0。",
    "output": "一个整数结果。",
    "docs": []
  },
  {
    "id": "z142-j41",
    "level": "challenge",
    "no": 125,
    "title": "成绩等级",
    "subtitle": "五档制",
    "brief": "按分数输出 A-E 五个等级。",
    "goal": "读入 0-100 的整数 score；90 以上 A，80 以上 B，70 以上 C，60 以上 D，其余 E。",
    "hints": [
      "从高到低依次判断。",
      "边界分数归入较高等级。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "95",
        "expected": "A"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "85",
        "expected": "B"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "59",
        "expected": "E"
      }
    ],
    "sampleStdin": "95",
    "sampleStdout": "A",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：成绩等级\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 220,
    "concepts": [
      "分支",
      "区间"
    ],
    "input": "一个整数 score（0 ≤ score ≤ 100）。",
    "output": "一个大写字母等级。",
    "docs": []
  },
  {
    "id": "z142-j42",
    "level": "challenge",
    "no": 126,
    "title": "三角形判断",
    "subtitle": "任意两边之和大于第三边",
    "brief": "判断三条边长能否组成三角形。",
    "goal": "读入三个正整数 a、b、c；能组成三角形输出 YES，否则 NO。",
    "hints": [
      "任意两边之和都要大于第三边。",
      "等边和等腰也满足条件。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3 4 5",
        "expected": "YES"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "1 2 3",
        "expected": "NO"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "5 5 9",
        "expected": "YES"
      }
    ],
    "sampleStdin": "3 4 5",
    "sampleStdout": "YES",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：三角形判断\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 220,
    "concepts": [
      "条件判断",
      "几何"
    ],
    "input": "一行三个正整数 a、b、c（1 ≤ a,b,c ≤ 1000）。",
    "output": "YES 或 NO。",
    "docs": []
  },
  {
    "id": "z142-j43",
    "level": "challenge",
    "no": 127,
    "title": "平方根整数部分",
    "subtitle": "向下取整",
    "brief": "求非负整数 n 的平方根的整数部分。",
    "goal": "读入 n；输出 floor(sqrt(n))。",
    "hints": [
      "可以用整数二分，也可以直接调用 isqrt。",
      "不要输出小数。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "8",
        "expected": "2"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "10",
        "expected": "3"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1",
        "expected": "1"
      }
    ],
    "sampleStdin": "8",
    "sampleStdout": "2",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：平方根整数部分\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 220,
    "concepts": [
      "数学",
      "二分"
    ],
    "input": "一个非负整数 n（0 ≤ n ≤ 10^12）。",
    "output": "一个整数，表示平方根向下取整。",
    "docs": []
  },
  {
    "id": "z142-j44",
    "level": "challenge",
    "no": 128,
    "title": "幂运算",
    "subtitle": "底数乘指数次",
    "brief": "计算 a 的 b 次方。",
    "goal": "读入两个非负整数 a、b；输出 a^b。",
    "hints": [
      "结果在长整数范围内。",
      "b=0 时结果为 1。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "2 10",
        "expected": "1024"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "3 4",
        "expected": "81"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "5 0",
        "expected": "1"
      }
    ],
    "sampleStdin": "2 10",
    "sampleStdout": "1024",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：幂运算\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 220,
    "concepts": [
      "数学",
      "快速幂"
    ],
    "input": "一行两个整数 a、b（0 ≤ a ≤ 100，0 ≤ b ≤ 12）。",
    "output": "一个整数，表示 a^b。",
    "docs": []
  },
  {
    "id": "z142-j45",
    "level": "challenge",
    "no": 129,
    "title": "组合数",
    "subtitle": "从 n 个里选 k 个",
    "brief": "计算组合数 C(n,k)。",
    "goal": "读入 n、k；输出从 n 个不同元素中选 k 个的方案数。",
    "hints": [
      "C(n,k)=n!/(k!(n-k)!)。",
      "k 大于 n 时结果为 0。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5 2",
        "expected": "10"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "10 3",
        "expected": "120"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "6 6",
        "expected": "1"
      }
    ],
    "sampleStdin": "5 2",
    "sampleStdout": "10",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：组合数\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 220,
    "concepts": [
      "组合数学",
      "阶乘"
    ],
    "input": "一行两个整数 n、k（0 ≤ k ≤ n ≤ 20）。",
    "output": "一个整数，表示组合数。",
    "docs": []
  },
  {
    "id": "z142-j46",
    "level": "challenge",
    "no": 130,
    "title": "质因数分解",
    "subtitle": "从小到大拆开",
    "brief": "把正整数分解成质因数的乘积。",
    "goal": "读入 n（n≥2）；按从小到大输出质因数，用 * 连接。",
    "hints": [
      "从 2 开始试除。",
      "同一个质因数出现多次要重复输出。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "12",
        "expected": "2*2*3"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "17",
        "expected": "17"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "100",
        "expected": "2*2*5*5"
      }
    ],
    "sampleStdin": "12",
    "sampleStdout": "2*2*3",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：质因数分解\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 220,
    "concepts": [
      "数论",
      "质因数"
    ],
    "input": "一个整数 n（2 ≤ n ≤ 10^9）。",
    "output": "一行质因数表达式，如 2*2*3。",
    "docs": []
  },
  {
    "id": "z142-j47",
    "level": "challenge",
    "no": 131,
    "title": "约数个数",
    "subtitle": "包括 1 和自身",
    "brief": "统计一个正整数有多少个正约数。",
    "goal": "读入 n；输出 n 的正约数个数。",
    "hints": [
      "枚举到 sqrt(n)，成对计数。",
      "完全平方数只能算一次平方根。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "12",
        "expected": "6"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "7",
        "expected": "2"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "36",
        "expected": "9"
      }
    ],
    "sampleStdin": "12",
    "sampleStdout": "6",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：约数个数\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 220,
    "concepts": [
      "数论",
      "约数"
    ],
    "input": "一个正整数 n（1 ≤ n ≤ 10^9）。",
    "output": "一个整数，表示约数个数。",
    "docs": []
  },
  {
    "id": "z142-j48",
    "level": "challenge",
    "no": 132,
    "title": "十进制转二进制",
    "subtitle": "除 2 取余",
    "brief": "把非负整数转换成二进制字符串。",
    "goal": "读入 n；输出不含前导零的二进制表示。",
    "hints": [
      "可以用 bin(n)[2:]。",
      "0 的二进制表示为 0。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5",
        "expected": "101"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "10",
        "expected": "1010"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "0",
        "expected": "0"
      }
    ],
    "sampleStdin": "5",
    "sampleStdout": "101",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：十进制转二进制\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 220,
    "concepts": [
      "进制转换",
      "二进制"
    ],
    "input": "一个非负整数 n（0 ≤ n ≤ 10^9）。",
    "output": "一个二进制字符串。",
    "docs": []
  },
  {
    "id": "z142-j49",
    "level": "challenge",
    "no": 133,
    "title": "最长公共前缀",
    "subtitle": "所有字符串都要共享",
    "brief": "求一组字符串的最长公共前缀。",
    "goal": "第一行 n，接下来 n 行每行一个字符串；输出最长公共前缀，没有则输出 -1。",
    "hints": [
      "以第一个字符串为基准逐位比较。",
      "任一字符串提前结束就停止。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3\nflower\nflow\nflight",
        "expected": "fl"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "2\nabc\nxyz",
        "expected": "-1"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "3\ndog\ndog\ndog",
        "expected": "dog"
      }
    ],
    "sampleStdin": "3\nflower\nflow\nflight",
    "sampleStdout": "fl",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：最长公共前缀\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 220,
    "concepts": [
      "字符串",
      "公共前缀"
    ],
    "input": "第一行一个整数 n（1 ≤ n ≤ 100）；接下来 n 行字符串。",
    "output": "最长公共前缀；不存在输出 -1。",
    "docs": []
  },
  {
    "id": "z142-j50",
    "level": "challenge",
    "no": 134,
    "title": "只出现一次的数字",
    "subtitle": "其余都出现两次",
    "brief": "在一组整数中找出唯一只出现一次的数。",
    "goal": "第一行 n，第二行 n 个整数；除一个数外其余都出现两次，输出那个数。",
    "hints": [
      "把所有数异或起来。",
      "相同数异或为 0，最后剩下的就是答案。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n4 1 2 1 2",
        "expected": "4"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "3\n7 7 9",
        "expected": "9"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n-5",
        "expected": "-5"
      }
    ],
    "sampleStdin": "5\n4 1 2 1 2",
    "sampleStdout": "4",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：只出现一次的数字\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 220,
    "concepts": [
      "位运算",
      "异或"
    ],
    "input": "第一行奇数 n（1 ≤ n ≤ 1001）；第二行 n 个整数。",
    "output": "一个整数，表示只出现一次的数。",
    "docs": []
  }
]);
