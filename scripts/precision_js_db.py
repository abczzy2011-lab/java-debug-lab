# -*- coding: utf-8 -*-
"""JavaScript 18 章、Database 20 章的章节精度手册数据。"""

MAPS = {
    'javascript': {
        1: {
            'thesis': 'JavaScript 先由宿主加载，再进入执行上下文。script/defer/async/module 决定谁先跑；window 与 globalThis 决定代码在哪；DevTools 的调用栈与断点决定你怎么定位。',
            'rules': [
                '普通 script 阻塞解析并按出现顺序执行；defer 在解析完成后、DOMContentLoaded 前按顺序执行；async 下载完立即执行，顺序不保证；module 默认 defer 且独立作用域。',
                '顶层 var/函数声明会成为全局对象属性；let/const 不会。严格模式下普通函数调用的 this 是 undefined，不是全局对象。',
                '定位执行顺序要看三处证据：Network 瀑布、Sources 调用栈、代码断点；只看 console 输出会漏掉加载阶段。',
            ],
            'errors': [
                '症状：脚本报 null。检查：DOM 是否还没建好；用 defer 或把脚本放到 body 末尾。',
                '症状：async 脚本互相依赖却偶发失败。检查：async 不保证顺序；依赖脚本改用 defer/module。',
                '症状：浏览器有 window、Node 没有。检查：是否把宿主 API 当语言能力；用 globalThis 并做环境判断。',
            ],
            'boundary': 'defer 只对带 src 的外部脚本有效；module 还受 CORS 限制；不同浏览器的 async 执行时机可能有细微差异。',
        },
        2: {
            'thesis': 'JavaScript 的值分原始类型与对象：原始值不可变、按值比较；对象按引用比较。typeof、NaN、Object.is 和 ==/=== 的边界，决定你能否准确判断类型。',
            'rules': [
                '原始类型：undefined、null、boolean、number、bigint、string、symbol；其余都是对象。typeof null 返回 "object" 是历史 bug。',
                'NaN 不等于自身，判断用 Number.isNaN；Object.is 能区分 NaN 与 NaN、+0 与 -0，=== 不能。',
                '== 会做类型转换，=== 不做；除 null == undefined 外，业务代码优先 ===，避免隐式转换。',
            ],
            'errors': [
                '症状：null 被判断成 object。检查：是否用 typeof；null 要单独判 `=== null`。',
                '症状：NaN 比较永远 false。检查：是否用 ===；改 Number.isNaN。',
                '症状：0 与 -0 被当成不同。检查：是否用 Object.is；普通比较用 ===。',
            ],
            'boundary': 'BigInt 不能与 Number 混算；Symbol 不可 JSON 序列化；包装对象（new String）与原始字符串行为不同。',
        },
        3: {
            'thesis': '表达式决定“值怎么算”，控制流决定“哪段执行”，错误边界决定“失败后去哪”。短路、空值合并、try/catch/finally 的语义要精确。',
            'rules': [
                '`&&`/`||` 返回的是操作数，不是布尔值；`??` 只在 null/undefined 时取右值，不会把 0/"" 当空。',
                'try/catch 捕获同步异常；finally 无论成功失败都执行，return 会覆盖 try/catch 的返回值。',
                '循环里 `break` 退出当前层，`continue` 跳过本次；标签语句可跳出多层，但会降低可读性。',
            ],
            'errors': [
                '症状：0 被当成空值。检查：是否用 `||` 赋默认；改 `??`。',
                '症状：finally 里的 return 吞掉异常。检查：finally 不要 return；只做清理。',
                '症状：异步异常没被 catch。检查：try/catch 是否漏了 await；Promise 要 await 或 .catch。',
            ],
            'boundary': '`??` 不能与 `||`/`&&` 无括号混用；try/catch 不能捕获语法错误；finally 抛错会覆盖原异常。',
        },
        4: {
            'thesis': '函数是一等公民：可赋值、可传参、可返回。声明/表达式、箭头函数、默认参数、rest/spread 的差异，决定 this、提升和调用方式。',
            'rules': [
                '函数声明会提升，可在定义前调用；函数表达式赋给变量，不提升。',
                '箭头函数没有自己的 this/arguments，this 来自外层；不能用作构造函数，也没有 prototype。',
                '默认参数只在 undefined 时生效；rest 收集剩余参数为真数组；spread 展开可迭代对象。',
            ],
            'errors': [
                '症状：箭头函数里 this 是 undefined。检查：是否把方法写成箭头；对象方法用普通函数或 bind。',
                '症状：默认参数没生效。检查：传的是 null 还是 undefined；默认只在 undefined 触发。',
                '症状：arguments 在箭头函数里报错。检查：箭头没有 arguments；用 rest 参数。',
            ],
            'boundary': '函数提升只提升声明不提升初始化；默认参数作用域不能引用函数体内的 let；箭头函数不能 new。',
        },
        5: {
            'thesis': 'this 由调用方式决定，不由定义位置决定：方法调用指向对象，普通调用在严格模式是 undefined，call/apply/bind 可显式绑定，箭头函数捕获外层 this。',
            'rules': [
                '`obj.method()` 的 this 是 obj；把方法拆出来 `const f = obj.method; f()` 会丢 this。',
                'call/apply 立即调用并指定 this；bind 返回新函数并固定 this/部分参数。',
                '原型方法通过 prototype 共享；实例属性遮蔽同名原型属性；for...in 会枚举继承的可枚举属性。',
            ],
            'errors': [
                '症状：回调里 this 丢了。检查：是否把方法当回调传递；用 bind 或箭头包装。',
                '症状：原型属性被实例覆盖。检查：是否在实例上赋了同名属性；用 hasOwn 判断。',
                '症状：for...in 遍历到继承属性。检查：是否该用 Object.keys/for...of；加 hasOwn 过滤。',
            ],
            'boundary': '非严格模式普通调用 this 是全局对象；class 方法默认严格；bind 不能改变箭头函数的 this。',
        },
        6: {
            'thesis': '作用域决定“名字在哪可见”，闭包决定“函数记住了哪段环境”，模块决定“哪些名字被导出/共享”。三者常被混为一谈。',
            'rules': [
                'var 是函数作用域，let/const 是块作用域；暂时性死区让 let 在声明前访问报错。',
                '闭包让内部函数保留外部变量；循环里用 var 捕获的是同一个变量，用 let 每次迭代新建绑定。',
                'ESM 是实时绑定，导出变量变化会反映到导入方；CJS 是值拷贝（对象引用拷贝），行为不同。',
            ],
            'errors': [
                '症状：循环回调都打印最后一个值。检查：var 捕获同一变量；改 let 或 IIFE。',
                '症状：let 在声明前访问报错。检查：暂时性死区；把声明移到使用前。',
                '症状：ESM 导入的值不更新。检查：是否误以为 CJS 拷贝；ESM 是 live binding。',
            ],
            'boundary': '闭包会延长变量生命周期，可能造成内存滞留；ESM 循环依赖有 TDZ/初始化顺序问题；CJS 循环依赖拿到部分 exports。',
        },
        7: {
            'thesis': '高阶函数把函数当数据：接收函数或返回函数。递归把问题缩小到 base case；JS 引擎通常不做尾调用优化，深递归会爆栈。',
            'rules': [
                'HOF 的输入/输出都可以是函数；map/filter/reduce 是典型 HOF，回调参数顺序要记准。',
                '递归必须有 base case 且每步向 base case 靠近；否则无限递归/栈溢出。',
                '递归可改写成迭代/显式栈；树/图遍历适合递归，深链/大数组要评估栈深。',
            ],
            'errors': [
                '症状：递归栈溢出。检查：base case 是否可达；改迭代或加深度限制。',
                '症状：HOF 回调参数用错。检查：map 是 (value,index,array)，reduce 是 (acc,value,index,array)。',
                '症状：递归重复计算。检查：是否没有 memo/剪枝；加缓存或改 DP。',
            ],
            'boundary': '尾调用优化并非所有引擎都启用；递归深度受栈大小限制；HOF 的 this 取决于调用方式。',
        },
        8: {
            'thesis': '对象是属性集合，原型是属性查找链。hasOwn、in、Object.keys 的语义不同；spread/assign 只做浅拷贝，嵌套对象仍共享引用。',
            'rules': [
                '属性查找先自身，再沿 prototype 链向上；`in` 查整条链，hasOwnProperty 只查自身。',
                'Object.keys 只返回自身可枚举字符串键；for...in 还会枚举继承的可枚举属性。',
                'spread/assign 复制自身可枚举属性，是浅拷贝；嵌套对象/数组仍指向同一引用。',
            ],
            'errors': [
                '症状：改副本影响原对象。检查：是否只做了浅拷贝；嵌套用 structuredClone/深拷贝。',
                '症状：in 判断到原型属性。检查：是否要只判自身；用 Object.hasOwn。',
                '症状：JSON 序列化丢字段。检查：是否不可枚举/Symbol/函数；JSON 只序列化可枚举字符串键。',
            ],
            'boundary': '原型链可被污染（__proto__）；Object.create(null) 没有原型；属性描述符可控制可枚举/可写。',
        },
        9: {
            'thesis': 'class 是原型继承的语法糖：extends 建立原型链，super 调用父构造/方法，私有字段用 #。组合通常比深层继承更可维护。',
            'rules': [
                'class 方法不可枚举，且默认严格模式；extends 后必须在 super() 之前不能用 this。',
                'super.method() 调用父类原型方法；super() 调用父构造器；箭头函数里的 super 绑定外层。',
                '私有字段 #x 只能在类体内访问；静态字段/方法挂在类本身，不在实例上。',
            ],
            'errors': [
                '症状：super 前访问 this 报错。检查：子类构造器先 super()。',
                '症状：方法丢失 this。检查：是否把方法当回调；bind 或箭头包装。',
                '症状：私有字段外部访问报错。检查：是否用了 #；需要公开访问就提供 getter。',
            ],
            'boundary': 'class 不是新类型系统；私有字段不是真正运行时隐私；继承层次过深会增加耦合。',
        },
        10: {
            'thesis': '数组方法分“改原数组”和“返回新数组”。不可变更新要避开 push/splice/sort 的原地修改；稀疏数组和 length 赋值有额外边界。',
            'rules': [
                'push/pop/shift/unshift/splice/sort/reverse 改原数组；map/filter/slice/concat 返回新数组。',
                'sort 默认按字符串排序，数字要传比较函数；sort 会修改原数组。',
                '稀疏数组的空槽与 undefined 不同；map/filter 会跳过空槽，for 循环不会。',
            ],
            'errors': [
                '症状：排序后原数组也变了。检查：sort 原地修改；先 slice 或 toSorted。',
                '症状：[10,9,1] 排成 [1,10,9]。检查：是否没传比较函数；用 (a,b)=>a-b。',
                '症状：map 后长度不对。检查：是否稀疏数组；用 Array.from 或 fill。',
            ],
            'boundary': 'toSorted/toReversed 等新方法需较新环境；structuredClone 不能克隆函数；数组 length 可截断。',
        },
        11: {
            'thesis': 'map/filter/reduce 是数据管道的三件套：map 做一对一转换，filter 做筛选，reduce 做聚合。回调参数、初始值和可变性是精度重点。',
            'rules': [
                'map 返回等长新数组；filter 返回通过谓词的元素；reduce 用累加器把数组压成一个值。',
                'reduce 不传初始值时，空数组会抛错，且首元素当初始值；业务代码显式传初始值。',
                '统计前先处理空值/类型；平均值要防除零，分组要用 Map/对象并注意键类型。',
            ],
            'errors': [
                '症状：reduce 空数组报错。检查：是否没传初始值；传 0/[]/{}。',
                '症状：统计结果字符串拼接。检查：初始值是否传了 ""；数字用 0。',
                '症状：分组键冲突。检查：对象键会被转字符串；用 Map 保留类型。',
            ],
            'boundary': 'reduce 不适合所有聚合（可读性差时用循环）；浮点统计有精度问题；回调不应修改原数组。',
        },
        12: {
            'thesis': '迭代器协议让对象可被 for...of 消费；生成器用 yield 暂停/恢复；惰性序列只在取值时计算，适合大/无限流。',
            'rules': [
                '可迭代对象实现 Symbol.iterator，返回 next() 给 {value,done}；for...of 会自动调用。',
                'generator 函数调用返回迭代器，yield 暂停，next() 恢复；return() 可提前清理。',
                '惰性序列不会一次性物化；无限生成器必须配 take/break，否则死循环。',
            ],
            'errors': [
                '症状：对象不能 for...of。检查：是否没实现 Symbol.iterator；补迭代器或改用 Object.entries。',
                '症状：生成器只跑一次。检查：生成器对象是一次性的；需要重复用就重新调用生成器函数。',
                '症状：无限生成器卡死。检查：是否没有终止条件；加 take/break。',
            ],
            'boundary': '生成器不能跨 await 随意复用；迭代器协议不保证可重入；惰性链的副作用时机与数组不同。',
        },
        13: {
            'thesis': 'Map/Set 用值/引用身份做键，正则带 lastIndex 状态，JSON 只支持有限类型。三者各有“看起来一样但行为不同”的边界。',
            'rules': [
                'Map 的键按 SameValueZero 比较，NaN 可作为键；对象键按引用，两个相同形状对象不相等。',
                'Set 去重也按 SameValueZero；对象去重需按业务 id，不能直接塞对象。',
                '带 g/y 的正则有 lastIndex 状态，重复 test/exec 会从上次位置继续；JSON.parse 失败会抛异常。',
            ],
            'errors': [
                '症状：Map 用对象键取不到。检查：是否每次 new 了新对象；复用同一引用或改用 id。',
                '症状：Set 去重失效。检查：对象引用不同；按 id 建 Set。',
                '症状：正则 test 忽真忽假。检查：是否带 g/y 且复用；重置 lastIndex 或不用 g。',
            ],
            'boundary': 'JSON 不支持 undefined/函数/Symbol/BigInt；Map/Set 不能直接 JSON 序列化；正则回溯可能 catastrophic。',
        },
        14: {
            'thesis': 'DOM 操作的核心是“先找到节点，再改对属性”。querySelector 返回第一个/静态 NodeList，getElementsBy 返回 live 集合；textContent 与 innerHTML 的安全/性能边界不同。',
            'rules': [
                'querySelector/querySelectorAll 用 CSS 选择器；querySelectorAll 返回静态 NodeList，getElementsByTagName 返回 live HTMLCollection。',
                'textContent 读写纯文本，innerHTML 解析 HTML；用户输入进 innerHTML 会引入 XSS。',
                '创建节点用 createElement + append；批量修改先离线组装/文档片段，减少布局抖动。',
            ],
            'errors': [
                '症状：集合长度不更新。检查：是否用了 querySelectorAll 静态集合；改 live 集合或重新查询。',
                '症状：用户输入导致脚本执行。检查：是否写 innerHTML；用 textContent 或净化。',
                '症状：循环改 DOM 很卡。检查：是否每次触发重排；用 DocumentFragment 批量插入。',
            ],
            'boundary': 'DOM 操作是同步的但布局可能惰性计算；不同浏览器的选择器支持不同；innerHTML 的脚本不会执行但事件属性可能。',
        },
        15: {
            'thesis': '事件在捕获→目标→冒泡三阶段传播；preventDefault 阻止默认行为，stopPropagation 阻止继续传播。表单输入要用 FormData/受控状态，别直接信 DOM。',
            'rules': [
                'addEventListener 第三参 capture=true 在捕获阶段触发；不传默认冒泡。',
                'preventDefault 阻止默认动作（提交/跳转），stopPropagation 只阻止传播，两者不要混用。',
                'passive:true 适合滚动/触摸监听，不能在其中 preventDefault；表单提交前要校验并防重复。',
            ],
            'errors': [
                '症状：父元素点击也触发。检查：是否冒泡；需要阻止就 stopPropagation，但别滥用。',
                '症状：表单刷新页面。检查：是否忘了 preventDefault；异步提交要阻止默认。',
                '症状：滚动监听卡顿。检查：是否非 passive 且做重活；改 passive + 节流。',
            ],
            'boundary': '事件委托依赖冒泡，不冒泡事件（focus/scroll）要特殊处理；passive 与 preventDefault 冲突；合成事件与原生事件不同。',
        },
        16: {
            'thesis': '浏览器存储分同步/异步、同源/跨站、容量/生命周期；网络请求受同源策略/CORS/凭证控制。localStorage 不是数据库，Cookie 不是无限容量。',
            'rules': [
                'localStorage 同步、按字符串存、同源共享、长期保留；sessionStorage 随标签页关闭清空。',
                'Cookie 有域/路径/过期/HttpOnly/Secure/SameSite；每次请求自动携带，容量约 4KB。',
                'fetch 只在网络错误时 reject，4xx/5xx 仍 resolve；跨域读响应要 CORS 允许。',
            ],
            'errors': [
                '症状：localStorage 存对象变 [object Object]。检查：是否没 JSON.stringify；读时 parse。',
                '症状：Cookie 跨域不带。检查：SameSite/credentials/CORS 是否配置；Secure 是否满足。',
                '症状：fetch 404 被当成功。检查：是否没检查 response.ok；封装统一抛错。',
            ],
            'boundary': 'localStorage 无过期/易被 XSS 读取；Cookie 容量小；IndexedDB 异步且事务模型不同；CORS 不阻止服务端请求。',
        },
        17: {
            'thesis': '异步的核心是事件循环：同步代码→微任务→渲染→宏任务。Promise 状态不可逆，async 函数返回 Promise；并发要用 all/allSettled，不要顺序 await。',
            'rules': [
                '每个宏任务后清空微任务队列；Promise.then/queueMicrotask 是微任务，setTimeout 是宏任务。',
                'async 函数总是返回 Promise；await 暂停当前函数，不阻塞整个线程。',
                'Promise.all 任一 reject 就 reject；allSettled 等全部完成；并发请求不要写成一串 await。',
            ],
            'errors': [
                '症状：微任务顺序看不懂。检查：是否把 then 当宏任务；先清微任务再渲染。',
                '症状：一个请求失败整批失败。检查：是否用 Promise.all；需要部分成功用 allSettled。',
                '症状：未处理 rejection。检查：是否漏了 await/catch；加全局 unhandledrejection 监控。',
            ],
            'boundary': 'await 不是多线程；Promise 一旦 settled 不能再改；不同宿主的事件循环阶段略有差异。',
        },
        18: {
            'thesis': '工程化把源码变成可部署产物：ESM/打包、环境变量、测试、构建与交付。能开发不等于能构建，能构建不等于能上线。',
            'rules': [
                'ESM 用 import/export，CJS 用 require/module.exports；混用要注意默认导出/互操作。',
                '构建工具处理模块、压缩、分割、资源路径；生产产物要检查 hash/base/env。',
                '测试覆盖用户行为与错误路径；交付前跑构建、E2E、可访问性与移动端检查。',
            ],
            'errors': [
                '症状：生产白屏。检查：base 路径/路由 fallback/资源 404/环境变量。',
                '症状：开发能跑构建失败。检查：类型/ESM 兼容/动态导入路径；看构建日志第一处错误。',
                '症状：测试全绿线上坏。检查：是否只测单元；补集成/E2E 与真实构建产物。',
            ],
            'boundary': '不同构建工具的 ESM/CJS 互操作不同；环境变量在前端会被打包；source map 可能泄露源码。',
        },
    },
    'database': {
        1: {
            'thesis': '数据库不是“存表的地方”，而是一条从连接、解析、计划、缓冲池到 WAL/磁盘的链路。SQL 是声明式语言，性能取决于计划与数据分布，不只是文本。',
            'rules': [
                '一次查询通常经过连接池→解析器→planner→执行器→buffer pool→磁盘；慢可能在等连接/锁/IO。',
                '表是关系，行是元组，列是属性；主键唯一标识行，外键保证引用完整性。',
                'SQL 只描述“要什么”，不规定扫描方式；数据量变化会让计划变化。',
            ],
            'errors': [
                '症状：查询突然变慢。检查：数据量/统计信息/计划是否变化；先 EXPLAIN。',
                '症状：连不上数据库。检查：连接池/网络/认证/最大连接数，不要只改 SQL。',
                '症状：主键与外键混淆。检查：主键标识本行，外键引用他表；别把业务唯一键当主键。',
            ],
            'boundary': '不同数据库的架构/隔离/优化器不同；SQL 标准不等于实现；连接池不是越大越好。',
        },
        2: {
            'thesis': '类型决定能存什么、比较规则和索引行为；NULL 表示未知，不是空字符串/0；约束是数据库层的最后防线。',
            'rules': [
                'NULL 与任何值比较结果为 unknown，`= NULL` 不成立；判空用 IS NULL / IS NOT NULL。',
                '字符/时间/金额类型要匹配业务：金额用整数分或 numeric，时间用 timestamptz，布尔用 boolean。',
                'NOT NULL、UNIQUE、CHECK、FK 在数据库层强制；应用校验不能替代约束。',
            ],
            'errors': [
                "症状：`WHERE name != 'x'` 漏掉 NULL 行。检查：NULL 比较是 unknown；补 OR name IS NULL。",
                '症状：金额浮点误差。检查：是否用 float/double；改整数分/numeric。',
                '症状：重复数据进库。检查：是否只有应用层查重；加唯一索引。',
            ],
            'boundary': '不同数据库的布尔/时间/自增类型不同；NULL 在唯一索引中的行为因数据库而异；CHECK 约束支持程度不同。',
        },
        3: {
            'thesis': '查询是“过滤→排序→分页”的流水线；ORDER BY 不稳定会让分页漂移，OFFSET 越深越慢，LIMIT 不能替代过滤。',
            'rules': [
                'WHERE 先过滤，ORDER BY 再排序，LIMIT/OFFSET 最后截取；没有 ORDER BY 的行序不保证。',
                '排序要加唯一 tie-breaker（如 id），否则相同值的行顺序不稳定。',
                '深分页用游标/keyset；OFFSET 大时数据库要扫描并丢弃前面的行。',
            ],
            'errors': [
                '症状：翻页重复/漏行。检查：排序是否唯一稳定；深分页是否该改游标。',
                '症状：分页越来越慢。检查：OFFSET 是否很大；加过滤/游标/索引。',
                '症状：LIMIT 返回空。检查：OFFSET 是否超出总数；先 count 或 hasNext。',
            ],
            'boundary': '不同数据库的 NULL 排序位置不同；LIMIT 语法不同；游标需要稳定唯一排序键。',
        },
        4: {
            'thesis': '聚合把多行压成一组：GROUP BY 定义组，聚合函数计算组内值，HAVING 过滤组。NULL、除零和精度是三个高频坑。',
            'rules': [
                'WHERE 过滤行，HAVING 过滤组；聚合函数不能直接写在 WHERE 里（除非子查询/窗口）。',
                'COUNT(*) 数行，COUNT(col) 跳过 NULL；AVG 忽略 NULL，分母不是总行数。',
                '分组键要明确；非聚合列必须出现在 GROUP BY 中（严格模式）。',
            ],
            'errors': [
                '症状：AVG 结果偏高。检查：是否忽略了 NULL 分母；用 COALESCE 或明确口径。',
                '症状：除零报错。检查：分母是否可能为 0；用 NULLIF/条件表达式。',
                '症状：分组后列报错。检查：非聚合列是否未进 GROUP BY；补分组或聚合。',
            ],
            'boundary': '不同数据库对 GROUP BY 严格程度不同；浮点聚合有精度问题；HAVING 不能用 SELECT 别名（部分数据库例外）。',
        },
        5: {
            'thesis': 'JOIN 按关联键把多表组合；INNER/LEFT/RIGHT/FULL 决定保留哪边。JOIN 条件放 ON 还是 WHERE，会改变外连接语义。',
            'rules': [
                'INNER JOIN 只保留两边匹配；LEFT JOIN 保留左表全部，右表缺失补 NULL。',
                'LEFT JOIN 的右表过滤条件放 ON 与 WHERE 结果不同；放 WHERE 会把外连接变成内连接。',
                '多对多要关联表；JOIN 前确认关联键唯一，否则会放大行数。',
            ],
            'errors': [
                '症状：LEFT JOIN 后行数变少。检查：右表条件是否放 WHERE；移到 ON。',
                '症状：JOIN 后数据翻倍。检查：关联键是否不唯一；先查重复。',
                '症状：JOIN 很慢。检查：关联键是否有索引；执行计划是否 nested loop/hash join。',
            ],
            'boundary': '不同数据库的 FULL JOIN 支持不同；NULL 不匹配 NULL；JOIN 顺序由优化器决定。',
        },
        6: {
            'thesis': '子查询可以标量/行/表；CTE 把复杂查询分段；递归 CTE 用锚点+递归项遍历层级。可读性提升不等于性能提升。',
            'rules': [
                '标量子查询返回一行一列；多行要 IN/EXISTS/JOIN；相关子查询可能逐行执行。',
                'CTE 是命名子查询，便于拆步骤；物化/内联由优化器决定，不要假设一定缓存。',
                '递归 CTE 必须有终止条件，否则无限递归；锚点与递归项用 UNION ALL/UNION 连接。',
            ],
            'errors': [
                '症状：子查询返回多行报错。检查：是否该用 IN/EXISTS；加 LIMIT 或聚合。',
                '症状：CTE 没变快。检查：是否被内联；看执行计划，不要只看语法。',
                '症状：递归 CTE 死循环。检查：终止条件/循环数据；加深度限制。',
            ],
            'boundary': 'CTE 物化行为因数据库/版本不同；递归深度有限制；相关子查询在部分引擎会被优化成 JOIN。',
        },
        7: {
            'thesis': '窗口函数在不折叠行的前提下做组内计算：PARTITION BY 分组，ORDER BY 定序，frame 定范围。排名、累计、同比都靠它。',
            'rules': [
                'ROW_NUMBER 唯一连续；RANK 并列跳号；DENSE_RANK 并列不跳号。',
                '窗口 ORDER BY 决定累计/排名顺序；没有 ORDER BY 的聚合窗口是整组。',
                'frame（ROWS/RANGE BETWEEN）决定累计范围；默认 frame 可能不是你想要的。',
            ],
            'errors': [
                '症状：排名并列后跳号。检查：用 RANK/DENSE_RANK 而非 ROW_NUMBER。',
                '症状：累计求和不对。检查：frame 是否包含当前行；默认 RANGE 与 ROWS 不同。',
                '症状：窗口函数写在 WHERE 报错。检查：窗口在 SELECT/ORDER BY；用子查询过滤。',
            ],
            'boundary': '窗口函数不能直接用于 WHERE；不同数据库 frame 默认不同；大数据量窗口可能落盘。',
        },
        8: {
            'thesis': '集合运算把两个查询的结果按行合并：UNION 去重、UNION ALL 保留重复、INTERSECT/EXCEPT 做交集/差集。列数/类型/顺序必须兼容。',
            'rules': [
                'UNION 去重有排序成本；能接受重复时用 UNION ALL。',
                'INTERSECT/EXCEPT 按整行比较；NULL 在集合运算中视为相同。',
                '每个分支的列数、类型、顺序要一致；ORDER BY 只放最后。',
            ],
            'errors': [
                '症状：UNION 后数据变少。检查：是否去重了业务上应保留的重复；改 UNION ALL。',
                '症状：列类型冲突。检查：分支列类型是否兼容；显式 CAST。',
                '症状：ORDER BY 报错。检查：是否放在分支里；移到整个 UNION 后。',
            ],
            'boundary': '不同数据库的 INTERSECT/EXCEPT 支持/优先级不同；集合运算的 NULL 语义与 = 比较不同。',
        },
        9: {
            'thesis': 'ER 图从业务对象与关系出发：实体、属性、基数、主键。先画对关系，再谈表；多对多必须拆关联表，不能塞数组。',
            'rules': [
                '实体是业务对象，属性是字段，关系用基数（1:1/1:N/M:N）描述。',
                'M:N 用关联表，关联表可带业务字段（加入时间/角色）。',
                '主键选稳定唯一值；业务唯一键加唯一约束，不要拿可能变的自然键当主键。',
            ],
            'errors': [
                '症状：一对多存成逗号分隔 id。检查：是否违反第一范式；拆子表/关联表。',
                '症状：关联表没有唯一约束。检查：同一对关系是否可重复；加复合唯一键。',
                '症状：业务键当主键后变更困难。检查：用代理主键 + 业务唯一索引。',
            ],
            'boundary': 'ER 图不是表结构；继承/多态建模有不同方案；不同数据库对自然键/代理键有偏好。',
        },
        10: {
            'thesis': '键与约束保证数据完整性：主键唯一非空，外键引用存在，唯一约束防重复，CHECK 防非法值。约束越靠近数据库，越难被绕过。',
            'rules': [
                '主键 = 唯一 + 非空；一张表只能一个主键，但可有多个唯一约束。',
                '外键阻止孤儿行，但要考虑级联/删除策略；不是所有系统都适合强外键。',
                '复合唯一键的顺序影响索引使用；唯一约束对 NULL 的处理因数据库而异。',
            ],
            'errors': [
                '症状：重复业务键进库。检查：是否只有应用查重；加唯一索引。',
                '症状：删除父行后孤儿数据。检查：外键/级联/软删策略是否缺失。',
                '症状：唯一约束没挡住 NULL。检查：数据库对 NULL 唯一性语义；用部分索引/默认值。',
            ],
            'boundary': '外键有性能/分库成本；级联删除可能误删；不同数据库对 NULL 唯一性不同。',
        },
        11: {
            'thesis': '范式减少冗余与更新异常，反范式换读性能。选择取决于读写比例、一致性要求和查询模式，不是“越规范越好”。',
            'rules': [
                '1NF 原子列，2NF 消除部分依赖，3NF 消除传递依赖；BCNF 处理更复杂依赖。',
                '反范式常见手段：冗余计数、宽表、物化视图；要接受更新成本与不一致风险。',
                '先按业务边界拆表，再按查询需要适度冗余；不要为了“未来”过度拆。',
            ],
            'errors': [
                '症状：更新一个字段要改多处。检查：是否冗余未同步；用事务/触发器/应用层统一。',
                '症状：列表查询 JOIN 太多。检查：是否该宽表/物化视图；评估更新成本。',
                '症状：表太宽但大多为空。检查：是否该拆扩展表/JSON 列；按访问模式。',
            ],
            'boundary': '范式理论假设函数依赖；实际系统有性能/合规约束；物化视图刷新有延迟。',
        },
        12: {
            'thesis': '业务建模把状态、不变量和关系落到表：用户、课程、订单、进度。状态机与幂等键要在模型层表达，不能只靠代码。',
            'rules': [
                '状态字段用枚举/受限值，状态转换由业务规则控制；不要任意字符串。',
                '订单/支付要有金额、币种、状态、幂等键；金额用整数分/numeric。',
                '进度/报名用 (user_id, course_id) 唯一键，重复提交 upsert。',
            ],
            'errors': [
                '症状：订单重复支付。检查：是否有幂等键/唯一约束；支付回调是否重放安全。',
                '症状：状态跳跃（未支付→已完成）。检查：是否没有状态机/转换校验。',
                '症状：进度重复计数。检查：是否缺 (user,lesson) 唯一键；用 upsert。',
            ],
            'boundary': '状态机可放应用/数据库；枚举变更要迁移；软删与唯一键可能冲突。',
        },
        13: {
            'thesis': '事务把一组操作变成原子单元：要么全成，要么全败。ACID 里隔离性最容易被误解；长事务会持锁、阻塞、放大回滚。',
            'rules': [
                'BEGIN/COMMIT/ROLLBACK 定义边界；事务内的失败默认回滚，但捕获后继续可能留下部分写。',
                '事务尽量短，不要把远程调用/长循环/用户等待包进去。',
                '写操作按固定顺序加锁，减少死锁；死锁要重试。',
            ],
            'errors': [
                '症状：事务提交了但业务失败。检查：副作用是否在事务内/提交后；用 outbox/事件。',
                '症状：长事务阻塞。检查：事务里是否有 HTTP/睡眠/大循环；拆短。',
                '症状：死锁频发。检查：加锁顺序/索引/隔离级别；捕获死锁并重试。',
            ],
            'boundary': '不同数据库默认隔离级别不同；DDL 事务支持不同；跨服务事务需要补偿/Saga。',
        },
        14: {
            'thesis': '隔离级别定义并发事务能看到什么；MVCC 用版本让读写不互相阻塞，但会带来快照过期/写冲突。锁是最后手段，不是默认方案。',
            'rules': [
                'READ COMMITTED 看已提交；REPEATABLE READ 看事务开始快照；SERIALIZABLE 最强但冲突多。',
                'MVCC 读不阻塞写，写不阻塞读；但长快照会阻止清理，导致膨胀。',
                '行锁/表锁/间隙锁范围不同；UPDATE/DELETE 的 WHERE 没索引可能锁大量行。',
            ],
            'errors': [
                '症状：同一事务两次读不一致。检查：隔离级别/快照；需要稳定读用 REPEATABLE READ。',
                '症状：更新锁等待。检查：WHERE 是否走索引；锁范围是否过大。',
                '症状：快照太旧导致膨胀。检查：长事务/长查询；监控最老快照。',
            ],
            'boundary': '隔离级别实现因数据库不同；MVCC 不是免费；SERIALIZABLE 可能用谓词锁/重试。',
        },
        15: {
            'thesis': 'B+Tree 用有序多叉树把磁盘页组织起来，范围查询友好；索引不是越多越好，选择性、最左前缀和回表成本决定收益。',
            'rules': [
                'B+Tree 非叶存键/指针，叶存键/数据/链表；等值与范围查询都能用。',
                '复合索引按最左前缀匹配；范围条件后的列通常不能继续用于精确查找。',
                '覆盖索引避免回表；但索引列过多会增加写放大与存储。',
            ],
            'errors': [
                '症状：建了索引仍全表扫。检查：函数/类型转换/前导通配是否让索引失效。',
                '症状：复合索引只用后列。检查：是否违反最左前缀；调整列顺序。',
                '症状：写入变慢。检查：索引是否过多；删低价值索引。',
            ],
            'boundary': '不同数据库的索引结构/优化器不同；NULL/排序/部分索引支持不同；索引统计信息会过期。',
        },
        16: {
            'thesis': '执行计划告诉你优化器打算怎么扫、怎么连、怎么排序。看计划要结合行数估算、实际耗时、缓冲区与锁，不要只看 cost。',
            'rules': [
                'EXPLAIN 看计划，EXPLAIN ANALYZE 实际执行并给真实耗时/行数；后者会执行查询。',
                '全表扫不一定是坏：小表/高比例过滤可能比索引更快；看实际行数。',
                '慢查询先看扫描行数、回表、排序/临时表、锁等待；再决定加索引/改 SQL/改模型。',
            ],
            'errors': [
                '症状：估算行数差很多。检查：统计信息是否过期；ANALYZE 表。',
                '症状：计划选错索引。检查：选择性/统计/强制索引；不要长期用 hint 掩盖。',
                '症状：排序很慢。检查：是否 filesort/临时表；索引排序或减少数据。',
            ],
            'boundary': '不同数据库计划格式不同；EXPLAIN ANALYZE 有副作用；计划会随数据/参数变化。',
        },
        17: {
            'thesis': '应用数据库工程把连接池、迁移、事务、ORM、监控串起来。代码能跑不等于数据库能扛；连接池/迁移/慢查询是三条主线。',
            'rules': [
                '连接池上限 < 数据库 max_connections，按并发/慢查询调；连接泄漏会耗尽池。',
                '迁移版本化、可重复、向前兼容；生产迁移先备份/演练。',
                'ORM 要防 N+1、懒加载、批量写入；关键查询看 SQL/计划。',
            ],
            'errors': [
                '症状：高并发获取连接超时。检查：池上限/慢查询/泄漏；不要盲目加连接。',
                '症状：迁移失败半途。检查：是否事务化/可重跑；先备份。',
                '症状：ORM 列表慢。检查：N+1/懒加载；fetch join/批量。',
            ],
            'boundary': '不同 ORM 的抓取策略不同；连接池与数据库代理层可能叠加；迁移工具能力不同。',
        },
        18: {
            'thesis': '缓存/备份/安全是数据库的运行保障：缓存换延迟但带来一致性；备份要能恢复；权限/加密/审计防泄露。',
            'rules': [
                '缓存键要含查询条件/用户；失效用 TTL/主动删除/版本号；缓存穿透用空值/布隆。',
                '备份分全量/增量/日志；恢复演练验证 RPO/RTO；备份异地异账号。',
                '数据库账号最小权限；传输 TLS；静态加密/脱敏；审计敏感操作。',
            ],
            'errors': [
                '症状：缓存与库不一致。检查：失效策略/更新顺序；用版本号/延迟双删。',
                '症状：备份恢复失败。检查：是否演练/包含 schema/权限；从空环境恢复。',
                '症状：账号能删库。检查：权限过大；按库/表/操作最小授权。',
            ],
            'boundary': '缓存一致性没有银弹；备份有成本；加密影响性能；审计日志要防篡改。',
        },
        19: {
            'thesis': '毕业项目把建模、SQL、索引、事务、迁移和查询组合成学习社区数据库。先定实体/关系，再定查询，再定索引。',
            'rules': [
                '实体：users、courses、lessons、enrollments、progress；关系用外键/关联表。',
                '核心查询：我的课程、课程进度、课程列表；按查询建索引。',
                '进度写入用 (user_id, lesson_id) 唯一键 upsert；报名用 (user_id, course_id) 唯一。',
            ],
            'errors': [
                '症状：我的课程查询慢。检查：enrollments 是否有 user_id 索引；JOIN 是否放大。',
                '症状：进度重复。检查：唯一键/upsert 是否缺失。',
                '症状：删除课程留下孤儿。检查：外键/级联/归档策略。',
            ],
            'boundary': '示例模型可按业务调整；分库分表前先优化索引/查询；软删影响唯一约束。',
        },
        20: {
            'thesis': '查询计划、复制与容量是数据库的“运行态”：计划会漂移，复制有延迟，容量要按峰值/增长算。',
            'rules': [
                '计划漂移来自统计信息/数据分布/参数；用 plan baseline/监控对比。',
                '主从复制异步有延迟；读从库可能读到旧数据；关键读走主库。',
                '容量按峰值 QPS、数据增长、索引/备份/副本成本估算，留冗余。',
            ],
            'errors': [
                '症状：同一 SQL 有时快有时慢。检查：参数/计划/缓存/锁；抓实际计划。',
                '症状：从库读到旧数据。检查：复制延迟；关键路径走主库。',
                '症状：磁盘突然满。检查：WAL/备份/日志/临时文件；设保留/告警。',
            ],
            'boundary': '复制拓扑/半同步因数据库不同；计划基线工具不同；容量规划不是一次性。',
        },
    },
}
