/* z125 · +30 道输出实现题（三档各 10 题），expected 由 Python 参考实现生成。 */
(function (bank, tasks) {
  if (!bank || !Array.isArray(bank.tasks)) return;
  bank.tasks.push.apply(bank.tasks, tasks);
  bank.version = '20261129z125';
})(window.JAVA_OUTPUT_BANK, [
  {
    "id": "z125-j01",
    "level": "basic",
    "no": 36,
    "title": "正负零统计",
    "subtitle": "三种状态分别计数",
    "brief": "统计一行数字里正数、零和负数的个数。",
    "goal": "读入 n 个整数，按正数、零、负数的顺序输出三个计数，用空格分隔。",
    "hints": [
      "先初始化三个计数器，再逐个判断。",
      "0 既不是正数也不是负数，必须单独计数。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "6\n1 -2 0 3 -4 0",
        "expected": "2 2 2"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "4\n0 0 0 0",
        "expected": "0 4 0"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "3\n-1 -2 -3",
        "expected": "0 0 3"
      }
    ],
    "sampleStdin": "6\n1 -2 0 3 -4 0",
    "sampleStdout": "2 2 2",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：正负零统计\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "分类",
      "计数"
    ],
    "input": "第一行一个整数 n；第二行 n 个整数（-10^6 ≤ ai ≤ 10^6）。",
    "output": "一行三个整数：positive zero negative。"
  },
  {
    "id": "z125-j02",
    "level": "basic",
    "no": 37,
    "title": "相邻差",
    "subtitle": "看相邻元素变化多少",
    "brief": "输出数组中每对相邻元素的绝对差。",
    "goal": "读入 n 个整数，输出相邻两项的绝对差，共 n-1 个数，用空格分隔。",
    "hints": [
      "从下标 1 开始，和前一个元素比较。",
      "不要忘记取绝对值，差可能是负数。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n3 7 2 9 4",
        "expected": "4 5 7 5"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "2\n10 1",
        "expected": "9"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "4\n1 1 1 1",
        "expected": "0 0 0"
      }
    ],
    "sampleStdin": "5\n3 7 2 9 4",
    "sampleStdout": "4 5 7 5",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：相邻差\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数组",
      "绝对值"
    ],
    "input": "第一行整数 n（2 ≤ n ≤ 100）；第二行 n 个整数。",
    "output": "一行 n-1 个非负整数。"
  },
  {
    "id": "z125-j03",
    "level": "basic",
    "no": 38,
    "title": "数位平方和",
    "subtitle": "把每一位拆开再平方",
    "brief": "计算一个正整数所有数位的平方和。",
    "goal": "读入一个正整数 n，输出它每个十进制数位的平方之和。",
    "hints": [
      "每次用 n % 10 取出最后一位。",
      "取完一位后 n /= 10，直到 n 为 0。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "123",
        "expected": "14"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "999",
        "expected": "243"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1000",
        "expected": "1"
      }
    ],
    "sampleStdin": "123",
    "sampleStdout": "14",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数位平方和\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "取余",
      "数位"
    ],
    "input": "一行一个正整数 n（1 ≤ n ≤ 10^9）。",
    "output": "一行一个整数。"
  },
  {
    "id": "z125-j04",
    "level": "basic",
    "no": 39,
    "title": "秒数格式化",
    "subtitle": "把总秒数拆成时分秒",
    "brief": "把 0 到 86399 之间的秒数格式化为 HH:MM:SS。",
    "goal": "读入总秒数，输出零填充的时、分、秒，格式必须是 HH:MM:SS。",
    "hints": [
      "小时是 s/3600，分钟是剩余秒数/60。",
      "输出时每个部分都补到两位，例如 1 要写 01。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3661",
        "expected": "01:01:01"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "59",
        "expected": "00:00:59"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "86399",
        "expected": "23:59:59"
      }
    ],
    "sampleStdin": "3661",
    "sampleStdout": "01:01:01",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：秒数格式化\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "除法",
      "格式化"
    ],
    "input": "一行整数 s（0 ≤ s ≤ 86399）。",
    "output": "一行 HH:MM:SS。"
  },
  {
    "id": "z125-j05",
    "level": "basic",
    "no": 40,
    "title": "三数中位数",
    "subtitle": "排序后取中间",
    "brief": "读入三个整数，输出它们的中位数。",
    "goal": "输入三个整数，输出按大小排序后位于中间的那个数。",
    "hints": [
      "三个数可以直接排序，也可以两两比较。",
      "重复值也算正常输入，例如 7 7 2 的中位数是 7。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3 1 2",
        "expected": "2"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "-5 -1 -3",
        "expected": "-3"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "7 7 2",
        "expected": "7"
      }
    ],
    "sampleStdin": "3 1 2",
    "sampleStdout": "2",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：三数中位数\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "排序",
      "中位数"
    ],
    "input": "一行三个整数，范围 -10^9 到 10^9。",
    "output": "一行一个整数。"
  },
  {
    "id": "z125-j06",
    "level": "basic",
    "no": 41,
    "title": "字符类型统计",
    "subtitle": "字母、数字和其他",
    "brief": "统计一行文本中字母、数字和其他字符的数量。",
    "goal": "读入一行文本（可含空格），输出字母、数字、其他字符三个计数，用空格分隔。",
    "hints": [
      "字母用 isalpha/Character.isLetter 一类判断。",
      "空格和标点都算其他字符，不要跳过。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "Ab3 x!",
        "expected": "3 1 2"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "abc",
        "expected": "3 0 0"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "123",
        "expected": "0 3 0"
      }
    ],
    "sampleStdin": "Ab3 x!",
    "sampleStdout": "3 1 2",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：字符类型统计\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符判断",
      "遍历"
    ],
    "input": "一行文本，长度不超过 1000。",
    "output": "一行三个整数 letters digits others。"
  },
  {
    "id": "z125-j07",
    "level": "basic",
    "no": 42,
    "title": "右对齐数字金字塔",
    "subtitle": "空格与数字一起排版",
    "brief": "输出 n 行右对齐的数字金字塔。",
    "goal": "读入 n，输出 n 行：第 i 行先用空格补齐到宽度 n，再写 1 到 i，数字之间不空格。",
    "hints": [
      "第 i 行前面的空格数是 n-i。",
      "数字部分直接拼接 1..i，不要插入额外空格。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3",
        "expected": "  1\n 12\n123"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "5",
        "expected": "    1\n   12\n  123\n 1234\n12345"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1",
        "expected": "1"
      }
    ],
    "sampleStdin": "3",
    "sampleStdout": "  1\n 12\n123",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：右对齐数字金字塔\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "循环",
      "右对齐"
    ],
    "input": "一行整数 n（1 ≤ n ≤ 9）。",
    "output": "n 行，每行长度都是 n。"
  },
  {
    "id": "z125-j08",
    "level": "basic",
    "no": 43,
    "title": "摄氏华氏表",
    "subtitle": "按步长生成换算表",
    "brief": "按起始、结束和步长输出摄氏到华氏的换算表。",
    "goal": "读入 start、end、step，逐行输出 `摄氏 华氏`，华氏保留一位小数。",
    "hints": [
      "用 range(start, end+1, step) 生成每个摄氏值。",
      "华氏公式是 C × 9 / 5 + 32，输出固定一位小数。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "0 20 10",
        "expected": "0 32.0\n10 50.0\n20 68.0"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "-10 0 5",
        "expected": "-10 14.0\n-5 23.0\n0 32.0"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "100 100 1",
        "expected": "100 212.0"
      }
    ],
    "sampleStdin": "0 20 10",
    "sampleStdout": "0 32.0\n10 50.0\n20 68.0",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：摄氏华氏表\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "区间",
      "格式化"
    ],
    "input": "一行三个整数 start end step，step > 0，范围在 -100 到 200。",
    "output": "每行两个数，用空格分隔；华氏保留一位小数。"
  },
  {
    "id": "z125-j09",
    "level": "basic",
    "no": 44,
    "title": "首尾交换",
    "subtitle": "只换第一个和最后一个",
    "brief": "把字符串的第一个字符和最后一个字符交换。",
    "goal": "读入一行非空 ASCII 字符串，输出去掉换行后首尾交换的结果。",
    "hints": [
      "长度至少为 2，可以直接用切片拼接。",
      "中间部分保持不变，不要把整串反转。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "hello",
        "expected": "oellh"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "ab",
        "expected": "ba"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "abcde",
        "expected": "ebcda"
      }
    ],
    "sampleStdin": "hello",
    "sampleStdout": "oellh",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：首尾交换\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "切片"
    ],
    "input": "一行字符串，长度 2 到 100，只含可见 ASCII 字符。",
    "output": "一行交换后的字符串。"
  },
  {
    "id": "z125-j10",
    "level": "basic",
    "no": 45,
    "title": "阶乘尾零",
    "subtitle": "数 5 的因子",
    "brief": "计算 n! 末尾有多少个连续的 0。",
    "goal": "读入 n，输出 n! 十进制表示末尾连续 0 的个数。",
    "hints": [
      "末尾 0 来自因子 10=2×5，2 足够多，只需数 5。",
      "n/5 + n/25 + n/125 + … 就是答案。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5",
        "expected": "1"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "10",
        "expected": "2"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "25",
        "expected": "6"
      }
    ],
    "sampleStdin": "5",
    "sampleStdout": "1",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：阶乘尾零\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "阶乘",
      "因子 5"
    ],
    "input": "一行整数 n（0 ≤ n ≤ 1000）。",
    "output": "一行一个整数。"
  },
  {
    "id": "z125-j11",
    "level": "intermediate",
    "no": 46,
    "title": "矩阵边界和",
    "subtitle": "只加最外圈",
    "brief": "计算矩阵最外圈元素的和。",
    "goal": "读入 n 行 m 列矩阵，输出第一行、最后一行、第一列、最后一列所有元素的和（角格只算一次）。",
    "hints": [
      "遍历所有格子，判断 i 是否为 0/n-1 或 j 是否为 0/m-1。",
      "单行或单列时所有元素都是边界，不要漏算。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3 3\n1 2 3\n4 5 6\n7 8 9",
        "expected": "40"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "1 5\n1 2 3 4 5",
        "expected": "15"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "2 2\n1 2\n3 4",
        "expected": "10"
      }
    ],
    "sampleStdin": "3 3\n1 2 3\n4 5 6\n7 8 9",
    "sampleStdout": "40",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：矩阵边界和\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "二维数组",
      "边界"
    ],
    "input": "第一行 n m；接下来 n 行，每行 m 个整数。",
    "output": "一行一个整数。"
  },
  {
    "id": "z125-j12",
    "level": "intermediate",
    "no": 47,
    "title": "完全平方数计数",
    "subtitle": "区间内有多少个平方数",
    "brief": "统计闭区间 [a,b] 内完全平方数的个数。",
    "goal": "读入 a、b，输出满足 a ≤ k² ≤ b 的整数 k 的数量。",
    "hints": [
      "k 的范围是 ceil(sqrt(a)) 到 floor(sqrt(b))。",
      "用整数平方根避免浮点误差。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "1 10",
        "expected": "3"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "10 20",
        "expected": "1"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "15 15",
        "expected": "0"
      }
    ],
    "sampleStdin": "1 10",
    "sampleStdout": "3",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：完全平方数计数\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "平方根",
      "区间"
    ],
    "input": "一行两个整数 a b（1 ≤ a ≤ b ≤ 10^9）。",
    "output": "一行一个整数。"
  },
  {
    "id": "z125-j13",
    "level": "intermediate",
    "no": 48,
    "title": "数字根",
    "subtitle": "反复求数位和",
    "brief": "把一个数的各位相加，直到只剩一位。",
    "goal": "读入正整数 n，重复把各位数字相加，输出最后得到的一位数。",
    "hints": [
      "可以用 while(n>=10) 反复求数位和。",
      "也有公式 (n-1)%9+1，注意 n 为正数。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "9875",
        "expected": "2"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "999",
        "expected": "9"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "10",
        "expected": "1"
      }
    ],
    "sampleStdin": "9875",
    "sampleStdout": "2",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：数字根\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "数位和",
      "循环"
    ],
    "input": "一行正整数 n（1 ≤ n ≤ 10^18）。",
    "output": "一行一个 1 到 9 的整数。"
  },
  {
    "id": "z125-j14",
    "level": "intermediate",
    "no": 49,
    "title": "成绩分段统计",
    "subtitle": "五个区间分别计数",
    "brief": "统计成绩落在五个区间的人数。",
    "goal": "读入 n 个 0 到 100 的分数，按 90-100、80-89、70-79、60-69、0-59 的顺序输出人数。",
    "hints": [
      "按从高到低的顺序判断，避免 90 被算进 80 档。",
      "100 属于第一档，0 属于最后一档。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5\n95 82 71 65 50",
        "expected": "1 1 1 1 1"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "2\n100 90",
        "expected": "2 0 0 0 0"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "2\n59 60",
        "expected": "0 0 0 1 1"
      }
    ],
    "sampleStdin": "5\n95 82 71 65 50",
    "sampleStdout": "1 1 1 1 1",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：成绩分段统计\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "区间",
      "计数"
    ],
    "input": "第一行 n；第二行 n 个整数分数。",
    "output": "一行五个整数，用空格分隔。"
  },
  {
    "id": "z125-j15",
    "level": "intermediate",
    "no": 50,
    "title": "字符串解压",
    "subtitle": "把字母和次数还原",
    "brief": "把 a3b2 这样的游程编码还原成字符串。",
    "goal": "读入由小写字母和一位数字组成的编码串，按“字母重复数字次”还原。",
    "hints": [
      "每次读一个字母，再读紧跟的一位数字。",
      "数字只有一位，不需要处理多位数。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "a3b2c1",
        "expected": "aaabbc"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "x1y1",
        "expected": "xy"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "z9",
        "expected": "zzzzzzzzz"
      }
    ],
    "sampleStdin": "a3b2c1",
    "sampleStdout": "aaabbc",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：字符串解压\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "字符串",
      "游程编码"
    ],
    "input": "一行编码串，长度 2 到 100，字母后一定跟一位数字 1-9。",
    "output": "一行还原后的字符串。"
  },
  {
    "id": "z125-j16",
    "level": "intermediate",
    "no": 51,
    "title": "矩阵顺时针旋转",
    "subtitle": "行列互换再翻转",
    "brief": "把 n×n 矩阵顺时针旋转 90 度。",
    "goal": "读入 n 行 n 列矩阵，输出顺时针旋转 90 度后的矩阵。",
    "hints": [
      "新矩阵第 i 行第 j 列来自原矩阵第 n-1-j 行第 i 列。",
      "先转置再左右翻转也可以。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "2\n1 2\n3 4",
        "expected": "3 1\n4 2"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "3\n1 2 3\n4 5 6\n7 8 9",
        "expected": "7 4 1\n8 5 2\n9 6 3"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1\n5",
        "expected": "5"
      }
    ],
    "sampleStdin": "2\n1 2\n3 4",
    "sampleStdout": "3 1\n4 2",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：矩阵顺时针旋转\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "矩阵",
      "旋转"
    ],
    "input": "第一行 n；接下来 n 行，每行 n 个整数。",
    "output": "n 行，每行 n 个整数。"
  },
  {
    "id": "z125-j17",
    "level": "intermediate",
    "no": 52,
    "title": "日期合法性",
    "subtitle": "月份天数和闰年",
    "brief": "判断给定的年月日是否是合法日期。",
    "goal": "读入 y m d，合法输出 valid，不合法输出 invalid；闰年规则按公历。",
    "hints": [
      "先判断月份在 1..12，再查该月天数。",
      "闰年：能被 400 整除，或能被 4 整除但不能被 100 整除。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "2024 2 29",
        "expected": "valid"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "2023 2 29",
        "expected": "invalid"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "2024 4 31",
        "expected": "invalid"
      }
    ],
    "sampleStdin": "2024 2 29",
    "sampleStdout": "valid",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：日期合法性\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "闰年",
      "月份天数"
    ],
    "input": "一行三个整数 y m d。",
    "output": "一行 valid 或 invalid。"
  },
  {
    "id": "z125-j18",
    "level": "intermediate",
    "no": 53,
    "title": "单词长度分布",
    "subtitle": "按长度统计词数",
    "brief": "统计一句话中每种单词长度出现了多少次。",
    "goal": "读入一行由小写字母和空格组成的句子，按长度升序输出 `长度:个数`。",
    "hints": [
      "按空格 split 得到单词，长度就是字符串长度。",
      "只输出出现过的长度，按长度升序。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "a bb cc ddd",
        "expected": "1:1\n2:2\n3:1"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "one two three",
        "expected": "3:2\n5:1"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "hi",
        "expected": "2:1"
      }
    ],
    "sampleStdin": "a bb cc ddd",
    "sampleStdout": "1:1\n2:2\n3:1",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：单词长度分布\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "分词",
      "计数"
    ],
    "input": "一行单词，单词之间用单个空格分隔，长度不超过 1000。",
    "output": "每行一个 `长度:个数`。"
  },
  {
    "id": "z125-j19",
    "level": "intermediate",
    "no": 54,
    "title": "会议房间数",
    "subtitle": "区间重叠的最少房间",
    "brief": "给定若干会议区间，求最少需要几间会议室。",
    "goal": "读入 n 个 [start, end] 区间，输出同时进行的会议的最大数量；结束时间等于下一场开始可以复用同一间。",
    "hints": [
      "按开始时间排序，用小根堆维护正在使用的结束时间。",
      "开始前先把 end ≤ start 的会议弹出，表示房间已释放。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3\n0 30\n5 10\n15 20",
        "expected": "2"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "3\n0 10\n10 20\n20 30",
        "expected": "1"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "3\n1 4\n2 5\n3 6",
        "expected": "3"
      }
    ],
    "sampleStdin": "3\n0 30\n5 10\n15 20",
    "sampleStdout": "2",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：会议房间数\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "区间",
      "堆"
    ],
    "input": "第一行 n；接下来 n 行，每行两个整数 start end。",
    "output": "一行一个整数。"
  },
  {
    "id": "z125-j20",
    "level": "intermediate",
    "no": 55,
    "title": "最少补括号",
    "subtitle": "让括号序列合法",
    "brief": "计算最少添加多少个括号才能让序列合法。",
    "goal": "读入只含左右圆括号的字符串，输出最少需要添加的括号数。",
    "hints": [
      "遇到右括号时，如果当前没有可配对的左括号，就必须补一个左括号。",
      "扫描结束后，还剩下的左括号数量也要补右括号。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "())",
        "expected": "1"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "(((",
        "expected": "3"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "())(",
        "expected": "2"
      }
    ],
    "sampleStdin": "())",
    "sampleStdout": "1",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：最少补括号\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "括号",
      "贪心"
    ],
    "input": "一行括号串，长度不超过 1000。",
    "output": "一行一个整数。"
  },
  {
    "id": "z125-j21",
    "level": "challenge",
    "no": 56,
    "title": "最大全 1 正方形",
    "subtitle": "二维动态规划",
    "brief": "在 0/1 矩阵中找面积最大的全 1 正方形。",
    "goal": "读入 n 行 m 列 0/1 矩阵，输出最大全 1 正方形的边长。",
    "hints": [
      "dp[i][j] 表示以 (i,j) 为右下角的最大正方形边长。",
      "转移是 min(上, 左, 左上)+1，遇到 0 就清零。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3 3\n1 1 0\n1 1 1\n1 1 1",
        "expected": "2"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "4 4\n1 1 1 1\n1 1 1 1\n1 1 1 1\n1 1 1 1",
        "expected": "4"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "2 2\n1 1\n1 0",
        "expected": "1"
      }
    ],
    "sampleStdin": "3 3\n1 1 0\n1 1 1\n1 1 1",
    "sampleStdout": "2",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：最大全 1 正方形\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "动态规划",
      "矩阵"
    ],
    "input": "第一行 n m；接下来 n 行，每行 m 个 0 或 1。",
    "output": "一行一个整数边长。"
  },
  {
    "id": "z125-j22",
    "level": "challenge",
    "no": 57,
    "title": "背包方案数",
    "subtitle": "恰好装满有多少种选法",
    "brief": "统计和为指定容量的子集个数。",
    "goal": "读入 n 个物品重量和容量 cap，统计重量和恰好等于 cap 的不同子集数量。",
    "hints": [
      "dp[s] 表示和为 s 的方案数，初始 dp[0]=1。",
      "每个物品只能选一次，容量要倒序更新。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "4 5\n1 2 3 4",
        "expected": "2"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "3 3\n1 1 1",
        "expected": "1"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "4 4\n1 1 2 2",
        "expected": "3"
      }
    ],
    "sampleStdin": "4 5\n1 2 3 4",
    "sampleStdout": "2",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：背包方案数\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "0/1 背包",
      "计数"
    ],
    "input": "第一行 n cap；第二行 n 个正整数重量。",
    "output": "一行一个整数方案数。"
  },
  {
    "id": "z125-j23",
    "level": "challenge",
    "no": 58,
    "title": "任务最短完成时间",
    "subtitle": "DAG 上的最长路径",
    "brief": "给定任务时长和依赖关系，求整个项目最早完成时间。",
    "goal": "读入 n 个任务，每个任务给出 duration 和依赖任务编号，任务可并行；输出所有任务完成的最早时间。",
    "hints": [
      "一个任务的完成时间 = 自身时长 + 所有依赖任务的最晚完成时间。",
      "依赖关系是 DAG，可以记忆化递归或拓扑排序。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3\n3 0\n2 1 1\n4 2 1 2",
        "expected": "9"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "4\n2 0\n3 0\n4 2 1 2\n1 1 3",
        "expected": "8"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "5\n2 0\n2 0\n2 0\n2 0\n2 0",
        "expected": "2"
      }
    ],
    "sampleStdin": "3\n3 0\n2 1 1\n4 2 1 2",
    "sampleStdout": "9",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：任务最短完成时间\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "拓扑排序",
      "DAG",
      "动态规划"
    ],
    "input": "第一行 n；接下来 n 行：duration k dep1 ... depk（依赖编号从 1 开始，k 可以为 0）。",
    "output": "一行一个整数，表示项目完成时间。"
  },
  {
    "id": "z125-j24",
    "level": "challenge",
    "no": 59,
    "title": "最长公共子串",
    "subtitle": "连续子串不是子序列",
    "brief": "求两个字符串的最长公共连续子串长度。",
    "goal": "读入两行小写字符串，输出它们最长公共连续子串的长度。",
    "hints": [
      "dp[i][j] 表示以 a[i]、b[j] 结尾的最长公共后缀长度。",
      "字符不同就清零；答案是所有 dp 的最大值。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "abcde\nbcdx",
        "expected": "3"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "abc\ndef",
        "expected": "0"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "aaaa\naa",
        "expected": "2"
      }
    ],
    "sampleStdin": "abcde\nbcdx",
    "sampleStdout": "3",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：最长公共子串\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "动态规划",
      "字符串"
    ],
    "input": "两行，每行一个小写字符串，长度不超过 1000。",
    "output": "一行一个整数。"
  },
  {
    "id": "z125-j25",
    "level": "challenge",
    "no": 60,
    "title": "通配符匹配",
    "subtitle": "问号和星号",
    "brief": "判断带 ? 和 * 的模式能否匹配整个字符串。",
    "goal": "读入模式串和文本串，? 匹配任意一个字符，* 匹配任意长度（包括 0），输出 true 或 false。",
    "hints": [
      "dp[j] 表示模式前缀能否匹配文本前 j 个字符。",
      "* 可以从空串转移，也可以从左边已匹配的状态继续扩展。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "a?c\nabc",
        "expected": "true"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "a*\naaab",
        "expected": "true"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "a?c\nab",
        "expected": "false"
      }
    ],
    "sampleStdin": "a?c\nabc",
    "sampleStdout": "true",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：通配符匹配\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "动态规划",
      "通配符"
    ],
    "input": "第一行模式串；第二行文本串，只含小写字母、?、*。",
    "output": "一行 true 或 false。"
  },
  {
    "id": "z125-j26",
    "level": "challenge",
    "no": 61,
    "title": "最大异或对",
    "subtitle": "选两个数让异或最大",
    "brief": "在数组中找一对数，使它们的异或值最大。",
    "goal": "读入 n 个非负整数，输出任意两个不同元素异或的最大值。",
    "hints": [
      "暴力两两比较在 n ≤ 1000 时也可以接受。",
      "异或没有进位，最大位尽量取 1。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3\n1 2 3",
        "expected": "3"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "3\n5 1 4",
        "expected": "5"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "2\n7 7",
        "expected": "0"
      }
    ],
    "sampleStdin": "3\n1 2 3",
    "sampleStdout": "3",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：最大异或对\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "位运算",
      "异或"
    ],
    "input": "第一行 n（2 ≤ n ≤ 1000）；第二行 n 个整数（0 ≤ ai < 2^31）。",
    "output": "一行一个整数。"
  },
  {
    "id": "z125-j27",
    "level": "challenge",
    "no": 62,
    "title": "滑动窗口中位数",
    "subtitle": "固定奇数窗口",
    "brief": "输出每个长度为 k 的滑动窗口的中位数。",
    "goal": "读入 n、奇数 k 和数组，对每个窗口排序后取中间元素，按窗口顺序输出。",
    "hints": [
      "窗口数量是 n-k+1，每个窗口单独排序即可。",
      "k 是奇数，中位数一定是窗口内第 k/2 个元素（从 0 开始数）。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "5 3\n1 3 2 5 4",
        "expected": "2 3 4"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "5 3\n9 1 8 2 7",
        "expected": "8 2 7"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "4 1\n4 1 9 2",
        "expected": "4 1 9 2"
      }
    ],
    "sampleStdin": "5 3\n1 3 2 5 4",
    "sampleStdout": "2 3 4",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：滑动窗口中位数\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "滑动窗口",
      "排序"
    ],
    "input": "第一行 n k；第二行 n 个整数。k 为奇数且 k ≤ n。",
    "output": "一行 n-k+1 个整数，用空格分隔。"
  },
  {
    "id": "z125-j28",
    "level": "challenge",
    "no": 63,
    "title": "补成回文的最少插入",
    "subtitle": "插入字符不是删除",
    "brief": "计算最少插入多少个字符能把字符串变成回文。",
    "goal": "读入一行小写字符串，输出最少需要插入的字符数。",
    "hints": [
      "最少插入数 = n - 原串与反串的最长公共子序列长度。",
      "公共子序列不要求连续，和公共子串不同。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "abc",
        "expected": "2"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "aba",
        "expected": "0"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "ab",
        "expected": "1"
      }
    ],
    "sampleStdin": "abc",
    "sampleStdout": "2",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：补成回文的最少插入\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "回文",
      "LCS"
    ],
    "input": "一行字符串，长度不超过 1000。",
    "output": "一行一个整数。"
  },
  {
    "id": "z125-j29",
    "level": "challenge",
    "no": 64,
    "title": "岛屿数量",
    "subtitle": "四方向连通块",
    "brief": "统计 0/1 网格中上下左右连通的 1 的块数。",
    "goal": "读入 n 行 m 列 0/1 网格，输出四方向连通的 1 的岛屿数量。",
    "hints": [
      "找到一个未访问的 1，就启动一次 DFS/BFS，把整块标记掉。",
      "只算上下左右，不算斜对角。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3 3\n1 1 0\n1 0 0\n0 0 1",
        "expected": "2"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "2 2\n1 1\n1 1",
        "expected": "1"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "2 3\n0 0 0\n0 0 0",
        "expected": "0"
      }
    ],
    "sampleStdin": "3 3\n1 1 0\n1 0 0\n0 0 1",
    "sampleStdout": "2",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：岛屿数量\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "DFS",
      "连通块"
    ],
    "input": "第一行 n m；接下来 n 行，每行 m 个 0 或 1。",
    "output": "一行一个整数。"
  },
  {
    "id": "z125-j30",
    "level": "challenge",
    "no": 65,
    "title": "网格最小路径和",
    "subtitle": "只能向右或向下",
    "brief": "从左上角走到右下角，求路径上数字之和的最小值。",
    "goal": "读入 n 行 m 列正整数网格，每一步只能向右或向下，输出最小路径和。",
    "hints": [
      "第一行只能从左边来，第一列只能从上边来。",
      "其余格子取上边和左边的最小值再加当前格。"
    ],
    "testCases": [
      {
        "label": "公开样例",
        "stdin": "3 3\n1 3 1\n1 5 1\n4 2 1",
        "expected": "7"
      },
      {
        "label": "隐藏用例 1",
        "stdin": "2 2\n1 2\n3 4",
        "expected": "7"
      },
      {
        "label": "隐藏用例 2",
        "stdin": "1 4\n1 2 3 4",
        "expected": "10"
      }
    ],
    "sampleStdin": "3 3\n1 3 1\n1 5 1\n4 2 1",
    "sampleStdout": "7",
    "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // 题目：网格最小路径和\n        // 读入输入，按题目要求输出\n    }\n}",
    "fastMs": 120,
    "concepts": [
      "动态规划",
      "网格"
    ],
    "input": "第一行 n m；接下来 n 行，每行 m 个正整数。",
    "output": "一行一个整数。"
  }
]);
