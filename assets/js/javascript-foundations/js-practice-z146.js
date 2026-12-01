/* z146 · JavaScript 练习场 54 -> 1000：946 道选项重排变式。 */
window.JS_PRACTICE_QUESTIONS = (window.JS_PRACTICE_QUESTIONS || []).concat([
  {
    "id": "z146-js-practice-basic-001",
    "level": "basic",
    "title": "const 能不能重新赋值 · 变式 1",
    "prompt": "运行下面这段代码，最后输出什么？",
    "code": "const score = 60;\nscore = 80;\nconsole.log(score);",
    "options": [
      "60",
      "undefined",
      "80",
      "抛错 TypeError"
    ],
    "answer": 3,
    "output": "抛错：TypeError: Assignment to constant variable.",
    "why": "const 锁的是变量绑定，不是对象内容。对 score 再次赋值会在执行阶段抛 TypeError，后面的 console.log 不会执行。",
    "point": "const 不能重新绑定；对象内部属性仍然可以改。"
  },
  {
    "id": "z146-js-practice-basic-002",
    "level": "basic",
    "title": "== 与 === 的结果 · 变式 1",
    "prompt": "下面这行会打印出哪一组结果？",
    "code": "console.log(0 == \"0\", 0 === \"0\");",
    "options": [
      "true true",
      "false false",
      "true false",
      "false true"
    ],
    "answer": 2,
    "output": "true false",
    "why": "== 会做类型转换，字符串 \"0\" 被转成数字 0，所以为 true；=== 先比较类型，number 与 string 不同，直接为 false。",
    "point": "默认用 ===；只有明确需要类型转换时才考虑 ==。"
  },
  {
    "id": "z146-js-practice-basic-003",
    "level": "basic",
    "title": "typeof null 的历史遗留 · 变式 1",
    "prompt": "这两次 typeof 分别返回什么？",
    "code": "console.log(typeof null);\nconsole.log(typeof undefined);",
    "options": [
      "null undefined",
      "\"object\" \"object\"",
      "\"object\" \"undefined\"",
      "\"null\" \"undefined\""
    ],
    "answer": 2,
    "output": "object\nundefined",
    "why": "typeof null 返回 \"object\" 是早期 JavaScript 的遗留 bug；undefined 的类型才是 \"undefined\"。判断 null 应直接用 value === null。",
    "point": "typeof null === \"object\"，不能拿它判断 null。"
  },
  {
    "id": "z146-js-practice-basic-004",
    "level": "basic",
    "title": "NaN 与自身相不相等 · 变式 1",
    "prompt": "两次判断分别输出什么？",
    "code": "console.log(NaN === NaN);\nconsole.log(Number.isNaN(NaN));",
    "options": [
      "true true",
      "false false",
      "true false",
      "false true"
    ],
    "answer": 3,
    "output": "false\ntrue",
    "why": "NaN 不等于任何值，包括它自己；Number.isNaN 专门检测“值就是 NaN”，返回 true。",
    "point": "判断 NaN 用 Number.isNaN(value)，不要用 value === NaN。"
  },
  {
    "id": "z146-js-practice-basic-005",
    "level": "basic",
    "title": "减号与加号的类型转换 · 变式 1",
    "prompt": "这一行会输出什么？",
    "code": "console.log(\"5\" - 2, \"5\" + 2);",
    "options": [
      "3 7",
      "\"52\" \"52\"",
      "3 \"52\"",
      "\"52\" 7"
    ],
    "answer": 2,
    "output": "3 \"52\"",
    "why": "减号只做数学运算，字符串 \"5\" 被转成数字 5，结果是 3；加号遇到字符串会做拼接，得到字符串 \"52\"。",
    "point": "+ 有字符串拼接语义，- 没有；混合类型时先显式转换。"
  },
  {
    "id": "z146-js-practice-basic-006",
    "level": "basic",
    "title": "把 length 改小之后 · 变式 1",
    "prompt": "执行完下面三行，list 变成什么？",
    "code": "const list = [1, 2, 3];\nlist.length = 1;\nconsole.log(list);",
    "options": [
      "[1, 2, 3]",
      "抛错",
      "[1]",
      "[1, 2]"
    ],
    "answer": 2,
    "output": "[1]",
    "why": "数组的 length 是可写属性。把它改小会截断尾部元素，list 只剩索引 0 的 1；这不是创建新数组。",
    "point": "改 length 会原地截断数组；需要副本时先展开或 slice。"
  },
  {
    "id": "z146-js-practice-basic-007",
    "level": "basic",
    "title": "?? 只兜住哪两个值 · 变式 1",
    "prompt": "name 没有被赋值，这行输出什么？",
    "code": "let name;\nconsole.log(name ?? \"匿名\");",
    "options": [
      "匿名",
      "抛错",
      "undefined",
      "null"
    ],
    "answer": 0,
    "output": "匿名",
    "why": "?? 只在左侧是 null 或 undefined 时使用右侧默认值。name 声明未赋值，值是 undefined，所以输出 \"匿名\"。",
    "point": "?? 与 || 不同：|| 会把 0、\"\"、false 也当成假值替换掉。"
  },
  {
    "id": "z146-js-practice-basic-008",
    "level": "basic",
    "title": "空数组是真还是假 · 变式 1",
    "prompt": "这段 if 会走哪个分支？",
    "code": "if ([]) {\n  console.log(\"真值\");\n} else {\n  console.log(\"假值\");\n}",
    "options": [
      "真值",
      "两个都不打印",
      "假值",
      "抛错"
    ],
    "answer": 0,
    "output": "真值",
    "why": "数组是对象，所有对象在布尔转换时都是 true。空数组不是“空值”，[] 的真假值与它的 length 无关。",
    "point": "对象（包括空数组、空对象）都是真值；判断空集合要看 length 或 keys。"
  },
  {
    "id": "z146-js-practice-basic-009",
    "level": "basic",
    "title": "const 重新赋值 · 变式 1",
    "prompt": "运行下面代码，最后输出什么？",
    "code": "const score = 60;\nscore = 80;\nconsole.log(score);",
    "options": [
      "60",
      "抛错 TypeError",
      "undefined",
      "80"
    ],
    "answer": 1,
    "output": "抛错 TypeError",
    "why": "const 绑定不可重新赋值，第二行在执行阶段抛 TypeError。",
    "point": "const 锁绑定，不锁对象属性。"
  },
  {
    "id": "z146-js-practice-basic-010",
    "level": "basic",
    "title": "typeof null · 变式 1",
    "prompt": "输出什么？",
    "code": "console.log(typeof null);",
    "options": [
      "\"null\"",
      "\"undefined\"",
      "null",
      "\"object\""
    ],
    "answer": 3,
    "output": "\"object\"",
    "why": "typeof null 返回 \"object\"，这是历史遗留行为。",
    "point": "判断 null 用 value === null。"
  },
  {
    "id": "z146-js-practice-basic-011",
    "level": "basic",
    "title": "两个空数组相加 · 变式 1",
    "prompt": "输出什么？",
    "code": "console.log([] + []);",
    "options": [
      "[]",
      "0",
      "NaN",
      "\"\""
    ],
    "answer": 3,
    "output": "\"\"",
    "why": "数组转字符串都是空串，+ 做字符串拼接得到空串。",
    "point": "+ 遇到对象会先 ToPrimitive。"
  },
  {
    "id": "z146-js-practice-basic-012",
    "level": "basic",
    "title": "数组加数组 · 变式 1",
    "prompt": "输出什么？",
    "code": "console.log([1,2] + [3]);",
    "options": [
      "[1,2,3]",
      "\"1,2,3\"",
      "NaN",
      "\"1,23\""
    ],
    "answer": 3,
    "output": "\"1,23\"",
    "why": "[1,2] 转成 \"1,2\"，[3] 转成 \"3\"，拼接得 \"1,23\"。",
    "point": "数组 + 数组是字符串拼接，不是合并。"
  },
  {
    "id": "z146-js-practice-basic-013",
    "level": "basic",
    "title": "NaN 比较 · 变式 1",
    "prompt": "输出什么？",
    "code": "console.log(NaN === NaN);",
    "options": [
      "true",
      "抛错",
      "undefined",
      "false"
    ],
    "answer": 3,
    "output": "false",
    "why": "NaN 不等于任何值，包括自己。",
    "point": "判断 NaN 用 Number.isNaN。"
  },
  {
    "id": "z146-js-practice-basic-014",
    "level": "basic",
    "title": "0 == false · 变式 1",
    "prompt": "输出什么？",
    "code": "console.log(0 == false);",
    "options": [
      "true",
      "抛错",
      "null",
      "false"
    ],
    "answer": 0,
    "output": "true",
    "why": "== 会做类型转换，false 转成 0，所以相等。",
    "point": "默认用 ===，避免隐式转换。"
  },
  {
    "id": "z146-js-practice-basic-015",
    "level": "basic",
    "title": "null 与 undefined · 变式 1",
    "prompt": "输出什么？",
    "code": "console.log(null == undefined);",
    "options": [
      "true",
      "抛错",
      "0",
      "false"
    ],
    "answer": 0,
    "output": "true",
    "why": "== 规定 null 与 undefined 互相相等。",
    "point": "=== 下两者类型不同，结果为 false。"
  },
  {
    "id": "z146-js-practice-basic-016",
    "level": "basic",
    "title": "函数的 typeof · 变式 1",
    "prompt": "输出什么？",
    "code": "console.log(typeof function(){});",
    "options": [
      "\"object\"",
      "\"undefined\"",
      "\"callable\"",
      "\"function\""
    ],
    "answer": 3,
    "output": "\"function\"",
    "why": "函数是 callable 对象，typeof 特别返回 \"function\"。",
    "point": "typeof 函数返回 function。"
  },
  {
    "id": "z146-js-practice-basic-017",
    "level": "basic",
    "title": "字符串 \"0\" 的真假 · 变式 1",
    "prompt": "输出什么？",
    "code": "console.log(Boolean(\"0\"));",
    "options": [
      "true",
      "抛错",
      "\"0\"",
      "false"
    ],
    "answer": 0,
    "output": "true",
    "why": "非空字符串都是真值，包括 \"0\"。",
    "point": "只有空串 \"\" 是假值。"
  },
  {
    "id": "z146-js-practice-basic-018",
    "level": "basic",
    "title": "数字加字符串 · 变式 1",
    "prompt": "输出什么？",
    "code": "console.log(1 + \"2\");",
    "options": [
      "NaN",
      "\"3\"",
      "3",
      "\"12\""
    ],
    "answer": 3,
    "output": "\"12\"",
    "why": "+ 一侧是字符串时做拼接，1 被转成 \"1\"。",
    "point": "减法会转数字，加法遇到字符串会拼接。"
  },
  {
    "id": "z146-js-practice-basic-019",
    "level": "basic",
    "title": "const 能不能重新赋值 · 变式 2",
    "prompt": "运行下面这段代码，最后输出什么？",
    "code": "const score = 60;\nscore = 80;\nconsole.log(score);",
    "options": [
      "undefined",
      "抛错 TypeError",
      "60",
      "80"
    ],
    "answer": 1,
    "output": "抛错：TypeError: Assignment to constant variable.",
    "why": "const 锁的是变量绑定，不是对象内容。对 score 再次赋值会在执行阶段抛 TypeError，后面的 console.log 不会执行。",
    "point": "const 不能重新绑定；对象内部属性仍然可以改。"
  },
  {
    "id": "z146-js-practice-basic-020",
    "level": "basic",
    "title": "== 与 === 的结果 · 变式 2",
    "prompt": "下面这行会打印出哪一组结果？",
    "code": "console.log(0 == \"0\", 0 === \"0\");",
    "options": [
      "false false",
      "false true",
      "true true",
      "true false"
    ],
    "answer": 3,
    "output": "true false",
    "why": "== 会做类型转换，字符串 \"0\" 被转成数字 0，所以为 true；=== 先比较类型，number 与 string 不同，直接为 false。",
    "point": "默认用 ===；只有明确需要类型转换时才考虑 ==。"
  },
  {
    "id": "z146-js-practice-basic-021",
    "level": "basic",
    "title": "typeof null 的历史遗留 · 变式 2",
    "prompt": "这两次 typeof 分别返回什么？",
    "code": "console.log(typeof null);\nconsole.log(typeof undefined);",
    "options": [
      "\"object\" \"object\"",
      "\"null\" \"undefined\"",
      "null undefined",
      "\"object\" \"undefined\""
    ],
    "answer": 3,
    "output": "object\nundefined",
    "why": "typeof null 返回 \"object\" 是早期 JavaScript 的遗留 bug；undefined 的类型才是 \"undefined\"。判断 null 应直接用 value === null。",
    "point": "typeof null === \"object\"，不能拿它判断 null。"
  },
  {
    "id": "z146-js-practice-basic-022",
    "level": "basic",
    "title": "NaN 与自身相不相等 · 变式 2",
    "prompt": "两次判断分别输出什么？",
    "code": "console.log(NaN === NaN);\nconsole.log(Number.isNaN(NaN));",
    "options": [
      "false false",
      "false true",
      "true true",
      "true false"
    ],
    "answer": 1,
    "output": "false\ntrue",
    "why": "NaN 不等于任何值，包括它自己；Number.isNaN 专门检测“值就是 NaN”，返回 true。",
    "point": "判断 NaN 用 Number.isNaN(value)，不要用 value === NaN。"
  },
  {
    "id": "z146-js-practice-basic-023",
    "level": "basic",
    "title": "减号与加号的类型转换 · 变式 2",
    "prompt": "这一行会输出什么？",
    "code": "console.log(\"5\" - 2, \"5\" + 2);",
    "options": [
      "\"52\" \"52\"",
      "\"52\" 7",
      "3 7",
      "3 \"52\""
    ],
    "answer": 3,
    "output": "3 \"52\"",
    "why": "减号只做数学运算，字符串 \"5\" 被转成数字 5，结果是 3；加号遇到字符串会做拼接，得到字符串 \"52\"。",
    "point": "+ 有字符串拼接语义，- 没有；混合类型时先显式转换。"
  },
  {
    "id": "z146-js-practice-basic-024",
    "level": "basic",
    "title": "把 length 改小之后 · 变式 2",
    "prompt": "执行完下面三行，list 变成什么？",
    "code": "const list = [1, 2, 3];\nlist.length = 1;\nconsole.log(list);",
    "options": [
      "抛错",
      "[1, 2]",
      "[1, 2, 3]",
      "[1]"
    ],
    "answer": 3,
    "output": "[1]",
    "why": "数组的 length 是可写属性。把它改小会截断尾部元素，list 只剩索引 0 的 1；这不是创建新数组。",
    "point": "改 length 会原地截断数组；需要副本时先展开或 slice。"
  },
  {
    "id": "z146-js-practice-basic-025",
    "level": "basic",
    "title": "?? 只兜住哪两个值 · 变式 2",
    "prompt": "name 没有被赋值，这行输出什么？",
    "code": "let name;\nconsole.log(name ?? \"匿名\");",
    "options": [
      "抛错",
      "null",
      "匿名",
      "undefined"
    ],
    "answer": 2,
    "output": "匿名",
    "why": "?? 只在左侧是 null 或 undefined 时使用右侧默认值。name 声明未赋值，值是 undefined，所以输出 \"匿名\"。",
    "point": "?? 与 || 不同：|| 会把 0、\"\"、false 也当成假值替换掉。"
  },
  {
    "id": "z146-js-practice-basic-026",
    "level": "basic",
    "title": "空数组是真还是假 · 变式 2",
    "prompt": "这段 if 会走哪个分支？",
    "code": "if ([]) {\n  console.log(\"真值\");\n} else {\n  console.log(\"假值\");\n}",
    "options": [
      "两个都不打印",
      "抛错",
      "真值",
      "假值"
    ],
    "answer": 2,
    "output": "真值",
    "why": "数组是对象，所有对象在布尔转换时都是 true。空数组不是“空值”，[] 的真假值与它的 length 无关。",
    "point": "对象（包括空数组、空对象）都是真值；判断空集合要看 length 或 keys。"
  },
  {
    "id": "z146-js-practice-basic-027",
    "level": "basic",
    "title": "const 重新赋值 · 变式 2",
    "prompt": "运行下面代码，最后输出什么？",
    "code": "const score = 60;\nscore = 80;\nconsole.log(score);",
    "options": [
      "60",
      "抛错 TypeError",
      "80",
      "undefined"
    ],
    "answer": 1,
    "output": "抛错 TypeError",
    "why": "const 绑定不可重新赋值，第二行在执行阶段抛 TypeError。",
    "point": "const 锁绑定，不锁对象属性。"
  },
  {
    "id": "z146-js-practice-basic-028",
    "level": "basic",
    "title": "typeof null · 变式 2",
    "prompt": "输出什么？",
    "code": "console.log(typeof null);",
    "options": [
      "\"null\"",
      "\"undefined\"",
      "\"object\"",
      "null"
    ],
    "answer": 2,
    "output": "\"object\"",
    "why": "typeof null 返回 \"object\"，这是历史遗留行为。",
    "point": "判断 null 用 value === null。"
  },
  {
    "id": "z146-js-practice-basic-029",
    "level": "basic",
    "title": "两个空数组相加 · 变式 2",
    "prompt": "输出什么？",
    "code": "console.log([] + []);",
    "options": [
      "[]",
      "0",
      "\"\"",
      "NaN"
    ],
    "answer": 2,
    "output": "\"\"",
    "why": "数组转字符串都是空串，+ 做字符串拼接得到空串。",
    "point": "+ 遇到对象会先 ToPrimitive。"
  },
  {
    "id": "z146-js-practice-basic-030",
    "level": "basic",
    "title": "数组加数组 · 变式 2",
    "prompt": "输出什么？",
    "code": "console.log([1,2] + [3]);",
    "options": [
      "[1,2,3]",
      "\"1,2,3\"",
      "\"1,23\"",
      "NaN"
    ],
    "answer": 2,
    "output": "\"1,23\"",
    "why": "[1,2] 转成 \"1,2\"，[3] 转成 \"3\"，拼接得 \"1,23\"。",
    "point": "数组 + 数组是字符串拼接，不是合并。"
  },
  {
    "id": "z146-js-practice-basic-031",
    "level": "basic",
    "title": "NaN 比较 · 变式 2",
    "prompt": "输出什么？",
    "code": "console.log(NaN === NaN);",
    "options": [
      "true",
      "抛错",
      "false",
      "undefined"
    ],
    "answer": 2,
    "output": "false",
    "why": "NaN 不等于任何值，包括自己。",
    "point": "判断 NaN 用 Number.isNaN。"
  },
  {
    "id": "z146-js-practice-basic-032",
    "level": "basic",
    "title": "0 == false · 变式 2",
    "prompt": "输出什么？",
    "code": "console.log(0 == false);",
    "options": [
      "true",
      "抛错",
      "false",
      "null"
    ],
    "answer": 0,
    "output": "true",
    "why": "== 会做类型转换，false 转成 0，所以相等。",
    "point": "默认用 ===，避免隐式转换。"
  },
  {
    "id": "z146-js-practice-basic-033",
    "level": "basic",
    "title": "null 与 undefined · 变式 2",
    "prompt": "输出什么？",
    "code": "console.log(null == undefined);",
    "options": [
      "true",
      "抛错",
      "false",
      "0"
    ],
    "answer": 0,
    "output": "true",
    "why": "== 规定 null 与 undefined 互相相等。",
    "point": "=== 下两者类型不同，结果为 false。"
  },
  {
    "id": "z146-js-practice-basic-034",
    "level": "basic",
    "title": "函数的 typeof · 变式 2",
    "prompt": "输出什么？",
    "code": "console.log(typeof function(){});",
    "options": [
      "\"object\"",
      "\"undefined\"",
      "\"function\"",
      "\"callable\""
    ],
    "answer": 2,
    "output": "\"function\"",
    "why": "函数是 callable 对象，typeof 特别返回 \"function\"。",
    "point": "typeof 函数返回 function。"
  },
  {
    "id": "z146-js-practice-basic-035",
    "level": "basic",
    "title": "字符串 \"0\" 的真假 · 变式 2",
    "prompt": "输出什么？",
    "code": "console.log(Boolean(\"0\"));",
    "options": [
      "true",
      "抛错",
      "false",
      "\"0\""
    ],
    "answer": 0,
    "output": "true",
    "why": "非空字符串都是真值，包括 \"0\"。",
    "point": "只有空串 \"\" 是假值。"
  },
  {
    "id": "z146-js-practice-basic-036",
    "level": "basic",
    "title": "数字加字符串 · 变式 2",
    "prompt": "输出什么？",
    "code": "console.log(1 + \"2\");",
    "options": [
      "\"3\"",
      "NaN",
      "\"12\"",
      "3"
    ],
    "answer": 2,
    "output": "\"12\"",
    "why": "+ 一侧是字符串时做拼接，1 被转成 \"1\"。",
    "point": "减法会转数字，加法遇到字符串会拼接。"
  },
  {
    "id": "z146-js-practice-basic-037",
    "level": "basic",
    "title": "const 能不能重新赋值 · 变式 3",
    "prompt": "运行下面这段代码，最后输出什么？",
    "code": "const score = 60;\nscore = 80;\nconsole.log(score);",
    "options": [
      "80",
      "60",
      "抛错 TypeError",
      "undefined"
    ],
    "answer": 2,
    "output": "抛错：TypeError: Assignment to constant variable.",
    "why": "const 锁的是变量绑定，不是对象内容。对 score 再次赋值会在执行阶段抛 TypeError，后面的 console.log 不会执行。",
    "point": "const 不能重新绑定；对象内部属性仍然可以改。"
  },
  {
    "id": "z146-js-practice-basic-038",
    "level": "basic",
    "title": "== 与 === 的结果 · 变式 3",
    "prompt": "下面这行会打印出哪一组结果？",
    "code": "console.log(0 == \"0\", 0 === \"0\");",
    "options": [
      "true false",
      "true true",
      "false true",
      "false false"
    ],
    "answer": 0,
    "output": "true false",
    "why": "== 会做类型转换，字符串 \"0\" 被转成数字 0，所以为 true；=== 先比较类型，number 与 string 不同，直接为 false。",
    "point": "默认用 ===；只有明确需要类型转换时才考虑 ==。"
  },
  {
    "id": "z146-js-practice-basic-039",
    "level": "basic",
    "title": "typeof null 的历史遗留 · 变式 3",
    "prompt": "这两次 typeof 分别返回什么？",
    "code": "console.log(typeof null);\nconsole.log(typeof undefined);",
    "options": [
      "\"object\" \"undefined\"",
      "null undefined",
      "\"null\" \"undefined\"",
      "\"object\" \"object\""
    ],
    "answer": 0,
    "output": "object\nundefined",
    "why": "typeof null 返回 \"object\" 是早期 JavaScript 的遗留 bug；undefined 的类型才是 \"undefined\"。判断 null 应直接用 value === null。",
    "point": "typeof null === \"object\"，不能拿它判断 null。"
  },
  {
    "id": "z146-js-practice-basic-040",
    "level": "basic",
    "title": "NaN 与自身相不相等 · 变式 3",
    "prompt": "两次判断分别输出什么？",
    "code": "console.log(NaN === NaN);\nconsole.log(Number.isNaN(NaN));",
    "options": [
      "true false",
      "true true",
      "false true",
      "false false"
    ],
    "answer": 2,
    "output": "false\ntrue",
    "why": "NaN 不等于任何值，包括它自己；Number.isNaN 专门检测“值就是 NaN”，返回 true。",
    "point": "判断 NaN 用 Number.isNaN(value)，不要用 value === NaN。"
  },
  {
    "id": "z146-js-practice-basic-041",
    "level": "basic",
    "title": "减号与加号的类型转换 · 变式 3",
    "prompt": "这一行会输出什么？",
    "code": "console.log(\"5\" - 2, \"5\" + 2);",
    "options": [
      "3 \"52\"",
      "3 7",
      "\"52\" 7",
      "\"52\" \"52\""
    ],
    "answer": 0,
    "output": "3 \"52\"",
    "why": "减号只做数学运算，字符串 \"5\" 被转成数字 5，结果是 3；加号遇到字符串会做拼接，得到字符串 \"52\"。",
    "point": "+ 有字符串拼接语义，- 没有；混合类型时先显式转换。"
  },
  {
    "id": "z146-js-practice-basic-042",
    "level": "basic",
    "title": "把 length 改小之后 · 变式 3",
    "prompt": "执行完下面三行，list 变成什么？",
    "code": "const list = [1, 2, 3];\nlist.length = 1;\nconsole.log(list);",
    "options": [
      "[1]",
      "[1, 2, 3]",
      "[1, 2]",
      "抛错"
    ],
    "answer": 0,
    "output": "[1]",
    "why": "数组的 length 是可写属性。把它改小会截断尾部元素，list 只剩索引 0 的 1；这不是创建新数组。",
    "point": "改 length 会原地截断数组；需要副本时先展开或 slice。"
  },
  {
    "id": "z146-js-practice-basic-043",
    "level": "basic",
    "title": "?? 只兜住哪两个值 · 变式 3",
    "prompt": "name 没有被赋值，这行输出什么？",
    "code": "let name;\nconsole.log(name ?? \"匿名\");",
    "options": [
      "undefined",
      "匿名",
      "null",
      "抛错"
    ],
    "answer": 1,
    "output": "匿名",
    "why": "?? 只在左侧是 null 或 undefined 时使用右侧默认值。name 声明未赋值，值是 undefined，所以输出 \"匿名\"。",
    "point": "?? 与 || 不同：|| 会把 0、\"\"、false 也当成假值替换掉。"
  },
  {
    "id": "z146-js-practice-basic-044",
    "level": "basic",
    "title": "空数组是真还是假 · 变式 3",
    "prompt": "这段 if 会走哪个分支？",
    "code": "if ([]) {\n  console.log(\"真值\");\n} else {\n  console.log(\"假值\");\n}",
    "options": [
      "假值",
      "真值",
      "抛错",
      "两个都不打印"
    ],
    "answer": 1,
    "output": "真值",
    "why": "数组是对象，所有对象在布尔转换时都是 true。空数组不是“空值”，[] 的真假值与它的 length 无关。",
    "point": "对象（包括空数组、空对象）都是真值；判断空集合要看 length 或 keys。"
  },
  {
    "id": "z146-js-practice-basic-045",
    "level": "basic",
    "title": "const 重新赋值 · 变式 3",
    "prompt": "运行下面代码，最后输出什么？",
    "code": "const score = 60;\nscore = 80;\nconsole.log(score);",
    "options": [
      "80",
      "60",
      "抛错 TypeError",
      "undefined"
    ],
    "answer": 2,
    "output": "抛错 TypeError",
    "why": "const 绑定不可重新赋值，第二行在执行阶段抛 TypeError。",
    "point": "const 锁绑定，不锁对象属性。"
  },
  {
    "id": "z146-js-practice-basic-046",
    "level": "basic",
    "title": "typeof null · 变式 3",
    "prompt": "输出什么？",
    "code": "console.log(typeof null);",
    "options": [
      "\"object\"",
      "\"null\"",
      "\"undefined\"",
      "null"
    ],
    "answer": 0,
    "output": "\"object\"",
    "why": "typeof null 返回 \"object\"，这是历史遗留行为。",
    "point": "判断 null 用 value === null。"
  },
  {
    "id": "z146-js-practice-basic-047",
    "level": "basic",
    "title": "两个空数组相加 · 变式 3",
    "prompt": "输出什么？",
    "code": "console.log([] + []);",
    "options": [
      "\"\"",
      "[]",
      "0",
      "NaN"
    ],
    "answer": 0,
    "output": "\"\"",
    "why": "数组转字符串都是空串，+ 做字符串拼接得到空串。",
    "point": "+ 遇到对象会先 ToPrimitive。"
  },
  {
    "id": "z146-js-practice-basic-048",
    "level": "basic",
    "title": "数组加数组 · 变式 3",
    "prompt": "输出什么？",
    "code": "console.log([1,2] + [3]);",
    "options": [
      "\"1,23\"",
      "[1,2,3]",
      "\"1,2,3\"",
      "NaN"
    ],
    "answer": 0,
    "output": "\"1,23\"",
    "why": "[1,2] 转成 \"1,2\"，[3] 转成 \"3\"，拼接得 \"1,23\"。",
    "point": "数组 + 数组是字符串拼接，不是合并。"
  },
  {
    "id": "z146-js-practice-basic-049",
    "level": "basic",
    "title": "NaN 比较 · 变式 3",
    "prompt": "输出什么？",
    "code": "console.log(NaN === NaN);",
    "options": [
      "false",
      "true",
      "抛错",
      "undefined"
    ],
    "answer": 0,
    "output": "false",
    "why": "NaN 不等于任何值，包括自己。",
    "point": "判断 NaN 用 Number.isNaN。"
  },
  {
    "id": "z146-js-practice-basic-050",
    "level": "basic",
    "title": "0 == false · 变式 3",
    "prompt": "输出什么？",
    "code": "console.log(0 == false);",
    "options": [
      "false",
      "true",
      "抛错",
      "null"
    ],
    "answer": 1,
    "output": "true",
    "why": "== 会做类型转换，false 转成 0，所以相等。",
    "point": "默认用 ===，避免隐式转换。"
  },
  {
    "id": "z146-js-practice-basic-051",
    "level": "basic",
    "title": "null 与 undefined · 变式 3",
    "prompt": "输出什么？",
    "code": "console.log(null == undefined);",
    "options": [
      "false",
      "true",
      "抛错",
      "0"
    ],
    "answer": 1,
    "output": "true",
    "why": "== 规定 null 与 undefined 互相相等。",
    "point": "=== 下两者类型不同，结果为 false。"
  },
  {
    "id": "z146-js-practice-basic-052",
    "level": "basic",
    "title": "函数的 typeof · 变式 3",
    "prompt": "输出什么？",
    "code": "console.log(typeof function(){});",
    "options": [
      "\"function\"",
      "\"object\"",
      "\"undefined\"",
      "\"callable\""
    ],
    "answer": 0,
    "output": "\"function\"",
    "why": "函数是 callable 对象，typeof 特别返回 \"function\"。",
    "point": "typeof 函数返回 function。"
  },
  {
    "id": "z146-js-practice-basic-053",
    "level": "basic",
    "title": "字符串 \"0\" 的真假 · 变式 3",
    "prompt": "输出什么？",
    "code": "console.log(Boolean(\"0\"));",
    "options": [
      "false",
      "true",
      "抛错",
      "\"0\""
    ],
    "answer": 1,
    "output": "true",
    "why": "非空字符串都是真值，包括 \"0\"。",
    "point": "只有空串 \"\" 是假值。"
  },
  {
    "id": "z146-js-practice-basic-054",
    "level": "basic",
    "title": "数字加字符串 · 变式 3",
    "prompt": "输出什么？",
    "code": "console.log(1 + \"2\");",
    "options": [
      "\"3\"",
      "3",
      "NaN",
      "\"12\""
    ],
    "answer": 3,
    "output": "\"12\"",
    "why": "+ 一侧是字符串时做拼接，1 被转成 \"1\"。",
    "point": "减法会转数字，加法遇到字符串会拼接。"
  },
  {
    "id": "z146-js-practice-basic-055",
    "level": "basic",
    "title": "const 能不能重新赋值 · 变式 4",
    "prompt": "运行下面这段代码，最后输出什么？",
    "code": "const score = 60;\nscore = 80;\nconsole.log(score);",
    "options": [
      "80",
      "抛错 TypeError",
      "undefined",
      "60"
    ],
    "answer": 1,
    "output": "抛错：TypeError: Assignment to constant variable.",
    "why": "const 锁的是变量绑定，不是对象内容。对 score 再次赋值会在执行阶段抛 TypeError，后面的 console.log 不会执行。",
    "point": "const 不能重新绑定；对象内部属性仍然可以改。"
  },
  {
    "id": "z146-js-practice-basic-056",
    "level": "basic",
    "title": "== 与 === 的结果 · 变式 4",
    "prompt": "下面这行会打印出哪一组结果？",
    "code": "console.log(0 == \"0\", 0 === \"0\");",
    "options": [
      "true false",
      "false true",
      "false false",
      "true true"
    ],
    "answer": 0,
    "output": "true false",
    "why": "== 会做类型转换，字符串 \"0\" 被转成数字 0，所以为 true；=== 先比较类型，number 与 string 不同，直接为 false。",
    "point": "默认用 ===；只有明确需要类型转换时才考虑 ==。"
  },
  {
    "id": "z146-js-practice-basic-057",
    "level": "basic",
    "title": "typeof null 的历史遗留 · 变式 4",
    "prompt": "这两次 typeof 分别返回什么？",
    "code": "console.log(typeof null);\nconsole.log(typeof undefined);",
    "options": [
      "\"object\" \"undefined\"",
      "\"null\" \"undefined\"",
      "\"object\" \"object\"",
      "null undefined"
    ],
    "answer": 0,
    "output": "object\nundefined",
    "why": "typeof null 返回 \"object\" 是早期 JavaScript 的遗留 bug；undefined 的类型才是 \"undefined\"。判断 null 应直接用 value === null。",
    "point": "typeof null === \"object\"，不能拿它判断 null。"
  },
  {
    "id": "z146-js-practice-basic-058",
    "level": "basic",
    "title": "NaN 与自身相不相等 · 变式 4",
    "prompt": "两次判断分别输出什么？",
    "code": "console.log(NaN === NaN);\nconsole.log(Number.isNaN(NaN));",
    "options": [
      "true false",
      "false true",
      "false false",
      "true true"
    ],
    "answer": 1,
    "output": "false\ntrue",
    "why": "NaN 不等于任何值，包括它自己；Number.isNaN 专门检测“值就是 NaN”，返回 true。",
    "point": "判断 NaN 用 Number.isNaN(value)，不要用 value === NaN。"
  },
  {
    "id": "z146-js-practice-basic-059",
    "level": "basic",
    "title": "减号与加号的类型转换 · 变式 4",
    "prompt": "这一行会输出什么？",
    "code": "console.log(\"5\" - 2, \"5\" + 2);",
    "options": [
      "3 \"52\"",
      "\"52\" 7",
      "\"52\" \"52\"",
      "3 7"
    ],
    "answer": 0,
    "output": "3 \"52\"",
    "why": "减号只做数学运算，字符串 \"5\" 被转成数字 5，结果是 3；加号遇到字符串会做拼接，得到字符串 \"52\"。",
    "point": "+ 有字符串拼接语义，- 没有；混合类型时先显式转换。"
  },
  {
    "id": "z146-js-practice-basic-060",
    "level": "basic",
    "title": "把 length 改小之后 · 变式 4",
    "prompt": "执行完下面三行，list 变成什么？",
    "code": "const list = [1, 2, 3];\nlist.length = 1;\nconsole.log(list);",
    "options": [
      "[1]",
      "[1, 2]",
      "抛错",
      "[1, 2, 3]"
    ],
    "answer": 0,
    "output": "[1]",
    "why": "数组的 length 是可写属性。把它改小会截断尾部元素，list 只剩索引 0 的 1；这不是创建新数组。",
    "point": "改 length 会原地截断数组；需要副本时先展开或 slice。"
  },
  {
    "id": "z146-js-practice-basic-061",
    "level": "basic",
    "title": "?? 只兜住哪两个值 · 变式 4",
    "prompt": "name 没有被赋值，这行输出什么？",
    "code": "let name;\nconsole.log(name ?? \"匿名\");",
    "options": [
      "undefined",
      "null",
      "抛错",
      "匿名"
    ],
    "answer": 3,
    "output": "匿名",
    "why": "?? 只在左侧是 null 或 undefined 时使用右侧默认值。name 声明未赋值，值是 undefined，所以输出 \"匿名\"。",
    "point": "?? 与 || 不同：|| 会把 0、\"\"、false 也当成假值替换掉。"
  },
  {
    "id": "z146-js-practice-basic-062",
    "level": "basic",
    "title": "空数组是真还是假 · 变式 4",
    "prompt": "这段 if 会走哪个分支？",
    "code": "if ([]) {\n  console.log(\"真值\");\n} else {\n  console.log(\"假值\");\n}",
    "options": [
      "假值",
      "抛错",
      "两个都不打印",
      "真值"
    ],
    "answer": 3,
    "output": "真值",
    "why": "数组是对象，所有对象在布尔转换时都是 true。空数组不是“空值”，[] 的真假值与它的 length 无关。",
    "point": "对象（包括空数组、空对象）都是真值；判断空集合要看 length 或 keys。"
  },
  {
    "id": "z146-js-practice-basic-063",
    "level": "basic",
    "title": "const 重新赋值 · 变式 4",
    "prompt": "运行下面代码，最后输出什么？",
    "code": "const score = 60;\nscore = 80;\nconsole.log(score);",
    "options": [
      "抛错 TypeError",
      "60",
      "undefined",
      "80"
    ],
    "answer": 0,
    "output": "抛错 TypeError",
    "why": "const 绑定不可重新赋值，第二行在执行阶段抛 TypeError。",
    "point": "const 锁绑定，不锁对象属性。"
  },
  {
    "id": "z146-js-practice-basic-064",
    "level": "basic",
    "title": "typeof null · 变式 4",
    "prompt": "输出什么？",
    "code": "console.log(typeof null);",
    "options": [
      "\"undefined\"",
      "\"null\"",
      "null",
      "\"object\""
    ],
    "answer": 3,
    "output": "\"object\"",
    "why": "typeof null 返回 \"object\"，这是历史遗留行为。",
    "point": "判断 null 用 value === null。"
  },
  {
    "id": "z146-js-practice-basic-065",
    "level": "basic",
    "title": "两个空数组相加 · 变式 4",
    "prompt": "输出什么？",
    "code": "console.log([] + []);",
    "options": [
      "0",
      "[]",
      "NaN",
      "\"\""
    ],
    "answer": 3,
    "output": "\"\"",
    "why": "数组转字符串都是空串，+ 做字符串拼接得到空串。",
    "point": "+ 遇到对象会先 ToPrimitive。"
  },
  {
    "id": "z146-js-practice-basic-066",
    "level": "basic",
    "title": "数组加数组 · 变式 4",
    "prompt": "输出什么？",
    "code": "console.log([1,2] + [3]);",
    "options": [
      "\"1,2,3\"",
      "[1,2,3]",
      "NaN",
      "\"1,23\""
    ],
    "answer": 3,
    "output": "\"1,23\"",
    "why": "[1,2] 转成 \"1,2\"，[3] 转成 \"3\"，拼接得 \"1,23\"。",
    "point": "数组 + 数组是字符串拼接，不是合并。"
  },
  {
    "id": "z146-js-practice-basic-067",
    "level": "basic",
    "title": "NaN 比较 · 变式 4",
    "prompt": "输出什么？",
    "code": "console.log(NaN === NaN);",
    "options": [
      "抛错",
      "true",
      "undefined",
      "false"
    ],
    "answer": 3,
    "output": "false",
    "why": "NaN 不等于任何值，包括自己。",
    "point": "判断 NaN 用 Number.isNaN。"
  },
  {
    "id": "z146-js-practice-basic-068",
    "level": "basic",
    "title": "0 == false · 变式 4",
    "prompt": "输出什么？",
    "code": "console.log(0 == false);",
    "options": [
      "抛错",
      "true",
      "null",
      "false"
    ],
    "answer": 1,
    "output": "true",
    "why": "== 会做类型转换，false 转成 0，所以相等。",
    "point": "默认用 ===，避免隐式转换。"
  },
  {
    "id": "z146-js-practice-basic-069",
    "level": "basic",
    "title": "null 与 undefined · 变式 4",
    "prompt": "输出什么？",
    "code": "console.log(null == undefined);",
    "options": [
      "抛错",
      "true",
      "0",
      "false"
    ],
    "answer": 1,
    "output": "true",
    "why": "== 规定 null 与 undefined 互相相等。",
    "point": "=== 下两者类型不同，结果为 false。"
  },
  {
    "id": "z146-js-practice-basic-070",
    "level": "basic",
    "title": "函数的 typeof · 变式 4",
    "prompt": "输出什么？",
    "code": "console.log(typeof function(){});",
    "options": [
      "\"undefined\"",
      "\"object\"",
      "\"callable\"",
      "\"function\""
    ],
    "answer": 3,
    "output": "\"function\"",
    "why": "函数是 callable 对象，typeof 特别返回 \"function\"。",
    "point": "typeof 函数返回 function。"
  },
  {
    "id": "z146-js-practice-basic-071",
    "level": "basic",
    "title": "字符串 \"0\" 的真假 · 变式 4",
    "prompt": "输出什么？",
    "code": "console.log(Boolean(\"0\"));",
    "options": [
      "抛错",
      "true",
      "\"0\"",
      "false"
    ],
    "answer": 1,
    "output": "true",
    "why": "非空字符串都是真值，包括 \"0\"。",
    "point": "只有空串 \"\" 是假值。"
  },
  {
    "id": "z146-js-practice-basic-072",
    "level": "basic",
    "title": "数字加字符串 · 变式 4",
    "prompt": "输出什么？",
    "code": "console.log(1 + \"2\");",
    "options": [
      "\"12\"",
      "NaN",
      "3",
      "\"3\""
    ],
    "answer": 0,
    "output": "\"12\"",
    "why": "+ 一侧是字符串时做拼接，1 被转成 \"1\"。",
    "point": "减法会转数字，加法遇到字符串会拼接。"
  },
  {
    "id": "z146-js-practice-basic-073",
    "level": "basic",
    "title": "const 能不能重新赋值 · 变式 5",
    "prompt": "运行下面这段代码，最后输出什么？",
    "code": "const score = 60;\nscore = 80;\nconsole.log(score);",
    "options": [
      "抛错 TypeError",
      "undefined",
      "80",
      "60"
    ],
    "answer": 0,
    "output": "抛错：TypeError: Assignment to constant variable.",
    "why": "const 锁的是变量绑定，不是对象内容。对 score 再次赋值会在执行阶段抛 TypeError，后面的 console.log 不会执行。",
    "point": "const 不能重新绑定；对象内部属性仍然可以改。"
  },
  {
    "id": "z146-js-practice-basic-074",
    "level": "basic",
    "title": "== 与 === 的结果 · 变式 5",
    "prompt": "下面这行会打印出哪一组结果？",
    "code": "console.log(0 == \"0\", 0 === \"0\");",
    "options": [
      "false true",
      "false false",
      "true false",
      "true true"
    ],
    "answer": 2,
    "output": "true false",
    "why": "== 会做类型转换，字符串 \"0\" 被转成数字 0，所以为 true；=== 先比较类型，number 与 string 不同，直接为 false。",
    "point": "默认用 ===；只有明确需要类型转换时才考虑 ==。"
  },
  {
    "id": "z146-js-practice-basic-075",
    "level": "basic",
    "title": "typeof null 的历史遗留 · 变式 5",
    "prompt": "这两次 typeof 分别返回什么？",
    "code": "console.log(typeof null);\nconsole.log(typeof undefined);",
    "options": [
      "\"null\" \"undefined\"",
      "\"object\" \"object\"",
      "\"object\" \"undefined\"",
      "null undefined"
    ],
    "answer": 2,
    "output": "object\nundefined",
    "why": "typeof null 返回 \"object\" 是早期 JavaScript 的遗留 bug；undefined 的类型才是 \"undefined\"。判断 null 应直接用 value === null。",
    "point": "typeof null === \"object\"，不能拿它判断 null。"
  },
  {
    "id": "z146-js-practice-basic-076",
    "level": "basic",
    "title": "NaN 与自身相不相等 · 变式 5",
    "prompt": "两次判断分别输出什么？",
    "code": "console.log(NaN === NaN);\nconsole.log(Number.isNaN(NaN));",
    "options": [
      "false true",
      "false false",
      "true false",
      "true true"
    ],
    "answer": 0,
    "output": "false\ntrue",
    "why": "NaN 不等于任何值，包括它自己；Number.isNaN 专门检测“值就是 NaN”，返回 true。",
    "point": "判断 NaN 用 Number.isNaN(value)，不要用 value === NaN。"
  },
  {
    "id": "z146-js-practice-basic-077",
    "level": "basic",
    "title": "减号与加号的类型转换 · 变式 5",
    "prompt": "这一行会输出什么？",
    "code": "console.log(\"5\" - 2, \"5\" + 2);",
    "options": [
      "\"52\" 7",
      "\"52\" \"52\"",
      "3 \"52\"",
      "3 7"
    ],
    "answer": 2,
    "output": "3 \"52\"",
    "why": "减号只做数学运算，字符串 \"5\" 被转成数字 5，结果是 3；加号遇到字符串会做拼接，得到字符串 \"52\"。",
    "point": "+ 有字符串拼接语义，- 没有；混合类型时先显式转换。"
  },
  {
    "id": "z146-js-practice-basic-078",
    "level": "basic",
    "title": "把 length 改小之后 · 变式 5",
    "prompt": "执行完下面三行，list 变成什么？",
    "code": "const list = [1, 2, 3];\nlist.length = 1;\nconsole.log(list);",
    "options": [
      "[1, 2]",
      "抛错",
      "[1]",
      "[1, 2, 3]"
    ],
    "answer": 2,
    "output": "[1]",
    "why": "数组的 length 是可写属性。把它改小会截断尾部元素，list 只剩索引 0 的 1；这不是创建新数组。",
    "point": "改 length 会原地截断数组；需要副本时先展开或 slice。"
  },
  {
    "id": "z146-js-practice-basic-079",
    "level": "basic",
    "title": "?? 只兜住哪两个值 · 变式 5",
    "prompt": "name 没有被赋值，这行输出什么？",
    "code": "let name;\nconsole.log(name ?? \"匿名\");",
    "options": [
      "null",
      "抛错",
      "undefined",
      "匿名"
    ],
    "answer": 3,
    "output": "匿名",
    "why": "?? 只在左侧是 null 或 undefined 时使用右侧默认值。name 声明未赋值，值是 undefined，所以输出 \"匿名\"。",
    "point": "?? 与 || 不同：|| 会把 0、\"\"、false 也当成假值替换掉。"
  },
  {
    "id": "z146-js-practice-basic-080",
    "level": "basic",
    "title": "空数组是真还是假 · 变式 5",
    "prompt": "这段 if 会走哪个分支？",
    "code": "if ([]) {\n  console.log(\"真值\");\n} else {\n  console.log(\"假值\");\n}",
    "options": [
      "抛错",
      "两个都不打印",
      "假值",
      "真值"
    ],
    "answer": 3,
    "output": "真值",
    "why": "数组是对象，所有对象在布尔转换时都是 true。空数组不是“空值”，[] 的真假值与它的 length 无关。",
    "point": "对象（包括空数组、空对象）都是真值；判断空集合要看 length 或 keys。"
  },
  {
    "id": "z146-js-practice-basic-081",
    "level": "basic",
    "title": "const 重新赋值 · 变式 5",
    "prompt": "运行下面代码，最后输出什么？",
    "code": "const score = 60;\nscore = 80;\nconsole.log(score);",
    "options": [
      "undefined",
      "抛错 TypeError",
      "60",
      "80"
    ],
    "answer": 1,
    "output": "抛错 TypeError",
    "why": "const 绑定不可重新赋值，第二行在执行阶段抛 TypeError。",
    "point": "const 锁绑定，不锁对象属性。"
  },
  {
    "id": "z146-js-practice-basic-082",
    "level": "basic",
    "title": "typeof null · 变式 5",
    "prompt": "输出什么？",
    "code": "console.log(typeof null);",
    "options": [
      "null",
      "\"undefined\"",
      "\"null\"",
      "\"object\""
    ],
    "answer": 3,
    "output": "\"object\"",
    "why": "typeof null 返回 \"object\"，这是历史遗留行为。",
    "point": "判断 null 用 value === null。"
  },
  {
    "id": "z146-js-practice-basic-083",
    "level": "basic",
    "title": "两个空数组相加 · 变式 5",
    "prompt": "输出什么？",
    "code": "console.log([] + []);",
    "options": [
      "NaN",
      "0",
      "[]",
      "\"\""
    ],
    "answer": 3,
    "output": "\"\"",
    "why": "数组转字符串都是空串，+ 做字符串拼接得到空串。",
    "point": "+ 遇到对象会先 ToPrimitive。"
  },
  {
    "id": "z146-js-practice-basic-084",
    "level": "basic",
    "title": "数组加数组 · 变式 5",
    "prompt": "输出什么？",
    "code": "console.log([1,2] + [3]);",
    "options": [
      "NaN",
      "\"1,2,3\"",
      "[1,2,3]",
      "\"1,23\""
    ],
    "answer": 3,
    "output": "\"1,23\"",
    "why": "[1,2] 转成 \"1,2\"，[3] 转成 \"3\"，拼接得 \"1,23\"。",
    "point": "数组 + 数组是字符串拼接，不是合并。"
  },
  {
    "id": "z146-js-practice-basic-085",
    "level": "basic",
    "title": "NaN 比较 · 变式 5",
    "prompt": "输出什么？",
    "code": "console.log(NaN === NaN);",
    "options": [
      "undefined",
      "抛错",
      "true",
      "false"
    ],
    "answer": 3,
    "output": "false",
    "why": "NaN 不等于任何值，包括自己。",
    "point": "判断 NaN 用 Number.isNaN。"
  },
  {
    "id": "z146-js-practice-basic-086",
    "level": "basic",
    "title": "0 == false · 变式 5",
    "prompt": "输出什么？",
    "code": "console.log(0 == false);",
    "options": [
      "null",
      "抛错",
      "true",
      "false"
    ],
    "answer": 2,
    "output": "true",
    "why": "== 会做类型转换，false 转成 0，所以相等。",
    "point": "默认用 ===，避免隐式转换。"
  },
  {
    "id": "z146-js-practice-basic-087",
    "level": "basic",
    "title": "null 与 undefined · 变式 5",
    "prompt": "输出什么？",
    "code": "console.log(null == undefined);",
    "options": [
      "0",
      "抛错",
      "true",
      "false"
    ],
    "answer": 2,
    "output": "true",
    "why": "== 规定 null 与 undefined 互相相等。",
    "point": "=== 下两者类型不同，结果为 false。"
  },
  {
    "id": "z146-js-practice-basic-088",
    "level": "basic",
    "title": "函数的 typeof · 变式 5",
    "prompt": "输出什么？",
    "code": "console.log(typeof function(){});",
    "options": [
      "\"callable\"",
      "\"undefined\"",
      "\"object\"",
      "\"function\""
    ],
    "answer": 3,
    "output": "\"function\"",
    "why": "函数是 callable 对象，typeof 特别返回 \"function\"。",
    "point": "typeof 函数返回 function。"
  },
  {
    "id": "z146-js-practice-basic-089",
    "level": "basic",
    "title": "字符串 \"0\" 的真假 · 变式 5",
    "prompt": "输出什么？",
    "code": "console.log(Boolean(\"0\"));",
    "options": [
      "\"0\"",
      "抛错",
      "true",
      "false"
    ],
    "answer": 2,
    "output": "true",
    "why": "非空字符串都是真值，包括 \"0\"。",
    "point": "只有空串 \"\" 是假值。"
  },
  {
    "id": "z146-js-practice-basic-090",
    "level": "basic",
    "title": "数字加字符串 · 变式 5",
    "prompt": "输出什么？",
    "code": "console.log(1 + \"2\");",
    "options": [
      "\"12\"",
      "\"3\"",
      "NaN",
      "3"
    ],
    "answer": 0,
    "output": "\"12\"",
    "why": "+ 一侧是字符串时做拼接，1 被转成 \"1\"。",
    "point": "减法会转数字，加法遇到字符串会拼接。"
  },
  {
    "id": "z146-js-practice-basic-091",
    "level": "basic",
    "title": "const 能不能重新赋值 · 变式 6",
    "prompt": "运行下面这段代码，最后输出什么？",
    "code": "const score = 60;\nscore = 80;\nconsole.log(score);",
    "options": [
      "80",
      "60",
      "抛错 TypeError",
      "undefined"
    ],
    "answer": 2,
    "output": "抛错：TypeError: Assignment to constant variable.",
    "why": "const 锁的是变量绑定，不是对象内容。对 score 再次赋值会在执行阶段抛 TypeError，后面的 console.log 不会执行。",
    "point": "const 不能重新绑定；对象内部属性仍然可以改。"
  },
  {
    "id": "z146-js-practice-basic-092",
    "level": "basic",
    "title": "== 与 === 的结果 · 变式 6",
    "prompt": "下面这行会打印出哪一组结果？",
    "code": "console.log(0 == \"0\", 0 === \"0\");",
    "options": [
      "true false",
      "true true",
      "false true",
      "false false"
    ],
    "answer": 0,
    "output": "true false",
    "why": "== 会做类型转换，字符串 \"0\" 被转成数字 0，所以为 true；=== 先比较类型，number 与 string 不同，直接为 false。",
    "point": "默认用 ===；只有明确需要类型转换时才考虑 ==。"
  },
  {
    "id": "z146-js-practice-basic-093",
    "level": "basic",
    "title": "typeof null 的历史遗留 · 变式 6",
    "prompt": "这两次 typeof 分别返回什么？",
    "code": "console.log(typeof null);\nconsole.log(typeof undefined);",
    "options": [
      "\"object\" \"undefined\"",
      "null undefined",
      "\"null\" \"undefined\"",
      "\"object\" \"object\""
    ],
    "answer": 0,
    "output": "object\nundefined",
    "why": "typeof null 返回 \"object\" 是早期 JavaScript 的遗留 bug；undefined 的类型才是 \"undefined\"。判断 null 应直接用 value === null。",
    "point": "typeof null === \"object\"，不能拿它判断 null。"
  },
  {
    "id": "z146-js-practice-basic-094",
    "level": "basic",
    "title": "NaN 与自身相不相等 · 变式 6",
    "prompt": "两次判断分别输出什么？",
    "code": "console.log(NaN === NaN);\nconsole.log(Number.isNaN(NaN));",
    "options": [
      "true false",
      "true true",
      "false true",
      "false false"
    ],
    "answer": 2,
    "output": "false\ntrue",
    "why": "NaN 不等于任何值，包括它自己；Number.isNaN 专门检测“值就是 NaN”，返回 true。",
    "point": "判断 NaN 用 Number.isNaN(value)，不要用 value === NaN。"
  },
  {
    "id": "z146-js-practice-basic-095",
    "level": "basic",
    "title": "减号与加号的类型转换 · 变式 6",
    "prompt": "这一行会输出什么？",
    "code": "console.log(\"5\" - 2, \"5\" + 2);",
    "options": [
      "3 \"52\"",
      "3 7",
      "\"52\" 7",
      "\"52\" \"52\""
    ],
    "answer": 0,
    "output": "3 \"52\"",
    "why": "减号只做数学运算，字符串 \"5\" 被转成数字 5，结果是 3；加号遇到字符串会做拼接，得到字符串 \"52\"。",
    "point": "+ 有字符串拼接语义，- 没有；混合类型时先显式转换。"
  },
  {
    "id": "z146-js-practice-basic-096",
    "level": "basic",
    "title": "把 length 改小之后 · 变式 6",
    "prompt": "执行完下面三行，list 变成什么？",
    "code": "const list = [1, 2, 3];\nlist.length = 1;\nconsole.log(list);",
    "options": [
      "[1]",
      "[1, 2, 3]",
      "[1, 2]",
      "抛错"
    ],
    "answer": 0,
    "output": "[1]",
    "why": "数组的 length 是可写属性。把它改小会截断尾部元素，list 只剩索引 0 的 1；这不是创建新数组。",
    "point": "改 length 会原地截断数组；需要副本时先展开或 slice。"
  },
  {
    "id": "z146-js-practice-basic-097",
    "level": "basic",
    "title": "?? 只兜住哪两个值 · 变式 6",
    "prompt": "name 没有被赋值，这行输出什么？",
    "code": "let name;\nconsole.log(name ?? \"匿名\");",
    "options": [
      "undefined",
      "匿名",
      "null",
      "抛错"
    ],
    "answer": 1,
    "output": "匿名",
    "why": "?? 只在左侧是 null 或 undefined 时使用右侧默认值。name 声明未赋值，值是 undefined，所以输出 \"匿名\"。",
    "point": "?? 与 || 不同：|| 会把 0、\"\"、false 也当成假值替换掉。"
  },
  {
    "id": "z146-js-practice-basic-098",
    "level": "basic",
    "title": "空数组是真还是假 · 变式 6",
    "prompt": "这段 if 会走哪个分支？",
    "code": "if ([]) {\n  console.log(\"真值\");\n} else {\n  console.log(\"假值\");\n}",
    "options": [
      "假值",
      "真值",
      "抛错",
      "两个都不打印"
    ],
    "answer": 1,
    "output": "真值",
    "why": "数组是对象，所有对象在布尔转换时都是 true。空数组不是“空值”，[] 的真假值与它的 length 无关。",
    "point": "对象（包括空数组、空对象）都是真值；判断空集合要看 length 或 keys。"
  },
  {
    "id": "z146-js-practice-basic-099",
    "level": "basic",
    "title": "const 重新赋值 · 变式 6",
    "prompt": "运行下面代码，最后输出什么？",
    "code": "const score = 60;\nscore = 80;\nconsole.log(score);",
    "options": [
      "80",
      "60",
      "undefined",
      "抛错 TypeError"
    ],
    "answer": 3,
    "output": "抛错 TypeError",
    "why": "const 绑定不可重新赋值，第二行在执行阶段抛 TypeError。",
    "point": "const 锁绑定，不锁对象属性。"
  },
  {
    "id": "z146-js-practice-basic-100",
    "level": "basic",
    "title": "typeof null · 变式 6",
    "prompt": "输出什么？",
    "code": "console.log(typeof null);",
    "options": [
      "\"object\"",
      "\"null\"",
      "null",
      "\"undefined\""
    ],
    "answer": 0,
    "output": "\"object\"",
    "why": "typeof null 返回 \"object\"，这是历史遗留行为。",
    "point": "判断 null 用 value === null。"
  },
  {
    "id": "z146-js-practice-basic-101",
    "level": "basic",
    "title": "两个空数组相加 · 变式 6",
    "prompt": "输出什么？",
    "code": "console.log([] + []);",
    "options": [
      "\"\"",
      "[]",
      "NaN",
      "0"
    ],
    "answer": 0,
    "output": "\"\"",
    "why": "数组转字符串都是空串，+ 做字符串拼接得到空串。",
    "point": "+ 遇到对象会先 ToPrimitive。"
  },
  {
    "id": "z146-js-practice-basic-102",
    "level": "basic",
    "title": "数组加数组 · 变式 6",
    "prompt": "输出什么？",
    "code": "console.log([1,2] + [3]);",
    "options": [
      "\"1,23\"",
      "[1,2,3]",
      "NaN",
      "\"1,2,3\""
    ],
    "answer": 0,
    "output": "\"1,23\"",
    "why": "[1,2] 转成 \"1,2\"，[3] 转成 \"3\"，拼接得 \"1,23\"。",
    "point": "数组 + 数组是字符串拼接，不是合并。"
  },
  {
    "id": "z146-js-practice-basic-103",
    "level": "basic",
    "title": "NaN 比较 · 变式 6",
    "prompt": "输出什么？",
    "code": "console.log(NaN === NaN);",
    "options": [
      "false",
      "true",
      "undefined",
      "抛错"
    ],
    "answer": 0,
    "output": "false",
    "why": "NaN 不等于任何值，包括自己。",
    "point": "判断 NaN 用 Number.isNaN。"
  },
  {
    "id": "z146-js-practice-basic-104",
    "level": "basic",
    "title": "0 == false · 变式 6",
    "prompt": "输出什么？",
    "code": "console.log(0 == false);",
    "options": [
      "false",
      "true",
      "null",
      "抛错"
    ],
    "answer": 1,
    "output": "true",
    "why": "== 会做类型转换，false 转成 0，所以相等。",
    "point": "默认用 ===，避免隐式转换。"
  },
  {
    "id": "z146-js-practice-basic-105",
    "level": "basic",
    "title": "null 与 undefined · 变式 6",
    "prompt": "输出什么？",
    "code": "console.log(null == undefined);",
    "options": [
      "false",
      "true",
      "0",
      "抛错"
    ],
    "answer": 1,
    "output": "true",
    "why": "== 规定 null 与 undefined 互相相等。",
    "point": "=== 下两者类型不同，结果为 false。"
  },
  {
    "id": "z146-js-practice-basic-106",
    "level": "basic",
    "title": "函数的 typeof · 变式 6",
    "prompt": "输出什么？",
    "code": "console.log(typeof function(){});",
    "options": [
      "\"function\"",
      "\"object\"",
      "\"callable\"",
      "\"undefined\""
    ],
    "answer": 0,
    "output": "\"function\"",
    "why": "函数是 callable 对象，typeof 特别返回 \"function\"。",
    "point": "typeof 函数返回 function。"
  },
  {
    "id": "z146-js-practice-basic-107",
    "level": "basic",
    "title": "字符串 \"0\" 的真假 · 变式 6",
    "prompt": "输出什么？",
    "code": "console.log(Boolean(\"0\"));",
    "options": [
      "false",
      "true",
      "\"0\"",
      "抛错"
    ],
    "answer": 1,
    "output": "true",
    "why": "非空字符串都是真值，包括 \"0\"。",
    "point": "只有空串 \"\" 是假值。"
  },
  {
    "id": "z146-js-practice-basic-108",
    "level": "basic",
    "title": "数字加字符串 · 变式 6",
    "prompt": "输出什么？",
    "code": "console.log(1 + \"2\");",
    "options": [
      "NaN",
      "3",
      "\"12\"",
      "\"3\""
    ],
    "answer": 2,
    "output": "\"12\"",
    "why": "+ 一侧是字符串时做拼接，1 被转成 \"1\"。",
    "point": "减法会转数字，加法遇到字符串会拼接。"
  },
  {
    "id": "z146-js-practice-basic-109",
    "level": "basic",
    "title": "const 能不能重新赋值 · 变式 7",
    "prompt": "运行下面这段代码，最后输出什么？",
    "code": "const score = 60;\nscore = 80;\nconsole.log(score);",
    "options": [
      "抛错 TypeError",
      "80",
      "60",
      "undefined"
    ],
    "answer": 0,
    "output": "抛错：TypeError: Assignment to constant variable.",
    "why": "const 锁的是变量绑定，不是对象内容。对 score 再次赋值会在执行阶段抛 TypeError，后面的 console.log 不会执行。",
    "point": "const 不能重新绑定；对象内部属性仍然可以改。"
  },
  {
    "id": "z146-js-practice-basic-110",
    "level": "basic",
    "title": "== 与 === 的结果 · 变式 7",
    "prompt": "下面这行会打印出哪一组结果？",
    "code": "console.log(0 == \"0\", 0 === \"0\");",
    "options": [
      "false true",
      "true false",
      "true true",
      "false false"
    ],
    "answer": 1,
    "output": "true false",
    "why": "== 会做类型转换，字符串 \"0\" 被转成数字 0，所以为 true；=== 先比较类型，number 与 string 不同，直接为 false。",
    "point": "默认用 ===；只有明确需要类型转换时才考虑 ==。"
  },
  {
    "id": "z146-js-practice-basic-111",
    "level": "basic",
    "title": "typeof null 的历史遗留 · 变式 7",
    "prompt": "这两次 typeof 分别返回什么？",
    "code": "console.log(typeof null);\nconsole.log(typeof undefined);",
    "options": [
      "\"null\" \"undefined\"",
      "\"object\" \"undefined\"",
      "null undefined",
      "\"object\" \"object\""
    ],
    "answer": 1,
    "output": "object\nundefined",
    "why": "typeof null 返回 \"object\" 是早期 JavaScript 的遗留 bug；undefined 的类型才是 \"undefined\"。判断 null 应直接用 value === null。",
    "point": "typeof null === \"object\"，不能拿它判断 null。"
  },
  {
    "id": "z146-js-practice-basic-112",
    "level": "basic",
    "title": "NaN 与自身相不相等 · 变式 7",
    "prompt": "两次判断分别输出什么？",
    "code": "console.log(NaN === NaN);\nconsole.log(Number.isNaN(NaN));",
    "options": [
      "false true",
      "true false",
      "true true",
      "false false"
    ],
    "answer": 0,
    "output": "false\ntrue",
    "why": "NaN 不等于任何值，包括它自己；Number.isNaN 专门检测“值就是 NaN”，返回 true。",
    "point": "判断 NaN 用 Number.isNaN(value)，不要用 value === NaN。"
  },
  {
    "id": "z146-js-practice-basic-113",
    "level": "basic",
    "title": "减号与加号的类型转换 · 变式 7",
    "prompt": "这一行会输出什么？",
    "code": "console.log(\"5\" - 2, \"5\" + 2);",
    "options": [
      "\"52\" 7",
      "3 \"52\"",
      "3 7",
      "\"52\" \"52\""
    ],
    "answer": 1,
    "output": "3 \"52\"",
    "why": "减号只做数学运算，字符串 \"5\" 被转成数字 5，结果是 3；加号遇到字符串会做拼接，得到字符串 \"52\"。",
    "point": "+ 有字符串拼接语义，- 没有；混合类型时先显式转换。"
  },
  {
    "id": "z146-js-practice-basic-114",
    "level": "basic",
    "title": "把 length 改小之后 · 变式 7",
    "prompt": "执行完下面三行，list 变成什么？",
    "code": "const list = [1, 2, 3];\nlist.length = 1;\nconsole.log(list);",
    "options": [
      "[1, 2]",
      "[1]",
      "[1, 2, 3]",
      "抛错"
    ],
    "answer": 1,
    "output": "[1]",
    "why": "数组的 length 是可写属性。把它改小会截断尾部元素，list 只剩索引 0 的 1；这不是创建新数组。",
    "point": "改 length 会原地截断数组；需要副本时先展开或 slice。"
  },
  {
    "id": "z146-js-practice-basic-115",
    "level": "basic",
    "title": "?? 只兜住哪两个值 · 变式 7",
    "prompt": "name 没有被赋值，这行输出什么？",
    "code": "let name;\nconsole.log(name ?? \"匿名\");",
    "options": [
      "null",
      "undefined",
      "匿名",
      "抛错"
    ],
    "answer": 2,
    "output": "匿名",
    "why": "?? 只在左侧是 null 或 undefined 时使用右侧默认值。name 声明未赋值，值是 undefined，所以输出 \"匿名\"。",
    "point": "?? 与 || 不同：|| 会把 0、\"\"、false 也当成假值替换掉。"
  },
  {
    "id": "z146-js-practice-basic-116",
    "level": "basic",
    "title": "空数组是真还是假 · 变式 7",
    "prompt": "这段 if 会走哪个分支？",
    "code": "if ([]) {\n  console.log(\"真值\");\n} else {\n  console.log(\"假值\");\n}",
    "options": [
      "抛错",
      "假值",
      "真值",
      "两个都不打印"
    ],
    "answer": 2,
    "output": "真值",
    "why": "数组是对象，所有对象在布尔转换时都是 true。空数组不是“空值”，[] 的真假值与它的 length 无关。",
    "point": "对象（包括空数组、空对象）都是真值；判断空集合要看 length 或 keys。"
  },
  {
    "id": "z146-js-practice-basic-117",
    "level": "basic",
    "title": "const 重新赋值 · 变式 7",
    "prompt": "运行下面代码，最后输出什么？",
    "code": "const score = 60;\nscore = 80;\nconsole.log(score);",
    "options": [
      "60",
      "undefined",
      "抛错 TypeError",
      "80"
    ],
    "answer": 2,
    "output": "抛错 TypeError",
    "why": "const 绑定不可重新赋值，第二行在执行阶段抛 TypeError。",
    "point": "const 锁绑定，不锁对象属性。"
  },
  {
    "id": "z146-js-practice-basic-118",
    "level": "basic",
    "title": "typeof null · 变式 7",
    "prompt": "输出什么？",
    "code": "console.log(typeof null);",
    "options": [
      "\"null\"",
      "null",
      "\"undefined\"",
      "\"object\""
    ],
    "answer": 3,
    "output": "\"object\"",
    "why": "typeof null 返回 \"object\"，这是历史遗留行为。",
    "point": "判断 null 用 value === null。"
  },
  {
    "id": "z146-js-practice-basic-119",
    "level": "basic",
    "title": "两个空数组相加 · 变式 7",
    "prompt": "输出什么？",
    "code": "console.log([] + []);",
    "options": [
      "[]",
      "NaN",
      "0",
      "\"\""
    ],
    "answer": 3,
    "output": "\"\"",
    "why": "数组转字符串都是空串，+ 做字符串拼接得到空串。",
    "point": "+ 遇到对象会先 ToPrimitive。"
  },
  {
    "id": "z146-js-practice-basic-120",
    "level": "basic",
    "title": "数组加数组 · 变式 7",
    "prompt": "输出什么？",
    "code": "console.log([1,2] + [3]);",
    "options": [
      "[1,2,3]",
      "NaN",
      "\"1,2,3\"",
      "\"1,23\""
    ],
    "answer": 3,
    "output": "\"1,23\"",
    "why": "[1,2] 转成 \"1,2\"，[3] 转成 \"3\"，拼接得 \"1,23\"。",
    "point": "数组 + 数组是字符串拼接，不是合并。"
  },
  {
    "id": "z146-js-practice-basic-121",
    "level": "basic",
    "title": "NaN 比较 · 变式 7",
    "prompt": "输出什么？",
    "code": "console.log(NaN === NaN);",
    "options": [
      "true",
      "undefined",
      "抛错",
      "false"
    ],
    "answer": 3,
    "output": "false",
    "why": "NaN 不等于任何值，包括自己。",
    "point": "判断 NaN 用 Number.isNaN。"
  },
  {
    "id": "z146-js-practice-basic-122",
    "level": "basic",
    "title": "0 == false · 变式 7",
    "prompt": "输出什么？",
    "code": "console.log(0 == false);",
    "options": [
      "true",
      "null",
      "抛错",
      "false"
    ],
    "answer": 0,
    "output": "true",
    "why": "== 会做类型转换，false 转成 0，所以相等。",
    "point": "默认用 ===，避免隐式转换。"
  },
  {
    "id": "z146-js-practice-basic-123",
    "level": "basic",
    "title": "null 与 undefined · 变式 7",
    "prompt": "输出什么？",
    "code": "console.log(null == undefined);",
    "options": [
      "true",
      "0",
      "抛错",
      "false"
    ],
    "answer": 0,
    "output": "true",
    "why": "== 规定 null 与 undefined 互相相等。",
    "point": "=== 下两者类型不同，结果为 false。"
  },
  {
    "id": "z146-js-practice-basic-124",
    "level": "basic",
    "title": "函数的 typeof · 变式 7",
    "prompt": "输出什么？",
    "code": "console.log(typeof function(){});",
    "options": [
      "\"object\"",
      "\"callable\"",
      "\"undefined\"",
      "\"function\""
    ],
    "answer": 3,
    "output": "\"function\"",
    "why": "函数是 callable 对象，typeof 特别返回 \"function\"。",
    "point": "typeof 函数返回 function。"
  },
  {
    "id": "z146-js-practice-basic-125",
    "level": "basic",
    "title": "字符串 \"0\" 的真假 · 变式 7",
    "prompt": "输出什么？",
    "code": "console.log(Boolean(\"0\"));",
    "options": [
      "true",
      "\"0\"",
      "抛错",
      "false"
    ],
    "answer": 0,
    "output": "true",
    "why": "非空字符串都是真值，包括 \"0\"。",
    "point": "只有空串 \"\" 是假值。"
  },
  {
    "id": "z146-js-practice-basic-126",
    "level": "basic",
    "title": "数字加字符串 · 变式 7",
    "prompt": "输出什么？",
    "code": "console.log(1 + \"2\");",
    "options": [
      "\"12\"",
      "\"3\"",
      "NaN",
      "3"
    ],
    "answer": 0,
    "output": "\"12\"",
    "why": "+ 一侧是字符串时做拼接，1 被转成 \"1\"。",
    "point": "减法会转数字，加法遇到字符串会拼接。"
  },
  {
    "id": "z146-js-practice-basic-127",
    "level": "basic",
    "title": "const 能不能重新赋值 · 变式 8",
    "prompt": "运行下面这段代码，最后输出什么？",
    "code": "const score = 60;\nscore = 80;\nconsole.log(score);",
    "options": [
      "60",
      "80",
      "undefined",
      "抛错 TypeError"
    ],
    "answer": 3,
    "output": "抛错：TypeError: Assignment to constant variable.",
    "why": "const 锁的是变量绑定，不是对象内容。对 score 再次赋值会在执行阶段抛 TypeError，后面的 console.log 不会执行。",
    "point": "const 不能重新绑定；对象内部属性仍然可以改。"
  },
  {
    "id": "z146-js-practice-basic-128",
    "level": "basic",
    "title": "== 与 === 的结果 · 变式 8",
    "prompt": "下面这行会打印出哪一组结果？",
    "code": "console.log(0 == \"0\", 0 === \"0\");",
    "options": [
      "true true",
      "true false",
      "false false",
      "false true"
    ],
    "answer": 1,
    "output": "true false",
    "why": "== 会做类型转换，字符串 \"0\" 被转成数字 0，所以为 true；=== 先比较类型，number 与 string 不同，直接为 false。",
    "point": "默认用 ===；只有明确需要类型转换时才考虑 ==。"
  },
  {
    "id": "z146-js-practice-basic-129",
    "level": "basic",
    "title": "typeof null 的历史遗留 · 变式 8",
    "prompt": "这两次 typeof 分别返回什么？",
    "code": "console.log(typeof null);\nconsole.log(typeof undefined);",
    "options": [
      "null undefined",
      "\"object\" \"undefined\"",
      "\"object\" \"object\"",
      "\"null\" \"undefined\""
    ],
    "answer": 1,
    "output": "object\nundefined",
    "why": "typeof null 返回 \"object\" 是早期 JavaScript 的遗留 bug；undefined 的类型才是 \"undefined\"。判断 null 应直接用 value === null。",
    "point": "typeof null === \"object\"，不能拿它判断 null。"
  },
  {
    "id": "z146-js-practice-basic-130",
    "level": "basic",
    "title": "NaN 与自身相不相等 · 变式 8",
    "prompt": "两次判断分别输出什么？",
    "code": "console.log(NaN === NaN);\nconsole.log(Number.isNaN(NaN));",
    "options": [
      "true true",
      "true false",
      "false false",
      "false true"
    ],
    "answer": 3,
    "output": "false\ntrue",
    "why": "NaN 不等于任何值，包括它自己；Number.isNaN 专门检测“值就是 NaN”，返回 true。",
    "point": "判断 NaN 用 Number.isNaN(value)，不要用 value === NaN。"
  },
  {
    "id": "z146-js-practice-basic-131",
    "level": "basic",
    "title": "减号与加号的类型转换 · 变式 8",
    "prompt": "这一行会输出什么？",
    "code": "console.log(\"5\" - 2, \"5\" + 2);",
    "options": [
      "3 7",
      "3 \"52\"",
      "\"52\" \"52\"",
      "\"52\" 7"
    ],
    "answer": 1,
    "output": "3 \"52\"",
    "why": "减号只做数学运算，字符串 \"5\" 被转成数字 5，结果是 3；加号遇到字符串会做拼接，得到字符串 \"52\"。",
    "point": "+ 有字符串拼接语义，- 没有；混合类型时先显式转换。"
  },
  {
    "id": "z146-js-practice-basic-132",
    "level": "basic",
    "title": "把 length 改小之后 · 变式 8",
    "prompt": "执行完下面三行，list 变成什么？",
    "code": "const list = [1, 2, 3];\nlist.length = 1;\nconsole.log(list);",
    "options": [
      "[1, 2, 3]",
      "[1]",
      "抛错",
      "[1, 2]"
    ],
    "answer": 1,
    "output": "[1]",
    "why": "数组的 length 是可写属性。把它改小会截断尾部元素，list 只剩索引 0 的 1；这不是创建新数组。",
    "point": "改 length 会原地截断数组；需要副本时先展开或 slice。"
  },
  {
    "id": "z146-js-practice-basic-133",
    "level": "basic",
    "title": "?? 只兜住哪两个值 · 变式 8",
    "prompt": "name 没有被赋值，这行输出什么？",
    "code": "let name;\nconsole.log(name ?? \"匿名\");",
    "options": [
      "匿名",
      "undefined",
      "抛错",
      "null"
    ],
    "answer": 0,
    "output": "匿名",
    "why": "?? 只在左侧是 null 或 undefined 时使用右侧默认值。name 声明未赋值，值是 undefined，所以输出 \"匿名\"。",
    "point": "?? 与 || 不同：|| 会把 0、\"\"、false 也当成假值替换掉。"
  },
  {
    "id": "z146-js-practice-basic-134",
    "level": "basic",
    "title": "空数组是真还是假 · 变式 8",
    "prompt": "这段 if 会走哪个分支？",
    "code": "if ([]) {\n  console.log(\"真值\");\n} else {\n  console.log(\"假值\");\n}",
    "options": [
      "真值",
      "假值",
      "两个都不打印",
      "抛错"
    ],
    "answer": 0,
    "output": "真值",
    "why": "数组是对象，所有对象在布尔转换时都是 true。空数组不是“空值”，[] 的真假值与它的 length 无关。",
    "point": "对象（包括空数组、空对象）都是真值；判断空集合要看 length 或 keys。"
  },
  {
    "id": "z146-js-practice-basic-135",
    "level": "basic",
    "title": "const 重新赋值 · 变式 8",
    "prompt": "运行下面代码，最后输出什么？",
    "code": "const score = 60;\nscore = 80;\nconsole.log(score);",
    "options": [
      "80",
      "抛错 TypeError",
      "undefined",
      "60"
    ],
    "answer": 1,
    "output": "抛错 TypeError",
    "why": "const 绑定不可重新赋值，第二行在执行阶段抛 TypeError。",
    "point": "const 锁绑定，不锁对象属性。"
  },
  {
    "id": "z146-js-practice-basic-136",
    "level": "basic",
    "title": "typeof null · 变式 8",
    "prompt": "输出什么？",
    "code": "console.log(typeof null);",
    "options": [
      "\"object\"",
      "\"undefined\"",
      "null",
      "\"null\""
    ],
    "answer": 0,
    "output": "\"object\"",
    "why": "typeof null 返回 \"object\"，这是历史遗留行为。",
    "point": "判断 null 用 value === null。"
  },
  {
    "id": "z146-js-practice-basic-137",
    "level": "basic",
    "title": "两个空数组相加 · 变式 8",
    "prompt": "输出什么？",
    "code": "console.log([] + []);",
    "options": [
      "\"\"",
      "0",
      "NaN",
      "[]"
    ],
    "answer": 0,
    "output": "\"\"",
    "why": "数组转字符串都是空串，+ 做字符串拼接得到空串。",
    "point": "+ 遇到对象会先 ToPrimitive。"
  },
  {
    "id": "z146-js-practice-basic-138",
    "level": "basic",
    "title": "数组加数组 · 变式 8",
    "prompt": "输出什么？",
    "code": "console.log([1,2] + [3]);",
    "options": [
      "\"1,23\"",
      "\"1,2,3\"",
      "NaN",
      "[1,2,3]"
    ],
    "answer": 0,
    "output": "\"1,23\"",
    "why": "[1,2] 转成 \"1,2\"，[3] 转成 \"3\"，拼接得 \"1,23\"。",
    "point": "数组 + 数组是字符串拼接，不是合并。"
  },
  {
    "id": "z146-js-practice-basic-139",
    "level": "basic",
    "title": "NaN 比较 · 变式 8",
    "prompt": "输出什么？",
    "code": "console.log(NaN === NaN);",
    "options": [
      "false",
      "抛错",
      "undefined",
      "true"
    ],
    "answer": 0,
    "output": "false",
    "why": "NaN 不等于任何值，包括自己。",
    "point": "判断 NaN 用 Number.isNaN。"
  },
  {
    "id": "z146-js-practice-basic-140",
    "level": "basic",
    "title": "0 == false · 变式 8",
    "prompt": "输出什么？",
    "code": "console.log(0 == false);",
    "options": [
      "false",
      "抛错",
      "null",
      "true"
    ],
    "answer": 3,
    "output": "true",
    "why": "== 会做类型转换，false 转成 0，所以相等。",
    "point": "默认用 ===，避免隐式转换。"
  },
  {
    "id": "z146-js-practice-basic-141",
    "level": "basic",
    "title": "null 与 undefined · 变式 8",
    "prompt": "输出什么？",
    "code": "console.log(null == undefined);",
    "options": [
      "false",
      "抛错",
      "0",
      "true"
    ],
    "answer": 3,
    "output": "true",
    "why": "== 规定 null 与 undefined 互相相等。",
    "point": "=== 下两者类型不同，结果为 false。"
  },
  {
    "id": "z146-js-practice-basic-142",
    "level": "basic",
    "title": "函数的 typeof · 变式 8",
    "prompt": "输出什么？",
    "code": "console.log(typeof function(){});",
    "options": [
      "\"function\"",
      "\"undefined\"",
      "\"callable\"",
      "\"object\""
    ],
    "answer": 0,
    "output": "\"function\"",
    "why": "函数是 callable 对象，typeof 特别返回 \"function\"。",
    "point": "typeof 函数返回 function。"
  },
  {
    "id": "z146-js-practice-basic-143",
    "level": "basic",
    "title": "字符串 \"0\" 的真假 · 变式 8",
    "prompt": "输出什么？",
    "code": "console.log(Boolean(\"0\"));",
    "options": [
      "false",
      "抛错",
      "\"0\"",
      "true"
    ],
    "answer": 3,
    "output": "true",
    "why": "非空字符串都是真值，包括 \"0\"。",
    "point": "只有空串 \"\" 是假值。"
  },
  {
    "id": "z146-js-practice-basic-144",
    "level": "basic",
    "title": "数字加字符串 · 变式 8",
    "prompt": "输出什么？",
    "code": "console.log(1 + \"2\");",
    "options": [
      "3",
      "\"3\"",
      "\"12\"",
      "NaN"
    ],
    "answer": 2,
    "output": "\"12\"",
    "why": "+ 一侧是字符串时做拼接，1 被转成 \"1\"。",
    "point": "减法会转数字，加法遇到字符串会拼接。"
  },
  {
    "id": "z146-js-practice-basic-145",
    "level": "basic",
    "title": "const 能不能重新赋值 · 变式 9",
    "prompt": "运行下面这段代码，最后输出什么？",
    "code": "const score = 60;\nscore = 80;\nconsole.log(score);",
    "options": [
      "undefined",
      "80",
      "抛错 TypeError",
      "60"
    ],
    "answer": 2,
    "output": "抛错：TypeError: Assignment to constant variable.",
    "why": "const 锁的是变量绑定，不是对象内容。对 score 再次赋值会在执行阶段抛 TypeError，后面的 console.log 不会执行。",
    "point": "const 不能重新绑定；对象内部属性仍然可以改。"
  },
  {
    "id": "z146-js-practice-basic-146",
    "level": "basic",
    "title": "== 与 === 的结果 · 变式 9",
    "prompt": "下面这行会打印出哪一组结果？",
    "code": "console.log(0 == \"0\", 0 === \"0\");",
    "options": [
      "false false",
      "true false",
      "false true",
      "true true"
    ],
    "answer": 1,
    "output": "true false",
    "why": "== 会做类型转换，字符串 \"0\" 被转成数字 0，所以为 true；=== 先比较类型，number 与 string 不同，直接为 false。",
    "point": "默认用 ===；只有明确需要类型转换时才考虑 ==。"
  },
  {
    "id": "z146-js-practice-basic-147",
    "level": "basic",
    "title": "typeof null 的历史遗留 · 变式 9",
    "prompt": "这两次 typeof 分别返回什么？",
    "code": "console.log(typeof null);\nconsole.log(typeof undefined);",
    "options": [
      "\"object\" \"object\"",
      "\"object\" \"undefined\"",
      "\"null\" \"undefined\"",
      "null undefined"
    ],
    "answer": 1,
    "output": "object\nundefined",
    "why": "typeof null 返回 \"object\" 是早期 JavaScript 的遗留 bug；undefined 的类型才是 \"undefined\"。判断 null 应直接用 value === null。",
    "point": "typeof null === \"object\"，不能拿它判断 null。"
  },
  {
    "id": "z146-js-practice-basic-148",
    "level": "basic",
    "title": "NaN 与自身相不相等 · 变式 9",
    "prompt": "两次判断分别输出什么？",
    "code": "console.log(NaN === NaN);\nconsole.log(Number.isNaN(NaN));",
    "options": [
      "false false",
      "true false",
      "false true",
      "true true"
    ],
    "answer": 2,
    "output": "false\ntrue",
    "why": "NaN 不等于任何值，包括它自己；Number.isNaN 专门检测“值就是 NaN”，返回 true。",
    "point": "判断 NaN 用 Number.isNaN(value)，不要用 value === NaN。"
  },
  {
    "id": "z146-js-practice-basic-149",
    "level": "basic",
    "title": "减号与加号的类型转换 · 变式 9",
    "prompt": "这一行会输出什么？",
    "code": "console.log(\"5\" - 2, \"5\" + 2);",
    "options": [
      "\"52\" \"52\"",
      "3 \"52\"",
      "\"52\" 7",
      "3 7"
    ],
    "answer": 1,
    "output": "3 \"52\"",
    "why": "减号只做数学运算，字符串 \"5\" 被转成数字 5，结果是 3；加号遇到字符串会做拼接，得到字符串 \"52\"。",
    "point": "+ 有字符串拼接语义，- 没有；混合类型时先显式转换。"
  },
  {
    "id": "z146-js-practice-basic-150",
    "level": "basic",
    "title": "把 length 改小之后 · 变式 9",
    "prompt": "执行完下面三行，list 变成什么？",
    "code": "const list = [1, 2, 3];\nlist.length = 1;\nconsole.log(list);",
    "options": [
      "抛错",
      "[1]",
      "[1, 2]",
      "[1, 2, 3]"
    ],
    "answer": 1,
    "output": "[1]",
    "why": "数组的 length 是可写属性。把它改小会截断尾部元素，list 只剩索引 0 的 1；这不是创建新数组。",
    "point": "改 length 会原地截断数组；需要副本时先展开或 slice。"
  },
  {
    "id": "z146-js-practice-basic-151",
    "level": "basic",
    "title": "?? 只兜住哪两个值 · 变式 9",
    "prompt": "name 没有被赋值，这行输出什么？",
    "code": "let name;\nconsole.log(name ?? \"匿名\");",
    "options": [
      "抛错",
      "undefined",
      "null",
      "匿名"
    ],
    "answer": 3,
    "output": "匿名",
    "why": "?? 只在左侧是 null 或 undefined 时使用右侧默认值。name 声明未赋值，值是 undefined，所以输出 \"匿名\"。",
    "point": "?? 与 || 不同：|| 会把 0、\"\"、false 也当成假值替换掉。"
  },
  {
    "id": "z146-js-practice-basic-152",
    "level": "basic",
    "title": "空数组是真还是假 · 变式 9",
    "prompt": "这段 if 会走哪个分支？",
    "code": "if ([]) {\n  console.log(\"真值\");\n} else {\n  console.log(\"假值\");\n}",
    "options": [
      "两个都不打印",
      "假值",
      "抛错",
      "真值"
    ],
    "answer": 3,
    "output": "真值",
    "why": "数组是对象，所有对象在布尔转换时都是 true。空数组不是“空值”，[] 的真假值与它的 length 无关。",
    "point": "对象（包括空数组、空对象）都是真值；判断空集合要看 length 或 keys。"
  },
  {
    "id": "z146-js-practice-basic-153",
    "level": "basic",
    "title": "const 重新赋值 · 变式 9",
    "prompt": "运行下面代码，最后输出什么？",
    "code": "const score = 60;\nscore = 80;\nconsole.log(score);",
    "options": [
      "undefined",
      "80",
      "抛错 TypeError",
      "60"
    ],
    "answer": 2,
    "output": "抛错 TypeError",
    "why": "const 绑定不可重新赋值，第二行在执行阶段抛 TypeError。",
    "point": "const 锁绑定，不锁对象属性。"
  },
  {
    "id": "z146-js-practice-basic-154",
    "level": "basic",
    "title": "typeof null · 变式 9",
    "prompt": "输出什么？",
    "code": "console.log(typeof null);",
    "options": [
      "null",
      "\"object\"",
      "\"undefined\"",
      "\"null\""
    ],
    "answer": 1,
    "output": "\"object\"",
    "why": "typeof null 返回 \"object\"，这是历史遗留行为。",
    "point": "判断 null 用 value === null。"
  },
  {
    "id": "z146-js-practice-basic-155",
    "level": "basic",
    "title": "两个空数组相加 · 变式 9",
    "prompt": "输出什么？",
    "code": "console.log([] + []);",
    "options": [
      "NaN",
      "\"\"",
      "0",
      "[]"
    ],
    "answer": 1,
    "output": "\"\"",
    "why": "数组转字符串都是空串，+ 做字符串拼接得到空串。",
    "point": "+ 遇到对象会先 ToPrimitive。"
  },
  {
    "id": "z146-js-practice-basic-156",
    "level": "basic",
    "title": "数组加数组 · 变式 9",
    "prompt": "输出什么？",
    "code": "console.log([1,2] + [3]);",
    "options": [
      "NaN",
      "\"1,23\"",
      "\"1,2,3\"",
      "[1,2,3]"
    ],
    "answer": 1,
    "output": "\"1,23\"",
    "why": "[1,2] 转成 \"1,2\"，[3] 转成 \"3\"，拼接得 \"1,23\"。",
    "point": "数组 + 数组是字符串拼接，不是合并。"
  },
  {
    "id": "z146-js-practice-basic-157",
    "level": "basic",
    "title": "NaN 比较 · 变式 9",
    "prompt": "输出什么？",
    "code": "console.log(NaN === NaN);",
    "options": [
      "undefined",
      "false",
      "抛错",
      "true"
    ],
    "answer": 1,
    "output": "false",
    "why": "NaN 不等于任何值，包括自己。",
    "point": "判断 NaN 用 Number.isNaN。"
  },
  {
    "id": "z146-js-practice-basic-158",
    "level": "basic",
    "title": "0 == false · 变式 9",
    "prompt": "输出什么？",
    "code": "console.log(0 == false);",
    "options": [
      "null",
      "false",
      "抛错",
      "true"
    ],
    "answer": 3,
    "output": "true",
    "why": "== 会做类型转换，false 转成 0，所以相等。",
    "point": "默认用 ===，避免隐式转换。"
  },
  {
    "id": "z146-js-practice-basic-159",
    "level": "basic",
    "title": "null 与 undefined · 变式 9",
    "prompt": "输出什么？",
    "code": "console.log(null == undefined);",
    "options": [
      "0",
      "false",
      "抛错",
      "true"
    ],
    "answer": 3,
    "output": "true",
    "why": "== 规定 null 与 undefined 互相相等。",
    "point": "=== 下两者类型不同，结果为 false。"
  },
  {
    "id": "z146-js-practice-basic-160",
    "level": "basic",
    "title": "函数的 typeof · 变式 9",
    "prompt": "输出什么？",
    "code": "console.log(typeof function(){});",
    "options": [
      "\"callable\"",
      "\"function\"",
      "\"undefined\"",
      "\"object\""
    ],
    "answer": 1,
    "output": "\"function\"",
    "why": "函数是 callable 对象，typeof 特别返回 \"function\"。",
    "point": "typeof 函数返回 function。"
  },
  {
    "id": "z146-js-practice-basic-161",
    "level": "basic",
    "title": "字符串 \"0\" 的真假 · 变式 9",
    "prompt": "输出什么？",
    "code": "console.log(Boolean(\"0\"));",
    "options": [
      "\"0\"",
      "false",
      "抛错",
      "true"
    ],
    "answer": 3,
    "output": "true",
    "why": "非空字符串都是真值，包括 \"0\"。",
    "point": "只有空串 \"\" 是假值。"
  },
  {
    "id": "z146-js-practice-basic-162",
    "level": "basic",
    "title": "数字加字符串 · 变式 9",
    "prompt": "输出什么？",
    "code": "console.log(1 + \"2\");",
    "options": [
      "\"12\"",
      "NaN",
      "3",
      "\"3\""
    ],
    "answer": 0,
    "output": "\"12\"",
    "why": "+ 一侧是字符串时做拼接，1 被转成 \"1\"。",
    "point": "减法会转数字，加法遇到字符串会拼接。"
  },
  {
    "id": "z146-js-practice-basic-163",
    "level": "basic",
    "title": "const 能不能重新赋值 · 变式 10",
    "prompt": "运行下面这段代码，最后输出什么？",
    "code": "const score = 60;\nscore = 80;\nconsole.log(score);",
    "options": [
      "undefined",
      "60",
      "80",
      "抛错 TypeError"
    ],
    "answer": 3,
    "output": "抛错：TypeError: Assignment to constant variable.",
    "why": "const 锁的是变量绑定，不是对象内容。对 score 再次赋值会在执行阶段抛 TypeError，后面的 console.log 不会执行。",
    "point": "const 不能重新绑定；对象内部属性仍然可以改。"
  },
  {
    "id": "z146-js-practice-basic-164",
    "level": "basic",
    "title": "== 与 === 的结果 · 变式 10",
    "prompt": "下面这行会打印出哪一组结果？",
    "code": "console.log(0 == \"0\", 0 === \"0\");",
    "options": [
      "false false",
      "true true",
      "true false",
      "false true"
    ],
    "answer": 2,
    "output": "true false",
    "why": "== 会做类型转换，字符串 \"0\" 被转成数字 0，所以为 true；=== 先比较类型，number 与 string 不同，直接为 false。",
    "point": "默认用 ===；只有明确需要类型转换时才考虑 ==。"
  },
  {
    "id": "z146-js-practice-basic-165",
    "level": "basic",
    "title": "typeof null 的历史遗留 · 变式 10",
    "prompt": "这两次 typeof 分别返回什么？",
    "code": "console.log(typeof null);\nconsole.log(typeof undefined);",
    "options": [
      "\"object\" \"object\"",
      "null undefined",
      "\"object\" \"undefined\"",
      "\"null\" \"undefined\""
    ],
    "answer": 2,
    "output": "object\nundefined",
    "why": "typeof null 返回 \"object\" 是早期 JavaScript 的遗留 bug；undefined 的类型才是 \"undefined\"。判断 null 应直接用 value === null。",
    "point": "typeof null === \"object\"，不能拿它判断 null。"
  },
  {
    "id": "z146-js-practice-basic-166",
    "level": "basic",
    "title": "NaN 与自身相不相等 · 变式 10",
    "prompt": "两次判断分别输出什么？",
    "code": "console.log(NaN === NaN);\nconsole.log(Number.isNaN(NaN));",
    "options": [
      "false false",
      "true true",
      "true false",
      "false true"
    ],
    "answer": 3,
    "output": "false\ntrue",
    "why": "NaN 不等于任何值，包括它自己；Number.isNaN 专门检测“值就是 NaN”，返回 true。",
    "point": "判断 NaN 用 Number.isNaN(value)，不要用 value === NaN。"
  },
  {
    "id": "z146-js-practice-basic-167",
    "level": "basic",
    "title": "减号与加号的类型转换 · 变式 10",
    "prompt": "这一行会输出什么？",
    "code": "console.log(\"5\" - 2, \"5\" + 2);",
    "options": [
      "\"52\" \"52\"",
      "3 7",
      "3 \"52\"",
      "\"52\" 7"
    ],
    "answer": 2,
    "output": "3 \"52\"",
    "why": "减号只做数学运算，字符串 \"5\" 被转成数字 5，结果是 3；加号遇到字符串会做拼接，得到字符串 \"52\"。",
    "point": "+ 有字符串拼接语义，- 没有；混合类型时先显式转换。"
  },
  {
    "id": "z146-js-practice-basic-168",
    "level": "basic",
    "title": "把 length 改小之后 · 变式 10",
    "prompt": "执行完下面三行，list 变成什么？",
    "code": "const list = [1, 2, 3];\nlist.length = 1;\nconsole.log(list);",
    "options": [
      "抛错",
      "[1, 2, 3]",
      "[1]",
      "[1, 2]"
    ],
    "answer": 2,
    "output": "[1]",
    "why": "数组的 length 是可写属性。把它改小会截断尾部元素，list 只剩索引 0 的 1；这不是创建新数组。",
    "point": "改 length 会原地截断数组；需要副本时先展开或 slice。"
  },
  {
    "id": "z146-js-practice-basic-169",
    "level": "basic",
    "title": "?? 只兜住哪两个值 · 变式 10",
    "prompt": "name 没有被赋值，这行输出什么？",
    "code": "let name;\nconsole.log(name ?? \"匿名\");",
    "options": [
      "抛错",
      "匿名",
      "undefined",
      "null"
    ],
    "answer": 1,
    "output": "匿名",
    "why": "?? 只在左侧是 null 或 undefined 时使用右侧默认值。name 声明未赋值，值是 undefined，所以输出 \"匿名\"。",
    "point": "?? 与 || 不同：|| 会把 0、\"\"、false 也当成假值替换掉。"
  },
  {
    "id": "z146-js-practice-basic-170",
    "level": "basic",
    "title": "空数组是真还是假 · 变式 10",
    "prompt": "这段 if 会走哪个分支？",
    "code": "if ([]) {\n  console.log(\"真值\");\n} else {\n  console.log(\"假值\");\n}",
    "options": [
      "两个都不打印",
      "真值",
      "假值",
      "抛错"
    ],
    "answer": 1,
    "output": "真值",
    "why": "数组是对象，所有对象在布尔转换时都是 true。空数组不是“空值”，[] 的真假值与它的 length 无关。",
    "point": "对象（包括空数组、空对象）都是真值；判断空集合要看 length 或 keys。"
  },
  {
    "id": "z146-js-practice-basic-171",
    "level": "basic",
    "title": "const 重新赋值 · 变式 10",
    "prompt": "运行下面代码，最后输出什么？",
    "code": "const score = 60;\nscore = 80;\nconsole.log(score);",
    "options": [
      "undefined",
      "80",
      "60",
      "抛错 TypeError"
    ],
    "answer": 3,
    "output": "抛错 TypeError",
    "why": "const 绑定不可重新赋值，第二行在执行阶段抛 TypeError。",
    "point": "const 锁绑定，不锁对象属性。"
  },
  {
    "id": "z146-js-practice-basic-172",
    "level": "basic",
    "title": "typeof null · 变式 10",
    "prompt": "输出什么？",
    "code": "console.log(typeof null);",
    "options": [
      "null",
      "\"object\"",
      "\"null\"",
      "\"undefined\""
    ],
    "answer": 1,
    "output": "\"object\"",
    "why": "typeof null 返回 \"object\"，这是历史遗留行为。",
    "point": "判断 null 用 value === null。"
  },
  {
    "id": "z146-js-practice-basic-173",
    "level": "basic",
    "title": "两个空数组相加 · 变式 10",
    "prompt": "输出什么？",
    "code": "console.log([] + []);",
    "options": [
      "NaN",
      "\"\"",
      "[]",
      "0"
    ],
    "answer": 1,
    "output": "\"\"",
    "why": "数组转字符串都是空串，+ 做字符串拼接得到空串。",
    "point": "+ 遇到对象会先 ToPrimitive。"
  },
  {
    "id": "z146-js-practice-basic-174",
    "level": "basic",
    "title": "数组加数组 · 变式 10",
    "prompt": "输出什么？",
    "code": "console.log([1,2] + [3]);",
    "options": [
      "NaN",
      "\"1,23\"",
      "[1,2,3]",
      "\"1,2,3\""
    ],
    "answer": 1,
    "output": "\"1,23\"",
    "why": "[1,2] 转成 \"1,2\"，[3] 转成 \"3\"，拼接得 \"1,23\"。",
    "point": "数组 + 数组是字符串拼接，不是合并。"
  },
  {
    "id": "z146-js-practice-basic-175",
    "level": "basic",
    "title": "NaN 比较 · 变式 10",
    "prompt": "输出什么？",
    "code": "console.log(NaN === NaN);",
    "options": [
      "undefined",
      "false",
      "true",
      "抛错"
    ],
    "answer": 1,
    "output": "false",
    "why": "NaN 不等于任何值，包括自己。",
    "point": "判断 NaN 用 Number.isNaN。"
  },
  {
    "id": "z146-js-practice-basic-176",
    "level": "basic",
    "title": "0 == false · 变式 10",
    "prompt": "输出什么？",
    "code": "console.log(0 == false);",
    "options": [
      "null",
      "false",
      "true",
      "抛错"
    ],
    "answer": 2,
    "output": "true",
    "why": "== 会做类型转换，false 转成 0，所以相等。",
    "point": "默认用 ===，避免隐式转换。"
  },
  {
    "id": "z146-js-practice-basic-177",
    "level": "basic",
    "title": "null 与 undefined · 变式 10",
    "prompt": "输出什么？",
    "code": "console.log(null == undefined);",
    "options": [
      "0",
      "false",
      "true",
      "抛错"
    ],
    "answer": 2,
    "output": "true",
    "why": "== 规定 null 与 undefined 互相相等。",
    "point": "=== 下两者类型不同，结果为 false。"
  },
  {
    "id": "z146-js-practice-basic-178",
    "level": "basic",
    "title": "函数的 typeof · 变式 10",
    "prompt": "输出什么？",
    "code": "console.log(typeof function(){});",
    "options": [
      "\"callable\"",
      "\"function\"",
      "\"object\"",
      "\"undefined\""
    ],
    "answer": 1,
    "output": "\"function\"",
    "why": "函数是 callable 对象，typeof 特别返回 \"function\"。",
    "point": "typeof 函数返回 function。"
  },
  {
    "id": "z146-js-practice-basic-179",
    "level": "basic",
    "title": "字符串 \"0\" 的真假 · 变式 10",
    "prompt": "输出什么？",
    "code": "console.log(Boolean(\"0\"));",
    "options": [
      "\"0\"",
      "false",
      "true",
      "抛错"
    ],
    "answer": 2,
    "output": "true",
    "why": "非空字符串都是真值，包括 \"0\"。",
    "point": "只有空串 \"\" 是假值。"
  },
  {
    "id": "z146-js-practice-basic-180",
    "level": "basic",
    "title": "数字加字符串 · 变式 10",
    "prompt": "输出什么？",
    "code": "console.log(1 + \"2\");",
    "options": [
      "NaN",
      "3",
      "\"12\"",
      "\"3\""
    ],
    "answer": 2,
    "output": "\"12\"",
    "why": "+ 一侧是字符串时做拼接，1 被转成 \"1\"。",
    "point": "减法会转数字，加法遇到字符串会拼接。"
  },
  {
    "id": "z146-js-practice-basic-181",
    "level": "basic",
    "title": "const 能不能重新赋值 · 变式 11",
    "prompt": "运行下面这段代码，最后输出什么？",
    "code": "const score = 60;\nscore = 80;\nconsole.log(score);",
    "options": [
      "60",
      "抛错 TypeError",
      "80",
      "undefined"
    ],
    "answer": 1,
    "output": "抛错：TypeError: Assignment to constant variable.",
    "why": "const 锁的是变量绑定，不是对象内容。对 score 再次赋值会在执行阶段抛 TypeError，后面的 console.log 不会执行。",
    "point": "const 不能重新绑定；对象内部属性仍然可以改。"
  },
  {
    "id": "z146-js-practice-basic-182",
    "level": "basic",
    "title": "== 与 === 的结果 · 变式 11",
    "prompt": "下面这行会打印出哪一组结果？",
    "code": "console.log(0 == \"0\", 0 === \"0\");",
    "options": [
      "true true",
      "false true",
      "true false",
      "false false"
    ],
    "answer": 2,
    "output": "true false",
    "why": "== 会做类型转换，字符串 \"0\" 被转成数字 0，所以为 true；=== 先比较类型，number 与 string 不同，直接为 false。",
    "point": "默认用 ===；只有明确需要类型转换时才考虑 ==。"
  },
  {
    "id": "z146-js-practice-basic-183",
    "level": "basic",
    "title": "typeof null 的历史遗留 · 变式 11",
    "prompt": "这两次 typeof 分别返回什么？",
    "code": "console.log(typeof null);\nconsole.log(typeof undefined);",
    "options": [
      "null undefined",
      "\"null\" \"undefined\"",
      "\"object\" \"undefined\"",
      "\"object\" \"object\""
    ],
    "answer": 2,
    "output": "object\nundefined",
    "why": "typeof null 返回 \"object\" 是早期 JavaScript 的遗留 bug；undefined 的类型才是 \"undefined\"。判断 null 应直接用 value === null。",
    "point": "typeof null === \"object\"，不能拿它判断 null。"
  },
  {
    "id": "z146-js-practice-basic-184",
    "level": "basic",
    "title": "NaN 与自身相不相等 · 变式 11",
    "prompt": "两次判断分别输出什么？",
    "code": "console.log(NaN === NaN);\nconsole.log(Number.isNaN(NaN));",
    "options": [
      "true true",
      "false true",
      "true false",
      "false false"
    ],
    "answer": 1,
    "output": "false\ntrue",
    "why": "NaN 不等于任何值，包括它自己；Number.isNaN 专门检测“值就是 NaN”，返回 true。",
    "point": "判断 NaN 用 Number.isNaN(value)，不要用 value === NaN。"
  },
  {
    "id": "z146-js-practice-basic-185",
    "level": "basic",
    "title": "减号与加号的类型转换 · 变式 11",
    "prompt": "这一行会输出什么？",
    "code": "console.log(\"5\" - 2, \"5\" + 2);",
    "options": [
      "3 7",
      "\"52\" 7",
      "3 \"52\"",
      "\"52\" \"52\""
    ],
    "answer": 2,
    "output": "3 \"52\"",
    "why": "减号只做数学运算，字符串 \"5\" 被转成数字 5，结果是 3；加号遇到字符串会做拼接，得到字符串 \"52\"。",
    "point": "+ 有字符串拼接语义，- 没有；混合类型时先显式转换。"
  },
  {
    "id": "z146-js-practice-basic-186",
    "level": "basic",
    "title": "把 length 改小之后 · 变式 11",
    "prompt": "执行完下面三行，list 变成什么？",
    "code": "const list = [1, 2, 3];\nlist.length = 1;\nconsole.log(list);",
    "options": [
      "[1, 2, 3]",
      "[1, 2]",
      "[1]",
      "抛错"
    ],
    "answer": 2,
    "output": "[1]",
    "why": "数组的 length 是可写属性。把它改小会截断尾部元素，list 只剩索引 0 的 1；这不是创建新数组。",
    "point": "改 length 会原地截断数组；需要副本时先展开或 slice。"
  },
  {
    "id": "z146-js-practice-basic-187",
    "level": "basic",
    "title": "?? 只兜住哪两个值 · 变式 11",
    "prompt": "name 没有被赋值，这行输出什么？",
    "code": "let name;\nconsole.log(name ?? \"匿名\");",
    "options": [
      "匿名",
      "null",
      "undefined",
      "抛错"
    ],
    "answer": 0,
    "output": "匿名",
    "why": "?? 只在左侧是 null 或 undefined 时使用右侧默认值。name 声明未赋值，值是 undefined，所以输出 \"匿名\"。",
    "point": "?? 与 || 不同：|| 会把 0、\"\"、false 也当成假值替换掉。"
  },
  {
    "id": "z146-js-practice-basic-188",
    "level": "basic",
    "title": "空数组是真还是假 · 变式 11",
    "prompt": "这段 if 会走哪个分支？",
    "code": "if ([]) {\n  console.log(\"真值\");\n} else {\n  console.log(\"假值\");\n}",
    "options": [
      "真值",
      "抛错",
      "假值",
      "两个都不打印"
    ],
    "answer": 0,
    "output": "真值",
    "why": "数组是对象，所有对象在布尔转换时都是 true。空数组不是“空值”，[] 的真假值与它的 length 无关。",
    "point": "对象（包括空数组、空对象）都是真值；判断空集合要看 length 或 keys。"
  },
  {
    "id": "z146-js-practice-basic-189",
    "level": "basic",
    "title": "const 重新赋值 · 变式 11",
    "prompt": "运行下面代码，最后输出什么？",
    "code": "const score = 60;\nscore = 80;\nconsole.log(score);",
    "options": [
      "80",
      "60",
      "undefined",
      "抛错 TypeError"
    ],
    "answer": 3,
    "output": "抛错 TypeError",
    "why": "const 绑定不可重新赋值，第二行在执行阶段抛 TypeError。",
    "point": "const 锁绑定，不锁对象属性。"
  },
  {
    "id": "z146-js-practice-basic-190",
    "level": "basic",
    "title": "typeof null · 变式 11",
    "prompt": "输出什么？",
    "code": "console.log(typeof null);",
    "options": [
      "\"object\"",
      "\"null\"",
      "null",
      "\"undefined\""
    ],
    "answer": 0,
    "output": "\"object\"",
    "why": "typeof null 返回 \"object\"，这是历史遗留行为。",
    "point": "判断 null 用 value === null。"
  },
  {
    "id": "z146-js-practice-basic-191",
    "level": "basic",
    "title": "两个空数组相加 · 变式 11",
    "prompt": "输出什么？",
    "code": "console.log([] + []);",
    "options": [
      "\"\"",
      "[]",
      "NaN",
      "0"
    ],
    "answer": 0,
    "output": "\"\"",
    "why": "数组转字符串都是空串，+ 做字符串拼接得到空串。",
    "point": "+ 遇到对象会先 ToPrimitive。"
  },
  {
    "id": "z146-js-practice-basic-192",
    "level": "basic",
    "title": "数组加数组 · 变式 11",
    "prompt": "输出什么？",
    "code": "console.log([1,2] + [3]);",
    "options": [
      "\"1,23\"",
      "[1,2,3]",
      "NaN",
      "\"1,2,3\""
    ],
    "answer": 0,
    "output": "\"1,23\"",
    "why": "[1,2] 转成 \"1,2\"，[3] 转成 \"3\"，拼接得 \"1,23\"。",
    "point": "数组 + 数组是字符串拼接，不是合并。"
  },
  {
    "id": "z146-js-practice-basic-193",
    "level": "basic",
    "title": "NaN 比较 · 变式 11",
    "prompt": "输出什么？",
    "code": "console.log(NaN === NaN);",
    "options": [
      "false",
      "true",
      "undefined",
      "抛错"
    ],
    "answer": 0,
    "output": "false",
    "why": "NaN 不等于任何值，包括自己。",
    "point": "判断 NaN 用 Number.isNaN。"
  },
  {
    "id": "z146-js-practice-basic-194",
    "level": "basic",
    "title": "0 == false · 变式 11",
    "prompt": "输出什么？",
    "code": "console.log(0 == false);",
    "options": [
      "false",
      "true",
      "null",
      "抛错"
    ],
    "answer": 1,
    "output": "true",
    "why": "== 会做类型转换，false 转成 0，所以相等。",
    "point": "默认用 ===，避免隐式转换。"
  },
  {
    "id": "z146-js-practice-basic-195",
    "level": "basic",
    "title": "null 与 undefined · 变式 11",
    "prompt": "输出什么？",
    "code": "console.log(null == undefined);",
    "options": [
      "false",
      "true",
      "0",
      "抛错"
    ],
    "answer": 1,
    "output": "true",
    "why": "== 规定 null 与 undefined 互相相等。",
    "point": "=== 下两者类型不同，结果为 false。"
  },
  {
    "id": "z146-js-practice-basic-196",
    "level": "basic",
    "title": "函数的 typeof · 变式 11",
    "prompt": "输出什么？",
    "code": "console.log(typeof function(){});",
    "options": [
      "\"function\"",
      "\"object\"",
      "\"callable\"",
      "\"undefined\""
    ],
    "answer": 0,
    "output": "\"function\"",
    "why": "函数是 callable 对象，typeof 特别返回 \"function\"。",
    "point": "typeof 函数返回 function。"
  },
  {
    "id": "z146-js-practice-basic-197",
    "level": "basic",
    "title": "字符串 \"0\" 的真假 · 变式 11",
    "prompt": "输出什么？",
    "code": "console.log(Boolean(\"0\"));",
    "options": [
      "false",
      "true",
      "\"0\"",
      "抛错"
    ],
    "answer": 1,
    "output": "true",
    "why": "非空字符串都是真值，包括 \"0\"。",
    "point": "只有空串 \"\" 是假值。"
  },
  {
    "id": "z146-js-practice-basic-198",
    "level": "basic",
    "title": "数字加字符串 · 变式 11",
    "prompt": "输出什么？",
    "code": "console.log(1 + \"2\");",
    "options": [
      "\"12\"",
      "\"3\"",
      "3",
      "NaN"
    ],
    "answer": 0,
    "output": "\"12\"",
    "why": "+ 一侧是字符串时做拼接，1 被转成 \"1\"。",
    "point": "减法会转数字，加法遇到字符串会拼接。"
  },
  {
    "id": "z146-js-practice-basic-199",
    "level": "basic",
    "title": "const 能不能重新赋值 · 变式 12",
    "prompt": "运行下面这段代码，最后输出什么？",
    "code": "const score = 60;\nscore = 80;\nconsole.log(score);",
    "options": [
      "undefined",
      "抛错 TypeError",
      "80",
      "60"
    ],
    "answer": 1,
    "output": "抛错：TypeError: Assignment to constant variable.",
    "why": "const 锁的是变量绑定，不是对象内容。对 score 再次赋值会在执行阶段抛 TypeError，后面的 console.log 不会执行。",
    "point": "const 不能重新绑定；对象内部属性仍然可以改。"
  },
  {
    "id": "z146-js-practice-basic-200",
    "level": "basic",
    "title": "== 与 === 的结果 · 变式 12",
    "prompt": "下面这行会打印出哪一组结果？",
    "code": "console.log(0 == \"0\", 0 === \"0\");",
    "options": [
      "false false",
      "false true",
      "true false",
      "true true"
    ],
    "answer": 2,
    "output": "true false",
    "why": "== 会做类型转换，字符串 \"0\" 被转成数字 0，所以为 true；=== 先比较类型，number 与 string 不同，直接为 false。",
    "point": "默认用 ===；只有明确需要类型转换时才考虑 ==。"
  },
  {
    "id": "z146-js-practice-basic-201",
    "level": "basic",
    "title": "typeof null 的历史遗留 · 变式 12",
    "prompt": "这两次 typeof 分别返回什么？",
    "code": "console.log(typeof null);\nconsole.log(typeof undefined);",
    "options": [
      "\"object\" \"object\"",
      "\"null\" \"undefined\"",
      "\"object\" \"undefined\"",
      "null undefined"
    ],
    "answer": 2,
    "output": "object\nundefined",
    "why": "typeof null 返回 \"object\" 是早期 JavaScript 的遗留 bug；undefined 的类型才是 \"undefined\"。判断 null 应直接用 value === null。",
    "point": "typeof null === \"object\"，不能拿它判断 null。"
  },
  {
    "id": "z146-js-practice-basic-202",
    "level": "basic",
    "title": "NaN 与自身相不相等 · 变式 12",
    "prompt": "两次判断分别输出什么？",
    "code": "console.log(NaN === NaN);\nconsole.log(Number.isNaN(NaN));",
    "options": [
      "false false",
      "false true",
      "true false",
      "true true"
    ],
    "answer": 1,
    "output": "false\ntrue",
    "why": "NaN 不等于任何值，包括它自己；Number.isNaN 专门检测“值就是 NaN”，返回 true。",
    "point": "判断 NaN 用 Number.isNaN(value)，不要用 value === NaN。"
  },
  {
    "id": "z146-js-practice-basic-203",
    "level": "basic",
    "title": "减号与加号的类型转换 · 变式 12",
    "prompt": "这一行会输出什么？",
    "code": "console.log(\"5\" - 2, \"5\" + 2);",
    "options": [
      "\"52\" \"52\"",
      "\"52\" 7",
      "3 \"52\"",
      "3 7"
    ],
    "answer": 2,
    "output": "3 \"52\"",
    "why": "减号只做数学运算，字符串 \"5\" 被转成数字 5，结果是 3；加号遇到字符串会做拼接，得到字符串 \"52\"。",
    "point": "+ 有字符串拼接语义，- 没有；混合类型时先显式转换。"
  },
  {
    "id": "z146-js-practice-basic-204",
    "level": "basic",
    "title": "把 length 改小之后 · 变式 12",
    "prompt": "执行完下面三行，list 变成什么？",
    "code": "const list = [1, 2, 3];\nlist.length = 1;\nconsole.log(list);",
    "options": [
      "抛错",
      "[1, 2]",
      "[1]",
      "[1, 2, 3]"
    ],
    "answer": 2,
    "output": "[1]",
    "why": "数组的 length 是可写属性。把它改小会截断尾部元素，list 只剩索引 0 的 1；这不是创建新数组。",
    "point": "改 length 会原地截断数组；需要副本时先展开或 slice。"
  },
  {
    "id": "z146-js-practice-basic-205",
    "level": "basic",
    "title": "?? 只兜住哪两个值 · 变式 12",
    "prompt": "name 没有被赋值，这行输出什么？",
    "code": "let name;\nconsole.log(name ?? \"匿名\");",
    "options": [
      "抛错",
      "null",
      "undefined",
      "匿名"
    ],
    "answer": 3,
    "output": "匿名",
    "why": "?? 只在左侧是 null 或 undefined 时使用右侧默认值。name 声明未赋值，值是 undefined，所以输出 \"匿名\"。",
    "point": "?? 与 || 不同：|| 会把 0、\"\"、false 也当成假值替换掉。"
  },
  {
    "id": "z146-js-practice-basic-206",
    "level": "basic",
    "title": "空数组是真还是假 · 变式 12",
    "prompt": "这段 if 会走哪个分支？",
    "code": "if ([]) {\n  console.log(\"真值\");\n} else {\n  console.log(\"假值\");\n}",
    "options": [
      "两个都不打印",
      "抛错",
      "假值",
      "真值"
    ],
    "answer": 3,
    "output": "真值",
    "why": "数组是对象，所有对象在布尔转换时都是 true。空数组不是“空值”，[] 的真假值与它的 length 无关。",
    "point": "对象（包括空数组、空对象）都是真值；判断空集合要看 length 或 keys。"
  },
  {
    "id": "z146-js-practice-basic-207",
    "level": "basic",
    "title": "const 重新赋值 · 变式 12",
    "prompt": "运行下面代码，最后输出什么？",
    "code": "const score = 60;\nscore = 80;\nconsole.log(score);",
    "options": [
      "60",
      "undefined",
      "80",
      "抛错 TypeError"
    ],
    "answer": 3,
    "output": "抛错 TypeError",
    "why": "const 绑定不可重新赋值，第二行在执行阶段抛 TypeError。",
    "point": "const 锁绑定，不锁对象属性。"
  },
  {
    "id": "z146-js-practice-basic-208",
    "level": "basic",
    "title": "typeof null · 变式 12",
    "prompt": "输出什么？",
    "code": "console.log(typeof null);",
    "options": [
      "\"null\"",
      "null",
      "\"object\"",
      "\"undefined\""
    ],
    "answer": 2,
    "output": "\"object\"",
    "why": "typeof null 返回 \"object\"，这是历史遗留行为。",
    "point": "判断 null 用 value === null。"
  },
  {
    "id": "z146-js-practice-basic-209",
    "level": "basic",
    "title": "两个空数组相加 · 变式 12",
    "prompt": "输出什么？",
    "code": "console.log([] + []);",
    "options": [
      "[]",
      "NaN",
      "\"\"",
      "0"
    ],
    "answer": 2,
    "output": "\"\"",
    "why": "数组转字符串都是空串，+ 做字符串拼接得到空串。",
    "point": "+ 遇到对象会先 ToPrimitive。"
  },
  {
    "id": "z146-js-practice-basic-210",
    "level": "basic",
    "title": "数组加数组 · 变式 12",
    "prompt": "输出什么？",
    "code": "console.log([1,2] + [3]);",
    "options": [
      "[1,2,3]",
      "NaN",
      "\"1,23\"",
      "\"1,2,3\""
    ],
    "answer": 2,
    "output": "\"1,23\"",
    "why": "[1,2] 转成 \"1,2\"，[3] 转成 \"3\"，拼接得 \"1,23\"。",
    "point": "数组 + 数组是字符串拼接，不是合并。"
  },
  {
    "id": "z146-js-practice-basic-211",
    "level": "basic",
    "title": "NaN 比较 · 变式 12",
    "prompt": "输出什么？",
    "code": "console.log(NaN === NaN);",
    "options": [
      "true",
      "undefined",
      "false",
      "抛错"
    ],
    "answer": 2,
    "output": "false",
    "why": "NaN 不等于任何值，包括自己。",
    "point": "判断 NaN 用 Number.isNaN。"
  },
  {
    "id": "z146-js-practice-basic-212",
    "level": "basic",
    "title": "0 == false · 变式 12",
    "prompt": "输出什么？",
    "code": "console.log(0 == false);",
    "options": [
      "true",
      "null",
      "false",
      "抛错"
    ],
    "answer": 0,
    "output": "true",
    "why": "== 会做类型转换，false 转成 0，所以相等。",
    "point": "默认用 ===，避免隐式转换。"
  },
  {
    "id": "z146-js-practice-basic-213",
    "level": "basic",
    "title": "null 与 undefined · 变式 12",
    "prompt": "输出什么？",
    "code": "console.log(null == undefined);",
    "options": [
      "true",
      "0",
      "false",
      "抛错"
    ],
    "answer": 0,
    "output": "true",
    "why": "== 规定 null 与 undefined 互相相等。",
    "point": "=== 下两者类型不同，结果为 false。"
  },
  {
    "id": "z146-js-practice-basic-214",
    "level": "basic",
    "title": "函数的 typeof · 变式 12",
    "prompt": "输出什么？",
    "code": "console.log(typeof function(){});",
    "options": [
      "\"object\"",
      "\"callable\"",
      "\"function\"",
      "\"undefined\""
    ],
    "answer": 2,
    "output": "\"function\"",
    "why": "函数是 callable 对象，typeof 特别返回 \"function\"。",
    "point": "typeof 函数返回 function。"
  },
  {
    "id": "z146-js-practice-basic-215",
    "level": "basic",
    "title": "字符串 \"0\" 的真假 · 变式 12",
    "prompt": "输出什么？",
    "code": "console.log(Boolean(\"0\"));",
    "options": [
      "true",
      "\"0\"",
      "false",
      "抛错"
    ],
    "answer": 0,
    "output": "true",
    "why": "非空字符串都是真值，包括 \"0\"。",
    "point": "只有空串 \"\" 是假值。"
  },
  {
    "id": "z146-js-practice-basic-216",
    "level": "basic",
    "title": "数字加字符串 · 变式 12",
    "prompt": "输出什么？",
    "code": "console.log(1 + \"2\");",
    "options": [
      "NaN",
      "3",
      "\"3\"",
      "\"12\""
    ],
    "answer": 3,
    "output": "\"12\"",
    "why": "+ 一侧是字符串时做拼接，1 被转成 \"1\"。",
    "point": "减法会转数字，加法遇到字符串会拼接。"
  },
  {
    "id": "z146-js-practice-basic-217",
    "level": "basic",
    "title": "const 能不能重新赋值 · 变式 13",
    "prompt": "运行下面这段代码，最后输出什么？",
    "code": "const score = 60;\nscore = 80;\nconsole.log(score);",
    "options": [
      "抛错 TypeError",
      "undefined",
      "60",
      "80"
    ],
    "answer": 0,
    "output": "抛错：TypeError: Assignment to constant variable.",
    "why": "const 锁的是变量绑定，不是对象内容。对 score 再次赋值会在执行阶段抛 TypeError，后面的 console.log 不会执行。",
    "point": "const 不能重新绑定；对象内部属性仍然可以改。"
  },
  {
    "id": "z146-js-practice-basic-218",
    "level": "basic",
    "title": "== 与 === 的结果 · 变式 13",
    "prompt": "下面这行会打印出哪一组结果？",
    "code": "console.log(0 == \"0\", 0 === \"0\");",
    "options": [
      "false true",
      "false false",
      "true true",
      "true false"
    ],
    "answer": 3,
    "output": "true false",
    "why": "== 会做类型转换，字符串 \"0\" 被转成数字 0，所以为 true；=== 先比较类型，number 与 string 不同，直接为 false。",
    "point": "默认用 ===；只有明确需要类型转换时才考虑 ==。"
  },
  {
    "id": "z146-js-practice-basic-219",
    "level": "basic",
    "title": "typeof null 的历史遗留 · 变式 13",
    "prompt": "这两次 typeof 分别返回什么？",
    "code": "console.log(typeof null);\nconsole.log(typeof undefined);",
    "options": [
      "\"null\" \"undefined\"",
      "\"object\" \"object\"",
      "null undefined",
      "\"object\" \"undefined\""
    ],
    "answer": 3,
    "output": "object\nundefined",
    "why": "typeof null 返回 \"object\" 是早期 JavaScript 的遗留 bug；undefined 的类型才是 \"undefined\"。判断 null 应直接用 value === null。",
    "point": "typeof null === \"object\"，不能拿它判断 null。"
  },
  {
    "id": "z146-js-practice-basic-220",
    "level": "basic",
    "title": "NaN 与自身相不相等 · 变式 13",
    "prompt": "两次判断分别输出什么？",
    "code": "console.log(NaN === NaN);\nconsole.log(Number.isNaN(NaN));",
    "options": [
      "false true",
      "false false",
      "true true",
      "true false"
    ],
    "answer": 0,
    "output": "false\ntrue",
    "why": "NaN 不等于任何值，包括它自己；Number.isNaN 专门检测“值就是 NaN”，返回 true。",
    "point": "判断 NaN 用 Number.isNaN(value)，不要用 value === NaN。"
  },
  {
    "id": "z146-js-practice-basic-221",
    "level": "basic",
    "title": "减号与加号的类型转换 · 变式 13",
    "prompt": "这一行会输出什么？",
    "code": "console.log(\"5\" - 2, \"5\" + 2);",
    "options": [
      "\"52\" 7",
      "\"52\" \"52\"",
      "3 7",
      "3 \"52\""
    ],
    "answer": 3,
    "output": "3 \"52\"",
    "why": "减号只做数学运算，字符串 \"5\" 被转成数字 5，结果是 3；加号遇到字符串会做拼接，得到字符串 \"52\"。",
    "point": "+ 有字符串拼接语义，- 没有；混合类型时先显式转换。"
  },
  {
    "id": "z146-js-practice-basic-222",
    "level": "basic",
    "title": "把 length 改小之后 · 变式 13",
    "prompt": "执行完下面三行，list 变成什么？",
    "code": "const list = [1, 2, 3];\nlist.length = 1;\nconsole.log(list);",
    "options": [
      "[1, 2]",
      "抛错",
      "[1, 2, 3]",
      "[1]"
    ],
    "answer": 3,
    "output": "[1]",
    "why": "数组的 length 是可写属性。把它改小会截断尾部元素，list 只剩索引 0 的 1；这不是创建新数组。",
    "point": "改 length 会原地截断数组；需要副本时先展开或 slice。"
  },
  {
    "id": "z146-js-practice-basic-223",
    "level": "basic",
    "title": "?? 只兜住哪两个值 · 变式 13",
    "prompt": "name 没有被赋值，这行输出什么？",
    "code": "let name;\nconsole.log(name ?? \"匿名\");",
    "options": [
      "null",
      "抛错",
      "匿名",
      "undefined"
    ],
    "answer": 2,
    "output": "匿名",
    "why": "?? 只在左侧是 null 或 undefined 时使用右侧默认值。name 声明未赋值，值是 undefined，所以输出 \"匿名\"。",
    "point": "?? 与 || 不同：|| 会把 0、\"\"、false 也当成假值替换掉。"
  },
  {
    "id": "z146-js-practice-basic-224",
    "level": "basic",
    "title": "空数组是真还是假 · 变式 13",
    "prompt": "这段 if 会走哪个分支？",
    "code": "if ([]) {\n  console.log(\"真值\");\n} else {\n  console.log(\"假值\");\n}",
    "options": [
      "抛错",
      "两个都不打印",
      "真值",
      "假值"
    ],
    "answer": 2,
    "output": "真值",
    "why": "数组是对象，所有对象在布尔转换时都是 true。空数组不是“空值”，[] 的真假值与它的 length 无关。",
    "point": "对象（包括空数组、空对象）都是真值；判断空集合要看 length 或 keys。"
  },
  {
    "id": "z146-js-practice-basic-225",
    "level": "basic",
    "title": "const 重新赋值 · 变式 13",
    "prompt": "运行下面代码，最后输出什么？",
    "code": "const score = 60;\nscore = 80;\nconsole.log(score);",
    "options": [
      "抛错 TypeError",
      "80",
      "60",
      "undefined"
    ],
    "answer": 0,
    "output": "抛错 TypeError",
    "why": "const 绑定不可重新赋值，第二行在执行阶段抛 TypeError。",
    "point": "const 锁绑定，不锁对象属性。"
  },
  {
    "id": "z146-js-practice-basic-226",
    "level": "basic",
    "title": "typeof null · 变式 13",
    "prompt": "输出什么？",
    "code": "console.log(typeof null);",
    "options": [
      "\"undefined\"",
      "\"object\"",
      "\"null\"",
      "null"
    ],
    "answer": 1,
    "output": "\"object\"",
    "why": "typeof null 返回 \"object\"，这是历史遗留行为。",
    "point": "判断 null 用 value === null。"
  },
  {
    "id": "z146-js-practice-basic-227",
    "level": "basic",
    "title": "两个空数组相加 · 变式 13",
    "prompt": "输出什么？",
    "code": "console.log([] + []);",
    "options": [
      "0",
      "\"\"",
      "[]",
      "NaN"
    ],
    "answer": 1,
    "output": "\"\"",
    "why": "数组转字符串都是空串，+ 做字符串拼接得到空串。",
    "point": "+ 遇到对象会先 ToPrimitive。"
  },
  {
    "id": "z146-js-practice-basic-228",
    "level": "basic",
    "title": "数组加数组 · 变式 13",
    "prompt": "输出什么？",
    "code": "console.log([1,2] + [3]);",
    "options": [
      "\"1,2,3\"",
      "\"1,23\"",
      "[1,2,3]",
      "NaN"
    ],
    "answer": 1,
    "output": "\"1,23\"",
    "why": "[1,2] 转成 \"1,2\"，[3] 转成 \"3\"，拼接得 \"1,23\"。",
    "point": "数组 + 数组是字符串拼接，不是合并。"
  },
  {
    "id": "z146-js-practice-basic-229",
    "level": "basic",
    "title": "NaN 比较 · 变式 13",
    "prompt": "输出什么？",
    "code": "console.log(NaN === NaN);",
    "options": [
      "抛错",
      "false",
      "true",
      "undefined"
    ],
    "answer": 1,
    "output": "false",
    "why": "NaN 不等于任何值，包括自己。",
    "point": "判断 NaN 用 Number.isNaN。"
  },
  {
    "id": "z146-js-practice-basic-230",
    "level": "basic",
    "title": "0 == false · 变式 13",
    "prompt": "输出什么？",
    "code": "console.log(0 == false);",
    "options": [
      "抛错",
      "false",
      "true",
      "null"
    ],
    "answer": 2,
    "output": "true",
    "why": "== 会做类型转换，false 转成 0，所以相等。",
    "point": "默认用 ===，避免隐式转换。"
  },
  {
    "id": "z146-js-practice-basic-231",
    "level": "basic",
    "title": "null 与 undefined · 变式 13",
    "prompt": "输出什么？",
    "code": "console.log(null == undefined);",
    "options": [
      "抛错",
      "false",
      "true",
      "0"
    ],
    "answer": 2,
    "output": "true",
    "why": "== 规定 null 与 undefined 互相相等。",
    "point": "=== 下两者类型不同，结果为 false。"
  },
  {
    "id": "z146-js-practice-basic-232",
    "level": "basic",
    "title": "函数的 typeof · 变式 13",
    "prompt": "输出什么？",
    "code": "console.log(typeof function(){});",
    "options": [
      "\"undefined\"",
      "\"function\"",
      "\"object\"",
      "\"callable\""
    ],
    "answer": 1,
    "output": "\"function\"",
    "why": "函数是 callable 对象，typeof 特别返回 \"function\"。",
    "point": "typeof 函数返回 function。"
  },
  {
    "id": "z146-js-practice-basic-233",
    "level": "basic",
    "title": "字符串 \"0\" 的真假 · 变式 13",
    "prompt": "输出什么？",
    "code": "console.log(Boolean(\"0\"));",
    "options": [
      "抛错",
      "false",
      "true",
      "\"0\""
    ],
    "answer": 2,
    "output": "true",
    "why": "非空字符串都是真值，包括 \"0\"。",
    "point": "只有空串 \"\" 是假值。"
  },
  {
    "id": "z146-js-practice-basic-234",
    "level": "basic",
    "title": "数字加字符串 · 变式 13",
    "prompt": "输出什么？",
    "code": "console.log(1 + \"2\");",
    "options": [
      "NaN",
      "\"12\"",
      "\"3\"",
      "3"
    ],
    "answer": 1,
    "output": "\"12\"",
    "why": "+ 一侧是字符串时做拼接，1 被转成 \"1\"。",
    "point": "减法会转数字，加法遇到字符串会拼接。"
  },
  {
    "id": "z146-js-practice-basic-235",
    "level": "basic",
    "title": "const 能不能重新赋值 · 变式 14",
    "prompt": "运行下面这段代码，最后输出什么？",
    "code": "const score = 60;\nscore = 80;\nconsole.log(score);",
    "options": [
      "undefined",
      "抛错 TypeError",
      "60",
      "80"
    ],
    "answer": 1,
    "output": "抛错：TypeError: Assignment to constant variable.",
    "why": "const 锁的是变量绑定，不是对象内容。对 score 再次赋值会在执行阶段抛 TypeError，后面的 console.log 不会执行。",
    "point": "const 不能重新绑定；对象内部属性仍然可以改。"
  },
  {
    "id": "z146-js-practice-basic-236",
    "level": "basic",
    "title": "== 与 === 的结果 · 变式 14",
    "prompt": "下面这行会打印出哪一组结果？",
    "code": "console.log(0 == \"0\", 0 === \"0\");",
    "options": [
      "false false",
      "false true",
      "true true",
      "true false"
    ],
    "answer": 3,
    "output": "true false",
    "why": "== 会做类型转换，字符串 \"0\" 被转成数字 0，所以为 true；=== 先比较类型，number 与 string 不同，直接为 false。",
    "point": "默认用 ===；只有明确需要类型转换时才考虑 ==。"
  },
  {
    "id": "z146-js-practice-basic-237",
    "level": "basic",
    "title": "typeof null 的历史遗留 · 变式 14",
    "prompt": "这两次 typeof 分别返回什么？",
    "code": "console.log(typeof null);\nconsole.log(typeof undefined);",
    "options": [
      "\"object\" \"object\"",
      "\"null\" \"undefined\"",
      "null undefined",
      "\"object\" \"undefined\""
    ],
    "answer": 3,
    "output": "object\nundefined",
    "why": "typeof null 返回 \"object\" 是早期 JavaScript 的遗留 bug；undefined 的类型才是 \"undefined\"。判断 null 应直接用 value === null。",
    "point": "typeof null === \"object\"，不能拿它判断 null。"
  },
  {
    "id": "z146-js-practice-basic-238",
    "level": "basic",
    "title": "NaN 与自身相不相等 · 变式 14",
    "prompt": "两次判断分别输出什么？",
    "code": "console.log(NaN === NaN);\nconsole.log(Number.isNaN(NaN));",
    "options": [
      "false false",
      "false true",
      "true true",
      "true false"
    ],
    "answer": 1,
    "output": "false\ntrue",
    "why": "NaN 不等于任何值，包括它自己；Number.isNaN 专门检测“值就是 NaN”，返回 true。",
    "point": "判断 NaN 用 Number.isNaN(value)，不要用 value === NaN。"
  },
  {
    "id": "z146-js-practice-basic-239",
    "level": "basic",
    "title": "减号与加号的类型转换 · 变式 14",
    "prompt": "这一行会输出什么？",
    "code": "console.log(\"5\" - 2, \"5\" + 2);",
    "options": [
      "\"52\" \"52\"",
      "\"52\" 7",
      "3 7",
      "3 \"52\""
    ],
    "answer": 3,
    "output": "3 \"52\"",
    "why": "减号只做数学运算，字符串 \"5\" 被转成数字 5，结果是 3；加号遇到字符串会做拼接，得到字符串 \"52\"。",
    "point": "+ 有字符串拼接语义，- 没有；混合类型时先显式转换。"
  },
  {
    "id": "z146-js-practice-basic-240",
    "level": "basic",
    "title": "把 length 改小之后 · 变式 14",
    "prompt": "执行完下面三行，list 变成什么？",
    "code": "const list = [1, 2, 3];\nlist.length = 1;\nconsole.log(list);",
    "options": [
      "抛错",
      "[1, 2]",
      "[1, 2, 3]",
      "[1]"
    ],
    "answer": 3,
    "output": "[1]",
    "why": "数组的 length 是可写属性。把它改小会截断尾部元素，list 只剩索引 0 的 1；这不是创建新数组。",
    "point": "改 length 会原地截断数组；需要副本时先展开或 slice。"
  },
  {
    "id": "z146-js-practice-basic-241",
    "level": "basic",
    "title": "?? 只兜住哪两个值 · 变式 14",
    "prompt": "name 没有被赋值，这行输出什么？",
    "code": "let name;\nconsole.log(name ?? \"匿名\");",
    "options": [
      "抛错",
      "null",
      "匿名",
      "undefined"
    ],
    "answer": 2,
    "output": "匿名",
    "why": "?? 只在左侧是 null 或 undefined 时使用右侧默认值。name 声明未赋值，值是 undefined，所以输出 \"匿名\"。",
    "point": "?? 与 || 不同：|| 会把 0、\"\"、false 也当成假值替换掉。"
  },
  {
    "id": "z146-js-practice-basic-242",
    "level": "basic",
    "title": "空数组是真还是假 · 变式 14",
    "prompt": "这段 if 会走哪个分支？",
    "code": "if ([]) {\n  console.log(\"真值\");\n} else {\n  console.log(\"假值\");\n}",
    "options": [
      "两个都不打印",
      "抛错",
      "真值",
      "假值"
    ],
    "answer": 2,
    "output": "真值",
    "why": "数组是对象，所有对象在布尔转换时都是 true。空数组不是“空值”，[] 的真假值与它的 length 无关。",
    "point": "对象（包括空数组、空对象）都是真值；判断空集合要看 length 或 keys。"
  },
  {
    "id": "z146-js-practice-basic-243",
    "level": "basic",
    "title": "const 重新赋值 · 变式 14",
    "prompt": "运行下面代码，最后输出什么？",
    "code": "const score = 60;\nscore = 80;\nconsole.log(score);",
    "options": [
      "80",
      "抛错 TypeError",
      "undefined",
      "60"
    ],
    "answer": 1,
    "output": "抛错 TypeError",
    "why": "const 绑定不可重新赋值，第二行在执行阶段抛 TypeError。",
    "point": "const 锁绑定，不锁对象属性。"
  },
  {
    "id": "z146-js-practice-basic-244",
    "level": "basic",
    "title": "typeof null · 变式 14",
    "prompt": "输出什么？",
    "code": "console.log(typeof null);",
    "options": [
      "\"object\"",
      "\"undefined\"",
      "null",
      "\"null\""
    ],
    "answer": 0,
    "output": "\"object\"",
    "why": "typeof null 返回 \"object\"，这是历史遗留行为。",
    "point": "判断 null 用 value === null。"
  },
  {
    "id": "z146-js-practice-basic-245",
    "level": "basic",
    "title": "两个空数组相加 · 变式 14",
    "prompt": "输出什么？",
    "code": "console.log([] + []);",
    "options": [
      "\"\"",
      "0",
      "NaN",
      "[]"
    ],
    "answer": 0,
    "output": "\"\"",
    "why": "数组转字符串都是空串，+ 做字符串拼接得到空串。",
    "point": "+ 遇到对象会先 ToPrimitive。"
  },
  {
    "id": "z146-js-practice-basic-246",
    "level": "basic",
    "title": "数组加数组 · 变式 14",
    "prompt": "输出什么？",
    "code": "console.log([1,2] + [3]);",
    "options": [
      "\"1,23\"",
      "\"1,2,3\"",
      "NaN",
      "[1,2,3]"
    ],
    "answer": 0,
    "output": "\"1,23\"",
    "why": "[1,2] 转成 \"1,2\"，[3] 转成 \"3\"，拼接得 \"1,23\"。",
    "point": "数组 + 数组是字符串拼接，不是合并。"
  },
  {
    "id": "z146-js-practice-basic-247",
    "level": "basic",
    "title": "NaN 比较 · 变式 14",
    "prompt": "输出什么？",
    "code": "console.log(NaN === NaN);",
    "options": [
      "false",
      "抛错",
      "undefined",
      "true"
    ],
    "answer": 0,
    "output": "false",
    "why": "NaN 不等于任何值，包括自己。",
    "point": "判断 NaN 用 Number.isNaN。"
  },
  {
    "id": "z146-js-practice-basic-248",
    "level": "basic",
    "title": "0 == false · 变式 14",
    "prompt": "输出什么？",
    "code": "console.log(0 == false);",
    "options": [
      "false",
      "抛错",
      "null",
      "true"
    ],
    "answer": 3,
    "output": "true",
    "why": "== 会做类型转换，false 转成 0，所以相等。",
    "point": "默认用 ===，避免隐式转换。"
  },
  {
    "id": "z146-js-practice-basic-249",
    "level": "basic",
    "title": "null 与 undefined · 变式 14",
    "prompt": "输出什么？",
    "code": "console.log(null == undefined);",
    "options": [
      "false",
      "抛错",
      "0",
      "true"
    ],
    "answer": 3,
    "output": "true",
    "why": "== 规定 null 与 undefined 互相相等。",
    "point": "=== 下两者类型不同，结果为 false。"
  },
  {
    "id": "z146-js-practice-basic-250",
    "level": "basic",
    "title": "函数的 typeof · 变式 14",
    "prompt": "输出什么？",
    "code": "console.log(typeof function(){});",
    "options": [
      "\"function\"",
      "\"undefined\"",
      "\"callable\"",
      "\"object\""
    ],
    "answer": 0,
    "output": "\"function\"",
    "why": "函数是 callable 对象，typeof 特别返回 \"function\"。",
    "point": "typeof 函数返回 function。"
  },
  {
    "id": "z146-js-practice-basic-251",
    "level": "basic",
    "title": "字符串 \"0\" 的真假 · 变式 14",
    "prompt": "输出什么？",
    "code": "console.log(Boolean(\"0\"));",
    "options": [
      "false",
      "抛错",
      "\"0\"",
      "true"
    ],
    "answer": 3,
    "output": "true",
    "why": "非空字符串都是真值，包括 \"0\"。",
    "point": "只有空串 \"\" 是假值。"
  },
  {
    "id": "z146-js-practice-basic-252",
    "level": "basic",
    "title": "数字加字符串 · 变式 14",
    "prompt": "输出什么？",
    "code": "console.log(1 + \"2\");",
    "options": [
      "\"3\"",
      "3",
      "\"12\"",
      "NaN"
    ],
    "answer": 2,
    "output": "\"12\"",
    "why": "+ 一侧是字符串时做拼接，1 被转成 \"1\"。",
    "point": "减法会转数字，加法遇到字符串会拼接。"
  },
  {
    "id": "z146-js-practice-basic-253",
    "level": "basic",
    "title": "const 能不能重新赋值 · 变式 15",
    "prompt": "运行下面这段代码，最后输出什么？",
    "code": "const score = 60;\nscore = 80;\nconsole.log(score);",
    "options": [
      "60",
      "抛错 TypeError",
      "80",
      "undefined"
    ],
    "answer": 1,
    "output": "抛错：TypeError: Assignment to constant variable.",
    "why": "const 锁的是变量绑定，不是对象内容。对 score 再次赋值会在执行阶段抛 TypeError，后面的 console.log 不会执行。",
    "point": "const 不能重新绑定；对象内部属性仍然可以改。"
  },
  {
    "id": "z146-js-practice-basic-254",
    "level": "basic",
    "title": "== 与 === 的结果 · 变式 15",
    "prompt": "下面这行会打印出哪一组结果？",
    "code": "console.log(0 == \"0\", 0 === \"0\");",
    "options": [
      "true true",
      "false true",
      "true false",
      "false false"
    ],
    "answer": 2,
    "output": "true false",
    "why": "== 会做类型转换，字符串 \"0\" 被转成数字 0，所以为 true；=== 先比较类型，number 与 string 不同，直接为 false。",
    "point": "默认用 ===；只有明确需要类型转换时才考虑 ==。"
  },
  {
    "id": "z146-js-practice-basic-255",
    "level": "basic",
    "title": "typeof null 的历史遗留 · 变式 15",
    "prompt": "这两次 typeof 分别返回什么？",
    "code": "console.log(typeof null);\nconsole.log(typeof undefined);",
    "options": [
      "null undefined",
      "\"null\" \"undefined\"",
      "\"object\" \"undefined\"",
      "\"object\" \"object\""
    ],
    "answer": 2,
    "output": "object\nundefined",
    "why": "typeof null 返回 \"object\" 是早期 JavaScript 的遗留 bug；undefined 的类型才是 \"undefined\"。判断 null 应直接用 value === null。",
    "point": "typeof null === \"object\"，不能拿它判断 null。"
  },
  {
    "id": "z146-js-practice-basic-256",
    "level": "basic",
    "title": "NaN 与自身相不相等 · 变式 15",
    "prompt": "两次判断分别输出什么？",
    "code": "console.log(NaN === NaN);\nconsole.log(Number.isNaN(NaN));",
    "options": [
      "true true",
      "false true",
      "true false",
      "false false"
    ],
    "answer": 1,
    "output": "false\ntrue",
    "why": "NaN 不等于任何值，包括它自己；Number.isNaN 专门检测“值就是 NaN”，返回 true。",
    "point": "判断 NaN 用 Number.isNaN(value)，不要用 value === NaN。"
  },
  {
    "id": "z146-js-practice-basic-257",
    "level": "basic",
    "title": "减号与加号的类型转换 · 变式 15",
    "prompt": "这一行会输出什么？",
    "code": "console.log(\"5\" - 2, \"5\" + 2);",
    "options": [
      "3 7",
      "\"52\" 7",
      "3 \"52\"",
      "\"52\" \"52\""
    ],
    "answer": 2,
    "output": "3 \"52\"",
    "why": "减号只做数学运算，字符串 \"5\" 被转成数字 5，结果是 3；加号遇到字符串会做拼接，得到字符串 \"52\"。",
    "point": "+ 有字符串拼接语义，- 没有；混合类型时先显式转换。"
  },
  {
    "id": "z146-js-practice-basic-258",
    "level": "basic",
    "title": "把 length 改小之后 · 变式 15",
    "prompt": "执行完下面三行，list 变成什么？",
    "code": "const list = [1, 2, 3];\nlist.length = 1;\nconsole.log(list);",
    "options": [
      "[1, 2, 3]",
      "[1, 2]",
      "[1]",
      "抛错"
    ],
    "answer": 2,
    "output": "[1]",
    "why": "数组的 length 是可写属性。把它改小会截断尾部元素，list 只剩索引 0 的 1；这不是创建新数组。",
    "point": "改 length 会原地截断数组；需要副本时先展开或 slice。"
  },
  {
    "id": "z146-js-practice-basic-259",
    "level": "basic",
    "title": "?? 只兜住哪两个值 · 变式 15",
    "prompt": "name 没有被赋值，这行输出什么？",
    "code": "let name;\nconsole.log(name ?? \"匿名\");",
    "options": [
      "匿名",
      "null",
      "undefined",
      "抛错"
    ],
    "answer": 0,
    "output": "匿名",
    "why": "?? 只在左侧是 null 或 undefined 时使用右侧默认值。name 声明未赋值，值是 undefined，所以输出 \"匿名\"。",
    "point": "?? 与 || 不同：|| 会把 0、\"\"、false 也当成假值替换掉。"
  },
  {
    "id": "z146-js-practice-basic-260",
    "level": "basic",
    "title": "空数组是真还是假 · 变式 15",
    "prompt": "这段 if 会走哪个分支？",
    "code": "if ([]) {\n  console.log(\"真值\");\n} else {\n  console.log(\"假值\");\n}",
    "options": [
      "真值",
      "抛错",
      "假值",
      "两个都不打印"
    ],
    "answer": 0,
    "output": "真值",
    "why": "数组是对象，所有对象在布尔转换时都是 true。空数组不是“空值”，[] 的真假值与它的 length 无关。",
    "point": "对象（包括空数组、空对象）都是真值；判断空集合要看 length 或 keys。"
  },
  {
    "id": "z146-js-practice-basic-261",
    "level": "basic",
    "title": "const 重新赋值 · 变式 15",
    "prompt": "运行下面代码，最后输出什么？",
    "code": "const score = 60;\nscore = 80;\nconsole.log(score);",
    "options": [
      "undefined",
      "80",
      "60",
      "抛错 TypeError"
    ],
    "answer": 3,
    "output": "抛错 TypeError",
    "why": "const 绑定不可重新赋值，第二行在执行阶段抛 TypeError。",
    "point": "const 锁绑定，不锁对象属性。"
  },
  {
    "id": "z146-js-practice-basic-262",
    "level": "basic",
    "title": "typeof null · 变式 15",
    "prompt": "输出什么？",
    "code": "console.log(typeof null);",
    "options": [
      "null",
      "\"object\"",
      "\"null\"",
      "\"undefined\""
    ],
    "answer": 1,
    "output": "\"object\"",
    "why": "typeof null 返回 \"object\"，这是历史遗留行为。",
    "point": "判断 null 用 value === null。"
  },
  {
    "id": "z146-js-practice-basic-263",
    "level": "basic",
    "title": "两个空数组相加 · 变式 15",
    "prompt": "输出什么？",
    "code": "console.log([] + []);",
    "options": [
      "NaN",
      "\"\"",
      "[]",
      "0"
    ],
    "answer": 1,
    "output": "\"\"",
    "why": "数组转字符串都是空串，+ 做字符串拼接得到空串。",
    "point": "+ 遇到对象会先 ToPrimitive。"
  },
  {
    "id": "z146-js-practice-basic-264",
    "level": "basic",
    "title": "数组加数组 · 变式 15",
    "prompt": "输出什么？",
    "code": "console.log([1,2] + [3]);",
    "options": [
      "NaN",
      "\"1,23\"",
      "[1,2,3]",
      "\"1,2,3\""
    ],
    "answer": 1,
    "output": "\"1,23\"",
    "why": "[1,2] 转成 \"1,2\"，[3] 转成 \"3\"，拼接得 \"1,23\"。",
    "point": "数组 + 数组是字符串拼接，不是合并。"
  },
  {
    "id": "z146-js-practice-basic-265",
    "level": "basic",
    "title": "NaN 比较 · 变式 15",
    "prompt": "输出什么？",
    "code": "console.log(NaN === NaN);",
    "options": [
      "undefined",
      "false",
      "true",
      "抛错"
    ],
    "answer": 1,
    "output": "false",
    "why": "NaN 不等于任何值，包括自己。",
    "point": "判断 NaN 用 Number.isNaN。"
  },
  {
    "id": "z146-js-practice-basic-266",
    "level": "basic",
    "title": "0 == false · 变式 15",
    "prompt": "输出什么？",
    "code": "console.log(0 == false);",
    "options": [
      "null",
      "false",
      "true",
      "抛错"
    ],
    "answer": 2,
    "output": "true",
    "why": "== 会做类型转换，false 转成 0，所以相等。",
    "point": "默认用 ===，避免隐式转换。"
  },
  {
    "id": "z146-js-practice-basic-267",
    "level": "basic",
    "title": "null 与 undefined · 变式 15",
    "prompt": "输出什么？",
    "code": "console.log(null == undefined);",
    "options": [
      "0",
      "false",
      "true",
      "抛错"
    ],
    "answer": 2,
    "output": "true",
    "why": "== 规定 null 与 undefined 互相相等。",
    "point": "=== 下两者类型不同，结果为 false。"
  },
  {
    "id": "z146-js-practice-basic-268",
    "level": "basic",
    "title": "函数的 typeof · 变式 15",
    "prompt": "输出什么？",
    "code": "console.log(typeof function(){});",
    "options": [
      "\"callable\"",
      "\"function\"",
      "\"object\"",
      "\"undefined\""
    ],
    "answer": 1,
    "output": "\"function\"",
    "why": "函数是 callable 对象，typeof 特别返回 \"function\"。",
    "point": "typeof 函数返回 function。"
  },
  {
    "id": "z146-js-practice-basic-269",
    "level": "basic",
    "title": "字符串 \"0\" 的真假 · 变式 15",
    "prompt": "输出什么？",
    "code": "console.log(Boolean(\"0\"));",
    "options": [
      "\"0\"",
      "false",
      "true",
      "抛错"
    ],
    "answer": 2,
    "output": "true",
    "why": "非空字符串都是真值，包括 \"0\"。",
    "point": "只有空串 \"\" 是假值。"
  },
  {
    "id": "z146-js-practice-basic-270",
    "level": "basic",
    "title": "数字加字符串 · 变式 15",
    "prompt": "输出什么？",
    "code": "console.log(1 + \"2\");",
    "options": [
      "\"3\"",
      "\"12\"",
      "3",
      "NaN"
    ],
    "answer": 1,
    "output": "\"12\"",
    "why": "+ 一侧是字符串时做拼接，1 被转成 \"1\"。",
    "point": "减法会转数字，加法遇到字符串会拼接。"
  },
  {
    "id": "z146-js-practice-basic-271",
    "level": "basic",
    "title": "const 能不能重新赋值 · 变式 16",
    "prompt": "运行下面这段代码，最后输出什么？",
    "code": "const score = 60;\nscore = 80;\nconsole.log(score);",
    "options": [
      "抛错 TypeError",
      "80",
      "undefined",
      "60"
    ],
    "answer": 0,
    "output": "抛错：TypeError: Assignment to constant variable.",
    "why": "const 锁的是变量绑定，不是对象内容。对 score 再次赋值会在执行阶段抛 TypeError，后面的 console.log 不会执行。",
    "point": "const 不能重新绑定；对象内部属性仍然可以改。"
  },
  {
    "id": "z146-js-practice-basic-272",
    "level": "basic",
    "title": "== 与 === 的结果 · 变式 16",
    "prompt": "下面这行会打印出哪一组结果？",
    "code": "console.log(0 == \"0\", 0 === \"0\");",
    "options": [
      "false true",
      "true false",
      "false false",
      "true true"
    ],
    "answer": 1,
    "output": "true false",
    "why": "== 会做类型转换，字符串 \"0\" 被转成数字 0，所以为 true；=== 先比较类型，number 与 string 不同，直接为 false。",
    "point": "默认用 ===；只有明确需要类型转换时才考虑 ==。"
  },
  {
    "id": "z146-js-practice-basic-273",
    "level": "basic",
    "title": "typeof null 的历史遗留 · 变式 16",
    "prompt": "这两次 typeof 分别返回什么？",
    "code": "console.log(typeof null);\nconsole.log(typeof undefined);",
    "options": [
      "\"null\" \"undefined\"",
      "\"object\" \"undefined\"",
      "\"object\" \"object\"",
      "null undefined"
    ],
    "answer": 1,
    "output": "object\nundefined",
    "why": "typeof null 返回 \"object\" 是早期 JavaScript 的遗留 bug；undefined 的类型才是 \"undefined\"。判断 null 应直接用 value === null。",
    "point": "typeof null === \"object\"，不能拿它判断 null。"
  },
  {
    "id": "z146-js-practice-basic-274",
    "level": "basic",
    "title": "NaN 与自身相不相等 · 变式 16",
    "prompt": "两次判断分别输出什么？",
    "code": "console.log(NaN === NaN);\nconsole.log(Number.isNaN(NaN));",
    "options": [
      "false true",
      "true false",
      "false false",
      "true true"
    ],
    "answer": 0,
    "output": "false\ntrue",
    "why": "NaN 不等于任何值，包括它自己；Number.isNaN 专门检测“值就是 NaN”，返回 true。",
    "point": "判断 NaN 用 Number.isNaN(value)，不要用 value === NaN。"
  },
  {
    "id": "z146-js-practice-basic-275",
    "level": "basic",
    "title": "减号与加号的类型转换 · 变式 16",
    "prompt": "这一行会输出什么？",
    "code": "console.log(\"5\" - 2, \"5\" + 2);",
    "options": [
      "\"52\" 7",
      "3 \"52\"",
      "\"52\" \"52\"",
      "3 7"
    ],
    "answer": 1,
    "output": "3 \"52\"",
    "why": "减号只做数学运算，字符串 \"5\" 被转成数字 5，结果是 3；加号遇到字符串会做拼接，得到字符串 \"52\"。",
    "point": "+ 有字符串拼接语义，- 没有；混合类型时先显式转换。"
  },
  {
    "id": "z146-js-practice-basic-276",
    "level": "basic",
    "title": "把 length 改小之后 · 变式 16",
    "prompt": "执行完下面三行，list 变成什么？",
    "code": "const list = [1, 2, 3];\nlist.length = 1;\nconsole.log(list);",
    "options": [
      "[1, 2]",
      "[1]",
      "抛错",
      "[1, 2, 3]"
    ],
    "answer": 1,
    "output": "[1]",
    "why": "数组的 length 是可写属性。把它改小会截断尾部元素，list 只剩索引 0 的 1；这不是创建新数组。",
    "point": "改 length 会原地截断数组；需要副本时先展开或 slice。"
  },
  {
    "id": "z146-js-practice-basic-277",
    "level": "basic",
    "title": "?? 只兜住哪两个值 · 变式 16",
    "prompt": "name 没有被赋值，这行输出什么？",
    "code": "let name;\nconsole.log(name ?? \"匿名\");",
    "options": [
      "null",
      "undefined",
      "抛错",
      "匿名"
    ],
    "answer": 3,
    "output": "匿名",
    "why": "?? 只在左侧是 null 或 undefined 时使用右侧默认值。name 声明未赋值，值是 undefined，所以输出 \"匿名\"。",
    "point": "?? 与 || 不同：|| 会把 0、\"\"、false 也当成假值替换掉。"
  },
  {
    "id": "z146-js-practice-basic-278",
    "level": "basic",
    "title": "空数组是真还是假 · 变式 16",
    "prompt": "这段 if 会走哪个分支？",
    "code": "if ([]) {\n  console.log(\"真值\");\n} else {\n  console.log(\"假值\");\n}",
    "options": [
      "抛错",
      "假值",
      "两个都不打印",
      "真值"
    ],
    "answer": 3,
    "output": "真值",
    "why": "数组是对象，所有对象在布尔转换时都是 true。空数组不是“空值”，[] 的真假值与它的 length 无关。",
    "point": "对象（包括空数组、空对象）都是真值；判断空集合要看 length 或 keys。"
  },
  {
    "id": "z146-js-practice-basic-279",
    "level": "basic",
    "title": "const 重新赋值 · 变式 16",
    "prompt": "运行下面代码，最后输出什么？",
    "code": "const score = 60;\nscore = 80;\nconsole.log(score);",
    "options": [
      "undefined",
      "抛错 TypeError",
      "80",
      "60"
    ],
    "answer": 1,
    "output": "抛错 TypeError",
    "why": "const 绑定不可重新赋值，第二行在执行阶段抛 TypeError。",
    "point": "const 锁绑定，不锁对象属性。"
  },
  {
    "id": "z146-js-practice-basic-280",
    "level": "basic",
    "title": "typeof null · 变式 16",
    "prompt": "输出什么？",
    "code": "console.log(typeof null);",
    "options": [
      "null",
      "\"undefined\"",
      "\"object\"",
      "\"null\""
    ],
    "answer": 2,
    "output": "\"object\"",
    "why": "typeof null 返回 \"object\"，这是历史遗留行为。",
    "point": "判断 null 用 value === null。"
  },
  {
    "id": "z146-js-practice-basic-281",
    "level": "basic",
    "title": "两个空数组相加 · 变式 16",
    "prompt": "输出什么？",
    "code": "console.log([] + []);",
    "options": [
      "NaN",
      "0",
      "\"\"",
      "[]"
    ],
    "answer": 2,
    "output": "\"\"",
    "why": "数组转字符串都是空串，+ 做字符串拼接得到空串。",
    "point": "+ 遇到对象会先 ToPrimitive。"
  },
  {
    "id": "z146-js-practice-basic-282",
    "level": "basic",
    "title": "数组加数组 · 变式 16",
    "prompt": "输出什么？",
    "code": "console.log([1,2] + [3]);",
    "options": [
      "NaN",
      "\"1,2,3\"",
      "\"1,23\"",
      "[1,2,3]"
    ],
    "answer": 2,
    "output": "\"1,23\"",
    "why": "[1,2] 转成 \"1,2\"，[3] 转成 \"3\"，拼接得 \"1,23\"。",
    "point": "数组 + 数组是字符串拼接，不是合并。"
  },
  {
    "id": "z146-js-practice-basic-283",
    "level": "basic",
    "title": "NaN 比较 · 变式 16",
    "prompt": "输出什么？",
    "code": "console.log(NaN === NaN);",
    "options": [
      "undefined",
      "抛错",
      "false",
      "true"
    ],
    "answer": 2,
    "output": "false",
    "why": "NaN 不等于任何值，包括自己。",
    "point": "判断 NaN 用 Number.isNaN。"
  },
  {
    "id": "z146-js-practice-basic-284",
    "level": "basic",
    "title": "0 == false · 变式 16",
    "prompt": "输出什么？",
    "code": "console.log(0 == false);",
    "options": [
      "null",
      "抛错",
      "false",
      "true"
    ],
    "answer": 3,
    "output": "true",
    "why": "== 会做类型转换，false 转成 0，所以相等。",
    "point": "默认用 ===，避免隐式转换。"
  },
  {
    "id": "z146-js-practice-basic-285",
    "level": "basic",
    "title": "null 与 undefined · 变式 16",
    "prompt": "输出什么？",
    "code": "console.log(null == undefined);",
    "options": [
      "0",
      "抛错",
      "false",
      "true"
    ],
    "answer": 3,
    "output": "true",
    "why": "== 规定 null 与 undefined 互相相等。",
    "point": "=== 下两者类型不同，结果为 false。"
  },
  {
    "id": "z146-js-practice-basic-286",
    "level": "basic",
    "title": "函数的 typeof · 变式 16",
    "prompt": "输出什么？",
    "code": "console.log(typeof function(){});",
    "options": [
      "\"callable\"",
      "\"undefined\"",
      "\"function\"",
      "\"object\""
    ],
    "answer": 2,
    "output": "\"function\"",
    "why": "函数是 callable 对象，typeof 特别返回 \"function\"。",
    "point": "typeof 函数返回 function。"
  },
  {
    "id": "z146-js-practice-basic-287",
    "level": "basic",
    "title": "字符串 \"0\" 的真假 · 变式 16",
    "prompt": "输出什么？",
    "code": "console.log(Boolean(\"0\"));",
    "options": [
      "\"0\"",
      "抛错",
      "false",
      "true"
    ],
    "answer": 3,
    "output": "true",
    "why": "非空字符串都是真值，包括 \"0\"。",
    "point": "只有空串 \"\" 是假值。"
  },
  {
    "id": "z146-js-practice-basic-288",
    "level": "basic",
    "title": "数字加字符串 · 变式 16",
    "prompt": "输出什么？",
    "code": "console.log(1 + \"2\");",
    "options": [
      "\"12\"",
      "NaN",
      "3",
      "\"3\""
    ],
    "answer": 0,
    "output": "\"12\"",
    "why": "+ 一侧是字符串时做拼接，1 被转成 \"1\"。",
    "point": "减法会转数字，加法遇到字符串会拼接。"
  },
  {
    "id": "z146-js-practice-basic-289",
    "level": "basic",
    "title": "const 能不能重新赋值 · 变式 17",
    "prompt": "运行下面这段代码，最后输出什么？",
    "code": "const score = 60;\nscore = 80;\nconsole.log(score);",
    "options": [
      "80",
      "抛错 TypeError",
      "undefined",
      "60"
    ],
    "answer": 1,
    "output": "抛错：TypeError: Assignment to constant variable.",
    "why": "const 锁的是变量绑定，不是对象内容。对 score 再次赋值会在执行阶段抛 TypeError，后面的 console.log 不会执行。",
    "point": "const 不能重新绑定；对象内部属性仍然可以改。"
  },
  {
    "id": "z146-js-practice-basic-290",
    "level": "basic",
    "title": "== 与 === 的结果 · 变式 17",
    "prompt": "下面这行会打印出哪一组结果？",
    "code": "console.log(0 == \"0\", 0 === \"0\");",
    "options": [
      "true false",
      "false true",
      "false false",
      "true true"
    ],
    "answer": 0,
    "output": "true false",
    "why": "== 会做类型转换，字符串 \"0\" 被转成数字 0，所以为 true；=== 先比较类型，number 与 string 不同，直接为 false。",
    "point": "默认用 ===；只有明确需要类型转换时才考虑 ==。"
  },
  {
    "id": "z146-js-practice-basic-291",
    "level": "basic",
    "title": "typeof null 的历史遗留 · 变式 17",
    "prompt": "这两次 typeof 分别返回什么？",
    "code": "console.log(typeof null);\nconsole.log(typeof undefined);",
    "options": [
      "\"object\" \"undefined\"",
      "\"null\" \"undefined\"",
      "\"object\" \"object\"",
      "null undefined"
    ],
    "answer": 0,
    "output": "object\nundefined",
    "why": "typeof null 返回 \"object\" 是早期 JavaScript 的遗留 bug；undefined 的类型才是 \"undefined\"。判断 null 应直接用 value === null。",
    "point": "typeof null === \"object\"，不能拿它判断 null。"
  },
  {
    "id": "z146-js-practice-basic-292",
    "level": "basic",
    "title": "NaN 与自身相不相等 · 变式 17",
    "prompt": "两次判断分别输出什么？",
    "code": "console.log(NaN === NaN);\nconsole.log(Number.isNaN(NaN));",
    "options": [
      "true false",
      "false true",
      "false false",
      "true true"
    ],
    "answer": 1,
    "output": "false\ntrue",
    "why": "NaN 不等于任何值，包括它自己；Number.isNaN 专门检测“值就是 NaN”，返回 true。",
    "point": "判断 NaN 用 Number.isNaN(value)，不要用 value === NaN。"
  },
  {
    "id": "z146-js-practice-basic-293",
    "level": "basic",
    "title": "减号与加号的类型转换 · 变式 17",
    "prompt": "这一行会输出什么？",
    "code": "console.log(\"5\" - 2, \"5\" + 2);",
    "options": [
      "3 \"52\"",
      "\"52\" 7",
      "\"52\" \"52\"",
      "3 7"
    ],
    "answer": 0,
    "output": "3 \"52\"",
    "why": "减号只做数学运算，字符串 \"5\" 被转成数字 5，结果是 3；加号遇到字符串会做拼接，得到字符串 \"52\"。",
    "point": "+ 有字符串拼接语义，- 没有；混合类型时先显式转换。"
  },
  {
    "id": "z146-js-practice-basic-294",
    "level": "basic",
    "title": "把 length 改小之后 · 变式 17",
    "prompt": "执行完下面三行，list 变成什么？",
    "code": "const list = [1, 2, 3];\nlist.length = 1;\nconsole.log(list);",
    "options": [
      "[1]",
      "[1, 2]",
      "抛错",
      "[1, 2, 3]"
    ],
    "answer": 0,
    "output": "[1]",
    "why": "数组的 length 是可写属性。把它改小会截断尾部元素，list 只剩索引 0 的 1；这不是创建新数组。",
    "point": "改 length 会原地截断数组；需要副本时先展开或 slice。"
  },
  {
    "id": "z146-js-practice-basic-295",
    "level": "basic",
    "title": "?? 只兜住哪两个值 · 变式 17",
    "prompt": "name 没有被赋值，这行输出什么？",
    "code": "let name;\nconsole.log(name ?? \"匿名\");",
    "options": [
      "undefined",
      "null",
      "抛错",
      "匿名"
    ],
    "answer": 3,
    "output": "匿名",
    "why": "?? 只在左侧是 null 或 undefined 时使用右侧默认值。name 声明未赋值，值是 undefined，所以输出 \"匿名\"。",
    "point": "?? 与 || 不同：|| 会把 0、\"\"、false 也当成假值替换掉。"
  },
  {
    "id": "z146-js-practice-basic-296",
    "level": "basic",
    "title": "空数组是真还是假 · 变式 17",
    "prompt": "这段 if 会走哪个分支？",
    "code": "if ([]) {\n  console.log(\"真值\");\n} else {\n  console.log(\"假值\");\n}",
    "options": [
      "假值",
      "抛错",
      "两个都不打印",
      "真值"
    ],
    "answer": 3,
    "output": "真值",
    "why": "数组是对象，所有对象在布尔转换时都是 true。空数组不是“空值”，[] 的真假值与它的 length 无关。",
    "point": "对象（包括空数组、空对象）都是真值；判断空集合要看 length 或 keys。"
  },
  {
    "id": "z146-js-practice-basic-297",
    "level": "basic",
    "title": "const 重新赋值 · 变式 17",
    "prompt": "运行下面代码，最后输出什么？",
    "code": "const score = 60;\nscore = 80;\nconsole.log(score);",
    "options": [
      "抛错 TypeError",
      "60",
      "undefined",
      "80"
    ],
    "answer": 0,
    "output": "抛错 TypeError",
    "why": "const 绑定不可重新赋值，第二行在执行阶段抛 TypeError。",
    "point": "const 锁绑定，不锁对象属性。"
  },
  {
    "id": "z146-js-practice-basic-298",
    "level": "basic",
    "title": "typeof null · 变式 17",
    "prompt": "输出什么？",
    "code": "console.log(typeof null);",
    "options": [
      "\"undefined\"",
      "\"null\"",
      "null",
      "\"object\""
    ],
    "answer": 3,
    "output": "\"object\"",
    "why": "typeof null 返回 \"object\"，这是历史遗留行为。",
    "point": "判断 null 用 value === null。"
  },
  {
    "id": "z146-js-practice-basic-299",
    "level": "basic",
    "title": "两个空数组相加 · 变式 17",
    "prompt": "输出什么？",
    "code": "console.log([] + []);",
    "options": [
      "0",
      "[]",
      "NaN",
      "\"\""
    ],
    "answer": 3,
    "output": "\"\"",
    "why": "数组转字符串都是空串，+ 做字符串拼接得到空串。",
    "point": "+ 遇到对象会先 ToPrimitive。"
  },
  {
    "id": "z146-js-practice-basic-300",
    "level": "basic",
    "title": "数组加数组 · 变式 17",
    "prompt": "输出什么？",
    "code": "console.log([1,2] + [3]);",
    "options": [
      "\"1,2,3\"",
      "[1,2,3]",
      "NaN",
      "\"1,23\""
    ],
    "answer": 3,
    "output": "\"1,23\"",
    "why": "[1,2] 转成 \"1,2\"，[3] 转成 \"3\"，拼接得 \"1,23\"。",
    "point": "数组 + 数组是字符串拼接，不是合并。"
  },
  {
    "id": "z146-js-practice-basic-301",
    "level": "basic",
    "title": "NaN 比较 · 变式 17",
    "prompt": "输出什么？",
    "code": "console.log(NaN === NaN);",
    "options": [
      "抛错",
      "true",
      "undefined",
      "false"
    ],
    "answer": 3,
    "output": "false",
    "why": "NaN 不等于任何值，包括自己。",
    "point": "判断 NaN 用 Number.isNaN。"
  },
  {
    "id": "z146-js-practice-basic-302",
    "level": "basic",
    "title": "0 == false · 变式 17",
    "prompt": "输出什么？",
    "code": "console.log(0 == false);",
    "options": [
      "抛错",
      "true",
      "null",
      "false"
    ],
    "answer": 1,
    "output": "true",
    "why": "== 会做类型转换，false 转成 0，所以相等。",
    "point": "默认用 ===，避免隐式转换。"
  },
  {
    "id": "z146-js-practice-basic-303",
    "level": "basic",
    "title": "null 与 undefined · 变式 17",
    "prompt": "输出什么？",
    "code": "console.log(null == undefined);",
    "options": [
      "抛错",
      "true",
      "0",
      "false"
    ],
    "answer": 1,
    "output": "true",
    "why": "== 规定 null 与 undefined 互相相等。",
    "point": "=== 下两者类型不同，结果为 false。"
  },
  {
    "id": "z146-js-practice-basic-304",
    "level": "basic",
    "title": "函数的 typeof · 变式 17",
    "prompt": "输出什么？",
    "code": "console.log(typeof function(){});",
    "options": [
      "\"undefined\"",
      "\"object\"",
      "\"callable\"",
      "\"function\""
    ],
    "answer": 3,
    "output": "\"function\"",
    "why": "函数是 callable 对象，typeof 特别返回 \"function\"。",
    "point": "typeof 函数返回 function。"
  },
  {
    "id": "z146-js-practice-basic-305",
    "level": "basic",
    "title": "字符串 \"0\" 的真假 · 变式 17",
    "prompt": "输出什么？",
    "code": "console.log(Boolean(\"0\"));",
    "options": [
      "抛错",
      "true",
      "\"0\"",
      "false"
    ],
    "answer": 1,
    "output": "true",
    "why": "非空字符串都是真值，包括 \"0\"。",
    "point": "只有空串 \"\" 是假值。"
  },
  {
    "id": "z146-js-practice-basic-306",
    "level": "basic",
    "title": "数字加字符串 · 变式 17",
    "prompt": "输出什么？",
    "code": "console.log(1 + \"2\");",
    "options": [
      "NaN",
      "\"3\"",
      "\"12\"",
      "3"
    ],
    "answer": 2,
    "output": "\"12\"",
    "why": "+ 一侧是字符串时做拼接，1 被转成 \"1\"。",
    "point": "减法会转数字，加法遇到字符串会拼接。"
  },
  {
    "id": "z146-js-practice-basic-307",
    "level": "basic",
    "title": "const 能不能重新赋值 · 变式 18",
    "prompt": "运行下面这段代码，最后输出什么？",
    "code": "const score = 60;\nscore = 80;\nconsole.log(score);",
    "options": [
      "抛错 TypeError",
      "60",
      "undefined",
      "80"
    ],
    "answer": 0,
    "output": "抛错：TypeError: Assignment to constant variable.",
    "why": "const 锁的是变量绑定，不是对象内容。对 score 再次赋值会在执行阶段抛 TypeError，后面的 console.log 不会执行。",
    "point": "const 不能重新绑定；对象内部属性仍然可以改。"
  },
  {
    "id": "z146-js-practice-basic-308",
    "level": "basic",
    "title": "== 与 === 的结果 · 变式 18",
    "prompt": "下面这行会打印出哪一组结果？",
    "code": "console.log(0 == \"0\", 0 === \"0\");",
    "options": [
      "false true",
      "true true",
      "false false",
      "true false"
    ],
    "answer": 3,
    "output": "true false",
    "why": "== 会做类型转换，字符串 \"0\" 被转成数字 0，所以为 true；=== 先比较类型，number 与 string 不同，直接为 false。",
    "point": "默认用 ===；只有明确需要类型转换时才考虑 ==。"
  },
  {
    "id": "z146-js-practice-basic-309",
    "level": "basic",
    "title": "typeof null 的历史遗留 · 变式 18",
    "prompt": "这两次 typeof 分别返回什么？",
    "code": "console.log(typeof null);\nconsole.log(typeof undefined);",
    "options": [
      "\"null\" \"undefined\"",
      "null undefined",
      "\"object\" \"object\"",
      "\"object\" \"undefined\""
    ],
    "answer": 3,
    "output": "object\nundefined",
    "why": "typeof null 返回 \"object\" 是早期 JavaScript 的遗留 bug；undefined 的类型才是 \"undefined\"。判断 null 应直接用 value === null。",
    "point": "typeof null === \"object\"，不能拿它判断 null。"
  },
  {
    "id": "z146-js-practice-basic-310",
    "level": "basic",
    "title": "NaN 与自身相不相等 · 变式 18",
    "prompt": "两次判断分别输出什么？",
    "code": "console.log(NaN === NaN);\nconsole.log(Number.isNaN(NaN));",
    "options": [
      "false true",
      "true true",
      "false false",
      "true false"
    ],
    "answer": 0,
    "output": "false\ntrue",
    "why": "NaN 不等于任何值，包括它自己；Number.isNaN 专门检测“值就是 NaN”，返回 true。",
    "point": "判断 NaN 用 Number.isNaN(value)，不要用 value === NaN。"
  },
  {
    "id": "z146-js-practice-basic-311",
    "level": "basic",
    "title": "减号与加号的类型转换 · 变式 18",
    "prompt": "这一行会输出什么？",
    "code": "console.log(\"5\" - 2, \"5\" + 2);",
    "options": [
      "\"52\" 7",
      "3 7",
      "\"52\" \"52\"",
      "3 \"52\""
    ],
    "answer": 3,
    "output": "3 \"52\"",
    "why": "减号只做数学运算，字符串 \"5\" 被转成数字 5，结果是 3；加号遇到字符串会做拼接，得到字符串 \"52\"。",
    "point": "+ 有字符串拼接语义，- 没有；混合类型时先显式转换。"
  },
  {
    "id": "z146-js-practice-basic-312",
    "level": "basic",
    "title": "把 length 改小之后 · 变式 18",
    "prompt": "执行完下面三行，list 变成什么？",
    "code": "const list = [1, 2, 3];\nlist.length = 1;\nconsole.log(list);",
    "options": [
      "[1, 2]",
      "[1, 2, 3]",
      "抛错",
      "[1]"
    ],
    "answer": 3,
    "output": "[1]",
    "why": "数组的 length 是可写属性。把它改小会截断尾部元素，list 只剩索引 0 的 1；这不是创建新数组。",
    "point": "改 length 会原地截断数组；需要副本时先展开或 slice。"
  },
  {
    "id": "z146-js-practice-basic-313",
    "level": "basic",
    "title": "?? 只兜住哪两个值 · 变式 18",
    "prompt": "name 没有被赋值，这行输出什么？",
    "code": "let name;\nconsole.log(name ?? \"匿名\");",
    "options": [
      "null",
      "匿名",
      "抛错",
      "undefined"
    ],
    "answer": 1,
    "output": "匿名",
    "why": "?? 只在左侧是 null 或 undefined 时使用右侧默认值。name 声明未赋值，值是 undefined，所以输出 \"匿名\"。",
    "point": "?? 与 || 不同：|| 会把 0、\"\"、false 也当成假值替换掉。"
  },
  {
    "id": "z146-js-practice-basic-314",
    "level": "basic",
    "title": "空数组是真还是假 · 变式 18",
    "prompt": "这段 if 会走哪个分支？",
    "code": "if ([]) {\n  console.log(\"真值\");\n} else {\n  console.log(\"假值\");\n}",
    "options": [
      "抛错",
      "真值",
      "两个都不打印",
      "假值"
    ],
    "answer": 1,
    "output": "真值",
    "why": "数组是对象，所有对象在布尔转换时都是 true。空数组不是“空值”，[] 的真假值与它的 length 无关。",
    "point": "对象（包括空数组、空对象）都是真值；判断空集合要看 length 或 keys。"
  },
  {
    "id": "z146-js-practice-basic-315",
    "level": "basic",
    "title": "const 重新赋值 · 变式 18",
    "prompt": "运行下面代码，最后输出什么？",
    "code": "const score = 60;\nscore = 80;\nconsole.log(score);",
    "options": [
      "undefined",
      "80",
      "60",
      "抛错 TypeError"
    ],
    "answer": 3,
    "output": "抛错 TypeError",
    "why": "const 绑定不可重新赋值，第二行在执行阶段抛 TypeError。",
    "point": "const 锁绑定，不锁对象属性。"
  },
  {
    "id": "z146-js-practice-basic-316",
    "level": "basic",
    "title": "typeof null · 变式 18",
    "prompt": "输出什么？",
    "code": "console.log(typeof null);",
    "options": [
      "null",
      "\"object\"",
      "\"null\"",
      "\"undefined\""
    ],
    "answer": 1,
    "output": "\"object\"",
    "why": "typeof null 返回 \"object\"，这是历史遗留行为。",
    "point": "判断 null 用 value === null。"
  },
  {
    "id": "z146-js-practice-core-001",
    "level": "core",
    "title": "闭包共享的是哪个变量 · 变式 1",
    "prompt": "两次调用 next 后，count 是多少？",
    "code": "let count = 0;\nfunction makeCounter() {\n  return () => ++count;\n}\nconst next = makeCounter();\nnext();\nnext();\nconsole.log(count);",
    "options": [
      "0",
      "3",
      "1",
      "2"
    ],
    "answer": 3,
    "output": "2",
    "why": "返回的箭头函数保留了对外层 count 的引用，两次 ++count 都作用在同一个变量上，所以是 2。",
    "point": "闭包保留的是变量引用，不是创建时的值副本。"
  },
  {
    "id": "z146-js-practice-core-002",
    "level": "core",
    "title": "call 临时换掉 this · 变式 1",
    "prompt": "最后输出什么？",
    "code": "const player = {\n  score: 30,\n  read() { return this.score; }\n};\nconst read = player.read;\nconsole.log(read.call({ score: 99 }));",
    "options": [
      "30",
      "抛错",
      "99",
      "undefined"
    ],
    "answer": 2,
    "output": "99",
    "why": "read 被单独取出后，调用时 this 由 call 的第一个参数决定。这里传入 { score: 99 }，所以返回 99。",
    "point": "普通函数的 this 看“怎么调用”；call/apply 可以显式指定。"
  },
  {
    "id": "z146-js-practice-core-003",
    "level": "core",
    "title": "展开运算符复制了几层 · 变式 1",
    "prompt": "改副本里的 city 后，原对象 a 的 city 是什么？",
    "code": "const a = { profile: { city: \"London\" } };\nconst b = { ...a };\nb.profile.city = \"Paris\";\nconsole.log(a.profile.city);",
    "options": [
      "London",
      "抛错",
      "Paris",
      "undefined"
    ],
    "answer": 2,
    "output": "Paris",
    "why": "展开只复制第一层属性。a 和 b 的 profile 指向同一个嵌套对象，改 b.profile.city 就是改 a.profile.city。",
    "point": "展开 / Object.assign 都是浅拷贝；嵌套结构要 structuredClone 或手动深拷贝。"
  },
  {
    "id": "z146-js-practice-core-004",
    "level": "core",
    "title": "解构默认值什么时候生效 · 变式 1",
    "prompt": "这一行输出什么？",
    "code": "const { a = 1, b = 2 } = { a: 5 };\nconsole.log(a + b);",
    "options": [
      "3",
      "NaN",
      "6",
      "7"
    ],
    "answer": 3,
    "output": "7",
    "why": "a 取到 5；b 在右侧对象里不存在，解构得到 undefined，于是使用默认值 2。5 + 2 = 7。",
    "point": "解构默认值只在属性为 undefined 时生效，null 不会触发默认值。"
  },
  {
    "id": "z146-js-practice-core-005",
    "level": "core",
    "title": "map 的第二个参数 · 变式 1",
    "prompt": "map 回调里的 i 是索引，这行输出什么？",
    "code": "console.log([10, 20, 30].map((n, i) => n + i));",
    "options": [
      "[10, 20, 30]",
      "[30, 60, 90]",
      "[10, 21, 32]",
      "[11, 22, 33]"
    ],
    "answer": 2,
    "output": "[10, 21, 32]",
    "why": "map 依次传入元素和索引：(10 + 0)=10、(20 + 1)=21、(30 + 2)=32，返回新数组，原数组不变。",
    "point": "map 的第二个参数是索引；它会用返回值组成新数组。"
  },
  {
    "id": "z146-js-practice-core-006",
    "level": "core",
    "title": "reduce 的初始值 · 变式 1",
    "prompt": "最后的数字是多少？",
    "code": "console.log([1, 2, 3].reduce((sum, n) => sum + n, 10));",
    "options": [
      "6",
      "19",
      "10",
      "16"
    ],
    "answer": 3,
    "output": "16",
    "why": "第二个参数 10 是初始累加值。依次加 1、2、3：10 + 1 + 2 + 3 = 16。",
    "point": "reduce 的第二个参数是初始值；不传时首元素会成为初始值。"
  },
  {
    "id": "z146-js-practice-core-007",
    "level": "core",
    "title": "sort 默认按什么排序 · 变式 1",
    "prompt": "不传比较函数，这个数组会变成什么？",
    "code": "console.log([10, 2, 1].sort());",
    "options": [
      "[1, 2, 10]",
      "抛错",
      "[1, 10, 2]",
      "[10, 2, 1]"
    ],
    "answer": 2,
    "output": "[1, 10, 2]",
    "why": "sort 不传比较函数时会把元素转成字符串，再按 UTF-16 字典序比较。\"1\" 在 \"10\" 前，\"10\" 又在 \"2\" 前。",
    "point": "数字排序要传 (a, b) => a - b；sort 还会原地修改数组。"
  },
  {
    "id": "z146-js-practice-core-008",
    "level": "core",
    "title": "Object.keys 会拿原型吗 · 变式 1",
    "prompt": "Object.keys(c) 返回什么？",
    "code": "function Counter() {\n  this.n = 1;\n}\nCounter.prototype.step = function () {};\nconst c = new Counter();\nconsole.log(Object.keys(c));",
    "options": [
      "[\"n\"]",
      "[]",
      "[\"n\", \"step\"]",
      "[\"step\"]"
    ],
    "answer": 0,
    "output": "[\"n\"]",
    "why": "Object.keys 只返回对象自身可枚举的字符串键。n 是实例自身属性，step 在原型上，不在结果里。",
    "point": "Object.keys 看自身可枚举；for...in 会沿原型链枚举。"
  },
  {
    "id": "z146-js-practice-core-009",
    "level": "core",
    "title": "闭包计数器 · 变式 1",
    "prompt": "输出什么？",
    "code": "function make(){let n=0;return function(){n++;return n;};}\nconst f=make();\nf();\nconsole.log(f());",
    "options": [
      "1",
      "0",
      "undefined",
      "2"
    ],
    "answer": 3,
    "output": "2",
    "why": "闭包保存同一个 n，第一次调用后 n=1，第二次返回 2。",
    "point": "闭包捕获变量而不是值的副本。"
  },
  {
    "id": "z146-js-practice-core-010",
    "level": "core",
    "title": "箭头函数的 this · 变式 1",
    "prompt": "输出什么？",
    "code": "const obj={x:1,get:()=>this.x};\nconsole.log(obj.get());",
    "options": [
      "1",
      "obj",
      "抛错",
      "undefined"
    ],
    "answer": 3,
    "output": "undefined",
    "why": "箭头函数没有自己的 this，定义时的 this 是外层（全局/undefined）。",
    "point": "需要动态 this 时不要用箭头函数。"
  },
  {
    "id": "z146-js-practice-core-011",
    "level": "core",
    "title": "解构默认值 · 变式 1",
    "prompt": "输出什么？",
    "code": "const {a=1,b=2}={a:null};\nconsole.log(a,b);",
    "options": [
      "1 2",
      "undefined 2",
      "抛错",
      "null 2"
    ],
    "answer": 3,
    "output": "null 2",
    "why": "默认值只在值严格为 undefined 时生效，null 不会触发默认值。",
    "point": "解构默认值不处理 null。"
  },
  {
    "id": "z146-js-practice-core-012",
    "level": "core",
    "title": "展开复制 · 变式 1",
    "prompt": "下面哪个说法正确？",
    "code": "const a=[1,2];\nconst b=[...a];\nb.push(3);",
    "options": [
      "a 也变成 [1,2,3]",
      "b 与 a 是同一引用",
      "抛出异常",
      "a 仍是 [1,2]"
    ],
    "answer": 3,
    "output": "a 仍是 [1,2]",
    "why": "展开创建新数组，push 只改 b。",
    "point": "展开是浅拷贝。"
  },
  {
    "id": "z146-js-practice-core-013",
    "level": "core",
    "title": "浅拷贝嵌套 · 变式 1",
    "prompt": "输出什么？",
    "code": "const a={inner:{x:1}};\nconst b={...a};\nb.inner.x=2;\nconsole.log(a.inner.x);",
    "options": [
      "1",
      "undefined",
      "抛错",
      "2"
    ],
    "answer": 3,
    "output": "2",
    "why": "b.inner 与 a.inner 指向同一个对象，改嵌套属性会互相影响。",
    "point": "展开只复制第一层。"
  },
  {
    "id": "z146-js-practice-core-014",
    "level": "core",
    "title": "forEach 返回值 · 变式 1",
    "prompt": "输出什么？",
    "code": "const r=[1,2].forEach(x=>x*2);\nconsole.log(r);",
    "options": [
      "[2,4]",
      "[1,2]",
      "null",
      "undefined"
    ],
    "answer": 3,
    "output": "undefined",
    "why": "forEach 不返回新数组，回调返回值被丢弃。",
    "point": "要新数组用 map。"
  },
  {
    "id": "z146-js-practice-core-015",
    "level": "core",
    "title": "reduce 求和 · 变式 1",
    "prompt": "输出什么？",
    "code": "console.log([1,2,3].reduce((a,b)=>a+b,0));",
    "options": [
      "6",
      "3",
      "NaN",
      "\"123\""
    ],
    "answer": 0,
    "output": "6",
    "why": "初始值 0 与元素依次相加，得到 6。",
    "point": "reduce 记得给初始值。"
  },
  {
    "id": "z146-js-practice-core-016",
    "level": "core",
    "title": "sort 的默认行为 · 变式 1",
    "prompt": "输出什么？",
    "code": "console.log([1,10,2].sort());",
    "options": [
      "[1,2,10]",
      "[10,2,1]",
      "抛错",
      "[1,10,2]"
    ],
    "answer": 3,
    "output": "[1,10,2]",
    "why": "默认 sort 按字符串 Unicode 比较，\"10\" 排在 \"2\" 前。",
    "point": "数字排序要传 (a,b)=>a-b。"
  },
  {
    "id": "z146-js-practice-core-017",
    "level": "core",
    "title": "可选链 · 变式 1",
    "prompt": "输出什么？",
    "code": "const user=null;\nconsole.log(user?.name ?? \"guest\");",
    "options": [
      "null",
      "undefined",
      "抛错",
      "\"guest\""
    ],
    "answer": 3,
    "output": "\"guest\"",
    "why": "user?.name 得到 undefined，?? 回退到 \"guest\"。",
    "point": "?. 只短路属性访问，?? 处理 null/undefined。"
  },
  {
    "id": "z146-js-practice-core-018",
    "level": "core",
    "title": "对象键的数字 · 变式 1",
    "prompt": "输出什么？",
    "code": "const o={1:\"a\"};\nconsole.log(o[1],o[\"1\"]);",
    "options": [
      "抛错",
      "undefined a",
      "a a",
      "a undefined"
    ],
    "answer": 2,
    "output": "a a",
    "why": "对象键会被转成字符串，1 和 \"1\" 是同一个键。",
    "point": "对象键本质是字符串或 Symbol。"
  },
  {
    "id": "z146-js-practice-core-019",
    "level": "core",
    "title": "闭包共享的是哪个变量 · 变式 2",
    "prompt": "两次调用 next 后，count 是多少？",
    "code": "let count = 0;\nfunction makeCounter() {\n  return () => ++count;\n}\nconst next = makeCounter();\nnext();\nnext();\nconsole.log(count);",
    "options": [
      "3",
      "2",
      "0",
      "1"
    ],
    "answer": 1,
    "output": "2",
    "why": "返回的箭头函数保留了对外层 count 的引用，两次 ++count 都作用在同一个变量上，所以是 2。",
    "point": "闭包保留的是变量引用，不是创建时的值副本。"
  },
  {
    "id": "z146-js-practice-core-020",
    "level": "core",
    "title": "call 临时换掉 this · 变式 2",
    "prompt": "最后输出什么？",
    "code": "const player = {\n  score: 30,\n  read() { return this.score; }\n};\nconst read = player.read;\nconsole.log(read.call({ score: 99 }));",
    "options": [
      "抛错",
      "undefined",
      "30",
      "99"
    ],
    "answer": 3,
    "output": "99",
    "why": "read 被单独取出后，调用时 this 由 call 的第一个参数决定。这里传入 { score: 99 }，所以返回 99。",
    "point": "普通函数的 this 看“怎么调用”；call/apply 可以显式指定。"
  },
  {
    "id": "z146-js-practice-core-021",
    "level": "core",
    "title": "展开运算符复制了几层 · 变式 2",
    "prompt": "改副本里的 city 后，原对象 a 的 city 是什么？",
    "code": "const a = { profile: { city: \"London\" } };\nconst b = { ...a };\nb.profile.city = \"Paris\";\nconsole.log(a.profile.city);",
    "options": [
      "抛错",
      "undefined",
      "London",
      "Paris"
    ],
    "answer": 3,
    "output": "Paris",
    "why": "展开只复制第一层属性。a 和 b 的 profile 指向同一个嵌套对象，改 b.profile.city 就是改 a.profile.city。",
    "point": "展开 / Object.assign 都是浅拷贝；嵌套结构要 structuredClone 或手动深拷贝。"
  },
  {
    "id": "z146-js-practice-core-022",
    "level": "core",
    "title": "解构默认值什么时候生效 · 变式 2",
    "prompt": "这一行输出什么？",
    "code": "const { a = 1, b = 2 } = { a: 5 };\nconsole.log(a + b);",
    "options": [
      "NaN",
      "7",
      "3",
      "6"
    ],
    "answer": 1,
    "output": "7",
    "why": "a 取到 5；b 在右侧对象里不存在，解构得到 undefined，于是使用默认值 2。5 + 2 = 7。",
    "point": "解构默认值只在属性为 undefined 时生效，null 不会触发默认值。"
  },
  {
    "id": "z146-js-practice-core-023",
    "level": "core",
    "title": "map 的第二个参数 · 变式 2",
    "prompt": "map 回调里的 i 是索引，这行输出什么？",
    "code": "console.log([10, 20, 30].map((n, i) => n + i));",
    "options": [
      "[30, 60, 90]",
      "[11, 22, 33]",
      "[10, 20, 30]",
      "[10, 21, 32]"
    ],
    "answer": 3,
    "output": "[10, 21, 32]",
    "why": "map 依次传入元素和索引：(10 + 0)=10、(20 + 1)=21、(30 + 2)=32，返回新数组，原数组不变。",
    "point": "map 的第二个参数是索引；它会用返回值组成新数组。"
  },
  {
    "id": "z146-js-practice-core-024",
    "level": "core",
    "title": "reduce 的初始值 · 变式 2",
    "prompt": "最后的数字是多少？",
    "code": "console.log([1, 2, 3].reduce((sum, n) => sum + n, 10));",
    "options": [
      "19",
      "16",
      "6",
      "10"
    ],
    "answer": 1,
    "output": "16",
    "why": "第二个参数 10 是初始累加值。依次加 1、2、3：10 + 1 + 2 + 3 = 16。",
    "point": "reduce 的第二个参数是初始值；不传时首元素会成为初始值。"
  },
  {
    "id": "z146-js-practice-core-025",
    "level": "core",
    "title": "sort 默认按什么排序 · 变式 2",
    "prompt": "不传比较函数，这个数组会变成什么？",
    "code": "console.log([10, 2, 1].sort());",
    "options": [
      "抛错",
      "[10, 2, 1]",
      "[1, 2, 10]",
      "[1, 10, 2]"
    ],
    "answer": 3,
    "output": "[1, 10, 2]",
    "why": "sort 不传比较函数时会把元素转成字符串，再按 UTF-16 字典序比较。\"1\" 在 \"10\" 前，\"10\" 又在 \"2\" 前。",
    "point": "数字排序要传 (a, b) => a - b；sort 还会原地修改数组。"
  },
  {
    "id": "z146-js-practice-core-026",
    "level": "core",
    "title": "Object.keys 会拿原型吗 · 变式 2",
    "prompt": "Object.keys(c) 返回什么？",
    "code": "function Counter() {\n  this.n = 1;\n}\nCounter.prototype.step = function () {};\nconst c = new Counter();\nconsole.log(Object.keys(c));",
    "options": [
      "[]",
      "[\"step\"]",
      "[\"n\"]",
      "[\"n\", \"step\"]"
    ],
    "answer": 2,
    "output": "[\"n\"]",
    "why": "Object.keys 只返回对象自身可枚举的字符串键。n 是实例自身属性，step 在原型上，不在结果里。",
    "point": "Object.keys 看自身可枚举；for...in 会沿原型链枚举。"
  },
  {
    "id": "z146-js-practice-core-027",
    "level": "core",
    "title": "闭包计数器 · 变式 2",
    "prompt": "输出什么？",
    "code": "function make(){let n=0;return function(){n++;return n;};}\nconst f=make();\nf();\nconsole.log(f());",
    "options": [
      "1",
      "0",
      "2",
      "undefined"
    ],
    "answer": 2,
    "output": "2",
    "why": "闭包保存同一个 n，第一次调用后 n=1，第二次返回 2。",
    "point": "闭包捕获变量而不是值的副本。"
  },
  {
    "id": "z146-js-practice-core-028",
    "level": "core",
    "title": "箭头函数的 this · 变式 2",
    "prompt": "输出什么？",
    "code": "const obj={x:1,get:()=>this.x};\nconsole.log(obj.get());",
    "options": [
      "1",
      "obj",
      "undefined",
      "抛错"
    ],
    "answer": 2,
    "output": "undefined",
    "why": "箭头函数没有自己的 this，定义时的 this 是外层（全局/undefined）。",
    "point": "需要动态 this 时不要用箭头函数。"
  },
  {
    "id": "z146-js-practice-core-029",
    "level": "core",
    "title": "解构默认值 · 变式 2",
    "prompt": "输出什么？",
    "code": "const {a=1,b=2}={a:null};\nconsole.log(a,b);",
    "options": [
      "1 2",
      "undefined 2",
      "null 2",
      "抛错"
    ],
    "answer": 2,
    "output": "null 2",
    "why": "默认值只在值严格为 undefined 时生效，null 不会触发默认值。",
    "point": "解构默认值不处理 null。"
  },
  {
    "id": "z146-js-practice-core-030",
    "level": "core",
    "title": "展开复制 · 变式 2",
    "prompt": "下面哪个说法正确？",
    "code": "const a=[1,2];\nconst b=[...a];\nb.push(3);",
    "options": [
      "a 也变成 [1,2,3]",
      "b 与 a 是同一引用",
      "a 仍是 [1,2]",
      "抛出异常"
    ],
    "answer": 2,
    "output": "a 仍是 [1,2]",
    "why": "展开创建新数组，push 只改 b。",
    "point": "展开是浅拷贝。"
  },
  {
    "id": "z146-js-practice-core-031",
    "level": "core",
    "title": "浅拷贝嵌套 · 变式 2",
    "prompt": "输出什么？",
    "code": "const a={inner:{x:1}};\nconst b={...a};\nb.inner.x=2;\nconsole.log(a.inner.x);",
    "options": [
      "1",
      "undefined",
      "2",
      "抛错"
    ],
    "answer": 2,
    "output": "2",
    "why": "b.inner 与 a.inner 指向同一个对象，改嵌套属性会互相影响。",
    "point": "展开只复制第一层。"
  },
  {
    "id": "z146-js-practice-core-032",
    "level": "core",
    "title": "forEach 返回值 · 变式 2",
    "prompt": "输出什么？",
    "code": "const r=[1,2].forEach(x=>x*2);\nconsole.log(r);",
    "options": [
      "[2,4]",
      "[1,2]",
      "undefined",
      "null"
    ],
    "answer": 2,
    "output": "undefined",
    "why": "forEach 不返回新数组，回调返回值被丢弃。",
    "point": "要新数组用 map。"
  },
  {
    "id": "z146-js-practice-core-033",
    "level": "core",
    "title": "reduce 求和 · 变式 2",
    "prompt": "输出什么？",
    "code": "console.log([1,2,3].reduce((a,b)=>a+b,0));",
    "options": [
      "6",
      "3",
      "\"123\"",
      "NaN"
    ],
    "answer": 0,
    "output": "6",
    "why": "初始值 0 与元素依次相加，得到 6。",
    "point": "reduce 记得给初始值。"
  },
  {
    "id": "z146-js-practice-core-034",
    "level": "core",
    "title": "sort 的默认行为 · 变式 2",
    "prompt": "输出什么？",
    "code": "console.log([1,10,2].sort());",
    "options": [
      "[1,2,10]",
      "[10,2,1]",
      "[1,10,2]",
      "抛错"
    ],
    "answer": 2,
    "output": "[1,10,2]",
    "why": "默认 sort 按字符串 Unicode 比较，\"10\" 排在 \"2\" 前。",
    "point": "数字排序要传 (a,b)=>a-b。"
  },
  {
    "id": "z146-js-practice-core-035",
    "level": "core",
    "title": "可选链 · 变式 2",
    "prompt": "输出什么？",
    "code": "const user=null;\nconsole.log(user?.name ?? \"guest\");",
    "options": [
      "null",
      "undefined",
      "\"guest\"",
      "抛错"
    ],
    "answer": 2,
    "output": "\"guest\"",
    "why": "user?.name 得到 undefined，?? 回退到 \"guest\"。",
    "point": "?. 只短路属性访问，?? 处理 null/undefined。"
  },
  {
    "id": "z146-js-practice-core-036",
    "level": "core",
    "title": "对象键的数字 · 变式 2",
    "prompt": "输出什么？",
    "code": "const o={1:\"a\"};\nconsole.log(o[1],o[\"1\"]);",
    "options": [
      "undefined a",
      "抛错",
      "a undefined",
      "a a"
    ],
    "answer": 3,
    "output": "a a",
    "why": "对象键会被转成字符串，1 和 \"1\" 是同一个键。",
    "point": "对象键本质是字符串或 Symbol。"
  },
  {
    "id": "z146-js-practice-core-037",
    "level": "core",
    "title": "闭包共享的是哪个变量 · 变式 3",
    "prompt": "两次调用 next 后，count 是多少？",
    "code": "let count = 0;\nfunction makeCounter() {\n  return () => ++count;\n}\nconst next = makeCounter();\nnext();\nnext();\nconsole.log(count);",
    "options": [
      "1",
      "0",
      "2",
      "3"
    ],
    "answer": 2,
    "output": "2",
    "why": "返回的箭头函数保留了对外层 count 的引用，两次 ++count 都作用在同一个变量上，所以是 2。",
    "point": "闭包保留的是变量引用，不是创建时的值副本。"
  },
  {
    "id": "z146-js-practice-core-038",
    "level": "core",
    "title": "call 临时换掉 this · 变式 3",
    "prompt": "最后输出什么？",
    "code": "const player = {\n  score: 30,\n  read() { return this.score; }\n};\nconst read = player.read;\nconsole.log(read.call({ score: 99 }));",
    "options": [
      "99",
      "30",
      "undefined",
      "抛错"
    ],
    "answer": 0,
    "output": "99",
    "why": "read 被单独取出后，调用时 this 由 call 的第一个参数决定。这里传入 { score: 99 }，所以返回 99。",
    "point": "普通函数的 this 看“怎么调用”；call/apply 可以显式指定。"
  },
  {
    "id": "z146-js-practice-core-039",
    "level": "core",
    "title": "展开运算符复制了几层 · 变式 3",
    "prompt": "改副本里的 city 后，原对象 a 的 city 是什么？",
    "code": "const a = { profile: { city: \"London\" } };\nconst b = { ...a };\nb.profile.city = \"Paris\";\nconsole.log(a.profile.city);",
    "options": [
      "Paris",
      "London",
      "undefined",
      "抛错"
    ],
    "answer": 0,
    "output": "Paris",
    "why": "展开只复制第一层属性。a 和 b 的 profile 指向同一个嵌套对象，改 b.profile.city 就是改 a.profile.city。",
    "point": "展开 / Object.assign 都是浅拷贝；嵌套结构要 structuredClone 或手动深拷贝。"
  },
  {
    "id": "z146-js-practice-core-040",
    "level": "core",
    "title": "解构默认值什么时候生效 · 变式 3",
    "prompt": "这一行输出什么？",
    "code": "const { a = 1, b = 2 } = { a: 5 };\nconsole.log(a + b);",
    "options": [
      "6",
      "3",
      "7",
      "NaN"
    ],
    "answer": 2,
    "output": "7",
    "why": "a 取到 5；b 在右侧对象里不存在，解构得到 undefined，于是使用默认值 2。5 + 2 = 7。",
    "point": "解构默认值只在属性为 undefined 时生效，null 不会触发默认值。"
  },
  {
    "id": "z146-js-practice-core-041",
    "level": "core",
    "title": "map 的第二个参数 · 变式 3",
    "prompt": "map 回调里的 i 是索引，这行输出什么？",
    "code": "console.log([10, 20, 30].map((n, i) => n + i));",
    "options": [
      "[10, 21, 32]",
      "[10, 20, 30]",
      "[11, 22, 33]",
      "[30, 60, 90]"
    ],
    "answer": 0,
    "output": "[10, 21, 32]",
    "why": "map 依次传入元素和索引：(10 + 0)=10、(20 + 1)=21、(30 + 2)=32，返回新数组，原数组不变。",
    "point": "map 的第二个参数是索引；它会用返回值组成新数组。"
  },
  {
    "id": "z146-js-practice-core-042",
    "level": "core",
    "title": "reduce 的初始值 · 变式 3",
    "prompt": "最后的数字是多少？",
    "code": "console.log([1, 2, 3].reduce((sum, n) => sum + n, 10));",
    "options": [
      "10",
      "6",
      "16",
      "19"
    ],
    "answer": 2,
    "output": "16",
    "why": "第二个参数 10 是初始累加值。依次加 1、2、3：10 + 1 + 2 + 3 = 16。",
    "point": "reduce 的第二个参数是初始值；不传时首元素会成为初始值。"
  },
  {
    "id": "z146-js-practice-core-043",
    "level": "core",
    "title": "sort 默认按什么排序 · 变式 3",
    "prompt": "不传比较函数，这个数组会变成什么？",
    "code": "console.log([10, 2, 1].sort());",
    "options": [
      "[1, 10, 2]",
      "[1, 2, 10]",
      "[10, 2, 1]",
      "抛错"
    ],
    "answer": 0,
    "output": "[1, 10, 2]",
    "why": "sort 不传比较函数时会把元素转成字符串，再按 UTF-16 字典序比较。\"1\" 在 \"10\" 前，\"10\" 又在 \"2\" 前。",
    "point": "数字排序要传 (a, b) => a - b；sort 还会原地修改数组。"
  },
  {
    "id": "z146-js-practice-core-044",
    "level": "core",
    "title": "Object.keys 会拿原型吗 · 变式 3",
    "prompt": "Object.keys(c) 返回什么？",
    "code": "function Counter() {\n  this.n = 1;\n}\nCounter.prototype.step = function () {};\nconst c = new Counter();\nconsole.log(Object.keys(c));",
    "options": [
      "[\"n\", \"step\"]",
      "[\"n\"]",
      "[\"step\"]",
      "[]"
    ],
    "answer": 1,
    "output": "[\"n\"]",
    "why": "Object.keys 只返回对象自身可枚举的字符串键。n 是实例自身属性，step 在原型上，不在结果里。",
    "point": "Object.keys 看自身可枚举；for...in 会沿原型链枚举。"
  },
  {
    "id": "z146-js-practice-core-045",
    "level": "core",
    "title": "闭包计数器 · 变式 3",
    "prompt": "输出什么？",
    "code": "function make(){let n=0;return function(){n++;return n;};}\nconst f=make();\nf();\nconsole.log(f());",
    "options": [
      "2",
      "1",
      "0",
      "undefined"
    ],
    "answer": 0,
    "output": "2",
    "why": "闭包保存同一个 n，第一次调用后 n=1，第二次返回 2。",
    "point": "闭包捕获变量而不是值的副本。"
  },
  {
    "id": "z146-js-practice-core-046",
    "level": "core",
    "title": "箭头函数的 this · 变式 3",
    "prompt": "输出什么？",
    "code": "const obj={x:1,get:()=>this.x};\nconsole.log(obj.get());",
    "options": [
      "undefined",
      "1",
      "obj",
      "抛错"
    ],
    "answer": 0,
    "output": "undefined",
    "why": "箭头函数没有自己的 this，定义时的 this 是外层（全局/undefined）。",
    "point": "需要动态 this 时不要用箭头函数。"
  },
  {
    "id": "z146-js-practice-core-047",
    "level": "core",
    "title": "解构默认值 · 变式 3",
    "prompt": "输出什么？",
    "code": "const {a=1,b=2}={a:null};\nconsole.log(a,b);",
    "options": [
      "null 2",
      "1 2",
      "undefined 2",
      "抛错"
    ],
    "answer": 0,
    "output": "null 2",
    "why": "默认值只在值严格为 undefined 时生效，null 不会触发默认值。",
    "point": "解构默认值不处理 null。"
  },
  {
    "id": "z146-js-practice-core-048",
    "level": "core",
    "title": "展开复制 · 变式 3",
    "prompt": "下面哪个说法正确？",
    "code": "const a=[1,2];\nconst b=[...a];\nb.push(3);",
    "options": [
      "a 仍是 [1,2]",
      "a 也变成 [1,2,3]",
      "b 与 a 是同一引用",
      "抛出异常"
    ],
    "answer": 0,
    "output": "a 仍是 [1,2]",
    "why": "展开创建新数组，push 只改 b。",
    "point": "展开是浅拷贝。"
  },
  {
    "id": "z146-js-practice-core-049",
    "level": "core",
    "title": "浅拷贝嵌套 · 变式 3",
    "prompt": "输出什么？",
    "code": "const a={inner:{x:1}};\nconst b={...a};\nb.inner.x=2;\nconsole.log(a.inner.x);",
    "options": [
      "2",
      "1",
      "undefined",
      "抛错"
    ],
    "answer": 0,
    "output": "2",
    "why": "b.inner 与 a.inner 指向同一个对象，改嵌套属性会互相影响。",
    "point": "展开只复制第一层。"
  },
  {
    "id": "z146-js-practice-core-050",
    "level": "core",
    "title": "forEach 返回值 · 变式 3",
    "prompt": "输出什么？",
    "code": "const r=[1,2].forEach(x=>x*2);\nconsole.log(r);",
    "options": [
      "undefined",
      "[2,4]",
      "[1,2]",
      "null"
    ],
    "answer": 0,
    "output": "undefined",
    "why": "forEach 不返回新数组，回调返回值被丢弃。",
    "point": "要新数组用 map。"
  },
  {
    "id": "z146-js-practice-core-051",
    "level": "core",
    "title": "reduce 求和 · 变式 3",
    "prompt": "输出什么？",
    "code": "console.log([1,2,3].reduce((a,b)=>a+b,0));",
    "options": [
      "\"123\"",
      "6",
      "3",
      "NaN"
    ],
    "answer": 1,
    "output": "6",
    "why": "初始值 0 与元素依次相加，得到 6。",
    "point": "reduce 记得给初始值。"
  },
  {
    "id": "z146-js-practice-core-052",
    "level": "core",
    "title": "sort 的默认行为 · 变式 3",
    "prompt": "输出什么？",
    "code": "console.log([1,10,2].sort());",
    "options": [
      "[1,10,2]",
      "[1,2,10]",
      "[10,2,1]",
      "抛错"
    ],
    "answer": 0,
    "output": "[1,10,2]",
    "why": "默认 sort 按字符串 Unicode 比较，\"10\" 排在 \"2\" 前。",
    "point": "数字排序要传 (a,b)=>a-b。"
  },
  {
    "id": "z146-js-practice-core-053",
    "level": "core",
    "title": "可选链 · 变式 3",
    "prompt": "输出什么？",
    "code": "const user=null;\nconsole.log(user?.name ?? \"guest\");",
    "options": [
      "\"guest\"",
      "null",
      "undefined",
      "抛错"
    ],
    "answer": 0,
    "output": "\"guest\"",
    "why": "user?.name 得到 undefined，?? 回退到 \"guest\"。",
    "point": "?. 只短路属性访问，?? 处理 null/undefined。"
  },
  {
    "id": "z146-js-practice-core-054",
    "level": "core",
    "title": "对象键的数字 · 变式 3",
    "prompt": "输出什么？",
    "code": "const o={1:\"a\"};\nconsole.log(o[1],o[\"1\"]);",
    "options": [
      "undefined a",
      "a a",
      "抛错",
      "a undefined"
    ],
    "answer": 1,
    "output": "a a",
    "why": "对象键会被转成字符串，1 和 \"1\" 是同一个键。",
    "point": "对象键本质是字符串或 Symbol。"
  },
  {
    "id": "z146-js-practice-core-055",
    "level": "core",
    "title": "闭包共享的是哪个变量 · 变式 4",
    "prompt": "两次调用 next 后，count 是多少？",
    "code": "let count = 0;\nfunction makeCounter() {\n  return () => ++count;\n}\nconst next = makeCounter();\nnext();\nnext();\nconsole.log(count);",
    "options": [
      "1",
      "2",
      "3",
      "0"
    ],
    "answer": 1,
    "output": "2",
    "why": "返回的箭头函数保留了对外层 count 的引用，两次 ++count 都作用在同一个变量上，所以是 2。",
    "point": "闭包保留的是变量引用，不是创建时的值副本。"
  },
  {
    "id": "z146-js-practice-core-056",
    "level": "core",
    "title": "call 临时换掉 this · 变式 4",
    "prompt": "最后输出什么？",
    "code": "const player = {\n  score: 30,\n  read() { return this.score; }\n};\nconst read = player.read;\nconsole.log(read.call({ score: 99 }));",
    "options": [
      "99",
      "undefined",
      "抛错",
      "30"
    ],
    "answer": 0,
    "output": "99",
    "why": "read 被单独取出后，调用时 this 由 call 的第一个参数决定。这里传入 { score: 99 }，所以返回 99。",
    "point": "普通函数的 this 看“怎么调用”；call/apply 可以显式指定。"
  },
  {
    "id": "z146-js-practice-core-057",
    "level": "core",
    "title": "展开运算符复制了几层 · 变式 4",
    "prompt": "改副本里的 city 后，原对象 a 的 city 是什么？",
    "code": "const a = { profile: { city: \"London\" } };\nconst b = { ...a };\nb.profile.city = \"Paris\";\nconsole.log(a.profile.city);",
    "options": [
      "Paris",
      "undefined",
      "抛错",
      "London"
    ],
    "answer": 0,
    "output": "Paris",
    "why": "展开只复制第一层属性。a 和 b 的 profile 指向同一个嵌套对象，改 b.profile.city 就是改 a.profile.city。",
    "point": "展开 / Object.assign 都是浅拷贝；嵌套结构要 structuredClone 或手动深拷贝。"
  },
  {
    "id": "z146-js-practice-core-058",
    "level": "core",
    "title": "解构默认值什么时候生效 · 变式 4",
    "prompt": "这一行输出什么？",
    "code": "const { a = 1, b = 2 } = { a: 5 };\nconsole.log(a + b);",
    "options": [
      "6",
      "7",
      "NaN",
      "3"
    ],
    "answer": 1,
    "output": "7",
    "why": "a 取到 5；b 在右侧对象里不存在，解构得到 undefined，于是使用默认值 2。5 + 2 = 7。",
    "point": "解构默认值只在属性为 undefined 时生效，null 不会触发默认值。"
  },
  {
    "id": "z146-js-practice-core-059",
    "level": "core",
    "title": "map 的第二个参数 · 变式 4",
    "prompt": "map 回调里的 i 是索引，这行输出什么？",
    "code": "console.log([10, 20, 30].map((n, i) => n + i));",
    "options": [
      "[10, 21, 32]",
      "[11, 22, 33]",
      "[30, 60, 90]",
      "[10, 20, 30]"
    ],
    "answer": 0,
    "output": "[10, 21, 32]",
    "why": "map 依次传入元素和索引：(10 + 0)=10、(20 + 1)=21、(30 + 2)=32，返回新数组，原数组不变。",
    "point": "map 的第二个参数是索引；它会用返回值组成新数组。"
  },
  {
    "id": "z146-js-practice-core-060",
    "level": "core",
    "title": "reduce 的初始值 · 变式 4",
    "prompt": "最后的数字是多少？",
    "code": "console.log([1, 2, 3].reduce((sum, n) => sum + n, 10));",
    "options": [
      "10",
      "16",
      "19",
      "6"
    ],
    "answer": 1,
    "output": "16",
    "why": "第二个参数 10 是初始累加值。依次加 1、2、3：10 + 1 + 2 + 3 = 16。",
    "point": "reduce 的第二个参数是初始值；不传时首元素会成为初始值。"
  },
  {
    "id": "z146-js-practice-core-061",
    "level": "core",
    "title": "sort 默认按什么排序 · 变式 4",
    "prompt": "不传比较函数，这个数组会变成什么？",
    "code": "console.log([10, 2, 1].sort());",
    "options": [
      "[1, 10, 2]",
      "[10, 2, 1]",
      "抛错",
      "[1, 2, 10]"
    ],
    "answer": 0,
    "output": "[1, 10, 2]",
    "why": "sort 不传比较函数时会把元素转成字符串，再按 UTF-16 字典序比较。\"1\" 在 \"10\" 前，\"10\" 又在 \"2\" 前。",
    "point": "数字排序要传 (a, b) => a - b；sort 还会原地修改数组。"
  },
  {
    "id": "z146-js-practice-core-062",
    "level": "core",
    "title": "Object.keys 会拿原型吗 · 变式 4",
    "prompt": "Object.keys(c) 返回什么？",
    "code": "function Counter() {\n  this.n = 1;\n}\nCounter.prototype.step = function () {};\nconst c = new Counter();\nconsole.log(Object.keys(c));",
    "options": [
      "[\"n\", \"step\"]",
      "[\"step\"]",
      "[]",
      "[\"n\"]"
    ],
    "answer": 3,
    "output": "[\"n\"]",
    "why": "Object.keys 只返回对象自身可枚举的字符串键。n 是实例自身属性，step 在原型上，不在结果里。",
    "point": "Object.keys 看自身可枚举；for...in 会沿原型链枚举。"
  },
  {
    "id": "z146-js-practice-core-063",
    "level": "core",
    "title": "闭包计数器 · 变式 4",
    "prompt": "输出什么？",
    "code": "function make(){let n=0;return function(){n++;return n;};}\nconst f=make();\nf();\nconsole.log(f());",
    "options": [
      "0",
      "1",
      "undefined",
      "2"
    ],
    "answer": 3,
    "output": "2",
    "why": "闭包保存同一个 n，第一次调用后 n=1，第二次返回 2。",
    "point": "闭包捕获变量而不是值的副本。"
  },
  {
    "id": "z146-js-practice-core-064",
    "level": "core",
    "title": "箭头函数的 this · 变式 4",
    "prompt": "输出什么？",
    "code": "const obj={x:1,get:()=>this.x};\nconsole.log(obj.get());",
    "options": [
      "obj",
      "1",
      "抛错",
      "undefined"
    ],
    "answer": 3,
    "output": "undefined",
    "why": "箭头函数没有自己的 this，定义时的 this 是外层（全局/undefined）。",
    "point": "需要动态 this 时不要用箭头函数。"
  },
  {
    "id": "z146-js-practice-core-065",
    "level": "core",
    "title": "解构默认值 · 变式 4",
    "prompt": "输出什么？",
    "code": "const {a=1,b=2}={a:null};\nconsole.log(a,b);",
    "options": [
      "undefined 2",
      "1 2",
      "抛错",
      "null 2"
    ],
    "answer": 3,
    "output": "null 2",
    "why": "默认值只在值严格为 undefined 时生效，null 不会触发默认值。",
    "point": "解构默认值不处理 null。"
  },
  {
    "id": "z146-js-practice-core-066",
    "level": "core",
    "title": "展开复制 · 变式 4",
    "prompt": "下面哪个说法正确？",
    "code": "const a=[1,2];\nconst b=[...a];\nb.push(3);",
    "options": [
      "b 与 a 是同一引用",
      "a 也变成 [1,2,3]",
      "抛出异常",
      "a 仍是 [1,2]"
    ],
    "answer": 3,
    "output": "a 仍是 [1,2]",
    "why": "展开创建新数组，push 只改 b。",
    "point": "展开是浅拷贝。"
  },
  {
    "id": "z146-js-practice-core-067",
    "level": "core",
    "title": "浅拷贝嵌套 · 变式 4",
    "prompt": "输出什么？",
    "code": "const a={inner:{x:1}};\nconst b={...a};\nb.inner.x=2;\nconsole.log(a.inner.x);",
    "options": [
      "undefined",
      "1",
      "抛错",
      "2"
    ],
    "answer": 3,
    "output": "2",
    "why": "b.inner 与 a.inner 指向同一个对象，改嵌套属性会互相影响。",
    "point": "展开只复制第一层。"
  },
  {
    "id": "z146-js-practice-core-068",
    "level": "core",
    "title": "forEach 返回值 · 变式 4",
    "prompt": "输出什么？",
    "code": "const r=[1,2].forEach(x=>x*2);\nconsole.log(r);",
    "options": [
      "[1,2]",
      "[2,4]",
      "null",
      "undefined"
    ],
    "answer": 3,
    "output": "undefined",
    "why": "forEach 不返回新数组，回调返回值被丢弃。",
    "point": "要新数组用 map。"
  },
  {
    "id": "z146-js-practice-core-069",
    "level": "core",
    "title": "reduce 求和 · 变式 4",
    "prompt": "输出什么？",
    "code": "console.log([1,2,3].reduce((a,b)=>a+b,0));",
    "options": [
      "3",
      "6",
      "NaN",
      "\"123\""
    ],
    "answer": 1,
    "output": "6",
    "why": "初始值 0 与元素依次相加，得到 6。",
    "point": "reduce 记得给初始值。"
  },
  {
    "id": "z146-js-practice-core-070",
    "level": "core",
    "title": "sort 的默认行为 · 变式 4",
    "prompt": "输出什么？",
    "code": "console.log([1,10,2].sort());",
    "options": [
      "[10,2,1]",
      "[1,2,10]",
      "抛错",
      "[1,10,2]"
    ],
    "answer": 3,
    "output": "[1,10,2]",
    "why": "默认 sort 按字符串 Unicode 比较，\"10\" 排在 \"2\" 前。",
    "point": "数字排序要传 (a,b)=>a-b。"
  },
  {
    "id": "z146-js-practice-core-071",
    "level": "core",
    "title": "可选链 · 变式 4",
    "prompt": "输出什么？",
    "code": "const user=null;\nconsole.log(user?.name ?? \"guest\");",
    "options": [
      "undefined",
      "null",
      "抛错",
      "\"guest\""
    ],
    "answer": 3,
    "output": "\"guest\"",
    "why": "user?.name 得到 undefined，?? 回退到 \"guest\"。",
    "point": "?. 只短路属性访问，?? 处理 null/undefined。"
  },
  {
    "id": "z146-js-practice-core-072",
    "level": "core",
    "title": "对象键的数字 · 变式 4",
    "prompt": "输出什么？",
    "code": "const o={1:\"a\"};\nconsole.log(o[1],o[\"1\"]);",
    "options": [
      "a undefined",
      "抛错",
      "a a",
      "undefined a"
    ],
    "answer": 2,
    "output": "a a",
    "why": "对象键会被转成字符串，1 和 \"1\" 是同一个键。",
    "point": "对象键本质是字符串或 Symbol。"
  },
  {
    "id": "z146-js-practice-core-073",
    "level": "core",
    "title": "闭包共享的是哪个变量 · 变式 5",
    "prompt": "两次调用 next 后，count 是多少？",
    "code": "let count = 0;\nfunction makeCounter() {\n  return () => ++count;\n}\nconst next = makeCounter();\nnext();\nnext();\nconsole.log(count);",
    "options": [
      "2",
      "3",
      "1",
      "0"
    ],
    "answer": 0,
    "output": "2",
    "why": "返回的箭头函数保留了对外层 count 的引用，两次 ++count 都作用在同一个变量上，所以是 2。",
    "point": "闭包保留的是变量引用，不是创建时的值副本。"
  },
  {
    "id": "z146-js-practice-core-074",
    "level": "core",
    "title": "call 临时换掉 this · 变式 5",
    "prompt": "最后输出什么？",
    "code": "const player = {\n  score: 30,\n  read() { return this.score; }\n};\nconst read = player.read;\nconsole.log(read.call({ score: 99 }));",
    "options": [
      "undefined",
      "抛错",
      "99",
      "30"
    ],
    "answer": 2,
    "output": "99",
    "why": "read 被单独取出后，调用时 this 由 call 的第一个参数决定。这里传入 { score: 99 }，所以返回 99。",
    "point": "普通函数的 this 看“怎么调用”；call/apply 可以显式指定。"
  },
  {
    "id": "z146-js-practice-core-075",
    "level": "core",
    "title": "展开运算符复制了几层 · 变式 5",
    "prompt": "改副本里的 city 后，原对象 a 的 city 是什么？",
    "code": "const a = { profile: { city: \"London\" } };\nconst b = { ...a };\nb.profile.city = \"Paris\";\nconsole.log(a.profile.city);",
    "options": [
      "undefined",
      "抛错",
      "Paris",
      "London"
    ],
    "answer": 2,
    "output": "Paris",
    "why": "展开只复制第一层属性。a 和 b 的 profile 指向同一个嵌套对象，改 b.profile.city 就是改 a.profile.city。",
    "point": "展开 / Object.assign 都是浅拷贝；嵌套结构要 structuredClone 或手动深拷贝。"
  },
  {
    "id": "z146-js-practice-core-076",
    "level": "core",
    "title": "解构默认值什么时候生效 · 变式 5",
    "prompt": "这一行输出什么？",
    "code": "const { a = 1, b = 2 } = { a: 5 };\nconsole.log(a + b);",
    "options": [
      "7",
      "NaN",
      "6",
      "3"
    ],
    "answer": 0,
    "output": "7",
    "why": "a 取到 5；b 在右侧对象里不存在，解构得到 undefined，于是使用默认值 2。5 + 2 = 7。",
    "point": "解构默认值只在属性为 undefined 时生效，null 不会触发默认值。"
  },
  {
    "id": "z146-js-practice-core-077",
    "level": "core",
    "title": "map 的第二个参数 · 变式 5",
    "prompt": "map 回调里的 i 是索引，这行输出什么？",
    "code": "console.log([10, 20, 30].map((n, i) => n + i));",
    "options": [
      "[11, 22, 33]",
      "[30, 60, 90]",
      "[10, 21, 32]",
      "[10, 20, 30]"
    ],
    "answer": 2,
    "output": "[10, 21, 32]",
    "why": "map 依次传入元素和索引：(10 + 0)=10、(20 + 1)=21、(30 + 2)=32，返回新数组，原数组不变。",
    "point": "map 的第二个参数是索引；它会用返回值组成新数组。"
  },
  {
    "id": "z146-js-practice-core-078",
    "level": "core",
    "title": "reduce 的初始值 · 变式 5",
    "prompt": "最后的数字是多少？",
    "code": "console.log([1, 2, 3].reduce((sum, n) => sum + n, 10));",
    "options": [
      "16",
      "19",
      "10",
      "6"
    ],
    "answer": 0,
    "output": "16",
    "why": "第二个参数 10 是初始累加值。依次加 1、2、3：10 + 1 + 2 + 3 = 16。",
    "point": "reduce 的第二个参数是初始值；不传时首元素会成为初始值。"
  },
  {
    "id": "z146-js-practice-core-079",
    "level": "core",
    "title": "sort 默认按什么排序 · 变式 5",
    "prompt": "不传比较函数，这个数组会变成什么？",
    "code": "console.log([10, 2, 1].sort());",
    "options": [
      "[10, 2, 1]",
      "抛错",
      "[1, 10, 2]",
      "[1, 2, 10]"
    ],
    "answer": 2,
    "output": "[1, 10, 2]",
    "why": "sort 不传比较函数时会把元素转成字符串，再按 UTF-16 字典序比较。\"1\" 在 \"10\" 前，\"10\" 又在 \"2\" 前。",
    "point": "数字排序要传 (a, b) => a - b；sort 还会原地修改数组。"
  },
  {
    "id": "z146-js-practice-core-080",
    "level": "core",
    "title": "Object.keys 会拿原型吗 · 变式 5",
    "prompt": "Object.keys(c) 返回什么？",
    "code": "function Counter() {\n  this.n = 1;\n}\nCounter.prototype.step = function () {};\nconst c = new Counter();\nconsole.log(Object.keys(c));",
    "options": [
      "[\"step\"]",
      "[]",
      "[\"n\", \"step\"]",
      "[\"n\"]"
    ],
    "answer": 3,
    "output": "[\"n\"]",
    "why": "Object.keys 只返回对象自身可枚举的字符串键。n 是实例自身属性，step 在原型上，不在结果里。",
    "point": "Object.keys 看自身可枚举；for...in 会沿原型链枚举。"
  },
  {
    "id": "z146-js-practice-core-081",
    "level": "core",
    "title": "闭包计数器 · 变式 5",
    "prompt": "输出什么？",
    "code": "function make(){let n=0;return function(){n++;return n;};}\nconst f=make();\nf();\nconsole.log(f());",
    "options": [
      "undefined",
      "0",
      "1",
      "2"
    ],
    "answer": 3,
    "output": "2",
    "why": "闭包保存同一个 n，第一次调用后 n=1，第二次返回 2。",
    "point": "闭包捕获变量而不是值的副本。"
  },
  {
    "id": "z146-js-practice-core-082",
    "level": "core",
    "title": "箭头函数的 this · 变式 5",
    "prompt": "输出什么？",
    "code": "const obj={x:1,get:()=>this.x};\nconsole.log(obj.get());",
    "options": [
      "抛错",
      "obj",
      "1",
      "undefined"
    ],
    "answer": 3,
    "output": "undefined",
    "why": "箭头函数没有自己的 this，定义时的 this 是外层（全局/undefined）。",
    "point": "需要动态 this 时不要用箭头函数。"
  },
  {
    "id": "z146-js-practice-core-083",
    "level": "core",
    "title": "解构默认值 · 变式 5",
    "prompt": "输出什么？",
    "code": "const {a=1,b=2}={a:null};\nconsole.log(a,b);",
    "options": [
      "抛错",
      "undefined 2",
      "1 2",
      "null 2"
    ],
    "answer": 3,
    "output": "null 2",
    "why": "默认值只在值严格为 undefined 时生效，null 不会触发默认值。",
    "point": "解构默认值不处理 null。"
  },
  {
    "id": "z146-js-practice-core-084",
    "level": "core",
    "title": "展开复制 · 变式 5",
    "prompt": "下面哪个说法正确？",
    "code": "const a=[1,2];\nconst b=[...a];\nb.push(3);",
    "options": [
      "抛出异常",
      "b 与 a 是同一引用",
      "a 也变成 [1,2,3]",
      "a 仍是 [1,2]"
    ],
    "answer": 3,
    "output": "a 仍是 [1,2]",
    "why": "展开创建新数组，push 只改 b。",
    "point": "展开是浅拷贝。"
  },
  {
    "id": "z146-js-practice-core-085",
    "level": "core",
    "title": "浅拷贝嵌套 · 变式 5",
    "prompt": "输出什么？",
    "code": "const a={inner:{x:1}};\nconst b={...a};\nb.inner.x=2;\nconsole.log(a.inner.x);",
    "options": [
      "抛错",
      "undefined",
      "1",
      "2"
    ],
    "answer": 3,
    "output": "2",
    "why": "b.inner 与 a.inner 指向同一个对象，改嵌套属性会互相影响。",
    "point": "展开只复制第一层。"
  },
  {
    "id": "z146-js-practice-core-086",
    "level": "core",
    "title": "forEach 返回值 · 变式 5",
    "prompt": "输出什么？",
    "code": "const r=[1,2].forEach(x=>x*2);\nconsole.log(r);",
    "options": [
      "null",
      "[1,2]",
      "[2,4]",
      "undefined"
    ],
    "answer": 3,
    "output": "undefined",
    "why": "forEach 不返回新数组，回调返回值被丢弃。",
    "point": "要新数组用 map。"
  },
  {
    "id": "z146-js-practice-core-087",
    "level": "core",
    "title": "reduce 求和 · 变式 5",
    "prompt": "输出什么？",
    "code": "console.log([1,2,3].reduce((a,b)=>a+b,0));",
    "options": [
      "NaN",
      "3",
      "6",
      "\"123\""
    ],
    "answer": 2,
    "output": "6",
    "why": "初始值 0 与元素依次相加，得到 6。",
    "point": "reduce 记得给初始值。"
  },
  {
    "id": "z146-js-practice-core-088",
    "level": "core",
    "title": "sort 的默认行为 · 变式 5",
    "prompt": "输出什么？",
    "code": "console.log([1,10,2].sort());",
    "options": [
      "抛错",
      "[10,2,1]",
      "[1,2,10]",
      "[1,10,2]"
    ],
    "answer": 3,
    "output": "[1,10,2]",
    "why": "默认 sort 按字符串 Unicode 比较，\"10\" 排在 \"2\" 前。",
    "point": "数字排序要传 (a,b)=>a-b。"
  },
  {
    "id": "z146-js-practice-core-089",
    "level": "core",
    "title": "可选链 · 变式 5",
    "prompt": "输出什么？",
    "code": "const user=null;\nconsole.log(user?.name ?? \"guest\");",
    "options": [
      "抛错",
      "undefined",
      "null",
      "\"guest\""
    ],
    "answer": 3,
    "output": "\"guest\"",
    "why": "user?.name 得到 undefined，?? 回退到 \"guest\"。",
    "point": "?. 只短路属性访问，?? 处理 null/undefined。"
  },
  {
    "id": "z146-js-practice-core-090",
    "level": "core",
    "title": "对象键的数字 · 变式 5",
    "prompt": "输出什么？",
    "code": "const o={1:\"a\"};\nconsole.log(o[1],o[\"1\"]);",
    "options": [
      "a undefined",
      "undefined a",
      "抛错",
      "a a"
    ],
    "answer": 3,
    "output": "a a",
    "why": "对象键会被转成字符串，1 和 \"1\" 是同一个键。",
    "point": "对象键本质是字符串或 Symbol。"
  },
  {
    "id": "z146-js-practice-core-091",
    "level": "core",
    "title": "闭包共享的是哪个变量 · 变式 6",
    "prompt": "两次调用 next 后，count 是多少？",
    "code": "let count = 0;\nfunction makeCounter() {\n  return () => ++count;\n}\nconst next = makeCounter();\nnext();\nnext();\nconsole.log(count);",
    "options": [
      "1",
      "0",
      "2",
      "3"
    ],
    "answer": 2,
    "output": "2",
    "why": "返回的箭头函数保留了对外层 count 的引用，两次 ++count 都作用在同一个变量上，所以是 2。",
    "point": "闭包保留的是变量引用，不是创建时的值副本。"
  },
  {
    "id": "z146-js-practice-core-092",
    "level": "core",
    "title": "call 临时换掉 this · 变式 6",
    "prompt": "最后输出什么？",
    "code": "const player = {\n  score: 30,\n  read() { return this.score; }\n};\nconst read = player.read;\nconsole.log(read.call({ score: 99 }));",
    "options": [
      "99",
      "30",
      "undefined",
      "抛错"
    ],
    "answer": 0,
    "output": "99",
    "why": "read 被单独取出后，调用时 this 由 call 的第一个参数决定。这里传入 { score: 99 }，所以返回 99。",
    "point": "普通函数的 this 看“怎么调用”；call/apply 可以显式指定。"
  },
  {
    "id": "z146-js-practice-core-093",
    "level": "core",
    "title": "展开运算符复制了几层 · 变式 6",
    "prompt": "改副本里的 city 后，原对象 a 的 city 是什么？",
    "code": "const a = { profile: { city: \"London\" } };\nconst b = { ...a };\nb.profile.city = \"Paris\";\nconsole.log(a.profile.city);",
    "options": [
      "Paris",
      "London",
      "undefined",
      "抛错"
    ],
    "answer": 0,
    "output": "Paris",
    "why": "展开只复制第一层属性。a 和 b 的 profile 指向同一个嵌套对象，改 b.profile.city 就是改 a.profile.city。",
    "point": "展开 / Object.assign 都是浅拷贝；嵌套结构要 structuredClone 或手动深拷贝。"
  },
  {
    "id": "z146-js-practice-core-094",
    "level": "core",
    "title": "解构默认值什么时候生效 · 变式 6",
    "prompt": "这一行输出什么？",
    "code": "const { a = 1, b = 2 } = { a: 5 };\nconsole.log(a + b);",
    "options": [
      "6",
      "3",
      "7",
      "NaN"
    ],
    "answer": 2,
    "output": "7",
    "why": "a 取到 5；b 在右侧对象里不存在，解构得到 undefined，于是使用默认值 2。5 + 2 = 7。",
    "point": "解构默认值只在属性为 undefined 时生效，null 不会触发默认值。"
  },
  {
    "id": "z146-js-practice-core-095",
    "level": "core",
    "title": "map 的第二个参数 · 变式 6",
    "prompt": "map 回调里的 i 是索引，这行输出什么？",
    "code": "console.log([10, 20, 30].map((n, i) => n + i));",
    "options": [
      "[10, 21, 32]",
      "[10, 20, 30]",
      "[11, 22, 33]",
      "[30, 60, 90]"
    ],
    "answer": 0,
    "output": "[10, 21, 32]",
    "why": "map 依次传入元素和索引：(10 + 0)=10、(20 + 1)=21、(30 + 2)=32，返回新数组，原数组不变。",
    "point": "map 的第二个参数是索引；它会用返回值组成新数组。"
  },
  {
    "id": "z146-js-practice-core-096",
    "level": "core",
    "title": "reduce 的初始值 · 变式 6",
    "prompt": "最后的数字是多少？",
    "code": "console.log([1, 2, 3].reduce((sum, n) => sum + n, 10));",
    "options": [
      "10",
      "6",
      "16",
      "19"
    ],
    "answer": 2,
    "output": "16",
    "why": "第二个参数 10 是初始累加值。依次加 1、2、3：10 + 1 + 2 + 3 = 16。",
    "point": "reduce 的第二个参数是初始值；不传时首元素会成为初始值。"
  },
  {
    "id": "z146-js-practice-core-097",
    "level": "core",
    "title": "sort 默认按什么排序 · 变式 6",
    "prompt": "不传比较函数，这个数组会变成什么？",
    "code": "console.log([10, 2, 1].sort());",
    "options": [
      "[1, 10, 2]",
      "[1, 2, 10]",
      "[10, 2, 1]",
      "抛错"
    ],
    "answer": 0,
    "output": "[1, 10, 2]",
    "why": "sort 不传比较函数时会把元素转成字符串，再按 UTF-16 字典序比较。\"1\" 在 \"10\" 前，\"10\" 又在 \"2\" 前。",
    "point": "数字排序要传 (a, b) => a - b；sort 还会原地修改数组。"
  },
  {
    "id": "z146-js-practice-core-098",
    "level": "core",
    "title": "Object.keys 会拿原型吗 · 变式 6",
    "prompt": "Object.keys(c) 返回什么？",
    "code": "function Counter() {\n  this.n = 1;\n}\nCounter.prototype.step = function () {};\nconst c = new Counter();\nconsole.log(Object.keys(c));",
    "options": [
      "[\"n\", \"step\"]",
      "[\"n\"]",
      "[\"step\"]",
      "[]"
    ],
    "answer": 1,
    "output": "[\"n\"]",
    "why": "Object.keys 只返回对象自身可枚举的字符串键。n 是实例自身属性，step 在原型上，不在结果里。",
    "point": "Object.keys 看自身可枚举；for...in 会沿原型链枚举。"
  },
  {
    "id": "z146-js-practice-core-099",
    "level": "core",
    "title": "闭包计数器 · 变式 6",
    "prompt": "输出什么？",
    "code": "function make(){let n=0;return function(){n++;return n;};}\nconst f=make();\nf();\nconsole.log(f());",
    "options": [
      "2",
      "1",
      "undefined",
      "0"
    ],
    "answer": 0,
    "output": "2",
    "why": "闭包保存同一个 n，第一次调用后 n=1，第二次返回 2。",
    "point": "闭包捕获变量而不是值的副本。"
  },
  {
    "id": "z146-js-practice-core-100",
    "level": "core",
    "title": "箭头函数的 this · 变式 6",
    "prompt": "输出什么？",
    "code": "const obj={x:1,get:()=>this.x};\nconsole.log(obj.get());",
    "options": [
      "undefined",
      "1",
      "抛错",
      "obj"
    ],
    "answer": 0,
    "output": "undefined",
    "why": "箭头函数没有自己的 this，定义时的 this 是外层（全局/undefined）。",
    "point": "需要动态 this 时不要用箭头函数。"
  },
  {
    "id": "z146-js-practice-core-101",
    "level": "core",
    "title": "解构默认值 · 变式 6",
    "prompt": "输出什么？",
    "code": "const {a=1,b=2}={a:null};\nconsole.log(a,b);",
    "options": [
      "null 2",
      "1 2",
      "抛错",
      "undefined 2"
    ],
    "answer": 0,
    "output": "null 2",
    "why": "默认值只在值严格为 undefined 时生效，null 不会触发默认值。",
    "point": "解构默认值不处理 null。"
  },
  {
    "id": "z146-js-practice-core-102",
    "level": "core",
    "title": "展开复制 · 变式 6",
    "prompt": "下面哪个说法正确？",
    "code": "const a=[1,2];\nconst b=[...a];\nb.push(3);",
    "options": [
      "a 仍是 [1,2]",
      "a 也变成 [1,2,3]",
      "抛出异常",
      "b 与 a 是同一引用"
    ],
    "answer": 0,
    "output": "a 仍是 [1,2]",
    "why": "展开创建新数组，push 只改 b。",
    "point": "展开是浅拷贝。"
  },
  {
    "id": "z146-js-practice-core-103",
    "level": "core",
    "title": "浅拷贝嵌套 · 变式 6",
    "prompt": "输出什么？",
    "code": "const a={inner:{x:1}};\nconst b={...a};\nb.inner.x=2;\nconsole.log(a.inner.x);",
    "options": [
      "2",
      "1",
      "抛错",
      "undefined"
    ],
    "answer": 0,
    "output": "2",
    "why": "b.inner 与 a.inner 指向同一个对象，改嵌套属性会互相影响。",
    "point": "展开只复制第一层。"
  },
  {
    "id": "z146-js-practice-core-104",
    "level": "core",
    "title": "forEach 返回值 · 变式 6",
    "prompt": "输出什么？",
    "code": "const r=[1,2].forEach(x=>x*2);\nconsole.log(r);",
    "options": [
      "undefined",
      "[2,4]",
      "null",
      "[1,2]"
    ],
    "answer": 0,
    "output": "undefined",
    "why": "forEach 不返回新数组，回调返回值被丢弃。",
    "point": "要新数组用 map。"
  },
  {
    "id": "z146-js-practice-core-105",
    "level": "core",
    "title": "reduce 求和 · 变式 6",
    "prompt": "输出什么？",
    "code": "console.log([1,2,3].reduce((a,b)=>a+b,0));",
    "options": [
      "\"123\"",
      "6",
      "NaN",
      "3"
    ],
    "answer": 1,
    "output": "6",
    "why": "初始值 0 与元素依次相加，得到 6。",
    "point": "reduce 记得给初始值。"
  },
  {
    "id": "z146-js-practice-core-106",
    "level": "core",
    "title": "sort 的默认行为 · 变式 6",
    "prompt": "输出什么？",
    "code": "console.log([1,10,2].sort());",
    "options": [
      "[1,10,2]",
      "[1,2,10]",
      "抛错",
      "[10,2,1]"
    ],
    "answer": 0,
    "output": "[1,10,2]",
    "why": "默认 sort 按字符串 Unicode 比较，\"10\" 排在 \"2\" 前。",
    "point": "数字排序要传 (a,b)=>a-b。"
  },
  {
    "id": "z146-js-practice-core-107",
    "level": "core",
    "title": "可选链 · 变式 6",
    "prompt": "输出什么？",
    "code": "const user=null;\nconsole.log(user?.name ?? \"guest\");",
    "options": [
      "\"guest\"",
      "null",
      "抛错",
      "undefined"
    ],
    "answer": 0,
    "output": "\"guest\"",
    "why": "user?.name 得到 undefined，?? 回退到 \"guest\"。",
    "point": "?. 只短路属性访问，?? 处理 null/undefined。"
  },
  {
    "id": "z146-js-practice-core-108",
    "level": "core",
    "title": "对象键的数字 · 变式 6",
    "prompt": "输出什么？",
    "code": "const o={1:\"a\"};\nconsole.log(o[1],o[\"1\"]);",
    "options": [
      "抛错",
      "a a",
      "a undefined",
      "undefined a"
    ],
    "answer": 1,
    "output": "a a",
    "why": "对象键会被转成字符串，1 和 \"1\" 是同一个键。",
    "point": "对象键本质是字符串或 Symbol。"
  },
  {
    "id": "z146-js-practice-core-109",
    "level": "core",
    "title": "闭包共享的是哪个变量 · 变式 7",
    "prompt": "两次调用 next 后，count 是多少？",
    "code": "let count = 0;\nfunction makeCounter() {\n  return () => ++count;\n}\nconst next = makeCounter();\nnext();\nnext();\nconsole.log(count);",
    "options": [
      "2",
      "1",
      "0",
      "3"
    ],
    "answer": 0,
    "output": "2",
    "why": "返回的箭头函数保留了对外层 count 的引用，两次 ++count 都作用在同一个变量上，所以是 2。",
    "point": "闭包保留的是变量引用，不是创建时的值副本。"
  },
  {
    "id": "z146-js-practice-core-110",
    "level": "core",
    "title": "call 临时换掉 this · 变式 7",
    "prompt": "最后输出什么？",
    "code": "const player = {\n  score: 30,\n  read() { return this.score; }\n};\nconst read = player.read;\nconsole.log(read.call({ score: 99 }));",
    "options": [
      "undefined",
      "99",
      "30",
      "抛错"
    ],
    "answer": 1,
    "output": "99",
    "why": "read 被单独取出后，调用时 this 由 call 的第一个参数决定。这里传入 { score: 99 }，所以返回 99。",
    "point": "普通函数的 this 看“怎么调用”；call/apply 可以显式指定。"
  },
  {
    "id": "z146-js-practice-core-111",
    "level": "core",
    "title": "展开运算符复制了几层 · 变式 7",
    "prompt": "改副本里的 city 后，原对象 a 的 city 是什么？",
    "code": "const a = { profile: { city: \"London\" } };\nconst b = { ...a };\nb.profile.city = \"Paris\";\nconsole.log(a.profile.city);",
    "options": [
      "undefined",
      "Paris",
      "London",
      "抛错"
    ],
    "answer": 1,
    "output": "Paris",
    "why": "展开只复制第一层属性。a 和 b 的 profile 指向同一个嵌套对象，改 b.profile.city 就是改 a.profile.city。",
    "point": "展开 / Object.assign 都是浅拷贝；嵌套结构要 structuredClone 或手动深拷贝。"
  },
  {
    "id": "z146-js-practice-core-112",
    "level": "core",
    "title": "解构默认值什么时候生效 · 变式 7",
    "prompt": "这一行输出什么？",
    "code": "const { a = 1, b = 2 } = { a: 5 };\nconsole.log(a + b);",
    "options": [
      "7",
      "6",
      "3",
      "NaN"
    ],
    "answer": 0,
    "output": "7",
    "why": "a 取到 5；b 在右侧对象里不存在，解构得到 undefined，于是使用默认值 2。5 + 2 = 7。",
    "point": "解构默认值只在属性为 undefined 时生效，null 不会触发默认值。"
  },
  {
    "id": "z146-js-practice-core-113",
    "level": "core",
    "title": "map 的第二个参数 · 变式 7",
    "prompt": "map 回调里的 i 是索引，这行输出什么？",
    "code": "console.log([10, 20, 30].map((n, i) => n + i));",
    "options": [
      "[11, 22, 33]",
      "[10, 21, 32]",
      "[10, 20, 30]",
      "[30, 60, 90]"
    ],
    "answer": 1,
    "output": "[10, 21, 32]",
    "why": "map 依次传入元素和索引：(10 + 0)=10、(20 + 1)=21、(30 + 2)=32，返回新数组，原数组不变。",
    "point": "map 的第二个参数是索引；它会用返回值组成新数组。"
  },
  {
    "id": "z146-js-practice-core-114",
    "level": "core",
    "title": "reduce 的初始值 · 变式 7",
    "prompt": "最后的数字是多少？",
    "code": "console.log([1, 2, 3].reduce((sum, n) => sum + n, 10));",
    "options": [
      "16",
      "10",
      "6",
      "19"
    ],
    "answer": 0,
    "output": "16",
    "why": "第二个参数 10 是初始累加值。依次加 1、2、3：10 + 1 + 2 + 3 = 16。",
    "point": "reduce 的第二个参数是初始值；不传时首元素会成为初始值。"
  },
  {
    "id": "z146-js-practice-core-115",
    "level": "core",
    "title": "sort 默认按什么排序 · 变式 7",
    "prompt": "不传比较函数，这个数组会变成什么？",
    "code": "console.log([10, 2, 1].sort());",
    "options": [
      "[10, 2, 1]",
      "[1, 10, 2]",
      "[1, 2, 10]",
      "抛错"
    ],
    "answer": 1,
    "output": "[1, 10, 2]",
    "why": "sort 不传比较函数时会把元素转成字符串，再按 UTF-16 字典序比较。\"1\" 在 \"10\" 前，\"10\" 又在 \"2\" 前。",
    "point": "数字排序要传 (a, b) => a - b；sort 还会原地修改数组。"
  },
  {
    "id": "z146-js-practice-core-116",
    "level": "core",
    "title": "Object.keys 会拿原型吗 · 变式 7",
    "prompt": "Object.keys(c) 返回什么？",
    "code": "function Counter() {\n  this.n = 1;\n}\nCounter.prototype.step = function () {};\nconst c = new Counter();\nconsole.log(Object.keys(c));",
    "options": [
      "[\"step\"]",
      "[\"n\", \"step\"]",
      "[\"n\"]",
      "[]"
    ],
    "answer": 2,
    "output": "[\"n\"]",
    "why": "Object.keys 只返回对象自身可枚举的字符串键。n 是实例自身属性，step 在原型上，不在结果里。",
    "point": "Object.keys 看自身可枚举；for...in 会沿原型链枚举。"
  },
  {
    "id": "z146-js-practice-core-117",
    "level": "core",
    "title": "闭包计数器 · 变式 7",
    "prompt": "输出什么？",
    "code": "function make(){let n=0;return function(){n++;return n;};}\nconst f=make();\nf();\nconsole.log(f());",
    "options": [
      "1",
      "undefined",
      "0",
      "2"
    ],
    "answer": 3,
    "output": "2",
    "why": "闭包保存同一个 n，第一次调用后 n=1，第二次返回 2。",
    "point": "闭包捕获变量而不是值的副本。"
  },
  {
    "id": "z146-js-practice-core-118",
    "level": "core",
    "title": "箭头函数的 this · 变式 7",
    "prompt": "输出什么？",
    "code": "const obj={x:1,get:()=>this.x};\nconsole.log(obj.get());",
    "options": [
      "1",
      "抛错",
      "obj",
      "undefined"
    ],
    "answer": 3,
    "output": "undefined",
    "why": "箭头函数没有自己的 this，定义时的 this 是外层（全局/undefined）。",
    "point": "需要动态 this 时不要用箭头函数。"
  },
  {
    "id": "z146-js-practice-core-119",
    "level": "core",
    "title": "解构默认值 · 变式 7",
    "prompt": "输出什么？",
    "code": "const {a=1,b=2}={a:null};\nconsole.log(a,b);",
    "options": [
      "1 2",
      "抛错",
      "undefined 2",
      "null 2"
    ],
    "answer": 3,
    "output": "null 2",
    "why": "默认值只在值严格为 undefined 时生效，null 不会触发默认值。",
    "point": "解构默认值不处理 null。"
  },
  {
    "id": "z146-js-practice-core-120",
    "level": "core",
    "title": "展开复制 · 变式 7",
    "prompt": "下面哪个说法正确？",
    "code": "const a=[1,2];\nconst b=[...a];\nb.push(3);",
    "options": [
      "a 也变成 [1,2,3]",
      "抛出异常",
      "b 与 a 是同一引用",
      "a 仍是 [1,2]"
    ],
    "answer": 3,
    "output": "a 仍是 [1,2]",
    "why": "展开创建新数组，push 只改 b。",
    "point": "展开是浅拷贝。"
  },
  {
    "id": "z146-js-practice-core-121",
    "level": "core",
    "title": "浅拷贝嵌套 · 变式 7",
    "prompt": "输出什么？",
    "code": "const a={inner:{x:1}};\nconst b={...a};\nb.inner.x=2;\nconsole.log(a.inner.x);",
    "options": [
      "1",
      "抛错",
      "undefined",
      "2"
    ],
    "answer": 3,
    "output": "2",
    "why": "b.inner 与 a.inner 指向同一个对象，改嵌套属性会互相影响。",
    "point": "展开只复制第一层。"
  },
  {
    "id": "z146-js-practice-core-122",
    "level": "core",
    "title": "forEach 返回值 · 变式 7",
    "prompt": "输出什么？",
    "code": "const r=[1,2].forEach(x=>x*2);\nconsole.log(r);",
    "options": [
      "[2,4]",
      "null",
      "[1,2]",
      "undefined"
    ],
    "answer": 3,
    "output": "undefined",
    "why": "forEach 不返回新数组，回调返回值被丢弃。",
    "point": "要新数组用 map。"
  },
  {
    "id": "z146-js-practice-core-123",
    "level": "core",
    "title": "reduce 求和 · 变式 7",
    "prompt": "输出什么？",
    "code": "console.log([1,2,3].reduce((a,b)=>a+b,0));",
    "options": [
      "6",
      "NaN",
      "3",
      "\"123\""
    ],
    "answer": 0,
    "output": "6",
    "why": "初始值 0 与元素依次相加，得到 6。",
    "point": "reduce 记得给初始值。"
  },
  {
    "id": "z146-js-practice-core-124",
    "level": "core",
    "title": "sort 的默认行为 · 变式 7",
    "prompt": "输出什么？",
    "code": "console.log([1,10,2].sort());",
    "options": [
      "[1,2,10]",
      "抛错",
      "[10,2,1]",
      "[1,10,2]"
    ],
    "answer": 3,
    "output": "[1,10,2]",
    "why": "默认 sort 按字符串 Unicode 比较，\"10\" 排在 \"2\" 前。",
    "point": "数字排序要传 (a,b)=>a-b。"
  },
  {
    "id": "z146-js-practice-core-125",
    "level": "core",
    "title": "可选链 · 变式 7",
    "prompt": "输出什么？",
    "code": "const user=null;\nconsole.log(user?.name ?? \"guest\");",
    "options": [
      "null",
      "抛错",
      "undefined",
      "\"guest\""
    ],
    "answer": 3,
    "output": "\"guest\"",
    "why": "user?.name 得到 undefined，?? 回退到 \"guest\"。",
    "point": "?. 只短路属性访问，?? 处理 null/undefined。"
  },
  {
    "id": "z146-js-practice-core-126",
    "level": "core",
    "title": "对象键的数字 · 变式 7",
    "prompt": "输出什么？",
    "code": "const o={1:\"a\"};\nconsole.log(o[1],o[\"1\"]);",
    "options": [
      "a undefined",
      "undefined a",
      "抛错",
      "a a"
    ],
    "answer": 3,
    "output": "a a",
    "why": "对象键会被转成字符串，1 和 \"1\" 是同一个键。",
    "point": "对象键本质是字符串或 Symbol。"
  },
  {
    "id": "z146-js-practice-core-127",
    "level": "core",
    "title": "闭包共享的是哪个变量 · 变式 8",
    "prompt": "两次调用 next 后，count 是多少？",
    "code": "let count = 0;\nfunction makeCounter() {\n  return () => ++count;\n}\nconst next = makeCounter();\nnext();\nnext();\nconsole.log(count);",
    "options": [
      "0",
      "1",
      "3",
      "2"
    ],
    "answer": 3,
    "output": "2",
    "why": "返回的箭头函数保留了对外层 count 的引用，两次 ++count 都作用在同一个变量上，所以是 2。",
    "point": "闭包保留的是变量引用，不是创建时的值副本。"
  },
  {
    "id": "z146-js-practice-core-128",
    "level": "core",
    "title": "call 临时换掉 this · 变式 8",
    "prompt": "最后输出什么？",
    "code": "const player = {\n  score: 30,\n  read() { return this.score; }\n};\nconst read = player.read;\nconsole.log(read.call({ score: 99 }));",
    "options": [
      "30",
      "99",
      "抛错",
      "undefined"
    ],
    "answer": 1,
    "output": "99",
    "why": "read 被单独取出后，调用时 this 由 call 的第一个参数决定。这里传入 { score: 99 }，所以返回 99。",
    "point": "普通函数的 this 看“怎么调用”；call/apply 可以显式指定。"
  },
  {
    "id": "z146-js-practice-core-129",
    "level": "core",
    "title": "展开运算符复制了几层 · 变式 8",
    "prompt": "改副本里的 city 后，原对象 a 的 city 是什么？",
    "code": "const a = { profile: { city: \"London\" } };\nconst b = { ...a };\nb.profile.city = \"Paris\";\nconsole.log(a.profile.city);",
    "options": [
      "London",
      "Paris",
      "抛错",
      "undefined"
    ],
    "answer": 1,
    "output": "Paris",
    "why": "展开只复制第一层属性。a 和 b 的 profile 指向同一个嵌套对象，改 b.profile.city 就是改 a.profile.city。",
    "point": "展开 / Object.assign 都是浅拷贝；嵌套结构要 structuredClone 或手动深拷贝。"
  },
  {
    "id": "z146-js-practice-core-130",
    "level": "core",
    "title": "解构默认值什么时候生效 · 变式 8",
    "prompt": "这一行输出什么？",
    "code": "const { a = 1, b = 2 } = { a: 5 };\nconsole.log(a + b);",
    "options": [
      "3",
      "6",
      "NaN",
      "7"
    ],
    "answer": 3,
    "output": "7",
    "why": "a 取到 5；b 在右侧对象里不存在，解构得到 undefined，于是使用默认值 2。5 + 2 = 7。",
    "point": "解构默认值只在属性为 undefined 时生效，null 不会触发默认值。"
  },
  {
    "id": "z146-js-practice-core-131",
    "level": "core",
    "title": "map 的第二个参数 · 变式 8",
    "prompt": "map 回调里的 i 是索引，这行输出什么？",
    "code": "console.log([10, 20, 30].map((n, i) => n + i));",
    "options": [
      "[10, 20, 30]",
      "[10, 21, 32]",
      "[30, 60, 90]",
      "[11, 22, 33]"
    ],
    "answer": 1,
    "output": "[10, 21, 32]",
    "why": "map 依次传入元素和索引：(10 + 0)=10、(20 + 1)=21、(30 + 2)=32，返回新数组，原数组不变。",
    "point": "map 的第二个参数是索引；它会用返回值组成新数组。"
  },
  {
    "id": "z146-js-practice-core-132",
    "level": "core",
    "title": "reduce 的初始值 · 变式 8",
    "prompt": "最后的数字是多少？",
    "code": "console.log([1, 2, 3].reduce((sum, n) => sum + n, 10));",
    "options": [
      "6",
      "10",
      "19",
      "16"
    ],
    "answer": 3,
    "output": "16",
    "why": "第二个参数 10 是初始累加值。依次加 1、2、3：10 + 1 + 2 + 3 = 16。",
    "point": "reduce 的第二个参数是初始值；不传时首元素会成为初始值。"
  },
  {
    "id": "z146-js-practice-core-133",
    "level": "core",
    "title": "sort 默认按什么排序 · 变式 8",
    "prompt": "不传比较函数，这个数组会变成什么？",
    "code": "console.log([10, 2, 1].sort());",
    "options": [
      "[1, 2, 10]",
      "[1, 10, 2]",
      "抛错",
      "[10, 2, 1]"
    ],
    "answer": 1,
    "output": "[1, 10, 2]",
    "why": "sort 不传比较函数时会把元素转成字符串，再按 UTF-16 字典序比较。\"1\" 在 \"10\" 前，\"10\" 又在 \"2\" 前。",
    "point": "数字排序要传 (a, b) => a - b；sort 还会原地修改数组。"
  },
  {
    "id": "z146-js-practice-core-134",
    "level": "core",
    "title": "Object.keys 会拿原型吗 · 变式 8",
    "prompt": "Object.keys(c) 返回什么？",
    "code": "function Counter() {\n  this.n = 1;\n}\nCounter.prototype.step = function () {};\nconst c = new Counter();\nconsole.log(Object.keys(c));",
    "options": [
      "[\"n\"]",
      "[\"n\", \"step\"]",
      "[]",
      "[\"step\"]"
    ],
    "answer": 0,
    "output": "[\"n\"]",
    "why": "Object.keys 只返回对象自身可枚举的字符串键。n 是实例自身属性，step 在原型上，不在结果里。",
    "point": "Object.keys 看自身可枚举；for...in 会沿原型链枚举。"
  },
  {
    "id": "z146-js-practice-core-135",
    "level": "core",
    "title": "闭包计数器 · 变式 8",
    "prompt": "输出什么？",
    "code": "function make(){let n=0;return function(){n++;return n;};}\nconst f=make();\nf();\nconsole.log(f());",
    "options": [
      "2",
      "0",
      "undefined",
      "1"
    ],
    "answer": 0,
    "output": "2",
    "why": "闭包保存同一个 n，第一次调用后 n=1，第二次返回 2。",
    "point": "闭包捕获变量而不是值的副本。"
  },
  {
    "id": "z146-js-practice-core-136",
    "level": "core",
    "title": "箭头函数的 this · 变式 8",
    "prompt": "输出什么？",
    "code": "const obj={x:1,get:()=>this.x};\nconsole.log(obj.get());",
    "options": [
      "undefined",
      "obj",
      "抛错",
      "1"
    ],
    "answer": 0,
    "output": "undefined",
    "why": "箭头函数没有自己的 this，定义时的 this 是外层（全局/undefined）。",
    "point": "需要动态 this 时不要用箭头函数。"
  },
  {
    "id": "z146-js-practice-core-137",
    "level": "core",
    "title": "解构默认值 · 变式 8",
    "prompt": "输出什么？",
    "code": "const {a=1,b=2}={a:null};\nconsole.log(a,b);",
    "options": [
      "null 2",
      "undefined 2",
      "抛错",
      "1 2"
    ],
    "answer": 0,
    "output": "null 2",
    "why": "默认值只在值严格为 undefined 时生效，null 不会触发默认值。",
    "point": "解构默认值不处理 null。"
  },
  {
    "id": "z146-js-practice-core-138",
    "level": "core",
    "title": "展开复制 · 变式 8",
    "prompt": "下面哪个说法正确？",
    "code": "const a=[1,2];\nconst b=[...a];\nb.push(3);",
    "options": [
      "a 仍是 [1,2]",
      "b 与 a 是同一引用",
      "抛出异常",
      "a 也变成 [1,2,3]"
    ],
    "answer": 0,
    "output": "a 仍是 [1,2]",
    "why": "展开创建新数组，push 只改 b。",
    "point": "展开是浅拷贝。"
  },
  {
    "id": "z146-js-practice-core-139",
    "level": "core",
    "title": "浅拷贝嵌套 · 变式 8",
    "prompt": "输出什么？",
    "code": "const a={inner:{x:1}};\nconst b={...a};\nb.inner.x=2;\nconsole.log(a.inner.x);",
    "options": [
      "2",
      "undefined",
      "抛错",
      "1"
    ],
    "answer": 0,
    "output": "2",
    "why": "b.inner 与 a.inner 指向同一个对象，改嵌套属性会互相影响。",
    "point": "展开只复制第一层。"
  },
  {
    "id": "z146-js-practice-core-140",
    "level": "core",
    "title": "forEach 返回值 · 变式 8",
    "prompt": "输出什么？",
    "code": "const r=[1,2].forEach(x=>x*2);\nconsole.log(r);",
    "options": [
      "undefined",
      "[1,2]",
      "null",
      "[2,4]"
    ],
    "answer": 0,
    "output": "undefined",
    "why": "forEach 不返回新数组，回调返回值被丢弃。",
    "point": "要新数组用 map。"
  },
  {
    "id": "z146-js-practice-core-141",
    "level": "core",
    "title": "reduce 求和 · 变式 8",
    "prompt": "输出什么？",
    "code": "console.log([1,2,3].reduce((a,b)=>a+b,0));",
    "options": [
      "\"123\"",
      "3",
      "NaN",
      "6"
    ],
    "answer": 3,
    "output": "6",
    "why": "初始值 0 与元素依次相加，得到 6。",
    "point": "reduce 记得给初始值。"
  },
  {
    "id": "z146-js-practice-core-142",
    "level": "core",
    "title": "sort 的默认行为 · 变式 8",
    "prompt": "输出什么？",
    "code": "console.log([1,10,2].sort());",
    "options": [
      "[1,10,2]",
      "[10,2,1]",
      "抛错",
      "[1,2,10]"
    ],
    "answer": 0,
    "output": "[1,10,2]",
    "why": "默认 sort 按字符串 Unicode 比较，\"10\" 排在 \"2\" 前。",
    "point": "数字排序要传 (a,b)=>a-b。"
  },
  {
    "id": "z146-js-practice-core-143",
    "level": "core",
    "title": "可选链 · 变式 8",
    "prompt": "输出什么？",
    "code": "const user=null;\nconsole.log(user?.name ?? \"guest\");",
    "options": [
      "\"guest\"",
      "undefined",
      "抛错",
      "null"
    ],
    "answer": 0,
    "output": "\"guest\"",
    "why": "user?.name 得到 undefined，?? 回退到 \"guest\"。",
    "point": "?. 只短路属性访问，?? 处理 null/undefined。"
  },
  {
    "id": "z146-js-practice-core-144",
    "level": "core",
    "title": "对象键的数字 · 变式 8",
    "prompt": "输出什么？",
    "code": "const o={1:\"a\"};\nconsole.log(o[1],o[\"1\"]);",
    "options": [
      "a a",
      "undefined a",
      "a undefined",
      "抛错"
    ],
    "answer": 0,
    "output": "a a",
    "why": "对象键会被转成字符串，1 和 \"1\" 是同一个键。",
    "point": "对象键本质是字符串或 Symbol。"
  },
  {
    "id": "z146-js-practice-core-145",
    "level": "core",
    "title": "闭包共享的是哪个变量 · 变式 9",
    "prompt": "两次调用 next 后，count 是多少？",
    "code": "let count = 0;\nfunction makeCounter() {\n  return () => ++count;\n}\nconst next = makeCounter();\nnext();\nnext();\nconsole.log(count);",
    "options": [
      "3",
      "1",
      "2",
      "0"
    ],
    "answer": 2,
    "output": "2",
    "why": "返回的箭头函数保留了对外层 count 的引用，两次 ++count 都作用在同一个变量上，所以是 2。",
    "point": "闭包保留的是变量引用，不是创建时的值副本。"
  },
  {
    "id": "z146-js-practice-core-146",
    "level": "core",
    "title": "call 临时换掉 this · 变式 9",
    "prompt": "最后输出什么？",
    "code": "const player = {\n  score: 30,\n  read() { return this.score; }\n};\nconst read = player.read;\nconsole.log(read.call({ score: 99 }));",
    "options": [
      "抛错",
      "99",
      "undefined",
      "30"
    ],
    "answer": 1,
    "output": "99",
    "why": "read 被单独取出后，调用时 this 由 call 的第一个参数决定。这里传入 { score: 99 }，所以返回 99。",
    "point": "普通函数的 this 看“怎么调用”；call/apply 可以显式指定。"
  },
  {
    "id": "z146-js-practice-core-147",
    "level": "core",
    "title": "展开运算符复制了几层 · 变式 9",
    "prompt": "改副本里的 city 后，原对象 a 的 city 是什么？",
    "code": "const a = { profile: { city: \"London\" } };\nconst b = { ...a };\nb.profile.city = \"Paris\";\nconsole.log(a.profile.city);",
    "options": [
      "抛错",
      "Paris",
      "undefined",
      "London"
    ],
    "answer": 1,
    "output": "Paris",
    "why": "展开只复制第一层属性。a 和 b 的 profile 指向同一个嵌套对象，改 b.profile.city 就是改 a.profile.city。",
    "point": "展开 / Object.assign 都是浅拷贝；嵌套结构要 structuredClone 或手动深拷贝。"
  },
  {
    "id": "z146-js-practice-core-148",
    "level": "core",
    "title": "解构默认值什么时候生效 · 变式 9",
    "prompt": "这一行输出什么？",
    "code": "const { a = 1, b = 2 } = { a: 5 };\nconsole.log(a + b);",
    "options": [
      "NaN",
      "6",
      "7",
      "3"
    ],
    "answer": 2,
    "output": "7",
    "why": "a 取到 5；b 在右侧对象里不存在，解构得到 undefined，于是使用默认值 2。5 + 2 = 7。",
    "point": "解构默认值只在属性为 undefined 时生效，null 不会触发默认值。"
  },
  {
    "id": "z146-js-practice-core-149",
    "level": "core",
    "title": "map 的第二个参数 · 变式 9",
    "prompt": "map 回调里的 i 是索引，这行输出什么？",
    "code": "console.log([10, 20, 30].map((n, i) => n + i));",
    "options": [
      "[30, 60, 90]",
      "[10, 21, 32]",
      "[11, 22, 33]",
      "[10, 20, 30]"
    ],
    "answer": 1,
    "output": "[10, 21, 32]",
    "why": "map 依次传入元素和索引：(10 + 0)=10、(20 + 1)=21、(30 + 2)=32，返回新数组，原数组不变。",
    "point": "map 的第二个参数是索引；它会用返回值组成新数组。"
  },
  {
    "id": "z146-js-practice-core-150",
    "level": "core",
    "title": "reduce 的初始值 · 变式 9",
    "prompt": "最后的数字是多少？",
    "code": "console.log([1, 2, 3].reduce((sum, n) => sum + n, 10));",
    "options": [
      "19",
      "10",
      "16",
      "6"
    ],
    "answer": 2,
    "output": "16",
    "why": "第二个参数 10 是初始累加值。依次加 1、2、3：10 + 1 + 2 + 3 = 16。",
    "point": "reduce 的第二个参数是初始值；不传时首元素会成为初始值。"
  },
  {
    "id": "z146-js-practice-core-151",
    "level": "core",
    "title": "sort 默认按什么排序 · 变式 9",
    "prompt": "不传比较函数，这个数组会变成什么？",
    "code": "console.log([10, 2, 1].sort());",
    "options": [
      "抛错",
      "[1, 10, 2]",
      "[10, 2, 1]",
      "[1, 2, 10]"
    ],
    "answer": 1,
    "output": "[1, 10, 2]",
    "why": "sort 不传比较函数时会把元素转成字符串，再按 UTF-16 字典序比较。\"1\" 在 \"10\" 前，\"10\" 又在 \"2\" 前。",
    "point": "数字排序要传 (a, b) => a - b；sort 还会原地修改数组。"
  },
  {
    "id": "z146-js-practice-core-152",
    "level": "core",
    "title": "Object.keys 会拿原型吗 · 变式 9",
    "prompt": "Object.keys(c) 返回什么？",
    "code": "function Counter() {\n  this.n = 1;\n}\nCounter.prototype.step = function () {};\nconst c = new Counter();\nconsole.log(Object.keys(c));",
    "options": [
      "[]",
      "[\"n\", \"step\"]",
      "[\"step\"]",
      "[\"n\"]"
    ],
    "answer": 3,
    "output": "[\"n\"]",
    "why": "Object.keys 只返回对象自身可枚举的字符串键。n 是实例自身属性，step 在原型上，不在结果里。",
    "point": "Object.keys 看自身可枚举；for...in 会沿原型链枚举。"
  },
  {
    "id": "z146-js-practice-core-153",
    "level": "core",
    "title": "闭包计数器 · 变式 9",
    "prompt": "输出什么？",
    "code": "function make(){let n=0;return function(){n++;return n;};}\nconst f=make();\nf();\nconsole.log(f());",
    "options": [
      "undefined",
      "2",
      "0",
      "1"
    ],
    "answer": 1,
    "output": "2",
    "why": "闭包保存同一个 n，第一次调用后 n=1，第二次返回 2。",
    "point": "闭包捕获变量而不是值的副本。"
  },
  {
    "id": "z146-js-practice-core-154",
    "level": "core",
    "title": "箭头函数的 this · 变式 9",
    "prompt": "输出什么？",
    "code": "const obj={x:1,get:()=>this.x};\nconsole.log(obj.get());",
    "options": [
      "抛错",
      "undefined",
      "obj",
      "1"
    ],
    "answer": 1,
    "output": "undefined",
    "why": "箭头函数没有自己的 this，定义时的 this 是外层（全局/undefined）。",
    "point": "需要动态 this 时不要用箭头函数。"
  },
  {
    "id": "z146-js-practice-core-155",
    "level": "core",
    "title": "解构默认值 · 变式 9",
    "prompt": "输出什么？",
    "code": "const {a=1,b=2}={a:null};\nconsole.log(a,b);",
    "options": [
      "抛错",
      "null 2",
      "undefined 2",
      "1 2"
    ],
    "answer": 1,
    "output": "null 2",
    "why": "默认值只在值严格为 undefined 时生效，null 不会触发默认值。",
    "point": "解构默认值不处理 null。"
  },
  {
    "id": "z146-js-practice-core-156",
    "level": "core",
    "title": "展开复制 · 变式 9",
    "prompt": "下面哪个说法正确？",
    "code": "const a=[1,2];\nconst b=[...a];\nb.push(3);",
    "options": [
      "抛出异常",
      "a 仍是 [1,2]",
      "b 与 a 是同一引用",
      "a 也变成 [1,2,3]"
    ],
    "answer": 1,
    "output": "a 仍是 [1,2]",
    "why": "展开创建新数组，push 只改 b。",
    "point": "展开是浅拷贝。"
  },
  {
    "id": "z146-js-practice-core-157",
    "level": "core",
    "title": "浅拷贝嵌套 · 变式 9",
    "prompt": "输出什么？",
    "code": "const a={inner:{x:1}};\nconst b={...a};\nb.inner.x=2;\nconsole.log(a.inner.x);",
    "options": [
      "抛错",
      "2",
      "undefined",
      "1"
    ],
    "answer": 1,
    "output": "2",
    "why": "b.inner 与 a.inner 指向同一个对象，改嵌套属性会互相影响。",
    "point": "展开只复制第一层。"
  },
  {
    "id": "z146-js-practice-core-158",
    "level": "core",
    "title": "forEach 返回值 · 变式 9",
    "prompt": "输出什么？",
    "code": "const r=[1,2].forEach(x=>x*2);\nconsole.log(r);",
    "options": [
      "null",
      "undefined",
      "[1,2]",
      "[2,4]"
    ],
    "answer": 1,
    "output": "undefined",
    "why": "forEach 不返回新数组，回调返回值被丢弃。",
    "point": "要新数组用 map。"
  },
  {
    "id": "z146-js-practice-core-159",
    "level": "core",
    "title": "reduce 求和 · 变式 9",
    "prompt": "输出什么？",
    "code": "console.log([1,2,3].reduce((a,b)=>a+b,0));",
    "options": [
      "NaN",
      "\"123\"",
      "3",
      "6"
    ],
    "answer": 3,
    "output": "6",
    "why": "初始值 0 与元素依次相加，得到 6。",
    "point": "reduce 记得给初始值。"
  },
  {
    "id": "z146-js-practice-core-160",
    "level": "core",
    "title": "sort 的默认行为 · 变式 9",
    "prompt": "输出什么？",
    "code": "console.log([1,10,2].sort());",
    "options": [
      "抛错",
      "[1,10,2]",
      "[10,2,1]",
      "[1,2,10]"
    ],
    "answer": 1,
    "output": "[1,10,2]",
    "why": "默认 sort 按字符串 Unicode 比较，\"10\" 排在 \"2\" 前。",
    "point": "数字排序要传 (a,b)=>a-b。"
  },
  {
    "id": "z146-js-practice-core-161",
    "level": "core",
    "title": "可选链 · 变式 9",
    "prompt": "输出什么？",
    "code": "const user=null;\nconsole.log(user?.name ?? \"guest\");",
    "options": [
      "抛错",
      "\"guest\"",
      "undefined",
      "null"
    ],
    "answer": 1,
    "output": "\"guest\"",
    "why": "user?.name 得到 undefined，?? 回退到 \"guest\"。",
    "point": "?. 只短路属性访问，?? 处理 null/undefined。"
  },
  {
    "id": "z146-js-practice-core-162",
    "level": "core",
    "title": "对象键的数字 · 变式 9",
    "prompt": "输出什么？",
    "code": "const o={1:\"a\"};\nconsole.log(o[1],o[\"1\"]);",
    "options": [
      "a undefined",
      "抛错",
      "a a",
      "undefined a"
    ],
    "answer": 2,
    "output": "a a",
    "why": "对象键会被转成字符串，1 和 \"1\" 是同一个键。",
    "point": "对象键本质是字符串或 Symbol。"
  },
  {
    "id": "z146-js-practice-core-163",
    "level": "core",
    "title": "闭包共享的是哪个变量 · 变式 10",
    "prompt": "两次调用 next 后，count 是多少？",
    "code": "let count = 0;\nfunction makeCounter() {\n  return () => ++count;\n}\nconst next = makeCounter();\nnext();\nnext();\nconsole.log(count);",
    "options": [
      "3",
      "0",
      "1",
      "2"
    ],
    "answer": 3,
    "output": "2",
    "why": "返回的箭头函数保留了对外层 count 的引用，两次 ++count 都作用在同一个变量上，所以是 2。",
    "point": "闭包保留的是变量引用，不是创建时的值副本。"
  },
  {
    "id": "z146-js-practice-core-164",
    "level": "core",
    "title": "call 临时换掉 this · 变式 10",
    "prompt": "最后输出什么？",
    "code": "const player = {\n  score: 30,\n  read() { return this.score; }\n};\nconst read = player.read;\nconsole.log(read.call({ score: 99 }));",
    "options": [
      "抛错",
      "30",
      "99",
      "undefined"
    ],
    "answer": 2,
    "output": "99",
    "why": "read 被单独取出后，调用时 this 由 call 的第一个参数决定。这里传入 { score: 99 }，所以返回 99。",
    "point": "普通函数的 this 看“怎么调用”；call/apply 可以显式指定。"
  },
  {
    "id": "z146-js-practice-core-165",
    "level": "core",
    "title": "展开运算符复制了几层 · 变式 10",
    "prompt": "改副本里的 city 后，原对象 a 的 city 是什么？",
    "code": "const a = { profile: { city: \"London\" } };\nconst b = { ...a };\nb.profile.city = \"Paris\";\nconsole.log(a.profile.city);",
    "options": [
      "抛错",
      "London",
      "Paris",
      "undefined"
    ],
    "answer": 2,
    "output": "Paris",
    "why": "展开只复制第一层属性。a 和 b 的 profile 指向同一个嵌套对象，改 b.profile.city 就是改 a.profile.city。",
    "point": "展开 / Object.assign 都是浅拷贝；嵌套结构要 structuredClone 或手动深拷贝。"
  },
  {
    "id": "z146-js-practice-core-166",
    "level": "core",
    "title": "解构默认值什么时候生效 · 变式 10",
    "prompt": "这一行输出什么？",
    "code": "const { a = 1, b = 2 } = { a: 5 };\nconsole.log(a + b);",
    "options": [
      "NaN",
      "3",
      "6",
      "7"
    ],
    "answer": 3,
    "output": "7",
    "why": "a 取到 5；b 在右侧对象里不存在，解构得到 undefined，于是使用默认值 2。5 + 2 = 7。",
    "point": "解构默认值只在属性为 undefined 时生效，null 不会触发默认值。"
  },
  {
    "id": "z146-js-practice-core-167",
    "level": "core",
    "title": "map 的第二个参数 · 变式 10",
    "prompt": "map 回调里的 i 是索引，这行输出什么？",
    "code": "console.log([10, 20, 30].map((n, i) => n + i));",
    "options": [
      "[30, 60, 90]",
      "[10, 20, 30]",
      "[10, 21, 32]",
      "[11, 22, 33]"
    ],
    "answer": 2,
    "output": "[10, 21, 32]",
    "why": "map 依次传入元素和索引：(10 + 0)=10、(20 + 1)=21、(30 + 2)=32，返回新数组，原数组不变。",
    "point": "map 的第二个参数是索引；它会用返回值组成新数组。"
  },
  {
    "id": "z146-js-practice-core-168",
    "level": "core",
    "title": "reduce 的初始值 · 变式 10",
    "prompt": "最后的数字是多少？",
    "code": "console.log([1, 2, 3].reduce((sum, n) => sum + n, 10));",
    "options": [
      "19",
      "6",
      "10",
      "16"
    ],
    "answer": 3,
    "output": "16",
    "why": "第二个参数 10 是初始累加值。依次加 1、2、3：10 + 1 + 2 + 3 = 16。",
    "point": "reduce 的第二个参数是初始值；不传时首元素会成为初始值。"
  },
  {
    "id": "z146-js-practice-core-169",
    "level": "core",
    "title": "sort 默认按什么排序 · 变式 10",
    "prompt": "不传比较函数，这个数组会变成什么？",
    "code": "console.log([10, 2, 1].sort());",
    "options": [
      "抛错",
      "[1, 2, 10]",
      "[1, 10, 2]",
      "[10, 2, 1]"
    ],
    "answer": 2,
    "output": "[1, 10, 2]",
    "why": "sort 不传比较函数时会把元素转成字符串，再按 UTF-16 字典序比较。\"1\" 在 \"10\" 前，\"10\" 又在 \"2\" 前。",
    "point": "数字排序要传 (a, b) => a - b；sort 还会原地修改数组。"
  },
  {
    "id": "z146-js-practice-core-170",
    "level": "core",
    "title": "Object.keys 会拿原型吗 · 变式 10",
    "prompt": "Object.keys(c) 返回什么？",
    "code": "function Counter() {\n  this.n = 1;\n}\nCounter.prototype.step = function () {};\nconst c = new Counter();\nconsole.log(Object.keys(c));",
    "options": [
      "[]",
      "[\"n\"]",
      "[\"n\", \"step\"]",
      "[\"step\"]"
    ],
    "answer": 1,
    "output": "[\"n\"]",
    "why": "Object.keys 只返回对象自身可枚举的字符串键。n 是实例自身属性，step 在原型上，不在结果里。",
    "point": "Object.keys 看自身可枚举；for...in 会沿原型链枚举。"
  },
  {
    "id": "z146-js-practice-core-171",
    "level": "core",
    "title": "闭包计数器 · 变式 10",
    "prompt": "输出什么？",
    "code": "function make(){let n=0;return function(){n++;return n;};}\nconst f=make();\nf();\nconsole.log(f());",
    "options": [
      "undefined",
      "2",
      "1",
      "0"
    ],
    "answer": 1,
    "output": "2",
    "why": "闭包保存同一个 n，第一次调用后 n=1，第二次返回 2。",
    "point": "闭包捕获变量而不是值的副本。"
  },
  {
    "id": "z146-js-practice-core-172",
    "level": "core",
    "title": "箭头函数的 this · 变式 10",
    "prompt": "输出什么？",
    "code": "const obj={x:1,get:()=>this.x};\nconsole.log(obj.get());",
    "options": [
      "抛错",
      "undefined",
      "1",
      "obj"
    ],
    "answer": 1,
    "output": "undefined",
    "why": "箭头函数没有自己的 this，定义时的 this 是外层（全局/undefined）。",
    "point": "需要动态 this 时不要用箭头函数。"
  },
  {
    "id": "z146-js-practice-core-173",
    "level": "core",
    "title": "解构默认值 · 变式 10",
    "prompt": "输出什么？",
    "code": "const {a=1,b=2}={a:null};\nconsole.log(a,b);",
    "options": [
      "抛错",
      "null 2",
      "1 2",
      "undefined 2"
    ],
    "answer": 1,
    "output": "null 2",
    "why": "默认值只在值严格为 undefined 时生效，null 不会触发默认值。",
    "point": "解构默认值不处理 null。"
  },
  {
    "id": "z146-js-practice-core-174",
    "level": "core",
    "title": "展开复制 · 变式 10",
    "prompt": "下面哪个说法正确？",
    "code": "const a=[1,2];\nconst b=[...a];\nb.push(3);",
    "options": [
      "抛出异常",
      "a 仍是 [1,2]",
      "a 也变成 [1,2,3]",
      "b 与 a 是同一引用"
    ],
    "answer": 1,
    "output": "a 仍是 [1,2]",
    "why": "展开创建新数组，push 只改 b。",
    "point": "展开是浅拷贝。"
  },
  {
    "id": "z146-js-practice-core-175",
    "level": "core",
    "title": "浅拷贝嵌套 · 变式 10",
    "prompt": "输出什么？",
    "code": "const a={inner:{x:1}};\nconst b={...a};\nb.inner.x=2;\nconsole.log(a.inner.x);",
    "options": [
      "抛错",
      "2",
      "1",
      "undefined"
    ],
    "answer": 1,
    "output": "2",
    "why": "b.inner 与 a.inner 指向同一个对象，改嵌套属性会互相影响。",
    "point": "展开只复制第一层。"
  },
  {
    "id": "z146-js-practice-core-176",
    "level": "core",
    "title": "forEach 返回值 · 变式 10",
    "prompt": "输出什么？",
    "code": "const r=[1,2].forEach(x=>x*2);\nconsole.log(r);",
    "options": [
      "null",
      "undefined",
      "[2,4]",
      "[1,2]"
    ],
    "answer": 1,
    "output": "undefined",
    "why": "forEach 不返回新数组，回调返回值被丢弃。",
    "point": "要新数组用 map。"
  },
  {
    "id": "z146-js-practice-core-177",
    "level": "core",
    "title": "reduce 求和 · 变式 10",
    "prompt": "输出什么？",
    "code": "console.log([1,2,3].reduce((a,b)=>a+b,0));",
    "options": [
      "NaN",
      "\"123\"",
      "6",
      "3"
    ],
    "answer": 2,
    "output": "6",
    "why": "初始值 0 与元素依次相加，得到 6。",
    "point": "reduce 记得给初始值。"
  },
  {
    "id": "z146-js-practice-core-178",
    "level": "core",
    "title": "sort 的默认行为 · 变式 10",
    "prompt": "输出什么？",
    "code": "console.log([1,10,2].sort());",
    "options": [
      "抛错",
      "[1,10,2]",
      "[1,2,10]",
      "[10,2,1]"
    ],
    "answer": 1,
    "output": "[1,10,2]",
    "why": "默认 sort 按字符串 Unicode 比较，\"10\" 排在 \"2\" 前。",
    "point": "数字排序要传 (a,b)=>a-b。"
  },
  {
    "id": "z146-js-practice-core-179",
    "level": "core",
    "title": "可选链 · 变式 10",
    "prompt": "输出什么？",
    "code": "const user=null;\nconsole.log(user?.name ?? \"guest\");",
    "options": [
      "抛错",
      "\"guest\"",
      "null",
      "undefined"
    ],
    "answer": 1,
    "output": "\"guest\"",
    "why": "user?.name 得到 undefined，?? 回退到 \"guest\"。",
    "point": "?. 只短路属性访问，?? 处理 null/undefined。"
  },
  {
    "id": "z146-js-practice-core-180",
    "level": "core",
    "title": "对象键的数字 · 变式 10",
    "prompt": "输出什么？",
    "code": "const o={1:\"a\"};\nconsole.log(o[1],o[\"1\"]);",
    "options": [
      "抛错",
      "a a",
      "a undefined",
      "undefined a"
    ],
    "answer": 1,
    "output": "a a",
    "why": "对象键会被转成字符串，1 和 \"1\" 是同一个键。",
    "point": "对象键本质是字符串或 Symbol。"
  },
  {
    "id": "z146-js-practice-core-181",
    "level": "core",
    "title": "闭包共享的是哪个变量 · 变式 11",
    "prompt": "两次调用 next 后，count 是多少？",
    "code": "let count = 0;\nfunction makeCounter() {\n  return () => ++count;\n}\nconst next = makeCounter();\nnext();\nnext();\nconsole.log(count);",
    "options": [
      "0",
      "2",
      "1",
      "3"
    ],
    "answer": 1,
    "output": "2",
    "why": "返回的箭头函数保留了对外层 count 的引用，两次 ++count 都作用在同一个变量上，所以是 2。",
    "point": "闭包保留的是变量引用，不是创建时的值副本。"
  },
  {
    "id": "z146-js-practice-core-182",
    "level": "core",
    "title": "call 临时换掉 this · 变式 11",
    "prompt": "最后输出什么？",
    "code": "const player = {\n  score: 30,\n  read() { return this.score; }\n};\nconst read = player.read;\nconsole.log(read.call({ score: 99 }));",
    "options": [
      "30",
      "undefined",
      "99",
      "抛错"
    ],
    "answer": 2,
    "output": "99",
    "why": "read 被单独取出后，调用时 this 由 call 的第一个参数决定。这里传入 { score: 99 }，所以返回 99。",
    "point": "普通函数的 this 看“怎么调用”；call/apply 可以显式指定。"
  },
  {
    "id": "z146-js-practice-core-183",
    "level": "core",
    "title": "展开运算符复制了几层 · 变式 11",
    "prompt": "改副本里的 city 后，原对象 a 的 city 是什么？",
    "code": "const a = { profile: { city: \"London\" } };\nconst b = { ...a };\nb.profile.city = \"Paris\";\nconsole.log(a.profile.city);",
    "options": [
      "London",
      "undefined",
      "Paris",
      "抛错"
    ],
    "answer": 2,
    "output": "Paris",
    "why": "展开只复制第一层属性。a 和 b 的 profile 指向同一个嵌套对象，改 b.profile.city 就是改 a.profile.city。",
    "point": "展开 / Object.assign 都是浅拷贝；嵌套结构要 structuredClone 或手动深拷贝。"
  },
  {
    "id": "z146-js-practice-core-184",
    "level": "core",
    "title": "解构默认值什么时候生效 · 变式 11",
    "prompt": "这一行输出什么？",
    "code": "const { a = 1, b = 2 } = { a: 5 };\nconsole.log(a + b);",
    "options": [
      "3",
      "7",
      "6",
      "NaN"
    ],
    "answer": 1,
    "output": "7",
    "why": "a 取到 5；b 在右侧对象里不存在，解构得到 undefined，于是使用默认值 2。5 + 2 = 7。",
    "point": "解构默认值只在属性为 undefined 时生效，null 不会触发默认值。"
  },
  {
    "id": "z146-js-practice-core-185",
    "level": "core",
    "title": "map 的第二个参数 · 变式 11",
    "prompt": "map 回调里的 i 是索引，这行输出什么？",
    "code": "console.log([10, 20, 30].map((n, i) => n + i));",
    "options": [
      "[10, 20, 30]",
      "[11, 22, 33]",
      "[10, 21, 32]",
      "[30, 60, 90]"
    ],
    "answer": 2,
    "output": "[10, 21, 32]",
    "why": "map 依次传入元素和索引：(10 + 0)=10、(20 + 1)=21、(30 + 2)=32，返回新数组，原数组不变。",
    "point": "map 的第二个参数是索引；它会用返回值组成新数组。"
  },
  {
    "id": "z146-js-practice-core-186",
    "level": "core",
    "title": "reduce 的初始值 · 变式 11",
    "prompt": "最后的数字是多少？",
    "code": "console.log([1, 2, 3].reduce((sum, n) => sum + n, 10));",
    "options": [
      "6",
      "16",
      "10",
      "19"
    ],
    "answer": 1,
    "output": "16",
    "why": "第二个参数 10 是初始累加值。依次加 1、2、3：10 + 1 + 2 + 3 = 16。",
    "point": "reduce 的第二个参数是初始值；不传时首元素会成为初始值。"
  },
  {
    "id": "z146-js-practice-core-187",
    "level": "core",
    "title": "sort 默认按什么排序 · 变式 11",
    "prompt": "不传比较函数，这个数组会变成什么？",
    "code": "console.log([10, 2, 1].sort());",
    "options": [
      "[1, 2, 10]",
      "[10, 2, 1]",
      "[1, 10, 2]",
      "抛错"
    ],
    "answer": 2,
    "output": "[1, 10, 2]",
    "why": "sort 不传比较函数时会把元素转成字符串，再按 UTF-16 字典序比较。\"1\" 在 \"10\" 前，\"10\" 又在 \"2\" 前。",
    "point": "数字排序要传 (a, b) => a - b；sort 还会原地修改数组。"
  },
  {
    "id": "z146-js-practice-core-188",
    "level": "core",
    "title": "Object.keys 会拿原型吗 · 变式 11",
    "prompt": "Object.keys(c) 返回什么？",
    "code": "function Counter() {\n  this.n = 1;\n}\nCounter.prototype.step = function () {};\nconst c = new Counter();\nconsole.log(Object.keys(c));",
    "options": [
      "[\"n\"]",
      "[\"step\"]",
      "[\"n\", \"step\"]",
      "[]"
    ],
    "answer": 0,
    "output": "[\"n\"]",
    "why": "Object.keys 只返回对象自身可枚举的字符串键。n 是实例自身属性，step 在原型上，不在结果里。",
    "point": "Object.keys 看自身可枚举；for...in 会沿原型链枚举。"
  },
  {
    "id": "z146-js-practice-core-189",
    "level": "core",
    "title": "闭包计数器 · 变式 11",
    "prompt": "输出什么？",
    "code": "function make(){let n=0;return function(){n++;return n;};}\nconst f=make();\nf();\nconsole.log(f());",
    "options": [
      "2",
      "1",
      "undefined",
      "0"
    ],
    "answer": 0,
    "output": "2",
    "why": "闭包保存同一个 n，第一次调用后 n=1，第二次返回 2。",
    "point": "闭包捕获变量而不是值的副本。"
  },
  {
    "id": "z146-js-practice-core-190",
    "level": "core",
    "title": "箭头函数的 this · 变式 11",
    "prompt": "输出什么？",
    "code": "const obj={x:1,get:()=>this.x};\nconsole.log(obj.get());",
    "options": [
      "undefined",
      "1",
      "抛错",
      "obj"
    ],
    "answer": 0,
    "output": "undefined",
    "why": "箭头函数没有自己的 this，定义时的 this 是外层（全局/undefined）。",
    "point": "需要动态 this 时不要用箭头函数。"
  },
  {
    "id": "z146-js-practice-core-191",
    "level": "core",
    "title": "解构默认值 · 变式 11",
    "prompt": "输出什么？",
    "code": "const {a=1,b=2}={a:null};\nconsole.log(a,b);",
    "options": [
      "null 2",
      "1 2",
      "抛错",
      "undefined 2"
    ],
    "answer": 0,
    "output": "null 2",
    "why": "默认值只在值严格为 undefined 时生效，null 不会触发默认值。",
    "point": "解构默认值不处理 null。"
  },
  {
    "id": "z146-js-practice-core-192",
    "level": "core",
    "title": "展开复制 · 变式 11",
    "prompt": "下面哪个说法正确？",
    "code": "const a=[1,2];\nconst b=[...a];\nb.push(3);",
    "options": [
      "a 仍是 [1,2]",
      "a 也变成 [1,2,3]",
      "抛出异常",
      "b 与 a 是同一引用"
    ],
    "answer": 0,
    "output": "a 仍是 [1,2]",
    "why": "展开创建新数组，push 只改 b。",
    "point": "展开是浅拷贝。"
  },
  {
    "id": "z146-js-practice-core-193",
    "level": "core",
    "title": "浅拷贝嵌套 · 变式 11",
    "prompt": "输出什么？",
    "code": "const a={inner:{x:1}};\nconst b={...a};\nb.inner.x=2;\nconsole.log(a.inner.x);",
    "options": [
      "2",
      "1",
      "抛错",
      "undefined"
    ],
    "answer": 0,
    "output": "2",
    "why": "b.inner 与 a.inner 指向同一个对象，改嵌套属性会互相影响。",
    "point": "展开只复制第一层。"
  },
  {
    "id": "z146-js-practice-core-194",
    "level": "core",
    "title": "forEach 返回值 · 变式 11",
    "prompt": "输出什么？",
    "code": "const r=[1,2].forEach(x=>x*2);\nconsole.log(r);",
    "options": [
      "undefined",
      "[2,4]",
      "null",
      "[1,2]"
    ],
    "answer": 0,
    "output": "undefined",
    "why": "forEach 不返回新数组，回调返回值被丢弃。",
    "point": "要新数组用 map。"
  },
  {
    "id": "z146-js-practice-core-195",
    "level": "core",
    "title": "reduce 求和 · 变式 11",
    "prompt": "输出什么？",
    "code": "console.log([1,2,3].reduce((a,b)=>a+b,0));",
    "options": [
      "\"123\"",
      "6",
      "NaN",
      "3"
    ],
    "answer": 1,
    "output": "6",
    "why": "初始值 0 与元素依次相加，得到 6。",
    "point": "reduce 记得给初始值。"
  },
  {
    "id": "z146-js-practice-core-196",
    "level": "core",
    "title": "sort 的默认行为 · 变式 11",
    "prompt": "输出什么？",
    "code": "console.log([1,10,2].sort());",
    "options": [
      "[1,10,2]",
      "[1,2,10]",
      "抛错",
      "[10,2,1]"
    ],
    "answer": 0,
    "output": "[1,10,2]",
    "why": "默认 sort 按字符串 Unicode 比较，\"10\" 排在 \"2\" 前。",
    "point": "数字排序要传 (a,b)=>a-b。"
  },
  {
    "id": "z146-js-practice-core-197",
    "level": "core",
    "title": "可选链 · 变式 11",
    "prompt": "输出什么？",
    "code": "const user=null;\nconsole.log(user?.name ?? \"guest\");",
    "options": [
      "\"guest\"",
      "null",
      "抛错",
      "undefined"
    ],
    "answer": 0,
    "output": "\"guest\"",
    "why": "user?.name 得到 undefined，?? 回退到 \"guest\"。",
    "point": "?. 只短路属性访问，?? 处理 null/undefined。"
  },
  {
    "id": "z146-js-practice-core-198",
    "level": "core",
    "title": "对象键的数字 · 变式 11",
    "prompt": "输出什么？",
    "code": "const o={1:\"a\"};\nconsole.log(o[1],o[\"1\"]);",
    "options": [
      "a undefined",
      "undefined a",
      "a a",
      "抛错"
    ],
    "answer": 2,
    "output": "a a",
    "why": "对象键会被转成字符串，1 和 \"1\" 是同一个键。",
    "point": "对象键本质是字符串或 Symbol。"
  },
  {
    "id": "z146-js-practice-core-199",
    "level": "core",
    "title": "闭包共享的是哪个变量 · 变式 12",
    "prompt": "两次调用 next 后，count 是多少？",
    "code": "let count = 0;\nfunction makeCounter() {\n  return () => ++count;\n}\nconst next = makeCounter();\nnext();\nnext();\nconsole.log(count);",
    "options": [
      "3",
      "2",
      "1",
      "0"
    ],
    "answer": 1,
    "output": "2",
    "why": "返回的箭头函数保留了对外层 count 的引用，两次 ++count 都作用在同一个变量上，所以是 2。",
    "point": "闭包保留的是变量引用，不是创建时的值副本。"
  },
  {
    "id": "z146-js-practice-core-200",
    "level": "core",
    "title": "call 临时换掉 this · 变式 12",
    "prompt": "最后输出什么？",
    "code": "const player = {\n  score: 30,\n  read() { return this.score; }\n};\nconst read = player.read;\nconsole.log(read.call({ score: 99 }));",
    "options": [
      "抛错",
      "undefined",
      "99",
      "30"
    ],
    "answer": 2,
    "output": "99",
    "why": "read 被单独取出后，调用时 this 由 call 的第一个参数决定。这里传入 { score: 99 }，所以返回 99。",
    "point": "普通函数的 this 看“怎么调用”；call/apply 可以显式指定。"
  },
  {
    "id": "z146-js-practice-core-201",
    "level": "core",
    "title": "展开运算符复制了几层 · 变式 12",
    "prompt": "改副本里的 city 后，原对象 a 的 city 是什么？",
    "code": "const a = { profile: { city: \"London\" } };\nconst b = { ...a };\nb.profile.city = \"Paris\";\nconsole.log(a.profile.city);",
    "options": [
      "抛错",
      "undefined",
      "Paris",
      "London"
    ],
    "answer": 2,
    "output": "Paris",
    "why": "展开只复制第一层属性。a 和 b 的 profile 指向同一个嵌套对象，改 b.profile.city 就是改 a.profile.city。",
    "point": "展开 / Object.assign 都是浅拷贝；嵌套结构要 structuredClone 或手动深拷贝。"
  },
  {
    "id": "z146-js-practice-core-202",
    "level": "core",
    "title": "解构默认值什么时候生效 · 变式 12",
    "prompt": "这一行输出什么？",
    "code": "const { a = 1, b = 2 } = { a: 5 };\nconsole.log(a + b);",
    "options": [
      "NaN",
      "7",
      "6",
      "3"
    ],
    "answer": 1,
    "output": "7",
    "why": "a 取到 5；b 在右侧对象里不存在，解构得到 undefined，于是使用默认值 2。5 + 2 = 7。",
    "point": "解构默认值只在属性为 undefined 时生效，null 不会触发默认值。"
  },
  {
    "id": "z146-js-practice-core-203",
    "level": "core",
    "title": "map 的第二个参数 · 变式 12",
    "prompt": "map 回调里的 i 是索引，这行输出什么？",
    "code": "console.log([10, 20, 30].map((n, i) => n + i));",
    "options": [
      "[30, 60, 90]",
      "[11, 22, 33]",
      "[10, 21, 32]",
      "[10, 20, 30]"
    ],
    "answer": 2,
    "output": "[10, 21, 32]",
    "why": "map 依次传入元素和索引：(10 + 0)=10、(20 + 1)=21、(30 + 2)=32，返回新数组，原数组不变。",
    "point": "map 的第二个参数是索引；它会用返回值组成新数组。"
  },
  {
    "id": "z146-js-practice-core-204",
    "level": "core",
    "title": "reduce 的初始值 · 变式 12",
    "prompt": "最后的数字是多少？",
    "code": "console.log([1, 2, 3].reduce((sum, n) => sum + n, 10));",
    "options": [
      "19",
      "16",
      "10",
      "6"
    ],
    "answer": 1,
    "output": "16",
    "why": "第二个参数 10 是初始累加值。依次加 1、2、3：10 + 1 + 2 + 3 = 16。",
    "point": "reduce 的第二个参数是初始值；不传时首元素会成为初始值。"
  },
  {
    "id": "z146-js-practice-core-205",
    "level": "core",
    "title": "sort 默认按什么排序 · 变式 12",
    "prompt": "不传比较函数，这个数组会变成什么？",
    "code": "console.log([10, 2, 1].sort());",
    "options": [
      "抛错",
      "[10, 2, 1]",
      "[1, 10, 2]",
      "[1, 2, 10]"
    ],
    "answer": 2,
    "output": "[1, 10, 2]",
    "why": "sort 不传比较函数时会把元素转成字符串，再按 UTF-16 字典序比较。\"1\" 在 \"10\" 前，\"10\" 又在 \"2\" 前。",
    "point": "数字排序要传 (a, b) => a - b；sort 还会原地修改数组。"
  },
  {
    "id": "z146-js-practice-core-206",
    "level": "core",
    "title": "Object.keys 会拿原型吗 · 变式 12",
    "prompt": "Object.keys(c) 返回什么？",
    "code": "function Counter() {\n  this.n = 1;\n}\nCounter.prototype.step = function () {};\nconst c = new Counter();\nconsole.log(Object.keys(c));",
    "options": [
      "[]",
      "[\"step\"]",
      "[\"n\", \"step\"]",
      "[\"n\"]"
    ],
    "answer": 3,
    "output": "[\"n\"]",
    "why": "Object.keys 只返回对象自身可枚举的字符串键。n 是实例自身属性，step 在原型上，不在结果里。",
    "point": "Object.keys 看自身可枚举；for...in 会沿原型链枚举。"
  },
  {
    "id": "z146-js-practice-core-207",
    "level": "core",
    "title": "闭包计数器 · 变式 12",
    "prompt": "输出什么？",
    "code": "function make(){let n=0;return function(){n++;return n;};}\nconst f=make();\nf();\nconsole.log(f());",
    "options": [
      "1",
      "undefined",
      "2",
      "0"
    ],
    "answer": 2,
    "output": "2",
    "why": "闭包保存同一个 n，第一次调用后 n=1，第二次返回 2。",
    "point": "闭包捕获变量而不是值的副本。"
  },
  {
    "id": "z146-js-practice-core-208",
    "level": "core",
    "title": "箭头函数的 this · 变式 12",
    "prompt": "输出什么？",
    "code": "const obj={x:1,get:()=>this.x};\nconsole.log(obj.get());",
    "options": [
      "1",
      "抛错",
      "undefined",
      "obj"
    ],
    "answer": 2,
    "output": "undefined",
    "why": "箭头函数没有自己的 this，定义时的 this 是外层（全局/undefined）。",
    "point": "需要动态 this 时不要用箭头函数。"
  },
  {
    "id": "z146-js-practice-core-209",
    "level": "core",
    "title": "解构默认值 · 变式 12",
    "prompt": "输出什么？",
    "code": "const {a=1,b=2}={a:null};\nconsole.log(a,b);",
    "options": [
      "1 2",
      "抛错",
      "null 2",
      "undefined 2"
    ],
    "answer": 2,
    "output": "null 2",
    "why": "默认值只在值严格为 undefined 时生效，null 不会触发默认值。",
    "point": "解构默认值不处理 null。"
  },
  {
    "id": "z146-js-practice-core-210",
    "level": "core",
    "title": "展开复制 · 变式 12",
    "prompt": "下面哪个说法正确？",
    "code": "const a=[1,2];\nconst b=[...a];\nb.push(3);",
    "options": [
      "a 也变成 [1,2,3]",
      "抛出异常",
      "a 仍是 [1,2]",
      "b 与 a 是同一引用"
    ],
    "answer": 2,
    "output": "a 仍是 [1,2]",
    "why": "展开创建新数组，push 只改 b。",
    "point": "展开是浅拷贝。"
  },
  {
    "id": "z146-js-practice-core-211",
    "level": "core",
    "title": "浅拷贝嵌套 · 变式 12",
    "prompt": "输出什么？",
    "code": "const a={inner:{x:1}};\nconst b={...a};\nb.inner.x=2;\nconsole.log(a.inner.x);",
    "options": [
      "1",
      "抛错",
      "2",
      "undefined"
    ],
    "answer": 2,
    "output": "2",
    "why": "b.inner 与 a.inner 指向同一个对象，改嵌套属性会互相影响。",
    "point": "展开只复制第一层。"
  },
  {
    "id": "z146-js-practice-core-212",
    "level": "core",
    "title": "forEach 返回值 · 变式 12",
    "prompt": "输出什么？",
    "code": "const r=[1,2].forEach(x=>x*2);\nconsole.log(r);",
    "options": [
      "[2,4]",
      "null",
      "undefined",
      "[1,2]"
    ],
    "answer": 2,
    "output": "undefined",
    "why": "forEach 不返回新数组，回调返回值被丢弃。",
    "point": "要新数组用 map。"
  },
  {
    "id": "z146-js-practice-core-213",
    "level": "core",
    "title": "reduce 求和 · 变式 12",
    "prompt": "输出什么？",
    "code": "console.log([1,2,3].reduce((a,b)=>a+b,0));",
    "options": [
      "6",
      "NaN",
      "\"123\"",
      "3"
    ],
    "answer": 0,
    "output": "6",
    "why": "初始值 0 与元素依次相加，得到 6。",
    "point": "reduce 记得给初始值。"
  },
  {
    "id": "z146-js-practice-core-214",
    "level": "core",
    "title": "sort 的默认行为 · 变式 12",
    "prompt": "输出什么？",
    "code": "console.log([1,10,2].sort());",
    "options": [
      "[1,2,10]",
      "抛错",
      "[1,10,2]",
      "[10,2,1]"
    ],
    "answer": 2,
    "output": "[1,10,2]",
    "why": "默认 sort 按字符串 Unicode 比较，\"10\" 排在 \"2\" 前。",
    "point": "数字排序要传 (a,b)=>a-b。"
  },
  {
    "id": "z146-js-practice-core-215",
    "level": "core",
    "title": "可选链 · 变式 12",
    "prompt": "输出什么？",
    "code": "const user=null;\nconsole.log(user?.name ?? \"guest\");",
    "options": [
      "null",
      "抛错",
      "\"guest\"",
      "undefined"
    ],
    "answer": 2,
    "output": "\"guest\"",
    "why": "user?.name 得到 undefined，?? 回退到 \"guest\"。",
    "point": "?. 只短路属性访问，?? 处理 null/undefined。"
  },
  {
    "id": "z146-js-practice-core-216",
    "level": "core",
    "title": "对象键的数字 · 变式 12",
    "prompt": "输出什么？",
    "code": "const o={1:\"a\"};\nconsole.log(o[1],o[\"1\"]);",
    "options": [
      "抛错",
      "a a",
      "undefined a",
      "a undefined"
    ],
    "answer": 1,
    "output": "a a",
    "why": "对象键会被转成字符串，1 和 \"1\" 是同一个键。",
    "point": "对象键本质是字符串或 Symbol。"
  },
  {
    "id": "z146-js-practice-core-217",
    "level": "core",
    "title": "闭包共享的是哪个变量 · 变式 13",
    "prompt": "两次调用 next 后，count 是多少？",
    "code": "let count = 0;\nfunction makeCounter() {\n  return () => ++count;\n}\nconst next = makeCounter();\nnext();\nnext();\nconsole.log(count);",
    "options": [
      "2",
      "3",
      "0",
      "1"
    ],
    "answer": 0,
    "output": "2",
    "why": "返回的箭头函数保留了对外层 count 的引用，两次 ++count 都作用在同一个变量上，所以是 2。",
    "point": "闭包保留的是变量引用，不是创建时的值副本。"
  },
  {
    "id": "z146-js-practice-core-218",
    "level": "core",
    "title": "call 临时换掉 this · 变式 13",
    "prompt": "最后输出什么？",
    "code": "const player = {\n  score: 30,\n  read() { return this.score; }\n};\nconst read = player.read;\nconsole.log(read.call({ score: 99 }));",
    "options": [
      "undefined",
      "抛错",
      "30",
      "99"
    ],
    "answer": 3,
    "output": "99",
    "why": "read 被单独取出后，调用时 this 由 call 的第一个参数决定。这里传入 { score: 99 }，所以返回 99。",
    "point": "普通函数的 this 看“怎么调用”；call/apply 可以显式指定。"
  },
  {
    "id": "z146-js-practice-core-219",
    "level": "core",
    "title": "展开运算符复制了几层 · 变式 13",
    "prompt": "改副本里的 city 后，原对象 a 的 city 是什么？",
    "code": "const a = { profile: { city: \"London\" } };\nconst b = { ...a };\nb.profile.city = \"Paris\";\nconsole.log(a.profile.city);",
    "options": [
      "undefined",
      "抛错",
      "London",
      "Paris"
    ],
    "answer": 3,
    "output": "Paris",
    "why": "展开只复制第一层属性。a 和 b 的 profile 指向同一个嵌套对象，改 b.profile.city 就是改 a.profile.city。",
    "point": "展开 / Object.assign 都是浅拷贝；嵌套结构要 structuredClone 或手动深拷贝。"
  },
  {
    "id": "z146-js-practice-core-220",
    "level": "core",
    "title": "解构默认值什么时候生效 · 变式 13",
    "prompt": "这一行输出什么？",
    "code": "const { a = 1, b = 2 } = { a: 5 };\nconsole.log(a + b);",
    "options": [
      "7",
      "NaN",
      "3",
      "6"
    ],
    "answer": 0,
    "output": "7",
    "why": "a 取到 5；b 在右侧对象里不存在，解构得到 undefined，于是使用默认值 2。5 + 2 = 7。",
    "point": "解构默认值只在属性为 undefined 时生效，null 不会触发默认值。"
  },
  {
    "id": "z146-js-practice-core-221",
    "level": "core",
    "title": "map 的第二个参数 · 变式 13",
    "prompt": "map 回调里的 i 是索引，这行输出什么？",
    "code": "console.log([10, 20, 30].map((n, i) => n + i));",
    "options": [
      "[11, 22, 33]",
      "[30, 60, 90]",
      "[10, 20, 30]",
      "[10, 21, 32]"
    ],
    "answer": 3,
    "output": "[10, 21, 32]",
    "why": "map 依次传入元素和索引：(10 + 0)=10、(20 + 1)=21、(30 + 2)=32，返回新数组，原数组不变。",
    "point": "map 的第二个参数是索引；它会用返回值组成新数组。"
  },
  {
    "id": "z146-js-practice-core-222",
    "level": "core",
    "title": "reduce 的初始值 · 变式 13",
    "prompt": "最后的数字是多少？",
    "code": "console.log([1, 2, 3].reduce((sum, n) => sum + n, 10));",
    "options": [
      "16",
      "19",
      "6",
      "10"
    ],
    "answer": 0,
    "output": "16",
    "why": "第二个参数 10 是初始累加值。依次加 1、2、3：10 + 1 + 2 + 3 = 16。",
    "point": "reduce 的第二个参数是初始值；不传时首元素会成为初始值。"
  },
  {
    "id": "z146-js-practice-core-223",
    "level": "core",
    "title": "sort 默认按什么排序 · 变式 13",
    "prompt": "不传比较函数，这个数组会变成什么？",
    "code": "console.log([10, 2, 1].sort());",
    "options": [
      "[10, 2, 1]",
      "抛错",
      "[1, 2, 10]",
      "[1, 10, 2]"
    ],
    "answer": 3,
    "output": "[1, 10, 2]",
    "why": "sort 不传比较函数时会把元素转成字符串，再按 UTF-16 字典序比较。\"1\" 在 \"10\" 前，\"10\" 又在 \"2\" 前。",
    "point": "数字排序要传 (a, b) => a - b；sort 还会原地修改数组。"
  },
  {
    "id": "z146-js-practice-core-224",
    "level": "core",
    "title": "Object.keys 会拿原型吗 · 变式 13",
    "prompt": "Object.keys(c) 返回什么？",
    "code": "function Counter() {\n  this.n = 1;\n}\nCounter.prototype.step = function () {};\nconst c = new Counter();\nconsole.log(Object.keys(c));",
    "options": [
      "[\"step\"]",
      "[]",
      "[\"n\"]",
      "[\"n\", \"step\"]"
    ],
    "answer": 2,
    "output": "[\"n\"]",
    "why": "Object.keys 只返回对象自身可枚举的字符串键。n 是实例自身属性，step 在原型上，不在结果里。",
    "point": "Object.keys 看自身可枚举；for...in 会沿原型链枚举。"
  },
  {
    "id": "z146-js-practice-core-225",
    "level": "core",
    "title": "闭包计数器 · 变式 13",
    "prompt": "输出什么？",
    "code": "function make(){let n=0;return function(){n++;return n;};}\nconst f=make();\nf();\nconsole.log(f());",
    "options": [
      "0",
      "2",
      "1",
      "undefined"
    ],
    "answer": 1,
    "output": "2",
    "why": "闭包保存同一个 n，第一次调用后 n=1，第二次返回 2。",
    "point": "闭包捕获变量而不是值的副本。"
  },
  {
    "id": "z146-js-practice-core-226",
    "level": "core",
    "title": "箭头函数的 this · 变式 13",
    "prompt": "输出什么？",
    "code": "const obj={x:1,get:()=>this.x};\nconsole.log(obj.get());",
    "options": [
      "obj",
      "undefined",
      "1",
      "抛错"
    ],
    "answer": 1,
    "output": "undefined",
    "why": "箭头函数没有自己的 this，定义时的 this 是外层（全局/undefined）。",
    "point": "需要动态 this 时不要用箭头函数。"
  },
  {
    "id": "z146-js-practice-core-227",
    "level": "core",
    "title": "解构默认值 · 变式 13",
    "prompt": "输出什么？",
    "code": "const {a=1,b=2}={a:null};\nconsole.log(a,b);",
    "options": [
      "undefined 2",
      "null 2",
      "1 2",
      "抛错"
    ],
    "answer": 1,
    "output": "null 2",
    "why": "默认值只在值严格为 undefined 时生效，null 不会触发默认值。",
    "point": "解构默认值不处理 null。"
  },
  {
    "id": "z146-js-practice-core-228",
    "level": "core",
    "title": "展开复制 · 变式 13",
    "prompt": "下面哪个说法正确？",
    "code": "const a=[1,2];\nconst b=[...a];\nb.push(3);",
    "options": [
      "b 与 a 是同一引用",
      "a 仍是 [1,2]",
      "a 也变成 [1,2,3]",
      "抛出异常"
    ],
    "answer": 1,
    "output": "a 仍是 [1,2]",
    "why": "展开创建新数组，push 只改 b。",
    "point": "展开是浅拷贝。"
  },
  {
    "id": "z146-js-practice-core-229",
    "level": "core",
    "title": "浅拷贝嵌套 · 变式 13",
    "prompt": "输出什么？",
    "code": "const a={inner:{x:1}};\nconst b={...a};\nb.inner.x=2;\nconsole.log(a.inner.x);",
    "options": [
      "undefined",
      "2",
      "1",
      "抛错"
    ],
    "answer": 1,
    "output": "2",
    "why": "b.inner 与 a.inner 指向同一个对象，改嵌套属性会互相影响。",
    "point": "展开只复制第一层。"
  },
  {
    "id": "z146-js-practice-core-230",
    "level": "core",
    "title": "forEach 返回值 · 变式 13",
    "prompt": "输出什么？",
    "code": "const r=[1,2].forEach(x=>x*2);\nconsole.log(r);",
    "options": [
      "[1,2]",
      "undefined",
      "[2,4]",
      "null"
    ],
    "answer": 1,
    "output": "undefined",
    "why": "forEach 不返回新数组，回调返回值被丢弃。",
    "point": "要新数组用 map。"
  },
  {
    "id": "z146-js-practice-core-231",
    "level": "core",
    "title": "reduce 求和 · 变式 13",
    "prompt": "输出什么？",
    "code": "console.log([1,2,3].reduce((a,b)=>a+b,0));",
    "options": [
      "3",
      "\"123\"",
      "6",
      "NaN"
    ],
    "answer": 2,
    "output": "6",
    "why": "初始值 0 与元素依次相加，得到 6。",
    "point": "reduce 记得给初始值。"
  },
  {
    "id": "z146-js-practice-core-232",
    "level": "core",
    "title": "sort 的默认行为 · 变式 13",
    "prompt": "输出什么？",
    "code": "console.log([1,10,2].sort());",
    "options": [
      "[10,2,1]",
      "[1,10,2]",
      "[1,2,10]",
      "抛错"
    ],
    "answer": 1,
    "output": "[1,10,2]",
    "why": "默认 sort 按字符串 Unicode 比较，\"10\" 排在 \"2\" 前。",
    "point": "数字排序要传 (a,b)=>a-b。"
  },
  {
    "id": "z146-js-practice-core-233",
    "level": "core",
    "title": "可选链 · 变式 13",
    "prompt": "输出什么？",
    "code": "const user=null;\nconsole.log(user?.name ?? \"guest\");",
    "options": [
      "undefined",
      "\"guest\"",
      "null",
      "抛错"
    ],
    "answer": 1,
    "output": "\"guest\"",
    "why": "user?.name 得到 undefined，?? 回退到 \"guest\"。",
    "point": "?. 只短路属性访问，?? 处理 null/undefined。"
  },
  {
    "id": "z146-js-practice-core-234",
    "level": "core",
    "title": "对象键的数字 · 变式 13",
    "prompt": "输出什么？",
    "code": "const o={1:\"a\"};\nconsole.log(o[1],o[\"1\"]);",
    "options": [
      "抛错",
      "a undefined",
      "undefined a",
      "a a"
    ],
    "answer": 3,
    "output": "a a",
    "why": "对象键会被转成字符串，1 和 \"1\" 是同一个键。",
    "point": "对象键本质是字符串或 Symbol。"
  },
  {
    "id": "z146-js-practice-core-235",
    "level": "core",
    "title": "闭包共享的是哪个变量 · 变式 14",
    "prompt": "两次调用 next 后，count 是多少？",
    "code": "let count = 0;\nfunction makeCounter() {\n  return () => ++count;\n}\nconst next = makeCounter();\nnext();\nnext();\nconsole.log(count);",
    "options": [
      "3",
      "2",
      "0",
      "1"
    ],
    "answer": 1,
    "output": "2",
    "why": "返回的箭头函数保留了对外层 count 的引用，两次 ++count 都作用在同一个变量上，所以是 2。",
    "point": "闭包保留的是变量引用，不是创建时的值副本。"
  },
  {
    "id": "z146-js-practice-core-236",
    "level": "core",
    "title": "call 临时换掉 this · 变式 14",
    "prompt": "最后输出什么？",
    "code": "const player = {\n  score: 30,\n  read() { return this.score; }\n};\nconst read = player.read;\nconsole.log(read.call({ score: 99 }));",
    "options": [
      "抛错",
      "undefined",
      "30",
      "99"
    ],
    "answer": 3,
    "output": "99",
    "why": "read 被单独取出后，调用时 this 由 call 的第一个参数决定。这里传入 { score: 99 }，所以返回 99。",
    "point": "普通函数的 this 看“怎么调用”；call/apply 可以显式指定。"
  },
  {
    "id": "z146-js-practice-core-237",
    "level": "core",
    "title": "展开运算符复制了几层 · 变式 14",
    "prompt": "改副本里的 city 后，原对象 a 的 city 是什么？",
    "code": "const a = { profile: { city: \"London\" } };\nconst b = { ...a };\nb.profile.city = \"Paris\";\nconsole.log(a.profile.city);",
    "options": [
      "抛错",
      "undefined",
      "London",
      "Paris"
    ],
    "answer": 3,
    "output": "Paris",
    "why": "展开只复制第一层属性。a 和 b 的 profile 指向同一个嵌套对象，改 b.profile.city 就是改 a.profile.city。",
    "point": "展开 / Object.assign 都是浅拷贝；嵌套结构要 structuredClone 或手动深拷贝。"
  },
  {
    "id": "z146-js-practice-core-238",
    "level": "core",
    "title": "解构默认值什么时候生效 · 变式 14",
    "prompt": "这一行输出什么？",
    "code": "const { a = 1, b = 2 } = { a: 5 };\nconsole.log(a + b);",
    "options": [
      "NaN",
      "7",
      "3",
      "6"
    ],
    "answer": 1,
    "output": "7",
    "why": "a 取到 5；b 在右侧对象里不存在，解构得到 undefined，于是使用默认值 2。5 + 2 = 7。",
    "point": "解构默认值只在属性为 undefined 时生效，null 不会触发默认值。"
  },
  {
    "id": "z146-js-practice-core-239",
    "level": "core",
    "title": "map 的第二个参数 · 变式 14",
    "prompt": "map 回调里的 i 是索引，这行输出什么？",
    "code": "console.log([10, 20, 30].map((n, i) => n + i));",
    "options": [
      "[30, 60, 90]",
      "[11, 22, 33]",
      "[10, 20, 30]",
      "[10, 21, 32]"
    ],
    "answer": 3,
    "output": "[10, 21, 32]",
    "why": "map 依次传入元素和索引：(10 + 0)=10、(20 + 1)=21、(30 + 2)=32，返回新数组，原数组不变。",
    "point": "map 的第二个参数是索引；它会用返回值组成新数组。"
  },
  {
    "id": "z146-js-practice-core-240",
    "level": "core",
    "title": "reduce 的初始值 · 变式 14",
    "prompt": "最后的数字是多少？",
    "code": "console.log([1, 2, 3].reduce((sum, n) => sum + n, 10));",
    "options": [
      "19",
      "16",
      "6",
      "10"
    ],
    "answer": 1,
    "output": "16",
    "why": "第二个参数 10 是初始累加值。依次加 1、2、3：10 + 1 + 2 + 3 = 16。",
    "point": "reduce 的第二个参数是初始值；不传时首元素会成为初始值。"
  },
  {
    "id": "z146-js-practice-core-241",
    "level": "core",
    "title": "sort 默认按什么排序 · 变式 14",
    "prompt": "不传比较函数，这个数组会变成什么？",
    "code": "console.log([10, 2, 1].sort());",
    "options": [
      "抛错",
      "[10, 2, 1]",
      "[1, 2, 10]",
      "[1, 10, 2]"
    ],
    "answer": 3,
    "output": "[1, 10, 2]",
    "why": "sort 不传比较函数时会把元素转成字符串，再按 UTF-16 字典序比较。\"1\" 在 \"10\" 前，\"10\" 又在 \"2\" 前。",
    "point": "数字排序要传 (a, b) => a - b；sort 还会原地修改数组。"
  },
  {
    "id": "z146-js-practice-core-242",
    "level": "core",
    "title": "Object.keys 会拿原型吗 · 变式 14",
    "prompt": "Object.keys(c) 返回什么？",
    "code": "function Counter() {\n  this.n = 1;\n}\nCounter.prototype.step = function () {};\nconst c = new Counter();\nconsole.log(Object.keys(c));",
    "options": [
      "[]",
      "[\"step\"]",
      "[\"n\"]",
      "[\"n\", \"step\"]"
    ],
    "answer": 2,
    "output": "[\"n\"]",
    "why": "Object.keys 只返回对象自身可枚举的字符串键。n 是实例自身属性，step 在原型上，不在结果里。",
    "point": "Object.keys 看自身可枚举；for...in 会沿原型链枚举。"
  },
  {
    "id": "z146-js-practice-core-243",
    "level": "core",
    "title": "闭包计数器 · 变式 14",
    "prompt": "输出什么？",
    "code": "function make(){let n=0;return function(){n++;return n;};}\nconst f=make();\nf();\nconsole.log(f());",
    "options": [
      "2",
      "0",
      "undefined",
      "1"
    ],
    "answer": 0,
    "output": "2",
    "why": "闭包保存同一个 n，第一次调用后 n=1，第二次返回 2。",
    "point": "闭包捕获变量而不是值的副本。"
  },
  {
    "id": "z146-js-practice-core-244",
    "level": "core",
    "title": "箭头函数的 this · 变式 14",
    "prompt": "输出什么？",
    "code": "const obj={x:1,get:()=>this.x};\nconsole.log(obj.get());",
    "options": [
      "undefined",
      "obj",
      "抛错",
      "1"
    ],
    "answer": 0,
    "output": "undefined",
    "why": "箭头函数没有自己的 this，定义时的 this 是外层（全局/undefined）。",
    "point": "需要动态 this 时不要用箭头函数。"
  },
  {
    "id": "z146-js-practice-core-245",
    "level": "core",
    "title": "解构默认值 · 变式 14",
    "prompt": "输出什么？",
    "code": "const {a=1,b=2}={a:null};\nconsole.log(a,b);",
    "options": [
      "null 2",
      "undefined 2",
      "抛错",
      "1 2"
    ],
    "answer": 0,
    "output": "null 2",
    "why": "默认值只在值严格为 undefined 时生效，null 不会触发默认值。",
    "point": "解构默认值不处理 null。"
  },
  {
    "id": "z146-js-practice-core-246",
    "level": "core",
    "title": "展开复制 · 变式 14",
    "prompt": "下面哪个说法正确？",
    "code": "const a=[1,2];\nconst b=[...a];\nb.push(3);",
    "options": [
      "a 仍是 [1,2]",
      "b 与 a 是同一引用",
      "抛出异常",
      "a 也变成 [1,2,3]"
    ],
    "answer": 0,
    "output": "a 仍是 [1,2]",
    "why": "展开创建新数组，push 只改 b。",
    "point": "展开是浅拷贝。"
  },
  {
    "id": "z146-js-practice-core-247",
    "level": "core",
    "title": "浅拷贝嵌套 · 变式 14",
    "prompt": "输出什么？",
    "code": "const a={inner:{x:1}};\nconst b={...a};\nb.inner.x=2;\nconsole.log(a.inner.x);",
    "options": [
      "2",
      "undefined",
      "抛错",
      "1"
    ],
    "answer": 0,
    "output": "2",
    "why": "b.inner 与 a.inner 指向同一个对象，改嵌套属性会互相影响。",
    "point": "展开只复制第一层。"
  },
  {
    "id": "z146-js-practice-core-248",
    "level": "core",
    "title": "forEach 返回值 · 变式 14",
    "prompt": "输出什么？",
    "code": "const r=[1,2].forEach(x=>x*2);\nconsole.log(r);",
    "options": [
      "undefined",
      "[1,2]",
      "null",
      "[2,4]"
    ],
    "answer": 0,
    "output": "undefined",
    "why": "forEach 不返回新数组，回调返回值被丢弃。",
    "point": "要新数组用 map。"
  },
  {
    "id": "z146-js-practice-core-249",
    "level": "core",
    "title": "reduce 求和 · 变式 14",
    "prompt": "输出什么？",
    "code": "console.log([1,2,3].reduce((a,b)=>a+b,0));",
    "options": [
      "\"123\"",
      "3",
      "NaN",
      "6"
    ],
    "answer": 3,
    "output": "6",
    "why": "初始值 0 与元素依次相加，得到 6。",
    "point": "reduce 记得给初始值。"
  },
  {
    "id": "z146-js-practice-core-250",
    "level": "core",
    "title": "sort 的默认行为 · 变式 14",
    "prompt": "输出什么？",
    "code": "console.log([1,10,2].sort());",
    "options": [
      "[1,10,2]",
      "[10,2,1]",
      "抛错",
      "[1,2,10]"
    ],
    "answer": 0,
    "output": "[1,10,2]",
    "why": "默认 sort 按字符串 Unicode 比较，\"10\" 排在 \"2\" 前。",
    "point": "数字排序要传 (a,b)=>a-b。"
  },
  {
    "id": "z146-js-practice-core-251",
    "level": "core",
    "title": "可选链 · 变式 14",
    "prompt": "输出什么？",
    "code": "const user=null;\nconsole.log(user?.name ?? \"guest\");",
    "options": [
      "\"guest\"",
      "undefined",
      "抛错",
      "null"
    ],
    "answer": 0,
    "output": "\"guest\"",
    "why": "user?.name 得到 undefined，?? 回退到 \"guest\"。",
    "point": "?. 只短路属性访问，?? 处理 null/undefined。"
  },
  {
    "id": "z146-js-practice-core-252",
    "level": "core",
    "title": "对象键的数字 · 变式 14",
    "prompt": "输出什么？",
    "code": "const o={1:\"a\"};\nconsole.log(o[1],o[\"1\"]);",
    "options": [
      "undefined a",
      "a a",
      "a undefined",
      "抛错"
    ],
    "answer": 1,
    "output": "a a",
    "why": "对象键会被转成字符串，1 和 \"1\" 是同一个键。",
    "point": "对象键本质是字符串或 Symbol。"
  },
  {
    "id": "z146-js-practice-core-253",
    "level": "core",
    "title": "闭包共享的是哪个变量 · 变式 15",
    "prompt": "两次调用 next 后，count 是多少？",
    "code": "let count = 0;\nfunction makeCounter() {\n  return () => ++count;\n}\nconst next = makeCounter();\nnext();\nnext();\nconsole.log(count);",
    "options": [
      "0",
      "2",
      "1",
      "3"
    ],
    "answer": 1,
    "output": "2",
    "why": "返回的箭头函数保留了对外层 count 的引用，两次 ++count 都作用在同一个变量上，所以是 2。",
    "point": "闭包保留的是变量引用，不是创建时的值副本。"
  },
  {
    "id": "z146-js-practice-core-254",
    "level": "core",
    "title": "call 临时换掉 this · 变式 15",
    "prompt": "最后输出什么？",
    "code": "const player = {\n  score: 30,\n  read() { return this.score; }\n};\nconst read = player.read;\nconsole.log(read.call({ score: 99 }));",
    "options": [
      "30",
      "undefined",
      "99",
      "抛错"
    ],
    "answer": 2,
    "output": "99",
    "why": "read 被单独取出后，调用时 this 由 call 的第一个参数决定。这里传入 { score: 99 }，所以返回 99。",
    "point": "普通函数的 this 看“怎么调用”；call/apply 可以显式指定。"
  },
  {
    "id": "z146-js-practice-core-255",
    "level": "core",
    "title": "展开运算符复制了几层 · 变式 15",
    "prompt": "改副本里的 city 后，原对象 a 的 city 是什么？",
    "code": "const a = { profile: { city: \"London\" } };\nconst b = { ...a };\nb.profile.city = \"Paris\";\nconsole.log(a.profile.city);",
    "options": [
      "London",
      "undefined",
      "Paris",
      "抛错"
    ],
    "answer": 2,
    "output": "Paris",
    "why": "展开只复制第一层属性。a 和 b 的 profile 指向同一个嵌套对象，改 b.profile.city 就是改 a.profile.city。",
    "point": "展开 / Object.assign 都是浅拷贝；嵌套结构要 structuredClone 或手动深拷贝。"
  },
  {
    "id": "z146-js-practice-core-256",
    "level": "core",
    "title": "解构默认值什么时候生效 · 变式 15",
    "prompt": "这一行输出什么？",
    "code": "const { a = 1, b = 2 } = { a: 5 };\nconsole.log(a + b);",
    "options": [
      "3",
      "7",
      "6",
      "NaN"
    ],
    "answer": 1,
    "output": "7",
    "why": "a 取到 5；b 在右侧对象里不存在，解构得到 undefined，于是使用默认值 2。5 + 2 = 7。",
    "point": "解构默认值只在属性为 undefined 时生效，null 不会触发默认值。"
  },
  {
    "id": "z146-js-practice-core-257",
    "level": "core",
    "title": "map 的第二个参数 · 变式 15",
    "prompt": "map 回调里的 i 是索引，这行输出什么？",
    "code": "console.log([10, 20, 30].map((n, i) => n + i));",
    "options": [
      "[10, 20, 30]",
      "[11, 22, 33]",
      "[10, 21, 32]",
      "[30, 60, 90]"
    ],
    "answer": 2,
    "output": "[10, 21, 32]",
    "why": "map 依次传入元素和索引：(10 + 0)=10、(20 + 1)=21、(30 + 2)=32，返回新数组，原数组不变。",
    "point": "map 的第二个参数是索引；它会用返回值组成新数组。"
  },
  {
    "id": "z146-js-practice-core-258",
    "level": "core",
    "title": "reduce 的初始值 · 变式 15",
    "prompt": "最后的数字是多少？",
    "code": "console.log([1, 2, 3].reduce((sum, n) => sum + n, 10));",
    "options": [
      "6",
      "16",
      "10",
      "19"
    ],
    "answer": 1,
    "output": "16",
    "why": "第二个参数 10 是初始累加值。依次加 1、2、3：10 + 1 + 2 + 3 = 16。",
    "point": "reduce 的第二个参数是初始值；不传时首元素会成为初始值。"
  },
  {
    "id": "z146-js-practice-core-259",
    "level": "core",
    "title": "sort 默认按什么排序 · 变式 15",
    "prompt": "不传比较函数，这个数组会变成什么？",
    "code": "console.log([10, 2, 1].sort());",
    "options": [
      "[1, 2, 10]",
      "[10, 2, 1]",
      "[1, 10, 2]",
      "抛错"
    ],
    "answer": 2,
    "output": "[1, 10, 2]",
    "why": "sort 不传比较函数时会把元素转成字符串，再按 UTF-16 字典序比较。\"1\" 在 \"10\" 前，\"10\" 又在 \"2\" 前。",
    "point": "数字排序要传 (a, b) => a - b；sort 还会原地修改数组。"
  },
  {
    "id": "z146-js-practice-core-260",
    "level": "core",
    "title": "Object.keys 会拿原型吗 · 变式 15",
    "prompt": "Object.keys(c) 返回什么？",
    "code": "function Counter() {\n  this.n = 1;\n}\nCounter.prototype.step = function () {};\nconst c = new Counter();\nconsole.log(Object.keys(c));",
    "options": [
      "[\"n\"]",
      "[\"step\"]",
      "[\"n\", \"step\"]",
      "[]"
    ],
    "answer": 0,
    "output": "[\"n\"]",
    "why": "Object.keys 只返回对象自身可枚举的字符串键。n 是实例自身属性，step 在原型上，不在结果里。",
    "point": "Object.keys 看自身可枚举；for...in 会沿原型链枚举。"
  },
  {
    "id": "z146-js-practice-core-261",
    "level": "core",
    "title": "闭包计数器 · 变式 15",
    "prompt": "输出什么？",
    "code": "function make(){let n=0;return function(){n++;return n;};}\nconst f=make();\nf();\nconsole.log(f());",
    "options": [
      "undefined",
      "2",
      "1",
      "0"
    ],
    "answer": 1,
    "output": "2",
    "why": "闭包保存同一个 n，第一次调用后 n=1，第二次返回 2。",
    "point": "闭包捕获变量而不是值的副本。"
  },
  {
    "id": "z146-js-practice-core-262",
    "level": "core",
    "title": "箭头函数的 this · 变式 15",
    "prompt": "输出什么？",
    "code": "const obj={x:1,get:()=>this.x};\nconsole.log(obj.get());",
    "options": [
      "抛错",
      "undefined",
      "1",
      "obj"
    ],
    "answer": 1,
    "output": "undefined",
    "why": "箭头函数没有自己的 this，定义时的 this 是外层（全局/undefined）。",
    "point": "需要动态 this 时不要用箭头函数。"
  },
  {
    "id": "z146-js-practice-core-263",
    "level": "core",
    "title": "解构默认值 · 变式 15",
    "prompt": "输出什么？",
    "code": "const {a=1,b=2}={a:null};\nconsole.log(a,b);",
    "options": [
      "抛错",
      "null 2",
      "1 2",
      "undefined 2"
    ],
    "answer": 1,
    "output": "null 2",
    "why": "默认值只在值严格为 undefined 时生效，null 不会触发默认值。",
    "point": "解构默认值不处理 null。"
  },
  {
    "id": "z146-js-practice-core-264",
    "level": "core",
    "title": "展开复制 · 变式 15",
    "prompt": "下面哪个说法正确？",
    "code": "const a=[1,2];\nconst b=[...a];\nb.push(3);",
    "options": [
      "抛出异常",
      "a 仍是 [1,2]",
      "a 也变成 [1,2,3]",
      "b 与 a 是同一引用"
    ],
    "answer": 1,
    "output": "a 仍是 [1,2]",
    "why": "展开创建新数组，push 只改 b。",
    "point": "展开是浅拷贝。"
  },
  {
    "id": "z146-js-practice-core-265",
    "level": "core",
    "title": "浅拷贝嵌套 · 变式 15",
    "prompt": "输出什么？",
    "code": "const a={inner:{x:1}};\nconst b={...a};\nb.inner.x=2;\nconsole.log(a.inner.x);",
    "options": [
      "抛错",
      "2",
      "1",
      "undefined"
    ],
    "answer": 1,
    "output": "2",
    "why": "b.inner 与 a.inner 指向同一个对象，改嵌套属性会互相影响。",
    "point": "展开只复制第一层。"
  },
  {
    "id": "z146-js-practice-core-266",
    "level": "core",
    "title": "forEach 返回值 · 变式 15",
    "prompt": "输出什么？",
    "code": "const r=[1,2].forEach(x=>x*2);\nconsole.log(r);",
    "options": [
      "null",
      "undefined",
      "[2,4]",
      "[1,2]"
    ],
    "answer": 1,
    "output": "undefined",
    "why": "forEach 不返回新数组，回调返回值被丢弃。",
    "point": "要新数组用 map。"
  },
  {
    "id": "z146-js-practice-core-267",
    "level": "core",
    "title": "reduce 求和 · 变式 15",
    "prompt": "输出什么？",
    "code": "console.log([1,2,3].reduce((a,b)=>a+b,0));",
    "options": [
      "NaN",
      "\"123\"",
      "6",
      "3"
    ],
    "answer": 2,
    "output": "6",
    "why": "初始值 0 与元素依次相加，得到 6。",
    "point": "reduce 记得给初始值。"
  },
  {
    "id": "z146-js-practice-core-268",
    "level": "core",
    "title": "sort 的默认行为 · 变式 15",
    "prompt": "输出什么？",
    "code": "console.log([1,10,2].sort());",
    "options": [
      "抛错",
      "[1,10,2]",
      "[1,2,10]",
      "[10,2,1]"
    ],
    "answer": 1,
    "output": "[1,10,2]",
    "why": "默认 sort 按字符串 Unicode 比较，\"10\" 排在 \"2\" 前。",
    "point": "数字排序要传 (a,b)=>a-b。"
  },
  {
    "id": "z146-js-practice-core-269",
    "level": "core",
    "title": "可选链 · 变式 15",
    "prompt": "输出什么？",
    "code": "const user=null;\nconsole.log(user?.name ?? \"guest\");",
    "options": [
      "抛错",
      "\"guest\"",
      "null",
      "undefined"
    ],
    "answer": 1,
    "output": "\"guest\"",
    "why": "user?.name 得到 undefined，?? 回退到 \"guest\"。",
    "point": "?. 只短路属性访问，?? 处理 null/undefined。"
  },
  {
    "id": "z146-js-practice-core-270",
    "level": "core",
    "title": "对象键的数字 · 变式 15",
    "prompt": "输出什么？",
    "code": "const o={1:\"a\"};\nconsole.log(o[1],o[\"1\"]);",
    "options": [
      "undefined a",
      "a undefined",
      "a a",
      "抛错"
    ],
    "answer": 2,
    "output": "a a",
    "why": "对象键会被转成字符串，1 和 \"1\" 是同一个键。",
    "point": "对象键本质是字符串或 Symbol。"
  },
  {
    "id": "z146-js-practice-core-271",
    "level": "core",
    "title": "闭包共享的是哪个变量 · 变式 16",
    "prompt": "两次调用 next 后，count 是多少？",
    "code": "let count = 0;\nfunction makeCounter() {\n  return () => ++count;\n}\nconst next = makeCounter();\nnext();\nnext();\nconsole.log(count);",
    "options": [
      "2",
      "1",
      "3",
      "0"
    ],
    "answer": 0,
    "output": "2",
    "why": "返回的箭头函数保留了对外层 count 的引用，两次 ++count 都作用在同一个变量上，所以是 2。",
    "point": "闭包保留的是变量引用，不是创建时的值副本。"
  },
  {
    "id": "z146-js-practice-core-272",
    "level": "core",
    "title": "call 临时换掉 this · 变式 16",
    "prompt": "最后输出什么？",
    "code": "const player = {\n  score: 30,\n  read() { return this.score; }\n};\nconst read = player.read;\nconsole.log(read.call({ score: 99 }));",
    "options": [
      "undefined",
      "99",
      "抛错",
      "30"
    ],
    "answer": 1,
    "output": "99",
    "why": "read 被单独取出后，调用时 this 由 call 的第一个参数决定。这里传入 { score: 99 }，所以返回 99。",
    "point": "普通函数的 this 看“怎么调用”；call/apply 可以显式指定。"
  },
  {
    "id": "z146-js-practice-core-273",
    "level": "core",
    "title": "展开运算符复制了几层 · 变式 16",
    "prompt": "改副本里的 city 后，原对象 a 的 city 是什么？",
    "code": "const a = { profile: { city: \"London\" } };\nconst b = { ...a };\nb.profile.city = \"Paris\";\nconsole.log(a.profile.city);",
    "options": [
      "undefined",
      "Paris",
      "抛错",
      "London"
    ],
    "answer": 1,
    "output": "Paris",
    "why": "展开只复制第一层属性。a 和 b 的 profile 指向同一个嵌套对象，改 b.profile.city 就是改 a.profile.city。",
    "point": "展开 / Object.assign 都是浅拷贝；嵌套结构要 structuredClone 或手动深拷贝。"
  },
  {
    "id": "z146-js-practice-core-274",
    "level": "core",
    "title": "解构默认值什么时候生效 · 变式 16",
    "prompt": "这一行输出什么？",
    "code": "const { a = 1, b = 2 } = { a: 5 };\nconsole.log(a + b);",
    "options": [
      "7",
      "6",
      "NaN",
      "3"
    ],
    "answer": 0,
    "output": "7",
    "why": "a 取到 5；b 在右侧对象里不存在，解构得到 undefined，于是使用默认值 2。5 + 2 = 7。",
    "point": "解构默认值只在属性为 undefined 时生效，null 不会触发默认值。"
  },
  {
    "id": "z146-js-practice-core-275",
    "level": "core",
    "title": "map 的第二个参数 · 变式 16",
    "prompt": "map 回调里的 i 是索引，这行输出什么？",
    "code": "console.log([10, 20, 30].map((n, i) => n + i));",
    "options": [
      "[11, 22, 33]",
      "[10, 21, 32]",
      "[30, 60, 90]",
      "[10, 20, 30]"
    ],
    "answer": 1,
    "output": "[10, 21, 32]",
    "why": "map 依次传入元素和索引：(10 + 0)=10、(20 + 1)=21、(30 + 2)=32，返回新数组，原数组不变。",
    "point": "map 的第二个参数是索引；它会用返回值组成新数组。"
  },
  {
    "id": "z146-js-practice-core-276",
    "level": "core",
    "title": "reduce 的初始值 · 变式 16",
    "prompt": "最后的数字是多少？",
    "code": "console.log([1, 2, 3].reduce((sum, n) => sum + n, 10));",
    "options": [
      "16",
      "10",
      "19",
      "6"
    ],
    "answer": 0,
    "output": "16",
    "why": "第二个参数 10 是初始累加值。依次加 1、2、3：10 + 1 + 2 + 3 = 16。",
    "point": "reduce 的第二个参数是初始值；不传时首元素会成为初始值。"
  },
  {
    "id": "z146-js-practice-core-277",
    "level": "core",
    "title": "sort 默认按什么排序 · 变式 16",
    "prompt": "不传比较函数，这个数组会变成什么？",
    "code": "console.log([10, 2, 1].sort());",
    "options": [
      "[10, 2, 1]",
      "[1, 10, 2]",
      "抛错",
      "[1, 2, 10]"
    ],
    "answer": 1,
    "output": "[1, 10, 2]",
    "why": "sort 不传比较函数时会把元素转成字符串，再按 UTF-16 字典序比较。\"1\" 在 \"10\" 前，\"10\" 又在 \"2\" 前。",
    "point": "数字排序要传 (a, b) => a - b；sort 还会原地修改数组。"
  },
  {
    "id": "z146-js-practice-core-278",
    "level": "core",
    "title": "Object.keys 会拿原型吗 · 变式 16",
    "prompt": "Object.keys(c) 返回什么？",
    "code": "function Counter() {\n  this.n = 1;\n}\nCounter.prototype.step = function () {};\nconst c = new Counter();\nconsole.log(Object.keys(c));",
    "options": [
      "[\"step\"]",
      "[\"n\", \"step\"]",
      "[]",
      "[\"n\"]"
    ],
    "answer": 3,
    "output": "[\"n\"]",
    "why": "Object.keys 只返回对象自身可枚举的字符串键。n 是实例自身属性，step 在原型上，不在结果里。",
    "point": "Object.keys 看自身可枚举；for...in 会沿原型链枚举。"
  },
  {
    "id": "z146-js-practice-core-279",
    "level": "core",
    "title": "闭包计数器 · 变式 16",
    "prompt": "输出什么？",
    "code": "function make(){let n=0;return function(){n++;return n;};}\nconst f=make();\nf();\nconsole.log(f());",
    "options": [
      "undefined",
      "0",
      "2",
      "1"
    ],
    "answer": 2,
    "output": "2",
    "why": "闭包保存同一个 n，第一次调用后 n=1，第二次返回 2。",
    "point": "闭包捕获变量而不是值的副本。"
  },
  {
    "id": "z146-js-practice-core-280",
    "level": "core",
    "title": "箭头函数的 this · 变式 16",
    "prompt": "输出什么？",
    "code": "const obj={x:1,get:()=>this.x};\nconsole.log(obj.get());",
    "options": [
      "抛错",
      "obj",
      "undefined",
      "1"
    ],
    "answer": 2,
    "output": "undefined",
    "why": "箭头函数没有自己的 this，定义时的 this 是外层（全局/undefined）。",
    "point": "需要动态 this 时不要用箭头函数。"
  },
  {
    "id": "z146-js-practice-core-281",
    "level": "core",
    "title": "解构默认值 · 变式 16",
    "prompt": "输出什么？",
    "code": "const {a=1,b=2}={a:null};\nconsole.log(a,b);",
    "options": [
      "抛错",
      "undefined 2",
      "null 2",
      "1 2"
    ],
    "answer": 2,
    "output": "null 2",
    "why": "默认值只在值严格为 undefined 时生效，null 不会触发默认值。",
    "point": "解构默认值不处理 null。"
  },
  {
    "id": "z146-js-practice-core-282",
    "level": "core",
    "title": "展开复制 · 变式 16",
    "prompt": "下面哪个说法正确？",
    "code": "const a=[1,2];\nconst b=[...a];\nb.push(3);",
    "options": [
      "抛出异常",
      "b 与 a 是同一引用",
      "a 仍是 [1,2]",
      "a 也变成 [1,2,3]"
    ],
    "answer": 2,
    "output": "a 仍是 [1,2]",
    "why": "展开创建新数组，push 只改 b。",
    "point": "展开是浅拷贝。"
  },
  {
    "id": "z146-js-practice-core-283",
    "level": "core",
    "title": "浅拷贝嵌套 · 变式 16",
    "prompt": "输出什么？",
    "code": "const a={inner:{x:1}};\nconst b={...a};\nb.inner.x=2;\nconsole.log(a.inner.x);",
    "options": [
      "抛错",
      "undefined",
      "2",
      "1"
    ],
    "answer": 2,
    "output": "2",
    "why": "b.inner 与 a.inner 指向同一个对象，改嵌套属性会互相影响。",
    "point": "展开只复制第一层。"
  },
  {
    "id": "z146-js-practice-core-284",
    "level": "core",
    "title": "forEach 返回值 · 变式 16",
    "prompt": "输出什么？",
    "code": "const r=[1,2].forEach(x=>x*2);\nconsole.log(r);",
    "options": [
      "null",
      "[1,2]",
      "undefined",
      "[2,4]"
    ],
    "answer": 2,
    "output": "undefined",
    "why": "forEach 不返回新数组，回调返回值被丢弃。",
    "point": "要新数组用 map。"
  },
  {
    "id": "z146-js-practice-core-285",
    "level": "core",
    "title": "reduce 求和 · 变式 16",
    "prompt": "输出什么？",
    "code": "console.log([1,2,3].reduce((a,b)=>a+b,0));",
    "options": [
      "NaN",
      "3",
      "\"123\"",
      "6"
    ],
    "answer": 3,
    "output": "6",
    "why": "初始值 0 与元素依次相加，得到 6。",
    "point": "reduce 记得给初始值。"
  },
  {
    "id": "z146-js-practice-core-286",
    "level": "core",
    "title": "sort 的默认行为 · 变式 16",
    "prompt": "输出什么？",
    "code": "console.log([1,10,2].sort());",
    "options": [
      "抛错",
      "[10,2,1]",
      "[1,10,2]",
      "[1,2,10]"
    ],
    "answer": 2,
    "output": "[1,10,2]",
    "why": "默认 sort 按字符串 Unicode 比较，\"10\" 排在 \"2\" 前。",
    "point": "数字排序要传 (a,b)=>a-b。"
  },
  {
    "id": "z146-js-practice-core-287",
    "level": "core",
    "title": "可选链 · 变式 16",
    "prompt": "输出什么？",
    "code": "const user=null;\nconsole.log(user?.name ?? \"guest\");",
    "options": [
      "抛错",
      "undefined",
      "\"guest\"",
      "null"
    ],
    "answer": 2,
    "output": "\"guest\"",
    "why": "user?.name 得到 undefined，?? 回退到 \"guest\"。",
    "point": "?. 只短路属性访问，?? 处理 null/undefined。"
  },
  {
    "id": "z146-js-practice-core-288",
    "level": "core",
    "title": "对象键的数字 · 变式 16",
    "prompt": "输出什么？",
    "code": "const o={1:\"a\"};\nconsole.log(o[1],o[\"1\"]);",
    "options": [
      "a undefined",
      "抛错",
      "a a",
      "undefined a"
    ],
    "answer": 2,
    "output": "a a",
    "why": "对象键会被转成字符串，1 和 \"1\" 是同一个键。",
    "point": "对象键本质是字符串或 Symbol。"
  },
  {
    "id": "z146-js-practice-core-289",
    "level": "core",
    "title": "闭包共享的是哪个变量 · 变式 17",
    "prompt": "两次调用 next 后，count 是多少？",
    "code": "let count = 0;\nfunction makeCounter() {\n  return () => ++count;\n}\nconst next = makeCounter();\nnext();\nnext();\nconsole.log(count);",
    "options": [
      "1",
      "2",
      "3",
      "0"
    ],
    "answer": 1,
    "output": "2",
    "why": "返回的箭头函数保留了对外层 count 的引用，两次 ++count 都作用在同一个变量上，所以是 2。",
    "point": "闭包保留的是变量引用，不是创建时的值副本。"
  },
  {
    "id": "z146-js-practice-core-290",
    "level": "core",
    "title": "call 临时换掉 this · 变式 17",
    "prompt": "最后输出什么？",
    "code": "const player = {\n  score: 30,\n  read() { return this.score; }\n};\nconst read = player.read;\nconsole.log(read.call({ score: 99 }));",
    "options": [
      "99",
      "undefined",
      "抛错",
      "30"
    ],
    "answer": 0,
    "output": "99",
    "why": "read 被单独取出后，调用时 this 由 call 的第一个参数决定。这里传入 { score: 99 }，所以返回 99。",
    "point": "普通函数的 this 看“怎么调用”；call/apply 可以显式指定。"
  },
  {
    "id": "z146-js-practice-core-291",
    "level": "core",
    "title": "展开运算符复制了几层 · 变式 17",
    "prompt": "改副本里的 city 后，原对象 a 的 city 是什么？",
    "code": "const a = { profile: { city: \"London\" } };\nconst b = { ...a };\nb.profile.city = \"Paris\";\nconsole.log(a.profile.city);",
    "options": [
      "Paris",
      "undefined",
      "抛错",
      "London"
    ],
    "answer": 0,
    "output": "Paris",
    "why": "展开只复制第一层属性。a 和 b 的 profile 指向同一个嵌套对象，改 b.profile.city 就是改 a.profile.city。",
    "point": "展开 / Object.assign 都是浅拷贝；嵌套结构要 structuredClone 或手动深拷贝。"
  },
  {
    "id": "z146-js-practice-core-292",
    "level": "core",
    "title": "解构默认值什么时候生效 · 变式 17",
    "prompt": "这一行输出什么？",
    "code": "const { a = 1, b = 2 } = { a: 5 };\nconsole.log(a + b);",
    "options": [
      "6",
      "7",
      "NaN",
      "3"
    ],
    "answer": 1,
    "output": "7",
    "why": "a 取到 5；b 在右侧对象里不存在，解构得到 undefined，于是使用默认值 2。5 + 2 = 7。",
    "point": "解构默认值只在属性为 undefined 时生效，null 不会触发默认值。"
  },
  {
    "id": "z146-js-practice-core-293",
    "level": "core",
    "title": "map 的第二个参数 · 变式 17",
    "prompt": "map 回调里的 i 是索引，这行输出什么？",
    "code": "console.log([10, 20, 30].map((n, i) => n + i));",
    "options": [
      "[10, 21, 32]",
      "[11, 22, 33]",
      "[30, 60, 90]",
      "[10, 20, 30]"
    ],
    "answer": 0,
    "output": "[10, 21, 32]",
    "why": "map 依次传入元素和索引：(10 + 0)=10、(20 + 1)=21、(30 + 2)=32，返回新数组，原数组不变。",
    "point": "map 的第二个参数是索引；它会用返回值组成新数组。"
  },
  {
    "id": "z146-js-practice-core-294",
    "level": "core",
    "title": "reduce 的初始值 · 变式 17",
    "prompt": "最后的数字是多少？",
    "code": "console.log([1, 2, 3].reduce((sum, n) => sum + n, 10));",
    "options": [
      "10",
      "16",
      "19",
      "6"
    ],
    "answer": 1,
    "output": "16",
    "why": "第二个参数 10 是初始累加值。依次加 1、2、3：10 + 1 + 2 + 3 = 16。",
    "point": "reduce 的第二个参数是初始值；不传时首元素会成为初始值。"
  },
  {
    "id": "z146-js-practice-core-295",
    "level": "core",
    "title": "sort 默认按什么排序 · 变式 17",
    "prompt": "不传比较函数，这个数组会变成什么？",
    "code": "console.log([10, 2, 1].sort());",
    "options": [
      "[1, 10, 2]",
      "[10, 2, 1]",
      "抛错",
      "[1, 2, 10]"
    ],
    "answer": 0,
    "output": "[1, 10, 2]",
    "why": "sort 不传比较函数时会把元素转成字符串，再按 UTF-16 字典序比较。\"1\" 在 \"10\" 前，\"10\" 又在 \"2\" 前。",
    "point": "数字排序要传 (a, b) => a - b；sort 还会原地修改数组。"
  },
  {
    "id": "z146-js-practice-core-296",
    "level": "core",
    "title": "Object.keys 会拿原型吗 · 变式 17",
    "prompt": "Object.keys(c) 返回什么？",
    "code": "function Counter() {\n  this.n = 1;\n}\nCounter.prototype.step = function () {};\nconst c = new Counter();\nconsole.log(Object.keys(c));",
    "options": [
      "[\"n\", \"step\"]",
      "[\"step\"]",
      "[]",
      "[\"n\"]"
    ],
    "answer": 3,
    "output": "[\"n\"]",
    "why": "Object.keys 只返回对象自身可枚举的字符串键。n 是实例自身属性，step 在原型上，不在结果里。",
    "point": "Object.keys 看自身可枚举；for...in 会沿原型链枚举。"
  },
  {
    "id": "z146-js-practice-core-297",
    "level": "core",
    "title": "闭包计数器 · 变式 17",
    "prompt": "输出什么？",
    "code": "function make(){let n=0;return function(){n++;return n;};}\nconst f=make();\nf();\nconsole.log(f());",
    "options": [
      "0",
      "1",
      "undefined",
      "2"
    ],
    "answer": 3,
    "output": "2",
    "why": "闭包保存同一个 n，第一次调用后 n=1，第二次返回 2。",
    "point": "闭包捕获变量而不是值的副本。"
  },
  {
    "id": "z146-js-practice-core-298",
    "level": "core",
    "title": "箭头函数的 this · 变式 17",
    "prompt": "输出什么？",
    "code": "const obj={x:1,get:()=>this.x};\nconsole.log(obj.get());",
    "options": [
      "obj",
      "1",
      "抛错",
      "undefined"
    ],
    "answer": 3,
    "output": "undefined",
    "why": "箭头函数没有自己的 this，定义时的 this 是外层（全局/undefined）。",
    "point": "需要动态 this 时不要用箭头函数。"
  },
  {
    "id": "z146-js-practice-core-299",
    "level": "core",
    "title": "解构默认值 · 变式 17",
    "prompt": "输出什么？",
    "code": "const {a=1,b=2}={a:null};\nconsole.log(a,b);",
    "options": [
      "undefined 2",
      "1 2",
      "抛错",
      "null 2"
    ],
    "answer": 3,
    "output": "null 2",
    "why": "默认值只在值严格为 undefined 时生效，null 不会触发默认值。",
    "point": "解构默认值不处理 null。"
  },
  {
    "id": "z146-js-practice-core-300",
    "level": "core",
    "title": "展开复制 · 变式 17",
    "prompt": "下面哪个说法正确？",
    "code": "const a=[1,2];\nconst b=[...a];\nb.push(3);",
    "options": [
      "b 与 a 是同一引用",
      "a 也变成 [1,2,3]",
      "抛出异常",
      "a 仍是 [1,2]"
    ],
    "answer": 3,
    "output": "a 仍是 [1,2]",
    "why": "展开创建新数组，push 只改 b。",
    "point": "展开是浅拷贝。"
  },
  {
    "id": "z146-js-practice-core-301",
    "level": "core",
    "title": "浅拷贝嵌套 · 变式 17",
    "prompt": "输出什么？",
    "code": "const a={inner:{x:1}};\nconst b={...a};\nb.inner.x=2;\nconsole.log(a.inner.x);",
    "options": [
      "undefined",
      "1",
      "抛错",
      "2"
    ],
    "answer": 3,
    "output": "2",
    "why": "b.inner 与 a.inner 指向同一个对象，改嵌套属性会互相影响。",
    "point": "展开只复制第一层。"
  },
  {
    "id": "z146-js-practice-core-302",
    "level": "core",
    "title": "forEach 返回值 · 变式 17",
    "prompt": "输出什么？",
    "code": "const r=[1,2].forEach(x=>x*2);\nconsole.log(r);",
    "options": [
      "[1,2]",
      "[2,4]",
      "null",
      "undefined"
    ],
    "answer": 3,
    "output": "undefined",
    "why": "forEach 不返回新数组，回调返回值被丢弃。",
    "point": "要新数组用 map。"
  },
  {
    "id": "z146-js-practice-core-303",
    "level": "core",
    "title": "reduce 求和 · 变式 17",
    "prompt": "输出什么？",
    "code": "console.log([1,2,3].reduce((a,b)=>a+b,0));",
    "options": [
      "3",
      "6",
      "NaN",
      "\"123\""
    ],
    "answer": 1,
    "output": "6",
    "why": "初始值 0 与元素依次相加，得到 6。",
    "point": "reduce 记得给初始值。"
  },
  {
    "id": "z146-js-practice-core-304",
    "level": "core",
    "title": "sort 的默认行为 · 变式 17",
    "prompt": "输出什么？",
    "code": "console.log([1,10,2].sort());",
    "options": [
      "[10,2,1]",
      "[1,2,10]",
      "抛错",
      "[1,10,2]"
    ],
    "answer": 3,
    "output": "[1,10,2]",
    "why": "默认 sort 按字符串 Unicode 比较，\"10\" 排在 \"2\" 前。",
    "point": "数字排序要传 (a,b)=>a-b。"
  },
  {
    "id": "z146-js-practice-core-305",
    "level": "core",
    "title": "可选链 · 变式 17",
    "prompt": "输出什么？",
    "code": "const user=null;\nconsole.log(user?.name ?? \"guest\");",
    "options": [
      "undefined",
      "null",
      "抛错",
      "\"guest\""
    ],
    "answer": 3,
    "output": "\"guest\"",
    "why": "user?.name 得到 undefined，?? 回退到 \"guest\"。",
    "point": "?. 只短路属性访问，?? 处理 null/undefined。"
  },
  {
    "id": "z146-js-practice-core-306",
    "level": "core",
    "title": "对象键的数字 · 变式 17",
    "prompt": "输出什么？",
    "code": "const o={1:\"a\"};\nconsole.log(o[1],o[\"1\"]);",
    "options": [
      "抛错",
      "undefined a",
      "a undefined",
      "a a"
    ],
    "answer": 3,
    "output": "a a",
    "why": "对象键会被转成字符串，1 和 \"1\" 是同一个键。",
    "point": "对象键本质是字符串或 Symbol。"
  },
  {
    "id": "z146-js-practice-core-307",
    "level": "core",
    "title": "闭包共享的是哪个变量 · 变式 18",
    "prompt": "两次调用 next 后，count 是多少？",
    "code": "let count = 0;\nfunction makeCounter() {\n  return () => ++count;\n}\nconst next = makeCounter();\nnext();\nnext();\nconsole.log(count);",
    "options": [
      "2",
      "0",
      "3",
      "1"
    ],
    "answer": 0,
    "output": "2",
    "why": "返回的箭头函数保留了对外层 count 的引用，两次 ++count 都作用在同一个变量上，所以是 2。",
    "point": "闭包保留的是变量引用，不是创建时的值副本。"
  },
  {
    "id": "z146-js-practice-core-308",
    "level": "core",
    "title": "call 临时换掉 this · 变式 18",
    "prompt": "最后输出什么？",
    "code": "const player = {\n  score: 30,\n  read() { return this.score; }\n};\nconst read = player.read;\nconsole.log(read.call({ score: 99 }));",
    "options": [
      "undefined",
      "30",
      "抛错",
      "99"
    ],
    "answer": 3,
    "output": "99",
    "why": "read 被单独取出后，调用时 this 由 call 的第一个参数决定。这里传入 { score: 99 }，所以返回 99。",
    "point": "普通函数的 this 看“怎么调用”；call/apply 可以显式指定。"
  },
  {
    "id": "z146-js-practice-core-309",
    "level": "core",
    "title": "展开运算符复制了几层 · 变式 18",
    "prompt": "改副本里的 city 后，原对象 a 的 city 是什么？",
    "code": "const a = { profile: { city: \"London\" } };\nconst b = { ...a };\nb.profile.city = \"Paris\";\nconsole.log(a.profile.city);",
    "options": [
      "undefined",
      "London",
      "抛错",
      "Paris"
    ],
    "answer": 3,
    "output": "Paris",
    "why": "展开只复制第一层属性。a 和 b 的 profile 指向同一个嵌套对象，改 b.profile.city 就是改 a.profile.city。",
    "point": "展开 / Object.assign 都是浅拷贝；嵌套结构要 structuredClone 或手动深拷贝。"
  },
  {
    "id": "z146-js-practice-core-310",
    "level": "core",
    "title": "解构默认值什么时候生效 · 变式 18",
    "prompt": "这一行输出什么？",
    "code": "const { a = 1, b = 2 } = { a: 5 };\nconsole.log(a + b);",
    "options": [
      "7",
      "3",
      "NaN",
      "6"
    ],
    "answer": 0,
    "output": "7",
    "why": "a 取到 5；b 在右侧对象里不存在，解构得到 undefined，于是使用默认值 2。5 + 2 = 7。",
    "point": "解构默认值只在属性为 undefined 时生效，null 不会触发默认值。"
  },
  {
    "id": "z146-js-practice-core-311",
    "level": "core",
    "title": "map 的第二个参数 · 变式 18",
    "prompt": "map 回调里的 i 是索引，这行输出什么？",
    "code": "console.log([10, 20, 30].map((n, i) => n + i));",
    "options": [
      "[11, 22, 33]",
      "[10, 20, 30]",
      "[30, 60, 90]",
      "[10, 21, 32]"
    ],
    "answer": 3,
    "output": "[10, 21, 32]",
    "why": "map 依次传入元素和索引：(10 + 0)=10、(20 + 1)=21、(30 + 2)=32，返回新数组，原数组不变。",
    "point": "map 的第二个参数是索引；它会用返回值组成新数组。"
  },
  {
    "id": "z146-js-practice-core-312",
    "level": "core",
    "title": "reduce 的初始值 · 变式 18",
    "prompt": "最后的数字是多少？",
    "code": "console.log([1, 2, 3].reduce((sum, n) => sum + n, 10));",
    "options": [
      "16",
      "6",
      "19",
      "10"
    ],
    "answer": 0,
    "output": "16",
    "why": "第二个参数 10 是初始累加值。依次加 1、2、3：10 + 1 + 2 + 3 = 16。",
    "point": "reduce 的第二个参数是初始值；不传时首元素会成为初始值。"
  },
  {
    "id": "z146-js-practice-core-313",
    "level": "core",
    "title": "sort 默认按什么排序 · 变式 18",
    "prompt": "不传比较函数，这个数组会变成什么？",
    "code": "console.log([10, 2, 1].sort());",
    "options": [
      "[10, 2, 1]",
      "[1, 2, 10]",
      "抛错",
      "[1, 10, 2]"
    ],
    "answer": 3,
    "output": "[1, 10, 2]",
    "why": "sort 不传比较函数时会把元素转成字符串，再按 UTF-16 字典序比较。\"1\" 在 \"10\" 前，\"10\" 又在 \"2\" 前。",
    "point": "数字排序要传 (a, b) => a - b；sort 还会原地修改数组。"
  },
  {
    "id": "z146-js-practice-core-314",
    "level": "core",
    "title": "Object.keys 会拿原型吗 · 变式 18",
    "prompt": "Object.keys(c) 返回什么？",
    "code": "function Counter() {\n  this.n = 1;\n}\nCounter.prototype.step = function () {};\nconst c = new Counter();\nconsole.log(Object.keys(c));",
    "options": [
      "[\"step\"]",
      "[\"n\"]",
      "[]",
      "[\"n\", \"step\"]"
    ],
    "answer": 1,
    "output": "[\"n\"]",
    "why": "Object.keys 只返回对象自身可枚举的字符串键。n 是实例自身属性，step 在原型上，不在结果里。",
    "point": "Object.keys 看自身可枚举；for...in 会沿原型链枚举。"
  },
  {
    "id": "z146-js-practice-core-315",
    "level": "core",
    "title": "闭包计数器 · 变式 18",
    "prompt": "输出什么？",
    "code": "function make(){let n=0;return function(){n++;return n;};}\nconst f=make();\nf();\nconsole.log(f());",
    "options": [
      "undefined",
      "2",
      "1",
      "0"
    ],
    "answer": 1,
    "output": "2",
    "why": "闭包保存同一个 n，第一次调用后 n=1，第二次返回 2。",
    "point": "闭包捕获变量而不是值的副本。"
  },
  {
    "id": "z146-js-practice-runtime-001",
    "level": "runtime",
    "title": "同步、微任务与宏任务的顺序 · 变式 1",
    "prompt": "这段代码的打印顺序是什么？",
    "code": "console.log(\"A\");\nsetTimeout(() => console.log(\"B\"), 0);\nPromise.resolve().then(() => console.log(\"C\"));\nconsole.log(\"D\");",
    "options": [
      "A B C D",
      "A D B C",
      "A D C B",
      "A C D B"
    ],
    "answer": 2,
    "output": "A\nD\nC\nB",
    "why": "先执行全部同步代码 A、D。当前调用栈清空后先清微任务队列，打印 C；setTimeout 的回调属于宏任务，最后打印 B。",
    "point": "一次事件循环：同步代码 → 清空微任务 → 取一个宏任务。"
  },
  {
    "id": "z146-js-practice-runtime-002",
    "level": "runtime",
    "title": "await 把后续代码放到哪里 · 变式 1",
    "prompt": "run() 调用后，控制台顺序是什么？",
    "code": "async function run() {\n  console.log(1);\n  await null;\n  console.log(2);\n}\nrun();\nconsole.log(3);",
    "options": [
      "1 2 3",
      "1 2 并行 3",
      "1 3 2",
      "3 1 2"
    ],
    "answer": 2,
    "output": "1\n3\n2",
    "why": "run 执行到 await 时暂停，把后面的 console.log(2) 放进微任务；同步继续打印 3。调用栈清空后才打印 2。",
    "point": "await 后面的代码是异步续体，不会阻塞外层同步代码。"
  },
  {
    "id": "z146-js-practice-runtime-003",
    "level": "runtime",
    "title": "Promise.all 遇到一个失败 · 变式 1",
    "prompt": "最终会进入哪个回调，打印什么？",
    "code": "Promise.all([\n  Promise.resolve(\"ok\"),\n  Promise.reject(\"boom\")\n]).then(v => console.log(\"then\", v))\n  .catch(e => console.log(\"catch\", e));",
    "options": [
      "then ok",
      "什么都不打印",
      "catch boom",
      "then [\"ok\", \"boom\"]"
    ],
    "answer": 2,
    "output": "catch boom",
    "why": "Promise.all 只要有一个输入 rejected，整个结果就 rejected，并采用第一个失败原因 \"boom\"；then 的成功回调不会执行。",
    "point": "Promise.all 快速失败；要保留部分成功结果用 allSettled。"
  },
  {
    "id": "z146-js-practice-runtime-004",
    "level": "runtime",
    "title": "fetch 404 会走 catch 吗 · 变式 1",
    "prompt": "假设 /missing 返回 404，这段代码打印什么？",
    "code": "fetch(\"/missing\")\n  .then(res => console.log(res.ok))\n  .catch(() => console.log(\"network error\"));",
    "options": [
      "true",
      "抛错未处理",
      "false",
      "network error"
    ],
    "answer": 2,
    "output": "false",
    "why": "fetch 只在网络层失败时 reject。HTTP 404 仍然是一个成功返回的 Response，只是 res.ok 为 false、status 为 404，所以进入 then。",
    "point": "fetch 不会因 4xx/5xx 自动 reject；要自己检查 res.ok。"
  },
  {
    "id": "z146-js-practice-runtime-005",
    "level": "runtime",
    "title": "click() 之后才打印 after 吗 · 变式 1",
    "prompt": "假设 button 已存在，这段输出什么？",
    "code": "button.addEventListener(\"click\", () => console.log(\"click\"));\nbutton.click();\nconsole.log(\"after\");",
    "options": [
      "click after",
      "只打印 after",
      "after click",
      "只打印 click"
    ],
    "answer": 0,
    "output": "click\nafter",
    "why": "button.click() 会同步派发 click 事件，监听器在 click() 返回前执行，所以先打印 click，再执行下一行 after。",
    "point": "DOM 事件派发默认是同步的；异步的是用户真实操作发生的时机。"
  },
  {
    "id": "z146-js-practice-runtime-006",
    "level": "runtime",
    "title": "target 与 currentTarget · 变式 1",
    "prompt": "item 在 list 内部，点击 item 后输出什么？",
    "code": "list.addEventListener(\"click\", (e) => {\n  console.log(e.target.dataset.id, e.currentTarget === list);\n});\nitem.click();",
    "options": [
      "7 true",
      "list true",
      "7 false",
      "undefined true"
    ],
    "answer": 0,
    "output": "7 true",
    "why": "e.target 是实际被点的元素 item，它的 data-id 是 \"7\"；e.currentTarget 是挂监听器的 list，所以比较为 true。",
    "point": "target 是事件源，currentTarget 是当前监听器所在元素；事件委托靠这个区分。"
  },
  {
    "id": "z146-js-practice-runtime-007",
    "level": "runtime",
    "title": "queueMicrotask 排在哪里 · 变式 1",
    "prompt": "这段代码的打印顺序是什么？",
    "code": "queueMicrotask(() => console.log(\"micro\"));\nconsole.log(\"sync\");",
    "options": [
      "micro sync",
      "只打印 micro",
      "sync micro",
      "只打印 sync"
    ],
    "answer": 2,
    "output": "sync\nmicro",
    "why": "同步代码先执行完，queueMicrotask 注册的回调进入微任务队列，等调用栈清空后才执行。",
    "point": "queueMicrotask 与 Promise.then 同属微任务，晚于当前同步代码。"
  },
  {
    "id": "z146-js-practice-runtime-008",
    "level": "runtime",
    "title": "finally 在 then 之前还是之后 · 变式 1",
    "prompt": "这段 Promise 链的打印顺序是什么？",
    "code": "Promise.resolve()\n  .then(() => console.log(\"then\"))\n  .finally(() => console.log(\"finally\"));",
    "options": [
      "finally then",
      "只打印 finally",
      "then finally",
      "只打印 then"
    ],
    "answer": 2,
    "output": "then\nfinally",
    "why": "finally 注册在 then 之后，链式调用会等前一个 then 的回调完成再执行 finally，所以顺序是 then、finally。",
    "point": "finally 不接收成功值，也不改变结果；它用于清理，不用于转换数据。"
  },
  {
    "id": "z146-js-practice-runtime-009",
    "level": "runtime",
    "title": "同步与定时器 · 变式 1",
    "prompt": "输出顺序是？",
    "code": "console.log(\"A\");\nsetTimeout(()=>console.log(\"B\"),0);\nconsole.log(\"C\");",
    "options": [
      "A B C",
      "B A C",
      "C A B",
      "A C B"
    ],
    "answer": 3,
    "output": "A C B",
    "why": "定时器回调进入宏任务队列，同步代码先执行完。",
    "point": "setTimeout 0 也不是立即执行。"
  },
  {
    "id": "z146-js-practice-runtime-010",
    "level": "runtime",
    "title": "Promise 与定时器 · 变式 1",
    "prompt": "输出顺序是？",
    "code": "setTimeout(()=>console.log(\"T\"),0);\nPromise.resolve().then(()=>console.log(\"P\"));\nconsole.log(\"S\");",
    "options": [
      "S P T",
      "P S T",
      "T P S",
      "S T P"
    ],
    "answer": 0,
    "output": "S P T",
    "why": "同步 S 先；微任务 P 在当前轮末尾；宏任务 T 最后。",
    "point": "微任务优先于定时器宏任务。"
  },
  {
    "id": "z146-js-practice-runtime-011",
    "level": "runtime",
    "title": "async 执行顺序 · 变式 1",
    "prompt": "输出顺序是？",
    "code": "async function f(){console.log(\"1\");await null;console.log(\"2\");}\nf();\nconsole.log(\"3\");",
    "options": [
      "1 2 3",
      "3 1 2",
      "1 2 3 同步",
      "1 3 2"
    ],
    "answer": 3,
    "output": "1 3 2",
    "why": "await 后的代码进入微任务，先让出栈，外层 3 先打印。",
    "point": "await 会暂停函数，不阻塞主线程。"
  },
  {
    "id": "z146-js-practice-runtime-012",
    "level": "runtime",
    "title": "事件循环 · 变式 1",
    "prompt": "微任务与宏任务的关系是？",
    "options": [
      "宏任务先于微任务",
      "两者完全并发",
      "微任务只在定时器中",
      "微任务先于下一个宏任务"
    ],
    "answer": 3,
    "output": "微任务先于下一个宏任务",
    "why": "每轮宏任务结束后先清空微任务队列，再取下一个宏任务。",
    "point": "一个宏任务 → 清空微任务 → 下一个宏任务。"
  },
  {
    "id": "z146-js-practice-runtime-013",
    "level": "runtime",
    "title": "fetch 的返回 · 变式 1",
    "prompt": "调用 fetch 后立即得到的是？",
    "options": [
      "响应 JSON",
      "字符串",
      "undefined",
      "一个 Promise"
    ],
    "answer": 3,
    "output": "一个 Promise",
    "why": "fetch 返回 Promise，解析响应还要 await response.json()。",
    "point": "fetch 不会同步返回响应体。"
  },
  {
    "id": "z146-js-practice-runtime-014",
    "level": "runtime",
    "title": "once 监听 · 变式 1",
    "prompt": "按钮被点击两次，回调执行几次？",
    "code": "btn.addEventListener(\"click\", fn, {once:true});",
    "options": [
      "0",
      "2",
      "不确定",
      "1"
    ],
    "answer": 3,
    "output": "1",
    "why": "once:true 让监听器第一次触发后自动移除。",
    "point": "once 适合只处理一次的事件。"
  },
  {
    "id": "z146-js-practice-runtime-015",
    "level": "runtime",
    "title": "var 循环闭包 · 变式 1",
    "prompt": "输出什么？",
    "code": "for(var i=0;i<3;i++){\n  setTimeout(()=>console.log(i),0);\n}",
    "options": [
      "0 1 2",
      "undefined ×3",
      "抛错",
      "3 3 3"
    ],
    "answer": 3,
    "output": "3 3 3",
    "why": "var 只有一个函数作用域变量，回调执行时 i 已经是 3。",
    "point": "需要每次迭代独立变量时用 let。"
  },
  {
    "id": "z146-js-practice-runtime-016",
    "level": "runtime",
    "title": "let 循环闭包 · 变式 1",
    "prompt": "输出什么？",
    "code": "for(let i=0;i<3;i++){\n  setTimeout(()=>console.log(i),0);\n}",
    "options": [
      "0 1 2",
      "undefined ×3",
      "抛错",
      "3 3 3"
    ],
    "answer": 0,
    "output": "0 1 2",
    "why": "let 为每次循环创建新的绑定，回调捕获各自的 i。",
    "point": "let 的块级作用域解决经典闭包坑。"
  },
  {
    "id": "z146-js-practice-runtime-017",
    "level": "runtime",
    "title": "JSON 深拷贝 · 变式 1",
    "prompt": "JSON.parse(JSON.stringify(obj)) 会丢失什么？",
    "options": [
      "所有数字",
      "对象键",
      "数组长度",
      "Date、undefined、函数等特殊值"
    ],
    "answer": 3,
    "output": "Date、undefined、函数等特殊值",
    "why": "JSON 只支持有限类型，Date 会变字符串，undefined/函数会丢。",
    "point": "需要完整深拷贝用 structuredClone。"
  },
  {
    "id": "z146-js-practice-runtime-018",
    "level": "runtime",
    "title": "Promise.all 失败 · 变式 1",
    "prompt": "Promise.all([p1,p2]) 中 p2 reject 后？",
    "options": [
      "返回 p1 的结果",
      "永远 pending",
      "等 p1 成功再 reject",
      "立即 reject"
    ],
    "answer": 3,
    "output": "立即 reject",
    "why": "Promise.all 任一失败就立即 reject，其他结果被忽略。",
    "point": "需要全部结果用 allSettled。"
  },
  {
    "id": "z146-js-practice-runtime-019",
    "level": "runtime",
    "title": "同步、微任务与宏任务的顺序 · 变式 2",
    "prompt": "这段代码的打印顺序是什么？",
    "code": "console.log(\"A\");\nsetTimeout(() => console.log(\"B\"), 0);\nPromise.resolve().then(() => console.log(\"C\"));\nconsole.log(\"D\");",
    "options": [
      "A D B C",
      "A C D B",
      "A B C D",
      "A D C B"
    ],
    "answer": 3,
    "output": "A\nD\nC\nB",
    "why": "先执行全部同步代码 A、D。当前调用栈清空后先清微任务队列，打印 C；setTimeout 的回调属于宏任务，最后打印 B。",
    "point": "一次事件循环：同步代码 → 清空微任务 → 取一个宏任务。"
  },
  {
    "id": "z146-js-practice-runtime-020",
    "level": "runtime",
    "title": "await 把后续代码放到哪里 · 变式 2",
    "prompt": "run() 调用后，控制台顺序是什么？",
    "code": "async function run() {\n  console.log(1);\n  await null;\n  console.log(2);\n}\nrun();\nconsole.log(3);",
    "options": [
      "1 2 并行 3",
      "3 1 2",
      "1 2 3",
      "1 3 2"
    ],
    "answer": 3,
    "output": "1\n3\n2",
    "why": "run 执行到 await 时暂停，把后面的 console.log(2) 放进微任务；同步继续打印 3。调用栈清空后才打印 2。",
    "point": "await 后面的代码是异步续体，不会阻塞外层同步代码。"
  },
  {
    "id": "z146-js-practice-runtime-021",
    "level": "runtime",
    "title": "Promise.all 遇到一个失败 · 变式 2",
    "prompt": "最终会进入哪个回调，打印什么？",
    "code": "Promise.all([\n  Promise.resolve(\"ok\"),\n  Promise.reject(\"boom\")\n]).then(v => console.log(\"then\", v))\n  .catch(e => console.log(\"catch\", e));",
    "options": [
      "什么都不打印",
      "then [\"ok\", \"boom\"]",
      "then ok",
      "catch boom"
    ],
    "answer": 3,
    "output": "catch boom",
    "why": "Promise.all 只要有一个输入 rejected，整个结果就 rejected，并采用第一个失败原因 \"boom\"；then 的成功回调不会执行。",
    "point": "Promise.all 快速失败；要保留部分成功结果用 allSettled。"
  },
  {
    "id": "z146-js-practice-runtime-022",
    "level": "runtime",
    "title": "fetch 404 会走 catch 吗 · 变式 2",
    "prompt": "假设 /missing 返回 404，这段代码打印什么？",
    "code": "fetch(\"/missing\")\n  .then(res => console.log(res.ok))\n  .catch(() => console.log(\"network error\"));",
    "options": [
      "抛错未处理",
      "network error",
      "true",
      "false"
    ],
    "answer": 3,
    "output": "false",
    "why": "fetch 只在网络层失败时 reject。HTTP 404 仍然是一个成功返回的 Response，只是 res.ok 为 false、status 为 404，所以进入 then。",
    "point": "fetch 不会因 4xx/5xx 自动 reject；要自己检查 res.ok。"
  },
  {
    "id": "z146-js-practice-runtime-023",
    "level": "runtime",
    "title": "click() 之后才打印 after 吗 · 变式 2",
    "prompt": "假设 button 已存在，这段输出什么？",
    "code": "button.addEventListener(\"click\", () => console.log(\"click\"));\nbutton.click();\nconsole.log(\"after\");",
    "options": [
      "只打印 after",
      "只打印 click",
      "click after",
      "after click"
    ],
    "answer": 2,
    "output": "click\nafter",
    "why": "button.click() 会同步派发 click 事件，监听器在 click() 返回前执行，所以先打印 click，再执行下一行 after。",
    "point": "DOM 事件派发默认是同步的；异步的是用户真实操作发生的时机。"
  },
  {
    "id": "z146-js-practice-runtime-024",
    "level": "runtime",
    "title": "target 与 currentTarget · 变式 2",
    "prompt": "item 在 list 内部，点击 item 后输出什么？",
    "code": "list.addEventListener(\"click\", (e) => {\n  console.log(e.target.dataset.id, e.currentTarget === list);\n});\nitem.click();",
    "options": [
      "list true",
      "undefined true",
      "7 true",
      "7 false"
    ],
    "answer": 2,
    "output": "7 true",
    "why": "e.target 是实际被点的元素 item，它的 data-id 是 \"7\"；e.currentTarget 是挂监听器的 list，所以比较为 true。",
    "point": "target 是事件源，currentTarget 是当前监听器所在元素；事件委托靠这个区分。"
  },
  {
    "id": "z146-js-practice-runtime-025",
    "level": "runtime",
    "title": "queueMicrotask 排在哪里 · 变式 2",
    "prompt": "这段代码的打印顺序是什么？",
    "code": "queueMicrotask(() => console.log(\"micro\"));\nconsole.log(\"sync\");",
    "options": [
      "只打印 micro",
      "只打印 sync",
      "micro sync",
      "sync micro"
    ],
    "answer": 3,
    "output": "sync\nmicro",
    "why": "同步代码先执行完，queueMicrotask 注册的回调进入微任务队列，等调用栈清空后才执行。",
    "point": "queueMicrotask 与 Promise.then 同属微任务，晚于当前同步代码。"
  },
  {
    "id": "z146-js-practice-runtime-026",
    "level": "runtime",
    "title": "finally 在 then 之前还是之后 · 变式 2",
    "prompt": "这段 Promise 链的打印顺序是什么？",
    "code": "Promise.resolve()\n  .then(() => console.log(\"then\"))\n  .finally(() => console.log(\"finally\"));",
    "options": [
      "只打印 finally",
      "只打印 then",
      "finally then",
      "then finally"
    ],
    "answer": 3,
    "output": "then\nfinally",
    "why": "finally 注册在 then 之后，链式调用会等前一个 then 的回调完成再执行 finally，所以顺序是 then、finally。",
    "point": "finally 不接收成功值，也不改变结果；它用于清理，不用于转换数据。"
  },
  {
    "id": "z146-js-practice-runtime-027",
    "level": "runtime",
    "title": "同步与定时器 · 变式 2",
    "prompt": "输出顺序是？",
    "code": "console.log(\"A\");\nsetTimeout(()=>console.log(\"B\"),0);\nconsole.log(\"C\");",
    "options": [
      "A B C",
      "B A C",
      "A C B",
      "C A B"
    ],
    "answer": 2,
    "output": "A C B",
    "why": "定时器回调进入宏任务队列，同步代码先执行完。",
    "point": "setTimeout 0 也不是立即执行。"
  },
  {
    "id": "z146-js-practice-runtime-028",
    "level": "runtime",
    "title": "Promise 与定时器 · 变式 2",
    "prompt": "输出顺序是？",
    "code": "setTimeout(()=>console.log(\"T\"),0);\nPromise.resolve().then(()=>console.log(\"P\"));\nconsole.log(\"S\");",
    "options": [
      "S P T",
      "P S T",
      "S T P",
      "T P S"
    ],
    "answer": 0,
    "output": "S P T",
    "why": "同步 S 先；微任务 P 在当前轮末尾；宏任务 T 最后。",
    "point": "微任务优先于定时器宏任务。"
  },
  {
    "id": "z146-js-practice-runtime-029",
    "level": "runtime",
    "title": "async 执行顺序 · 变式 2",
    "prompt": "输出顺序是？",
    "code": "async function f(){console.log(\"1\");await null;console.log(\"2\");}\nf();\nconsole.log(\"3\");",
    "options": [
      "1 2 3",
      "3 1 2",
      "1 3 2",
      "1 2 3 同步"
    ],
    "answer": 2,
    "output": "1 3 2",
    "why": "await 后的代码进入微任务，先让出栈，外层 3 先打印。",
    "point": "await 会暂停函数，不阻塞主线程。"
  },
  {
    "id": "z146-js-practice-runtime-030",
    "level": "runtime",
    "title": "事件循环 · 变式 2",
    "prompt": "微任务与宏任务的关系是？",
    "options": [
      "宏任务先于微任务",
      "两者完全并发",
      "微任务先于下一个宏任务",
      "微任务只在定时器中"
    ],
    "answer": 2,
    "output": "微任务先于下一个宏任务",
    "why": "每轮宏任务结束后先清空微任务队列，再取下一个宏任务。",
    "point": "一个宏任务 → 清空微任务 → 下一个宏任务。"
  },
  {
    "id": "z146-js-practice-runtime-031",
    "level": "runtime",
    "title": "fetch 的返回 · 变式 2",
    "prompt": "调用 fetch 后立即得到的是？",
    "options": [
      "响应 JSON",
      "字符串",
      "一个 Promise",
      "undefined"
    ],
    "answer": 2,
    "output": "一个 Promise",
    "why": "fetch 返回 Promise，解析响应还要 await response.json()。",
    "point": "fetch 不会同步返回响应体。"
  },
  {
    "id": "z146-js-practice-runtime-032",
    "level": "runtime",
    "title": "once 监听 · 变式 2",
    "prompt": "按钮被点击两次，回调执行几次？",
    "code": "btn.addEventListener(\"click\", fn, {once:true});",
    "options": [
      "0",
      "2",
      "1",
      "不确定"
    ],
    "answer": 2,
    "output": "1",
    "why": "once:true 让监听器第一次触发后自动移除。",
    "point": "once 适合只处理一次的事件。"
  },
  {
    "id": "z146-js-practice-runtime-033",
    "level": "runtime",
    "title": "var 循环闭包 · 变式 2",
    "prompt": "输出什么？",
    "code": "for(var i=0;i<3;i++){\n  setTimeout(()=>console.log(i),0);\n}",
    "options": [
      "0 1 2",
      "undefined ×3",
      "3 3 3",
      "抛错"
    ],
    "answer": 2,
    "output": "3 3 3",
    "why": "var 只有一个函数作用域变量，回调执行时 i 已经是 3。",
    "point": "需要每次迭代独立变量时用 let。"
  },
  {
    "id": "z146-js-practice-runtime-034",
    "level": "runtime",
    "title": "let 循环闭包 · 变式 2",
    "prompt": "输出什么？",
    "code": "for(let i=0;i<3;i++){\n  setTimeout(()=>console.log(i),0);\n}",
    "options": [
      "0 1 2",
      "undefined ×3",
      "3 3 3",
      "抛错"
    ],
    "answer": 0,
    "output": "0 1 2",
    "why": "let 为每次循环创建新的绑定，回调捕获各自的 i。",
    "point": "let 的块级作用域解决经典闭包坑。"
  },
  {
    "id": "z146-js-practice-runtime-035",
    "level": "runtime",
    "title": "JSON 深拷贝 · 变式 2",
    "prompt": "JSON.parse(JSON.stringify(obj)) 会丢失什么？",
    "options": [
      "所有数字",
      "对象键",
      "Date、undefined、函数等特殊值",
      "数组长度"
    ],
    "answer": 2,
    "output": "Date、undefined、函数等特殊值",
    "why": "JSON 只支持有限类型，Date 会变字符串，undefined/函数会丢。",
    "point": "需要完整深拷贝用 structuredClone。"
  },
  {
    "id": "z146-js-practice-runtime-036",
    "level": "runtime",
    "title": "Promise.all 失败 · 变式 2",
    "prompt": "Promise.all([p1,p2]) 中 p2 reject 后？",
    "options": [
      "永远 pending",
      "返回 p1 的结果",
      "立即 reject",
      "等 p1 成功再 reject"
    ],
    "answer": 2,
    "output": "立即 reject",
    "why": "Promise.all 任一失败就立即 reject，其他结果被忽略。",
    "point": "需要全部结果用 allSettled。"
  },
  {
    "id": "z146-js-practice-runtime-037",
    "level": "runtime",
    "title": "同步、微任务与宏任务的顺序 · 变式 3",
    "prompt": "这段代码的打印顺序是什么？",
    "code": "console.log(\"A\");\nsetTimeout(() => console.log(\"B\"), 0);\nPromise.resolve().then(() => console.log(\"C\"));\nconsole.log(\"D\");",
    "options": [
      "A D C B",
      "A B C D",
      "A C D B",
      "A D B C"
    ],
    "answer": 0,
    "output": "A\nD\nC\nB",
    "why": "先执行全部同步代码 A、D。当前调用栈清空后先清微任务队列，打印 C；setTimeout 的回调属于宏任务，最后打印 B。",
    "point": "一次事件循环：同步代码 → 清空微任务 → 取一个宏任务。"
  },
  {
    "id": "z146-js-practice-runtime-038",
    "level": "runtime",
    "title": "await 把后续代码放到哪里 · 变式 3",
    "prompt": "run() 调用后，控制台顺序是什么？",
    "code": "async function run() {\n  console.log(1);\n  await null;\n  console.log(2);\n}\nrun();\nconsole.log(3);",
    "options": [
      "1 3 2",
      "1 2 3",
      "3 1 2",
      "1 2 并行 3"
    ],
    "answer": 0,
    "output": "1\n3\n2",
    "why": "run 执行到 await 时暂停，把后面的 console.log(2) 放进微任务；同步继续打印 3。调用栈清空后才打印 2。",
    "point": "await 后面的代码是异步续体，不会阻塞外层同步代码。"
  },
  {
    "id": "z146-js-practice-runtime-039",
    "level": "runtime",
    "title": "Promise.all 遇到一个失败 · 变式 3",
    "prompt": "最终会进入哪个回调，打印什么？",
    "code": "Promise.all([\n  Promise.resolve(\"ok\"),\n  Promise.reject(\"boom\")\n]).then(v => console.log(\"then\", v))\n  .catch(e => console.log(\"catch\", e));",
    "options": [
      "catch boom",
      "then ok",
      "then [\"ok\", \"boom\"]",
      "什么都不打印"
    ],
    "answer": 0,
    "output": "catch boom",
    "why": "Promise.all 只要有一个输入 rejected，整个结果就 rejected，并采用第一个失败原因 \"boom\"；then 的成功回调不会执行。",
    "point": "Promise.all 快速失败；要保留部分成功结果用 allSettled。"
  },
  {
    "id": "z146-js-practice-runtime-040",
    "level": "runtime",
    "title": "fetch 404 会走 catch 吗 · 变式 3",
    "prompt": "假设 /missing 返回 404，这段代码打印什么？",
    "code": "fetch(\"/missing\")\n  .then(res => console.log(res.ok))\n  .catch(() => console.log(\"network error\"));",
    "options": [
      "false",
      "true",
      "network error",
      "抛错未处理"
    ],
    "answer": 0,
    "output": "false",
    "why": "fetch 只在网络层失败时 reject。HTTP 404 仍然是一个成功返回的 Response，只是 res.ok 为 false、status 为 404，所以进入 then。",
    "point": "fetch 不会因 4xx/5xx 自动 reject；要自己检查 res.ok。"
  },
  {
    "id": "z146-js-practice-runtime-041",
    "level": "runtime",
    "title": "click() 之后才打印 after 吗 · 变式 3",
    "prompt": "假设 button 已存在，这段输出什么？",
    "code": "button.addEventListener(\"click\", () => console.log(\"click\"));\nbutton.click();\nconsole.log(\"after\");",
    "options": [
      "after click",
      "click after",
      "只打印 click",
      "只打印 after"
    ],
    "answer": 1,
    "output": "click\nafter",
    "why": "button.click() 会同步派发 click 事件，监听器在 click() 返回前执行，所以先打印 click，再执行下一行 after。",
    "point": "DOM 事件派发默认是同步的；异步的是用户真实操作发生的时机。"
  },
  {
    "id": "z146-js-practice-runtime-042",
    "level": "runtime",
    "title": "target 与 currentTarget · 变式 3",
    "prompt": "item 在 list 内部，点击 item 后输出什么？",
    "code": "list.addEventListener(\"click\", (e) => {\n  console.log(e.target.dataset.id, e.currentTarget === list);\n});\nitem.click();",
    "options": [
      "7 false",
      "7 true",
      "undefined true",
      "list true"
    ],
    "answer": 1,
    "output": "7 true",
    "why": "e.target 是实际被点的元素 item，它的 data-id 是 \"7\"；e.currentTarget 是挂监听器的 list，所以比较为 true。",
    "point": "target 是事件源，currentTarget 是当前监听器所在元素；事件委托靠这个区分。"
  },
  {
    "id": "z146-js-practice-runtime-043",
    "level": "runtime",
    "title": "queueMicrotask 排在哪里 · 变式 3",
    "prompt": "这段代码的打印顺序是什么？",
    "code": "queueMicrotask(() => console.log(\"micro\"));\nconsole.log(\"sync\");",
    "options": [
      "sync micro",
      "micro sync",
      "只打印 sync",
      "只打印 micro"
    ],
    "answer": 0,
    "output": "sync\nmicro",
    "why": "同步代码先执行完，queueMicrotask 注册的回调进入微任务队列，等调用栈清空后才执行。",
    "point": "queueMicrotask 与 Promise.then 同属微任务，晚于当前同步代码。"
  },
  {
    "id": "z146-js-practice-runtime-044",
    "level": "runtime",
    "title": "finally 在 then 之前还是之后 · 变式 3",
    "prompt": "这段 Promise 链的打印顺序是什么？",
    "code": "Promise.resolve()\n  .then(() => console.log(\"then\"))\n  .finally(() => console.log(\"finally\"));",
    "options": [
      "then finally",
      "finally then",
      "只打印 then",
      "只打印 finally"
    ],
    "answer": 0,
    "output": "then\nfinally",
    "why": "finally 注册在 then 之后，链式调用会等前一个 then 的回调完成再执行 finally，所以顺序是 then、finally。",
    "point": "finally 不接收成功值，也不改变结果；它用于清理，不用于转换数据。"
  },
  {
    "id": "z146-js-practice-runtime-045",
    "level": "runtime",
    "title": "同步与定时器 · 变式 3",
    "prompt": "输出顺序是？",
    "code": "console.log(\"A\");\nsetTimeout(()=>console.log(\"B\"),0);\nconsole.log(\"C\");",
    "options": [
      "A C B",
      "A B C",
      "B A C",
      "C A B"
    ],
    "answer": 0,
    "output": "A C B",
    "why": "定时器回调进入宏任务队列，同步代码先执行完。",
    "point": "setTimeout 0 也不是立即执行。"
  },
  {
    "id": "z146-js-practice-runtime-046",
    "level": "runtime",
    "title": "Promise 与定时器 · 变式 3",
    "prompt": "输出顺序是？",
    "code": "setTimeout(()=>console.log(\"T\"),0);\nPromise.resolve().then(()=>console.log(\"P\"));\nconsole.log(\"S\");",
    "options": [
      "S T P",
      "S P T",
      "P S T",
      "T P S"
    ],
    "answer": 1,
    "output": "S P T",
    "why": "同步 S 先；微任务 P 在当前轮末尾；宏任务 T 最后。",
    "point": "微任务优先于定时器宏任务。"
  },
  {
    "id": "z146-js-practice-runtime-047",
    "level": "runtime",
    "title": "async 执行顺序 · 变式 3",
    "prompt": "输出顺序是？",
    "code": "async function f(){console.log(\"1\");await null;console.log(\"2\");}\nf();\nconsole.log(\"3\");",
    "options": [
      "1 3 2",
      "1 2 3",
      "3 1 2",
      "1 2 3 同步"
    ],
    "answer": 0,
    "output": "1 3 2",
    "why": "await 后的代码进入微任务，先让出栈，外层 3 先打印。",
    "point": "await 会暂停函数，不阻塞主线程。"
  },
  {
    "id": "z146-js-practice-runtime-048",
    "level": "runtime",
    "title": "事件循环 · 变式 3",
    "prompt": "微任务与宏任务的关系是？",
    "options": [
      "微任务先于下一个宏任务",
      "宏任务先于微任务",
      "两者完全并发",
      "微任务只在定时器中"
    ],
    "answer": 0,
    "output": "微任务先于下一个宏任务",
    "why": "每轮宏任务结束后先清空微任务队列，再取下一个宏任务。",
    "point": "一个宏任务 → 清空微任务 → 下一个宏任务。"
  },
  {
    "id": "z146-js-practice-runtime-049",
    "level": "runtime",
    "title": "fetch 的返回 · 变式 3",
    "prompt": "调用 fetch 后立即得到的是？",
    "options": [
      "一个 Promise",
      "响应 JSON",
      "字符串",
      "undefined"
    ],
    "answer": 0,
    "output": "一个 Promise",
    "why": "fetch 返回 Promise，解析响应还要 await response.json()。",
    "point": "fetch 不会同步返回响应体。"
  },
  {
    "id": "z146-js-practice-runtime-050",
    "level": "runtime",
    "title": "once 监听 · 变式 3",
    "prompt": "按钮被点击两次，回调执行几次？",
    "code": "btn.addEventListener(\"click\", fn, {once:true});",
    "options": [
      "1",
      "0",
      "2",
      "不确定"
    ],
    "answer": 0,
    "output": "1",
    "why": "once:true 让监听器第一次触发后自动移除。",
    "point": "once 适合只处理一次的事件。"
  },
  {
    "id": "z146-js-practice-runtime-051",
    "level": "runtime",
    "title": "var 循环闭包 · 变式 3",
    "prompt": "输出什么？",
    "code": "for(var i=0;i<3;i++){\n  setTimeout(()=>console.log(i),0);\n}",
    "options": [
      "3 3 3",
      "0 1 2",
      "undefined ×3",
      "抛错"
    ],
    "answer": 0,
    "output": "3 3 3",
    "why": "var 只有一个函数作用域变量，回调执行时 i 已经是 3。",
    "point": "需要每次迭代独立变量时用 let。"
  },
  {
    "id": "z146-js-practice-runtime-052",
    "level": "runtime",
    "title": "let 循环闭包 · 变式 3",
    "prompt": "输出什么？",
    "code": "for(let i=0;i<3;i++){\n  setTimeout(()=>console.log(i),0);\n}",
    "options": [
      "3 3 3",
      "0 1 2",
      "undefined ×3",
      "抛错"
    ],
    "answer": 1,
    "output": "0 1 2",
    "why": "let 为每次循环创建新的绑定，回调捕获各自的 i。",
    "point": "let 的块级作用域解决经典闭包坑。"
  },
  {
    "id": "z146-js-practice-runtime-053",
    "level": "runtime",
    "title": "JSON 深拷贝 · 变式 3",
    "prompt": "JSON.parse(JSON.stringify(obj)) 会丢失什么？",
    "options": [
      "Date、undefined、函数等特殊值",
      "所有数字",
      "对象键",
      "数组长度"
    ],
    "answer": 0,
    "output": "Date、undefined、函数等特殊值",
    "why": "JSON 只支持有限类型，Date 会变字符串，undefined/函数会丢。",
    "point": "需要完整深拷贝用 structuredClone。"
  },
  {
    "id": "z146-js-practice-runtime-054",
    "level": "runtime",
    "title": "Promise.all 失败 · 变式 3",
    "prompt": "Promise.all([p1,p2]) 中 p2 reject 后？",
    "options": [
      "永远 pending",
      "等 p1 成功再 reject",
      "返回 p1 的结果",
      "立即 reject"
    ],
    "answer": 3,
    "output": "立即 reject",
    "why": "Promise.all 任一失败就立即 reject，其他结果被忽略。",
    "point": "需要全部结果用 allSettled。"
  },
  {
    "id": "z146-js-practice-runtime-055",
    "level": "runtime",
    "title": "同步、微任务与宏任务的顺序 · 变式 4",
    "prompt": "这段代码的打印顺序是什么？",
    "code": "console.log(\"A\");\nsetTimeout(() => console.log(\"B\"), 0);\nPromise.resolve().then(() => console.log(\"C\"));\nconsole.log(\"D\");",
    "options": [
      "A D C B",
      "A C D B",
      "A D B C",
      "A B C D"
    ],
    "answer": 0,
    "output": "A\nD\nC\nB",
    "why": "先执行全部同步代码 A、D。当前调用栈清空后先清微任务队列，打印 C；setTimeout 的回调属于宏任务，最后打印 B。",
    "point": "一次事件循环：同步代码 → 清空微任务 → 取一个宏任务。"
  },
  {
    "id": "z146-js-practice-runtime-056",
    "level": "runtime",
    "title": "await 把后续代码放到哪里 · 变式 4",
    "prompt": "run() 调用后，控制台顺序是什么？",
    "code": "async function run() {\n  console.log(1);\n  await null;\n  console.log(2);\n}\nrun();\nconsole.log(3);",
    "options": [
      "1 3 2",
      "3 1 2",
      "1 2 并行 3",
      "1 2 3"
    ],
    "answer": 0,
    "output": "1\n3\n2",
    "why": "run 执行到 await 时暂停，把后面的 console.log(2) 放进微任务；同步继续打印 3。调用栈清空后才打印 2。",
    "point": "await 后面的代码是异步续体，不会阻塞外层同步代码。"
  },
  {
    "id": "z146-js-practice-runtime-057",
    "level": "runtime",
    "title": "Promise.all 遇到一个失败 · 变式 4",
    "prompt": "最终会进入哪个回调，打印什么？",
    "code": "Promise.all([\n  Promise.resolve(\"ok\"),\n  Promise.reject(\"boom\")\n]).then(v => console.log(\"then\", v))\n  .catch(e => console.log(\"catch\", e));",
    "options": [
      "catch boom",
      "then [\"ok\", \"boom\"]",
      "什么都不打印",
      "then ok"
    ],
    "answer": 0,
    "output": "catch boom",
    "why": "Promise.all 只要有一个输入 rejected，整个结果就 rejected，并采用第一个失败原因 \"boom\"；then 的成功回调不会执行。",
    "point": "Promise.all 快速失败；要保留部分成功结果用 allSettled。"
  },
  {
    "id": "z146-js-practice-runtime-058",
    "level": "runtime",
    "title": "fetch 404 会走 catch 吗 · 变式 4",
    "prompt": "假设 /missing 返回 404，这段代码打印什么？",
    "code": "fetch(\"/missing\")\n  .then(res => console.log(res.ok))\n  .catch(() => console.log(\"network error\"));",
    "options": [
      "false",
      "network error",
      "抛错未处理",
      "true"
    ],
    "answer": 0,
    "output": "false",
    "why": "fetch 只在网络层失败时 reject。HTTP 404 仍然是一个成功返回的 Response，只是 res.ok 为 false、status 为 404，所以进入 then。",
    "point": "fetch 不会因 4xx/5xx 自动 reject；要自己检查 res.ok。"
  },
  {
    "id": "z146-js-practice-runtime-059",
    "level": "runtime",
    "title": "click() 之后才打印 after 吗 · 变式 4",
    "prompt": "假设 button 已存在，这段输出什么？",
    "code": "button.addEventListener(\"click\", () => console.log(\"click\"));\nbutton.click();\nconsole.log(\"after\");",
    "options": [
      "after click",
      "只打印 click",
      "只打印 after",
      "click after"
    ],
    "answer": 3,
    "output": "click\nafter",
    "why": "button.click() 会同步派发 click 事件，监听器在 click() 返回前执行，所以先打印 click，再执行下一行 after。",
    "point": "DOM 事件派发默认是同步的；异步的是用户真实操作发生的时机。"
  },
  {
    "id": "z146-js-practice-runtime-060",
    "level": "runtime",
    "title": "target 与 currentTarget · 变式 4",
    "prompt": "item 在 list 内部，点击 item 后输出什么？",
    "code": "list.addEventListener(\"click\", (e) => {\n  console.log(e.target.dataset.id, e.currentTarget === list);\n});\nitem.click();",
    "options": [
      "7 false",
      "undefined true",
      "list true",
      "7 true"
    ],
    "answer": 3,
    "output": "7 true",
    "why": "e.target 是实际被点的元素 item，它的 data-id 是 \"7\"；e.currentTarget 是挂监听器的 list，所以比较为 true。",
    "point": "target 是事件源，currentTarget 是当前监听器所在元素；事件委托靠这个区分。"
  },
  {
    "id": "z146-js-practice-runtime-061",
    "level": "runtime",
    "title": "queueMicrotask 排在哪里 · 变式 4",
    "prompt": "这段代码的打印顺序是什么？",
    "code": "queueMicrotask(() => console.log(\"micro\"));\nconsole.log(\"sync\");",
    "options": [
      "sync micro",
      "只打印 sync",
      "只打印 micro",
      "micro sync"
    ],
    "answer": 0,
    "output": "sync\nmicro",
    "why": "同步代码先执行完，queueMicrotask 注册的回调进入微任务队列，等调用栈清空后才执行。",
    "point": "queueMicrotask 与 Promise.then 同属微任务，晚于当前同步代码。"
  },
  {
    "id": "z146-js-practice-runtime-062",
    "level": "runtime",
    "title": "finally 在 then 之前还是之后 · 变式 4",
    "prompt": "这段 Promise 链的打印顺序是什么？",
    "code": "Promise.resolve()\n  .then(() => console.log(\"then\"))\n  .finally(() => console.log(\"finally\"));",
    "options": [
      "then finally",
      "只打印 then",
      "只打印 finally",
      "finally then"
    ],
    "answer": 0,
    "output": "then\nfinally",
    "why": "finally 注册在 then 之后，链式调用会等前一个 then 的回调完成再执行 finally，所以顺序是 then、finally。",
    "point": "finally 不接收成功值，也不改变结果；它用于清理，不用于转换数据。"
  },
  {
    "id": "z146-js-practice-runtime-063",
    "level": "runtime",
    "title": "同步与定时器 · 变式 4",
    "prompt": "输出顺序是？",
    "code": "console.log(\"A\");\nsetTimeout(()=>console.log(\"B\"),0);\nconsole.log(\"C\");",
    "options": [
      "B A C",
      "A B C",
      "C A B",
      "A C B"
    ],
    "answer": 3,
    "output": "A C B",
    "why": "定时器回调进入宏任务队列，同步代码先执行完。",
    "point": "setTimeout 0 也不是立即执行。"
  },
  {
    "id": "z146-js-practice-runtime-064",
    "level": "runtime",
    "title": "Promise 与定时器 · 变式 4",
    "prompt": "输出顺序是？",
    "code": "setTimeout(()=>console.log(\"T\"),0);\nPromise.resolve().then(()=>console.log(\"P\"));\nconsole.log(\"S\");",
    "options": [
      "P S T",
      "S P T",
      "T P S",
      "S T P"
    ],
    "answer": 1,
    "output": "S P T",
    "why": "同步 S 先；微任务 P 在当前轮末尾；宏任务 T 最后。",
    "point": "微任务优先于定时器宏任务。"
  },
  {
    "id": "z146-js-practice-runtime-065",
    "level": "runtime",
    "title": "async 执行顺序 · 变式 4",
    "prompt": "输出顺序是？",
    "code": "async function f(){console.log(\"1\");await null;console.log(\"2\");}\nf();\nconsole.log(\"3\");",
    "options": [
      "3 1 2",
      "1 2 3",
      "1 2 3 同步",
      "1 3 2"
    ],
    "answer": 3,
    "output": "1 3 2",
    "why": "await 后的代码进入微任务，先让出栈，外层 3 先打印。",
    "point": "await 会暂停函数，不阻塞主线程。"
  },
  {
    "id": "z146-js-practice-runtime-066",
    "level": "runtime",
    "title": "事件循环 · 变式 4",
    "prompt": "微任务与宏任务的关系是？",
    "options": [
      "两者完全并发",
      "宏任务先于微任务",
      "微任务只在定时器中",
      "微任务先于下一个宏任务"
    ],
    "answer": 3,
    "output": "微任务先于下一个宏任务",
    "why": "每轮宏任务结束后先清空微任务队列，再取下一个宏任务。",
    "point": "一个宏任务 → 清空微任务 → 下一个宏任务。"
  },
  {
    "id": "z146-js-practice-runtime-067",
    "level": "runtime",
    "title": "fetch 的返回 · 变式 4",
    "prompt": "调用 fetch 后立即得到的是？",
    "options": [
      "字符串",
      "响应 JSON",
      "undefined",
      "一个 Promise"
    ],
    "answer": 3,
    "output": "一个 Promise",
    "why": "fetch 返回 Promise，解析响应还要 await response.json()。",
    "point": "fetch 不会同步返回响应体。"
  },
  {
    "id": "z146-js-practice-runtime-068",
    "level": "runtime",
    "title": "once 监听 · 变式 4",
    "prompt": "按钮被点击两次，回调执行几次？",
    "code": "btn.addEventListener(\"click\", fn, {once:true});",
    "options": [
      "2",
      "0",
      "不确定",
      "1"
    ],
    "answer": 3,
    "output": "1",
    "why": "once:true 让监听器第一次触发后自动移除。",
    "point": "once 适合只处理一次的事件。"
  },
  {
    "id": "z146-js-practice-runtime-069",
    "level": "runtime",
    "title": "var 循环闭包 · 变式 4",
    "prompt": "输出什么？",
    "code": "for(var i=0;i<3;i++){\n  setTimeout(()=>console.log(i),0);\n}",
    "options": [
      "undefined ×3",
      "0 1 2",
      "抛错",
      "3 3 3"
    ],
    "answer": 3,
    "output": "3 3 3",
    "why": "var 只有一个函数作用域变量，回调执行时 i 已经是 3。",
    "point": "需要每次迭代独立变量时用 let。"
  },
  {
    "id": "z146-js-practice-runtime-070",
    "level": "runtime",
    "title": "let 循环闭包 · 变式 4",
    "prompt": "输出什么？",
    "code": "for(let i=0;i<3;i++){\n  setTimeout(()=>console.log(i),0);\n}",
    "options": [
      "undefined ×3",
      "0 1 2",
      "抛错",
      "3 3 3"
    ],
    "answer": 1,
    "output": "0 1 2",
    "why": "let 为每次循环创建新的绑定，回调捕获各自的 i。",
    "point": "let 的块级作用域解决经典闭包坑。"
  },
  {
    "id": "z146-js-practice-runtime-071",
    "level": "runtime",
    "title": "JSON 深拷贝 · 变式 4",
    "prompt": "JSON.parse(JSON.stringify(obj)) 会丢失什么？",
    "options": [
      "对象键",
      "所有数字",
      "数组长度",
      "Date、undefined、函数等特殊值"
    ],
    "answer": 3,
    "output": "Date、undefined、函数等特殊值",
    "why": "JSON 只支持有限类型，Date 会变字符串，undefined/函数会丢。",
    "point": "需要完整深拷贝用 structuredClone。"
  },
  {
    "id": "z146-js-practice-runtime-072",
    "level": "runtime",
    "title": "Promise.all 失败 · 变式 4",
    "prompt": "Promise.all([p1,p2]) 中 p2 reject 后？",
    "options": [
      "立即 reject",
      "返回 p1 的结果",
      "等 p1 成功再 reject",
      "永远 pending"
    ],
    "answer": 0,
    "output": "立即 reject",
    "why": "Promise.all 任一失败就立即 reject，其他结果被忽略。",
    "point": "需要全部结果用 allSettled。"
  },
  {
    "id": "z146-js-practice-runtime-073",
    "level": "runtime",
    "title": "同步、微任务与宏任务的顺序 · 变式 5",
    "prompt": "这段代码的打印顺序是什么？",
    "code": "console.log(\"A\");\nsetTimeout(() => console.log(\"B\"), 0);\nPromise.resolve().then(() => console.log(\"C\"));\nconsole.log(\"D\");",
    "options": [
      "A C D B",
      "A D B C",
      "A D C B",
      "A B C D"
    ],
    "answer": 2,
    "output": "A\nD\nC\nB",
    "why": "先执行全部同步代码 A、D。当前调用栈清空后先清微任务队列，打印 C；setTimeout 的回调属于宏任务，最后打印 B。",
    "point": "一次事件循环：同步代码 → 清空微任务 → 取一个宏任务。"
  },
  {
    "id": "z146-js-practice-runtime-074",
    "level": "runtime",
    "title": "await 把后续代码放到哪里 · 变式 5",
    "prompt": "run() 调用后，控制台顺序是什么？",
    "code": "async function run() {\n  console.log(1);\n  await null;\n  console.log(2);\n}\nrun();\nconsole.log(3);",
    "options": [
      "3 1 2",
      "1 2 并行 3",
      "1 3 2",
      "1 2 3"
    ],
    "answer": 2,
    "output": "1\n3\n2",
    "why": "run 执行到 await 时暂停，把后面的 console.log(2) 放进微任务；同步继续打印 3。调用栈清空后才打印 2。",
    "point": "await 后面的代码是异步续体，不会阻塞外层同步代码。"
  },
  {
    "id": "z146-js-practice-runtime-075",
    "level": "runtime",
    "title": "Promise.all 遇到一个失败 · 变式 5",
    "prompt": "最终会进入哪个回调，打印什么？",
    "code": "Promise.all([\n  Promise.resolve(\"ok\"),\n  Promise.reject(\"boom\")\n]).then(v => console.log(\"then\", v))\n  .catch(e => console.log(\"catch\", e));",
    "options": [
      "then [\"ok\", \"boom\"]",
      "什么都不打印",
      "catch boom",
      "then ok"
    ],
    "answer": 2,
    "output": "catch boom",
    "why": "Promise.all 只要有一个输入 rejected，整个结果就 rejected，并采用第一个失败原因 \"boom\"；then 的成功回调不会执行。",
    "point": "Promise.all 快速失败；要保留部分成功结果用 allSettled。"
  },
  {
    "id": "z146-js-practice-runtime-076",
    "level": "runtime",
    "title": "fetch 404 会走 catch 吗 · 变式 5",
    "prompt": "假设 /missing 返回 404，这段代码打印什么？",
    "code": "fetch(\"/missing\")\n  .then(res => console.log(res.ok))\n  .catch(() => console.log(\"network error\"));",
    "options": [
      "network error",
      "抛错未处理",
      "false",
      "true"
    ],
    "answer": 2,
    "output": "false",
    "why": "fetch 只在网络层失败时 reject。HTTP 404 仍然是一个成功返回的 Response，只是 res.ok 为 false、status 为 404，所以进入 then。",
    "point": "fetch 不会因 4xx/5xx 自动 reject；要自己检查 res.ok。"
  },
  {
    "id": "z146-js-practice-runtime-077",
    "level": "runtime",
    "title": "click() 之后才打印 after 吗 · 变式 5",
    "prompt": "假设 button 已存在，这段输出什么？",
    "code": "button.addEventListener(\"click\", () => console.log(\"click\"));\nbutton.click();\nconsole.log(\"after\");",
    "options": [
      "只打印 click",
      "只打印 after",
      "after click",
      "click after"
    ],
    "answer": 3,
    "output": "click\nafter",
    "why": "button.click() 会同步派发 click 事件，监听器在 click() 返回前执行，所以先打印 click，再执行下一行 after。",
    "point": "DOM 事件派发默认是同步的；异步的是用户真实操作发生的时机。"
  },
  {
    "id": "z146-js-practice-runtime-078",
    "level": "runtime",
    "title": "target 与 currentTarget · 变式 5",
    "prompt": "item 在 list 内部，点击 item 后输出什么？",
    "code": "list.addEventListener(\"click\", (e) => {\n  console.log(e.target.dataset.id, e.currentTarget === list);\n});\nitem.click();",
    "options": [
      "undefined true",
      "list true",
      "7 false",
      "7 true"
    ],
    "answer": 3,
    "output": "7 true",
    "why": "e.target 是实际被点的元素 item，它的 data-id 是 \"7\"；e.currentTarget 是挂监听器的 list，所以比较为 true。",
    "point": "target 是事件源，currentTarget 是当前监听器所在元素；事件委托靠这个区分。"
  },
  {
    "id": "z146-js-practice-runtime-079",
    "level": "runtime",
    "title": "queueMicrotask 排在哪里 · 变式 5",
    "prompt": "这段代码的打印顺序是什么？",
    "code": "queueMicrotask(() => console.log(\"micro\"));\nconsole.log(\"sync\");",
    "options": [
      "只打印 sync",
      "只打印 micro",
      "sync micro",
      "micro sync"
    ],
    "answer": 2,
    "output": "sync\nmicro",
    "why": "同步代码先执行完，queueMicrotask 注册的回调进入微任务队列，等调用栈清空后才执行。",
    "point": "queueMicrotask 与 Promise.then 同属微任务，晚于当前同步代码。"
  },
  {
    "id": "z146-js-practice-runtime-080",
    "level": "runtime",
    "title": "finally 在 then 之前还是之后 · 变式 5",
    "prompt": "这段 Promise 链的打印顺序是什么？",
    "code": "Promise.resolve()\n  .then(() => console.log(\"then\"))\n  .finally(() => console.log(\"finally\"));",
    "options": [
      "只打印 then",
      "只打印 finally",
      "then finally",
      "finally then"
    ],
    "answer": 2,
    "output": "then\nfinally",
    "why": "finally 注册在 then 之后，链式调用会等前一个 then 的回调完成再执行 finally，所以顺序是 then、finally。",
    "point": "finally 不接收成功值，也不改变结果；它用于清理，不用于转换数据。"
  },
  {
    "id": "z146-js-practice-runtime-081",
    "level": "runtime",
    "title": "同步与定时器 · 变式 5",
    "prompt": "输出顺序是？",
    "code": "console.log(\"A\");\nsetTimeout(()=>console.log(\"B\"),0);\nconsole.log(\"C\");",
    "options": [
      "C A B",
      "B A C",
      "A B C",
      "A C B"
    ],
    "answer": 3,
    "output": "A C B",
    "why": "定时器回调进入宏任务队列，同步代码先执行完。",
    "point": "setTimeout 0 也不是立即执行。"
  },
  {
    "id": "z146-js-practice-runtime-082",
    "level": "runtime",
    "title": "Promise 与定时器 · 变式 5",
    "prompt": "输出顺序是？",
    "code": "setTimeout(()=>console.log(\"T\"),0);\nPromise.resolve().then(()=>console.log(\"P\"));\nconsole.log(\"S\");",
    "options": [
      "T P S",
      "P S T",
      "S P T",
      "S T P"
    ],
    "answer": 2,
    "output": "S P T",
    "why": "同步 S 先；微任务 P 在当前轮末尾；宏任务 T 最后。",
    "point": "微任务优先于定时器宏任务。"
  },
  {
    "id": "z146-js-practice-runtime-083",
    "level": "runtime",
    "title": "async 执行顺序 · 变式 5",
    "prompt": "输出顺序是？",
    "code": "async function f(){console.log(\"1\");await null;console.log(\"2\");}\nf();\nconsole.log(\"3\");",
    "options": [
      "1 2 3 同步",
      "3 1 2",
      "1 2 3",
      "1 3 2"
    ],
    "answer": 3,
    "output": "1 3 2",
    "why": "await 后的代码进入微任务，先让出栈，外层 3 先打印。",
    "point": "await 会暂停函数，不阻塞主线程。"
  },
  {
    "id": "z146-js-practice-runtime-084",
    "level": "runtime",
    "title": "事件循环 · 变式 5",
    "prompt": "微任务与宏任务的关系是？",
    "options": [
      "微任务只在定时器中",
      "两者完全并发",
      "宏任务先于微任务",
      "微任务先于下一个宏任务"
    ],
    "answer": 3,
    "output": "微任务先于下一个宏任务",
    "why": "每轮宏任务结束后先清空微任务队列，再取下一个宏任务。",
    "point": "一个宏任务 → 清空微任务 → 下一个宏任务。"
  },
  {
    "id": "z146-js-practice-runtime-085",
    "level": "runtime",
    "title": "fetch 的返回 · 变式 5",
    "prompt": "调用 fetch 后立即得到的是？",
    "options": [
      "undefined",
      "字符串",
      "响应 JSON",
      "一个 Promise"
    ],
    "answer": 3,
    "output": "一个 Promise",
    "why": "fetch 返回 Promise，解析响应还要 await response.json()。",
    "point": "fetch 不会同步返回响应体。"
  },
  {
    "id": "z146-js-practice-runtime-086",
    "level": "runtime",
    "title": "once 监听 · 变式 5",
    "prompt": "按钮被点击两次，回调执行几次？",
    "code": "btn.addEventListener(\"click\", fn, {once:true});",
    "options": [
      "不确定",
      "2",
      "0",
      "1"
    ],
    "answer": 3,
    "output": "1",
    "why": "once:true 让监听器第一次触发后自动移除。",
    "point": "once 适合只处理一次的事件。"
  },
  {
    "id": "z146-js-practice-runtime-087",
    "level": "runtime",
    "title": "var 循环闭包 · 变式 5",
    "prompt": "输出什么？",
    "code": "for(var i=0;i<3;i++){\n  setTimeout(()=>console.log(i),0);\n}",
    "options": [
      "抛错",
      "undefined ×3",
      "0 1 2",
      "3 3 3"
    ],
    "answer": 3,
    "output": "3 3 3",
    "why": "var 只有一个函数作用域变量，回调执行时 i 已经是 3。",
    "point": "需要每次迭代独立变量时用 let。"
  },
  {
    "id": "z146-js-practice-runtime-088",
    "level": "runtime",
    "title": "let 循环闭包 · 变式 5",
    "prompt": "输出什么？",
    "code": "for(let i=0;i<3;i++){\n  setTimeout(()=>console.log(i),0);\n}",
    "options": [
      "抛错",
      "undefined ×3",
      "0 1 2",
      "3 3 3"
    ],
    "answer": 2,
    "output": "0 1 2",
    "why": "let 为每次循环创建新的绑定，回调捕获各自的 i。",
    "point": "let 的块级作用域解决经典闭包坑。"
  },
  {
    "id": "z146-js-practice-runtime-089",
    "level": "runtime",
    "title": "JSON 深拷贝 · 变式 5",
    "prompt": "JSON.parse(JSON.stringify(obj)) 会丢失什么？",
    "options": [
      "数组长度",
      "对象键",
      "所有数字",
      "Date、undefined、函数等特殊值"
    ],
    "answer": 3,
    "output": "Date、undefined、函数等特殊值",
    "why": "JSON 只支持有限类型，Date 会变字符串，undefined/函数会丢。",
    "point": "需要完整深拷贝用 structuredClone。"
  },
  {
    "id": "z146-js-practice-runtime-090",
    "level": "runtime",
    "title": "Promise.all 失败 · 变式 5",
    "prompt": "Promise.all([p1,p2]) 中 p2 reject 后？",
    "options": [
      "立即 reject",
      "永远 pending",
      "返回 p1 的结果",
      "等 p1 成功再 reject"
    ],
    "answer": 0,
    "output": "立即 reject",
    "why": "Promise.all 任一失败就立即 reject，其他结果被忽略。",
    "point": "需要全部结果用 allSettled。"
  },
  {
    "id": "z146-js-practice-runtime-091",
    "level": "runtime",
    "title": "同步、微任务与宏任务的顺序 · 变式 6",
    "prompt": "这段代码的打印顺序是什么？",
    "code": "console.log(\"A\");\nsetTimeout(() => console.log(\"B\"), 0);\nPromise.resolve().then(() => console.log(\"C\"));\nconsole.log(\"D\");",
    "options": [
      "A D C B",
      "A B C D",
      "A C D B",
      "A D B C"
    ],
    "answer": 0,
    "output": "A\nD\nC\nB",
    "why": "先执行全部同步代码 A、D。当前调用栈清空后先清微任务队列，打印 C；setTimeout 的回调属于宏任务，最后打印 B。",
    "point": "一次事件循环：同步代码 → 清空微任务 → 取一个宏任务。"
  },
  {
    "id": "z146-js-practice-runtime-092",
    "level": "runtime",
    "title": "await 把后续代码放到哪里 · 变式 6",
    "prompt": "run() 调用后，控制台顺序是什么？",
    "code": "async function run() {\n  console.log(1);\n  await null;\n  console.log(2);\n}\nrun();\nconsole.log(3);",
    "options": [
      "1 3 2",
      "1 2 3",
      "3 1 2",
      "1 2 并行 3"
    ],
    "answer": 0,
    "output": "1\n3\n2",
    "why": "run 执行到 await 时暂停，把后面的 console.log(2) 放进微任务；同步继续打印 3。调用栈清空后才打印 2。",
    "point": "await 后面的代码是异步续体，不会阻塞外层同步代码。"
  },
  {
    "id": "z146-js-practice-runtime-093",
    "level": "runtime",
    "title": "Promise.all 遇到一个失败 · 变式 6",
    "prompt": "最终会进入哪个回调，打印什么？",
    "code": "Promise.all([\n  Promise.resolve(\"ok\"),\n  Promise.reject(\"boom\")\n]).then(v => console.log(\"then\", v))\n  .catch(e => console.log(\"catch\", e));",
    "options": [
      "catch boom",
      "then ok",
      "then [\"ok\", \"boom\"]",
      "什么都不打印"
    ],
    "answer": 0,
    "output": "catch boom",
    "why": "Promise.all 只要有一个输入 rejected，整个结果就 rejected，并采用第一个失败原因 \"boom\"；then 的成功回调不会执行。",
    "point": "Promise.all 快速失败；要保留部分成功结果用 allSettled。"
  },
  {
    "id": "z146-js-practice-runtime-094",
    "level": "runtime",
    "title": "fetch 404 会走 catch 吗 · 变式 6",
    "prompt": "假设 /missing 返回 404，这段代码打印什么？",
    "code": "fetch(\"/missing\")\n  .then(res => console.log(res.ok))\n  .catch(() => console.log(\"network error\"));",
    "options": [
      "false",
      "true",
      "network error",
      "抛错未处理"
    ],
    "answer": 0,
    "output": "false",
    "why": "fetch 只在网络层失败时 reject。HTTP 404 仍然是一个成功返回的 Response，只是 res.ok 为 false、status 为 404，所以进入 then。",
    "point": "fetch 不会因 4xx/5xx 自动 reject；要自己检查 res.ok。"
  },
  {
    "id": "z146-js-practice-runtime-095",
    "level": "runtime",
    "title": "click() 之后才打印 after 吗 · 变式 6",
    "prompt": "假设 button 已存在，这段输出什么？",
    "code": "button.addEventListener(\"click\", () => console.log(\"click\"));\nbutton.click();\nconsole.log(\"after\");",
    "options": [
      "after click",
      "click after",
      "只打印 click",
      "只打印 after"
    ],
    "answer": 1,
    "output": "click\nafter",
    "why": "button.click() 会同步派发 click 事件，监听器在 click() 返回前执行，所以先打印 click，再执行下一行 after。",
    "point": "DOM 事件派发默认是同步的；异步的是用户真实操作发生的时机。"
  },
  {
    "id": "z146-js-practice-runtime-096",
    "level": "runtime",
    "title": "target 与 currentTarget · 变式 6",
    "prompt": "item 在 list 内部，点击 item 后输出什么？",
    "code": "list.addEventListener(\"click\", (e) => {\n  console.log(e.target.dataset.id, e.currentTarget === list);\n});\nitem.click();",
    "options": [
      "7 false",
      "7 true",
      "undefined true",
      "list true"
    ],
    "answer": 1,
    "output": "7 true",
    "why": "e.target 是实际被点的元素 item，它的 data-id 是 \"7\"；e.currentTarget 是挂监听器的 list，所以比较为 true。",
    "point": "target 是事件源，currentTarget 是当前监听器所在元素；事件委托靠这个区分。"
  },
  {
    "id": "z146-js-practice-runtime-097",
    "level": "runtime",
    "title": "queueMicrotask 排在哪里 · 变式 6",
    "prompt": "这段代码的打印顺序是什么？",
    "code": "queueMicrotask(() => console.log(\"micro\"));\nconsole.log(\"sync\");",
    "options": [
      "sync micro",
      "micro sync",
      "只打印 sync",
      "只打印 micro"
    ],
    "answer": 0,
    "output": "sync\nmicro",
    "why": "同步代码先执行完，queueMicrotask 注册的回调进入微任务队列，等调用栈清空后才执行。",
    "point": "queueMicrotask 与 Promise.then 同属微任务，晚于当前同步代码。"
  },
  {
    "id": "z146-js-practice-runtime-098",
    "level": "runtime",
    "title": "finally 在 then 之前还是之后 · 变式 6",
    "prompt": "这段 Promise 链的打印顺序是什么？",
    "code": "Promise.resolve()\n  .then(() => console.log(\"then\"))\n  .finally(() => console.log(\"finally\"));",
    "options": [
      "then finally",
      "finally then",
      "只打印 then",
      "只打印 finally"
    ],
    "answer": 0,
    "output": "then\nfinally",
    "why": "finally 注册在 then 之后，链式调用会等前一个 then 的回调完成再执行 finally，所以顺序是 then、finally。",
    "point": "finally 不接收成功值，也不改变结果；它用于清理，不用于转换数据。"
  },
  {
    "id": "z146-js-practice-runtime-099",
    "level": "runtime",
    "title": "同步与定时器 · 变式 6",
    "prompt": "输出顺序是？",
    "code": "console.log(\"A\");\nsetTimeout(()=>console.log(\"B\"),0);\nconsole.log(\"C\");",
    "options": [
      "A C B",
      "A B C",
      "C A B",
      "B A C"
    ],
    "answer": 0,
    "output": "A C B",
    "why": "定时器回调进入宏任务队列，同步代码先执行完。",
    "point": "setTimeout 0 也不是立即执行。"
  },
  {
    "id": "z146-js-practice-runtime-100",
    "level": "runtime",
    "title": "Promise 与定时器 · 变式 6",
    "prompt": "输出顺序是？",
    "code": "setTimeout(()=>console.log(\"T\"),0);\nPromise.resolve().then(()=>console.log(\"P\"));\nconsole.log(\"S\");",
    "options": [
      "S T P",
      "S P T",
      "T P S",
      "P S T"
    ],
    "answer": 1,
    "output": "S P T",
    "why": "同步 S 先；微任务 P 在当前轮末尾；宏任务 T 最后。",
    "point": "微任务优先于定时器宏任务。"
  },
  {
    "id": "z146-js-practice-runtime-101",
    "level": "runtime",
    "title": "async 执行顺序 · 变式 6",
    "prompt": "输出顺序是？",
    "code": "async function f(){console.log(\"1\");await null;console.log(\"2\");}\nf();\nconsole.log(\"3\");",
    "options": [
      "1 3 2",
      "1 2 3",
      "1 2 3 同步",
      "3 1 2"
    ],
    "answer": 0,
    "output": "1 3 2",
    "why": "await 后的代码进入微任务，先让出栈，外层 3 先打印。",
    "point": "await 会暂停函数，不阻塞主线程。"
  },
  {
    "id": "z146-js-practice-runtime-102",
    "level": "runtime",
    "title": "事件循环 · 变式 6",
    "prompt": "微任务与宏任务的关系是？",
    "options": [
      "微任务先于下一个宏任务",
      "宏任务先于微任务",
      "微任务只在定时器中",
      "两者完全并发"
    ],
    "answer": 0,
    "output": "微任务先于下一个宏任务",
    "why": "每轮宏任务结束后先清空微任务队列，再取下一个宏任务。",
    "point": "一个宏任务 → 清空微任务 → 下一个宏任务。"
  },
  {
    "id": "z146-js-practice-runtime-103",
    "level": "runtime",
    "title": "fetch 的返回 · 变式 6",
    "prompt": "调用 fetch 后立即得到的是？",
    "options": [
      "一个 Promise",
      "响应 JSON",
      "undefined",
      "字符串"
    ],
    "answer": 0,
    "output": "一个 Promise",
    "why": "fetch 返回 Promise，解析响应还要 await response.json()。",
    "point": "fetch 不会同步返回响应体。"
  },
  {
    "id": "z146-js-practice-runtime-104",
    "level": "runtime",
    "title": "once 监听 · 变式 6",
    "prompt": "按钮被点击两次，回调执行几次？",
    "code": "btn.addEventListener(\"click\", fn, {once:true});",
    "options": [
      "1",
      "0",
      "不确定",
      "2"
    ],
    "answer": 0,
    "output": "1",
    "why": "once:true 让监听器第一次触发后自动移除。",
    "point": "once 适合只处理一次的事件。"
  },
  {
    "id": "z146-js-practice-runtime-105",
    "level": "runtime",
    "title": "var 循环闭包 · 变式 6",
    "prompt": "输出什么？",
    "code": "for(var i=0;i<3;i++){\n  setTimeout(()=>console.log(i),0);\n}",
    "options": [
      "3 3 3",
      "0 1 2",
      "抛错",
      "undefined ×3"
    ],
    "answer": 0,
    "output": "3 3 3",
    "why": "var 只有一个函数作用域变量，回调执行时 i 已经是 3。",
    "point": "需要每次迭代独立变量时用 let。"
  },
  {
    "id": "z146-js-practice-runtime-106",
    "level": "runtime",
    "title": "let 循环闭包 · 变式 6",
    "prompt": "输出什么？",
    "code": "for(let i=0;i<3;i++){\n  setTimeout(()=>console.log(i),0);\n}",
    "options": [
      "3 3 3",
      "0 1 2",
      "抛错",
      "undefined ×3"
    ],
    "answer": 1,
    "output": "0 1 2",
    "why": "let 为每次循环创建新的绑定，回调捕获各自的 i。",
    "point": "let 的块级作用域解决经典闭包坑。"
  },
  {
    "id": "z146-js-practice-runtime-107",
    "level": "runtime",
    "title": "JSON 深拷贝 · 变式 6",
    "prompt": "JSON.parse(JSON.stringify(obj)) 会丢失什么？",
    "options": [
      "Date、undefined、函数等特殊值",
      "所有数字",
      "数组长度",
      "对象键"
    ],
    "answer": 0,
    "output": "Date、undefined、函数等特殊值",
    "why": "JSON 只支持有限类型，Date 会变字符串，undefined/函数会丢。",
    "point": "需要完整深拷贝用 structuredClone。"
  },
  {
    "id": "z146-js-practice-runtime-108",
    "level": "runtime",
    "title": "Promise.all 失败 · 变式 6",
    "prompt": "Promise.all([p1,p2]) 中 p2 reject 后？",
    "options": [
      "返回 p1 的结果",
      "等 p1 成功再 reject",
      "立即 reject",
      "永远 pending"
    ],
    "answer": 2,
    "output": "立即 reject",
    "why": "Promise.all 任一失败就立即 reject，其他结果被忽略。",
    "point": "需要全部结果用 allSettled。"
  },
  {
    "id": "z146-js-practice-runtime-109",
    "level": "runtime",
    "title": "同步、微任务与宏任务的顺序 · 变式 7",
    "prompt": "这段代码的打印顺序是什么？",
    "code": "console.log(\"A\");\nsetTimeout(() => console.log(\"B\"), 0);\nPromise.resolve().then(() => console.log(\"C\"));\nconsole.log(\"D\");",
    "options": [
      "A C D B",
      "A D C B",
      "A B C D",
      "A D B C"
    ],
    "answer": 1,
    "output": "A\nD\nC\nB",
    "why": "先执行全部同步代码 A、D。当前调用栈清空后先清微任务队列，打印 C；setTimeout 的回调属于宏任务，最后打印 B。",
    "point": "一次事件循环：同步代码 → 清空微任务 → 取一个宏任务。"
  },
  {
    "id": "z146-js-practice-runtime-110",
    "level": "runtime",
    "title": "await 把后续代码放到哪里 · 变式 7",
    "prompt": "run() 调用后，控制台顺序是什么？",
    "code": "async function run() {\n  console.log(1);\n  await null;\n  console.log(2);\n}\nrun();\nconsole.log(3);",
    "options": [
      "3 1 2",
      "1 3 2",
      "1 2 3",
      "1 2 并行 3"
    ],
    "answer": 1,
    "output": "1\n3\n2",
    "why": "run 执行到 await 时暂停，把后面的 console.log(2) 放进微任务；同步继续打印 3。调用栈清空后才打印 2。",
    "point": "await 后面的代码是异步续体，不会阻塞外层同步代码。"
  },
  {
    "id": "z146-js-practice-runtime-111",
    "level": "runtime",
    "title": "Promise.all 遇到一个失败 · 变式 7",
    "prompt": "最终会进入哪个回调，打印什么？",
    "code": "Promise.all([\n  Promise.resolve(\"ok\"),\n  Promise.reject(\"boom\")\n]).then(v => console.log(\"then\", v))\n  .catch(e => console.log(\"catch\", e));",
    "options": [
      "then [\"ok\", \"boom\"]",
      "catch boom",
      "then ok",
      "什么都不打印"
    ],
    "answer": 1,
    "output": "catch boom",
    "why": "Promise.all 只要有一个输入 rejected，整个结果就 rejected，并采用第一个失败原因 \"boom\"；then 的成功回调不会执行。",
    "point": "Promise.all 快速失败；要保留部分成功结果用 allSettled。"
  },
  {
    "id": "z146-js-practice-runtime-112",
    "level": "runtime",
    "title": "fetch 404 会走 catch 吗 · 变式 7",
    "prompt": "假设 /missing 返回 404，这段代码打印什么？",
    "code": "fetch(\"/missing\")\n  .then(res => console.log(res.ok))\n  .catch(() => console.log(\"network error\"));",
    "options": [
      "network error",
      "false",
      "true",
      "抛错未处理"
    ],
    "answer": 1,
    "output": "false",
    "why": "fetch 只在网络层失败时 reject。HTTP 404 仍然是一个成功返回的 Response，只是 res.ok 为 false、status 为 404，所以进入 then。",
    "point": "fetch 不会因 4xx/5xx 自动 reject；要自己检查 res.ok。"
  },
  {
    "id": "z146-js-practice-runtime-113",
    "level": "runtime",
    "title": "click() 之后才打印 after 吗 · 变式 7",
    "prompt": "假设 button 已存在，这段输出什么？",
    "code": "button.addEventListener(\"click\", () => console.log(\"click\"));\nbutton.click();\nconsole.log(\"after\");",
    "options": [
      "只打印 click",
      "after click",
      "click after",
      "只打印 after"
    ],
    "answer": 2,
    "output": "click\nafter",
    "why": "button.click() 会同步派发 click 事件，监听器在 click() 返回前执行，所以先打印 click，再执行下一行 after。",
    "point": "DOM 事件派发默认是同步的；异步的是用户真实操作发生的时机。"
  },
  {
    "id": "z146-js-practice-runtime-114",
    "level": "runtime",
    "title": "target 与 currentTarget · 变式 7",
    "prompt": "item 在 list 内部，点击 item 后输出什么？",
    "code": "list.addEventListener(\"click\", (e) => {\n  console.log(e.target.dataset.id, e.currentTarget === list);\n});\nitem.click();",
    "options": [
      "undefined true",
      "7 false",
      "7 true",
      "list true"
    ],
    "answer": 2,
    "output": "7 true",
    "why": "e.target 是实际被点的元素 item，它的 data-id 是 \"7\"；e.currentTarget 是挂监听器的 list，所以比较为 true。",
    "point": "target 是事件源，currentTarget 是当前监听器所在元素；事件委托靠这个区分。"
  },
  {
    "id": "z146-js-practice-runtime-115",
    "level": "runtime",
    "title": "queueMicrotask 排在哪里 · 变式 7",
    "prompt": "这段代码的打印顺序是什么？",
    "code": "queueMicrotask(() => console.log(\"micro\"));\nconsole.log(\"sync\");",
    "options": [
      "只打印 sync",
      "sync micro",
      "micro sync",
      "只打印 micro"
    ],
    "answer": 1,
    "output": "sync\nmicro",
    "why": "同步代码先执行完，queueMicrotask 注册的回调进入微任务队列，等调用栈清空后才执行。",
    "point": "queueMicrotask 与 Promise.then 同属微任务，晚于当前同步代码。"
  },
  {
    "id": "z146-js-practice-runtime-116",
    "level": "runtime",
    "title": "finally 在 then 之前还是之后 · 变式 7",
    "prompt": "这段 Promise 链的打印顺序是什么？",
    "code": "Promise.resolve()\n  .then(() => console.log(\"then\"))\n  .finally(() => console.log(\"finally\"));",
    "options": [
      "只打印 then",
      "then finally",
      "finally then",
      "只打印 finally"
    ],
    "answer": 1,
    "output": "then\nfinally",
    "why": "finally 注册在 then 之后，链式调用会等前一个 then 的回调完成再执行 finally，所以顺序是 then、finally。",
    "point": "finally 不接收成功值，也不改变结果；它用于清理，不用于转换数据。"
  },
  {
    "id": "z146-js-practice-runtime-117",
    "level": "runtime",
    "title": "同步与定时器 · 变式 7",
    "prompt": "输出顺序是？",
    "code": "console.log(\"A\");\nsetTimeout(()=>console.log(\"B\"),0);\nconsole.log(\"C\");",
    "options": [
      "A B C",
      "C A B",
      "B A C",
      "A C B"
    ],
    "answer": 3,
    "output": "A C B",
    "why": "定时器回调进入宏任务队列，同步代码先执行完。",
    "point": "setTimeout 0 也不是立即执行。"
  },
  {
    "id": "z146-js-practice-runtime-118",
    "level": "runtime",
    "title": "Promise 与定时器 · 变式 7",
    "prompt": "输出顺序是？",
    "code": "setTimeout(()=>console.log(\"T\"),0);\nPromise.resolve().then(()=>console.log(\"P\"));\nconsole.log(\"S\");",
    "options": [
      "S P T",
      "T P S",
      "P S T",
      "S T P"
    ],
    "answer": 0,
    "output": "S P T",
    "why": "同步 S 先；微任务 P 在当前轮末尾；宏任务 T 最后。",
    "point": "微任务优先于定时器宏任务。"
  },
  {
    "id": "z146-js-practice-runtime-119",
    "level": "runtime",
    "title": "async 执行顺序 · 变式 7",
    "prompt": "输出顺序是？",
    "code": "async function f(){console.log(\"1\");await null;console.log(\"2\");}\nf();\nconsole.log(\"3\");",
    "options": [
      "1 2 3",
      "1 2 3 同步",
      "3 1 2",
      "1 3 2"
    ],
    "answer": 3,
    "output": "1 3 2",
    "why": "await 后的代码进入微任务，先让出栈，外层 3 先打印。",
    "point": "await 会暂停函数，不阻塞主线程。"
  },
  {
    "id": "z146-js-practice-runtime-120",
    "level": "runtime",
    "title": "事件循环 · 变式 7",
    "prompt": "微任务与宏任务的关系是？",
    "options": [
      "宏任务先于微任务",
      "微任务只在定时器中",
      "两者完全并发",
      "微任务先于下一个宏任务"
    ],
    "answer": 3,
    "output": "微任务先于下一个宏任务",
    "why": "每轮宏任务结束后先清空微任务队列，再取下一个宏任务。",
    "point": "一个宏任务 → 清空微任务 → 下一个宏任务。"
  },
  {
    "id": "z146-js-practice-runtime-121",
    "level": "runtime",
    "title": "fetch 的返回 · 变式 7",
    "prompt": "调用 fetch 后立即得到的是？",
    "options": [
      "响应 JSON",
      "undefined",
      "字符串",
      "一个 Promise"
    ],
    "answer": 3,
    "output": "一个 Promise",
    "why": "fetch 返回 Promise，解析响应还要 await response.json()。",
    "point": "fetch 不会同步返回响应体。"
  },
  {
    "id": "z146-js-practice-runtime-122",
    "level": "runtime",
    "title": "once 监听 · 变式 7",
    "prompt": "按钮被点击两次，回调执行几次？",
    "code": "btn.addEventListener(\"click\", fn, {once:true});",
    "options": [
      "0",
      "不确定",
      "2",
      "1"
    ],
    "answer": 3,
    "output": "1",
    "why": "once:true 让监听器第一次触发后自动移除。",
    "point": "once 适合只处理一次的事件。"
  },
  {
    "id": "z146-js-practice-runtime-123",
    "level": "runtime",
    "title": "var 循环闭包 · 变式 7",
    "prompt": "输出什么？",
    "code": "for(var i=0;i<3;i++){\n  setTimeout(()=>console.log(i),0);\n}",
    "options": [
      "0 1 2",
      "抛错",
      "undefined ×3",
      "3 3 3"
    ],
    "answer": 3,
    "output": "3 3 3",
    "why": "var 只有一个函数作用域变量，回调执行时 i 已经是 3。",
    "point": "需要每次迭代独立变量时用 let。"
  },
  {
    "id": "z146-js-practice-runtime-124",
    "level": "runtime",
    "title": "let 循环闭包 · 变式 7",
    "prompt": "输出什么？",
    "code": "for(let i=0;i<3;i++){\n  setTimeout(()=>console.log(i),0);\n}",
    "options": [
      "0 1 2",
      "抛错",
      "undefined ×3",
      "3 3 3"
    ],
    "answer": 0,
    "output": "0 1 2",
    "why": "let 为每次循环创建新的绑定，回调捕获各自的 i。",
    "point": "let 的块级作用域解决经典闭包坑。"
  },
  {
    "id": "z146-js-practice-runtime-125",
    "level": "runtime",
    "title": "JSON 深拷贝 · 变式 7",
    "prompt": "JSON.parse(JSON.stringify(obj)) 会丢失什么？",
    "options": [
      "所有数字",
      "数组长度",
      "对象键",
      "Date、undefined、函数等特殊值"
    ],
    "answer": 3,
    "output": "Date、undefined、函数等特殊值",
    "why": "JSON 只支持有限类型，Date 会变字符串，undefined/函数会丢。",
    "point": "需要完整深拷贝用 structuredClone。"
  },
  {
    "id": "z146-js-practice-runtime-126",
    "level": "runtime",
    "title": "Promise.all 失败 · 变式 7",
    "prompt": "Promise.all([p1,p2]) 中 p2 reject 后？",
    "options": [
      "立即 reject",
      "永远 pending",
      "返回 p1 的结果",
      "等 p1 成功再 reject"
    ],
    "answer": 0,
    "output": "立即 reject",
    "why": "Promise.all 任一失败就立即 reject，其他结果被忽略。",
    "point": "需要全部结果用 allSettled。"
  },
  {
    "id": "z146-js-practice-runtime-127",
    "level": "runtime",
    "title": "同步、微任务与宏任务的顺序 · 变式 8",
    "prompt": "这段代码的打印顺序是什么？",
    "code": "console.log(\"A\");\nsetTimeout(() => console.log(\"B\"), 0);\nPromise.resolve().then(() => console.log(\"C\"));\nconsole.log(\"D\");",
    "options": [
      "A B C D",
      "A D C B",
      "A D B C",
      "A C D B"
    ],
    "answer": 1,
    "output": "A\nD\nC\nB",
    "why": "先执行全部同步代码 A、D。当前调用栈清空后先清微任务队列，打印 C；setTimeout 的回调属于宏任务，最后打印 B。",
    "point": "一次事件循环：同步代码 → 清空微任务 → 取一个宏任务。"
  },
  {
    "id": "z146-js-practice-runtime-128",
    "level": "runtime",
    "title": "await 把后续代码放到哪里 · 变式 8",
    "prompt": "run() 调用后，控制台顺序是什么？",
    "code": "async function run() {\n  console.log(1);\n  await null;\n  console.log(2);\n}\nrun();\nconsole.log(3);",
    "options": [
      "1 2 3",
      "1 3 2",
      "1 2 并行 3",
      "3 1 2"
    ],
    "answer": 1,
    "output": "1\n3\n2",
    "why": "run 执行到 await 时暂停，把后面的 console.log(2) 放进微任务；同步继续打印 3。调用栈清空后才打印 2。",
    "point": "await 后面的代码是异步续体，不会阻塞外层同步代码。"
  },
  {
    "id": "z146-js-practice-runtime-129",
    "level": "runtime",
    "title": "Promise.all 遇到一个失败 · 变式 8",
    "prompt": "最终会进入哪个回调，打印什么？",
    "code": "Promise.all([\n  Promise.resolve(\"ok\"),\n  Promise.reject(\"boom\")\n]).then(v => console.log(\"then\", v))\n  .catch(e => console.log(\"catch\", e));",
    "options": [
      "then ok",
      "catch boom",
      "什么都不打印",
      "then [\"ok\", \"boom\"]"
    ],
    "answer": 1,
    "output": "catch boom",
    "why": "Promise.all 只要有一个输入 rejected，整个结果就 rejected，并采用第一个失败原因 \"boom\"；then 的成功回调不会执行。",
    "point": "Promise.all 快速失败；要保留部分成功结果用 allSettled。"
  },
  {
    "id": "z146-js-practice-runtime-130",
    "level": "runtime",
    "title": "fetch 404 会走 catch 吗 · 变式 8",
    "prompt": "假设 /missing 返回 404，这段代码打印什么？",
    "code": "fetch(\"/missing\")\n  .then(res => console.log(res.ok))\n  .catch(() => console.log(\"network error\"));",
    "options": [
      "true",
      "false",
      "抛错未处理",
      "network error"
    ],
    "answer": 1,
    "output": "false",
    "why": "fetch 只在网络层失败时 reject。HTTP 404 仍然是一个成功返回的 Response，只是 res.ok 为 false、status 为 404，所以进入 then。",
    "point": "fetch 不会因 4xx/5xx 自动 reject；要自己检查 res.ok。"
  },
  {
    "id": "z146-js-practice-runtime-131",
    "level": "runtime",
    "title": "click() 之后才打印 after 吗 · 变式 8",
    "prompt": "假设 button 已存在，这段输出什么？",
    "code": "button.addEventListener(\"click\", () => console.log(\"click\"));\nbutton.click();\nconsole.log(\"after\");",
    "options": [
      "click after",
      "after click",
      "只打印 after",
      "只打印 click"
    ],
    "answer": 0,
    "output": "click\nafter",
    "why": "button.click() 会同步派发 click 事件，监听器在 click() 返回前执行，所以先打印 click，再执行下一行 after。",
    "point": "DOM 事件派发默认是同步的；异步的是用户真实操作发生的时机。"
  },
  {
    "id": "z146-js-practice-runtime-132",
    "level": "runtime",
    "title": "target 与 currentTarget · 变式 8",
    "prompt": "item 在 list 内部，点击 item 后输出什么？",
    "code": "list.addEventListener(\"click\", (e) => {\n  console.log(e.target.dataset.id, e.currentTarget === list);\n});\nitem.click();",
    "options": [
      "7 true",
      "7 false",
      "list true",
      "undefined true"
    ],
    "answer": 0,
    "output": "7 true",
    "why": "e.target 是实际被点的元素 item，它的 data-id 是 \"7\"；e.currentTarget 是挂监听器的 list，所以比较为 true。",
    "point": "target 是事件源，currentTarget 是当前监听器所在元素；事件委托靠这个区分。"
  },
  {
    "id": "z146-js-practice-runtime-133",
    "level": "runtime",
    "title": "queueMicrotask 排在哪里 · 变式 8",
    "prompt": "这段代码的打印顺序是什么？",
    "code": "queueMicrotask(() => console.log(\"micro\"));\nconsole.log(\"sync\");",
    "options": [
      "micro sync",
      "sync micro",
      "只打印 micro",
      "只打印 sync"
    ],
    "answer": 1,
    "output": "sync\nmicro",
    "why": "同步代码先执行完，queueMicrotask 注册的回调进入微任务队列，等调用栈清空后才执行。",
    "point": "queueMicrotask 与 Promise.then 同属微任务，晚于当前同步代码。"
  },
  {
    "id": "z146-js-practice-runtime-134",
    "level": "runtime",
    "title": "finally 在 then 之前还是之后 · 变式 8",
    "prompt": "这段 Promise 链的打印顺序是什么？",
    "code": "Promise.resolve()\n  .then(() => console.log(\"then\"))\n  .finally(() => console.log(\"finally\"));",
    "options": [
      "finally then",
      "then finally",
      "只打印 finally",
      "只打印 then"
    ],
    "answer": 1,
    "output": "then\nfinally",
    "why": "finally 注册在 then 之后，链式调用会等前一个 then 的回调完成再执行 finally，所以顺序是 then、finally。",
    "point": "finally 不接收成功值，也不改变结果；它用于清理，不用于转换数据。"
  },
  {
    "id": "z146-js-practice-runtime-135",
    "level": "runtime",
    "title": "同步与定时器 · 变式 8",
    "prompt": "输出顺序是？",
    "code": "console.log(\"A\");\nsetTimeout(()=>console.log(\"B\"),0);\nconsole.log(\"C\");",
    "options": [
      "A C B",
      "B A C",
      "C A B",
      "A B C"
    ],
    "answer": 0,
    "output": "A C B",
    "why": "定时器回调进入宏任务队列，同步代码先执行完。",
    "point": "setTimeout 0 也不是立即执行。"
  },
  {
    "id": "z146-js-practice-runtime-136",
    "level": "runtime",
    "title": "Promise 与定时器 · 变式 8",
    "prompt": "输出顺序是？",
    "code": "setTimeout(()=>console.log(\"T\"),0);\nPromise.resolve().then(()=>console.log(\"P\"));\nconsole.log(\"S\");",
    "options": [
      "S T P",
      "P S T",
      "T P S",
      "S P T"
    ],
    "answer": 3,
    "output": "S P T",
    "why": "同步 S 先；微任务 P 在当前轮末尾；宏任务 T 最后。",
    "point": "微任务优先于定时器宏任务。"
  },
  {
    "id": "z146-js-practice-runtime-137",
    "level": "runtime",
    "title": "async 执行顺序 · 变式 8",
    "prompt": "输出顺序是？",
    "code": "async function f(){console.log(\"1\");await null;console.log(\"2\");}\nf();\nconsole.log(\"3\");",
    "options": [
      "1 3 2",
      "3 1 2",
      "1 2 3 同步",
      "1 2 3"
    ],
    "answer": 0,
    "output": "1 3 2",
    "why": "await 后的代码进入微任务，先让出栈，外层 3 先打印。",
    "point": "await 会暂停函数，不阻塞主线程。"
  },
  {
    "id": "z146-js-practice-runtime-138",
    "level": "runtime",
    "title": "事件循环 · 变式 8",
    "prompt": "微任务与宏任务的关系是？",
    "options": [
      "微任务先于下一个宏任务",
      "两者完全并发",
      "微任务只在定时器中",
      "宏任务先于微任务"
    ],
    "answer": 0,
    "output": "微任务先于下一个宏任务",
    "why": "每轮宏任务结束后先清空微任务队列，再取下一个宏任务。",
    "point": "一个宏任务 → 清空微任务 → 下一个宏任务。"
  },
  {
    "id": "z146-js-practice-runtime-139",
    "level": "runtime",
    "title": "fetch 的返回 · 变式 8",
    "prompt": "调用 fetch 后立即得到的是？",
    "options": [
      "一个 Promise",
      "字符串",
      "undefined",
      "响应 JSON"
    ],
    "answer": 0,
    "output": "一个 Promise",
    "why": "fetch 返回 Promise，解析响应还要 await response.json()。",
    "point": "fetch 不会同步返回响应体。"
  },
  {
    "id": "z146-js-practice-runtime-140",
    "level": "runtime",
    "title": "once 监听 · 变式 8",
    "prompt": "按钮被点击两次，回调执行几次？",
    "code": "btn.addEventListener(\"click\", fn, {once:true});",
    "options": [
      "1",
      "2",
      "不确定",
      "0"
    ],
    "answer": 0,
    "output": "1",
    "why": "once:true 让监听器第一次触发后自动移除。",
    "point": "once 适合只处理一次的事件。"
  },
  {
    "id": "z146-js-practice-runtime-141",
    "level": "runtime",
    "title": "var 循环闭包 · 变式 8",
    "prompt": "输出什么？",
    "code": "for(var i=0;i<3;i++){\n  setTimeout(()=>console.log(i),0);\n}",
    "options": [
      "3 3 3",
      "undefined ×3",
      "抛错",
      "0 1 2"
    ],
    "answer": 0,
    "output": "3 3 3",
    "why": "var 只有一个函数作用域变量，回调执行时 i 已经是 3。",
    "point": "需要每次迭代独立变量时用 let。"
  },
  {
    "id": "z146-js-practice-runtime-142",
    "level": "runtime",
    "title": "let 循环闭包 · 变式 8",
    "prompt": "输出什么？",
    "code": "for(let i=0;i<3;i++){\n  setTimeout(()=>console.log(i),0);\n}",
    "options": [
      "3 3 3",
      "undefined ×3",
      "抛错",
      "0 1 2"
    ],
    "answer": 3,
    "output": "0 1 2",
    "why": "let 为每次循环创建新的绑定，回调捕获各自的 i。",
    "point": "let 的块级作用域解决经典闭包坑。"
  },
  {
    "id": "z146-js-practice-runtime-143",
    "level": "runtime",
    "title": "JSON 深拷贝 · 变式 8",
    "prompt": "JSON.parse(JSON.stringify(obj)) 会丢失什么？",
    "options": [
      "Date、undefined、函数等特殊值",
      "对象键",
      "数组长度",
      "所有数字"
    ],
    "answer": 0,
    "output": "Date、undefined、函数等特殊值",
    "why": "JSON 只支持有限类型，Date 会变字符串，undefined/函数会丢。",
    "point": "需要完整深拷贝用 structuredClone。"
  },
  {
    "id": "z146-js-practice-runtime-144",
    "level": "runtime",
    "title": "Promise.all 失败 · 变式 8",
    "prompt": "Promise.all([p1,p2]) 中 p2 reject 后？",
    "options": [
      "等 p1 成功再 reject",
      "永远 pending",
      "立即 reject",
      "返回 p1 的结果"
    ],
    "answer": 2,
    "output": "立即 reject",
    "why": "Promise.all 任一失败就立即 reject，其他结果被忽略。",
    "point": "需要全部结果用 allSettled。"
  },
  {
    "id": "z146-js-practice-runtime-145",
    "level": "runtime",
    "title": "同步、微任务与宏任务的顺序 · 变式 9",
    "prompt": "这段代码的打印顺序是什么？",
    "code": "console.log(\"A\");\nsetTimeout(() => console.log(\"B\"), 0);\nPromise.resolve().then(() => console.log(\"C\"));\nconsole.log(\"D\");",
    "options": [
      "A D B C",
      "A D C B",
      "A C D B",
      "A B C D"
    ],
    "answer": 1,
    "output": "A\nD\nC\nB",
    "why": "先执行全部同步代码 A、D。当前调用栈清空后先清微任务队列，打印 C；setTimeout 的回调属于宏任务，最后打印 B。",
    "point": "一次事件循环：同步代码 → 清空微任务 → 取一个宏任务。"
  },
  {
    "id": "z146-js-practice-runtime-146",
    "level": "runtime",
    "title": "await 把后续代码放到哪里 · 变式 9",
    "prompt": "run() 调用后，控制台顺序是什么？",
    "code": "async function run() {\n  console.log(1);\n  await null;\n  console.log(2);\n}\nrun();\nconsole.log(3);",
    "options": [
      "1 2 并行 3",
      "1 3 2",
      "3 1 2",
      "1 2 3"
    ],
    "answer": 1,
    "output": "1\n3\n2",
    "why": "run 执行到 await 时暂停，把后面的 console.log(2) 放进微任务；同步继续打印 3。调用栈清空后才打印 2。",
    "point": "await 后面的代码是异步续体，不会阻塞外层同步代码。"
  },
  {
    "id": "z146-js-practice-runtime-147",
    "level": "runtime",
    "title": "Promise.all 遇到一个失败 · 变式 9",
    "prompt": "最终会进入哪个回调，打印什么？",
    "code": "Promise.all([\n  Promise.resolve(\"ok\"),\n  Promise.reject(\"boom\")\n]).then(v => console.log(\"then\", v))\n  .catch(e => console.log(\"catch\", e));",
    "options": [
      "什么都不打印",
      "catch boom",
      "then [\"ok\", \"boom\"]",
      "then ok"
    ],
    "answer": 1,
    "output": "catch boom",
    "why": "Promise.all 只要有一个输入 rejected，整个结果就 rejected，并采用第一个失败原因 \"boom\"；then 的成功回调不会执行。",
    "point": "Promise.all 快速失败；要保留部分成功结果用 allSettled。"
  },
  {
    "id": "z146-js-practice-runtime-148",
    "level": "runtime",
    "title": "fetch 404 会走 catch 吗 · 变式 9",
    "prompt": "假设 /missing 返回 404，这段代码打印什么？",
    "code": "fetch(\"/missing\")\n  .then(res => console.log(res.ok))\n  .catch(() => console.log(\"network error\"));",
    "options": [
      "抛错未处理",
      "false",
      "network error",
      "true"
    ],
    "answer": 1,
    "output": "false",
    "why": "fetch 只在网络层失败时 reject。HTTP 404 仍然是一个成功返回的 Response，只是 res.ok 为 false、status 为 404，所以进入 then。",
    "point": "fetch 不会因 4xx/5xx 自动 reject；要自己检查 res.ok。"
  },
  {
    "id": "z146-js-practice-runtime-149",
    "level": "runtime",
    "title": "click() 之后才打印 after 吗 · 变式 9",
    "prompt": "假设 button 已存在，这段输出什么？",
    "code": "button.addEventListener(\"click\", () => console.log(\"click\"));\nbutton.click();\nconsole.log(\"after\");",
    "options": [
      "只打印 after",
      "after click",
      "只打印 click",
      "click after"
    ],
    "answer": 3,
    "output": "click\nafter",
    "why": "button.click() 会同步派发 click 事件，监听器在 click() 返回前执行，所以先打印 click，再执行下一行 after。",
    "point": "DOM 事件派发默认是同步的；异步的是用户真实操作发生的时机。"
  },
  {
    "id": "z146-js-practice-runtime-150",
    "level": "runtime",
    "title": "target 与 currentTarget · 变式 9",
    "prompt": "item 在 list 内部，点击 item 后输出什么？",
    "code": "list.addEventListener(\"click\", (e) => {\n  console.log(e.target.dataset.id, e.currentTarget === list);\n});\nitem.click();",
    "options": [
      "list true",
      "7 false",
      "undefined true",
      "7 true"
    ],
    "answer": 3,
    "output": "7 true",
    "why": "e.target 是实际被点的元素 item，它的 data-id 是 \"7\"；e.currentTarget 是挂监听器的 list，所以比较为 true。",
    "point": "target 是事件源，currentTarget 是当前监听器所在元素；事件委托靠这个区分。"
  },
  {
    "id": "z146-js-practice-runtime-151",
    "level": "runtime",
    "title": "queueMicrotask 排在哪里 · 变式 9",
    "prompt": "这段代码的打印顺序是什么？",
    "code": "queueMicrotask(() => console.log(\"micro\"));\nconsole.log(\"sync\");",
    "options": [
      "只打印 micro",
      "sync micro",
      "只打印 sync",
      "micro sync"
    ],
    "answer": 1,
    "output": "sync\nmicro",
    "why": "同步代码先执行完，queueMicrotask 注册的回调进入微任务队列，等调用栈清空后才执行。",
    "point": "queueMicrotask 与 Promise.then 同属微任务，晚于当前同步代码。"
  },
  {
    "id": "z146-js-practice-runtime-152",
    "level": "runtime",
    "title": "finally 在 then 之前还是之后 · 变式 9",
    "prompt": "这段 Promise 链的打印顺序是什么？",
    "code": "Promise.resolve()\n  .then(() => console.log(\"then\"))\n  .finally(() => console.log(\"finally\"));",
    "options": [
      "只打印 finally",
      "then finally",
      "只打印 then",
      "finally then"
    ],
    "answer": 1,
    "output": "then\nfinally",
    "why": "finally 注册在 then 之后，链式调用会等前一个 then 的回调完成再执行 finally，所以顺序是 then、finally。",
    "point": "finally 不接收成功值，也不改变结果；它用于清理，不用于转换数据。"
  },
  {
    "id": "z146-js-practice-runtime-153",
    "level": "runtime",
    "title": "同步与定时器 · 变式 9",
    "prompt": "输出顺序是？",
    "code": "console.log(\"A\");\nsetTimeout(()=>console.log(\"B\"),0);\nconsole.log(\"C\");",
    "options": [
      "C A B",
      "A C B",
      "B A C",
      "A B C"
    ],
    "answer": 1,
    "output": "A C B",
    "why": "定时器回调进入宏任务队列，同步代码先执行完。",
    "point": "setTimeout 0 也不是立即执行。"
  },
  {
    "id": "z146-js-practice-runtime-154",
    "level": "runtime",
    "title": "Promise 与定时器 · 变式 9",
    "prompt": "输出顺序是？",
    "code": "setTimeout(()=>console.log(\"T\"),0);\nPromise.resolve().then(()=>console.log(\"P\"));\nconsole.log(\"S\");",
    "options": [
      "T P S",
      "S T P",
      "P S T",
      "S P T"
    ],
    "answer": 3,
    "output": "S P T",
    "why": "同步 S 先；微任务 P 在当前轮末尾；宏任务 T 最后。",
    "point": "微任务优先于定时器宏任务。"
  },
  {
    "id": "z146-js-practice-runtime-155",
    "level": "runtime",
    "title": "async 执行顺序 · 变式 9",
    "prompt": "输出顺序是？",
    "code": "async function f(){console.log(\"1\");await null;console.log(\"2\");}\nf();\nconsole.log(\"3\");",
    "options": [
      "1 2 3 同步",
      "1 3 2",
      "3 1 2",
      "1 2 3"
    ],
    "answer": 1,
    "output": "1 3 2",
    "why": "await 后的代码进入微任务，先让出栈，外层 3 先打印。",
    "point": "await 会暂停函数，不阻塞主线程。"
  },
  {
    "id": "z146-js-practice-runtime-156",
    "level": "runtime",
    "title": "事件循环 · 变式 9",
    "prompt": "微任务与宏任务的关系是？",
    "options": [
      "微任务只在定时器中",
      "微任务先于下一个宏任务",
      "两者完全并发",
      "宏任务先于微任务"
    ],
    "answer": 1,
    "output": "微任务先于下一个宏任务",
    "why": "每轮宏任务结束后先清空微任务队列，再取下一个宏任务。",
    "point": "一个宏任务 → 清空微任务 → 下一个宏任务。"
  },
  {
    "id": "z146-js-practice-runtime-157",
    "level": "runtime",
    "title": "fetch 的返回 · 变式 9",
    "prompt": "调用 fetch 后立即得到的是？",
    "options": [
      "undefined",
      "一个 Promise",
      "字符串",
      "响应 JSON"
    ],
    "answer": 1,
    "output": "一个 Promise",
    "why": "fetch 返回 Promise，解析响应还要 await response.json()。",
    "point": "fetch 不会同步返回响应体。"
  },
  {
    "id": "z146-js-practice-runtime-158",
    "level": "runtime",
    "title": "once 监听 · 变式 9",
    "prompt": "按钮被点击两次，回调执行几次？",
    "code": "btn.addEventListener(\"click\", fn, {once:true});",
    "options": [
      "不确定",
      "1",
      "2",
      "0"
    ],
    "answer": 1,
    "output": "1",
    "why": "once:true 让监听器第一次触发后自动移除。",
    "point": "once 适合只处理一次的事件。"
  },
  {
    "id": "z146-js-practice-runtime-159",
    "level": "runtime",
    "title": "var 循环闭包 · 变式 9",
    "prompt": "输出什么？",
    "code": "for(var i=0;i<3;i++){\n  setTimeout(()=>console.log(i),0);\n}",
    "options": [
      "抛错",
      "3 3 3",
      "undefined ×3",
      "0 1 2"
    ],
    "answer": 1,
    "output": "3 3 3",
    "why": "var 只有一个函数作用域变量，回调执行时 i 已经是 3。",
    "point": "需要每次迭代独立变量时用 let。"
  },
  {
    "id": "z146-js-practice-runtime-160",
    "level": "runtime",
    "title": "let 循环闭包 · 变式 9",
    "prompt": "输出什么？",
    "code": "for(let i=0;i<3;i++){\n  setTimeout(()=>console.log(i),0);\n}",
    "options": [
      "抛错",
      "3 3 3",
      "undefined ×3",
      "0 1 2"
    ],
    "answer": 3,
    "output": "0 1 2",
    "why": "let 为每次循环创建新的绑定，回调捕获各自的 i。",
    "point": "let 的块级作用域解决经典闭包坑。"
  },
  {
    "id": "z146-js-practice-runtime-161",
    "level": "runtime",
    "title": "JSON 深拷贝 · 变式 9",
    "prompt": "JSON.parse(JSON.stringify(obj)) 会丢失什么？",
    "options": [
      "数组长度",
      "Date、undefined、函数等特殊值",
      "对象键",
      "所有数字"
    ],
    "answer": 1,
    "output": "Date、undefined、函数等特殊值",
    "why": "JSON 只支持有限类型，Date 会变字符串，undefined/函数会丢。",
    "point": "需要完整深拷贝用 structuredClone。"
  },
  {
    "id": "z146-js-practice-runtime-162",
    "level": "runtime",
    "title": "Promise.all 失败 · 变式 9",
    "prompt": "Promise.all([p1,p2]) 中 p2 reject 后？",
    "options": [
      "立即 reject",
      "返回 p1 的结果",
      "等 p1 成功再 reject",
      "永远 pending"
    ],
    "answer": 0,
    "output": "立即 reject",
    "why": "Promise.all 任一失败就立即 reject，其他结果被忽略。",
    "point": "需要全部结果用 allSettled。"
  },
  {
    "id": "z146-js-practice-runtime-163",
    "level": "runtime",
    "title": "同步、微任务与宏任务的顺序 · 变式 10",
    "prompt": "这段代码的打印顺序是什么？",
    "code": "console.log(\"A\");\nsetTimeout(() => console.log(\"B\"), 0);\nPromise.resolve().then(() => console.log(\"C\"));\nconsole.log(\"D\");",
    "options": [
      "A D B C",
      "A B C D",
      "A D C B",
      "A C D B"
    ],
    "answer": 2,
    "output": "A\nD\nC\nB",
    "why": "先执行全部同步代码 A、D。当前调用栈清空后先清微任务队列，打印 C；setTimeout 的回调属于宏任务，最后打印 B。",
    "point": "一次事件循环：同步代码 → 清空微任务 → 取一个宏任务。"
  },
  {
    "id": "z146-js-practice-runtime-164",
    "level": "runtime",
    "title": "await 把后续代码放到哪里 · 变式 10",
    "prompt": "run() 调用后，控制台顺序是什么？",
    "code": "async function run() {\n  console.log(1);\n  await null;\n  console.log(2);\n}\nrun();\nconsole.log(3);",
    "options": [
      "1 2 并行 3",
      "1 2 3",
      "1 3 2",
      "3 1 2"
    ],
    "answer": 2,
    "output": "1\n3\n2",
    "why": "run 执行到 await 时暂停，把后面的 console.log(2) 放进微任务；同步继续打印 3。调用栈清空后才打印 2。",
    "point": "await 后面的代码是异步续体，不会阻塞外层同步代码。"
  },
  {
    "id": "z146-js-practice-runtime-165",
    "level": "runtime",
    "title": "Promise.all 遇到一个失败 · 变式 10",
    "prompt": "最终会进入哪个回调，打印什么？",
    "code": "Promise.all([\n  Promise.resolve(\"ok\"),\n  Promise.reject(\"boom\")\n]).then(v => console.log(\"then\", v))\n  .catch(e => console.log(\"catch\", e));",
    "options": [
      "什么都不打印",
      "then ok",
      "catch boom",
      "then [\"ok\", \"boom\"]"
    ],
    "answer": 2,
    "output": "catch boom",
    "why": "Promise.all 只要有一个输入 rejected，整个结果就 rejected，并采用第一个失败原因 \"boom\"；then 的成功回调不会执行。",
    "point": "Promise.all 快速失败；要保留部分成功结果用 allSettled。"
  },
  {
    "id": "z146-js-practice-runtime-166",
    "level": "runtime",
    "title": "fetch 404 会走 catch 吗 · 变式 10",
    "prompt": "假设 /missing 返回 404，这段代码打印什么？",
    "code": "fetch(\"/missing\")\n  .then(res => console.log(res.ok))\n  .catch(() => console.log(\"network error\"));",
    "options": [
      "抛错未处理",
      "true",
      "false",
      "network error"
    ],
    "answer": 2,
    "output": "false",
    "why": "fetch 只在网络层失败时 reject。HTTP 404 仍然是一个成功返回的 Response，只是 res.ok 为 false、status 为 404，所以进入 then。",
    "point": "fetch 不会因 4xx/5xx 自动 reject；要自己检查 res.ok。"
  },
  {
    "id": "z146-js-practice-runtime-167",
    "level": "runtime",
    "title": "click() 之后才打印 after 吗 · 变式 10",
    "prompt": "假设 button 已存在，这段输出什么？",
    "code": "button.addEventListener(\"click\", () => console.log(\"click\"));\nbutton.click();\nconsole.log(\"after\");",
    "options": [
      "只打印 after",
      "click after",
      "after click",
      "只打印 click"
    ],
    "answer": 1,
    "output": "click\nafter",
    "why": "button.click() 会同步派发 click 事件，监听器在 click() 返回前执行，所以先打印 click，再执行下一行 after。",
    "point": "DOM 事件派发默认是同步的；异步的是用户真实操作发生的时机。"
  },
  {
    "id": "z146-js-practice-runtime-168",
    "level": "runtime",
    "title": "target 与 currentTarget · 变式 10",
    "prompt": "item 在 list 内部，点击 item 后输出什么？",
    "code": "list.addEventListener(\"click\", (e) => {\n  console.log(e.target.dataset.id, e.currentTarget === list);\n});\nitem.click();",
    "options": [
      "list true",
      "7 true",
      "7 false",
      "undefined true"
    ],
    "answer": 1,
    "output": "7 true",
    "why": "e.target 是实际被点的元素 item，它的 data-id 是 \"7\"；e.currentTarget 是挂监听器的 list，所以比较为 true。",
    "point": "target 是事件源，currentTarget 是当前监听器所在元素；事件委托靠这个区分。"
  },
  {
    "id": "z146-js-practice-runtime-169",
    "level": "runtime",
    "title": "queueMicrotask 排在哪里 · 变式 10",
    "prompt": "这段代码的打印顺序是什么？",
    "code": "queueMicrotask(() => console.log(\"micro\"));\nconsole.log(\"sync\");",
    "options": [
      "只打印 micro",
      "micro sync",
      "sync micro",
      "只打印 sync"
    ],
    "answer": 2,
    "output": "sync\nmicro",
    "why": "同步代码先执行完，queueMicrotask 注册的回调进入微任务队列，等调用栈清空后才执行。",
    "point": "queueMicrotask 与 Promise.then 同属微任务，晚于当前同步代码。"
  },
  {
    "id": "z146-js-practice-runtime-170",
    "level": "runtime",
    "title": "finally 在 then 之前还是之后 · 变式 10",
    "prompt": "这段 Promise 链的打印顺序是什么？",
    "code": "Promise.resolve()\n  .then(() => console.log(\"then\"))\n  .finally(() => console.log(\"finally\"));",
    "options": [
      "只打印 finally",
      "finally then",
      "then finally",
      "只打印 then"
    ],
    "answer": 2,
    "output": "then\nfinally",
    "why": "finally 注册在 then 之后，链式调用会等前一个 then 的回调完成再执行 finally，所以顺序是 then、finally。",
    "point": "finally 不接收成功值，也不改变结果；它用于清理，不用于转换数据。"
  },
  {
    "id": "z146-js-practice-runtime-171",
    "level": "runtime",
    "title": "同步与定时器 · 变式 10",
    "prompt": "输出顺序是？",
    "code": "console.log(\"A\");\nsetTimeout(()=>console.log(\"B\"),0);\nconsole.log(\"C\");",
    "options": [
      "C A B",
      "A C B",
      "A B C",
      "B A C"
    ],
    "answer": 1,
    "output": "A C B",
    "why": "定时器回调进入宏任务队列，同步代码先执行完。",
    "point": "setTimeout 0 也不是立即执行。"
  },
  {
    "id": "z146-js-practice-runtime-172",
    "level": "runtime",
    "title": "Promise 与定时器 · 变式 10",
    "prompt": "输出顺序是？",
    "code": "setTimeout(()=>console.log(\"T\"),0);\nPromise.resolve().then(()=>console.log(\"P\"));\nconsole.log(\"S\");",
    "options": [
      "T P S",
      "S T P",
      "S P T",
      "P S T"
    ],
    "answer": 2,
    "output": "S P T",
    "why": "同步 S 先；微任务 P 在当前轮末尾；宏任务 T 最后。",
    "point": "微任务优先于定时器宏任务。"
  },
  {
    "id": "z146-js-practice-runtime-173",
    "level": "runtime",
    "title": "async 执行顺序 · 变式 10",
    "prompt": "输出顺序是？",
    "code": "async function f(){console.log(\"1\");await null;console.log(\"2\");}\nf();\nconsole.log(\"3\");",
    "options": [
      "1 2 3 同步",
      "1 3 2",
      "1 2 3",
      "3 1 2"
    ],
    "answer": 1,
    "output": "1 3 2",
    "why": "await 后的代码进入微任务，先让出栈，外层 3 先打印。",
    "point": "await 会暂停函数，不阻塞主线程。"
  },
  {
    "id": "z146-js-practice-runtime-174",
    "level": "runtime",
    "title": "事件循环 · 变式 10",
    "prompt": "微任务与宏任务的关系是？",
    "options": [
      "微任务只在定时器中",
      "微任务先于下一个宏任务",
      "宏任务先于微任务",
      "两者完全并发"
    ],
    "answer": 1,
    "output": "微任务先于下一个宏任务",
    "why": "每轮宏任务结束后先清空微任务队列，再取下一个宏任务。",
    "point": "一个宏任务 → 清空微任务 → 下一个宏任务。"
  },
  {
    "id": "z146-js-practice-runtime-175",
    "level": "runtime",
    "title": "fetch 的返回 · 变式 10",
    "prompt": "调用 fetch 后立即得到的是？",
    "options": [
      "undefined",
      "一个 Promise",
      "响应 JSON",
      "字符串"
    ],
    "answer": 1,
    "output": "一个 Promise",
    "why": "fetch 返回 Promise，解析响应还要 await response.json()。",
    "point": "fetch 不会同步返回响应体。"
  },
  {
    "id": "z146-js-practice-runtime-176",
    "level": "runtime",
    "title": "once 监听 · 变式 10",
    "prompt": "按钮被点击两次，回调执行几次？",
    "code": "btn.addEventListener(\"click\", fn, {once:true});",
    "options": [
      "不确定",
      "1",
      "0",
      "2"
    ],
    "answer": 1,
    "output": "1",
    "why": "once:true 让监听器第一次触发后自动移除。",
    "point": "once 适合只处理一次的事件。"
  },
  {
    "id": "z146-js-practice-runtime-177",
    "level": "runtime",
    "title": "var 循环闭包 · 变式 10",
    "prompt": "输出什么？",
    "code": "for(var i=0;i<3;i++){\n  setTimeout(()=>console.log(i),0);\n}",
    "options": [
      "抛错",
      "3 3 3",
      "0 1 2",
      "undefined ×3"
    ],
    "answer": 1,
    "output": "3 3 3",
    "why": "var 只有一个函数作用域变量，回调执行时 i 已经是 3。",
    "point": "需要每次迭代独立变量时用 let。"
  },
  {
    "id": "z146-js-practice-runtime-178",
    "level": "runtime",
    "title": "let 循环闭包 · 变式 10",
    "prompt": "输出什么？",
    "code": "for(let i=0;i<3;i++){\n  setTimeout(()=>console.log(i),0);\n}",
    "options": [
      "抛错",
      "3 3 3",
      "0 1 2",
      "undefined ×3"
    ],
    "answer": 2,
    "output": "0 1 2",
    "why": "let 为每次循环创建新的绑定，回调捕获各自的 i。",
    "point": "let 的块级作用域解决经典闭包坑。"
  },
  {
    "id": "z146-js-practice-runtime-179",
    "level": "runtime",
    "title": "JSON 深拷贝 · 变式 10",
    "prompt": "JSON.parse(JSON.stringify(obj)) 会丢失什么？",
    "options": [
      "数组长度",
      "Date、undefined、函数等特殊值",
      "所有数字",
      "对象键"
    ],
    "answer": 1,
    "output": "Date、undefined、函数等特殊值",
    "why": "JSON 只支持有限类型，Date 会变字符串，undefined/函数会丢。",
    "point": "需要完整深拷贝用 structuredClone。"
  },
  {
    "id": "z146-js-practice-runtime-180",
    "level": "runtime",
    "title": "Promise.all 失败 · 变式 10",
    "prompt": "Promise.all([p1,p2]) 中 p2 reject 后？",
    "options": [
      "返回 p1 的结果",
      "等 p1 成功再 reject",
      "立即 reject",
      "永远 pending"
    ],
    "answer": 2,
    "output": "立即 reject",
    "why": "Promise.all 任一失败就立即 reject，其他结果被忽略。",
    "point": "需要全部结果用 allSettled。"
  },
  {
    "id": "z146-js-practice-runtime-181",
    "level": "runtime",
    "title": "同步、微任务与宏任务的顺序 · 变式 11",
    "prompt": "这段代码的打印顺序是什么？",
    "code": "console.log(\"A\");\nsetTimeout(() => console.log(\"B\"), 0);\nPromise.resolve().then(() => console.log(\"C\"));\nconsole.log(\"D\");",
    "options": [
      "A B C D",
      "A C D B",
      "A D C B",
      "A D B C"
    ],
    "answer": 2,
    "output": "A\nD\nC\nB",
    "why": "先执行全部同步代码 A、D。当前调用栈清空后先清微任务队列，打印 C；setTimeout 的回调属于宏任务，最后打印 B。",
    "point": "一次事件循环：同步代码 → 清空微任务 → 取一个宏任务。"
  },
  {
    "id": "z146-js-practice-runtime-182",
    "level": "runtime",
    "title": "await 把后续代码放到哪里 · 变式 11",
    "prompt": "run() 调用后，控制台顺序是什么？",
    "code": "async function run() {\n  console.log(1);\n  await null;\n  console.log(2);\n}\nrun();\nconsole.log(3);",
    "options": [
      "1 2 3",
      "3 1 2",
      "1 3 2",
      "1 2 并行 3"
    ],
    "answer": 2,
    "output": "1\n3\n2",
    "why": "run 执行到 await 时暂停，把后面的 console.log(2) 放进微任务；同步继续打印 3。调用栈清空后才打印 2。",
    "point": "await 后面的代码是异步续体，不会阻塞外层同步代码。"
  },
  {
    "id": "z146-js-practice-runtime-183",
    "level": "runtime",
    "title": "Promise.all 遇到一个失败 · 变式 11",
    "prompt": "最终会进入哪个回调，打印什么？",
    "code": "Promise.all([\n  Promise.resolve(\"ok\"),\n  Promise.reject(\"boom\")\n]).then(v => console.log(\"then\", v))\n  .catch(e => console.log(\"catch\", e));",
    "options": [
      "then ok",
      "then [\"ok\", \"boom\"]",
      "catch boom",
      "什么都不打印"
    ],
    "answer": 2,
    "output": "catch boom",
    "why": "Promise.all 只要有一个输入 rejected，整个结果就 rejected，并采用第一个失败原因 \"boom\"；then 的成功回调不会执行。",
    "point": "Promise.all 快速失败；要保留部分成功结果用 allSettled。"
  },
  {
    "id": "z146-js-practice-runtime-184",
    "level": "runtime",
    "title": "fetch 404 会走 catch 吗 · 变式 11",
    "prompt": "假设 /missing 返回 404，这段代码打印什么？",
    "code": "fetch(\"/missing\")\n  .then(res => console.log(res.ok))\n  .catch(() => console.log(\"network error\"));",
    "options": [
      "true",
      "network error",
      "false",
      "抛错未处理"
    ],
    "answer": 2,
    "output": "false",
    "why": "fetch 只在网络层失败时 reject。HTTP 404 仍然是一个成功返回的 Response，只是 res.ok 为 false、status 为 404，所以进入 then。",
    "point": "fetch 不会因 4xx/5xx 自动 reject；要自己检查 res.ok。"
  },
  {
    "id": "z146-js-practice-runtime-185",
    "level": "runtime",
    "title": "click() 之后才打印 after 吗 · 变式 11",
    "prompt": "假设 button 已存在，这段输出什么？",
    "code": "button.addEventListener(\"click\", () => console.log(\"click\"));\nbutton.click();\nconsole.log(\"after\");",
    "options": [
      "click after",
      "只打印 click",
      "after click",
      "只打印 after"
    ],
    "answer": 0,
    "output": "click\nafter",
    "why": "button.click() 会同步派发 click 事件，监听器在 click() 返回前执行，所以先打印 click，再执行下一行 after。",
    "point": "DOM 事件派发默认是同步的；异步的是用户真实操作发生的时机。"
  },
  {
    "id": "z146-js-practice-runtime-186",
    "level": "runtime",
    "title": "target 与 currentTarget · 变式 11",
    "prompt": "item 在 list 内部，点击 item 后输出什么？",
    "code": "list.addEventListener(\"click\", (e) => {\n  console.log(e.target.dataset.id, e.currentTarget === list);\n});\nitem.click();",
    "options": [
      "7 true",
      "undefined true",
      "7 false",
      "list true"
    ],
    "answer": 0,
    "output": "7 true",
    "why": "e.target 是实际被点的元素 item，它的 data-id 是 \"7\"；e.currentTarget 是挂监听器的 list，所以比较为 true。",
    "point": "target 是事件源，currentTarget 是当前监听器所在元素；事件委托靠这个区分。"
  },
  {
    "id": "z146-js-practice-runtime-187",
    "level": "runtime",
    "title": "queueMicrotask 排在哪里 · 变式 11",
    "prompt": "这段代码的打印顺序是什么？",
    "code": "queueMicrotask(() => console.log(\"micro\"));\nconsole.log(\"sync\");",
    "options": [
      "micro sync",
      "只打印 sync",
      "sync micro",
      "只打印 micro"
    ],
    "answer": 2,
    "output": "sync\nmicro",
    "why": "同步代码先执行完，queueMicrotask 注册的回调进入微任务队列，等调用栈清空后才执行。",
    "point": "queueMicrotask 与 Promise.then 同属微任务，晚于当前同步代码。"
  },
  {
    "id": "z146-js-practice-runtime-188",
    "level": "runtime",
    "title": "finally 在 then 之前还是之后 · 变式 11",
    "prompt": "这段 Promise 链的打印顺序是什么？",
    "code": "Promise.resolve()\n  .then(() => console.log(\"then\"))\n  .finally(() => console.log(\"finally\"));",
    "options": [
      "finally then",
      "只打印 then",
      "then finally",
      "只打印 finally"
    ],
    "answer": 2,
    "output": "then\nfinally",
    "why": "finally 注册在 then 之后，链式调用会等前一个 then 的回调完成再执行 finally，所以顺序是 then、finally。",
    "point": "finally 不接收成功值，也不改变结果；它用于清理，不用于转换数据。"
  },
  {
    "id": "z146-js-practice-runtime-189",
    "level": "runtime",
    "title": "同步与定时器 · 变式 11",
    "prompt": "输出顺序是？",
    "code": "console.log(\"A\");\nsetTimeout(()=>console.log(\"B\"),0);\nconsole.log(\"C\");",
    "options": [
      "A C B",
      "A B C",
      "C A B",
      "B A C"
    ],
    "answer": 0,
    "output": "A C B",
    "why": "定时器回调进入宏任务队列，同步代码先执行完。",
    "point": "setTimeout 0 也不是立即执行。"
  },
  {
    "id": "z146-js-practice-runtime-190",
    "level": "runtime",
    "title": "Promise 与定时器 · 变式 11",
    "prompt": "输出顺序是？",
    "code": "setTimeout(()=>console.log(\"T\"),0);\nPromise.resolve().then(()=>console.log(\"P\"));\nconsole.log(\"S\");",
    "options": [
      "S T P",
      "S P T",
      "T P S",
      "P S T"
    ],
    "answer": 1,
    "output": "S P T",
    "why": "同步 S 先；微任务 P 在当前轮末尾；宏任务 T 最后。",
    "point": "微任务优先于定时器宏任务。"
  },
  {
    "id": "z146-js-practice-runtime-191",
    "level": "runtime",
    "title": "async 执行顺序 · 变式 11",
    "prompt": "输出顺序是？",
    "code": "async function f(){console.log(\"1\");await null;console.log(\"2\");}\nf();\nconsole.log(\"3\");",
    "options": [
      "1 3 2",
      "1 2 3",
      "1 2 3 同步",
      "3 1 2"
    ],
    "answer": 0,
    "output": "1 3 2",
    "why": "await 后的代码进入微任务，先让出栈，外层 3 先打印。",
    "point": "await 会暂停函数，不阻塞主线程。"
  },
  {
    "id": "z146-js-practice-runtime-192",
    "level": "runtime",
    "title": "事件循环 · 变式 11",
    "prompt": "微任务与宏任务的关系是？",
    "options": [
      "微任务先于下一个宏任务",
      "宏任务先于微任务",
      "微任务只在定时器中",
      "两者完全并发"
    ],
    "answer": 0,
    "output": "微任务先于下一个宏任务",
    "why": "每轮宏任务结束后先清空微任务队列，再取下一个宏任务。",
    "point": "一个宏任务 → 清空微任务 → 下一个宏任务。"
  },
  {
    "id": "z146-js-practice-runtime-193",
    "level": "runtime",
    "title": "fetch 的返回 · 变式 11",
    "prompt": "调用 fetch 后立即得到的是？",
    "options": [
      "一个 Promise",
      "响应 JSON",
      "undefined",
      "字符串"
    ],
    "answer": 0,
    "output": "一个 Promise",
    "why": "fetch 返回 Promise，解析响应还要 await response.json()。",
    "point": "fetch 不会同步返回响应体。"
  },
  {
    "id": "z146-js-practice-runtime-194",
    "level": "runtime",
    "title": "once 监听 · 变式 11",
    "prompt": "按钮被点击两次，回调执行几次？",
    "code": "btn.addEventListener(\"click\", fn, {once:true});",
    "options": [
      "1",
      "0",
      "不确定",
      "2"
    ],
    "answer": 0,
    "output": "1",
    "why": "once:true 让监听器第一次触发后自动移除。",
    "point": "once 适合只处理一次的事件。"
  },
  {
    "id": "z146-js-practice-runtime-195",
    "level": "runtime",
    "title": "var 循环闭包 · 变式 11",
    "prompt": "输出什么？",
    "code": "for(var i=0;i<3;i++){\n  setTimeout(()=>console.log(i),0);\n}",
    "options": [
      "3 3 3",
      "0 1 2",
      "抛错",
      "undefined ×3"
    ],
    "answer": 0,
    "output": "3 3 3",
    "why": "var 只有一个函数作用域变量，回调执行时 i 已经是 3。",
    "point": "需要每次迭代独立变量时用 let。"
  },
  {
    "id": "z146-js-practice-runtime-196",
    "level": "runtime",
    "title": "let 循环闭包 · 变式 11",
    "prompt": "输出什么？",
    "code": "for(let i=0;i<3;i++){\n  setTimeout(()=>console.log(i),0);\n}",
    "options": [
      "3 3 3",
      "0 1 2",
      "抛错",
      "undefined ×3"
    ],
    "answer": 1,
    "output": "0 1 2",
    "why": "let 为每次循环创建新的绑定，回调捕获各自的 i。",
    "point": "let 的块级作用域解决经典闭包坑。"
  },
  {
    "id": "z146-js-practice-runtime-197",
    "level": "runtime",
    "title": "JSON 深拷贝 · 变式 11",
    "prompt": "JSON.parse(JSON.stringify(obj)) 会丢失什么？",
    "options": [
      "Date、undefined、函数等特殊值",
      "所有数字",
      "数组长度",
      "对象键"
    ],
    "answer": 0,
    "output": "Date、undefined、函数等特殊值",
    "why": "JSON 只支持有限类型，Date 会变字符串，undefined/函数会丢。",
    "point": "需要完整深拷贝用 structuredClone。"
  },
  {
    "id": "z146-js-practice-runtime-198",
    "level": "runtime",
    "title": "Promise.all 失败 · 变式 11",
    "prompt": "Promise.all([p1,p2]) 中 p2 reject 后？",
    "options": [
      "立即 reject",
      "永远 pending",
      "等 p1 成功再 reject",
      "返回 p1 的结果"
    ],
    "answer": 0,
    "output": "立即 reject",
    "why": "Promise.all 任一失败就立即 reject，其他结果被忽略。",
    "point": "需要全部结果用 allSettled。"
  },
  {
    "id": "z146-js-practice-runtime-199",
    "level": "runtime",
    "title": "同步、微任务与宏任务的顺序 · 变式 12",
    "prompt": "这段代码的打印顺序是什么？",
    "code": "console.log(\"A\");\nsetTimeout(() => console.log(\"B\"), 0);\nPromise.resolve().then(() => console.log(\"C\"));\nconsole.log(\"D\");",
    "options": [
      "A D B C",
      "A C D B",
      "A D C B",
      "A B C D"
    ],
    "answer": 2,
    "output": "A\nD\nC\nB",
    "why": "先执行全部同步代码 A、D。当前调用栈清空后先清微任务队列，打印 C；setTimeout 的回调属于宏任务，最后打印 B。",
    "point": "一次事件循环：同步代码 → 清空微任务 → 取一个宏任务。"
  },
  {
    "id": "z146-js-practice-runtime-200",
    "level": "runtime",
    "title": "await 把后续代码放到哪里 · 变式 12",
    "prompt": "run() 调用后，控制台顺序是什么？",
    "code": "async function run() {\n  console.log(1);\n  await null;\n  console.log(2);\n}\nrun();\nconsole.log(3);",
    "options": [
      "1 2 并行 3",
      "3 1 2",
      "1 3 2",
      "1 2 3"
    ],
    "answer": 2,
    "output": "1\n3\n2",
    "why": "run 执行到 await 时暂停，把后面的 console.log(2) 放进微任务；同步继续打印 3。调用栈清空后才打印 2。",
    "point": "await 后面的代码是异步续体，不会阻塞外层同步代码。"
  },
  {
    "id": "z146-js-practice-runtime-201",
    "level": "runtime",
    "title": "Promise.all 遇到一个失败 · 变式 12",
    "prompt": "最终会进入哪个回调，打印什么？",
    "code": "Promise.all([\n  Promise.resolve(\"ok\"),\n  Promise.reject(\"boom\")\n]).then(v => console.log(\"then\", v))\n  .catch(e => console.log(\"catch\", e));",
    "options": [
      "什么都不打印",
      "then [\"ok\", \"boom\"]",
      "catch boom",
      "then ok"
    ],
    "answer": 2,
    "output": "catch boom",
    "why": "Promise.all 只要有一个输入 rejected，整个结果就 rejected，并采用第一个失败原因 \"boom\"；then 的成功回调不会执行。",
    "point": "Promise.all 快速失败；要保留部分成功结果用 allSettled。"
  },
  {
    "id": "z146-js-practice-runtime-202",
    "level": "runtime",
    "title": "fetch 404 会走 catch 吗 · 变式 12",
    "prompt": "假设 /missing 返回 404，这段代码打印什么？",
    "code": "fetch(\"/missing\")\n  .then(res => console.log(res.ok))\n  .catch(() => console.log(\"network error\"));",
    "options": [
      "抛错未处理",
      "network error",
      "false",
      "true"
    ],
    "answer": 2,
    "output": "false",
    "why": "fetch 只在网络层失败时 reject。HTTP 404 仍然是一个成功返回的 Response，只是 res.ok 为 false、status 为 404，所以进入 then。",
    "point": "fetch 不会因 4xx/5xx 自动 reject；要自己检查 res.ok。"
  },
  {
    "id": "z146-js-practice-runtime-203",
    "level": "runtime",
    "title": "click() 之后才打印 after 吗 · 变式 12",
    "prompt": "假设 button 已存在，这段输出什么？",
    "code": "button.addEventListener(\"click\", () => console.log(\"click\"));\nbutton.click();\nconsole.log(\"after\");",
    "options": [
      "只打印 after",
      "只打印 click",
      "after click",
      "click after"
    ],
    "answer": 3,
    "output": "click\nafter",
    "why": "button.click() 会同步派发 click 事件，监听器在 click() 返回前执行，所以先打印 click，再执行下一行 after。",
    "point": "DOM 事件派发默认是同步的；异步的是用户真实操作发生的时机。"
  },
  {
    "id": "z146-js-practice-runtime-204",
    "level": "runtime",
    "title": "target 与 currentTarget · 变式 12",
    "prompt": "item 在 list 内部，点击 item 后输出什么？",
    "code": "list.addEventListener(\"click\", (e) => {\n  console.log(e.target.dataset.id, e.currentTarget === list);\n});\nitem.click();",
    "options": [
      "list true",
      "undefined true",
      "7 false",
      "7 true"
    ],
    "answer": 3,
    "output": "7 true",
    "why": "e.target 是实际被点的元素 item，它的 data-id 是 \"7\"；e.currentTarget 是挂监听器的 list，所以比较为 true。",
    "point": "target 是事件源，currentTarget 是当前监听器所在元素；事件委托靠这个区分。"
  },
  {
    "id": "z146-js-practice-runtime-205",
    "level": "runtime",
    "title": "queueMicrotask 排在哪里 · 变式 12",
    "prompt": "这段代码的打印顺序是什么？",
    "code": "queueMicrotask(() => console.log(\"micro\"));\nconsole.log(\"sync\");",
    "options": [
      "只打印 micro",
      "只打印 sync",
      "sync micro",
      "micro sync"
    ],
    "answer": 2,
    "output": "sync\nmicro",
    "why": "同步代码先执行完，queueMicrotask 注册的回调进入微任务队列，等调用栈清空后才执行。",
    "point": "queueMicrotask 与 Promise.then 同属微任务，晚于当前同步代码。"
  },
  {
    "id": "z146-js-practice-runtime-206",
    "level": "runtime",
    "title": "finally 在 then 之前还是之后 · 变式 12",
    "prompt": "这段 Promise 链的打印顺序是什么？",
    "code": "Promise.resolve()\n  .then(() => console.log(\"then\"))\n  .finally(() => console.log(\"finally\"));",
    "options": [
      "只打印 finally",
      "只打印 then",
      "then finally",
      "finally then"
    ],
    "answer": 2,
    "output": "then\nfinally",
    "why": "finally 注册在 then 之后，链式调用会等前一个 then 的回调完成再执行 finally，所以顺序是 then、finally。",
    "point": "finally 不接收成功值，也不改变结果；它用于清理，不用于转换数据。"
  },
  {
    "id": "z146-js-practice-runtime-207",
    "level": "runtime",
    "title": "同步与定时器 · 变式 12",
    "prompt": "输出顺序是？",
    "code": "console.log(\"A\");\nsetTimeout(()=>console.log(\"B\"),0);\nconsole.log(\"C\");",
    "options": [
      "A B C",
      "C A B",
      "A C B",
      "B A C"
    ],
    "answer": 2,
    "output": "A C B",
    "why": "定时器回调进入宏任务队列，同步代码先执行完。",
    "point": "setTimeout 0 也不是立即执行。"
  },
  {
    "id": "z146-js-practice-runtime-208",
    "level": "runtime",
    "title": "Promise 与定时器 · 变式 12",
    "prompt": "输出顺序是？",
    "code": "setTimeout(()=>console.log(\"T\"),0);\nPromise.resolve().then(()=>console.log(\"P\"));\nconsole.log(\"S\");",
    "options": [
      "S P T",
      "T P S",
      "S T P",
      "P S T"
    ],
    "answer": 0,
    "output": "S P T",
    "why": "同步 S 先；微任务 P 在当前轮末尾；宏任务 T 最后。",
    "point": "微任务优先于定时器宏任务。"
  },
  {
    "id": "z146-js-practice-runtime-209",
    "level": "runtime",
    "title": "async 执行顺序 · 变式 12",
    "prompt": "输出顺序是？",
    "code": "async function f(){console.log(\"1\");await null;console.log(\"2\");}\nf();\nconsole.log(\"3\");",
    "options": [
      "1 2 3",
      "1 2 3 同步",
      "1 3 2",
      "3 1 2"
    ],
    "answer": 2,
    "output": "1 3 2",
    "why": "await 后的代码进入微任务，先让出栈，外层 3 先打印。",
    "point": "await 会暂停函数，不阻塞主线程。"
  },
  {
    "id": "z146-js-practice-runtime-210",
    "level": "runtime",
    "title": "事件循环 · 变式 12",
    "prompt": "微任务与宏任务的关系是？",
    "options": [
      "宏任务先于微任务",
      "微任务只在定时器中",
      "微任务先于下一个宏任务",
      "两者完全并发"
    ],
    "answer": 2,
    "output": "微任务先于下一个宏任务",
    "why": "每轮宏任务结束后先清空微任务队列，再取下一个宏任务。",
    "point": "一个宏任务 → 清空微任务 → 下一个宏任务。"
  },
  {
    "id": "z146-js-practice-runtime-211",
    "level": "runtime",
    "title": "fetch 的返回 · 变式 12",
    "prompt": "调用 fetch 后立即得到的是？",
    "options": [
      "响应 JSON",
      "undefined",
      "一个 Promise",
      "字符串"
    ],
    "answer": 2,
    "output": "一个 Promise",
    "why": "fetch 返回 Promise，解析响应还要 await response.json()。",
    "point": "fetch 不会同步返回响应体。"
  },
  {
    "id": "z146-js-practice-runtime-212",
    "level": "runtime",
    "title": "once 监听 · 变式 12",
    "prompt": "按钮被点击两次，回调执行几次？",
    "code": "btn.addEventListener(\"click\", fn, {once:true});",
    "options": [
      "0",
      "不确定",
      "1",
      "2"
    ],
    "answer": 2,
    "output": "1",
    "why": "once:true 让监听器第一次触发后自动移除。",
    "point": "once 适合只处理一次的事件。"
  },
  {
    "id": "z146-js-practice-runtime-213",
    "level": "runtime",
    "title": "var 循环闭包 · 变式 12",
    "prompt": "输出什么？",
    "code": "for(var i=0;i<3;i++){\n  setTimeout(()=>console.log(i),0);\n}",
    "options": [
      "0 1 2",
      "抛错",
      "3 3 3",
      "undefined ×3"
    ],
    "answer": 2,
    "output": "3 3 3",
    "why": "var 只有一个函数作用域变量，回调执行时 i 已经是 3。",
    "point": "需要每次迭代独立变量时用 let。"
  },
  {
    "id": "z146-js-practice-runtime-214",
    "level": "runtime",
    "title": "let 循环闭包 · 变式 12",
    "prompt": "输出什么？",
    "code": "for(let i=0;i<3;i++){\n  setTimeout(()=>console.log(i),0);\n}",
    "options": [
      "0 1 2",
      "抛错",
      "3 3 3",
      "undefined ×3"
    ],
    "answer": 0,
    "output": "0 1 2",
    "why": "let 为每次循环创建新的绑定，回调捕获各自的 i。",
    "point": "let 的块级作用域解决经典闭包坑。"
  },
  {
    "id": "z146-js-practice-runtime-215",
    "level": "runtime",
    "title": "JSON 深拷贝 · 变式 12",
    "prompt": "JSON.parse(JSON.stringify(obj)) 会丢失什么？",
    "options": [
      "所有数字",
      "数组长度",
      "Date、undefined、函数等特殊值",
      "对象键"
    ],
    "answer": 2,
    "output": "Date、undefined、函数等特殊值",
    "why": "JSON 只支持有限类型，Date 会变字符串，undefined/函数会丢。",
    "point": "需要完整深拷贝用 structuredClone。"
  },
  {
    "id": "z146-js-practice-runtime-216",
    "level": "runtime",
    "title": "Promise.all 失败 · 变式 12",
    "prompt": "Promise.all([p1,p2]) 中 p2 reject 后？",
    "options": [
      "返回 p1 的结果",
      "等 p1 成功再 reject",
      "永远 pending",
      "立即 reject"
    ],
    "answer": 3,
    "output": "立即 reject",
    "why": "Promise.all 任一失败就立即 reject，其他结果被忽略。",
    "point": "需要全部结果用 allSettled。"
  },
  {
    "id": "z146-js-practice-runtime-217",
    "level": "runtime",
    "title": "同步、微任务与宏任务的顺序 · 变式 13",
    "prompt": "这段代码的打印顺序是什么？",
    "code": "console.log(\"A\");\nsetTimeout(() => console.log(\"B\"), 0);\nPromise.resolve().then(() => console.log(\"C\"));\nconsole.log(\"D\");",
    "options": [
      "A C D B",
      "A D B C",
      "A B C D",
      "A D C B"
    ],
    "answer": 3,
    "output": "A\nD\nC\nB",
    "why": "先执行全部同步代码 A、D。当前调用栈清空后先清微任务队列，打印 C；setTimeout 的回调属于宏任务，最后打印 B。",
    "point": "一次事件循环：同步代码 → 清空微任务 → 取一个宏任务。"
  },
  {
    "id": "z146-js-practice-runtime-218",
    "level": "runtime",
    "title": "await 把后续代码放到哪里 · 变式 13",
    "prompt": "run() 调用后，控制台顺序是什么？",
    "code": "async function run() {\n  console.log(1);\n  await null;\n  console.log(2);\n}\nrun();\nconsole.log(3);",
    "options": [
      "3 1 2",
      "1 2 并行 3",
      "1 2 3",
      "1 3 2"
    ],
    "answer": 3,
    "output": "1\n3\n2",
    "why": "run 执行到 await 时暂停，把后面的 console.log(2) 放进微任务；同步继续打印 3。调用栈清空后才打印 2。",
    "point": "await 后面的代码是异步续体，不会阻塞外层同步代码。"
  },
  {
    "id": "z146-js-practice-runtime-219",
    "level": "runtime",
    "title": "Promise.all 遇到一个失败 · 变式 13",
    "prompt": "最终会进入哪个回调，打印什么？",
    "code": "Promise.all([\n  Promise.resolve(\"ok\"),\n  Promise.reject(\"boom\")\n]).then(v => console.log(\"then\", v))\n  .catch(e => console.log(\"catch\", e));",
    "options": [
      "then [\"ok\", \"boom\"]",
      "什么都不打印",
      "then ok",
      "catch boom"
    ],
    "answer": 3,
    "output": "catch boom",
    "why": "Promise.all 只要有一个输入 rejected，整个结果就 rejected，并采用第一个失败原因 \"boom\"；then 的成功回调不会执行。",
    "point": "Promise.all 快速失败；要保留部分成功结果用 allSettled。"
  },
  {
    "id": "z146-js-practice-runtime-220",
    "level": "runtime",
    "title": "fetch 404 会走 catch 吗 · 变式 13",
    "prompt": "假设 /missing 返回 404，这段代码打印什么？",
    "code": "fetch(\"/missing\")\n  .then(res => console.log(res.ok))\n  .catch(() => console.log(\"network error\"));",
    "options": [
      "network error",
      "抛错未处理",
      "true",
      "false"
    ],
    "answer": 3,
    "output": "false",
    "why": "fetch 只在网络层失败时 reject。HTTP 404 仍然是一个成功返回的 Response，只是 res.ok 为 false、status 为 404，所以进入 then。",
    "point": "fetch 不会因 4xx/5xx 自动 reject；要自己检查 res.ok。"
  },
  {
    "id": "z146-js-practice-runtime-221",
    "level": "runtime",
    "title": "click() 之后才打印 after 吗 · 变式 13",
    "prompt": "假设 button 已存在，这段输出什么？",
    "code": "button.addEventListener(\"click\", () => console.log(\"click\"));\nbutton.click();\nconsole.log(\"after\");",
    "options": [
      "只打印 click",
      "只打印 after",
      "click after",
      "after click"
    ],
    "answer": 2,
    "output": "click\nafter",
    "why": "button.click() 会同步派发 click 事件，监听器在 click() 返回前执行，所以先打印 click，再执行下一行 after。",
    "point": "DOM 事件派发默认是同步的；异步的是用户真实操作发生的时机。"
  },
  {
    "id": "z146-js-practice-runtime-222",
    "level": "runtime",
    "title": "target 与 currentTarget · 变式 13",
    "prompt": "item 在 list 内部，点击 item 后输出什么？",
    "code": "list.addEventListener(\"click\", (e) => {\n  console.log(e.target.dataset.id, e.currentTarget === list);\n});\nitem.click();",
    "options": [
      "undefined true",
      "list true",
      "7 true",
      "7 false"
    ],
    "answer": 2,
    "output": "7 true",
    "why": "e.target 是实际被点的元素 item，它的 data-id 是 \"7\"；e.currentTarget 是挂监听器的 list，所以比较为 true。",
    "point": "target 是事件源，currentTarget 是当前监听器所在元素；事件委托靠这个区分。"
  },
  {
    "id": "z146-js-practice-runtime-223",
    "level": "runtime",
    "title": "queueMicrotask 排在哪里 · 变式 13",
    "prompt": "这段代码的打印顺序是什么？",
    "code": "queueMicrotask(() => console.log(\"micro\"));\nconsole.log(\"sync\");",
    "options": [
      "只打印 sync",
      "只打印 micro",
      "micro sync",
      "sync micro"
    ],
    "answer": 3,
    "output": "sync\nmicro",
    "why": "同步代码先执行完，queueMicrotask 注册的回调进入微任务队列，等调用栈清空后才执行。",
    "point": "queueMicrotask 与 Promise.then 同属微任务，晚于当前同步代码。"
  },
  {
    "id": "z146-js-practice-runtime-224",
    "level": "runtime",
    "title": "finally 在 then 之前还是之后 · 变式 13",
    "prompt": "这段 Promise 链的打印顺序是什么？",
    "code": "Promise.resolve()\n  .then(() => console.log(\"then\"))\n  .finally(() => console.log(\"finally\"));",
    "options": [
      "只打印 then",
      "只打印 finally",
      "finally then",
      "then finally"
    ],
    "answer": 3,
    "output": "then\nfinally",
    "why": "finally 注册在 then 之后，链式调用会等前一个 then 的回调完成再执行 finally，所以顺序是 then、finally。",
    "point": "finally 不接收成功值，也不改变结果；它用于清理，不用于转换数据。"
  },
  {
    "id": "z146-js-practice-runtime-225",
    "level": "runtime",
    "title": "同步与定时器 · 变式 13",
    "prompt": "输出顺序是？",
    "code": "console.log(\"A\");\nsetTimeout(()=>console.log(\"B\"),0);\nconsole.log(\"C\");",
    "options": [
      "B A C",
      "A C B",
      "A B C",
      "C A B"
    ],
    "answer": 1,
    "output": "A C B",
    "why": "定时器回调进入宏任务队列，同步代码先执行完。",
    "point": "setTimeout 0 也不是立即执行。"
  },
  {
    "id": "z146-js-practice-runtime-226",
    "level": "runtime",
    "title": "Promise 与定时器 · 变式 13",
    "prompt": "输出顺序是？",
    "code": "setTimeout(()=>console.log(\"T\"),0);\nPromise.resolve().then(()=>console.log(\"P\"));\nconsole.log(\"S\");",
    "options": [
      "P S T",
      "S T P",
      "S P T",
      "T P S"
    ],
    "answer": 2,
    "output": "S P T",
    "why": "同步 S 先；微任务 P 在当前轮末尾；宏任务 T 最后。",
    "point": "微任务优先于定时器宏任务。"
  },
  {
    "id": "z146-js-practice-runtime-227",
    "level": "runtime",
    "title": "async 执行顺序 · 变式 13",
    "prompt": "输出顺序是？",
    "code": "async function f(){console.log(\"1\");await null;console.log(\"2\");}\nf();\nconsole.log(\"3\");",
    "options": [
      "3 1 2",
      "1 3 2",
      "1 2 3",
      "1 2 3 同步"
    ],
    "answer": 1,
    "output": "1 3 2",
    "why": "await 后的代码进入微任务，先让出栈，外层 3 先打印。",
    "point": "await 会暂停函数，不阻塞主线程。"
  },
  {
    "id": "z146-js-practice-runtime-228",
    "level": "runtime",
    "title": "事件循环 · 变式 13",
    "prompt": "微任务与宏任务的关系是？",
    "options": [
      "两者完全并发",
      "微任务先于下一个宏任务",
      "宏任务先于微任务",
      "微任务只在定时器中"
    ],
    "answer": 1,
    "output": "微任务先于下一个宏任务",
    "why": "每轮宏任务结束后先清空微任务队列，再取下一个宏任务。",
    "point": "一个宏任务 → 清空微任务 → 下一个宏任务。"
  },
  {
    "id": "z146-js-practice-runtime-229",
    "level": "runtime",
    "title": "fetch 的返回 · 变式 13",
    "prompt": "调用 fetch 后立即得到的是？",
    "options": [
      "字符串",
      "一个 Promise",
      "响应 JSON",
      "undefined"
    ],
    "answer": 1,
    "output": "一个 Promise",
    "why": "fetch 返回 Promise，解析响应还要 await response.json()。",
    "point": "fetch 不会同步返回响应体。"
  },
  {
    "id": "z146-js-practice-runtime-230",
    "level": "runtime",
    "title": "once 监听 · 变式 13",
    "prompt": "按钮被点击两次，回调执行几次？",
    "code": "btn.addEventListener(\"click\", fn, {once:true});",
    "options": [
      "2",
      "1",
      "0",
      "不确定"
    ],
    "answer": 1,
    "output": "1",
    "why": "once:true 让监听器第一次触发后自动移除。",
    "point": "once 适合只处理一次的事件。"
  },
  {
    "id": "z146-js-practice-runtime-231",
    "level": "runtime",
    "title": "var 循环闭包 · 变式 13",
    "prompt": "输出什么？",
    "code": "for(var i=0;i<3;i++){\n  setTimeout(()=>console.log(i),0);\n}",
    "options": [
      "undefined ×3",
      "3 3 3",
      "0 1 2",
      "抛错"
    ],
    "answer": 1,
    "output": "3 3 3",
    "why": "var 只有一个函数作用域变量，回调执行时 i 已经是 3。",
    "point": "需要每次迭代独立变量时用 let。"
  },
  {
    "id": "z146-js-practice-runtime-232",
    "level": "runtime",
    "title": "let 循环闭包 · 变式 13",
    "prompt": "输出什么？",
    "code": "for(let i=0;i<3;i++){\n  setTimeout(()=>console.log(i),0);\n}",
    "options": [
      "undefined ×3",
      "3 3 3",
      "0 1 2",
      "抛错"
    ],
    "answer": 2,
    "output": "0 1 2",
    "why": "let 为每次循环创建新的绑定，回调捕获各自的 i。",
    "point": "let 的块级作用域解决经典闭包坑。"
  },
  {
    "id": "z146-js-practice-runtime-233",
    "level": "runtime",
    "title": "JSON 深拷贝 · 变式 13",
    "prompt": "JSON.parse(JSON.stringify(obj)) 会丢失什么？",
    "options": [
      "对象键",
      "Date、undefined、函数等特殊值",
      "所有数字",
      "数组长度"
    ],
    "answer": 1,
    "output": "Date、undefined、函数等特殊值",
    "why": "JSON 只支持有限类型，Date 会变字符串，undefined/函数会丢。",
    "point": "需要完整深拷贝用 structuredClone。"
  },
  {
    "id": "z146-js-practice-runtime-234",
    "level": "runtime",
    "title": "Promise.all 失败 · 变式 13",
    "prompt": "Promise.all([p1,p2]) 中 p2 reject 后？",
    "options": [
      "返回 p1 的结果",
      "立即 reject",
      "永远 pending",
      "等 p1 成功再 reject"
    ],
    "answer": 1,
    "output": "立即 reject",
    "why": "Promise.all 任一失败就立即 reject，其他结果被忽略。",
    "point": "需要全部结果用 allSettled。"
  },
  {
    "id": "z146-js-practice-runtime-235",
    "level": "runtime",
    "title": "同步、微任务与宏任务的顺序 · 变式 14",
    "prompt": "这段代码的打印顺序是什么？",
    "code": "console.log(\"A\");\nsetTimeout(() => console.log(\"B\"), 0);\nPromise.resolve().then(() => console.log(\"C\"));\nconsole.log(\"D\");",
    "options": [
      "A D B C",
      "A C D B",
      "A B C D",
      "A D C B"
    ],
    "answer": 3,
    "output": "A\nD\nC\nB",
    "why": "先执行全部同步代码 A、D。当前调用栈清空后先清微任务队列，打印 C；setTimeout 的回调属于宏任务，最后打印 B。",
    "point": "一次事件循环：同步代码 → 清空微任务 → 取一个宏任务。"
  },
  {
    "id": "z146-js-practice-runtime-236",
    "level": "runtime",
    "title": "await 把后续代码放到哪里 · 变式 14",
    "prompt": "run() 调用后，控制台顺序是什么？",
    "code": "async function run() {\n  console.log(1);\n  await null;\n  console.log(2);\n}\nrun();\nconsole.log(3);",
    "options": [
      "1 2 并行 3",
      "3 1 2",
      "1 2 3",
      "1 3 2"
    ],
    "answer": 3,
    "output": "1\n3\n2",
    "why": "run 执行到 await 时暂停，把后面的 console.log(2) 放进微任务；同步继续打印 3。调用栈清空后才打印 2。",
    "point": "await 后面的代码是异步续体，不会阻塞外层同步代码。"
  },
  {
    "id": "z146-js-practice-runtime-237",
    "level": "runtime",
    "title": "Promise.all 遇到一个失败 · 变式 14",
    "prompt": "最终会进入哪个回调，打印什么？",
    "code": "Promise.all([\n  Promise.resolve(\"ok\"),\n  Promise.reject(\"boom\")\n]).then(v => console.log(\"then\", v))\n  .catch(e => console.log(\"catch\", e));",
    "options": [
      "什么都不打印",
      "then [\"ok\", \"boom\"]",
      "then ok",
      "catch boom"
    ],
    "answer": 3,
    "output": "catch boom",
    "why": "Promise.all 只要有一个输入 rejected，整个结果就 rejected，并采用第一个失败原因 \"boom\"；then 的成功回调不会执行。",
    "point": "Promise.all 快速失败；要保留部分成功结果用 allSettled。"
  },
  {
    "id": "z146-js-practice-runtime-238",
    "level": "runtime",
    "title": "fetch 404 会走 catch 吗 · 变式 14",
    "prompt": "假设 /missing 返回 404，这段代码打印什么？",
    "code": "fetch(\"/missing\")\n  .then(res => console.log(res.ok))\n  .catch(() => console.log(\"network error\"));",
    "options": [
      "抛错未处理",
      "network error",
      "true",
      "false"
    ],
    "answer": 3,
    "output": "false",
    "why": "fetch 只在网络层失败时 reject。HTTP 404 仍然是一个成功返回的 Response，只是 res.ok 为 false、status 为 404，所以进入 then。",
    "point": "fetch 不会因 4xx/5xx 自动 reject；要自己检查 res.ok。"
  },
  {
    "id": "z146-js-practice-runtime-239",
    "level": "runtime",
    "title": "click() 之后才打印 after 吗 · 变式 14",
    "prompt": "假设 button 已存在，这段输出什么？",
    "code": "button.addEventListener(\"click\", () => console.log(\"click\"));\nbutton.click();\nconsole.log(\"after\");",
    "options": [
      "只打印 after",
      "只打印 click",
      "click after",
      "after click"
    ],
    "answer": 2,
    "output": "click\nafter",
    "why": "button.click() 会同步派发 click 事件，监听器在 click() 返回前执行，所以先打印 click，再执行下一行 after。",
    "point": "DOM 事件派发默认是同步的；异步的是用户真实操作发生的时机。"
  },
  {
    "id": "z146-js-practice-runtime-240",
    "level": "runtime",
    "title": "target 与 currentTarget · 变式 14",
    "prompt": "item 在 list 内部，点击 item 后输出什么？",
    "code": "list.addEventListener(\"click\", (e) => {\n  console.log(e.target.dataset.id, e.currentTarget === list);\n});\nitem.click();",
    "options": [
      "list true",
      "undefined true",
      "7 true",
      "7 false"
    ],
    "answer": 2,
    "output": "7 true",
    "why": "e.target 是实际被点的元素 item，它的 data-id 是 \"7\"；e.currentTarget 是挂监听器的 list，所以比较为 true。",
    "point": "target 是事件源，currentTarget 是当前监听器所在元素；事件委托靠这个区分。"
  },
  {
    "id": "z146-js-practice-runtime-241",
    "level": "runtime",
    "title": "queueMicrotask 排在哪里 · 变式 14",
    "prompt": "这段代码的打印顺序是什么？",
    "code": "queueMicrotask(() => console.log(\"micro\"));\nconsole.log(\"sync\");",
    "options": [
      "只打印 micro",
      "只打印 sync",
      "micro sync",
      "sync micro"
    ],
    "answer": 3,
    "output": "sync\nmicro",
    "why": "同步代码先执行完，queueMicrotask 注册的回调进入微任务队列，等调用栈清空后才执行。",
    "point": "queueMicrotask 与 Promise.then 同属微任务，晚于当前同步代码。"
  },
  {
    "id": "z146-js-practice-runtime-242",
    "level": "runtime",
    "title": "finally 在 then 之前还是之后 · 变式 14",
    "prompt": "这段 Promise 链的打印顺序是什么？",
    "code": "Promise.resolve()\n  .then(() => console.log(\"then\"))\n  .finally(() => console.log(\"finally\"));",
    "options": [
      "只打印 finally",
      "只打印 then",
      "finally then",
      "then finally"
    ],
    "answer": 3,
    "output": "then\nfinally",
    "why": "finally 注册在 then 之后，链式调用会等前一个 then 的回调完成再执行 finally，所以顺序是 then、finally。",
    "point": "finally 不接收成功值，也不改变结果；它用于清理，不用于转换数据。"
  },
  {
    "id": "z146-js-practice-runtime-243",
    "level": "runtime",
    "title": "同步与定时器 · 变式 14",
    "prompt": "输出顺序是？",
    "code": "console.log(\"A\");\nsetTimeout(()=>console.log(\"B\"),0);\nconsole.log(\"C\");",
    "options": [
      "A C B",
      "B A C",
      "C A B",
      "A B C"
    ],
    "answer": 0,
    "output": "A C B",
    "why": "定时器回调进入宏任务队列，同步代码先执行完。",
    "point": "setTimeout 0 也不是立即执行。"
  },
  {
    "id": "z146-js-practice-runtime-244",
    "level": "runtime",
    "title": "Promise 与定时器 · 变式 14",
    "prompt": "输出顺序是？",
    "code": "setTimeout(()=>console.log(\"T\"),0);\nPromise.resolve().then(()=>console.log(\"P\"));\nconsole.log(\"S\");",
    "options": [
      "S T P",
      "P S T",
      "T P S",
      "S P T"
    ],
    "answer": 3,
    "output": "S P T",
    "why": "同步 S 先；微任务 P 在当前轮末尾；宏任务 T 最后。",
    "point": "微任务优先于定时器宏任务。"
  },
  {
    "id": "z146-js-practice-runtime-245",
    "level": "runtime",
    "title": "async 执行顺序 · 变式 14",
    "prompt": "输出顺序是？",
    "code": "async function f(){console.log(\"1\");await null;console.log(\"2\");}\nf();\nconsole.log(\"3\");",
    "options": [
      "1 3 2",
      "3 1 2",
      "1 2 3 同步",
      "1 2 3"
    ],
    "answer": 0,
    "output": "1 3 2",
    "why": "await 后的代码进入微任务，先让出栈，外层 3 先打印。",
    "point": "await 会暂停函数，不阻塞主线程。"
  },
  {
    "id": "z146-js-practice-runtime-246",
    "level": "runtime",
    "title": "事件循环 · 变式 14",
    "prompt": "微任务与宏任务的关系是？",
    "options": [
      "微任务先于下一个宏任务",
      "两者完全并发",
      "微任务只在定时器中",
      "宏任务先于微任务"
    ],
    "answer": 0,
    "output": "微任务先于下一个宏任务",
    "why": "每轮宏任务结束后先清空微任务队列，再取下一个宏任务。",
    "point": "一个宏任务 → 清空微任务 → 下一个宏任务。"
  },
  {
    "id": "z146-js-practice-runtime-247",
    "level": "runtime",
    "title": "fetch 的返回 · 变式 14",
    "prompt": "调用 fetch 后立即得到的是？",
    "options": [
      "一个 Promise",
      "字符串",
      "undefined",
      "响应 JSON"
    ],
    "answer": 0,
    "output": "一个 Promise",
    "why": "fetch 返回 Promise，解析响应还要 await response.json()。",
    "point": "fetch 不会同步返回响应体。"
  },
  {
    "id": "z146-js-practice-runtime-248",
    "level": "runtime",
    "title": "once 监听 · 变式 14",
    "prompt": "按钮被点击两次，回调执行几次？",
    "code": "btn.addEventListener(\"click\", fn, {once:true});",
    "options": [
      "1",
      "2",
      "不确定",
      "0"
    ],
    "answer": 0,
    "output": "1",
    "why": "once:true 让监听器第一次触发后自动移除。",
    "point": "once 适合只处理一次的事件。"
  },
  {
    "id": "z146-js-practice-runtime-249",
    "level": "runtime",
    "title": "var 循环闭包 · 变式 14",
    "prompt": "输出什么？",
    "code": "for(var i=0;i<3;i++){\n  setTimeout(()=>console.log(i),0);\n}",
    "options": [
      "3 3 3",
      "undefined ×3",
      "抛错",
      "0 1 2"
    ],
    "answer": 0,
    "output": "3 3 3",
    "why": "var 只有一个函数作用域变量，回调执行时 i 已经是 3。",
    "point": "需要每次迭代独立变量时用 let。"
  },
  {
    "id": "z146-js-practice-runtime-250",
    "level": "runtime",
    "title": "let 循环闭包 · 变式 14",
    "prompt": "输出什么？",
    "code": "for(let i=0;i<3;i++){\n  setTimeout(()=>console.log(i),0);\n}",
    "options": [
      "3 3 3",
      "undefined ×3",
      "抛错",
      "0 1 2"
    ],
    "answer": 3,
    "output": "0 1 2",
    "why": "let 为每次循环创建新的绑定，回调捕获各自的 i。",
    "point": "let 的块级作用域解决经典闭包坑。"
  },
  {
    "id": "z146-js-practice-runtime-251",
    "level": "runtime",
    "title": "JSON 深拷贝 · 变式 14",
    "prompt": "JSON.parse(JSON.stringify(obj)) 会丢失什么？",
    "options": [
      "Date、undefined、函数等特殊值",
      "对象键",
      "数组长度",
      "所有数字"
    ],
    "answer": 0,
    "output": "Date、undefined、函数等特殊值",
    "why": "JSON 只支持有限类型，Date 会变字符串，undefined/函数会丢。",
    "point": "需要完整深拷贝用 structuredClone。"
  },
  {
    "id": "z146-js-practice-runtime-252",
    "level": "runtime",
    "title": "Promise.all 失败 · 变式 14",
    "prompt": "Promise.all([p1,p2]) 中 p2 reject 后？",
    "options": [
      "永远 pending",
      "等 p1 成功再 reject",
      "立即 reject",
      "返回 p1 的结果"
    ],
    "answer": 2,
    "output": "立即 reject",
    "why": "Promise.all 任一失败就立即 reject，其他结果被忽略。",
    "point": "需要全部结果用 allSettled。"
  },
  {
    "id": "z146-js-practice-runtime-253",
    "level": "runtime",
    "title": "同步、微任务与宏任务的顺序 · 变式 15",
    "prompt": "这段代码的打印顺序是什么？",
    "code": "console.log(\"A\");\nsetTimeout(() => console.log(\"B\"), 0);\nPromise.resolve().then(() => console.log(\"C\"));\nconsole.log(\"D\");",
    "options": [
      "A B C D",
      "A C D B",
      "A D C B",
      "A D B C"
    ],
    "answer": 2,
    "output": "A\nD\nC\nB",
    "why": "先执行全部同步代码 A、D。当前调用栈清空后先清微任务队列，打印 C；setTimeout 的回调属于宏任务，最后打印 B。",
    "point": "一次事件循环：同步代码 → 清空微任务 → 取一个宏任务。"
  },
  {
    "id": "z146-js-practice-runtime-254",
    "level": "runtime",
    "title": "await 把后续代码放到哪里 · 变式 15",
    "prompt": "run() 调用后，控制台顺序是什么？",
    "code": "async function run() {\n  console.log(1);\n  await null;\n  console.log(2);\n}\nrun();\nconsole.log(3);",
    "options": [
      "1 2 3",
      "3 1 2",
      "1 3 2",
      "1 2 并行 3"
    ],
    "answer": 2,
    "output": "1\n3\n2",
    "why": "run 执行到 await 时暂停，把后面的 console.log(2) 放进微任务；同步继续打印 3。调用栈清空后才打印 2。",
    "point": "await 后面的代码是异步续体，不会阻塞外层同步代码。"
  },
  {
    "id": "z146-js-practice-runtime-255",
    "level": "runtime",
    "title": "Promise.all 遇到一个失败 · 变式 15",
    "prompt": "最终会进入哪个回调，打印什么？",
    "code": "Promise.all([\n  Promise.resolve(\"ok\"),\n  Promise.reject(\"boom\")\n]).then(v => console.log(\"then\", v))\n  .catch(e => console.log(\"catch\", e));",
    "options": [
      "then ok",
      "then [\"ok\", \"boom\"]",
      "catch boom",
      "什么都不打印"
    ],
    "answer": 2,
    "output": "catch boom",
    "why": "Promise.all 只要有一个输入 rejected，整个结果就 rejected，并采用第一个失败原因 \"boom\"；then 的成功回调不会执行。",
    "point": "Promise.all 快速失败；要保留部分成功结果用 allSettled。"
  },
  {
    "id": "z146-js-practice-runtime-256",
    "level": "runtime",
    "title": "fetch 404 会走 catch 吗 · 变式 15",
    "prompt": "假设 /missing 返回 404，这段代码打印什么？",
    "code": "fetch(\"/missing\")\n  .then(res => console.log(res.ok))\n  .catch(() => console.log(\"network error\"));",
    "options": [
      "true",
      "network error",
      "false",
      "抛错未处理"
    ],
    "answer": 2,
    "output": "false",
    "why": "fetch 只在网络层失败时 reject。HTTP 404 仍然是一个成功返回的 Response，只是 res.ok 为 false、status 为 404，所以进入 then。",
    "point": "fetch 不会因 4xx/5xx 自动 reject；要自己检查 res.ok。"
  },
  {
    "id": "z146-js-practice-runtime-257",
    "level": "runtime",
    "title": "click() 之后才打印 after 吗 · 变式 15",
    "prompt": "假设 button 已存在，这段输出什么？",
    "code": "button.addEventListener(\"click\", () => console.log(\"click\"));\nbutton.click();\nconsole.log(\"after\");",
    "options": [
      "click after",
      "只打印 click",
      "after click",
      "只打印 after"
    ],
    "answer": 0,
    "output": "click\nafter",
    "why": "button.click() 会同步派发 click 事件，监听器在 click() 返回前执行，所以先打印 click，再执行下一行 after。",
    "point": "DOM 事件派发默认是同步的；异步的是用户真实操作发生的时机。"
  },
  {
    "id": "z146-js-practice-runtime-258",
    "level": "runtime",
    "title": "target 与 currentTarget · 变式 15",
    "prompt": "item 在 list 内部，点击 item 后输出什么？",
    "code": "list.addEventListener(\"click\", (e) => {\n  console.log(e.target.dataset.id, e.currentTarget === list);\n});\nitem.click();",
    "options": [
      "7 true",
      "undefined true",
      "7 false",
      "list true"
    ],
    "answer": 0,
    "output": "7 true",
    "why": "e.target 是实际被点的元素 item，它的 data-id 是 \"7\"；e.currentTarget 是挂监听器的 list，所以比较为 true。",
    "point": "target 是事件源，currentTarget 是当前监听器所在元素；事件委托靠这个区分。"
  },
  {
    "id": "z146-js-practice-runtime-259",
    "level": "runtime",
    "title": "queueMicrotask 排在哪里 · 变式 15",
    "prompt": "这段代码的打印顺序是什么？",
    "code": "queueMicrotask(() => console.log(\"micro\"));\nconsole.log(\"sync\");",
    "options": [
      "micro sync",
      "只打印 sync",
      "sync micro",
      "只打印 micro"
    ],
    "answer": 2,
    "output": "sync\nmicro",
    "why": "同步代码先执行完，queueMicrotask 注册的回调进入微任务队列，等调用栈清空后才执行。",
    "point": "queueMicrotask 与 Promise.then 同属微任务，晚于当前同步代码。"
  },
  {
    "id": "z146-js-practice-runtime-260",
    "level": "runtime",
    "title": "finally 在 then 之前还是之后 · 变式 15",
    "prompt": "这段 Promise 链的打印顺序是什么？",
    "code": "Promise.resolve()\n  .then(() => console.log(\"then\"))\n  .finally(() => console.log(\"finally\"));",
    "options": [
      "finally then",
      "只打印 then",
      "then finally",
      "只打印 finally"
    ],
    "answer": 2,
    "output": "then\nfinally",
    "why": "finally 注册在 then 之后，链式调用会等前一个 then 的回调完成再执行 finally，所以顺序是 then、finally。",
    "point": "finally 不接收成功值，也不改变结果；它用于清理，不用于转换数据。"
  },
  {
    "id": "z146-js-practice-runtime-261",
    "level": "runtime",
    "title": "同步与定时器 · 变式 15",
    "prompt": "输出顺序是？",
    "code": "console.log(\"A\");\nsetTimeout(()=>console.log(\"B\"),0);\nconsole.log(\"C\");",
    "options": [
      "C A B",
      "A C B",
      "A B C",
      "B A C"
    ],
    "answer": 1,
    "output": "A C B",
    "why": "定时器回调进入宏任务队列，同步代码先执行完。",
    "point": "setTimeout 0 也不是立即执行。"
  },
  {
    "id": "z146-js-practice-runtime-262",
    "level": "runtime",
    "title": "Promise 与定时器 · 变式 15",
    "prompt": "输出顺序是？",
    "code": "setTimeout(()=>console.log(\"T\"),0);\nPromise.resolve().then(()=>console.log(\"P\"));\nconsole.log(\"S\");",
    "options": [
      "T P S",
      "S T P",
      "S P T",
      "P S T"
    ],
    "answer": 2,
    "output": "S P T",
    "why": "同步 S 先；微任务 P 在当前轮末尾；宏任务 T 最后。",
    "point": "微任务优先于定时器宏任务。"
  },
  {
    "id": "z146-js-practice-runtime-263",
    "level": "runtime",
    "title": "async 执行顺序 · 变式 15",
    "prompt": "输出顺序是？",
    "code": "async function f(){console.log(\"1\");await null;console.log(\"2\");}\nf();\nconsole.log(\"3\");",
    "options": [
      "1 2 3 同步",
      "1 3 2",
      "1 2 3",
      "3 1 2"
    ],
    "answer": 1,
    "output": "1 3 2",
    "why": "await 后的代码进入微任务，先让出栈，外层 3 先打印。",
    "point": "await 会暂停函数，不阻塞主线程。"
  },
  {
    "id": "z146-js-practice-runtime-264",
    "level": "runtime",
    "title": "事件循环 · 变式 15",
    "prompt": "微任务与宏任务的关系是？",
    "options": [
      "微任务只在定时器中",
      "微任务先于下一个宏任务",
      "宏任务先于微任务",
      "两者完全并发"
    ],
    "answer": 1,
    "output": "微任务先于下一个宏任务",
    "why": "每轮宏任务结束后先清空微任务队列，再取下一个宏任务。",
    "point": "一个宏任务 → 清空微任务 → 下一个宏任务。"
  },
  {
    "id": "z146-js-practice-runtime-265",
    "level": "runtime",
    "title": "fetch 的返回 · 变式 15",
    "prompt": "调用 fetch 后立即得到的是？",
    "options": [
      "undefined",
      "一个 Promise",
      "响应 JSON",
      "字符串"
    ],
    "answer": 1,
    "output": "一个 Promise",
    "why": "fetch 返回 Promise，解析响应还要 await response.json()。",
    "point": "fetch 不会同步返回响应体。"
  },
  {
    "id": "z146-js-practice-runtime-266",
    "level": "runtime",
    "title": "once 监听 · 变式 15",
    "prompt": "按钮被点击两次，回调执行几次？",
    "code": "btn.addEventListener(\"click\", fn, {once:true});",
    "options": [
      "不确定",
      "1",
      "0",
      "2"
    ],
    "answer": 1,
    "output": "1",
    "why": "once:true 让监听器第一次触发后自动移除。",
    "point": "once 适合只处理一次的事件。"
  },
  {
    "id": "z146-js-practice-runtime-267",
    "level": "runtime",
    "title": "var 循环闭包 · 变式 15",
    "prompt": "输出什么？",
    "code": "for(var i=0;i<3;i++){\n  setTimeout(()=>console.log(i),0);\n}",
    "options": [
      "抛错",
      "3 3 3",
      "0 1 2",
      "undefined ×3"
    ],
    "answer": 1,
    "output": "3 3 3",
    "why": "var 只有一个函数作用域变量，回调执行时 i 已经是 3。",
    "point": "需要每次迭代独立变量时用 let。"
  },
  {
    "id": "z146-js-practice-runtime-268",
    "level": "runtime",
    "title": "let 循环闭包 · 变式 15",
    "prompt": "输出什么？",
    "code": "for(let i=0;i<3;i++){\n  setTimeout(()=>console.log(i),0);\n}",
    "options": [
      "抛错",
      "3 3 3",
      "0 1 2",
      "undefined ×3"
    ],
    "answer": 2,
    "output": "0 1 2",
    "why": "let 为每次循环创建新的绑定，回调捕获各自的 i。",
    "point": "let 的块级作用域解决经典闭包坑。"
  },
  {
    "id": "z146-js-practice-runtime-269",
    "level": "runtime",
    "title": "JSON 深拷贝 · 变式 15",
    "prompt": "JSON.parse(JSON.stringify(obj)) 会丢失什么？",
    "options": [
      "数组长度",
      "Date、undefined、函数等特殊值",
      "所有数字",
      "对象键"
    ],
    "answer": 1,
    "output": "Date、undefined、函数等特殊值",
    "why": "JSON 只支持有限类型，Date 会变字符串，undefined/函数会丢。",
    "point": "需要完整深拷贝用 structuredClone。"
  },
  {
    "id": "z146-js-practice-runtime-270",
    "level": "runtime",
    "title": "Promise.all 失败 · 变式 15",
    "prompt": "Promise.all([p1,p2]) 中 p2 reject 后？",
    "options": [
      "永远 pending",
      "立即 reject",
      "等 p1 成功再 reject",
      "返回 p1 的结果"
    ],
    "answer": 1,
    "output": "立即 reject",
    "why": "Promise.all 任一失败就立即 reject，其他结果被忽略。",
    "point": "需要全部结果用 allSettled。"
  },
  {
    "id": "z146-js-practice-runtime-271",
    "level": "runtime",
    "title": "同步、微任务与宏任务的顺序 · 变式 16",
    "prompt": "这段代码的打印顺序是什么？",
    "code": "console.log(\"A\");\nsetTimeout(() => console.log(\"B\"), 0);\nPromise.resolve().then(() => console.log(\"C\"));\nconsole.log(\"D\");",
    "options": [
      "A C D B",
      "A D C B",
      "A D B C",
      "A B C D"
    ],
    "answer": 1,
    "output": "A\nD\nC\nB",
    "why": "先执行全部同步代码 A、D。当前调用栈清空后先清微任务队列，打印 C；setTimeout 的回调属于宏任务，最后打印 B。",
    "point": "一次事件循环：同步代码 → 清空微任务 → 取一个宏任务。"
  },
  {
    "id": "z146-js-practice-runtime-272",
    "level": "runtime",
    "title": "await 把后续代码放到哪里 · 变式 16",
    "prompt": "run() 调用后，控制台顺序是什么？",
    "code": "async function run() {\n  console.log(1);\n  await null;\n  console.log(2);\n}\nrun();\nconsole.log(3);",
    "options": [
      "3 1 2",
      "1 3 2",
      "1 2 并行 3",
      "1 2 3"
    ],
    "answer": 1,
    "output": "1\n3\n2",
    "why": "run 执行到 await 时暂停，把后面的 console.log(2) 放进微任务；同步继续打印 3。调用栈清空后才打印 2。",
    "point": "await 后面的代码是异步续体，不会阻塞外层同步代码。"
  },
  {
    "id": "z146-js-practice-runtime-273",
    "level": "runtime",
    "title": "Promise.all 遇到一个失败 · 变式 16",
    "prompt": "最终会进入哪个回调，打印什么？",
    "code": "Promise.all([\n  Promise.resolve(\"ok\"),\n  Promise.reject(\"boom\")\n]).then(v => console.log(\"then\", v))\n  .catch(e => console.log(\"catch\", e));",
    "options": [
      "then [\"ok\", \"boom\"]",
      "catch boom",
      "什么都不打印",
      "then ok"
    ],
    "answer": 1,
    "output": "catch boom",
    "why": "Promise.all 只要有一个输入 rejected，整个结果就 rejected，并采用第一个失败原因 \"boom\"；then 的成功回调不会执行。",
    "point": "Promise.all 快速失败；要保留部分成功结果用 allSettled。"
  },
  {
    "id": "z146-js-practice-runtime-274",
    "level": "runtime",
    "title": "fetch 404 会走 catch 吗 · 变式 16",
    "prompt": "假设 /missing 返回 404，这段代码打印什么？",
    "code": "fetch(\"/missing\")\n  .then(res => console.log(res.ok))\n  .catch(() => console.log(\"network error\"));",
    "options": [
      "network error",
      "false",
      "抛错未处理",
      "true"
    ],
    "answer": 1,
    "output": "false",
    "why": "fetch 只在网络层失败时 reject。HTTP 404 仍然是一个成功返回的 Response，只是 res.ok 为 false、status 为 404，所以进入 then。",
    "point": "fetch 不会因 4xx/5xx 自动 reject；要自己检查 res.ok。"
  },
  {
    "id": "z146-js-practice-runtime-275",
    "level": "runtime",
    "title": "click() 之后才打印 after 吗 · 变式 16",
    "prompt": "假设 button 已存在，这段输出什么？",
    "code": "button.addEventListener(\"click\", () => console.log(\"click\"));\nbutton.click();\nconsole.log(\"after\");",
    "options": [
      "只打印 click",
      "after click",
      "只打印 after",
      "click after"
    ],
    "answer": 3,
    "output": "click\nafter",
    "why": "button.click() 会同步派发 click 事件，监听器在 click() 返回前执行，所以先打印 click，再执行下一行 after。",
    "point": "DOM 事件派发默认是同步的；异步的是用户真实操作发生的时机。"
  },
  {
    "id": "z146-js-practice-runtime-276",
    "level": "runtime",
    "title": "target 与 currentTarget · 变式 16",
    "prompt": "item 在 list 内部，点击 item 后输出什么？",
    "code": "list.addEventListener(\"click\", (e) => {\n  console.log(e.target.dataset.id, e.currentTarget === list);\n});\nitem.click();",
    "options": [
      "undefined true",
      "7 false",
      "list true",
      "7 true"
    ],
    "answer": 3,
    "output": "7 true",
    "why": "e.target 是实际被点的元素 item，它的 data-id 是 \"7\"；e.currentTarget 是挂监听器的 list，所以比较为 true。",
    "point": "target 是事件源，currentTarget 是当前监听器所在元素；事件委托靠这个区分。"
  },
  {
    "id": "z146-js-practice-runtime-277",
    "level": "runtime",
    "title": "queueMicrotask 排在哪里 · 变式 16",
    "prompt": "这段代码的打印顺序是什么？",
    "code": "queueMicrotask(() => console.log(\"micro\"));\nconsole.log(\"sync\");",
    "options": [
      "只打印 sync",
      "sync micro",
      "只打印 micro",
      "micro sync"
    ],
    "answer": 1,
    "output": "sync\nmicro",
    "why": "同步代码先执行完，queueMicrotask 注册的回调进入微任务队列，等调用栈清空后才执行。",
    "point": "queueMicrotask 与 Promise.then 同属微任务，晚于当前同步代码。"
  },
  {
    "id": "z146-js-practice-runtime-278",
    "level": "runtime",
    "title": "finally 在 then 之前还是之后 · 变式 16",
    "prompt": "这段 Promise 链的打印顺序是什么？",
    "code": "Promise.resolve()\n  .then(() => console.log(\"then\"))\n  .finally(() => console.log(\"finally\"));",
    "options": [
      "只打印 then",
      "then finally",
      "只打印 finally",
      "finally then"
    ],
    "answer": 1,
    "output": "then\nfinally",
    "why": "finally 注册在 then 之后，链式调用会等前一个 then 的回调完成再执行 finally，所以顺序是 then、finally。",
    "point": "finally 不接收成功值，也不改变结果；它用于清理，不用于转换数据。"
  },
  {
    "id": "z146-js-practice-runtime-279",
    "level": "runtime",
    "title": "同步与定时器 · 变式 16",
    "prompt": "输出顺序是？",
    "code": "console.log(\"A\");\nsetTimeout(()=>console.log(\"B\"),0);\nconsole.log(\"C\");",
    "options": [
      "C A B",
      "B A C",
      "A C B",
      "A B C"
    ],
    "answer": 2,
    "output": "A C B",
    "why": "定时器回调进入宏任务队列，同步代码先执行完。",
    "point": "setTimeout 0 也不是立即执行。"
  },
  {
    "id": "z146-js-practice-runtime-280",
    "level": "runtime",
    "title": "Promise 与定时器 · 变式 16",
    "prompt": "输出顺序是？",
    "code": "setTimeout(()=>console.log(\"T\"),0);\nPromise.resolve().then(()=>console.log(\"P\"));\nconsole.log(\"S\");",
    "options": [
      "T P S",
      "P S T",
      "S T P",
      "S P T"
    ],
    "answer": 3,
    "output": "S P T",
    "why": "同步 S 先；微任务 P 在当前轮末尾；宏任务 T 最后。",
    "point": "微任务优先于定时器宏任务。"
  },
  {
    "id": "z146-js-practice-runtime-281",
    "level": "runtime",
    "title": "async 执行顺序 · 变式 16",
    "prompt": "输出顺序是？",
    "code": "async function f(){console.log(\"1\");await null;console.log(\"2\");}\nf();\nconsole.log(\"3\");",
    "options": [
      "1 2 3 同步",
      "3 1 2",
      "1 3 2",
      "1 2 3"
    ],
    "answer": 2,
    "output": "1 3 2",
    "why": "await 后的代码进入微任务，先让出栈，外层 3 先打印。",
    "point": "await 会暂停函数，不阻塞主线程。"
  },
  {
    "id": "z146-js-practice-runtime-282",
    "level": "runtime",
    "title": "事件循环 · 变式 16",
    "prompt": "微任务与宏任务的关系是？",
    "options": [
      "微任务只在定时器中",
      "两者完全并发",
      "微任务先于下一个宏任务",
      "宏任务先于微任务"
    ],
    "answer": 2,
    "output": "微任务先于下一个宏任务",
    "why": "每轮宏任务结束后先清空微任务队列，再取下一个宏任务。",
    "point": "一个宏任务 → 清空微任务 → 下一个宏任务。"
  },
  {
    "id": "z146-js-practice-runtime-283",
    "level": "runtime",
    "title": "fetch 的返回 · 变式 16",
    "prompt": "调用 fetch 后立即得到的是？",
    "options": [
      "undefined",
      "字符串",
      "一个 Promise",
      "响应 JSON"
    ],
    "answer": 2,
    "output": "一个 Promise",
    "why": "fetch 返回 Promise，解析响应还要 await response.json()。",
    "point": "fetch 不会同步返回响应体。"
  },
  {
    "id": "z146-js-practice-runtime-284",
    "level": "runtime",
    "title": "once 监听 · 变式 16",
    "prompt": "按钮被点击两次，回调执行几次？",
    "code": "btn.addEventListener(\"click\", fn, {once:true});",
    "options": [
      "不确定",
      "2",
      "1",
      "0"
    ],
    "answer": 2,
    "output": "1",
    "why": "once:true 让监听器第一次触发后自动移除。",
    "point": "once 适合只处理一次的事件。"
  },
  {
    "id": "z146-js-practice-runtime-285",
    "level": "runtime",
    "title": "var 循环闭包 · 变式 16",
    "prompt": "输出什么？",
    "code": "for(var i=0;i<3;i++){\n  setTimeout(()=>console.log(i),0);\n}",
    "options": [
      "抛错",
      "undefined ×3",
      "3 3 3",
      "0 1 2"
    ],
    "answer": 2,
    "output": "3 3 3",
    "why": "var 只有一个函数作用域变量，回调执行时 i 已经是 3。",
    "point": "需要每次迭代独立变量时用 let。"
  },
  {
    "id": "z146-js-practice-runtime-286",
    "level": "runtime",
    "title": "let 循环闭包 · 变式 16",
    "prompt": "输出什么？",
    "code": "for(let i=0;i<3;i++){\n  setTimeout(()=>console.log(i),0);\n}",
    "options": [
      "抛错",
      "undefined ×3",
      "3 3 3",
      "0 1 2"
    ],
    "answer": 3,
    "output": "0 1 2",
    "why": "let 为每次循环创建新的绑定，回调捕获各自的 i。",
    "point": "let 的块级作用域解决经典闭包坑。"
  },
  {
    "id": "z146-js-practice-runtime-287",
    "level": "runtime",
    "title": "JSON 深拷贝 · 变式 16",
    "prompt": "JSON.parse(JSON.stringify(obj)) 会丢失什么？",
    "options": [
      "数组长度",
      "对象键",
      "Date、undefined、函数等特殊值",
      "所有数字"
    ],
    "answer": 2,
    "output": "Date、undefined、函数等特殊值",
    "why": "JSON 只支持有限类型，Date 会变字符串，undefined/函数会丢。",
    "point": "需要完整深拷贝用 structuredClone。"
  },
  {
    "id": "z146-js-practice-runtime-288",
    "level": "runtime",
    "title": "Promise.all 失败 · 变式 16",
    "prompt": "Promise.all([p1,p2]) 中 p2 reject 后？",
    "options": [
      "立即 reject",
      "返回 p1 的结果",
      "等 p1 成功再 reject",
      "永远 pending"
    ],
    "answer": 0,
    "output": "立即 reject",
    "why": "Promise.all 任一失败就立即 reject，其他结果被忽略。",
    "point": "需要全部结果用 allSettled。"
  },
  {
    "id": "z146-js-practice-runtime-289",
    "level": "runtime",
    "title": "同步、微任务与宏任务的顺序 · 变式 17",
    "prompt": "这段代码的打印顺序是什么？",
    "code": "console.log(\"A\");\nsetTimeout(() => console.log(\"B\"), 0);\nPromise.resolve().then(() => console.log(\"C\"));\nconsole.log(\"D\");",
    "options": [
      "A D C B",
      "A C D B",
      "A D B C",
      "A B C D"
    ],
    "answer": 0,
    "output": "A\nD\nC\nB",
    "why": "先执行全部同步代码 A、D。当前调用栈清空后先清微任务队列，打印 C；setTimeout 的回调属于宏任务，最后打印 B。",
    "point": "一次事件循环：同步代码 → 清空微任务 → 取一个宏任务。"
  },
  {
    "id": "z146-js-practice-runtime-290",
    "level": "runtime",
    "title": "await 把后续代码放到哪里 · 变式 17",
    "prompt": "run() 调用后，控制台顺序是什么？",
    "code": "async function run() {\n  console.log(1);\n  await null;\n  console.log(2);\n}\nrun();\nconsole.log(3);",
    "options": [
      "1 3 2",
      "3 1 2",
      "1 2 并行 3",
      "1 2 3"
    ],
    "answer": 0,
    "output": "1\n3\n2",
    "why": "run 执行到 await 时暂停，把后面的 console.log(2) 放进微任务；同步继续打印 3。调用栈清空后才打印 2。",
    "point": "await 后面的代码是异步续体，不会阻塞外层同步代码。"
  },
  {
    "id": "z146-js-practice-runtime-291",
    "level": "runtime",
    "title": "Promise.all 遇到一个失败 · 变式 17",
    "prompt": "最终会进入哪个回调，打印什么？",
    "code": "Promise.all([\n  Promise.resolve(\"ok\"),\n  Promise.reject(\"boom\")\n]).then(v => console.log(\"then\", v))\n  .catch(e => console.log(\"catch\", e));",
    "options": [
      "catch boom",
      "then [\"ok\", \"boom\"]",
      "什么都不打印",
      "then ok"
    ],
    "answer": 0,
    "output": "catch boom",
    "why": "Promise.all 只要有一个输入 rejected，整个结果就 rejected，并采用第一个失败原因 \"boom\"；then 的成功回调不会执行。",
    "point": "Promise.all 快速失败；要保留部分成功结果用 allSettled。"
  },
  {
    "id": "z146-js-practice-runtime-292",
    "level": "runtime",
    "title": "fetch 404 会走 catch 吗 · 变式 17",
    "prompt": "假设 /missing 返回 404，这段代码打印什么？",
    "code": "fetch(\"/missing\")\n  .then(res => console.log(res.ok))\n  .catch(() => console.log(\"network error\"));",
    "options": [
      "false",
      "network error",
      "抛错未处理",
      "true"
    ],
    "answer": 0,
    "output": "false",
    "why": "fetch 只在网络层失败时 reject。HTTP 404 仍然是一个成功返回的 Response，只是 res.ok 为 false、status 为 404，所以进入 then。",
    "point": "fetch 不会因 4xx/5xx 自动 reject；要自己检查 res.ok。"
  },
  {
    "id": "z146-js-practice-runtime-293",
    "level": "runtime",
    "title": "click() 之后才打印 after 吗 · 变式 17",
    "prompt": "假设 button 已存在，这段输出什么？",
    "code": "button.addEventListener(\"click\", () => console.log(\"click\"));\nbutton.click();\nconsole.log(\"after\");",
    "options": [
      "after click",
      "只打印 click",
      "只打印 after",
      "click after"
    ],
    "answer": 3,
    "output": "click\nafter",
    "why": "button.click() 会同步派发 click 事件，监听器在 click() 返回前执行，所以先打印 click，再执行下一行 after。",
    "point": "DOM 事件派发默认是同步的；异步的是用户真实操作发生的时机。"
  },
  {
    "id": "z146-js-practice-runtime-294",
    "level": "runtime",
    "title": "target 与 currentTarget · 变式 17",
    "prompt": "item 在 list 内部，点击 item 后输出什么？",
    "code": "list.addEventListener(\"click\", (e) => {\n  console.log(e.target.dataset.id, e.currentTarget === list);\n});\nitem.click();",
    "options": [
      "7 false",
      "undefined true",
      "list true",
      "7 true"
    ],
    "answer": 3,
    "output": "7 true",
    "why": "e.target 是实际被点的元素 item，它的 data-id 是 \"7\"；e.currentTarget 是挂监听器的 list，所以比较为 true。",
    "point": "target 是事件源，currentTarget 是当前监听器所在元素；事件委托靠这个区分。"
  },
  {
    "id": "z146-js-practice-runtime-295",
    "level": "runtime",
    "title": "queueMicrotask 排在哪里 · 变式 17",
    "prompt": "这段代码的打印顺序是什么？",
    "code": "queueMicrotask(() => console.log(\"micro\"));\nconsole.log(\"sync\");",
    "options": [
      "sync micro",
      "只打印 sync",
      "只打印 micro",
      "micro sync"
    ],
    "answer": 0,
    "output": "sync\nmicro",
    "why": "同步代码先执行完，queueMicrotask 注册的回调进入微任务队列，等调用栈清空后才执行。",
    "point": "queueMicrotask 与 Promise.then 同属微任务，晚于当前同步代码。"
  },
  {
    "id": "z146-js-practice-runtime-296",
    "level": "runtime",
    "title": "finally 在 then 之前还是之后 · 变式 17",
    "prompt": "这段 Promise 链的打印顺序是什么？",
    "code": "Promise.resolve()\n  .then(() => console.log(\"then\"))\n  .finally(() => console.log(\"finally\"));",
    "options": [
      "then finally",
      "只打印 then",
      "只打印 finally",
      "finally then"
    ],
    "answer": 0,
    "output": "then\nfinally",
    "why": "finally 注册在 then 之后，链式调用会等前一个 then 的回调完成再执行 finally，所以顺序是 then、finally。",
    "point": "finally 不接收成功值，也不改变结果；它用于清理，不用于转换数据。"
  },
  {
    "id": "z146-js-practice-runtime-297",
    "level": "runtime",
    "title": "同步与定时器 · 变式 17",
    "prompt": "输出顺序是？",
    "code": "console.log(\"A\");\nsetTimeout(()=>console.log(\"B\"),0);\nconsole.log(\"C\");",
    "options": [
      "B A C",
      "A B C",
      "C A B",
      "A C B"
    ],
    "answer": 3,
    "output": "A C B",
    "why": "定时器回调进入宏任务队列，同步代码先执行完。",
    "point": "setTimeout 0 也不是立即执行。"
  },
  {
    "id": "z146-js-practice-runtime-298",
    "level": "runtime",
    "title": "Promise 与定时器 · 变式 17",
    "prompt": "输出顺序是？",
    "code": "setTimeout(()=>console.log(\"T\"),0);\nPromise.resolve().then(()=>console.log(\"P\"));\nconsole.log(\"S\");",
    "options": [
      "P S T",
      "S P T",
      "T P S",
      "S T P"
    ],
    "answer": 1,
    "output": "S P T",
    "why": "同步 S 先；微任务 P 在当前轮末尾；宏任务 T 最后。",
    "point": "微任务优先于定时器宏任务。"
  },
  {
    "id": "z146-js-practice-runtime-299",
    "level": "runtime",
    "title": "async 执行顺序 · 变式 17",
    "prompt": "输出顺序是？",
    "code": "async function f(){console.log(\"1\");await null;console.log(\"2\");}\nf();\nconsole.log(\"3\");",
    "options": [
      "3 1 2",
      "1 2 3",
      "1 2 3 同步",
      "1 3 2"
    ],
    "answer": 3,
    "output": "1 3 2",
    "why": "await 后的代码进入微任务，先让出栈，外层 3 先打印。",
    "point": "await 会暂停函数，不阻塞主线程。"
  },
  {
    "id": "z146-js-practice-runtime-300",
    "level": "runtime",
    "title": "事件循环 · 变式 17",
    "prompt": "微任务与宏任务的关系是？",
    "options": [
      "两者完全并发",
      "宏任务先于微任务",
      "微任务只在定时器中",
      "微任务先于下一个宏任务"
    ],
    "answer": 3,
    "output": "微任务先于下一个宏任务",
    "why": "每轮宏任务结束后先清空微任务队列，再取下一个宏任务。",
    "point": "一个宏任务 → 清空微任务 → 下一个宏任务。"
  },
  {
    "id": "z146-js-practice-runtime-301",
    "level": "runtime",
    "title": "fetch 的返回 · 变式 17",
    "prompt": "调用 fetch 后立即得到的是？",
    "options": [
      "字符串",
      "响应 JSON",
      "undefined",
      "一个 Promise"
    ],
    "answer": 3,
    "output": "一个 Promise",
    "why": "fetch 返回 Promise，解析响应还要 await response.json()。",
    "point": "fetch 不会同步返回响应体。"
  },
  {
    "id": "z146-js-practice-runtime-302",
    "level": "runtime",
    "title": "once 监听 · 变式 17",
    "prompt": "按钮被点击两次，回调执行几次？",
    "code": "btn.addEventListener(\"click\", fn, {once:true});",
    "options": [
      "2",
      "0",
      "不确定",
      "1"
    ],
    "answer": 3,
    "output": "1",
    "why": "once:true 让监听器第一次触发后自动移除。",
    "point": "once 适合只处理一次的事件。"
  },
  {
    "id": "z146-js-practice-runtime-303",
    "level": "runtime",
    "title": "var 循环闭包 · 变式 17",
    "prompt": "输出什么？",
    "code": "for(var i=0;i<3;i++){\n  setTimeout(()=>console.log(i),0);\n}",
    "options": [
      "undefined ×3",
      "0 1 2",
      "抛错",
      "3 3 3"
    ],
    "answer": 3,
    "output": "3 3 3",
    "why": "var 只有一个函数作用域变量，回调执行时 i 已经是 3。",
    "point": "需要每次迭代独立变量时用 let。"
  },
  {
    "id": "z146-js-practice-runtime-304",
    "level": "runtime",
    "title": "let 循环闭包 · 变式 17",
    "prompt": "输出什么？",
    "code": "for(let i=0;i<3;i++){\n  setTimeout(()=>console.log(i),0);\n}",
    "options": [
      "undefined ×3",
      "0 1 2",
      "抛错",
      "3 3 3"
    ],
    "answer": 1,
    "output": "0 1 2",
    "why": "let 为每次循环创建新的绑定，回调捕获各自的 i。",
    "point": "let 的块级作用域解决经典闭包坑。"
  },
  {
    "id": "z146-js-practice-runtime-305",
    "level": "runtime",
    "title": "JSON 深拷贝 · 变式 17",
    "prompt": "JSON.parse(JSON.stringify(obj)) 会丢失什么？",
    "options": [
      "对象键",
      "所有数字",
      "数组长度",
      "Date、undefined、函数等特殊值"
    ],
    "answer": 3,
    "output": "Date、undefined、函数等特殊值",
    "why": "JSON 只支持有限类型，Date 会变字符串，undefined/函数会丢。",
    "point": "需要完整深拷贝用 structuredClone。"
  },
  {
    "id": "z146-js-practice-runtime-306",
    "level": "runtime",
    "title": "Promise.all 失败 · 变式 17",
    "prompt": "Promise.all([p1,p2]) 中 p2 reject 后？",
    "options": [
      "返回 p1 的结果",
      "永远 pending",
      "立即 reject",
      "等 p1 成功再 reject"
    ],
    "answer": 2,
    "output": "立即 reject",
    "why": "Promise.all 任一失败就立即 reject，其他结果被忽略。",
    "point": "需要全部结果用 allSettled。"
  },
  {
    "id": "z146-js-practice-runtime-307",
    "level": "runtime",
    "title": "同步、微任务与宏任务的顺序 · 变式 18",
    "prompt": "这段代码的打印顺序是什么？",
    "code": "console.log(\"A\");\nsetTimeout(() => console.log(\"B\"), 0);\nPromise.resolve().then(() => console.log(\"C\"));\nconsole.log(\"D\");",
    "options": [
      "A C D B",
      "A B C D",
      "A D B C",
      "A D C B"
    ],
    "answer": 3,
    "output": "A\nD\nC\nB",
    "why": "先执行全部同步代码 A、D。当前调用栈清空后先清微任务队列，打印 C；setTimeout 的回调属于宏任务，最后打印 B。",
    "point": "一次事件循环：同步代码 → 清空微任务 → 取一个宏任务。"
  },
  {
    "id": "z146-js-practice-runtime-308",
    "level": "runtime",
    "title": "await 把后续代码放到哪里 · 变式 18",
    "prompt": "run() 调用后，控制台顺序是什么？",
    "code": "async function run() {\n  console.log(1);\n  await null;\n  console.log(2);\n}\nrun();\nconsole.log(3);",
    "options": [
      "3 1 2",
      "1 2 3",
      "1 2 并行 3",
      "1 3 2"
    ],
    "answer": 3,
    "output": "1\n3\n2",
    "why": "run 执行到 await 时暂停，把后面的 console.log(2) 放进微任务；同步继续打印 3。调用栈清空后才打印 2。",
    "point": "await 后面的代码是异步续体，不会阻塞外层同步代码。"
  },
  {
    "id": "z146-js-practice-runtime-309",
    "level": "runtime",
    "title": "Promise.all 遇到一个失败 · 变式 18",
    "prompt": "最终会进入哪个回调，打印什么？",
    "code": "Promise.all([\n  Promise.resolve(\"ok\"),\n  Promise.reject(\"boom\")\n]).then(v => console.log(\"then\", v))\n  .catch(e => console.log(\"catch\", e));",
    "options": [
      "then [\"ok\", \"boom\"]",
      "then ok",
      "什么都不打印",
      "catch boom"
    ],
    "answer": 3,
    "output": "catch boom",
    "why": "Promise.all 只要有一个输入 rejected，整个结果就 rejected，并采用第一个失败原因 \"boom\"；then 的成功回调不会执行。",
    "point": "Promise.all 快速失败；要保留部分成功结果用 allSettled。"
  },
  {
    "id": "z146-js-practice-runtime-310",
    "level": "runtime",
    "title": "fetch 404 会走 catch 吗 · 变式 18",
    "prompt": "假设 /missing 返回 404，这段代码打印什么？",
    "code": "fetch(\"/missing\")\n  .then(res => console.log(res.ok))\n  .catch(() => console.log(\"network error\"));",
    "options": [
      "network error",
      "true",
      "抛错未处理",
      "false"
    ],
    "answer": 3,
    "output": "false",
    "why": "fetch 只在网络层失败时 reject。HTTP 404 仍然是一个成功返回的 Response，只是 res.ok 为 false、status 为 404，所以进入 then。",
    "point": "fetch 不会因 4xx/5xx 自动 reject；要自己检查 res.ok。"
  },
  {
    "id": "z146-js-practice-runtime-311",
    "level": "runtime",
    "title": "click() 之后才打印 after 吗 · 变式 18",
    "prompt": "假设 button 已存在，这段输出什么？",
    "code": "button.addEventListener(\"click\", () => console.log(\"click\"));\nbutton.click();\nconsole.log(\"after\");",
    "options": [
      "只打印 click",
      "click after",
      "只打印 after",
      "after click"
    ],
    "answer": 1,
    "output": "click\nafter",
    "why": "button.click() 会同步派发 click 事件，监听器在 click() 返回前执行，所以先打印 click，再执行下一行 after。",
    "point": "DOM 事件派发默认是同步的；异步的是用户真实操作发生的时机。"
  },
  {
    "id": "z146-js-practice-runtime-312",
    "level": "runtime",
    "title": "target 与 currentTarget · 变式 18",
    "prompt": "item 在 list 内部，点击 item 后输出什么？",
    "code": "list.addEventListener(\"click\", (e) => {\n  console.log(e.target.dataset.id, e.currentTarget === list);\n});\nitem.click();",
    "options": [
      "undefined true",
      "7 true",
      "list true",
      "7 false"
    ],
    "answer": 1,
    "output": "7 true",
    "why": "e.target 是实际被点的元素 item，它的 data-id 是 \"7\"；e.currentTarget 是挂监听器的 list，所以比较为 true。",
    "point": "target 是事件源，currentTarget 是当前监听器所在元素；事件委托靠这个区分。"
  },
  {
    "id": "z146-js-practice-runtime-313",
    "level": "runtime",
    "title": "queueMicrotask 排在哪里 · 变式 18",
    "prompt": "这段代码的打印顺序是什么？",
    "code": "queueMicrotask(() => console.log(\"micro\"));\nconsole.log(\"sync\");",
    "options": [
      "只打印 sync",
      "micro sync",
      "只打印 micro",
      "sync micro"
    ],
    "answer": 3,
    "output": "sync\nmicro",
    "why": "同步代码先执行完，queueMicrotask 注册的回调进入微任务队列，等调用栈清空后才执行。",
    "point": "queueMicrotask 与 Promise.then 同属微任务，晚于当前同步代码。"
  },
  {
    "id": "z146-js-practice-runtime-314",
    "level": "runtime",
    "title": "finally 在 then 之前还是之后 · 变式 18",
    "prompt": "这段 Promise 链的打印顺序是什么？",
    "code": "Promise.resolve()\n  .then(() => console.log(\"then\"))\n  .finally(() => console.log(\"finally\"));",
    "options": [
      "只打印 then",
      "finally then",
      "只打印 finally",
      "then finally"
    ],
    "answer": 3,
    "output": "then\nfinally",
    "why": "finally 注册在 then 之后，链式调用会等前一个 then 的回调完成再执行 finally，所以顺序是 then、finally。",
    "point": "finally 不接收成功值，也不改变结果；它用于清理，不用于转换数据。"
  },
  {
    "id": "z146-js-practice-runtime-315",
    "level": "runtime",
    "title": "同步与定时器 · 变式 18",
    "prompt": "输出顺序是？",
    "code": "console.log(\"A\");\nsetTimeout(()=>console.log(\"B\"),0);\nconsole.log(\"C\");",
    "options": [
      "C A B",
      "A C B",
      "A B C",
      "B A C"
    ],
    "answer": 1,
    "output": "A C B",
    "why": "定时器回调进入宏任务队列，同步代码先执行完。",
    "point": "setTimeout 0 也不是立即执行。"
  }
]);
/* 标题去重，保证 1000 张题卡标题唯一。 */
(function(qs){var seen=Object.create(null);qs.forEach(function(q){var b=q.title||"未命名";var t=b,n=2;while(seen[t])t=b+" · "+(n++);q.title=t;seen[t]=1;});})(window.JS_PRACTICE_QUESTIONS);
