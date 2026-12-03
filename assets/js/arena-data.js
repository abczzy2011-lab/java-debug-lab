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
    java: [
      { id: 'j1', type: 'choice', q: '下面代码的输出是什么？\nString s = "5";\nint n = Integer.parseInt(s);\nSystem.out.println(n + 1);', options: ['51', '6', '编译错误', '抛出异常'], answer: 1, explain: 'parseInt 把字符串 "5" 转成整数 5，5 + 1 = 6。' },
      { id: 'j2', type: 'fill', q: 'Java 中，一个类继承另一个类使用的关键字是 ____。', answer: ['extends'], explain: '类继承用 extends；接口实现用 implements。' },
      { id: 'j3', type: 'choice', q: '关于 Java 数组，哪句话正确？', options: ['长度可以随时改变', '长度在创建后固定', '只能存对象', '默认值是 null'], answer: 1, explain: 'Java 数组长度创建后固定；int 数组默认值是 0。' },
      { id: 'j4', type: 'fill', q: 'Java 程序入口 main 方法的返回类型是 ____。', answer: ['void'], explain: 'public static void main(String[] args) 是标准入口。' },
      { id: 'j5', type: 'choice', q: '比较两个字符串的内容是否相同，应该用：', options: ['==', 'equals()', 'compare()', '='], answer: 1, explain: '== 比较引用；equals() 比较字符串内容。' },
      { id: 'j6', type: 'fill', q: '执行 int[] a = new int[5]; 后，a[0] 的值是 ____。', answer: ['0'], explain: '整型数组元素默认初始化为 0。' },
      { id: 'j7', type: 'choice', q: 'try / catch / finally 中，finally 块通常：', options: ['只在成功时执行', '只在异常时执行', '无论是否异常都会执行', '必须搭配 return'], answer: 2, explain: 'finally 用于释放资源，正常或异常路径都会执行（极端退出除外）。' },
      { id: 'j8', type: 'fill', q: '声明不可变变量（常量）使用的关键字是 ____。', answer: ['final'], explain: 'final 修饰的变量只能赋值一次。' },
      { id: 'j9', type: 'choice', q: 'HashMap 中，Key 的特点是：', options: ['可以重复', '必须有序', '不能重复', '只能是 String'], answer: 2, explain: 'HashMap 的 Key 唯一，重复 put 会覆盖旧值。' },
      { id: 'j10', type: 'fill', q: '类实现接口使用的关键字是 ____。', answer: ['implements'], explain: 'class A implements B；类继承类才用 extends。' },
      { id: 'j11', type: 'choice', q: 'int i = 0; int a = i++; 此时 a 和 i 分别是：', options: ['0 和 1', '1 和 1', '0 和 0', '1 和 0'], answer: 0, explain: 'i++ 先取值再自增，所以 a=0，i=1。' },
      { id: 'j12', type: 'fill', q: '跳出当前循环使用的关键字是 ____。', answer: ['break'], explain: 'break 跳出循环；continue 跳过本次进入下一次。' },
      { id: 'j13', type: 'choice', q: 'StringBuilder 相比 String 的主要优势是：', options: ['线程安全', '内容可变、拼接高效', '可以直接比较内容', '自动去重'], answer: 1, explain: 'String 不可变；StringBuilder 在原地追加，适合频繁拼接。' },
      { id: 'j14', type: 'fill', q: '创建对象实例使用的关键字是 ____。', answer: ['new'], explain: 'new 在堆上分配对象并调用构造方法。' }
    ],
    python: [
      { id: 'p1', type: 'choice', q: '执行 x = [1, 2].append(3) 后，x 的值是：', options: ['[1, 2, 3]', 'None', '3', '报错'], answer: 1, explain: 'append 原地修改列表并返回 None，不要写 x = list.append(...)。' },
      { id: 'p2', type: 'fill', q: 'Python 中定义函数使用的关键字是 ____。', answer: ['def'], explain: 'def name(args): 定义函数。' },
      { id: 'p3', type: 'choice', q: 'list(range(1, 5)) 的结果是：', options: ['[1, 2, 3, 4, 5]', '[1, 2, 3, 4]', '[0, 1, 2, 3, 4]', '[2, 3, 4, 5]'], answer: 1, explain: 'range 左闭右开，包含 1 不包含 5。' },
      { id: 'p4', type: 'fill', q: '获取列表或字符串长度使用的内置函数是 ____。', answer: ['len'], explain: 'len(obj) 返回元素个数。' },
      { id: 'p5', type: 'choice', q: 'd = {}; print(d.get("x")) 的输出是：', options: ['0', 'None', 'KeyError', '空字符串'], answer: 1, explain: 'dict.get 找不到键时默认返回 None，不会抛 KeyError。' },
      { id: 'p6', type: 'fill', q: 'Python 中 else if 的写法是 ____。', answer: ['elif'], explain: 'elif 是 else if 的缩写。' },
      { id: 'p7', type: 'choice', q: '关于 is 和 ==，正确的是：', options: ['两者完全一样', 'is 比较值，== 比较身份', 'is 比较身份，== 比较值', 'is 只能比较数字'], answer: 2, explain: 'is 判断是否为同一对象；== 调用 __eq__ 比较值。' },
      { id: 'p8', type: 'fill', q: 'Python 中计算 2 的 10 次方使用的运算符是 ____。', answer: ['**'], explain: '2 ** 10 = 1024。' },
      { id: 'p9', type: 'choice', q: '[x * 2 for x in range(3)] 的结果是：', options: ['[0, 2, 4]', '[2, 4, 6]', '[0, 1, 2]', '[1, 2, 3]'], answer: 0, explain: 'range(3) 生成 0,1,2，各自乘 2。' },
      { id: 'p10', type: 'fill', q: '导入模块使用的关键字是 ____。', answer: ['import'], explain: 'import math / from math import sqrt。' },
      { id: 'p11', type: 'choice', q: '关于 tuple，正确的是：', options: ['创建后可以修改', '是不可变序列', '只能存数字', '没有索引'], answer: 1, explain: 'tuple 不可变，支持索引与解包。' },
      { id: 'p12', type: 'fill', q: 'Python 中表示“空值”的字面量是 ____。', answer: ['none'], explain: 'None 表示空值，注意首字母大写；判题不区分大小写。' },
      { id: 'p13', type: 'choice', q: '"  hi  ".strip() 的结果是：', options: ['"  hi  "', '"hi"', '" hi "', '报错'], answer: 1, explain: 'strip 去掉首尾空白。' },
      { id: 'p14', type: 'fill', q: 'f-string 中，把变量 x 插入字符串的写法是 f"{____}"。', answer: ['x'], explain: 'f"{x}" 会在运行时替换为变量值。' }
    ],
    cpp: [
      { id: 'c1', type: 'choice', q: 'C++ 中 cout << 1 / 2; 输出：', options: ['0.5', '0', '1', '编译错误'], answer: 1, explain: '两个 int 相除是整数除法，结果为 0。' },
      { id: 'c2', type: 'fill', q: '使用 std::cout 需要包含的头文件是 ____。', answer: ['iostream', '<iostream>'], explain: '#include <iostream> 提供输入输出流。' },
      { id: 'c3', type: 'choice', q: '向 vector 末尾添加元素使用：', options: ['push_back()', 'append()', 'add()', 'insert_end()'], answer: 0, explain: 'v.push_back(x) 在末尾追加。' },
      { id: 'c4', type: 'fill', q: 'C++ 标准库的命名空间是 ____。', answer: ['std'], explain: 'std::cout、std::vector 都在 std 命名空间。' },
      { id: 'c5', type: 'choice', q: '空指针字面量推荐使用：', options: ['NULL', 'nullptr', '0', 'void'], answer: 1, explain: 'C++11 起用 nullptr，类型安全。' },
      { id: 'c6', type: 'fill', q: 'C++ 中输出换行并刷新缓冲区常用 ____（写一个即可）。', answer: ['endl', 'std::endl'], explain: 'std::endl 输出换行并 flush；"\\n" 只换行。' },
      { id: 'c7', type: 'choice', q: 'for (int i = 0; i < 3; i++) 循环体执行几次？', options: ['2', '3', '4', '无限'], answer: 1, explain: 'i=0,1,2 共三次。' },
      { id: 'c8', type: 'fill', q: '声明只读变量的关键字是 ____。', answer: ['const'], explain: 'const int x = 5; 之后不可修改。' },
      { id: 'c9', type: 'choice', q: '关于引用和指针，正确的是：', options: ['引用可以为空', '引用必须初始化', '指针必须初始化', '两者都不能修改所指对象'], answer: 1, explain: '引用必须绑定对象且不能改绑；指针可以为空。' },
      { id: 'c10', type: 'fill', q: 'C++ 程序入口函数名是 ____。', answer: ['main'], explain: 'int main() 是入口。' },
      { id: 'c11', type: 'choice', q: 'std::string s = "abc"; s.size() 返回：', options: ['2', '3', '4', '不确定'], answer: 1, explain: 'size 返回字符数，不含结尾 \\0。' },
      { id: 'c12', type: 'fill', q: 'main 函数正常结束通常返回 ____。', answer: ['0'], explain: 'return 0; 表示正常退出。' },
      { id: 'c13', type: 'choice', q: 'int i = 0; int a = ++i; 此时 a 和 i 是：', options: ['0 和 1', '1 和 1', '0 和 0', '1 和 0'], answer: 1, explain: '前置 ++ 先自增再取值，a=1，i=1。' },
      { id: 'c14', type: 'fill', q: '使用 std::vector 需要包含的头文件是 ____。', answer: ['vector', '<vector>'], explain: '#include <vector>。' }
    ],
    javascript: [
      { id: 'js1', type: 'choice', q: 'typeof null 的结果是：', options: ['"null"', '"object"', '"undefined"', '"boolean"'], answer: 1, explain: '这是 JavaScript 的历史遗留问题，typeof null 返回 "object"。' },
      { id: 'js2', type: 'fill', q: '声明块级作用域变量、且不允许重复声明使用的关键字是 ____。', answer: ['let'], explain: 'let 块级作用域；const 也不允许重复声明但必须初始化。' },
      { id: 'js3', type: 'choice', q: '表达式 [] + [] 的结果是：', options: ['[]', '""', '0', 'NaN'], answer: 1, explain: '两个数组转字符串再拼接，得到空字符串。' },
      { id: 'js4', type: 'fill', q: '严格相等（不进行类型转换）的运算符是 ____。', answer: ['==='], explain: '=== 同时比较类型和值。' },
      { id: 'js5', type: 'choice', q: 'async 函数 always 返回：', options: ['undefined', 'Promise', '回调', '生成器'], answer: 1, explain: 'async 函数总是返回 Promise。' },
      { id: 'js6', type: 'fill', q: '声明常量使用的关键字是 ____。', answer: ['const'], explain: 'const 声明不能重新赋值的绑定。' },
      { id: 'js7', type: 'choice', q: 'arr.map(fn) 的特点是：', options: ['原地修改并返回原数组', '返回新数组，长度不变', '过滤元素', '只返回第一个结果'], answer: 1, explain: 'map 对每个元素调用 fn，返回等长新数组。' },
      { id: 'js8', type: 'fill', q: '判断一个值是否为数组，最可靠的内置方法是 Array.____。', answer: ['isarray', 'isArray'], explain: 'Array.isArray(value) 返回布尔值。' },
      { id: 'js9', type: 'choice', q: 'NaN === NaN 的结果是：', options: ['true', 'false', 'NaN', '报错'], answer: 1, explain: 'NaN 与任何值都不相等，包括自身；用 Number.isNaN 判断。' },
      { id: 'js10', type: 'fill', q: 'ES Module 中导出变量使用的关键字是 ____。', answer: ['export'], explain: 'export const x = 1; 或 export default。' },
      { id: 'js11', type: 'choice', q: 'setTimeout(fn, 0) 中的 fn 会：', options: ['立刻同步执行', '在当前调用栈清空后执行', '永远不执行', '在页面卸载时执行'], answer: 1, explain: '定时器回调进入宏任务队列，等当前同步代码执行完。' },
      { id: 'js12', type: 'fill', q: '把对象转成 JSON 字符串使用 JSON.____。', answer: ['stringify'], explain: 'JSON.stringify(obj)；JSON.parse 反向解析。' },
      { id: 'js13', type: 'choice', q: 'arr.filter(fn) 返回：', options: ['第一个匹配项', '布尔值', '符合条件的新数组', '原数组'], answer: 2, explain: 'filter 返回由通过测试的元素组成的新数组。' },
      { id: 'js14', type: 'fill', q: '展开数组 / 对象使用的运算符是三个点，写作 ____。', answer: ['...'], explain: '[...arr] 复制数组，{...obj} 复制对象。' }
    ]
  };

  const CODE = {
    java: [
      {
        id: 'jc1', title: '平方序列', difficulty: '入门',
        prompt: '使用循环输出 1 到 5 每个数字及其平方，每行一个，数字之间用一个空格分隔。',
        target: '1 1\n2 4\n3 9\n4 16\n5 25',
        starter: 'public class Main {\n    public static void main(String[] args) {\n        // 在这里写代码\n        \n    }\n}',
        keywords: ['for', 'System.out'], hint: 'for (int i = 1; i <= 5; i++)，输出 i 和 i * i。'
      },
      {
        id: 'jc2', title: '数组统计', difficulty: '基础',
        prompt: '定义数组 {1, 2, 3, 4, 5}，计算总和与平均值，按下面格式输出（平均值保留一位小数）。',
        target: 'Sum: 15\nAvg: 3.0',
        starter: 'public class Main {\n    public static void main(String[] args) {\n        int[] nums = {1, 2, 3, 4, 5};\n        // 计算 sum 与 avg 并输出\n        \n    }\n}',
        keywords: ['for', 'System.out', 'double'], hint: '平均值要用 double 计算，避免整数除法。'
      },
      {
        id: 'jc3', title: '字符串反转', difficulty: '基础',
        prompt: '把字符串 "hello" 反转后输出，不要使用 StringBuilder.reverse()。',
        target: 'olleh',
        starter: 'public class Main {\n    public static void main(String[] args) {\n        String s = "hello";\n        // 用循环反转\n        \n    }\n}',
        keywords: ['for', 'charAt', 'System.out'], hint: '从 s.length() - 1 倒着取字符。'
      },
      {
        id: 'jc4', title: 'FizzBuzz', difficulty: '进阶',
        prompt: '输出 1 到 15。3 的倍数输出 Fizz，5 的倍数输出 Buzz，同时是 3 和 5 的倍数输出 FizzBuzz，其余输出数字。',
        target: '1\n2\nFizz\n4\nBuzz\nFizz\n7\n8\nFizz\nBuzz\n11\nFizz\n13\n14\nFizzBuzz',
        starter: 'public class Main {\n    public static void main(String[] args) {\n        // 1 到 15 的 FizzBuzz\n        \n    }\n}',
        keywords: ['for', 'if', '%', 'System.out'], hint: '先判断 i % 15 == 0，再判断 3 和 5。'
      }
    ],
    python: [
      {
        id: 'pc1', title: '平方序列', difficulty: '入门',
        prompt: '输出 1 到 5 每个数字及其平方，每行一个，数字之间用一个空格分隔。',
        target: '1 1\n2 4\n3 9\n4 16\n5 25',
        starter: '# 输出 1 到 5 的数字与平方\nfor i in range(1, 6):\n    # 补全 print\n    pass',
        keywords: ['for', 'print'], hint: 'print(i, i * i) 默认用空格分隔。'
      },
      {
        id: 'pc2', title: '元音计数', difficulty: '基础',
        prompt: '统计字符串 "hello world" 中元音字母（a e i o u）的数量并输出。',
        target: '3',
        starter: 's = "hello world"\ncount = 0\n# 统计元音\n\nprint(count)',
        keywords: ['for', 'if', 'in'], hint: '遍历字符，判断 char in "aeiou"。'
      },
      {
        id: 'pc3', title: '去重排序', difficulty: '基础',
        prompt: '把列表 [3, 1, 3, 2, 1] 去重后升序输出，数字之间用空格分隔。',
        target: '1 2 3',
        starter: 'nums = [3, 1, 3, 2, 1]\n# 去重、排序、输出\n',
        keywords: ['set', 'sorted', 'print'], hint: 'sorted(set(nums))，再用 * 解包输出。'
      },
      {
        id: 'pc4', title: 'FizzBuzz', difficulty: '进阶',
        prompt: '输出 1 到 15。3 的倍数输出 Fizz，5 的倍数输出 Buzz，同时是 3 和 5 的倍数输出 FizzBuzz，其余输出数字。',
        target: '1\n2\nFizz\n4\nBuzz\nFizz\n7\n8\nFizz\nBuzz\n11\nFizz\n13\n14\nFizzBuzz',
        starter: 'for i in range(1, 16):\n    # 补全 FizzBuzz\n    pass',
        keywords: ['for', 'if', '%', 'print'], hint: '先判断 i % 15 == 0，再判断 3 和 5。'
      }
    ],
    cpp: [
      {
        id: 'cc1', title: '平方序列', difficulty: '入门',
        prompt: '使用循环输出 1 到 5 每个数字及其平方，每行一个，数字之间用一个空格分隔。',
        target: '1 1\n2 4\n3 9\n4 16\n5 25',
        starter: '#include <iostream>\nusing namespace std;\n\nint main() {\n    // 在这里写代码\n    \n    return 0;\n}',
        keywords: ['for', 'cout'], hint: 'for (int i = 1; i <= 5; i++) cout << i << " " << i * i << endl;'
      },
      {
        id: 'cc2', title: '数组统计', difficulty: '基础',
        prompt: '定义数组 {1, 2, 3, 4, 5}，计算总和与平均值，按下面格式输出（平均值保留一位小数）。',
        target: 'Sum: 15\nAvg: 3.0',
        starter: '#include <iostream>\n#include <iomanip>\nusing namespace std;\n\nint main() {\n    int nums[] = {1, 2, 3, 4, 5};\n    // 计算并输出\n    \n    return 0;\n}',
        keywords: ['for', 'cout', 'double'], hint: 'sum 用 int，avg 用 double；fixed << setprecision(1)。'
      },
      {
        id: 'cc3', title: '字符串反转', difficulty: '基础',
        prompt: '把字符串 "hello" 反转后输出，不要使用 reverse()。',
        target: 'olleh',
        starter: '#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    string s = "hello";\n    // 用循环反转\n    \n    return 0;\n}',
        keywords: ['for', 'cout', 'size'], hint: '从 s.size() - 1 倒着输出。'
      },
      {
        id: 'cc4', title: 'FizzBuzz', difficulty: '进阶',
        prompt: '输出 1 到 15。3 的倍数输出 Fizz，5 的倍数输出 Buzz，同时是 3 和 5 的倍数输出 FizzBuzz，其余输出数字。',
        target: '1\n2\nFizz\n4\nBuzz\nFizz\n7\n8\nFizz\nBuzz\n11\nFizz\n13\n14\nFizzBuzz',
        starter: '#include <iostream>\nusing namespace std;\n\nint main() {\n    // 1 到 15 的 FizzBuzz\n    \n    return 0;\n}',
        keywords: ['for', 'if', '%', 'cout'], hint: '先判断 i % 15 == 0，再判断 3 和 5。'
      }
    ],
    javascript: [
      {
        id: 'jsc1', title: '偶数平方和', difficulty: '入门',
        prompt: '计算数组 [1, 2, 3, 4, 5] 中所有偶数的平方和，输出结果。',
        target: '20',
        starter: 'const nums = [1, 2, 3, 4, 5];\n// 计算偶数平方和\n\nconsole.log(sum);',
        keywords: ['filter', 'reduce'], hint: 'filter(n => n % 2 === 0)，再 reduce 求平方和。'
      },
      {
        id: 'jsc2', title: '首字母大写', difficulty: '基础',
        prompt: '把字符串 "hello world" 中每个单词的首字母大写，输出 "Hello World"。',
        target: 'Hello World',
        starter: 'const s = "hello world";\n// 每个单词首字母大写\n\nconsole.log(result);',
        keywords: ['split', 'map', 'join'], hint: 'split(" ") → map 首字母 toUpperCase + slice(1) → join(" ")。'
      },
      {
        id: 'jsc3', title: '数组去重', difficulty: '基础',
        prompt: '把数组 [3, 1, 3, 2, 1] 去重并升序，输出结果（用英文逗号连接）。',
        target: '1,2,3',
        starter: 'const nums = [3, 1, 3, 2, 1];\n// 去重、排序、输出\n\nconsole.log(result);',
        keywords: ['Set', 'sort', 'join'], hint: '[...new Set(nums)].sort((a,b)=>a-b).join(",")。'
      },
      {
        id: 'jsc4', title: 'FizzBuzz', difficulty: '进阶',
        prompt: '输出 1 到 15。3 的倍数输出 Fizz，5 的倍数输出 Buzz，同时是 3 和 5 的倍数输出 FizzBuzz，其余输出数字。每行一个。',
        target: '1\n2\nFizz\n4\nBuzz\nFizz\n7\n8\nFizz\nBuzz\n11\nFizz\n13\n14\nFizzBuzz',
        starter: 'for (let i = 1; i <= 15; i++) {\n  // 补全 FizzBuzz\n  \n}',
        keywords: ['for', 'if', '%', 'console'], hint: '先判断 i % 15 === 0，再判断 3 和 5。'
      }
    ]
  };

  const BOT_DIFFICULTIES = [
    { id: 'rookie', name: '入门', en: 'ROOKIE', color: '#8fd6c8', accuracy: 0.34, codeMin: 60, codeMax: 170, tick: 3200, ratingOffset: -180, desc: '节奏较慢，适合熟悉题型。' },
    { id: 'standard', name: '标准', en: 'STANDARD', color: '#e9c98b', accuracy: 0.56, codeMin: 110, codeMax: 230, tick: 2400, ratingOffset: 0, desc: '接近你的评分，正常压力。' },
    { id: 'veteran', name: '困难', en: 'VETERAN', color: '#a78bfa', accuracy: 0.76, codeMin: 170, codeMax: 270, tick: 1700, ratingOffset: 150, desc: '出手更快，需要稳定发挥。' },
    { id: 'aurora', name: '极光', en: 'AURORA', color: '#b8ff7a', accuracy: 0.92, codeMin: 220, codeMax: 300, tick: 1100, ratingOffset: 300, desc: '极限镜像，几乎不失误。' }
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
    { id: 'aurora', name: '极光', en: 'Aurora' },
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
