/* Arena data — 题库、代码题、视觉常量
 * 版本：z157 · 2026-12-02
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
      "type": "choice",
      "q": "执行以下代码，输出是：\nint a = 5; int b = 2;\nSystem.out.println(a + b);",
      "options": [
        "52",
        "8",
        "7",
        "6"
      ]
    },
    {
      "id": "j56",
      "type": "choice",
      "q": "执行以下代码，输出是：\nint a = 6; int b = 3;\nSystem.out.println(a + b);",
      "options": [
        "63",
        "10",
        "8",
        "9"
      ]
    },
    {
      "id": "j57",
      "type": "choice",
      "q": "执行以下代码，输出是：\nint a = 7; int b = 4;\nSystem.out.println(a + b);",
      "options": [
        "12",
        "10",
        "11",
        "74"
      ]
    },
    {
      "id": "j58",
      "type": "choice",
      "q": "执行以下代码，输出是：\nint a = 8; int b = 5;\nSystem.out.println(a + b);",
      "options": [
        "13",
        "12",
        "85",
        "14"
      ]
    },
    {
      "id": "j59",
      "type": "choice",
      "q": "执行以下代码，输出是：\nint a = 9; int b = 6;\nSystem.out.println(a * b);",
      "options": [
        "15",
        "54",
        "53",
        "55"
      ]
    },
    {
      "id": "j60",
      "type": "choice",
      "q": "执行以下代码，输出是：\nint a = 10; int b = 7;\nSystem.out.println(a * b);",
      "options": [
        "69",
        "17",
        "71",
        "70"
      ]
    },
    {
      "id": "j61",
      "type": "choice",
      "q": "执行以下代码，输出是：\nint a = 11; int b = 8;\nSystem.out.println(a * b);",
      "options": [
        "87",
        "89",
        "19",
        "88"
      ]
    },
    {
      "id": "j62",
      "type": "choice",
      "q": "执行以下代码，输出是：\nint a = 12; int b = 2;\nSystem.out.println(a * b);",
      "options": [
        "23",
        "25",
        "14",
        "24"
      ]
    },
    {
      "id": "j63",
      "type": "choice",
      "q": "执行以下代码，输出是：\nint a = 13; int b = 3;\nSystem.out.println(a / b);",
      "options": [
        "5",
        "16",
        "4",
        "3"
      ]
    },
    {
      "id": "j64",
      "type": "choice",
      "q": "执行以下代码，输出是：\nint a = 14; int b = 4;\nSystem.out.println(a / b);",
      "options": [
        "2",
        "3",
        "18",
        "4"
      ]
    },
    {
      "id": "j65",
      "type": "choice",
      "q": "执行以下代码，输出是：\nint a = 15; int b = 5;\nSystem.out.println(a / b);",
      "options": [
        "20",
        "2",
        "3",
        "4"
      ]
    },
    {
      "id": "j66",
      "type": "choice",
      "q": "执行以下代码，输出是：\nint a = 16; int b = 6;\nSystem.out.println(a / b);",
      "options": [
        "3",
        "1",
        "22",
        "2"
      ]
    },
    {
      "id": "j67",
      "type": "choice",
      "q": "执行以下代码，输出是：\nint a = 17; int b = 7;\nSystem.out.println(a % b);",
      "options": [
        "3",
        "4",
        "7",
        "2"
      ]
    },
    {
      "id": "j68",
      "type": "choice",
      "q": "执行以下代码，输出是：\nint a = 18; int b = 8;\nSystem.out.println(a % b);",
      "options": [
        "2",
        "1",
        "3",
        "8"
      ]
    },
    {
      "id": "j69",
      "type": "choice",
      "q": "执行以下代码，输出是：\nint a = 19; int b = 2;\nSystem.out.println(a % b);",
      "options": [
        "0",
        "3?",
        "2",
        "1"
      ]
    },
    {
      "id": "j70",
      "type": "choice",
      "q": "执行以下代码，输出是：\nint a = 20; int b = 3;\nSystem.out.println(a % b);",
      "options": [
        "3",
        "1",
        "3?",
        "2"
      ]
    },
    {
      "id": "j71",
      "type": "choice",
      "q": "执行以下代码，输出是：\nString s = \"xxxxxxxxxxxxxxxxxxxxx\";\nSystem.out.println(s.length());",
      "options": [
        "21",
        "0",
        "22",
        "20"
      ]
    },
    {
      "id": "j72",
      "type": "choice",
      "q": "执行以下代码，输出是：\nString s = \"xxxxxxxxxxxxxxxxxxxxxx\";\nSystem.out.println(s.length());",
      "options": [
        "0",
        "23",
        "22",
        "21"
      ]
    },
    {
      "id": "j73",
      "type": "choice",
      "q": "执行以下代码，输出是：\nString s = \"xxxxxxxxxxxxxxxxxxxxxxx\";\nSystem.out.println(s.length());",
      "options": [
        "24",
        "0",
        "22",
        "23"
      ]
    },
    {
      "id": "j74",
      "type": "choice",
      "q": "执行以下代码，输出是：\nString s = \"xxxxxxxxxxxxxxxxxxxxxxxx\";\nSystem.out.println(s.length());",
      "options": [
        "0",
        "24",
        "23",
        "25"
      ]
    },
    {
      "id": "j75",
      "type": "choice",
      "q": "执行以下代码，输出是：\nint i = 25;\nSystem.out.println(i++);",
      "options": [
        "24",
        "25",
        "0",
        "26"
      ]
    },
    {
      "id": "j76",
      "type": "choice",
      "q": "执行以下代码，输出是：\nint i = 26;\nSystem.out.println(i++);",
      "options": [
        "0",
        "26",
        "27",
        "25"
      ]
    },
    {
      "id": "j77",
      "type": "choice",
      "q": "执行以下代码，输出是：\nint i = 27;\nSystem.out.println(i++);",
      "options": [
        "26",
        "0",
        "28",
        "27"
      ]
    },
    {
      "id": "j78",
      "type": "choice",
      "q": "执行以下代码，输出是：\nint i = 28;\nSystem.out.println(i++);",
      "options": [
        "29",
        "28",
        "0",
        "27"
      ]
    },
    {
      "id": "j79",
      "type": "choice",
      "q": "执行以下代码，输出是：\nint i = 29;\nSystem.out.println(++i);",
      "options": [
        "29",
        "31",
        "30",
        "0"
      ]
    },
    {
      "id": "j80",
      "type": "choice",
      "q": "执行以下代码，输出是：\nint i = 30;\nSystem.out.println(++i);",
      "options": [
        "31",
        "32",
        "0",
        "30"
      ]
    },
    {
      "id": "j81",
      "type": "choice",
      "q": "执行以下代码，输出是：\nint i = 31;\nSystem.out.println(++i);",
      "options": [
        "33",
        "31",
        "0",
        "32"
      ]
    },
    {
      "id": "j82",
      "type": "choice",
      "q": "执行以下代码，输出是：\nint i = 32;\nSystem.out.println(++i);",
      "options": [
        "0",
        "34",
        "32",
        "33"
      ]
    },
    {
      "id": "j83",
      "type": "choice",
      "q": "执行以下代码，输出是：\nint[] a = new int[33];\nSystem.out.println(a.length);",
      "options": [
        "32",
        "0",
        "34",
        "33"
      ]
    },
    {
      "id": "j84",
      "type": "choice",
      "q": "执行以下代码，输出是：\nint[] a = new int[34];\nSystem.out.println(a.length);",
      "options": [
        "35",
        "34",
        "33",
        "0"
      ]
    },
    {
      "id": "j85",
      "type": "choice",
      "q": "执行以下代码，输出是：\nint[] a = new int[35];\nSystem.out.println(a.length);",
      "options": [
        "36",
        "34",
        "0",
        "35"
      ]
    },
    {
      "id": "j86",
      "type": "choice",
      "q": "执行以下代码，输出是：\nint[] a = new int[36];\nSystem.out.println(a.length);",
      "options": [
        "35",
        "0",
        "36",
        "37"
      ]
    },
    {
      "id": "j87",
      "type": "choice",
      "q": "执行以下代码，输出是：\nSystem.out.println(\"A\" + 37 + 6);",
      "options": [
        "43",
        "376",
        "A376",
        "A43"
      ]
    },
    {
      "id": "j88",
      "type": "choice",
      "q": "执行以下代码，输出是：\nSystem.out.println(\"A\" + 38 + 7);",
      "options": [
        "A45",
        "A387",
        "45",
        "387"
      ]
    },
    {
      "id": "j89",
      "type": "choice",
      "q": "执行以下代码，输出是：\nSystem.out.println(\"A\" + 39 + 8);",
      "options": [
        "47",
        "A398",
        "398",
        "A47"
      ]
    },
    {
      "id": "j90",
      "type": "choice",
      "q": "执行以下代码，输出是：\nSystem.out.println(\"A\" + 40 + 2);",
      "options": [
        "42",
        "A42",
        "A402",
        "402"
      ]
    },
    {
      "id": "j91",
      "type": "choice",
      "q": "执行以下代码，输出是：\nSystem.out.println(Math.max(41, 3));",
      "options": [
        "41",
        "42",
        "3",
        "0"
      ]
    },
    {
      "id": "j92",
      "type": "choice",
      "q": "执行以下代码，输出是：\nSystem.out.println(Math.max(42, 4));",
      "options": [
        "0",
        "42",
        "4",
        "43"
      ]
    },
    {
      "id": "j93",
      "type": "choice",
      "q": "执行以下代码，输出是：\nSystem.out.println(Math.max(43, 5));",
      "options": [
        "0",
        "43",
        "44",
        "5"
      ]
    },
    {
      "id": "j94",
      "type": "choice",
      "q": "执行以下代码，输出是：\nSystem.out.println(Math.max(44, 6));",
      "options": [
        "44",
        "6",
        "0",
        "45"
      ]
    },
    {
      "id": "j95",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nint a = 5; int b = 2;\nSystem.out.println(a + b);"
    },
    {
      "id": "j96",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nint a = 6; int b = 3;\nSystem.out.println(a + b);"
    },
    {
      "id": "j97",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nint a = 7; int b = 4;\nSystem.out.println(a + b);"
    },
    {
      "id": "j98",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nint a = 9; int b = 6;\nSystem.out.println(a * b);"
    },
    {
      "id": "j99",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nint a = 10; int b = 7;\nSystem.out.println(a * b);"
    },
    {
      "id": "j100",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nint a = 11; int b = 8;\nSystem.out.println(a * b);"
    },
    {
      "id": "j101",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nint a = 13; int b = 3;\nSystem.out.println(a / b);"
    },
    {
      "id": "j102",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nint a = 14; int b = 4;\nSystem.out.println(a / b);"
    },
    {
      "id": "j103",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nint a = 15; int b = 5;\nSystem.out.println(a / b);"
    },
    {
      "id": "j104",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nint a = 17; int b = 7;\nSystem.out.println(a % b);"
    },
    {
      "id": "j105",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nint a = 18; int b = 8;\nSystem.out.println(a % b);"
    },
    {
      "id": "j106",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nint a = 19; int b = 2;\nSystem.out.println(a % b);"
    },
    {
      "id": "j107",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nString s = \"xxxxxxxxxxxxxxxxxxxxx\";\nSystem.out.println(s.length());"
    },
    {
      "id": "j108",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nString s = \"xxxxxxxxxxxxxxxxxxxxxx\";\nSystem.out.println(s.length());"
    },
    {
      "id": "j109",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nString s = \"xxxxxxxxxxxxxxxxxxxxxxx\";\nSystem.out.println(s.length());"
    },
    {
      "id": "j110",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nint i = 25;\nSystem.out.println(i++);"
    },
    {
      "id": "j111",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nint i = 26;\nSystem.out.println(i++);"
    },
    {
      "id": "j112",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nint i = 27;\nSystem.out.println(i++);"
    },
    {
      "id": "j113",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nint i = 29;\nSystem.out.println(++i);"
    },
    {
      "id": "j114",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nint i = 30;\nSystem.out.println(++i);"
    },
    {
      "id": "j115",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nint i = 31;\nSystem.out.println(++i);"
    },
    {
      "id": "j116",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nint[] a = new int[33];\nSystem.out.println(a.length);"
    },
    {
      "id": "j117",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nint[] a = new int[34];\nSystem.out.println(a.length);"
    },
    {
      "id": "j118",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nint[] a = new int[35];\nSystem.out.println(a.length);"
    },
    {
      "id": "j119",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nSystem.out.println(\"A\" + 37 + 6);"
    },
    {
      "id": "j120",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nSystem.out.println(\"A\" + 38 + 7);"
    },
    {
      "id": "j121",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nSystem.out.println(\"A\" + 39 + 8);"
    },
    {
      "id": "j122",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nSystem.out.println(Math.max(41, 3));"
    },
    {
      "id": "j123",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nSystem.out.println(Math.max(42, 4));"
    },
    {
      "id": "j124",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nSystem.out.println(Math.max(43, 5));"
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
      "type": "choice",
      "q": "执行以下代码，输出是：\nprint(2 + 5)",
      "options": [
        "25",
        "6",
        "8",
        "7"
      ]
    },
    {
      "id": "p48",
      "type": "choice",
      "q": "执行以下代码，输出是：\nprint(3 + 6)",
      "options": [
        "10",
        "9",
        "8",
        "36"
      ]
    },
    {
      "id": "p49",
      "type": "choice",
      "q": "执行以下代码，输出是：\nprint(4 + 7)",
      "options": [
        "10",
        "12",
        "47",
        "11"
      ]
    },
    {
      "id": "p50",
      "type": "choice",
      "q": "执行以下代码，输出是：\nprint(5 + 8)",
      "options": [
        "13",
        "58",
        "14",
        "12"
      ]
    },
    {
      "id": "p51",
      "type": "choice",
      "q": "执行以下代码，输出是：\nprint(6 * 9)",
      "options": [
        "15",
        "54",
        "53",
        "55"
      ]
    },
    {
      "id": "p52",
      "type": "choice",
      "q": "执行以下代码，输出是：\nprint(7 * 10)",
      "options": [
        "71",
        "17",
        "69",
        "70"
      ]
    },
    {
      "id": "p53",
      "type": "choice",
      "q": "执行以下代码，输出是：\nprint(8 * 11)",
      "options": [
        "19",
        "88",
        "89",
        "87"
      ]
    },
    {
      "id": "p54",
      "type": "choice",
      "q": "执行以下代码，输出是：\nprint(2 * 12)",
      "options": [
        "23",
        "25",
        "14",
        "24"
      ]
    },
    {
      "id": "p55",
      "type": "choice",
      "q": "执行以下代码，输出是：\nprint(3 // 13)",
      "options": [
        "0.23076923076923078",
        "0",
        "1",
        "-1"
      ]
    },
    {
      "id": "p56",
      "type": "choice",
      "q": "执行以下代码，输出是：\nprint(4 // 14)",
      "options": [
        "0.2857142857142857",
        "0",
        "1",
        "-1"
      ]
    },
    {
      "id": "p57",
      "type": "choice",
      "q": "执行以下代码，输出是：\nprint(5 // 15)",
      "options": [
        "1",
        "-1",
        "0.3333333333333333",
        "0"
      ]
    },
    {
      "id": "p58",
      "type": "choice",
      "q": "执行以下代码，输出是：\nprint(6 // 16)",
      "options": [
        "-1",
        "0",
        "1",
        "0.375"
      ]
    },
    {
      "id": "p59",
      "type": "choice",
      "q": "执行以下代码，输出是：\nprint(7 % 17)",
      "options": [
        "8",
        "7",
        "6",
        "17"
      ]
    },
    {
      "id": "p60",
      "type": "choice",
      "q": "执行以下代码，输出是：\nprint(8 % 18)",
      "options": [
        "8",
        "7",
        "9",
        "18"
      ]
    },
    {
      "id": "p61",
      "type": "choice",
      "q": "执行以下代码，输出是：\nprint(2 % 19)",
      "options": [
        "19",
        "1",
        "3",
        "2"
      ]
    },
    {
      "id": "p62",
      "type": "choice",
      "q": "执行以下代码，输出是：\nprint(3 % 20)",
      "options": [
        "4",
        "20",
        "3",
        "2"
      ]
    },
    {
      "id": "p63",
      "type": "choice",
      "q": "执行以下代码，输出是：\nprint(len(\"xxxx\"))",
      "options": [
        "3",
        "4",
        "0",
        "5"
      ]
    },
    {
      "id": "p64",
      "type": "choice",
      "q": "执行以下代码，输出是：\nprint(len(\"xxxxx\"))",
      "options": [
        "4",
        "5",
        "6",
        "0"
      ]
    },
    {
      "id": "p65",
      "type": "choice",
      "q": "执行以下代码，输出是：\nprint(len(\"xxxxxx\"))",
      "options": [
        "0",
        "6",
        "7",
        "5"
      ]
    },
    {
      "id": "p66",
      "type": "choice",
      "q": "执行以下代码，输出是：\nprint(len(\"xxxxxxx\"))",
      "options": [
        "0",
        "7",
        "6",
        "8"
      ]
    },
    {
      "id": "p67",
      "type": "choice",
      "q": "执行以下代码，输出是：\nprint(\"A\" + str(8) + str(25))",
      "options": [
        "A33",
        "825",
        "33",
        "A825"
      ]
    },
    {
      "id": "p68",
      "type": "choice",
      "q": "执行以下代码，输出是：\nprint(\"A\" + str(2) + str(26))",
      "options": [
        "A28",
        "A226",
        "226",
        "28"
      ]
    },
    {
      "id": "p69",
      "type": "choice",
      "q": "执行以下代码，输出是：\nprint(\"A\" + str(3) + str(27))",
      "options": [
        "A327",
        "A30",
        "327",
        "30"
      ]
    },
    {
      "id": "p70",
      "type": "choice",
      "q": "执行以下代码，输出是：\nprint(\"A\" + str(4) + str(28))",
      "options": [
        "A32",
        "32",
        "A428",
        "428"
      ]
    },
    {
      "id": "p71",
      "type": "choice",
      "q": "执行以下代码，输出是：\nprint(5 ** 2)",
      "options": [
        "10",
        "5",
        "26",
        "25"
      ]
    },
    {
      "id": "p72",
      "type": "choice",
      "q": "执行以下代码，输出是：\nprint(6 ** 2)",
      "options": [
        "12",
        "6",
        "36",
        "37"
      ]
    },
    {
      "id": "p73",
      "type": "choice",
      "q": "执行以下代码，输出是：\nprint(7 ** 2)",
      "options": [
        "7",
        "49",
        "14",
        "50"
      ]
    },
    {
      "id": "p74",
      "type": "choice",
      "q": "执行以下代码，输出是：\nprint(8 ** 2)",
      "options": [
        "16",
        "64",
        "65",
        "8"
      ]
    },
    {
      "id": "p75",
      "type": "choice",
      "q": "执行以下代码，输出是：\nprint(max(2, 33))",
      "options": [
        "34",
        "2",
        "0",
        "33"
      ]
    },
    {
      "id": "p76",
      "type": "choice",
      "q": "执行以下代码，输出是：\nprint(max(3, 34))",
      "options": [
        "3",
        "0",
        "35",
        "34"
      ]
    },
    {
      "id": "p77",
      "type": "choice",
      "q": "执行以下代码，输出是：\nprint(max(4, 35))",
      "options": [
        "35",
        "36",
        "0",
        "4"
      ]
    },
    {
      "id": "p78",
      "type": "choice",
      "q": "执行以下代码，输出是：\nprint(max(5, 36))",
      "options": [
        "36",
        "0",
        "37",
        "5"
      ]
    },
    {
      "id": "p79",
      "type": "choice",
      "q": "执行以下代码，输出是：\nprint(list(range(6, 37)))",
      "options": [
        "[6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37]",
        "[6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36]",
        "[7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36]",
        "[]"
      ]
    },
    {
      "id": "p80",
      "type": "choice",
      "q": "执行以下代码，输出是：\nprint(list(range(7, 38)))",
      "options": [
        "[7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37]",
        "[8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37]",
        "[]",
        "[7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38]"
      ]
    },
    {
      "id": "p81",
      "type": "choice",
      "q": "执行以下代码，输出是：\nprint(list(range(8, 39)))",
      "options": [
        "[8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38]",
        "[]",
        "[8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39]",
        "[9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38]"
      ]
    },
    {
      "id": "p82",
      "type": "choice",
      "q": "执行以下代码，输出是：\nprint(list(range(2, 40)))",
      "options": [
        "[2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40]",
        "[2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39]",
        "[]",
        "[3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39]"
      ]
    },
    {
      "id": "p83",
      "type": "choice",
      "q": "执行以下代码，输出是：\nprint(bool(3))",
      "options": [
        "True",
        "False",
        "None",
        "1"
      ]
    },
    {
      "id": "p84",
      "type": "choice",
      "q": "执行以下代码，输出是：\nprint(bool(4))",
      "options": [
        "None",
        "True",
        "False",
        "1"
      ]
    },
    {
      "id": "p85",
      "type": "choice",
      "q": "执行以下代码，输出是：\nprint(bool(5))",
      "options": [
        "False",
        "1",
        "None",
        "True"
      ]
    },
    {
      "id": "p86",
      "type": "choice",
      "q": "执行以下代码，输出是：\nprint(bool(6))",
      "options": [
        "False",
        "True",
        "1",
        "None"
      ]
    },
    {
      "id": "p87",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nprint(2 + 5)"
    },
    {
      "id": "p88",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nprint(3 + 6)"
    },
    {
      "id": "p89",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nprint(4 + 7)"
    },
    {
      "id": "p90",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nprint(6 * 9)"
    },
    {
      "id": "p91",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nprint(7 * 10)"
    },
    {
      "id": "p92",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nprint(8 * 11)"
    },
    {
      "id": "p93",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nprint(3 // 13)"
    },
    {
      "id": "p94",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nprint(4 // 14)"
    },
    {
      "id": "p95",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nprint(5 // 15)"
    },
    {
      "id": "p96",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nprint(7 % 17)"
    },
    {
      "id": "p97",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nprint(8 % 18)"
    },
    {
      "id": "p98",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nprint(2 % 19)"
    },
    {
      "id": "p99",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nprint(len(\"xxxx\"))"
    },
    {
      "id": "p100",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nprint(len(\"xxxxx\"))"
    },
    {
      "id": "p101",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nprint(len(\"xxxxxx\"))"
    },
    {
      "id": "p102",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nprint(\"A\" + str(8) + str(25))"
    },
    {
      "id": "p103",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nprint(\"A\" + str(2) + str(26))"
    },
    {
      "id": "p104",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nprint(\"A\" + str(3) + str(27))"
    },
    {
      "id": "p105",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nprint(5 ** 2)"
    },
    {
      "id": "p106",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nprint(6 ** 2)"
    },
    {
      "id": "p107",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nprint(7 ** 2)"
    },
    {
      "id": "p108",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nprint(max(2, 33))"
    },
    {
      "id": "p109",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nprint(max(3, 34))"
    },
    {
      "id": "p110",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nprint(max(4, 35))"
    },
    {
      "id": "p111",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nprint(list(range(6, 37)))"
    },
    {
      "id": "p112",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nprint(list(range(7, 38)))"
    },
    {
      "id": "p113",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nprint(list(range(8, 39)))"
    },
    {
      "id": "p114",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nprint(bool(3))"
    },
    {
      "id": "p115",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nprint(bool(4))"
    },
    {
      "id": "p116",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nprint(bool(5))"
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
      "type": "choice",
      "q": "执行以下代码，输出是：\nint a=5, b=2;\ncout << a + b;",
      "options": [
        "7",
        "6",
        "52",
        "8"
      ]
    },
    {
      "id": "c49",
      "type": "choice",
      "q": "执行以下代码，输出是：\nint a=6, b=3;\ncout << a + b;",
      "options": [
        "10",
        "9",
        "63",
        "8"
      ]
    },
    {
      "id": "c50",
      "type": "choice",
      "q": "执行以下代码，输出是：\nint a=7, b=4;\ncout << a + b;",
      "options": [
        "12",
        "74",
        "11",
        "10"
      ]
    },
    {
      "id": "c51",
      "type": "choice",
      "q": "执行以下代码，输出是：\nint a=8, b=5;\ncout << a + b;",
      "options": [
        "12",
        "85",
        "13",
        "14"
      ]
    },
    {
      "id": "c52",
      "type": "choice",
      "q": "执行以下代码，输出是：\nint a=9, b=6;\ncout << a * b;",
      "options": [
        "15",
        "54",
        "53",
        "55"
      ]
    },
    {
      "id": "c53",
      "type": "choice",
      "q": "执行以下代码，输出是：\nint a=10, b=7;\ncout << a * b;",
      "options": [
        "70",
        "69",
        "71",
        "17"
      ]
    },
    {
      "id": "c54",
      "type": "choice",
      "q": "执行以下代码，输出是：\nint a=11, b=8;\ncout << a * b;",
      "options": [
        "88",
        "89",
        "87",
        "19"
      ]
    },
    {
      "id": "c55",
      "type": "choice",
      "q": "执行以下代码，输出是：\nint a=12, b=2;\ncout << a * b;",
      "options": [
        "14",
        "24",
        "25",
        "23"
      ]
    },
    {
      "id": "c56",
      "type": "choice",
      "q": "执行以下代码，输出是：\ncout << 13 / 3;",
      "options": [
        "4.333333333333333",
        "3",
        "4",
        "5"
      ]
    },
    {
      "id": "c57",
      "type": "choice",
      "q": "执行以下代码，输出是：\ncout << 14 / 4;",
      "options": [
        "2",
        "3",
        "4",
        "3.5"
      ]
    },
    {
      "id": "c58",
      "type": "choice",
      "q": "执行以下代码，输出是：\ncout << 15 / 5;",
      "options": [
        "3.0",
        "4",
        "3",
        "2"
      ]
    },
    {
      "id": "c59",
      "type": "choice",
      "q": "执行以下代码，输出是：\ncout << 16 / 6;",
      "options": [
        "2.6666666666666665",
        "2",
        "1",
        "3"
      ]
    },
    {
      "id": "c60",
      "type": "choice",
      "q": "执行以下代码，输出是：\ncout << 17 % 7;",
      "options": [
        "3",
        "4",
        "7",
        "2"
      ]
    },
    {
      "id": "c61",
      "type": "choice",
      "q": "执行以下代码，输出是：\ncout << 18 % 8;",
      "options": [
        "2",
        "1",
        "8",
        "3"
      ]
    },
    {
      "id": "c62",
      "type": "choice",
      "q": "执行以下代码，输出是：\ncout << 19 % 2;",
      "options": [
        "0",
        "3?",
        "1",
        "2"
      ]
    },
    {
      "id": "c63",
      "type": "choice",
      "q": "执行以下代码，输出是：\ncout << 20 % 3;",
      "options": [
        "3?",
        "3",
        "2",
        "1"
      ]
    },
    {
      "id": "c64",
      "type": "choice",
      "q": "执行以下代码，输出是：\nstring s=\"xxxxxxxxxxxxxxxxxxxxx\";\ncout << s.size();",
      "options": [
        "22",
        "0",
        "21",
        "20"
      ]
    },
    {
      "id": "c65",
      "type": "choice",
      "q": "执行以下代码，输出是：\nstring s=\"xxxxxxxxxxxxxxxxxxxxxx\";\ncout << s.size();",
      "options": [
        "23",
        "22",
        "0",
        "21"
      ]
    },
    {
      "id": "c66",
      "type": "choice",
      "q": "执行以下代码，输出是：\nstring s=\"xxxxxxxxxxxxxxxxxxxxxxx\";\ncout << s.size();",
      "options": [
        "22",
        "24",
        "0",
        "23"
      ]
    },
    {
      "id": "c67",
      "type": "choice",
      "q": "执行以下代码，输出是：\nstring s=\"xxxxxxxxxxxxxxxxxxxxxxxx\";\ncout << s.size();",
      "options": [
        "23",
        "0",
        "24",
        "25"
      ]
    },
    {
      "id": "c68",
      "type": "choice",
      "q": "执行以下代码，输出是：\nint i=25;\ncout << i++;",
      "options": [
        "26",
        "0",
        "25",
        "24"
      ]
    },
    {
      "id": "c69",
      "type": "choice",
      "q": "执行以下代码，输出是：\nint i=26;\ncout << i++;",
      "options": [
        "0",
        "26",
        "27",
        "25"
      ]
    },
    {
      "id": "c70",
      "type": "choice",
      "q": "执行以下代码，输出是：\nint i=27;\ncout << i++;",
      "options": [
        "28",
        "26",
        "0",
        "27"
      ]
    },
    {
      "id": "c71",
      "type": "choice",
      "q": "执行以下代码，输出是：\nint i=28;\ncout << i++;",
      "options": [
        "29",
        "27",
        "0",
        "28"
      ]
    },
    {
      "id": "c72",
      "type": "choice",
      "q": "执行以下代码，输出是：\nint i=29;\ncout << ++i;",
      "options": [
        "31",
        "29",
        "30",
        "0"
      ]
    },
    {
      "id": "c73",
      "type": "choice",
      "q": "执行以下代码，输出是：\nint i=30;\ncout << ++i;",
      "options": [
        "0",
        "30",
        "32",
        "31"
      ]
    },
    {
      "id": "c74",
      "type": "choice",
      "q": "执行以下代码，输出是：\nint i=31;\ncout << ++i;",
      "options": [
        "33",
        "0",
        "31",
        "32"
      ]
    },
    {
      "id": "c75",
      "type": "choice",
      "q": "执行以下代码，输出是：\nint i=32;\ncout << ++i;",
      "options": [
        "0",
        "32",
        "34",
        "33"
      ]
    },
    {
      "id": "c76",
      "type": "choice",
      "q": "执行以下代码，输出是：\ncout << \"A\" << 33 << 2;",
      "options": [
        "332",
        "A35",
        "A332",
        "35"
      ]
    },
    {
      "id": "c77",
      "type": "choice",
      "q": "执行以下代码，输出是：\ncout << \"A\" << 34 << 3;",
      "options": [
        "A343",
        "343",
        "37",
        "A37"
      ]
    },
    {
      "id": "c78",
      "type": "choice",
      "q": "执行以下代码，输出是：\ncout << \"A\" << 35 << 4;",
      "options": [
        "A39",
        "A354",
        "39",
        "354"
      ]
    },
    {
      "id": "c79",
      "type": "choice",
      "q": "执行以下代码，输出是：\ncout << \"A\" << 36 << 5;",
      "options": [
        "A365",
        "A41",
        "365",
        "41"
      ]
    },
    {
      "id": "c80",
      "type": "choice",
      "q": "执行以下代码，输出是：\ncout << max(37, 6);",
      "options": [
        "0",
        "38",
        "6",
        "37"
      ]
    },
    {
      "id": "c81",
      "type": "choice",
      "q": "执行以下代码，输出是：\ncout << max(38, 7);",
      "options": [
        "38",
        "39",
        "7",
        "0"
      ]
    },
    {
      "id": "c82",
      "type": "choice",
      "q": "执行以下代码，输出是：\ncout << max(39, 8);",
      "options": [
        "0",
        "40",
        "8",
        "39"
      ]
    },
    {
      "id": "c83",
      "type": "choice",
      "q": "执行以下代码，输出是：\ncout << max(40, 2);",
      "options": [
        "0",
        "40",
        "2",
        "41"
      ]
    },
    {
      "id": "c84",
      "type": "choice",
      "q": "执行以下代码，输出是：\ncout << (41 > 3);",
      "options": [
        "0",
        "1",
        "false",
        "true"
      ]
    },
    {
      "id": "c85",
      "type": "choice",
      "q": "执行以下代码，输出是：\ncout << (42 > 4);",
      "options": [
        "1",
        "0",
        "false",
        "true"
      ]
    },
    {
      "id": "c86",
      "type": "choice",
      "q": "执行以下代码，输出是：\ncout << (43 > 5);",
      "options": [
        "0",
        "false",
        "true",
        "1"
      ]
    },
    {
      "id": "c87",
      "type": "choice",
      "q": "执行以下代码，输出是：\ncout << (44 > 6);",
      "options": [
        "0",
        "false",
        "true",
        "1"
      ]
    },
    {
      "id": "c88",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nint a=5, b=2;\ncout << a + b;"
    },
    {
      "id": "c89",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nint a=6, b=3;\ncout << a + b;"
    },
    {
      "id": "c90",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nint a=7, b=4;\ncout << a + b;"
    },
    {
      "id": "c91",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nint a=9, b=6;\ncout << a * b;"
    },
    {
      "id": "c92",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nint a=10, b=7;\ncout << a * b;"
    },
    {
      "id": "c93",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nint a=11, b=8;\ncout << a * b;"
    },
    {
      "id": "c94",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\ncout << 13 / 3;"
    },
    {
      "id": "c95",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\ncout << 14 / 4;"
    },
    {
      "id": "c96",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\ncout << 15 / 5;"
    },
    {
      "id": "c97",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\ncout << 17 % 7;"
    },
    {
      "id": "c98",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\ncout << 18 % 8;"
    },
    {
      "id": "c99",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\ncout << 19 % 2;"
    },
    {
      "id": "c100",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nstring s=\"xxxxxxxxxxxxxxxxxxxxx\";\ncout << s.size();"
    },
    {
      "id": "c101",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nstring s=\"xxxxxxxxxxxxxxxxxxxxxx\";\ncout << s.size();"
    },
    {
      "id": "c102",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nstring s=\"xxxxxxxxxxxxxxxxxxxxxxx\";\ncout << s.size();"
    },
    {
      "id": "c103",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nint i=25;\ncout << i++;"
    },
    {
      "id": "c104",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nint i=26;\ncout << i++;"
    },
    {
      "id": "c105",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nint i=27;\ncout << i++;"
    },
    {
      "id": "c106",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nint i=29;\ncout << ++i;"
    },
    {
      "id": "c107",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nint i=30;\ncout << ++i;"
    },
    {
      "id": "c108",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nint i=31;\ncout << ++i;"
    },
    {
      "id": "c109",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\ncout << \"A\" << 33 << 2;"
    },
    {
      "id": "c110",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\ncout << \"A\" << 34 << 3;"
    },
    {
      "id": "c111",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\ncout << \"A\" << 35 << 4;"
    },
    {
      "id": "c112",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\ncout << max(37, 6);"
    },
    {
      "id": "c113",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\ncout << max(38, 7);"
    },
    {
      "id": "c114",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\ncout << max(39, 8);"
    },
    {
      "id": "c115",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\ncout << (41 > 3);"
    },
    {
      "id": "c116",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\ncout << (42 > 4);"
    },
    {
      "id": "c117",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\ncout << (43 > 5);"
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
      "type": "choice",
      "q": "执行以下代码，输出是：\nconsole.log(5 + 2)",
      "options": [
        "8",
        "6",
        "7",
        "52"
      ]
    },
    {
      "id": "js49",
      "type": "choice",
      "q": "执行以下代码，输出是：\nconsole.log(6 + 3)",
      "options": [
        "9",
        "8",
        "63",
        "10"
      ]
    },
    {
      "id": "js50",
      "type": "choice",
      "q": "执行以下代码，输出是：\nconsole.log(7 + 4)",
      "options": [
        "12",
        "74",
        "11",
        "10"
      ]
    },
    {
      "id": "js51",
      "type": "choice",
      "q": "执行以下代码，输出是：\nconsole.log(8 + 5)",
      "options": [
        "13",
        "14",
        "85",
        "12"
      ]
    },
    {
      "id": "js52",
      "type": "choice",
      "q": "执行以下代码，输出是：\nconsole.log(9 * 6)",
      "options": [
        "55",
        "53",
        "54",
        "15"
      ]
    },
    {
      "id": "js53",
      "type": "choice",
      "q": "执行以下代码，输出是：\nconsole.log(10 * 7)",
      "options": [
        "70",
        "69",
        "17",
        "71"
      ]
    },
    {
      "id": "js54",
      "type": "choice",
      "q": "执行以下代码，输出是：\nconsole.log(11 * 8)",
      "options": [
        "87",
        "19",
        "89",
        "88"
      ]
    },
    {
      "id": "js55",
      "type": "choice",
      "q": "执行以下代码，输出是：\nconsole.log(12 * 2)",
      "options": [
        "25",
        "14",
        "24",
        "23"
      ]
    },
    {
      "id": "js56",
      "type": "choice",
      "q": "执行以下代码，输出是：\nconsole.log(\"A\" + 13 + 3)",
      "options": [
        "A133",
        "16",
        "A16",
        "133"
      ]
    },
    {
      "id": "js57",
      "type": "choice",
      "q": "执行以下代码，输出是：\nconsole.log(\"A\" + 14 + 4)",
      "options": [
        "A144",
        "144",
        "A18",
        "18"
      ]
    },
    {
      "id": "js58",
      "type": "choice",
      "q": "执行以下代码，输出是：\nconsole.log(\"A\" + 15 + 5)",
      "options": [
        "20",
        "A20",
        "155",
        "A155"
      ]
    },
    {
      "id": "js59",
      "type": "choice",
      "q": "执行以下代码，输出是：\nconsole.log(\"A\" + 16 + 6)",
      "options": [
        "22",
        "A22",
        "166",
        "A166"
      ]
    },
    {
      "id": "js60",
      "type": "choice",
      "q": "执行以下代码，输出是：\nconsole.log([17, 7].length)",
      "options": [
        "1",
        "2",
        "undefined",
        "3"
      ]
    },
    {
      "id": "js61",
      "type": "choice",
      "q": "执行以下代码，输出是：\nconsole.log([18, 8].length)",
      "options": [
        "3",
        "1",
        "2",
        "undefined"
      ]
    },
    {
      "id": "js62",
      "type": "choice",
      "q": "执行以下代码，输出是：\nconsole.log([19, 2].length)",
      "options": [
        "1",
        "2",
        "3",
        "undefined"
      ]
    },
    {
      "id": "js63",
      "type": "choice",
      "q": "执行以下代码，输出是：\nconsole.log([20, 3].length)",
      "options": [
        "2",
        "3",
        "1",
        "undefined"
      ]
    },
    {
      "id": "js64",
      "type": "choice",
      "q": "执行以下代码，输出是：\nconsole.log(21 % 4)",
      "options": [
        "4",
        "2",
        "1",
        "0"
      ]
    },
    {
      "id": "js65",
      "type": "choice",
      "q": "执行以下代码，输出是：\nconsole.log(22 % 5)",
      "options": [
        "2",
        "3",
        "5",
        "1"
      ]
    },
    {
      "id": "js66",
      "type": "choice",
      "q": "执行以下代码，输出是：\nconsole.log(23 % 6)",
      "options": [
        "5",
        "4",
        "3?",
        "6"
      ]
    },
    {
      "id": "js67",
      "type": "choice",
      "q": "执行以下代码，输出是：\nconsole.log(24 % 7)",
      "options": [
        "4",
        "2",
        "3",
        "7"
      ]
    },
    {
      "id": "js68",
      "type": "choice",
      "q": "执行以下代码，输出是：\nconsole.log(Math.max(25, 8))",
      "options": [
        "26",
        "NaN",
        "8",
        "25"
      ]
    },
    {
      "id": "js69",
      "type": "choice",
      "q": "执行以下代码，输出是：\nconsole.log(Math.max(26, 2))",
      "options": [
        "27",
        "2",
        "26",
        "NaN"
      ]
    },
    {
      "id": "js70",
      "type": "choice",
      "q": "执行以下代码，输出是：\nconsole.log(Math.max(27, 3))",
      "options": [
        "27",
        "3",
        "NaN",
        "28"
      ]
    },
    {
      "id": "js71",
      "type": "choice",
      "q": "执行以下代码，输出是：\nconsole.log(Math.max(28, 4))",
      "options": [
        "29",
        "28",
        "NaN",
        "4"
      ]
    },
    {
      "id": "js72",
      "type": "choice",
      "q": "执行以下代码，输出是：\nconsole.log(Math.min(29, 5))",
      "options": [
        "4",
        "29",
        "NaN",
        "5"
      ]
    },
    {
      "id": "js73",
      "type": "choice",
      "q": "执行以下代码，输出是：\nconsole.log(Math.min(30, 6))",
      "options": [
        "NaN",
        "30",
        "5",
        "6"
      ]
    },
    {
      "id": "js74",
      "type": "choice",
      "q": "执行以下代码，输出是：\nconsole.log(Math.min(31, 7))",
      "options": [
        "6",
        "31",
        "7",
        "NaN"
      ]
    },
    {
      "id": "js75",
      "type": "choice",
      "q": "执行以下代码，输出是：\nconsole.log(Math.min(32, 8))",
      "options": [
        "NaN",
        "7",
        "8",
        "32"
      ]
    },
    {
      "id": "js76",
      "type": "choice",
      "q": "执行以下代码，输出是：\nconsole.log(33 ** 2)",
      "options": [
        "66",
        "1089",
        "NaN",
        "1090"
      ]
    },
    {
      "id": "js77",
      "type": "choice",
      "q": "执行以下代码，输出是：\nconsole.log(34 ** 2)",
      "options": [
        "1157",
        "NaN",
        "68",
        "1156"
      ]
    },
    {
      "id": "js78",
      "type": "choice",
      "q": "执行以下代码，输出是：\nconsole.log(35 ** 2)",
      "options": [
        "1225",
        "NaN",
        "1226",
        "70"
      ]
    },
    {
      "id": "js79",
      "type": "choice",
      "q": "执行以下代码，输出是：\nconsole.log(36 ** 2)",
      "options": [
        "72",
        "NaN",
        "1296",
        "1297"
      ]
    },
    {
      "id": "js80",
      "type": "choice",
      "q": "执行以下代码，输出是：\nconsole.log([37, 6].join(\"-\"))",
      "options": [
        "6-37",
        "[37,6]",
        "43",
        "37-6"
      ]
    },
    {
      "id": "js81",
      "type": "choice",
      "q": "执行以下代码，输出是：\nconsole.log([38, 7].join(\"-\"))",
      "options": [
        "45",
        "[38,7]",
        "7-38",
        "38-7"
      ]
    },
    {
      "id": "js82",
      "type": "choice",
      "q": "执行以下代码，输出是：\nconsole.log([39, 8].join(\"-\"))",
      "options": [
        "47",
        "[39,8]",
        "8-39",
        "39-8"
      ]
    },
    {
      "id": "js83",
      "type": "choice",
      "q": "执行以下代码，输出是：\nconsole.log([40, 2].join(\"-\"))",
      "options": [
        "2-40",
        "42",
        "[40,2]",
        "40-2"
      ]
    },
    {
      "id": "js84",
      "type": "choice",
      "q": "执行以下代码，输出是：\nconsole.log(Boolean(41))",
      "options": [
        "undefined",
        "true",
        "1",
        "false"
      ]
    },
    {
      "id": "js85",
      "type": "choice",
      "q": "执行以下代码，输出是：\nconsole.log(Boolean(42))",
      "options": [
        "false",
        "true",
        "1",
        "undefined"
      ]
    },
    {
      "id": "js86",
      "type": "choice",
      "q": "执行以下代码，输出是：\nconsole.log(Boolean(43))",
      "options": [
        "true",
        "undefined",
        "1",
        "false"
      ]
    },
    {
      "id": "js87",
      "type": "choice",
      "q": "执行以下代码，输出是：\nconsole.log(Boolean(44))",
      "options": [
        "1",
        "true",
        "undefined",
        "false"
      ]
    },
    {
      "id": "js88",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nconsole.log(5 + 2)"
    },
    {
      "id": "js89",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nconsole.log(6 + 3)"
    },
    {
      "id": "js90",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nconsole.log(7 + 4)"
    },
    {
      "id": "js91",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nconsole.log(9 * 6)"
    },
    {
      "id": "js92",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nconsole.log(10 * 7)"
    },
    {
      "id": "js93",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nconsole.log(11 * 8)"
    },
    {
      "id": "js94",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nconsole.log(\"A\" + 13 + 3)"
    },
    {
      "id": "js95",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nconsole.log(\"A\" + 14 + 4)"
    },
    {
      "id": "js96",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nconsole.log(\"A\" + 15 + 5)"
    },
    {
      "id": "js97",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nconsole.log([17, 7].length)"
    },
    {
      "id": "js98",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nconsole.log([18, 8].length)"
    },
    {
      "id": "js99",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nconsole.log([19, 2].length)"
    },
    {
      "id": "js100",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nconsole.log(21 % 4)"
    },
    {
      "id": "js101",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nconsole.log(22 % 5)"
    },
    {
      "id": "js102",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nconsole.log(23 % 6)"
    },
    {
      "id": "js103",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nconsole.log(Math.max(25, 8))"
    },
    {
      "id": "js104",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nconsole.log(Math.max(26, 2))"
    },
    {
      "id": "js105",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nconsole.log(Math.max(27, 3))"
    },
    {
      "id": "js106",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nconsole.log(Math.min(29, 5))"
    },
    {
      "id": "js107",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nconsole.log(Math.min(30, 6))"
    },
    {
      "id": "js108",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nconsole.log(Math.min(31, 7))"
    },
    {
      "id": "js109",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nconsole.log(33 ** 2)"
    },
    {
      "id": "js110",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nconsole.log(34 ** 2)"
    },
    {
      "id": "js111",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nconsole.log(35 ** 2)"
    },
    {
      "id": "js112",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nconsole.log([37, 6].join(\"-\"))"
    },
    {
      "id": "js113",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nconsole.log([38, 7].join(\"-\"))"
    },
    {
      "id": "js114",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nconsole.log([39, 8].join(\"-\"))"
    },
    {
      "id": "js115",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nconsole.log(Boolean(41))"
    },
    {
      "id": "js116",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nconsole.log(Boolean(42))"
    },
    {
      "id": "js117",
      "type": "fill",
      "q": "执行以下代码，输出是 ____。\nconsole.log(Boolean(43))"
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
    { id: 'sovereign', name: '主权', en: 'Sovereign', color: '#E8C989', desc: '冰晶与圣殿钟声，冷静而锋利。' },
    { id: 'forsaken', name: '遗落', en: 'Forsaken', color: '#B18CFF', desc: '暗紫回响，适合逆风翻盘。' },
    { id: 'evori', name: '伊沃里梦翼', en: 'Evori Dreamwings', color: '#FF9BD2', desc: '梦翼振翅，轻盈的连杀节奏。' },
    { id: 'champions', name: '冠军 2021', en: 'Champions 2021', color: '#F5D36B', desc: '冠军赛场的金色号角。' },
    { id: 'gaia', name: "盖亚复仇", en: "Gaia's Vengeance", color: '#9CFF8A', desc: '森林与大地之力，厚重而回响。' }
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
