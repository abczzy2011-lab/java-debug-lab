/* Arena data — 题库、代码题、视觉常量
 * 版本：z210 · 2026-12-04
 * 题库与代码题均在前端本地；对局双方用同一 seed 抽同一套题。
 */
(function () {
  'use strict';

  const LANGUAGES = [
    { id: 'java', name: 'Java', en: 'JAVA', icon: 'assets/icons/java.webp', color: '#F6A65A', judgeId: 91, runtime: 'java', ext: 'Main.java' },
    { id: 'python', name: 'Python', en: 'PYTHON', icon: 'assets/icons/python.webp', color: '#7DD3FC', judgeId: 71, runtime: 'python', ext: 'main.py' },
    { id: 'cpp', name: 'C++', en: 'C++', icon: 'assets/icons/cpp.svg', color: '#A5B4FC', judgeId: 105, runtime: 'cpp', ext: 'main.cpp' },
    { id: 'javascript', name: 'JavaScript', en: 'JAVASCRIPT', icon: 'assets/icons/javascript.webp', color: '#FDE68A', judgeId: 93, runtime: 'javascript', ext: 'main.js' }
  ];

  const MODES = {
    quiz: { id: 'quiz', name: '极速答题', en: 'QUIZ RUSH', desc: '7 道选择 / 填空，答得越快，分越高。连续答对触发击杀音效。', icon: '⚡', questions: 7, seconds: 15 },
    code: { id: 'code', name: '输出实现', en: 'OUTPUT DUEL', desc: '3 道题，看目标输出从零写代码。真实运行，输出与结构双评分。', icon: '⌘', questions: 3, seconds: 90 }
  };

  const QUIZ_TYPES = {
    choice: { id: 'choice', name: '选择题', en: 'CHOICE' },
    fill: { id: 'fill', name: '填空题', en: 'FILL' },
    mixed: { id: 'mixed', name: '混合', en: 'MIXED' }
  };

  const QUIZ = {
  "java": [
    {
      "id": "j1",
      "type": "choice",
      "q": "下面代码的输出是什么？\nString s = \"5\";\nint n = Integer.parseInt(s);\nSystem.out.println(n + 1);",
      "options": [
        "51",
        "6",
        "编译错误",
        "抛出异常"
      ]
    },
    {
      "id": "j2",
      "type": "fill",
      "q": "Java 中，一个类继承另一个类使用的关键字是 ____。"
    },
    {
      "id": "j3",
      "type": "choice",
      "q": "关于 Java 数组，哪句话正确？",
      "options": [
        "长度可以随时改变",
        "长度在创建后固定",
        "只能存对象",
        "默认值是 null"
      ]
    },
    {
      "id": "j4",
      "type": "fill",
      "q": "Java 程序入口 main 方法的返回类型是 ____。"
    },
    {
      "id": "j5",
      "type": "choice",
      "q": "比较两个字符串的内容是否相同，应该用：",
      "options": [
        "==",
        "equals()",
        "compare()",
        "="
      ]
    },
    {
      "id": "j6",
      "type": "fill",
      "q": "执行 int[] a = new int[5]; 后，a[0] 的值是 ____。"
    },
    {
      "id": "j7",
      "type": "choice",
      "q": "try / catch / finally 中，finally 块通常：",
      "options": [
        "只在成功时执行",
        "只在异常时执行",
        "无论是否异常都会执行",
        "必须搭配 return"
      ]
    },
    {
      "id": "j8",
      "type": "fill",
      "q": "声明不可变变量（常量）使用的关键字是 ____。"
    },
    {
      "id": "j9",
      "type": "choice",
      "q": "HashMap 中，Key 的特点是：",
      "options": [
        "可以重复",
        "必须有序",
        "不能重复",
        "只能是 String"
      ]
    },
    {
      "id": "j10",
      "type": "fill",
      "q": "类实现接口使用的关键字是 ____。"
    },
    {
      "id": "j11",
      "type": "choice",
      "q": "int i = 0; int a = i++; 此时 a 和 i 分别是：",
      "options": [
        "0 和 1",
        "1 和 1",
        "0 和 0",
        "1 和 0"
      ]
    },
    {
      "id": "j12",
      "type": "fill",
      "q": "跳出当前循环使用的关键字是 ____。"
    },
    {
      "id": "j13",
      "type": "choice",
      "q": "StringBuilder 相比 String 的主要优势是：",
      "options": [
        "线程安全",
        "内容可变、拼接高效",
        "可以直接比较内容",
        "自动去重"
      ]
    },
    {
      "id": "j14",
      "type": "fill",
      "q": "创建对象实例使用的关键字是 ____。"
    },
    {
      "id": "j15",
      "type": "choice",
      "q": "ArrayList 相比普通数组，主要优势是：",
      "options": [
        "可动态扩容",
        "只能存基本类型",
        "不能遍历",
        "长度固定"
      ]
    },
    {
      "id": "j16",
      "type": "choice",
      "q": "HashMap 中，一个 key 为 null 时：",
      "options": [
        "允许任意多个 null key",
        "不允许 null key",
        "会编译错误",
        "允许一个 null key"
      ]
    },
    {
      "id": "j17",
      "type": "choice",
      "q": "HashSet 的特点：",
      "options": [
        "允许重复",
        "元素不重复",
        "只能存字符串",
        "元素有序"
      ]
    },
    {
      "id": "j18",
      "type": "choice",
      "q": "String 对象一旦创建：",
      "options": [
        "只能存数字",
        "内容不可变",
        "内容可改",
        "长度可改"
      ]
    },
    {
      "id": "j19",
      "type": "choice",
      "q": "StringBuilder 相对 String 的优势：",
      "options": [
        "自动去重",
        "可变、拼接高效",
        "线程安全",
        "可比较内容"
      ]
    },
    {
      "id": "j20",
      "type": "choice",
      "q": "判断两个字符串内容相同应该用：",
      "options": [
        "compare()",
        "equals()",
        "==",
        "="
      ]
    },
    {
      "id": "j21",
      "type": "choice",
      "q": "finally 块的执行时机：",
      "options": [
        "无论是否异常通常都会执行",
        "只在成功时",
        "只在线程结束时",
        "只在异常时"
      ]
    },
    {
      "id": "j22",
      "type": "choice",
      "q": "try-with-resources 的作用：",
      "options": [
        "自动捕获所有异常",
        "自动关闭资源",
        "自动重试",
        "自动序列化"
      ]
    },
    {
      "id": "j23",
      "type": "choice",
      "q": "checked exception 的处理要求：",
      "options": [
        "可以忽略",
        "只能捕获",
        "必须捕获或声明抛出",
        "只能声明"
      ]
    },
    {
      "id": "j24",
      "type": "choice",
      "q": "static 方法可以直接访问：",
      "options": [
        "子类实例",
        "实例成员",
        "静态成员",
        "this"
      ]
    },
    {
      "id": "j25",
      "type": "choice",
      "q": "final 修饰引用变量时：",
      "options": [
        "对象内容不能改",
        "引用可改指向",
        "等价于 const",
        "引用不能改指向"
      ]
    },
    {
      "id": "j26",
      "type": "choice",
      "q": "接口中的 default 方法：",
      "options": [
        "可以有方法体",
        "必须抽象",
        "不能重写",
        "只能静态"
      ]
    },
    {
      "id": "j27",
      "type": "choice",
      "q": "抽象类：",
      "options": [
        "不能有构造方法",
        "可以包含具体方法",
        "只能有抽象方法",
        "不能被继承"
      ]
    },
    {
      "id": "j28",
      "type": "choice",
      "q": "super() 在构造方法中：",
      "options": [
        "只能调用一次",
        "可以任意位置",
        "只能省略",
        "必须位于第一行"
      ]
    },
    {
      "id": "j29",
      "type": "choice",
      "q": "this() 调用：",
      "options": [
        "同一类中的另一个构造方法",
        "静态方法",
        "接口方法",
        "父类构造方法"
      ]
    },
    {
      "id": "j30",
      "type": "choice",
      "q": "Integer 缓存通常覆盖：",
      "options": [
        "0 到 1000",
        "仅 0",
        "所有整数",
        "-128 到 127"
      ]
    },
    {
      "id": "j31",
      "type": "choice",
      "q": "switch 支持 String 类型始于：",
      "options": [
        "Java 5",
        "Java 7",
        "Java 8",
        "Java 11"
      ]
    },
    {
      "id": "j32",
      "type": "choice",
      "q": "for-each 遍历集合时：",
      "options": [
        "只能遍历数组",
        "不能遍历 List",
        "通常不能直接删除元素",
        "可以任意修改结构"
      ]
    },
    {
      "id": "j33",
      "type": "choice",
      "q": "lambda 捕获局部变量要求：",
      "options": [
        "变量必须 static",
        "变量 effectively final",
        "变量必须是 int",
        "变量必须 public"
      ]
    },
    {
      "id": "j34",
      "type": "choice",
      "q": "Stream 的中间操作：",
      "options": [
        "会修改原集合",
        "只能一次",
        "通常是惰性的",
        "立即执行"
      ]
    },
    {
      "id": "j35",
      "type": "fill",
      "q": "ArrayList 获取元素个数的方法是 ____。"
    },
    {
      "id": "j36",
      "type": "fill",
      "q": "HashMap 获取不存在键的默认值方法是 ____。"
    },
    {
      "id": "j37",
      "type": "fill",
      "q": "定义包使用的关键字是 ____。"
    },
    {
      "id": "j38",
      "type": "fill",
      "q": "导入类使用的关键字是 ____。"
    },
    {
      "id": "j39",
      "type": "fill",
      "q": "main 方法的返回类型是 ____。"
    },
    {
      "id": "j40",
      "type": "fill",
      "q": "类继承类使用关键字 ____。"
    },
    {
      "id": "j41",
      "type": "fill",
      "q": "类实现接口使用关键字 ____。"
    },
    {
      "id": "j42",
      "type": "fill",
      "q": "定义接口的关键字是 ____。"
    },
    {
      "id": "j43",
      "type": "fill",
      "q": "定义抽象类的关键字是 ____。"
    },
    {
      "id": "j44",
      "type": "fill",
      "q": "修饰常量的关键字是 ____。"
    },
    {
      "id": "j45",
      "type": "fill",
      "q": "修饰类成员为类级别使用的关键字是 ____。"
    },
    {
      "id": "j46",
      "type": "fill",
      "q": "创建对象使用的关键字是 ____。"
    },
    {
      "id": "j47",
      "type": "fill",
      "q": "调用父类构造方法使用的关键字是 ____。"
    },
    {
      "id": "j48",
      "type": "fill",
      "q": "指代当前对象使用的关键字是 ____。"
    },
    {
      "id": "j49",
      "type": "fill",
      "q": "异常捕获使用的关键字是 ____。"
    },
    {
      "id": "j50",
      "type": "fill",
      "q": "无论是否异常都执行的块关键字是 ____。"
    },
    {
      "id": "j51",
      "type": "fill",
      "q": "抛出异常对象使用的关键字是 ____。"
    },
    {
      "id": "j52",
      "type": "fill",
      "q": "声明方法可能抛出异常使用的关键字是 ____。"
    },
    {
      "id": "j53",
      "type": "fill",
      "q": "修饰同步方法/块的关键字是 ____。"
    },
    {
      "id": "j54",
      "type": "fill",
      "q": "判断对象是否为某类型使用的关键字是 ____。"
    },
    {
      "id": "j55",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nint a = 6; int b = 2;\nSystem.out.println(a + b);"
    },
    {
      "id": "j56",
      "type": "choice",
      "q": "执行以下代码，输出是：\nint a = 7; int b = 5;\nSystem.out.println(a + b);",
      "options": [
        "11",
        "75",
        "12",
        "13"
      ]
    },
    {
      "id": "j57",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nint a = 8; int b = 8;\nSystem.out.println(a + b);"
    },
    {
      "id": "j58",
      "type": "choice",
      "q": "执行以下代码，输出是：\nint a = 9; int b = 11;\nSystem.out.println(a + b);",
      "options": [
        "20",
        "911",
        "21",
        "19"
      ]
    },
    {
      "id": "j59",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nint a = 10; int b = 3;\nSystem.out.println(a + b);"
    },
    {
      "id": "j60",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nint a = 8; int b = 3;\nSystem.out.println(a * b);"
    },
    {
      "id": "j61",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nint a = 10; int b = 9;\nSystem.out.println(a * b);"
    },
    {
      "id": "j62",
      "type": "choice",
      "q": "执行以下代码，输出是：\nint a = 11; int b = 12;\nSystem.out.println(a * b);",
      "options": [
        "133",
        "23",
        "131",
        "132"
      ]
    },
    {
      "id": "j63",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nint a = 12; int b = 4;\nSystem.out.println(a * b);"
    },
    {
      "id": "j64",
      "type": "choice",
      "q": "执行以下代码，输出是：\nint a = 13; int b = 7;\nSystem.out.println(a * b);",
      "options": [
        "20",
        "90",
        "91",
        "92"
      ]
    },
    {
      "id": "j65",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nint a = 10; int b = 4;\nSystem.out.println(a / b);"
    },
    {
      "id": "j66",
      "type": "choice",
      "q": "执行以下代码，输出是：\nint a = 11; int b = 7;\nSystem.out.println(a / b);",
      "options": [
        "1",
        "0",
        "18",
        "2"
      ]
    },
    {
      "id": "j67",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nint a = 12; int b = 10;\nSystem.out.println(a / b);"
    },
    {
      "id": "j68",
      "type": "choice",
      "q": "执行以下代码，输出是：\nint a = 13; int b = 2;\nSystem.out.println(a / b);",
      "options": [
        "7",
        "15",
        "5",
        "6"
      ]
    },
    {
      "id": "j69",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nint a = 14; int b = 5;\nSystem.out.println(a / b);"
    },
    {
      "id": "j70",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nint a = 12; int b = 5;\nSystem.out.println(a % b);"
    },
    {
      "id": "j71",
      "type": "choice",
      "q": "执行以下代码，输出是：\nint a = 13; int b = 8;\nSystem.out.println(a % b);",
      "options": [
        "5",
        "8",
        "4",
        "6"
      ]
    },
    {
      "id": "j72",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nint a = 14; int b = 11;\nSystem.out.println(a % b);"
    },
    {
      "id": "j73",
      "type": "choice",
      "q": "执行以下代码，输出是：\nint a = 15; int b = 3;\nSystem.out.println(a % b);",
      "options": [
        "0",
        "1",
        "3",
        "-1"
      ]
    },
    {
      "id": "j74",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nint a = 16; int b = 6;\nSystem.out.println(a % b);"
    },
    {
      "id": "j75",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nString s = \"xxxxxxxxxxxxxx\";\nSystem.out.println(s.length());"
    },
    {
      "id": "j76",
      "type": "choice",
      "q": "执行以下代码，输出是：\nString s = \"xxxxxxxxxxxxxxx\";\nSystem.out.println(s.length());",
      "options": [
        "15",
        "0",
        "16",
        "14"
      ]
    },
    {
      "id": "j77",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nString s = \"xxxxxxxxxxxxxxxx\";\nSystem.out.println(s.length());"
    },
    {
      "id": "j78",
      "type": "choice",
      "q": "执行以下代码，输出是：\nString s = \"xxxxxxxxxxxxxxxxx\";\nSystem.out.println(s.length());",
      "options": [
        "17",
        "18",
        "16",
        "0"
      ]
    },
    {
      "id": "j79",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nString s = \"xxxxxxxxxxxxxxxxxx\";\nSystem.out.println(s.length());"
    },
    {
      "id": "j80",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nint i = 16;\nSystem.out.println(i++);"
    },
    {
      "id": "j81",
      "type": "choice",
      "q": "执行以下代码，输出是：\nint i = 17;\nSystem.out.println(i++);",
      "options": [
        "0",
        "17",
        "16",
        "18"
      ]
    },
    {
      "id": "j82",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nint i = 18;\nSystem.out.println(i++);"
    },
    {
      "id": "j83",
      "type": "choice",
      "q": "执行以下代码，输出是：\nint i = 19;\nSystem.out.println(i++);",
      "options": [
        "18",
        "0",
        "19",
        "20"
      ]
    },
    {
      "id": "j84",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nint i = 20;\nSystem.out.println(i++);"
    },
    {
      "id": "j85",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nint i = 18;\nSystem.out.println(++i);"
    },
    {
      "id": "j86",
      "type": "choice",
      "q": "执行以下代码，输出是：\nint i = 19;\nSystem.out.println(++i);",
      "options": [
        "0",
        "19",
        "20",
        "21"
      ]
    },
    {
      "id": "j87",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nint i = 20;\nSystem.out.println(++i);"
    },
    {
      "id": "j88",
      "type": "choice",
      "q": "执行以下代码，输出是：\nint i = 21;\nSystem.out.println(++i);",
      "options": [
        "0",
        "21",
        "22",
        "23"
      ]
    },
    {
      "id": "j89",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nint i = 22;\nSystem.out.println(++i);"
    },
    {
      "id": "j90",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nint[] a = new int[20];\nSystem.out.println(a.length);"
    },
    {
      "id": "j91",
      "type": "choice",
      "q": "执行以下代码，输出是：\nint[] a = new int[21];\nSystem.out.println(a.length);",
      "options": [
        "21",
        "0",
        "22",
        "20"
      ]
    },
    {
      "id": "j92",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nint[] a = new int[22];\nSystem.out.println(a.length);"
    },
    {
      "id": "j93",
      "type": "choice",
      "q": "执行以下代码，输出是：\nint[] a = new int[23];\nSystem.out.println(a.length);",
      "options": [
        "0",
        "22",
        "24",
        "23"
      ]
    },
    {
      "id": "j94",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nint[] a = new int[24];\nSystem.out.println(a.length);"
    },
    {
      "id": "j95",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nSystem.out.println(\"A\" + 22 + 10);"
    },
    {
      "id": "j96",
      "type": "choice",
      "q": "执行以下代码，输出是：\nSystem.out.println(\"A\" + 23 + 2);",
      "options": [
        "A232",
        "25",
        "232",
        "A25"
      ]
    },
    {
      "id": "j97",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nSystem.out.println(\"A\" + 24 + 5);"
    },
    {
      "id": "j98",
      "type": "choice",
      "q": "执行以下代码，输出是：\nSystem.out.println(\"A\" + 25 + 8);",
      "options": [
        "258",
        "A33",
        "A258",
        "33"
      ]
    },
    {
      "id": "j99",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nSystem.out.println(\"A\" + 26 + 11);"
    },
    {
      "id": "j100",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nSystem.out.println(Math.max(24, 11));"
    },
    {
      "id": "j101",
      "type": "choice",
      "q": "执行以下代码，输出是：\nSystem.out.println(Math.max(25, 3));",
      "options": [
        "26",
        "0",
        "25",
        "3"
      ]
    },
    {
      "id": "j102",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nSystem.out.println(Math.max(26, 6));"
    },
    {
      "id": "j103",
      "type": "choice",
      "q": "执行以下代码，输出是：\nSystem.out.println(Math.max(27, 9));",
      "options": [
        "0",
        "27",
        "9",
        "28"
      ]
    },
    {
      "id": "j104",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nSystem.out.println(Math.max(28, 12));"
    },
    {
      "id": "j105",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nSystem.out.println(Math.min(26, 12));"
    },
    {
      "id": "j106",
      "type": "choice",
      "q": "执行以下代码，输出是：\nSystem.out.println(Math.min(27, 4));",
      "options": [
        "27",
        "0",
        "4",
        "3"
      ]
    },
    {
      "id": "j107",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nSystem.out.println(Math.min(28, 7));"
    },
    {
      "id": "j108",
      "type": "choice",
      "q": "执行以下代码，输出是：\nSystem.out.println(Math.min(29, 10));",
      "options": [
        "29",
        "0",
        "9",
        "10"
      ]
    },
    {
      "id": "j109",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nSystem.out.println(Math.min(30, 2));"
    },
    {
      "id": "j110",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nSystem.out.println(28 * 28);"
    },
    {
      "id": "j111",
      "type": "choice",
      "q": "执行以下代码，输出是：\nSystem.out.println(29 * 29);",
      "options": [
        "841",
        "840",
        "842",
        "58"
      ]
    },
    {
      "id": "j112",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nSystem.out.println(30 * 30);"
    },
    {
      "id": "j113",
      "type": "choice",
      "q": "执行以下代码，输出是：\nSystem.out.println(31 * 31);",
      "options": [
        "62",
        "960",
        "962",
        "961"
      ]
    },
    {
      "id": "j114",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nSystem.out.println(32 * 32);"
    },
    {
      "id": "j115",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nint x = 30;\nx += 3;\nSystem.out.println(x);"
    },
    {
      "id": "j116",
      "type": "choice",
      "q": "执行以下代码，输出是：\nint x = 31;\nx += 6;\nSystem.out.println(x);",
      "options": [
        "36",
        "37",
        "186",
        "38"
      ]
    },
    {
      "id": "j117",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nint x = 32;\nx += 9;\nSystem.out.println(x);"
    },
    {
      "id": "j118",
      "type": "choice",
      "q": "执行以下代码，输出是：\nint x = 33;\nx += 12;\nSystem.out.println(x);",
      "options": [
        "396",
        "44",
        "45",
        "46"
      ]
    },
    {
      "id": "j119",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nint x = 34;\nx += 4;\nSystem.out.println(x);"
    },
    {
      "id": "j120",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nSystem.out.println(32 > 4);"
    },
    {
      "id": "j121",
      "type": "choice",
      "q": "执行以下代码，输出是：\nSystem.out.println(33 > 7);",
      "options": [
        "true",
        "0",
        "1",
        "false"
      ]
    },
    {
      "id": "j122",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nSystem.out.println(34 > 10);"
    },
    {
      "id": "j123",
      "type": "choice",
      "q": "执行以下代码，输出是：\nSystem.out.println(35 > 2);",
      "options": [
        "true",
        "0",
        "1",
        "false"
      ]
    },
    {
      "id": "j124",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nSystem.out.println(36 > 5);"
    },
    {
      "id": "j125",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nSystem.out.println((34 + 5) * 2);"
    },
    {
      "id": "j126",
      "type": "choice",
      "q": "执行以下代码，输出是：\nSystem.out.println((35 + 8) * 2);",
      "options": [
        "87",
        "43",
        "备选3",
        "86"
      ]
    },
    {
      "id": "j127",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nSystem.out.println((36 + 11) * 2);"
    },
    {
      "id": "j128",
      "type": "choice",
      "q": "执行以下代码，输出是：\nSystem.out.println((37 + 3) * 2);",
      "options": [
        "40",
        "80",
        "备选3",
        "81"
      ]
    },
    {
      "id": "j129",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nSystem.out.println((38 + 6) * 2);"
    },
    {
      "id": "j130",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nSystem.out.println(Math.abs(36 - 6));"
    },
    {
      "id": "j131",
      "type": "choice",
      "q": "执行以下代码，输出是：\nSystem.out.println(Math.abs(37 - 9));",
      "options": [
        "备选3",
        "29",
        "-28",
        "28"
      ]
    },
    {
      "id": "j132",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nSystem.out.println(Math.abs(38 - 12));"
    },
    {
      "id": "j133",
      "type": "choice",
      "q": "执行以下代码，输出是：\nSystem.out.println(Math.abs(39 - 4));",
      "options": [
        "35",
        "36",
        "-35",
        "备选3"
      ]
    },
    {
      "id": "j134",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nSystem.out.println(Math.abs(40 - 7));"
    },
    {
      "id": "j135",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nSystem.out.println(38 - 7);"
    },
    {
      "id": "j136",
      "type": "choice",
      "q": "执行以下代码，输出是：\nSystem.out.println(39 - 10);",
      "options": [
        "49",
        "-29",
        "30",
        "29"
      ]
    },
    {
      "id": "j137",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nSystem.out.println(40 - 2);"
    },
    {
      "id": "j138",
      "type": "choice",
      "q": "执行以下代码，输出是：\nSystem.out.println(41 - 5);",
      "options": [
        "36",
        "46",
        "37",
        "-36"
      ]
    },
    {
      "id": "j139",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nSystem.out.println(42 - 8);"
    },
    {
      "id": "j140",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nSystem.out.println(40 + 8 * 2);"
    },
    {
      "id": "j141",
      "type": "choice",
      "q": "执行以下代码，输出是：\nSystem.out.println(41 + 11 * 2);",
      "options": [
        "104",
        "63",
        "52",
        "64"
      ]
    },
    {
      "id": "j142",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nSystem.out.println(42 + 3 * 2);"
    },
    {
      "id": "j143",
      "type": "choice",
      "q": "执行以下代码，输出是：\nSystem.out.println(43 + 6 * 2);",
      "options": [
        "98",
        "55",
        "49",
        "56"
      ]
    },
    {
      "id": "j144",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nSystem.out.println(44 + 9 * 2);"
    },
    {
      "id": "j145",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nSystem.out.println(42 * 2 + 9);"
    },
    {
      "id": "j146",
      "type": "choice",
      "q": "执行以下代码，输出是：\nSystem.out.println(43 * 2 + 12);",
      "options": [
        "98",
        "99",
        "67",
        "74"
      ]
    },
    {
      "id": "j147",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nSystem.out.println(44 * 2 + 4);"
    },
    {
      "id": "j148",
      "type": "choice",
      "q": "执行以下代码，输出是：\nSystem.out.println(45 * 2 + 7);",
      "options": [
        "59",
        "97",
        "83",
        "98"
      ]
    },
    {
      "id": "j149",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nSystem.out.println(46 * 2 + 10);"
    },
    {
      "id": "j150",
      "type": "choice",
      "q": "执行以下代码，输出是：\nint a = 11; int b = 6;\nSystem.out.println(a + b);",
      "options": [
        "16",
        "116",
        "17",
        "18"
      ]
    },
    {
      "id": "j151",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nint a = 12; int b = 9;\nSystem.out.println(a + b);"
    },
    {
      "id": "j152",
      "type": "choice",
      "q": "执行以下代码，输出是：\nint a = 13; int b = 12;\nSystem.out.println(a + b);",
      "options": [
        "1312",
        "24",
        "26",
        "25"
      ]
    },
    {
      "id": "j153",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nint a = 14; int b = 4;\nSystem.out.println(a + b);"
    },
    {
      "id": "j154",
      "type": "choice",
      "q": "执行以下代码，输出是：\nint a = 15; int b = 7;\nSystem.out.println(a + b);",
      "options": [
        "157",
        "23",
        "22",
        "21"
      ]
    },
    {
      "id": "j155",
      "type": "choice",
      "q": "表达式 2 + 3 * 4 的结果是？",
      "options": [
        "24",
        "20",
        "9",
        "14"
      ]
    },
    {
      "id": "j156",
      "type": "choice",
      "q": "表达式 (2 + 3) * 4 的结果是？",
      "options": [
        "20",
        "9",
        "24",
        "14"
      ]
    },
    {
      "id": "j157",
      "type": "choice",
      "q": "逻辑表达式 true || false && false 的结果是？",
      "options": [
        "false",
        "编译错误",
        "true && false",
        "true"
      ]
    },
    {
      "id": "j158",
      "type": "choice",
      "q": "表达式 10 - 2 * 3 的结果是？",
      "options": [
        "24",
        "8",
        "4",
        "18"
      ]
    },
    {
      "id": "j159",
      "type": "choice",
      "q": "表达式 1 + 2 == 3 在多数语言中先算什么？",
      "options": [
        "== 先于 +",
        "2 == 3",
        "1 + 2",
        "1 + 2 == 3"
      ]
    },
    {
      "id": "j160",
      "type": "choice",
      "q": "把字符串 \"12\" 转成整数，最稳妥的做法是？",
      "options": [
        "直接参与加法",
        "用 toString",
        "显式调用语言提供的解析函数",
        "用 == 比较"
      ]
    },
    {
      "id": "j161",
      "type": "choice",
      "q": "布尔值 true 在很多语言中参与整数运算时通常等于？",
      "options": [
        "0",
        "1",
        "-1",
        "true"
      ]
    },
    {
      "id": "j162",
      "type": "choice",
      "q": "小数 3.9 转成整数时，多数语言的强制转换会？",
      "options": [
        "报错",
        "四舍五入",
        "向上取整",
        "丢弃小数部分"
      ]
    },
    {
      "id": "j163",
      "type": "choice",
      "q": "字符串 \"3.14\" 能直接参与数学运算吗？",
      "options": [
        "需要先解析为数值",
        "只能用于比较",
        "会自动变成 3",
        "可以直接相乘"
      ]
    },
    {
      "id": "j164",
      "type": "choice",
      "q": "哪种转换可能丢失精度？",
      "options": [
        "整数转字符串",
        "布尔转字符串",
        "大整数转浮点数",
        "字符转整数"
      ]
    },
    {
      "id": "j165",
      "type": "choice",
      "q": "值类型变量赋值时通常发生什么？",
      "options": [
        "复制值本身",
        "复制引用",
        "共享同一块内存",
        "只复制类型"
      ]
    },
    {
      "id": "j166",
      "type": "choice",
      "q": "两个引用指向同一个对象时，修改对象内容会？",
      "options": [
        "两边都能观察到变化",
        "编译错误",
        "对象被复制",
        "只有一边变化"
      ]
    },
    {
      "id": "j167",
      "type": "choice",
      "q": "要避免修改原数组，通常应该？",
      "options": [
        "创建副本再修改",
        "使用常量",
        "把数组设为 null",
        "直接修改原数组"
      ]
    },
    {
      "id": "j168",
      "type": "choice",
      "q": "字符串在很多语言中是值语义还是引用语义？",
      "options": [
        "一定是值类型",
        "一定是可变引用",
        "没有区别",
        "通常表现为不可变值语义"
      ]
    },
    {
      "id": "j169",
      "type": "choice",
      "q": "函数接收对象参数后修改其字段，调用方通常会？",
      "options": [
        "得到一份自动副本",
        "看不到任何修改",
        "看到同一对象的修改",
        "编译失败"
      ]
    },
    {
      "id": "j170",
      "type": "choice",
      "q": "块级作用域变量在块结束后通常？",
      "options": [
        "不可再访问",
        "仍然可访问",
        "自动变为常量",
        "自动变成全局"
      ]
    },
    {
      "id": "j171",
      "type": "choice",
      "q": "在函数内部声明的局部变量，函数返回后通常？",
      "options": [
        "随栈帧销毁而失效",
        "自动变成全局",
        "永久保留",
        "变成常量"
      ]
    },
    {
      "id": "j172",
      "type": "choice",
      "q": "全局变量被函数直接读取，通常说明？",
      "options": [
        "函数依赖外部状态",
        "变量是常量",
        "没有副作用",
        "函数是纯函数"
      ]
    },
    {
      "id": "j173",
      "type": "choice",
      "q": "同名变量在内层作用域声明后，外层变量通常？",
      "options": [
        "被删除",
        "变成全局",
        "被内层变量遮蔽",
        "自动同步"
      ]
    },
    {
      "id": "j174",
      "type": "choice",
      "q": "闭包能够访问什么变量？",
      "options": [
        "定义它的外层函数作用域",
        "只有参数",
        "只有常量",
        "只有全局变量"
      ]
    },
    {
      "id": "j175",
      "type": "choice",
      "q": "多数语言中，函数参数默认按什么方式传递？",
      "options": [
        "永远复制整个对象",
        "按值或按引用语义由语言规定",
        "只能传常量",
        "永远按引用"
      ]
    },
    {
      "id": "j176",
      "type": "choice",
      "q": "把数组传给函数后，函数内修改元素，调用方通常？",
      "options": [
        "数组被复制两次",
        "报错",
        "可能看到修改",
        "永远看不到"
      ]
    },
    {
      "id": "j177",
      "type": "choice",
      "q": "纯函数最重要的特征是？",
      "options": [
        "一定返回值",
        "一定没有参数",
        "一定使用全局变量",
        "相同输入得到相同输出且无副作用"
      ]
    },
    {
      "id": "j178",
      "type": "choice",
      "q": "可变默认参数在 Python 中容易造成什么问题？",
      "options": [
        "参数不能省略",
        "函数无法返回",
        "自动深拷贝",
        "多次调用共享同一对象"
      ]
    },
    {
      "id": "j179",
      "type": "choice",
      "q": "函数返回多个值时，很多语言实际返回什么？",
      "options": [
        "一个元组或对象",
        "字符串",
        "多个独立变量",
        "全局变量"
      ]
    },
    {
      "id": "j180",
      "type": "choice",
      "q": "字符串不可变意味着？",
      "options": [
        "不能拼接",
        "不能比较",
        "不能打印",
        "不能原地修改字符"
      ]
    },
    {
      "id": "j181",
      "type": "choice",
      "q": "频繁拼接大量字符串时，通常更推荐？",
      "options": [
        "用布尔值",
        "每次用 + 拼接",
        "使用可变缓冲区/构建器",
        "用数组下标"
      ]
    },
    {
      "id": "j182",
      "type": "choice",
      "q": "字符串比较内容是否相同，通常应使用？",
      "options": [
        "内容比较方法或值比较",
        "长度比较",
        "对象引用比较",
        "首字符比较"
      ]
    },
    {
      "id": "j183",
      "type": "choice",
      "q": "字符串切片通常会？",
      "options": [
        "修改原字符串",
        "删除原字符串",
        "返回字符数组",
        "返回新字符串"
      ]
    },
    {
      "id": "j184",
      "type": "choice",
      "q": "字符串编码问题通常出现在？",
      "options": [
        "数组排序时",
        "循环时",
        "文本与字节互相转换时",
        "整数加法时"
      ]
    },
    {
      "id": "j185",
      "type": "choice",
      "q": "数组和链表相比，随机访问通常？",
      "options": [
        "都不能访问",
        "一样快",
        "链表更快",
        "数组更快"
      ]
    },
    {
      "id": "j186",
      "type": "choice",
      "q": "链表在中间插入元素通常比数组？",
      "options": [
        "更贵",
        "不能插入",
        "更便宜",
        "一样"
      ]
    },
    {
      "id": "j187",
      "type": "choice",
      "q": "动态数组扩容时通常发生什么？",
      "options": [
        "自动变成链表",
        "删除旧元素",
        "申请更大空间并复制元素",
        "原地无限增长"
      ]
    },
    {
      "id": "j188",
      "type": "choice",
      "q": "删除数组中间元素通常需要？",
      "options": [
        "移动后续元素",
        "只改首元素",
        "重新编译",
        "只改长度"
      ]
    },
    {
      "id": "j189",
      "type": "choice",
      "q": "遍历数组时修改长度可能导致？",
      "options": [
        "编译错误",
        "自动扩容",
        "越界或跳过元素",
        "自动排序"
      ]
    },
    {
      "id": "j190",
      "type": "choice",
      "q": "栈的特点是？",
      "options": [
        "后进先出",
        "随机访问",
        "先进先出",
        "双端插入"
      ]
    },
    {
      "id": "j191",
      "type": "choice",
      "q": "队列的特点是？",
      "options": [
        "先进先出",
        "只能删除末尾",
        "随机访问",
        "后进先出"
      ]
    },
    {
      "id": "j192",
      "type": "choice",
      "q": "函数调用栈通常用来保存？",
      "options": [
        "所有对象",
        "全局变量",
        "文件内容",
        "返回地址和局部状态"
      ]
    },
    {
      "id": "j193",
      "type": "choice",
      "q": "用两个栈可以实现？",
      "options": [
        "队列",
        "哈希表",
        "二叉树",
        "图"
      ]
    },
    {
      "id": "j194",
      "type": "choice",
      "q": "广度优先搜索通常使用？",
      "options": [
        "哈希表",
        "堆",
        "队列",
        "栈"
      ]
    },
    {
      "id": "j195",
      "type": "choice",
      "q": "哈希表平均查找时间通常是？",
      "options": [
        "O(1)",
        "O(n log n)",
        "O(n)",
        "O(log n)"
      ]
    },
    {
      "id": "j196",
      "type": "choice",
      "q": "哈希冲突是指？",
      "options": [
        "表为空",
        "值太大",
        "键不存在",
        "不同键映射到同一位置"
      ]
    },
    {
      "id": "j197",
      "type": "choice",
      "q": "哈希表的键通常要求？",
      "options": [
        "必须是字符串",
        "可哈希且相等性稳定",
        "必须唯一",
        "必须是整数"
      ]
    },
    {
      "id": "j198",
      "type": "choice",
      "q": "负载因子过高时通常？",
      "options": [
        "自动排序",
        "扩容并重新分布",
        "停止插入",
        "删除所有键"
      ]
    },
    {
      "id": "j199",
      "type": "choice",
      "q": "哈希表遍历顺序通常？",
      "options": [
        "一定降序",
        "不保证顺序",
        "一定插入序",
        "一定升序"
      ]
    },
    {
      "id": "j200",
      "type": "choice",
      "q": "集合最核心的特性是？",
      "options": [
        "元素不重复",
        "只能存整数",
        "元素可重复",
        "元素有序"
      ]
    },
    {
      "id": "j201",
      "type": "choice",
      "q": "判断元素是否在集合中，平均复杂度通常是？",
      "options": [
        "O(1)",
        "O(log n)",
        "O(n)",
        "O(n log n)"
      ]
    },
    {
      "id": "j202",
      "type": "choice",
      "q": "列表去重且不要求顺序，通常可以用？",
      "options": [
        "队列",
        "栈",
        "集合",
        "字符串"
      ]
    },
    {
      "id": "j203",
      "type": "choice",
      "q": "两个集合求交集，结果是？",
      "options": [
        "所有元素拼接",
        "同时存在于两集合的元素",
        "只在一个集合的元素",
        "空集"
      ]
    },
    {
      "id": "j204",
      "type": "choice",
      "q": "集合中的元素通常要求？",
      "options": [
        "可排序",
        "可哈希",
        "可打印",
        "必须是数字"
      ]
    },
    {
      "id": "j205",
      "type": "choice",
      "q": "稳定排序是指？",
      "options": [
        "排序一定最快",
        "不改变原数组",
        "相等元素相对顺序不变",
        "只能排整数"
      ]
    },
    {
      "id": "j206",
      "type": "choice",
      "q": "比较排序的平均下界通常是？",
      "options": [
        "O(1)",
        "O(n^2)",
        "O(n log n)",
        "O(n)"
      ]
    },
    {
      "id": "j207",
      "type": "choice",
      "q": "已经基本有序的数组，哪种排序通常较快？",
      "options": [
        "插入排序",
        "冒泡排序的最坏情况",
        "计数排序",
        "选择排序"
      ]
    },
    {
      "id": "j208",
      "type": "choice",
      "q": "快速排序最坏时间复杂度是？",
      "options": [
        "O(n^2)",
        "O(log n)",
        "O(n)",
        "O(n log n)"
      ]
    },
    {
      "id": "j209",
      "type": "choice",
      "q": "归并排序通常需要什么额外空间？",
      "options": [
        "O(1)",
        "O(n^2)",
        "O(log n)",
        "O(n)"
      ]
    },
    {
      "id": "j210",
      "type": "choice",
      "q": "二分查找要求数据？",
      "options": [
        "无序且链表",
        "有序且支持随机访问",
        "必须是字符串",
        "必须是哈希表"
      ]
    },
    {
      "id": "j211",
      "type": "choice",
      "q": "二分查找的时间复杂度是？",
      "options": [
        "O(1)",
        "O(n)",
        "O(log n)",
        "O(n log n)"
      ]
    },
    {
      "id": "j212",
      "type": "choice",
      "q": "二分查找中 mid 计算防止溢出的写法常见为？",
      "options": [
        "low + (high-low)/2",
        "high/2",
        "low*high",
        "(low+high)/2 一定安全"
      ]
    },
    {
      "id": "j213",
      "type": "choice",
      "q": "查找第一个大于等于目标的位置，通常用？",
      "options": [
        "哈希查找",
        "下界二分",
        "线性扫描",
        "随机查找"
      ]
    },
    {
      "id": "j214",
      "type": "choice",
      "q": "二分查找失败时，循环通常如何结束？",
      "options": [
        "low == high",
        "mid == 0",
        "数组为空",
        "low > high"
      ]
    },
    {
      "id": "j215",
      "type": "choice",
      "q": "递归函数必须有什么？",
      "options": [
        "终止条件",
        "全局变量",
        "循环",
        "数组"
      ]
    },
    {
      "id": "j216",
      "type": "choice",
      "q": "递归深度过大通常导致？",
      "options": [
        "哈希冲突",
        "磁盘满",
        "栈溢出",
        "排序失败"
      ]
    },
    {
      "id": "j217",
      "type": "choice",
      "q": "尾递归优化的目的是？",
      "options": [
        "自动排序",
        "增加内存",
        "复用栈帧",
        "改变返回值"
      ]
    },
    {
      "id": "j218",
      "type": "choice",
      "q": "用递归求阶乘，递归关系通常是？",
      "options": [
        "n! = n + (n-1)!",
        "n! = 1",
        "n! = n * (n-1)!",
        "n! = n!"
      ]
    },
    {
      "id": "j219",
      "type": "choice",
      "q": "递归和迭代相比，通常？",
      "options": [
        "两者完全等价",
        "递归代码更简洁但栈开销更大",
        "递归一定更快",
        "迭代一定更慢"
      ]
    },
    {
      "id": "j220",
      "type": "choice",
      "q": "时间复杂度描述的是？",
      "options": [
        "内存地址",
        "编译时间",
        "代码行数",
        "输入规模增长时操作数的增长趋势"
      ]
    },
    {
      "id": "j221",
      "type": "choice",
      "q": "O(1) 表示？",
      "options": [
        "常数时间",
        "线性时间",
        "平方时间",
        "对数时间"
      ]
    },
    {
      "id": "j222",
      "type": "choice",
      "q": "O(n^2) 通常出现在？",
      "options": [
        "单次赋值",
        "双重循环",
        "哈希查找",
        "二分查找"
      ]
    },
    {
      "id": "j223",
      "type": "choice",
      "q": "O(log n) 常见于？",
      "options": [
        "双重循环",
        "遍历整个数组",
        "每次把问题规模减半",
        "排序全部元素"
      ]
    },
    {
      "id": "j224",
      "type": "choice",
      "q": "空间复杂度关注？",
      "options": [
        "代码长度",
        "额外使用的内存随规模的增长",
        "变量名长度",
        "运行时间"
      ]
    },
    {
      "id": "j225",
      "type": "choice",
      "q": "try/catch 的主要作用是？",
      "options": [
        "捕获并处理异常",
        "替代循环",
        "自动修改变量",
        "提高运行速度"
      ]
    },
    {
      "id": "j226",
      "type": "choice",
      "q": "finally 块通常？",
      "options": [
        "无论是否异常都会执行",
        "只在成功时执行",
        "从不执行",
        "只在失败时执行"
      ]
    },
    {
      "id": "j227",
      "type": "choice",
      "q": "抛出异常后，当前函数通常？",
      "options": [
        "自动重试",
        "立即中断并向上传播",
        "继续执行下一行",
        "返回值 0"
      ]
    },
    {
      "id": "j228",
      "type": "choice",
      "q": "捕获异常时应该？",
      "options": [
        "捕获后不记录",
        "永远不捕获",
        "只捕获能处理的具体类型",
        "捕获所有异常并忽略"
      ]
    },
    {
      "id": "j229",
      "type": "choice",
      "q": "资源清理更适合放在？",
      "options": [
        "全局变量",
        "注释里",
        "循环外",
        "finally 或 try-with-resources"
      ]
    },
    {
      "id": "j230",
      "type": "choice",
      "q": "封装的主要目的是？",
      "options": [
        "让代码更长",
        "禁止测试",
        "隐藏实现细节并暴露稳定接口",
        "取消继承"
      ]
    },
    {
      "id": "j231",
      "type": "choice",
      "q": "继承的主要风险是？",
      "options": [
        "不能创建对象",
        "不能调用方法",
        "不能复用代码",
        "子类与父类强耦合"
      ]
    },
    {
      "id": "j232",
      "type": "choice",
      "q": "接口通常描述？",
      "options": [
        "内存地址",
        "具体字段布局",
        "编译命令",
        "行为契约"
      ]
    },
    {
      "id": "j233",
      "type": "choice",
      "q": "多态允许？",
      "options": [
        "所有对象相同",
        "取消类型",
        "只能一个类",
        "同一接口在不同对象上有不同实现"
      ]
    },
    {
      "id": "j234",
      "type": "choice",
      "q": "抽象类的特点是？",
      "options": [
        "不能有任何方法",
        "不能被子类继承",
        "可以有抽象方法，也可以有实现",
        "必须全是抽象方法"
      ]
    },
    {
      "id": "j235",
      "type": "choice",
      "q": "private 访问控制通常表示？",
      "options": [
        "仅子类可访问",
        "仅类内部可访问",
        "任何地方可访问",
        "仅同包可访问"
      ]
    },
    {
      "id": "j236",
      "type": "choice",
      "q": "public 通常表示？",
      "options": [
        "仅包内",
        "仅类内部",
        "仅子类",
        "对外公开"
      ]
    },
    {
      "id": "j237",
      "type": "choice",
      "q": "protected 通常允许？",
      "options": [
        "仅类内部",
        "子类和同包/类内访问",
        "仅全局",
        "任何地方"
      ]
    },
    {
      "id": "j238",
      "type": "choice",
      "q": "把字段设为 private 并提供 getter/setter 的好处是？",
      "options": [
        "一定更快",
        "禁止序列化",
        "减少代码行数",
        "可以控制读写和校验"
      ]
    },
    {
      "id": "j239",
      "type": "choice",
      "q": "包级/模块级可见性通常用于？",
      "options": [
        "同模块协作",
        "禁止测试",
        "全局广播",
        "跨公网访问"
      ]
    },
    {
      "id": "j240",
      "type": "choice",
      "q": "不可变对象为什么通常更安全？",
      "options": [
        "状态不会被并发修改",
        "自动加锁",
        "一定更快",
        "不需要内存"
      ]
    },
    {
      "id": "j241",
      "type": "choice",
      "q": "竞态条件通常发生在？",
      "options": [
        "只读常量",
        "多个线程同时读写共享状态",
        "单线程循环",
        "编译阶段"
      ]
    },
    {
      "id": "j242",
      "type": "choice",
      "q": "锁的主要代价是？",
      "options": [
        "增加内存地址",
        "自动排序",
        "可能阻塞和降低并发",
        "改变类型"
      ]
    },
    {
      "id": "j243",
      "type": "choice",
      "q": "死锁通常需要？",
      "options": [
        "多个锁与不一致的获取顺序",
        "无共享状态",
        "一个线程",
        "只读数据"
      ]
    },
    {
      "id": "j244",
      "type": "choice",
      "q": "原子操作的意义是？",
      "options": [
        "只能用于整数",
        "不可被中断的读改写",
        "自动扩容",
        "一定比锁慢"
      ]
    },
    {
      "id": "j245",
      "type": "choice",
      "q": "异步操作的主要目的是？",
      "options": [
        "减少代码行数",
        "避免阻塞等待 I/O",
        "提高单次 CPU 运算速度",
        "自动并行所有代码"
      ]
    },
    {
      "id": "j246",
      "type": "choice",
      "q": "Promise/Future 通常表示？",
      "options": [
        "未来才会完成的结果",
        "一个锁",
        "已经完成的值",
        "一个线程"
      ]
    },
    {
      "id": "j247",
      "type": "choice",
      "q": "async/await 的本质通常是？",
      "options": [
        "新线程",
        "新进程",
        "语法糖，基于 Promise/协程",
        "数据库"
      ]
    },
    {
      "id": "j248",
      "type": "choice",
      "q": "事件循环主要负责？",
      "options": [
        "调度回调/任务队列",
        "管理磁盘",
        "编译代码",
        "分配内存"
      ]
    },
    {
      "id": "j249",
      "type": "choice",
      "q": "并发不等于并行，因为？",
      "options": [
        "并发是任务交替推进，并行是同时执行",
        "并行一定更慢",
        "两者相同",
        "并发一定更快"
      ]
    },
    {
      "id": "j250",
      "type": "choice",
      "q": "单元测试主要验证？",
      "options": [
        "整个系统性能",
        "最小可测试单元的行为",
        "部署脚本",
        "用户界面颜色"
      ]
    },
    {
      "id": "j251",
      "type": "choice",
      "q": "Java 中需要频繁修改字符串内容时，通常优先使用？",
      "options": [
        "Scanner",
        "StringBuilder",
        "String",
        "Integer"
      ]
    },
    {
      "id": "j252",
      "type": "choice",
      "q": "StringBuilder 的 append 方法返回什么？",
      "options": [
        "int",
        "void",
        "StringBuilder 自身",
        "String"
      ]
    },
    {
      "id": "j253",
      "type": "choice",
      "q": "StringBuilder 与 StringBuffer 的主要区别是？",
      "options": [
        "StringBuilder 线程安全",
        "两者完全相同",
        "StringBuffer 不可变",
        "StringBuffer 的方法带同步"
      ]
    },
    {
      "id": "j254",
      "type": "choice",
      "q": "调用 StringBuilder 的 setLength(0) 会？",
      "options": [
        "把长度设为 1",
        "清空内容但保留对象",
        "抛出异常",
        "创建新对象"
      ]
    },
    {
      "id": "j255",
      "type": "choice",
      "q": "在循环中直接用 String 做 += 拼接，主要问题是？",
      "options": [
        "只能拼接数字",
        "无法编译",
        "每次可能创建新字符串对象",
        "会自动加锁"
      ]
    },
    {
      "id": "j256",
      "type": "choice",
      "q": "ArrayList 随机访问某个下标的时间复杂度通常是？",
      "options": [
        "O(n log n)",
        "O(1)",
        "O(n)",
        "O(log n)"
      ]
    },
    {
      "id": "j257",
      "type": "choice",
      "q": "在 ArrayList 中间插入元素通常需要？",
      "options": [
        "移动后续元素",
        "重新编译",
        "只改一个指针",
        "自动排序"
      ]
    },
    {
      "id": "j258",
      "type": "choice",
      "q": "LinkedList 按索引 get(i) 的时间复杂度通常是？",
      "options": [
        "O(n)",
        "O(n log n)",
        "O(log n)",
        "O(1)"
      ]
    },
    {
      "id": "j259",
      "type": "choice",
      "q": "ArrayList 扩容时通常会？",
      "options": [
        "自动变成链表",
        "删除旧元素",
        "申请更大数组并复制元素",
        "原地无限增长"
      ]
    },
    {
      "id": "j260",
      "type": "choice",
      "q": "LinkedList 相比 ArrayList 的主要额外开销是？",
      "options": [
        "不能存对象",
        "不能删除",
        "不能遍历",
        "每个节点都要存指针"
      ]
    },
    {
      "id": "j261",
      "type": "choice",
      "q": "HashMap 的遍历顺序通常？",
      "options": [
        "不保证顺序",
        "按 key 升序",
        "按 value 升序",
        "按插入顺序"
      ]
    },
    {
      "id": "j262",
      "type": "choice",
      "q": "TreeMap 的 key 通常按什么排序？",
      "options": [
        "哈希值",
        "随机顺序",
        "自然顺序或 Comparator",
        "插入时间"
      ]
    },
    {
      "id": "j263",
      "type": "choice",
      "q": "HashMap 中 get 的平均时间复杂度通常是？",
      "options": [
        "O(log n)",
        "O(n^2)",
        "O(n)",
        "O(1)"
      ]
    },
    {
      "id": "j264",
      "type": "choice",
      "q": "需要保持插入顺序的 Map，常用哪个实现？",
      "options": [
        "TreeMap",
        "Hashtable",
        "HashMap",
        "LinkedHashMap"
      ]
    },
    {
      "id": "j265",
      "type": "choice",
      "q": "TreeMap 相比 HashMap 的主要优势是？",
      "options": [
        "允许重复 key",
        "一定更快",
        "不需要 key",
        "支持有序范围查询"
      ]
    },
    {
      "id": "j266",
      "type": "choice",
      "q": "Optional.orElse 的作用是？",
      "options": [
        "为空时返回给定默认值",
        "转换为数组",
        "删除值",
        "为空时抛异常"
      ]
    },
    {
      "id": "j267",
      "type": "choice",
      "q": "Optional.orElseGet 与 orElse 的关键区别是？",
      "options": [
        "默认值由 Supplier 延迟计算",
        "返回 Optional",
        "会抛异常",
        "只能用于字符串"
      ]
    },
    {
      "id": "j268",
      "type": "choice",
      "q": "Optional.map 在值存在时会？",
      "options": [
        "对值应用函数并包装结果",
        "抛异常",
        "返回 null",
        "删除值"
      ]
    },
    {
      "id": "j269",
      "type": "choice",
      "q": "直接对空 Optional 调用 get() 会？",
      "options": [
        "返回 0",
        "返回 null",
        "抛出 NoSuchElementException",
        "自动创建值"
      ]
    },
    {
      "id": "j270",
      "type": "choice",
      "q": "Optional.isPresent 用于？",
      "options": [
        "删除值",
        "排序",
        "获取值",
        "判断值是否存在"
      ]
    },
    {
      "id": "j271",
      "type": "choice",
      "q": "Stream 的 filter 属于哪类操作？",
      "options": [
        "中间操作",
        "终端操作",
        "编译操作",
        "构造操作"
      ]
    },
    {
      "id": "j272",
      "type": "choice",
      "q": "Stream 的 collect 属于哪类操作？",
      "options": [
        "中间操作",
        "惰性操作",
        "终端操作",
        "排序操作"
      ]
    },
    {
      "id": "j273",
      "type": "choice",
      "q": "Stream.map 的典型作用是？",
      "options": [
        "去重元素",
        "排序元素",
        "过滤元素",
        "把每个元素转换成另一个元素"
      ]
    },
    {
      "id": "j274",
      "type": "choice",
      "q": "Stream 流水线能否重复使用？",
      "options": [
        "只能用于字符串",
        "只能用于数组",
        "不能，通常只能消费一次",
        "可以无限次"
      ]
    },
    {
      "id": "j275",
      "type": "choice",
      "q": "以下哪个是 Stream 的终端操作？",
      "options": [
        "sorted",
        "forEach",
        "filter",
        "map"
      ]
    },
    {
      "id": "j276",
      "type": "choice",
      "q": "try-with-resources 要求资源实现哪个接口？",
      "options": [
        "Serializable",
        "Runnable",
        "Cloneable",
        "AutoCloseable"
      ]
    },
    {
      "id": "j277",
      "type": "choice",
      "q": "多个资源在 try-with-resources 中关闭顺序通常是？",
      "options": [
        "随机",
        "与声明顺序相反",
        "与声明顺序相同",
        "只关闭第一个"
      ]
    },
    {
      "id": "j278",
      "type": "choice",
      "q": "try-with-resources 相比 finally 的主要优势是？",
      "options": [
        "自动关闭并保留异常抑制信息",
        "不需要异常处理",
        "可以关闭任意对象",
        "一定更快"
      ]
    },
    {
      "id": "j279",
      "type": "choice",
      "q": "如果 try 块和 close 都抛出异常，通常？",
      "options": [
        "两个异常都丢失",
        "只抛 close 异常",
        "close 异常被抑制并附加到主异常",
        "close 异常覆盖主异常"
      ]
    },
    {
      "id": "j280",
      "type": "choice",
      "q": "以下哪种资源适合放在 try-with-resources 中？",
      "options": [
        "文件输入流",
        "int 变量",
        "字符串常量",
        "数组长度"
      ]
    },
    {
      "id": "j281",
      "type": "choice",
      "q": "Java record 的字段默认具有什么特性？",
      "options": [
        "必须为 null",
        "final 且不可变引用",
        "可变且公开",
        "静态共享"
      ]
    },
    {
      "id": "j282",
      "type": "choice",
      "q": "record 自动生成哪些方法？",
      "options": [
        "map、filter、collect",
        "equals、hashCode、toString",
        "main、run、start",
        "read、write、close"
      ]
    },
    {
      "id": "j283",
      "type": "choice",
      "q": "record 的访问器方法通常叫什么？",
      "options": [
        "与组件同名",
        "readXxx",
        "fieldXxx",
        "getXxx"
      ]
    },
    {
      "id": "j284",
      "type": "choice",
      "q": "record 能否继承另一个类？",
      "options": [
        "必须继承 Object 以外的类",
        "可以继承任意类",
        "只能继承抽象类",
        "不能，record 是 final 的"
      ]
    },
    {
      "id": "j285",
      "type": "choice",
      "q": "record 适合用来表达？",
      "options": [
        "线程调度器",
        "不可变的数据载体",
        "需要频繁修改的实体",
        "数据库连接池"
      ]
    },
    {
      "id": "j286",
      "type": "choice",
      "q": "Java enum 的 values() 返回什么？",
      "options": [
        "第一个常量",
        "字符串数组",
        "全部枚举常量的数组",
        "Map"
      ]
    },
    {
      "id": "j287",
      "type": "choice",
      "q": "枚举常量的 ordinal() 从几开始？",
      "options": [
        "1",
        "随机",
        "-1",
        "0"
      ]
    },
    {
      "id": "j288",
      "type": "choice",
      "q": "Enum.valueOf 的作用是？",
      "options": [
        "按序号查找",
        "创建新常量",
        "按名称查找枚举常量",
        "删除常量"
      ]
    },
    {
      "id": "j289",
      "type": "choice",
      "q": "Java enum 能否定义字段和方法？",
      "options": [
        "只能定义构造器",
        "可以",
        "不可以",
        "只能定义常量"
      ]
    },
    {
      "id": "j290",
      "type": "choice",
      "q": "枚举常量在 JVM 中通常是？",
      "options": [
        "单例对象",
        "字符串",
        "每次新建对象",
        "整数"
      ]
    },
    {
      "id": "j291",
      "type": "choice",
      "q": "Comparator.compare(a,b) 返回负数通常表示？",
      "options": [
        "两者相等",
        "a 排在 b 后面",
        "排序失败",
        "a 排在 b 前面"
      ]
    },
    {
      "id": "j292",
      "type": "choice",
      "q": "Comparator.reversed() 的作用是？",
      "options": [
        "只比较字符串",
        "反转当前比较器的顺序",
        "删除元素",
        "随机排序"
      ]
    },
    {
      "id": "j293",
      "type": "choice",
      "q": "thenComparing 用于？",
      "options": [
        "在前一个比较结果相等时继续比较",
        "合并两个列表",
        "只比较第一个元素",
        "忽略前一个比较器"
      ]
    },
    {
      "id": "j294",
      "type": "choice",
      "q": "Comparator.naturalOrder 适合什么类型？",
      "options": [
        "只能字符串",
        "实现了 Comparable 的类型",
        "任意对象",
        "只能数字"
      ]
    },
    {
      "id": "j295",
      "type": "choice",
      "q": "List.sort(comparator) 会？",
      "options": [
        "按比较器原地排序列表",
        "创建新列表",
        "删除重复元素",
        "只返回副本"
      ]
    },
    {
      "id": "j296",
      "type": "choice",
      "q": "Java 的 var 可以用于哪种场景？",
      "options": [
        "字段类型",
        "局部变量类型推断",
        "方法返回类型",
        "包名"
      ]
    },
    {
      "id": "j297",
      "type": "choice",
      "q": "var x = null 在 Java 中会？",
      "options": [
        "推断为 Object",
        "运行时错误",
        "推断为 null",
        "编译错误，无法推断类型"
      ]
    },
    {
      "id": "j298",
      "type": "choice",
      "q": "switch 箭头语法的主要特点是？",
      "options": [
        "不能返回值",
        "必须写 break",
        "不会贯穿到下一个分支",
        "只能用于字符串"
      ]
    },
    {
      "id": "j299",
      "type": "choice",
      "q": "switch 表达式通常使用哪个关键字返回值？",
      "options": [
        "return",
        "yield",
        "throw",
        "break"
      ]
    },
    {
      "id": "j300",
      "type": "choice",
      "q": "var 声明的变量类型在什么时候确定？",
      "options": [
        "GC 时",
        "第一次赋值后运行时",
        "运行时",
        "编译期"
      ]
    },
    {
      "id": "j301",
      "type": "choice",
      "q": "try-with-resources 最适合处理哪类资源？",
      "options": [
        "字符串拼接结果",
        "基本类型变量",
        "需要自动关闭的资源",
        "只读的常量"
      ]
    },
    {
      "id": "j302",
      "type": "choice",
      "q": "finally 块在 try 中执行 return 之后还会执行吗？",
      "options": [
        "只有异常时执行",
        "只有正常结束时执行",
        "会执行",
        "不会执行"
      ]
    },
    {
      "id": "j303",
      "type": "choice",
      "q": "多个 catch 块的排列顺序通常应该？",
      "options": [
        "按字母顺序",
        "从具体异常到宽泛异常",
        "从宽泛到具体",
        "任意顺序都可以"
      ]
    },
    {
      "id": "j304",
      "type": "choice",
      "q": "checked exception 与 runtime exception 的关键区别是？",
      "options": [
        "是否有错误信息",
        "是否能被 catch",
        "是否继承 Exception",
        "编译器是否强制要求处理"
      ]
    },
    {
      "id": "j305",
      "type": "choice",
      "q": "throw 与 throws 的区别是？",
      "options": [
        "两者完全等价",
        "throw 只能抛 RuntimeException",
        "throw 抛出异常对象，throws 声明方法可能抛出的异常",
        "throws 用于捕获异常"
      ]
    },
    {
      "id": "j306",
      "type": "choice",
      "q": "Java 泛型在运行时通常会经历什么？",
      "options": [
        "自动装箱",
        "动态类型检查",
        "字节码重写为模板",
        "类型擦除"
      ]
    },
    {
      "id": "j307",
      "type": "choice",
      "q": "List<? extends Number> 更适合用来？",
      "options": [
        "把 List 转成数组",
        "删除所有元素",
        "读取 Number 及其子类型",
        "向列表写入任意 Number"
      ]
    },
    {
      "id": "j308",
      "type": "choice",
      "q": "List<? super Integer> 更适合用来？",
      "options": [
        "保证列表不可变",
        "读取任意 Number",
        "向列表写入 Integer",
        "替代 ArrayList"
      ]
    },
    {
      "id": "j309",
      "type": "choice",
      "q": "new ArrayList<>() 中尖括号的作用是？",
      "options": [
        "创建匿名类",
        "类型推断",
        "强制类型转换",
        "关闭泛型检查"
      ]
    },
    {
      "id": "j310",
      "type": "choice",
      "q": "泛型类型参数 T 不能直接是？",
      "options": [
        "数组类型",
        "类类型",
        "基本类型",
        "接口类型"
      ]
    },
    {
      "id": "j311",
      "type": "choice",
      "q": "接口中的 default 方法作用是？",
      "options": [
        "禁止子类重写",
        "为接口提供默认实现",
        "只能由 static 调用",
        "让方法变成抽象方法"
      ]
    },
    {
      "id": "j312",
      "type": "choice",
      "q": "抽象类和接口的一个关键区别是？",
      "options": [
        "接口不能有方法",
        "抽象类可以有实例字段和构造器",
        "抽象类不能被继承",
        "接口不能有常量"
      ]
    },
    {
      "id": "j313",
      "type": "choice",
      "q": "接口中的 static 方法？",
      "options": [
        "属于接口本身，不被实现类继承",
        "必须由子类重写",
        "不能有方法体",
        "会自动成为实例方法"
      ]
    },
    {
      "id": "j314",
      "type": "choice",
      "q": "final 方法的主要含义是？",
      "options": [
        "不能被调用",
        "必须是 static",
        "不能被子类重写",
        "只能返回 void"
      ]
    },
    {
      "id": "j315",
      "type": "choice",
      "q": "Java 多态调用最终依赖什么？",
      "options": [
        "运行时对象的实际类型",
        "变量声明类型",
        "编译文件路径",
        "方法参数名"
      ]
    },
    {
      "id": "j316",
      "type": "choice",
      "q": "HashMap 是否允许 null 键？",
      "options": [
        "只允许 null 值不允许 null 键",
        "完全不允许",
        "允许任意多个 null 键",
        "允许一个 null 键"
      ]
    },
    {
      "id": "j317",
      "type": "choice",
      "q": "TreeMap 的键通常需要满足什么？",
      "options": [
        "必须是非空字符串",
        "可比较或提供 Comparator",
        "必须实现 Serializable",
        "必须是基本类型"
      ]
    },
    {
      "id": "j318",
      "type": "choice",
      "q": "ArrayList 按下标随机访问的复杂度通常是？",
      "options": [
        "O(n log n)",
        "O(n)",
        "O(log n)",
        "O(1)"
      ]
    },
    {
      "id": "j319",
      "type": "choice",
      "q": "LinkedList 在中间插入元素通常比 ArrayList？",
      "options": [
        "更快",
        "不能插入",
        "更慢",
        "一样快"
      ]
    },
    {
      "id": "j320",
      "type": "choice",
      "q": "HashSet 判断元素重复主要依赖？",
      "options": [
        "length",
        "compareTo",
        "hashCode 与 equals",
        "toString"
      ]
    },
    {
      "id": "j321",
      "type": "choice",
      "q": "Thread.start() 与 run() 的关键区别是？",
      "options": [
        "run 一定启动新线程",
        "start 只能调用一次 run",
        "start 启动新线程，run 只是普通方法调用",
        "两者完全一样"
      ]
    },
    {
      "id": "j322",
      "type": "choice",
      "q": "synchronized 除了互斥还提供什么？",
      "options": [
        "异常吞掉",
        "自动扩容",
        "内存可见性",
        "线程优先级"
      ]
    },
    {
      "id": "j323",
      "type": "choice",
      "q": "volatile 能保证什么？",
      "options": [
        "自动加锁",
        "所有操作原子性",
        "可见性和禁止部分重排序，但不保证复合操作原子性",
        "线程安全"
      ]
    },
    {
      "id": "j324",
      "type": "choice",
      "q": "ExecutorService 的主要好处是？",
      "options": [
        "复用线程并管理任务生命周期",
        "消除所有锁",
        "让代码一定更快",
        "自动持久化任务"
      ]
    },
    {
      "id": "j325",
      "type": "choice",
      "q": "Java 中多个线程读写共享可变状态且缺少同步时，最可能发生？",
      "options": [
        "自动装箱",
        "垃圾回收暂停",
        "竞态条件",
        "类加载失败"
      ]
    },
    {
      "id": "j326",
      "type": "choice",
      "q": "LocalDate 表示什么？",
      "options": [
        "不带时区的日期",
        "带时区的时间",
        "时间戳",
        "时间间隔"
      ]
    },
    {
      "id": "j327",
      "type": "choice",
      "q": "Duration 通常表示？",
      "options": [
        "日期格式",
        "年月日间隔",
        "基于时间的时间量",
        "时区偏移"
      ]
    },
    {
      "id": "j328",
      "type": "choice",
      "q": "DateTimeFormatter 是否线程安全？",
      "options": [
        "否，必须每次新建",
        "是，可以复用",
        "只能用于解析",
        "只在单线程安全"
      ]
    },
    {
      "id": "j329",
      "type": "choice",
      "q": "Instant 表示什么？",
      "options": [
        "时间线上的一个瞬间",
        "年月日间隔",
        "本地日期",
        "时区规则"
      ]
    },
    {
      "id": "j330",
      "type": "choice",
      "q": "Period 通常表示？",
      "options": [
        "格式化模板",
        "时区偏移",
        "纳秒级时间量",
        "年月日形式的日期量"
      ]
    },
    {
      "id": "j331",
      "type": "choice",
      "q": "BufferedReader 相比 FileReader 的主要优势是？",
      "options": [
        "只能读二进制",
        "支持随机访问",
        "自动关闭文件",
        "带缓冲，读取文本更高效"
      ]
    },
    {
      "id": "j332",
      "type": "choice",
      "q": "InputStream 主要处理什么？",
      "options": [
        "字符",
        "对象",
        "字节",
        "文本行"
      ]
    },
    {
      "id": "j333",
      "type": "choice",
      "q": "Reader 主要处理什么？",
      "options": [
        "文件句柄",
        "字符",
        "字节",
        "网络端口"
      ]
    },
    {
      "id": "j334",
      "type": "choice",
      "q": "Files.readString 默认使用什么字符集？",
      "options": [
        "平台默认字符集",
        "ISO-8859-1",
        "UTF-16",
        "UTF-8"
      ]
    },
    {
      "id": "j335",
      "type": "choice",
      "q": "try-with-resources 中多个资源通常按什么顺序关闭？",
      "options": [
        "随机顺序",
        "与声明相同的顺序",
        "与声明相反的顺序",
        "只关闭第一个"
      ]
    },
    {
      "id": "j336",
      "type": "choice",
      "q": "String.matches 要求匹配整个字符串吗？",
      "options": [
        "不要求匹配",
        "只匹配第一个字符",
        "是，要求整串匹配",
        "只匹配开头"
      ]
    },
    {
      "id": "j337",
      "type": "choice",
      "q": "Matcher.find 与 matches 的区别是？",
      "options": [
        "matches 不返回布尔值",
        "find 只能匹配一次",
        "两者完全一样",
        "find 查找子串，matches 要求整串"
      ]
    },
    {
      "id": "j338",
      "type": "choice",
      "q": "String.replaceAll 的第一个参数是？",
      "options": [
        "替换结果",
        "字符数组",
        "普通字符串",
        "正则表达式"
      ]
    },
    {
      "id": "j339",
      "type": "choice",
      "q": "String.split 的参数是？",
      "options": [
        "字符编码",
        "替换模板",
        "正则表达式",
        "固定分隔符"
      ]
    },
    {
      "id": "j340",
      "type": "choice",
      "q": "Pattern.compile 的主要好处是？",
      "options": [
        "自动转义",
        "只能匹配一次",
        "预编译正则，便于复用",
        "让正则变成普通字符串"
      ]
    },
    {
      "id": "j341",
      "type": "choice",
      "q": "JVM 栈主要存储什么？",
      "options": [
        "局部变量和调用帧",
        "类字节码",
        "静态常量池",
        "所有对象实例"
      ]
    },
    {
      "id": "j342",
      "type": "choice",
      "q": "Java 堆主要存储什么？",
      "options": [
        "方法指令",
        "线程状态",
        "对象实例",
        "局部变量"
      ]
    },
    {
      "id": "j343",
      "type": "choice",
      "q": "GC 主要回收哪类对象？",
      "options": [
        "所有新建对象",
        "静态变量",
        "正在使用的对象",
        "不可达对象"
      ]
    },
    {
      "id": "j344",
      "type": "choice",
      "q": "OutOfMemoryError 可能来自？",
      "options": [
        "堆、元空间等内存区域不足",
        "只有栈溢出",
        "只有磁盘满",
        "只有网络超时"
      ]
    },
    {
      "id": "j345",
      "type": "choice",
      "q": "类加载器的主要职责是？",
      "options": [
        "编译 Java 源码",
        "加载类字节码并定义类",
        "分配线程",
        "执行垃圾回收"
      ]
    },
    {
      "id": "j346",
      "type": "choice",
      "q": "record 会自动生成哪些成员？",
      "options": [
        "无参构造器",
        "setter 和 getter",
        "构造器、访问器、equals/hashCode/toString",
        "main 方法"
      ]
    },
    {
      "id": "j347",
      "type": "choice",
      "q": "sealed 类的主要作用是？",
      "options": [
        "禁止序列化",
        "自动生成 getter",
        "让类变成接口",
        "限制允许的子类"
      ]
    },
    {
      "id": "j348",
      "type": "choice",
      "q": "instanceof 模式匹配的作用是？",
      "options": [
        "自动类型转换所有变量",
        "替代泛型",
        "判断类型并绑定变量",
        "创建新对象"
      ]
    },
    {
      "id": "j349",
      "type": "choice",
      "q": "Java 文本块主要用于？",
      "options": [
        "定义数组",
        "书写多行字符串",
        "创建线程",
        "声明泛型"
      ]
    },
    {
      "id": "j350",
      "type": "choice",
      "q": "var 的本质是？",
      "options": [
        "常量声明",
        "局部变量类型推断，不是动态类型",
        "全局变量",
        "动态类型"
      ]
    }
  ],
  "python": [
    {
      "id": "p1",
      "type": "choice",
      "q": "执行 x = [1, 2].append(3) 后，x 的值是：",
      "options": [
        "[1, 2, 3]",
        "None",
        "3",
        "报错"
      ]
    },
    {
      "id": "p2",
      "type": "fill",
      "q": "Python 中定义函数使用的关键字是 ____。"
    },
    {
      "id": "p3",
      "type": "choice",
      "q": "list(range(1, 5)) 的结果是：",
      "options": [
        "[1, 2, 3, 4, 5]",
        "[1, 2, 3, 4]",
        "[0, 1, 2, 3, 4]",
        "[2, 3, 4, 5]"
      ]
    },
    {
      "id": "p4",
      "type": "fill",
      "q": "获取列表或字符串长度使用的内置函数是 ____。"
    },
    {
      "id": "p5",
      "type": "choice",
      "q": "d = {}; print(d.get(\"x\")) 的输出是：",
      "options": [
        "0",
        "None",
        "KeyError",
        "空字符串"
      ]
    },
    {
      "id": "p6",
      "type": "fill",
      "q": "Python 中 else if 的写法是 ____。"
    },
    {
      "id": "p7",
      "type": "choice",
      "q": "关于 is 和 ==，正确的是：",
      "options": [
        "两者完全一样",
        "is 比较值，== 比较身份",
        "is 比较身份，== 比较值",
        "is 只能比较数字"
      ]
    },
    {
      "id": "p8",
      "type": "fill",
      "q": "Python 中计算 2 的 10 次方使用的运算符是 ____。"
    },
    {
      "id": "p9",
      "type": "choice",
      "q": "[x * 2 for x in range(3)] 的结果是：",
      "options": [
        "[0, 2, 4]",
        "[2, 4, 6]",
        "[0, 1, 2]",
        "[1, 2, 3]"
      ]
    },
    {
      "id": "p10",
      "type": "fill",
      "q": "导入模块使用的关键字是 ____。"
    },
    {
      "id": "p11",
      "type": "choice",
      "q": "关于 tuple，正确的是：",
      "options": [
        "创建后可以修改",
        "是不可变序列",
        "只能存数字",
        "没有索引"
      ]
    },
    {
      "id": "p12",
      "type": "fill",
      "q": "Python 中表示“空值”的字面量是 ____。"
    },
    {
      "id": "p13",
      "type": "choice",
      "q": "\"  hi  \".strip() 的结果是：",
      "options": [
        "\"  hi  \"",
        "\"hi\"",
        "\" hi \"",
        "报错"
      ]
    },
    {
      "id": "p14",
      "type": "fill",
      "q": "f-string 中，把变量 x 插入字符串的写法是 f\"{____}\"。"
    },
    {
      "id": "p15",
      "type": "choice",
      "q": "tuple 的特点是：",
      "options": [
        "只能存数字",
        "不可变序列",
        "创建后可修改",
        "没有索引"
      ]
    },
    {
      "id": "p16",
      "type": "choice",
      "q": "set 的特点是：",
      "options": [
        "支持索引",
        "元素不重复",
        "只能存数字",
        "元素有序"
      ]
    },
    {
      "id": "p17",
      "type": "choice",
      "q": "\"abcdef\"[1:4] 的结果是：",
      "options": [
        "\"cde\"",
        "\"bcd\"",
        "\"abcd\"",
        "\"bcde\""
      ]
    },
    {
      "id": "p18",
      "type": "choice",
      "q": "\"abc\"[-1] 的结果是：",
      "options": [
        "\"c\"",
        "\"b\"",
        "\"a\"",
        "报错"
      ]
    },
    {
      "id": "p19",
      "type": "choice",
      "q": "7 // 2 的结果是：",
      "options": [
        "2",
        "3.5",
        "4",
        "3"
      ]
    },
    {
      "id": "p20",
      "type": "choice",
      "q": "7 % 3 的结果是：",
      "options": [
        "0",
        "1",
        "2",
        "3"
      ]
    },
    {
      "id": "p21",
      "type": "choice",
      "q": "2 ** 5 的结果是：",
      "options": [
        "25",
        "64",
        "32",
        "10"
      ]
    },
    {
      "id": "p22",
      "type": "choice",
      "q": "表达式 [] or 1 的值是：",
      "options": [
        "None",
        "[]",
        "True",
        "1"
      ]
    },
    {
      "id": "p23",
      "type": "choice",
      "q": "bool([]) 的结果是：",
      "options": [
        "True",
        "False",
        "None",
        "0"
      ]
    },
    {
      "id": "p24",
      "type": "choice",
      "q": "f\"{1 + 2}\" 的结果是：",
      "options": [
        "报错",
        "\"3\"",
        "\"1 + 2\"",
        "3"
      ]
    },
    {
      "id": "p25",
      "type": "choice",
      "q": "enumerate 遍历时返回：",
      "options": [
        "只有值",
        "只有索引",
        "字典",
        "索引和值"
      ]
    },
    {
      "id": "p26",
      "type": "choice",
      "q": "zip 的主要作用是：",
      "options": [
        "去重",
        "排序",
        "压缩字符串",
        "并行组合多个可迭代对象"
      ]
    },
    {
      "id": "p27",
      "type": "choice",
      "q": "sorted 的返回值是：",
      "options": [
        "迭代器",
        "原列表",
        "新列表",
        "None"
      ]
    },
    {
      "id": "p28",
      "type": "choice",
      "q": "list.sort() 的返回值是：",
      "options": [
        "新列表",
        "布尔值",
        "None",
        "原列表"
      ]
    },
    {
      "id": "p29",
      "type": "choice",
      "q": "可变默认参数的风险是：",
      "options": [
        "默认值在函数定义时创建并共享",
        "每次调用新建",
        "会自动复制",
        "不能使用"
      ]
    },
    {
      "id": "p30",
      "type": "fill",
      "q": "Python 中定义类使用的关键字是 ____。"
    },
    {
      "id": "p31",
      "type": "fill",
      "q": "从模块中导入成员使用的关键字是 ____。"
    },
    {
      "id": "p32",
      "type": "fill",
      "q": "Python 中表示空值的字面量是 ____。"
    },
    {
      "id": "p33",
      "type": "fill",
      "q": "Python 布尔真值写作 ____。"
    },
    {
      "id": "p34",
      "type": "fill",
      "q": "Python 布尔假值写作 ____。"
    },
    {
      "id": "p35",
      "type": "fill",
      "q": "Python 中 while 循环的关键字是 ____。"
    },
    {
      "id": "p36",
      "type": "fill",
      "q": "Python 中遍历序列使用的关键字是 ____。"
    },
    {
      "id": "p37",
      "type": "fill",
      "q": "判断元素是否在容器中使用关键字 ____。"
    },
    {
      "id": "p38",
      "type": "fill",
      "q": "逻辑非使用关键字 ____。"
    },
    {
      "id": "p39",
      "type": "fill",
      "q": "判断是否为同一对象使用关键字 ____。"
    },
    {
      "id": "p40",
      "type": "fill",
      "q": "定义匿名函数使用关键字 ____。"
    },
    {
      "id": "p41",
      "type": "fill",
      "q": "生成器函数中返回值使用关键字 ____。"
    },
    {
      "id": "p42",
      "type": "fill",
      "q": "上下文管理器语法使用关键字 ____。"
    },
    {
      "id": "p43",
      "type": "fill",
      "q": "捕获异常使用关键字 ____。"
    },
    {
      "id": "p44",
      "type": "fill",
      "q": "主动抛出异常使用关键字 ____。"
    },
    {
      "id": "p45",
      "type": "fill",
      "q": "断言使用关键字 ____。"
    },
    {
      "id": "p46",
      "type": "fill",
      "q": "在函数内声明全局变量使用关键字 ____。"
    },
    {
      "id": "p47",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nprint(2 + 6)"
    },
    {
      "id": "p48",
      "type": "choice",
      "q": "执行以下代码，输出是：\nprint(5 + 7)",
      "options": [
        "57",
        "12",
        "13",
        "11"
      ]
    },
    {
      "id": "p49",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nprint(8 + 8)"
    },
    {
      "id": "p50",
      "type": "choice",
      "q": "执行以下代码，输出是：\nprint(9 + 11)",
      "options": [
        "19",
        "911",
        "20",
        "21"
      ]
    },
    {
      "id": "p51",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nprint(3 + 10)"
    },
    {
      "id": "p52",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nprint(3 * 8)"
    },
    {
      "id": "p53",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nprint(9 * 10)"
    },
    {
      "id": "p54",
      "type": "choice",
      "q": "执行以下代码，输出是：\nprint(11 * 12)",
      "options": [
        "132",
        "131",
        "23",
        "133"
      ]
    },
    {
      "id": "p55",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nprint(4 * 12)"
    },
    {
      "id": "p56",
      "type": "choice",
      "q": "执行以下代码，输出是：\nprint(7 * 13)",
      "options": [
        "90",
        "20",
        "92",
        "91"
      ]
    },
    {
      "id": "p57",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nprint(4 // 10)"
    },
    {
      "id": "p58",
      "type": "choice",
      "q": "执行以下代码，输出是：\nprint(7 // 11)",
      "options": [
        "0",
        "-1",
        "0.6363636363636364",
        "1"
      ]
    },
    {
      "id": "p59",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nprint(10 // 12)"
    },
    {
      "id": "p60",
      "type": "choice",
      "q": "执行以下代码，输出是：\nprint(2 // 13)",
      "options": [
        "0.15384615384615385",
        "0",
        "1",
        "-1"
      ]
    },
    {
      "id": "p61",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nprint(5 // 14)"
    },
    {
      "id": "p62",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nprint(5 % 12)"
    },
    {
      "id": "p63",
      "type": "choice",
      "q": "执行以下代码，输出是：\nprint(8 % 13)",
      "options": [
        "7",
        "13",
        "8",
        "9"
      ]
    },
    {
      "id": "p64",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nprint(11 % 14)"
    },
    {
      "id": "p65",
      "type": "choice",
      "q": "执行以下代码，输出是：\nprint(3 % 15)",
      "options": [
        "2",
        "15",
        "4",
        "3"
      ]
    },
    {
      "id": "p66",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nprint(6 % 16)"
    },
    {
      "id": "p67",
      "type": "choice",
      "q": "执行以下代码，输出是：\nprint(len(\"xxxxxxxxx\"))",
      "options": [
        "0",
        "10",
        "8",
        "9"
      ]
    },
    {
      "id": "p68",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nprint(len(\"xxxxxxxxxxxx\"))"
    },
    {
      "id": "p69",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nprint(len(\"xxxxxxx\"))"
    },
    {
      "id": "p70",
      "type": "choice",
      "q": "执行以下代码，输出是：\nprint(len(\"xxxxxxxxxx\"))",
      "options": [
        "0",
        "10",
        "9",
        "11"
      ]
    },
    {
      "id": "p71",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nprint(len(\"xx\"))"
    },
    {
      "id": "p72",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nprint(\"A\" + str(7) + str(16))"
    },
    {
      "id": "p73",
      "type": "choice",
      "q": "执行以下代码，输出是：\nprint(\"A\" + str(10) + str(17))",
      "options": [
        "1017",
        "A27",
        "A1017",
        "27"
      ]
    },
    {
      "id": "p74",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nprint(\"A\" + str(2) + str(18))"
    },
    {
      "id": "p75",
      "type": "choice",
      "q": "执行以下代码，输出是：\nprint(\"A\" + str(5) + str(19))",
      "options": [
        "24",
        "A519",
        "519",
        "A24"
      ]
    },
    {
      "id": "p76",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nprint(\"A\" + str(8) + str(20))"
    },
    {
      "id": "p77",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nprint(8 ** 2)"
    },
    {
      "id": "p78",
      "type": "choice",
      "q": "执行以下代码，输出是：\nprint(11 ** 2)",
      "options": [
        "22",
        "121",
        "120",
        "122"
      ]
    },
    {
      "id": "p79",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nprint(3 ** 2)"
    },
    {
      "id": "p80",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nprint(9 ** 2)"
    },
    {
      "id": "p81",
      "type": "choice",
      "q": "执行以下代码，输出是：\nprint(12 ** 2)",
      "options": [
        "24",
        "144",
        "145",
        "143"
      ]
    },
    {
      "id": "p82",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nprint(max(9, 20))"
    },
    {
      "id": "p83",
      "type": "choice",
      "q": "执行以下代码，输出是：\nprint(max(12, 21))",
      "options": [
        "12",
        "21",
        "22",
        "0"
      ]
    },
    {
      "id": "p84",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nprint(max(4, 22))"
    },
    {
      "id": "p85",
      "type": "choice",
      "q": "执行以下代码，输出是：\nprint(max(7, 23))",
      "options": [
        "24",
        "23",
        "0",
        "7"
      ]
    },
    {
      "id": "p86",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nprint(max(10, 24))"
    },
    {
      "id": "p87",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nprint(min(10, 22))"
    },
    {
      "id": "p88",
      "type": "choice",
      "q": "执行以下代码，输出是：\nprint(min(2, 23))",
      "options": [
        "23",
        "1",
        "2",
        "0"
      ]
    },
    {
      "id": "p89",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nprint(min(5, 24))"
    },
    {
      "id": "p90",
      "type": "choice",
      "q": "执行以下代码，输出是：\nprint(min(8, 25))",
      "options": [
        "0",
        "7",
        "25",
        "8"
      ]
    },
    {
      "id": "p91",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nprint(min(11, 26))"
    },
    {
      "id": "p92",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nprint(11 > 24)"
    },
    {
      "id": "p93",
      "type": "choice",
      "q": "执行以下代码，输出是：\nprint(3 > 25)",
      "options": [
        "False",
        "0",
        "1",
        "True"
      ]
    },
    {
      "id": "p94",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nprint(6 > 26)"
    },
    {
      "id": "p95",
      "type": "choice",
      "q": "执行以下代码，输出是：\nprint(9 > 27)",
      "options": [
        "False",
        "0",
        "1",
        "True"
      ]
    },
    {
      "id": "p96",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nprint(12 > 28)"
    },
    {
      "id": "p97",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nprint((12 + 26) * 2)"
    },
    {
      "id": "p98",
      "type": "choice",
      "q": "执行以下代码，输出是：\nprint((4 + 27) * 2)",
      "options": [
        "62",
        "63",
        "备选3",
        "31"
      ]
    },
    {
      "id": "p99",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nprint((7 + 28) * 2)"
    },
    {
      "id": "p100",
      "type": "choice",
      "q": "执行以下代码，输出是：\nprint((10 + 29) * 2)",
      "options": [
        "备选3",
        "39",
        "79",
        "78"
      ]
    },
    {
      "id": "p101",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nprint((2 + 30) * 2)"
    },
    {
      "id": "p102",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nprint(abs(2 - 28))"
    },
    {
      "id": "p103",
      "type": "choice",
      "q": "执行以下代码，输出是：\nprint(abs(5 - 29))",
      "options": [
        "备选3",
        "25",
        "24",
        "-24"
      ]
    },
    {
      "id": "p104",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nprint(abs(8 - 30))"
    },
    {
      "id": "p105",
      "type": "choice",
      "q": "执行以下代码，输出是：\nprint(abs(11 - 31))",
      "options": [
        "21",
        "20",
        "-20",
        "备选3"
      ]
    },
    {
      "id": "p106",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nprint(abs(3 - 32))"
    },
    {
      "id": "p107",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nprint(3 - 30)"
    },
    {
      "id": "p108",
      "type": "choice",
      "q": "执行以下代码，输出是：\nprint(6 - 31)",
      "options": [
        "-25",
        "25",
        "37",
        "-24"
      ]
    },
    {
      "id": "p109",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nprint(9 - 32)"
    },
    {
      "id": "p110",
      "type": "choice",
      "q": "执行以下代码，输出是：\nprint(12 - 33)",
      "options": [
        "21",
        "45",
        "-21",
        "-20"
      ]
    },
    {
      "id": "p111",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nprint(4 - 34)"
    },
    {
      "id": "p112",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nprint(4 + 32 * 2)"
    },
    {
      "id": "p113",
      "type": "choice",
      "q": "执行以下代码，输出是：\nprint(7 + 33 * 2)",
      "options": [
        "80",
        "40",
        "73",
        "74"
      ]
    },
    {
      "id": "p114",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nprint(10 + 34 * 2)"
    },
    {
      "id": "p115",
      "type": "choice",
      "q": "执行以下代码，输出是：\nprint(2 + 35 * 2)",
      "options": [
        "37",
        "73",
        "74",
        "72"
      ]
    },
    {
      "id": "p116",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nprint(5 + 36 * 2)"
    },
    {
      "id": "p117",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nprint(5 * 2 + 34)"
    },
    {
      "id": "p118",
      "type": "choice",
      "q": "执行以下代码，输出是：\nprint(8 * 2 + 35)",
      "options": [
        "52",
        "51",
        "-19",
        "78"
      ]
    },
    {
      "id": "p119",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nprint(11 * 2 + 36)"
    },
    {
      "id": "p120",
      "type": "choice",
      "q": "执行以下代码，输出是：\nprint(3 * 2 + 37)",
      "options": [
        "77",
        "-31",
        "44",
        "43"
      ]
    },
    {
      "id": "p121",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nprint(6 * 2 + 38)"
    },
    {
      "id": "p122",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nprint((6 + 36) // 2)"
    },
    {
      "id": "p123",
      "type": "choice",
      "q": "执行以下代码，输出是：\nprint((9 + 37) // 2)",
      "options": [
        "22",
        "23",
        "23.0",
        "24"
      ]
    },
    {
      "id": "p124",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nprint((12 + 38) // 2)"
    },
    {
      "id": "p125",
      "type": "choice",
      "q": "执行以下代码，输出是：\nprint((4 + 39) // 2)",
      "options": [
        "21.5",
        "21",
        "22",
        "20"
      ]
    },
    {
      "id": "p126",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nprint((7 + 40) // 2)"
    },
    {
      "id": "p127",
      "type": "choice",
      "q": "执行以下代码，输出是：\nprint(list(range(10, 39)))",
      "options": [
        "[10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38]",
        "[11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38]",
        "[10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39]",
        "备选3"
      ]
    },
    {
      "id": "p128",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nprint(list(range(2, 40)))"
    },
    {
      "id": "p129",
      "type": "choice",
      "q": "执行以下代码，输出是：\nprint(list(range(5, 41)))",
      "options": [
        "[5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40]",
        "[5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41]",
        "备选3",
        "[6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40]"
      ]
    },
    {
      "id": "p130",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nprint(list(range(8, 42)))"
    },
    {
      "id": "p131",
      "type": "choice",
      "q": "执行以下代码，输出是：\nprint(list(range(11, 43)))",
      "options": [
        "[12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42]",
        "备选3",
        "[11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42]",
        "[11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43]"
      ]
    },
    {
      "id": "p132",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nprint(len([8, 40, 8]))"
    },
    {
      "id": "p133",
      "type": "choice",
      "q": "执行以下代码，输出是：\nprint(len([11, 41, 11]))",
      "options": [
        "0",
        "3",
        "2",
        "4"
      ]
    },
    {
      "id": "p134",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nprint(len([3, 42, 3]))"
    },
    {
      "id": "p135",
      "type": "choice",
      "q": "执行以下代码，输出是：\nprint(len([6, 43, 6]))",
      "options": [
        "3",
        "2",
        "4",
        "0"
      ]
    },
    {
      "id": "p136",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nprint(len([9, 44, 9]))"
    },
    {
      "id": "p137",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nprint(9 if 9 > 42 else 42)"
    },
    {
      "id": "p138",
      "type": "choice",
      "q": "执行以下代码，输出是：\nprint(12 if 12 > 43 else 43)",
      "options": [
        "43",
        "12",
        "44",
        "0"
      ]
    },
    {
      "id": "p139",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nprint(4 if 4 > 44 else 44)"
    },
    {
      "id": "p140",
      "type": "choice",
      "q": "执行以下代码，输出是：\nprint(7 if 7 > 45 else 45)",
      "options": [
        "45",
        "0",
        "7",
        "46"
      ]
    },
    {
      "id": "p141",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nprint(10 if 10 > 46 else 46)"
    },
    {
      "id": "p142",
      "type": "choice",
      "q": "执行以下代码，输出是：\nprint(6 + 11)",
      "options": [
        "611",
        "18",
        "16",
        "17"
      ]
    },
    {
      "id": "p143",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nprint(9 + 12)"
    },
    {
      "id": "p144",
      "type": "choice",
      "q": "执行以下代码，输出是：\nprint(12 + 13)",
      "options": [
        "26",
        "25",
        "24",
        "1213"
      ]
    },
    {
      "id": "p145",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nprint(4 + 14)"
    },
    {
      "id": "p146",
      "type": "choice",
      "q": "执行以下代码，输出是：\nprint(7 + 15)",
      "options": [
        "22",
        "715",
        "23",
        "21"
      ]
    },
    {
      "id": "p147",
      "type": "choice",
      "q": "表达式 2 + 3 * 4 的结果是？",
      "options": [
        "24",
        "20",
        "9",
        "14"
      ]
    },
    {
      "id": "p148",
      "type": "choice",
      "q": "表达式 (2 + 3) * 4 的结果是？",
      "options": [
        "20",
        "9",
        "24",
        "14"
      ]
    },
    {
      "id": "p149",
      "type": "choice",
      "q": "逻辑表达式 true || false && false 的结果是？",
      "options": [
        "false",
        "编译错误",
        "true && false",
        "true"
      ]
    },
    {
      "id": "p150",
      "type": "choice",
      "q": "表达式 10 - 2 * 3 的结果是？",
      "options": [
        "24",
        "8",
        "4",
        "18"
      ]
    },
    {
      "id": "p151",
      "type": "choice",
      "q": "表达式 1 + 2 == 3 在多数语言中先算什么？",
      "options": [
        "== 先于 +",
        "2 == 3",
        "1 + 2",
        "1 + 2 == 3"
      ]
    },
    {
      "id": "p152",
      "type": "choice",
      "q": "把字符串 \"12\" 转成整数，最稳妥的做法是？",
      "options": [
        "直接参与加法",
        "用 toString",
        "显式调用语言提供的解析函数",
        "用 == 比较"
      ]
    },
    {
      "id": "p153",
      "type": "choice",
      "q": "布尔值 true 在很多语言中参与整数运算时通常等于？",
      "options": [
        "0",
        "1",
        "-1",
        "true"
      ]
    },
    {
      "id": "p154",
      "type": "choice",
      "q": "小数 3.9 转成整数时，多数语言的强制转换会？",
      "options": [
        "报错",
        "四舍五入",
        "向上取整",
        "丢弃小数部分"
      ]
    },
    {
      "id": "p155",
      "type": "choice",
      "q": "字符串 \"3.14\" 能直接参与数学运算吗？",
      "options": [
        "需要先解析为数值",
        "只能用于比较",
        "会自动变成 3",
        "可以直接相乘"
      ]
    },
    {
      "id": "p156",
      "type": "choice",
      "q": "哪种转换可能丢失精度？",
      "options": [
        "整数转字符串",
        "布尔转字符串",
        "大整数转浮点数",
        "字符转整数"
      ]
    },
    {
      "id": "p157",
      "type": "choice",
      "q": "值类型变量赋值时通常发生什么？",
      "options": [
        "复制值本身",
        "复制引用",
        "共享同一块内存",
        "只复制类型"
      ]
    },
    {
      "id": "p158",
      "type": "choice",
      "q": "两个引用指向同一个对象时，修改对象内容会？",
      "options": [
        "两边都能观察到变化",
        "编译错误",
        "对象被复制",
        "只有一边变化"
      ]
    },
    {
      "id": "p159",
      "type": "choice",
      "q": "要避免修改原数组，通常应该？",
      "options": [
        "创建副本再修改",
        "使用常量",
        "把数组设为 null",
        "直接修改原数组"
      ]
    },
    {
      "id": "p160",
      "type": "choice",
      "q": "字符串在很多语言中是值语义还是引用语义？",
      "options": [
        "一定是值类型",
        "一定是可变引用",
        "没有区别",
        "通常表现为不可变值语义"
      ]
    },
    {
      "id": "p161",
      "type": "choice",
      "q": "函数接收对象参数后修改其字段，调用方通常会？",
      "options": [
        "得到一份自动副本",
        "看不到任何修改",
        "看到同一对象的修改",
        "编译失败"
      ]
    },
    {
      "id": "p162",
      "type": "choice",
      "q": "块级作用域变量在块结束后通常？",
      "options": [
        "不可再访问",
        "仍然可访问",
        "自动变为常量",
        "自动变成全局"
      ]
    },
    {
      "id": "p163",
      "type": "choice",
      "q": "在函数内部声明的局部变量，函数返回后通常？",
      "options": [
        "随栈帧销毁而失效",
        "自动变成全局",
        "永久保留",
        "变成常量"
      ]
    },
    {
      "id": "p164",
      "type": "choice",
      "q": "全局变量被函数直接读取，通常说明？",
      "options": [
        "函数依赖外部状态",
        "变量是常量",
        "没有副作用",
        "函数是纯函数"
      ]
    },
    {
      "id": "p165",
      "type": "choice",
      "q": "同名变量在内层作用域声明后，外层变量通常？",
      "options": [
        "被删除",
        "变成全局",
        "被内层变量遮蔽",
        "自动同步"
      ]
    },
    {
      "id": "p166",
      "type": "choice",
      "q": "闭包能够访问什么变量？",
      "options": [
        "定义它的外层函数作用域",
        "只有参数",
        "只有常量",
        "只有全局变量"
      ]
    },
    {
      "id": "p167",
      "type": "choice",
      "q": "多数语言中，函数参数默认按什么方式传递？",
      "options": [
        "永远复制整个对象",
        "按值或按引用语义由语言规定",
        "只能传常量",
        "永远按引用"
      ]
    },
    {
      "id": "p168",
      "type": "choice",
      "q": "把数组传给函数后，函数内修改元素，调用方通常？",
      "options": [
        "数组被复制两次",
        "报错",
        "可能看到修改",
        "永远看不到"
      ]
    },
    {
      "id": "p169",
      "type": "choice",
      "q": "纯函数最重要的特征是？",
      "options": [
        "一定返回值",
        "一定没有参数",
        "一定使用全局变量",
        "相同输入得到相同输出且无副作用"
      ]
    },
    {
      "id": "p170",
      "type": "choice",
      "q": "可变默认参数在 Python 中容易造成什么问题？",
      "options": [
        "参数不能省略",
        "函数无法返回",
        "自动深拷贝",
        "多次调用共享同一对象"
      ]
    },
    {
      "id": "p171",
      "type": "choice",
      "q": "函数返回多个值时，很多语言实际返回什么？",
      "options": [
        "一个元组或对象",
        "字符串",
        "多个独立变量",
        "全局变量"
      ]
    },
    {
      "id": "p172",
      "type": "choice",
      "q": "字符串不可变意味着？",
      "options": [
        "不能拼接",
        "不能比较",
        "不能打印",
        "不能原地修改字符"
      ]
    },
    {
      "id": "p173",
      "type": "choice",
      "q": "频繁拼接大量字符串时，通常更推荐？",
      "options": [
        "用布尔值",
        "每次用 + 拼接",
        "使用可变缓冲区/构建器",
        "用数组下标"
      ]
    },
    {
      "id": "p174",
      "type": "choice",
      "q": "字符串比较内容是否相同，通常应使用？",
      "options": [
        "内容比较方法或值比较",
        "长度比较",
        "对象引用比较",
        "首字符比较"
      ]
    },
    {
      "id": "p175",
      "type": "choice",
      "q": "字符串切片通常会？",
      "options": [
        "修改原字符串",
        "删除原字符串",
        "返回字符数组",
        "返回新字符串"
      ]
    },
    {
      "id": "p176",
      "type": "choice",
      "q": "字符串编码问题通常出现在？",
      "options": [
        "数组排序时",
        "循环时",
        "文本与字节互相转换时",
        "整数加法时"
      ]
    },
    {
      "id": "p177",
      "type": "choice",
      "q": "数组和链表相比，随机访问通常？",
      "options": [
        "都不能访问",
        "一样快",
        "链表更快",
        "数组更快"
      ]
    },
    {
      "id": "p178",
      "type": "choice",
      "q": "链表在中间插入元素通常比数组？",
      "options": [
        "更贵",
        "不能插入",
        "更便宜",
        "一样"
      ]
    },
    {
      "id": "p179",
      "type": "choice",
      "q": "动态数组扩容时通常发生什么？",
      "options": [
        "自动变成链表",
        "删除旧元素",
        "申请更大空间并复制元素",
        "原地无限增长"
      ]
    },
    {
      "id": "p180",
      "type": "choice",
      "q": "删除数组中间元素通常需要？",
      "options": [
        "移动后续元素",
        "只改首元素",
        "重新编译",
        "只改长度"
      ]
    },
    {
      "id": "p181",
      "type": "choice",
      "q": "遍历数组时修改长度可能导致？",
      "options": [
        "编译错误",
        "自动扩容",
        "越界或跳过元素",
        "自动排序"
      ]
    },
    {
      "id": "p182",
      "type": "choice",
      "q": "栈的特点是？",
      "options": [
        "后进先出",
        "随机访问",
        "先进先出",
        "双端插入"
      ]
    },
    {
      "id": "p183",
      "type": "choice",
      "q": "队列的特点是？",
      "options": [
        "先进先出",
        "只能删除末尾",
        "随机访问",
        "后进先出"
      ]
    },
    {
      "id": "p184",
      "type": "choice",
      "q": "函数调用栈通常用来保存？",
      "options": [
        "所有对象",
        "全局变量",
        "文件内容",
        "返回地址和局部状态"
      ]
    },
    {
      "id": "p185",
      "type": "choice",
      "q": "用两个栈可以实现？",
      "options": [
        "队列",
        "哈希表",
        "二叉树",
        "图"
      ]
    },
    {
      "id": "p186",
      "type": "choice",
      "q": "广度优先搜索通常使用？",
      "options": [
        "哈希表",
        "堆",
        "队列",
        "栈"
      ]
    },
    {
      "id": "p187",
      "type": "choice",
      "q": "哈希表平均查找时间通常是？",
      "options": [
        "O(1)",
        "O(n log n)",
        "O(n)",
        "O(log n)"
      ]
    },
    {
      "id": "p188",
      "type": "choice",
      "q": "哈希冲突是指？",
      "options": [
        "表为空",
        "值太大",
        "键不存在",
        "不同键映射到同一位置"
      ]
    },
    {
      "id": "p189",
      "type": "choice",
      "q": "哈希表的键通常要求？",
      "options": [
        "必须是字符串",
        "可哈希且相等性稳定",
        "必须唯一",
        "必须是整数"
      ]
    },
    {
      "id": "p190",
      "type": "choice",
      "q": "负载因子过高时通常？",
      "options": [
        "自动排序",
        "扩容并重新分布",
        "停止插入",
        "删除所有键"
      ]
    },
    {
      "id": "p191",
      "type": "choice",
      "q": "哈希表遍历顺序通常？",
      "options": [
        "一定降序",
        "不保证顺序",
        "一定插入序",
        "一定升序"
      ]
    },
    {
      "id": "p192",
      "type": "choice",
      "q": "集合最核心的特性是？",
      "options": [
        "元素不重复",
        "只能存整数",
        "元素可重复",
        "元素有序"
      ]
    },
    {
      "id": "p193",
      "type": "choice",
      "q": "判断元素是否在集合中，平均复杂度通常是？",
      "options": [
        "O(1)",
        "O(log n)",
        "O(n)",
        "O(n log n)"
      ]
    },
    {
      "id": "p194",
      "type": "choice",
      "q": "列表去重且不要求顺序，通常可以用？",
      "options": [
        "队列",
        "栈",
        "集合",
        "字符串"
      ]
    },
    {
      "id": "p195",
      "type": "choice",
      "q": "两个集合求交集，结果是？",
      "options": [
        "所有元素拼接",
        "同时存在于两集合的元素",
        "只在一个集合的元素",
        "空集"
      ]
    },
    {
      "id": "p196",
      "type": "choice",
      "q": "集合中的元素通常要求？",
      "options": [
        "可排序",
        "可哈希",
        "可打印",
        "必须是数字"
      ]
    },
    {
      "id": "p197",
      "type": "choice",
      "q": "稳定排序是指？",
      "options": [
        "排序一定最快",
        "不改变原数组",
        "相等元素相对顺序不变",
        "只能排整数"
      ]
    },
    {
      "id": "p198",
      "type": "choice",
      "q": "比较排序的平均下界通常是？",
      "options": [
        "O(1)",
        "O(n^2)",
        "O(n log n)",
        "O(n)"
      ]
    },
    {
      "id": "p199",
      "type": "choice",
      "q": "已经基本有序的数组，哪种排序通常较快？",
      "options": [
        "插入排序",
        "冒泡排序的最坏情况",
        "计数排序",
        "选择排序"
      ]
    },
    {
      "id": "p200",
      "type": "choice",
      "q": "快速排序最坏时间复杂度是？",
      "options": [
        "O(n^2)",
        "O(log n)",
        "O(n)",
        "O(n log n)"
      ]
    },
    {
      "id": "p201",
      "type": "choice",
      "q": "归并排序通常需要什么额外空间？",
      "options": [
        "O(1)",
        "O(n^2)",
        "O(log n)",
        "O(n)"
      ]
    },
    {
      "id": "p202",
      "type": "choice",
      "q": "二分查找要求数据？",
      "options": [
        "无序且链表",
        "有序且支持随机访问",
        "必须是字符串",
        "必须是哈希表"
      ]
    },
    {
      "id": "p203",
      "type": "choice",
      "q": "二分查找的时间复杂度是？",
      "options": [
        "O(1)",
        "O(n)",
        "O(log n)",
        "O(n log n)"
      ]
    },
    {
      "id": "p204",
      "type": "choice",
      "q": "二分查找中 mid 计算防止溢出的写法常见为？",
      "options": [
        "low + (high-low)/2",
        "high/2",
        "low*high",
        "(low+high)/2 一定安全"
      ]
    },
    {
      "id": "p205",
      "type": "choice",
      "q": "查找第一个大于等于目标的位置，通常用？",
      "options": [
        "哈希查找",
        "下界二分",
        "线性扫描",
        "随机查找"
      ]
    },
    {
      "id": "p206",
      "type": "choice",
      "q": "二分查找失败时，循环通常如何结束？",
      "options": [
        "low == high",
        "mid == 0",
        "数组为空",
        "low > high"
      ]
    },
    {
      "id": "p207",
      "type": "choice",
      "q": "递归函数必须有什么？",
      "options": [
        "终止条件",
        "全局变量",
        "循环",
        "数组"
      ]
    },
    {
      "id": "p208",
      "type": "choice",
      "q": "递归深度过大通常导致？",
      "options": [
        "哈希冲突",
        "磁盘满",
        "栈溢出",
        "排序失败"
      ]
    },
    {
      "id": "p209",
      "type": "choice",
      "q": "尾递归优化的目的是？",
      "options": [
        "自动排序",
        "增加内存",
        "复用栈帧",
        "改变返回值"
      ]
    },
    {
      "id": "p210",
      "type": "choice",
      "q": "用递归求阶乘，递归关系通常是？",
      "options": [
        "n! = n + (n-1)!",
        "n! = 1",
        "n! = n * (n-1)!",
        "n! = n!"
      ]
    },
    {
      "id": "p211",
      "type": "choice",
      "q": "递归和迭代相比，通常？",
      "options": [
        "两者完全等价",
        "递归代码更简洁但栈开销更大",
        "递归一定更快",
        "迭代一定更慢"
      ]
    },
    {
      "id": "p212",
      "type": "choice",
      "q": "时间复杂度描述的是？",
      "options": [
        "内存地址",
        "编译时间",
        "代码行数",
        "输入规模增长时操作数的增长趋势"
      ]
    },
    {
      "id": "p213",
      "type": "choice",
      "q": "O(1) 表示？",
      "options": [
        "常数时间",
        "线性时间",
        "平方时间",
        "对数时间"
      ]
    },
    {
      "id": "p214",
      "type": "choice",
      "q": "O(n^2) 通常出现在？",
      "options": [
        "单次赋值",
        "双重循环",
        "哈希查找",
        "二分查找"
      ]
    },
    {
      "id": "p215",
      "type": "choice",
      "q": "O(log n) 常见于？",
      "options": [
        "双重循环",
        "遍历整个数组",
        "每次把问题规模减半",
        "排序全部元素"
      ]
    },
    {
      "id": "p216",
      "type": "choice",
      "q": "空间复杂度关注？",
      "options": [
        "代码长度",
        "额外使用的内存随规模的增长",
        "变量名长度",
        "运行时间"
      ]
    },
    {
      "id": "p217",
      "type": "choice",
      "q": "try/catch 的主要作用是？",
      "options": [
        "捕获并处理异常",
        "替代循环",
        "自动修改变量",
        "提高运行速度"
      ]
    },
    {
      "id": "p218",
      "type": "choice",
      "q": "finally 块通常？",
      "options": [
        "无论是否异常都会执行",
        "只在成功时执行",
        "从不执行",
        "只在失败时执行"
      ]
    },
    {
      "id": "p219",
      "type": "choice",
      "q": "抛出异常后，当前函数通常？",
      "options": [
        "自动重试",
        "立即中断并向上传播",
        "继续执行下一行",
        "返回值 0"
      ]
    },
    {
      "id": "p220",
      "type": "choice",
      "q": "捕获异常时应该？",
      "options": [
        "捕获后不记录",
        "永远不捕获",
        "只捕获能处理的具体类型",
        "捕获所有异常并忽略"
      ]
    },
    {
      "id": "p221",
      "type": "choice",
      "q": "资源清理更适合放在？",
      "options": [
        "全局变量",
        "注释里",
        "循环外",
        "finally 或 try-with-resources"
      ]
    },
    {
      "id": "p222",
      "type": "choice",
      "q": "封装的主要目的是？",
      "options": [
        "让代码更长",
        "禁止测试",
        "隐藏实现细节并暴露稳定接口",
        "取消继承"
      ]
    },
    {
      "id": "p223",
      "type": "choice",
      "q": "继承的主要风险是？",
      "options": [
        "不能创建对象",
        "不能调用方法",
        "不能复用代码",
        "子类与父类强耦合"
      ]
    },
    {
      "id": "p224",
      "type": "choice",
      "q": "接口通常描述？",
      "options": [
        "内存地址",
        "具体字段布局",
        "编译命令",
        "行为契约"
      ]
    },
    {
      "id": "p225",
      "type": "choice",
      "q": "多态允许？",
      "options": [
        "所有对象相同",
        "取消类型",
        "只能一个类",
        "同一接口在不同对象上有不同实现"
      ]
    },
    {
      "id": "p226",
      "type": "choice",
      "q": "抽象类的特点是？",
      "options": [
        "不能有任何方法",
        "不能被子类继承",
        "可以有抽象方法，也可以有实现",
        "必须全是抽象方法"
      ]
    },
    {
      "id": "p227",
      "type": "choice",
      "q": "private 访问控制通常表示？",
      "options": [
        "仅子类可访问",
        "仅类内部可访问",
        "任何地方可访问",
        "仅同包可访问"
      ]
    },
    {
      "id": "p228",
      "type": "choice",
      "q": "public 通常表示？",
      "options": [
        "仅包内",
        "仅类内部",
        "仅子类",
        "对外公开"
      ]
    },
    {
      "id": "p229",
      "type": "choice",
      "q": "protected 通常允许？",
      "options": [
        "仅类内部",
        "子类和同包/类内访问",
        "仅全局",
        "任何地方"
      ]
    },
    {
      "id": "p230",
      "type": "choice",
      "q": "把字段设为 private 并提供 getter/setter 的好处是？",
      "options": [
        "一定更快",
        "禁止序列化",
        "减少代码行数",
        "可以控制读写和校验"
      ]
    },
    {
      "id": "p231",
      "type": "choice",
      "q": "包级/模块级可见性通常用于？",
      "options": [
        "同模块协作",
        "禁止测试",
        "全局广播",
        "跨公网访问"
      ]
    },
    {
      "id": "p232",
      "type": "choice",
      "q": "不可变对象为什么通常更安全？",
      "options": [
        "状态不会被并发修改",
        "自动加锁",
        "一定更快",
        "不需要内存"
      ]
    },
    {
      "id": "p233",
      "type": "choice",
      "q": "竞态条件通常发生在？",
      "options": [
        "只读常量",
        "多个线程同时读写共享状态",
        "单线程循环",
        "编译阶段"
      ]
    },
    {
      "id": "p234",
      "type": "choice",
      "q": "锁的主要代价是？",
      "options": [
        "增加内存地址",
        "自动排序",
        "可能阻塞和降低并发",
        "改变类型"
      ]
    },
    {
      "id": "p235",
      "type": "choice",
      "q": "死锁通常需要？",
      "options": [
        "多个锁与不一致的获取顺序",
        "无共享状态",
        "一个线程",
        "只读数据"
      ]
    },
    {
      "id": "p236",
      "type": "choice",
      "q": "原子操作的意义是？",
      "options": [
        "只能用于整数",
        "不可被中断的读改写",
        "自动扩容",
        "一定比锁慢"
      ]
    },
    {
      "id": "p237",
      "type": "choice",
      "q": "异步操作的主要目的是？",
      "options": [
        "减少代码行数",
        "避免阻塞等待 I/O",
        "提高单次 CPU 运算速度",
        "自动并行所有代码"
      ]
    },
    {
      "id": "p238",
      "type": "choice",
      "q": "Promise/Future 通常表示？",
      "options": [
        "未来才会完成的结果",
        "一个锁",
        "已经完成的值",
        "一个线程"
      ]
    },
    {
      "id": "p239",
      "type": "choice",
      "q": "async/await 的本质通常是？",
      "options": [
        "新线程",
        "新进程",
        "语法糖，基于 Promise/协程",
        "数据库"
      ]
    },
    {
      "id": "p240",
      "type": "choice",
      "q": "事件循环主要负责？",
      "options": [
        "调度回调/任务队列",
        "管理磁盘",
        "编译代码",
        "分配内存"
      ]
    },
    {
      "id": "p241",
      "type": "choice",
      "q": "并发不等于并行，因为？",
      "options": [
        "并发是任务交替推进，并行是同时执行",
        "并行一定更慢",
        "两者相同",
        "并发一定更快"
      ]
    },
    {
      "id": "p242",
      "type": "choice",
      "q": "单元测试主要验证？",
      "options": [
        "整个系统性能",
        "最小可测试单元的行为",
        "部署脚本",
        "用户界面颜色"
      ]
    },
    {
      "id": "p243",
      "type": "choice",
      "q": "断言的作用是？",
      "options": [
        "编译代码",
        "启动服务",
        "检查实际结果是否符合预期",
        "打印日志"
      ]
    },
    {
      "id": "p244",
      "type": "choice",
      "q": "回归测试的目的是？",
      "options": [
        "防止旧功能被新改动破坏",
        "提高编译速度",
        "减少代码行数",
        "替代文档"
      ]
    },
    {
      "id": "p245",
      "type": "choice",
      "q": "测试覆盖率衡量？",
      "options": [
        "内存占用",
        "被测试执行的代码比例",
        "运行速度",
        "代码质量全部"
      ]
    },
    {
      "id": "p246",
      "type": "choice",
      "q": "可重复测试要求？",
      "options": [
        "环境、数据、步骤可控",
        "依赖生产数据",
        "每次随机失败",
        "依赖人工点击"
      ]
    },
    {
      "id": "p247",
      "type": "choice",
      "q": "算法复杂度比常数优化更重要的是？",
      "options": [
        "使用更短的类型名",
        "改变变量名",
        "减少一行代码",
        "选择正确的增长阶"
      ]
    },
    {
      "id": "p248",
      "type": "choice",
      "q": "缓存通常用于？",
      "options": [
        "自动修复 bug",
        "减少重复计算或访问",
        "替代算法",
        "增加内存占用作为目的"
      ]
    },
    {
      "id": "p249",
      "type": "choice",
      "q": "过早优化通常的问题？",
      "options": [
        "一定提升性能",
        "增加复杂度但收益不明确",
        "没有影响",
        "一定降低性能"
      ]
    },
    {
      "id": "p250",
      "type": "choice",
      "q": "性能分析（profiling）用于？",
      "options": [
        "替代测试",
        "定位真正的热点",
        "自动生成代码",
        "猜测性能"
      ]
    },
    {
      "id": "p251",
      "type": "choice",
      "q": "Python 的 @dataclass 主要自动生成什么？",
      "options": [
        "线程池",
        "网络请求",
        "数据库连接",
        "__init__、__repr__ 和 __eq__"
      ]
    },
    {
      "id": "p252",
      "type": "choice",
      "q": "dataclass 中可变默认值应使用？",
      "options": [
        "写 tuple()",
        "写 None",
        "直接写 []",
        "field(default_factory=list)"
      ]
    },
    {
      "id": "p253",
      "type": "choice",
      "q": "@dataclass(frozen=True) 的主要效果是？",
      "options": [
        "自动排序",
        "禁止修改字段",
        "自动加锁",
        "自动序列化"
      ]
    },
    {
      "id": "p254",
      "type": "choice",
      "q": "@dataclass(order=True) 会生成？",
      "options": [
        "比较方法",
        "异步方法",
        "上下文管理器",
        "装饰器"
      ]
    },
    {
      "id": "p255",
      "type": "choice",
      "q": "dataclass 字段的类型注解主要作用是？",
      "options": [
        "提供结构和类型提示",
        "强制运行时检查",
        "自动建表",
        "自动加密"
      ]
    },
    {
      "id": "p256",
      "type": "choice",
      "q": "Python 生成器函数使用哪个关键字逐步产出值？",
      "options": [
        "yield",
        "raise",
        "return",
        "await"
      ]
    },
    {
      "id": "p257",
      "type": "choice",
      "q": "生成器表达式与列表推导式相比通常？",
      "options": [
        "只能用于数字",
        "不能迭代",
        "一定更快",
        "更省内存"
      ]
    },
    {
      "id": "p258",
      "type": "choice",
      "q": "对生成器调用 next 耗尽后会抛出？",
      "options": [
        "KeyError",
        "RuntimeError",
        "IndexError",
        "StopIteration"
      ]
    },
    {
      "id": "p259",
      "type": "choice",
      "q": "生成器通常可以迭代几次？",
      "options": [
        "两次",
        "无限次",
        "一次",
        "只能索引访问"
      ]
    },
    {
      "id": "p260",
      "type": "choice",
      "q": "生成器表达式通常写成？",
      "options": [
        "(x for x in nums)",
        "[x for x in nums]",
        "{x for x in nums}",
        "dict(x)"
      ]
    },
    {
      "id": "p261",
      "type": "choice",
      "q": "Python 装饰器的本质是？",
      "options": [
        "编译代码",
        "创建数据库",
        "启动线程",
        "接收函数并返回新函数"
      ]
    },
    {
      "id": "p262",
      "type": "choice",
      "q": "@decorator 等价于什么？",
      "options": [
        "func = decorator()",
        "decorator(func) 后丢弃",
        "func = func(decorator)",
        "func = decorator(func)"
      ]
    },
    {
      "id": "p263",
      "type": "choice",
      "q": "functools.wraps 的主要作用是？",
      "options": [
        "保留被装饰函数的元数据",
        "提高运行速度",
        "删除参数",
        "自动加锁"
      ]
    },
    {
      "id": "p264",
      "type": "choice",
      "q": "装饰器代码通常在什么时候执行？",
      "options": [
        "GC 时",
        "函数每次调用时",
        "函数定义时",
        "程序退出时"
      ]
    },
    {
      "id": "p265",
      "type": "choice",
      "q": "多个装饰器叠加时通常？",
      "options": [
        "从内到外装饰，从外到内调用",
        "只执行第一个",
        "随机顺序",
        "从外到内装饰"
      ]
    },
    {
      "id": "p266",
      "type": "choice",
      "q": "with 语句依赖对象实现哪两个方法？",
      "options": [
        "__iter__ 和 __next__",
        "__enter__ 和 __exit__",
        "__init__ 和 __del__",
        "__get__ 和 __set__"
      ]
    },
    {
      "id": "p267",
      "type": "choice",
      "q": "with 块中发生异常时，__exit__ 通常会？",
      "options": [
        "不会执行",
        "删除异常",
        "自动重启程序",
        "收到异常信息并决定是否抑制"
      ]
    },
    {
      "id": "p268",
      "type": "choice",
      "q": "contextlib.contextmanager 装饰器用于？",
      "options": [
        "生成 SQL",
        "把生成器函数转成上下文管理器",
        "创建线程",
        "编译正则"
      ]
    },
    {
      "id": "p269",
      "type": "choice",
      "q": "with open(...) as f 中 f 来自？",
      "options": [
        "__exit__ 的返回值",
        "__enter__ 的返回值",
        "文件名",
        "模块全局变量"
      ]
    },
    {
      "id": "p270",
      "type": "choice",
      "q": "上下文管理器最适合管理？",
      "options": [
        "需要成对打开/关闭的资源",
        "纯数学计算",
        "字符串常量",
        "布尔判断"
      ]
    },
    {
      "id": "p271",
      "type": "choice",
      "q": "s[::-1] 的结果是？",
      "options": [
        "反转序列",
        "删除末尾",
        "复制首元素",
        "排序"
      ]
    },
    {
      "id": "p272",
      "type": "choice",
      "q": "s[1:4] 包含哪些下标？",
      "options": [
        "1、2、3、4",
        "0、1、2、3",
        "1、2、3",
        "2、3、4"
      ]
    },
    {
      "id": "p273",
      "type": "choice",
      "q": "s[::2] 表示？",
      "options": [
        "取前两个",
        "取后两个",
        "反转",
        "每隔一个取一个"
      ]
    },
    {
      "id": "p274",
      "type": "choice",
      "q": "负索引 s[-1] 表示？",
      "options": [
        "空值",
        "第一个元素",
        "越界错误",
        "最后一个元素"
      ]
    },
    {
      "id": "p275",
      "type": "choice",
      "q": "列表切片赋值 list[1:3] = [...] 会？",
      "options": [
        "只能删除",
        "替换对应区间的元素",
        "创建新列表并丢弃",
        "报错"
      ]
    },
    {
      "id": "p276",
      "type": "choice",
      "q": "字典推导式的基本形式是？",
      "options": [
        "dict{k: v}",
        "(k: v for ...)",
        "[k: v for ...]",
        "{k: v for ...}"
      ]
    },
    {
      "id": "p277",
      "type": "choice",
      "q": "字典推导中重复 key 通常？",
      "options": [
        "自动合并列表",
        "保留第一个",
        "报错",
        "后出现的值覆盖前一个"
      ]
    },
    {
      "id": "p278",
      "type": "choice",
      "q": "字典推导可以带 if 过滤吗？",
      "options": [
        "可以",
        "不可以",
        "只能用于列表",
        "只能用于集合"
      ]
    },
    {
      "id": "p279",
      "type": "choice",
      "q": "Python 3.7+ 普通 dict 通常保持？",
      "options": [
        "字母顺序",
        "哈希顺序",
        "插入顺序",
        "随机顺序"
      ]
    },
    {
      "id": "p280",
      "type": "choice",
      "q": "合并两个字典常用的语法是？",
      "options": [
        "merge(a,b)",
        "{**a, **b}",
        "a + b",
        "a || b"
      ]
    },
    {
      "id": "p281",
      "type": "choice",
      "q": "raise NewError from old 的作用是？",
      "options": [
        "删除异常",
        "忽略旧异常",
        "设置异常因果链",
        "自动重试"
      ]
    },
    {
      "id": "p282",
      "type": "choice",
      "q": "异常对象的 __cause__ 表示？",
      "options": [
        "堆栈行号",
        "显式指定的原因异常",
        "异常类型",
        "异常消息"
      ]
    },
    {
      "id": "p283",
      "type": "choice",
      "q": "裸 raise 的作用是？",
      "options": [
        "抛出空异常",
        "创建新异常",
        "重新抛出当前异常",
        "忽略异常"
      ]
    },
    {
      "id": "p284",
      "type": "choice",
      "q": "Python 的 finally 子句通常？",
      "options": [
        "只在失败时执行",
        "无论是否异常都会执行",
        "只在成功时执行",
        "从不执行"
      ]
    },
    {
      "id": "p285",
      "type": "choice",
      "q": "捕获异常时只写 except: 的主要问题是？",
      "options": [
        "会吞掉包括 KeyboardInterrupt 在内的异常",
        "不能编译",
        "只能捕获字符串",
        "会自动重试"
      ]
    },
    {
      "id": "p286",
      "type": "choice",
      "q": "Python 中 list[int] 这种写法表示？",
      "options": [
        "创建整数列表",
        "运行时强制转换",
        "类型提示",
        "删除元素"
      ]
    },
    {
      "id": "p287",
      "type": "choice",
      "q": "Optional[int] 等价于？",
      "options": [
        "只能是 int",
        "int | None",
        "int 或 str",
        "只能是 None"
      ]
    },
    {
      "id": "p288",
      "type": "choice",
      "q": "类型注解在运行时通常会？",
      "options": [
        "自动序列化",
        "不被强制检查",
        "抛出 TypeError",
        "自动转换类型"
      ]
    },
    {
      "id": "p289",
      "type": "choice",
      "q": "from __future__ import annotations 的作用是？",
      "options": [
        "启用异步",
        "自动加锁",
        "延迟注解求值",
        "关闭类型系统"
      ]
    },
    {
      "id": "p290",
      "type": "choice",
      "q": "Protocol 主要用于表达？",
      "options": [
        "结构化子类型",
        "数据库事务",
        "线程锁",
        "文件编码"
      ]
    },
    {
      "id": "p291",
      "type": "choice",
      "q": "functools.lru_cache 的主要作用是？",
      "options": [
        "排序列表",
        "缓存函数结果",
        "加密参数",
        "创建线程"
      ]
    },
    {
      "id": "p292",
      "type": "choice",
      "q": "lru_cache 对参数通常有什么要求？",
      "options": [
        "必须可迭代",
        "必须可哈希",
        "必须是字符串",
        "必须是整数"
      ]
    },
    {
      "id": "p293",
      "type": "choice",
      "q": "lru_cache(maxsize=None) 表示？",
      "options": [
        "只缓存一次",
        "缓存不设上限",
        "缓存 None",
        "禁用缓存"
      ]
    },
    {
      "id": "p294",
      "type": "choice",
      "q": "cache_info() 可以查看？",
      "options": [
        "异常堆栈",
        "命中率和缓存大小",
        "文件路径",
        "线程数"
      ]
    },
    {
      "id": "p295",
      "type": "choice",
      "q": "传入可变列表给 lru_cache 通常会？",
      "options": [
        "自动复制列表",
        "正常缓存",
        "报不可哈希错误",
        "自动转字符串"
      ]
    },
    {
      "id": "p296",
      "type": "choice",
      "q": "async def 定义的函数调用后返回？",
      "options": [
        "普通值",
        "协程对象",
        "线程",
        "进程"
      ]
    },
    {
      "id": "p297",
      "type": "choice",
      "q": "await 的主要作用是？",
      "options": [
        "创建新线程",
        "等待异步结果并让出控制权",
        "阻塞整个进程",
        "删除协程"
      ]
    },
    {
      "id": "p298",
      "type": "choice",
      "q": "asyncio.gather 用于？",
      "options": [
        "创建线程池",
        "并发运行多个 awaitable",
        "关闭事件循环",
        "串行执行"
      ]
    },
    {
      "id": "p299",
      "type": "choice",
      "q": "asyncio.create_task 的作用是？",
      "options": [
        "创建子进程",
        "打开文件",
        "把协程排入事件循环",
        "立即阻塞等待"
      ]
    },
    {
      "id": "p300",
      "type": "choice",
      "q": "在 async 函数中直接调用 time.sleep 通常会？",
      "options": [
        "创建新线程",
        "报语法错误",
        "自动异步",
        "阻塞事件循环"
      ]
    },
    {
      "id": "p301",
      "type": "choice",
      "q": "__str__ 与 __repr__ 的主要区别是？",
      "options": [
        "__str__ 面向用户，__repr__ 面向调试和重建",
        "__str__ 必须返回 bytes",
        "__repr__ 只能返回数字",
        "两者完全一样"
      ]
    },
    {
      "id": "p302",
      "type": "choice",
      "q": "定义了 __eq__ 后通常还应该定义什么？",
      "options": [
        "__hash__",
        "__len__",
        "__iter__",
        "__call__"
      ]
    },
    {
      "id": "p303",
      "type": "choice",
      "q": "__len__ 让对象支持什么？",
      "options": [
        "len()",
        "下标访问",
        "for 循环",
        "属性访问"
      ]
    },
    {
      "id": "p304",
      "type": "choice",
      "q": "__iter__ 方法应该返回什么？",
      "options": [
        "布尔值",
        "迭代器",
        "列表",
        "整数"
      ]
    },
    {
      "id": "p305",
      "type": "choice",
      "q": "__getitem__ 让对象支持什么？",
      "options": [
        "加法",
        "上下文管理",
        "函数调用",
        "下标访问"
      ]
    },
    {
      "id": "p306",
      "type": "choice",
      "q": "生成器函数必须包含哪个关键字？",
      "options": [
        "async",
        "return",
        "lambda",
        "yield"
      ]
    },
    {
      "id": "p307",
      "type": "choice",
      "q": "迭代器协议需要实现哪两个方法？",
      "options": [
        "__len__ 和 __getitem__",
        "__iter__ 和 __next__",
        "__str__ 和 __repr__",
        "__enter__ 和 __exit__"
      ]
    },
    {
      "id": "p308",
      "type": "choice",
      "q": "next() 在迭代器耗尽后会？",
      "options": [
        "抛出 StopIteration",
        "返回 0",
        "返回 None",
        "自动重置"
      ]
    },
    {
      "id": "p309",
      "type": "choice",
      "q": "生成器表达式使用什么括号？",
      "options": [
        "尖括号",
        "方括号",
        "圆括号",
        "花括号"
      ]
    },
    {
      "id": "p310",
      "type": "choice",
      "q": "yield from 的作用是？",
      "options": [
        "关闭生成器",
        "把迭代委托给子迭代器",
        "创建线程",
        "复制生成器"
      ]
    },
    {
      "id": "p311",
      "type": "choice",
      "q": "collections.Counter 主要用于？",
      "options": [
        "排序",
        "加锁",
        "计数",
        "缓存"
      ]
    },
    {
      "id": "p312",
      "type": "choice",
      "q": "defaultdict 的特点是？",
      "options": [
        "只允许字符串键",
        "自动排序",
        "访问缺失键时自动创建默认值",
        "禁止缺失键"
      ]
    },
    {
      "id": "p313",
      "type": "choice",
      "q": "deque 在两端插入删除的复杂度通常是？",
      "options": [
        "O(log n)",
        "O(1)",
        "O(n log n)",
        "O(n)"
      ]
    },
    {
      "id": "p314",
      "type": "choice",
      "q": "namedtuple 是什么？",
      "options": [
        "装饰器",
        "带字段名的元组子类",
        "抽象基类",
        "可变字典"
      ]
    },
    {
      "id": "p315",
      "type": "choice",
      "q": "OrderedDict 相比普通 dict 现在的主要价值是？",
      "options": [
        "自动去重",
        "提供 move_to_end 等额外有序操作",
        "普通 dict 不保序",
        "只能存数字"
      ]
    },
    {
      "id": "p316",
      "type": "choice",
      "q": "re.search 与 re.match 的区别是？",
      "options": [
        "search 只匹配一次",
        "search 扫描任意位置，match 从开头匹配",
        "match 扫描任意位置",
        "两者完全一样"
      ]
    },
    {
      "id": "p317",
      "type": "choice",
      "q": "re.findall 返回什么？",
      "options": [
        "布尔值",
        "第一个匹配对象",
        "替换后的字符串",
        "所有匹配组成的列表"
      ]
    },
    {
      "id": "p318",
      "type": "choice",
      "q": "re.sub 用于？",
      "options": [
        "转义字符",
        "替换匹配内容",
        "分割字符串",
        "编译正则"
      ]
    },
    {
      "id": "p319",
      "type": "choice",
      "q": "正则捕获组使用什么符号？",
      "options": [
        "圆括号",
        "花括号",
        "尖括号",
        "方括号"
      ]
    },
    {
      "id": "p320",
      "type": "choice",
      "q": "预编译正则通常使用？",
      "options": [
        "re.escape",
        "re.fullmatch",
        "re.search",
        "re.compile"
      ]
    },
    {
      "id": "p321",
      "type": "choice",
      "q": "Path.mkdir(parents=True) 的作用是？",
      "options": [
        "删除目录",
        "只创建文件",
        "创建多级父目录",
        "列出目录"
      ]
    },
    {
      "id": "p322",
      "type": "choice",
      "q": "Path.glob 返回什么？",
      "options": [
        "文件对象",
        "布尔值",
        "字符串列表",
        "生成器"
      ]
    },
    {
      "id": "p323",
      "type": "choice",
      "q": "Path.exists() 用于？",
      "options": [
        "创建目录",
        "删除文件",
        "检查路径是否存在",
        "读取文件"
      ]
    },
    {
      "id": "p324",
      "type": "choice",
      "q": "Path / 'x' 这种运算用于？",
      "options": [
        "除法计算",
        "比较大小",
        "正则匹配",
        "拼接路径"
      ]
    },
    {
      "id": "p325",
      "type": "choice",
      "q": "Path.resolve() 的作用是？",
      "options": [
        "创建临时文件",
        "只返回文件名",
        "得到绝对路径并解析符号链接",
        "删除路径"
      ]
    },
    {
      "id": "p326",
      "type": "choice",
      "q": "json.dumps 默认 ensure_ascii 的值是？",
      "options": [
        "False，保留原字符",
        "None",
        "取决于平台",
        "True，非 ASCII 字符会被转义"
      ]
    },
    {
      "id": "p327",
      "type": "choice",
      "q": "json.loads 的输入通常是？",
      "options": [
        "文件对象",
        "JSON 字符串",
        "字典",
        "字节流"
      ]
    },
    {
      "id": "p328",
      "type": "choice",
      "q": "json.dump 与 json.dumps 的区别是？",
      "options": [
        "dump 写入文件对象，dumps 返回字符串",
        "dumps 只能读文件",
        "两者完全一样",
        "dump 只能写列表"
      ]
    },
    {
      "id": "p329",
      "type": "choice",
      "q": "标准 JSON 不支持以下哪项？",
      "options": [
        "注释",
        "布尔值",
        "数字",
        "字符串"
      ]
    },
    {
      "id": "p330",
      "type": "choice",
      "q": "Python 3.7+ 解析 JSON 对象时键顺序通常？",
      "options": [
        "自动按字母排序",
        "保持输入中的插入顺序",
        "随机打乱",
        "只保留第一个键"
      ]
    },
    {
      "id": "p331",
      "type": "choice",
      "q": "datetime.now() 返回什么？",
      "options": [
        "UTC 当前时间",
        "时间戳",
        "时间差",
        "本地当前日期时间"
      ]
    },
    {
      "id": "p332",
      "type": "choice",
      "q": "strftime 用于？",
      "options": [
        "格式化日期时间",
        "解析字符串",
        "计算时间差",
        "设置时区"
      ]
    },
    {
      "id": "p333",
      "type": "choice",
      "q": "timedelta 用于表示？",
      "options": [
        "日期格式",
        "时间戳",
        "时区",
        "时间差"
      ]
    },
    {
      "id": "p334",
      "type": "choice",
      "q": "timezone.utc 表示？",
      "options": [
        "本地时区",
        "UTC 时区",
        "随机时区",
        "夏令时"
      ]
    },
    {
      "id": "p335",
      "type": "choice",
      "q": "date 与 datetime 的主要区别是？",
      "options": [
        "date 只有日期，datetime 含时间",
        "两者完全一样",
        "date 含时区",
        "datetime 只有日期"
      ]
    },
    {
      "id": "p336",
      "type": "choice",
      "q": "assertEqual 用于检查？",
      "options": [
        "文件存在",
        "异常抛出",
        "类型相同",
        "两个值相等"
      ]
    },
    {
      "id": "p337",
      "type": "choice",
      "q": "pytest.raises 用于？",
      "options": [
        "断言代码抛出指定异常",
        "生成报告",
        "跳过测试",
        "参数化"
      ]
    },
    {
      "id": "p338",
      "type": "choice",
      "q": "fixture 的主要作用是？",
      "options": [
        "生成随机数",
        "替代断言",
        "编译代码",
        "准备和清理测试环境"
      ]
    },
    {
      "id": "p339",
      "type": "choice",
      "q": "parametrize 用于？",
      "options": [
        "模拟网络",
        "跳过所有用例",
        "只运行一次",
        "用多组数据运行同一测试"
      ]
    },
    {
      "id": "p340",
      "type": "choice",
      "q": "pytest 默认发现哪种文件名？",
      "options": [
        "*.test.py",
        "check_*.py",
        "any.py",
        "test_*.py"
      ]
    },
    {
      "id": "p341",
      "type": "choice",
      "q": "虚拟环境 venv 的主要作用是？",
      "options": [
        "替代包管理器",
        "隔离项目依赖",
        "自动写代码",
        "提高解释器速度"
      ]
    },
    {
      "id": "p342",
      "type": "choice",
      "q": "requirements.txt 通常记录？",
      "options": [
        "源代码",
        "测试结果",
        "依赖包及版本",
        "数据库表"
      ]
    },
    {
      "id": "p343",
      "type": "choice",
      "q": "pip install -e . 的作用是？",
      "options": [
        "卸载项目",
        "以可编辑模式安装当前项目",
        "创建虚拟环境",
        "只下载不安装"
      ]
    },
    {
      "id": "p344",
      "type": "choice",
      "q": "if __name__ == '__main__': 的作用是？",
      "options": [
        "仅在直接运行脚本时执行代码",
        "导入时也执行",
        "捕获异常",
        "定义全局变量"
      ]
    },
    {
      "id": "p345",
      "type": "choice",
      "q": "pyproject.toml 常用于？",
      "options": [
        "声明构建系统和项目元数据",
        "替代 Python 源码",
        "管理数据库",
        "存储运行日志"
      ]
    },
    {
      "id": "p346",
      "type": "choice",
      "q": "async def 定义的是什么？",
      "options": [
        "线程",
        "协程函数",
        "生成器表达式",
        "普通函数"
      ]
    },
    {
      "id": "p347",
      "type": "choice",
      "q": "await 只能用于什么之前？",
      "options": [
        "所有函数",
        "普通整数",
        "任意字符串",
        "可等待对象"
      ]
    },
    {
      "id": "p348",
      "type": "choice",
      "q": "在 Python 中，asyncio.gather 的主要用途是？",
      "options": [
        "关闭事件循环",
        "并发等待多个可等待对象",
        "串行执行",
        "创建线程池"
      ]
    },
    {
      "id": "p349",
      "type": "choice",
      "q": "asyncio.run 用于？",
      "options": [
        "安装依赖",
        "启动事件循环并运行主协程",
        "停止所有任务",
        "创建子进程"
      ]
    },
    {
      "id": "p350",
      "type": "choice",
      "q": "asyncio.create_task 用于？",
      "options": [
        "创建进程",
        "创建线程",
        "把协程调度为任务",
        "创建数据库"
      ]
    }
  ],
  "cpp": [
    {
      "id": "c1",
      "type": "choice",
      "q": "C++ 中 cout << 1 / 2; 输出：",
      "options": [
        "0.5",
        "0",
        "1",
        "编译错误"
      ]
    },
    {
      "id": "c2",
      "type": "fill",
      "q": "使用 std::cout 需要包含的头文件是 ____。"
    },
    {
      "id": "c3",
      "type": "choice",
      "q": "向 vector 末尾添加元素使用：",
      "options": [
        "push_back()",
        "append()",
        "add()",
        "insert_end()"
      ]
    },
    {
      "id": "c4",
      "type": "fill",
      "q": "C++ 标准库的命名空间是 ____。"
    },
    {
      "id": "c5",
      "type": "choice",
      "q": "空指针字面量推荐使用：",
      "options": [
        "NULL",
        "nullptr",
        "0",
        "void"
      ]
    },
    {
      "id": "c6",
      "type": "fill",
      "q": "C++ 中输出换行并刷新缓冲区常用 ____（写一个即可）。"
    },
    {
      "id": "c7",
      "type": "choice",
      "q": "for (int i = 0; i < 3; i++) 循环体执行几次？",
      "options": [
        "2",
        "3",
        "4",
        "无限"
      ]
    },
    {
      "id": "c8",
      "type": "fill",
      "q": "声明只读变量的关键字是 ____。"
    },
    {
      "id": "c9",
      "type": "choice",
      "q": "关于引用和指针，正确的是：",
      "options": [
        "引用可以为空",
        "引用必须初始化",
        "指针必须初始化",
        "两者都不能修改所指对象"
      ]
    },
    {
      "id": "c10",
      "type": "fill",
      "q": "C++ 程序入口函数名是 ____。"
    },
    {
      "id": "c11",
      "type": "choice",
      "q": "std::string s = \"abc\"; s.size() 返回：",
      "options": [
        "2",
        "3",
        "4",
        "不确定"
      ]
    },
    {
      "id": "c12",
      "type": "fill",
      "q": "main 函数正常结束通常返回 ____。"
    },
    {
      "id": "c13",
      "type": "choice",
      "q": "int i = 0; int a = ++i; 此时 a 和 i 是：",
      "options": [
        "0 和 1",
        "1 和 1",
        "0 和 0",
        "1 和 0"
      ]
    },
    {
      "id": "c14",
      "type": "fill",
      "q": "使用 std::vector 需要包含的头文件是 ____。"
    },
    {
      "id": "c15",
      "type": "choice",
      "q": "前置 ++i 和 i++ 的区别是：",
      "options": [
        "完全一样",
        "前置先自增再取值，后置先取值再自增",
        "前置先取值",
        "后置先自增"
      ]
    },
    {
      "id": "c16",
      "type": "choice",
      "q": "关于引用，正确的是：",
      "options": [
        "引用可以为空",
        "引用是对象副本",
        "引用必须初始化且不能改绑",
        "引用可以改绑"
      ]
    },
    {
      "id": "c17",
      "type": "choice",
      "q": "vector 末尾添加元素使用：",
      "options": [
        "append()",
        "insert_end()",
        "push_back()",
        "add()"
      ]
    },
    {
      "id": "c18",
      "type": "choice",
      "q": "std::map 的 key 通常是：",
      "options": [
        "无序且可重复",
        "有序且唯一",
        "无序且唯一",
        "有序且可重复"
      ]
    },
    {
      "id": "c19",
      "type": "choice",
      "q": "std::unordered_map 的 key 通常是：",
      "options": [
        "有序且唯一",
        "有序且可重复",
        "无序且可重复",
        "无序且唯一"
      ]
    },
    {
      "id": "c20",
      "type": "choice",
      "q": "std::set 的特点是：",
      "options": [
        "有序且可重复",
        "有序且元素唯一",
        "无序且唯一",
        "无序且可重复"
      ]
    },
    {
      "id": "c21",
      "type": "choice",
      "q": "字符 'A' 的 ASCII 码是：",
      "options": [
        "65",
        "64",
        "97",
        "66"
      ]
    },
    {
      "id": "c22",
      "type": "choice",
      "q": "const 修饰变量表示：",
      "options": [
        "变量必须在堆上",
        "变量是静态的",
        "值不可通过该变量修改",
        "变量是引用"
      ]
    },
    {
      "id": "c23",
      "type": "choice",
      "q": "constexpr 强调：",
      "options": [
        "动态分配",
        "只读指针",
        "运行期常量",
        "编译期常量表达式"
      ]
    },
    {
      "id": "c24",
      "type": "choice",
      "q": "auto 的作用是：",
      "options": [
        "自动分配内存",
        "自动释放",
        "让编译器推导类型",
        "自动排序"
      ]
    },
    {
      "id": "c25",
      "type": "choice",
      "q": "范围 for 循环适合：",
      "options": [
        "只能倒序",
        "遍历容器元素",
        "只能遍历数组",
        "只能遍历字符串"
      ]
    },
    {
      "id": "c26",
      "type": "choice",
      "q": "虚函数的作用是：",
      "options": [
        "支持运行时多态",
        "强制内联",
        "编译期常量",
        "自动释放"
      ]
    },
    {
      "id": "c27",
      "type": "choice",
      "q": "override 的作用是：",
      "options": [
        "自动生成析构",
        "显式标记重写虚函数",
        "定义新虚函数",
        "禁止重写"
      ]
    },
    {
      "id": "c28",
      "type": "choice",
      "q": "RAII 的核心思想是：",
      "options": [
        "手动 new/delete",
        "禁止使用指针",
        "用对象生命周期管理资源",
        "只使用栈"
      ]
    },
    {
      "id": "c29",
      "type": "choice",
      "q": "unique_ptr 表示：",
      "options": [
        "共享所有权",
        "独占所有权",
        "裸指针",
        "弱引用"
      ]
    },
    {
      "id": "c30",
      "type": "choice",
      "q": "shared_ptr 表示：",
      "options": [
        "栈对象",
        "共享所有权",
        "弱引用",
        "独占所有权"
      ]
    },
    {
      "id": "c31",
      "type": "choice",
      "q": "std::move 通常把对象转为：",
      "options": [
        "右值引用",
        "裸指针",
        "左值引用",
        "常量"
      ]
    },
    {
      "id": "c32",
      "type": "fill",
      "q": "使用 std::string 需要包含的头文件是 ____。"
    },
    {
      "id": "c33",
      "type": "fill",
      "q": "输出到控制台使用 ____。"
    },
    {
      "id": "c34",
      "type": "fill",
      "q": "从控制台读取使用 ____。"
    },
    {
      "id": "c35",
      "type": "fill",
      "q": "输出换行并刷新缓冲区常用 ____。"
    },
    {
      "id": "c36",
      "type": "fill",
      "q": "空指针字面量推荐写作 ____。"
    },
    {
      "id": "c37",
      "type": "fill",
      "q": "声明编译期常量的关键字是 ____。"
    },
    {
      "id": "c38",
      "type": "fill",
      "q": "让编译器推导变量类型的关键字是 ____。"
    },
    {
      "id": "c39",
      "type": "fill",
      "q": "定义类的关键字是 ____。"
    },
    {
      "id": "c40",
      "type": "fill",
      "q": "定义结构体的关键字是 ____。"
    },
    {
      "id": "c41",
      "type": "fill",
      "q": "类中默认私有访问说明符是 ____。"
    },
    {
      "id": "c42",
      "type": "fill",
      "q": "结构体中默认公有访问说明符是 ____。"
    },
    {
      "id": "c43",
      "type": "fill",
      "q": "运行时多态使用关键字 ____ 修饰成员函数。"
    },
    {
      "id": "c44",
      "type": "fill",
      "q": "显式重写虚函数使用关键字 ____。"
    },
    {
      "id": "c45",
      "type": "fill",
      "q": "禁止派生类重写使用关键字 ____。"
    },
    {
      "id": "c46",
      "type": "fill",
      "q": "动态分配对象使用关键字 ____。"
    },
    {
      "id": "c47",
      "type": "fill",
      "q": "释放 new 分配的对象使用关键字 ____。"
    },
    {
      "id": "c48",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nint a=6, b=2;\ncout << a + b;"
    },
    {
      "id": "c49",
      "type": "choice",
      "q": "执行以下代码，输出是：\nint a=7, b=5;\ncout << a + b;",
      "options": [
        "11",
        "75",
        "12",
        "13"
      ]
    },
    {
      "id": "c50",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nint a=8, b=8;\ncout << a + b;"
    },
    {
      "id": "c51",
      "type": "choice",
      "q": "执行以下代码，输出是：\nint a=9, b=11;\ncout << a + b;",
      "options": [
        "20",
        "911",
        "19",
        "21"
      ]
    },
    {
      "id": "c52",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nint a=10, b=3;\ncout << a + b;"
    },
    {
      "id": "c53",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nint a=8, b=3;\ncout << a * b;"
    },
    {
      "id": "c54",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nint a=10, b=9;\ncout << a * b;"
    },
    {
      "id": "c55",
      "type": "choice",
      "q": "执行以下代码，输出是：\nint a=11, b=12;\ncout << a * b;",
      "options": [
        "132",
        "23",
        "131",
        "133"
      ]
    },
    {
      "id": "c56",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nint a=12, b=4;\ncout << a * b;"
    },
    {
      "id": "c57",
      "type": "choice",
      "q": "执行以下代码，输出是：\nint a=13, b=7;\ncout << a * b;",
      "options": [
        "91",
        "20",
        "90",
        "92"
      ]
    },
    {
      "id": "c58",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\ncout << 10 / 4;"
    },
    {
      "id": "c59",
      "type": "choice",
      "q": "执行以下代码，输出是：\ncout << 11 / 7;",
      "options": [
        "0",
        "1",
        "2",
        "1.5714285714285714"
      ]
    },
    {
      "id": "c60",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\ncout << 12 / 10;"
    },
    {
      "id": "c61",
      "type": "choice",
      "q": "执行以下代码，输出是：\ncout << 13 / 2;",
      "options": [
        "7",
        "6",
        "5",
        "6.5"
      ]
    },
    {
      "id": "c62",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\ncout << 14 / 5;"
    },
    {
      "id": "c63",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\ncout << 12 % 5;"
    },
    {
      "id": "c64",
      "type": "choice",
      "q": "执行以下代码，输出是：\ncout << 13 % 8;",
      "options": [
        "5",
        "4",
        "8",
        "6"
      ]
    },
    {
      "id": "c65",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\ncout << 14 % 11;"
    },
    {
      "id": "c66",
      "type": "choice",
      "q": "执行以下代码，输出是：\ncout << 15 % 3;",
      "options": [
        "3",
        "1",
        "-1",
        "0"
      ]
    },
    {
      "id": "c67",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\ncout << 16 % 6;"
    },
    {
      "id": "c68",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nstring s=\"xxxxxxxxxxxxxx\";\ncout << s.size();"
    },
    {
      "id": "c69",
      "type": "choice",
      "q": "执行以下代码，输出是：\nstring s=\"xxxxxxxxxxxxxxx\";\ncout << s.size();",
      "options": [
        "16",
        "14",
        "15",
        "0"
      ]
    },
    {
      "id": "c70",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nstring s=\"xxxxxxxxxxxxxxxx\";\ncout << s.size();"
    },
    {
      "id": "c71",
      "type": "choice",
      "q": "执行以下代码，输出是：\nstring s=\"xxxxxxxxxxxxxxxxx\";\ncout << s.size();",
      "options": [
        "16",
        "18",
        "0",
        "17"
      ]
    },
    {
      "id": "c72",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nstring s=\"xxxxxxxxxxxxxxxxxx\";\ncout << s.size();"
    },
    {
      "id": "c73",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nint i=16;\ncout << i++;"
    },
    {
      "id": "c74",
      "type": "choice",
      "q": "执行以下代码，输出是：\nint i=17;\ncout << i++;",
      "options": [
        "0",
        "18",
        "16",
        "17"
      ]
    },
    {
      "id": "c75",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nint i=18;\ncout << i++;"
    },
    {
      "id": "c76",
      "type": "choice",
      "q": "执行以下代码，输出是：\nint i=19;\ncout << i++;",
      "options": [
        "19",
        "20",
        "18",
        "0"
      ]
    },
    {
      "id": "c77",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nint i=20;\ncout << i++;"
    },
    {
      "id": "c78",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nint i=18;\ncout << ++i;"
    },
    {
      "id": "c79",
      "type": "choice",
      "q": "执行以下代码，输出是：\nint i=19;\ncout << ++i;",
      "options": [
        "20",
        "0",
        "21",
        "19"
      ]
    },
    {
      "id": "c80",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nint i=20;\ncout << ++i;"
    },
    {
      "id": "c81",
      "type": "choice",
      "q": "执行以下代码，输出是：\nint i=21;\ncout << ++i;",
      "options": [
        "21",
        "22",
        "0",
        "23"
      ]
    },
    {
      "id": "c82",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nint i=22;\ncout << ++i;"
    },
    {
      "id": "c83",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\ncout << \"A\" << 20 << 9;"
    },
    {
      "id": "c84",
      "type": "choice",
      "q": "执行以下代码，输出是：\ncout << \"A\" << 21 << 12;",
      "options": [
        "33",
        "2112",
        "A2112",
        "A33"
      ]
    },
    {
      "id": "c85",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\ncout << \"A\" << 22 << 4;"
    },
    {
      "id": "c86",
      "type": "choice",
      "q": "执行以下代码，输出是：\ncout << \"A\" << 23 << 7;",
      "options": [
        "30",
        "A237",
        "237",
        "A30"
      ]
    },
    {
      "id": "c87",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\ncout << \"A\" << 24 << 10;"
    },
    {
      "id": "c88",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\ncout << max(22, 10);"
    },
    {
      "id": "c89",
      "type": "choice",
      "q": "执行以下代码，输出是：\ncout << max(23, 2);",
      "options": [
        "24",
        "2",
        "0",
        "23"
      ]
    },
    {
      "id": "c90",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\ncout << max(24, 5);"
    },
    {
      "id": "c91",
      "type": "choice",
      "q": "执行以下代码，输出是：\ncout << max(25, 8);",
      "options": [
        "8",
        "26",
        "0",
        "25"
      ]
    },
    {
      "id": "c92",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\ncout << max(26, 11);"
    },
    {
      "id": "c93",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\ncout << min(24, 11);"
    },
    {
      "id": "c94",
      "type": "choice",
      "q": "执行以下代码，输出是：\ncout << min(25, 3);",
      "options": [
        "3",
        "2",
        "0",
        "25"
      ]
    },
    {
      "id": "c95",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\ncout << min(26, 6);"
    },
    {
      "id": "c96",
      "type": "choice",
      "q": "执行以下代码，输出是：\ncout << min(27, 9);",
      "options": [
        "8",
        "27",
        "9",
        "0"
      ]
    },
    {
      "id": "c97",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\ncout << min(28, 12);"
    },
    {
      "id": "c98",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\ncout << 26 * 26;"
    },
    {
      "id": "c99",
      "type": "choice",
      "q": "执行以下代码，输出是：\ncout << 27 * 27;",
      "options": [
        "730",
        "729",
        "728",
        "54"
      ]
    },
    {
      "id": "c100",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\ncout << 28 * 28;"
    },
    {
      "id": "c101",
      "type": "choice",
      "q": "执行以下代码，输出是：\ncout << 29 * 29;",
      "options": [
        "840",
        "842",
        "58",
        "841"
      ]
    },
    {
      "id": "c102",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\ncout << 30 * 30;"
    },
    {
      "id": "c103",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nint x=28; x += 2; cout << x;"
    },
    {
      "id": "c104",
      "type": "choice",
      "q": "执行以下代码，输出是：\nint x=29; x += 5; cout << x;",
      "options": [
        "35",
        "33",
        "145",
        "34"
      ]
    },
    {
      "id": "c105",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nint x=30; x += 8; cout << x;"
    },
    {
      "id": "c106",
      "type": "choice",
      "q": "执行以下代码，输出是：\nint x=31; x += 11; cout << x;",
      "options": [
        "41",
        "42",
        "43",
        "341"
      ]
    },
    {
      "id": "c107",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nint x=32; x += 3; cout << x;"
    },
    {
      "id": "c108",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\ncout << (30 > 3);"
    },
    {
      "id": "c109",
      "type": "choice",
      "q": "执行以下代码，输出是：\ncout << (31 > 6);",
      "options": [
        "0",
        "true",
        "false",
        "1"
      ]
    },
    {
      "id": "c110",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\ncout << (32 > 9);"
    },
    {
      "id": "c111",
      "type": "choice",
      "q": "执行以下代码，输出是：\ncout << (33 > 12);",
      "options": [
        "1",
        "false",
        "true",
        "0"
      ]
    },
    {
      "id": "c112",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\ncout << (34 > 4);"
    },
    {
      "id": "c113",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\ncout << (32 + 4) * 2;"
    },
    {
      "id": "c114",
      "type": "choice",
      "q": "执行以下代码，输出是：\ncout << (33 + 7) * 2;",
      "options": [
        "40",
        "81",
        "备选3",
        "80"
      ]
    },
    {
      "id": "c115",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\ncout << (34 + 10) * 2;"
    },
    {
      "id": "c116",
      "type": "choice",
      "q": "执行以下代码，输出是：\ncout << (35 + 2) * 2;",
      "options": [
        "备选3",
        "75",
        "37",
        "74"
      ]
    },
    {
      "id": "c117",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\ncout << (36 + 5) * 2;"
    },
    {
      "id": "c118",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\ncout << abs(34 - 5);"
    },
    {
      "id": "c119",
      "type": "choice",
      "q": "执行以下代码，输出是：\ncout << abs(35 - 8);",
      "options": [
        "28",
        "27",
        "-27",
        "备选3"
      ]
    },
    {
      "id": "c120",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\ncout << abs(36 - 11);"
    },
    {
      "id": "c121",
      "type": "choice",
      "q": "执行以下代码，输出是：\ncout << abs(37 - 3);",
      "options": [
        "备选3",
        "34",
        "35",
        "-34"
      ]
    },
    {
      "id": "c122",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\ncout << abs(38 - 6);"
    },
    {
      "id": "c123",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\ncout << 36 - 6;"
    },
    {
      "id": "c124",
      "type": "choice",
      "q": "执行以下代码，输出是：\ncout << 37 - 9;",
      "options": [
        "28",
        "29",
        "-28",
        "46"
      ]
    },
    {
      "id": "c125",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\ncout << 38 - 12;"
    },
    {
      "id": "c126",
      "type": "choice",
      "q": "执行以下代码，输出是：\ncout << 39 - 4;",
      "options": [
        "35",
        "-35",
        "36",
        "43"
      ]
    },
    {
      "id": "c127",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\ncout << 40 - 7;"
    },
    {
      "id": "c128",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\ncout << 38 + 7 * 2;"
    },
    {
      "id": "c129",
      "type": "choice",
      "q": "执行以下代码，输出是：\ncout << 39 + 10 * 2;",
      "options": [
        "59",
        "60",
        "98",
        "49"
      ]
    },
    {
      "id": "c130",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\ncout << 40 + 2 * 2;"
    },
    {
      "id": "c131",
      "type": "choice",
      "q": "执行以下代码，输出是：\ncout << 41 + 5 * 2;",
      "options": [
        "46",
        "51",
        "92",
        "52"
      ]
    },
    {
      "id": "c132",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\ncout << 42 + 8 * 2;"
    },
    {
      "id": "c133",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\ncout << 40 * 2 + 8;"
    },
    {
      "id": "c134",
      "type": "choice",
      "q": "执行以下代码，输出是：\ncout << 41 * 2 + 11;",
      "options": [
        "94",
        "71",
        "63",
        "93"
      ]
    },
    {
      "id": "c135",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\ncout << 42 * 2 + 3;"
    },
    {
      "id": "c136",
      "type": "choice",
      "q": "执行以下代码，输出是：\ncout << 43 * 2 + 6;",
      "options": [
        "80",
        "55",
        "93",
        "92"
      ]
    },
    {
      "id": "c137",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\ncout << 44 * 2 + 9;"
    },
    {
      "id": "c138",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\ncout << (42 + 9) / 2;"
    },
    {
      "id": "c139",
      "type": "choice",
      "q": "执行以下代码，输出是：\ncout << (43 + 12) / 2;",
      "options": [
        "28",
        "27.5",
        "27",
        "26"
      ]
    },
    {
      "id": "c140",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\ncout << (44 + 4) / 2;"
    },
    {
      "id": "c141",
      "type": "choice",
      "q": "执行以下代码，输出是：\ncout << (45 + 7) / 2;",
      "options": [
        "25",
        "26",
        "26.0",
        "27"
      ]
    },
    {
      "id": "c142",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\ncout << (46 + 10) / 2;"
    },
    {
      "id": "c143",
      "type": "choice",
      "q": "执行以下代码，输出是：\nint a=11, b=6;\ncout << a + b;",
      "options": [
        "18",
        "116",
        "17",
        "16"
      ]
    },
    {
      "id": "c144",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nint a=12, b=9;\ncout << a + b;"
    },
    {
      "id": "c145",
      "type": "choice",
      "q": "执行以下代码，输出是：\nint a=13, b=12;\ncout << a + b;",
      "options": [
        "25",
        "24",
        "1312",
        "26"
      ]
    },
    {
      "id": "c146",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nint a=14, b=4;\ncout << a + b;"
    },
    {
      "id": "c147",
      "type": "choice",
      "q": "执行以下代码，输出是：\nint a=15, b=7;\ncout << a + b;",
      "options": [
        "157",
        "23",
        "21",
        "22"
      ]
    },
    {
      "id": "c148",
      "type": "choice",
      "q": "表达式 2 + 3 * 4 的结果是？",
      "options": [
        "24",
        "20",
        "9",
        "14"
      ]
    },
    {
      "id": "c149",
      "type": "choice",
      "q": "表达式 (2 + 3) * 4 的结果是？",
      "options": [
        "20",
        "9",
        "24",
        "14"
      ]
    },
    {
      "id": "c150",
      "type": "choice",
      "q": "逻辑表达式 true || false && false 的结果是？",
      "options": [
        "false",
        "编译错误",
        "true && false",
        "true"
      ]
    },
    {
      "id": "c151",
      "type": "choice",
      "q": "表达式 10 - 2 * 3 的结果是？",
      "options": [
        "24",
        "8",
        "4",
        "18"
      ]
    },
    {
      "id": "c152",
      "type": "choice",
      "q": "表达式 1 + 2 == 3 在多数语言中先算什么？",
      "options": [
        "== 先于 +",
        "2 == 3",
        "1 + 2",
        "1 + 2 == 3"
      ]
    },
    {
      "id": "c153",
      "type": "choice",
      "q": "把字符串 \"12\" 转成整数，最稳妥的做法是？",
      "options": [
        "直接参与加法",
        "用 toString",
        "显式调用语言提供的解析函数",
        "用 == 比较"
      ]
    },
    {
      "id": "c154",
      "type": "choice",
      "q": "布尔值 true 在很多语言中参与整数运算时通常等于？",
      "options": [
        "0",
        "1",
        "-1",
        "true"
      ]
    },
    {
      "id": "c155",
      "type": "choice",
      "q": "小数 3.9 转成整数时，多数语言的强制转换会？",
      "options": [
        "报错",
        "四舍五入",
        "向上取整",
        "丢弃小数部分"
      ]
    },
    {
      "id": "c156",
      "type": "choice",
      "q": "字符串 \"3.14\" 能直接参与数学运算吗？",
      "options": [
        "需要先解析为数值",
        "只能用于比较",
        "会自动变成 3",
        "可以直接相乘"
      ]
    },
    {
      "id": "c157",
      "type": "choice",
      "q": "哪种转换可能丢失精度？",
      "options": [
        "整数转字符串",
        "布尔转字符串",
        "大整数转浮点数",
        "字符转整数"
      ]
    },
    {
      "id": "c158",
      "type": "choice",
      "q": "值类型变量赋值时通常发生什么？",
      "options": [
        "复制值本身",
        "复制引用",
        "共享同一块内存",
        "只复制类型"
      ]
    },
    {
      "id": "c159",
      "type": "choice",
      "q": "两个引用指向同一个对象时，修改对象内容会？",
      "options": [
        "两边都能观察到变化",
        "编译错误",
        "对象被复制",
        "只有一边变化"
      ]
    },
    {
      "id": "c160",
      "type": "choice",
      "q": "要避免修改原数组，通常应该？",
      "options": [
        "创建副本再修改",
        "使用常量",
        "把数组设为 null",
        "直接修改原数组"
      ]
    },
    {
      "id": "c161",
      "type": "choice",
      "q": "字符串在很多语言中是值语义还是引用语义？",
      "options": [
        "一定是值类型",
        "一定是可变引用",
        "没有区别",
        "通常表现为不可变值语义"
      ]
    },
    {
      "id": "c162",
      "type": "choice",
      "q": "函数接收对象参数后修改其字段，调用方通常会？",
      "options": [
        "得到一份自动副本",
        "看不到任何修改",
        "看到同一对象的修改",
        "编译失败"
      ]
    },
    {
      "id": "c163",
      "type": "choice",
      "q": "块级作用域变量在块结束后通常？",
      "options": [
        "不可再访问",
        "仍然可访问",
        "自动变为常量",
        "自动变成全局"
      ]
    },
    {
      "id": "c164",
      "type": "choice",
      "q": "在函数内部声明的局部变量，函数返回后通常？",
      "options": [
        "随栈帧销毁而失效",
        "自动变成全局",
        "永久保留",
        "变成常量"
      ]
    },
    {
      "id": "c165",
      "type": "choice",
      "q": "全局变量被函数直接读取，通常说明？",
      "options": [
        "函数依赖外部状态",
        "变量是常量",
        "没有副作用",
        "函数是纯函数"
      ]
    },
    {
      "id": "c166",
      "type": "choice",
      "q": "同名变量在内层作用域声明后，外层变量通常？",
      "options": [
        "被删除",
        "变成全局",
        "被内层变量遮蔽",
        "自动同步"
      ]
    },
    {
      "id": "c167",
      "type": "choice",
      "q": "闭包能够访问什么变量？",
      "options": [
        "定义它的外层函数作用域",
        "只有参数",
        "只有常量",
        "只有全局变量"
      ]
    },
    {
      "id": "c168",
      "type": "choice",
      "q": "多数语言中，函数参数默认按什么方式传递？",
      "options": [
        "永远复制整个对象",
        "按值或按引用语义由语言规定",
        "只能传常量",
        "永远按引用"
      ]
    },
    {
      "id": "c169",
      "type": "choice",
      "q": "把数组传给函数后，函数内修改元素，调用方通常？",
      "options": [
        "数组被复制两次",
        "报错",
        "可能看到修改",
        "永远看不到"
      ]
    },
    {
      "id": "c170",
      "type": "choice",
      "q": "纯函数最重要的特征是？",
      "options": [
        "一定返回值",
        "一定没有参数",
        "一定使用全局变量",
        "相同输入得到相同输出且无副作用"
      ]
    },
    {
      "id": "c171",
      "type": "choice",
      "q": "可变默认参数在 Python 中容易造成什么问题？",
      "options": [
        "参数不能省略",
        "函数无法返回",
        "自动深拷贝",
        "多次调用共享同一对象"
      ]
    },
    {
      "id": "c172",
      "type": "choice",
      "q": "函数返回多个值时，很多语言实际返回什么？",
      "options": [
        "一个元组或对象",
        "字符串",
        "多个独立变量",
        "全局变量"
      ]
    },
    {
      "id": "c173",
      "type": "choice",
      "q": "字符串不可变意味着？",
      "options": [
        "不能拼接",
        "不能比较",
        "不能打印",
        "不能原地修改字符"
      ]
    },
    {
      "id": "c174",
      "type": "choice",
      "q": "频繁拼接大量字符串时，通常更推荐？",
      "options": [
        "用布尔值",
        "每次用 + 拼接",
        "使用可变缓冲区/构建器",
        "用数组下标"
      ]
    },
    {
      "id": "c175",
      "type": "choice",
      "q": "字符串比较内容是否相同，通常应使用？",
      "options": [
        "内容比较方法或值比较",
        "长度比较",
        "对象引用比较",
        "首字符比较"
      ]
    },
    {
      "id": "c176",
      "type": "choice",
      "q": "字符串切片通常会？",
      "options": [
        "修改原字符串",
        "删除原字符串",
        "返回字符数组",
        "返回新字符串"
      ]
    },
    {
      "id": "c177",
      "type": "choice",
      "q": "字符串编码问题通常出现在？",
      "options": [
        "数组排序时",
        "循环时",
        "文本与字节互相转换时",
        "整数加法时"
      ]
    },
    {
      "id": "c178",
      "type": "choice",
      "q": "数组和链表相比，随机访问通常？",
      "options": [
        "都不能访问",
        "一样快",
        "链表更快",
        "数组更快"
      ]
    },
    {
      "id": "c179",
      "type": "choice",
      "q": "链表在中间插入元素通常比数组？",
      "options": [
        "更贵",
        "不能插入",
        "更便宜",
        "一样"
      ]
    },
    {
      "id": "c180",
      "type": "choice",
      "q": "动态数组扩容时通常发生什么？",
      "options": [
        "自动变成链表",
        "删除旧元素",
        "申请更大空间并复制元素",
        "原地无限增长"
      ]
    },
    {
      "id": "c181",
      "type": "choice",
      "q": "删除数组中间元素通常需要？",
      "options": [
        "移动后续元素",
        "只改首元素",
        "重新编译",
        "只改长度"
      ]
    },
    {
      "id": "c182",
      "type": "choice",
      "q": "遍历数组时修改长度可能导致？",
      "options": [
        "编译错误",
        "自动扩容",
        "越界或跳过元素",
        "自动排序"
      ]
    },
    {
      "id": "c183",
      "type": "choice",
      "q": "栈的特点是？",
      "options": [
        "后进先出",
        "随机访问",
        "先进先出",
        "双端插入"
      ]
    },
    {
      "id": "c184",
      "type": "choice",
      "q": "队列的特点是？",
      "options": [
        "先进先出",
        "只能删除末尾",
        "随机访问",
        "后进先出"
      ]
    },
    {
      "id": "c185",
      "type": "choice",
      "q": "函数调用栈通常用来保存？",
      "options": [
        "所有对象",
        "全局变量",
        "文件内容",
        "返回地址和局部状态"
      ]
    },
    {
      "id": "c186",
      "type": "choice",
      "q": "用两个栈可以实现？",
      "options": [
        "队列",
        "哈希表",
        "二叉树",
        "图"
      ]
    },
    {
      "id": "c187",
      "type": "choice",
      "q": "广度优先搜索通常使用？",
      "options": [
        "哈希表",
        "堆",
        "队列",
        "栈"
      ]
    },
    {
      "id": "c188",
      "type": "choice",
      "q": "哈希表平均查找时间通常是？",
      "options": [
        "O(1)",
        "O(n log n)",
        "O(n)",
        "O(log n)"
      ]
    },
    {
      "id": "c189",
      "type": "choice",
      "q": "哈希冲突是指？",
      "options": [
        "表为空",
        "值太大",
        "键不存在",
        "不同键映射到同一位置"
      ]
    },
    {
      "id": "c190",
      "type": "choice",
      "q": "哈希表的键通常要求？",
      "options": [
        "必须是字符串",
        "可哈希且相等性稳定",
        "必须唯一",
        "必须是整数"
      ]
    },
    {
      "id": "c191",
      "type": "choice",
      "q": "负载因子过高时通常？",
      "options": [
        "自动排序",
        "扩容并重新分布",
        "停止插入",
        "删除所有键"
      ]
    },
    {
      "id": "c192",
      "type": "choice",
      "q": "哈希表遍历顺序通常？",
      "options": [
        "一定降序",
        "不保证顺序",
        "一定插入序",
        "一定升序"
      ]
    },
    {
      "id": "c193",
      "type": "choice",
      "q": "集合最核心的特性是？",
      "options": [
        "元素不重复",
        "只能存整数",
        "元素可重复",
        "元素有序"
      ]
    },
    {
      "id": "c194",
      "type": "choice",
      "q": "判断元素是否在集合中，平均复杂度通常是？",
      "options": [
        "O(1)",
        "O(log n)",
        "O(n)",
        "O(n log n)"
      ]
    },
    {
      "id": "c195",
      "type": "choice",
      "q": "列表去重且不要求顺序，通常可以用？",
      "options": [
        "队列",
        "栈",
        "集合",
        "字符串"
      ]
    },
    {
      "id": "c196",
      "type": "choice",
      "q": "两个集合求交集，结果是？",
      "options": [
        "所有元素拼接",
        "同时存在于两集合的元素",
        "只在一个集合的元素",
        "空集"
      ]
    },
    {
      "id": "c197",
      "type": "choice",
      "q": "集合中的元素通常要求？",
      "options": [
        "可排序",
        "可哈希",
        "可打印",
        "必须是数字"
      ]
    },
    {
      "id": "c198",
      "type": "choice",
      "q": "稳定排序是指？",
      "options": [
        "排序一定最快",
        "不改变原数组",
        "相等元素相对顺序不变",
        "只能排整数"
      ]
    },
    {
      "id": "c199",
      "type": "choice",
      "q": "比较排序的平均下界通常是？",
      "options": [
        "O(1)",
        "O(n^2)",
        "O(n log n)",
        "O(n)"
      ]
    },
    {
      "id": "c200",
      "type": "choice",
      "q": "已经基本有序的数组，哪种排序通常较快？",
      "options": [
        "插入排序",
        "冒泡排序的最坏情况",
        "计数排序",
        "选择排序"
      ]
    },
    {
      "id": "c201",
      "type": "choice",
      "q": "快速排序最坏时间复杂度是？",
      "options": [
        "O(n^2)",
        "O(log n)",
        "O(n)",
        "O(n log n)"
      ]
    },
    {
      "id": "c202",
      "type": "choice",
      "q": "归并排序通常需要什么额外空间？",
      "options": [
        "O(1)",
        "O(n^2)",
        "O(log n)",
        "O(n)"
      ]
    },
    {
      "id": "c203",
      "type": "choice",
      "q": "二分查找要求数据？",
      "options": [
        "无序且链表",
        "有序且支持随机访问",
        "必须是字符串",
        "必须是哈希表"
      ]
    },
    {
      "id": "c204",
      "type": "choice",
      "q": "二分查找的时间复杂度是？",
      "options": [
        "O(1)",
        "O(n)",
        "O(log n)",
        "O(n log n)"
      ]
    },
    {
      "id": "c205",
      "type": "choice",
      "q": "二分查找中 mid 计算防止溢出的写法常见为？",
      "options": [
        "low + (high-low)/2",
        "high/2",
        "low*high",
        "(low+high)/2 一定安全"
      ]
    },
    {
      "id": "c206",
      "type": "choice",
      "q": "查找第一个大于等于目标的位置，通常用？",
      "options": [
        "哈希查找",
        "下界二分",
        "线性扫描",
        "随机查找"
      ]
    },
    {
      "id": "c207",
      "type": "choice",
      "q": "二分查找失败时，循环通常如何结束？",
      "options": [
        "low == high",
        "mid == 0",
        "数组为空",
        "low > high"
      ]
    },
    {
      "id": "c208",
      "type": "choice",
      "q": "递归函数必须有什么？",
      "options": [
        "终止条件",
        "全局变量",
        "循环",
        "数组"
      ]
    },
    {
      "id": "c209",
      "type": "choice",
      "q": "递归深度过大通常导致？",
      "options": [
        "哈希冲突",
        "磁盘满",
        "栈溢出",
        "排序失败"
      ]
    },
    {
      "id": "c210",
      "type": "choice",
      "q": "尾递归优化的目的是？",
      "options": [
        "自动排序",
        "增加内存",
        "复用栈帧",
        "改变返回值"
      ]
    },
    {
      "id": "c211",
      "type": "choice",
      "q": "用递归求阶乘，递归关系通常是？",
      "options": [
        "n! = n + (n-1)!",
        "n! = 1",
        "n! = n * (n-1)!",
        "n! = n!"
      ]
    },
    {
      "id": "c212",
      "type": "choice",
      "q": "递归和迭代相比，通常？",
      "options": [
        "两者完全等价",
        "递归代码更简洁但栈开销更大",
        "递归一定更快",
        "迭代一定更慢"
      ]
    },
    {
      "id": "c213",
      "type": "choice",
      "q": "时间复杂度描述的是？",
      "options": [
        "内存地址",
        "编译时间",
        "代码行数",
        "输入规模增长时操作数的增长趋势"
      ]
    },
    {
      "id": "c214",
      "type": "choice",
      "q": "O(1) 表示？",
      "options": [
        "常数时间",
        "线性时间",
        "平方时间",
        "对数时间"
      ]
    },
    {
      "id": "c215",
      "type": "choice",
      "q": "O(n^2) 通常出现在？",
      "options": [
        "单次赋值",
        "双重循环",
        "哈希查找",
        "二分查找"
      ]
    },
    {
      "id": "c216",
      "type": "choice",
      "q": "O(log n) 常见于？",
      "options": [
        "双重循环",
        "遍历整个数组",
        "每次把问题规模减半",
        "排序全部元素"
      ]
    },
    {
      "id": "c217",
      "type": "choice",
      "q": "空间复杂度关注？",
      "options": [
        "代码长度",
        "额外使用的内存随规模的增长",
        "变量名长度",
        "运行时间"
      ]
    },
    {
      "id": "c218",
      "type": "choice",
      "q": "try/catch 的主要作用是？",
      "options": [
        "捕获并处理异常",
        "替代循环",
        "自动修改变量",
        "提高运行速度"
      ]
    },
    {
      "id": "c219",
      "type": "choice",
      "q": "finally 块通常？",
      "options": [
        "无论是否异常都会执行",
        "只在成功时执行",
        "从不执行",
        "只在失败时执行"
      ]
    },
    {
      "id": "c220",
      "type": "choice",
      "q": "抛出异常后，当前函数通常？",
      "options": [
        "自动重试",
        "立即中断并向上传播",
        "继续执行下一行",
        "返回值 0"
      ]
    },
    {
      "id": "c221",
      "type": "choice",
      "q": "捕获异常时应该？",
      "options": [
        "捕获后不记录",
        "永远不捕获",
        "只捕获能处理的具体类型",
        "捕获所有异常并忽略"
      ]
    },
    {
      "id": "c222",
      "type": "choice",
      "q": "资源清理更适合放在？",
      "options": [
        "全局变量",
        "注释里",
        "循环外",
        "finally 或 try-with-resources"
      ]
    },
    {
      "id": "c223",
      "type": "choice",
      "q": "封装的主要目的是？",
      "options": [
        "让代码更长",
        "禁止测试",
        "隐藏实现细节并暴露稳定接口",
        "取消继承"
      ]
    },
    {
      "id": "c224",
      "type": "choice",
      "q": "继承的主要风险是？",
      "options": [
        "不能创建对象",
        "不能调用方法",
        "不能复用代码",
        "子类与父类强耦合"
      ]
    },
    {
      "id": "c225",
      "type": "choice",
      "q": "接口通常描述？",
      "options": [
        "内存地址",
        "具体字段布局",
        "编译命令",
        "行为契约"
      ]
    },
    {
      "id": "c226",
      "type": "choice",
      "q": "多态允许？",
      "options": [
        "所有对象相同",
        "取消类型",
        "只能一个类",
        "同一接口在不同对象上有不同实现"
      ]
    },
    {
      "id": "c227",
      "type": "choice",
      "q": "抽象类的特点是？",
      "options": [
        "不能有任何方法",
        "不能被子类继承",
        "可以有抽象方法，也可以有实现",
        "必须全是抽象方法"
      ]
    },
    {
      "id": "c228",
      "type": "choice",
      "q": "private 访问控制通常表示？",
      "options": [
        "仅子类可访问",
        "仅类内部可访问",
        "任何地方可访问",
        "仅同包可访问"
      ]
    },
    {
      "id": "c229",
      "type": "choice",
      "q": "public 通常表示？",
      "options": [
        "仅包内",
        "仅类内部",
        "仅子类",
        "对外公开"
      ]
    },
    {
      "id": "c230",
      "type": "choice",
      "q": "protected 通常允许？",
      "options": [
        "仅类内部",
        "子类和同包/类内访问",
        "仅全局",
        "任何地方"
      ]
    },
    {
      "id": "c231",
      "type": "choice",
      "q": "把字段设为 private 并提供 getter/setter 的好处是？",
      "options": [
        "一定更快",
        "禁止序列化",
        "减少代码行数",
        "可以控制读写和校验"
      ]
    },
    {
      "id": "c232",
      "type": "choice",
      "q": "包级/模块级可见性通常用于？",
      "options": [
        "同模块协作",
        "禁止测试",
        "全局广播",
        "跨公网访问"
      ]
    },
    {
      "id": "c233",
      "type": "choice",
      "q": "不可变对象为什么通常更安全？",
      "options": [
        "状态不会被并发修改",
        "自动加锁",
        "一定更快",
        "不需要内存"
      ]
    },
    {
      "id": "c234",
      "type": "choice",
      "q": "竞态条件通常发生在？",
      "options": [
        "只读常量",
        "多个线程同时读写共享状态",
        "单线程循环",
        "编译阶段"
      ]
    },
    {
      "id": "c235",
      "type": "choice",
      "q": "锁的主要代价是？",
      "options": [
        "增加内存地址",
        "自动排序",
        "可能阻塞和降低并发",
        "改变类型"
      ]
    },
    {
      "id": "c236",
      "type": "choice",
      "q": "死锁通常需要？",
      "options": [
        "多个锁与不一致的获取顺序",
        "无共享状态",
        "一个线程",
        "只读数据"
      ]
    },
    {
      "id": "c237",
      "type": "choice",
      "q": "原子操作的意义是？",
      "options": [
        "只能用于整数",
        "不可被中断的读改写",
        "自动扩容",
        "一定比锁慢"
      ]
    },
    {
      "id": "c238",
      "type": "choice",
      "q": "异步操作的主要目的是？",
      "options": [
        "减少代码行数",
        "避免阻塞等待 I/O",
        "提高单次 CPU 运算速度",
        "自动并行所有代码"
      ]
    },
    {
      "id": "c239",
      "type": "choice",
      "q": "Promise/Future 通常表示？",
      "options": [
        "未来才会完成的结果",
        "一个锁",
        "已经完成的值",
        "一个线程"
      ]
    },
    {
      "id": "c240",
      "type": "choice",
      "q": "async/await 的本质通常是？",
      "options": [
        "新线程",
        "新进程",
        "语法糖，基于 Promise/协程",
        "数据库"
      ]
    },
    {
      "id": "c241",
      "type": "choice",
      "q": "事件循环主要负责？",
      "options": [
        "调度回调/任务队列",
        "管理磁盘",
        "编译代码",
        "分配内存"
      ]
    },
    {
      "id": "c242",
      "type": "choice",
      "q": "并发不等于并行，因为？",
      "options": [
        "并发是任务交替推进，并行是同时执行",
        "并行一定更慢",
        "两者相同",
        "并发一定更快"
      ]
    },
    {
      "id": "c243",
      "type": "choice",
      "q": "单元测试主要验证？",
      "options": [
        "整个系统性能",
        "最小可测试单元的行为",
        "部署脚本",
        "用户界面颜色"
      ]
    },
    {
      "id": "c244",
      "type": "choice",
      "q": "断言的作用是？",
      "options": [
        "编译代码",
        "启动服务",
        "检查实际结果是否符合预期",
        "打印日志"
      ]
    },
    {
      "id": "c245",
      "type": "choice",
      "q": "回归测试的目的是？",
      "options": [
        "防止旧功能被新改动破坏",
        "提高编译速度",
        "减少代码行数",
        "替代文档"
      ]
    },
    {
      "id": "c246",
      "type": "choice",
      "q": "测试覆盖率衡量？",
      "options": [
        "内存占用",
        "被测试执行的代码比例",
        "运行速度",
        "代码质量全部"
      ]
    },
    {
      "id": "c247",
      "type": "choice",
      "q": "可重复测试要求？",
      "options": [
        "环境、数据、步骤可控",
        "依赖生产数据",
        "每次随机失败",
        "依赖人工点击"
      ]
    },
    {
      "id": "c248",
      "type": "choice",
      "q": "算法复杂度比常数优化更重要的是？",
      "options": [
        "使用更短的类型名",
        "改变变量名",
        "减少一行代码",
        "选择正确的增长阶"
      ]
    },
    {
      "id": "c249",
      "type": "choice",
      "q": "缓存通常用于？",
      "options": [
        "自动修复 bug",
        "减少重复计算或访问",
        "替代算法",
        "增加内存占用作为目的"
      ]
    },
    {
      "id": "c250",
      "type": "choice",
      "q": "过早优化通常的问题？",
      "options": [
        "一定提升性能",
        "增加复杂度但收益不明确",
        "没有影响",
        "一定降低性能"
      ]
    },
    {
      "id": "c251",
      "type": "choice",
      "q": "C++ RAII 的核心思想是？",
      "options": [
        "只使用全局变量",
        "手动 new/delete",
        "资源生命周期绑定对象生命周期",
        "运行时垃圾回收"
      ]
    },
    {
      "id": "c252",
      "type": "choice",
      "q": "RAII 对象离开作用域时通常会？",
      "options": [
        "自动调用析构函数",
        "永久保留",
        "复制到堆",
        "被垃圾回收"
      ]
    },
    {
      "id": "c253",
      "type": "choice",
      "q": "RAII 对异常安全的主要帮助是？",
      "options": [
        "禁止异常",
        "把异常转成返回值",
        "栈展开时自动释放资源",
        "自动重试"
      ]
    },
    {
      "id": "c254",
      "type": "choice",
      "q": "以下哪个最符合 RAII？",
      "options": [
        "全局数组",
        "malloc 返回值",
        "std::unique_ptr",
        "裸指针"
      ]
    },
    {
      "id": "c255",
      "type": "choice",
      "q": "析构函数中抛异常通常？",
      "options": [
        "总是安全",
        "自动重试",
        "自动忽略",
        "危险，可能导致终止"
      ]
    },
    {
      "id": "c256",
      "type": "choice",
      "q": "std::unique_ptr 表示？",
      "options": [
        "弱引用",
        "共享所有权",
        "裸指针别名",
        "独占所有权"
      ]
    },
    {
      "id": "c257",
      "type": "choice",
      "q": "std::shared_ptr 通过什么管理生命周期？",
      "options": [
        "引用计数",
        "全局锁",
        "垃圾回收",
        "手动 delete"
      ]
    },
    {
      "id": "c258",
      "type": "choice",
      "q": "std::weak_ptr 主要用于？",
      "options": [
        "观察 shared_ptr 而不增加计数",
        "替代所有指针",
        "独占所有权",
        "自动 delete"
      ]
    },
    {
      "id": "c259",
      "type": "choice",
      "q": "创建 unique_ptr 推荐使用？",
      "options": [
        "new 后手动包装",
        "std::make_unique",
        "std::make_shared",
        "malloc"
      ]
    },
    {
      "id": "c260",
      "type": "choice",
      "q": "unique_ptr 可以复制吗？",
      "options": [
        "不可以，只能移动",
        "只能复制一次",
        "可以隐式共享",
        "可以任意复制"
      ]
    },
    {
      "id": "c261",
      "type": "choice",
      "q": "vector.reserve(n) 会改变什么？",
      "options": [
        "元素值",
        "容量 capacity",
        "迭代器类型",
        "大小 size"
      ]
    },
    {
      "id": "c262",
      "type": "choice",
      "q": "vector.size() 与 capacity() 的区别是？",
      "options": [
        "完全相同",
        "size 是元素数，capacity 是已分配空间",
        "capacity 是元素数",
        "size 是字节数"
      ]
    },
    {
      "id": "c263",
      "type": "choice",
      "q": "push_back 可能导致？",
      "options": [
        "自动排序",
        "重新分配并使迭代器失效",
        "删除元素",
        "改变类型"
      ]
    },
    {
      "id": "c264",
      "type": "choice",
      "q": "vector.at(i) 与 operator[] 的关键区别是？",
      "options": [
        "没有区别",
        "at 更快",
        "at 做越界检查",
        "operator[] 抛异常"
      ]
    },
    {
      "id": "c265",
      "type": "choice",
      "q": "vector 扩容时已有元素通常会？",
      "options": [
        "自动排序",
        "被删除",
        "被移动或复制到新空间",
        "变成指针"
      ]
    },
    {
      "id": "c266",
      "type": "choice",
      "q": "const 成员函数通常承诺？",
      "options": [
        "只能被静态调用",
        "不能读取成员",
        "一定更快",
        "不修改对象的非 mutable 成员"
      ]
    },
    {
      "id": "c267",
      "type": "choice",
      "q": "const 对象可以调用哪些成员函数？",
      "options": [
        "任意成员函数",
        "只有析构函数",
        "const 成员函数",
        "只有构造函数"
      ]
    },
    {
      "id": "c268",
      "type": "choice",
      "q": "const 引用传参的主要好处是？",
      "options": [
        "避免复制且禁止通过引用修改",
        "允许空引用",
        "一定更快",
        "自动转换类型"
      ]
    },
    {
      "id": "c269",
      "type": "choice",
      "q": "constexpr 变量通常要求？",
      "options": [
        "编译期可求值",
        "必须是字符串",
        "运行时赋值",
        "必须是全局变量"
      ]
    },
    {
      "id": "c270",
      "type": "choice",
      "q": "mutable 成员在 const 成员函数中？",
      "options": [
        "也被禁止",
        "仍然可以被修改",
        "自动删除",
        "变成静态"
      ]
    },
    {
      "id": "c271",
      "type": "choice",
      "q": "C++ 函数模板在什么时候实例化？",
      "options": [
        "运行时",
        "链接时",
        "编译期按使用类型实例化",
        "每次调用运行时"
      ]
    },
    {
      "id": "c272",
      "type": "choice",
      "q": "模板参数前常使用哪个关键字表示类型？",
      "options": [
        "class 只能用于类",
        "typename",
        "type",
        "template"
      ]
    },
    {
      "id": "c273",
      "type": "choice",
      "q": "模板特化用于？",
      "options": [
        "禁用模板",
        "为特定类型提供不同实现",
        "自动排序",
        "创建线程"
      ]
    },
    {
      "id": "c274",
      "type": "choice",
      "q": "模板代码过多可能导致？",
      "options": [
        "无法链接",
        "编译膨胀和编译时间增加",
        "运行时更慢",
        "自动优化"
      ]
    },
    {
      "id": "c275",
      "type": "choice",
      "q": "C++20 concepts 主要用于？",
      "options": [
        "替代所有类型",
        "约束模板参数",
        "启动线程",
        "管理内存"
      ]
    },
    {
      "id": "c276",
      "type": "choice",
      "q": "C++ lambda 的捕获列表 [=] 表示？",
      "options": [
        "按值捕获用到的外部变量",
        "按引用捕获",
        "不捕获",
        "捕获全局变量"
      ]
    },
    {
      "id": "c277",
      "type": "choice",
      "q": "[&] 表示？",
      "options": [
        "按值捕获",
        "只捕获 this",
        "不捕获",
        "按引用捕获用到的外部变量"
      ]
    },
    {
      "id": "c278",
      "type": "choice",
      "q": "mutable lambda 允许？",
      "options": [
        "修改按值捕获的变量副本",
        "修改外部原变量",
        "自动加锁",
        "改变捕获列表"
      ]
    },
    {
      "id": "c279",
      "type": "choice",
      "q": "lambda 的闭包类型是？",
      "options": [
        "固定 std::function",
        "总是类模板",
        "总是函数指针",
        "编译器生成的唯一类型"
      ]
    },
    {
      "id": "c280",
      "type": "choice",
      "q": "捕获 this 主要用于？",
      "options": [
        "捕获全局变量",
        "创建线程",
        "在成员函数中访问对象成员",
        "分配内存"
      ]
    },
    {
      "id": "c281",
      "type": "choice",
      "q": "std::move 本身实际做了什么？",
      "options": [
        "把表达式转换为右值引用",
        "删除对象",
        "移动内存",
        "调用析构"
      ]
    },
    {
      "id": "c282",
      "type": "choice",
      "q": "被移动后的对象通常处于？",
      "options": [
        "有效但未指定状态",
        "不可访问",
        "永远为空",
        "立即销毁"
      ]
    },
    {
      "id": "c283",
      "type": "choice",
      "q": "移动构造通常用于？",
      "options": [
        "创建线程",
        "从临时对象/右值窃取资源",
        "复制所有资源",
        "深拷贝"
      ]
    },
    {
      "id": "c284",
      "type": "choice",
      "q": "复制省略（copy elision）可以？",
      "options": [
        "禁止移动",
        "自动加锁",
        "改变类型",
        "省略临时对象的复制/移动"
      ]
    },
    {
      "id": "c285",
      "type": "choice",
      "q": "返回局部对象时，现代 C++ 通常会？",
      "options": [
        "总是深拷贝",
        "自动 new",
        "禁止返回",
        "优先使用 RVO/NRVO 或移动"
      ]
    },
    {
      "id": "c286",
      "type": "choice",
      "q": "std::map 的 key 通常按什么顺序？",
      "options": [
        "随机",
        "按哈希值",
        "按插入时间",
        "按比较器排序"
      ]
    },
    {
      "id": "c287",
      "type": "choice",
      "q": "std::map 查找的平均复杂度是？",
      "options": [
        "O(n^2)",
        "O(log n)",
        "O(n)",
        "O(1)"
      ]
    },
    {
      "id": "c288",
      "type": "choice",
      "q": "map 的 operator[] 访问不存在的 key 会？",
      "options": [
        "插入默认值",
        "抛异常",
        "返回空指针",
        "删除 key"
      ]
    },
    {
      "id": "c289",
      "type": "choice",
      "q": "unordered_map 与 map 的关键区别是？",
      "options": [
        "两者相同",
        "unordered_map 有序",
        "unordered_map 无序但平均查找更快",
        "map 不能存字符串"
      ]
    },
    {
      "id": "c290",
      "type": "choice",
      "q": "map.find 找不到时返回？",
      "options": [
        "抛出异常",
        "end() 迭代器",
        "0",
        "nullptr"
      ]
    },
    {
      "id": "c291",
      "type": "choice",
      "q": "C++ 异常安全的基本保障通常依赖？",
      "options": [
        "禁用异常",
        "手动 delete",
        "RAII 和栈展开",
        "全局变量"
      ]
    },
    {
      "id": "c292",
      "type": "choice",
      "q": "析构函数通常应标记为？",
      "options": [
        "virtual 且抛异常",
        "static",
        "const",
        "noexcept"
      ]
    },
    {
      "id": "c293",
      "type": "choice",
      "q": "捕获异常时推荐？",
      "options": [
        "只捕获...",
        "不捕获",
        "按引用捕获",
        "按值捕获大对象"
      ]
    },
    {
      "id": "c294",
      "type": "choice",
      "q": "异常离开函数时，局部对象会？",
      "options": [
        "被垃圾回收",
        "按构造逆序析构",
        "全部泄漏",
        "永不析构"
      ]
    },
    {
      "id": "c295",
      "type": "choice",
      "q": "强异常保证是指？",
      "options": [
        "操作失败时对象保持原状态",
        "一定不抛异常",
        "自动重试",
        "异常被忽略"
      ]
    },
    {
      "id": "c296",
      "type": "choice",
      "q": "constexpr 函数在 C++14 后可以？",
      "options": [
        "不能递归",
        "只能返回字面量",
        "包含局部变量和循环等",
        "只能用于数组"
      ]
    },
    {
      "id": "c297",
      "type": "choice",
      "q": "const 与 constexpr 的区别是？",
      "options": [
        "constexpr 只能用于指针",
        "constexpr 要求编译期可求值",
        "const 更快",
        "完全相同"
      ]
    },
    {
      "id": "c298",
      "type": "choice",
      "q": "if constexpr 的主要用途是？",
      "options": [
        "运行时条件",
        "编译期分支",
        "异常处理",
        "循环"
      ]
    },
    {
      "id": "c299",
      "type": "choice",
      "q": "static_assert 用于？",
      "options": [
        "日志输出",
        "编译期断言",
        "运行时检查",
        "内存分配"
      ]
    },
    {
      "id": "c300",
      "type": "choice",
      "q": "constexpr 变量通常存储在？",
      "options": [
        "编译期常量/只读区域（视上下文）",
        "堆上",
        "栈上动态分配",
        "数据库中"
      ]
    },
    {
      "id": "c301",
      "type": "choice",
      "q": "std::find 找不到元素时返回什么？",
      "options": [
        "nullptr",
        "区间的 end 迭代器",
        "第一个元素",
        "0"
      ]
    },
    {
      "id": "c302",
      "type": "choice",
      "q": "std::sort 通常要求什么类型的迭代器？",
      "options": [
        "输出迭代器",
        "随机访问迭代器",
        "只读迭代器",
        "输入迭代器"
      ]
    },
    {
      "id": "c303",
      "type": "choice",
      "q": "std::accumulate 通常需要哪两个参数？",
      "options": [
        "容器和迭代器",
        "比较函数和投影",
        "两个容器",
        "初值和二元操作"
      ]
    },
    {
      "id": "c304",
      "type": "choice",
      "q": "std::remove_if 之后通常还需要？",
      "options": [
        "不需要任何操作",
        "再调用 sort",
        "再调用 find",
        "erase 才能真正删除元素"
      ]
    },
    {
      "id": "c305",
      "type": "choice",
      "q": "std::transform 的作用是？",
      "options": [
        "对区间元素应用函数并写入目标区间",
        "只删除",
        "只排序",
        "只查找"
      ]
    },
    {
      "id": "c306",
      "type": "choice",
      "q": "迭代器失效最常见的原因是什么？",
      "options": [
        "使用了 auto",
        "迭代器被 const 修饰",
        "循环次数太多",
        "容器被修改"
      ]
    },
    {
      "id": "c307",
      "type": "choice",
      "q": "begin() 与 end() 表示什么区间？",
      "options": [
        "左闭右闭",
        "只有 begin 有效",
        "左闭右开的半开区间",
        "左开右闭"
      ]
    },
    {
      "id": "c308",
      "type": "choice",
      "q": "const_iterator 的主要用途是？",
      "options": [
        "扩容容器",
        "只读遍历容器",
        "修改元素",
        "删除元素"
      ]
    },
    {
      "id": "c309",
      "type": "choice",
      "q": "范围 for 循环本质依赖什么？",
      "options": [
        "begin/end 遍历协议",
        "递归调用",
        "动态类型",
        "下标运算"
      ]
    },
    {
      "id": "c310",
      "type": "choice",
      "q": "反向遍历通常使用？",
      "options": [
        "cbegin() 和 cend()",
        "front() 和 back()",
        "begin() 和 end()",
        "rbegin() 和 rend()"
      ]
    },
    {
      "id": "c311",
      "type": "choice",
      "q": "std::optional<T> 表示什么？",
      "options": [
        "只能包含指针",
        "动态数组",
        "一定包含 T",
        "可能包含 T 值，也可能为空"
      ]
    },
    {
      "id": "c312",
      "type": "choice",
      "q": "value_or 的行为是？",
      "options": [
        "总是返回默认值",
        "抛出异常",
        "总是返回值",
        "有值时返回该值，否则返回给定默认值"
      ]
    },
    {
      "id": "c313",
      "type": "choice",
      "q": "std::nullopt 表示？",
      "options": [
        "optional 没有值",
        "零值",
        "空指针",
        "空字符串"
      ]
    },
    {
      "id": "c314",
      "type": "choice",
      "q": "访问 optional 的值前通常应？",
      "options": [
        "检查 has_value()",
        "先 resize",
        "直接调用 value()",
        "先 delete"
      ]
    },
    {
      "id": "c315",
      "type": "choice",
      "q": "optional<T> 与 T* 的主要区别是？",
      "options": [
        "optional 一定分配堆内存",
        "T* 不能为空",
        "optional 是值语义，不表达所有权",
        "optional 只能存指针"
      ]
    },
    {
      "id": "c316",
      "type": "choice",
      "q": "std::variant 表示什么？",
      "options": [
        "只读字符串",
        "线程池",
        "类型安全的联合体",
        "动态数组"
      ]
    },
    {
      "id": "c317",
      "type": "choice",
      "q": "holds_alternative 用于？",
      "options": [
        "删除类型",
        "转换类型",
        "检查 variant 当前是否为某类型",
        "排序类型"
      ]
    },
    {
      "id": "c318",
      "type": "choice",
      "q": "用错误的类型调用 std::get 会？",
      "options": [
        "返回 0",
        "自动转换",
        "编译警告后继续",
        "抛出 bad_variant_access"
      ]
    },
    {
      "id": "c319",
      "type": "choice",
      "q": "std::visit 用于？",
      "options": [
        "复制容器",
        "创建线程",
        "对 variant 当前类型分派访问",
        "抛出异常"
      ]
    },
    {
      "id": "c320",
      "type": "choice",
      "q": "std::monostate 常用于？",
      "options": [
        "表示数组",
        "让 variant 具备可默认构造的空状态",
        "替代所有类型",
        "表示指针"
      ]
    },
    {
      "id": "c321",
      "type": "choice",
      "q": "std::filesystem::path 表示什么？",
      "options": [
        "文件系统路径",
        "文件句柄",
        "目录迭代器",
        "文件内容"
      ]
    },
    {
      "id": "c322",
      "type": "choice",
      "q": "exists 用于？",
      "options": [
        "删除目录",
        "读取文件",
        "检查路径是否存在",
        "创建文件"
      ]
    },
    {
      "id": "c323",
      "type": "choice",
      "q": "create_directories 与 create_directory 的区别是？",
      "options": [
        "两者完全一样",
        "前者只能创建文件",
        "后者会删除目录",
        "前者会创建缺失的多级父目录"
      ]
    },
    {
      "id": "c324",
      "type": "choice",
      "q": "directory_iterator 用于？",
      "options": [
        "排序文件",
        "遍历目录中的条目",
        "创建线程",
        "读取二进制"
      ]
    },
    {
      "id": "c325",
      "type": "choice",
      "q": "filesystem 操作失败时可能抛出？",
      "options": [
        "不会抛异常",
        "bad_alloc",
        "runtime_error 以外的异常",
        "filesystem_error"
      ]
    },
    {
      "id": "c326",
      "type": "choice",
      "q": "std::thread 对象销毁前通常必须？",
      "options": [
        "直接 delete",
        "join 或 detach",
        "调用 run",
        "调用 start"
      ]
    },
    {
      "id": "c327",
      "type": "choice",
      "q": "std::mutex 的主要作用是？",
      "options": [
        "排序容器",
        "分配内存",
        "创建线程",
        "保护共享数据"
      ]
    },
    {
      "id": "c328",
      "type": "choice",
      "q": "std::lock_guard 的特点是？",
      "options": [
        "只能锁一次",
        "不能用于 mutex",
        "RAII 自动加锁和解锁",
        "需要手动解锁"
      ]
    },
    {
      "id": "c329",
      "type": "choice",
      "q": "std::atomic 主要用于？",
      "options": [
        "替代所有锁",
        "序列化对象",
        "管理线程池",
        "无锁的原子操作"
      ]
    },
    {
      "id": "c330",
      "type": "choice",
      "q": "数据竞争是指？",
      "options": [
        "多线程无同步地访问同一内存且至少一个写",
        "线程创建失败",
        "死锁",
        "内存不足"
      ]
    },
    {
      "id": "c331",
      "type": "choice",
      "q": "std::string_view 拥有字符数据吗？",
      "options": [
        "总是复制字符串",
        "不拥有，只引用一段字符",
        "只能存数字",
        "拥有并管理内存"
      ]
    },
    {
      "id": "c332",
      "type": "choice",
      "q": "string_view 的一个常见风险是？",
      "options": [
        "不能遍历",
        "底层字符串销毁后视图悬空",
        "不能比较",
        "不能作为参数"
      ]
    },
    {
      "id": "c333",
      "type": "choice",
      "q": "string_view::substr 返回什么？",
      "options": [
        "迭代器",
        "字符数组",
        "新的 std::string",
        "一个新的 string_view"
      ]
    },
    {
      "id": "c334",
      "type": "choice",
      "q": "string_view 可能不以什么结尾？",
      "options": [
        "空字符",
        "字节",
        "字符",
        "换行"
      ]
    },
    {
      "id": "c335",
      "type": "choice",
      "q": "相比 const std::string&，string_view 的优势是？",
      "options": [
        "支持隐式编码转换",
        "保证线程安全",
        "避免不必要的字符串复制",
        "自动管理内存"
      ]
    },
    {
      "id": "c336",
      "type": "choice",
      "q": "noexcept 表示什么？",
      "options": [
        "函数一定成功",
        "函数只能抛异常",
        "函数承诺不抛异常",
        "函数不能返回"
      ]
    },
    {
      "id": "c337",
      "type": "choice",
      "q": "析构函数通常不应该？",
      "options": [
        "被声明为 virtual",
        "抛出异常",
        "释放资源",
        "调用其他函数"
      ]
    },
    {
      "id": "c338",
      "type": "choice",
      "q": "捕获异常时更推荐的方式是？",
      "options": [
        "只捕获 int",
        "按指针捕获栈对象",
        "按 const 引用捕获",
        "按值捕获所有异常"
      ]
    },
    {
      "id": "c339",
      "type": "choice",
      "q": "RAII 的核心思想是？",
      "options": [
        "手动 new/delete",
        "构造获取资源，析构自动释放",
        "全局变量管理",
        "异常时忽略资源"
      ]
    },
    {
      "id": "c340",
      "type": "choice",
      "q": "异常安全的基本保证通常包括？",
      "options": [
        "自动回滚数据库",
        "所有操作原子",
        "不泄漏资源且对象保持有效",
        "绝不抛异常"
      ]
    },
    {
      "id": "c341",
      "type": "choice",
      "q": "constexpr 函数的特点是可？",
      "options": [
        "自动分配堆内存",
        "只能在运行时执行",
        "不能有参数",
        "在编译期求值"
      ]
    },
    {
      "id": "c342",
      "type": "choice",
      "q": "consteval 要求什么？",
      "options": [
        "可以运行时求值",
        "只能返回 void",
        "必须在编译期求值",
        "不能抛异常"
      ]
    },
    {
      "id": "c343",
      "type": "choice",
      "q": "if constexpr 的作用是？",
      "options": [
        "编译期分支",
        "动态类型转换",
        "异常捕获",
        "运行时循环"
      ]
    },
    {
      "id": "c344",
      "type": "choice",
      "q": "constexpr 变量通常表示？",
      "options": [
        "运行时只读变量",
        "堆对象",
        "线程局部变量",
        "编译期常量"
      ]
    },
    {
      "id": "c345",
      "type": "choice",
      "q": "C++ 中 const 与 constexpr 的核心区别是？",
      "options": [
        "constexpr 只能修饰指针",
        "const 只读，constexpr 强调编译期常量",
        "const 只能用于类",
        "两者完全一样"
      ]
    },
    {
      "id": "c346",
      "type": "choice",
      "q": "steady_clock 最适合？",
      "options": [
        "表示日历日期",
        "设置时区",
        "格式化字符串",
        "测量时间间隔"
      ]
    },
    {
      "id": "c347",
      "type": "choice",
      "q": "std::chrono::duration 表示？",
      "options": [
        "日期",
        "时间点",
        "时间间隔",
        "时区"
      ]
    },
    {
      "id": "c348",
      "type": "choice",
      "q": "time_point 表示？",
      "options": [
        "时区偏移",
        "时间线上的一个点",
        "时间间隔",
        "时钟类型"
      ]
    },
    {
      "id": "c349",
      "type": "choice",
      "q": "sleep_for 的参数是？",
      "options": [
        "duration",
        "time_point",
        "字符串",
        "整数毫秒"
      ]
    },
    {
      "id": "c350",
      "type": "choice",
      "q": "std::chrono::milliseconds 是？",
      "options": [
        "时钟类型",
        "时间单位类型",
        "时间点",
        "格式化器"
      ]
    }
  ],
  "javascript": [
    {
      "id": "js1",
      "type": "choice",
      "q": "typeof null 的结果是：",
      "options": [
        "\"null\"",
        "\"object\"",
        "\"undefined\"",
        "\"boolean\""
      ]
    },
    {
      "id": "js2",
      "type": "fill",
      "q": "声明块级作用域变量、且不允许重复声明使用的关键字是 ____。"
    },
    {
      "id": "js3",
      "type": "choice",
      "q": "表达式 [] + [] 的结果是：",
      "options": [
        "[]",
        "\"\"",
        "0",
        "NaN"
      ]
    },
    {
      "id": "js4",
      "type": "fill",
      "q": "严格相等（不进行类型转换）的运算符是 ____。"
    },
    {
      "id": "js5",
      "type": "choice",
      "q": "async 函数 always 返回：",
      "options": [
        "undefined",
        "Promise",
        "回调",
        "生成器"
      ]
    },
    {
      "id": "js6",
      "type": "fill",
      "q": "声明常量使用的关键字是 ____。"
    },
    {
      "id": "js7",
      "type": "choice",
      "q": "arr.map(fn) 的特点是：",
      "options": [
        "原地修改并返回原数组",
        "返回新数组，长度不变",
        "过滤元素",
        "只返回第一个结果"
      ]
    },
    {
      "id": "js8",
      "type": "fill",
      "q": "判断一个值是否为数组，最可靠的内置方法是 Array.____。"
    },
    {
      "id": "js9",
      "type": "choice",
      "q": "NaN === NaN 的结果是：",
      "options": [
        "true",
        "false",
        "NaN",
        "报错"
      ]
    },
    {
      "id": "js10",
      "type": "fill",
      "q": "ES Module 中导出变量使用的关键字是 ____。"
    },
    {
      "id": "js11",
      "type": "choice",
      "q": "setTimeout(fn, 0) 中的 fn 会：",
      "options": [
        "立刻同步执行",
        "在当前调用栈清空后执行",
        "永远不执行",
        "在页面卸载时执行"
      ]
    },
    {
      "id": "js12",
      "type": "fill",
      "q": "把对象转成 JSON 字符串使用 JSON.____。"
    },
    {
      "id": "js13",
      "type": "choice",
      "q": "arr.filter(fn) 返回：",
      "options": [
        "第一个匹配项",
        "布尔值",
        "符合条件的新数组",
        "原数组"
      ]
    },
    {
      "id": "js14",
      "type": "fill",
      "q": "展开数组 / 对象使用的运算符是三个点，写作 ____。"
    },
    {
      "id": "js15",
      "type": "choice",
      "q": "[] + [] 的结果是：",
      "options": [
        "0",
        "\"\"",
        "NaN",
        "[]"
      ]
    },
    {
      "id": "js16",
      "type": "choice",
      "q": "var 声明的变量：",
      "options": [
        "必须初始化",
        "存在变量提升",
        "是块级作用域",
        "不能重复声明"
      ]
    },
    {
      "id": "js17",
      "type": "choice",
      "q": "let 声明的变量：",
      "options": [
        "可重复声明",
        "存在变量提升到函数",
        "是块级作用域",
        "必须初始化"
      ]
    },
    {
      "id": "js18",
      "type": "choice",
      "q": "const 声明的绑定：",
      "options": [
        "不能是对象",
        "不能重新赋值",
        "只能存数字",
        "值永远不可变"
      ]
    },
    {
      "id": "js19",
      "type": "choice",
      "q": "闭包是指：",
      "options": [
        "函数能访问定义它的词法作用域",
        "对象没有原型",
        "变量自动回收",
        "函数没有返回值"
      ]
    },
    {
      "id": "js20",
      "type": "choice",
      "q": "普通函数的 this 取决于：",
      "options": [
        "定义位置",
        "返回值",
        "调用方式",
        "函数名"
      ]
    },
    {
      "id": "js21",
      "type": "choice",
      "q": "箭头函数的 this：",
      "options": [
        "永远指向 window",
        "指向调用者",
        "继承外层词法作用域",
        "总是 undefined"
      ]
    },
    {
      "id": "js22",
      "type": "choice",
      "q": "async 函数总是返回：",
      "options": [
        "Promise",
        "undefined",
        "生成器",
        "回调"
      ]
    },
    {
      "id": "js23",
      "type": "choice",
      "q": "await 只能合法用在：",
      "options": [
        "任何函数",
        "回调外",
        "循环外",
        "async 函数或模块顶层"
      ]
    },
    {
      "id": "js24",
      "type": "choice",
      "q": "Promise 的微任务通常先于：",
      "options": [
        "setTimeout 宏任务",
        "同步代码",
        "事件监听",
        "页面加载"
      ]
    },
    {
      "id": "js25",
      "type": "choice",
      "q": "arr.map(fn) 返回：",
      "options": [
        "过滤后的数组",
        "第一个结果",
        "等长新数组",
        "原数组"
      ]
    },
    {
      "id": "js26",
      "type": "choice",
      "q": "arr.forEach(fn) 返回：",
      "options": [
        "新数组",
        "布尔值",
        "原数组",
        "undefined"
      ]
    },
    {
      "id": "js27",
      "type": "choice",
      "q": "arr.find(fn) 返回：",
      "options": [
        "索引",
        "新数组",
        "布尔值",
        "第一个匹配元素"
      ]
    },
    {
      "id": "js28",
      "type": "choice",
      "q": "Object.keys(obj) 返回：",
      "options": [
        "可枚举自有属性名数组",
        "键值对数组",
        "原型链所有键",
        "属性值数组"
      ]
    },
    {
      "id": "js29",
      "type": "choice",
      "q": "展开运算符 ... 可用于：",
      "options": [
        "复制/合并数组或对象",
        "声明常量",
        "创建类",
        "捕获异常"
      ]
    },
    {
      "id": "js30",
      "type": "choice",
      "q": "?. 的作用是：",
      "options": [
        "逻辑非",
        "可选链，空值短路",
        "空值合并",
        "强制类型转换"
      ]
    },
    {
      "id": "js31",
      "type": "choice",
      "q": "?? 的作用是：",
      "options": [
        "类型判断",
        "逻辑或",
        "对所有假值提供默认值",
        "仅对 null/undefined 提供默认值"
      ]
    },
    {
      "id": "js32",
      "type": "fill",
      "q": "声明常量的关键字是 ____。"
    },
    {
      "id": "js33",
      "type": "fill",
      "q": "async 函数返回的类型是 ____。"
    },
    {
      "id": "js34",
      "type": "fill",
      "q": "等待 Promise 完成使用关键字 ____。"
    },
    {
      "id": "js35",
      "type": "fill",
      "q": "把 JSON 字符串解析为对象使用 JSON.____。"
    },
    {
      "id": "js36",
      "type": "fill",
      "q": "声明函数的传统关键字是 ____。"
    },
    {
      "id": "js37",
      "type": "fill",
      "q": "箭头函数的符号是 ____。"
    },
    {
      "id": "js38",
      "type": "fill",
      "q": "判断变量类型使用运算符 ____。"
    },
    {
      "id": "js39",
      "type": "fill",
      "q": "判断对象是否为某构造函数的实例使用 ____。"
    },
    {
      "id": "js40",
      "type": "fill",
      "q": "表示空值的字面量是 ____。"
    },
    {
      "id": "js41",
      "type": "fill",
      "q": "表示未定义值的字面量是 ____。"
    },
    {
      "id": "js42",
      "type": "fill",
      "q": "把数组元素连接成字符串使用数组的 ____ 方法。"
    },
    {
      "id": "js43",
      "type": "fill",
      "q": "对数组每个元素执行函数并返回新数组使用 ____。"
    },
    {
      "id": "js44",
      "type": "fill",
      "q": "筛选数组元素使用 ____。"
    },
    {
      "id": "js45",
      "type": "fill",
      "q": "把数组归约为一个值使用 ____。"
    },
    {
      "id": "js46",
      "type": "fill",
      "q": "导入模块使用的关键字是 ____。"
    },
    {
      "id": "js47",
      "type": "fill",
      "q": "导出模块成员使用的关键字是 ____。"
    },
    {
      "id": "js48",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nconsole.log(6 + 2)"
    },
    {
      "id": "js49",
      "type": "choice",
      "q": "执行以下代码，输出是：\nconsole.log(7 + 5)",
      "options": [
        "12",
        "13",
        "75",
        "11"
      ]
    },
    {
      "id": "js50",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nconsole.log(8 + 8)"
    },
    {
      "id": "js51",
      "type": "choice",
      "q": "执行以下代码，输出是：\nconsole.log(9 + 11)",
      "options": [
        "20",
        "911",
        "19",
        "21"
      ]
    },
    {
      "id": "js52",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nconsole.log(10 + 3)"
    },
    {
      "id": "js53",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nconsole.log(8 * 3)"
    },
    {
      "id": "js54",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nconsole.log(10 * 9)"
    },
    {
      "id": "js55",
      "type": "choice",
      "q": "执行以下代码，输出是：\nconsole.log(11 * 12)",
      "options": [
        "132",
        "133",
        "131",
        "23"
      ]
    },
    {
      "id": "js56",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nconsole.log(12 * 4)"
    },
    {
      "id": "js57",
      "type": "choice",
      "q": "执行以下代码，输出是：\nconsole.log(13 * 7)",
      "options": [
        "90",
        "92",
        "20",
        "91"
      ]
    },
    {
      "id": "js58",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nconsole.log(\"A\" + 10 + 4)"
    },
    {
      "id": "js59",
      "type": "choice",
      "q": "执行以下代码，输出是：\nconsole.log(\"A\" + 11 + 7)",
      "options": [
        "A117",
        "18",
        "117",
        "A18"
      ]
    },
    {
      "id": "js60",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nconsole.log(\"A\" + 12 + 10)"
    },
    {
      "id": "js61",
      "type": "choice",
      "q": "执行以下代码，输出是：\nconsole.log(\"A\" + 13 + 2)",
      "options": [
        "15",
        "A132",
        "A15",
        "132"
      ]
    },
    {
      "id": "js62",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nconsole.log(\"A\" + 14 + 5)"
    },
    {
      "id": "js63",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nconsole.log([12, 5].length)"
    },
    {
      "id": "js64",
      "type": "choice",
      "q": "执行以下代码，输出是：\nconsole.log([13, 8].length)",
      "options": [
        "2",
        "3",
        "0",
        "1"
      ]
    },
    {
      "id": "js65",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nconsole.log([14, 11].length)"
    },
    {
      "id": "js66",
      "type": "choice",
      "q": "执行以下代码，输出是：\nconsole.log([15, 3].length)",
      "options": [
        "3",
        "2",
        "0",
        "1"
      ]
    },
    {
      "id": "js67",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nconsole.log([16, 6].length)"
    },
    {
      "id": "js68",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nconsole.log(14 % 6)"
    },
    {
      "id": "js69",
      "type": "choice",
      "q": "执行以下代码，输出是：\nconsole.log(15 % 9)",
      "options": [
        "7",
        "9",
        "6",
        "5"
      ]
    },
    {
      "id": "js70",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nconsole.log(16 % 12)"
    },
    {
      "id": "js71",
      "type": "choice",
      "q": "执行以下代码，输出是：\nconsole.log(17 % 4)",
      "options": [
        "0",
        "1",
        "2",
        "4"
      ]
    },
    {
      "id": "js72",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nconsole.log(18 % 7)"
    },
    {
      "id": "js73",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nconsole.log(Math.max(16, 7))"
    },
    {
      "id": "js74",
      "type": "choice",
      "q": "执行以下代码，输出是：\nconsole.log(Math.max(17, 10))",
      "options": [
        "18",
        "10",
        "17",
        "0"
      ]
    },
    {
      "id": "js75",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nconsole.log(Math.max(18, 2))"
    },
    {
      "id": "js76",
      "type": "choice",
      "q": "执行以下代码，输出是：\nconsole.log(Math.max(19, 5))",
      "options": [
        "20",
        "5",
        "0",
        "19"
      ]
    },
    {
      "id": "js77",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nconsole.log(Math.max(20, 8))"
    },
    {
      "id": "js78",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nconsole.log(Math.min(18, 8))"
    },
    {
      "id": "js79",
      "type": "choice",
      "q": "执行以下代码，输出是：\nconsole.log(Math.min(19, 11))",
      "options": [
        "0",
        "19",
        "11",
        "10"
      ]
    },
    {
      "id": "js80",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nconsole.log(Math.min(20, 3))"
    },
    {
      "id": "js81",
      "type": "choice",
      "q": "执行以下代码，输出是：\nconsole.log(Math.min(21, 6))",
      "options": [
        "6",
        "5",
        "21",
        "0"
      ]
    },
    {
      "id": "js82",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nconsole.log(Math.min(22, 9))"
    },
    {
      "id": "js83",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nconsole.log(20 ** 2)"
    },
    {
      "id": "js84",
      "type": "choice",
      "q": "执行以下代码，输出是：\nconsole.log(21 ** 2)",
      "options": [
        "440",
        "441",
        "42",
        "442"
      ]
    },
    {
      "id": "js85",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nconsole.log(22 ** 2)"
    },
    {
      "id": "js86",
      "type": "choice",
      "q": "执行以下代码，输出是：\nconsole.log(23 ** 2)",
      "options": [
        "530",
        "46",
        "528",
        "529"
      ]
    },
    {
      "id": "js87",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nconsole.log(24 ** 2)"
    },
    {
      "id": "js88",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nconsole.log([22, 10].join(\"-\"))"
    },
    {
      "id": "js89",
      "type": "choice",
      "q": "执行以下代码，输出是：\nconsole.log([23, 2].join(\"-\"))",
      "options": [
        "2-23",
        "[23,2]",
        "23-2",
        "25"
      ]
    },
    {
      "id": "js90",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nconsole.log([24, 5].join(\"-\"))"
    },
    {
      "id": "js91",
      "type": "choice",
      "q": "执行以下代码，输出是：\nconsole.log([25, 8].join(\"-\"))",
      "options": [
        "25-8",
        "33",
        "[25,8]",
        "8-25"
      ]
    },
    {
      "id": "js92",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nconsole.log([26, 11].join(\"-\"))"
    },
    {
      "id": "js93",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nconsole.log(Boolean(24))"
    },
    {
      "id": "js94",
      "type": "choice",
      "q": "执行以下代码，输出是：\nconsole.log(Boolean(25))",
      "options": [
        "0",
        "1",
        "true",
        "false"
      ]
    },
    {
      "id": "js95",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nconsole.log(Boolean(26))"
    },
    {
      "id": "js96",
      "type": "choice",
      "q": "执行以下代码，输出是：\nconsole.log(Boolean(27))",
      "options": [
        "0",
        "true",
        "1",
        "false"
      ]
    },
    {
      "id": "js97",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nconsole.log(Boolean(28))"
    },
    {
      "id": "js98",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nconsole.log(26 > 12)"
    },
    {
      "id": "js99",
      "type": "choice",
      "q": "执行以下代码，输出是：\nconsole.log(27 > 4)",
      "options": [
        "false",
        "0",
        "1",
        "true"
      ]
    },
    {
      "id": "js100",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nconsole.log(28 > 7)"
    },
    {
      "id": "js101",
      "type": "choice",
      "q": "执行以下代码，输出是：\nconsole.log(29 > 10)",
      "options": [
        "1",
        "true",
        "false",
        "0"
      ]
    },
    {
      "id": "js102",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nconsole.log(30 > 2)"
    },
    {
      "id": "js103",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nconsole.log((28 + 2) * 2)"
    },
    {
      "id": "js104",
      "type": "choice",
      "q": "执行以下代码，输出是：\nconsole.log((29 + 5) * 2)",
      "options": [
        "69",
        "备选3",
        "34",
        "68"
      ]
    },
    {
      "id": "js105",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nconsole.log((30 + 8) * 2)"
    },
    {
      "id": "js106",
      "type": "choice",
      "q": "执行以下代码，输出是：\nconsole.log((31 + 11) * 2)",
      "options": [
        "84",
        "42",
        "备选3",
        "85"
      ]
    },
    {
      "id": "js107",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nconsole.log((32 + 3) * 2)"
    },
    {
      "id": "js108",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nconsole.log(Math.abs(30 - 3))"
    },
    {
      "id": "js109",
      "type": "choice",
      "q": "执行以下代码，输出是：\nconsole.log(Math.abs(31 - 6))",
      "options": [
        "26",
        "-25",
        "25",
        "备选3"
      ]
    },
    {
      "id": "js110",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nconsole.log(Math.abs(32 - 9))"
    },
    {
      "id": "js111",
      "type": "choice",
      "q": "执行以下代码，输出是：\nconsole.log(Math.abs(33 - 12))",
      "options": [
        "21",
        "-21",
        "备选3",
        "22"
      ]
    },
    {
      "id": "js112",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nconsole.log(Math.abs(34 - 4))"
    },
    {
      "id": "js113",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nconsole.log(32 - 4)"
    },
    {
      "id": "js114",
      "type": "choice",
      "q": "执行以下代码，输出是：\nconsole.log(33 - 7)",
      "options": [
        "27",
        "-26",
        "40",
        "26"
      ]
    },
    {
      "id": "js115",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nconsole.log(34 - 10)"
    },
    {
      "id": "js116",
      "type": "choice",
      "q": "执行以下代码，输出是：\nconsole.log(35 - 2)",
      "options": [
        "37",
        "33",
        "-33",
        "34"
      ]
    },
    {
      "id": "js117",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nconsole.log(36 - 5)"
    },
    {
      "id": "js118",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nconsole.log(34 + 5 * 2)"
    },
    {
      "id": "js119",
      "type": "choice",
      "q": "执行以下代码，输出是：\nconsole.log(35 + 8 * 2)",
      "options": [
        "43",
        "86",
        "51",
        "52"
      ]
    },
    {
      "id": "js120",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nconsole.log(36 + 11 * 2)"
    },
    {
      "id": "js121",
      "type": "choice",
      "q": "执行以下代码，输出是：\nconsole.log(37 + 3 * 2)",
      "options": [
        "43",
        "40",
        "44",
        "80"
      ]
    },
    {
      "id": "js122",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nconsole.log(38 + 6 * 2)"
    },
    {
      "id": "js123",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nconsole.log(36 * 2 + 6)"
    },
    {
      "id": "js124",
      "type": "choice",
      "q": "执行以下代码，输出是：\nconsole.log(37 * 2 + 9)",
      "options": [
        "83",
        "65",
        "84",
        "55"
      ]
    },
    {
      "id": "js125",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nconsole.log(38 * 2 + 12)"
    },
    {
      "id": "js126",
      "type": "choice",
      "q": "执行以下代码，输出是：\nconsole.log(39 * 2 + 4)",
      "options": [
        "47",
        "82",
        "83",
        "74"
      ]
    },
    {
      "id": "js127",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nconsole.log(40 * 2 + 7)"
    },
    {
      "id": "js128",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nconsole.log(Math.floor((38 + 7) / 2))"
    },
    {
      "id": "js129",
      "type": "choice",
      "q": "执行以下代码，输出是：\nconsole.log(Math.floor((39 + 10) / 2))",
      "options": [
        "23",
        "25",
        "24.5",
        "24"
      ]
    },
    {
      "id": "js130",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nconsole.log(Math.floor((40 + 2) / 2))"
    },
    {
      "id": "js131",
      "type": "choice",
      "q": "执行以下代码，输出是：\nconsole.log(Math.floor((41 + 5) / 2))",
      "options": [
        "24",
        "23",
        "22",
        "23.0"
      ]
    },
    {
      "id": "js132",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nconsole.log(Math.floor((42 + 8) / 2))"
    },
    {
      "id": "js133",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nconsole.log([40, 8, 40].length)"
    },
    {
      "id": "js134",
      "type": "choice",
      "q": "执行以下代码，输出是：\nconsole.log([41, 11, 41].length)",
      "options": [
        "4",
        "3",
        "0",
        "2"
      ]
    },
    {
      "id": "js135",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nconsole.log([42, 3, 42].length)"
    },
    {
      "id": "js136",
      "type": "choice",
      "q": "执行以下代码，输出是：\nconsole.log([43, 6, 43].length)",
      "options": [
        "4",
        "0",
        "2",
        "3"
      ]
    },
    {
      "id": "js137",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nconsole.log([44, 9, 44].length)"
    },
    {
      "id": "js138",
      "type": "choice",
      "q": "执行以下代码，输出是：\nconsole.log(11 + 6)",
      "options": [
        "16",
        "18",
        "17",
        "116"
      ]
    },
    {
      "id": "js139",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nconsole.log(12 + 9)"
    },
    {
      "id": "js140",
      "type": "choice",
      "q": "执行以下代码，输出是：\nconsole.log(13 + 12)",
      "options": [
        "24",
        "1312",
        "26",
        "25"
      ]
    },
    {
      "id": "js141",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nconsole.log(14 + 4)"
    },
    {
      "id": "js142",
      "type": "choice",
      "q": "执行以下代码，输出是：\nconsole.log(15 + 7)",
      "options": [
        "22",
        "157",
        "23",
        "21"
      ]
    },
    {
      "id": "js143",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nconsole.log(16 + 10)"
    },
    {
      "id": "js144",
      "type": "choice",
      "q": "执行以下代码，输出是：\nconsole.log(17 + 2)",
      "options": [
        "20",
        "172",
        "19",
        "18"
      ]
    },
    {
      "id": "js145",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nconsole.log(18 + 5)"
    },
    {
      "id": "js146",
      "type": "choice",
      "q": "执行以下代码，输出是：\nconsole.log(19 + 8)",
      "options": [
        "28",
        "26",
        "27",
        "198"
      ]
    },
    {
      "id": "js147",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nconsole.log(20 + 11)"
    },
    {
      "id": "js148",
      "type": "choice",
      "q": "表达式 2 + 3 * 4 的结果是？",
      "options": [
        "24",
        "20",
        "9",
        "14"
      ]
    },
    {
      "id": "js149",
      "type": "choice",
      "q": "表达式 (2 + 3) * 4 的结果是？",
      "options": [
        "20",
        "9",
        "24",
        "14"
      ]
    },
    {
      "id": "js150",
      "type": "choice",
      "q": "逻辑表达式 true || false && false 的结果是？",
      "options": [
        "false",
        "编译错误",
        "true && false",
        "true"
      ]
    },
    {
      "id": "js151",
      "type": "choice",
      "q": "表达式 10 - 2 * 3 的结果是？",
      "options": [
        "24",
        "8",
        "4",
        "18"
      ]
    },
    {
      "id": "js152",
      "type": "choice",
      "q": "表达式 1 + 2 == 3 在多数语言中先算什么？",
      "options": [
        "== 先于 +",
        "2 == 3",
        "1 + 2",
        "1 + 2 == 3"
      ]
    },
    {
      "id": "js153",
      "type": "choice",
      "q": "把字符串 \"12\" 转成整数，最稳妥的做法是？",
      "options": [
        "直接参与加法",
        "用 toString",
        "显式调用语言提供的解析函数",
        "用 == 比较"
      ]
    },
    {
      "id": "js154",
      "type": "choice",
      "q": "布尔值 true 在很多语言中参与整数运算时通常等于？",
      "options": [
        "0",
        "1",
        "-1",
        "true"
      ]
    },
    {
      "id": "js155",
      "type": "choice",
      "q": "小数 3.9 转成整数时，多数语言的强制转换会？",
      "options": [
        "报错",
        "四舍五入",
        "向上取整",
        "丢弃小数部分"
      ]
    },
    {
      "id": "js156",
      "type": "choice",
      "q": "字符串 \"3.14\" 能直接参与数学运算吗？",
      "options": [
        "需要先解析为数值",
        "只能用于比较",
        "会自动变成 3",
        "可以直接相乘"
      ]
    },
    {
      "id": "js157",
      "type": "choice",
      "q": "哪种转换可能丢失精度？",
      "options": [
        "整数转字符串",
        "布尔转字符串",
        "大整数转浮点数",
        "字符转整数"
      ]
    },
    {
      "id": "js158",
      "type": "choice",
      "q": "值类型变量赋值时通常发生什么？",
      "options": [
        "复制值本身",
        "复制引用",
        "共享同一块内存",
        "只复制类型"
      ]
    },
    {
      "id": "js159",
      "type": "choice",
      "q": "两个引用指向同一个对象时，修改对象内容会？",
      "options": [
        "两边都能观察到变化",
        "编译错误",
        "对象被复制",
        "只有一边变化"
      ]
    },
    {
      "id": "js160",
      "type": "choice",
      "q": "要避免修改原数组，通常应该？",
      "options": [
        "创建副本再修改",
        "使用常量",
        "把数组设为 null",
        "直接修改原数组"
      ]
    },
    {
      "id": "js161",
      "type": "choice",
      "q": "字符串在很多语言中是值语义还是引用语义？",
      "options": [
        "一定是值类型",
        "一定是可变引用",
        "没有区别",
        "通常表现为不可变值语义"
      ]
    },
    {
      "id": "js162",
      "type": "choice",
      "q": "函数接收对象参数后修改其字段，调用方通常会？",
      "options": [
        "得到一份自动副本",
        "看不到任何修改",
        "看到同一对象的修改",
        "编译失败"
      ]
    },
    {
      "id": "js163",
      "type": "choice",
      "q": "块级作用域变量在块结束后通常？",
      "options": [
        "不可再访问",
        "仍然可访问",
        "自动变为常量",
        "自动变成全局"
      ]
    },
    {
      "id": "js164",
      "type": "choice",
      "q": "在函数内部声明的局部变量，函数返回后通常？",
      "options": [
        "随栈帧销毁而失效",
        "自动变成全局",
        "永久保留",
        "变成常量"
      ]
    },
    {
      "id": "js165",
      "type": "choice",
      "q": "全局变量被函数直接读取，通常说明？",
      "options": [
        "函数依赖外部状态",
        "变量是常量",
        "没有副作用",
        "函数是纯函数"
      ]
    },
    {
      "id": "js166",
      "type": "choice",
      "q": "同名变量在内层作用域声明后，外层变量通常？",
      "options": [
        "被删除",
        "变成全局",
        "被内层变量遮蔽",
        "自动同步"
      ]
    },
    {
      "id": "js167",
      "type": "choice",
      "q": "闭包能够访问什么变量？",
      "options": [
        "定义它的外层函数作用域",
        "只有参数",
        "只有常量",
        "只有全局变量"
      ]
    },
    {
      "id": "js168",
      "type": "choice",
      "q": "多数语言中，函数参数默认按什么方式传递？",
      "options": [
        "永远复制整个对象",
        "按值或按引用语义由语言规定",
        "只能传常量",
        "永远按引用"
      ]
    },
    {
      "id": "js169",
      "type": "choice",
      "q": "把数组传给函数后，函数内修改元素，调用方通常？",
      "options": [
        "数组被复制两次",
        "报错",
        "可能看到修改",
        "永远看不到"
      ]
    },
    {
      "id": "js170",
      "type": "choice",
      "q": "纯函数最重要的特征是？",
      "options": [
        "一定返回值",
        "一定没有参数",
        "一定使用全局变量",
        "相同输入得到相同输出且无副作用"
      ]
    },
    {
      "id": "js171",
      "type": "choice",
      "q": "可变默认参数在 Python 中容易造成什么问题？",
      "options": [
        "参数不能省略",
        "函数无法返回",
        "自动深拷贝",
        "多次调用共享同一对象"
      ]
    },
    {
      "id": "js172",
      "type": "choice",
      "q": "函数返回多个值时，很多语言实际返回什么？",
      "options": [
        "一个元组或对象",
        "字符串",
        "多个独立变量",
        "全局变量"
      ]
    },
    {
      "id": "js173",
      "type": "choice",
      "q": "字符串不可变意味着？",
      "options": [
        "不能拼接",
        "不能比较",
        "不能打印",
        "不能原地修改字符"
      ]
    },
    {
      "id": "js174",
      "type": "choice",
      "q": "频繁拼接大量字符串时，通常更推荐？",
      "options": [
        "用布尔值",
        "每次用 + 拼接",
        "使用可变缓冲区/构建器",
        "用数组下标"
      ]
    },
    {
      "id": "js175",
      "type": "choice",
      "q": "字符串比较内容是否相同，通常应使用？",
      "options": [
        "内容比较方法或值比较",
        "长度比较",
        "对象引用比较",
        "首字符比较"
      ]
    },
    {
      "id": "js176",
      "type": "choice",
      "q": "字符串切片通常会？",
      "options": [
        "修改原字符串",
        "删除原字符串",
        "返回字符数组",
        "返回新字符串"
      ]
    },
    {
      "id": "js177",
      "type": "choice",
      "q": "字符串编码问题通常出现在？",
      "options": [
        "数组排序时",
        "循环时",
        "文本与字节互相转换时",
        "整数加法时"
      ]
    },
    {
      "id": "js178",
      "type": "choice",
      "q": "数组和链表相比，随机访问通常？",
      "options": [
        "都不能访问",
        "一样快",
        "链表更快",
        "数组更快"
      ]
    },
    {
      "id": "js179",
      "type": "choice",
      "q": "链表在中间插入元素通常比数组？",
      "options": [
        "更贵",
        "不能插入",
        "更便宜",
        "一样"
      ]
    },
    {
      "id": "js180",
      "type": "choice",
      "q": "动态数组扩容时通常发生什么？",
      "options": [
        "自动变成链表",
        "删除旧元素",
        "申请更大空间并复制元素",
        "原地无限增长"
      ]
    },
    {
      "id": "js181",
      "type": "choice",
      "q": "删除数组中间元素通常需要？",
      "options": [
        "移动后续元素",
        "只改首元素",
        "重新编译",
        "只改长度"
      ]
    },
    {
      "id": "js182",
      "type": "choice",
      "q": "遍历数组时修改长度可能导致？",
      "options": [
        "编译错误",
        "自动扩容",
        "越界或跳过元素",
        "自动排序"
      ]
    },
    {
      "id": "js183",
      "type": "choice",
      "q": "栈的特点是？",
      "options": [
        "后进先出",
        "随机访问",
        "先进先出",
        "双端插入"
      ]
    },
    {
      "id": "js184",
      "type": "choice",
      "q": "队列的特点是？",
      "options": [
        "先进先出",
        "只能删除末尾",
        "随机访问",
        "后进先出"
      ]
    },
    {
      "id": "js185",
      "type": "choice",
      "q": "函数调用栈通常用来保存？",
      "options": [
        "所有对象",
        "全局变量",
        "文件内容",
        "返回地址和局部状态"
      ]
    },
    {
      "id": "js186",
      "type": "choice",
      "q": "用两个栈可以实现？",
      "options": [
        "队列",
        "哈希表",
        "二叉树",
        "图"
      ]
    },
    {
      "id": "js187",
      "type": "choice",
      "q": "广度优先搜索通常使用？",
      "options": [
        "哈希表",
        "堆",
        "队列",
        "栈"
      ]
    },
    {
      "id": "js188",
      "type": "choice",
      "q": "哈希表平均查找时间通常是？",
      "options": [
        "O(1)",
        "O(n log n)",
        "O(n)",
        "O(log n)"
      ]
    },
    {
      "id": "js189",
      "type": "choice",
      "q": "哈希冲突是指？",
      "options": [
        "表为空",
        "值太大",
        "键不存在",
        "不同键映射到同一位置"
      ]
    },
    {
      "id": "js190",
      "type": "choice",
      "q": "哈希表的键通常要求？",
      "options": [
        "必须是字符串",
        "可哈希且相等性稳定",
        "必须唯一",
        "必须是整数"
      ]
    },
    {
      "id": "js191",
      "type": "choice",
      "q": "负载因子过高时通常？",
      "options": [
        "自动排序",
        "扩容并重新分布",
        "停止插入",
        "删除所有键"
      ]
    },
    {
      "id": "js192",
      "type": "choice",
      "q": "哈希表遍历顺序通常？",
      "options": [
        "一定降序",
        "不保证顺序",
        "一定插入序",
        "一定升序"
      ]
    },
    {
      "id": "js193",
      "type": "choice",
      "q": "集合最核心的特性是？",
      "options": [
        "元素不重复",
        "只能存整数",
        "元素可重复",
        "元素有序"
      ]
    },
    {
      "id": "js194",
      "type": "choice",
      "q": "判断元素是否在集合中，平均复杂度通常是？",
      "options": [
        "O(1)",
        "O(log n)",
        "O(n)",
        "O(n log n)"
      ]
    },
    {
      "id": "js195",
      "type": "choice",
      "q": "列表去重且不要求顺序，通常可以用？",
      "options": [
        "队列",
        "栈",
        "集合",
        "字符串"
      ]
    },
    {
      "id": "js196",
      "type": "choice",
      "q": "两个集合求交集，结果是？",
      "options": [
        "所有元素拼接",
        "同时存在于两集合的元素",
        "只在一个集合的元素",
        "空集"
      ]
    },
    {
      "id": "js197",
      "type": "choice",
      "q": "集合中的元素通常要求？",
      "options": [
        "可排序",
        "可哈希",
        "可打印",
        "必须是数字"
      ]
    },
    {
      "id": "js198",
      "type": "choice",
      "q": "稳定排序是指？",
      "options": [
        "排序一定最快",
        "不改变原数组",
        "相等元素相对顺序不变",
        "只能排整数"
      ]
    },
    {
      "id": "js199",
      "type": "choice",
      "q": "比较排序的平均下界通常是？",
      "options": [
        "O(1)",
        "O(n^2)",
        "O(n log n)",
        "O(n)"
      ]
    },
    {
      "id": "js200",
      "type": "choice",
      "q": "已经基本有序的数组，哪种排序通常较快？",
      "options": [
        "插入排序",
        "冒泡排序的最坏情况",
        "计数排序",
        "选择排序"
      ]
    },
    {
      "id": "js201",
      "type": "choice",
      "q": "快速排序最坏时间复杂度是？",
      "options": [
        "O(n^2)",
        "O(log n)",
        "O(n)",
        "O(n log n)"
      ]
    },
    {
      "id": "js202",
      "type": "choice",
      "q": "归并排序通常需要什么额外空间？",
      "options": [
        "O(1)",
        "O(n^2)",
        "O(log n)",
        "O(n)"
      ]
    },
    {
      "id": "js203",
      "type": "choice",
      "q": "二分查找要求数据？",
      "options": [
        "无序且链表",
        "有序且支持随机访问",
        "必须是字符串",
        "必须是哈希表"
      ]
    },
    {
      "id": "js204",
      "type": "choice",
      "q": "二分查找的时间复杂度是？",
      "options": [
        "O(1)",
        "O(n)",
        "O(log n)",
        "O(n log n)"
      ]
    },
    {
      "id": "js205",
      "type": "choice",
      "q": "二分查找中 mid 计算防止溢出的写法常见为？",
      "options": [
        "low + (high-low)/2",
        "high/2",
        "low*high",
        "(low+high)/2 一定安全"
      ]
    },
    {
      "id": "js206",
      "type": "choice",
      "q": "查找第一个大于等于目标的位置，通常用？",
      "options": [
        "哈希查找",
        "下界二分",
        "线性扫描",
        "随机查找"
      ]
    },
    {
      "id": "js207",
      "type": "choice",
      "q": "二分查找失败时，循环通常如何结束？",
      "options": [
        "low == high",
        "mid == 0",
        "数组为空",
        "low > high"
      ]
    },
    {
      "id": "js208",
      "type": "choice",
      "q": "递归函数必须有什么？",
      "options": [
        "终止条件",
        "全局变量",
        "循环",
        "数组"
      ]
    },
    {
      "id": "js209",
      "type": "choice",
      "q": "递归深度过大通常导致？",
      "options": [
        "哈希冲突",
        "磁盘满",
        "栈溢出",
        "排序失败"
      ]
    },
    {
      "id": "js210",
      "type": "choice",
      "q": "尾递归优化的目的是？",
      "options": [
        "自动排序",
        "增加内存",
        "复用栈帧",
        "改变返回值"
      ]
    },
    {
      "id": "js211",
      "type": "choice",
      "q": "用递归求阶乘，递归关系通常是？",
      "options": [
        "n! = n + (n-1)!",
        "n! = 1",
        "n! = n * (n-1)!",
        "n! = n!"
      ]
    },
    {
      "id": "js212",
      "type": "choice",
      "q": "递归和迭代相比，通常？",
      "options": [
        "两者完全等价",
        "递归代码更简洁但栈开销更大",
        "递归一定更快",
        "迭代一定更慢"
      ]
    },
    {
      "id": "js213",
      "type": "choice",
      "q": "时间复杂度描述的是？",
      "options": [
        "内存地址",
        "编译时间",
        "代码行数",
        "输入规模增长时操作数的增长趋势"
      ]
    },
    {
      "id": "js214",
      "type": "choice",
      "q": "O(1) 表示？",
      "options": [
        "常数时间",
        "线性时间",
        "平方时间",
        "对数时间"
      ]
    },
    {
      "id": "js215",
      "type": "choice",
      "q": "O(n^2) 通常出现在？",
      "options": [
        "单次赋值",
        "双重循环",
        "哈希查找",
        "二分查找"
      ]
    },
    {
      "id": "js216",
      "type": "choice",
      "q": "O(log n) 常见于？",
      "options": [
        "双重循环",
        "遍历整个数组",
        "每次把问题规模减半",
        "排序全部元素"
      ]
    },
    {
      "id": "js217",
      "type": "choice",
      "q": "空间复杂度关注？",
      "options": [
        "代码长度",
        "额外使用的内存随规模的增长",
        "变量名长度",
        "运行时间"
      ]
    },
    {
      "id": "js218",
      "type": "choice",
      "q": "try/catch 的主要作用是？",
      "options": [
        "捕获并处理异常",
        "替代循环",
        "自动修改变量",
        "提高运行速度"
      ]
    },
    {
      "id": "js219",
      "type": "choice",
      "q": "finally 块通常？",
      "options": [
        "无论是否异常都会执行",
        "只在成功时执行",
        "从不执行",
        "只在失败时执行"
      ]
    },
    {
      "id": "js220",
      "type": "choice",
      "q": "抛出异常后，当前函数通常？",
      "options": [
        "自动重试",
        "立即中断并向上传播",
        "继续执行下一行",
        "返回值 0"
      ]
    },
    {
      "id": "js221",
      "type": "choice",
      "q": "捕获异常时应该？",
      "options": [
        "捕获后不记录",
        "永远不捕获",
        "只捕获能处理的具体类型",
        "捕获所有异常并忽略"
      ]
    },
    {
      "id": "js222",
      "type": "choice",
      "q": "资源清理更适合放在？",
      "options": [
        "全局变量",
        "注释里",
        "循环外",
        "finally 或 try-with-resources"
      ]
    },
    {
      "id": "js223",
      "type": "choice",
      "q": "封装的主要目的是？",
      "options": [
        "让代码更长",
        "禁止测试",
        "隐藏实现细节并暴露稳定接口",
        "取消继承"
      ]
    },
    {
      "id": "js224",
      "type": "choice",
      "q": "继承的主要风险是？",
      "options": [
        "不能创建对象",
        "不能调用方法",
        "不能复用代码",
        "子类与父类强耦合"
      ]
    },
    {
      "id": "js225",
      "type": "choice",
      "q": "接口通常描述？",
      "options": [
        "内存地址",
        "具体字段布局",
        "编译命令",
        "行为契约"
      ]
    },
    {
      "id": "js226",
      "type": "choice",
      "q": "多态允许？",
      "options": [
        "所有对象相同",
        "取消类型",
        "只能一个类",
        "同一接口在不同对象上有不同实现"
      ]
    },
    {
      "id": "js227",
      "type": "choice",
      "q": "抽象类的特点是？",
      "options": [
        "不能有任何方法",
        "不能被子类继承",
        "可以有抽象方法，也可以有实现",
        "必须全是抽象方法"
      ]
    },
    {
      "id": "js228",
      "type": "choice",
      "q": "private 访问控制通常表示？",
      "options": [
        "仅子类可访问",
        "仅类内部可访问",
        "任何地方可访问",
        "仅同包可访问"
      ]
    },
    {
      "id": "js229",
      "type": "choice",
      "q": "public 通常表示？",
      "options": [
        "仅包内",
        "仅类内部",
        "仅子类",
        "对外公开"
      ]
    },
    {
      "id": "js230",
      "type": "choice",
      "q": "protected 通常允许？",
      "options": [
        "仅类内部",
        "子类和同包/类内访问",
        "仅全局",
        "任何地方"
      ]
    },
    {
      "id": "js231",
      "type": "choice",
      "q": "把字段设为 private 并提供 getter/setter 的好处是？",
      "options": [
        "一定更快",
        "禁止序列化",
        "减少代码行数",
        "可以控制读写和校验"
      ]
    },
    {
      "id": "js232",
      "type": "choice",
      "q": "包级/模块级可见性通常用于？",
      "options": [
        "同模块协作",
        "禁止测试",
        "全局广播",
        "跨公网访问"
      ]
    },
    {
      "id": "js233",
      "type": "choice",
      "q": "不可变对象为什么通常更安全？",
      "options": [
        "状态不会被并发修改",
        "自动加锁",
        "一定更快",
        "不需要内存"
      ]
    },
    {
      "id": "js234",
      "type": "choice",
      "q": "竞态条件通常发生在？",
      "options": [
        "只读常量",
        "多个线程同时读写共享状态",
        "单线程循环",
        "编译阶段"
      ]
    },
    {
      "id": "js235",
      "type": "choice",
      "q": "锁的主要代价是？",
      "options": [
        "增加内存地址",
        "自动排序",
        "可能阻塞和降低并发",
        "改变类型"
      ]
    },
    {
      "id": "js236",
      "type": "choice",
      "q": "死锁通常需要？",
      "options": [
        "多个锁与不一致的获取顺序",
        "无共享状态",
        "一个线程",
        "只读数据"
      ]
    },
    {
      "id": "js237",
      "type": "choice",
      "q": "原子操作的意义是？",
      "options": [
        "只能用于整数",
        "不可被中断的读改写",
        "自动扩容",
        "一定比锁慢"
      ]
    },
    {
      "id": "js238",
      "type": "choice",
      "q": "异步操作的主要目的是？",
      "options": [
        "减少代码行数",
        "避免阻塞等待 I/O",
        "提高单次 CPU 运算速度",
        "自动并行所有代码"
      ]
    },
    {
      "id": "js239",
      "type": "choice",
      "q": "Promise/Future 通常表示？",
      "options": [
        "未来才会完成的结果",
        "一个锁",
        "已经完成的值",
        "一个线程"
      ]
    },
    {
      "id": "js240",
      "type": "choice",
      "q": "async/await 的本质通常是？",
      "options": [
        "新线程",
        "新进程",
        "语法糖，基于 Promise/协程",
        "数据库"
      ]
    },
    {
      "id": "js241",
      "type": "choice",
      "q": "事件循环主要负责？",
      "options": [
        "调度回调/任务队列",
        "管理磁盘",
        "编译代码",
        "分配内存"
      ]
    },
    {
      "id": "js242",
      "type": "choice",
      "q": "并发不等于并行，因为？",
      "options": [
        "并发是任务交替推进，并行是同时执行",
        "并行一定更慢",
        "两者相同",
        "并发一定更快"
      ]
    },
    {
      "id": "js243",
      "type": "choice",
      "q": "单元测试主要验证？",
      "options": [
        "整个系统性能",
        "最小可测试单元的行为",
        "部署脚本",
        "用户界面颜色"
      ]
    },
    {
      "id": "js244",
      "type": "choice",
      "q": "断言的作用是？",
      "options": [
        "编译代码",
        "启动服务",
        "检查实际结果是否符合预期",
        "打印日志"
      ]
    },
    {
      "id": "js245",
      "type": "choice",
      "q": "回归测试的目的是？",
      "options": [
        "防止旧功能被新改动破坏",
        "提高编译速度",
        "减少代码行数",
        "替代文档"
      ]
    },
    {
      "id": "js246",
      "type": "choice",
      "q": "测试覆盖率衡量？",
      "options": [
        "内存占用",
        "被测试执行的代码比例",
        "运行速度",
        "代码质量全部"
      ]
    },
    {
      "id": "js247",
      "type": "choice",
      "q": "可重复测试要求？",
      "options": [
        "环境、数据、步骤可控",
        "依赖生产数据",
        "每次随机失败",
        "依赖人工点击"
      ]
    },
    {
      "id": "js248",
      "type": "choice",
      "q": "算法复杂度比常数优化更重要的是？",
      "options": [
        "使用更短的类型名",
        "改变变量名",
        "减少一行代码",
        "选择正确的增长阶"
      ]
    },
    {
      "id": "js249",
      "type": "choice",
      "q": "缓存通常用于？",
      "options": [
        "自动修复 bug",
        "减少重复计算或访问",
        "替代算法",
        "增加内存占用作为目的"
      ]
    },
    {
      "id": "js250",
      "type": "choice",
      "q": "过早优化通常的问题？",
      "options": [
        "一定提升性能",
        "增加复杂度但收益不明确",
        "没有影响",
        "一定降低性能"
      ]
    },
    {
      "id": "js251",
      "type": "choice",
      "q": "JavaScript 中 Promise.then 回调通常属于？",
      "options": [
        "同步任务",
        "微任务",
        "宏任务",
        "渲染任务"
      ]
    },
    {
      "id": "js252",
      "type": "choice",
      "q": "setTimeout 回调通常属于？",
      "options": [
        "微任务优先",
        "同步任务",
        "微任务",
        "宏任务"
      ]
    },
    {
      "id": "js253",
      "type": "choice",
      "q": "事件循环在一轮中通常先执行？",
      "options": [
        "所有微任务再执行下一个宏任务",
        "随机任务",
        "只执行同步代码",
        "所有宏任务再微任务"
      ]
    },
    {
      "id": "js254",
      "type": "choice",
      "q": "async 函数中 await 之后的代码通常？",
      "options": [
        "同步立即执行",
        "永不执行",
        "进入宏任务",
        "作为微任务继续"
      ]
    },
    {
      "id": "js255",
      "type": "choice",
      "q": "微任务过多可能导致？",
      "options": [
        "自动并行",
        "清空调用栈",
        "阻塞渲染和后续宏任务",
        "自动扩容"
      ]
    },
    {
      "id": "js256",
      "type": "choice",
      "q": "JavaScript 闭包捕获的是？",
      "options": [
        "词法作用域中的变量绑定",
        "函数参数类型",
        "变量值的快照",
        "全局对象"
      ]
    },
    {
      "id": "js257",
      "type": "choice",
      "q": "var 在 for 循环中创建的闭包常见问题是？",
      "options": [
        "无法访问变量",
        "每个闭包独立副本",
        "自动加锁",
        "多个闭包共享同一个变量"
      ]
    },
    {
      "id": "js258",
      "type": "choice",
      "q": "闭包可以用来实现？",
      "options": [
        "跨域请求",
        "编译优化",
        "私有状态",
        "垃圾回收"
      ]
    },
    {
      "id": "js259",
      "type": "choice",
      "q": "闭包可能导致内存泄漏，因为？",
      "options": [
        "它复制全局变量",
        "它自动创建定时器",
        "它禁止 GC",
        "它可能持有外部变量的引用"
      ]
    },
    {
      "id": "js260",
      "type": "choice",
      "q": "返回内部函数时，外部函数已经返回，内部函数仍能？",
      "options": [
        "访问外部函数作用域变量",
        "自动重建作用域",
        "读取磁盘",
        "访问不存在的变量"
      ]
    },
    {
      "id": "js261",
      "type": "choice",
      "q": "JavaScript 对象属性查找会沿着？",
      "options": [
        "原型链向上查找",
        "事件队列",
        "数组索引",
        "调用栈"
      ]
    },
    {
      "id": "js262",
      "type": "choice",
      "q": "函数的 prototype 属性主要用于？",
      "options": [
        "保存参数",
        "构造函数创建实例时作为原型",
        "保存返回值",
        "保存函数名"
      ]
    },
    {
      "id": "js263",
      "type": "choice",
      "q": "Object.getPrototypeOf(obj) 返回？",
      "options": [
        "对象的原型",
        "构造函数",
        "属性数组",
        "对象自身"
      ]
    },
    {
      "id": "js264",
      "type": "choice",
      "q": "class extends 在底层通常基于？",
      "options": [
        "原型继承",
        "闭包",
        "宏任务",
        "复制构造函数"
      ]
    },
    {
      "id": "js265",
      "type": "choice",
      "q": "hasOwnProperty 用于判断？",
      "options": [
        "原型链上是否存在",
        "属性是否可枚举",
        "属性是否属于对象自身",
        "属性是否为字符串"
      ]
    },
    {
      "id": "js266",
      "type": "choice",
      "q": "普通函数作为对象方法调用时，this 通常指向？",
      "options": [
        "全局对象",
        "函数本身",
        "调用它的对象",
        "undefined 总是"
      ]
    },
    {
      "id": "js267",
      "type": "choice",
      "q": "箭头函数的 this 取决于？",
      "options": [
        "定义时外层作用域",
        "调用方式",
        "call 参数",
        "new 绑定"
      ]
    },
    {
      "id": "js268",
      "type": "choice",
      "q": "单独调用普通函数（非严格模式）时 this 通常是？",
      "options": [
        "undefined",
        "函数自身",
        "null",
        "全局对象"
      ]
    },
    {
      "id": "js269",
      "type": "choice",
      "q": "fn.call(obj) 的作用是？",
      "options": [
        "创建新函数",
        "异步调用",
        "复制 obj",
        "把 this 绑定为 obj 并调用"
      ]
    },
    {
      "id": "js270",
      "type": "choice",
      "q": "new 调用构造函数时 this 指向？",
      "options": [
        "原型对象",
        "新创建的实例",
        "全局对象",
        "构造函数本身"
      ]
    },
    {
      "id": "js271",
      "type": "choice",
      "q": "Promise.all 的行为是？",
      "options": [
        "等待全部完成并忽略失败",
        "全部成功才成功，任一失败即失败",
        "只返回第一个结果",
        "第一个成功即成功"
      ]
    },
    {
      "id": "js272",
      "type": "choice",
      "q": "Promise.allSettled 的行为是？",
      "options": [
        "等待全部完成并返回每个结果状态",
        "只返回成功值",
        "任一失败即失败",
        "第一个成功即返回"
      ]
    },
    {
      "id": "js273",
      "type": "choice",
      "q": "Promise.race 的行为是？",
      "options": [
        "只接受同步值",
        "等待全部",
        "返回数组",
        "第一个 settled 的结果决定结果"
      ]
    },
    {
      "id": "js274",
      "type": "choice",
      "q": "Promise.any 的行为是？",
      "options": [
        "第一个 fulfilled 成功，全部 reject 才失败",
        "等待全部",
        "第一个 reject 即失败",
        "返回所有值"
      ]
    },
    {
      "id": "js275",
      "type": "choice",
      "q": "Promise.all 返回结果的顺序通常？",
      "options": [
        "与输入 Promise 顺序一致",
        "按长度排序",
        "随机",
        "按完成时间排序"
      ]
    },
    {
      "id": "js276",
      "type": "choice",
      "q": "ES Module 中导出默认值使用？",
      "options": [
        "module.exports",
        "export =",
        "exports.default",
        "export default"
      ]
    },
    {
      "id": "js277",
      "type": "choice",
      "q": "import 语句通常必须位于？",
      "options": [
        "模块顶层",
        "循环内",
        "if 块内",
        "函数内部任意位置"
      ]
    },
    {
      "id": "js278",
      "type": "choice",
      "q": "动态 import() 返回？",
      "options": [
        "undefined",
        "Promise",
        "字符串",
        "模块对象本身"
      ]
    },
    {
      "id": "js279",
      "type": "choice",
      "q": "ES Module 的 import 绑定通常是？",
      "options": [
        "可重新赋值的副本",
        "字符串",
        "深拷贝",
        "只读活绑定"
      ]
    },
    {
      "id": "js280",
      "type": "choice",
      "q": "在浏览器中使用 ES Module 通常需要？",
      "options": [
        "script type=\"module\"",
        "link rel=module",
        "style type=module",
        "script type=\"text/javascript\""
      ]
    },
    {
      "id": "js281",
      "type": "choice",
      "q": "const [a,b] = [1,2] 中 b 是？",
      "options": [
        "2",
        "undefined",
        "数组",
        "1"
      ]
    },
    {
      "id": "js282",
      "type": "choice",
      "q": "const {x: y} = {x:1} 中 y 是？",
      "options": [
        "x",
        "undefined",
        "1",
        "对象"
      ]
    },
    {
      "id": "js283",
      "type": "choice",
      "q": "解构默认值何时生效？",
      "options": [
        "值为 null 时",
        "总是",
        "值为 0 时",
        "对应值严格为 undefined 时"
      ]
    },
    {
      "id": "js284",
      "type": "choice",
      "q": "对象解构中的 ...rest 会？",
      "options": [
        "收集剩余属性",
        "创建数组",
        "删除属性",
        "复制原型"
      ]
    },
    {
      "id": "js285",
      "type": "choice",
      "q": "嵌套解构 const {a:{b}} = obj 要求？",
      "options": [
        "a 必须是数字",
        "obj.a 存在且可解构",
        "b 必须是字符串",
        "obj 必须是数组"
      ]
    },
    {
      "id": "js286",
      "type": "choice",
      "q": "obj?.a 在 obj 为 null/undefined 时返回？",
      "options": [
        "null",
        "undefined",
        "报错",
        "0"
      ]
    },
    {
      "id": "js287",
      "type": "choice",
      "q": "a ?? b 在 a 为什么时返回 b？",
      "options": [
        "任何假值",
        "null 或 undefined",
        "0 或空字符串",
        "只有 undefined"
      ]
    },
    {
      "id": "js288",
      "type": "choice",
      "q": "a || b 与 a ?? b 的关键区别是？",
      "options": [
        "?? 会替换 false",
        "|| 会把 0、\"\" 等假值也替换",
        "|| 只认 null",
        "完全相同"
      ]
    },
    {
      "id": "js289",
      "type": "choice",
      "q": "obj?.fn?.() 的作用是？",
      "options": [
        "删除方法",
        "安全调用可能不存在的方法",
        "创建函数",
        "同步阻塞"
      ]
    },
    {
      "id": "js290",
      "type": "choice",
      "q": "可选链可以用于赋值左侧吗？",
      "options": [
        "不可以",
        "只能用于数组",
        "可以任意赋值",
        "只能用于数字"
      ]
    },
    {
      "id": "js291",
      "type": "choice",
      "q": "JavaScript Map 的 key 可以是？",
      "options": [
        "只能是 Symbol",
        "只能是数字",
        "只能是字符串",
        "任意类型"
      ]
    },
    {
      "id": "js292",
      "type": "choice",
      "q": "Map 相比普通对象，直接获取元素个数使用？",
      "options": [
        "Object.length",
        "map.length",
        "map.size",
        "map.count"
      ]
    },
    {
      "id": "js293",
      "type": "choice",
      "q": "普通对象的属性键通常会被转换为什么？",
      "options": [
        "布尔",
        "数字",
        "字符串或 Symbol",
        "对象"
      ]
    },
    {
      "id": "js294",
      "type": "choice",
      "q": "Map 的迭代顺序通常是？",
      "options": [
        "哈希顺序",
        "字母顺序",
        "随机",
        "插入顺序"
      ]
    },
    {
      "id": "js295",
      "type": "choice",
      "q": "WeakMap 的 key 必须是？",
      "options": [
        "字符串",
        "任意值",
        "对象",
        "数字"
      ]
    },
    {
      "id": "js296",
      "type": "choice",
      "q": "async 函数总是返回？",
      "options": [
        "普通值",
        "生成器",
        "回调",
        "Promise"
      ]
    },
    {
      "id": "js297",
      "type": "choice",
      "q": "await 一个 rejected Promise 会？",
      "options": [
        "抛出异常",
        "自动重试",
        "忽略",
        "返回 undefined"
      ]
    },
    {
      "id": "js298",
      "type": "choice",
      "q": "在 async 函数中用 try/catch 可以捕获？",
      "options": [
        "await 的拒绝",
        "所有同步异常和 await 拒绝",
        "只能捕获语法错误",
        "只能捕获同步"
      ]
    },
    {
      "id": "js299",
      "type": "choice",
      "q": "要并行等待多个独立 Promise，通常用？",
      "options": [
        "setTimeout",
        "try/catch",
        "Promise.all",
        "for 循环逐个 await"
      ]
    },
    {
      "id": "js300",
      "type": "choice",
      "q": "await 放在普通函数中会？",
      "options": [
        "语法错误",
        "返回 Promise",
        "自动异步",
        "阻塞线程"
      ]
    },
    {
      "id": "js301",
      "type": "choice",
      "q": "DOM 事件冒泡的方向是？",
      "options": [
        "随机方向",
        "只在目标触发",
        "从目标元素向上到祖先",
        "从祖先向下到目标"
      ]
    },
    {
      "id": "js302",
      "type": "choice",
      "q": "preventDefault 的作用是？",
      "options": [
        "删除事件监听器",
        "停止页面渲染",
        "阻止事件传播",
        "阻止事件的默认行为"
      ]
    },
    {
      "id": "js303",
      "type": "choice",
      "q": "stopPropagation 的作用是？",
      "options": [
        "取消 Promise",
        "阻止事件继续传播",
        "阻止默认行为",
        "清空事件队列"
      ]
    },
    {
      "id": "js304",
      "type": "choice",
      "q": "addEventListener 的第三个参数可以是？",
      "options": [
        "选项对象，如 capture/once/passive",
        "只能是字符串",
        "只能是布尔值",
        "只能是数字"
      ]
    },
    {
      "id": "js305",
      "type": "choice",
      "q": "事件委托通常利用什么机制？",
      "options": [
        "事件冒泡",
        "垃圾回收",
        "事件捕获",
        "同步阻塞"
      ]
    },
    {
      "id": "js306",
      "type": "choice",
      "q": "fetch 返回什么？",
      "options": [
        "XMLHttpRequest",
        "Promise<Response>",
        "Promise<string>",
        "Response 对象"
      ]
    },
    {
      "id": "js307",
      "type": "choice",
      "q": "Response.ok 表示什么？",
      "options": [
        "HTTP 状态码在 200-299",
        "跨域成功",
        "响应体为空",
        "请求一定成功解析"
      ]
    },
    {
      "id": "js308",
      "type": "choice",
      "q": "AbortController 用于？",
      "options": [
        "缓存响应",
        "取消 fetch 请求",
        "解析 JSON",
        "设置请求头"
      ]
    },
    {
      "id": "js309",
      "type": "choice",
      "q": "response.json() 返回什么？",
      "options": [
        "Response",
        "Promise",
        "普通对象",
        "字符串"
      ]
    },
    {
      "id": "js310",
      "type": "choice",
      "q": "fetch 遇到 HTTP 404 时通常？",
      "options": [
        "自动 reject",
        "返回 null",
        "Promise 仍 resolve，需要检查 ok/status",
        "抛出 JSON 错误"
      ]
    },
    {
      "id": "js311",
      "type": "choice",
      "q": "localStorage 存储的值类型是？",
      "options": [
        "数字",
        "二进制",
        "任意对象",
        "字符串"
      ]
    },
    {
      "id": "js312",
      "type": "choice",
      "q": "把对象存入 localStorage 通常应？",
      "options": [
        "使用 Array.from",
        "直接赋值对象",
        "先 JSON.stringify",
        "使用 parseInt"
      ]
    },
    {
      "id": "js313",
      "type": "choice",
      "q": "storage 事件何时触发？",
      "options": [
        "页面刷新时",
        "其他同源窗口修改存储时",
        "任何网络请求时",
        "当前窗口写入时"
      ]
    },
    {
      "id": "js314",
      "type": "choice",
      "q": "sessionStorage 的生命周期通常是？",
      "options": [
        "当前标签页会话",
        "浏览器所有标签共享",
        "永久保存",
        "只在服务器端"
      ]
    },
    {
      "id": "js315",
      "type": "choice",
      "q": "localStorage 超出配额时通常会？",
      "options": [
        "自动扩容",
        "抛出 QuotaExceededError",
        "删除旧数据",
        "返回 false"
      ]
    },
    {
      "id": "js316",
      "type": "choice",
      "q": "一个模块最多可以有多少个 export default？",
      "options": [
        "一个",
        "两个",
        "只能零个",
        "任意多个"
      ]
    },
    {
      "id": "js317",
      "type": "choice",
      "q": "ES module 的 import 绑定通常是？",
      "options": [
        "只读的 live binding",
        "深拷贝",
        "可重新赋值的副本",
        "函数引用"
      ]
    },
    {
      "id": "js318",
      "type": "choice",
      "q": "动态 import() 返回什么？",
      "options": [
        "布尔值",
        "字符串",
        "Promise",
        "模块对象"
      ]
    },
    {
      "id": "js319",
      "type": "choice",
      "q": "top-level await 允许在什么位置使用？",
      "options": [
        "模块顶层",
        "只有事件回调",
        "任何代码块内",
        "普通函数内"
      ]
    },
    {
      "id": "js320",
      "type": "choice",
      "q": "ES module 的顶层作用域默认是？",
      "options": [
        "全局作用域",
        "模块局部，不污染全局",
        "函数作用域",
        "块级作用域"
      ]
    },
    {
      "id": "js321",
      "type": "choice",
      "q": "extends 关键字用于？",
      "options": [
        "导出模块",
        "定义常量",
        "继承父类",
        "创建接口"
      ]
    },
    {
      "id": "js322",
      "type": "choice",
      "q": "构造函数中的 super() 用于？",
      "options": [
        "绑定事件",
        "创建私有字段",
        "调用父类构造函数",
        "删除属性"
      ]
    },
    {
      "id": "js323",
      "type": "choice",
      "q": "JavaScript 私有字段的语法是？",
      "options": [
        "name$",
        "_name",
        "#name",
        "private name"
      ]
    },
    {
      "id": "js324",
      "type": "choice",
      "q": "static 方法属于？",
      "options": [
        "类本身",
        "实例",
        "全局对象",
        "原型链上的实例"
      ]
    },
    {
      "id": "js325",
      "type": "choice",
      "q": "类方法中的 this 取决于？",
      "options": [
        "类名",
        "变量类型",
        "文件路径",
        "调用方式和绑定"
      ]
    },
    {
      "id": "js326",
      "type": "choice",
      "q": "function* 定义的是什么？",
      "options": [
        "构造函数",
        "普通函数",
        "异步函数",
        "生成器函数"
      ]
    },
    {
      "id": "js327",
      "type": "choice",
      "q": "yield 的作用是？",
      "options": [
        "创建 Promise",
        "暂停函数并产出一个值",
        "抛出异常",
        "终止程序"
      ]
    },
    {
      "id": "js328",
      "type": "choice",
      "q": "generator.next() 返回什么？",
      "options": [
        "只返回值",
        "Promise",
        "包含 value 和 done 的对象",
        "布尔值"
      ]
    },
    {
      "id": "js329",
      "type": "choice",
      "q": "for-of 可以遍历什么？",
      "options": [
        "只有字符串",
        "只有数组",
        "所有对象",
        "可迭代对象"
      ]
    },
    {
      "id": "js330",
      "type": "choice",
      "q": "生成器函数调用后立即执行完吗？",
      "options": [
        "会立即执行完",
        "会创建线程",
        "会阻塞事件循环",
        "不会，返回迭代器，逐步执行"
      ]
    },
    {
      "id": "js331",
      "type": "choice",
      "q": "Uint8Array 的每个元素范围是？",
      "options": [
        "-128 到 127",
        "0 到 65535",
        "0 到 255",
        "任意浮点数"
      ]
    },
    {
      "id": "js332",
      "type": "choice",
      "q": "ArrayBuffer 表示什么？",
      "options": [
        "字符串",
        "普通对象数组",
        "原始二进制缓冲区",
        "Promise"
      ]
    },
    {
      "id": "js333",
      "type": "choice",
      "q": "TypedArray 的 byteLength 表示？",
      "options": [
        "元素个数",
        "字节长度",
        "比特数",
        "内存地址"
      ]
    },
    {
      "id": "js334",
      "type": "choice",
      "q": "DataView 的主要用途是？",
      "options": [
        "创建 DOM",
        "按指定字节序读写缓冲区",
        "自动排序",
        "解析 JSON"
      ]
    },
    {
      "id": "js335",
      "type": "choice",
      "q": "TypedArray 与普通数组的关键区别是？",
      "options": [
        "定长且元素类型固定",
        "只能存字符串",
        "不能遍历",
        "不能使用下标"
      ]
    },
    {
      "id": "js336",
      "type": "choice",
      "q": "Intl.NumberFormat 用于？",
      "options": [
        "创建定时器",
        "本地化数字格式",
        "解析 JSON",
        "排序数组"
      ]
    },
    {
      "id": "js337",
      "type": "choice",
      "q": "Intl.DateTimeFormat 用于？",
      "options": [
        "设置系统时区",
        "本地化日期时间格式",
        "创建 Date",
        "计算时间差"
      ]
    },
    {
      "id": "js338",
      "type": "choice",
      "q": "locale 参数通常是什么？",
      "options": [
        "语言地区标签，如 zh-CN",
        "时区偏移",
        "数字",
        "文件路径"
      ]
    },
    {
      "id": "js339",
      "type": "choice",
      "q": "使用 currency 选项时通常还需要？",
      "options": [
        "timeZone",
        "notation",
        "unit",
        "currency 货币代码"
      ]
    },
    {
      "id": "js340",
      "type": "choice",
      "q": "Intl.RelativeTimeFormat 用于？",
      "options": [
        "相对时间表达",
        "绝对日期",
        "数字排序",
        "货币换算"
      ]
    },
    {
      "id": "js341",
      "type": "choice",
      "q": "try/catch 主要捕获什么？",
      "options": [
        "同步异常",
        "网络断开",
        "所有异步错误",
        "语法错误"
      ]
    },
    {
      "id": "js342",
      "type": "choice",
      "q": "finally 块通常何时执行？",
      "options": [
        "只在成功时",
        "只在失败时",
        "无论是否抛出异常都会执行",
        "从不执行"
      ]
    },
    {
      "id": "js343",
      "type": "choice",
      "q": "Error.cause 用于？",
      "options": [
        "阻止抛出",
        "设置状态码",
        "格式化堆栈",
        "保留原始错误信息"
      ]
    },
    {
      "id": "js344",
      "type": "choice",
      "q": "async 函数中抛出的错误会变成？",
      "options": [
        "全局变量",
        "警告",
        "同步异常",
        "被拒绝的 Promise"
      ]
    },
    {
      "id": "js345",
      "type": "choice",
      "q": "throw 可以抛出什么？",
      "options": [
        "任意值，通常使用 Error",
        "只能是数字",
        "只能是 Error 子类",
        "只能是字符串"
      ]
    },
    {
      "id": "js346",
      "type": "choice",
      "q": "好的单元测试应该？",
      "options": [
        "隔离依赖且可重复",
        "依赖生产数据库",
        "每次随机结果",
        "必须人工点击"
      ]
    },
    {
      "id": "js347",
      "type": "choice",
      "q": "mock 的主要用途是？",
      "options": [
        "提高代码覆盖率数字",
        "替代外部依赖",
        "替代所有函数",
        "删除断言"
      ]
    },
    {
      "id": "js348",
      "type": "choice",
      "q": "异步测试通常应该？",
      "options": [
        "不写断言",
        "使用 setTimeout 固定等待",
        "忽略 Promise",
        "返回或 await Promise"
      ]
    },
    {
      "id": "js349",
      "type": "choice",
      "q": "断言失败通常会导致？",
      "options": [
        "测试失败并抛出错误",
        "程序退出",
        "删除测试文件",
        "测试自动通过"
      ]
    },
    {
      "id": "js350",
      "type": "choice",
      "q": "测试覆盖率衡量的是？",
      "options": [
        "代码质量的全部",
        "内存占用",
        "运行速度",
        "代码被测试执行的比例"
      ]
    }
  ]
};

  const CODE = {
  "java": [
    {
      "id": "jc1",
      "title": "平方序列",
      "difficulty": "入门",
      "prompt": "使用循环输出 1 到 5 每个数字及其平方，每行一个，数字之间用一个空格分隔。",
      "target": "1 1\n2 4\n3 9\n4 16\n5 25",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "System.out"
      ],
      "hint": "for (int i = 1; i <= 5; i++)，输出 i 和 i * i。"
    },
    {
      "id": "jc2",
      "title": "数组统计",
      "difficulty": "基础",
      "prompt": "定义数组 {1, 2, 3, 4, 5}，计算总和与平均值，按下面格式输出（平均值保留一位小数）。",
      "target": "Sum: 15\nAvg: 3.0",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        int[] nums = {1, 2, 3, 4, 5};\n        // 计算 sum 与 avg 并输出\n        \n    }\n}",
      "keywords": [
        "for",
        "System.out",
        "double"
      ],
      "hint": "平均值要用 double 计算，避免整数除法。"
    },
    {
      "id": "jc3",
      "title": "字符串反转",
      "difficulty": "基础",
      "prompt": "把字符串 \"hello\" 反转后输出，不要使用 StringBuilder.reverse()。",
      "target": "olleh",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        String s = \"hello\";\n        // 用循环反转\n        \n    }\n}",
      "keywords": [
        "for",
        "charAt",
        "System.out"
      ],
      "hint": "从 s.length() - 1 倒着取字符。"
    },
    {
      "id": "jc4",
      "title": "FizzBuzz",
      "difficulty": "进阶",
      "prompt": "输出 1 到 15。3 的倍数输出 Fizz，5 的倍数输出 Buzz，同时是 3 和 5 的倍数输出 FizzBuzz，其余输出数字。",
      "target": "1\n2\nFizz\n4\nBuzz\nFizz\n7\n8\nFizz\nBuzz\n11\nFizz\n13\n14\nFizzBuzz",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 1 到 15 的 FizzBuzz\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "%",
        "System.out"
      ],
      "hint": "先判断 i % 15 == 0，再判断 3 和 5。"
    },
    {
      "id": "jc5",
      "title": "1 到 10 求和",
      "difficulty": "入门",
      "prompt": "输出 1 到 10 所有整数的和。",
      "target": "55",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 输出 1 到 10 所有整数的和。\n        \n    }\n}",
      "keywords": [
        "for",
        "sum",
        "System.out"
      ],
      "hint": "累加 1..10。"
    },
    {
      "id": "jc6",
      "title": "输出 1 到 10 的偶数",
      "difficulty": "入门",
      "prompt": "输出 1 到 10 中的偶数，用空格分隔。",
      "target": "2 4 6 8 10",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 输出 1 到 10 中的偶数，用空格分隔。\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "步长 2 或判断 i % 2。"
    },
    {
      "id": "jc7",
      "title": "统计元音",
      "difficulty": "基础",
      "prompt": "统计字符串 \"programming\" 中元音字母 a/e/i/o/u 的数量并输出。",
      "target": "3",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 统计字符串 \"programming\" 中元音字母 a/e/i/o/u 的数量并输出。\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "in"
      ],
      "hint": "遍历字符，判断是否属于 aeiou。"
    },
    {
      "id": "jc8",
      "title": "斐波那契前 10 项",
      "difficulty": "基础",
      "prompt": "输出斐波那契数列前 10 项（从 0 开始），用空格分隔。",
      "target": "0 1 1 2 3 5 8 13 21 34",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 输出斐波那契数列前 10 项（从 0 开始），用空格分隔。\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "用 a,b 两个变量迭代。"
    },
    {
      "id": "jc9",
      "title": "数组排序",
      "difficulty": "基础",
      "prompt": "把数组 [5, 2, 8, 1, 9] 升序排序后输出，用空格分隔。",
      "target": "1 2 5 8 9",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 把数组 [5, 2, 8, 1, 9] 升序排序后输出，用空格分隔。\n        \n    }\n}",
      "keywords": [
        "sort",
        "Arrays",
        "System.out"
      ],
      "hint": "使用排序函数或自己排序。"
    },
    {
      "id": "jc10",
      "title": "最大值和最小值",
      "difficulty": "入门",
      "prompt": "输出数组 [3, 9, 2, 7] 的最大值和最小值，用空格分隔。",
      "target": "9 2",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 输出数组 [3, 9, 2, 7] 的最大值和最小值，用空格分隔。\n        \n    }\n}",
      "keywords": [
        "Math.max",
        "max",
        "System.out"
      ],
      "hint": "先求最大值，再求最小值。"
    },
    {
      "id": "jc11",
      "title": "20 以内质数",
      "difficulty": "进阶",
      "prompt": "输出 20 以内所有质数，用空格分隔。",
      "target": "2 3 5 7 11 13 17 19",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 输出 20 以内所有质数，用空格分隔。\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "%",
        "System.out"
      ],
      "hint": "每个数试除到平方根。"
    },
    {
      "id": "jc12",
      "title": "单词计数",
      "difficulty": "入门",
      "prompt": "统计字符串 \"hello world arena\" 中的单词数量并输出。",
      "target": "3",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 统计字符串 \"hello world arena\" 中的单词数量并输出。\n        \n    }\n}",
      "keywords": [
        "split",
        "length",
        "System.out"
      ],
      "hint": "按空白分割后计数。"
    },
    {
      "id": "jc13",
      "title": "各位数字之和",
      "difficulty": "基础",
      "prompt": "输出整数 12345 的各位数字之和。",
      "target": "15",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 输出整数 12345 的各位数字之和。\n        \n    }\n}",
      "keywords": [
        "while",
        "%",
        "System.out"
      ],
      "hint": "循环取最后一位并累加。"
    },
    {
      "id": "jc14",
      "title": "十进制转二进制",
      "difficulty": "基础",
      "prompt": "输出十进制数 10 的二进制表示。",
      "target": "1010",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 输出十进制数 10 的二进制表示。\n        \n    }\n}",
      "keywords": [
        "Integer.toBinaryString",
        "bin",
        "toString"
      ],
      "hint": "使用内置转换或循环取余。"
    },
    {
      "id": "jc15",
      "title": "回文判断",
      "difficulty": "基础",
      "prompt": "判断字符串 \"level\" 是否为回文，输出 true 或 false。",
      "target": "true",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 判断字符串 \"level\" 是否为回文，输出 true 或 false。\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "比较反转后的字符串。"
    },
    {
      "id": "jc16",
      "title": "闰年判断",
      "difficulty": "入门",
      "prompt": "判断 2024 是否为闰年，输出 true 或 false。",
      "target": "true",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 判断 2024 是否为闰年，输出 true 或 false。\n        \n    }\n}",
      "keywords": [
        "if",
        "%",
        "System.out"
      ],
      "hint": "能被 4 整除且不能被 100 整除，或能被 400 整除。"
    },
    {
      "id": "jc17",
      "title": "最大公约数",
      "difficulty": "进阶",
      "prompt": "输出 48 和 18 的最大公约数。",
      "target": "6",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 输出 48 和 18 的最大公约数。\n        \n    }\n}",
      "keywords": [
        "while",
        "%",
        "System.out"
      ],
      "hint": "欧几里得算法：辗转相除。"
    },
    {
      "id": "jc18",
      "title": "阶乘",
      "difficulty": "基础",
      "prompt": "输出 5 的阶乘。",
      "target": "120",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 输出 5 的阶乘。\n        \n    }\n}",
      "keywords": [
        "for",
        "*",
        "System.out"
      ],
      "hint": "累乘 1..5。"
    },
    {
      "id": "jc19",
      "title": "倒计时",
      "difficulty": "入门",
      "prompt": "输出 5 到 1，用空格分隔。",
      "target": "5 4 3 2 1",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 输出 5 到 1，用空格分隔。\n        \n    }\n}",
      "keywords": [
        "for",
        "System.out"
      ],
      "hint": "从 5 递减到 1。"
    },
    {
      "id": "jc20",
      "title": "ASCII 码",
      "difficulty": "入门",
      "prompt": "输出字符 A、B、C 的 ASCII 码，用空格分隔。",
      "target": "65 66 67",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 输出字符 A、B、C 的 ASCII 码，用空格分隔。\n        \n    }\n}",
      "keywords": [
        "char",
        "int",
        "System.out"
      ],
      "hint": "字符转整数。"
    },
    {
      "id": "jc21",
      "title": "统计元音 · 3",
      "difficulty": "基础",
      "prompt": "统计字符串 \"programming\" 中元音字母 a/e/i/o/u 的数量。",
      "target": "3",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "遍历字符判断元音。"
    },
    {
      "id": "jc22",
      "title": "统计元音 · 26",
      "difficulty": "基础",
      "prompt": "统计字符串 \"javascript\" 中元音字母 a/e/i/o/u 的数量。",
      "target": "3",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "遍历字符判断元音。"
    },
    {
      "id": "jc23",
      "title": "统计元音 · 49",
      "difficulty": "基础",
      "prompt": "统计字符串 \"python\" 中元音字母 a/e/i/o/u 的数量。",
      "target": "1",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "遍历字符判断元音。"
    },
    {
      "id": "jc24",
      "title": "统计元音 · 72",
      "difficulty": "基础",
      "prompt": "统计字符串 \"arena\" 中元音字母 a/e/i/o/u 的数量。",
      "target": "3",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "遍历字符判断元音。"
    },
    {
      "id": "jc25",
      "title": "统计元音 · 95",
      "difficulty": "基础",
      "prompt": "统计字符串 \"developer\" 中元音字母 a/e/i/o/u 的数量。",
      "target": "4",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "遍历字符判断元音。"
    },
    {
      "id": "jc26",
      "title": "斐波那契前 N 项 · 4",
      "difficulty": "进阶",
      "prompt": "输出斐波那契数列前 8 项（从 0 开始），用空格分隔。",
      "target": "0 1 1 2 3 5 8 13",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "用两个变量迭代。"
    },
    {
      "id": "jc27",
      "title": "斐波那契前 N 项 · 27",
      "difficulty": "进阶",
      "prompt": "输出斐波那契数列前 9 项（从 0 开始），用空格分隔。",
      "target": "0 1 1 2 3 5 8 13 21",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "用两个变量迭代。"
    },
    {
      "id": "jc28",
      "title": "斐波那契前 N 项 · 73",
      "difficulty": "进阶",
      "prompt": "输出斐波那契数列前 11 项（从 0 开始），用空格分隔。",
      "target": "0 1 1 2 3 5 8 13 21 34 55",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "用两个变量迭代。"
    },
    {
      "id": "jc29",
      "title": "斐波那契前 N 项 · 96",
      "difficulty": "进阶",
      "prompt": "输出斐波那契数列前 12 项（从 0 开始），用空格分隔。",
      "target": "0 1 1 2 3 5 8 13 21 34 55 89",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "用两个变量迭代。"
    },
    {
      "id": "jc30",
      "title": "斐波那契前 N 项 · 119",
      "difficulty": "进阶",
      "prompt": "输出斐波那契数列前 13 项（从 0 开始），用空格分隔。",
      "target": "0 1 1 2 3 5 8 13 21 34 55 89 144",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "用两个变量迭代。"
    },
    {
      "id": "jc31",
      "title": "单词计数 · 8",
      "difficulty": "基础",
      "prompt": "统计字符串 \"hello world arena\" 中的单词数量。",
      "target": "3",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "按空白分割后计数。"
    },
    {
      "id": "jc32",
      "title": "单词计数 · 31",
      "difficulty": "基础",
      "prompt": "统计字符串 \"java code lab\" 中的单词数量。",
      "target": "3",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "按空白分割后计数。"
    },
    {
      "id": "jc33",
      "title": "单词计数 · 54",
      "difficulty": "基础",
      "prompt": "统计字符串 \"one two three four\" 中的单词数量。",
      "target": "4",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "按空白分割后计数。"
    },
    {
      "id": "jc34",
      "title": "单词计数 · 77",
      "difficulty": "基础",
      "prompt": "统计字符串 \"alpha beta gamma\" 中的单词数量。",
      "target": "3",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "按空白分割后计数。"
    },
    {
      "id": "jc35",
      "title": "单词计数 · 100",
      "difficulty": "基础",
      "prompt": "统计字符串 \"data structure arena\" 中的单词数量。",
      "target": "3",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "按空白分割后计数。"
    },
    {
      "id": "jc36",
      "title": "阶乘 · 14",
      "difficulty": "基础",
      "prompt": "输出 4 的阶乘。",
      "target": "24",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "累乘 1..N。"
    },
    {
      "id": "jc37",
      "title": "阶乘 · 60",
      "difficulty": "基础",
      "prompt": "输出 6 的阶乘。",
      "target": "720",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "累乘 1..N。"
    },
    {
      "id": "jc38",
      "title": "阶乘 · 83",
      "difficulty": "基础",
      "prompt": "输出 7 的阶乘。",
      "target": "5040",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "累乘 1..N。"
    },
    {
      "id": "jc39",
      "title": "阶乘 · 106",
      "difficulty": "基础",
      "prompt": "输出 8 的阶乘。",
      "target": "40320",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "累乘 1..N。"
    },
    {
      "id": "jc40",
      "title": "阶乘 · 129",
      "difficulty": "基础",
      "prompt": "输出 9 的阶乘。",
      "target": "362880",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "累乘 1..N。"
    },
    {
      "id": "jc41",
      "title": "平方和 · 17",
      "difficulty": "基础",
      "prompt": "输出 1 到 5 的所有整数平方和。",
      "target": "55",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "逐项累加平方。"
    },
    {
      "id": "jc42",
      "title": "平方和 · 40",
      "difficulty": "基础",
      "prompt": "输出 1 到 6 的所有整数平方和。",
      "target": "91",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "逐项累加平方。"
    },
    {
      "id": "jc43",
      "title": "平方和 · 63",
      "difficulty": "基础",
      "prompt": "输出 1 到 7 的所有整数平方和。",
      "target": "140",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "逐项累加平方。"
    },
    {
      "id": "jc44",
      "title": "平方和 · 86",
      "difficulty": "基础",
      "prompt": "输出 1 到 8 的所有整数平方和。",
      "target": "204",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "逐项累加平方。"
    },
    {
      "id": "jc45",
      "title": "平方和 · 109",
      "difficulty": "基础",
      "prompt": "输出 1 到 9 的所有整数平方和。",
      "target": "285",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "逐项累加平方。"
    },
    {
      "id": "jc46",
      "title": "偶数个数 · 18",
      "difficulty": "基础",
      "prompt": "统计数组 [1, 2, 3, 4, 5, 6, 7, 8] 中偶数的个数。",
      "target": "4",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "判断每个元素。"
    },
    {
      "id": "jc47",
      "title": "偶数个数 · 41",
      "difficulty": "基础",
      "prompt": "统计数组 [2, 2, 3, 4, 5, 6, 7, 8] 中偶数的个数。",
      "target": "5",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "判断每个元素。"
    },
    {
      "id": "jc48",
      "title": "偶数个数 · 64",
      "difficulty": "基础",
      "prompt": "统计数组 [3, 2, 3, 4, 5, 6, 7, 8] 中偶数的个数。",
      "target": "4",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "判断每个元素。"
    },
    {
      "id": "jc49",
      "title": "偶数个数 · 87",
      "difficulty": "基础",
      "prompt": "统计数组 [4, 2, 3, 4, 5, 6, 7, 8] 中偶数的个数。",
      "target": "5",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "判断每个元素。"
    },
    {
      "id": "jc50",
      "title": "偶数个数 · 110",
      "difficulty": "基础",
      "prompt": "统计数组 [5, 2, 3, 4, 5, 6, 7, 8] 中偶数的个数。",
      "target": "4",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "判断每个元素。"
    },
    {
      "id": "jc51",
      "title": "反转单词 · 19",
      "difficulty": "基础",
      "prompt": "把字符串 \"hello world\" 按单词反转后输出。",
      "target": "world hello",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "按空格分割后倒序。"
    },
    {
      "id": "jc52",
      "title": "反转单词 · 42",
      "difficulty": "基础",
      "prompt": "把字符串 \"java arena\" 按单词反转后输出。",
      "target": "arena java",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "按空格分割后倒序。"
    },
    {
      "id": "jc53",
      "title": "反转单词 · 65",
      "difficulty": "基础",
      "prompt": "把字符串 \"python code\" 按单词反转后输出。",
      "target": "code python",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "按空格分割后倒序。"
    },
    {
      "id": "jc54",
      "title": "反转单词 · 88",
      "difficulty": "基础",
      "prompt": "把字符串 \"cloud native\" 按单词反转后输出。",
      "target": "native cloud",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "按空格分割后倒序。"
    },
    {
      "id": "jc55",
      "title": "反转单词 · 111",
      "difficulty": "基础",
      "prompt": "把字符串 \"team match\" 按单词反转后输出。",
      "target": "match team",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "按空格分割后倒序。"
    },
    {
      "id": "jc56",
      "title": "大写字母计数 · 20",
      "difficulty": "基础",
      "prompt": "统计字符串 \"Hello World\" 中大写字母的数量。",
      "target": "2",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "判断每个字符。"
    },
    {
      "id": "jc57",
      "title": "大写字母计数 · 43",
      "difficulty": "基础",
      "prompt": "统计字符串 \"JAVA Arena\" 中大写字母的数量。",
      "target": "5",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "判断每个字符。"
    },
    {
      "id": "jc58",
      "title": "大写字母计数 · 66",
      "difficulty": "基础",
      "prompt": "统计字符串 \"Python Code\" 中大写字母的数量。",
      "target": "2",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "判断每个字符。"
    },
    {
      "id": "jc59",
      "title": "大写字母计数 · 89",
      "difficulty": "基础",
      "prompt": "统计字符串 \"C++ Lab\" 中大写字母的数量。",
      "target": "2",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "判断每个字符。"
    },
    {
      "id": "jc60",
      "title": "大写字母计数 · 112",
      "difficulty": "基础",
      "prompt": "统计字符串 \"JavaScript\" 中大写字母的数量。",
      "target": "2",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "判断每个字符。"
    },
    {
      "id": "jc61",
      "title": "平均值 · 21",
      "difficulty": "基础",
      "prompt": "输出数组 [2, 4, 6, 8] 的平均值（整数）。",
      "target": "5",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "求和后除以长度。"
    },
    {
      "id": "jc62",
      "title": "平均值 · 44",
      "difficulty": "基础",
      "prompt": "输出数组 [3, 5, 7, 9] 的平均值（整数）。",
      "target": "6",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "求和后除以长度。"
    },
    {
      "id": "jc63",
      "title": "平均值 · 67",
      "difficulty": "基础",
      "prompt": "输出数组 [4, 6, 8, 10] 的平均值（整数）。",
      "target": "7",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "求和后除以长度。"
    },
    {
      "id": "jc64",
      "title": "平均值 · 90",
      "difficulty": "基础",
      "prompt": "输出数组 [5, 7, 9, 11] 的平均值（整数）。",
      "target": "8",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "求和后除以长度。"
    },
    {
      "id": "jc65",
      "title": "平均值 · 113",
      "difficulty": "基础",
      "prompt": "输出数组 [6, 8, 10, 12] 的平均值（整数）。",
      "target": "9",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "求和后除以长度。"
    },
    {
      "id": "jc66",
      "title": "第二大的数 · 22",
      "difficulty": "基础",
      "prompt": "输出数组 [1, 5, 9, 2, 7] 中第二大的数。",
      "target": "7",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "排序后取倒数第二，或维护前两大。"
    },
    {
      "id": "jc67",
      "title": "第二大的数 · 45",
      "difficulty": "基础",
      "prompt": "输出数组 [3, 5, 9, 2, 7] 中第二大的数。",
      "target": "7",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "排序后取倒数第二，或维护前两大。"
    },
    {
      "id": "jc68",
      "title": "第二大的数 · 68",
      "difficulty": "基础",
      "prompt": "输出数组 [4, 5, 9, 2, 7] 中第二大的数。",
      "target": "7",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "排序后取倒数第二，或维护前两大。"
    },
    {
      "id": "jc69",
      "title": "第二大的数 · 91",
      "difficulty": "基础",
      "prompt": "输出数组 [6, 5, 9, 2, 7] 中第二大的数。",
      "target": "7",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "排序后取倒数第二，或维护前两大。"
    },
    {
      "id": "jc70",
      "title": "第二大的数 · 114",
      "difficulty": "基础",
      "prompt": "输出数组 [8, 5, 9, 2, 7] 中第二大的数。",
      "target": "8",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "排序后取倒数第二，或维护前两大。"
    },
    {
      "id": "jc71",
      "title": "倍数计数 · 23",
      "difficulty": "基础",
      "prompt": "统计 1 到 20 中能被 2 整除的整数个数。",
      "target": "10",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "逐个判断整除。"
    },
    {
      "id": "jc72",
      "title": "倍数计数 · 46",
      "difficulty": "基础",
      "prompt": "统计 1 到 21 中能被 3 整除的整数个数。",
      "target": "7",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "逐个判断整除。"
    },
    {
      "id": "jc73",
      "title": "倍数计数 · 69",
      "difficulty": "基础",
      "prompt": "统计 1 到 22 中能被 4 整除的整数个数。",
      "target": "5",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "逐个判断整除。"
    },
    {
      "id": "jc74",
      "title": "倍数计数 · 92",
      "difficulty": "基础",
      "prompt": "统计 1 到 23 中能被 5 整除的整数个数。",
      "target": "4",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "逐个判断整除。"
    },
    {
      "id": "jc75",
      "title": "倍数计数 · 115",
      "difficulty": "基础",
      "prompt": "统计 1 到 24 中能被 6 整除的整数个数。",
      "target": "4",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "逐个判断整除。"
    },
    {
      "id": "jc76",
      "title": "1 到 N 求和 · 24",
      "difficulty": "基础",
      "prompt": "输出 1 到 12 所有整数的和。",
      "target": "78",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "循环 1..N 累加。"
    },
    {
      "id": "jc77",
      "title": "1 到 N 求和 · 47",
      "difficulty": "基础",
      "prompt": "输出 1 到 14 所有整数的和。",
      "target": "105",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "循环 1..N 累加。"
    },
    {
      "id": "jc78",
      "title": "1 到 N 求和 · 70",
      "difficulty": "基础",
      "prompt": "输出 1 到 16 所有整数的和。",
      "target": "136",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "循环 1..N 累加。"
    },
    {
      "id": "jc79",
      "title": "1 到 N 求和 · 93",
      "difficulty": "基础",
      "prompt": "输出 1 到 18 所有整数的和。",
      "target": "171",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "循环 1..N 累加。"
    },
    {
      "id": "jc80",
      "title": "1 到 N 求和 · 116",
      "difficulty": "基础",
      "prompt": "输出 1 到 20 所有整数的和。",
      "target": "210",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "循环 1..N 累加。"
    },
    {
      "id": "jc81",
      "title": "1 到 N 偶数 · 25",
      "difficulty": "基础",
      "prompt": "输出 1 到 12 中的偶数，用空格分隔。",
      "target": "2 4 6 8 10 12",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "步长 2 输出偶数。"
    },
    {
      "id": "jc82",
      "title": "1 到 N 偶数 · 48",
      "difficulty": "基础",
      "prompt": "输出 1 到 14 中的偶数，用空格分隔。",
      "target": "2 4 6 8 10 12 14",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "步长 2 输出偶数。"
    },
    {
      "id": "jc83",
      "title": "1 到 N 偶数 · 71",
      "difficulty": "基础",
      "prompt": "输出 1 到 16 中的偶数，用空格分隔。",
      "target": "2 4 6 8 10 12 14 16",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "步长 2 输出偶数。"
    },
    {
      "id": "jc84",
      "title": "1 到 N 偶数 · 94",
      "difficulty": "基础",
      "prompt": "输出 1 到 18 中的偶数，用空格分隔。",
      "target": "2 4 6 8 10 12 14 16 18",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "步长 2 输出偶数。"
    },
    {
      "id": "jc85",
      "title": "1 到 N 偶数 · 117",
      "difficulty": "基础",
      "prompt": "输出 1 到 20 中的偶数，用空格分隔。",
      "target": "2 4 6 8 10 12 14 16 18 20",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "步长 2 输出偶数。"
    },
    {
      "id": "jc86",
      "title": "数组排序 · 28",
      "difficulty": "基础",
      "prompt": "把数组 [6, 2, 8, 1, 9] 升序排序后输出，用空格分隔。",
      "target": "1 2 6 8 9",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "使用排序函数或自己排序。"
    },
    {
      "id": "jc87",
      "title": "数组排序 · 51",
      "difficulty": "基础",
      "prompt": "把数组 [7, 2, 8, 1, 9] 升序排序后输出，用空格分隔。",
      "target": "1 2 7 8 9",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "使用排序函数或自己排序。"
    },
    {
      "id": "jc88",
      "title": "数组排序 · 74",
      "difficulty": "基础",
      "prompt": "把数组 [8, 2, 8, 1, 9] 升序排序后输出，用空格分隔。",
      "target": "1 2 8 8 9",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "使用排序函数或自己排序。"
    },
    {
      "id": "jc89",
      "title": "数组排序 · 97",
      "difficulty": "基础",
      "prompt": "把数组 [9, 2, 8, 1, 9] 升序排序后输出，用空格分隔。",
      "target": "1 2 8 9 9",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "使用排序函数或自己排序。"
    },
    {
      "id": "jc90",
      "title": "数组排序 · 120",
      "difficulty": "基础",
      "prompt": "把数组 [10, 2, 8, 1, 9] 升序排序后输出，用空格分隔。",
      "target": "1 2 8 9 10",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "使用排序函数或自己排序。"
    },
    {
      "id": "jc91",
      "title": "最大值和最小值 · 29",
      "difficulty": "基础",
      "prompt": "输出数组 [4, 9, 2, 7] 的最大值和最小值，用空格分隔。",
      "target": "9 2",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "先求最大值，再求最小值。"
    },
    {
      "id": "jc92",
      "title": "最大值和最小值 · 52",
      "difficulty": "基础",
      "prompt": "输出数组 [5, 9, 2, 7] 的最大值和最小值，用空格分隔。",
      "target": "9 2",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "先求最大值，再求最小值。"
    },
    {
      "id": "jc93",
      "title": "最大值和最小值 · 75",
      "difficulty": "基础",
      "prompt": "输出数组 [6, 9, 2, 7] 的最大值和最小值，用空格分隔。",
      "target": "9 2",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "先求最大值，再求最小值。"
    },
    {
      "id": "jc94",
      "title": "最大值和最小值 · 98",
      "difficulty": "基础",
      "prompt": "输出数组 [7, 9, 2, 7] 的最大值和最小值，用空格分隔。",
      "target": "9 2",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "先求最大值，再求最小值。"
    },
    {
      "id": "jc95",
      "title": "最大值和最小值 · 121",
      "difficulty": "基础",
      "prompt": "输出数组 [8, 9, 2, 7] 的最大值和最小值，用空格分隔。",
      "target": "9 2",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "先求最大值，再求最小值。"
    },
    {
      "id": "jc96",
      "title": "N 以内质数 · 30",
      "difficulty": "进阶",
      "prompt": "输出 22 以内所有质数，用空格分隔。",
      "target": "2 3 5 7 11 13 17 19",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "试除到平方根。"
    },
    {
      "id": "jc97",
      "title": "N 以内质数 · 53",
      "difficulty": "进阶",
      "prompt": "输出 24 以内所有质数，用空格分隔。",
      "target": "2 3 5 7 11 13 17 19 23",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "试除到平方根。"
    },
    {
      "id": "jc98",
      "title": "N 以内质数 · 76",
      "difficulty": "进阶",
      "prompt": "输出 26 以内所有质数，用空格分隔。",
      "target": "2 3 5 7 11 13 17 19 23",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "试除到平方根。"
    },
    {
      "id": "jc99",
      "title": "N 以内质数 · 99",
      "difficulty": "进阶",
      "prompt": "输出 28 以内所有质数，用空格分隔。",
      "target": "2 3 5 7 11 13 17 19 23",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "试除到平方根。"
    },
    {
      "id": "jc100",
      "title": "N 以内质数 · 122",
      "difficulty": "进阶",
      "prompt": "输出 30 以内所有质数，用空格分隔。",
      "target": "2 3 5 7 11 13 17 19 23 29",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "试除到平方根。"
    },
    {
      "id": "jc101",
      "title": "各位数字之和 · 32",
      "difficulty": "基础",
      "prompt": "输出整数 12456 的各位数字之和。",
      "target": "18",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "循环取最后一位。"
    },
    {
      "id": "jc102",
      "title": "各位数字之和 · 55",
      "difficulty": "基础",
      "prompt": "输出整数 12567 的各位数字之和。",
      "target": "21",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "循环取最后一位。"
    },
    {
      "id": "jc103",
      "title": "各位数字之和 · 78",
      "difficulty": "基础",
      "prompt": "输出整数 12678 的各位数字之和。",
      "target": "24",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "循环取最后一位。"
    },
    {
      "id": "jc104",
      "title": "各位数字之和 · 101",
      "difficulty": "基础",
      "prompt": "输出整数 12789 的各位数字之和。",
      "target": "27",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "循环取最后一位。"
    },
    {
      "id": "jc105",
      "title": "各位数字之和 · 124",
      "difficulty": "基础",
      "prompt": "输出整数 12900 的各位数字之和。",
      "target": "12",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "循环取最后一位。"
    },
    {
      "id": "jc106",
      "title": "十进制转二进制 · 33",
      "difficulty": "基础",
      "prompt": "输出十进制数 12 的二进制表示。",
      "target": "1100",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "使用内置转换或循环取余。"
    },
    {
      "id": "jc107",
      "title": "十进制转二进制 · 56",
      "difficulty": "基础",
      "prompt": "输出十进制数 14 的二进制表示。",
      "target": "1110",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "使用内置转换或循环取余。"
    },
    {
      "id": "jc108",
      "title": "十进制转二进制 · 79",
      "difficulty": "基础",
      "prompt": "输出十进制数 16 的二进制表示。",
      "target": "10000",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "使用内置转换或循环取余。"
    },
    {
      "id": "jc109",
      "title": "十进制转二进制 · 102",
      "difficulty": "基础",
      "prompt": "输出十进制数 18 的二进制表示。",
      "target": "10010",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "使用内置转换或循环取余。"
    },
    {
      "id": "jc110",
      "title": "十进制转二进制 · 125",
      "difficulty": "基础",
      "prompt": "输出十进制数 20 的二进制表示。",
      "target": "10100",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "使用内置转换或循环取余。"
    },
    {
      "id": "jc111",
      "title": "回文判断 · 34",
      "difficulty": "基础",
      "prompt": "判断字符串 \"radar\" 是否为回文，输出 true 或 false。",
      "target": "true",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "比较反转后的字符串。"
    },
    {
      "id": "jc112",
      "title": "回文判断 · 57",
      "difficulty": "基础",
      "prompt": "判断字符串 \"arena\" 是否为回文，输出 true 或 false。",
      "target": "false",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "比较反转后的字符串。"
    },
    {
      "id": "jc113",
      "title": "回文判断 · 80",
      "difficulty": "基础",
      "prompt": "判断字符串 \"noon\" 是否为回文，输出 true 或 false。",
      "target": "true",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "比较反转后的字符串。"
    },
    {
      "id": "jc114",
      "title": "回文判断 · 103",
      "difficulty": "基础",
      "prompt": "判断字符串 \"hello\" 是否为回文，输出 true 或 false。",
      "target": "false",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "比较反转后的字符串。"
    },
    {
      "id": "jc115",
      "title": "回文判断 · 126",
      "difficulty": "基础",
      "prompt": "判断字符串 \"madam\" 是否为回文，输出 true 或 false。",
      "target": "true",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "比较反转后的字符串。"
    },
    {
      "id": "jc116",
      "title": "闰年判断 · 35",
      "difficulty": "基础",
      "prompt": "判断 2023 是否为闰年，输出 true 或 false。",
      "target": "false",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "能被 4 整除且不能被 100 整除，或能被 400 整除。"
    },
    {
      "id": "jc117",
      "title": "闰年判断 · 58",
      "difficulty": "基础",
      "prompt": "判断 1900 是否为闰年，输出 true 或 false。",
      "target": "false",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "能被 4 整除且不能被 100 整除，或能被 400 整除。"
    },
    {
      "id": "jc118",
      "title": "闰年判断 · 81",
      "difficulty": "基础",
      "prompt": "判断 2000 是否为闰年，输出 true 或 false。",
      "target": "true",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "能被 4 整除且不能被 100 整除，或能被 400 整除。"
    },
    {
      "id": "jc119",
      "title": "闰年判断 · 104",
      "difficulty": "基础",
      "prompt": "判断 2100 是否为闰年，输出 true 或 false。",
      "target": "false",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "能被 4 整除且不能被 100 整除，或能被 400 整除。"
    },
    {
      "id": "jc120",
      "title": "闰年判断 · 127",
      "difficulty": "基础",
      "prompt": "判断 2020 是否为闰年，输出 true 或 false。",
      "target": "true",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "能被 4 整除且不能被 100 整除，或能被 400 整除。"
    },
    {
      "id": "jc121",
      "title": "最大公约数 · 36",
      "difficulty": "进阶",
      "prompt": "输出 50 和 19 的最大公约数。",
      "target": "1",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "欧几里得算法。"
    },
    {
      "id": "jc122",
      "title": "最大公约数 · 59",
      "difficulty": "进阶",
      "prompt": "输出 52 和 20 的最大公约数。",
      "target": "4",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "欧几里得算法。"
    },
    {
      "id": "jc123",
      "title": "最大公约数 · 82",
      "difficulty": "进阶",
      "prompt": "输出 54 和 21 的最大公约数。",
      "target": "3",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "欧几里得算法。"
    },
    {
      "id": "jc124",
      "title": "最大公约数 · 105",
      "difficulty": "进阶",
      "prompt": "输出 56 和 22 的最大公约数。",
      "target": "2",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "欧几里得算法。"
    },
    {
      "id": "jc125",
      "title": "最大公约数 · 128",
      "difficulty": "进阶",
      "prompt": "输出 58 和 23 的最大公约数。",
      "target": "1",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "欧几里得算法。"
    },
    {
      "id": "jc126",
      "title": "倒计时 · 38",
      "difficulty": "基础",
      "prompt": "输出 6 到 1，用空格分隔。",
      "target": "6 5 4 3 2 1",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "从 N 递减到 1。"
    },
    {
      "id": "jc127",
      "title": "倒计时 · 61",
      "difficulty": "基础",
      "prompt": "输出 7 到 1，用空格分隔。",
      "target": "7 6 5 4 3 2 1",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "从 N 递减到 1。"
    },
    {
      "id": "jc128",
      "title": "倒计时 · 84",
      "difficulty": "基础",
      "prompt": "输出 8 到 1，用空格分隔。",
      "target": "8 7 6 5 4 3 2 1",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "从 N 递减到 1。"
    },
    {
      "id": "jc129",
      "title": "倒计时 · 107",
      "difficulty": "基础",
      "prompt": "输出 9 到 1，用空格分隔。",
      "target": "9 8 7 6 5 4 3 2 1",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "从 N 递减到 1。"
    },
    {
      "id": "jc130",
      "title": "倒计时 · 130",
      "difficulty": "基础",
      "prompt": "输出 10 到 1，用空格分隔。",
      "target": "10 9 8 7 6 5 4 3 2 1",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "从 N 递减到 1。"
    },
    {
      "id": "jc131",
      "title": "ASCII 码 · 39",
      "difficulty": "基础",
      "prompt": "输出字符 B、C、D 的 ASCII 码，用空格分隔。",
      "target": "66 67 68",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "字符转整数。"
    },
    {
      "id": "jc132",
      "title": "ASCII 码 · 62",
      "difficulty": "基础",
      "prompt": "输出字符 C、D、E 的 ASCII 码，用空格分隔。",
      "target": "67 68 69",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "字符转整数。"
    },
    {
      "id": "jc133",
      "title": "ASCII 码 · 85",
      "difficulty": "基础",
      "prompt": "输出字符 D、E、F 的 ASCII 码，用空格分隔。",
      "target": "68 69 70",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "字符转整数。"
    },
    {
      "id": "jc134",
      "title": "ASCII 码 · 108",
      "difficulty": "基础",
      "prompt": "输出字符 E、F、G 的 ASCII 码，用空格分隔。",
      "target": "69 70 71",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "字符转整数。"
    },
    {
      "id": "jc135",
      "title": "ASCII 码 · 131",
      "difficulty": "基础",
      "prompt": "输出字符 F、G、H 的 ASCII 码，用空格分隔。",
      "target": "70 71 72",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "字符转整数。"
    },
    {
      "title": "统计负数 · 1",
      "difficulty": "入门",
      "prompt": "统计数组 [-2, 5, -7, 0, 3] 中负数的个数，输出一个整数。",
      "target": "2",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "遍历数组，判断元素 < 0。",
      "id": "jc136"
    },
    {
      "title": "统计负数 · 2",
      "difficulty": "入门",
      "prompt": "统计数组 [4, -1, -3, 8, -6, 0] 中负数的个数，输出一个整数。",
      "target": "3",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "遍历数组，判断元素 < 0。",
      "id": "jc137"
    },
    {
      "title": "统计负数 · 3",
      "difficulty": "入门",
      "prompt": "统计数组 [-5, -4, -3, 2] 中负数的个数，输出一个整数。",
      "target": "3",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "遍历数组，判断元素 < 0。",
      "id": "jc138"
    },
    {
      "title": "统计负数 · 4",
      "difficulty": "入门",
      "prompt": "统计数组 [0, 1, 2, 3] 中负数的个数，输出一个整数。",
      "target": "0",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "遍历数组，判断元素 < 0。",
      "id": "jc139"
    },
    {
      "title": "统计负数 · 5",
      "difficulty": "入门",
      "prompt": "统计数组 [9, -2, 7, -8, -1, 4] 中负数的个数，输出一个整数。",
      "target": "3",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "遍历数组，判断元素 < 0。",
      "id": "jc140"
    },
    {
      "title": "偶数求和 · 1",
      "difficulty": "入门",
      "prompt": "计算数组 [1, 2, 3, 4, 5, 6] 中所有偶数的和，输出一个整数。",
      "target": "12",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "判断 n % 2 == 0 后累加。",
      "id": "jc141"
    },
    {
      "title": "偶数求和 · 2",
      "difficulty": "入门",
      "prompt": "计算数组 [2, 4, 7, 8, 10] 中所有偶数的和，输出一个整数。",
      "target": "24",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "判断 n % 2 == 0 后累加。",
      "id": "jc142"
    },
    {
      "title": "偶数求和 · 3",
      "difficulty": "入门",
      "prompt": "计算数组 [3, 5, 9] 中所有偶数的和，输出一个整数。",
      "target": "0",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "没有偶数时结果为 0。",
      "id": "jc143"
    },
    {
      "title": "偶数求和 · 4",
      "difficulty": "入门",
      "prompt": "计算数组 [11, 12, 13, 14, 15] 中所有偶数的和，输出一个整数。",
      "target": "26",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "判断 n % 2 == 0 后累加。",
      "id": "jc144"
    },
    {
      "title": "偶数求和 · 5",
      "difficulty": "入门",
      "prompt": "计算数组 [6, 8, 10, 12] 中所有偶数的和，输出一个整数。",
      "target": "36",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "判断 n % 2 == 0 后累加。",
      "id": "jc145"
    },
    {
      "title": "最大值下标 · 1",
      "difficulty": "基础",
      "prompt": "输出数组 [3, 9, 2, 7] 中最大值的下标（从 0 开始）。",
      "target": "1",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "记录最大值和下标。",
      "id": "jc146"
    },
    {
      "title": "最大值下标 · 2",
      "difficulty": "基础",
      "prompt": "输出数组 [5, 1, 8, 8, 4] 中最大值第一次出现的下标（从 0 开始）。",
      "target": "2",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "只在严格更大时更新。",
      "id": "jc147"
    },
    {
      "title": "最大值下标 · 3",
      "difficulty": "基础",
      "prompt": "输出数组 [-3, -1, -7] 中最大值的下标（从 0 开始）。",
      "target": "1",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "负数也可以比较。",
      "id": "jc148"
    },
    {
      "title": "最大值下标 · 4",
      "difficulty": "基础",
      "prompt": "输出数组 [10, 10, 3] 中最大值第一次出现的下标（从 0 开始）。",
      "target": "0",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "只在严格更大时更新。",
      "id": "jc149"
    },
    {
      "title": "最大值下标 · 5",
      "difficulty": "基础",
      "prompt": "输出数组 [2, 4, 6, 1, 9] 中最大值的下标（从 0 开始）。",
      "target": "4",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "记录最大值和下标。",
      "id": "jc150"
    },
    {
      "title": "最小值下标 · 1",
      "difficulty": "基础",
      "prompt": "输出数组 [8, 3, 5, 1] 中最小值的下标（从 0 开始）。",
      "target": "3",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "记录最小值和下标。",
      "id": "jc151"
    },
    {
      "title": "最小值下标 · 2",
      "difficulty": "基础",
      "prompt": "输出数组 [4, 4, 2, 9] 中最小值第一次出现的下标（从 0 开始）。",
      "target": "2",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "只在严格更小时更新。",
      "id": "jc152"
    },
    {
      "title": "最小值下标 · 3",
      "difficulty": "基础",
      "prompt": "输出数组 [7, 6, 5] 中最小值的下标（从 0 开始）。",
      "target": "2",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "记录最小值和下标。",
      "id": "jc153"
    },
    {
      "title": "最小值下标 · 4",
      "difficulty": "基础",
      "prompt": "输出数组 [-2, 5, -9, 1] 中最小值的下标（从 0 开始）。",
      "target": "2",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "负数也可以比较。",
      "id": "jc154"
    },
    {
      "title": "最小值下标 · 5",
      "difficulty": "基础",
      "prompt": "输出数组 [11, 8, 8, 3] 中最小值第一次出现的下标（从 0 开始）。",
      "target": "3",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "只在严格更小时更新。",
      "id": "jc155"
    },
    {
      "title": "统计空格 · 1",
      "difficulty": "入门",
      "prompt": "统计字符串 \"java arena\" 中空格的数量，输出一个整数。",
      "target": "1",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "遍历字符，判断是否为空格。",
      "id": "jc156"
    },
    {
      "title": "统计空格 · 2",
      "difficulty": "入门",
      "prompt": "统计字符串 \"a b c d\" 中空格的数量，输出一个整数。",
      "target": "3",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "遍历字符，判断是否为空格。",
      "id": "jc157"
    },
    {
      "title": "统计空格 · 3",
      "difficulty": "入门",
      "prompt": "统计字符串 \"hello\" 中空格的数量，输出一个整数。",
      "target": "0",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "没有空格时结果为 0。",
      "id": "jc158"
    },
    {
      "title": "统计空格 · 4",
      "difficulty": "入门",
      "prompt": "统计字符串 \"  two  spaces  \" 中空格的数量，输出一个整数。",
      "target": "6",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "注意首尾和连续空格。",
      "id": "jc159"
    },
    {
      "title": "统计空格 · 5",
      "difficulty": "入门",
      "prompt": "统计字符串 \"one two three\" 中空格的数量，输出一个整数。",
      "target": "2",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "遍历字符，判断是否为空格。",
      "id": "jc160"
    },
    {
      "title": "小写字母计数 · 1",
      "difficulty": "基础",
      "prompt": "统计字符串 \"Hello World\" 中小写字母的数量，输出一个整数。",
      "target": "8",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "判断字符是否在 a..z。",
      "id": "jc161"
    },
    {
      "title": "小写字母计数 · 2",
      "difficulty": "基础",
      "prompt": "统计字符串 \"JAVA\" 中小写字母的数量，输出一个整数。",
      "target": "0",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "没有小写字母时结果为 0。",
      "id": "jc162"
    },
    {
      "title": "小写字母计数 · 3",
      "difficulty": "基础",
      "prompt": "统计字符串 \"abcDEF\" 中小写字母的数量，输出一个整数。",
      "target": "3",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "判断字符是否在 a..z。",
      "id": "jc163"
    },
    {
      "title": "小写字母计数 · 4",
      "difficulty": "基础",
      "prompt": "统计字符串 \"Python3\" 中小写字母的数量，输出一个整数。",
      "target": "5",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "数字不是小写字母。",
      "id": "jc164"
    },
    {
      "title": "小写字母计数 · 5",
      "difficulty": "基础",
      "prompt": "统计字符串 \"MiXeD\" 中小写字母的数量，输出一个整数。",
      "target": "2",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "判断字符是否在 a..z。",
      "id": "jc165"
    },
    {
      "title": "反转数组 · 1",
      "difficulty": "基础",
      "prompt": "把数组 [1, 2, 3, 4, 5] 反转后输出，数字之间用空格分隔。",
      "target": "5 4 3 2 1",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "array"
      ],
      "hint": "从末尾遍历或交换两端。",
      "id": "jc166"
    },
    {
      "title": "反转数组 · 2",
      "difficulty": "基础",
      "prompt": "把数组 [10, 20, 30] 反转后输出，数字之间用空格分隔。",
      "target": "30 20 10",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "array"
      ],
      "hint": "从末尾遍历或交换两端。",
      "id": "jc167"
    },
    {
      "title": "反转数组 · 3",
      "difficulty": "基础",
      "prompt": "把数组 [7] 反转后输出。",
      "target": "7",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "array"
      ],
      "hint": "单元素反转后不变。",
      "id": "jc168"
    },
    {
      "title": "反转数组 · 4",
      "difficulty": "基础",
      "prompt": "把数组 [2, 4, 6, 8] 反转后输出，数字之间用空格分隔。",
      "target": "8 6 4 2",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "array"
      ],
      "hint": "从末尾遍历或交换两端。",
      "id": "jc169"
    },
    {
      "title": "反转数组 · 5",
      "difficulty": "基础",
      "prompt": "把数组 [9, 1, 8, 2] 反转后输出，数字之间用空格分隔。",
      "target": "2 8 1 9",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "array"
      ],
      "hint": "从末尾遍历或交换两端。",
      "id": "jc170"
    },
    {
      "title": "数组左移一位 · 1",
      "difficulty": "基础",
      "prompt": "把数组 [1, 2, 3, 4, 5] 左移一位后输出，数字之间用空格分隔。",
      "target": "2 3 4 5 1",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "array",
        "for"
      ],
      "hint": "保存首元素，依次前移。",
      "id": "jc171"
    },
    {
      "title": "数组左移一位 · 2",
      "difficulty": "基础",
      "prompt": "把数组 [10, 20, 30, 40] 左移一位后输出，数字之间用空格分隔。",
      "target": "20 30 40 10",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "array",
        "for"
      ],
      "hint": "保存首元素，依次前移。",
      "id": "jc172"
    },
    {
      "title": "数组左移一位 · 3",
      "difficulty": "基础",
      "prompt": "把数组 [7, 8, 9] 左移一位后输出，数字之间用空格分隔。",
      "target": "8 9 7",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "array",
        "for"
      ],
      "hint": "保存首元素，依次前移。",
      "id": "jc173"
    },
    {
      "title": "数组左移一位 · 4",
      "difficulty": "基础",
      "prompt": "把数组 [5, 5, 1] 左移一位后输出，数字之间用空格分隔。",
      "target": "5 1 5",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "array",
        "for"
      ],
      "hint": "保存首元素，依次前移。",
      "id": "jc174"
    },
    {
      "title": "数组左移一位 · 5",
      "difficulty": "基础",
      "prompt": "把数组 [2, 4, 6, 8, 10] 左移一位后输出，数字之间用空格分隔。",
      "target": "4 6 8 10 2",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "array",
        "for"
      ],
      "hint": "保存首元素，依次前移。",
      "id": "jc175"
    },
    {
      "title": "数组右移一位 · 1",
      "difficulty": "基础",
      "prompt": "把数组 [1, 2, 3, 4, 5] 右移一位后输出，数字之间用空格分隔。",
      "target": "5 1 2 3 4",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "array",
        "for"
      ],
      "hint": "保存末元素，依次后移。",
      "id": "jc176"
    },
    {
      "title": "数组右移一位 · 2",
      "difficulty": "基础",
      "prompt": "把数组 [10, 20, 30, 40] 右移一位后输出，数字之间用空格分隔。",
      "target": "40 10 20 30",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "array",
        "for"
      ],
      "hint": "保存末元素，依次后移。",
      "id": "jc177"
    },
    {
      "title": "数组右移一位 · 3",
      "difficulty": "基础",
      "prompt": "把数组 [7, 8, 9] 右移一位后输出，数字之间用空格分隔。",
      "target": "9 7 8",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "array",
        "for"
      ],
      "hint": "保存末元素，依次后移。",
      "id": "jc178"
    },
    {
      "title": "数组右移一位 · 4",
      "difficulty": "基础",
      "prompt": "把数组 [5, 5, 1] 右移一位后输出，数字之间用空格分隔。",
      "target": "1 5 5",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "array",
        "for"
      ],
      "hint": "保存末元素，依次后移。",
      "id": "jc179"
    },
    {
      "title": "数组右移一位 · 5",
      "difficulty": "基础",
      "prompt": "把数组 [2, 4, 6, 8, 10] 右移一位后输出，数字之间用空格分隔。",
      "target": "10 2 4 6 8",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "array",
        "for"
      ],
      "hint": "保存末元素，依次后移。",
      "id": "jc180"
    },
    {
      "title": "数组交集 · 1",
      "difficulty": "基础",
      "prompt": "输出数组 [1, 2, 3, 4] 和 [3, 4, 5] 的交集（去重、升序），数字之间用空格分隔。",
      "target": "3 4",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "array",
        "set"
      ],
      "hint": "取共同元素后去重排序。",
      "id": "jc181"
    },
    {
      "title": "数组交集 · 2",
      "difficulty": "基础",
      "prompt": "输出数组 [9, 1, 8] 和 [1, 9, 2] 的交集（去重、升序），数字之间用空格分隔。",
      "target": "1 9",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "array",
        "set"
      ],
      "hint": "取共同元素后去重排序。",
      "id": "jc182"
    },
    {
      "title": "数组交集 · 3",
      "difficulty": "基础",
      "prompt": "输出数组 [2, 4, 6] 和 [4, 6, 8] 的交集（去重、升序），数字之间用空格分隔。",
      "target": "4 6",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "array",
        "set"
      ],
      "hint": "取共同元素后去重排序。",
      "id": "jc183"
    },
    {
      "title": "数组交集 · 4",
      "difficulty": "基础",
      "prompt": "输出数组 [1, 1, 2] 和 [1, 2, 2] 的交集（去重、升序），数字之间用空格分隔。",
      "target": "1 2",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "array",
        "set"
      ],
      "hint": "取共同元素后去重排序。",
      "id": "jc184"
    },
    {
      "title": "数组交集 · 5",
      "difficulty": "基础",
      "prompt": "输出数组 [5, 7, 9] 和 [7, 9, 11] 的交集（去重、升序），数字之间用空格分隔。",
      "target": "7 9",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "array",
        "set"
      ],
      "hint": "取共同元素后去重排序。",
      "id": "jc185"
    },
    {
      "title": "数组并集 · 1",
      "difficulty": "基础",
      "prompt": "输出数组 [1, 2, 3] 和 [3, 4, 5] 的并集（去重、升序），数字之间用空格分隔。",
      "target": "1 2 3 4 5",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "array",
        "set"
      ],
      "hint": "合并后去重排序。",
      "id": "jc186"
    },
    {
      "title": "数组并集 · 2",
      "difficulty": "基础",
      "prompt": "输出数组 [9, 1] 和 [1, 8, 9] 的并集（去重、升序），数字之间用空格分隔。",
      "target": "1 8 9",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "array",
        "set"
      ],
      "hint": "合并后去重排序。",
      "id": "jc187"
    },
    {
      "title": "数组并集 · 3",
      "difficulty": "基础",
      "prompt": "输出数组 [2, 4] 和 [6, 8] 的并集（去重、升序），数字之间用空格分隔。",
      "target": "2 4 6 8",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "array",
        "set"
      ],
      "hint": "合并后去重排序。",
      "id": "jc188"
    },
    {
      "title": "数组并集 · 4",
      "difficulty": "基础",
      "prompt": "输出数组 [1, 1] 和 [1, 2] 的并集（去重、升序），数字之间用空格分隔。",
      "target": "1 2",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "array",
        "set"
      ],
      "hint": "合并后去重排序。",
      "id": "jc189"
    },
    {
      "title": "数组并集 · 5",
      "difficulty": "基础",
      "prompt": "输出数组 [5, 3] 和 [3, 7] 的并集（去重、升序），数字之间用空格分隔。",
      "target": "3 5 7",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "array",
        "set"
      ],
      "hint": "合并后去重排序。",
      "id": "jc190"
    },
    {
      "title": "中位数 · 1",
      "difficulty": "基础",
      "prompt": "输出数组 [1, 3, 5, 7, 9] 的中位数（整数）。",
      "target": "5",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "array",
        "sort"
      ],
      "hint": "排序后取中间元素。",
      "id": "jc191"
    },
    {
      "title": "中位数 · 2",
      "difficulty": "基础",
      "prompt": "输出数组 [2, 4, 6, 8, 10] 的中位数（整数）。",
      "target": "6",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "array",
        "sort"
      ],
      "hint": "排序后取中间元素。",
      "id": "jc192"
    },
    {
      "title": "中位数 · 3",
      "difficulty": "基础",
      "prompt": "输出数组 [9, 1, 5] 的中位数（整数）。",
      "target": "5",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "array",
        "sort"
      ],
      "hint": "排序后取中间元素。",
      "id": "jc193"
    },
    {
      "title": "中位数 · 4",
      "difficulty": "基础",
      "prompt": "输出数组 [7, 3, 1, 5, 9] 的中位数（整数）。",
      "target": "5",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "array",
        "sort"
      ],
      "hint": "排序后取中间元素。",
      "id": "jc194"
    },
    {
      "title": "中位数 · 5",
      "difficulty": "基础",
      "prompt": "输出数组 [4, 4, 4] 的中位数（整数）。",
      "target": "4",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "array",
        "sort"
      ],
      "hint": "排序后取中间元素。",
      "id": "jc195"
    },
    {
      "title": "区间求和 · 1",
      "difficulty": "基础",
      "prompt": "数组 [1, 2, 3, 4, 5]，求下标 1 到 3（含）的元素和。",
      "target": "9",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "array"
      ],
      "hint": "区间为 2+3+4。",
      "id": "jc196"
    },
    {
      "title": "区间求和 · 2",
      "difficulty": "基础",
      "prompt": "数组 [10, 20, 30, 40, 50]，求下标 0 到 2（含）的元素和。",
      "target": "60",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "array"
      ],
      "hint": "区间为 10+20+30。",
      "id": "jc197"
    },
    {
      "title": "区间求和 · 3",
      "difficulty": "基础",
      "prompt": "数组 [2, 4, 6, 8]，求下标 2 到 3（含）的元素和。",
      "target": "14",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "array"
      ],
      "hint": "区间为 6+8。",
      "id": "jc198"
    },
    {
      "title": "区间求和 · 4",
      "difficulty": "基础",
      "prompt": "数组 [5, 1, 9, 3]，求下标 0 到 3（含）的元素和。",
      "target": "18",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "array"
      ],
      "hint": "区间为全部元素。",
      "id": "jc199"
    },
    {
      "title": "区间求和 · 5",
      "difficulty": "基础",
      "prompt": "数组 [7, 7, 7, 7]，求下标 1 到 2（含）的元素和。",
      "target": "14",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "array"
      ],
      "hint": "区间为 7+7。",
      "id": "jc200"
    },
    {
      "title": "乘法表一行 · 1",
      "difficulty": "入门",
      "prompt": "输出 3 的乘法表前 5 行，每行格式为 \"3 * i = 结果\"，i 从 1 到 5。",
      "target": "3 * 1 = 3\n3 * 2 = 6\n3 * 3 = 9\n3 * 4 = 12\n3 * 5 = 15",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "format"
      ],
      "hint": "循环 i=1..5，按格式输出。",
      "id": "jc201"
    },
    {
      "title": "乘法表一行 · 2",
      "difficulty": "入门",
      "prompt": "输出 4 的乘法表前 4 行，每行格式为 \"4 * i = 结果\"，i 从 1 到 4。",
      "target": "4 * 1 = 4\n4 * 2 = 8\n4 * 3 = 12\n4 * 4 = 16",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "format"
      ],
      "hint": "循环 i=1..4，按格式输出。",
      "id": "jc202"
    },
    {
      "title": "乘法表一行 · 3",
      "difficulty": "入门",
      "prompt": "输出 5 的乘法表前 3 行，每行格式为 \"5 * i = 结果\"，i 从 1 到 3。",
      "target": "5 * 1 = 5\n5 * 2 = 10\n5 * 3 = 15",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "format"
      ],
      "hint": "循环 i=1..3，按格式输出。",
      "id": "jc203"
    },
    {
      "title": "乘法表一行 · 4",
      "difficulty": "入门",
      "prompt": "输出 6 的乘法表前 5 行，每行格式为 \"6 * i = 结果\"，i 从 1 到 5。",
      "target": "6 * 1 = 6\n6 * 2 = 12\n6 * 3 = 18\n6 * 4 = 24\n6 * 5 = 30",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "format"
      ],
      "hint": "循环 i=1..5，按格式输出。",
      "id": "jc204"
    },
    {
      "title": "乘法表一行 · 5",
      "difficulty": "入门",
      "prompt": "输出 7 的乘法表前 2 行，每行格式为 \"7 * i = 结果\"，i 从 1 到 2。",
      "target": "7 * 1 = 7\n7 * 2 = 14",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "format"
      ],
      "hint": "循环 i=1..2，按格式输出。",
      "id": "jc205"
    },
    {
      "title": "完全平方数 · 1",
      "difficulty": "基础",
      "prompt": "判断 49 是否为完全平方数，输出 true 或 false。",
      "target": "true",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "if",
        "math"
      ],
      "hint": "检查是否存在整数平方等于 n。",
      "id": "jc206"
    },
    {
      "title": "完全平方数 · 2",
      "difficulty": "基础",
      "prompt": "判断 50 是否为完全平方数，输出 true 或 false。",
      "target": "false",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "if",
        "math"
      ],
      "hint": "检查是否存在整数平方等于 n。",
      "id": "jc207"
    },
    {
      "title": "完全平方数 · 3",
      "difficulty": "基础",
      "prompt": "判断 81 是否为完全平方数，输出 true 或 false。",
      "target": "true",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "if",
        "math"
      ],
      "hint": "检查是否存在整数平方等于 n。",
      "id": "jc208"
    },
    {
      "title": "完全平方数 · 4",
      "difficulty": "基础",
      "prompt": "判断 10 是否为完全平方数，输出 true 或 false。",
      "target": "false",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "if",
        "math"
      ],
      "hint": "检查是否存在整数平方等于 n。",
      "id": "jc209"
    },
    {
      "title": "完全平方数 · 5",
      "difficulty": "基础",
      "prompt": "判断 144 是否为完全平方数，输出 true 或 false。",
      "target": "true",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "if",
        "math"
      ],
      "hint": "检查是否存在整数平方等于 n。",
      "id": "jc210"
    },
    {
      "title": "数字乘积 · 1",
      "difficulty": "基础",
      "prompt": "输出整数 1234 的各位数字乘积。",
      "target": "24",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "while",
        "digit"
      ],
      "hint": "1*2*3*4=24。",
      "id": "jc211"
    },
    {
      "title": "数字乘积 · 2",
      "difficulty": "基础",
      "prompt": "输出整数 505 的各位数字乘积。",
      "target": "0",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "while",
        "digit"
      ],
      "hint": "含 0 时乘积为 0。",
      "id": "jc212"
    },
    {
      "title": "数字乘积 · 3",
      "difficulty": "基础",
      "prompt": "输出整数 72 的各位数字乘积。",
      "target": "14",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "while",
        "digit"
      ],
      "hint": "7*2=14。",
      "id": "jc213"
    },
    {
      "title": "数字乘积 · 4",
      "difficulty": "基础",
      "prompt": "输出整数 999 的各位数字乘积。",
      "target": "729",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "while",
        "digit"
      ],
      "hint": "9*9*9=729。",
      "id": "jc214"
    },
    {
      "title": "数字乘积 · 5",
      "difficulty": "基础",
      "prompt": "输出整数 306 的各位数字乘积。",
      "target": "0",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "while",
        "digit"
      ],
      "hint": "含 0 时乘积为 0。",
      "id": "jc215"
    },
    {
      "title": "最长单词 · 1",
      "difficulty": "基础",
      "prompt": "输出字符串 \"java code arena\" 中最长的单词。",
      "target": "arena",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "split",
        "string"
      ],
      "hint": "按空格分割，比较长度。",
      "id": "jc216"
    },
    {
      "title": "最长单词 · 2",
      "difficulty": "基础",
      "prompt": "输出字符串 \"hello world\" 中最长的单词。",
      "target": "hello",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "split",
        "string"
      ],
      "hint": "按空格分割，比较长度。",
      "id": "jc217"
    },
    {
      "title": "最长单词 · 3",
      "difficulty": "基础",
      "prompt": "输出字符串 \"a bb ccc\" 中最长的单词。",
      "target": "ccc",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "split",
        "string"
      ],
      "hint": "按空格分割，比较长度。",
      "id": "jc218"
    },
    {
      "title": "最长单词 · 4",
      "difficulty": "基础",
      "prompt": "输出字符串 \"one two three\" 中最长的单词。",
      "target": "three",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "split",
        "string"
      ],
      "hint": "按空格分割，比较长度。",
      "id": "jc219"
    },
    {
      "title": "最长单词 · 5",
      "difficulty": "基础",
      "prompt": "输出字符串 \"same size\" 中最长的单词（长度相同取第一个）。",
      "target": "same",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "split",
        "string"
      ],
      "hint": "按空格分割，比较长度。",
      "id": "jc220"
    },
    {
      "title": "首字母大写 · 1",
      "difficulty": "基础",
      "prompt": "把字符串 \"hello world\" 中每个单词首字母大写后输出。",
      "target": "Hello World",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "split",
        "string"
      ],
      "hint": "按空格分割，处理首字符。",
      "id": "jc221"
    },
    {
      "title": "首字母大写 · 2",
      "difficulty": "基础",
      "prompt": "把字符串 \"java arena\" 中每个单词首字母大写后输出。",
      "target": "Java Arena",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "split",
        "string"
      ],
      "hint": "按空格分割，处理首字符。",
      "id": "jc222"
    },
    {
      "title": "首字母大写 · 3",
      "difficulty": "基础",
      "prompt": "把字符串 \"one two three\" 中每个单词首字母大写后输出。",
      "target": "One Two Three",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "split",
        "string"
      ],
      "hint": "按空格分割，处理首字符。",
      "id": "jc223"
    },
    {
      "title": "首字母大写 · 4",
      "difficulty": "基础",
      "prompt": "把字符串 \"a b c\" 中每个单词首字母大写后输出。",
      "target": "A B C",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "split",
        "string"
      ],
      "hint": "按空格分割，处理首字符。",
      "id": "jc224"
    },
    {
      "title": "首字母大写 · 5",
      "difficulty": "基础",
      "prompt": "把字符串 \"already Title\" 中每个单词首字母大写后输出。",
      "target": "Already Title",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "split",
        "string"
      ],
      "hint": "按空格分割，处理首字符。",
      "id": "jc225"
    },
    {
      "title": "第二小的数 · 1",
      "difficulty": "基础",
      "prompt": "输出数组 [3, 1, 4, 1, 5] 中第二小的数（去重后）。",
      "target": "3",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "array",
        "sort"
      ],
      "hint": "先去重排序，再取第二个。",
      "id": "jc226"
    },
    {
      "title": "第二小的数 · 2",
      "difficulty": "基础",
      "prompt": "输出数组 [9, 2, 7, 2] 中第二小的数（去重后）。",
      "target": "7",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "array",
        "sort"
      ],
      "hint": "先去重排序，再取第二个。",
      "id": "jc227"
    },
    {
      "title": "第二小的数 · 3",
      "difficulty": "基础",
      "prompt": "输出数组 [5, 4, 3, 2] 中第二小的数（去重后）。",
      "target": "3",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "array",
        "sort"
      ],
      "hint": "先去重排序，再取第二个。",
      "id": "jc228"
    },
    {
      "title": "第二小的数 · 4",
      "difficulty": "基础",
      "prompt": "输出数组 [1, 2, 3, 4] 中第二小的数（去重后）。",
      "target": "2",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "array",
        "sort"
      ],
      "hint": "先去重排序，再取第二个。",
      "id": "jc229"
    },
    {
      "title": "第二小的数 · 5",
      "difficulty": "基础",
      "prompt": "输出数组 [8, 8, 2, 9] 中第二小的数（去重后）。",
      "target": "8",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "array",
        "sort"
      ],
      "hint": "先去重排序，再取第二个。",
      "id": "jc230"
    },
    {
      "title": "数组是否升序 · 1",
      "difficulty": "基础",
      "prompt": "判断数组 [1, 2, 3, 4] 是否严格升序，输出 true 或 false。",
      "target": "true",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "array"
      ],
      "hint": "相邻元素逐个比较。",
      "id": "jc231"
    },
    {
      "title": "数组是否升序 · 2",
      "difficulty": "基础",
      "prompt": "判断数组 [1, 3, 2, 4] 是否严格升序，输出 true 或 false。",
      "target": "false",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "array"
      ],
      "hint": "相邻元素逐个比较。",
      "id": "jc232"
    },
    {
      "title": "数组是否升序 · 3",
      "difficulty": "基础",
      "prompt": "判断数组 [5, 5, 6] 是否严格升序，输出 true 或 false。",
      "target": "false",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "array"
      ],
      "hint": "严格升序不允许相等。",
      "id": "jc233"
    },
    {
      "title": "数组是否升序 · 4",
      "difficulty": "基础",
      "prompt": "判断数组 [9, 10, 11] 是否严格升序，输出 true 或 false。",
      "target": "true",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "array"
      ],
      "hint": "相邻元素逐个比较。",
      "id": "jc234"
    },
    {
      "title": "数组是否升序 · 5",
      "difficulty": "基础",
      "prompt": "判断数组 [2, 1] 是否严格升序，输出 true 或 false。",
      "target": "false",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "array"
      ],
      "hint": "相邻元素逐个比较。",
      "id": "jc235"
    },
    {
      "title": "数组元素平方 · 1",
      "difficulty": "基础",
      "prompt": "把数组 [1, 2, 3, 4] 的每个元素平方后输出，数字之间用空格分隔。",
      "target": "1 4 9 16",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "array"
      ],
      "hint": "遍历元素并输出 n*n。",
      "id": "jc236"
    },
    {
      "title": "数组元素平方 · 2",
      "difficulty": "基础",
      "prompt": "把数组 [2, 3, 4] 的每个元素平方后输出，数字之间用空格分隔。",
      "target": "4 9 16",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "array"
      ],
      "hint": "遍历元素并输出 n*n。",
      "id": "jc237"
    },
    {
      "title": "数组元素平方 · 3",
      "difficulty": "基础",
      "prompt": "把数组 [5] 的每个元素平方后输出。",
      "target": "25",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "array"
      ],
      "hint": "遍历元素并输出 n*n。",
      "id": "jc238"
    },
    {
      "title": "数组元素平方 · 4",
      "difficulty": "基础",
      "prompt": "把数组 [0, 1, 2] 的每个元素平方后输出，数字之间用空格分隔。",
      "target": "0 1 4",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "array"
      ],
      "hint": "遍历元素并输出 n*n。",
      "id": "jc239"
    },
    {
      "title": "数组元素平方 · 5",
      "difficulty": "基础",
      "prompt": "把数组 [3, 6, 9] 的每个元素平方后输出，数字之间用空格分隔。",
      "target": "9 36 81",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "array"
      ],
      "hint": "遍历元素并输出 n*n。",
      "id": "jc240"
    },
    {
      "title": "奇偶分组 · 1",
      "difficulty": "基础",
      "prompt": "把数组 [1, 2, 3, 4, 5, 6] 中的偶数和奇数分别输出，格式为 \"偶数: ...  奇数: ...\"。",
      "target": "偶数: 2 4 6  奇数: 1 3 5",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "array"
      ],
      "hint": "先收集偶数，再收集奇数。",
      "id": "jc241"
    },
    {
      "title": "奇偶分组 · 2",
      "difficulty": "基础",
      "prompt": "把数组 [2, 4, 6] 中的偶数和奇数分别输出，格式为 \"偶数: ...  奇数: ...\"。",
      "target": "偶数: 2 4 6  奇数:",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "array"
      ],
      "hint": "没有奇数时冒号后为空。",
      "id": "jc242"
    },
    {
      "title": "奇偶分组 · 3",
      "difficulty": "基础",
      "prompt": "把数组 [1, 3, 5] 中的偶数和奇数分别输出，格式为 \"偶数: ...  奇数: ...\"。",
      "target": "偶数:  奇数: 1 3 5",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "array"
      ],
      "hint": "没有偶数时冒号后为空。",
      "id": "jc243"
    },
    {
      "title": "奇偶分组 · 4",
      "difficulty": "基础",
      "prompt": "把数组 [7, 8, 10, 11] 中的偶数和奇数分别输出，格式为 \"偶数: ...  奇数: ...\"。",
      "target": "偶数: 8 10  奇数: 7 11",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "array"
      ],
      "hint": "先收集偶数，再收集奇数。",
      "id": "jc244"
    },
    {
      "title": "奇偶分组 · 5",
      "difficulty": "基础",
      "prompt": "把数组 [0, 1, 2, 3] 中的偶数和奇数分别输出，格式为 \"偶数: ...  奇数: ...\"。",
      "target": "偶数: 0 2  奇数: 1 3",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "for",
        "array"
      ],
      "hint": "0 按偶数处理。",
      "id": "jc245"
    },
    {
      "title": "统计唯一元素 · 1",
      "difficulty": "基础",
      "prompt": "统计数组 [1, 2, 2, 3, 3, 3] 中不同元素的个数，输出一个整数。",
      "target": "3",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "set",
        "array"
      ],
      "hint": "使用集合去重后计数。",
      "id": "jc246"
    },
    {
      "title": "统计唯一元素 · 2",
      "difficulty": "基础",
      "prompt": "统计数组 [1, 1, 1] 中不同元素的个数，输出一个整数。",
      "target": "1",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "set",
        "array"
      ],
      "hint": "使用集合去重后计数。",
      "id": "jc247"
    },
    {
      "title": "统计唯一元素 · 3",
      "difficulty": "基础",
      "prompt": "统计数组 [5, 4, 3, 2, 1] 中不同元素的个数，输出一个整数。",
      "target": "5",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "set",
        "array"
      ],
      "hint": "使用集合去重后计数。",
      "id": "jc248"
    },
    {
      "title": "统计唯一元素 · 4",
      "difficulty": "基础",
      "prompt": "统计数组 [2, 2, 4, 4, 6] 中不同元素的个数，输出一个整数。",
      "target": "3",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "set",
        "array"
      ],
      "hint": "使用集合去重后计数。",
      "id": "jc249"
    },
    {
      "title": "统计唯一元素 · 5",
      "difficulty": "基础",
      "prompt": "统计数组 [0, 0, 1, 1, 2] 中不同元素的个数，输出一个整数。",
      "target": "3",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}",
      "keywords": [
        "set",
        "array"
      ],
      "hint": "使用集合去重后计数。",
      "id": "jc250"
    },
    {
      "title": "修复数组越界 · 1",
      "difficulty": "基础",
      "prompt": "修复下面的 Java 代码：数组为 [1, 2, 3, 4]，计算所有元素之和。 循环边界多走了一格，导致访问越界或结果错误。修复后输出数组元素之和。",
      "target": "10",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int[] nums = {1, 2, 3, 4};\n        int sum = 0;\n        for (int i = 0; i <= nums.length; i++) {\n            sum += nums[i];\n        }\n        System.out.println(sum);\n    }\n}",
      "keywords": [
        "for",
        "length"
      ],
      "hint": "循环条件应停在数组长度之前，不要把长度下标也访问了。",
      "id": "jc251",
      "required": [
        "i < nums.length"
      ]
    },
    {
      "title": "修复数组越界 · 2",
      "difficulty": "基础",
      "prompt": "修复下面的 Java 代码：数组为 [5, 10, 15]，计算所有元素之和。 循环边界多走了一格，导致访问越界或结果错误。修复后输出数组元素之和。",
      "target": "30",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int[] nums = {5, 10, 15};\n        int sum = 0;\n        for (int i = 0; i <= nums.length; i++) {\n            sum += nums[i];\n        }\n        System.out.println(sum);\n    }\n}",
      "keywords": [
        "for",
        "length"
      ],
      "hint": "循环条件应停在数组长度之前，不要把长度下标也访问了。",
      "id": "jc252",
      "required": [
        "i < nums.length"
      ]
    },
    {
      "title": "修复数组越界 · 3",
      "difficulty": "基础",
      "prompt": "修复下面的 Java 代码：数组为 [2, 4]，计算所有元素之和。 循环边界多走了一格，导致访问越界或结果错误。修复后输出数组元素之和。",
      "target": "6",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int[] nums = {2, 4};\n        int sum = 0;\n        for (int i = 0; i <= nums.length; i++) {\n            sum += nums[i];\n        }\n        System.out.println(sum);\n    }\n}",
      "keywords": [
        "for",
        "length"
      ],
      "hint": "循环条件应停在数组长度之前，不要把长度下标也访问了。",
      "id": "jc253",
      "required": [
        "i < nums.length"
      ]
    },
    {
      "title": "修复数组越界 · 4",
      "difficulty": "基础",
      "prompt": "修复下面的 Java 代码：数组为 [7]，计算所有元素之和。 循环边界多走了一格，导致访问越界或结果错误。修复后输出数组元素之和。",
      "target": "7",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int[] nums = {7};\n        int sum = 0;\n        for (int i = 0; i <= nums.length; i++) {\n            sum += nums[i];\n        }\n        System.out.println(sum);\n    }\n}",
      "keywords": [
        "for",
        "length"
      ],
      "hint": "循环条件应停在数组长度之前，不要把长度下标也访问了。",
      "id": "jc254",
      "required": [
        "i < nums.length"
      ]
    },
    {
      "title": "修复数组越界 · 5",
      "difficulty": "基础",
      "prompt": "修复下面的 Java 代码：数组为 []，计算所有元素之和。 循环边界多走了一格，导致访问越界或结果错误。修复后输出数组元素之和。",
      "target": "0",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int[] nums = {};\n        int sum = 0;\n        for (int i = 0; i <= nums.length; i++) {\n            sum += nums[i];\n        }\n        System.out.println(sum);\n    }\n}",
      "keywords": [
        "for",
        "length"
      ],
      "hint": "循环条件应停在数组长度之前，不要把长度下标也访问了。",
      "id": "jc255",
      "required": [
        "i < nums.length"
      ]
    },
    {
      "title": "修复整数除法 · 1",
      "difficulty": "基础",
      "prompt": "修复下面的 Java 代码：输入 a=3、b=2，输出 (a+b)/2 的精确值。 两个整数相除后需要保留小数，但当前结果被截断。修复后输出正确平均数。",
      "target": "2.5",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        int a = 3;\n        int b = 2;\n        int avg = (a + b) / 2;\n        System.out.println(avg);\n    }\n}",
      "keywords": [
        "double",
        "/"
      ],
      "hint": "改用浮点除法，或先把一个操作数转成浮点数。",
      "id": "jc256"
    },
    {
      "title": "修复整数除法 · 2",
      "difficulty": "基础",
      "prompt": "修复下面的 Java 代码：输入 a=7、b=4，输出 (a+b)/2 的精确值。 两个整数相除后需要保留小数，但当前结果被截断。修复后输出正确平均数。",
      "target": "3.5",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        int a = 7;\n        int b = 4;\n        int avg = (a + b) / 2;\n        System.out.println(avg);\n    }\n}",
      "keywords": [
        "double",
        "/"
      ],
      "hint": "改用浮点除法，或先把一个操作数转成浮点数。",
      "id": "jc257"
    },
    {
      "title": "修复整数除法 · 3",
      "difficulty": "基础",
      "prompt": "修复下面的 Java 代码：输入 a=9、b=6，输出 (a+b)/2 的精确值。 两个整数相除后需要保留小数，但当前结果被截断。修复后输出正确平均数。",
      "target": "4.5",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        int a = 9;\n        int b = 6;\n        int avg = (a + b) / 2;\n        System.out.println(avg);\n    }\n}",
      "keywords": [
        "double",
        "/"
      ],
      "hint": "改用浮点除法，或先把一个操作数转成浮点数。",
      "id": "jc258"
    },
    {
      "title": "修复整数除法 · 4",
      "difficulty": "基础",
      "prompt": "修复下面的 Java 代码：输入 a=5、b=8，输出 (a+b)/2 的精确值。 两个整数相除后需要保留小数，但当前结果被截断。修复后输出正确平均数。",
      "target": "6.5",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        int a = 5;\n        int b = 8;\n        int avg = (a + b) / 2;\n        System.out.println(avg);\n    }\n}",
      "keywords": [
        "double",
        "/"
      ],
      "hint": "改用浮点除法，或先把一个操作数转成浮点数。",
      "id": "jc259"
    },
    {
      "title": "修复整数除法 · 5",
      "difficulty": "基础",
      "prompt": "修复下面的 Java 代码：输入 a=11、b=10，输出 (a+b)/2 的精确值。 两个整数相除后需要保留小数，但当前结果被截断。修复后输出正确平均数。",
      "target": "10.5",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        int a = 11;\n        int b = 10;\n        int avg = (a + b) / 2;\n        System.out.println(avg);\n    }\n}",
      "keywords": [
        "double",
        "/"
      ],
      "hint": "改用浮点除法，或先把一个操作数转成浮点数。",
      "id": "jc260"
    },
    {
      "title": "修复字符串比较 · 1",
      "difficulty": "基础",
      "prompt": "修复下面的 Java 代码：变量 s 的内容为 'yes'，判断它是否等于 \"yes\"，输出 allowed 或 denied。 字符串内容比较写成了引用/赋值比较，导致分支判断错误。修复后按内容判断。",
      "target": "allowed",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        String s = new String(\"yes\");\n        if (s == \"yes\") {\n            System.out.println(\"allowed\");\n        } else {\n            System.out.println(\"denied\");\n        }\n    }\n}",
      "keywords": [
        "equals",
        "==="
      ],
      "hint": "按语言选择内容比较：equals、==、compare 或 ===。",
      "id": "jc261",
      "required": [
        "equals"
      ]
    },
    {
      "title": "修复字符串比较 · 2",
      "difficulty": "基础",
      "prompt": "修复下面的 Java 代码：变量 s 的内容为 'no'，判断它是否等于 \"yes\"，输出 allowed 或 denied。 字符串内容比较写成了引用/赋值比较，导致分支判断错误。修复后按内容判断。",
      "target": "denied",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        String s = new String(\"no\");\n        if (s == \"yes\") {\n            System.out.println(\"allowed\");\n        } else {\n            System.out.println(\"denied\");\n        }\n    }\n}",
      "keywords": [
        "equals",
        "==="
      ],
      "hint": "按语言选择内容比较：equals、==、compare 或 ===。",
      "id": "jc262",
      "required": [
        "equals"
      ]
    },
    {
      "title": "修复字符串比较 · 3",
      "difficulty": "基础",
      "prompt": "修复下面的 Java 代码：变量 s 的内容为 'YES'，判断它是否等于 \"yes\"，输出 allowed 或 denied。 字符串内容比较写成了引用/赋值比较，导致分支判断错误。修复后按内容判断。",
      "target": "denied",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        String s = new String(\"YES\");\n        if (s == \"yes\") {\n            System.out.println(\"allowed\");\n        } else {\n            System.out.println(\"denied\");\n        }\n    }\n}",
      "keywords": [
        "equals",
        "==="
      ],
      "hint": "按语言选择内容比较：equals、==、compare 或 ===。",
      "id": "jc263",
      "required": [
        "equals"
      ]
    },
    {
      "title": "修复字符串比较 · 4",
      "difficulty": "基础",
      "prompt": "修复下面的 Java 代码：变量 s 的内容为 'yeah'，判断它是否等于 \"yes\"，输出 allowed 或 denied。 字符串内容比较写成了引用/赋值比较，导致分支判断错误。修复后按内容判断。",
      "target": "denied",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        String s = new String(\"yeah\");\n        if (s == \"yes\") {\n            System.out.println(\"allowed\");\n        } else {\n            System.out.println(\"denied\");\n        }\n    }\n}",
      "keywords": [
        "equals",
        "==="
      ],
      "hint": "按语言选择内容比较：equals、==、compare 或 ===。",
      "id": "jc264",
      "required": [
        "equals"
      ]
    },
    {
      "title": "修复字符串比较 · 5",
      "difficulty": "基础",
      "prompt": "修复下面的 Java 代码：变量 s 的内容为 ''，判断它是否等于 \"yes\"，输出 allowed 或 denied。 字符串内容比较写成了引用/赋值比较，导致分支判断错误。修复后按内容判断。",
      "target": "denied",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        String s = new String(\"\");\n        if (s == \"yes\") {\n            System.out.println(\"allowed\");\n        } else {\n            System.out.println(\"denied\");\n        }\n    }\n}",
      "keywords": [
        "equals",
        "==="
      ],
      "hint": "按语言选择内容比较：equals、==、compare 或 ===。",
      "id": "jc265",
      "required": [
        "equals"
      ]
    },
    {
      "title": "修复空值访问 · 1",
      "difficulty": "基础",
      "prompt": "修复下面的 Java 代码：变量 name 的值为 None，按大小写不敏感匹配 ada，输出 match；空值或空白输出 guest；其他输出 other。 没有先判断空值就访问成员，空输入时会崩溃。修复后按规则输出 guest/match/other。",
      "target": "guest",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        String name = null;\n        if (name.equalsIgnoreCase(\"ada\")) {\n            System.out.println(\"match\");\n        } else if (name.trim().isEmpty()) {\n            System.out.println(\"guest\");\n        } else {\n            System.out.println(\"other\");\n        }\n    }\n}",
      "keywords": [
        "null",
        "if"
      ],
      "hint": "先判断空值，再访问字符串成员。",
      "id": "jc266",
      "required": [
        "name == null",
        "name==null"
      ]
    },
    {
      "title": "修复空值访问 · 2",
      "difficulty": "基础",
      "prompt": "修复下面的 Java 代码：变量 name 的值为 'Ada'，按大小写不敏感匹配 ada，输出 match；空值或空白输出 guest；其他输出 other。 没有先判断空值就访问成员，空输入时会崩溃。修复后按规则输出 guest/match/other。",
      "target": "match",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        String name = \"Ada\";\n        if (name.equalsIgnoreCase(\"ada\")) {\n            System.out.println(\"match\");\n        } else if (name.trim().isEmpty()) {\n            System.out.println(\"guest\");\n        } else {\n            System.out.println(\"other\");\n        }\n    }\n}",
      "keywords": [
        "null",
        "if"
      ],
      "hint": "先判断空值，再访问字符串成员。",
      "id": "jc267",
      "required": [
        "name == null",
        "name==null"
      ]
    },
    {
      "title": "修复空值访问 · 3",
      "difficulty": "基础",
      "prompt": "修复下面的 Java 代码：变量 name 的值为 'Grace'，按大小写不敏感匹配 ada，输出 match；空值或空白输出 guest；其他输出 other。 没有先判断空值就访问成员，空输入时会崩溃。修复后按规则输出 guest/match/other。",
      "target": "other",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        String name = \"Grace\";\n        if (name.equalsIgnoreCase(\"ada\")) {\n            System.out.println(\"match\");\n        } else if (name.trim().isEmpty()) {\n            System.out.println(\"guest\");\n        } else {\n            System.out.println(\"other\");\n        }\n    }\n}",
      "keywords": [
        "null",
        "if"
      ],
      "hint": "先判断空值，再访问字符串成员。",
      "id": "jc268",
      "required": [
        "name == null",
        "name==null"
      ]
    },
    {
      "title": "修复空值访问 · 4",
      "difficulty": "基础",
      "prompt": "修复下面的 Java 代码：变量 name 的值为 'ada'，按大小写不敏感匹配 ada，输出 match；空值或空白输出 guest；其他输出 other。 没有先判断空值就访问成员，空输入时会崩溃。修复后按规则输出 guest/match/other。",
      "target": "match",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        String name = \"ada\";\n        if (name.equalsIgnoreCase(\"ada\")) {\n            System.out.println(\"match\");\n        } else if (name.trim().isEmpty()) {\n            System.out.println(\"guest\");\n        } else {\n            System.out.println(\"other\");\n        }\n    }\n}",
      "keywords": [
        "null",
        "if"
      ],
      "hint": "先判断空值，再访问字符串成员。",
      "id": "jc269",
      "required": [
        "name == null",
        "name==null"
      ]
    },
    {
      "title": "修复空值访问 · 5",
      "difficulty": "基础",
      "prompt": "修复下面的 Java 代码：变量 name 的值为 ' '，按大小写不敏感匹配 ada，输出 match；空值或空白输出 guest；其他输出 other。 没有先判断空值就访问成员，空输入时会崩溃。修复后按规则输出 guest/match/other。",
      "target": "other",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        String name = \" \";\n        if (name.equalsIgnoreCase(\"ada\")) {\n            System.out.println(\"match\");\n        } else if (name.trim().isEmpty()) {\n            System.out.println(\"guest\");\n        } else {\n            System.out.println(\"other\");\n        }\n    }\n}",
      "keywords": [
        "null",
        "if"
      ],
      "hint": "先判断空值，再访问字符串成员。",
      "id": "jc270",
      "required": [
        "name == null",
        "name==null"
      ]
    },
    {
      "title": "修复筛选条件 · 1",
      "difficulty": "基础",
      "prompt": "修复下面的 Java 代码：数组为 [1, 2, 3, 4]，统计其中奇数的和。 循环里的奇偶条件写反了，当前统计的是偶数。修复后统计奇数和。",
      "target": "4",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int[] nums = {1, 2, 3, 4};\n        int sum = 0;\n        for (int n : nums) {\n            if (n % 2 != 0) continue;\n            sum += n;\n        }\n        System.out.println(sum);\n    }\n}",
      "keywords": [
        "if",
        "%"
      ],
      "hint": "跳过偶数应判断 n % 2 == 0。",
      "id": "jc271"
    },
    {
      "title": "修复筛选条件 · 2",
      "difficulty": "基础",
      "prompt": "修复下面的 Java 代码：数组为 [5, 6, 7]，统计其中奇数的和。 循环里的奇偶条件写反了，当前统计的是偶数。修复后统计奇数和。",
      "target": "12",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int[] nums = {5, 6, 7};\n        int sum = 0;\n        for (int n : nums) {\n            if (n % 2 != 0) continue;\n            sum += n;\n        }\n        System.out.println(sum);\n    }\n}",
      "keywords": [
        "if",
        "%"
      ],
      "hint": "跳过偶数应判断 n % 2 == 0。",
      "id": "jc272"
    },
    {
      "title": "修复筛选条件 · 3",
      "difficulty": "基础",
      "prompt": "修复下面的 Java 代码：数组为 [2, 4]，统计其中奇数的和。 循环里的奇偶条件写反了，当前统计的是偶数。修复后统计奇数和。",
      "target": "0",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int[] nums = {2, 4};\n        int sum = 0;\n        for (int n : nums) {\n            if (n % 2 != 0) continue;\n            sum += n;\n        }\n        System.out.println(sum);\n    }\n}",
      "keywords": [
        "if",
        "%"
      ],
      "hint": "跳过偶数应判断 n % 2 == 0。",
      "id": "jc273"
    },
    {
      "title": "修复筛选条件 · 4",
      "difficulty": "基础",
      "prompt": "修复下面的 Java 代码：数组为 [9]，统计其中奇数的和。 循环里的奇偶条件写反了，当前统计的是偶数。修复后统计奇数和。",
      "target": "9",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int[] nums = {9};\n        int sum = 0;\n        for (int n : nums) {\n            if (n % 2 != 0) continue;\n            sum += n;\n        }\n        System.out.println(sum);\n    }\n}",
      "keywords": [
        "if",
        "%"
      ],
      "hint": "跳过偶数应判断 n % 2 == 0。",
      "id": "jc274"
    },
    {
      "title": "修复筛选条件 · 5",
      "difficulty": "基础",
      "prompt": "修复下面的 Java 代码：数组为 [1, 3, 5]，统计其中奇数的和。 循环里的奇偶条件写反了，当前统计的是偶数。修复后统计奇数和。",
      "target": "9",
      "starter": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int[] nums = {1, 3, 5};\n        int sum = 0;\n        for (int n : nums) {\n            if (n % 2 != 0) continue;\n            sum += n;\n        }\n        System.out.println(sum);\n    }\n}",
      "keywords": [
        "if",
        "%"
      ],
      "hint": "跳过偶数应判断 n % 2 == 0。",
      "id": "jc275"
    },
    {
      "title": "修复累加器复用 · 1",
      "difficulty": "基础",
      "prompt": "修复下面的 Java 代码：分别对 [1, 2] 和 [10, 20] 调用求和函数，每次调用应独立计算。 累加变量在多次函数调用之间没有清空，第二次结果被污染。修复后每次调用独立计算。",
      "target": "3\n30",
      "starter": "public class Main {\n    static int total = 0;\n    static int sum(int[] nums) {\n        for (int n : nums) total += n;\n        return total;\n    }\n    public static void main(String[] args) {\n        System.out.println(sum(new int[]{1, 2}));\n        System.out.println(sum(new int[]{10, 20}));\n    }\n}",
      "keywords": [
        "static",
        "local"
      ],
      "hint": "把累加变量放到函数内部，每次调用重新开始。",
      "id": "jc276"
    },
    {
      "title": "修复累加器复用 · 2",
      "difficulty": "基础",
      "prompt": "修复下面的 Java 代码：分别对 [4, 5] 和 [2] 调用求和函数，每次调用应独立计算。 累加变量在多次函数调用之间没有清空，第二次结果被污染。修复后每次调用独立计算。",
      "target": "9\n2",
      "starter": "public class Main {\n    static int total = 0;\n    static int sum(int[] nums) {\n        for (int n : nums) total += n;\n        return total;\n    }\n    public static void main(String[] args) {\n        System.out.println(sum(new int[]{4, 5}));\n        System.out.println(sum(new int[]{2}));\n    }\n}",
      "keywords": [
        "static",
        "local"
      ],
      "hint": "把累加变量放到函数内部，每次调用重新开始。",
      "id": "jc277"
    },
    {
      "title": "修复累加器复用 · 3",
      "difficulty": "基础",
      "prompt": "修复下面的 Java 代码：分别对 [7] 和 [3, 3] 调用求和函数，每次调用应独立计算。 累加变量在多次函数调用之间没有清空，第二次结果被污染。修复后每次调用独立计算。",
      "target": "7\n6",
      "starter": "public class Main {\n    static int total = 0;\n    static int sum(int[] nums) {\n        for (int n : nums) total += n;\n        return total;\n    }\n    public static void main(String[] args) {\n        System.out.println(sum(new int[]{7}));\n        System.out.println(sum(new int[]{3, 3}));\n    }\n}",
      "keywords": [
        "static",
        "local"
      ],
      "hint": "把累加变量放到函数内部，每次调用重新开始。",
      "id": "jc278"
    },
    {
      "title": "修复累加器复用 · 4",
      "difficulty": "基础",
      "prompt": "修复下面的 Java 代码：分别对 [8, 1] 和 [4, 4] 调用求和函数，每次调用应独立计算。 累加变量在多次函数调用之间没有清空，第二次结果被污染。修复后每次调用独立计算。",
      "target": "9\n8",
      "starter": "public class Main {\n    static int total = 0;\n    static int sum(int[] nums) {\n        for (int n : nums) total += n;\n        return total;\n    }\n    public static void main(String[] args) {\n        System.out.println(sum(new int[]{8, 1}));\n        System.out.println(sum(new int[]{4, 4}));\n    }\n}",
      "keywords": [
        "static",
        "local"
      ],
      "hint": "把累加变量放到函数内部，每次调用重新开始。",
      "id": "jc279"
    },
    {
      "title": "修复累加器复用 · 5",
      "difficulty": "基础",
      "prompt": "修复下面的 Java 代码：分别对 [10, 10] 和 [5, 5] 调用求和函数，每次调用应独立计算。 累加变量在多次函数调用之间没有清空，第二次结果被污染。修复后每次调用独立计算。",
      "target": "20\n10",
      "starter": "public class Main {\n    static int total = 0;\n    static int sum(int[] nums) {\n        for (int n : nums) total += n;\n        return total;\n    }\n    public static void main(String[] args) {\n        System.out.println(sum(new int[]{10, 10}));\n        System.out.println(sum(new int[]{5, 5}));\n    }\n}",
      "keywords": [
        "static",
        "local"
      ],
      "hint": "把累加变量放到函数内部，每次调用重新开始。",
      "id": "jc280"
    },
    {
      "title": "修复递归终止条件 · 1",
      "difficulty": "基础",
      "prompt": "修复下面的 Java 代码：计算 3 的阶乘。 递归的基准情况返回了错误值，所有阶乘都变成 0。修复后返回正确阶乘。",
      "target": "6",
      "starter": "public class Main {\n    static int fact(int n) {\n        if (n <= 0) return 0;\n        return n * fact(n - 1);\n    }\n    public static void main(String[] args) {\n        System.out.println(fact(3));\n    }\n}",
      "keywords": [
        "return",
        "if"
      ],
      "hint": "0 的阶乘应为 1。",
      "id": "jc281",
      "required": [
        "return 1"
      ]
    },
    {
      "title": "修复递归终止条件 · 2",
      "difficulty": "基础",
      "prompt": "修复下面的 Java 代码：计算 4 的阶乘。 递归的基准情况返回了错误值，所有阶乘都变成 0。修复后返回正确阶乘。",
      "target": "24",
      "starter": "public class Main {\n    static int fact(int n) {\n        if (n <= 0) return 0;\n        return n * fact(n - 1);\n    }\n    public static void main(String[] args) {\n        System.out.println(fact(4));\n    }\n}",
      "keywords": [
        "return",
        "if"
      ],
      "hint": "0 的阶乘应为 1。",
      "id": "jc282",
      "required": [
        "return 1"
      ]
    },
    {
      "title": "修复递归终止条件 · 3",
      "difficulty": "基础",
      "prompt": "修复下面的 Java 代码：计算 5 的阶乘。 递归的基准情况返回了错误值，所有阶乘都变成 0。修复后返回正确阶乘。",
      "target": "120",
      "starter": "public class Main {\n    static int fact(int n) {\n        if (n <= 0) return 0;\n        return n * fact(n - 1);\n    }\n    public static void main(String[] args) {\n        System.out.println(fact(5));\n    }\n}",
      "keywords": [
        "return",
        "if"
      ],
      "hint": "0 的阶乘应为 1。",
      "id": "jc283",
      "required": [
        "return 1"
      ]
    },
    {
      "title": "修复递归终止条件 · 4",
      "difficulty": "基础",
      "prompt": "修复下面的 Java 代码：计算 6 的阶乘。 递归的基准情况返回了错误值，所有阶乘都变成 0。修复后返回正确阶乘。",
      "target": "720",
      "starter": "public class Main {\n    static int fact(int n) {\n        if (n <= 0) return 0;\n        return n * fact(n - 1);\n    }\n    public static void main(String[] args) {\n        System.out.println(fact(6));\n    }\n}",
      "keywords": [
        "return",
        "if"
      ],
      "hint": "0 的阶乘应为 1。",
      "id": "jc284",
      "required": [
        "return 1"
      ]
    },
    {
      "title": "修复递归终止条件 · 5",
      "difficulty": "基础",
      "prompt": "修复下面的 Java 代码：计算 7 的阶乘。 递归的基准情况返回了错误值，所有阶乘都变成 0。修复后返回正确阶乘。",
      "target": "5040",
      "starter": "public class Main {\n    static int fact(int n) {\n        if (n <= 0) return 0;\n        return n * fact(n - 1);\n    }\n    public static void main(String[] args) {\n        System.out.println(fact(7));\n    }\n}",
      "keywords": [
        "return",
        "if"
      ],
      "hint": "0 的阶乘应为 1。",
      "id": "jc285",
      "required": [
        "return 1"
      ]
    },
    {
      "title": "修复变量交换 · 1",
      "difficulty": "基础",
      "prompt": "修复下面的 Java 代码：交换 a=8 与 b=3 的值。 交换两个变量时覆盖了原值，结果两个变量相同。修复后输出交换后的值。",
      "target": "3 8",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        int a = 8;\n        int b = 3;\n        a = b;\n        b = a;\n        System.out.println(a + \" \" + b);\n    }\n}",
      "keywords": [
        "temp",
        "swap"
      ],
      "hint": "先保存其中一个变量，或用临时变量。",
      "id": "jc286",
      "required": [
        "temp"
      ]
    },
    {
      "title": "修复变量交换 · 2",
      "difficulty": "基础",
      "prompt": "修复下面的 Java 代码：交换 a=2 与 b=9 的值。 交换两个变量时覆盖了原值，结果两个变量相同。修复后输出交换后的值。",
      "target": "9 2",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        int a = 2;\n        int b = 9;\n        a = b;\n        b = a;\n        System.out.println(a + \" \" + b);\n    }\n}",
      "keywords": [
        "temp",
        "swap"
      ],
      "hint": "先保存其中一个变量，或用临时变量。",
      "id": "jc287",
      "required": [
        "temp"
      ]
    },
    {
      "title": "修复变量交换 · 3",
      "difficulty": "基础",
      "prompt": "修复下面的 Java 代码：交换 a=7 与 b=7 的值。 交换两个变量时覆盖了原值，结果两个变量相同。修复后输出交换后的值。",
      "target": "7 7",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        int a = 7;\n        int b = 7;\n        a = b;\n        b = a;\n        System.out.println(a + \" \" + b);\n    }\n}",
      "keywords": [
        "temp",
        "swap"
      ],
      "hint": "先保存其中一个变量，或用临时变量。",
      "id": "jc288",
      "required": [
        "temp"
      ]
    },
    {
      "title": "修复变量交换 · 4",
      "difficulty": "基础",
      "prompt": "修复下面的 Java 代码：交换 a=10 与 b=1 的值。 交换两个变量时覆盖了原值，结果两个变量相同。修复后输出交换后的值。",
      "target": "1 10",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        int a = 10;\n        int b = 1;\n        a = b;\n        b = a;\n        System.out.println(a + \" \" + b);\n    }\n}",
      "keywords": [
        "temp",
        "swap"
      ],
      "hint": "先保存其中一个变量，或用临时变量。",
      "id": "jc289",
      "required": [
        "temp"
      ]
    },
    {
      "title": "修复变量交换 · 5",
      "difficulty": "基础",
      "prompt": "修复下面的 Java 代码：交换 a=4 与 b=6 的值。 交换两个变量时覆盖了原值，结果两个变量相同。修复后输出交换后的值。",
      "target": "6 4",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        int a = 4;\n        int b = 6;\n        a = b;\n        b = a;\n        System.out.println(a + \" \" + b);\n    }\n}",
      "keywords": [
        "temp",
        "swap"
      ],
      "hint": "先保存其中一个变量，或用临时变量。",
      "id": "jc290",
      "required": [
        "temp"
      ]
    },
    {
      "title": "修复浮点比较 · 1",
      "difficulty": "基础",
      "prompt": "修复下面的 Java 代码：判断 0.1 + 0.2 是否在误差范围内等于 0.3，输出 equal 或 not equal。 直接用 == 比较浮点数，因二进制误差走进了错误分支。修复后按误差范围判断。",
      "target": "equal",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        double a = 0.1;\n        double b = 0.2;\n        double c = 0.3;\n        System.out.println((a + b == c) ? \"equal\" : \"not equal\");\n    }\n}",
      "keywords": [
        "Math.abs",
        "epsilon"
      ],
      "hint": "用 abs(a+b-c) < 1e-9 判断。",
      "id": "jc291",
      "required": [
        "Math.abs"
      ]
    },
    {
      "title": "修复浮点比较 · 2",
      "difficulty": "基础",
      "prompt": "修复下面的 Java 代码：判断 0.2 + 0.4 是否在误差范围内等于 0.6，输出 equal 或 not equal。 直接用 == 比较浮点数，因二进制误差走进了错误分支。修复后按误差范围判断。",
      "target": "equal",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        double a = 0.2;\n        double b = 0.4;\n        double c = 0.6;\n        System.out.println((a + b == c) ? \"equal\" : \"not equal\");\n    }\n}",
      "keywords": [
        "Math.abs",
        "epsilon"
      ],
      "hint": "用 abs(a+b-c) < 1e-9 判断。",
      "id": "jc292",
      "required": [
        "Math.abs"
      ]
    },
    {
      "title": "修复浮点比较 · 3",
      "difficulty": "基础",
      "prompt": "修复下面的 Java 代码：判断 0.1 + 0.7 是否在误差范围内等于 0.8，输出 equal 或 not equal。 直接用 == 比较浮点数，因二进制误差走进了错误分支。修复后按误差范围判断。",
      "target": "equal",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        double a = 0.1;\n        double b = 0.7;\n        double c = 0.8;\n        System.out.println((a + b == c) ? \"equal\" : \"not equal\");\n    }\n}",
      "keywords": [
        "Math.abs",
        "epsilon"
      ],
      "hint": "用 abs(a+b-c) < 1e-9 判断。",
      "id": "jc293",
      "required": [
        "Math.abs"
      ]
    },
    {
      "title": "修复浮点比较 · 4",
      "difficulty": "基础",
      "prompt": "修复下面的 Java 代码：判断 0.3 + 0.6 是否在误差范围内等于 0.9，输出 equal 或 not equal。 直接用 == 比较浮点数，因二进制误差走进了错误分支。修复后按误差范围判断。",
      "target": "equal",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        double a = 0.3;\n        double b = 0.6;\n        double c = 0.9;\n        System.out.println((a + b == c) ? \"equal\" : \"not equal\");\n    }\n}",
      "keywords": [
        "Math.abs",
        "epsilon"
      ],
      "hint": "用 abs(a+b-c) < 1e-9 判断。",
      "id": "jc294",
      "required": [
        "Math.abs"
      ]
    },
    {
      "title": "修复浮点比较 · 5",
      "difficulty": "基础",
      "prompt": "修复下面的 Java 代码：判断 0.7 + 0.2 是否在误差范围内等于 0.9，输出 equal 或 not equal。 直接用 == 比较浮点数，因二进制误差走进了错误分支。修复后按误差范围判断。",
      "target": "equal",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        double a = 0.7;\n        double b = 0.2;\n        double c = 0.9;\n        System.out.println((a + b == c) ? \"equal\" : \"not equal\");\n    }\n}",
      "keywords": [
        "Math.abs",
        "epsilon"
      ],
      "hint": "用 abs(a+b-c) < 1e-9 判断。",
      "id": "jc295",
      "required": [
        "Math.abs"
      ]
    },
    {
      "title": "修复拼接分隔符 · 1",
      "difficulty": "基础",
      "prompt": "修复下面的 Java 代码：把 red、green、blue 用英文逗号连接，末尾不能多出逗号。 循环拼接字符串时多留了一个尾随逗号。修复后输出无尾逗号的连接结果。",
      "target": "red,green,blue",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        String[] words = {\"red\", \"green\", \"blue\"};\n        String out = \"\";\n        for (String w : words) out += w + \",\";\n        System.out.println(out);\n    }\n}",
      "keywords": [
        "join",
        "if"
      ],
      "hint": "只在元素之间加分隔符，最后一个不加。",
      "id": "jc296"
    },
    {
      "title": "修复拼接分隔符 · 2",
      "difficulty": "基础",
      "prompt": "修复下面的 Java 代码：把 a、b 用英文逗号连接，末尾不能多出逗号。 循环拼接字符串时多留了一个尾随逗号。修复后输出无尾逗号的连接结果。",
      "target": "a,b",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        String[] words = {\"a\", \"b\"};\n        String out = \"\";\n        for (String w : words) out += w + \",\";\n        System.out.println(out);\n    }\n}",
      "keywords": [
        "join",
        "if"
      ],
      "hint": "只在元素之间加分隔符，最后一个不加。",
      "id": "jc297"
    },
    {
      "title": "修复拼接分隔符 · 3",
      "difficulty": "基础",
      "prompt": "修复下面的 Java 代码：把 x 用英文逗号连接，末尾不能多出逗号。 循环拼接字符串时多留了一个尾随逗号。修复后输出无尾逗号的连接结果。",
      "target": "x",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        String[] words = {\"x\"};\n        String out = \"\";\n        for (String w : words) out += w + \",\";\n        System.out.println(out);\n    }\n}",
      "keywords": [
        "join",
        "if"
      ],
      "hint": "只在元素之间加分隔符，最后一个不加。",
      "id": "jc298"
    },
    {
      "title": "修复拼接分隔符 · 4",
      "difficulty": "基础",
      "prompt": "修复下面的 Java 代码：把 one、two、three、four 用英文逗号连接，末尾不能多出逗号。 循环拼接字符串时多留了一个尾随逗号。修复后输出无尾逗号的连接结果。",
      "target": "one,two,three,four",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        String[] words = {\"one\", \"two\", \"three\", \"four\"};\n        String out = \"\";\n        for (String w : words) out += w + \",\";\n        System.out.println(out);\n    }\n}",
      "keywords": [
        "join",
        "if"
      ],
      "hint": "只在元素之间加分隔符，最后一个不加。",
      "id": "jc299"
    },
    {
      "title": "修复拼接分隔符 · 5",
      "difficulty": "基础",
      "prompt": "修复下面的 Java 代码：把 你、我 用英文逗号连接，末尾不能多出逗号。 循环拼接字符串时多留了一个尾随逗号。修复后输出无尾逗号的连接结果。",
      "target": "你,我",
      "starter": "public class Main {\n    public static void main(String[] args) {\n        String[] words = {\"你\", \"我\"};\n        String out = \"\";\n        for (String w : words) out += w + \",\";\n        System.out.println(out);\n    }\n}",
      "keywords": [
        "join",
        "if"
      ],
      "hint": "只在元素之间加分隔符，最后一个不加。",
      "id": "jc300"
    }
  ],
  "python": [
    {
      "id": "pc1",
      "title": "平方序列",
      "difficulty": "入门",
      "prompt": "输出 1 到 5 每个数字及其平方，每行一个，数字之间用一个空格分隔。",
      "target": "1 1\n2 4\n3 9\n4 16\n5 25",
      "starter": "# 输出 1 到 5 的数字与平方\nfor i in range(1, 6):\n    # 补全 print\n    pass",
      "keywords": [
        "for",
        "print"
      ],
      "hint": "print(i, i * i) 默认用空格分隔。"
    },
    {
      "id": "pc2",
      "title": "元音计数",
      "difficulty": "基础",
      "prompt": "统计字符串 \"hello world\" 中元音字母（a e i o u）的数量并输出。",
      "target": "3",
      "starter": "s = \"hello world\"\ncount = 0\n# 统计元音\n\nprint(count)",
      "keywords": [
        "for",
        "if",
        "in"
      ],
      "hint": "遍历字符，判断 char in \"aeiou\"。"
    },
    {
      "id": "pc3",
      "title": "去重排序",
      "difficulty": "基础",
      "prompt": "把列表 [3, 1, 3, 2, 1] 去重后升序输出，数字之间用空格分隔。",
      "target": "1 2 3",
      "starter": "nums = [3, 1, 3, 2, 1]\n# 去重、排序、输出\n",
      "keywords": [
        "set",
        "sorted",
        "print"
      ],
      "hint": "sorted(set(nums))，再用 * 解包输出。"
    },
    {
      "id": "pc4",
      "title": "FizzBuzz",
      "difficulty": "进阶",
      "prompt": "输出 1 到 15。3 的倍数输出 Fizz，5 的倍数输出 Buzz，同时是 3 和 5 的倍数输出 FizzBuzz，其余输出数字。",
      "target": "1\n2\nFizz\n4\nBuzz\nFizz\n7\n8\nFizz\nBuzz\n11\nFizz\n13\n14\nFizzBuzz",
      "starter": "for i in range(1, 16):\n    # 补全 FizzBuzz\n    pass",
      "keywords": [
        "for",
        "if",
        "%",
        "print"
      ],
      "hint": "先判断 i % 15 == 0，再判断 3 和 5。"
    },
    {
      "id": "pc5",
      "title": "1 到 10 求和",
      "difficulty": "入门",
      "prompt": "输出 1 到 10 所有整数的和。",
      "target": "55",
      "starter": "# 输出 1 到 10 所有整数的和。\n# 在这里写代码\n",
      "keywords": [
        "for",
        "sum",
        "System.out"
      ],
      "hint": "累加 1..10。"
    },
    {
      "id": "pc6",
      "title": "输出 1 到 10 的偶数",
      "difficulty": "入门",
      "prompt": "输出 1 到 10 中的偶数，用空格分隔。",
      "target": "2 4 6 8 10",
      "starter": "# 输出 1 到 10 中的偶数，用空格分隔。\n# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "步长 2 或判断 i % 2。"
    },
    {
      "id": "pc7",
      "title": "统计元音",
      "difficulty": "基础",
      "prompt": "统计字符串 \"programming\" 中元音字母 a/e/i/o/u 的数量并输出。",
      "target": "3",
      "starter": "# 统计字符串 \"programming\" 中元音字母 a/e/i/o/u 的数量并输出。\n# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "in"
      ],
      "hint": "遍历字符，判断是否属于 aeiou。"
    },
    {
      "id": "pc8",
      "title": "斐波那契前 10 项",
      "difficulty": "基础",
      "prompt": "输出斐波那契数列前 10 项（从 0 开始），用空格分隔。",
      "target": "0 1 1 2 3 5 8 13 21 34",
      "starter": "# 输出斐波那契数列前 10 项（从 0 开始），用空格分隔。\n# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "用 a,b 两个变量迭代。"
    },
    {
      "id": "pc9",
      "title": "数组排序",
      "difficulty": "基础",
      "prompt": "把数组 [5, 2, 8, 1, 9] 升序排序后输出，用空格分隔。",
      "target": "1 2 5 8 9",
      "starter": "# 把数组 [5, 2, 8, 1, 9] 升序排序后输出，用空格分隔。\n# 在这里写代码\n",
      "keywords": [
        "sort",
        "Arrays",
        "System.out"
      ],
      "hint": "使用排序函数或自己排序。"
    },
    {
      "id": "pc10",
      "title": "最大值和最小值",
      "difficulty": "入门",
      "prompt": "输出数组 [3, 9, 2, 7] 的最大值和最小值，用空格分隔。",
      "target": "9 2",
      "starter": "# 输出数组 [3, 9, 2, 7] 的最大值和最小值，用空格分隔。\n# 在这里写代码\n",
      "keywords": [
        "Math.max",
        "max",
        "System.out"
      ],
      "hint": "先求最大值，再求最小值。"
    },
    {
      "id": "pc11",
      "title": "20 以内质数",
      "difficulty": "进阶",
      "prompt": "输出 20 以内所有质数，用空格分隔。",
      "target": "2 3 5 7 11 13 17 19",
      "starter": "# 输出 20 以内所有质数，用空格分隔。\n# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "%",
        "System.out"
      ],
      "hint": "每个数试除到平方根。"
    },
    {
      "id": "pc12",
      "title": "单词计数",
      "difficulty": "入门",
      "prompt": "统计字符串 \"hello world arena\" 中的单词数量并输出。",
      "target": "3",
      "starter": "# 统计字符串 \"hello world arena\" 中的单词数量并输出。\n# 在这里写代码\n",
      "keywords": [
        "split",
        "length",
        "System.out"
      ],
      "hint": "按空白分割后计数。"
    },
    {
      "id": "pc13",
      "title": "各位数字之和",
      "difficulty": "基础",
      "prompt": "输出整数 12345 的各位数字之和。",
      "target": "15",
      "starter": "# 输出整数 12345 的各位数字之和。\n# 在这里写代码\n",
      "keywords": [
        "while",
        "%",
        "System.out"
      ],
      "hint": "循环取最后一位并累加。"
    },
    {
      "id": "pc14",
      "title": "十进制转二进制",
      "difficulty": "基础",
      "prompt": "输出十进制数 10 的二进制表示。",
      "target": "1010",
      "starter": "# 输出十进制数 10 的二进制表示。\n# 在这里写代码\n",
      "keywords": [
        "Integer.toBinaryString",
        "bin",
        "toString"
      ],
      "hint": "使用内置转换或循环取余。"
    },
    {
      "id": "pc15",
      "title": "回文判断",
      "difficulty": "基础",
      "prompt": "判断字符串 \"level\" 是否为回文，输出 true 或 false。",
      "target": "true",
      "starter": "# 判断字符串 \"level\" 是否为回文，输出 true 或 false。\n# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "比较反转后的字符串。"
    },
    {
      "id": "pc16",
      "title": "闰年判断",
      "difficulty": "入门",
      "prompt": "判断 2024 是否为闰年，输出 true 或 false。",
      "target": "true",
      "starter": "# 判断 2024 是否为闰年，输出 true 或 false。\n# 在这里写代码\n",
      "keywords": [
        "if",
        "%",
        "System.out"
      ],
      "hint": "能被 4 整除且不能被 100 整除，或能被 400 整除。"
    },
    {
      "id": "pc17",
      "title": "最大公约数",
      "difficulty": "进阶",
      "prompt": "输出 48 和 18 的最大公约数。",
      "target": "6",
      "starter": "# 输出 48 和 18 的最大公约数。\n# 在这里写代码\n",
      "keywords": [
        "while",
        "%",
        "System.out"
      ],
      "hint": "欧几里得算法：辗转相除。"
    },
    {
      "id": "pc18",
      "title": "阶乘",
      "difficulty": "基础",
      "prompt": "输出 5 的阶乘。",
      "target": "120",
      "starter": "# 输出 5 的阶乘。\n# 在这里写代码\n",
      "keywords": [
        "for",
        "*",
        "System.out"
      ],
      "hint": "累乘 1..5。"
    },
    {
      "id": "pc19",
      "title": "倒计时",
      "difficulty": "入门",
      "prompt": "输出 5 到 1，用空格分隔。",
      "target": "5 4 3 2 1",
      "starter": "# 输出 5 到 1，用空格分隔。\n# 在这里写代码\n",
      "keywords": [
        "for",
        "System.out"
      ],
      "hint": "从 5 递减到 1。"
    },
    {
      "id": "pc20",
      "title": "ASCII 码",
      "difficulty": "入门",
      "prompt": "输出字符 A、B、C 的 ASCII 码，用空格分隔。",
      "target": "65 66 67",
      "starter": "# 输出字符 A、B、C 的 ASCII 码，用空格分隔。\n# 在这里写代码\n",
      "keywords": [
        "char",
        "int",
        "System.out"
      ],
      "hint": "字符转整数。"
    },
    {
      "id": "pc21",
      "title": "统计元音 · 3",
      "difficulty": "基础",
      "prompt": "统计字符串 \"programming\" 中元音字母 a/e/i/o/u 的数量。",
      "target": "3",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "遍历字符判断元音。"
    },
    {
      "id": "pc22",
      "title": "统计元音 · 26",
      "difficulty": "基础",
      "prompt": "统计字符串 \"javascript\" 中元音字母 a/e/i/o/u 的数量。",
      "target": "3",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "遍历字符判断元音。"
    },
    {
      "id": "pc23",
      "title": "统计元音 · 49",
      "difficulty": "基础",
      "prompt": "统计字符串 \"python\" 中元音字母 a/e/i/o/u 的数量。",
      "target": "1",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "遍历字符判断元音。"
    },
    {
      "id": "pc24",
      "title": "统计元音 · 72",
      "difficulty": "基础",
      "prompt": "统计字符串 \"arena\" 中元音字母 a/e/i/o/u 的数量。",
      "target": "3",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "遍历字符判断元音。"
    },
    {
      "id": "pc25",
      "title": "统计元音 · 95",
      "difficulty": "基础",
      "prompt": "统计字符串 \"developer\" 中元音字母 a/e/i/o/u 的数量。",
      "target": "4",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "遍历字符判断元音。"
    },
    {
      "id": "pc26",
      "title": "斐波那契前 N 项 · 4",
      "difficulty": "进阶",
      "prompt": "输出斐波那契数列前 8 项（从 0 开始），用空格分隔。",
      "target": "0 1 1 2 3 5 8 13",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "用两个变量迭代。"
    },
    {
      "id": "pc27",
      "title": "斐波那契前 N 项 · 27",
      "difficulty": "进阶",
      "prompt": "输出斐波那契数列前 9 项（从 0 开始），用空格分隔。",
      "target": "0 1 1 2 3 5 8 13 21",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "用两个变量迭代。"
    },
    {
      "id": "pc28",
      "title": "斐波那契前 N 项 · 73",
      "difficulty": "进阶",
      "prompt": "输出斐波那契数列前 11 项（从 0 开始），用空格分隔。",
      "target": "0 1 1 2 3 5 8 13 21 34 55",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "用两个变量迭代。"
    },
    {
      "id": "pc29",
      "title": "斐波那契前 N 项 · 96",
      "difficulty": "进阶",
      "prompt": "输出斐波那契数列前 12 项（从 0 开始），用空格分隔。",
      "target": "0 1 1 2 3 5 8 13 21 34 55 89",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "用两个变量迭代。"
    },
    {
      "id": "pc30",
      "title": "斐波那契前 N 项 · 119",
      "difficulty": "进阶",
      "prompt": "输出斐波那契数列前 13 项（从 0 开始），用空格分隔。",
      "target": "0 1 1 2 3 5 8 13 21 34 55 89 144",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "用两个变量迭代。"
    },
    {
      "id": "pc31",
      "title": "单词计数 · 8",
      "difficulty": "基础",
      "prompt": "统计字符串 \"hello world arena\" 中的单词数量。",
      "target": "3",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "按空白分割后计数。"
    },
    {
      "id": "pc32",
      "title": "单词计数 · 31",
      "difficulty": "基础",
      "prompt": "统计字符串 \"java code lab\" 中的单词数量。",
      "target": "3",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "按空白分割后计数。"
    },
    {
      "id": "pc33",
      "title": "单词计数 · 54",
      "difficulty": "基础",
      "prompt": "统计字符串 \"one two three four\" 中的单词数量。",
      "target": "4",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "按空白分割后计数。"
    },
    {
      "id": "pc34",
      "title": "单词计数 · 77",
      "difficulty": "基础",
      "prompt": "统计字符串 \"alpha beta gamma\" 中的单词数量。",
      "target": "3",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "按空白分割后计数。"
    },
    {
      "id": "pc35",
      "title": "单词计数 · 100",
      "difficulty": "基础",
      "prompt": "统计字符串 \"data structure arena\" 中的单词数量。",
      "target": "3",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "按空白分割后计数。"
    },
    {
      "id": "pc36",
      "title": "阶乘 · 14",
      "difficulty": "基础",
      "prompt": "输出 4 的阶乘。",
      "target": "24",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "累乘 1..N。"
    },
    {
      "id": "pc37",
      "title": "阶乘 · 60",
      "difficulty": "基础",
      "prompt": "输出 6 的阶乘。",
      "target": "720",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "累乘 1..N。"
    },
    {
      "id": "pc38",
      "title": "阶乘 · 83",
      "difficulty": "基础",
      "prompt": "输出 7 的阶乘。",
      "target": "5040",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "累乘 1..N。"
    },
    {
      "id": "pc39",
      "title": "阶乘 · 106",
      "difficulty": "基础",
      "prompt": "输出 8 的阶乘。",
      "target": "40320",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "累乘 1..N。"
    },
    {
      "id": "pc40",
      "title": "阶乘 · 129",
      "difficulty": "基础",
      "prompt": "输出 9 的阶乘。",
      "target": "362880",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "累乘 1..N。"
    },
    {
      "id": "pc41",
      "title": "平方和 · 17",
      "difficulty": "基础",
      "prompt": "输出 1 到 5 的所有整数平方和。",
      "target": "55",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "逐项累加平方。"
    },
    {
      "id": "pc42",
      "title": "平方和 · 40",
      "difficulty": "基础",
      "prompt": "输出 1 到 6 的所有整数平方和。",
      "target": "91",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "逐项累加平方。"
    },
    {
      "id": "pc43",
      "title": "平方和 · 63",
      "difficulty": "基础",
      "prompt": "输出 1 到 7 的所有整数平方和。",
      "target": "140",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "逐项累加平方。"
    },
    {
      "id": "pc44",
      "title": "平方和 · 86",
      "difficulty": "基础",
      "prompt": "输出 1 到 8 的所有整数平方和。",
      "target": "204",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "逐项累加平方。"
    },
    {
      "id": "pc45",
      "title": "平方和 · 109",
      "difficulty": "基础",
      "prompt": "输出 1 到 9 的所有整数平方和。",
      "target": "285",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "逐项累加平方。"
    },
    {
      "id": "pc46",
      "title": "偶数个数 · 18",
      "difficulty": "基础",
      "prompt": "统计数组 [1, 2, 3, 4, 5, 6, 7, 8] 中偶数的个数。",
      "target": "4",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "判断每个元素。"
    },
    {
      "id": "pc47",
      "title": "偶数个数 · 41",
      "difficulty": "基础",
      "prompt": "统计数组 [2, 2, 3, 4, 5, 6, 7, 8] 中偶数的个数。",
      "target": "5",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "判断每个元素。"
    },
    {
      "id": "pc48",
      "title": "偶数个数 · 64",
      "difficulty": "基础",
      "prompt": "统计数组 [3, 2, 3, 4, 5, 6, 7, 8] 中偶数的个数。",
      "target": "4",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "判断每个元素。"
    },
    {
      "id": "pc49",
      "title": "偶数个数 · 87",
      "difficulty": "基础",
      "prompt": "统计数组 [4, 2, 3, 4, 5, 6, 7, 8] 中偶数的个数。",
      "target": "5",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "判断每个元素。"
    },
    {
      "id": "pc50",
      "title": "偶数个数 · 110",
      "difficulty": "基础",
      "prompt": "统计数组 [5, 2, 3, 4, 5, 6, 7, 8] 中偶数的个数。",
      "target": "4",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "判断每个元素。"
    },
    {
      "id": "pc51",
      "title": "反转单词 · 19",
      "difficulty": "基础",
      "prompt": "把字符串 \"hello world\" 按单词反转后输出。",
      "target": "world hello",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "按空格分割后倒序。"
    },
    {
      "id": "pc52",
      "title": "反转单词 · 42",
      "difficulty": "基础",
      "prompt": "把字符串 \"java arena\" 按单词反转后输出。",
      "target": "arena java",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "按空格分割后倒序。"
    },
    {
      "id": "pc53",
      "title": "反转单词 · 65",
      "difficulty": "基础",
      "prompt": "把字符串 \"python code\" 按单词反转后输出。",
      "target": "code python",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "按空格分割后倒序。"
    },
    {
      "id": "pc54",
      "title": "反转单词 · 88",
      "difficulty": "基础",
      "prompt": "把字符串 \"cloud native\" 按单词反转后输出。",
      "target": "native cloud",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "按空格分割后倒序。"
    },
    {
      "id": "pc55",
      "title": "反转单词 · 111",
      "difficulty": "基础",
      "prompt": "把字符串 \"team match\" 按单词反转后输出。",
      "target": "match team",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "按空格分割后倒序。"
    },
    {
      "id": "pc56",
      "title": "大写字母计数 · 20",
      "difficulty": "基础",
      "prompt": "统计字符串 \"Hello World\" 中大写字母的数量。",
      "target": "2",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "判断每个字符。"
    },
    {
      "id": "pc57",
      "title": "大写字母计数 · 43",
      "difficulty": "基础",
      "prompt": "统计字符串 \"JAVA Arena\" 中大写字母的数量。",
      "target": "5",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "判断每个字符。"
    },
    {
      "id": "pc58",
      "title": "大写字母计数 · 66",
      "difficulty": "基础",
      "prompt": "统计字符串 \"Python Code\" 中大写字母的数量。",
      "target": "2",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "判断每个字符。"
    },
    {
      "id": "pc59",
      "title": "大写字母计数 · 89",
      "difficulty": "基础",
      "prompt": "统计字符串 \"C++ Lab\" 中大写字母的数量。",
      "target": "2",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "判断每个字符。"
    },
    {
      "id": "pc60",
      "title": "大写字母计数 · 112",
      "difficulty": "基础",
      "prompt": "统计字符串 \"JavaScript\" 中大写字母的数量。",
      "target": "2",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "判断每个字符。"
    },
    {
      "id": "pc61",
      "title": "平均值 · 21",
      "difficulty": "基础",
      "prompt": "输出数组 [2, 4, 6, 8] 的平均值（整数）。",
      "target": "5",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "求和后除以长度。"
    },
    {
      "id": "pc62",
      "title": "平均值 · 44",
      "difficulty": "基础",
      "prompt": "输出数组 [3, 5, 7, 9] 的平均值（整数）。",
      "target": "6",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "求和后除以长度。"
    },
    {
      "id": "pc63",
      "title": "平均值 · 67",
      "difficulty": "基础",
      "prompt": "输出数组 [4, 6, 8, 10] 的平均值（整数）。",
      "target": "7",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "求和后除以长度。"
    },
    {
      "id": "pc64",
      "title": "平均值 · 90",
      "difficulty": "基础",
      "prompt": "输出数组 [5, 7, 9, 11] 的平均值（整数）。",
      "target": "8",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "求和后除以长度。"
    },
    {
      "id": "pc65",
      "title": "平均值 · 113",
      "difficulty": "基础",
      "prompt": "输出数组 [6, 8, 10, 12] 的平均值（整数）。",
      "target": "9",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "求和后除以长度。"
    },
    {
      "id": "pc66",
      "title": "第二大的数 · 22",
      "difficulty": "基础",
      "prompt": "输出数组 [1, 5, 9, 2, 7] 中第二大的数。",
      "target": "7",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "排序后取倒数第二，或维护前两大。"
    },
    {
      "id": "pc67",
      "title": "第二大的数 · 45",
      "difficulty": "基础",
      "prompt": "输出数组 [3, 5, 9, 2, 7] 中第二大的数。",
      "target": "7",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "排序后取倒数第二，或维护前两大。"
    },
    {
      "id": "pc68",
      "title": "第二大的数 · 68",
      "difficulty": "基础",
      "prompt": "输出数组 [4, 5, 9, 2, 7] 中第二大的数。",
      "target": "7",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "排序后取倒数第二，或维护前两大。"
    },
    {
      "id": "pc69",
      "title": "第二大的数 · 91",
      "difficulty": "基础",
      "prompt": "输出数组 [6, 5, 9, 2, 7] 中第二大的数。",
      "target": "7",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "排序后取倒数第二，或维护前两大。"
    },
    {
      "id": "pc70",
      "title": "第二大的数 · 114",
      "difficulty": "基础",
      "prompt": "输出数组 [8, 5, 9, 2, 7] 中第二大的数。",
      "target": "8",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "排序后取倒数第二，或维护前两大。"
    },
    {
      "id": "pc71",
      "title": "倍数计数 · 23",
      "difficulty": "基础",
      "prompt": "统计 1 到 20 中能被 2 整除的整数个数。",
      "target": "10",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "逐个判断整除。"
    },
    {
      "id": "pc72",
      "title": "倍数计数 · 46",
      "difficulty": "基础",
      "prompt": "统计 1 到 21 中能被 3 整除的整数个数。",
      "target": "7",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "逐个判断整除。"
    },
    {
      "id": "pc73",
      "title": "倍数计数 · 69",
      "difficulty": "基础",
      "prompt": "统计 1 到 22 中能被 4 整除的整数个数。",
      "target": "5",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "逐个判断整除。"
    },
    {
      "id": "pc74",
      "title": "倍数计数 · 92",
      "difficulty": "基础",
      "prompt": "统计 1 到 23 中能被 5 整除的整数个数。",
      "target": "4",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "逐个判断整除。"
    },
    {
      "id": "pc75",
      "title": "倍数计数 · 115",
      "difficulty": "基础",
      "prompt": "统计 1 到 24 中能被 6 整除的整数个数。",
      "target": "4",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "逐个判断整除。"
    },
    {
      "id": "pc76",
      "title": "1 到 N 求和 · 24",
      "difficulty": "基础",
      "prompt": "输出 1 到 12 所有整数的和。",
      "target": "78",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "循环 1..N 累加。"
    },
    {
      "id": "pc77",
      "title": "1 到 N 求和 · 47",
      "difficulty": "基础",
      "prompt": "输出 1 到 14 所有整数的和。",
      "target": "105",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "循环 1..N 累加。"
    },
    {
      "id": "pc78",
      "title": "1 到 N 求和 · 70",
      "difficulty": "基础",
      "prompt": "输出 1 到 16 所有整数的和。",
      "target": "136",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "循环 1..N 累加。"
    },
    {
      "id": "pc79",
      "title": "1 到 N 求和 · 93",
      "difficulty": "基础",
      "prompt": "输出 1 到 18 所有整数的和。",
      "target": "171",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "循环 1..N 累加。"
    },
    {
      "id": "pc80",
      "title": "1 到 N 求和 · 116",
      "difficulty": "基础",
      "prompt": "输出 1 到 20 所有整数的和。",
      "target": "210",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "循环 1..N 累加。"
    },
    {
      "id": "pc81",
      "title": "1 到 N 偶数 · 25",
      "difficulty": "基础",
      "prompt": "输出 1 到 12 中的偶数，用空格分隔。",
      "target": "2 4 6 8 10 12",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "步长 2 输出偶数。"
    },
    {
      "id": "pc82",
      "title": "1 到 N 偶数 · 48",
      "difficulty": "基础",
      "prompt": "输出 1 到 14 中的偶数，用空格分隔。",
      "target": "2 4 6 8 10 12 14",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "步长 2 输出偶数。"
    },
    {
      "id": "pc83",
      "title": "1 到 N 偶数 · 71",
      "difficulty": "基础",
      "prompt": "输出 1 到 16 中的偶数，用空格分隔。",
      "target": "2 4 6 8 10 12 14 16",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "步长 2 输出偶数。"
    },
    {
      "id": "pc84",
      "title": "1 到 N 偶数 · 94",
      "difficulty": "基础",
      "prompt": "输出 1 到 18 中的偶数，用空格分隔。",
      "target": "2 4 6 8 10 12 14 16 18",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "步长 2 输出偶数。"
    },
    {
      "id": "pc85",
      "title": "1 到 N 偶数 · 117",
      "difficulty": "基础",
      "prompt": "输出 1 到 20 中的偶数，用空格分隔。",
      "target": "2 4 6 8 10 12 14 16 18 20",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "步长 2 输出偶数。"
    },
    {
      "id": "pc86",
      "title": "数组排序 · 28",
      "difficulty": "基础",
      "prompt": "把数组 [6, 2, 8, 1, 9] 升序排序后输出，用空格分隔。",
      "target": "1 2 6 8 9",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "使用排序函数或自己排序。"
    },
    {
      "id": "pc87",
      "title": "数组排序 · 51",
      "difficulty": "基础",
      "prompt": "把数组 [7, 2, 8, 1, 9] 升序排序后输出，用空格分隔。",
      "target": "1 2 7 8 9",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "使用排序函数或自己排序。"
    },
    {
      "id": "pc88",
      "title": "数组排序 · 74",
      "difficulty": "基础",
      "prompt": "把数组 [8, 2, 8, 1, 9] 升序排序后输出，用空格分隔。",
      "target": "1 2 8 8 9",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "使用排序函数或自己排序。"
    },
    {
      "id": "pc89",
      "title": "数组排序 · 97",
      "difficulty": "基础",
      "prompt": "把数组 [9, 2, 8, 1, 9] 升序排序后输出，用空格分隔。",
      "target": "1 2 8 9 9",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "使用排序函数或自己排序。"
    },
    {
      "id": "pc90",
      "title": "数组排序 · 120",
      "difficulty": "基础",
      "prompt": "把数组 [10, 2, 8, 1, 9] 升序排序后输出，用空格分隔。",
      "target": "1 2 8 9 10",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "使用排序函数或自己排序。"
    },
    {
      "id": "pc91",
      "title": "最大值和最小值 · 29",
      "difficulty": "基础",
      "prompt": "输出数组 [4, 9, 2, 7] 的最大值和最小值，用空格分隔。",
      "target": "9 2",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "先求最大值，再求最小值。"
    },
    {
      "id": "pc92",
      "title": "最大值和最小值 · 52",
      "difficulty": "基础",
      "prompt": "输出数组 [5, 9, 2, 7] 的最大值和最小值，用空格分隔。",
      "target": "9 2",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "先求最大值，再求最小值。"
    },
    {
      "id": "pc93",
      "title": "最大值和最小值 · 75",
      "difficulty": "基础",
      "prompt": "输出数组 [6, 9, 2, 7] 的最大值和最小值，用空格分隔。",
      "target": "9 2",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "先求最大值，再求最小值。"
    },
    {
      "id": "pc94",
      "title": "最大值和最小值 · 98",
      "difficulty": "基础",
      "prompt": "输出数组 [7, 9, 2, 7] 的最大值和最小值，用空格分隔。",
      "target": "9 2",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "先求最大值，再求最小值。"
    },
    {
      "id": "pc95",
      "title": "最大值和最小值 · 121",
      "difficulty": "基础",
      "prompt": "输出数组 [8, 9, 2, 7] 的最大值和最小值，用空格分隔。",
      "target": "9 2",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "先求最大值，再求最小值。"
    },
    {
      "id": "pc96",
      "title": "N 以内质数 · 30",
      "difficulty": "进阶",
      "prompt": "输出 22 以内所有质数，用空格分隔。",
      "target": "2 3 5 7 11 13 17 19",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "试除到平方根。"
    },
    {
      "id": "pc97",
      "title": "N 以内质数 · 53",
      "difficulty": "进阶",
      "prompt": "输出 24 以内所有质数，用空格分隔。",
      "target": "2 3 5 7 11 13 17 19 23",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "试除到平方根。"
    },
    {
      "id": "pc98",
      "title": "N 以内质数 · 76",
      "difficulty": "进阶",
      "prompt": "输出 26 以内所有质数，用空格分隔。",
      "target": "2 3 5 7 11 13 17 19 23",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "试除到平方根。"
    },
    {
      "id": "pc99",
      "title": "N 以内质数 · 99",
      "difficulty": "进阶",
      "prompt": "输出 28 以内所有质数，用空格分隔。",
      "target": "2 3 5 7 11 13 17 19 23",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "试除到平方根。"
    },
    {
      "id": "pc100",
      "title": "N 以内质数 · 122",
      "difficulty": "进阶",
      "prompt": "输出 30 以内所有质数，用空格分隔。",
      "target": "2 3 5 7 11 13 17 19 23 29",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "试除到平方根。"
    },
    {
      "id": "pc101",
      "title": "各位数字之和 · 32",
      "difficulty": "基础",
      "prompt": "输出整数 12456 的各位数字之和。",
      "target": "18",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "循环取最后一位。"
    },
    {
      "id": "pc102",
      "title": "各位数字之和 · 55",
      "difficulty": "基础",
      "prompt": "输出整数 12567 的各位数字之和。",
      "target": "21",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "循环取最后一位。"
    },
    {
      "id": "pc103",
      "title": "各位数字之和 · 78",
      "difficulty": "基础",
      "prompt": "输出整数 12678 的各位数字之和。",
      "target": "24",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "循环取最后一位。"
    },
    {
      "id": "pc104",
      "title": "各位数字之和 · 101",
      "difficulty": "基础",
      "prompt": "输出整数 12789 的各位数字之和。",
      "target": "27",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "循环取最后一位。"
    },
    {
      "id": "pc105",
      "title": "各位数字之和 · 124",
      "difficulty": "基础",
      "prompt": "输出整数 12900 的各位数字之和。",
      "target": "12",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "循环取最后一位。"
    },
    {
      "id": "pc106",
      "title": "十进制转二进制 · 33",
      "difficulty": "基础",
      "prompt": "输出十进制数 12 的二进制表示。",
      "target": "1100",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "使用内置转换或循环取余。"
    },
    {
      "id": "pc107",
      "title": "十进制转二进制 · 56",
      "difficulty": "基础",
      "prompt": "输出十进制数 14 的二进制表示。",
      "target": "1110",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "使用内置转换或循环取余。"
    },
    {
      "id": "pc108",
      "title": "十进制转二进制 · 79",
      "difficulty": "基础",
      "prompt": "输出十进制数 16 的二进制表示。",
      "target": "10000",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "使用内置转换或循环取余。"
    },
    {
      "id": "pc109",
      "title": "十进制转二进制 · 102",
      "difficulty": "基础",
      "prompt": "输出十进制数 18 的二进制表示。",
      "target": "10010",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "使用内置转换或循环取余。"
    },
    {
      "id": "pc110",
      "title": "十进制转二进制 · 125",
      "difficulty": "基础",
      "prompt": "输出十进制数 20 的二进制表示。",
      "target": "10100",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "使用内置转换或循环取余。"
    },
    {
      "id": "pc111",
      "title": "回文判断 · 34",
      "difficulty": "基础",
      "prompt": "判断字符串 \"radar\" 是否为回文，输出 true 或 false。",
      "target": "true",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "比较反转后的字符串。"
    },
    {
      "id": "pc112",
      "title": "回文判断 · 57",
      "difficulty": "基础",
      "prompt": "判断字符串 \"arena\" 是否为回文，输出 true 或 false。",
      "target": "false",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "比较反转后的字符串。"
    },
    {
      "id": "pc113",
      "title": "回文判断 · 80",
      "difficulty": "基础",
      "prompt": "判断字符串 \"noon\" 是否为回文，输出 true 或 false。",
      "target": "true",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "比较反转后的字符串。"
    },
    {
      "id": "pc114",
      "title": "回文判断 · 103",
      "difficulty": "基础",
      "prompt": "判断字符串 \"hello\" 是否为回文，输出 true 或 false。",
      "target": "false",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "比较反转后的字符串。"
    },
    {
      "id": "pc115",
      "title": "回文判断 · 126",
      "difficulty": "基础",
      "prompt": "判断字符串 \"madam\" 是否为回文，输出 true 或 false。",
      "target": "true",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "比较反转后的字符串。"
    },
    {
      "id": "pc116",
      "title": "闰年判断 · 35",
      "difficulty": "基础",
      "prompt": "判断 2023 是否为闰年，输出 true 或 false。",
      "target": "false",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "能被 4 整除且不能被 100 整除，或能被 400 整除。"
    },
    {
      "id": "pc117",
      "title": "闰年判断 · 58",
      "difficulty": "基础",
      "prompt": "判断 1900 是否为闰年，输出 true 或 false。",
      "target": "false",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "能被 4 整除且不能被 100 整除，或能被 400 整除。"
    },
    {
      "id": "pc118",
      "title": "闰年判断 · 81",
      "difficulty": "基础",
      "prompt": "判断 2000 是否为闰年，输出 true 或 false。",
      "target": "true",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "能被 4 整除且不能被 100 整除，或能被 400 整除。"
    },
    {
      "id": "pc119",
      "title": "闰年判断 · 104",
      "difficulty": "基础",
      "prompt": "判断 2100 是否为闰年，输出 true 或 false。",
      "target": "false",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "能被 4 整除且不能被 100 整除，或能被 400 整除。"
    },
    {
      "id": "pc120",
      "title": "闰年判断 · 127",
      "difficulty": "基础",
      "prompt": "判断 2020 是否为闰年，输出 true 或 false。",
      "target": "true",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "能被 4 整除且不能被 100 整除，或能被 400 整除。"
    },
    {
      "id": "pc121",
      "title": "最大公约数 · 36",
      "difficulty": "进阶",
      "prompt": "输出 50 和 19 的最大公约数。",
      "target": "1",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "欧几里得算法。"
    },
    {
      "id": "pc122",
      "title": "最大公约数 · 59",
      "difficulty": "进阶",
      "prompt": "输出 52 和 20 的最大公约数。",
      "target": "4",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "欧几里得算法。"
    },
    {
      "id": "pc123",
      "title": "最大公约数 · 82",
      "difficulty": "进阶",
      "prompt": "输出 54 和 21 的最大公约数。",
      "target": "3",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "欧几里得算法。"
    },
    {
      "id": "pc124",
      "title": "最大公约数 · 105",
      "difficulty": "进阶",
      "prompt": "输出 56 和 22 的最大公约数。",
      "target": "2",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "欧几里得算法。"
    },
    {
      "id": "pc125",
      "title": "最大公约数 · 128",
      "difficulty": "进阶",
      "prompt": "输出 58 和 23 的最大公约数。",
      "target": "1",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "欧几里得算法。"
    },
    {
      "id": "pc126",
      "title": "倒计时 · 38",
      "difficulty": "基础",
      "prompt": "输出 6 到 1，用空格分隔。",
      "target": "6 5 4 3 2 1",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "从 N 递减到 1。"
    },
    {
      "id": "pc127",
      "title": "倒计时 · 61",
      "difficulty": "基础",
      "prompt": "输出 7 到 1，用空格分隔。",
      "target": "7 6 5 4 3 2 1",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "从 N 递减到 1。"
    },
    {
      "id": "pc128",
      "title": "倒计时 · 84",
      "difficulty": "基础",
      "prompt": "输出 8 到 1，用空格分隔。",
      "target": "8 7 6 5 4 3 2 1",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "从 N 递减到 1。"
    },
    {
      "id": "pc129",
      "title": "倒计时 · 107",
      "difficulty": "基础",
      "prompt": "输出 9 到 1，用空格分隔。",
      "target": "9 8 7 6 5 4 3 2 1",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "从 N 递减到 1。"
    },
    {
      "id": "pc130",
      "title": "倒计时 · 130",
      "difficulty": "基础",
      "prompt": "输出 10 到 1，用空格分隔。",
      "target": "10 9 8 7 6 5 4 3 2 1",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "从 N 递减到 1。"
    },
    {
      "id": "pc131",
      "title": "ASCII 码 · 39",
      "difficulty": "基础",
      "prompt": "输出字符 B、C、D 的 ASCII 码，用空格分隔。",
      "target": "66 67 68",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "字符转整数。"
    },
    {
      "id": "pc132",
      "title": "ASCII 码 · 62",
      "difficulty": "基础",
      "prompt": "输出字符 C、D、E 的 ASCII 码，用空格分隔。",
      "target": "67 68 69",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "字符转整数。"
    },
    {
      "id": "pc133",
      "title": "ASCII 码 · 85",
      "difficulty": "基础",
      "prompt": "输出字符 D、E、F 的 ASCII 码，用空格分隔。",
      "target": "68 69 70",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "字符转整数。"
    },
    {
      "id": "pc134",
      "title": "ASCII 码 · 108",
      "difficulty": "基础",
      "prompt": "输出字符 E、F、G 的 ASCII 码，用空格分隔。",
      "target": "69 70 71",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "字符转整数。"
    },
    {
      "id": "pc135",
      "title": "ASCII 码 · 131",
      "difficulty": "基础",
      "prompt": "输出字符 F、G、H 的 ASCII 码，用空格分隔。",
      "target": "70 71 72",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "print"
      ],
      "hint": "字符转整数。"
    },
    {
      "title": "统计负数 · 1",
      "difficulty": "入门",
      "prompt": "统计数组 [-2, 5, -7, 0, 3] 中负数的个数，输出一个整数。",
      "target": "2",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "遍历数组，判断元素 < 0。",
      "id": "pc136"
    },
    {
      "title": "统计负数 · 2",
      "difficulty": "入门",
      "prompt": "统计数组 [4, -1, -3, 8, -6, 0] 中负数的个数，输出一个整数。",
      "target": "3",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "遍历数组，判断元素 < 0。",
      "id": "pc137"
    },
    {
      "title": "统计负数 · 3",
      "difficulty": "入门",
      "prompt": "统计数组 [-5, -4, -3, 2] 中负数的个数，输出一个整数。",
      "target": "3",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "遍历数组，判断元素 < 0。",
      "id": "pc138"
    },
    {
      "title": "统计负数 · 4",
      "difficulty": "入门",
      "prompt": "统计数组 [0, 1, 2, 3] 中负数的个数，输出一个整数。",
      "target": "0",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "遍历数组，判断元素 < 0。",
      "id": "pc139"
    },
    {
      "title": "统计负数 · 5",
      "difficulty": "入门",
      "prompt": "统计数组 [9, -2, 7, -8, -1, 4] 中负数的个数，输出一个整数。",
      "target": "3",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "遍历数组，判断元素 < 0。",
      "id": "pc140"
    },
    {
      "title": "偶数求和 · 1",
      "difficulty": "入门",
      "prompt": "计算数组 [1, 2, 3, 4, 5, 6] 中所有偶数的和，输出一个整数。",
      "target": "12",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "判断 n % 2 == 0 后累加。",
      "id": "pc141"
    },
    {
      "title": "偶数求和 · 2",
      "difficulty": "入门",
      "prompt": "计算数组 [2, 4, 7, 8, 10] 中所有偶数的和，输出一个整数。",
      "target": "24",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "判断 n % 2 == 0 后累加。",
      "id": "pc142"
    },
    {
      "title": "偶数求和 · 3",
      "difficulty": "入门",
      "prompt": "计算数组 [3, 5, 9] 中所有偶数的和，输出一个整数。",
      "target": "0",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "没有偶数时结果为 0。",
      "id": "pc143"
    },
    {
      "title": "偶数求和 · 4",
      "difficulty": "入门",
      "prompt": "计算数组 [11, 12, 13, 14, 15] 中所有偶数的和，输出一个整数。",
      "target": "26",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "判断 n % 2 == 0 后累加。",
      "id": "pc144"
    },
    {
      "title": "偶数求和 · 5",
      "difficulty": "入门",
      "prompt": "计算数组 [6, 8, 10, 12] 中所有偶数的和，输出一个整数。",
      "target": "36",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "判断 n % 2 == 0 后累加。",
      "id": "pc145"
    },
    {
      "title": "最大值下标 · 1",
      "difficulty": "基础",
      "prompt": "输出数组 [3, 9, 2, 7] 中最大值的下标（从 0 开始）。",
      "target": "1",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "记录最大值和下标。",
      "id": "pc146"
    },
    {
      "title": "最大值下标 · 2",
      "difficulty": "基础",
      "prompt": "输出数组 [5, 1, 8, 8, 4] 中最大值第一次出现的下标（从 0 开始）。",
      "target": "2",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "只在严格更大时更新。",
      "id": "pc147"
    },
    {
      "title": "最大值下标 · 3",
      "difficulty": "基础",
      "prompt": "输出数组 [-3, -1, -7] 中最大值的下标（从 0 开始）。",
      "target": "1",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "负数也可以比较。",
      "id": "pc148"
    },
    {
      "title": "最大值下标 · 4",
      "difficulty": "基础",
      "prompt": "输出数组 [10, 10, 3] 中最大值第一次出现的下标（从 0 开始）。",
      "target": "0",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "只在严格更大时更新。",
      "id": "pc149"
    },
    {
      "title": "最大值下标 · 5",
      "difficulty": "基础",
      "prompt": "输出数组 [2, 4, 6, 1, 9] 中最大值的下标（从 0 开始）。",
      "target": "4",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "记录最大值和下标。",
      "id": "pc150"
    },
    {
      "title": "最小值下标 · 1",
      "difficulty": "基础",
      "prompt": "输出数组 [8, 3, 5, 1] 中最小值的下标（从 0 开始）。",
      "target": "3",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "记录最小值和下标。",
      "id": "pc151"
    },
    {
      "title": "最小值下标 · 2",
      "difficulty": "基础",
      "prompt": "输出数组 [4, 4, 2, 9] 中最小值第一次出现的下标（从 0 开始）。",
      "target": "2",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "只在严格更小时更新。",
      "id": "pc152"
    },
    {
      "title": "最小值下标 · 3",
      "difficulty": "基础",
      "prompt": "输出数组 [7, 6, 5] 中最小值的下标（从 0 开始）。",
      "target": "2",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "记录最小值和下标。",
      "id": "pc153"
    },
    {
      "title": "最小值下标 · 4",
      "difficulty": "基础",
      "prompt": "输出数组 [-2, 5, -9, 1] 中最小值的下标（从 0 开始）。",
      "target": "2",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "负数也可以比较。",
      "id": "pc154"
    },
    {
      "title": "最小值下标 · 5",
      "difficulty": "基础",
      "prompt": "输出数组 [11, 8, 8, 3] 中最小值第一次出现的下标（从 0 开始）。",
      "target": "3",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "只在严格更小时更新。",
      "id": "pc155"
    },
    {
      "title": "统计空格 · 1",
      "difficulty": "入门",
      "prompt": "统计字符串 \"java arena\" 中空格的数量，输出一个整数。",
      "target": "1",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "遍历字符，判断是否为空格。",
      "id": "pc156"
    },
    {
      "title": "统计空格 · 2",
      "difficulty": "入门",
      "prompt": "统计字符串 \"a b c d\" 中空格的数量，输出一个整数。",
      "target": "3",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "遍历字符，判断是否为空格。",
      "id": "pc157"
    },
    {
      "title": "统计空格 · 3",
      "difficulty": "入门",
      "prompt": "统计字符串 \"hello\" 中空格的数量，输出一个整数。",
      "target": "0",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "没有空格时结果为 0。",
      "id": "pc158"
    },
    {
      "title": "统计空格 · 4",
      "difficulty": "入门",
      "prompt": "统计字符串 \"  two  spaces  \" 中空格的数量，输出一个整数。",
      "target": "6",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "注意首尾和连续空格。",
      "id": "pc159"
    },
    {
      "title": "统计空格 · 5",
      "difficulty": "入门",
      "prompt": "统计字符串 \"one two three\" 中空格的数量，输出一个整数。",
      "target": "2",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "遍历字符，判断是否为空格。",
      "id": "pc160"
    },
    {
      "title": "小写字母计数 · 1",
      "difficulty": "基础",
      "prompt": "统计字符串 \"Hello World\" 中小写字母的数量，输出一个整数。",
      "target": "8",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "判断字符是否在 a..z。",
      "id": "pc161"
    },
    {
      "title": "小写字母计数 · 2",
      "difficulty": "基础",
      "prompt": "统计字符串 \"JAVA\" 中小写字母的数量，输出一个整数。",
      "target": "0",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "没有小写字母时结果为 0。",
      "id": "pc162"
    },
    {
      "title": "小写字母计数 · 3",
      "difficulty": "基础",
      "prompt": "统计字符串 \"abcDEF\" 中小写字母的数量，输出一个整数。",
      "target": "3",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "判断字符是否在 a..z。",
      "id": "pc163"
    },
    {
      "title": "小写字母计数 · 4",
      "difficulty": "基础",
      "prompt": "统计字符串 \"Python3\" 中小写字母的数量，输出一个整数。",
      "target": "5",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "数字不是小写字母。",
      "id": "pc164"
    },
    {
      "title": "小写字母计数 · 5",
      "difficulty": "基础",
      "prompt": "统计字符串 \"MiXeD\" 中小写字母的数量，输出一个整数。",
      "target": "2",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "判断字符是否在 a..z。",
      "id": "pc165"
    },
    {
      "title": "反转数组 · 1",
      "difficulty": "基础",
      "prompt": "把数组 [1, 2, 3, 4, 5] 反转后输出，数字之间用空格分隔。",
      "target": "5 4 3 2 1",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "array"
      ],
      "hint": "从末尾遍历或交换两端。",
      "id": "pc166"
    },
    {
      "title": "反转数组 · 2",
      "difficulty": "基础",
      "prompt": "把数组 [10, 20, 30] 反转后输出，数字之间用空格分隔。",
      "target": "30 20 10",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "array"
      ],
      "hint": "从末尾遍历或交换两端。",
      "id": "pc167"
    },
    {
      "title": "反转数组 · 3",
      "difficulty": "基础",
      "prompt": "把数组 [7] 反转后输出。",
      "target": "7",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "array"
      ],
      "hint": "单元素反转后不变。",
      "id": "pc168"
    },
    {
      "title": "反转数组 · 4",
      "difficulty": "基础",
      "prompt": "把数组 [2, 4, 6, 8] 反转后输出，数字之间用空格分隔。",
      "target": "8 6 4 2",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "array"
      ],
      "hint": "从末尾遍历或交换两端。",
      "id": "pc169"
    },
    {
      "title": "反转数组 · 5",
      "difficulty": "基础",
      "prompt": "把数组 [9, 1, 8, 2] 反转后输出，数字之间用空格分隔。",
      "target": "2 8 1 9",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "array"
      ],
      "hint": "从末尾遍历或交换两端。",
      "id": "pc170"
    },
    {
      "title": "数组左移一位 · 1",
      "difficulty": "基础",
      "prompt": "把数组 [1, 2, 3, 4, 5] 左移一位后输出，数字之间用空格分隔。",
      "target": "2 3 4 5 1",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "array",
        "for"
      ],
      "hint": "保存首元素，依次前移。",
      "id": "pc171"
    },
    {
      "title": "数组左移一位 · 2",
      "difficulty": "基础",
      "prompt": "把数组 [10, 20, 30, 40] 左移一位后输出，数字之间用空格分隔。",
      "target": "20 30 40 10",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "array",
        "for"
      ],
      "hint": "保存首元素，依次前移。",
      "id": "pc172"
    },
    {
      "title": "数组左移一位 · 3",
      "difficulty": "基础",
      "prompt": "把数组 [7, 8, 9] 左移一位后输出，数字之间用空格分隔。",
      "target": "8 9 7",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "array",
        "for"
      ],
      "hint": "保存首元素，依次前移。",
      "id": "pc173"
    },
    {
      "title": "数组左移一位 · 4",
      "difficulty": "基础",
      "prompt": "把数组 [5, 5, 1] 左移一位后输出，数字之间用空格分隔。",
      "target": "5 1 5",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "array",
        "for"
      ],
      "hint": "保存首元素，依次前移。",
      "id": "pc174"
    },
    {
      "title": "数组左移一位 · 5",
      "difficulty": "基础",
      "prompt": "把数组 [2, 4, 6, 8, 10] 左移一位后输出，数字之间用空格分隔。",
      "target": "4 6 8 10 2",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "array",
        "for"
      ],
      "hint": "保存首元素，依次前移。",
      "id": "pc175"
    },
    {
      "title": "数组右移一位 · 1",
      "difficulty": "基础",
      "prompt": "把数组 [1, 2, 3, 4, 5] 右移一位后输出，数字之间用空格分隔。",
      "target": "5 1 2 3 4",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "array",
        "for"
      ],
      "hint": "保存末元素，依次后移。",
      "id": "pc176"
    },
    {
      "title": "数组右移一位 · 2",
      "difficulty": "基础",
      "prompt": "把数组 [10, 20, 30, 40] 右移一位后输出，数字之间用空格分隔。",
      "target": "40 10 20 30",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "array",
        "for"
      ],
      "hint": "保存末元素，依次后移。",
      "id": "pc177"
    },
    {
      "title": "数组右移一位 · 3",
      "difficulty": "基础",
      "prompt": "把数组 [7, 8, 9] 右移一位后输出，数字之间用空格分隔。",
      "target": "9 7 8",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "array",
        "for"
      ],
      "hint": "保存末元素，依次后移。",
      "id": "pc178"
    },
    {
      "title": "数组右移一位 · 4",
      "difficulty": "基础",
      "prompt": "把数组 [5, 5, 1] 右移一位后输出，数字之间用空格分隔。",
      "target": "1 5 5",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "array",
        "for"
      ],
      "hint": "保存末元素，依次后移。",
      "id": "pc179"
    },
    {
      "title": "数组右移一位 · 5",
      "difficulty": "基础",
      "prompt": "把数组 [2, 4, 6, 8, 10] 右移一位后输出，数字之间用空格分隔。",
      "target": "10 2 4 6 8",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "array",
        "for"
      ],
      "hint": "保存末元素，依次后移。",
      "id": "pc180"
    },
    {
      "title": "数组交集 · 1",
      "difficulty": "基础",
      "prompt": "输出数组 [1, 2, 3, 4] 和 [3, 4, 5] 的交集（去重、升序），数字之间用空格分隔。",
      "target": "3 4",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "array",
        "set"
      ],
      "hint": "取共同元素后去重排序。",
      "id": "pc181"
    },
    {
      "title": "数组交集 · 2",
      "difficulty": "基础",
      "prompt": "输出数组 [9, 1, 8] 和 [1, 9, 2] 的交集（去重、升序），数字之间用空格分隔。",
      "target": "1 9",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "array",
        "set"
      ],
      "hint": "取共同元素后去重排序。",
      "id": "pc182"
    },
    {
      "title": "数组交集 · 3",
      "difficulty": "基础",
      "prompt": "输出数组 [2, 4, 6] 和 [4, 6, 8] 的交集（去重、升序），数字之间用空格分隔。",
      "target": "4 6",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "array",
        "set"
      ],
      "hint": "取共同元素后去重排序。",
      "id": "pc183"
    },
    {
      "title": "数组交集 · 4",
      "difficulty": "基础",
      "prompt": "输出数组 [1, 1, 2] 和 [1, 2, 2] 的交集（去重、升序），数字之间用空格分隔。",
      "target": "1 2",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "array",
        "set"
      ],
      "hint": "取共同元素后去重排序。",
      "id": "pc184"
    },
    {
      "title": "数组交集 · 5",
      "difficulty": "基础",
      "prompt": "输出数组 [5, 7, 9] 和 [7, 9, 11] 的交集（去重、升序），数字之间用空格分隔。",
      "target": "7 9",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "array",
        "set"
      ],
      "hint": "取共同元素后去重排序。",
      "id": "pc185"
    },
    {
      "title": "数组并集 · 1",
      "difficulty": "基础",
      "prompt": "输出数组 [1, 2, 3] 和 [3, 4, 5] 的并集（去重、升序），数字之间用空格分隔。",
      "target": "1 2 3 4 5",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "array",
        "set"
      ],
      "hint": "合并后去重排序。",
      "id": "pc186"
    },
    {
      "title": "数组并集 · 2",
      "difficulty": "基础",
      "prompt": "输出数组 [9, 1] 和 [1, 8, 9] 的并集（去重、升序），数字之间用空格分隔。",
      "target": "1 8 9",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "array",
        "set"
      ],
      "hint": "合并后去重排序。",
      "id": "pc187"
    },
    {
      "title": "数组并集 · 3",
      "difficulty": "基础",
      "prompt": "输出数组 [2, 4] 和 [6, 8] 的并集（去重、升序），数字之间用空格分隔。",
      "target": "2 4 6 8",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "array",
        "set"
      ],
      "hint": "合并后去重排序。",
      "id": "pc188"
    },
    {
      "title": "数组并集 · 4",
      "difficulty": "基础",
      "prompt": "输出数组 [1, 1] 和 [1, 2] 的并集（去重、升序），数字之间用空格分隔。",
      "target": "1 2",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "array",
        "set"
      ],
      "hint": "合并后去重排序。",
      "id": "pc189"
    },
    {
      "title": "数组并集 · 5",
      "difficulty": "基础",
      "prompt": "输出数组 [5, 3] 和 [3, 7] 的并集（去重、升序），数字之间用空格分隔。",
      "target": "3 5 7",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "array",
        "set"
      ],
      "hint": "合并后去重排序。",
      "id": "pc190"
    },
    {
      "title": "中位数 · 1",
      "difficulty": "基础",
      "prompt": "输出数组 [1, 3, 5, 7, 9] 的中位数（整数）。",
      "target": "5",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "array",
        "sort"
      ],
      "hint": "排序后取中间元素。",
      "id": "pc191"
    },
    {
      "title": "中位数 · 2",
      "difficulty": "基础",
      "prompt": "输出数组 [2, 4, 6, 8, 10] 的中位数（整数）。",
      "target": "6",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "array",
        "sort"
      ],
      "hint": "排序后取中间元素。",
      "id": "pc192"
    },
    {
      "title": "中位数 · 3",
      "difficulty": "基础",
      "prompt": "输出数组 [9, 1, 5] 的中位数（整数）。",
      "target": "5",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "array",
        "sort"
      ],
      "hint": "排序后取中间元素。",
      "id": "pc193"
    },
    {
      "title": "中位数 · 4",
      "difficulty": "基础",
      "prompt": "输出数组 [7, 3, 1, 5, 9] 的中位数（整数）。",
      "target": "5",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "array",
        "sort"
      ],
      "hint": "排序后取中间元素。",
      "id": "pc194"
    },
    {
      "title": "中位数 · 5",
      "difficulty": "基础",
      "prompt": "输出数组 [4, 4, 4] 的中位数（整数）。",
      "target": "4",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "array",
        "sort"
      ],
      "hint": "排序后取中间元素。",
      "id": "pc195"
    },
    {
      "title": "区间求和 · 1",
      "difficulty": "基础",
      "prompt": "数组 [1, 2, 3, 4, 5]，求下标 1 到 3（含）的元素和。",
      "target": "9",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "array"
      ],
      "hint": "区间为 2+3+4。",
      "id": "pc196"
    },
    {
      "title": "区间求和 · 2",
      "difficulty": "基础",
      "prompt": "数组 [10, 20, 30, 40, 50]，求下标 0 到 2（含）的元素和。",
      "target": "60",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "array"
      ],
      "hint": "区间为 10+20+30。",
      "id": "pc197"
    },
    {
      "title": "区间求和 · 3",
      "difficulty": "基础",
      "prompt": "数组 [2, 4, 6, 8]，求下标 2 到 3（含）的元素和。",
      "target": "14",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "array"
      ],
      "hint": "区间为 6+8。",
      "id": "pc198"
    },
    {
      "title": "区间求和 · 4",
      "difficulty": "基础",
      "prompt": "数组 [5, 1, 9, 3]，求下标 0 到 3（含）的元素和。",
      "target": "18",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "array"
      ],
      "hint": "区间为全部元素。",
      "id": "pc199"
    },
    {
      "title": "区间求和 · 5",
      "difficulty": "基础",
      "prompt": "数组 [7, 7, 7, 7]，求下标 1 到 2（含）的元素和。",
      "target": "14",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "array"
      ],
      "hint": "区间为 7+7。",
      "id": "pc200"
    },
    {
      "title": "乘法表一行 · 1",
      "difficulty": "入门",
      "prompt": "输出 3 的乘法表前 5 行，每行格式为 \"3 * i = 结果\"，i 从 1 到 5。",
      "target": "3 * 1 = 3\n3 * 2 = 6\n3 * 3 = 9\n3 * 4 = 12\n3 * 5 = 15",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "format"
      ],
      "hint": "循环 i=1..5，按格式输出。",
      "id": "pc201"
    },
    {
      "title": "乘法表一行 · 2",
      "difficulty": "入门",
      "prompt": "输出 4 的乘法表前 4 行，每行格式为 \"4 * i = 结果\"，i 从 1 到 4。",
      "target": "4 * 1 = 4\n4 * 2 = 8\n4 * 3 = 12\n4 * 4 = 16",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "format"
      ],
      "hint": "循环 i=1..4，按格式输出。",
      "id": "pc202"
    },
    {
      "title": "乘法表一行 · 3",
      "difficulty": "入门",
      "prompt": "输出 5 的乘法表前 3 行，每行格式为 \"5 * i = 结果\"，i 从 1 到 3。",
      "target": "5 * 1 = 5\n5 * 2 = 10\n5 * 3 = 15",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "format"
      ],
      "hint": "循环 i=1..3，按格式输出。",
      "id": "pc203"
    },
    {
      "title": "乘法表一行 · 4",
      "difficulty": "入门",
      "prompt": "输出 6 的乘法表前 5 行，每行格式为 \"6 * i = 结果\"，i 从 1 到 5。",
      "target": "6 * 1 = 6\n6 * 2 = 12\n6 * 3 = 18\n6 * 4 = 24\n6 * 5 = 30",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "format"
      ],
      "hint": "循环 i=1..5，按格式输出。",
      "id": "pc204"
    },
    {
      "title": "乘法表一行 · 5",
      "difficulty": "入门",
      "prompt": "输出 7 的乘法表前 2 行，每行格式为 \"7 * i = 结果\"，i 从 1 到 2。",
      "target": "7 * 1 = 7\n7 * 2 = 14",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "format"
      ],
      "hint": "循环 i=1..2，按格式输出。",
      "id": "pc205"
    },
    {
      "title": "完全平方数 · 1",
      "difficulty": "基础",
      "prompt": "判断 49 是否为完全平方数，输出 true 或 false。",
      "target": "true",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "if",
        "math"
      ],
      "hint": "检查是否存在整数平方等于 n。",
      "id": "pc206"
    },
    {
      "title": "完全平方数 · 2",
      "difficulty": "基础",
      "prompt": "判断 50 是否为完全平方数，输出 true 或 false。",
      "target": "false",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "if",
        "math"
      ],
      "hint": "检查是否存在整数平方等于 n。",
      "id": "pc207"
    },
    {
      "title": "完全平方数 · 3",
      "difficulty": "基础",
      "prompt": "判断 81 是否为完全平方数，输出 true 或 false。",
      "target": "true",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "if",
        "math"
      ],
      "hint": "检查是否存在整数平方等于 n。",
      "id": "pc208"
    },
    {
      "title": "完全平方数 · 4",
      "difficulty": "基础",
      "prompt": "判断 10 是否为完全平方数，输出 true 或 false。",
      "target": "false",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "if",
        "math"
      ],
      "hint": "检查是否存在整数平方等于 n。",
      "id": "pc209"
    },
    {
      "title": "完全平方数 · 5",
      "difficulty": "基础",
      "prompt": "判断 144 是否为完全平方数，输出 true 或 false。",
      "target": "true",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "if",
        "math"
      ],
      "hint": "检查是否存在整数平方等于 n。",
      "id": "pc210"
    },
    {
      "title": "数字乘积 · 1",
      "difficulty": "基础",
      "prompt": "输出整数 1234 的各位数字乘积。",
      "target": "24",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "while",
        "digit"
      ],
      "hint": "1*2*3*4=24。",
      "id": "pc211"
    },
    {
      "title": "数字乘积 · 2",
      "difficulty": "基础",
      "prompt": "输出整数 505 的各位数字乘积。",
      "target": "0",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "while",
        "digit"
      ],
      "hint": "含 0 时乘积为 0。",
      "id": "pc212"
    },
    {
      "title": "数字乘积 · 3",
      "difficulty": "基础",
      "prompt": "输出整数 72 的各位数字乘积。",
      "target": "14",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "while",
        "digit"
      ],
      "hint": "7*2=14。",
      "id": "pc213"
    },
    {
      "title": "数字乘积 · 4",
      "difficulty": "基础",
      "prompt": "输出整数 999 的各位数字乘积。",
      "target": "729",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "while",
        "digit"
      ],
      "hint": "9*9*9=729。",
      "id": "pc214"
    },
    {
      "title": "数字乘积 · 5",
      "difficulty": "基础",
      "prompt": "输出整数 306 的各位数字乘积。",
      "target": "0",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "while",
        "digit"
      ],
      "hint": "含 0 时乘积为 0。",
      "id": "pc215"
    },
    {
      "title": "最长单词 · 1",
      "difficulty": "基础",
      "prompt": "输出字符串 \"java code arena\" 中最长的单词。",
      "target": "arena",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "split",
        "string"
      ],
      "hint": "按空格分割，比较长度。",
      "id": "pc216"
    },
    {
      "title": "最长单词 · 2",
      "difficulty": "基础",
      "prompt": "输出字符串 \"hello world\" 中最长的单词。",
      "target": "hello",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "split",
        "string"
      ],
      "hint": "按空格分割，比较长度。",
      "id": "pc217"
    },
    {
      "title": "最长单词 · 3",
      "difficulty": "基础",
      "prompt": "输出字符串 \"a bb ccc\" 中最长的单词。",
      "target": "ccc",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "split",
        "string"
      ],
      "hint": "按空格分割，比较长度。",
      "id": "pc218"
    },
    {
      "title": "最长单词 · 4",
      "difficulty": "基础",
      "prompt": "输出字符串 \"one two three\" 中最长的单词。",
      "target": "three",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "split",
        "string"
      ],
      "hint": "按空格分割，比较长度。",
      "id": "pc219"
    },
    {
      "title": "最长单词 · 5",
      "difficulty": "基础",
      "prompt": "输出字符串 \"same size\" 中最长的单词（长度相同取第一个）。",
      "target": "same",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "split",
        "string"
      ],
      "hint": "按空格分割，比较长度。",
      "id": "pc220"
    },
    {
      "title": "首字母大写 · 1",
      "difficulty": "基础",
      "prompt": "把字符串 \"hello world\" 中每个单词首字母大写后输出。",
      "target": "Hello World",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "split",
        "string"
      ],
      "hint": "按空格分割，处理首字符。",
      "id": "pc221"
    },
    {
      "title": "首字母大写 · 2",
      "difficulty": "基础",
      "prompt": "把字符串 \"java arena\" 中每个单词首字母大写后输出。",
      "target": "Java Arena",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "split",
        "string"
      ],
      "hint": "按空格分割，处理首字符。",
      "id": "pc222"
    },
    {
      "title": "首字母大写 · 3",
      "difficulty": "基础",
      "prompt": "把字符串 \"one two three\" 中每个单词首字母大写后输出。",
      "target": "One Two Three",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "split",
        "string"
      ],
      "hint": "按空格分割，处理首字符。",
      "id": "pc223"
    },
    {
      "title": "首字母大写 · 4",
      "difficulty": "基础",
      "prompt": "把字符串 \"a b c\" 中每个单词首字母大写后输出。",
      "target": "A B C",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "split",
        "string"
      ],
      "hint": "按空格分割，处理首字符。",
      "id": "pc224"
    },
    {
      "title": "首字母大写 · 5",
      "difficulty": "基础",
      "prompt": "把字符串 \"already Title\" 中每个单词首字母大写后输出。",
      "target": "Already Title",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "split",
        "string"
      ],
      "hint": "按空格分割，处理首字符。",
      "id": "pc225"
    },
    {
      "title": "第二小的数 · 1",
      "difficulty": "基础",
      "prompt": "输出数组 [3, 1, 4, 1, 5] 中第二小的数（去重后）。",
      "target": "3",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "array",
        "sort"
      ],
      "hint": "先去重排序，再取第二个。",
      "id": "pc226"
    },
    {
      "title": "第二小的数 · 2",
      "difficulty": "基础",
      "prompt": "输出数组 [9, 2, 7, 2] 中第二小的数（去重后）。",
      "target": "7",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "array",
        "sort"
      ],
      "hint": "先去重排序，再取第二个。",
      "id": "pc227"
    },
    {
      "title": "第二小的数 · 3",
      "difficulty": "基础",
      "prompt": "输出数组 [5, 4, 3, 2] 中第二小的数（去重后）。",
      "target": "3",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "array",
        "sort"
      ],
      "hint": "先去重排序，再取第二个。",
      "id": "pc228"
    },
    {
      "title": "第二小的数 · 4",
      "difficulty": "基础",
      "prompt": "输出数组 [1, 2, 3, 4] 中第二小的数（去重后）。",
      "target": "2",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "array",
        "sort"
      ],
      "hint": "先去重排序，再取第二个。",
      "id": "pc229"
    },
    {
      "title": "第二小的数 · 5",
      "difficulty": "基础",
      "prompt": "输出数组 [8, 8, 2, 9] 中第二小的数（去重后）。",
      "target": "8",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "array",
        "sort"
      ],
      "hint": "先去重排序，再取第二个。",
      "id": "pc230"
    },
    {
      "title": "数组是否升序 · 1",
      "difficulty": "基础",
      "prompt": "判断数组 [1, 2, 3, 4] 是否严格升序，输出 true 或 false。",
      "target": "true",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "array"
      ],
      "hint": "相邻元素逐个比较。",
      "id": "pc231"
    },
    {
      "title": "数组是否升序 · 2",
      "difficulty": "基础",
      "prompt": "判断数组 [1, 3, 2, 4] 是否严格升序，输出 true 或 false。",
      "target": "false",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "array"
      ],
      "hint": "相邻元素逐个比较。",
      "id": "pc232"
    },
    {
      "title": "数组是否升序 · 3",
      "difficulty": "基础",
      "prompt": "判断数组 [5, 5, 6] 是否严格升序，输出 true 或 false。",
      "target": "false",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "array"
      ],
      "hint": "严格升序不允许相等。",
      "id": "pc233"
    },
    {
      "title": "数组是否升序 · 4",
      "difficulty": "基础",
      "prompt": "判断数组 [9, 10, 11] 是否严格升序，输出 true 或 false。",
      "target": "true",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "array"
      ],
      "hint": "相邻元素逐个比较。",
      "id": "pc234"
    },
    {
      "title": "数组是否升序 · 5",
      "difficulty": "基础",
      "prompt": "判断数组 [2, 1] 是否严格升序，输出 true 或 false。",
      "target": "false",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "array"
      ],
      "hint": "相邻元素逐个比较。",
      "id": "pc235"
    },
    {
      "title": "数组元素平方 · 1",
      "difficulty": "基础",
      "prompt": "把数组 [1, 2, 3, 4] 的每个元素平方后输出，数字之间用空格分隔。",
      "target": "1 4 9 16",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "array"
      ],
      "hint": "遍历元素并输出 n*n。",
      "id": "pc236"
    },
    {
      "title": "数组元素平方 · 2",
      "difficulty": "基础",
      "prompt": "把数组 [2, 3, 4] 的每个元素平方后输出，数字之间用空格分隔。",
      "target": "4 9 16",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "array"
      ],
      "hint": "遍历元素并输出 n*n。",
      "id": "pc237"
    },
    {
      "title": "数组元素平方 · 3",
      "difficulty": "基础",
      "prompt": "把数组 [5] 的每个元素平方后输出。",
      "target": "25",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "array"
      ],
      "hint": "遍历元素并输出 n*n。",
      "id": "pc238"
    },
    {
      "title": "数组元素平方 · 4",
      "difficulty": "基础",
      "prompt": "把数组 [0, 1, 2] 的每个元素平方后输出，数字之间用空格分隔。",
      "target": "0 1 4",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "array"
      ],
      "hint": "遍历元素并输出 n*n。",
      "id": "pc239"
    },
    {
      "title": "数组元素平方 · 5",
      "difficulty": "基础",
      "prompt": "把数组 [3, 6, 9] 的每个元素平方后输出，数字之间用空格分隔。",
      "target": "9 36 81",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "array"
      ],
      "hint": "遍历元素并输出 n*n。",
      "id": "pc240"
    },
    {
      "title": "奇偶分组 · 1",
      "difficulty": "基础",
      "prompt": "把数组 [1, 2, 3, 4, 5, 6] 中的偶数和奇数分别输出，格式为 \"偶数: ...  奇数: ...\"。",
      "target": "偶数: 2 4 6  奇数: 1 3 5",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "array"
      ],
      "hint": "先收集偶数，再收集奇数。",
      "id": "pc241"
    },
    {
      "title": "奇偶分组 · 2",
      "difficulty": "基础",
      "prompt": "把数组 [2, 4, 6] 中的偶数和奇数分别输出，格式为 \"偶数: ...  奇数: ...\"。",
      "target": "偶数: 2 4 6  奇数:",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "array"
      ],
      "hint": "没有奇数时冒号后为空。",
      "id": "pc242"
    },
    {
      "title": "奇偶分组 · 3",
      "difficulty": "基础",
      "prompt": "把数组 [1, 3, 5] 中的偶数和奇数分别输出，格式为 \"偶数: ...  奇数: ...\"。",
      "target": "偶数:  奇数: 1 3 5",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "array"
      ],
      "hint": "没有偶数时冒号后为空。",
      "id": "pc243"
    },
    {
      "title": "奇偶分组 · 4",
      "difficulty": "基础",
      "prompt": "把数组 [7, 8, 10, 11] 中的偶数和奇数分别输出，格式为 \"偶数: ...  奇数: ...\"。",
      "target": "偶数: 8 10  奇数: 7 11",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "array"
      ],
      "hint": "先收集偶数，再收集奇数。",
      "id": "pc244"
    },
    {
      "title": "奇偶分组 · 5",
      "difficulty": "基础",
      "prompt": "把数组 [0, 1, 2, 3] 中的偶数和奇数分别输出，格式为 \"偶数: ...  奇数: ...\"。",
      "target": "偶数: 0 2  奇数: 1 3",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "for",
        "array"
      ],
      "hint": "0 按偶数处理。",
      "id": "pc245"
    },
    {
      "title": "统计唯一元素 · 1",
      "difficulty": "基础",
      "prompt": "统计数组 [1, 2, 2, 3, 3, 3] 中不同元素的个数，输出一个整数。",
      "target": "3",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "set",
        "array"
      ],
      "hint": "使用集合去重后计数。",
      "id": "pc246"
    },
    {
      "title": "统计唯一元素 · 2",
      "difficulty": "基础",
      "prompt": "统计数组 [1, 1, 1] 中不同元素的个数，输出一个整数。",
      "target": "1",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "set",
        "array"
      ],
      "hint": "使用集合去重后计数。",
      "id": "pc247"
    },
    {
      "title": "统计唯一元素 · 3",
      "difficulty": "基础",
      "prompt": "统计数组 [5, 4, 3, 2, 1] 中不同元素的个数，输出一个整数。",
      "target": "5",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "set",
        "array"
      ],
      "hint": "使用集合去重后计数。",
      "id": "pc248"
    },
    {
      "title": "统计唯一元素 · 4",
      "difficulty": "基础",
      "prompt": "统计数组 [2, 2, 4, 4, 6] 中不同元素的个数，输出一个整数。",
      "target": "3",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "set",
        "array"
      ],
      "hint": "使用集合去重后计数。",
      "id": "pc249"
    },
    {
      "title": "统计唯一元素 · 5",
      "difficulty": "基础",
      "prompt": "统计数组 [0, 0, 1, 1, 2] 中不同元素的个数，输出一个整数。",
      "target": "3",
      "starter": "# 在这里写代码\n",
      "keywords": [
        "set",
        "array"
      ],
      "hint": "使用集合去重后计数。",
      "id": "pc250"
    },
    {
      "title": "修复数组越界 · 1",
      "difficulty": "基础",
      "prompt": "修复下面的 Python 代码：数组为 [1, 2, 3, 4]，计算所有元素之和。 循环边界多走了一格，导致访问越界或结果错误。修复后输出数组元素之和。",
      "target": "10",
      "starter": "nums = [1, 2, 3, 4]\ntotal = 0\nfor i in range(len(nums) + 1):\n    total += nums[i]\nprint(total)",
      "keywords": [
        "for",
        "length"
      ],
      "hint": "循环条件应停在数组长度之前，不要把长度下标也访问了。",
      "id": "pc251",
      "required": [
        "range(len(nums))"
      ]
    },
    {
      "title": "修复数组越界 · 2",
      "difficulty": "基础",
      "prompt": "修复下面的 Python 代码：数组为 [5, 10, 15]，计算所有元素之和。 循环边界多走了一格，导致访问越界或结果错误。修复后输出数组元素之和。",
      "target": "30",
      "starter": "nums = [5, 10, 15]\ntotal = 0\nfor i in range(len(nums) + 1):\n    total += nums[i]\nprint(total)",
      "keywords": [
        "for",
        "length"
      ],
      "hint": "循环条件应停在数组长度之前，不要把长度下标也访问了。",
      "id": "pc252",
      "required": [
        "range(len(nums))"
      ]
    },
    {
      "title": "修复数组越界 · 3",
      "difficulty": "基础",
      "prompt": "修复下面的 Python 代码：数组为 [2, 4]，计算所有元素之和。 循环边界多走了一格，导致访问越界或结果错误。修复后输出数组元素之和。",
      "target": "6",
      "starter": "nums = [2, 4]\ntotal = 0\nfor i in range(len(nums) + 1):\n    total += nums[i]\nprint(total)",
      "keywords": [
        "for",
        "length"
      ],
      "hint": "循环条件应停在数组长度之前，不要把长度下标也访问了。",
      "id": "pc253",
      "required": [
        "range(len(nums))"
      ]
    },
    {
      "title": "修复数组越界 · 4",
      "difficulty": "基础",
      "prompt": "修复下面的 Python 代码：数组为 [7]，计算所有元素之和。 循环边界多走了一格，导致访问越界或结果错误。修复后输出数组元素之和。",
      "target": "7",
      "starter": "nums = [7]\ntotal = 0\nfor i in range(len(nums) + 1):\n    total += nums[i]\nprint(total)",
      "keywords": [
        "for",
        "length"
      ],
      "hint": "循环条件应停在数组长度之前，不要把长度下标也访问了。",
      "id": "pc254",
      "required": [
        "range(len(nums))"
      ]
    },
    {
      "title": "修复数组越界 · 5",
      "difficulty": "基础",
      "prompt": "修复下面的 Python 代码：数组为 []，计算所有元素之和。 循环边界多走了一格，导致访问越界或结果错误。修复后输出数组元素之和。",
      "target": "0",
      "starter": "nums = []\ntotal = 0\nfor i in range(len(nums) + 1):\n    total += nums[i]\nprint(total)",
      "keywords": [
        "for",
        "length"
      ],
      "hint": "循环条件应停在数组长度之前，不要把长度下标也访问了。",
      "id": "pc255",
      "required": [
        "range(len(nums))"
      ]
    },
    {
      "title": "修复整数除法 · 1",
      "difficulty": "基础",
      "prompt": "修复下面的 Python 代码：输入 a=3、b=2，输出 (a+b)/2 的精确值。 两个整数相除后需要保留小数，但当前结果被截断。修复后输出正确平均数。",
      "target": "2.5",
      "starter": "a = 3\nb = 2\navg = (a + b) // 2\nprint(avg)",
      "keywords": [
        "double",
        "/"
      ],
      "hint": "改用浮点除法，或先把一个操作数转成浮点数。",
      "id": "pc256"
    },
    {
      "title": "修复整数除法 · 2",
      "difficulty": "基础",
      "prompt": "修复下面的 Python 代码：输入 a=7、b=4，输出 (a+b)/2 的精确值。 两个整数相除后需要保留小数，但当前结果被截断。修复后输出正确平均数。",
      "target": "3.5",
      "starter": "a = 7\nb = 4\navg = (a + b) // 2\nprint(avg)",
      "keywords": [
        "double",
        "/"
      ],
      "hint": "改用浮点除法，或先把一个操作数转成浮点数。",
      "id": "pc257"
    },
    {
      "title": "修复整数除法 · 3",
      "difficulty": "基础",
      "prompt": "修复下面的 Python 代码：输入 a=9、b=6，输出 (a+b)/2 的精确值。 两个整数相除后需要保留小数，但当前结果被截断。修复后输出正确平均数。",
      "target": "4.5",
      "starter": "a = 9\nb = 6\navg = (a + b) // 2\nprint(avg)",
      "keywords": [
        "double",
        "/"
      ],
      "hint": "改用浮点除法，或先把一个操作数转成浮点数。",
      "id": "pc258"
    },
    {
      "title": "修复整数除法 · 4",
      "difficulty": "基础",
      "prompt": "修复下面的 Python 代码：输入 a=5、b=8，输出 (a+b)/2 的精确值。 两个整数相除后需要保留小数，但当前结果被截断。修复后输出正确平均数。",
      "target": "6.5",
      "starter": "a = 5\nb = 8\navg = (a + b) // 2\nprint(avg)",
      "keywords": [
        "double",
        "/"
      ],
      "hint": "改用浮点除法，或先把一个操作数转成浮点数。",
      "id": "pc259"
    },
    {
      "title": "修复整数除法 · 5",
      "difficulty": "基础",
      "prompt": "修复下面的 Python 代码：输入 a=11、b=10，输出 (a+b)/2 的精确值。 两个整数相除后需要保留小数，但当前结果被截断。修复后输出正确平均数。",
      "target": "10.5",
      "starter": "a = 11\nb = 10\navg = (a + b) // 2\nprint(avg)",
      "keywords": [
        "double",
        "/"
      ],
      "hint": "改用浮点除法，或先把一个操作数转成浮点数。",
      "id": "pc260"
    },
    {
      "title": "修复字符串比较 · 1",
      "difficulty": "基础",
      "prompt": "修复下面的 Python 代码：变量 s 的内容为 'yes'，判断它是否等于 \"yes\"，输出 allowed 或 denied。 字符串内容比较写成了引用/赋值比较，导致分支判断错误。修复后按内容判断。",
      "target": "allowed",
      "starter": "s = \"\".join([\"ye\", \"s\"])\nif s is \"yes\":\n    print(\"allowed\")\nelse:\n    print(\"denied\")",
      "keywords": [
        "equals",
        "==="
      ],
      "hint": "按语言选择内容比较：equals、==、compare 或 ===。",
      "id": "pc261",
      "required": [
        "=="
      ]
    },
    {
      "title": "修复字符串比较 · 2",
      "difficulty": "基础",
      "prompt": "修复下面的 Python 代码：变量 s 的内容为 'no'，判断它是否等于 \"yes\"，输出 allowed 或 denied。 字符串内容比较写成了引用/赋值比较，导致分支判断错误。修复后按内容判断。",
      "target": "denied",
      "starter": "s = \"\".join([\"ye\", \"s\"])\nif s is \"yes\":\n    print(\"allowed\")\nelse:\n    print(\"denied\")",
      "keywords": [
        "equals",
        "==="
      ],
      "hint": "按语言选择内容比较：equals、==、compare 或 ===。",
      "id": "pc262",
      "required": [
        "=="
      ]
    },
    {
      "title": "修复字符串比较 · 3",
      "difficulty": "基础",
      "prompt": "修复下面的 Python 代码：变量 s 的内容为 'YES'，判断它是否等于 \"yes\"，输出 allowed 或 denied。 字符串内容比较写成了引用/赋值比较，导致分支判断错误。修复后按内容判断。",
      "target": "denied",
      "starter": "s = \"\".join([\"ye\", \"s\"])\nif s is \"yes\":\n    print(\"allowed\")\nelse:\n    print(\"denied\")",
      "keywords": [
        "equals",
        "==="
      ],
      "hint": "按语言选择内容比较：equals、==、compare 或 ===。",
      "id": "pc263",
      "required": [
        "=="
      ]
    },
    {
      "title": "修复字符串比较 · 4",
      "difficulty": "基础",
      "prompt": "修复下面的 Python 代码：变量 s 的内容为 'yeah'，判断它是否等于 \"yes\"，输出 allowed 或 denied。 字符串内容比较写成了引用/赋值比较，导致分支判断错误。修复后按内容判断。",
      "target": "denied",
      "starter": "s = \"\".join([\"ye\", \"s\"])\nif s is \"yes\":\n    print(\"allowed\")\nelse:\n    print(\"denied\")",
      "keywords": [
        "equals",
        "==="
      ],
      "hint": "按语言选择内容比较：equals、==、compare 或 ===。",
      "id": "pc264",
      "required": [
        "=="
      ]
    },
    {
      "title": "修复字符串比较 · 5",
      "difficulty": "基础",
      "prompt": "修复下面的 Python 代码：变量 s 的内容为 ''，判断它是否等于 \"yes\"，输出 allowed 或 denied。 字符串内容比较写成了引用/赋值比较，导致分支判断错误。修复后按内容判断。",
      "target": "denied",
      "starter": "s = \"\".join([\"ye\", \"s\"])\nif s is \"yes\":\n    print(\"allowed\")\nelse:\n    print(\"denied\")",
      "keywords": [
        "equals",
        "==="
      ],
      "hint": "按语言选择内容比较：equals、==、compare 或 ===。",
      "id": "pc265",
      "required": [
        "=="
      ]
    },
    {
      "title": "修复空值访问 · 1",
      "difficulty": "基础",
      "prompt": "修复下面的 Python 代码：变量 name 的值为 None，按大小写不敏感匹配 ada，输出 match；空值或空白输出 guest；其他输出 other。 没有先判断空值就访问成员，空输入时会崩溃。修复后按规则输出 guest/match/other。",
      "target": "guest",
      "starter": "name = None\nif name.lower() == \"ada\":\n    print(\"match\")\nelif not name.strip():\n    print(\"guest\")\nelse:\n    print(\"other\")",
      "keywords": [
        "null",
        "if"
      ],
      "hint": "先判断空值，再访问字符串成员。",
      "id": "pc266",
      "required": [
        "name is None",
        "name is not None"
      ]
    },
    {
      "title": "修复空值访问 · 2",
      "difficulty": "基础",
      "prompt": "修复下面的 Python 代码：变量 name 的值为 'Ada'，按大小写不敏感匹配 ada，输出 match；空值或空白输出 guest；其他输出 other。 没有先判断空值就访问成员，空输入时会崩溃。修复后按规则输出 guest/match/other。",
      "target": "match",
      "starter": "name = \"Ada\"\nif name.lower() == \"ada\":\n    print(\"match\")\nelif not name.strip():\n    print(\"guest\")\nelse:\n    print(\"other\")",
      "keywords": [
        "null",
        "if"
      ],
      "hint": "先判断空值，再访问字符串成员。",
      "id": "pc267",
      "required": [
        "name is None",
        "name is not None"
      ]
    },
    {
      "title": "修复空值访问 · 3",
      "difficulty": "基础",
      "prompt": "修复下面的 Python 代码：变量 name 的值为 'Grace'，按大小写不敏感匹配 ada，输出 match；空值或空白输出 guest；其他输出 other。 没有先判断空值就访问成员，空输入时会崩溃。修复后按规则输出 guest/match/other。",
      "target": "other",
      "starter": "name = \"Grace\"\nif name.lower() == \"ada\":\n    print(\"match\")\nelif not name.strip():\n    print(\"guest\")\nelse:\n    print(\"other\")",
      "keywords": [
        "null",
        "if"
      ],
      "hint": "先判断空值，再访问字符串成员。",
      "id": "pc268",
      "required": [
        "name is None",
        "name is not None"
      ]
    },
    {
      "title": "修复空值访问 · 4",
      "difficulty": "基础",
      "prompt": "修复下面的 Python 代码：变量 name 的值为 'ada'，按大小写不敏感匹配 ada，输出 match；空值或空白输出 guest；其他输出 other。 没有先判断空值就访问成员，空输入时会崩溃。修复后按规则输出 guest/match/other。",
      "target": "match",
      "starter": "name = \"ada\"\nif name.lower() == \"ada\":\n    print(\"match\")\nelif not name.strip():\n    print(\"guest\")\nelse:\n    print(\"other\")",
      "keywords": [
        "null",
        "if"
      ],
      "hint": "先判断空值，再访问字符串成员。",
      "id": "pc269",
      "required": [
        "name is None",
        "name is not None"
      ]
    },
    {
      "title": "修复空值访问 · 5",
      "difficulty": "基础",
      "prompt": "修复下面的 Python 代码：变量 name 的值为 ' '，按大小写不敏感匹配 ada，输出 match；空值或空白输出 guest；其他输出 other。 没有先判断空值就访问成员，空输入时会崩溃。修复后按规则输出 guest/match/other。",
      "target": "other",
      "starter": "name = \" \"\nif name.lower() == \"ada\":\n    print(\"match\")\nelif not name.strip():\n    print(\"guest\")\nelse:\n    print(\"other\")",
      "keywords": [
        "null",
        "if"
      ],
      "hint": "先判断空值，再访问字符串成员。",
      "id": "pc270",
      "required": [
        "name is None",
        "name is not None"
      ]
    },
    {
      "title": "修复筛选条件 · 1",
      "difficulty": "基础",
      "prompt": "修复下面的 Python 代码：数组为 [1, 2, 3, 4]，统计其中奇数的和。 循环里的奇偶条件写反了，当前统计的是偶数。修复后统计奇数和。",
      "target": "4",
      "starter": "nums = [1, 2, 3, 4]\ntotal = 0\nfor n in nums:\n    if n % 2 != 0:\n        continue\n    total += n\nprint(total)",
      "keywords": [
        "if",
        "%"
      ],
      "hint": "跳过偶数应判断 n % 2 == 0。",
      "id": "pc271"
    },
    {
      "title": "修复筛选条件 · 2",
      "difficulty": "基础",
      "prompt": "修复下面的 Python 代码：数组为 [5, 6, 7]，统计其中奇数的和。 循环里的奇偶条件写反了，当前统计的是偶数。修复后统计奇数和。",
      "target": "12",
      "starter": "nums = [5, 6, 7]\ntotal = 0\nfor n in nums:\n    if n % 2 != 0:\n        continue\n    total += n\nprint(total)",
      "keywords": [
        "if",
        "%"
      ],
      "hint": "跳过偶数应判断 n % 2 == 0。",
      "id": "pc272"
    },
    {
      "title": "修复筛选条件 · 3",
      "difficulty": "基础",
      "prompt": "修复下面的 Python 代码：数组为 [2, 4]，统计其中奇数的和。 循环里的奇偶条件写反了，当前统计的是偶数。修复后统计奇数和。",
      "target": "0",
      "starter": "nums = [2, 4]\ntotal = 0\nfor n in nums:\n    if n % 2 != 0:\n        continue\n    total += n\nprint(total)",
      "keywords": [
        "if",
        "%"
      ],
      "hint": "跳过偶数应判断 n % 2 == 0。",
      "id": "pc273"
    },
    {
      "title": "修复筛选条件 · 4",
      "difficulty": "基础",
      "prompt": "修复下面的 Python 代码：数组为 [9]，统计其中奇数的和。 循环里的奇偶条件写反了，当前统计的是偶数。修复后统计奇数和。",
      "target": "9",
      "starter": "nums = [9]\ntotal = 0\nfor n in nums:\n    if n % 2 != 0:\n        continue\n    total += n\nprint(total)",
      "keywords": [
        "if",
        "%"
      ],
      "hint": "跳过偶数应判断 n % 2 == 0。",
      "id": "pc274"
    },
    {
      "title": "修复筛选条件 · 5",
      "difficulty": "基础",
      "prompt": "修复下面的 Python 代码：数组为 [1, 3, 5]，统计其中奇数的和。 循环里的奇偶条件写反了，当前统计的是偶数。修复后统计奇数和。",
      "target": "9",
      "starter": "nums = [1, 3, 5]\ntotal = 0\nfor n in nums:\n    if n % 2 != 0:\n        continue\n    total += n\nprint(total)",
      "keywords": [
        "if",
        "%"
      ],
      "hint": "跳过偶数应判断 n % 2 == 0。",
      "id": "pc275"
    },
    {
      "title": "修复累加器复用 · 1",
      "difficulty": "基础",
      "prompt": "修复下面的 Python 代码：分别对 [1, 2] 和 [10, 20] 调用求和函数，每次调用应独立计算。 累加变量在多次函数调用之间没有清空，第二次结果被污染。修复后每次调用独立计算。",
      "target": "3\n30",
      "starter": "total = 0\n\ndef sum_arr(nums):\n    global total\n    for n in nums:\n        total += n\n    return total\n\nprint(sum_arr([1, 2]))\nprint(sum_arr([10, 20]))",
      "keywords": [
        "static",
        "local"
      ],
      "hint": "把累加变量放到函数内部，每次调用重新开始。",
      "id": "pc276"
    },
    {
      "title": "修复累加器复用 · 2",
      "difficulty": "基础",
      "prompt": "修复下面的 Python 代码：分别对 [4, 5] 和 [2] 调用求和函数，每次调用应独立计算。 累加变量在多次函数调用之间没有清空，第二次结果被污染。修复后每次调用独立计算。",
      "target": "9\n2",
      "starter": "total = 0\n\ndef sum_arr(nums):\n    global total\n    for n in nums:\n        total += n\n    return total\n\nprint(sum_arr([4, 5]))\nprint(sum_arr([2]))",
      "keywords": [
        "static",
        "local"
      ],
      "hint": "把累加变量放到函数内部，每次调用重新开始。",
      "id": "pc277"
    },
    {
      "title": "修复累加器复用 · 3",
      "difficulty": "基础",
      "prompt": "修复下面的 Python 代码：分别对 [7] 和 [3, 3] 调用求和函数，每次调用应独立计算。 累加变量在多次函数调用之间没有清空，第二次结果被污染。修复后每次调用独立计算。",
      "target": "7\n6",
      "starter": "total = 0\n\ndef sum_arr(nums):\n    global total\n    for n in nums:\n        total += n\n    return total\n\nprint(sum_arr([7]))\nprint(sum_arr([3, 3]))",
      "keywords": [
        "static",
        "local"
      ],
      "hint": "把累加变量放到函数内部，每次调用重新开始。",
      "id": "pc278"
    },
    {
      "title": "修复累加器复用 · 4",
      "difficulty": "基础",
      "prompt": "修复下面的 Python 代码：分别对 [8, 1] 和 [4, 4] 调用求和函数，每次调用应独立计算。 累加变量在多次函数调用之间没有清空，第二次结果被污染。修复后每次调用独立计算。",
      "target": "9\n8",
      "starter": "total = 0\n\ndef sum_arr(nums):\n    global total\n    for n in nums:\n        total += n\n    return total\n\nprint(sum_arr([8, 1]))\nprint(sum_arr([4, 4]))",
      "keywords": [
        "static",
        "local"
      ],
      "hint": "把累加变量放到函数内部，每次调用重新开始。",
      "id": "pc279"
    },
    {
      "title": "修复累加器复用 · 5",
      "difficulty": "基础",
      "prompt": "修复下面的 Python 代码：分别对 [10, 10] 和 [5, 5] 调用求和函数，每次调用应独立计算。 累加变量在多次函数调用之间没有清空，第二次结果被污染。修复后每次调用独立计算。",
      "target": "20\n10",
      "starter": "total = 0\n\ndef sum_arr(nums):\n    global total\n    for n in nums:\n        total += n\n    return total\n\nprint(sum_arr([10, 10]))\nprint(sum_arr([5, 5]))",
      "keywords": [
        "static",
        "local"
      ],
      "hint": "把累加变量放到函数内部，每次调用重新开始。",
      "id": "pc280"
    },
    {
      "title": "修复递归终止条件 · 1",
      "difficulty": "基础",
      "prompt": "修复下面的 Python 代码：计算 3 的阶乘。 递归的基准情况返回了错误值，所有阶乘都变成 0。修复后返回正确阶乘。",
      "target": "6",
      "starter": "def fact(n):\n    if n <= 0:\n        return 0\n    return n * fact(n - 1)\n\nprint(fact(3))",
      "keywords": [
        "return",
        "if"
      ],
      "hint": "0 的阶乘应为 1。",
      "id": "pc281",
      "required": [
        "return 1"
      ]
    },
    {
      "title": "修复递归终止条件 · 2",
      "difficulty": "基础",
      "prompt": "修复下面的 Python 代码：计算 4 的阶乘。 递归的基准情况返回了错误值，所有阶乘都变成 0。修复后返回正确阶乘。",
      "target": "24",
      "starter": "def fact(n):\n    if n <= 0:\n        return 0\n    return n * fact(n - 1)\n\nprint(fact(4))",
      "keywords": [
        "return",
        "if"
      ],
      "hint": "0 的阶乘应为 1。",
      "id": "pc282",
      "required": [
        "return 1"
      ]
    },
    {
      "title": "修复递归终止条件 · 3",
      "difficulty": "基础",
      "prompt": "修复下面的 Python 代码：计算 5 的阶乘。 递归的基准情况返回了错误值，所有阶乘都变成 0。修复后返回正确阶乘。",
      "target": "120",
      "starter": "def fact(n):\n    if n <= 0:\n        return 0\n    return n * fact(n - 1)\n\nprint(fact(5))",
      "keywords": [
        "return",
        "if"
      ],
      "hint": "0 的阶乘应为 1。",
      "id": "pc283",
      "required": [
        "return 1"
      ]
    },
    {
      "title": "修复递归终止条件 · 4",
      "difficulty": "基础",
      "prompt": "修复下面的 Python 代码：计算 6 的阶乘。 递归的基准情况返回了错误值，所有阶乘都变成 0。修复后返回正确阶乘。",
      "target": "720",
      "starter": "def fact(n):\n    if n <= 0:\n        return 0\n    return n * fact(n - 1)\n\nprint(fact(6))",
      "keywords": [
        "return",
        "if"
      ],
      "hint": "0 的阶乘应为 1。",
      "id": "pc284",
      "required": [
        "return 1"
      ]
    },
    {
      "title": "修复递归终止条件 · 5",
      "difficulty": "基础",
      "prompt": "修复下面的 Python 代码：计算 7 的阶乘。 递归的基准情况返回了错误值，所有阶乘都变成 0。修复后返回正确阶乘。",
      "target": "5040",
      "starter": "def fact(n):\n    if n <= 0:\n        return 0\n    return n * fact(n - 1)\n\nprint(fact(7))",
      "keywords": [
        "return",
        "if"
      ],
      "hint": "0 的阶乘应为 1。",
      "id": "pc285",
      "required": [
        "return 1"
      ]
    },
    {
      "title": "修复变量交换 · 1",
      "difficulty": "基础",
      "prompt": "修复下面的 Python 代码：交换 a=8 与 b=3 的值。 交换两个变量时覆盖了原值，结果两个变量相同。修复后输出交换后的值。",
      "target": "3 8",
      "starter": "a = 8\nb = 3\na = b\nb = a\nprint(a, b)",
      "keywords": [
        "temp",
        "swap"
      ],
      "hint": "先保存其中一个变量，或用临时变量。",
      "id": "pc286",
      "required": [
        "b, a",
        "b,a"
      ]
    },
    {
      "title": "修复变量交换 · 2",
      "difficulty": "基础",
      "prompt": "修复下面的 Python 代码：交换 a=2 与 b=9 的值。 交换两个变量时覆盖了原值，结果两个变量相同。修复后输出交换后的值。",
      "target": "9 2",
      "starter": "a = 2\nb = 9\na = b\nb = a\nprint(a, b)",
      "keywords": [
        "temp",
        "swap"
      ],
      "hint": "先保存其中一个变量，或用临时变量。",
      "id": "pc287",
      "required": [
        "b, a",
        "b,a"
      ]
    },
    {
      "title": "修复变量交换 · 3",
      "difficulty": "基础",
      "prompt": "修复下面的 Python 代码：交换 a=7 与 b=7 的值。 交换两个变量时覆盖了原值，结果两个变量相同。修复后输出交换后的值。",
      "target": "7 7",
      "starter": "a = 7\nb = 7\na = b\nb = a\nprint(a, b)",
      "keywords": [
        "temp",
        "swap"
      ],
      "hint": "先保存其中一个变量，或用临时变量。",
      "id": "pc288",
      "required": [
        "b, a",
        "b,a"
      ]
    },
    {
      "title": "修复变量交换 · 4",
      "difficulty": "基础",
      "prompt": "修复下面的 Python 代码：交换 a=10 与 b=1 的值。 交换两个变量时覆盖了原值，结果两个变量相同。修复后输出交换后的值。",
      "target": "1 10",
      "starter": "a = 10\nb = 1\na = b\nb = a\nprint(a, b)",
      "keywords": [
        "temp",
        "swap"
      ],
      "hint": "先保存其中一个变量，或用临时变量。",
      "id": "pc289",
      "required": [
        "b, a",
        "b,a"
      ]
    },
    {
      "title": "修复变量交换 · 5",
      "difficulty": "基础",
      "prompt": "修复下面的 Python 代码：交换 a=4 与 b=6 的值。 交换两个变量时覆盖了原值，结果两个变量相同。修复后输出交换后的值。",
      "target": "6 4",
      "starter": "a = 4\nb = 6\na = b\nb = a\nprint(a, b)",
      "keywords": [
        "temp",
        "swap"
      ],
      "hint": "先保存其中一个变量，或用临时变量。",
      "id": "pc290",
      "required": [
        "b, a",
        "b,a"
      ]
    },
    {
      "title": "修复浮点比较 · 1",
      "difficulty": "基础",
      "prompt": "修复下面的 Python 代码：判断 0.1 + 0.2 是否在误差范围内等于 0.3，输出 equal 或 not equal。 直接用 == 比较浮点数，因二进制误差走进了错误分支。修复后按误差范围判断。",
      "target": "equal",
      "starter": "a = 0.1\nb = 0.2\nc = 0.3\nprint(\"equal\" if a + b == c else \"not equal\")",
      "keywords": [
        "Math.abs",
        "epsilon"
      ],
      "hint": "用 abs(a+b-c) < 1e-9 判断。",
      "id": "pc291",
      "required": [
        "abs("
      ]
    },
    {
      "title": "修复浮点比较 · 2",
      "difficulty": "基础",
      "prompt": "修复下面的 Python 代码：判断 0.2 + 0.4 是否在误差范围内等于 0.6，输出 equal 或 not equal。 直接用 == 比较浮点数，因二进制误差走进了错误分支。修复后按误差范围判断。",
      "target": "equal",
      "starter": "a = 0.2\nb = 0.4\nc = 0.6\nprint(\"equal\" if a + b == c else \"not equal\")",
      "keywords": [
        "Math.abs",
        "epsilon"
      ],
      "hint": "用 abs(a+b-c) < 1e-9 判断。",
      "id": "pc292",
      "required": [
        "abs("
      ]
    },
    {
      "title": "修复浮点比较 · 3",
      "difficulty": "基础",
      "prompt": "修复下面的 Python 代码：判断 0.1 + 0.7 是否在误差范围内等于 0.8，输出 equal 或 not equal。 直接用 == 比较浮点数，因二进制误差走进了错误分支。修复后按误差范围判断。",
      "target": "equal",
      "starter": "a = 0.1\nb = 0.7\nc = 0.8\nprint(\"equal\" if a + b == c else \"not equal\")",
      "keywords": [
        "Math.abs",
        "epsilon"
      ],
      "hint": "用 abs(a+b-c) < 1e-9 判断。",
      "id": "pc293",
      "required": [
        "abs("
      ]
    },
    {
      "title": "修复浮点比较 · 4",
      "difficulty": "基础",
      "prompt": "修复下面的 Python 代码：判断 0.3 + 0.6 是否在误差范围内等于 0.9，输出 equal 或 not equal。 直接用 == 比较浮点数，因二进制误差走进了错误分支。修复后按误差范围判断。",
      "target": "equal",
      "starter": "a = 0.3\nb = 0.6\nc = 0.9\nprint(\"equal\" if a + b == c else \"not equal\")",
      "keywords": [
        "Math.abs",
        "epsilon"
      ],
      "hint": "用 abs(a+b-c) < 1e-9 判断。",
      "id": "pc294",
      "required": [
        "abs("
      ]
    },
    {
      "title": "修复浮点比较 · 5",
      "difficulty": "基础",
      "prompt": "修复下面的 Python 代码：判断 0.7 + 0.2 是否在误差范围内等于 0.9，输出 equal 或 not equal。 直接用 == 比较浮点数，因二进制误差走进了错误分支。修复后按误差范围判断。",
      "target": "equal",
      "starter": "a = 0.7\nb = 0.2\nc = 0.9\nprint(\"equal\" if a + b == c else \"not equal\")",
      "keywords": [
        "Math.abs",
        "epsilon"
      ],
      "hint": "用 abs(a+b-c) < 1e-9 判断。",
      "id": "pc295",
      "required": [
        "abs("
      ]
    },
    {
      "title": "修复拼接分隔符 · 1",
      "difficulty": "基础",
      "prompt": "修复下面的 Python 代码：把 red、green、blue 用英文逗号连接，末尾不能多出逗号。 循环拼接字符串时多留了一个尾随逗号。修复后输出无尾逗号的连接结果。",
      "target": "red,green,blue",
      "starter": "words = [red, green, blue]\nout = \"\"\nfor w in words:\n    out += w + \",\"\nprint(out)",
      "keywords": [
        "join",
        "if"
      ],
      "hint": "只在元素之间加分隔符，最后一个不加。",
      "id": "pc296"
    },
    {
      "title": "修复拼接分隔符 · 2",
      "difficulty": "基础",
      "prompt": "修复下面的 Python 代码：把 a、b 用英文逗号连接，末尾不能多出逗号。 循环拼接字符串时多留了一个尾随逗号。修复后输出无尾逗号的连接结果。",
      "target": "a,b",
      "starter": "words = [a, b]\nout = \"\"\nfor w in words:\n    out += w + \",\"\nprint(out)",
      "keywords": [
        "join",
        "if"
      ],
      "hint": "只在元素之间加分隔符，最后一个不加。",
      "id": "pc297"
    },
    {
      "title": "修复拼接分隔符 · 3",
      "difficulty": "基础",
      "prompt": "修复下面的 Python 代码：把 x 用英文逗号连接，末尾不能多出逗号。 循环拼接字符串时多留了一个尾随逗号。修复后输出无尾逗号的连接结果。",
      "target": "x",
      "starter": "words = [x]\nout = \"\"\nfor w in words:\n    out += w + \",\"\nprint(out)",
      "keywords": [
        "join",
        "if"
      ],
      "hint": "只在元素之间加分隔符，最后一个不加。",
      "id": "pc298"
    },
    {
      "title": "修复拼接分隔符 · 4",
      "difficulty": "基础",
      "prompt": "修复下面的 Python 代码：把 one、two、three、four 用英文逗号连接，末尾不能多出逗号。 循环拼接字符串时多留了一个尾随逗号。修复后输出无尾逗号的连接结果。",
      "target": "one,two,three,four",
      "starter": "words = [one, two, three, four]\nout = \"\"\nfor w in words:\n    out += w + \",\"\nprint(out)",
      "keywords": [
        "join",
        "if"
      ],
      "hint": "只在元素之间加分隔符，最后一个不加。",
      "id": "pc299"
    },
    {
      "title": "修复拼接分隔符 · 5",
      "difficulty": "基础",
      "prompt": "修复下面的 Python 代码：把 你、我 用英文逗号连接，末尾不能多出逗号。 循环拼接字符串时多留了一个尾随逗号。修复后输出无尾逗号的连接结果。",
      "target": "你,我",
      "starter": "words = [你, 我]\nout = \"\"\nfor w in words:\n    out += w + \",\"\nprint(out)",
      "keywords": [
        "join",
        "if"
      ],
      "hint": "只在元素之间加分隔符，最后一个不加。",
      "id": "pc300"
    }
  ],
  "cpp": [
    {
      "id": "cc1",
      "title": "平方序列",
      "difficulty": "入门",
      "prompt": "使用循环输出 1 到 5 每个数字及其平方，每行一个，数字之间用一个空格分隔。",
      "target": "1 1\n2 4\n3 9\n4 16\n5 25",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "cout"
      ],
      "hint": "for (int i = 1; i <= 5; i++) cout << i << \" \" << i * i << endl;"
    },
    {
      "id": "cc2",
      "title": "数组统计",
      "difficulty": "基础",
      "prompt": "定义数组 {1, 2, 3, 4, 5}，计算总和与平均值，按下面格式输出（平均值保留一位小数）。",
      "target": "Sum: 15\nAvg: 3.0",
      "starter": "#include <iostream>\n#include <iomanip>\nusing namespace std;\n\nint main() {\n    int nums[] = {1, 2, 3, 4, 5};\n    // 计算并输出\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "cout",
        "double"
      ],
      "hint": "sum 用 int，avg 用 double；fixed << setprecision(1)。"
    },
    {
      "id": "cc3",
      "title": "字符串反转",
      "difficulty": "基础",
      "prompt": "把字符串 \"hello\" 反转后输出，不要使用 reverse()。",
      "target": "olleh",
      "starter": "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    string s = \"hello\";\n    // 用循环反转\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "cout",
        "size"
      ],
      "hint": "从 s.size() - 1 倒着输出。"
    },
    {
      "id": "cc4",
      "title": "FizzBuzz",
      "difficulty": "进阶",
      "prompt": "输出 1 到 15。3 的倍数输出 Fizz，5 的倍数输出 Buzz，同时是 3 和 5 的倍数输出 FizzBuzz，其余输出数字。",
      "target": "1\n2\nFizz\n4\nBuzz\nFizz\n7\n8\nFizz\nBuzz\n11\nFizz\n13\n14\nFizzBuzz",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 1 到 15 的 FizzBuzz\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "%",
        "cout"
      ],
      "hint": "先判断 i % 15 == 0，再判断 3 和 5。"
    },
    {
      "id": "cc5",
      "title": "1 到 10 求和",
      "difficulty": "入门",
      "prompt": "输出 1 到 10 所有整数的和。",
      "target": "55",
      "starter": "#include <iostream>\n#include <vector>\n#include <string>\n#include <algorithm>\n#include <sstream>\nusing namespace std;\n\nint main() {\n    // 输出 1 到 10 所有整数的和。\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "sum",
        "System.out"
      ],
      "hint": "累加 1..10。"
    },
    {
      "id": "cc6",
      "title": "输出 1 到 10 的偶数",
      "difficulty": "入门",
      "prompt": "输出 1 到 10 中的偶数，用空格分隔。",
      "target": "2 4 6 8 10",
      "starter": "#include <iostream>\n#include <vector>\n#include <string>\n#include <algorithm>\n#include <sstream>\nusing namespace std;\n\nint main() {\n    // 输出 1 到 10 中的偶数，用空格分隔。\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "步长 2 或判断 i % 2。"
    },
    {
      "id": "cc7",
      "title": "统计元音",
      "difficulty": "基础",
      "prompt": "统计字符串 \"programming\" 中元音字母 a/e/i/o/u 的数量并输出。",
      "target": "3",
      "starter": "#include <iostream>\n#include <vector>\n#include <string>\n#include <algorithm>\n#include <sstream>\nusing namespace std;\n\nint main() {\n    // 统计字符串 \"programming\" 中元音字母 a/e/i/o/u 的数量并输出。\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "in"
      ],
      "hint": "遍历字符，判断是否属于 aeiou。"
    },
    {
      "id": "cc8",
      "title": "斐波那契前 10 项",
      "difficulty": "基础",
      "prompt": "输出斐波那契数列前 10 项（从 0 开始），用空格分隔。",
      "target": "0 1 1 2 3 5 8 13 21 34",
      "starter": "#include <iostream>\n#include <vector>\n#include <string>\n#include <algorithm>\n#include <sstream>\nusing namespace std;\n\nint main() {\n    // 输出斐波那契数列前 10 项（从 0 开始），用空格分隔。\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "用 a,b 两个变量迭代。"
    },
    {
      "id": "cc9",
      "title": "数组排序",
      "difficulty": "基础",
      "prompt": "把数组 [5, 2, 8, 1, 9] 升序排序后输出，用空格分隔。",
      "target": "1 2 5 8 9",
      "starter": "#include <iostream>\n#include <vector>\n#include <string>\n#include <algorithm>\n#include <sstream>\nusing namespace std;\n\nint main() {\n    // 把数组 [5, 2, 8, 1, 9] 升序排序后输出，用空格分隔。\n    \n    return 0;\n}",
      "keywords": [
        "sort",
        "Arrays",
        "System.out"
      ],
      "hint": "使用排序函数或自己排序。"
    },
    {
      "id": "cc10",
      "title": "最大值和最小值",
      "difficulty": "入门",
      "prompt": "输出数组 [3, 9, 2, 7] 的最大值和最小值，用空格分隔。",
      "target": "9 2",
      "starter": "#include <iostream>\n#include <vector>\n#include <string>\n#include <algorithm>\n#include <sstream>\nusing namespace std;\n\nint main() {\n    // 输出数组 [3, 9, 2, 7] 的最大值和最小值，用空格分隔。\n    \n    return 0;\n}",
      "keywords": [
        "Math.max",
        "max",
        "System.out"
      ],
      "hint": "先求最大值，再求最小值。"
    },
    {
      "id": "cc11",
      "title": "20 以内质数",
      "difficulty": "进阶",
      "prompt": "输出 20 以内所有质数，用空格分隔。",
      "target": "2 3 5 7 11 13 17 19",
      "starter": "#include <iostream>\n#include <vector>\n#include <string>\n#include <algorithm>\n#include <sstream>\nusing namespace std;\n\nint main() {\n    // 输出 20 以内所有质数，用空格分隔。\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "%",
        "System.out"
      ],
      "hint": "每个数试除到平方根。"
    },
    {
      "id": "cc12",
      "title": "单词计数",
      "difficulty": "入门",
      "prompt": "统计字符串 \"hello world arena\" 中的单词数量并输出。",
      "target": "3",
      "starter": "#include <iostream>\n#include <vector>\n#include <string>\n#include <algorithm>\n#include <sstream>\nusing namespace std;\n\nint main() {\n    // 统计字符串 \"hello world arena\" 中的单词数量并输出。\n    \n    return 0;\n}",
      "keywords": [
        "split",
        "length",
        "System.out"
      ],
      "hint": "按空白分割后计数。"
    },
    {
      "id": "cc13",
      "title": "各位数字之和",
      "difficulty": "基础",
      "prompt": "输出整数 12345 的各位数字之和。",
      "target": "15",
      "starter": "#include <iostream>\n#include <vector>\n#include <string>\n#include <algorithm>\n#include <sstream>\nusing namespace std;\n\nint main() {\n    // 输出整数 12345 的各位数字之和。\n    \n    return 0;\n}",
      "keywords": [
        "while",
        "%",
        "System.out"
      ],
      "hint": "循环取最后一位并累加。"
    },
    {
      "id": "cc14",
      "title": "十进制转二进制",
      "difficulty": "基础",
      "prompt": "输出十进制数 10 的二进制表示。",
      "target": "1010",
      "starter": "#include <iostream>\n#include <vector>\n#include <string>\n#include <algorithm>\n#include <sstream>\nusing namespace std;\n\nint main() {\n    // 输出十进制数 10 的二进制表示。\n    \n    return 0;\n}",
      "keywords": [
        "Integer.toBinaryString",
        "bin",
        "toString"
      ],
      "hint": "使用内置转换或循环取余。"
    },
    {
      "id": "cc15",
      "title": "回文判断",
      "difficulty": "基础",
      "prompt": "判断字符串 \"level\" 是否为回文，输出 true 或 false。",
      "target": "true",
      "starter": "#include <iostream>\n#include <vector>\n#include <string>\n#include <algorithm>\n#include <sstream>\nusing namespace std;\n\nint main() {\n    // 判断字符串 \"level\" 是否为回文，输出 true 或 false。\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "比较反转后的字符串。"
    },
    {
      "id": "cc16",
      "title": "闰年判断",
      "difficulty": "入门",
      "prompt": "判断 2024 是否为闰年，输出 true 或 false。",
      "target": "true",
      "starter": "#include <iostream>\n#include <vector>\n#include <string>\n#include <algorithm>\n#include <sstream>\nusing namespace std;\n\nint main() {\n    // 判断 2024 是否为闰年，输出 true 或 false。\n    \n    return 0;\n}",
      "keywords": [
        "if",
        "%",
        "System.out"
      ],
      "hint": "能被 4 整除且不能被 100 整除，或能被 400 整除。"
    },
    {
      "id": "cc17",
      "title": "最大公约数",
      "difficulty": "进阶",
      "prompt": "输出 48 和 18 的最大公约数。",
      "target": "6",
      "starter": "#include <iostream>\n#include <vector>\n#include <string>\n#include <algorithm>\n#include <sstream>\nusing namespace std;\n\nint main() {\n    // 输出 48 和 18 的最大公约数。\n    \n    return 0;\n}",
      "keywords": [
        "while",
        "%",
        "System.out"
      ],
      "hint": "欧几里得算法：辗转相除。"
    },
    {
      "id": "cc18",
      "title": "阶乘",
      "difficulty": "基础",
      "prompt": "输出 5 的阶乘。",
      "target": "120",
      "starter": "#include <iostream>\n#include <vector>\n#include <string>\n#include <algorithm>\n#include <sstream>\nusing namespace std;\n\nint main() {\n    // 输出 5 的阶乘。\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "*",
        "System.out"
      ],
      "hint": "累乘 1..5。"
    },
    {
      "id": "cc19",
      "title": "倒计时",
      "difficulty": "入门",
      "prompt": "输出 5 到 1，用空格分隔。",
      "target": "5 4 3 2 1",
      "starter": "#include <iostream>\n#include <vector>\n#include <string>\n#include <algorithm>\n#include <sstream>\nusing namespace std;\n\nint main() {\n    // 输出 5 到 1，用空格分隔。\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "System.out"
      ],
      "hint": "从 5 递减到 1。"
    },
    {
      "id": "cc20",
      "title": "ASCII 码",
      "difficulty": "入门",
      "prompt": "输出字符 A、B、C 的 ASCII 码，用空格分隔。",
      "target": "65 66 67",
      "starter": "#include <iostream>\n#include <vector>\n#include <string>\n#include <algorithm>\n#include <sstream>\nusing namespace std;\n\nint main() {\n    // 输出字符 A、B、C 的 ASCII 码，用空格分隔。\n    \n    return 0;\n}",
      "keywords": [
        "char",
        "int",
        "System.out"
      ],
      "hint": "字符转整数。"
    },
    {
      "id": "cc21",
      "title": "统计元音 · 3",
      "difficulty": "基础",
      "prompt": "统计字符串 \"programming\" 中元音字母 a/e/i/o/u 的数量。",
      "target": "3",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "遍历字符判断元音。"
    },
    {
      "id": "cc22",
      "title": "统计元音 · 26",
      "difficulty": "基础",
      "prompt": "统计字符串 \"javascript\" 中元音字母 a/e/i/o/u 的数量。",
      "target": "3",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "遍历字符判断元音。"
    },
    {
      "id": "cc23",
      "title": "统计元音 · 49",
      "difficulty": "基础",
      "prompt": "统计字符串 \"python\" 中元音字母 a/e/i/o/u 的数量。",
      "target": "1",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "遍历字符判断元音。"
    },
    {
      "id": "cc24",
      "title": "统计元音 · 72",
      "difficulty": "基础",
      "prompt": "统计字符串 \"arena\" 中元音字母 a/e/i/o/u 的数量。",
      "target": "3",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "遍历字符判断元音。"
    },
    {
      "id": "cc25",
      "title": "统计元音 · 95",
      "difficulty": "基础",
      "prompt": "统计字符串 \"developer\" 中元音字母 a/e/i/o/u 的数量。",
      "target": "4",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "遍历字符判断元音。"
    },
    {
      "id": "cc26",
      "title": "斐波那契前 N 项 · 4",
      "difficulty": "进阶",
      "prompt": "输出斐波那契数列前 8 项（从 0 开始），用空格分隔。",
      "target": "0 1 1 2 3 5 8 13",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "用两个变量迭代。"
    },
    {
      "id": "cc27",
      "title": "斐波那契前 N 项 · 27",
      "difficulty": "进阶",
      "prompt": "输出斐波那契数列前 9 项（从 0 开始），用空格分隔。",
      "target": "0 1 1 2 3 5 8 13 21",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "用两个变量迭代。"
    },
    {
      "id": "cc28",
      "title": "斐波那契前 N 项 · 73",
      "difficulty": "进阶",
      "prompt": "输出斐波那契数列前 11 项（从 0 开始），用空格分隔。",
      "target": "0 1 1 2 3 5 8 13 21 34 55",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "用两个变量迭代。"
    },
    {
      "id": "cc29",
      "title": "斐波那契前 N 项 · 96",
      "difficulty": "进阶",
      "prompt": "输出斐波那契数列前 12 项（从 0 开始），用空格分隔。",
      "target": "0 1 1 2 3 5 8 13 21 34 55 89",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "用两个变量迭代。"
    },
    {
      "id": "cc30",
      "title": "斐波那契前 N 项 · 119",
      "difficulty": "进阶",
      "prompt": "输出斐波那契数列前 13 项（从 0 开始），用空格分隔。",
      "target": "0 1 1 2 3 5 8 13 21 34 55 89 144",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "用两个变量迭代。"
    },
    {
      "id": "cc31",
      "title": "单词计数 · 8",
      "difficulty": "基础",
      "prompt": "统计字符串 \"hello world arena\" 中的单词数量。",
      "target": "3",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "按空白分割后计数。"
    },
    {
      "id": "cc32",
      "title": "单词计数 · 31",
      "difficulty": "基础",
      "prompt": "统计字符串 \"java code lab\" 中的单词数量。",
      "target": "3",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "按空白分割后计数。"
    },
    {
      "id": "cc33",
      "title": "单词计数 · 54",
      "difficulty": "基础",
      "prompt": "统计字符串 \"one two three four\" 中的单词数量。",
      "target": "4",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "按空白分割后计数。"
    },
    {
      "id": "cc34",
      "title": "单词计数 · 77",
      "difficulty": "基础",
      "prompt": "统计字符串 \"alpha beta gamma\" 中的单词数量。",
      "target": "3",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "按空白分割后计数。"
    },
    {
      "id": "cc35",
      "title": "单词计数 · 100",
      "difficulty": "基础",
      "prompt": "统计字符串 \"data structure arena\" 中的单词数量。",
      "target": "3",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "按空白分割后计数。"
    },
    {
      "id": "cc36",
      "title": "阶乘 · 14",
      "difficulty": "基础",
      "prompt": "输出 4 的阶乘。",
      "target": "24",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "累乘 1..N。"
    },
    {
      "id": "cc37",
      "title": "阶乘 · 60",
      "difficulty": "基础",
      "prompt": "输出 6 的阶乘。",
      "target": "720",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "累乘 1..N。"
    },
    {
      "id": "cc38",
      "title": "阶乘 · 83",
      "difficulty": "基础",
      "prompt": "输出 7 的阶乘。",
      "target": "5040",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "累乘 1..N。"
    },
    {
      "id": "cc39",
      "title": "阶乘 · 106",
      "difficulty": "基础",
      "prompt": "输出 8 的阶乘。",
      "target": "40320",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "累乘 1..N。"
    },
    {
      "id": "cc40",
      "title": "阶乘 · 129",
      "difficulty": "基础",
      "prompt": "输出 9 的阶乘。",
      "target": "362880",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "累乘 1..N。"
    },
    {
      "id": "cc41",
      "title": "平方和 · 17",
      "difficulty": "基础",
      "prompt": "输出 1 到 5 的所有整数平方和。",
      "target": "55",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "逐项累加平方。"
    },
    {
      "id": "cc42",
      "title": "平方和 · 40",
      "difficulty": "基础",
      "prompt": "输出 1 到 6 的所有整数平方和。",
      "target": "91",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "逐项累加平方。"
    },
    {
      "id": "cc43",
      "title": "平方和 · 63",
      "difficulty": "基础",
      "prompt": "输出 1 到 7 的所有整数平方和。",
      "target": "140",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "逐项累加平方。"
    },
    {
      "id": "cc44",
      "title": "平方和 · 86",
      "difficulty": "基础",
      "prompt": "输出 1 到 8 的所有整数平方和。",
      "target": "204",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "逐项累加平方。"
    },
    {
      "id": "cc45",
      "title": "平方和 · 109",
      "difficulty": "基础",
      "prompt": "输出 1 到 9 的所有整数平方和。",
      "target": "285",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "逐项累加平方。"
    },
    {
      "id": "cc46",
      "title": "偶数个数 · 18",
      "difficulty": "基础",
      "prompt": "统计数组 [1, 2, 3, 4, 5, 6, 7, 8] 中偶数的个数。",
      "target": "4",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "判断每个元素。"
    },
    {
      "id": "cc47",
      "title": "偶数个数 · 41",
      "difficulty": "基础",
      "prompt": "统计数组 [2, 2, 3, 4, 5, 6, 7, 8] 中偶数的个数。",
      "target": "5",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "判断每个元素。"
    },
    {
      "id": "cc48",
      "title": "偶数个数 · 64",
      "difficulty": "基础",
      "prompt": "统计数组 [3, 2, 3, 4, 5, 6, 7, 8] 中偶数的个数。",
      "target": "4",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "判断每个元素。"
    },
    {
      "id": "cc49",
      "title": "偶数个数 · 87",
      "difficulty": "基础",
      "prompt": "统计数组 [4, 2, 3, 4, 5, 6, 7, 8] 中偶数的个数。",
      "target": "5",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "判断每个元素。"
    },
    {
      "id": "cc50",
      "title": "偶数个数 · 110",
      "difficulty": "基础",
      "prompt": "统计数组 [5, 2, 3, 4, 5, 6, 7, 8] 中偶数的个数。",
      "target": "4",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "判断每个元素。"
    },
    {
      "id": "cc51",
      "title": "反转单词 · 19",
      "difficulty": "基础",
      "prompt": "把字符串 \"hello world\" 按单词反转后输出。",
      "target": "world hello",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "按空格分割后倒序。"
    },
    {
      "id": "cc52",
      "title": "反转单词 · 42",
      "difficulty": "基础",
      "prompt": "把字符串 \"java arena\" 按单词反转后输出。",
      "target": "arena java",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "按空格分割后倒序。"
    },
    {
      "id": "cc53",
      "title": "反转单词 · 65",
      "difficulty": "基础",
      "prompt": "把字符串 \"python code\" 按单词反转后输出。",
      "target": "code python",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "按空格分割后倒序。"
    },
    {
      "id": "cc54",
      "title": "反转单词 · 88",
      "difficulty": "基础",
      "prompt": "把字符串 \"cloud native\" 按单词反转后输出。",
      "target": "native cloud",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "按空格分割后倒序。"
    },
    {
      "id": "cc55",
      "title": "反转单词 · 111",
      "difficulty": "基础",
      "prompt": "把字符串 \"team match\" 按单词反转后输出。",
      "target": "match team",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "按空格分割后倒序。"
    },
    {
      "id": "cc56",
      "title": "大写字母计数 · 20",
      "difficulty": "基础",
      "prompt": "统计字符串 \"Hello World\" 中大写字母的数量。",
      "target": "2",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "判断每个字符。"
    },
    {
      "id": "cc57",
      "title": "大写字母计数 · 43",
      "difficulty": "基础",
      "prompt": "统计字符串 \"JAVA Arena\" 中大写字母的数量。",
      "target": "5",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "判断每个字符。"
    },
    {
      "id": "cc58",
      "title": "大写字母计数 · 66",
      "difficulty": "基础",
      "prompt": "统计字符串 \"Python Code\" 中大写字母的数量。",
      "target": "2",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "判断每个字符。"
    },
    {
      "id": "cc59",
      "title": "大写字母计数 · 89",
      "difficulty": "基础",
      "prompt": "统计字符串 \"C++ Lab\" 中大写字母的数量。",
      "target": "2",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "判断每个字符。"
    },
    {
      "id": "cc60",
      "title": "大写字母计数 · 112",
      "difficulty": "基础",
      "prompt": "统计字符串 \"JavaScript\" 中大写字母的数量。",
      "target": "2",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "判断每个字符。"
    },
    {
      "id": "cc61",
      "title": "平均值 · 21",
      "difficulty": "基础",
      "prompt": "输出数组 [2, 4, 6, 8] 的平均值（整数）。",
      "target": "5",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "求和后除以长度。"
    },
    {
      "id": "cc62",
      "title": "平均值 · 44",
      "difficulty": "基础",
      "prompt": "输出数组 [3, 5, 7, 9] 的平均值（整数）。",
      "target": "6",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "求和后除以长度。"
    },
    {
      "id": "cc63",
      "title": "平均值 · 67",
      "difficulty": "基础",
      "prompt": "输出数组 [4, 6, 8, 10] 的平均值（整数）。",
      "target": "7",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "求和后除以长度。"
    },
    {
      "id": "cc64",
      "title": "平均值 · 90",
      "difficulty": "基础",
      "prompt": "输出数组 [5, 7, 9, 11] 的平均值（整数）。",
      "target": "8",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "求和后除以长度。"
    },
    {
      "id": "cc65",
      "title": "平均值 · 113",
      "difficulty": "基础",
      "prompt": "输出数组 [6, 8, 10, 12] 的平均值（整数）。",
      "target": "9",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "求和后除以长度。"
    },
    {
      "id": "cc66",
      "title": "第二大的数 · 22",
      "difficulty": "基础",
      "prompt": "输出数组 [1, 5, 9, 2, 7] 中第二大的数。",
      "target": "7",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "排序后取倒数第二，或维护前两大。"
    },
    {
      "id": "cc67",
      "title": "第二大的数 · 45",
      "difficulty": "基础",
      "prompt": "输出数组 [3, 5, 9, 2, 7] 中第二大的数。",
      "target": "7",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "排序后取倒数第二，或维护前两大。"
    },
    {
      "id": "cc68",
      "title": "第二大的数 · 68",
      "difficulty": "基础",
      "prompt": "输出数组 [4, 5, 9, 2, 7] 中第二大的数。",
      "target": "7",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "排序后取倒数第二，或维护前两大。"
    },
    {
      "id": "cc69",
      "title": "第二大的数 · 91",
      "difficulty": "基础",
      "prompt": "输出数组 [6, 5, 9, 2, 7] 中第二大的数。",
      "target": "7",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "排序后取倒数第二，或维护前两大。"
    },
    {
      "id": "cc70",
      "title": "第二大的数 · 114",
      "difficulty": "基础",
      "prompt": "输出数组 [8, 5, 9, 2, 7] 中第二大的数。",
      "target": "8",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "排序后取倒数第二，或维护前两大。"
    },
    {
      "id": "cc71",
      "title": "倍数计数 · 23",
      "difficulty": "基础",
      "prompt": "统计 1 到 20 中能被 2 整除的整数个数。",
      "target": "10",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "逐个判断整除。"
    },
    {
      "id": "cc72",
      "title": "倍数计数 · 46",
      "difficulty": "基础",
      "prompt": "统计 1 到 21 中能被 3 整除的整数个数。",
      "target": "7",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "逐个判断整除。"
    },
    {
      "id": "cc73",
      "title": "倍数计数 · 69",
      "difficulty": "基础",
      "prompt": "统计 1 到 22 中能被 4 整除的整数个数。",
      "target": "5",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "逐个判断整除。"
    },
    {
      "id": "cc74",
      "title": "倍数计数 · 92",
      "difficulty": "基础",
      "prompt": "统计 1 到 23 中能被 5 整除的整数个数。",
      "target": "4",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "逐个判断整除。"
    },
    {
      "id": "cc75",
      "title": "倍数计数 · 115",
      "difficulty": "基础",
      "prompt": "统计 1 到 24 中能被 6 整除的整数个数。",
      "target": "4",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "逐个判断整除。"
    },
    {
      "id": "cc76",
      "title": "1 到 N 求和 · 24",
      "difficulty": "基础",
      "prompt": "输出 1 到 12 所有整数的和。",
      "target": "78",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "循环 1..N 累加。"
    },
    {
      "id": "cc77",
      "title": "1 到 N 求和 · 47",
      "difficulty": "基础",
      "prompt": "输出 1 到 14 所有整数的和。",
      "target": "105",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "循环 1..N 累加。"
    },
    {
      "id": "cc78",
      "title": "1 到 N 求和 · 70",
      "difficulty": "基础",
      "prompt": "输出 1 到 16 所有整数的和。",
      "target": "136",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "循环 1..N 累加。"
    },
    {
      "id": "cc79",
      "title": "1 到 N 求和 · 93",
      "difficulty": "基础",
      "prompt": "输出 1 到 18 所有整数的和。",
      "target": "171",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "循环 1..N 累加。"
    },
    {
      "id": "cc80",
      "title": "1 到 N 求和 · 116",
      "difficulty": "基础",
      "prompt": "输出 1 到 20 所有整数的和。",
      "target": "210",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "循环 1..N 累加。"
    },
    {
      "id": "cc81",
      "title": "1 到 N 偶数 · 25",
      "difficulty": "基础",
      "prompt": "输出 1 到 12 中的偶数，用空格分隔。",
      "target": "2 4 6 8 10 12",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "步长 2 输出偶数。"
    },
    {
      "id": "cc82",
      "title": "1 到 N 偶数 · 48",
      "difficulty": "基础",
      "prompt": "输出 1 到 14 中的偶数，用空格分隔。",
      "target": "2 4 6 8 10 12 14",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "步长 2 输出偶数。"
    },
    {
      "id": "cc83",
      "title": "1 到 N 偶数 · 71",
      "difficulty": "基础",
      "prompt": "输出 1 到 16 中的偶数，用空格分隔。",
      "target": "2 4 6 8 10 12 14 16",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "步长 2 输出偶数。"
    },
    {
      "id": "cc84",
      "title": "1 到 N 偶数 · 94",
      "difficulty": "基础",
      "prompt": "输出 1 到 18 中的偶数，用空格分隔。",
      "target": "2 4 6 8 10 12 14 16 18",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "步长 2 输出偶数。"
    },
    {
      "id": "cc85",
      "title": "1 到 N 偶数 · 117",
      "difficulty": "基础",
      "prompt": "输出 1 到 20 中的偶数，用空格分隔。",
      "target": "2 4 6 8 10 12 14 16 18 20",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "步长 2 输出偶数。"
    },
    {
      "id": "cc86",
      "title": "数组排序 · 28",
      "difficulty": "基础",
      "prompt": "把数组 [6, 2, 8, 1, 9] 升序排序后输出，用空格分隔。",
      "target": "1 2 6 8 9",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "使用排序函数或自己排序。"
    },
    {
      "id": "cc87",
      "title": "数组排序 · 51",
      "difficulty": "基础",
      "prompt": "把数组 [7, 2, 8, 1, 9] 升序排序后输出，用空格分隔。",
      "target": "1 2 7 8 9",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "使用排序函数或自己排序。"
    },
    {
      "id": "cc88",
      "title": "数组排序 · 74",
      "difficulty": "基础",
      "prompt": "把数组 [8, 2, 8, 1, 9] 升序排序后输出，用空格分隔。",
      "target": "1 2 8 8 9",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "使用排序函数或自己排序。"
    },
    {
      "id": "cc89",
      "title": "数组排序 · 97",
      "difficulty": "基础",
      "prompt": "把数组 [9, 2, 8, 1, 9] 升序排序后输出，用空格分隔。",
      "target": "1 2 8 9 9",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "使用排序函数或自己排序。"
    },
    {
      "id": "cc90",
      "title": "数组排序 · 120",
      "difficulty": "基础",
      "prompt": "把数组 [10, 2, 8, 1, 9] 升序排序后输出，用空格分隔。",
      "target": "1 2 8 9 10",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "使用排序函数或自己排序。"
    },
    {
      "id": "cc91",
      "title": "最大值和最小值 · 29",
      "difficulty": "基础",
      "prompt": "输出数组 [4, 9, 2, 7] 的最大值和最小值，用空格分隔。",
      "target": "9 2",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "先求最大值，再求最小值。"
    },
    {
      "id": "cc92",
      "title": "最大值和最小值 · 52",
      "difficulty": "基础",
      "prompt": "输出数组 [5, 9, 2, 7] 的最大值和最小值，用空格分隔。",
      "target": "9 2",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "先求最大值，再求最小值。"
    },
    {
      "id": "cc93",
      "title": "最大值和最小值 · 75",
      "difficulty": "基础",
      "prompt": "输出数组 [6, 9, 2, 7] 的最大值和最小值，用空格分隔。",
      "target": "9 2",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "先求最大值，再求最小值。"
    },
    {
      "id": "cc94",
      "title": "最大值和最小值 · 98",
      "difficulty": "基础",
      "prompt": "输出数组 [7, 9, 2, 7] 的最大值和最小值，用空格分隔。",
      "target": "9 2",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "先求最大值，再求最小值。"
    },
    {
      "id": "cc95",
      "title": "最大值和最小值 · 121",
      "difficulty": "基础",
      "prompt": "输出数组 [8, 9, 2, 7] 的最大值和最小值，用空格分隔。",
      "target": "9 2",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "先求最大值，再求最小值。"
    },
    {
      "id": "cc96",
      "title": "N 以内质数 · 30",
      "difficulty": "进阶",
      "prompt": "输出 22 以内所有质数，用空格分隔。",
      "target": "2 3 5 7 11 13 17 19",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "试除到平方根。"
    },
    {
      "id": "cc97",
      "title": "N 以内质数 · 53",
      "difficulty": "进阶",
      "prompt": "输出 24 以内所有质数，用空格分隔。",
      "target": "2 3 5 7 11 13 17 19 23",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "试除到平方根。"
    },
    {
      "id": "cc98",
      "title": "N 以内质数 · 76",
      "difficulty": "进阶",
      "prompt": "输出 26 以内所有质数，用空格分隔。",
      "target": "2 3 5 7 11 13 17 19 23",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "试除到平方根。"
    },
    {
      "id": "cc99",
      "title": "N 以内质数 · 99",
      "difficulty": "进阶",
      "prompt": "输出 28 以内所有质数，用空格分隔。",
      "target": "2 3 5 7 11 13 17 19 23",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "试除到平方根。"
    },
    {
      "id": "cc100",
      "title": "N 以内质数 · 122",
      "difficulty": "进阶",
      "prompt": "输出 30 以内所有质数，用空格分隔。",
      "target": "2 3 5 7 11 13 17 19 23 29",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "试除到平方根。"
    },
    {
      "id": "cc101",
      "title": "各位数字之和 · 32",
      "difficulty": "基础",
      "prompt": "输出整数 12456 的各位数字之和。",
      "target": "18",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "循环取最后一位。"
    },
    {
      "id": "cc102",
      "title": "各位数字之和 · 55",
      "difficulty": "基础",
      "prompt": "输出整数 12567 的各位数字之和。",
      "target": "21",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "循环取最后一位。"
    },
    {
      "id": "cc103",
      "title": "各位数字之和 · 78",
      "difficulty": "基础",
      "prompt": "输出整数 12678 的各位数字之和。",
      "target": "24",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "循环取最后一位。"
    },
    {
      "id": "cc104",
      "title": "各位数字之和 · 101",
      "difficulty": "基础",
      "prompt": "输出整数 12789 的各位数字之和。",
      "target": "27",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "循环取最后一位。"
    },
    {
      "id": "cc105",
      "title": "各位数字之和 · 124",
      "difficulty": "基础",
      "prompt": "输出整数 12900 的各位数字之和。",
      "target": "12",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "循环取最后一位。"
    },
    {
      "id": "cc106",
      "title": "十进制转二进制 · 33",
      "difficulty": "基础",
      "prompt": "输出十进制数 12 的二进制表示。",
      "target": "1100",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "使用内置转换或循环取余。"
    },
    {
      "id": "cc107",
      "title": "十进制转二进制 · 56",
      "difficulty": "基础",
      "prompt": "输出十进制数 14 的二进制表示。",
      "target": "1110",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "使用内置转换或循环取余。"
    },
    {
      "id": "cc108",
      "title": "十进制转二进制 · 79",
      "difficulty": "基础",
      "prompt": "输出十进制数 16 的二进制表示。",
      "target": "10000",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "使用内置转换或循环取余。"
    },
    {
      "id": "cc109",
      "title": "十进制转二进制 · 102",
      "difficulty": "基础",
      "prompt": "输出十进制数 18 的二进制表示。",
      "target": "10010",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "使用内置转换或循环取余。"
    },
    {
      "id": "cc110",
      "title": "十进制转二进制 · 125",
      "difficulty": "基础",
      "prompt": "输出十进制数 20 的二进制表示。",
      "target": "10100",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "使用内置转换或循环取余。"
    },
    {
      "id": "cc111",
      "title": "回文判断 · 34",
      "difficulty": "基础",
      "prompt": "判断字符串 \"radar\" 是否为回文，输出 true 或 false。",
      "target": "true",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "比较反转后的字符串。"
    },
    {
      "id": "cc112",
      "title": "回文判断 · 57",
      "difficulty": "基础",
      "prompt": "判断字符串 \"arena\" 是否为回文，输出 true 或 false。",
      "target": "false",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "比较反转后的字符串。"
    },
    {
      "id": "cc113",
      "title": "回文判断 · 80",
      "difficulty": "基础",
      "prompt": "判断字符串 \"noon\" 是否为回文，输出 true 或 false。",
      "target": "true",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "比较反转后的字符串。"
    },
    {
      "id": "cc114",
      "title": "回文判断 · 103",
      "difficulty": "基础",
      "prompt": "判断字符串 \"hello\" 是否为回文，输出 true 或 false。",
      "target": "false",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "比较反转后的字符串。"
    },
    {
      "id": "cc115",
      "title": "回文判断 · 126",
      "difficulty": "基础",
      "prompt": "判断字符串 \"madam\" 是否为回文，输出 true 或 false。",
      "target": "true",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "比较反转后的字符串。"
    },
    {
      "id": "cc116",
      "title": "闰年判断 · 35",
      "difficulty": "基础",
      "prompt": "判断 2023 是否为闰年，输出 true 或 false。",
      "target": "false",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "能被 4 整除且不能被 100 整除，或能被 400 整除。"
    },
    {
      "id": "cc117",
      "title": "闰年判断 · 58",
      "difficulty": "基础",
      "prompt": "判断 1900 是否为闰年，输出 true 或 false。",
      "target": "false",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "能被 4 整除且不能被 100 整除，或能被 400 整除。"
    },
    {
      "id": "cc118",
      "title": "闰年判断 · 81",
      "difficulty": "基础",
      "prompt": "判断 2000 是否为闰年，输出 true 或 false。",
      "target": "true",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "能被 4 整除且不能被 100 整除，或能被 400 整除。"
    },
    {
      "id": "cc119",
      "title": "闰年判断 · 104",
      "difficulty": "基础",
      "prompt": "判断 2100 是否为闰年，输出 true 或 false。",
      "target": "false",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "能被 4 整除且不能被 100 整除，或能被 400 整除。"
    },
    {
      "id": "cc120",
      "title": "闰年判断 · 127",
      "difficulty": "基础",
      "prompt": "判断 2020 是否为闰年，输出 true 或 false。",
      "target": "true",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "能被 4 整除且不能被 100 整除，或能被 400 整除。"
    },
    {
      "id": "cc121",
      "title": "最大公约数 · 36",
      "difficulty": "进阶",
      "prompt": "输出 50 和 19 的最大公约数。",
      "target": "1",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "欧几里得算法。"
    },
    {
      "id": "cc122",
      "title": "最大公约数 · 59",
      "difficulty": "进阶",
      "prompt": "输出 52 和 20 的最大公约数。",
      "target": "4",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "欧几里得算法。"
    },
    {
      "id": "cc123",
      "title": "最大公约数 · 82",
      "difficulty": "进阶",
      "prompt": "输出 54 和 21 的最大公约数。",
      "target": "3",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "欧几里得算法。"
    },
    {
      "id": "cc124",
      "title": "最大公约数 · 105",
      "difficulty": "进阶",
      "prompt": "输出 56 和 22 的最大公约数。",
      "target": "2",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "欧几里得算法。"
    },
    {
      "id": "cc125",
      "title": "最大公约数 · 128",
      "difficulty": "进阶",
      "prompt": "输出 58 和 23 的最大公约数。",
      "target": "1",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "欧几里得算法。"
    },
    {
      "id": "cc126",
      "title": "倒计时 · 38",
      "difficulty": "基础",
      "prompt": "输出 6 到 1，用空格分隔。",
      "target": "6 5 4 3 2 1",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "从 N 递减到 1。"
    },
    {
      "id": "cc127",
      "title": "倒计时 · 61",
      "difficulty": "基础",
      "prompt": "输出 7 到 1，用空格分隔。",
      "target": "7 6 5 4 3 2 1",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "从 N 递减到 1。"
    },
    {
      "id": "cc128",
      "title": "倒计时 · 84",
      "difficulty": "基础",
      "prompt": "输出 8 到 1，用空格分隔。",
      "target": "8 7 6 5 4 3 2 1",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "从 N 递减到 1。"
    },
    {
      "id": "cc129",
      "title": "倒计时 · 107",
      "difficulty": "基础",
      "prompt": "输出 9 到 1，用空格分隔。",
      "target": "9 8 7 6 5 4 3 2 1",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "从 N 递减到 1。"
    },
    {
      "id": "cc130",
      "title": "倒计时 · 130",
      "difficulty": "基础",
      "prompt": "输出 10 到 1，用空格分隔。",
      "target": "10 9 8 7 6 5 4 3 2 1",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "从 N 递减到 1。"
    },
    {
      "id": "cc131",
      "title": "ASCII 码 · 39",
      "difficulty": "基础",
      "prompt": "输出字符 B、C、D 的 ASCII 码，用空格分隔。",
      "target": "66 67 68",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "字符转整数。"
    },
    {
      "id": "cc132",
      "title": "ASCII 码 · 62",
      "difficulty": "基础",
      "prompt": "输出字符 C、D、E 的 ASCII 码，用空格分隔。",
      "target": "67 68 69",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "字符转整数。"
    },
    {
      "id": "cc133",
      "title": "ASCII 码 · 85",
      "difficulty": "基础",
      "prompt": "输出字符 D、E、F 的 ASCII 码，用空格分隔。",
      "target": "68 69 70",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "字符转整数。"
    },
    {
      "id": "cc134",
      "title": "ASCII 码 · 108",
      "difficulty": "基础",
      "prompt": "输出字符 E、F、G 的 ASCII 码，用空格分隔。",
      "target": "69 70 71",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "字符转整数。"
    },
    {
      "id": "cc135",
      "title": "ASCII 码 · 131",
      "difficulty": "基础",
      "prompt": "输出字符 F、G、H 的 ASCII 码，用空格分隔。",
      "target": "70 71 72",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if",
        "cout"
      ],
      "hint": "字符转整数。"
    },
    {
      "title": "统计负数 · 1",
      "difficulty": "入门",
      "prompt": "统计数组 [-2, 5, -7, 0, 3] 中负数的个数，输出一个整数。",
      "target": "2",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "遍历数组，判断元素 < 0。",
      "id": "cc136"
    },
    {
      "title": "统计负数 · 2",
      "difficulty": "入门",
      "prompt": "统计数组 [4, -1, -3, 8, -6, 0] 中负数的个数，输出一个整数。",
      "target": "3",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "遍历数组，判断元素 < 0。",
      "id": "cc137"
    },
    {
      "title": "统计负数 · 3",
      "difficulty": "入门",
      "prompt": "统计数组 [-5, -4, -3, 2] 中负数的个数，输出一个整数。",
      "target": "3",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "遍历数组，判断元素 < 0。",
      "id": "cc138"
    },
    {
      "title": "统计负数 · 4",
      "difficulty": "入门",
      "prompt": "统计数组 [0, 1, 2, 3] 中负数的个数，输出一个整数。",
      "target": "0",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "遍历数组，判断元素 < 0。",
      "id": "cc139"
    },
    {
      "title": "统计负数 · 5",
      "difficulty": "入门",
      "prompt": "统计数组 [9, -2, 7, -8, -1, 4] 中负数的个数，输出一个整数。",
      "target": "3",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "遍历数组，判断元素 < 0。",
      "id": "cc140"
    },
    {
      "title": "偶数求和 · 1",
      "difficulty": "入门",
      "prompt": "计算数组 [1, 2, 3, 4, 5, 6] 中所有偶数的和，输出一个整数。",
      "target": "12",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "判断 n % 2 == 0 后累加。",
      "id": "cc141"
    },
    {
      "title": "偶数求和 · 2",
      "difficulty": "入门",
      "prompt": "计算数组 [2, 4, 7, 8, 10] 中所有偶数的和，输出一个整数。",
      "target": "24",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "判断 n % 2 == 0 后累加。",
      "id": "cc142"
    },
    {
      "title": "偶数求和 · 3",
      "difficulty": "入门",
      "prompt": "计算数组 [3, 5, 9] 中所有偶数的和，输出一个整数。",
      "target": "0",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "没有偶数时结果为 0。",
      "id": "cc143"
    },
    {
      "title": "偶数求和 · 4",
      "difficulty": "入门",
      "prompt": "计算数组 [11, 12, 13, 14, 15] 中所有偶数的和，输出一个整数。",
      "target": "26",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "判断 n % 2 == 0 后累加。",
      "id": "cc144"
    },
    {
      "title": "偶数求和 · 5",
      "difficulty": "入门",
      "prompt": "计算数组 [6, 8, 10, 12] 中所有偶数的和，输出一个整数。",
      "target": "36",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "判断 n % 2 == 0 后累加。",
      "id": "cc145"
    },
    {
      "title": "最大值下标 · 1",
      "difficulty": "基础",
      "prompt": "输出数组 [3, 9, 2, 7] 中最大值的下标（从 0 开始）。",
      "target": "1",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "记录最大值和下标。",
      "id": "cc146"
    },
    {
      "title": "最大值下标 · 2",
      "difficulty": "基础",
      "prompt": "输出数组 [5, 1, 8, 8, 4] 中最大值第一次出现的下标（从 0 开始）。",
      "target": "2",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "只在严格更大时更新。",
      "id": "cc147"
    },
    {
      "title": "最大值下标 · 3",
      "difficulty": "基础",
      "prompt": "输出数组 [-3, -1, -7] 中最大值的下标（从 0 开始）。",
      "target": "1",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "负数也可以比较。",
      "id": "cc148"
    },
    {
      "title": "最大值下标 · 4",
      "difficulty": "基础",
      "prompt": "输出数组 [10, 10, 3] 中最大值第一次出现的下标（从 0 开始）。",
      "target": "0",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "只在严格更大时更新。",
      "id": "cc149"
    },
    {
      "title": "最大值下标 · 5",
      "difficulty": "基础",
      "prompt": "输出数组 [2, 4, 6, 1, 9] 中最大值的下标（从 0 开始）。",
      "target": "4",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "记录最大值和下标。",
      "id": "cc150"
    },
    {
      "title": "最小值下标 · 1",
      "difficulty": "基础",
      "prompt": "输出数组 [8, 3, 5, 1] 中最小值的下标（从 0 开始）。",
      "target": "3",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "记录最小值和下标。",
      "id": "cc151"
    },
    {
      "title": "最小值下标 · 2",
      "difficulty": "基础",
      "prompt": "输出数组 [4, 4, 2, 9] 中最小值第一次出现的下标（从 0 开始）。",
      "target": "2",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "只在严格更小时更新。",
      "id": "cc152"
    },
    {
      "title": "最小值下标 · 3",
      "difficulty": "基础",
      "prompt": "输出数组 [7, 6, 5] 中最小值的下标（从 0 开始）。",
      "target": "2",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "记录最小值和下标。",
      "id": "cc153"
    },
    {
      "title": "最小值下标 · 4",
      "difficulty": "基础",
      "prompt": "输出数组 [-2, 5, -9, 1] 中最小值的下标（从 0 开始）。",
      "target": "2",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "负数也可以比较。",
      "id": "cc154"
    },
    {
      "title": "最小值下标 · 5",
      "difficulty": "基础",
      "prompt": "输出数组 [11, 8, 8, 3] 中最小值第一次出现的下标（从 0 开始）。",
      "target": "3",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "只在严格更小时更新。",
      "id": "cc155"
    },
    {
      "title": "统计空格 · 1",
      "difficulty": "入门",
      "prompt": "统计字符串 \"java arena\" 中空格的数量，输出一个整数。",
      "target": "1",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "遍历字符，判断是否为空格。",
      "id": "cc156"
    },
    {
      "title": "统计空格 · 2",
      "difficulty": "入门",
      "prompt": "统计字符串 \"a b c d\" 中空格的数量，输出一个整数。",
      "target": "3",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "遍历字符，判断是否为空格。",
      "id": "cc157"
    },
    {
      "title": "统计空格 · 3",
      "difficulty": "入门",
      "prompt": "统计字符串 \"hello\" 中空格的数量，输出一个整数。",
      "target": "0",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "没有空格时结果为 0。",
      "id": "cc158"
    },
    {
      "title": "统计空格 · 4",
      "difficulty": "入门",
      "prompt": "统计字符串 \"  two  spaces  \" 中空格的数量，输出一个整数。",
      "target": "6",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "注意首尾和连续空格。",
      "id": "cc159"
    },
    {
      "title": "统计空格 · 5",
      "difficulty": "入门",
      "prompt": "统计字符串 \"one two three\" 中空格的数量，输出一个整数。",
      "target": "2",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "遍历字符，判断是否为空格。",
      "id": "cc160"
    },
    {
      "title": "小写字母计数 · 1",
      "difficulty": "基础",
      "prompt": "统计字符串 \"Hello World\" 中小写字母的数量，输出一个整数。",
      "target": "8",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "判断字符是否在 a..z。",
      "id": "cc161"
    },
    {
      "title": "小写字母计数 · 2",
      "difficulty": "基础",
      "prompt": "统计字符串 \"JAVA\" 中小写字母的数量，输出一个整数。",
      "target": "0",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "没有小写字母时结果为 0。",
      "id": "cc162"
    },
    {
      "title": "小写字母计数 · 3",
      "difficulty": "基础",
      "prompt": "统计字符串 \"abcDEF\" 中小写字母的数量，输出一个整数。",
      "target": "3",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "判断字符是否在 a..z。",
      "id": "cc163"
    },
    {
      "title": "小写字母计数 · 4",
      "difficulty": "基础",
      "prompt": "统计字符串 \"Python3\" 中小写字母的数量，输出一个整数。",
      "target": "5",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "数字不是小写字母。",
      "id": "cc164"
    },
    {
      "title": "小写字母计数 · 5",
      "difficulty": "基础",
      "prompt": "统计字符串 \"MiXeD\" 中小写字母的数量，输出一个整数。",
      "target": "2",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "判断字符是否在 a..z。",
      "id": "cc165"
    },
    {
      "title": "反转数组 · 1",
      "difficulty": "基础",
      "prompt": "把数组 [1, 2, 3, 4, 5] 反转后输出，数字之间用空格分隔。",
      "target": "5 4 3 2 1",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "array"
      ],
      "hint": "从末尾遍历或交换两端。",
      "id": "cc166"
    },
    {
      "title": "反转数组 · 2",
      "difficulty": "基础",
      "prompt": "把数组 [10, 20, 30] 反转后输出，数字之间用空格分隔。",
      "target": "30 20 10",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "array"
      ],
      "hint": "从末尾遍历或交换两端。",
      "id": "cc167"
    },
    {
      "title": "反转数组 · 3",
      "difficulty": "基础",
      "prompt": "把数组 [7] 反转后输出。",
      "target": "7",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "array"
      ],
      "hint": "单元素反转后不变。",
      "id": "cc168"
    },
    {
      "title": "反转数组 · 4",
      "difficulty": "基础",
      "prompt": "把数组 [2, 4, 6, 8] 反转后输出，数字之间用空格分隔。",
      "target": "8 6 4 2",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "array"
      ],
      "hint": "从末尾遍历或交换两端。",
      "id": "cc169"
    },
    {
      "title": "反转数组 · 5",
      "difficulty": "基础",
      "prompt": "把数组 [9, 1, 8, 2] 反转后输出，数字之间用空格分隔。",
      "target": "2 8 1 9",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "array"
      ],
      "hint": "从末尾遍历或交换两端。",
      "id": "cc170"
    },
    {
      "title": "数组左移一位 · 1",
      "difficulty": "基础",
      "prompt": "把数组 [1, 2, 3, 4, 5] 左移一位后输出，数字之间用空格分隔。",
      "target": "2 3 4 5 1",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "array",
        "for"
      ],
      "hint": "保存首元素，依次前移。",
      "id": "cc171"
    },
    {
      "title": "数组左移一位 · 2",
      "difficulty": "基础",
      "prompt": "把数组 [10, 20, 30, 40] 左移一位后输出，数字之间用空格分隔。",
      "target": "20 30 40 10",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "array",
        "for"
      ],
      "hint": "保存首元素，依次前移。",
      "id": "cc172"
    },
    {
      "title": "数组左移一位 · 3",
      "difficulty": "基础",
      "prompt": "把数组 [7, 8, 9] 左移一位后输出，数字之间用空格分隔。",
      "target": "8 9 7",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "array",
        "for"
      ],
      "hint": "保存首元素，依次前移。",
      "id": "cc173"
    },
    {
      "title": "数组左移一位 · 4",
      "difficulty": "基础",
      "prompt": "把数组 [5, 5, 1] 左移一位后输出，数字之间用空格分隔。",
      "target": "5 1 5",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "array",
        "for"
      ],
      "hint": "保存首元素，依次前移。",
      "id": "cc174"
    },
    {
      "title": "数组左移一位 · 5",
      "difficulty": "基础",
      "prompt": "把数组 [2, 4, 6, 8, 10] 左移一位后输出，数字之间用空格分隔。",
      "target": "4 6 8 10 2",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "array",
        "for"
      ],
      "hint": "保存首元素，依次前移。",
      "id": "cc175"
    },
    {
      "title": "数组右移一位 · 1",
      "difficulty": "基础",
      "prompt": "把数组 [1, 2, 3, 4, 5] 右移一位后输出，数字之间用空格分隔。",
      "target": "5 1 2 3 4",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "array",
        "for"
      ],
      "hint": "保存末元素，依次后移。",
      "id": "cc176"
    },
    {
      "title": "数组右移一位 · 2",
      "difficulty": "基础",
      "prompt": "把数组 [10, 20, 30, 40] 右移一位后输出，数字之间用空格分隔。",
      "target": "40 10 20 30",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "array",
        "for"
      ],
      "hint": "保存末元素，依次后移。",
      "id": "cc177"
    },
    {
      "title": "数组右移一位 · 3",
      "difficulty": "基础",
      "prompt": "把数组 [7, 8, 9] 右移一位后输出，数字之间用空格分隔。",
      "target": "9 7 8",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "array",
        "for"
      ],
      "hint": "保存末元素，依次后移。",
      "id": "cc178"
    },
    {
      "title": "数组右移一位 · 4",
      "difficulty": "基础",
      "prompt": "把数组 [5, 5, 1] 右移一位后输出，数字之间用空格分隔。",
      "target": "1 5 5",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "array",
        "for"
      ],
      "hint": "保存末元素，依次后移。",
      "id": "cc179"
    },
    {
      "title": "数组右移一位 · 5",
      "difficulty": "基础",
      "prompt": "把数组 [2, 4, 6, 8, 10] 右移一位后输出，数字之间用空格分隔。",
      "target": "10 2 4 6 8",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "array",
        "for"
      ],
      "hint": "保存末元素，依次后移。",
      "id": "cc180"
    },
    {
      "title": "数组交集 · 1",
      "difficulty": "基础",
      "prompt": "输出数组 [1, 2, 3, 4] 和 [3, 4, 5] 的交集（去重、升序），数字之间用空格分隔。",
      "target": "3 4",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "array",
        "set"
      ],
      "hint": "取共同元素后去重排序。",
      "id": "cc181"
    },
    {
      "title": "数组交集 · 2",
      "difficulty": "基础",
      "prompt": "输出数组 [9, 1, 8] 和 [1, 9, 2] 的交集（去重、升序），数字之间用空格分隔。",
      "target": "1 9",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "array",
        "set"
      ],
      "hint": "取共同元素后去重排序。",
      "id": "cc182"
    },
    {
      "title": "数组交集 · 3",
      "difficulty": "基础",
      "prompt": "输出数组 [2, 4, 6] 和 [4, 6, 8] 的交集（去重、升序），数字之间用空格分隔。",
      "target": "4 6",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "array",
        "set"
      ],
      "hint": "取共同元素后去重排序。",
      "id": "cc183"
    },
    {
      "title": "数组交集 · 4",
      "difficulty": "基础",
      "prompt": "输出数组 [1, 1, 2] 和 [1, 2, 2] 的交集（去重、升序），数字之间用空格分隔。",
      "target": "1 2",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "array",
        "set"
      ],
      "hint": "取共同元素后去重排序。",
      "id": "cc184"
    },
    {
      "title": "数组交集 · 5",
      "difficulty": "基础",
      "prompt": "输出数组 [5, 7, 9] 和 [7, 9, 11] 的交集（去重、升序），数字之间用空格分隔。",
      "target": "7 9",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "array",
        "set"
      ],
      "hint": "取共同元素后去重排序。",
      "id": "cc185"
    },
    {
      "title": "数组并集 · 1",
      "difficulty": "基础",
      "prompt": "输出数组 [1, 2, 3] 和 [3, 4, 5] 的并集（去重、升序），数字之间用空格分隔。",
      "target": "1 2 3 4 5",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "array",
        "set"
      ],
      "hint": "合并后去重排序。",
      "id": "cc186"
    },
    {
      "title": "数组并集 · 2",
      "difficulty": "基础",
      "prompt": "输出数组 [9, 1] 和 [1, 8, 9] 的并集（去重、升序），数字之间用空格分隔。",
      "target": "1 8 9",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "array",
        "set"
      ],
      "hint": "合并后去重排序。",
      "id": "cc187"
    },
    {
      "title": "数组并集 · 3",
      "difficulty": "基础",
      "prompt": "输出数组 [2, 4] 和 [6, 8] 的并集（去重、升序），数字之间用空格分隔。",
      "target": "2 4 6 8",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "array",
        "set"
      ],
      "hint": "合并后去重排序。",
      "id": "cc188"
    },
    {
      "title": "数组并集 · 4",
      "difficulty": "基础",
      "prompt": "输出数组 [1, 1] 和 [1, 2] 的并集（去重、升序），数字之间用空格分隔。",
      "target": "1 2",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "array",
        "set"
      ],
      "hint": "合并后去重排序。",
      "id": "cc189"
    },
    {
      "title": "数组并集 · 5",
      "difficulty": "基础",
      "prompt": "输出数组 [5, 3] 和 [3, 7] 的并集（去重、升序），数字之间用空格分隔。",
      "target": "3 5 7",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "array",
        "set"
      ],
      "hint": "合并后去重排序。",
      "id": "cc190"
    },
    {
      "title": "中位数 · 1",
      "difficulty": "基础",
      "prompt": "输出数组 [1, 3, 5, 7, 9] 的中位数（整数）。",
      "target": "5",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "array",
        "sort"
      ],
      "hint": "排序后取中间元素。",
      "id": "cc191"
    },
    {
      "title": "中位数 · 2",
      "difficulty": "基础",
      "prompt": "输出数组 [2, 4, 6, 8, 10] 的中位数（整数）。",
      "target": "6",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "array",
        "sort"
      ],
      "hint": "排序后取中间元素。",
      "id": "cc192"
    },
    {
      "title": "中位数 · 3",
      "difficulty": "基础",
      "prompt": "输出数组 [9, 1, 5] 的中位数（整数）。",
      "target": "5",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "array",
        "sort"
      ],
      "hint": "排序后取中间元素。",
      "id": "cc193"
    },
    {
      "title": "中位数 · 4",
      "difficulty": "基础",
      "prompt": "输出数组 [7, 3, 1, 5, 9] 的中位数（整数）。",
      "target": "5",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "array",
        "sort"
      ],
      "hint": "排序后取中间元素。",
      "id": "cc194"
    },
    {
      "title": "中位数 · 5",
      "difficulty": "基础",
      "prompt": "输出数组 [4, 4, 4] 的中位数（整数）。",
      "target": "4",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "array",
        "sort"
      ],
      "hint": "排序后取中间元素。",
      "id": "cc195"
    },
    {
      "title": "区间求和 · 1",
      "difficulty": "基础",
      "prompt": "数组 [1, 2, 3, 4, 5]，求下标 1 到 3（含）的元素和。",
      "target": "9",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "array"
      ],
      "hint": "区间为 2+3+4。",
      "id": "cc196"
    },
    {
      "title": "区间求和 · 2",
      "difficulty": "基础",
      "prompt": "数组 [10, 20, 30, 40, 50]，求下标 0 到 2（含）的元素和。",
      "target": "60",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "array"
      ],
      "hint": "区间为 10+20+30。",
      "id": "cc197"
    },
    {
      "title": "区间求和 · 3",
      "difficulty": "基础",
      "prompt": "数组 [2, 4, 6, 8]，求下标 2 到 3（含）的元素和。",
      "target": "14",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "array"
      ],
      "hint": "区间为 6+8。",
      "id": "cc198"
    },
    {
      "title": "区间求和 · 4",
      "difficulty": "基础",
      "prompt": "数组 [5, 1, 9, 3]，求下标 0 到 3（含）的元素和。",
      "target": "18",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "array"
      ],
      "hint": "区间为全部元素。",
      "id": "cc199"
    },
    {
      "title": "区间求和 · 5",
      "difficulty": "基础",
      "prompt": "数组 [7, 7, 7, 7]，求下标 1 到 2（含）的元素和。",
      "target": "14",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "array"
      ],
      "hint": "区间为 7+7。",
      "id": "cc200"
    },
    {
      "title": "乘法表一行 · 1",
      "difficulty": "入门",
      "prompt": "输出 3 的乘法表前 5 行，每行格式为 \"3 * i = 结果\"，i 从 1 到 5。",
      "target": "3 * 1 = 3\n3 * 2 = 6\n3 * 3 = 9\n3 * 4 = 12\n3 * 5 = 15",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "format"
      ],
      "hint": "循环 i=1..5，按格式输出。",
      "id": "cc201"
    },
    {
      "title": "乘法表一行 · 2",
      "difficulty": "入门",
      "prompt": "输出 4 的乘法表前 4 行，每行格式为 \"4 * i = 结果\"，i 从 1 到 4。",
      "target": "4 * 1 = 4\n4 * 2 = 8\n4 * 3 = 12\n4 * 4 = 16",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "format"
      ],
      "hint": "循环 i=1..4，按格式输出。",
      "id": "cc202"
    },
    {
      "title": "乘法表一行 · 3",
      "difficulty": "入门",
      "prompt": "输出 5 的乘法表前 3 行，每行格式为 \"5 * i = 结果\"，i 从 1 到 3。",
      "target": "5 * 1 = 5\n5 * 2 = 10\n5 * 3 = 15",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "format"
      ],
      "hint": "循环 i=1..3，按格式输出。",
      "id": "cc203"
    },
    {
      "title": "乘法表一行 · 4",
      "difficulty": "入门",
      "prompt": "输出 6 的乘法表前 5 行，每行格式为 \"6 * i = 结果\"，i 从 1 到 5。",
      "target": "6 * 1 = 6\n6 * 2 = 12\n6 * 3 = 18\n6 * 4 = 24\n6 * 5 = 30",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "format"
      ],
      "hint": "循环 i=1..5，按格式输出。",
      "id": "cc204"
    },
    {
      "title": "乘法表一行 · 5",
      "difficulty": "入门",
      "prompt": "输出 7 的乘法表前 2 行，每行格式为 \"7 * i = 结果\"，i 从 1 到 2。",
      "target": "7 * 1 = 7\n7 * 2 = 14",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "format"
      ],
      "hint": "循环 i=1..2，按格式输出。",
      "id": "cc205"
    },
    {
      "title": "完全平方数 · 1",
      "difficulty": "基础",
      "prompt": "判断 49 是否为完全平方数，输出 true 或 false。",
      "target": "true",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "if",
        "math"
      ],
      "hint": "检查是否存在整数平方等于 n。；C++ 用 cout << boolalpha 输出 true/false。",
      "id": "cc206"
    },
    {
      "title": "完全平方数 · 2",
      "difficulty": "基础",
      "prompt": "判断 50 是否为完全平方数，输出 true 或 false。",
      "target": "false",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "if",
        "math"
      ],
      "hint": "检查是否存在整数平方等于 n。；C++ 用 cout << boolalpha 输出 true/false。",
      "id": "cc207"
    },
    {
      "title": "完全平方数 · 3",
      "difficulty": "基础",
      "prompt": "判断 81 是否为完全平方数，输出 true 或 false。",
      "target": "true",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "if",
        "math"
      ],
      "hint": "检查是否存在整数平方等于 n。；C++ 用 cout << boolalpha 输出 true/false。",
      "id": "cc208"
    },
    {
      "title": "完全平方数 · 4",
      "difficulty": "基础",
      "prompt": "判断 10 是否为完全平方数，输出 true 或 false。",
      "target": "false",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "if",
        "math"
      ],
      "hint": "检查是否存在整数平方等于 n。；C++ 用 cout << boolalpha 输出 true/false。",
      "id": "cc209"
    },
    {
      "title": "完全平方数 · 5",
      "difficulty": "基础",
      "prompt": "判断 144 是否为完全平方数，输出 true 或 false。",
      "target": "true",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "if",
        "math"
      ],
      "hint": "检查是否存在整数平方等于 n。；C++ 用 cout << boolalpha 输出 true/false。",
      "id": "cc210"
    },
    {
      "title": "数字乘积 · 1",
      "difficulty": "基础",
      "prompt": "输出整数 1234 的各位数字乘积。",
      "target": "24",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "while",
        "digit"
      ],
      "hint": "1*2*3*4=24。",
      "id": "cc211"
    },
    {
      "title": "数字乘积 · 2",
      "difficulty": "基础",
      "prompt": "输出整数 505 的各位数字乘积。",
      "target": "0",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "while",
        "digit"
      ],
      "hint": "含 0 时乘积为 0。",
      "id": "cc212"
    },
    {
      "title": "数字乘积 · 3",
      "difficulty": "基础",
      "prompt": "输出整数 72 的各位数字乘积。",
      "target": "14",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "while",
        "digit"
      ],
      "hint": "7*2=14。",
      "id": "cc213"
    },
    {
      "title": "数字乘积 · 4",
      "difficulty": "基础",
      "prompt": "输出整数 999 的各位数字乘积。",
      "target": "729",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "while",
        "digit"
      ],
      "hint": "9*9*9=729。",
      "id": "cc214"
    },
    {
      "title": "数字乘积 · 5",
      "difficulty": "基础",
      "prompt": "输出整数 306 的各位数字乘积。",
      "target": "0",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "while",
        "digit"
      ],
      "hint": "含 0 时乘积为 0。",
      "id": "cc215"
    },
    {
      "title": "最长单词 · 1",
      "difficulty": "基础",
      "prompt": "输出字符串 \"java code arena\" 中最长的单词。",
      "target": "arena",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "split",
        "string"
      ],
      "hint": "按空格分割，比较长度。",
      "id": "cc216"
    },
    {
      "title": "最长单词 · 2",
      "difficulty": "基础",
      "prompt": "输出字符串 \"hello world\" 中最长的单词。",
      "target": "hello",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "split",
        "string"
      ],
      "hint": "按空格分割，比较长度。",
      "id": "cc217"
    },
    {
      "title": "最长单词 · 3",
      "difficulty": "基础",
      "prompt": "输出字符串 \"a bb ccc\" 中最长的单词。",
      "target": "ccc",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "split",
        "string"
      ],
      "hint": "按空格分割，比较长度。",
      "id": "cc218"
    },
    {
      "title": "最长单词 · 4",
      "difficulty": "基础",
      "prompt": "输出字符串 \"one two three\" 中最长的单词。",
      "target": "three",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "split",
        "string"
      ],
      "hint": "按空格分割，比较长度。",
      "id": "cc219"
    },
    {
      "title": "最长单词 · 5",
      "difficulty": "基础",
      "prompt": "输出字符串 \"same size\" 中最长的单词（长度相同取第一个）。",
      "target": "same",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "split",
        "string"
      ],
      "hint": "按空格分割，比较长度。",
      "id": "cc220"
    },
    {
      "title": "首字母大写 · 1",
      "difficulty": "基础",
      "prompt": "把字符串 \"hello world\" 中每个单词首字母大写后输出。",
      "target": "Hello World",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "split",
        "string"
      ],
      "hint": "按空格分割，处理首字符。",
      "id": "cc221"
    },
    {
      "title": "首字母大写 · 2",
      "difficulty": "基础",
      "prompt": "把字符串 \"java arena\" 中每个单词首字母大写后输出。",
      "target": "Java Arena",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "split",
        "string"
      ],
      "hint": "按空格分割，处理首字符。",
      "id": "cc222"
    },
    {
      "title": "首字母大写 · 3",
      "difficulty": "基础",
      "prompt": "把字符串 \"one two three\" 中每个单词首字母大写后输出。",
      "target": "One Two Three",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "split",
        "string"
      ],
      "hint": "按空格分割，处理首字符。",
      "id": "cc223"
    },
    {
      "title": "首字母大写 · 4",
      "difficulty": "基础",
      "prompt": "把字符串 \"a b c\" 中每个单词首字母大写后输出。",
      "target": "A B C",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "split",
        "string"
      ],
      "hint": "按空格分割，处理首字符。",
      "id": "cc224"
    },
    {
      "title": "首字母大写 · 5",
      "difficulty": "基础",
      "prompt": "把字符串 \"already Title\" 中每个单词首字母大写后输出。",
      "target": "Already Title",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "split",
        "string"
      ],
      "hint": "按空格分割，处理首字符。",
      "id": "cc225"
    },
    {
      "title": "第二小的数 · 1",
      "difficulty": "基础",
      "prompt": "输出数组 [3, 1, 4, 1, 5] 中第二小的数（去重后）。",
      "target": "3",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "array",
        "sort"
      ],
      "hint": "先去重排序，再取第二个。",
      "id": "cc226"
    },
    {
      "title": "第二小的数 · 2",
      "difficulty": "基础",
      "prompt": "输出数组 [9, 2, 7, 2] 中第二小的数（去重后）。",
      "target": "7",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "array",
        "sort"
      ],
      "hint": "先去重排序，再取第二个。",
      "id": "cc227"
    },
    {
      "title": "第二小的数 · 3",
      "difficulty": "基础",
      "prompt": "输出数组 [5, 4, 3, 2] 中第二小的数（去重后）。",
      "target": "3",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "array",
        "sort"
      ],
      "hint": "先去重排序，再取第二个。",
      "id": "cc228"
    },
    {
      "title": "第二小的数 · 4",
      "difficulty": "基础",
      "prompt": "输出数组 [1, 2, 3, 4] 中第二小的数（去重后）。",
      "target": "2",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "array",
        "sort"
      ],
      "hint": "先去重排序，再取第二个。",
      "id": "cc229"
    },
    {
      "title": "第二小的数 · 5",
      "difficulty": "基础",
      "prompt": "输出数组 [8, 8, 2, 9] 中第二小的数（去重后）。",
      "target": "8",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "array",
        "sort"
      ],
      "hint": "先去重排序，再取第二个。",
      "id": "cc230"
    },
    {
      "title": "数组是否升序 · 1",
      "difficulty": "基础",
      "prompt": "判断数组 [1, 2, 3, 4] 是否严格升序，输出 true 或 false。",
      "target": "true",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "array"
      ],
      "hint": "相邻元素逐个比较。；C++ 用 cout << boolalpha 输出 true/false。",
      "id": "cc231"
    },
    {
      "title": "数组是否升序 · 2",
      "difficulty": "基础",
      "prompt": "判断数组 [1, 3, 2, 4] 是否严格升序，输出 true 或 false。",
      "target": "false",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "array"
      ],
      "hint": "相邻元素逐个比较。；C++ 用 cout << boolalpha 输出 true/false。",
      "id": "cc232"
    },
    {
      "title": "数组是否升序 · 3",
      "difficulty": "基础",
      "prompt": "判断数组 [5, 5, 6] 是否严格升序，输出 true 或 false。",
      "target": "false",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "array"
      ],
      "hint": "严格升序不允许相等。；C++ 用 cout << boolalpha 输出 true/false。",
      "id": "cc233"
    },
    {
      "title": "数组是否升序 · 4",
      "difficulty": "基础",
      "prompt": "判断数组 [9, 10, 11] 是否严格升序，输出 true 或 false。",
      "target": "true",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "array"
      ],
      "hint": "相邻元素逐个比较。；C++ 用 cout << boolalpha 输出 true/false。",
      "id": "cc234"
    },
    {
      "title": "数组是否升序 · 5",
      "difficulty": "基础",
      "prompt": "判断数组 [2, 1] 是否严格升序，输出 true 或 false。",
      "target": "false",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "array"
      ],
      "hint": "相邻元素逐个比较。；C++ 用 cout << boolalpha 输出 true/false。",
      "id": "cc235"
    },
    {
      "title": "数组元素平方 · 1",
      "difficulty": "基础",
      "prompt": "把数组 [1, 2, 3, 4] 的每个元素平方后输出，数字之间用空格分隔。",
      "target": "1 4 9 16",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "array"
      ],
      "hint": "遍历元素并输出 n*n。",
      "id": "cc236"
    },
    {
      "title": "数组元素平方 · 2",
      "difficulty": "基础",
      "prompt": "把数组 [2, 3, 4] 的每个元素平方后输出，数字之间用空格分隔。",
      "target": "4 9 16",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "array"
      ],
      "hint": "遍历元素并输出 n*n。",
      "id": "cc237"
    },
    {
      "title": "数组元素平方 · 3",
      "difficulty": "基础",
      "prompt": "把数组 [5] 的每个元素平方后输出。",
      "target": "25",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "array"
      ],
      "hint": "遍历元素并输出 n*n。",
      "id": "cc238"
    },
    {
      "title": "数组元素平方 · 4",
      "difficulty": "基础",
      "prompt": "把数组 [0, 1, 2] 的每个元素平方后输出，数字之间用空格分隔。",
      "target": "0 1 4",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "array"
      ],
      "hint": "遍历元素并输出 n*n。",
      "id": "cc239"
    },
    {
      "title": "数组元素平方 · 5",
      "difficulty": "基础",
      "prompt": "把数组 [3, 6, 9] 的每个元素平方后输出，数字之间用空格分隔。",
      "target": "9 36 81",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "array"
      ],
      "hint": "遍历元素并输出 n*n。",
      "id": "cc240"
    },
    {
      "title": "奇偶分组 · 1",
      "difficulty": "基础",
      "prompt": "把数组 [1, 2, 3, 4, 5, 6] 中的偶数和奇数分别输出，格式为 \"偶数: ...  奇数: ...\"。",
      "target": "偶数: 2 4 6  奇数: 1 3 5",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "array"
      ],
      "hint": "先收集偶数，再收集奇数。",
      "id": "cc241"
    },
    {
      "title": "奇偶分组 · 2",
      "difficulty": "基础",
      "prompt": "把数组 [2, 4, 6] 中的偶数和奇数分别输出，格式为 \"偶数: ...  奇数: ...\"。",
      "target": "偶数: 2 4 6  奇数:",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "array"
      ],
      "hint": "没有奇数时冒号后为空。",
      "id": "cc242"
    },
    {
      "title": "奇偶分组 · 3",
      "difficulty": "基础",
      "prompt": "把数组 [1, 3, 5] 中的偶数和奇数分别输出，格式为 \"偶数: ...  奇数: ...\"。",
      "target": "偶数:  奇数: 1 3 5",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "array"
      ],
      "hint": "没有偶数时冒号后为空。",
      "id": "cc243"
    },
    {
      "title": "奇偶分组 · 4",
      "difficulty": "基础",
      "prompt": "把数组 [7, 8, 10, 11] 中的偶数和奇数分别输出，格式为 \"偶数: ...  奇数: ...\"。",
      "target": "偶数: 8 10  奇数: 7 11",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "array"
      ],
      "hint": "先收集偶数，再收集奇数。",
      "id": "cc244"
    },
    {
      "title": "奇偶分组 · 5",
      "difficulty": "基础",
      "prompt": "把数组 [0, 1, 2, 3] 中的偶数和奇数分别输出，格式为 \"偶数: ...  奇数: ...\"。",
      "target": "偶数: 0 2  奇数: 1 3",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "for",
        "array"
      ],
      "hint": "0 按偶数处理。",
      "id": "cc245"
    },
    {
      "title": "统计唯一元素 · 1",
      "difficulty": "基础",
      "prompt": "统计数组 [1, 2, 2, 3, 3, 3] 中不同元素的个数，输出一个整数。",
      "target": "3",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "set",
        "array"
      ],
      "hint": "使用集合去重后计数。",
      "id": "cc246"
    },
    {
      "title": "统计唯一元素 · 2",
      "difficulty": "基础",
      "prompt": "统计数组 [1, 1, 1] 中不同元素的个数，输出一个整数。",
      "target": "1",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "set",
        "array"
      ],
      "hint": "使用集合去重后计数。",
      "id": "cc247"
    },
    {
      "title": "统计唯一元素 · 3",
      "difficulty": "基础",
      "prompt": "统计数组 [5, 4, 3, 2, 1] 中不同元素的个数，输出一个整数。",
      "target": "5",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "set",
        "array"
      ],
      "hint": "使用集合去重后计数。",
      "id": "cc248"
    },
    {
      "title": "统计唯一元素 · 4",
      "difficulty": "基础",
      "prompt": "统计数组 [2, 2, 4, 4, 6] 中不同元素的个数，输出一个整数。",
      "target": "3",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "set",
        "array"
      ],
      "hint": "使用集合去重后计数。",
      "id": "cc249"
    },
    {
      "title": "统计唯一元素 · 5",
      "difficulty": "基础",
      "prompt": "统计数组 [0, 0, 1, 1, 2] 中不同元素的个数，输出一个整数。",
      "target": "3",
      "starter": "#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}",
      "keywords": [
        "set",
        "array"
      ],
      "hint": "使用集合去重后计数。",
      "id": "cc250"
    },
    {
      "title": "修复数组越界 · 1",
      "difficulty": "基础",
      "prompt": "修复下面的 C++ 代码：数组为 [1, 2, 3, 4]，计算所有元素之和。 循环边界多走了一格，导致访问越界或结果错误。修复后输出数组元素之和。",
      "target": "10",
      "starter": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    vector<int> nums = {1, 2, 3, 4};\n    int sum = 0;\n    for (int i = 0; i <= (int)nums.size(); i++) {\n        sum += nums.at(i);\n    }\n    cout << sum << endl;\n    return 0;\n}",
      "keywords": [
        "for",
        "length"
      ],
      "hint": "循环条件应停在数组长度之前，不要把长度下标也访问了。",
      "id": "cc251",
      "required": [
        "i < (int)nums.size()",
        "i < nums.size()"
      ]
    },
    {
      "title": "修复数组越界 · 2",
      "difficulty": "基础",
      "prompt": "修复下面的 C++ 代码：数组为 [5, 10, 15]，计算所有元素之和。 循环边界多走了一格，导致访问越界或结果错误。修复后输出数组元素之和。",
      "target": "30",
      "starter": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    vector<int> nums = {5, 10, 15};\n    int sum = 0;\n    for (int i = 0; i <= (int)nums.size(); i++) {\n        sum += nums.at(i);\n    }\n    cout << sum << endl;\n    return 0;\n}",
      "keywords": [
        "for",
        "length"
      ],
      "hint": "循环条件应停在数组长度之前，不要把长度下标也访问了。",
      "id": "cc252",
      "required": [
        "i < (int)nums.size()",
        "i < nums.size()"
      ]
    },
    {
      "title": "修复数组越界 · 3",
      "difficulty": "基础",
      "prompt": "修复下面的 C++ 代码：数组为 [2, 4]，计算所有元素之和。 循环边界多走了一格，导致访问越界或结果错误。修复后输出数组元素之和。",
      "target": "6",
      "starter": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    vector<int> nums = {2, 4};\n    int sum = 0;\n    for (int i = 0; i <= (int)nums.size(); i++) {\n        sum += nums.at(i);\n    }\n    cout << sum << endl;\n    return 0;\n}",
      "keywords": [
        "for",
        "length"
      ],
      "hint": "循环条件应停在数组长度之前，不要把长度下标也访问了。",
      "id": "cc253",
      "required": [
        "i < (int)nums.size()",
        "i < nums.size()"
      ]
    },
    {
      "title": "修复数组越界 · 4",
      "difficulty": "基础",
      "prompt": "修复下面的 C++ 代码：数组为 [7]，计算所有元素之和。 循环边界多走了一格，导致访问越界或结果错误。修复后输出数组元素之和。",
      "target": "7",
      "starter": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    vector<int> nums = {7};\n    int sum = 0;\n    for (int i = 0; i <= (int)nums.size(); i++) {\n        sum += nums.at(i);\n    }\n    cout << sum << endl;\n    return 0;\n}",
      "keywords": [
        "for",
        "length"
      ],
      "hint": "循环条件应停在数组长度之前，不要把长度下标也访问了。",
      "id": "cc254",
      "required": [
        "i < (int)nums.size()",
        "i < nums.size()"
      ]
    },
    {
      "title": "修复数组越界 · 5",
      "difficulty": "基础",
      "prompt": "修复下面的 C++ 代码：数组为 []，计算所有元素之和。 循环边界多走了一格，导致访问越界或结果错误。修复后输出数组元素之和。",
      "target": "0",
      "starter": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    vector<int> nums = {};\n    int sum = 0;\n    for (int i = 0; i <= (int)nums.size(); i++) {\n        sum += nums.at(i);\n    }\n    cout << sum << endl;\n    return 0;\n}",
      "keywords": [
        "for",
        "length"
      ],
      "hint": "循环条件应停在数组长度之前，不要把长度下标也访问了。",
      "id": "cc255",
      "required": [
        "i < (int)nums.size()",
        "i < nums.size()"
      ]
    },
    {
      "title": "修复整数除法 · 1",
      "difficulty": "基础",
      "prompt": "修复下面的 C++ 代码：输入 a=3、b=2，输出 (a+b)/2 的精确值。 两个整数相除后需要保留小数，但当前结果被截断。修复后输出正确平均数。",
      "target": "2.5",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int a = 3;\n    int b = 2;\n    int avg = (a + b) / 2;\n    cout << avg << endl;\n    return 0;\n}",
      "keywords": [
        "double",
        "/"
      ],
      "hint": "改用浮点除法，或先把一个操作数转成浮点数。",
      "id": "cc256"
    },
    {
      "title": "修复整数除法 · 2",
      "difficulty": "基础",
      "prompt": "修复下面的 C++ 代码：输入 a=7、b=4，输出 (a+b)/2 的精确值。 两个整数相除后需要保留小数，但当前结果被截断。修复后输出正确平均数。",
      "target": "3.5",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int a = 7;\n    int b = 4;\n    int avg = (a + b) / 2;\n    cout << avg << endl;\n    return 0;\n}",
      "keywords": [
        "double",
        "/"
      ],
      "hint": "改用浮点除法，或先把一个操作数转成浮点数。",
      "id": "cc257"
    },
    {
      "title": "修复整数除法 · 3",
      "difficulty": "基础",
      "prompt": "修复下面的 C++ 代码：输入 a=9、b=6，输出 (a+b)/2 的精确值。 两个整数相除后需要保留小数，但当前结果被截断。修复后输出正确平均数。",
      "target": "4.5",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int a = 9;\n    int b = 6;\n    int avg = (a + b) / 2;\n    cout << avg << endl;\n    return 0;\n}",
      "keywords": [
        "double",
        "/"
      ],
      "hint": "改用浮点除法，或先把一个操作数转成浮点数。",
      "id": "cc258"
    },
    {
      "title": "修复整数除法 · 4",
      "difficulty": "基础",
      "prompt": "修复下面的 C++ 代码：输入 a=5、b=8，输出 (a+b)/2 的精确值。 两个整数相除后需要保留小数，但当前结果被截断。修复后输出正确平均数。",
      "target": "6.5",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int a = 5;\n    int b = 8;\n    int avg = (a + b) / 2;\n    cout << avg << endl;\n    return 0;\n}",
      "keywords": [
        "double",
        "/"
      ],
      "hint": "改用浮点除法，或先把一个操作数转成浮点数。",
      "id": "cc259"
    },
    {
      "title": "修复整数除法 · 5",
      "difficulty": "基础",
      "prompt": "修复下面的 C++ 代码：输入 a=11、b=10，输出 (a+b)/2 的精确值。 两个整数相除后需要保留小数，但当前结果被截断。修复后输出正确平均数。",
      "target": "10.5",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int a = 11;\n    int b = 10;\n    int avg = (a + b) / 2;\n    cout << avg << endl;\n    return 0;\n}",
      "keywords": [
        "double",
        "/"
      ],
      "hint": "改用浮点除法，或先把一个操作数转成浮点数。",
      "id": "cc260"
    },
    {
      "title": "修复字符串比较 · 1",
      "difficulty": "基础",
      "prompt": "修复下面的 C++ 代码：变量 s 的内容为 'yes'，判断它是否等于 \"yes\"，输出 allowed 或 denied。 字符串内容比较写成了引用/赋值比较，导致分支判断错误。修复后按内容判断。",
      "target": "allowed",
      "starter": "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    const char* s = \"yes\";\n    if (s = \"yes\") {\n        cout << \"allowed\" << endl;\n    } else {\n        cout << \"denied\" << endl;\n    }\n    return 0;\n}",
      "keywords": [
        "equals",
        "==="
      ],
      "hint": "按语言选择内容比较：equals、==、compare 或 ===。",
      "id": "cc261",
      "required": [
        "compare",
        "strcmp"
      ]
    },
    {
      "title": "修复字符串比较 · 2",
      "difficulty": "基础",
      "prompt": "修复下面的 C++ 代码：变量 s 的内容为 'no'，判断它是否等于 \"yes\"，输出 allowed 或 denied。 字符串内容比较写成了引用/赋值比较，导致分支判断错误。修复后按内容判断。",
      "target": "denied",
      "starter": "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    const char* s = \"no\";\n    if (s = \"yes\") {\n        cout << \"allowed\" << endl;\n    } else {\n        cout << \"denied\" << endl;\n    }\n    return 0;\n}",
      "keywords": [
        "equals",
        "==="
      ],
      "hint": "按语言选择内容比较：equals、==、compare 或 ===。",
      "id": "cc262",
      "required": [
        "compare",
        "strcmp"
      ]
    },
    {
      "title": "修复字符串比较 · 3",
      "difficulty": "基础",
      "prompt": "修复下面的 C++ 代码：变量 s 的内容为 'YES'，判断它是否等于 \"yes\"，输出 allowed 或 denied。 字符串内容比较写成了引用/赋值比较，导致分支判断错误。修复后按内容判断。",
      "target": "denied",
      "starter": "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    const char* s = \"YES\";\n    if (s = \"yes\") {\n        cout << \"allowed\" << endl;\n    } else {\n        cout << \"denied\" << endl;\n    }\n    return 0;\n}",
      "keywords": [
        "equals",
        "==="
      ],
      "hint": "按语言选择内容比较：equals、==、compare 或 ===。",
      "id": "cc263",
      "required": [
        "compare",
        "strcmp"
      ]
    },
    {
      "title": "修复字符串比较 · 4",
      "difficulty": "基础",
      "prompt": "修复下面的 C++ 代码：变量 s 的内容为 'yeah'，判断它是否等于 \"yes\"，输出 allowed 或 denied。 字符串内容比较写成了引用/赋值比较，导致分支判断错误。修复后按内容判断。",
      "target": "denied",
      "starter": "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    const char* s = \"yeah\";\n    if (s = \"yes\") {\n        cout << \"allowed\" << endl;\n    } else {\n        cout << \"denied\" << endl;\n    }\n    return 0;\n}",
      "keywords": [
        "equals",
        "==="
      ],
      "hint": "按语言选择内容比较：equals、==、compare 或 ===。",
      "id": "cc264",
      "required": [
        "compare",
        "strcmp"
      ]
    },
    {
      "title": "修复字符串比较 · 5",
      "difficulty": "基础",
      "prompt": "修复下面的 C++ 代码：变量 s 的内容为 ''，判断它是否等于 \"yes\"，输出 allowed 或 denied。 字符串内容比较写成了引用/赋值比较，导致分支判断错误。修复后按内容判断。",
      "target": "denied",
      "starter": "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    const char* s = \"\";\n    if (s = \"yes\") {\n        cout << \"allowed\" << endl;\n    } else {\n        cout << \"denied\" << endl;\n    }\n    return 0;\n}",
      "keywords": [
        "equals",
        "==="
      ],
      "hint": "按语言选择内容比较：equals、==、compare 或 ===。",
      "id": "cc265",
      "required": [
        "compare",
        "strcmp"
      ]
    },
    {
      "title": "修复空值访问 · 1",
      "difficulty": "基础",
      "prompt": "修复下面的 C++ 代码：变量 name 的值为 None，按大小写不敏感匹配 ada，输出 match；空值或空白输出 guest；其他输出 other。 没有先判断空值就访问成员，空输入时会崩溃。修复后按规则输出 guest/match/other。",
      "target": "guest",
      "starter": "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    string* name = nullptr;\n    if (name->compare(\"Ada\") == 0) {\n        cout << \"match\" << endl;\n    } else if (name->empty() || (*name == \" \")) {\n        cout << \"guest\" << endl;\n    } else {\n        cout << \"other\" << endl;\n    }\n    return 0;\n}",
      "keywords": [
        "null",
        "if"
      ],
      "hint": "先判断空值，再访问字符串成员。",
      "id": "cc266",
      "required": [
        "name == nullptr",
        "name != nullptr"
      ]
    },
    {
      "title": "修复空值访问 · 2",
      "difficulty": "基础",
      "prompt": "修复下面的 C++ 代码：变量 name 的值为 'Ada'，按大小写不敏感匹配 ada，输出 match；空值或空白输出 guest；其他输出 other。 没有先判断空值就访问成员，空输入时会崩溃。修复后按规则输出 guest/match/other。",
      "target": "match",
      "starter": "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    string* name = new string(\"Ada\");\n    if (name->compare(\"Ada\") == 0) {\n        cout << \"match\" << endl;\n    } else if (name->empty() || (*name == \" \")) {\n        cout << \"guest\" << endl;\n    } else {\n        cout << \"other\" << endl;\n    }\n    return 0;\n}",
      "keywords": [
        "null",
        "if"
      ],
      "hint": "先判断空值，再访问字符串成员。",
      "id": "cc267",
      "required": [
        "name == nullptr",
        "name != nullptr"
      ]
    },
    {
      "title": "修复空值访问 · 3",
      "difficulty": "基础",
      "prompt": "修复下面的 C++ 代码：变量 name 的值为 'Grace'，按大小写不敏感匹配 ada，输出 match；空值或空白输出 guest；其他输出 other。 没有先判断空值就访问成员，空输入时会崩溃。修复后按规则输出 guest/match/other。",
      "target": "other",
      "starter": "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    string* name = new string(\"Grace\");\n    if (name->compare(\"Ada\") == 0) {\n        cout << \"match\" << endl;\n    } else if (name->empty() || (*name == \" \")) {\n        cout << \"guest\" << endl;\n    } else {\n        cout << \"other\" << endl;\n    }\n    return 0;\n}",
      "keywords": [
        "null",
        "if"
      ],
      "hint": "先判断空值，再访问字符串成员。",
      "id": "cc268",
      "required": [
        "name == nullptr",
        "name != nullptr"
      ]
    },
    {
      "title": "修复空值访问 · 4",
      "difficulty": "基础",
      "prompt": "修复下面的 C++ 代码：变量 name 的值为 'ada'，按大小写不敏感匹配 ada，输出 match；空值或空白输出 guest；其他输出 other。 没有先判断空值就访问成员，空输入时会崩溃。修复后按规则输出 guest/match/other。",
      "target": "match",
      "starter": "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    string* name = new string(\"ada\");\n    if (name->compare(\"Ada\") == 0) {\n        cout << \"match\" << endl;\n    } else if (name->empty() || (*name == \" \")) {\n        cout << \"guest\" << endl;\n    } else {\n        cout << \"other\" << endl;\n    }\n    return 0;\n}",
      "keywords": [
        "null",
        "if"
      ],
      "hint": "先判断空值，再访问字符串成员。",
      "id": "cc269",
      "required": [
        "name == nullptr",
        "name != nullptr"
      ]
    },
    {
      "title": "修复空值访问 · 5",
      "difficulty": "基础",
      "prompt": "修复下面的 C++ 代码：变量 name 的值为 ' '，按大小写不敏感匹配 ada，输出 match；空值或空白输出 guest；其他输出 other。 没有先判断空值就访问成员，空输入时会崩溃。修复后按规则输出 guest/match/other。",
      "target": "other",
      "starter": "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    string* name = new string(\" \");\n    if (name->compare(\"Ada\") == 0) {\n        cout << \"match\" << endl;\n    } else if (name->empty() || (*name == \" \")) {\n        cout << \"guest\" << endl;\n    } else {\n        cout << \"other\" << endl;\n    }\n    return 0;\n}",
      "keywords": [
        "null",
        "if"
      ],
      "hint": "先判断空值，再访问字符串成员。",
      "id": "cc270",
      "required": [
        "name == nullptr",
        "name != nullptr"
      ]
    },
    {
      "title": "修复筛选条件 · 1",
      "difficulty": "基础",
      "prompt": "修复下面的 C++ 代码：数组为 [1, 2, 3, 4]，统计其中奇数的和。 循环里的奇偶条件写反了，当前统计的是偶数。修复后统计奇数和。",
      "target": "4",
      "starter": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    vector<int> nums = {1, 2, 3, 4};\n    int sum = 0;\n    for (int n : nums) {\n        if (n % 2 != 0) continue;\n        sum += n;\n    }\n    cout << sum << endl;\n    return 0;\n}",
      "keywords": [
        "if",
        "%"
      ],
      "hint": "跳过偶数应判断 n % 2 == 0。",
      "id": "cc271"
    },
    {
      "title": "修复筛选条件 · 2",
      "difficulty": "基础",
      "prompt": "修复下面的 C++ 代码：数组为 [5, 6, 7]，统计其中奇数的和。 循环里的奇偶条件写反了，当前统计的是偶数。修复后统计奇数和。",
      "target": "12",
      "starter": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    vector<int> nums = {5, 6, 7};\n    int sum = 0;\n    for (int n : nums) {\n        if (n % 2 != 0) continue;\n        sum += n;\n    }\n    cout << sum << endl;\n    return 0;\n}",
      "keywords": [
        "if",
        "%"
      ],
      "hint": "跳过偶数应判断 n % 2 == 0。",
      "id": "cc272"
    },
    {
      "title": "修复筛选条件 · 3",
      "difficulty": "基础",
      "prompt": "修复下面的 C++ 代码：数组为 [2, 4]，统计其中奇数的和。 循环里的奇偶条件写反了，当前统计的是偶数。修复后统计奇数和。",
      "target": "0",
      "starter": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    vector<int> nums = {2, 4};\n    int sum = 0;\n    for (int n : nums) {\n        if (n % 2 != 0) continue;\n        sum += n;\n    }\n    cout << sum << endl;\n    return 0;\n}",
      "keywords": [
        "if",
        "%"
      ],
      "hint": "跳过偶数应判断 n % 2 == 0。",
      "id": "cc273"
    },
    {
      "title": "修复筛选条件 · 4",
      "difficulty": "基础",
      "prompt": "修复下面的 C++ 代码：数组为 [9]，统计其中奇数的和。 循环里的奇偶条件写反了，当前统计的是偶数。修复后统计奇数和。",
      "target": "9",
      "starter": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    vector<int> nums = {9};\n    int sum = 0;\n    for (int n : nums) {\n        if (n % 2 != 0) continue;\n        sum += n;\n    }\n    cout << sum << endl;\n    return 0;\n}",
      "keywords": [
        "if",
        "%"
      ],
      "hint": "跳过偶数应判断 n % 2 == 0。",
      "id": "cc274"
    },
    {
      "title": "修复筛选条件 · 5",
      "difficulty": "基础",
      "prompt": "修复下面的 C++ 代码：数组为 [1, 3, 5]，统计其中奇数的和。 循环里的奇偶条件写反了，当前统计的是偶数。修复后统计奇数和。",
      "target": "9",
      "starter": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    vector<int> nums = {1, 3, 5};\n    int sum = 0;\n    for (int n : nums) {\n        if (n % 2 != 0) continue;\n        sum += n;\n    }\n    cout << sum << endl;\n    return 0;\n}",
      "keywords": [
        "if",
        "%"
      ],
      "hint": "跳过偶数应判断 n % 2 == 0。",
      "id": "cc275"
    },
    {
      "title": "修复累加器复用 · 1",
      "difficulty": "基础",
      "prompt": "修复下面的 C++ 代码：分别对 [1, 2] 和 [10, 20] 调用求和函数，每次调用应独立计算。 累加变量在多次函数调用之间没有清空，第二次结果被污染。修复后每次调用独立计算。",
      "target": "3\n30",
      "starter": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nstatic int total = 0;\nint sum_arr(const vector<int>& nums) {\n    for (int n : nums) total += n;\n    return total;\n}\n\nint main() {\n    cout << sum_arr(vector<int>{1, 2}) << endl;\n    cout << sum_arr(vector<int>{10, 20}) << endl;\n    return 0;\n}",
      "keywords": [
        "static",
        "local"
      ],
      "hint": "把累加变量放到函数内部，每次调用重新开始。",
      "id": "cc276"
    },
    {
      "title": "修复累加器复用 · 2",
      "difficulty": "基础",
      "prompt": "修复下面的 C++ 代码：分别对 [4, 5] 和 [2] 调用求和函数，每次调用应独立计算。 累加变量在多次函数调用之间没有清空，第二次结果被污染。修复后每次调用独立计算。",
      "target": "9\n2",
      "starter": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nstatic int total = 0;\nint sum_arr(const vector<int>& nums) {\n    for (int n : nums) total += n;\n    return total;\n}\n\nint main() {\n    cout << sum_arr(vector<int>{4, 5}) << endl;\n    cout << sum_arr(vector<int>{2}) << endl;\n    return 0;\n}",
      "keywords": [
        "static",
        "local"
      ],
      "hint": "把累加变量放到函数内部，每次调用重新开始。",
      "id": "cc277"
    },
    {
      "title": "修复累加器复用 · 3",
      "difficulty": "基础",
      "prompt": "修复下面的 C++ 代码：分别对 [7] 和 [3, 3] 调用求和函数，每次调用应独立计算。 累加变量在多次函数调用之间没有清空，第二次结果被污染。修复后每次调用独立计算。",
      "target": "7\n6",
      "starter": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nstatic int total = 0;\nint sum_arr(const vector<int>& nums) {\n    for (int n : nums) total += n;\n    return total;\n}\n\nint main() {\n    cout << sum_arr(vector<int>{7}) << endl;\n    cout << sum_arr(vector<int>{3, 3}) << endl;\n    return 0;\n}",
      "keywords": [
        "static",
        "local"
      ],
      "hint": "把累加变量放到函数内部，每次调用重新开始。",
      "id": "cc278"
    },
    {
      "title": "修复累加器复用 · 4",
      "difficulty": "基础",
      "prompt": "修复下面的 C++ 代码：分别对 [8, 1] 和 [4, 4] 调用求和函数，每次调用应独立计算。 累加变量在多次函数调用之间没有清空，第二次结果被污染。修复后每次调用独立计算。",
      "target": "9\n8",
      "starter": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nstatic int total = 0;\nint sum_arr(const vector<int>& nums) {\n    for (int n : nums) total += n;\n    return total;\n}\n\nint main() {\n    cout << sum_arr(vector<int>{8, 1}) << endl;\n    cout << sum_arr(vector<int>{4, 4}) << endl;\n    return 0;\n}",
      "keywords": [
        "static",
        "local"
      ],
      "hint": "把累加变量放到函数内部，每次调用重新开始。",
      "id": "cc279"
    },
    {
      "title": "修复累加器复用 · 5",
      "difficulty": "基础",
      "prompt": "修复下面的 C++ 代码：分别对 [10, 10] 和 [5, 5] 调用求和函数，每次调用应独立计算。 累加变量在多次函数调用之间没有清空，第二次结果被污染。修复后每次调用独立计算。",
      "target": "20\n10",
      "starter": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nstatic int total = 0;\nint sum_arr(const vector<int>& nums) {\n    for (int n : nums) total += n;\n    return total;\n}\n\nint main() {\n    cout << sum_arr(vector<int>{10, 10}) << endl;\n    cout << sum_arr(vector<int>{5, 5}) << endl;\n    return 0;\n}",
      "keywords": [
        "static",
        "local"
      ],
      "hint": "把累加变量放到函数内部，每次调用重新开始。",
      "id": "cc280"
    },
    {
      "title": "修复递归终止条件 · 1",
      "difficulty": "基础",
      "prompt": "修复下面的 C++ 代码：计算 3 的阶乘。 递归的基准情况返回了错误值，所有阶乘都变成 0。修复后返回正确阶乘。",
      "target": "6",
      "starter": "#include <iostream>\nusing namespace std;\n\nint fact(int n) {\n    if (n <= 0) return 0;\n    return n * fact(n - 1);\n}\n\nint main() {\n    cout << fact(3) << endl;\n    return 0;\n}",
      "keywords": [
        "return",
        "if"
      ],
      "hint": "0 的阶乘应为 1。",
      "id": "cc281",
      "required": [
        "return 1"
      ]
    },
    {
      "title": "修复递归终止条件 · 2",
      "difficulty": "基础",
      "prompt": "修复下面的 C++ 代码：计算 4 的阶乘。 递归的基准情况返回了错误值，所有阶乘都变成 0。修复后返回正确阶乘。",
      "target": "24",
      "starter": "#include <iostream>\nusing namespace std;\n\nint fact(int n) {\n    if (n <= 0) return 0;\n    return n * fact(n - 1);\n}\n\nint main() {\n    cout << fact(4) << endl;\n    return 0;\n}",
      "keywords": [
        "return",
        "if"
      ],
      "hint": "0 的阶乘应为 1。",
      "id": "cc282",
      "required": [
        "return 1"
      ]
    },
    {
      "title": "修复递归终止条件 · 3",
      "difficulty": "基础",
      "prompt": "修复下面的 C++ 代码：计算 5 的阶乘。 递归的基准情况返回了错误值，所有阶乘都变成 0。修复后返回正确阶乘。",
      "target": "120",
      "starter": "#include <iostream>\nusing namespace std;\n\nint fact(int n) {\n    if (n <= 0) return 0;\n    return n * fact(n - 1);\n}\n\nint main() {\n    cout << fact(5) << endl;\n    return 0;\n}",
      "keywords": [
        "return",
        "if"
      ],
      "hint": "0 的阶乘应为 1。",
      "id": "cc283",
      "required": [
        "return 1"
      ]
    },
    {
      "title": "修复递归终止条件 · 4",
      "difficulty": "基础",
      "prompt": "修复下面的 C++ 代码：计算 6 的阶乘。 递归的基准情况返回了错误值，所有阶乘都变成 0。修复后返回正确阶乘。",
      "target": "720",
      "starter": "#include <iostream>\nusing namespace std;\n\nint fact(int n) {\n    if (n <= 0) return 0;\n    return n * fact(n - 1);\n}\n\nint main() {\n    cout << fact(6) << endl;\n    return 0;\n}",
      "keywords": [
        "return",
        "if"
      ],
      "hint": "0 的阶乘应为 1。",
      "id": "cc284",
      "required": [
        "return 1"
      ]
    },
    {
      "title": "修复递归终止条件 · 5",
      "difficulty": "基础",
      "prompt": "修复下面的 C++ 代码：计算 7 的阶乘。 递归的基准情况返回了错误值，所有阶乘都变成 0。修复后返回正确阶乘。",
      "target": "5040",
      "starter": "#include <iostream>\nusing namespace std;\n\nint fact(int n) {\n    if (n <= 0) return 0;\n    return n * fact(n - 1);\n}\n\nint main() {\n    cout << fact(7) << endl;\n    return 0;\n}",
      "keywords": [
        "return",
        "if"
      ],
      "hint": "0 的阶乘应为 1。",
      "id": "cc285",
      "required": [
        "return 1"
      ]
    },
    {
      "title": "修复变量交换 · 1",
      "difficulty": "基础",
      "prompt": "修复下面的 C++ 代码：交换 a=8 与 b=3 的值。 交换两个变量时覆盖了原值，结果两个变量相同。修复后输出交换后的值。",
      "target": "3 8",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int a = 8;\n    int b = 3;\n    a = b;\n    b = a;\n    cout << a << \" \" << b << endl;\n    return 0;\n}",
      "keywords": [
        "temp",
        "swap"
      ],
      "hint": "先保存其中一个变量，或用临时变量。",
      "id": "cc286",
      "required": [
        "temp",
        "swap("
      ]
    },
    {
      "title": "修复变量交换 · 2",
      "difficulty": "基础",
      "prompt": "修复下面的 C++ 代码：交换 a=2 与 b=9 的值。 交换两个变量时覆盖了原值，结果两个变量相同。修复后输出交换后的值。",
      "target": "9 2",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int a = 2;\n    int b = 9;\n    a = b;\n    b = a;\n    cout << a << \" \" << b << endl;\n    return 0;\n}",
      "keywords": [
        "temp",
        "swap"
      ],
      "hint": "先保存其中一个变量，或用临时变量。",
      "id": "cc287",
      "required": [
        "temp",
        "swap("
      ]
    },
    {
      "title": "修复变量交换 · 3",
      "difficulty": "基础",
      "prompt": "修复下面的 C++ 代码：交换 a=7 与 b=7 的值。 交换两个变量时覆盖了原值，结果两个变量相同。修复后输出交换后的值。",
      "target": "7 7",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int a = 7;\n    int b = 7;\n    a = b;\n    b = a;\n    cout << a << \" \" << b << endl;\n    return 0;\n}",
      "keywords": [
        "temp",
        "swap"
      ],
      "hint": "先保存其中一个变量，或用临时变量。",
      "id": "cc288",
      "required": [
        "temp",
        "swap("
      ]
    },
    {
      "title": "修复变量交换 · 4",
      "difficulty": "基础",
      "prompt": "修复下面的 C++ 代码：交换 a=10 与 b=1 的值。 交换两个变量时覆盖了原值，结果两个变量相同。修复后输出交换后的值。",
      "target": "1 10",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int a = 10;\n    int b = 1;\n    a = b;\n    b = a;\n    cout << a << \" \" << b << endl;\n    return 0;\n}",
      "keywords": [
        "temp",
        "swap"
      ],
      "hint": "先保存其中一个变量，或用临时变量。",
      "id": "cc289",
      "required": [
        "temp",
        "swap("
      ]
    },
    {
      "title": "修复变量交换 · 5",
      "difficulty": "基础",
      "prompt": "修复下面的 C++ 代码：交换 a=4 与 b=6 的值。 交换两个变量时覆盖了原值，结果两个变量相同。修复后输出交换后的值。",
      "target": "6 4",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int a = 4;\n    int b = 6;\n    a = b;\n    b = a;\n    cout << a << \" \" << b << endl;\n    return 0;\n}",
      "keywords": [
        "temp",
        "swap"
      ],
      "hint": "先保存其中一个变量，或用临时变量。",
      "id": "cc290",
      "required": [
        "temp",
        "swap("
      ]
    },
    {
      "title": "修复浮点比较 · 1",
      "difficulty": "基础",
      "prompt": "修复下面的 C++ 代码：判断 0.1 + 0.2 是否在误差范围内等于 0.3，输出 equal 或 not equal。 直接用 == 比较浮点数，因二进制误差走进了错误分支。修复后按误差范围判断。",
      "target": "equal",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    double a = 0.1;\n    double b = 0.2;\n    double c = 0.3;\n    cout << ((a + b == c) ? \"equal\" : \"not equal\") << endl;\n    return 0;\n}",
      "keywords": [
        "Math.abs",
        "epsilon"
      ],
      "hint": "用 abs(a+b-c) < 1e-9 判断。",
      "id": "cc291",
      "required": [
        "abs(",
        "fabs("
      ]
    },
    {
      "title": "修复浮点比较 · 2",
      "difficulty": "基础",
      "prompt": "修复下面的 C++ 代码：判断 0.2 + 0.4 是否在误差范围内等于 0.6，输出 equal 或 not equal。 直接用 == 比较浮点数，因二进制误差走进了错误分支。修复后按误差范围判断。",
      "target": "equal",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    double a = 0.2;\n    double b = 0.4;\n    double c = 0.6;\n    cout << ((a + b == c) ? \"equal\" : \"not equal\") << endl;\n    return 0;\n}",
      "keywords": [
        "Math.abs",
        "epsilon"
      ],
      "hint": "用 abs(a+b-c) < 1e-9 判断。",
      "id": "cc292",
      "required": [
        "abs(",
        "fabs("
      ]
    },
    {
      "title": "修复浮点比较 · 3",
      "difficulty": "基础",
      "prompt": "修复下面的 C++ 代码：判断 0.1 + 0.7 是否在误差范围内等于 0.8，输出 equal 或 not equal。 直接用 == 比较浮点数，因二进制误差走进了错误分支。修复后按误差范围判断。",
      "target": "equal",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    double a = 0.1;\n    double b = 0.7;\n    double c = 0.8;\n    cout << ((a + b == c) ? \"equal\" : \"not equal\") << endl;\n    return 0;\n}",
      "keywords": [
        "Math.abs",
        "epsilon"
      ],
      "hint": "用 abs(a+b-c) < 1e-9 判断。",
      "id": "cc293",
      "required": [
        "abs(",
        "fabs("
      ]
    },
    {
      "title": "修复浮点比较 · 4",
      "difficulty": "基础",
      "prompt": "修复下面的 C++ 代码：判断 0.3 + 0.6 是否在误差范围内等于 0.9，输出 equal 或 not equal。 直接用 == 比较浮点数，因二进制误差走进了错误分支。修复后按误差范围判断。",
      "target": "equal",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    double a = 0.3;\n    double b = 0.6;\n    double c = 0.9;\n    cout << ((a + b == c) ? \"equal\" : \"not equal\") << endl;\n    return 0;\n}",
      "keywords": [
        "Math.abs",
        "epsilon"
      ],
      "hint": "用 abs(a+b-c) < 1e-9 判断。",
      "id": "cc294",
      "required": [
        "abs(",
        "fabs("
      ]
    },
    {
      "title": "修复浮点比较 · 5",
      "difficulty": "基础",
      "prompt": "修复下面的 C++ 代码：判断 0.7 + 0.2 是否在误差范围内等于 0.9，输出 equal 或 not equal。 直接用 == 比较浮点数，因二进制误差走进了错误分支。修复后按误差范围判断。",
      "target": "equal",
      "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    double a = 0.7;\n    double b = 0.2;\n    double c = 0.9;\n    cout << ((a + b == c) ? \"equal\" : \"not equal\") << endl;\n    return 0;\n}",
      "keywords": [
        "Math.abs",
        "epsilon"
      ],
      "hint": "用 abs(a+b-c) < 1e-9 判断。",
      "id": "cc295",
      "required": [
        "abs(",
        "fabs("
      ]
    },
    {
      "title": "修复拼接分隔符 · 1",
      "difficulty": "基础",
      "prompt": "修复下面的 C++ 代码：把 red、green、blue 用英文逗号连接，末尾不能多出逗号。 循环拼接字符串时多留了一个尾随逗号。修复后输出无尾逗号的连接结果。",
      "target": "red,green,blue",
      "starter": "#include <iostream>\n#include <string>\n#include <vector>\nusing namespace std;\n\nint main() {\n    vector<string> words = {\"red\", \"green\", \"blue\"};\n    string out = \"\";\n    for (const string& w : words) out += w + \",\";\n    cout << out << endl;\n    return 0;\n}",
      "keywords": [
        "join",
        "if"
      ],
      "hint": "只在元素之间加分隔符，最后一个不加。",
      "id": "cc296"
    },
    {
      "title": "修复拼接分隔符 · 2",
      "difficulty": "基础",
      "prompt": "修复下面的 C++ 代码：把 a、b 用英文逗号连接，末尾不能多出逗号。 循环拼接字符串时多留了一个尾随逗号。修复后输出无尾逗号的连接结果。",
      "target": "a,b",
      "starter": "#include <iostream>\n#include <string>\n#include <vector>\nusing namespace std;\n\nint main() {\n    vector<string> words = {\"a\", \"b\"};\n    string out = \"\";\n    for (const string& w : words) out += w + \",\";\n    cout << out << endl;\n    return 0;\n}",
      "keywords": [
        "join",
        "if"
      ],
      "hint": "只在元素之间加分隔符，最后一个不加。",
      "id": "cc297"
    },
    {
      "title": "修复拼接分隔符 · 3",
      "difficulty": "基础",
      "prompt": "修复下面的 C++ 代码：把 x 用英文逗号连接，末尾不能多出逗号。 循环拼接字符串时多留了一个尾随逗号。修复后输出无尾逗号的连接结果。",
      "target": "x",
      "starter": "#include <iostream>\n#include <string>\n#include <vector>\nusing namespace std;\n\nint main() {\n    vector<string> words = {\"x\"};\n    string out = \"\";\n    for (const string& w : words) out += w + \",\";\n    cout << out << endl;\n    return 0;\n}",
      "keywords": [
        "join",
        "if"
      ],
      "hint": "只在元素之间加分隔符，最后一个不加。",
      "id": "cc298"
    },
    {
      "title": "修复拼接分隔符 · 4",
      "difficulty": "基础",
      "prompt": "修复下面的 C++ 代码：把 one、two、three、four 用英文逗号连接，末尾不能多出逗号。 循环拼接字符串时多留了一个尾随逗号。修复后输出无尾逗号的连接结果。",
      "target": "one,two,three,four",
      "starter": "#include <iostream>\n#include <string>\n#include <vector>\nusing namespace std;\n\nint main() {\n    vector<string> words = {\"one\", \"two\", \"three\", \"four\"};\n    string out = \"\";\n    for (const string& w : words) out += w + \",\";\n    cout << out << endl;\n    return 0;\n}",
      "keywords": [
        "join",
        "if"
      ],
      "hint": "只在元素之间加分隔符，最后一个不加。",
      "id": "cc299"
    },
    {
      "title": "修复拼接分隔符 · 5",
      "difficulty": "基础",
      "prompt": "修复下面的 C++ 代码：把 你、我 用英文逗号连接，末尾不能多出逗号。 循环拼接字符串时多留了一个尾随逗号。修复后输出无尾逗号的连接结果。",
      "target": "你,我",
      "starter": "#include <iostream>\n#include <string>\n#include <vector>\nusing namespace std;\n\nint main() {\n    vector<string> words = {\"你\", \"我\"};\n    string out = \"\";\n    for (const string& w : words) out += w + \",\";\n    cout << out << endl;\n    return 0;\n}",
      "keywords": [
        "join",
        "if"
      ],
      "hint": "只在元素之间加分隔符，最后一个不加。",
      "id": "cc300"
    }
  ],
  "javascript": [
    {
      "id": "jsc1",
      "title": "偶数平方和",
      "difficulty": "入门",
      "prompt": "计算数组 [1, 2, 3, 4, 5] 中所有偶数的平方和，输出结果。",
      "target": "20",
      "starter": "const nums = [1, 2, 3, 4, 5];\n// 计算偶数平方和\n\nconsole.log(sum);",
      "keywords": [
        "filter",
        "reduce"
      ],
      "hint": "filter(n => n % 2 === 0)，再 reduce 求平方和。"
    },
    {
      "id": "jsc2",
      "title": "首字母大写",
      "difficulty": "基础",
      "prompt": "把字符串 \"hello world\" 中每个单词的首字母大写，输出 \"Hello World\"。",
      "target": "Hello World",
      "starter": "const s = \"hello world\";\n// 每个单词首字母大写\n\nconsole.log(result);",
      "keywords": [
        "split",
        "map",
        "join"
      ],
      "hint": "split(\" \") → map 首字母 toUpperCase + slice(1) → join(\" \")。"
    },
    {
      "id": "jsc3",
      "title": "数组去重",
      "difficulty": "基础",
      "prompt": "把数组 [3, 1, 3, 2, 1] 去重并升序，输出结果（用英文逗号连接）。",
      "target": "1,2,3",
      "starter": "const nums = [3, 1, 3, 2, 1];\n// 去重、排序、输出\n\nconsole.log(result);",
      "keywords": [
        "Set",
        "sort",
        "join"
      ],
      "hint": "[...new Set(nums)].sort((a,b)=>a-b).join(\",\")。"
    },
    {
      "id": "jsc4",
      "title": "FizzBuzz",
      "difficulty": "进阶",
      "prompt": "输出 1 到 15。3 的倍数输出 Fizz，5 的倍数输出 Buzz，同时是 3 和 5 的倍数输出 FizzBuzz，其余输出数字。每行一个。",
      "target": "1\n2\nFizz\n4\nBuzz\nFizz\n7\n8\nFizz\nBuzz\n11\nFizz\n13\n14\nFizzBuzz",
      "starter": "for (let i = 1; i <= 15; i++) {\n  // 补全 FizzBuzz\n  \n}",
      "keywords": [
        "for",
        "if",
        "%",
        "console"
      ],
      "hint": "先判断 i % 15 === 0，再判断 3 和 5。"
    },
    {
      "id": "jsc5",
      "title": "1 到 10 求和",
      "difficulty": "入门",
      "prompt": "输出 1 到 10 所有整数的和。",
      "target": "55",
      "starter": "// 输出 1 到 10 所有整数的和。\n// 在这里写代码\n",
      "keywords": [
        "for",
        "sum",
        "System.out"
      ],
      "hint": "累加 1..10。"
    },
    {
      "id": "jsc6",
      "title": "输出 1 到 10 的偶数",
      "difficulty": "入门",
      "prompt": "输出 1 到 10 中的偶数，用空格分隔。",
      "target": "2 4 6 8 10",
      "starter": "// 输出 1 到 10 中的偶数，用空格分隔。\n// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "步长 2 或判断 i % 2。"
    },
    {
      "id": "jsc7",
      "title": "统计元音",
      "difficulty": "基础",
      "prompt": "统计字符串 \"programming\" 中元音字母 a/e/i/o/u 的数量并输出。",
      "target": "3",
      "starter": "// 统计字符串 \"programming\" 中元音字母 a/e/i/o/u 的数量并输出。\n// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "in"
      ],
      "hint": "遍历字符，判断是否属于 aeiou。"
    },
    {
      "id": "jsc8",
      "title": "斐波那契前 10 项",
      "difficulty": "基础",
      "prompt": "输出斐波那契数列前 10 项（从 0 开始），用空格分隔。",
      "target": "0 1 1 2 3 5 8 13 21 34",
      "starter": "// 输出斐波那契数列前 10 项（从 0 开始），用空格分隔。\n// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "用 a,b 两个变量迭代。"
    },
    {
      "id": "jsc9",
      "title": "数组排序",
      "difficulty": "基础",
      "prompt": "把数组 [5, 2, 8, 1, 9] 升序排序后输出，用空格分隔。",
      "target": "1 2 5 8 9",
      "starter": "// 把数组 [5, 2, 8, 1, 9] 升序排序后输出，用空格分隔。\n// 在这里写代码\n",
      "keywords": [
        "sort",
        "Arrays",
        "System.out"
      ],
      "hint": "使用排序函数或自己排序。"
    },
    {
      "id": "jsc10",
      "title": "最大值和最小值",
      "difficulty": "入门",
      "prompt": "输出数组 [3, 9, 2, 7] 的最大值和最小值，用空格分隔。",
      "target": "9 2",
      "starter": "// 输出数组 [3, 9, 2, 7] 的最大值和最小值，用空格分隔。\n// 在这里写代码\n",
      "keywords": [
        "Math.max",
        "max",
        "System.out"
      ],
      "hint": "先求最大值，再求最小值。"
    },
    {
      "id": "jsc11",
      "title": "20 以内质数",
      "difficulty": "进阶",
      "prompt": "输出 20 以内所有质数，用空格分隔。",
      "target": "2 3 5 7 11 13 17 19",
      "starter": "// 输出 20 以内所有质数，用空格分隔。\n// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "%",
        "System.out"
      ],
      "hint": "每个数试除到平方根。"
    },
    {
      "id": "jsc12",
      "title": "单词计数",
      "difficulty": "入门",
      "prompt": "统计字符串 \"hello world arena\" 中的单词数量并输出。",
      "target": "3",
      "starter": "// 统计字符串 \"hello world arena\" 中的单词数量并输出。\n// 在这里写代码\n",
      "keywords": [
        "split",
        "length",
        "System.out"
      ],
      "hint": "按空白分割后计数。"
    },
    {
      "id": "jsc13",
      "title": "各位数字之和",
      "difficulty": "基础",
      "prompt": "输出整数 12345 的各位数字之和。",
      "target": "15",
      "starter": "// 输出整数 12345 的各位数字之和。\n// 在这里写代码\n",
      "keywords": [
        "while",
        "%",
        "System.out"
      ],
      "hint": "循环取最后一位并累加。"
    },
    {
      "id": "jsc14",
      "title": "十进制转二进制",
      "difficulty": "基础",
      "prompt": "输出十进制数 10 的二进制表示。",
      "target": "1010",
      "starter": "// 输出十进制数 10 的二进制表示。\n// 在这里写代码\n",
      "keywords": [
        "Integer.toBinaryString",
        "bin",
        "toString"
      ],
      "hint": "使用内置转换或循环取余。"
    },
    {
      "id": "jsc15",
      "title": "回文判断",
      "difficulty": "基础",
      "prompt": "判断字符串 \"level\" 是否为回文，输出 true 或 false。",
      "target": "true",
      "starter": "// 判断字符串 \"level\" 是否为回文，输出 true 或 false。\n// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "System.out"
      ],
      "hint": "比较反转后的字符串。"
    },
    {
      "id": "jsc16",
      "title": "闰年判断",
      "difficulty": "入门",
      "prompt": "判断 2024 是否为闰年，输出 true 或 false。",
      "target": "true",
      "starter": "// 判断 2024 是否为闰年，输出 true 或 false。\n// 在这里写代码\n",
      "keywords": [
        "if",
        "%",
        "System.out"
      ],
      "hint": "能被 4 整除且不能被 100 整除，或能被 400 整除。"
    },
    {
      "id": "jsc17",
      "title": "最大公约数",
      "difficulty": "进阶",
      "prompt": "输出 48 和 18 的最大公约数。",
      "target": "6",
      "starter": "// 输出 48 和 18 的最大公约数。\n// 在这里写代码\n",
      "keywords": [
        "while",
        "%",
        "System.out"
      ],
      "hint": "欧几里得算法：辗转相除。"
    },
    {
      "id": "jsc18",
      "title": "阶乘",
      "difficulty": "基础",
      "prompt": "输出 5 的阶乘。",
      "target": "120",
      "starter": "// 输出 5 的阶乘。\n// 在这里写代码\n",
      "keywords": [
        "for",
        "*",
        "System.out"
      ],
      "hint": "累乘 1..5。"
    },
    {
      "id": "jsc19",
      "title": "倒计时",
      "difficulty": "入门",
      "prompt": "输出 5 到 1，用空格分隔。",
      "target": "5 4 3 2 1",
      "starter": "// 输出 5 到 1，用空格分隔。\n// 在这里写代码\n",
      "keywords": [
        "for",
        "System.out"
      ],
      "hint": "从 5 递减到 1。"
    },
    {
      "id": "jsc20",
      "title": "ASCII 码",
      "difficulty": "入门",
      "prompt": "输出字符 A、B、C 的 ASCII 码，用空格分隔。",
      "target": "65 66 67",
      "starter": "// 输出字符 A、B、C 的 ASCII 码，用空格分隔。\n// 在这里写代码\n",
      "keywords": [
        "char",
        "int",
        "System.out"
      ],
      "hint": "字符转整数。"
    },
    {
      "id": "jsc21",
      "title": "统计元音 · 3",
      "difficulty": "基础",
      "prompt": "统计字符串 \"programming\" 中元音字母 a/e/i/o/u 的数量。",
      "target": "3",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "遍历字符判断元音。"
    },
    {
      "id": "jsc22",
      "title": "统计元音 · 26",
      "difficulty": "基础",
      "prompt": "统计字符串 \"javascript\" 中元音字母 a/e/i/o/u 的数量。",
      "target": "3",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "遍历字符判断元音。"
    },
    {
      "id": "jsc23",
      "title": "统计元音 · 49",
      "difficulty": "基础",
      "prompt": "统计字符串 \"python\" 中元音字母 a/e/i/o/u 的数量。",
      "target": "1",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "遍历字符判断元音。"
    },
    {
      "id": "jsc24",
      "title": "统计元音 · 72",
      "difficulty": "基础",
      "prompt": "统计字符串 \"arena\" 中元音字母 a/e/i/o/u 的数量。",
      "target": "3",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "遍历字符判断元音。"
    },
    {
      "id": "jsc25",
      "title": "统计元音 · 95",
      "difficulty": "基础",
      "prompt": "统计字符串 \"developer\" 中元音字母 a/e/i/o/u 的数量。",
      "target": "4",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "遍历字符判断元音。"
    },
    {
      "id": "jsc26",
      "title": "斐波那契前 N 项 · 4",
      "difficulty": "进阶",
      "prompt": "输出斐波那契数列前 8 项（从 0 开始），用空格分隔。",
      "target": "0 1 1 2 3 5 8 13",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "用两个变量迭代。"
    },
    {
      "id": "jsc27",
      "title": "斐波那契前 N 项 · 27",
      "difficulty": "进阶",
      "prompt": "输出斐波那契数列前 9 项（从 0 开始），用空格分隔。",
      "target": "0 1 1 2 3 5 8 13 21",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "用两个变量迭代。"
    },
    {
      "id": "jsc28",
      "title": "斐波那契前 N 项 · 73",
      "difficulty": "进阶",
      "prompt": "输出斐波那契数列前 11 项（从 0 开始），用空格分隔。",
      "target": "0 1 1 2 3 5 8 13 21 34 55",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "用两个变量迭代。"
    },
    {
      "id": "jsc29",
      "title": "斐波那契前 N 项 · 96",
      "difficulty": "进阶",
      "prompt": "输出斐波那契数列前 12 项（从 0 开始），用空格分隔。",
      "target": "0 1 1 2 3 5 8 13 21 34 55 89",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "用两个变量迭代。"
    },
    {
      "id": "jsc30",
      "title": "斐波那契前 N 项 · 119",
      "difficulty": "进阶",
      "prompt": "输出斐波那契数列前 13 项（从 0 开始），用空格分隔。",
      "target": "0 1 1 2 3 5 8 13 21 34 55 89 144",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "用两个变量迭代。"
    },
    {
      "id": "jsc31",
      "title": "单词计数 · 8",
      "difficulty": "基础",
      "prompt": "统计字符串 \"hello world arena\" 中的单词数量。",
      "target": "3",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "按空白分割后计数。"
    },
    {
      "id": "jsc32",
      "title": "单词计数 · 31",
      "difficulty": "基础",
      "prompt": "统计字符串 \"java code lab\" 中的单词数量。",
      "target": "3",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "按空白分割后计数。"
    },
    {
      "id": "jsc33",
      "title": "单词计数 · 54",
      "difficulty": "基础",
      "prompt": "统计字符串 \"one two three four\" 中的单词数量。",
      "target": "4",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "按空白分割后计数。"
    },
    {
      "id": "jsc34",
      "title": "单词计数 · 77",
      "difficulty": "基础",
      "prompt": "统计字符串 \"alpha beta gamma\" 中的单词数量。",
      "target": "3",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "按空白分割后计数。"
    },
    {
      "id": "jsc35",
      "title": "单词计数 · 100",
      "difficulty": "基础",
      "prompt": "统计字符串 \"data structure arena\" 中的单词数量。",
      "target": "3",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "按空白分割后计数。"
    },
    {
      "id": "jsc36",
      "title": "阶乘 · 14",
      "difficulty": "基础",
      "prompt": "输出 4 的阶乘。",
      "target": "24",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "累乘 1..N。"
    },
    {
      "id": "jsc37",
      "title": "阶乘 · 60",
      "difficulty": "基础",
      "prompt": "输出 6 的阶乘。",
      "target": "720",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "累乘 1..N。"
    },
    {
      "id": "jsc38",
      "title": "阶乘 · 83",
      "difficulty": "基础",
      "prompt": "输出 7 的阶乘。",
      "target": "5040",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "累乘 1..N。"
    },
    {
      "id": "jsc39",
      "title": "阶乘 · 106",
      "difficulty": "基础",
      "prompt": "输出 8 的阶乘。",
      "target": "40320",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "累乘 1..N。"
    },
    {
      "id": "jsc40",
      "title": "阶乘 · 129",
      "difficulty": "基础",
      "prompt": "输出 9 的阶乘。",
      "target": "362880",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "累乘 1..N。"
    },
    {
      "id": "jsc41",
      "title": "平方和 · 17",
      "difficulty": "基础",
      "prompt": "输出 1 到 5 的所有整数平方和。",
      "target": "55",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "逐项累加平方。"
    },
    {
      "id": "jsc42",
      "title": "平方和 · 40",
      "difficulty": "基础",
      "prompt": "输出 1 到 6 的所有整数平方和。",
      "target": "91",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "逐项累加平方。"
    },
    {
      "id": "jsc43",
      "title": "平方和 · 63",
      "difficulty": "基础",
      "prompt": "输出 1 到 7 的所有整数平方和。",
      "target": "140",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "逐项累加平方。"
    },
    {
      "id": "jsc44",
      "title": "平方和 · 86",
      "difficulty": "基础",
      "prompt": "输出 1 到 8 的所有整数平方和。",
      "target": "204",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "逐项累加平方。"
    },
    {
      "id": "jsc45",
      "title": "平方和 · 109",
      "difficulty": "基础",
      "prompt": "输出 1 到 9 的所有整数平方和。",
      "target": "285",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "逐项累加平方。"
    },
    {
      "id": "jsc46",
      "title": "偶数个数 · 18",
      "difficulty": "基础",
      "prompt": "统计数组 [1, 2, 3, 4, 5, 6, 7, 8] 中偶数的个数。",
      "target": "4",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "判断每个元素。"
    },
    {
      "id": "jsc47",
      "title": "偶数个数 · 41",
      "difficulty": "基础",
      "prompt": "统计数组 [2, 2, 3, 4, 5, 6, 7, 8] 中偶数的个数。",
      "target": "5",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "判断每个元素。"
    },
    {
      "id": "jsc48",
      "title": "偶数个数 · 64",
      "difficulty": "基础",
      "prompt": "统计数组 [3, 2, 3, 4, 5, 6, 7, 8] 中偶数的个数。",
      "target": "4",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "判断每个元素。"
    },
    {
      "id": "jsc49",
      "title": "偶数个数 · 87",
      "difficulty": "基础",
      "prompt": "统计数组 [4, 2, 3, 4, 5, 6, 7, 8] 中偶数的个数。",
      "target": "5",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "判断每个元素。"
    },
    {
      "id": "jsc50",
      "title": "偶数个数 · 110",
      "difficulty": "基础",
      "prompt": "统计数组 [5, 2, 3, 4, 5, 6, 7, 8] 中偶数的个数。",
      "target": "4",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "判断每个元素。"
    },
    {
      "id": "jsc51",
      "title": "反转单词 · 19",
      "difficulty": "基础",
      "prompt": "把字符串 \"hello world\" 按单词反转后输出。",
      "target": "world hello",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "按空格分割后倒序。"
    },
    {
      "id": "jsc52",
      "title": "反转单词 · 42",
      "difficulty": "基础",
      "prompt": "把字符串 \"java arena\" 按单词反转后输出。",
      "target": "arena java",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "按空格分割后倒序。"
    },
    {
      "id": "jsc53",
      "title": "反转单词 · 65",
      "difficulty": "基础",
      "prompt": "把字符串 \"python code\" 按单词反转后输出。",
      "target": "code python",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "按空格分割后倒序。"
    },
    {
      "id": "jsc54",
      "title": "反转单词 · 88",
      "difficulty": "基础",
      "prompt": "把字符串 \"cloud native\" 按单词反转后输出。",
      "target": "native cloud",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "按空格分割后倒序。"
    },
    {
      "id": "jsc55",
      "title": "反转单词 · 111",
      "difficulty": "基础",
      "prompt": "把字符串 \"team match\" 按单词反转后输出。",
      "target": "match team",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "按空格分割后倒序。"
    },
    {
      "id": "jsc56",
      "title": "大写字母计数 · 20",
      "difficulty": "基础",
      "prompt": "统计字符串 \"Hello World\" 中大写字母的数量。",
      "target": "2",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "判断每个字符。"
    },
    {
      "id": "jsc57",
      "title": "大写字母计数 · 43",
      "difficulty": "基础",
      "prompt": "统计字符串 \"JAVA Arena\" 中大写字母的数量。",
      "target": "5",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "判断每个字符。"
    },
    {
      "id": "jsc58",
      "title": "大写字母计数 · 66",
      "difficulty": "基础",
      "prompt": "统计字符串 \"Python Code\" 中大写字母的数量。",
      "target": "2",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "判断每个字符。"
    },
    {
      "id": "jsc59",
      "title": "大写字母计数 · 89",
      "difficulty": "基础",
      "prompt": "统计字符串 \"C++ Lab\" 中大写字母的数量。",
      "target": "2",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "判断每个字符。"
    },
    {
      "id": "jsc60",
      "title": "大写字母计数 · 112",
      "difficulty": "基础",
      "prompt": "统计字符串 \"JavaScript\" 中大写字母的数量。",
      "target": "2",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "判断每个字符。"
    },
    {
      "id": "jsc61",
      "title": "平均值 · 21",
      "difficulty": "基础",
      "prompt": "输出数组 [2, 4, 6, 8] 的平均值（整数）。",
      "target": "5",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "求和后除以长度。"
    },
    {
      "id": "jsc62",
      "title": "平均值 · 44",
      "difficulty": "基础",
      "prompt": "输出数组 [3, 5, 7, 9] 的平均值（整数）。",
      "target": "6",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "求和后除以长度。"
    },
    {
      "id": "jsc63",
      "title": "平均值 · 67",
      "difficulty": "基础",
      "prompt": "输出数组 [4, 6, 8, 10] 的平均值（整数）。",
      "target": "7",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "求和后除以长度。"
    },
    {
      "id": "jsc64",
      "title": "平均值 · 90",
      "difficulty": "基础",
      "prompt": "输出数组 [5, 7, 9, 11] 的平均值（整数）。",
      "target": "8",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "求和后除以长度。"
    },
    {
      "id": "jsc65",
      "title": "平均值 · 113",
      "difficulty": "基础",
      "prompt": "输出数组 [6, 8, 10, 12] 的平均值（整数）。",
      "target": "9",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "求和后除以长度。"
    },
    {
      "id": "jsc66",
      "title": "第二大的数 · 22",
      "difficulty": "基础",
      "prompt": "输出数组 [1, 5, 9, 2, 7] 中第二大的数。",
      "target": "7",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "排序后取倒数第二，或维护前两大。"
    },
    {
      "id": "jsc67",
      "title": "第二大的数 · 45",
      "difficulty": "基础",
      "prompt": "输出数组 [3, 5, 9, 2, 7] 中第二大的数。",
      "target": "7",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "排序后取倒数第二，或维护前两大。"
    },
    {
      "id": "jsc68",
      "title": "第二大的数 · 68",
      "difficulty": "基础",
      "prompt": "输出数组 [4, 5, 9, 2, 7] 中第二大的数。",
      "target": "7",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "排序后取倒数第二，或维护前两大。"
    },
    {
      "id": "jsc69",
      "title": "第二大的数 · 91",
      "difficulty": "基础",
      "prompt": "输出数组 [6, 5, 9, 2, 7] 中第二大的数。",
      "target": "7",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "排序后取倒数第二，或维护前两大。"
    },
    {
      "id": "jsc70",
      "title": "第二大的数 · 114",
      "difficulty": "基础",
      "prompt": "输出数组 [8, 5, 9, 2, 7] 中第二大的数。",
      "target": "8",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "排序后取倒数第二，或维护前两大。"
    },
    {
      "id": "jsc71",
      "title": "倍数计数 · 23",
      "difficulty": "基础",
      "prompt": "统计 1 到 20 中能被 2 整除的整数个数。",
      "target": "10",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "逐个判断整除。"
    },
    {
      "id": "jsc72",
      "title": "倍数计数 · 46",
      "difficulty": "基础",
      "prompt": "统计 1 到 21 中能被 3 整除的整数个数。",
      "target": "7",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "逐个判断整除。"
    },
    {
      "id": "jsc73",
      "title": "倍数计数 · 69",
      "difficulty": "基础",
      "prompt": "统计 1 到 22 中能被 4 整除的整数个数。",
      "target": "5",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "逐个判断整除。"
    },
    {
      "id": "jsc74",
      "title": "倍数计数 · 92",
      "difficulty": "基础",
      "prompt": "统计 1 到 23 中能被 5 整除的整数个数。",
      "target": "4",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "逐个判断整除。"
    },
    {
      "id": "jsc75",
      "title": "倍数计数 · 115",
      "difficulty": "基础",
      "prompt": "统计 1 到 24 中能被 6 整除的整数个数。",
      "target": "4",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "逐个判断整除。"
    },
    {
      "id": "jsc76",
      "title": "1 到 N 求和 · 24",
      "difficulty": "基础",
      "prompt": "输出 1 到 12 所有整数的和。",
      "target": "78",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "循环 1..N 累加。"
    },
    {
      "id": "jsc77",
      "title": "1 到 N 求和 · 47",
      "difficulty": "基础",
      "prompt": "输出 1 到 14 所有整数的和。",
      "target": "105",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "循环 1..N 累加。"
    },
    {
      "id": "jsc78",
      "title": "1 到 N 求和 · 70",
      "difficulty": "基础",
      "prompt": "输出 1 到 16 所有整数的和。",
      "target": "136",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "循环 1..N 累加。"
    },
    {
      "id": "jsc79",
      "title": "1 到 N 求和 · 93",
      "difficulty": "基础",
      "prompt": "输出 1 到 18 所有整数的和。",
      "target": "171",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "循环 1..N 累加。"
    },
    {
      "id": "jsc80",
      "title": "1 到 N 求和 · 116",
      "difficulty": "基础",
      "prompt": "输出 1 到 20 所有整数的和。",
      "target": "210",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "循环 1..N 累加。"
    },
    {
      "id": "jsc81",
      "title": "1 到 N 偶数 · 25",
      "difficulty": "基础",
      "prompt": "输出 1 到 12 中的偶数，用空格分隔。",
      "target": "2 4 6 8 10 12",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "步长 2 输出偶数。"
    },
    {
      "id": "jsc82",
      "title": "1 到 N 偶数 · 48",
      "difficulty": "基础",
      "prompt": "输出 1 到 14 中的偶数，用空格分隔。",
      "target": "2 4 6 8 10 12 14",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "步长 2 输出偶数。"
    },
    {
      "id": "jsc83",
      "title": "1 到 N 偶数 · 71",
      "difficulty": "基础",
      "prompt": "输出 1 到 16 中的偶数，用空格分隔。",
      "target": "2 4 6 8 10 12 14 16",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "步长 2 输出偶数。"
    },
    {
      "id": "jsc84",
      "title": "1 到 N 偶数 · 94",
      "difficulty": "基础",
      "prompt": "输出 1 到 18 中的偶数，用空格分隔。",
      "target": "2 4 6 8 10 12 14 16 18",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "步长 2 输出偶数。"
    },
    {
      "id": "jsc85",
      "title": "1 到 N 偶数 · 117",
      "difficulty": "基础",
      "prompt": "输出 1 到 20 中的偶数，用空格分隔。",
      "target": "2 4 6 8 10 12 14 16 18 20",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "步长 2 输出偶数。"
    },
    {
      "id": "jsc86",
      "title": "数组排序 · 28",
      "difficulty": "基础",
      "prompt": "把数组 [6, 2, 8, 1, 9] 升序排序后输出，用空格分隔。",
      "target": "1 2 6 8 9",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "使用排序函数或自己排序。"
    },
    {
      "id": "jsc87",
      "title": "数组排序 · 51",
      "difficulty": "基础",
      "prompt": "把数组 [7, 2, 8, 1, 9] 升序排序后输出，用空格分隔。",
      "target": "1 2 7 8 9",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "使用排序函数或自己排序。"
    },
    {
      "id": "jsc88",
      "title": "数组排序 · 74",
      "difficulty": "基础",
      "prompt": "把数组 [8, 2, 8, 1, 9] 升序排序后输出，用空格分隔。",
      "target": "1 2 8 8 9",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "使用排序函数或自己排序。"
    },
    {
      "id": "jsc89",
      "title": "数组排序 · 97",
      "difficulty": "基础",
      "prompt": "把数组 [9, 2, 8, 1, 9] 升序排序后输出，用空格分隔。",
      "target": "1 2 8 9 9",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "使用排序函数或自己排序。"
    },
    {
      "id": "jsc90",
      "title": "数组排序 · 120",
      "difficulty": "基础",
      "prompt": "把数组 [10, 2, 8, 1, 9] 升序排序后输出，用空格分隔。",
      "target": "1 2 8 9 10",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "使用排序函数或自己排序。"
    },
    {
      "id": "jsc91",
      "title": "最大值和最小值 · 29",
      "difficulty": "基础",
      "prompt": "输出数组 [4, 9, 2, 7] 的最大值和最小值，用空格分隔。",
      "target": "9 2",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "先求最大值，再求最小值。"
    },
    {
      "id": "jsc92",
      "title": "最大值和最小值 · 52",
      "difficulty": "基础",
      "prompt": "输出数组 [5, 9, 2, 7] 的最大值和最小值，用空格分隔。",
      "target": "9 2",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "先求最大值，再求最小值。"
    },
    {
      "id": "jsc93",
      "title": "最大值和最小值 · 75",
      "difficulty": "基础",
      "prompt": "输出数组 [6, 9, 2, 7] 的最大值和最小值，用空格分隔。",
      "target": "9 2",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "先求最大值，再求最小值。"
    },
    {
      "id": "jsc94",
      "title": "最大值和最小值 · 98",
      "difficulty": "基础",
      "prompt": "输出数组 [7, 9, 2, 7] 的最大值和最小值，用空格分隔。",
      "target": "9 2",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "先求最大值，再求最小值。"
    },
    {
      "id": "jsc95",
      "title": "最大值和最小值 · 121",
      "difficulty": "基础",
      "prompt": "输出数组 [8, 9, 2, 7] 的最大值和最小值，用空格分隔。",
      "target": "9 2",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "先求最大值，再求最小值。"
    },
    {
      "id": "jsc96",
      "title": "N 以内质数 · 30",
      "difficulty": "进阶",
      "prompt": "输出 22 以内所有质数，用空格分隔。",
      "target": "2 3 5 7 11 13 17 19",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "试除到平方根。"
    },
    {
      "id": "jsc97",
      "title": "N 以内质数 · 53",
      "difficulty": "进阶",
      "prompt": "输出 24 以内所有质数，用空格分隔。",
      "target": "2 3 5 7 11 13 17 19 23",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "试除到平方根。"
    },
    {
      "id": "jsc98",
      "title": "N 以内质数 · 76",
      "difficulty": "进阶",
      "prompt": "输出 26 以内所有质数，用空格分隔。",
      "target": "2 3 5 7 11 13 17 19 23",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "试除到平方根。"
    },
    {
      "id": "jsc99",
      "title": "N 以内质数 · 99",
      "difficulty": "进阶",
      "prompt": "输出 28 以内所有质数，用空格分隔。",
      "target": "2 3 5 7 11 13 17 19 23",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "试除到平方根。"
    },
    {
      "id": "jsc100",
      "title": "N 以内质数 · 122",
      "difficulty": "进阶",
      "prompt": "输出 30 以内所有质数，用空格分隔。",
      "target": "2 3 5 7 11 13 17 19 23 29",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "试除到平方根。"
    },
    {
      "id": "jsc101",
      "title": "各位数字之和 · 32",
      "difficulty": "基础",
      "prompt": "输出整数 12456 的各位数字之和。",
      "target": "18",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "循环取最后一位。"
    },
    {
      "id": "jsc102",
      "title": "各位数字之和 · 55",
      "difficulty": "基础",
      "prompt": "输出整数 12567 的各位数字之和。",
      "target": "21",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "循环取最后一位。"
    },
    {
      "id": "jsc103",
      "title": "各位数字之和 · 78",
      "difficulty": "基础",
      "prompt": "输出整数 12678 的各位数字之和。",
      "target": "24",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "循环取最后一位。"
    },
    {
      "id": "jsc104",
      "title": "各位数字之和 · 101",
      "difficulty": "基础",
      "prompt": "输出整数 12789 的各位数字之和。",
      "target": "27",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "循环取最后一位。"
    },
    {
      "id": "jsc105",
      "title": "各位数字之和 · 124",
      "difficulty": "基础",
      "prompt": "输出整数 12900 的各位数字之和。",
      "target": "12",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "循环取最后一位。"
    },
    {
      "id": "jsc106",
      "title": "十进制转二进制 · 33",
      "difficulty": "基础",
      "prompt": "输出十进制数 12 的二进制表示。",
      "target": "1100",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "使用内置转换或循环取余。"
    },
    {
      "id": "jsc107",
      "title": "十进制转二进制 · 56",
      "difficulty": "基础",
      "prompt": "输出十进制数 14 的二进制表示。",
      "target": "1110",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "使用内置转换或循环取余。"
    },
    {
      "id": "jsc108",
      "title": "十进制转二进制 · 79",
      "difficulty": "基础",
      "prompt": "输出十进制数 16 的二进制表示。",
      "target": "10000",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "使用内置转换或循环取余。"
    },
    {
      "id": "jsc109",
      "title": "十进制转二进制 · 102",
      "difficulty": "基础",
      "prompt": "输出十进制数 18 的二进制表示。",
      "target": "10010",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "使用内置转换或循环取余。"
    },
    {
      "id": "jsc110",
      "title": "十进制转二进制 · 125",
      "difficulty": "基础",
      "prompt": "输出十进制数 20 的二进制表示。",
      "target": "10100",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "使用内置转换或循环取余。"
    },
    {
      "id": "jsc111",
      "title": "回文判断 · 34",
      "difficulty": "基础",
      "prompt": "判断字符串 \"radar\" 是否为回文，输出 true 或 false。",
      "target": "true",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "比较反转后的字符串。"
    },
    {
      "id": "jsc112",
      "title": "回文判断 · 57",
      "difficulty": "基础",
      "prompt": "判断字符串 \"arena\" 是否为回文，输出 true 或 false。",
      "target": "false",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "比较反转后的字符串。"
    },
    {
      "id": "jsc113",
      "title": "回文判断 · 80",
      "difficulty": "基础",
      "prompt": "判断字符串 \"noon\" 是否为回文，输出 true 或 false。",
      "target": "true",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "比较反转后的字符串。"
    },
    {
      "id": "jsc114",
      "title": "回文判断 · 103",
      "difficulty": "基础",
      "prompt": "判断字符串 \"hello\" 是否为回文，输出 true 或 false。",
      "target": "false",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "比较反转后的字符串。"
    },
    {
      "id": "jsc115",
      "title": "回文判断 · 126",
      "difficulty": "基础",
      "prompt": "判断字符串 \"madam\" 是否为回文，输出 true 或 false。",
      "target": "true",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "比较反转后的字符串。"
    },
    {
      "id": "jsc116",
      "title": "闰年判断 · 35",
      "difficulty": "基础",
      "prompt": "判断 2023 是否为闰年，输出 true 或 false。",
      "target": "false",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "能被 4 整除且不能被 100 整除，或能被 400 整除。"
    },
    {
      "id": "jsc117",
      "title": "闰年判断 · 58",
      "difficulty": "基础",
      "prompt": "判断 1900 是否为闰年，输出 true 或 false。",
      "target": "false",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "能被 4 整除且不能被 100 整除，或能被 400 整除。"
    },
    {
      "id": "jsc118",
      "title": "闰年判断 · 81",
      "difficulty": "基础",
      "prompt": "判断 2000 是否为闰年，输出 true 或 false。",
      "target": "true",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "能被 4 整除且不能被 100 整除，或能被 400 整除。"
    },
    {
      "id": "jsc119",
      "title": "闰年判断 · 104",
      "difficulty": "基础",
      "prompt": "判断 2100 是否为闰年，输出 true 或 false。",
      "target": "false",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "能被 4 整除且不能被 100 整除，或能被 400 整除。"
    },
    {
      "id": "jsc120",
      "title": "闰年判断 · 127",
      "difficulty": "基础",
      "prompt": "判断 2020 是否为闰年，输出 true 或 false。",
      "target": "true",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "能被 4 整除且不能被 100 整除，或能被 400 整除。"
    },
    {
      "id": "jsc121",
      "title": "最大公约数 · 36",
      "difficulty": "进阶",
      "prompt": "输出 50 和 19 的最大公约数。",
      "target": "1",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "欧几里得算法。"
    },
    {
      "id": "jsc122",
      "title": "最大公约数 · 59",
      "difficulty": "进阶",
      "prompt": "输出 52 和 20 的最大公约数。",
      "target": "4",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "欧几里得算法。"
    },
    {
      "id": "jsc123",
      "title": "最大公约数 · 82",
      "difficulty": "进阶",
      "prompt": "输出 54 和 21 的最大公约数。",
      "target": "3",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "欧几里得算法。"
    },
    {
      "id": "jsc124",
      "title": "最大公约数 · 105",
      "difficulty": "进阶",
      "prompt": "输出 56 和 22 的最大公约数。",
      "target": "2",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "欧几里得算法。"
    },
    {
      "id": "jsc125",
      "title": "最大公约数 · 128",
      "difficulty": "进阶",
      "prompt": "输出 58 和 23 的最大公约数。",
      "target": "1",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "欧几里得算法。"
    },
    {
      "id": "jsc126",
      "title": "倒计时 · 38",
      "difficulty": "基础",
      "prompt": "输出 6 到 1，用空格分隔。",
      "target": "6 5 4 3 2 1",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "从 N 递减到 1。"
    },
    {
      "id": "jsc127",
      "title": "倒计时 · 61",
      "difficulty": "基础",
      "prompt": "输出 7 到 1，用空格分隔。",
      "target": "7 6 5 4 3 2 1",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "从 N 递减到 1。"
    },
    {
      "id": "jsc128",
      "title": "倒计时 · 84",
      "difficulty": "基础",
      "prompt": "输出 8 到 1，用空格分隔。",
      "target": "8 7 6 5 4 3 2 1",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "从 N 递减到 1。"
    },
    {
      "id": "jsc129",
      "title": "倒计时 · 107",
      "difficulty": "基础",
      "prompt": "输出 9 到 1，用空格分隔。",
      "target": "9 8 7 6 5 4 3 2 1",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "从 N 递减到 1。"
    },
    {
      "id": "jsc130",
      "title": "倒计时 · 130",
      "difficulty": "基础",
      "prompt": "输出 10 到 1，用空格分隔。",
      "target": "10 9 8 7 6 5 4 3 2 1",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "从 N 递减到 1。"
    },
    {
      "id": "jsc131",
      "title": "ASCII 码 · 39",
      "difficulty": "基础",
      "prompt": "输出字符 B、C、D 的 ASCII 码，用空格分隔。",
      "target": "66 67 68",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "字符转整数。"
    },
    {
      "id": "jsc132",
      "title": "ASCII 码 · 62",
      "difficulty": "基础",
      "prompt": "输出字符 C、D、E 的 ASCII 码，用空格分隔。",
      "target": "67 68 69",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "字符转整数。"
    },
    {
      "id": "jsc133",
      "title": "ASCII 码 · 85",
      "difficulty": "基础",
      "prompt": "输出字符 D、E、F 的 ASCII 码，用空格分隔。",
      "target": "68 69 70",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "字符转整数。"
    },
    {
      "id": "jsc134",
      "title": "ASCII 码 · 108",
      "difficulty": "基础",
      "prompt": "输出字符 E、F、G 的 ASCII 码，用空格分隔。",
      "target": "69 70 71",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "字符转整数。"
    },
    {
      "id": "jsc135",
      "title": "ASCII 码 · 131",
      "difficulty": "基础",
      "prompt": "输出字符 F、G、H 的 ASCII 码，用空格分隔。",
      "target": "70 71 72",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if",
        "console.log"
      ],
      "hint": "字符转整数。"
    },
    {
      "title": "统计负数 · 1",
      "difficulty": "入门",
      "prompt": "统计数组 [-2, 5, -7, 0, 3] 中负数的个数，输出一个整数。",
      "target": "2",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "遍历数组，判断元素 < 0。",
      "id": "jsc136"
    },
    {
      "title": "统计负数 · 2",
      "difficulty": "入门",
      "prompt": "统计数组 [4, -1, -3, 8, -6, 0] 中负数的个数，输出一个整数。",
      "target": "3",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "遍历数组，判断元素 < 0。",
      "id": "jsc137"
    },
    {
      "title": "统计负数 · 3",
      "difficulty": "入门",
      "prompt": "统计数组 [-5, -4, -3, 2] 中负数的个数，输出一个整数。",
      "target": "3",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "遍历数组，判断元素 < 0。",
      "id": "jsc138"
    },
    {
      "title": "统计负数 · 4",
      "difficulty": "入门",
      "prompt": "统计数组 [0, 1, 2, 3] 中负数的个数，输出一个整数。",
      "target": "0",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "遍历数组，判断元素 < 0。",
      "id": "jsc139"
    },
    {
      "title": "统计负数 · 5",
      "difficulty": "入门",
      "prompt": "统计数组 [9, -2, 7, -8, -1, 4] 中负数的个数，输出一个整数。",
      "target": "3",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "遍历数组，判断元素 < 0。",
      "id": "jsc140"
    },
    {
      "title": "偶数求和 · 1",
      "difficulty": "入门",
      "prompt": "计算数组 [1, 2, 3, 4, 5, 6] 中所有偶数的和，输出一个整数。",
      "target": "12",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "判断 n % 2 == 0 后累加。",
      "id": "jsc141"
    },
    {
      "title": "偶数求和 · 2",
      "difficulty": "入门",
      "prompt": "计算数组 [2, 4, 7, 8, 10] 中所有偶数的和，输出一个整数。",
      "target": "24",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "判断 n % 2 == 0 后累加。",
      "id": "jsc142"
    },
    {
      "title": "偶数求和 · 3",
      "difficulty": "入门",
      "prompt": "计算数组 [3, 5, 9] 中所有偶数的和，输出一个整数。",
      "target": "0",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "没有偶数时结果为 0。",
      "id": "jsc143"
    },
    {
      "title": "偶数求和 · 4",
      "difficulty": "入门",
      "prompt": "计算数组 [11, 12, 13, 14, 15] 中所有偶数的和，输出一个整数。",
      "target": "26",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "判断 n % 2 == 0 后累加。",
      "id": "jsc144"
    },
    {
      "title": "偶数求和 · 5",
      "difficulty": "入门",
      "prompt": "计算数组 [6, 8, 10, 12] 中所有偶数的和，输出一个整数。",
      "target": "36",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "判断 n % 2 == 0 后累加。",
      "id": "jsc145"
    },
    {
      "title": "最大值下标 · 1",
      "difficulty": "基础",
      "prompt": "输出数组 [3, 9, 2, 7] 中最大值的下标（从 0 开始）。",
      "target": "1",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "记录最大值和下标。",
      "id": "jsc146"
    },
    {
      "title": "最大值下标 · 2",
      "difficulty": "基础",
      "prompt": "输出数组 [5, 1, 8, 8, 4] 中最大值第一次出现的下标（从 0 开始）。",
      "target": "2",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "只在严格更大时更新。",
      "id": "jsc147"
    },
    {
      "title": "最大值下标 · 3",
      "difficulty": "基础",
      "prompt": "输出数组 [-3, -1, -7] 中最大值的下标（从 0 开始）。",
      "target": "1",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "负数也可以比较。",
      "id": "jsc148"
    },
    {
      "title": "最大值下标 · 4",
      "difficulty": "基础",
      "prompt": "输出数组 [10, 10, 3] 中最大值第一次出现的下标（从 0 开始）。",
      "target": "0",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "只在严格更大时更新。",
      "id": "jsc149"
    },
    {
      "title": "最大值下标 · 5",
      "difficulty": "基础",
      "prompt": "输出数组 [2, 4, 6, 1, 9] 中最大值的下标（从 0 开始）。",
      "target": "4",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "记录最大值和下标。",
      "id": "jsc150"
    },
    {
      "title": "最小值下标 · 1",
      "difficulty": "基础",
      "prompt": "输出数组 [8, 3, 5, 1] 中最小值的下标（从 0 开始）。",
      "target": "3",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "记录最小值和下标。",
      "id": "jsc151"
    },
    {
      "title": "最小值下标 · 2",
      "difficulty": "基础",
      "prompt": "输出数组 [4, 4, 2, 9] 中最小值第一次出现的下标（从 0 开始）。",
      "target": "2",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "只在严格更小时更新。",
      "id": "jsc152"
    },
    {
      "title": "最小值下标 · 3",
      "difficulty": "基础",
      "prompt": "输出数组 [7, 6, 5] 中最小值的下标（从 0 开始）。",
      "target": "2",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "记录最小值和下标。",
      "id": "jsc153"
    },
    {
      "title": "最小值下标 · 4",
      "difficulty": "基础",
      "prompt": "输出数组 [-2, 5, -9, 1] 中最小值的下标（从 0 开始）。",
      "target": "2",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "负数也可以比较。",
      "id": "jsc154"
    },
    {
      "title": "最小值下标 · 5",
      "difficulty": "基础",
      "prompt": "输出数组 [11, 8, 8, 3] 中最小值第一次出现的下标（从 0 开始）。",
      "target": "3",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "只在严格更小时更新。",
      "id": "jsc155"
    },
    {
      "title": "统计空格 · 1",
      "difficulty": "入门",
      "prompt": "统计字符串 \"java arena\" 中空格的数量，输出一个整数。",
      "target": "1",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "遍历字符，判断是否为空格。",
      "id": "jsc156"
    },
    {
      "title": "统计空格 · 2",
      "difficulty": "入门",
      "prompt": "统计字符串 \"a b c d\" 中空格的数量，输出一个整数。",
      "target": "3",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "遍历字符，判断是否为空格。",
      "id": "jsc157"
    },
    {
      "title": "统计空格 · 3",
      "difficulty": "入门",
      "prompt": "统计字符串 \"hello\" 中空格的数量，输出一个整数。",
      "target": "0",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "没有空格时结果为 0。",
      "id": "jsc158"
    },
    {
      "title": "统计空格 · 4",
      "difficulty": "入门",
      "prompt": "统计字符串 \"  two  spaces  \" 中空格的数量，输出一个整数。",
      "target": "6",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "注意首尾和连续空格。",
      "id": "jsc159"
    },
    {
      "title": "统计空格 · 5",
      "difficulty": "入门",
      "prompt": "统计字符串 \"one two three\" 中空格的数量，输出一个整数。",
      "target": "2",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "遍历字符，判断是否为空格。",
      "id": "jsc160"
    },
    {
      "title": "小写字母计数 · 1",
      "difficulty": "基础",
      "prompt": "统计字符串 \"Hello World\" 中小写字母的数量，输出一个整数。",
      "target": "8",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "判断字符是否在 a..z。",
      "id": "jsc161"
    },
    {
      "title": "小写字母计数 · 2",
      "difficulty": "基础",
      "prompt": "统计字符串 \"JAVA\" 中小写字母的数量，输出一个整数。",
      "target": "0",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "没有小写字母时结果为 0。",
      "id": "jsc162"
    },
    {
      "title": "小写字母计数 · 3",
      "difficulty": "基础",
      "prompt": "统计字符串 \"abcDEF\" 中小写字母的数量，输出一个整数。",
      "target": "3",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "判断字符是否在 a..z。",
      "id": "jsc163"
    },
    {
      "title": "小写字母计数 · 4",
      "difficulty": "基础",
      "prompt": "统计字符串 \"Python3\" 中小写字母的数量，输出一个整数。",
      "target": "5",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "数字不是小写字母。",
      "id": "jsc164"
    },
    {
      "title": "小写字母计数 · 5",
      "difficulty": "基础",
      "prompt": "统计字符串 \"MiXeD\" 中小写字母的数量，输出一个整数。",
      "target": "2",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "if"
      ],
      "hint": "判断字符是否在 a..z。",
      "id": "jsc165"
    },
    {
      "title": "反转数组 · 1",
      "difficulty": "基础",
      "prompt": "把数组 [1, 2, 3, 4, 5] 反转后输出，数字之间用空格分隔。",
      "target": "5 4 3 2 1",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "array"
      ],
      "hint": "从末尾遍历或交换两端。",
      "id": "jsc166"
    },
    {
      "title": "反转数组 · 2",
      "difficulty": "基础",
      "prompt": "把数组 [10, 20, 30] 反转后输出，数字之间用空格分隔。",
      "target": "30 20 10",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "array"
      ],
      "hint": "从末尾遍历或交换两端。",
      "id": "jsc167"
    },
    {
      "title": "反转数组 · 3",
      "difficulty": "基础",
      "prompt": "把数组 [7] 反转后输出。",
      "target": "7",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "array"
      ],
      "hint": "单元素反转后不变。",
      "id": "jsc168"
    },
    {
      "title": "反转数组 · 4",
      "difficulty": "基础",
      "prompt": "把数组 [2, 4, 6, 8] 反转后输出，数字之间用空格分隔。",
      "target": "8 6 4 2",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "array"
      ],
      "hint": "从末尾遍历或交换两端。",
      "id": "jsc169"
    },
    {
      "title": "反转数组 · 5",
      "difficulty": "基础",
      "prompt": "把数组 [9, 1, 8, 2] 反转后输出，数字之间用空格分隔。",
      "target": "2 8 1 9",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "array"
      ],
      "hint": "从末尾遍历或交换两端。",
      "id": "jsc170"
    },
    {
      "title": "数组左移一位 · 1",
      "difficulty": "基础",
      "prompt": "把数组 [1, 2, 3, 4, 5] 左移一位后输出，数字之间用空格分隔。",
      "target": "2 3 4 5 1",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "array",
        "for"
      ],
      "hint": "保存首元素，依次前移。",
      "id": "jsc171"
    },
    {
      "title": "数组左移一位 · 2",
      "difficulty": "基础",
      "prompt": "把数组 [10, 20, 30, 40] 左移一位后输出，数字之间用空格分隔。",
      "target": "20 30 40 10",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "array",
        "for"
      ],
      "hint": "保存首元素，依次前移。",
      "id": "jsc172"
    },
    {
      "title": "数组左移一位 · 3",
      "difficulty": "基础",
      "prompt": "把数组 [7, 8, 9] 左移一位后输出，数字之间用空格分隔。",
      "target": "8 9 7",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "array",
        "for"
      ],
      "hint": "保存首元素，依次前移。",
      "id": "jsc173"
    },
    {
      "title": "数组左移一位 · 4",
      "difficulty": "基础",
      "prompt": "把数组 [5, 5, 1] 左移一位后输出，数字之间用空格分隔。",
      "target": "5 1 5",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "array",
        "for"
      ],
      "hint": "保存首元素，依次前移。",
      "id": "jsc174"
    },
    {
      "title": "数组左移一位 · 5",
      "difficulty": "基础",
      "prompt": "把数组 [2, 4, 6, 8, 10] 左移一位后输出，数字之间用空格分隔。",
      "target": "4 6 8 10 2",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "array",
        "for"
      ],
      "hint": "保存首元素，依次前移。",
      "id": "jsc175"
    },
    {
      "title": "数组右移一位 · 1",
      "difficulty": "基础",
      "prompt": "把数组 [1, 2, 3, 4, 5] 右移一位后输出，数字之间用空格分隔。",
      "target": "5 1 2 3 4",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "array",
        "for"
      ],
      "hint": "保存末元素，依次后移。",
      "id": "jsc176"
    },
    {
      "title": "数组右移一位 · 2",
      "difficulty": "基础",
      "prompt": "把数组 [10, 20, 30, 40] 右移一位后输出，数字之间用空格分隔。",
      "target": "40 10 20 30",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "array",
        "for"
      ],
      "hint": "保存末元素，依次后移。",
      "id": "jsc177"
    },
    {
      "title": "数组右移一位 · 3",
      "difficulty": "基础",
      "prompt": "把数组 [7, 8, 9] 右移一位后输出，数字之间用空格分隔。",
      "target": "9 7 8",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "array",
        "for"
      ],
      "hint": "保存末元素，依次后移。",
      "id": "jsc178"
    },
    {
      "title": "数组右移一位 · 4",
      "difficulty": "基础",
      "prompt": "把数组 [5, 5, 1] 右移一位后输出，数字之间用空格分隔。",
      "target": "1 5 5",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "array",
        "for"
      ],
      "hint": "保存末元素，依次后移。",
      "id": "jsc179"
    },
    {
      "title": "数组右移一位 · 5",
      "difficulty": "基础",
      "prompt": "把数组 [2, 4, 6, 8, 10] 右移一位后输出，数字之间用空格分隔。",
      "target": "10 2 4 6 8",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "array",
        "for"
      ],
      "hint": "保存末元素，依次后移。",
      "id": "jsc180"
    },
    {
      "title": "数组交集 · 1",
      "difficulty": "基础",
      "prompt": "输出数组 [1, 2, 3, 4] 和 [3, 4, 5] 的交集（去重、升序），数字之间用空格分隔。",
      "target": "3 4",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "array",
        "set"
      ],
      "hint": "取共同元素后去重排序。",
      "id": "jsc181"
    },
    {
      "title": "数组交集 · 2",
      "difficulty": "基础",
      "prompt": "输出数组 [9, 1, 8] 和 [1, 9, 2] 的交集（去重、升序），数字之间用空格分隔。",
      "target": "1 9",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "array",
        "set"
      ],
      "hint": "取共同元素后去重排序。",
      "id": "jsc182"
    },
    {
      "title": "数组交集 · 3",
      "difficulty": "基础",
      "prompt": "输出数组 [2, 4, 6] 和 [4, 6, 8] 的交集（去重、升序），数字之间用空格分隔。",
      "target": "4 6",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "array",
        "set"
      ],
      "hint": "取共同元素后去重排序。",
      "id": "jsc183"
    },
    {
      "title": "数组交集 · 4",
      "difficulty": "基础",
      "prompt": "输出数组 [1, 1, 2] 和 [1, 2, 2] 的交集（去重、升序），数字之间用空格分隔。",
      "target": "1 2",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "array",
        "set"
      ],
      "hint": "取共同元素后去重排序。",
      "id": "jsc184"
    },
    {
      "title": "数组交集 · 5",
      "difficulty": "基础",
      "prompt": "输出数组 [5, 7, 9] 和 [7, 9, 11] 的交集（去重、升序），数字之间用空格分隔。",
      "target": "7 9",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "array",
        "set"
      ],
      "hint": "取共同元素后去重排序。",
      "id": "jsc185"
    },
    {
      "title": "数组并集 · 1",
      "difficulty": "基础",
      "prompt": "输出数组 [1, 2, 3] 和 [3, 4, 5] 的并集（去重、升序），数字之间用空格分隔。",
      "target": "1 2 3 4 5",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "array",
        "set"
      ],
      "hint": "合并后去重排序。",
      "id": "jsc186"
    },
    {
      "title": "数组并集 · 2",
      "difficulty": "基础",
      "prompt": "输出数组 [9, 1] 和 [1, 8, 9] 的并集（去重、升序），数字之间用空格分隔。",
      "target": "1 8 9",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "array",
        "set"
      ],
      "hint": "合并后去重排序。",
      "id": "jsc187"
    },
    {
      "title": "数组并集 · 3",
      "difficulty": "基础",
      "prompt": "输出数组 [2, 4] 和 [6, 8] 的并集（去重、升序），数字之间用空格分隔。",
      "target": "2 4 6 8",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "array",
        "set"
      ],
      "hint": "合并后去重排序。",
      "id": "jsc188"
    },
    {
      "title": "数组并集 · 4",
      "difficulty": "基础",
      "prompt": "输出数组 [1, 1] 和 [1, 2] 的并集（去重、升序），数字之间用空格分隔。",
      "target": "1 2",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "array",
        "set"
      ],
      "hint": "合并后去重排序。",
      "id": "jsc189"
    },
    {
      "title": "数组并集 · 5",
      "difficulty": "基础",
      "prompt": "输出数组 [5, 3] 和 [3, 7] 的并集（去重、升序），数字之间用空格分隔。",
      "target": "3 5 7",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "array",
        "set"
      ],
      "hint": "合并后去重排序。",
      "id": "jsc190"
    },
    {
      "title": "中位数 · 1",
      "difficulty": "基础",
      "prompt": "输出数组 [1, 3, 5, 7, 9] 的中位数（整数）。",
      "target": "5",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "array",
        "sort"
      ],
      "hint": "排序后取中间元素。",
      "id": "jsc191"
    },
    {
      "title": "中位数 · 2",
      "difficulty": "基础",
      "prompt": "输出数组 [2, 4, 6, 8, 10] 的中位数（整数）。",
      "target": "6",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "array",
        "sort"
      ],
      "hint": "排序后取中间元素。",
      "id": "jsc192"
    },
    {
      "title": "中位数 · 3",
      "difficulty": "基础",
      "prompt": "输出数组 [9, 1, 5] 的中位数（整数）。",
      "target": "5",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "array",
        "sort"
      ],
      "hint": "排序后取中间元素。",
      "id": "jsc193"
    },
    {
      "title": "中位数 · 4",
      "difficulty": "基础",
      "prompt": "输出数组 [7, 3, 1, 5, 9] 的中位数（整数）。",
      "target": "5",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "array",
        "sort"
      ],
      "hint": "排序后取中间元素。",
      "id": "jsc194"
    },
    {
      "title": "中位数 · 5",
      "difficulty": "基础",
      "prompt": "输出数组 [4, 4, 4] 的中位数（整数）。",
      "target": "4",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "array",
        "sort"
      ],
      "hint": "排序后取中间元素。",
      "id": "jsc195"
    },
    {
      "title": "区间求和 · 1",
      "difficulty": "基础",
      "prompt": "数组 [1, 2, 3, 4, 5]，求下标 1 到 3（含）的元素和。",
      "target": "9",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "array"
      ],
      "hint": "区间为 2+3+4。",
      "id": "jsc196"
    },
    {
      "title": "区间求和 · 2",
      "difficulty": "基础",
      "prompt": "数组 [10, 20, 30, 40, 50]，求下标 0 到 2（含）的元素和。",
      "target": "60",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "array"
      ],
      "hint": "区间为 10+20+30。",
      "id": "jsc197"
    },
    {
      "title": "区间求和 · 3",
      "difficulty": "基础",
      "prompt": "数组 [2, 4, 6, 8]，求下标 2 到 3（含）的元素和。",
      "target": "14",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "array"
      ],
      "hint": "区间为 6+8。",
      "id": "jsc198"
    },
    {
      "title": "区间求和 · 4",
      "difficulty": "基础",
      "prompt": "数组 [5, 1, 9, 3]，求下标 0 到 3（含）的元素和。",
      "target": "18",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "array"
      ],
      "hint": "区间为全部元素。",
      "id": "jsc199"
    },
    {
      "title": "区间求和 · 5",
      "difficulty": "基础",
      "prompt": "数组 [7, 7, 7, 7]，求下标 1 到 2（含）的元素和。",
      "target": "14",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "array"
      ],
      "hint": "区间为 7+7。",
      "id": "jsc200"
    },
    {
      "title": "乘法表一行 · 1",
      "difficulty": "入门",
      "prompt": "输出 3 的乘法表前 5 行，每行格式为 \"3 * i = 结果\"，i 从 1 到 5。",
      "target": "3 * 1 = 3\n3 * 2 = 6\n3 * 3 = 9\n3 * 4 = 12\n3 * 5 = 15",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "format"
      ],
      "hint": "循环 i=1..5，按格式输出。",
      "id": "jsc201"
    },
    {
      "title": "乘法表一行 · 2",
      "difficulty": "入门",
      "prompt": "输出 4 的乘法表前 4 行，每行格式为 \"4 * i = 结果\"，i 从 1 到 4。",
      "target": "4 * 1 = 4\n4 * 2 = 8\n4 * 3 = 12\n4 * 4 = 16",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "format"
      ],
      "hint": "循环 i=1..4，按格式输出。",
      "id": "jsc202"
    },
    {
      "title": "乘法表一行 · 3",
      "difficulty": "入门",
      "prompt": "输出 5 的乘法表前 3 行，每行格式为 \"5 * i = 结果\"，i 从 1 到 3。",
      "target": "5 * 1 = 5\n5 * 2 = 10\n5 * 3 = 15",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "format"
      ],
      "hint": "循环 i=1..3，按格式输出。",
      "id": "jsc203"
    },
    {
      "title": "乘法表一行 · 4",
      "difficulty": "入门",
      "prompt": "输出 6 的乘法表前 5 行，每行格式为 \"6 * i = 结果\"，i 从 1 到 5。",
      "target": "6 * 1 = 6\n6 * 2 = 12\n6 * 3 = 18\n6 * 4 = 24\n6 * 5 = 30",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "format"
      ],
      "hint": "循环 i=1..5，按格式输出。",
      "id": "jsc204"
    },
    {
      "title": "乘法表一行 · 5",
      "difficulty": "入门",
      "prompt": "输出 7 的乘法表前 2 行，每行格式为 \"7 * i = 结果\"，i 从 1 到 2。",
      "target": "7 * 1 = 7\n7 * 2 = 14",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "format"
      ],
      "hint": "循环 i=1..2，按格式输出。",
      "id": "jsc205"
    },
    {
      "title": "完全平方数 · 1",
      "difficulty": "基础",
      "prompt": "判断 49 是否为完全平方数，输出 true 或 false。",
      "target": "true",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "if",
        "math"
      ],
      "hint": "检查是否存在整数平方等于 n。",
      "id": "jsc206"
    },
    {
      "title": "完全平方数 · 2",
      "difficulty": "基础",
      "prompt": "判断 50 是否为完全平方数，输出 true 或 false。",
      "target": "false",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "if",
        "math"
      ],
      "hint": "检查是否存在整数平方等于 n。",
      "id": "jsc207"
    },
    {
      "title": "完全平方数 · 3",
      "difficulty": "基础",
      "prompt": "判断 81 是否为完全平方数，输出 true 或 false。",
      "target": "true",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "if",
        "math"
      ],
      "hint": "检查是否存在整数平方等于 n。",
      "id": "jsc208"
    },
    {
      "title": "完全平方数 · 4",
      "difficulty": "基础",
      "prompt": "判断 10 是否为完全平方数，输出 true 或 false。",
      "target": "false",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "if",
        "math"
      ],
      "hint": "检查是否存在整数平方等于 n。",
      "id": "jsc209"
    },
    {
      "title": "完全平方数 · 5",
      "difficulty": "基础",
      "prompt": "判断 144 是否为完全平方数，输出 true 或 false。",
      "target": "true",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "if",
        "math"
      ],
      "hint": "检查是否存在整数平方等于 n。",
      "id": "jsc210"
    },
    {
      "title": "数字乘积 · 1",
      "difficulty": "基础",
      "prompt": "输出整数 1234 的各位数字乘积。",
      "target": "24",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "while",
        "digit"
      ],
      "hint": "1*2*3*4=24。",
      "id": "jsc211"
    },
    {
      "title": "数字乘积 · 2",
      "difficulty": "基础",
      "prompt": "输出整数 505 的各位数字乘积。",
      "target": "0",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "while",
        "digit"
      ],
      "hint": "含 0 时乘积为 0。",
      "id": "jsc212"
    },
    {
      "title": "数字乘积 · 3",
      "difficulty": "基础",
      "prompt": "输出整数 72 的各位数字乘积。",
      "target": "14",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "while",
        "digit"
      ],
      "hint": "7*2=14。",
      "id": "jsc213"
    },
    {
      "title": "数字乘积 · 4",
      "difficulty": "基础",
      "prompt": "输出整数 999 的各位数字乘积。",
      "target": "729",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "while",
        "digit"
      ],
      "hint": "9*9*9=729。",
      "id": "jsc214"
    },
    {
      "title": "数字乘积 · 5",
      "difficulty": "基础",
      "prompt": "输出整数 306 的各位数字乘积。",
      "target": "0",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "while",
        "digit"
      ],
      "hint": "含 0 时乘积为 0。",
      "id": "jsc215"
    },
    {
      "title": "最长单词 · 1",
      "difficulty": "基础",
      "prompt": "输出字符串 \"java code arena\" 中最长的单词。",
      "target": "arena",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "split",
        "string"
      ],
      "hint": "按空格分割，比较长度。",
      "id": "jsc216"
    },
    {
      "title": "最长单词 · 2",
      "difficulty": "基础",
      "prompt": "输出字符串 \"hello world\" 中最长的单词。",
      "target": "hello",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "split",
        "string"
      ],
      "hint": "按空格分割，比较长度。",
      "id": "jsc217"
    },
    {
      "title": "最长单词 · 3",
      "difficulty": "基础",
      "prompt": "输出字符串 \"a bb ccc\" 中最长的单词。",
      "target": "ccc",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "split",
        "string"
      ],
      "hint": "按空格分割，比较长度。",
      "id": "jsc218"
    },
    {
      "title": "最长单词 · 4",
      "difficulty": "基础",
      "prompt": "输出字符串 \"one two three\" 中最长的单词。",
      "target": "three",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "split",
        "string"
      ],
      "hint": "按空格分割，比较长度。",
      "id": "jsc219"
    },
    {
      "title": "最长单词 · 5",
      "difficulty": "基础",
      "prompt": "输出字符串 \"same size\" 中最长的单词（长度相同取第一个）。",
      "target": "same",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "split",
        "string"
      ],
      "hint": "按空格分割，比较长度。",
      "id": "jsc220"
    },
    {
      "title": "首字母大写 · 1",
      "difficulty": "基础",
      "prompt": "把字符串 \"hello world\" 中每个单词首字母大写后输出。",
      "target": "Hello World",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "split",
        "string"
      ],
      "hint": "按空格分割，处理首字符。",
      "id": "jsc221"
    },
    {
      "title": "首字母大写 · 2",
      "difficulty": "基础",
      "prompt": "把字符串 \"java arena\" 中每个单词首字母大写后输出。",
      "target": "Java Arena",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "split",
        "string"
      ],
      "hint": "按空格分割，处理首字符。",
      "id": "jsc222"
    },
    {
      "title": "首字母大写 · 3",
      "difficulty": "基础",
      "prompt": "把字符串 \"one two three\" 中每个单词首字母大写后输出。",
      "target": "One Two Three",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "split",
        "string"
      ],
      "hint": "按空格分割，处理首字符。",
      "id": "jsc223"
    },
    {
      "title": "首字母大写 · 4",
      "difficulty": "基础",
      "prompt": "把字符串 \"a b c\" 中每个单词首字母大写后输出。",
      "target": "A B C",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "split",
        "string"
      ],
      "hint": "按空格分割，处理首字符。",
      "id": "jsc224"
    },
    {
      "title": "首字母大写 · 5",
      "difficulty": "基础",
      "prompt": "把字符串 \"already Title\" 中每个单词首字母大写后输出。",
      "target": "Already Title",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "split",
        "string"
      ],
      "hint": "按空格分割，处理首字符。",
      "id": "jsc225"
    },
    {
      "title": "第二小的数 · 1",
      "difficulty": "基础",
      "prompt": "输出数组 [3, 1, 4, 1, 5] 中第二小的数（去重后）。",
      "target": "3",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "array",
        "sort"
      ],
      "hint": "先去重排序，再取第二个。",
      "id": "jsc226"
    },
    {
      "title": "第二小的数 · 2",
      "difficulty": "基础",
      "prompt": "输出数组 [9, 2, 7, 2] 中第二小的数（去重后）。",
      "target": "7",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "array",
        "sort"
      ],
      "hint": "先去重排序，再取第二个。",
      "id": "jsc227"
    },
    {
      "title": "第二小的数 · 3",
      "difficulty": "基础",
      "prompt": "输出数组 [5, 4, 3, 2] 中第二小的数（去重后）。",
      "target": "3",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "array",
        "sort"
      ],
      "hint": "先去重排序，再取第二个。",
      "id": "jsc228"
    },
    {
      "title": "第二小的数 · 4",
      "difficulty": "基础",
      "prompt": "输出数组 [1, 2, 3, 4] 中第二小的数（去重后）。",
      "target": "2",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "array",
        "sort"
      ],
      "hint": "先去重排序，再取第二个。",
      "id": "jsc229"
    },
    {
      "title": "第二小的数 · 5",
      "difficulty": "基础",
      "prompt": "输出数组 [8, 8, 2, 9] 中第二小的数（去重后）。",
      "target": "8",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "array",
        "sort"
      ],
      "hint": "先去重排序，再取第二个。",
      "id": "jsc230"
    },
    {
      "title": "数组是否升序 · 1",
      "difficulty": "基础",
      "prompt": "判断数组 [1, 2, 3, 4] 是否严格升序，输出 true 或 false。",
      "target": "true",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "array"
      ],
      "hint": "相邻元素逐个比较。",
      "id": "jsc231"
    },
    {
      "title": "数组是否升序 · 2",
      "difficulty": "基础",
      "prompt": "判断数组 [1, 3, 2, 4] 是否严格升序，输出 true 或 false。",
      "target": "false",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "array"
      ],
      "hint": "相邻元素逐个比较。",
      "id": "jsc232"
    },
    {
      "title": "数组是否升序 · 3",
      "difficulty": "基础",
      "prompt": "判断数组 [5, 5, 6] 是否严格升序，输出 true 或 false。",
      "target": "false",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "array"
      ],
      "hint": "严格升序不允许相等。",
      "id": "jsc233"
    },
    {
      "title": "数组是否升序 · 4",
      "difficulty": "基础",
      "prompt": "判断数组 [9, 10, 11] 是否严格升序，输出 true 或 false。",
      "target": "true",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "array"
      ],
      "hint": "相邻元素逐个比较。",
      "id": "jsc234"
    },
    {
      "title": "数组是否升序 · 5",
      "difficulty": "基础",
      "prompt": "判断数组 [2, 1] 是否严格升序，输出 true 或 false。",
      "target": "false",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "array"
      ],
      "hint": "相邻元素逐个比较。",
      "id": "jsc235"
    },
    {
      "title": "数组元素平方 · 1",
      "difficulty": "基础",
      "prompt": "把数组 [1, 2, 3, 4] 的每个元素平方后输出，数字之间用空格分隔。",
      "target": "1 4 9 16",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "array"
      ],
      "hint": "遍历元素并输出 n*n。",
      "id": "jsc236"
    },
    {
      "title": "数组元素平方 · 2",
      "difficulty": "基础",
      "prompt": "把数组 [2, 3, 4] 的每个元素平方后输出，数字之间用空格分隔。",
      "target": "4 9 16",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "array"
      ],
      "hint": "遍历元素并输出 n*n。",
      "id": "jsc237"
    },
    {
      "title": "数组元素平方 · 3",
      "difficulty": "基础",
      "prompt": "把数组 [5] 的每个元素平方后输出。",
      "target": "25",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "array"
      ],
      "hint": "遍历元素并输出 n*n。",
      "id": "jsc238"
    },
    {
      "title": "数组元素平方 · 4",
      "difficulty": "基础",
      "prompt": "把数组 [0, 1, 2] 的每个元素平方后输出，数字之间用空格分隔。",
      "target": "0 1 4",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "array"
      ],
      "hint": "遍历元素并输出 n*n。",
      "id": "jsc239"
    },
    {
      "title": "数组元素平方 · 5",
      "difficulty": "基础",
      "prompt": "把数组 [3, 6, 9] 的每个元素平方后输出，数字之间用空格分隔。",
      "target": "9 36 81",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "array"
      ],
      "hint": "遍历元素并输出 n*n。",
      "id": "jsc240"
    },
    {
      "title": "奇偶分组 · 1",
      "difficulty": "基础",
      "prompt": "把数组 [1, 2, 3, 4, 5, 6] 中的偶数和奇数分别输出，格式为 \"偶数: ...  奇数: ...\"。",
      "target": "偶数: 2 4 6  奇数: 1 3 5",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "array"
      ],
      "hint": "先收集偶数，再收集奇数。",
      "id": "jsc241"
    },
    {
      "title": "奇偶分组 · 2",
      "difficulty": "基础",
      "prompt": "把数组 [2, 4, 6] 中的偶数和奇数分别输出，格式为 \"偶数: ...  奇数: ...\"。",
      "target": "偶数: 2 4 6  奇数:",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "array"
      ],
      "hint": "没有奇数时冒号后为空。",
      "id": "jsc242"
    },
    {
      "title": "奇偶分组 · 3",
      "difficulty": "基础",
      "prompt": "把数组 [1, 3, 5] 中的偶数和奇数分别输出，格式为 \"偶数: ...  奇数: ...\"。",
      "target": "偶数:  奇数: 1 3 5",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "array"
      ],
      "hint": "没有偶数时冒号后为空。",
      "id": "jsc243"
    },
    {
      "title": "奇偶分组 · 4",
      "difficulty": "基础",
      "prompt": "把数组 [7, 8, 10, 11] 中的偶数和奇数分别输出，格式为 \"偶数: ...  奇数: ...\"。",
      "target": "偶数: 8 10  奇数: 7 11",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "array"
      ],
      "hint": "先收集偶数，再收集奇数。",
      "id": "jsc244"
    },
    {
      "title": "奇偶分组 · 5",
      "difficulty": "基础",
      "prompt": "把数组 [0, 1, 2, 3] 中的偶数和奇数分别输出，格式为 \"偶数: ...  奇数: ...\"。",
      "target": "偶数: 0 2  奇数: 1 3",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "for",
        "array"
      ],
      "hint": "0 按偶数处理。",
      "id": "jsc245"
    },
    {
      "title": "统计唯一元素 · 1",
      "difficulty": "基础",
      "prompt": "统计数组 [1, 2, 2, 3, 3, 3] 中不同元素的个数，输出一个整数。",
      "target": "3",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "set",
        "array"
      ],
      "hint": "使用集合去重后计数。",
      "id": "jsc246"
    },
    {
      "title": "统计唯一元素 · 2",
      "difficulty": "基础",
      "prompt": "统计数组 [1, 1, 1] 中不同元素的个数，输出一个整数。",
      "target": "1",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "set",
        "array"
      ],
      "hint": "使用集合去重后计数。",
      "id": "jsc247"
    },
    {
      "title": "统计唯一元素 · 3",
      "difficulty": "基础",
      "prompt": "统计数组 [5, 4, 3, 2, 1] 中不同元素的个数，输出一个整数。",
      "target": "5",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "set",
        "array"
      ],
      "hint": "使用集合去重后计数。",
      "id": "jsc248"
    },
    {
      "title": "统计唯一元素 · 4",
      "difficulty": "基础",
      "prompt": "统计数组 [2, 2, 4, 4, 6] 中不同元素的个数，输出一个整数。",
      "target": "3",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "set",
        "array"
      ],
      "hint": "使用集合去重后计数。",
      "id": "jsc249"
    },
    {
      "title": "统计唯一元素 · 5",
      "difficulty": "基础",
      "prompt": "统计数组 [0, 0, 1, 1, 2] 中不同元素的个数，输出一个整数。",
      "target": "3",
      "starter": "// 在这里写代码\n",
      "keywords": [
        "set",
        "array"
      ],
      "hint": "使用集合去重后计数。",
      "id": "jsc250"
    },
    {
      "title": "修复数组越界 · 1",
      "difficulty": "基础",
      "prompt": "修复下面的 JavaScript 代码：数组为 [1, 2, 3, 4]，计算所有元素之和。 循环边界多走了一格，导致访问越界或结果错误。修复后输出数组元素之和。",
      "target": "10",
      "starter": "const nums = [1, 2, 3, 4];\nlet sum = 0;\nfor (let i = 0; i <= nums.length; i++) {\n    sum += nums[i];\n}\nconsole.log(sum);",
      "keywords": [
        "for",
        "length"
      ],
      "hint": "循环条件应停在数组长度之前，不要把长度下标也访问了。",
      "id": "jsc251",
      "required": [
        "i < nums.length"
      ]
    },
    {
      "title": "修复数组越界 · 2",
      "difficulty": "基础",
      "prompt": "修复下面的 JavaScript 代码：数组为 [5, 10, 15]，计算所有元素之和。 循环边界多走了一格，导致访问越界或结果错误。修复后输出数组元素之和。",
      "target": "30",
      "starter": "const nums = [5, 10, 15];\nlet sum = 0;\nfor (let i = 0; i <= nums.length; i++) {\n    sum += nums[i];\n}\nconsole.log(sum);",
      "keywords": [
        "for",
        "length"
      ],
      "hint": "循环条件应停在数组长度之前，不要把长度下标也访问了。",
      "id": "jsc252",
      "required": [
        "i < nums.length"
      ]
    },
    {
      "title": "修复数组越界 · 3",
      "difficulty": "基础",
      "prompt": "修复下面的 JavaScript 代码：数组为 [2, 4]，计算所有元素之和。 循环边界多走了一格，导致访问越界或结果错误。修复后输出数组元素之和。",
      "target": "6",
      "starter": "const nums = [2, 4];\nlet sum = 0;\nfor (let i = 0; i <= nums.length; i++) {\n    sum += nums[i];\n}\nconsole.log(sum);",
      "keywords": [
        "for",
        "length"
      ],
      "hint": "循环条件应停在数组长度之前，不要把长度下标也访问了。",
      "id": "jsc253",
      "required": [
        "i < nums.length"
      ]
    },
    {
      "title": "修复数组越界 · 4",
      "difficulty": "基础",
      "prompt": "修复下面的 JavaScript 代码：数组为 [7]，计算所有元素之和。 循环边界多走了一格，导致访问越界或结果错误。修复后输出数组元素之和。",
      "target": "7",
      "starter": "const nums = [7];\nlet sum = 0;\nfor (let i = 0; i <= nums.length; i++) {\n    sum += nums[i];\n}\nconsole.log(sum);",
      "keywords": [
        "for",
        "length"
      ],
      "hint": "循环条件应停在数组长度之前，不要把长度下标也访问了。",
      "id": "jsc254",
      "required": [
        "i < nums.length"
      ]
    },
    {
      "title": "修复数组越界 · 5",
      "difficulty": "基础",
      "prompt": "修复下面的 JavaScript 代码：数组为 []，计算所有元素之和。 循环边界多走了一格，导致访问越界或结果错误。修复后输出数组元素之和。",
      "target": "0",
      "starter": "const nums = [];\nlet sum = 0;\nfor (let i = 0; i <= nums.length; i++) {\n    sum += nums[i];\n}\nconsole.log(sum);",
      "keywords": [
        "for",
        "length"
      ],
      "hint": "循环条件应停在数组长度之前，不要把长度下标也访问了。",
      "id": "jsc255",
      "required": [
        "i < nums.length"
      ]
    },
    {
      "title": "修复整数除法 · 1",
      "difficulty": "基础",
      "prompt": "修复下面的 JavaScript 代码：输入 a=3、b=2，输出 (a+b)/2 的精确值。 两个整数相除后需要保留小数，但当前结果被截断。修复后输出正确平均数。",
      "target": "2.5",
      "starter": "const a = 3;\nconst b = 2;\nconst avg = Math.floor((a + b) / 2);\nconsole.log(avg);",
      "keywords": [
        "double",
        "/"
      ],
      "hint": "改用浮点除法，或先把一个操作数转成浮点数。",
      "id": "jsc256"
    },
    {
      "title": "修复整数除法 · 2",
      "difficulty": "基础",
      "prompt": "修复下面的 JavaScript 代码：输入 a=7、b=4，输出 (a+b)/2 的精确值。 两个整数相除后需要保留小数，但当前结果被截断。修复后输出正确平均数。",
      "target": "3.5",
      "starter": "const a = 7;\nconst b = 4;\nconst avg = Math.floor((a + b) / 2);\nconsole.log(avg);",
      "keywords": [
        "double",
        "/"
      ],
      "hint": "改用浮点除法，或先把一个操作数转成浮点数。",
      "id": "jsc257"
    },
    {
      "title": "修复整数除法 · 3",
      "difficulty": "基础",
      "prompt": "修复下面的 JavaScript 代码：输入 a=9、b=6，输出 (a+b)/2 的精确值。 两个整数相除后需要保留小数，但当前结果被截断。修复后输出正确平均数。",
      "target": "4.5",
      "starter": "const a = 9;\nconst b = 6;\nconst avg = Math.floor((a + b) / 2);\nconsole.log(avg);",
      "keywords": [
        "double",
        "/"
      ],
      "hint": "改用浮点除法，或先把一个操作数转成浮点数。",
      "id": "jsc258"
    },
    {
      "title": "修复整数除法 · 4",
      "difficulty": "基础",
      "prompt": "修复下面的 JavaScript 代码：输入 a=5、b=8，输出 (a+b)/2 的精确值。 两个整数相除后需要保留小数，但当前结果被截断。修复后输出正确平均数。",
      "target": "6.5",
      "starter": "const a = 5;\nconst b = 8;\nconst avg = Math.floor((a + b) / 2);\nconsole.log(avg);",
      "keywords": [
        "double",
        "/"
      ],
      "hint": "改用浮点除法，或先把一个操作数转成浮点数。",
      "id": "jsc259"
    },
    {
      "title": "修复整数除法 · 5",
      "difficulty": "基础",
      "prompt": "修复下面的 JavaScript 代码：输入 a=11、b=10，输出 (a+b)/2 的精确值。 两个整数相除后需要保留小数，但当前结果被截断。修复后输出正确平均数。",
      "target": "10.5",
      "starter": "const a = 11;\nconst b = 10;\nconst avg = Math.floor((a + b) / 2);\nconsole.log(avg);",
      "keywords": [
        "double",
        "/"
      ],
      "hint": "改用浮点除法，或先把一个操作数转成浮点数。",
      "id": "jsc260"
    },
    {
      "title": "修复字符串比较 · 1",
      "difficulty": "基础",
      "prompt": "修复下面的 JavaScript 代码：变量 s 的内容为 'yes'，判断它是否等于 \"yes\"，输出 allowed 或 denied。 字符串内容比较写成了引用/赋值比较，导致分支判断错误。修复后按内容判断。",
      "target": "allowed",
      "starter": "let s = \"yes\";\nif (s = \"yes\") {\n    console.log(\"allowed\");\n} else {\n    console.log(\"denied\");\n}",
      "keywords": [
        "equals",
        "==="
      ],
      "hint": "按语言选择内容比较：equals、==、compare 或 ===。",
      "id": "jsc261",
      "required": [
        "==="
      ]
    },
    {
      "title": "修复字符串比较 · 2",
      "difficulty": "基础",
      "prompt": "修复下面的 JavaScript 代码：变量 s 的内容为 'no'，判断它是否等于 \"yes\"，输出 allowed 或 denied。 字符串内容比较写成了引用/赋值比较，导致分支判断错误。修复后按内容判断。",
      "target": "denied",
      "starter": "let s = \"no\";\nif (s = \"yes\") {\n    console.log(\"allowed\");\n} else {\n    console.log(\"denied\");\n}",
      "keywords": [
        "equals",
        "==="
      ],
      "hint": "按语言选择内容比较：equals、==、compare 或 ===。",
      "id": "jsc262",
      "required": [
        "==="
      ]
    },
    {
      "title": "修复字符串比较 · 3",
      "difficulty": "基础",
      "prompt": "修复下面的 JavaScript 代码：变量 s 的内容为 'YES'，判断它是否等于 \"yes\"，输出 allowed 或 denied。 字符串内容比较写成了引用/赋值比较，导致分支判断错误。修复后按内容判断。",
      "target": "denied",
      "starter": "let s = \"YES\";\nif (s = \"yes\") {\n    console.log(\"allowed\");\n} else {\n    console.log(\"denied\");\n}",
      "keywords": [
        "equals",
        "==="
      ],
      "hint": "按语言选择内容比较：equals、==、compare 或 ===。",
      "id": "jsc263",
      "required": [
        "==="
      ]
    },
    {
      "title": "修复字符串比较 · 4",
      "difficulty": "基础",
      "prompt": "修复下面的 JavaScript 代码：变量 s 的内容为 'yeah'，判断它是否等于 \"yes\"，输出 allowed 或 denied。 字符串内容比较写成了引用/赋值比较，导致分支判断错误。修复后按内容判断。",
      "target": "denied",
      "starter": "let s = \"yeah\";\nif (s = \"yes\") {\n    console.log(\"allowed\");\n} else {\n    console.log(\"denied\");\n}",
      "keywords": [
        "equals",
        "==="
      ],
      "hint": "按语言选择内容比较：equals、==、compare 或 ===。",
      "id": "jsc264",
      "required": [
        "==="
      ]
    },
    {
      "title": "修复字符串比较 · 5",
      "difficulty": "基础",
      "prompt": "修复下面的 JavaScript 代码：变量 s 的内容为 ''，判断它是否等于 \"yes\"，输出 allowed 或 denied。 字符串内容比较写成了引用/赋值比较，导致分支判断错误。修复后按内容判断。",
      "target": "denied",
      "starter": "let s = \"\";\nif (s = \"yes\") {\n    console.log(\"allowed\");\n} else {\n    console.log(\"denied\");\n}",
      "keywords": [
        "equals",
        "==="
      ],
      "hint": "按语言选择内容比较：equals、==、compare 或 ===。",
      "id": "jsc265",
      "required": [
        "==="
      ]
    },
    {
      "title": "修复空值访问 · 1",
      "difficulty": "基础",
      "prompt": "修复下面的 JavaScript 代码：变量 name 的值为 None，按大小写不敏感匹配 ada，输出 match；空值或空白输出 guest；其他输出 other。 没有先判断空值就访问成员，空输入时会崩溃。修复后按规则输出 guest/match/other。",
      "target": "guest",
      "starter": "let name = null;\nif (name.toLowerCase() === \"ada\") {\n    console.log(\"match\");\n} else if (!name.trim()) {\n    console.log(\"guest\");\n} else {\n    console.log(\"other\");\n}",
      "keywords": [
        "null",
        "if"
      ],
      "hint": "先判断空值，再访问字符串成员。",
      "id": "jsc266",
      "required": [
        "name == null",
        "name === null",
        "name != null"
      ]
    },
    {
      "title": "修复空值访问 · 2",
      "difficulty": "基础",
      "prompt": "修复下面的 JavaScript 代码：变量 name 的值为 'Ada'，按大小写不敏感匹配 ada，输出 match；空值或空白输出 guest；其他输出 other。 没有先判断空值就访问成员，空输入时会崩溃。修复后按规则输出 guest/match/other。",
      "target": "match",
      "starter": "let name = \"Ada\";\nif (name.toLowerCase() === \"ada\") {\n    console.log(\"match\");\n} else if (!name.trim()) {\n    console.log(\"guest\");\n} else {\n    console.log(\"other\");\n}",
      "keywords": [
        "null",
        "if"
      ],
      "hint": "先判断空值，再访问字符串成员。",
      "id": "jsc267",
      "required": [
        "name == null",
        "name === null",
        "name != null"
      ]
    },
    {
      "title": "修复空值访问 · 3",
      "difficulty": "基础",
      "prompt": "修复下面的 JavaScript 代码：变量 name 的值为 'Grace'，按大小写不敏感匹配 ada，输出 match；空值或空白输出 guest；其他输出 other。 没有先判断空值就访问成员，空输入时会崩溃。修复后按规则输出 guest/match/other。",
      "target": "other",
      "starter": "let name = \"Grace\";\nif (name.toLowerCase() === \"ada\") {\n    console.log(\"match\");\n} else if (!name.trim()) {\n    console.log(\"guest\");\n} else {\n    console.log(\"other\");\n}",
      "keywords": [
        "null",
        "if"
      ],
      "hint": "先判断空值，再访问字符串成员。",
      "id": "jsc268",
      "required": [
        "name == null",
        "name === null",
        "name != null"
      ]
    },
    {
      "title": "修复空值访问 · 4",
      "difficulty": "基础",
      "prompt": "修复下面的 JavaScript 代码：变量 name 的值为 'ada'，按大小写不敏感匹配 ada，输出 match；空值或空白输出 guest；其他输出 other。 没有先判断空值就访问成员，空输入时会崩溃。修复后按规则输出 guest/match/other。",
      "target": "match",
      "starter": "let name = \"ada\";\nif (name.toLowerCase() === \"ada\") {\n    console.log(\"match\");\n} else if (!name.trim()) {\n    console.log(\"guest\");\n} else {\n    console.log(\"other\");\n}",
      "keywords": [
        "null",
        "if"
      ],
      "hint": "先判断空值，再访问字符串成员。",
      "id": "jsc269",
      "required": [
        "name == null",
        "name === null",
        "name != null"
      ]
    },
    {
      "title": "修复空值访问 · 5",
      "difficulty": "基础",
      "prompt": "修复下面的 JavaScript 代码：变量 name 的值为 ' '，按大小写不敏感匹配 ada，输出 match；空值或空白输出 guest；其他输出 other。 没有先判断空值就访问成员，空输入时会崩溃。修复后按规则输出 guest/match/other。",
      "target": "other",
      "starter": "let name = \" \";\nif (name.toLowerCase() === \"ada\") {\n    console.log(\"match\");\n} else if (!name.trim()) {\n    console.log(\"guest\");\n} else {\n    console.log(\"other\");\n}",
      "keywords": [
        "null",
        "if"
      ],
      "hint": "先判断空值，再访问字符串成员。",
      "id": "jsc270",
      "required": [
        "name == null",
        "name === null",
        "name != null"
      ]
    },
    {
      "title": "修复筛选条件 · 1",
      "difficulty": "基础",
      "prompt": "修复下面的 JavaScript 代码：数组为 [1, 2, 3, 4]，统计其中奇数的和。 循环里的奇偶条件写反了，当前统计的是偶数。修复后统计奇数和。",
      "target": "4",
      "starter": "const nums = [1, 2, 3, 4];\nlet sum = 0;\nfor (const n of nums) {\n    if (n % 2 !== 0) continue;\n    sum += n;\n}\nconsole.log(sum);",
      "keywords": [
        "if",
        "%"
      ],
      "hint": "跳过偶数应判断 n % 2 == 0。",
      "id": "jsc271"
    },
    {
      "title": "修复筛选条件 · 2",
      "difficulty": "基础",
      "prompt": "修复下面的 JavaScript 代码：数组为 [5, 6, 7]，统计其中奇数的和。 循环里的奇偶条件写反了，当前统计的是偶数。修复后统计奇数和。",
      "target": "12",
      "starter": "const nums = [5, 6, 7];\nlet sum = 0;\nfor (const n of nums) {\n    if (n % 2 !== 0) continue;\n    sum += n;\n}\nconsole.log(sum);",
      "keywords": [
        "if",
        "%"
      ],
      "hint": "跳过偶数应判断 n % 2 == 0。",
      "id": "jsc272"
    },
    {
      "title": "修复筛选条件 · 3",
      "difficulty": "基础",
      "prompt": "修复下面的 JavaScript 代码：数组为 [2, 4]，统计其中奇数的和。 循环里的奇偶条件写反了，当前统计的是偶数。修复后统计奇数和。",
      "target": "0",
      "starter": "const nums = [2, 4];\nlet sum = 0;\nfor (const n of nums) {\n    if (n % 2 !== 0) continue;\n    sum += n;\n}\nconsole.log(sum);",
      "keywords": [
        "if",
        "%"
      ],
      "hint": "跳过偶数应判断 n % 2 == 0。",
      "id": "jsc273"
    },
    {
      "title": "修复筛选条件 · 4",
      "difficulty": "基础",
      "prompt": "修复下面的 JavaScript 代码：数组为 [9]，统计其中奇数的和。 循环里的奇偶条件写反了，当前统计的是偶数。修复后统计奇数和。",
      "target": "9",
      "starter": "const nums = [9];\nlet sum = 0;\nfor (const n of nums) {\n    if (n % 2 !== 0) continue;\n    sum += n;\n}\nconsole.log(sum);",
      "keywords": [
        "if",
        "%"
      ],
      "hint": "跳过偶数应判断 n % 2 == 0。",
      "id": "jsc274"
    },
    {
      "title": "修复筛选条件 · 5",
      "difficulty": "基础",
      "prompt": "修复下面的 JavaScript 代码：数组为 [1, 3, 5]，统计其中奇数的和。 循环里的奇偶条件写反了，当前统计的是偶数。修复后统计奇数和。",
      "target": "9",
      "starter": "const nums = [1, 3, 5];\nlet sum = 0;\nfor (const n of nums) {\n    if (n % 2 !== 0) continue;\n    sum += n;\n}\nconsole.log(sum);",
      "keywords": [
        "if",
        "%"
      ],
      "hint": "跳过偶数应判断 n % 2 == 0。",
      "id": "jsc275"
    },
    {
      "title": "修复累加器复用 · 1",
      "difficulty": "基础",
      "prompt": "修复下面的 JavaScript 代码：分别对 [1, 2] 和 [10, 20] 调用求和函数，每次调用应独立计算。 累加变量在多次函数调用之间没有清空，第二次结果被污染。修复后每次调用独立计算。",
      "target": "3\n30",
      "starter": "let total = 0;\nfunction sumArr(nums) {\n    for (const n of nums) total += n;\n    return total;\n}\nconsole.log(sumArr([1, 2]));\nconsole.log(sumArr([10, 20]));",
      "keywords": [
        "static",
        "local"
      ],
      "hint": "把累加变量放到函数内部，每次调用重新开始。",
      "id": "jsc276"
    },
    {
      "title": "修复累加器复用 · 2",
      "difficulty": "基础",
      "prompt": "修复下面的 JavaScript 代码：分别对 [4, 5] 和 [2] 调用求和函数，每次调用应独立计算。 累加变量在多次函数调用之间没有清空，第二次结果被污染。修复后每次调用独立计算。",
      "target": "9\n2",
      "starter": "let total = 0;\nfunction sumArr(nums) {\n    for (const n of nums) total += n;\n    return total;\n}\nconsole.log(sumArr([4, 5]));\nconsole.log(sumArr([2]));",
      "keywords": [
        "static",
        "local"
      ],
      "hint": "把累加变量放到函数内部，每次调用重新开始。",
      "id": "jsc277"
    },
    {
      "title": "修复累加器复用 · 3",
      "difficulty": "基础",
      "prompt": "修复下面的 JavaScript 代码：分别对 [7] 和 [3, 3] 调用求和函数，每次调用应独立计算。 累加变量在多次函数调用之间没有清空，第二次结果被污染。修复后每次调用独立计算。",
      "target": "7\n6",
      "starter": "let total = 0;\nfunction sumArr(nums) {\n    for (const n of nums) total += n;\n    return total;\n}\nconsole.log(sumArr([7]));\nconsole.log(sumArr([3, 3]));",
      "keywords": [
        "static",
        "local"
      ],
      "hint": "把累加变量放到函数内部，每次调用重新开始。",
      "id": "jsc278"
    },
    {
      "title": "修复累加器复用 · 4",
      "difficulty": "基础",
      "prompt": "修复下面的 JavaScript 代码：分别对 [8, 1] 和 [4, 4] 调用求和函数，每次调用应独立计算。 累加变量在多次函数调用之间没有清空，第二次结果被污染。修复后每次调用独立计算。",
      "target": "9\n8",
      "starter": "let total = 0;\nfunction sumArr(nums) {\n    for (const n of nums) total += n;\n    return total;\n}\nconsole.log(sumArr([8, 1]));\nconsole.log(sumArr([4, 4]));",
      "keywords": [
        "static",
        "local"
      ],
      "hint": "把累加变量放到函数内部，每次调用重新开始。",
      "id": "jsc279"
    },
    {
      "title": "修复累加器复用 · 5",
      "difficulty": "基础",
      "prompt": "修复下面的 JavaScript 代码：分别对 [10, 10] 和 [5, 5] 调用求和函数，每次调用应独立计算。 累加变量在多次函数调用之间没有清空，第二次结果被污染。修复后每次调用独立计算。",
      "target": "20\n10",
      "starter": "let total = 0;\nfunction sumArr(nums) {\n    for (const n of nums) total += n;\n    return total;\n}\nconsole.log(sumArr([10, 10]));\nconsole.log(sumArr([5, 5]));",
      "keywords": [
        "static",
        "local"
      ],
      "hint": "把累加变量放到函数内部，每次调用重新开始。",
      "id": "jsc280"
    },
    {
      "title": "修复递归终止条件 · 1",
      "difficulty": "基础",
      "prompt": "修复下面的 JavaScript 代码：计算 3 的阶乘。 递归的基准情况返回了错误值，所有阶乘都变成 0。修复后返回正确阶乘。",
      "target": "6",
      "starter": "function fact(n) {\n    if (n <= 0) return 0;\n    return n * fact(n - 1);\n}\nconsole.log(fact(3));",
      "keywords": [
        "return",
        "if"
      ],
      "hint": "0 的阶乘应为 1。",
      "id": "jsc281",
      "required": [
        "return 1"
      ]
    },
    {
      "title": "修复递归终止条件 · 2",
      "difficulty": "基础",
      "prompt": "修复下面的 JavaScript 代码：计算 4 的阶乘。 递归的基准情况返回了错误值，所有阶乘都变成 0。修复后返回正确阶乘。",
      "target": "24",
      "starter": "function fact(n) {\n    if (n <= 0) return 0;\n    return n * fact(n - 1);\n}\nconsole.log(fact(4));",
      "keywords": [
        "return",
        "if"
      ],
      "hint": "0 的阶乘应为 1。",
      "id": "jsc282",
      "required": [
        "return 1"
      ]
    },
    {
      "title": "修复递归终止条件 · 3",
      "difficulty": "基础",
      "prompt": "修复下面的 JavaScript 代码：计算 5 的阶乘。 递归的基准情况返回了错误值，所有阶乘都变成 0。修复后返回正确阶乘。",
      "target": "120",
      "starter": "function fact(n) {\n    if (n <= 0) return 0;\n    return n * fact(n - 1);\n}\nconsole.log(fact(5));",
      "keywords": [
        "return",
        "if"
      ],
      "hint": "0 的阶乘应为 1。",
      "id": "jsc283",
      "required": [
        "return 1"
      ]
    },
    {
      "title": "修复递归终止条件 · 4",
      "difficulty": "基础",
      "prompt": "修复下面的 JavaScript 代码：计算 6 的阶乘。 递归的基准情况返回了错误值，所有阶乘都变成 0。修复后返回正确阶乘。",
      "target": "720",
      "starter": "function fact(n) {\n    if (n <= 0) return 0;\n    return n * fact(n - 1);\n}\nconsole.log(fact(6));",
      "keywords": [
        "return",
        "if"
      ],
      "hint": "0 的阶乘应为 1。",
      "id": "jsc284",
      "required": [
        "return 1"
      ]
    },
    {
      "title": "修复递归终止条件 · 5",
      "difficulty": "基础",
      "prompt": "修复下面的 JavaScript 代码：计算 7 的阶乘。 递归的基准情况返回了错误值，所有阶乘都变成 0。修复后返回正确阶乘。",
      "target": "5040",
      "starter": "function fact(n) {\n    if (n <= 0) return 0;\n    return n * fact(n - 1);\n}\nconsole.log(fact(7));",
      "keywords": [
        "return",
        "if"
      ],
      "hint": "0 的阶乘应为 1。",
      "id": "jsc285",
      "required": [
        "return 1"
      ]
    },
    {
      "title": "修复变量交换 · 1",
      "difficulty": "基础",
      "prompt": "修复下面的 JavaScript 代码：交换 a=8 与 b=3 的值。 交换两个变量时覆盖了原值，结果两个变量相同。修复后输出交换后的值。",
      "target": "3 8",
      "starter": "let a = 8;\nlet b = 3;\na = b;\nb = a;\nconsole.log(a + \" \" + b);",
      "keywords": [
        "temp",
        "swap"
      ],
      "hint": "先保存其中一个变量，或用临时变量。",
      "id": "jsc286",
      "required": [
        "temp",
        "[b, a]",
        "[b,a]"
      ]
    },
    {
      "title": "修复变量交换 · 2",
      "difficulty": "基础",
      "prompt": "修复下面的 JavaScript 代码：交换 a=2 与 b=9 的值。 交换两个变量时覆盖了原值，结果两个变量相同。修复后输出交换后的值。",
      "target": "9 2",
      "starter": "let a = 2;\nlet b = 9;\na = b;\nb = a;\nconsole.log(a + \" \" + b);",
      "keywords": [
        "temp",
        "swap"
      ],
      "hint": "先保存其中一个变量，或用临时变量。",
      "id": "jsc287",
      "required": [
        "temp",
        "[b, a]",
        "[b,a]"
      ]
    },
    {
      "title": "修复变量交换 · 3",
      "difficulty": "基础",
      "prompt": "修复下面的 JavaScript 代码：交换 a=7 与 b=7 的值。 交换两个变量时覆盖了原值，结果两个变量相同。修复后输出交换后的值。",
      "target": "7 7",
      "starter": "let a = 7;\nlet b = 7;\na = b;\nb = a;\nconsole.log(a + \" \" + b);",
      "keywords": [
        "temp",
        "swap"
      ],
      "hint": "先保存其中一个变量，或用临时变量。",
      "id": "jsc288",
      "required": [
        "temp",
        "[b, a]",
        "[b,a]"
      ]
    },
    {
      "title": "修复变量交换 · 4",
      "difficulty": "基础",
      "prompt": "修复下面的 JavaScript 代码：交换 a=10 与 b=1 的值。 交换两个变量时覆盖了原值，结果两个变量相同。修复后输出交换后的值。",
      "target": "1 10",
      "starter": "let a = 10;\nlet b = 1;\na = b;\nb = a;\nconsole.log(a + \" \" + b);",
      "keywords": [
        "temp",
        "swap"
      ],
      "hint": "先保存其中一个变量，或用临时变量。",
      "id": "jsc289",
      "required": [
        "temp",
        "[b, a]",
        "[b,a]"
      ]
    },
    {
      "title": "修复变量交换 · 5",
      "difficulty": "基础",
      "prompt": "修复下面的 JavaScript 代码：交换 a=4 与 b=6 的值。 交换两个变量时覆盖了原值，结果两个变量相同。修复后输出交换后的值。",
      "target": "6 4",
      "starter": "let a = 4;\nlet b = 6;\na = b;\nb = a;\nconsole.log(a + \" \" + b);",
      "keywords": [
        "temp",
        "swap"
      ],
      "hint": "先保存其中一个变量，或用临时变量。",
      "id": "jsc290",
      "required": [
        "temp",
        "[b, a]",
        "[b,a]"
      ]
    },
    {
      "title": "修复浮点比较 · 1",
      "difficulty": "基础",
      "prompt": "修复下面的 JavaScript 代码：判断 0.1 + 0.2 是否在误差范围内等于 0.3，输出 equal 或 not equal。 直接用 == 比较浮点数，因二进制误差走进了错误分支。修复后按误差范围判断。",
      "target": "equal",
      "starter": "const a = 0.1;\nconst b = 0.2;\nconst c = 0.3;\nconsole.log(a + b === c ? \"equal\" : \"not equal\");",
      "keywords": [
        "Math.abs",
        "epsilon"
      ],
      "hint": "用 abs(a+b-c) < 1e-9 判断。",
      "id": "jsc291",
      "required": [
        "Math.abs"
      ]
    },
    {
      "title": "修复浮点比较 · 2",
      "difficulty": "基础",
      "prompt": "修复下面的 JavaScript 代码：判断 0.2 + 0.4 是否在误差范围内等于 0.6，输出 equal 或 not equal。 直接用 == 比较浮点数，因二进制误差走进了错误分支。修复后按误差范围判断。",
      "target": "equal",
      "starter": "const a = 0.2;\nconst b = 0.4;\nconst c = 0.6;\nconsole.log(a + b === c ? \"equal\" : \"not equal\");",
      "keywords": [
        "Math.abs",
        "epsilon"
      ],
      "hint": "用 abs(a+b-c) < 1e-9 判断。",
      "id": "jsc292",
      "required": [
        "Math.abs"
      ]
    },
    {
      "title": "修复浮点比较 · 3",
      "difficulty": "基础",
      "prompt": "修复下面的 JavaScript 代码：判断 0.1 + 0.7 是否在误差范围内等于 0.8，输出 equal 或 not equal。 直接用 == 比较浮点数，因二进制误差走进了错误分支。修复后按误差范围判断。",
      "target": "equal",
      "starter": "const a = 0.1;\nconst b = 0.7;\nconst c = 0.8;\nconsole.log(a + b === c ? \"equal\" : \"not equal\");",
      "keywords": [
        "Math.abs",
        "epsilon"
      ],
      "hint": "用 abs(a+b-c) < 1e-9 判断。",
      "id": "jsc293",
      "required": [
        "Math.abs"
      ]
    },
    {
      "title": "修复浮点比较 · 4",
      "difficulty": "基础",
      "prompt": "修复下面的 JavaScript 代码：判断 0.3 + 0.6 是否在误差范围内等于 0.9，输出 equal 或 not equal。 直接用 == 比较浮点数，因二进制误差走进了错误分支。修复后按误差范围判断。",
      "target": "equal",
      "starter": "const a = 0.3;\nconst b = 0.6;\nconst c = 0.9;\nconsole.log(a + b === c ? \"equal\" : \"not equal\");",
      "keywords": [
        "Math.abs",
        "epsilon"
      ],
      "hint": "用 abs(a+b-c) < 1e-9 判断。",
      "id": "jsc294",
      "required": [
        "Math.abs"
      ]
    },
    {
      "title": "修复浮点比较 · 5",
      "difficulty": "基础",
      "prompt": "修复下面的 JavaScript 代码：判断 0.7 + 0.2 是否在误差范围内等于 0.9，输出 equal 或 not equal。 直接用 == 比较浮点数，因二进制误差走进了错误分支。修复后按误差范围判断。",
      "target": "equal",
      "starter": "const a = 0.7;\nconst b = 0.2;\nconst c = 0.9;\nconsole.log(a + b === c ? \"equal\" : \"not equal\");",
      "keywords": [
        "Math.abs",
        "epsilon"
      ],
      "hint": "用 abs(a+b-c) < 1e-9 判断。",
      "id": "jsc295",
      "required": [
        "Math.abs"
      ]
    },
    {
      "title": "修复拼接分隔符 · 1",
      "difficulty": "基础",
      "prompt": "修复下面的 JavaScript 代码：把 red、green、blue 用英文逗号连接，末尾不能多出逗号。 循环拼接字符串时多留了一个尾随逗号。修复后输出无尾逗号的连接结果。",
      "target": "red,green,blue",
      "starter": "const words = [red, green, blue];\nlet out = \"\";\nfor (const w of words) out += w + \",\";\nconsole.log(out);",
      "keywords": [
        "join",
        "if"
      ],
      "hint": "只在元素之间加分隔符，最后一个不加。",
      "id": "jsc296"
    },
    {
      "title": "修复拼接分隔符 · 2",
      "difficulty": "基础",
      "prompt": "修复下面的 JavaScript 代码：把 a、b 用英文逗号连接，末尾不能多出逗号。 循环拼接字符串时多留了一个尾随逗号。修复后输出无尾逗号的连接结果。",
      "target": "a,b",
      "starter": "const words = [a, b];\nlet out = \"\";\nfor (const w of words) out += w + \",\";\nconsole.log(out);",
      "keywords": [
        "join",
        "if"
      ],
      "hint": "只在元素之间加分隔符，最后一个不加。",
      "id": "jsc297"
    },
    {
      "title": "修复拼接分隔符 · 3",
      "difficulty": "基础",
      "prompt": "修复下面的 JavaScript 代码：把 x 用英文逗号连接，末尾不能多出逗号。 循环拼接字符串时多留了一个尾随逗号。修复后输出无尾逗号的连接结果。",
      "target": "x",
      "starter": "const words = [x];\nlet out = \"\";\nfor (const w of words) out += w + \",\";\nconsole.log(out);",
      "keywords": [
        "join",
        "if"
      ],
      "hint": "只在元素之间加分隔符，最后一个不加。",
      "id": "jsc298"
    },
    {
      "title": "修复拼接分隔符 · 4",
      "difficulty": "基础",
      "prompt": "修复下面的 JavaScript 代码：把 one、two、three、four 用英文逗号连接，末尾不能多出逗号。 循环拼接字符串时多留了一个尾随逗号。修复后输出无尾逗号的连接结果。",
      "target": "one,two,three,four",
      "starter": "const words = [one, two, three, four];\nlet out = \"\";\nfor (const w of words) out += w + \",\";\nconsole.log(out);",
      "keywords": [
        "join",
        "if"
      ],
      "hint": "只在元素之间加分隔符，最后一个不加。",
      "id": "jsc299"
    },
    {
      "title": "修复拼接分隔符 · 5",
      "difficulty": "基础",
      "prompt": "修复下面的 JavaScript 代码：把 你、我 用英文逗号连接，末尾不能多出逗号。 循环拼接字符串时多留了一个尾随逗号。修复后输出无尾逗号的连接结果。",
      "target": "你,我",
      "starter": "const words = [你, 我];\nlet out = \"\";\nfor (const w of words) out += w + \",\";\nconsole.log(out);",
      "keywords": [
        "join",
        "if"
      ],
      "hint": "只在元素之间加分隔符，最后一个不加。",
      "id": "jsc300"
    }
  ]
};

  const BOT_DIFFICULTIES = [
    { id: 'rookie', name: '入门', en: 'ROOKIE', color: '#8fd6c8', accuracy: 0.34, codeMin: 60, codeMax: 170, tick: 3200, ratingOffset: -180, desc: '节奏较慢，适合熟悉题型。' },
    { id: 'standard', name: '标准', en: 'STANDARD', color: '#e9c98b', accuracy: 0.56, codeMin: 110, codeMax: 230, tick: 2400, ratingOffset: 0, desc: '接近你的评分，正常压力。' },
    { id: 'veteran', name: '困难', en: 'VETERAN', color: '#a78bfa', accuracy: 0.76, codeMin: 170, codeMax: 270, tick: 1700, ratingOffset: 150, desc: '出手更快，需要稳定发挥。' },
    { id: 'aurora', name: '极光', en: 'MAX', color: '#b8ff7a', accuracy: 0.92, codeMin: 220, codeMax: 300, tick: 1100, ratingOffset: 300, desc: '极限镜像，几乎不失误。' }
  ];

  function botDifficulty(id) {
    const key = id && typeof id === 'object' ? id.id : id;
    return BOT_DIFFICULTIES.find(d => d.id === key) || BOT_DIFFICULTIES[1];
  }

  const SOUND_PACKS = [
    { id: 'default', name: '默认', en: 'Default', color: '#8BE9FD', desc: '干净的电子脉冲，第一套击杀音效。' },
    { id: 'sovereign', name: '天界神兵', en: 'Sovereign', color: '#E8C989', desc: '冰晶与圣殿钟声，冷静而锋利。' },
    { id: 'forsaken', name: '堕天遗武', en: 'Forsaken', color: '#B18CFF', desc: '暗紫回响，适合逆风翻盘。' },
    { id: 'evori', name: '艾沃里梦之翼', en: 'Evori Dreamwings', color: '#FF9BD2', desc: '梦翼振翅，轻盈的连杀节奏。' },
    { id: 'champions', name: '2021 全球冠军赛', en: 'Champions 2021', color: '#F5D36B', desc: '冠军赛场的金色号角。' },
    { id: 'gaia', name: "盖亚的复仇", en: "Gaia's Vengeance", color: '#9CFF8A', desc: '森林与大地之力，厚重而回响。' }
  ];

  const AVATARS = Array.from({ length: 8 }, (_, i) => `aurora-${i + 1}`);
  const CARDS = [
    { id: 'aurora', name: '极光', en: '极光' },
    { id: 'obsidian', name: '黑曜', en: 'Obsidian' },
    { id: 'jade', name: '玉', en: 'Jade' },
    { id: 'champagne', name: '香槟', en: 'Champagne' },
    { id: 'nebula', name: '星云', en: 'Nebula' },
    { id: 'ember', name: '余烬', en: 'Ember' }
  ];

  function hashSeed(seed) {
    const s = String(seed == null ? 'aurora' : seed);
    let h = 2166136261 >>> 0;
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function rng(seed) {
    let a = hashSeed(seed);
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function pickQuestions(language, quizType, seed, count) {
    const bank = QUIZ[language] || [];
    const filtered = bank.filter(q => quizType === 'mixed' || quizType === quizType ? true : true)
      .filter(q => quizType === 'mixed' || q.type === quizType);
    const pool = filtered.slice();
    const rand = rng(seed + ':' + language + ':' + quizType);
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    return pool.slice(0, count || 7);
  }
  function pickCode(language, seed, count) {
    const pool = (CODE[language] || []).slice();
    const rand = rng(seed + ':code:' + language);
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    return pool.slice(0, count || 3);
  }
  function language(id) { return LANGUAGES.find(l => l.id === id) || LANGUAGES[0]; }
  function soundPack(id) { return SOUND_PACKS.find(p => p.id === id) || SOUND_PACKS[0]; }
  function isImageData(value, max = 420000) {
    const s = String(value == null ? '' : value);
    return s.length > 0 && s.length <= max && /^data:image\/(?:png|jpeg|webp);base64,[A-Za-z0-9+/]+={0,2}$/.test(s);
  }
  function avatarPath(id, image) {
    // 只接受位图 data URL；SVG 可能携带脚本，不能作为用户头像直接渲染。
    return isImageData(image, 160000) ? String(image) : `assets/img/arena/avatars/${AVATARS.includes(id) ? id : 'aurora-1'}.svg`;
  }
  function cardImage(u) { return isImageData(u && u.cardImage, 420000) ? String(u.cardImage) : ''; }
  function killImage(pack, n) { const id = soundPack(pack).id; const k = Math.max(1, Math.min(5, Number(n) || 1)); return `assets/img/arena/kills/${id}-${k}.png`; }
  function packAudio(pack, n) { return `assets/audio/arena/${soundPack(pack).id}/${Math.max(1, Math.min(5, n))}.mp3`; }

  window.ArenaData = {
    LANGUAGES, MODES, QUIZ_TYPES, QUIZ, CODE, SOUND_PACKS, AVATARS, CARDS, BOT_DIFFICULTIES,
    pickQuestions, pickCode, language, soundPack, avatarPath, cardImage, isImageData, killImage, packAudio, hashSeed, rng, botDifficulty
  };
})();
