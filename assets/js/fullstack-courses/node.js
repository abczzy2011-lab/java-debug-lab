window.FS_COURSE_CFG = {
  "lastKey": "nodeCourse.lastLesson.v1",
  "lessonUnit": "课",
  "languageLabel": "Node.js",
  "kicker": "NODE · FULL COURSE · SIX PARTS",
  "overviewTitle": "Node.js 服务端",
  "overviewSub": "Node 不是“用 JS 写个接口”。这条专项课从<strong>运行时与事件循环</strong>开始，走到 ESM、Stream、Express/Fastify、参数校验、数据库事务、JWT、上传、后台任务、WebSocket、测试、Docker 与优雅停机，最后交付一个能上公网的 Node 服务。",
  "materialLabel": "Node.js / Fastify / PostgreSQL",
  "outcomes": [
    {
      "title": "先理解运行时",
      "desc": "事件循环、微任务、Stream 和背压决定了 Node 的性能边界，不是框架能替代的。"
    },
    {
      "title": "契约先于框架",
      "desc": "路由、schema、错误结构和消息协议先定清楚，Express 或 Fastify 只是实现手段。"
    },
    {
      "title": "能上线才算服务",
      "desc": "超时、连接池、日志、健康检查、优雅停机和回滚，缺一项都不算可交付。"
    }
  ],
  "apiHref": "./fullstack.html?v=20261129z131#module-node",
  "apiLabel": "查看全栈科目位置",
  "routeNote": "01 运行时与骨架 → 02 异步、Stream 与 TypeScript → 03 路由、中间件与错误契约 → 04 数据、认证与文件流 → 05 实时、测试与可观测性 → 06 性能、容器与生产可靠性。",
  "overviewDocTitle": "Node.js 服务端 · 六篇 6 章 30 课",
  "lessonDocSuffix": "Node.js 服务端",
  "defaultSource": "Node.js 官方文档、Express/Fastify、Prisma/pg 与生产服务实践",
  "sourceNote": "示例以 Node.js 20 + ESM 为主；Express / Fastify 的取舍在第 3 章标注。",
  "emptyMessage": "Node.js 课程数据未载入。请检查 assets/js/fullstack-courses/node.js。",
  "chapters": [
    {
      "id": "node-ch01",
      "part": 1,
      "number": 1,
      "title": "Node 运行时与工程骨架",
      "summary": "先把 Node 的运行时、依赖和模块边界搭对：Node 不是浏览器，工程也不是一个 server.js 文件。",
      "goals": [
        "能解释 Node 与浏览器的权限边界。",
        "能画出事件循环中同步、微任务、定时器的顺序。",
        "能用锁文件复现依赖安装。",
        "能交付一个带健康接口的最小 HTTP 服务。"
      ],
      "source": "Node.js 官方文档、Express/Fastify、Prisma/pg 与生产服务实践",
      "lessons": [
        {
          "id": "node-ch01-1",
          "title": "1.1 Node 运行时与浏览器边界",
          "minutes": 45,
          "lead": "Node 用 V8 执行 JavaScript，但没有 DOM、window 和 document；它把文件、网络、进程和操作系统能力放进标准库。",
          "source": "Node.js 官方文档、Express/Fastify、Prisma/pg 与生产服务实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "Node 用 V8 执行 JavaScript，但没有 DOM、window 和 document；它把文件、网络、进程和操作系统能力放进标准库。\n\n本课是本章第 1/5 个口径。上一课先把相邻概念分开，下一课再组合；先能说清本课的输入、输出和失败条件，再谈工程化。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "浏览器把脚本关在页面沙箱里，Node 把脚本放在可访问文件系统和网络的操作系统进程里，所以同一段 JS 的权限模型完全不同。\n\n代价通常来自边界没有说清：把 window、document、localStorage 当成 Node 全局；在服务端代码里直接引用浏览器 API。 先承认这条代价，再判断是否值得接进项目；只会背定义不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "在空目录执行 node -p \"process.versions\"，再执行 node -e \"console.log(typeof window)\"，确认输出与浏览器不同。\n\n先原样跑一次并保存命令与输出；再只改一个参数、输入或失败条件，观察差异。没有基线，就无法判断问题来自代码、环境还是网络。",
              "code": "node -p \"process.versions.node + ' / ' + process.versions.v8\"\nnode -e \"console.log(typeof window, typeof process)\"",
              "output": "20.x / 11.x\nundefined object",
              "tip": "把 window、document、localStorage 当成 Node 全局；在服务端代码里直接引用浏览器 API。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：结果和预期不一致。检查：把 window、document、localStorage 当成 Node 全局；在服务端代码里直接引用浏览器 API。\n\n• 症状：本地能跑、换环境失败。检查：运行时版本、环境变量、依赖锁文件和端口是否一致。\n\n• 症状：只成功一次、无法复现。检查：是否缺少超时、重试、清理或失败注入；把验证命令写进脚本。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在项目 README 写清 Node 版本、包管理器和启动命令，避免“我这里能跑”。\n\n在课程社区项目里，把本课动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：把 window、document、localStorage 当成 Node 全局；在服务端代码里直接引用浏览器 API。 反例是只跑成功路径、不制造失败，把“碰巧能跑”误判成“已经掌握”。\n\n验收：在空目录执行 node -p \"process.versions\"，再执行 node -e \"console.log(typeof window)\"，确认输出与浏览器不同。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "Node 用 V8 执行 JavaScript，但没有 DOM、window 和 document；它把文件、网络、进程和操作系统能力放进标准库。",
            "能独立解释「1.1 Node 运行时与浏览器边界」的输入、输出和失败条件。",
            "失败时先检查：把 window、document、localStorage 当成 Node 全局；在服务端代码里直接引用浏览器 API。",
            "交付证据：在空目录执行 node -p \"process.versions\"，再执行 node -e \"console.log(typeof window)\"，确认输出与浏览器不同。"
          ],
          "practice": "完成本课验证：在空目录执行 node -p \"process.versions\"，再执行 node -e \"console.log(typeof window)\"，确认输出与浏览器不同。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "node-ch01-2",
          "title": "1.2 事件循环与微任务顺序",
          "minutes": 52,
          "lead": "Node 的事件循环按阶段处理定时器、I/O 和关闭回调；Promise 微任务在当前同步代码结束后、进入下一阶段前清空。",
          "source": "Node.js 官方文档、Express/Fastify、Prisma/pg 与生产服务实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "Node 的事件循环按阶段处理定时器、I/O 和关闭回调；Promise 微任务在当前同步代码结束后、进入下一阶段前清空。\n\n本课是本章第 2/5 个口径。上一课先把相邻概念分开，下一课再组合；先能说清本课的输入、输出和失败条件，再谈工程化。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "事件循环不是“多线程并行”，而是单线程调度加 libuv 线程池；同步长任务会阻塞所有回调和请求。\n\n代价通常来自边界没有说清：在请求回调里做同步大循环、JSON 深拷贝或大文件同步读取，导致所有连接一起变慢。 先承认这条代价，再判断是否值得接进项目；只会背定义不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "运行上面的顺序实验；再把 console.log 换成 200ms 同步循环，观察定时器是否被推迟。\n\n先原样跑一次并保存命令与输出；再只改一个参数、输入或失败条件，观察差异。没有基线，就无法判断问题来自代码、环境还是网络。",
              "code": "setTimeout(() => console.log(\"timeout\"), 0);\nPromise.resolve().then(() => console.log(\"micro\"));\nconsole.log(\"sync\");",
              "output": "sync\nmicro\ntimeout",
              "tip": "在请求回调里做同步大循环、JSON 深拷贝或大文件同步读取，导致所有连接一起变慢。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：结果和预期不一致。检查：在请求回调里做同步大循环、JSON 深拷贝或大文件同步读取，导致所有连接一起变慢。\n\n• 症状：本地能跑、换环境失败。检查：运行时版本、环境变量、依赖锁文件和端口是否一致。\n\n• 症状：只成功一次、无法复现。检查：是否缺少超时、重试、清理或失败注入；把验证命令写进脚本。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "把事件循环顺序写进一张小抄，并在代码审查时检查请求路径里是否有同步重活。\n\n在课程社区项目里，把本课动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：在请求回调里做同步大循环、JSON 深拷贝或大文件同步读取，导致所有连接一起变慢。 反例是只跑成功路径、不制造失败，把“碰巧能跑”误判成“已经掌握”。\n\n验收：运行上面的顺序实验；再把 console.log 换成 200ms 同步循环，观察定时器是否被推迟。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "Node 的事件循环按阶段处理定时器、I/O 和关闭回调；Promise 微任务在当前同步代码结束后、进入下一阶段前清空。",
            "能独立解释「1.2 事件循环与微任务顺序」的输入、输出和失败条件。",
            "失败时先检查：在请求回调里做同步大循环、JSON 深拷贝或大文件同步读取，导致所有连接一起变慢。",
            "交付证据：运行上面的顺序实验；再把 console.log 换成 200ms 同步循环，观察定时器是否被推迟。"
          ],
          "practice": "完成本课验证：运行上面的顺序实验；再把 console.log 换成 200ms 同步循环，观察定时器是否被推迟。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "node-ch01-3",
          "title": "1.3 package.json、依赖与锁文件",
          "minutes": 38,
          "lead": "package.json 描述项目元数据、脚本和依赖范围；package-lock.json 锁定真实安装版本，npm ci 按锁文件可重复安装。",
          "source": "Node.js 官方文档、Express/Fastify、Prisma/pg 与生产服务实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "package.json 描述项目元数据、脚本和依赖范围；package-lock.json 锁定真实安装版本，npm ci 按锁文件可重复安装。\n\n本课是本章第 3/5 个口径。上一课先把相邻概念分开，下一课再组合；先能说清本课的输入、输出和失败条件，再谈工程化。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "依赖范围是“允许的版本”，锁文件才是“这次实际装的版本”；CI 里不按锁文件安装，就会出现本地与线上不一致。\n\n代价通常来自边界没有说清：提交了 package.json 却没提交锁文件；在 CI 里用 npm install 而不是 npm ci。 先承认这条代价，再判断是否值得接进项目；只会背定义不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "删掉 node_modules 后执行 npm ci，确认版本与锁文件一致；再执行 npm ls express 看实际版本。\n\n先原样跑一次并保存命令与输出；再只改一个参数、输入或失败条件，观察差异。没有基线，就无法判断问题来自代码、环境还是网络。",
              "code": "{\n  \"type\": \"module\",\n  \"scripts\": { \"dev\": \"node --watch src/server.js\", \"test\": \"vitest run\" },\n  \"dependencies\": { \"express\": \"^5.1.0\" }\n}",
              "output": "$ npm ci\nadded 72 packages in 3s",
              "tip": "提交了 package.json 却没提交锁文件；在 CI 里用 npm install 而不是 npm ci。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：结果和预期不一致。检查：提交了 package.json 却没提交锁文件；在 CI 里用 npm install 而不是 npm ci。\n\n• 症状：本地能跑、换环境失败。检查：运行时版本、环境变量、依赖锁文件和端口是否一致。\n\n• 症状：只成功一次、无法复现。检查：是否缺少超时、重试、清理或失败注入；把验证命令写进脚本。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "把 dev/test/start 三个脚本写进 package.json，并让 CI 用 npm ci 安装。\n\n在课程社区项目里，把本课动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：提交了 package.json 却没提交锁文件；在 CI 里用 npm install 而不是 npm ci。 反例是只跑成功路径、不制造失败，把“碰巧能跑”误判成“已经掌握”。\n\n验收：删掉 node_modules 后执行 npm ci，确认版本与锁文件一致；再执行 npm ls express 看实际版本。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "package.json 描述项目元数据、脚本和依赖范围；package-lock.json 锁定真实安装版本，npm ci 按锁文件可重复安装。",
            "能独立解释「1.3 package.json、依赖与锁文件」的输入、输出和失败条件。",
            "失败时先检查：提交了 package.json 却没提交锁文件；在 CI 里用 npm install 而不是 npm ci。",
            "交付证据：删掉 node_modules 后执行 npm ci，确认版本与锁文件一致；再执行 npm ls express 看实际版本。"
          ],
          "practice": "完成本课验证：删掉 node_modules 后执行 npm ci，确认版本与锁文件一致；再执行 npm ls express 看实际版本。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "node-ch01-4",
          "title": "1.4 ESM 与 CommonJS 的选择",
          "minutes": 45,
          "lead": "ESM 使用 import/export，CommonJS 使用 require/module.exports；package.json 的 type 字段决定 .js 文件按哪种语法解析。",
          "source": "Node.js 官方文档、Express/Fastify、Prisma/pg 与生产服务实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "ESM 使用 import/export，CommonJS 使用 require/module.exports；package.json 的 type 字段决定 .js 文件按哪种语法解析。\n\n本课是本章第 4/5 个口径。上一课先把相邻概念分开，下一课再组合；先能说清本课的输入、输出和失败条件，再谈工程化。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "混用两种模块系统会出现 require 不到 ESM、__dirname 不存在、顶层 await 不生效等边界问题；新项目优先统一 ESM。\n\n代价通常来自边界没有说清：在 ESM 文件里直接使用 __dirname；把 CommonJS 依赖的默认导出当成命名导出。 先承认这条代价，再判断是否值得接进项目；只会背定义不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "用 node --input-type=module -e \"import os from 'node:os'; console.log(os.platform())\" 验证 ESM；再检查 package.json 的 type。\n\n先原样跑一次并保存命令与输出；再只改一个参数、输入或失败条件，观察差异。没有基线，就无法判断问题来自代码、环境还是网络。",
              "code": "// package.json: \"type\": \"module\"\nimport { readFile } from \"node:fs/promises\";\nconst text = await readFile(\"./README.md\", \"utf8\");\nconsole.log(text.length);",
              "output": "ESM 顶层 await 可用；CommonJS 需要 async IIFE",
              "tip": "在 ESM 文件里直接使用 __dirname；把 CommonJS 依赖的默认导出当成命名导出。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：结果和预期不一致。检查：在 ESM 文件里直接使用 __dirname；把 CommonJS 依赖的默认导出当成命名导出。\n\n• 症状：本地能跑、换环境失败。检查：运行时版本、环境变量、依赖锁文件和端口是否一致。\n\n• 症状：只成功一次、无法复现。检查：是否缺少超时、重试、清理或失败注入；把验证命令写进脚本。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在项目里统一模块系统，并在 README 说明为什么这样选，避免新人混用。\n\n在课程社区项目里，把本课动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：在 ESM 文件里直接使用 __dirname；把 CommonJS 依赖的默认导出当成命名导出。 反例是只跑成功路径、不制造失败，把“碰巧能跑”误判成“已经掌握”。\n\n验收：用 node --input-type=module -e \"import os from 'node:os'; console.log(os.platform())\" 验证 ESM；再检查 package.json 的 type。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "ESM 使用 import/export，CommonJS 使用 require/module.exports；package.json 的 type 字段决定 .js 文件按哪种语法解析。",
            "能独立解释「1.4 ESM 与 CommonJS 的选择」的输入、输出和失败条件。",
            "失败时先检查：在 ESM 文件里直接使用 __dirname；把 CommonJS 依赖的默认导出当成命名导出。",
            "交付证据：用 node --input-type=module -e \"import os from 'node:os'; console.log(os.platform())\" 验证 ESM；再检查 package.json 的 type。"
          ],
          "practice": "完成本课验证：用 node --input-type=module -e \"import os from 'node:os'; console.log(os.platform())\" 验证 ESM；再检查 package.json 的 type。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "node-ch01-5",
          "title": "1.5 最小 HTTP 服务与健康接口",
          "minutes": 52,
          "lead": "用 node:http 先跑通一个最小服务：监听端口、返回 JSON、记录请求 ID；框架只是在这层之上加路由和中间件。",
          "source": "Node.js 官方文档、Express/Fastify、Prisma/pg 与生产服务实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "用 node:http 先跑通一个最小服务：监听端口、返回 JSON、记录请求 ID；框架只是在这层之上加路由和中间件。\n\n本课是本章第 5/5 个口径。上一课先把相邻概念分开，下一课再组合；先能说清本课的输入、输出和失败条件，再谈工程化。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "健康接口要区分 liveness 和 readiness：前者只证明进程活着，后者才检查数据库、缓存等依赖是否可用。\n\n代价通常来自边界没有说清：监听 0.0.0.0 却没做鉴权；把健康接口做成会查数据库的重接口。 先承认这条代价，再判断是否值得接进项目；只会背定义不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "启动服务后用 curl -i 请求 /health 和 /missing，分别记录 200 与 404；再停掉依赖看 readiness 是否变化。\n\n先原样跑一次并保存命令与输出；再只改一个参数、输入或失败条件，观察差异。没有基线，就无法判断问题来自代码、环境还是网络。",
              "code": "import { createServer } from \"node:http\";\nconst server = createServer((req, res) => {\n  if (req.url === \"/health\") {\n    res.writeHead(200, { \"content-type\": \"application/json\" });\n    res.end(JSON.stringify({ status: \"ok\" }));\n    return;\n  }\n  res.writeHead(404); res.end();\n});\nserver.listen(3000, \"127.0.0.1\");",
              "output": "curl -i http://127.0.0.1:3000/health\nHTTP/1.1 200 OK\n{\"status\":\"ok\"}",
              "tip": "监听 0.0.0.0 却没做鉴权；把健康接口做成会查数据库的重接口。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：结果和预期不一致。检查：监听 0.0.0.0 却没做鉴权；把健康接口做成会查数据库的重接口。\n\n• 症状：本地能跑、换环境失败。检查：运行时版本、环境变量、依赖锁文件和端口是否一致。\n\n• 症状：只成功一次、无法复现。检查：是否缺少超时、重试、清理或失败注入；把验证命令写进脚本。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "交付一个可启动的最小服务、健康接口和一条本地启动命令。\n\n在课程社区项目里，把本课动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：监听 0.0.0.0 却没做鉴权；把健康接口做成会查数据库的重接口。 反例是只跑成功路径、不制造失败，把“碰巧能跑”误判成“已经掌握”。\n\n验收：启动服务后用 curl -i 请求 /health 和 /missing，分别记录 200 与 404；再停掉依赖看 readiness 是否变化。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "用 node:http 先跑通一个最小服务：监听端口、返回 JSON、记录请求 ID；框架只是在这层之上加路由和中间件。",
            "能独立解释「1.5 最小 HTTP 服务与健康接口」的输入、输出和失败条件。",
            "失败时先检查：监听 0.0.0.0 却没做鉴权；把健康接口做成会查数据库的重接口。",
            "交付证据：启动服务后用 curl -i 请求 /health 和 /missing，分别记录 200 与 404；再停掉依赖看 readiness 是否变化。"
          ],
          "practice": "完成本课验证：启动服务后用 curl -i 请求 /health 和 /missing，分别记录 200 与 404；再停掉依赖看 readiness 是否变化。 把命令、输出和失败提示写进 README 或测试。"
        }
      ]
    },
    {
      "id": "node-ch02",
      "part": 2,
      "number": 2,
      "title": "异步、Stream 与 TypeScript",
      "summary": "把回调地狱升级成可取消、可测试的异步代码，再把类型和配置接进工程。",
      "goals": [
        "能写可取消、错误可追踪的异步函数。",
        "能用 Stream 处理大文件并解释背压。",
        "能配置 TypeScript 严格模式并接入检查。",
        "能把环境变量收敛到一个校验过的配置对象。"
      ],
      "source": "Node.js 官方文档、Express/Fastify、Prisma/pg 与生产服务实践",
      "lessons": [
        {
          "id": "node-ch02-1",
          "title": "2.1 async/await 与错误传播",
          "minutes": 45,
          "lead": "async 函数总是返回 Promise；await 只暂停当前函数，不阻塞事件循环。try/catch 能接住 await 的拒绝，但接不住没有 await 的游离 Promise。",
          "source": "Node.js 官方文档、Express/Fastify、Prisma/pg 与生产服务实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "async 函数总是返回 Promise；await 只暂停当前函数，不阻塞事件循环。try/catch 能接住 await 的拒绝，但接不住没有 await 的游离 Promise。\n\n本课是本章第 1/5 个口径。上一课先把相邻概念分开，下一课再组合；先能说清本课的输入、输出和失败条件，再谈工程化。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "异步错误必须沿着调用链返回或显式处理；把 Promise 丢进事件回调而不 await，失败会变成未处理拒绝。\n\n代价通常来自边界没有说清：在 forEach 里写 async 回调却不 await；把 catch 只挂在最外层，丢失具体上下文。 先承认这条代价，再判断是否值得接进项目；只会背定义不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "构造一个 404 响应，确认 catch 能打印状态码；再删掉 await，观察 UnhandledPromiseRejection。\n\n先原样跑一次并保存命令与输出；再只改一个参数、输入或失败条件，观察差异。没有基线，就无法判断问题来自代码、环境还是网络。",
              "code": "async function loadUser(id) {\n  const res = await fetch(`https://api.example.com/users/${id}`);\n  if (!res.ok) throw new Error(`HTTP ${res.status}`);\n  return res.json();\n}\nloadUser(1).then(console.log).catch(console.error);",
              "output": "user object 或 Error: HTTP 404",
              "tip": "在 forEach 里写 async 回调却不 await；把 catch 只挂在最外层，丢失具体上下文。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：结果和预期不一致。检查：在 forEach 里写 async 回调却不 await；把 catch 只挂在最外层，丢失具体上下文。\n\n• 症状：本地能跑、换环境失败。检查：运行时版本、环境变量、依赖锁文件和端口是否一致。\n\n• 症状：只成功一次、无法复现。检查：是否缺少超时、重试、清理或失败注入；把验证命令写进脚本。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "把异步错误统一成可消费的 Error 类型，并在 README 写一条失败复现命令。\n\n在课程社区项目里，把本课动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：在 forEach 里写 async 回调却不 await；把 catch 只挂在最外层，丢失具体上下文。 反例是只跑成功路径、不制造失败，把“碰巧能跑”误判成“已经掌握”。\n\n验收：构造一个 404 响应，确认 catch 能打印状态码；再删掉 await，观察 UnhandledPromiseRejection。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "async 函数总是返回 Promise；await 只暂停当前函数，不阻塞事件循环。try/catch 能接住 await 的拒绝，但接不住没有 await 的游离 Promise。",
            "能独立解释「2.1 async/await 与错误传播」的输入、输出和失败条件。",
            "失败时先检查：在 forEach 里写 async 回调却不 await；把 catch 只挂在最外层，丢失具体上下文。",
            "交付证据：构造一个 404 响应，确认 catch 能打印状态码；再删掉 await，观察 UnhandledPromiseRejection。"
          ],
          "practice": "完成本课验证：构造一个 404 响应，确认 catch 能打印状态码；再删掉 await，观察 UnhandledPromiseRejection。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "node-ch02-2",
          "title": "2.2 超时、取消与 AbortSignal",
          "minutes": 52,
          "lead": "外部请求必须有超时；AbortSignal 能把超时、用户取消和上游断开传到 fetch、数据库和流操作。",
          "source": "Node.js 官方文档、Express/Fastify、Prisma/pg 与生产服务实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "外部请求必须有超时；AbortSignal 能把超时、用户取消和上游断开传到 fetch、数据库和流操作。\n\n本课是本章第 2/5 个口径。上一课先把相邻概念分开，下一课再组合；先能说清本课的输入、输出和失败条件，再谈工程化。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "没有取消的请求会一直占着连接和内存；超时不是“等久一点”，而是给调用方一个确定的失败边界。\n\n代价通常来自边界没有说清：只在最外层 setTimeout，不把 signal 传进 fetch；超时后继续使用已取消的响应。 先承认这条代价，再判断是否值得接进项目；只会背定义不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "把超时设为 50ms 请求一个慢接口，确认抛出 TimeoutError；再设为 5s 观察成功路径。\n\n先原样跑一次并保存命令与输出；再只改一个参数、输入或失败条件，观察差异。没有基线，就无法判断问题来自代码、环境还是网络。",
              "code": "const signal = AbortSignal.timeout(3000);\ntry {\n  const res = await fetch(url, { signal });\n  console.log(res.status);\n} catch (err) {\n  if (err.name === \"TimeoutError\") console.error(\"upstream timeout\");\n}",
              "output": "3 秒后抛 TimeoutError，连接被释放",
              "tip": "只在最外层 setTimeout，不把 signal 传进 fetch；超时后继续使用已取消的响应。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：结果和预期不一致。检查：只在最外层 setTimeout，不把 signal 传进 fetch；超时后继续使用已取消的响应。\n\n• 症状：本地能跑、换环境失败。检查：运行时版本、环境变量、依赖锁文件和端口是否一致。\n\n• 症状：只成功一次、无法复现。检查：是否缺少超时、重试、清理或失败注入；把验证命令写进脚本。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "给所有外部调用加超时和取消，并在日志里记录超时阶段。\n\n在课程社区项目里，把本课动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：只在最外层 setTimeout，不把 signal 传进 fetch；超时后继续使用已取消的响应。 反例是只跑成功路径、不制造失败，把“碰巧能跑”误判成“已经掌握”。\n\n验收：把超时设为 50ms 请求一个慢接口，确认抛出 TimeoutError；再设为 5s 观察成功路径。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "外部请求必须有超时；AbortSignal 能把超时、用户取消和上游断开传到 fetch、数据库和流操作。",
            "能独立解释「2.2 超时、取消与 AbortSignal」的输入、输出和失败条件。",
            "失败时先检查：只在最外层 setTimeout，不把 signal 传进 fetch；超时后继续使用已取消的响应。",
            "交付证据：把超时设为 50ms 请求一个慢接口，确认抛出 TimeoutError；再设为 5s 观察成功路径。"
          ],
          "practice": "完成本课验证：把超时设为 50ms 请求一个慢接口，确认抛出 TimeoutError；再设为 5s 观察成功路径。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "node-ch02-3",
          "title": "2.3 Stream 与背压",
          "minutes": 38,
          "lead": "Stream 把大文件和大响应拆成小块；背压是消费者处理不过来时让生产者暂停，而不是把内存堆满。",
          "source": "Node.js 官方文档、Express/Fastify、Prisma/pg 与生产服务实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "Stream 把大文件和大响应拆成小块；背压是消费者处理不过来时让生产者暂停，而不是把内存堆满。\n\n本课是本章第 3/5 个口径。上一课先把相邻概念分开，下一课再组合；先能说清本课的输入、输出和失败条件，再谈工程化。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "pipe 会自动处理背压，但手动 write 忽略返回值会绕过它；一次把 2GB 文件读进内存就是典型反例。\n\n代价通常来自边界没有说清：在 data 事件里同步写大对象；手动 write 不检查返回值；忘记处理 error 事件。 先承认这条代价，再判断是否值得接进项目；只会背定义不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "用 100MB 文件跑 pipeline，观察内存峰值；再改成 readFile 全量读入对比。\n\n先原样跑一次并保存命令与输出；再只改一个参数、输入或失败条件，观察差异。没有基线，就无法判断问题来自代码、环境还是网络。",
              "code": "import { createReadStream } from \"node:fs\";\nimport { createGzip } from \"node:zlib\";\nimport { pipeline } from \"node:stream/promises\";\nawait pipeline(createReadStream(\"access.log\"), createGzip(), createWriteStream(\"access.log.gz\"));",
              "output": "$ ls -lh access.log.gz\n-rw-r--r-- 1 user staff 12M access.log.gz",
              "tip": "在 data 事件里同步写大对象；手动 write 不检查返回值；忘记处理 error 事件。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：结果和预期不一致。检查：在 data 事件里同步写大对象；手动 write 不检查返回值；忘记处理 error 事件。\n\n• 症状：本地能跑、换环境失败。检查：运行时版本、环境变量、依赖锁文件和端口是否一致。\n\n• 症状：只成功一次、无法复现。检查：是否缺少超时、重试、清理或失败注入；把验证命令写进脚本。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "把上传、下载和日志导出改成流式处理，并在 README 记录内存基线。\n\n在课程社区项目里，把本课动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：在 data 事件里同步写大对象；手动 write 不检查返回值；忘记处理 error 事件。 反例是只跑成功路径、不制造失败，把“碰巧能跑”误判成“已经掌握”。\n\n验收：用 100MB 文件跑 pipeline，观察内存峰值；再改成 readFile 全量读入对比。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "Stream 把大文件和大响应拆成小块；背压是消费者处理不过来时让生产者暂停，而不是把内存堆满。",
            "能独立解释「2.3 Stream 与背压」的输入、输出和失败条件。",
            "失败时先检查：在 data 事件里同步写大对象；手动 write 不检查返回值；忘记处理 error 事件。",
            "交付证据：用 100MB 文件跑 pipeline，观察内存峰值；再改成 readFile 全量读入对比。"
          ],
          "practice": "完成本课验证：用 100MB 文件跑 pipeline，观察内存峰值；再改成 readFile 全量读入对比。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "node-ch02-4",
          "title": "2.4 TypeScript 与 tsconfig",
          "minutes": 45,
          "lead": "TypeScript 在开发期提供类型检查，运行时仍然是 JavaScript；Node 项目要区分 tsconfig、构建产物和运行入口。",
          "source": "Node.js 官方文档、Express/Fastify、Prisma/pg 与生产服务实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "TypeScript 在开发期提供类型检查，运行时仍然是 JavaScript；Node 项目要区分 tsconfig、构建产物和运行入口。\n\n本课是本章第 4/5 个口径。上一课先把相邻概念分开，下一课再组合；先能说清本课的输入、输出和失败条件，再谈工程化。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "类型不是运行时校验；外部 JSON 仍然要用 zod 等 schema 验证，不能把 `as User` 当成安全边界。\n\n代价通常来自边界没有说清：开启 strict 后把 any 到处塞；改了 tsconfig 却仍运行旧的 dist。 先承认这条代价，再判断是否值得接进项目；只会背定义不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "写一个故意类型错误的文件，确认 tsc --noEmit 变红；修好后确认 build 产物能启动。\n\n先原样跑一次并保存命令与输出；再只改一个参数、输入或失败条件，观察差异。没有基线，就无法判断问题来自代码、环境还是网络。",
              "code": "{\n  \"compilerOptions\": {\n    \"target\": \"ES2022\", \"module\": \"NodeNext\", \"moduleResolution\": \"NodeNext\",\n    \"strict\": true, \"outDir\": \"dist\", \"rootDir\": \"src\"\n  },\n  \"include\": [\"src\"]\n}",
              "output": "$ npx tsc --noEmit\n$ node dist/server.js",
              "tip": "开启 strict 后把 any 到处塞；改了 tsconfig 却仍运行旧的 dist。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：结果和预期不一致。检查：开启 strict 后把 any 到处塞；改了 tsconfig 却仍运行旧的 dist。\n\n• 症状：本地能跑、换环境失败。检查：运行时版本、环境变量、依赖锁文件和端口是否一致。\n\n• 症状：只成功一次、无法复现。检查：是否缺少超时、重试、清理或失败注入；把验证命令写进脚本。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "把 typecheck 接进 npm test 或 CI，确保类型错误不会被合并。\n\n在课程社区项目里，把本课动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：开启 strict 后把 any 到处塞；改了 tsconfig 却仍运行旧的 dist。 反例是只跑成功路径、不制造失败，把“碰巧能跑”误判成“已经掌握”。\n\n验收：写一个故意类型错误的文件，确认 tsc --noEmit 变红；修好后确认 build 产物能启动。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "TypeScript 在开发期提供类型检查，运行时仍然是 JavaScript；Node 项目要区分 tsconfig、构建产物和运行入口。",
            "能独立解释「2.4 TypeScript 与 tsconfig」的输入、输出和失败条件。",
            "失败时先检查：开启 strict 后把 any 到处塞；改了 tsconfig 却仍运行旧的 dist。",
            "交付证据：写一个故意类型错误的文件，确认 tsc --noEmit 变红；修好后确认 build 产物能启动。"
          ],
          "practice": "完成本课验证：写一个故意类型错误的文件，确认 tsc --noEmit 变红；修好后确认 build 产物能启动。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "node-ch02-5",
          "title": "2.5 环境变量与配置分层",
          "minutes": 52,
          "lead": "配置按“默认值 → 环境变量 → 命令行/密钥服务”分层；代码只读取已校验的配置对象，不到处散落 process.env。",
          "source": "Node.js 官方文档、Express/Fastify、Prisma/pg 与生产服务实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "配置按“默认值 → 环境变量 → 命令行/密钥服务”分层；代码只读取已校验的配置对象，不到处散落 process.env。\n\n本课是本章第 5/5 个口径。上一课先把相邻概念分开，下一课再组合；先能说清本课的输入、输出和失败条件，再谈工程化。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "把密钥写进代码或提交 .env 是事故源头；配置缺失应该在启动时失败，而不是请求到一半才报错。\n\n代价通常来自边界没有说清：在业务代码里直接读 process.env；为每个环境复制一份不同的硬编码配置。 先承认这条代价，再判断是否值得接进项目；只会背定义不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "删掉一个必需环境变量启动服务，确认进程立即退出并打印缺失项；补回后确认启动。\n\n先原样跑一次并保存命令与输出；再只改一个参数、输入或失败条件，观察差异。没有基线，就无法判断问题来自代码、环境还是网络。",
              "code": "const port = Number(process.env.PORT || 3000);\nif (!Number.isInteger(port) || port < 1) throw new Error(\"invalid PORT\");\nconst config = Object.freeze({ port, dbUrl: requireEnv(\"DATABASE_URL\") });",
              "output": "启动时若 DATABASE_URL 缺失：Error: missing DATABASE_URL",
              "tip": "在业务代码里直接读 process.env；为每个环境复制一份不同的硬编码配置。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：结果和预期不一致。检查：在业务代码里直接读 process.env；为每个环境复制一份不同的硬编码配置。\n\n• 症状：本地能跑、换环境失败。检查：运行时版本、环境变量、依赖锁文件和端口是否一致。\n\n• 症状：只成功一次、无法复现。检查：是否缺少超时、重试、清理或失败注入；把验证命令写进脚本。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "交付一个 config 模块、.env.example 和启动前校验，确保新人能一次跑起来。\n\n在课程社区项目里，把本课动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：在业务代码里直接读 process.env；为每个环境复制一份不同的硬编码配置。 反例是只跑成功路径、不制造失败，把“碰巧能跑”误判成“已经掌握”。\n\n验收：删掉一个必需环境变量启动服务，确认进程立即退出并打印缺失项；补回后确认启动。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "配置按“默认值 → 环境变量 → 命令行/密钥服务”分层；代码只读取已校验的配置对象，不到处散落 process.env。",
            "能独立解释「2.5 环境变量与配置分层」的输入、输出和失败条件。",
            "失败时先检查：在业务代码里直接读 process.env；为每个环境复制一份不同的硬编码配置。",
            "交付证据：删掉一个必需环境变量启动服务，确认进程立即退出并打印缺失项；补回后确认启动。"
          ],
          "practice": "完成本课验证：删掉一个必需环境变量启动服务，确认进程立即退出并打印缺失项；补回后确认启动。 把命令、输出和失败提示写进 README 或测试。"
        }
      ]
    },
    {
      "id": "node-ch03",
      "part": 3,
      "number": 3,
      "title": "HTTP 路由、中间件与错误契约",
      "summary": "从最小 http 服务走到可维护的 Express/Fastify 应用：路由、中间件、校验和错误响应各有边界。",
      "goals": [
        "能比较 node:http、Express 与 Fastify 的边界。",
        "能写参数校验并返回字段级错误。",
        "能排出正确的中间件顺序。",
        "能定义稳定的错误契约。"
      ],
      "source": "Node.js 官方文档、Express/Fastify、Prisma/pg 与生产服务实践",
      "lessons": [
        {
          "id": "node-ch03-1",
          "title": "3.1 node:http、Express 与 Fastify 的取舍",
          "minutes": 45,
          "lead": "node:http 给你最小控制权；Express 提供成熟中间件生态；Fastify 用 schema 和插件体系换更高吞吐与更明确的边界。",
          "source": "Node.js 官方文档、Express/Fastify、Prisma/pg 与生产服务实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "node:http 给你最小控制权；Express 提供成熟中间件生态；Fastify 用 schema 和插件体系换更高吞吐与更明确的边界。\n\n本课是本章第 1/5 个口径。上一课先把相邻概念分开，下一课再组合；先能说清本课的输入、输出和失败条件，再谈工程化。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "框架不是越多越好；选型要看团队熟悉度、校验需求和部署形态。把框架能力当成业务逻辑，迁移时会付出代价。\n\n代价通常来自边界没有说清：在路由处理函数里直接拼 SQL、做权限和发邮件；把框架插件顺序当成无关紧要。 先承认这条代价，再判断是否值得接进项目；只会背定义不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "用同一份 /health 需求分别写 node:http 与 Fastify 版本，记录启动命令、依赖数和响应差异。\n\n先原样跑一次并保存命令与输出；再只改一个参数、输入或失败条件，观察差异。没有基线，就无法判断问题来自代码、环境还是网络。",
              "code": "import Fastify from \"fastify\";\nconst app = Fastify({ logger: true });\napp.get(\"/health\", async () => ({ status: \"ok\" }));\nawait app.listen({ port: 3000, host: \"127.0.0.1\" });",
              "output": "{\"level\":30,\"msg\":\"Server listening at http://127.0.0.1:3000\"}",
              "tip": "在路由处理函数里直接拼 SQL、做权限和发邮件；把框架插件顺序当成无关紧要。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：结果和预期不一致。检查：在路由处理函数里直接拼 SQL、做权限和发邮件；把框架插件顺序当成无关紧要。\n\n• 症状：本地能跑、换环境失败。检查：运行时版本、环境变量、依赖锁文件和端口是否一致。\n\n• 症状：只成功一次、无法复现。检查：是否缺少超时、重试、清理或失败注入；把验证命令写进脚本。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在 README 写清框架选型理由和迁移边界，不让框架细节渗进领域层。\n\n在课程社区项目里，把本课动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：在路由处理函数里直接拼 SQL、做权限和发邮件；把框架插件顺序当成无关紧要。 反例是只跑成功路径、不制造失败，把“碰巧能跑”误判成“已经掌握”。\n\n验收：用同一份 /health 需求分别写 node:http 与 Fastify 版本，记录启动命令、依赖数和响应差异。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "node:http 给你最小控制权；Express 提供成熟中间件生态；Fastify 用 schema 和插件体系换更高吞吐与更明确的边界。",
            "能独立解释「3.1 node:http、Express 与 Fastify 的取舍」的输入、输出和失败条件。",
            "失败时先检查：在路由处理函数里直接拼 SQL、做权限和发邮件；把框架插件顺序当成无关紧要。",
            "交付证据：用同一份 /health 需求分别写 node:http 与 Fastify 版本，记录启动命令、依赖数和响应差异。"
          ],
          "practice": "完成本课验证：用同一份 /health 需求分别写 node:http 与 Fastify 版本，记录启动命令、依赖数和响应差异。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "node-ch03-2",
          "title": "3.2 路由、参数与请求上下文",
          "minutes": 52,
          "lead": "路由把 URL 映射到处理函数；路径参数、查询参数和请求体是三种不同输入，必须分别校验并保留请求 ID。",
          "source": "Node.js 官方文档、Express/Fastify、Prisma/pg 与生产服务实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "路由把 URL 映射到处理函数；路径参数、查询参数和请求体是三种不同输入，必须分别校验并保留请求 ID。\n\n本课是本章第 2/5 个口径。上一课先把相邻概念分开，下一课再组合；先能说清本课的输入、输出和失败条件，再谈工程化。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "把路径参数当数字直接用会得到字符串；把用户上下文塞进全局变量会在并发请求间串数据。\n\n代价通常来自边界没有说清：不校验路径参数；在模块级变量保存 currentUser；路由顺序遮住更具体的路径。 先承认这条代价，再判断是否值得接进项目；只会背定义不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "请求 /api/courses/abc，确认返回 400 而不是 NaN；再用两个并发用户验证上下文不串。\n\n先原样跑一次并保存命令与输出；再只改一个参数、输入或失败条件，观察差异。没有基线，就无法判断问题来自代码、环境还是网络。",
              "code": "app.get(\"/api/courses/:id\", async (req) => {\n  const id = Number(req.params.id);\n  if (!Number.isInteger(id)) throw new HttpError(400, \"invalid id\");\n  return { id, requestId: req.id };\n});",
              "output": "GET /api/courses/42 → {\"id\":42,\"requestId\":\"req-...\"}",
              "tip": "不校验路径参数；在模块级变量保存 currentUser；路由顺序遮住更具体的路径。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：结果和预期不一致。检查：不校验路径参数；在模块级变量保存 currentUser；路由顺序遮住更具体的路径。\n\n• 症状：本地能跑、换环境失败。检查：运行时版本、环境变量、依赖锁文件和端口是否一致。\n\n• 症状：只成功一次、无法复现。检查：是否缺少超时、重试、清理或失败注入；把验证命令写进脚本。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "交付路由表、参数校验和请求 ID 透传，确保每条错误都能定位到请求。\n\n在课程社区项目里，把本课动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：不校验路径参数；在模块级变量保存 currentUser；路由顺序遮住更具体的路径。 反例是只跑成功路径、不制造失败，把“碰巧能跑”误判成“已经掌握”。\n\n验收：请求 /api/courses/abc，确认返回 400 而不是 NaN；再用两个并发用户验证上下文不串。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "路由把 URL 映射到处理函数；路径参数、查询参数和请求体是三种不同输入，必须分别校验并保留请求 ID。",
            "能独立解释「3.2 路由、参数与请求上下文」的输入、输出和失败条件。",
            "失败时先检查：不校验路径参数；在模块级变量保存 currentUser；路由顺序遮住更具体的路径。",
            "交付证据：请求 /api/courses/abc，确认返回 400 而不是 NaN；再用两个并发用户验证上下文不串。"
          ],
          "practice": "完成本课验证：请求 /api/courses/abc，确认返回 400 而不是 NaN；再用两个并发用户验证上下文不串。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "node-ch03-3",
          "title": "3.3 中间件顺序与职责",
          "minutes": 38,
          "lead": "中间件按注册顺序执行：日志、请求 ID、认证、校验、业务、错误处理。每一层只做一件事，并能决定继续或短路。",
          "source": "Node.js 官方文档、Express/Fastify、Prisma/pg 与生产服务实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "中间件按注册顺序执行：日志、请求 ID、认证、校验、业务、错误处理。每一层只做一件事，并能决定继续或短路。\n\n本课是本章第 3/5 个口径。上一课先把相邻概念分开，下一课再组合；先能说清本课的输入、输出和失败条件，再谈工程化。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "顺序错了会出现“先执行业务再鉴权”“错误处理拿不到原始错误”；中间件里调用 next 两次会重复响应。\n\n代价通常来自边界没有说清：在路由之后注册错误处理；认证中间件没有 return；把业务逻辑塞进日志中间件。 先承认这条代价，再判断是否值得接进项目；只会背定义不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "发一个无 token 请求，确认不会打业务日志；再发合法请求，确认 requestId 贯穿日志与响应。\n\n先原样跑一次并保存命令与输出；再只改一个参数、输入或失败条件，观察差异。没有基线，就无法判断问题来自代码、环境还是网络。",
              "code": "app.use(requestId);\napp.use(logger);\napp.use(auth);\napp.post(\"/api/posts\", validate(createPostSchema), createPost);\napp.use(errorHandler);",
              "output": "无 token 请求在 auth 层直接 401，不会进入 createPost",
              "tip": "在路由之后注册错误处理；认证中间件没有 return；把业务逻辑塞进日志中间件。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：结果和预期不一致。检查：在路由之后注册错误处理；认证中间件没有 return；把业务逻辑塞进日志中间件。\n\n• 症状：本地能跑、换环境失败。检查：运行时版本、环境变量、依赖锁文件和端口是否一致。\n\n• 症状：只成功一次、无法复现。检查：是否缺少超时、重试、清理或失败注入；把验证命令写进脚本。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "画一张中间件顺序图，并把“认证在业务前、错误处理在最后”写进代码审查清单。\n\n在课程社区项目里，把本课动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：在路由之后注册错误处理；认证中间件没有 return；把业务逻辑塞进日志中间件。 反例是只跑成功路径、不制造失败，把“碰巧能跑”误判成“已经掌握”。\n\n验收：发一个无 token 请求，确认不会打业务日志；再发合法请求，确认 requestId 贯穿日志与响应。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "中间件按注册顺序执行：日志、请求 ID、认证、校验、业务、错误处理。每一层只做一件事，并能决定继续或短路。",
            "能独立解释「3.3 中间件顺序与职责」的输入、输出和失败条件。",
            "失败时先检查：在路由之后注册错误处理；认证中间件没有 return；把业务逻辑塞进日志中间件。",
            "交付证据：发一个无 token 请求，确认不会打业务日志；再发合法请求，确认 requestId 贯穿日志与响应。"
          ],
          "practice": "完成本课验证：发一个无 token 请求，确认不会打业务日志；再发合法请求，确认 requestId 贯穿日志与响应。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "node-ch03-4",
          "title": "3.4 zod / schema 参数校验",
          "minutes": 45,
          "lead": "外部输入一律不可信：body、query、params、headers 都要用 schema 解析；解析失败返回字段级错误，而不是把原始对象传进业务。",
          "source": "Node.js 官方文档、Express/Fastify、Prisma/pg 与生产服务实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "外部输入一律不可信：body、query、params、headers 都要用 schema 解析；解析失败返回字段级错误，而不是把原始对象传进业务。\n\n本课是本章第 4/5 个口径。上一课先把相邻概念分开，下一课再组合；先能说清本课的输入、输出和失败条件，再谈工程化。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "校验不是类型断言的替代品；TypeScript 只在编译期，运行时仍要 schema。把未知字段透传会带来越权与注入风险。\n\n代价通常来自边界没有说清：只校验 body 不校验 query；用 as 强转；允许未定义字段进入 ORM。 先承认这条代价，再判断是否值得接进项目；只会背定义不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "发一个多字段、缺字段和类型错误请求，确认分别返回字段级 400；合法请求才进入业务。\n\n先原样跑一次并保存命令与输出；再只改一个参数、输入或失败条件，观察差异。没有基线，就无法判断问题来自代码、环境还是网络。",
              "code": "import { z } from \"zod\";\nconst CreatePost = z.object({\n  title: z.string().min(1).max(120),\n  body: z.string().min(1),\n  tags: z.array(z.string()).max(5).default([])\n}).strict();\nconst data = CreatePost.parse(req.body);",
              "output": "缺少 title → 400 { field: \"title\", message: \"Required\" }",
              "tip": "只校验 body 不校验 query；用 as 强转；允许未定义字段进入 ORM。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：结果和预期不一致。检查：只校验 body 不校验 query；用 as 强转；允许未定义字段进入 ORM。\n\n• 症状：本地能跑、换环境失败。检查：运行时版本、环境变量、依赖锁文件和端口是否一致。\n\n• 症状：只成功一次、无法复现。检查：是否缺少超时、重试、清理或失败注入；把验证命令写进脚本。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "把 schema 放在路由边界，错误结构统一，类型从 schema 推导。\n\n在课程社区项目里，把本课动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：只校验 body 不校验 query；用 as 强转；允许未定义字段进入 ORM。 反例是只跑成功路径、不制造失败，把“碰巧能跑”误判成“已经掌握”。\n\n验收：发一个多字段、缺字段和类型错误请求，确认分别返回字段级 400；合法请求才进入业务。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "外部输入一律不可信：body、query、params、headers 都要用 schema 解析；解析失败返回字段级错误，而不是把原始对象传进业务。",
            "能独立解释「3.4 zod / schema 参数校验」的输入、输出和失败条件。",
            "失败时先检查：只校验 body 不校验 query；用 as 强转；允许未定义字段进入 ORM。",
            "交付证据：发一个多字段、缺字段和类型错误请求，确认分别返回字段级 400；合法请求才进入业务。"
          ],
          "practice": "完成本课验证：发一个多字段、缺字段和类型错误请求，确认分别返回字段级 400；合法请求才进入业务。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "node-ch03-5",
          "title": "3.5 统一错误契约与状态码",
          "minutes": 52,
          "lead": "错误响应要有稳定结构：code、message、details、requestId；4xx 表示调用方可修复，5xx 表示服务端故障。",
          "source": "Node.js 官方文档、Express/Fastify、Prisma/pg 与生产服务实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "错误响应要有稳定结构：code、message、details、requestId；4xx 表示调用方可修复，5xx 表示服务端故障。\n\n本课是本章第 5/5 个口径。上一课先把相邻概念分开，下一课再组合；先能说清本课的输入、输出和失败条件，再谈工程化。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "把数据库异常原样返回会泄露表结构；所有错误都返回 200 会让前端无法区分成功与失败。\n\n代价通常来自边界没有说清：把堆栈返回给客户端；不同接口各自定义错误格式；5xx 里带 SQL 语句。 先承认这条代价，再判断是否值得接进项目；只会背定义不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "制造 400、404、500 三种错误，确认结构一致且 500 不泄露内部信息；记录 requestId 对应的日志。\n\n先原样跑一次并保存命令与输出；再只改一个参数、输入或失败条件，观察差异。没有基线，就无法判断问题来自代码、环境还是网络。",
              "code": "class HttpError extends Error {\n  constructor(status, code, message, details) {\n    super(message); this.status = status; this.code = code; this.details = details;\n  }\n}\napp.setErrorHandler((err, req, res) => {\n  const status = err.status || 500;\n  res.status(status).send({ code: err.code || \"internal\", message: status === 500 ? \"Internal error\" : err.message, requestId: req.id });\n});",
              "output": "404 → {\"code\":\"not_found\",\"message\":\"course not found\",\"requestId\":\"req-...\"}",
              "tip": "把堆栈返回给客户端；不同接口各自定义错误格式；5xx 里带 SQL 语句。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：结果和预期不一致。检查：把堆栈返回给客户端；不同接口各自定义错误格式；5xx 里带 SQL 语句。\n\n• 症状：本地能跑、换环境失败。检查：运行时版本、环境变量、依赖锁文件和端口是否一致。\n\n• 症状：只成功一次、无法复现。检查：是否缺少超时、重试、清理或失败注入；把验证命令写进脚本。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "交付统一错误类型、错误处理器和错误码表，前端只依赖一套契约。\n\n在课程社区项目里，把本课动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：把堆栈返回给客户端；不同接口各自定义错误格式；5xx 里带 SQL 语句。 反例是只跑成功路径、不制造失败，把“碰巧能跑”误判成“已经掌握”。\n\n验收：制造 400、404、500 三种错误，确认结构一致且 500 不泄露内部信息；记录 requestId 对应的日志。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "错误响应要有稳定结构：code、message、details、requestId；4xx 表示调用方可修复，5xx 表示服务端故障。",
            "能独立解释「3.5 统一错误契约与状态码」的输入、输出和失败条件。",
            "失败时先检查：把堆栈返回给客户端；不同接口各自定义错误格式；5xx 里带 SQL 语句。",
            "交付证据：制造 400、404、500 三种错误，确认结构一致且 500 不泄露内部信息；记录 requestId 对应的日志。"
          ],
          "practice": "完成本课验证：制造 400、404、500 三种错误，确认结构一致且 500 不泄露内部信息；记录 requestId 对应的日志。 把命令、输出和失败提示写进 README 或测试。"
        }
      ]
    },
    {
      "id": "node-ch04",
      "part": 4,
      "number": 4,
      "title": "数据访问、认证与文件流",
      "summary": "把数据库、登录、上传和后台任务接进 Node 服务；这些是最容易把“能跑”变成“会坏”的地方。",
      "goals": [
        "能用连接池和参数化查询访问数据库。",
        "能写正确的事务与回滚。",
        "能设计可撤销的登录态。",
        "能把上传和后台任务做成可恢复的流程。"
      ],
      "source": "Node.js 官方文档、Express/Fastify、Prisma/pg 与生产服务实践",
      "lessons": [
        {
          "id": "node-ch04-1",
          "title": "4.1 pg / Prisma 查询与连接池",
          "minutes": 45,
          "lead": "数据访问层封装 SQL 或 ORM 查询；连接池限制并发连接，查询必须有超时和参数化，不能把用户输入拼进 SQL。",
          "source": "Node.js 官方文档、Express/Fastify、Prisma/pg 与生产服务实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "数据访问层封装 SQL 或 ORM 查询；连接池限制并发连接，查询必须有超时和参数化，不能把用户输入拼进 SQL。\n\n本课是本章第 1/5 个口径。上一课先把相邻概念分开，下一课再组合；先能说清本课的输入、输出和失败条件，再谈工程化。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "连接池不是越大越好；每个连接都占数据库资源，池满时请求会排队。ORM 的便利不能替代对执行计划的理解。\n\n代价通常来自边界没有说清：在请求里 new Pool；把用户输入拼进 SQL；不设置 statement_timeout。 先承认这条代价，再判断是否值得接进项目；只会背定义不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "用 EXPLAIN 看一条查询是否走索引；把池大小改为 2 并发压测，观察排队与超时。\n\n先原样跑一次并保存命令与输出；再只改一个参数、输入或失败条件，观察差异。没有基线，就无法判断问题来自代码、环境还是网络。",
              "code": "import { Pool } from \"pg\";\nconst pool = new Pool({ connectionString: process.env.DATABASE_URL, max: 10 });\nconst { rows } = await pool.query(\"select id,title from courses where id=$1\", [id]);",
              "output": "rows: [{ id: 42, title: \"Node 服务端\" }]",
              "tip": "在请求里 new Pool；把用户输入拼进 SQL；不设置 statement_timeout。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：结果和预期不一致。检查：在请求里 new Pool；把用户输入拼进 SQL；不设置 statement_timeout。\n\n• 症状：本地能跑、换环境失败。检查：运行时版本、环境变量、依赖锁文件和端口是否一致。\n\n• 症状：只成功一次、无法复现。检查：是否缺少超时、重试、清理或失败注入；把验证命令写进脚本。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "交付 repository 层、参数化查询和连接池配置，并在 README 记录数据库版本。\n\n在课程社区项目里，把本课动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：在请求里 new Pool；把用户输入拼进 SQL；不设置 statement_timeout。 反例是只跑成功路径、不制造失败，把“碰巧能跑”误判成“已经掌握”。\n\n验收：用 EXPLAIN 看一条查询是否走索引；把池大小改为 2 并发压测，观察排队与超时。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "数据访问层封装 SQL 或 ORM 查询；连接池限制并发连接，查询必须有超时和参数化，不能把用户输入拼进 SQL。",
            "能独立解释「4.1 pg / Prisma 查询与连接池」的输入、输出和失败条件。",
            "失败时先检查：在请求里 new Pool；把用户输入拼进 SQL；不设置 statement_timeout。",
            "交付证据：用 EXPLAIN 看一条查询是否走索引；把池大小改为 2 并发压测，观察排队与超时。"
          ],
          "practice": "完成本课验证：用 EXPLAIN 看一条查询是否走索引；把池大小改为 2 并发压测，观察排队与超时。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "node-ch04-2",
          "title": "4.2 事务与连接池边界",
          "minutes": 52,
          "lead": "事务把多条写操作绑成一个原子单元；事务必须使用同一个连接，并在成功 commit、失败 rollback、异常时释放连接。",
          "source": "Node.js 官方文档、Express/Fastify、Prisma/pg 与生产服务实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "事务把多条写操作绑成一个原子单元；事务必须使用同一个连接，并在成功 commit、失败 rollback、异常时释放连接。\n\n本课是本章第 2/5 个口径。上一课先把相邻概念分开，下一课再组合；先能说清本课的输入、输出和失败条件，再谈工程化。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "在事务里调用外部 HTTP 或发消息会拉长锁持有时间；忘记 rollback 会让连接回到池里带着未完成事务。\n\n代价通常来自边界没有说清：在事务中发邮件；用 pool.query 而不是 client.query，导致每条语句走不同连接。 先承认这条代价，再判断是否值得接进项目；只会背定义不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "故意让第二条更新失败，确认第一条回滚；检查连接池没有被耗尽。\n\n先原样跑一次并保存命令与输出；再只改一个参数、输入或失败条件，观察差异。没有基线，就无法判断问题来自代码、环境还是网络。",
              "code": "const client = await pool.connect();\ntry {\n  await client.query(\"begin\");\n  await client.query(\"update accounts set balance=balance-$1 where id=$2\", [amount, from]);\n  await client.query(\"update accounts set balance=balance+$1 where id=$2\", [amount, to]);\n  await client.query(\"commit\");\n} catch (e) {\n  await client.query(\"rollback\"); throw e;\n} finally { client.release(); }",
              "output": "两条更新同时成功；任一条失败则余额都不变",
              "tip": "在事务中发邮件；用 pool.query 而不是 client.query，导致每条语句走不同连接。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：结果和预期不一致。检查：在事务中发邮件；用 pool.query 而不是 client.query，导致每条语句走不同连接。\n\n• 症状：本地能跑、换环境失败。检查：运行时版本、环境变量、依赖锁文件和端口是否一致。\n\n• 症状：只成功一次、无法复现。检查：是否缺少超时、重试、清理或失败注入；把验证命令写进脚本。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "交付一个转账或下单事务，附回滚测试和连接释放证据。\n\n在课程社区项目里，把本课动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：在事务中发邮件；用 pool.query 而不是 client.query，导致每条语句走不同连接。 反例是只跑成功路径、不制造失败，把“碰巧能跑”误判成“已经掌握”。\n\n验收：故意让第二条更新失败，确认第一条回滚；检查连接池没有被耗尽。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "事务把多条写操作绑成一个原子单元；事务必须使用同一个连接，并在成功 commit、失败 rollback、异常时释放连接。",
            "能独立解释「4.2 事务与连接池边界」的输入、输出和失败条件。",
            "失败时先检查：在事务中发邮件；用 pool.query 而不是 client.query，导致每条语句走不同连接。",
            "交付证据：故意让第二条更新失败，确认第一条回滚；检查连接池没有被耗尽。"
          ],
          "practice": "完成本课验证：故意让第二条更新失败，确认第一条回滚；检查连接池没有被耗尽。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "node-ch04-3",
          "title": "4.3 JWT、Session 与密码哈希",
          "minutes": 38,
          "lead": "认证方案要能回答：凭证放哪、如何失效、被盗后如何止损。密码只存 argon2/bcrypt 哈希；JWT 适合无状态访问令牌，Session 适合可集中撤销的登录态。",
          "source": "Node.js 官方文档、Express/Fastify、Prisma/pg 与生产服务实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "认证方案要能回答：凭证放哪、如何失效、被盗后如何止损。密码只存 argon2/bcrypt 哈希；JWT 适合无状态访问令牌，Session 适合可集中撤销的登录态。\n\n本课是本章第 3/5 个口径。上一课先把相邻概念分开，下一课再组合；先能说清本课的输入、输出和失败条件，再谈工程化。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "把 JWT 当成长效登录票、把 token 存 localStorage、把密码哈希当加密，都是常见事故。\n\n代价通常来自边界没有说清：JWT 密钥写进代码；access token 有效期一周；登出只删前端变量。 先承认这条代价，再判断是否值得接进项目；只会背定义不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "验证错误密码返回 401、正确密码返回短期 token；用过期 token 请求受保护接口，确认 401。\n\n先原样跑一次并保存命令与输出；再只改一个参数、输入或失败条件，观察差异。没有基线，就无法判断问题来自代码、环境还是网络。",
              "code": "import argon2 from \"argon2\";\nimport jwt from \"jsonwebtoken\";\nconst hash = await argon2.hash(password);\nconst ok = await argon2.verify(hash, input);\nif (ok) token = jwt.sign({ sub: user.id, role: user.role }, secret, { expiresIn: \"15m\" });",
              "output": "登录成功 → access token 15 分钟；refresh token 7 天并轮换",
              "tip": "JWT 密钥写进代码；access token 有效期一周；登出只删前端变量。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：结果和预期不一致。检查：JWT 密钥写进代码；access token 有效期一周；登出只删前端变量。\n\n• 症状：本地能跑、换环境失败。检查：运行时版本、环境变量、依赖锁文件和端口是否一致。\n\n• 症状：只成功一次、无法复现。检查：是否缺少超时、重试、清理或失败注入；把验证命令写进脚本。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "交付登录、刷新、登出三条链路，并写清 token 存储与撤销策略。\n\n在课程社区项目里，把本课动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：JWT 密钥写进代码；access token 有效期一周；登出只删前端变量。 反例是只跑成功路径、不制造失败，把“碰巧能跑”误判成“已经掌握”。\n\n验收：验证错误密码返回 401、正确密码返回短期 token；用过期 token 请求受保护接口，确认 401。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "认证方案要能回答：凭证放哪、如何失效、被盗后如何止损。密码只存 argon2/bcrypt 哈希；JWT 适合无状态访问令牌，Session 适合可集中撤销的登录态。",
            "能独立解释「4.3 JWT、Session 与密码哈希」的输入、输出和失败条件。",
            "失败时先检查：JWT 密钥写进代码；access token 有效期一周；登出只删前端变量。",
            "交付证据：验证错误密码返回 401、正确密码返回短期 token；用过期 token 请求受保护接口，确认 401。"
          ],
          "practice": "完成本课验证：验证错误密码返回 401、正确密码返回短期 token；用过期 token 请求受保护接口，确认 401。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "node-ch04-4",
          "title": "4.4 文件上传与流式处理",
          "minutes": 45,
          "lead": "上传要走流式解析，限制大小和 MIME，生成随机文件名；下载用流返回，避免把大文件读进内存。",
          "source": "Node.js 官方文档、Express/Fastify、Prisma/pg 与生产服务实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "上传要走流式解析，限制大小和 MIME，生成随机文件名；下载用流返回，避免把大文件读进内存。\n\n本课是本章第 4/5 个口径。上一课先把相邻概念分开，下一课再组合；先能说清本课的输入、输出和失败条件，再谈工程化。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "只检查扩展名会被伪造；把上传目录当静态目录直接暴露会执行恶意文件或泄露隐私。\n\n代价通常来自边界没有说清：信任 filename；不限制大小；上传后直接用原文件名对外提供。 先承认这条代价，再判断是否值得接进项目；只会背定义不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "上传 6MB 文件和伪装成 PNG 的文本，确认分别被大小限制和 MIME 校验拒绝。\n\n先原样跑一次并保存命令与输出；再只改一个参数、输入或失败条件，观察差异。没有基线，就无法判断问题来自代码、环境还是网络。",
              "code": "import busboy from \"busboy\";\nconst bb = busboy({ headers: req.headers, limits: { fileSize: 5 * 1024 * 1024 } });\nbb.on(\"file\", (name, stream, info) => {\n  const ext = info.mimeType === \"image/png\" ? \".png\" : null;\n  if (!ext) return stream.resume();\n  stream.pipe(createWriteStream(`/tmp/${crypto.randomUUID()}${ext}`));\n});\nreq.pipe(bb);",
              "output": "超过 5MB → 413；非 PNG → 拒绝并丢弃流",
              "tip": "信任 filename；不限制大小；上传后直接用原文件名对外提供。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：结果和预期不一致。检查：信任 filename；不限制大小；上传后直接用原文件名对外提供。\n\n• 症状：本地能跑、换环境失败。检查：运行时版本、环境变量、依赖锁文件和端口是否一致。\n\n• 症状：只成功一次、无法复现。检查：是否缺少超时、重试、清理或失败注入；把验证命令写进脚本。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "交付上传、大小限制、随机文件名和下载流，附失败用例。\n\n在课程社区项目里，把本课动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：信任 filename；不限制大小；上传后直接用原文件名对外提供。 反例是只跑成功路径、不制造失败，把“碰巧能跑”误判成“已经掌握”。\n\n验收：上传 6MB 文件和伪装成 PNG 的文本，确认分别被大小限制和 MIME 校验拒绝。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "上传要走流式解析，限制大小和 MIME，生成随机文件名；下载用流返回，避免把大文件读进内存。",
            "能独立解释「4.4 文件上传与流式处理」的输入、输出和失败条件。",
            "失败时先检查：信任 filename；不限制大小；上传后直接用原文件名对外提供。",
            "交付证据：上传 6MB 文件和伪装成 PNG 的文本，确认分别被大小限制和 MIME 校验拒绝。"
          ],
          "practice": "完成本课验证：上传 6MB 文件和伪装成 PNG 的文本，确认分别被大小限制和 MIME 校验拒绝。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "node-ch04-5",
          "title": "4.5 后台任务与幂等",
          "minutes": 52,
          "lead": "耗时工作不应塞进请求：写入任务表或队列，由 worker 异步执行；任务要有重试、死信和幂等键。",
          "source": "Node.js 官方文档、Express/Fastify、Prisma/pg 与生产服务实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "耗时工作不应塞进请求：写入任务表或队列，由 worker 异步执行；任务要有重试、死信和幂等键。\n\n本课是本章第 5/5 个口径。上一课先把相邻概念分开，下一课再组合；先能说清本课的输入、输出和失败条件，再谈工程化。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "内存队列在进程重启后丢任务；没有幂等键的重试会重复扣款、重复发邮件。\n\n代价通常来自边界没有说清：在请求里同步发邮件；重试没有幂等键；失败任务无限重试。 先承认这条代价，再判断是否值得接进项目；只会背定义不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "启动两个 worker 抢同一个任务，确认只有一个执行；把任务强制失败三次，确认进入死信。\n\n先原样跑一次并保存命令与输出；再只改一个参数、输入或失败条件，观察差异。没有基线，就无法判断问题来自代码、环境还是网络。",
              "code": "await db.query(\"insert into jobs(id,type,payload,status) values($1,$2,$3,'pending')\", [id, \"send-email\", JSON.stringify(payload)]);\n// worker: update ... where id=$1 and status='pending' returning *\n// 成功：status=done；失败：attempts+1，超过 3 次进 dead",
              "output": "任务从 pending → running → done；重复 worker 只有一个能抢到",
              "tip": "在请求里同步发邮件；重试没有幂等键；失败任务无限重试。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：结果和预期不一致。检查：在请求里同步发邮件；重试没有幂等键；失败任务无限重试。\n\n• 症状：本地能跑、换环境失败。检查：运行时版本、环境变量、依赖锁文件和端口是否一致。\n\n• 症状：只成功一次、无法复现。检查：是否缺少超时、重试、清理或失败注入；把验证命令写进脚本。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "交付任务表、worker、重试与死信处理，并在 README 写清幂等键。\n\n在课程社区项目里，把本课动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：在请求里同步发邮件；重试没有幂等键；失败任务无限重试。 反例是只跑成功路径、不制造失败，把“碰巧能跑”误判成“已经掌握”。\n\n验收：启动两个 worker 抢同一个任务，确认只有一个执行；把任务强制失败三次，确认进入死信。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "耗时工作不应塞进请求：写入任务表或队列，由 worker 异步执行；任务要有重试、死信和幂等键。",
            "能独立解释「4.5 后台任务与幂等」的输入、输出和失败条件。",
            "失败时先检查：在请求里同步发邮件；重试没有幂等键；失败任务无限重试。",
            "交付证据：启动两个 worker 抢同一个任务，确认只有一个执行；把任务强制失败三次，确认进入死信。"
          ],
          "practice": "完成本课验证：启动两个 worker 抢同一个任务，确认只有一个执行；把任务强制失败三次，确认进入死信。 把命令、输出和失败提示写进 README 或测试。"
        }
      ]
    },
    {
      "id": "node-ch05",
      "part": 5,
      "number": 5,
      "title": "实时通信、测试与可观测性",
      "summary": "让 Node 服务从“能返回 JSON”升级到“能实时推送、能被测试、能被排查”。",
      "goals": [
        "能实现可关闭、有限制的 WebSocket 服务。",
        "能区分 SSE 与 WebSocket 的适用边界。",
        "能定义版本化消息契约。",
        "能用接口测试和结构化日志建立证据链。"
      ],
      "source": "Node.js 官方文档、Express/Fastify、Prisma/pg 与生产服务实践",
      "lessons": [
        {
          "id": "node-ch05-1",
          "title": "5.1 WebSocket 服务端最小实现",
          "minutes": 45,
          "lead": "WebSocket 通过 HTTP Upgrade 建立全双工连接；服务端要处理连接、消息、关闭和错误四类事件，并限制消息大小。",
          "source": "Node.js 官方文档、Express/Fastify、Prisma/pg 与生产服务实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "WebSocket 通过 HTTP Upgrade 建立全双工连接；服务端要处理连接、消息、关闭和错误四类事件，并限制消息大小。\n\n本课是本章第 1/5 个口径。上一课先把相邻概念分开，下一课再组合；先能说清本课的输入、输出和失败条件，再谈工程化。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "WebSocket 不是“更快的 HTTP”；它是有状态的长连接，必须考虑心跳、断线、鉴权和水平扩展。\n\n代价通常来自边界没有说清：没有 maxPayload；不处理 error；把用户身份只放在连接建立时的一次参数里。 先承认这条代价，再判断是否值得接进项目；只会背定义不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "用 wscat 连接并发送 100KB 消息，确认超过 maxPayload 被断开；发送正常消息确认 echo。\n\n先原样跑一次并保存命令与输出；再只改一个参数、输入或失败条件，观察差异。没有基线，就无法判断问题来自代码、环境还是网络。",
              "code": "import { WebSocketServer } from \"ws\";\nconst wss = new WebSocketServer({ port: 8081, maxPayload: 64 * 1024 });\nwss.on(\"connection\", (ws, req) => {\n  ws.on(\"message\", (buf) => ws.send(`echo:${buf.toString().slice(0, 200)}`));\n  ws.on(\"error\", (err) => console.error(\"ws error\", err.message));\n});",
              "output": "客户端连接 ws://127.0.0.1:8081，发送 hello → echo:hello",
              "tip": "没有 maxPayload；不处理 error；把用户身份只放在连接建立时的一次参数里。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：结果和预期不一致。检查：没有 maxPayload；不处理 error；把用户身份只放在连接建立时的一次参数里。\n\n• 症状：本地能跑、换环境失败。检查：运行时版本、环境变量、依赖锁文件和端口是否一致。\n\n• 症状：只成功一次、无法复现。检查：是否缺少超时、重试、清理或失败注入；把验证命令写进脚本。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "交付一个可连接、可回显、可关闭的 WS 服务，并记录连接数。\n\n在课程社区项目里，把本课动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：没有 maxPayload；不处理 error；把用户身份只放在连接建立时的一次参数里。 反例是只跑成功路径、不制造失败，把“碰巧能跑”误判成“已经掌握”。\n\n验收：用 wscat 连接并发送 100KB 消息，确认超过 maxPayload 被断开；发送正常消息确认 echo。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "WebSocket 通过 HTTP Upgrade 建立全双工连接；服务端要处理连接、消息、关闭和错误四类事件，并限制消息大小。",
            "能独立解释「5.1 WebSocket 服务端最小实现」的输入、输出和失败条件。",
            "失败时先检查：没有 maxPayload；不处理 error；把用户身份只放在连接建立时的一次参数里。",
            "交付证据：用 wscat 连接并发送 100KB 消息，确认超过 maxPayload 被断开；发送正常消息确认 echo。"
          ],
          "practice": "完成本课验证：用 wscat 连接并发送 100KB 消息，确认超过 maxPayload 被断开；发送正常消息确认 echo。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "node-ch05-2",
          "title": "5.2 SSE 与单向推送",
          "minutes": 52,
          "lead": "SSE 用普通 HTTP 长响应发送 text/event-stream，适合服务器到客户端的单向通知；断线后浏览器会自动重连。",
          "source": "Node.js 官方文档、Express/Fastify、Prisma/pg 与生产服务实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "SSE 用普通 HTTP 长响应发送 text/event-stream，适合服务器到客户端的单向通知；断线后浏览器会自动重连。\n\n本课是本章第 2/5 个口径。上一课先把相邻概念分开，下一课再组合；先能说清本课的输入、输出和失败条件，再谈工程化。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "SSE 不适合客户端频繁上行；长连接会占用连接数和代理超时预算，必须设置心跳与重连事件。\n\n代价通常来自边界没有说清：忘记清理定时器；代理缓冲导致事件不实时；把 SSE 当成双向通道。 先承认这条代价，再判断是否值得接进项目；只会背定义不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "用 curl -N 连接 /events，确认每 15 秒收到一条；断开后确认服务端定时器被清理。\n\n先原样跑一次并保存命令与输出；再只改一个参数、输入或失败条件，观察差异。没有基线，就无法判断问题来自代码、环境还是网络。",
              "code": "app.get(\"/events\", (req, res) => {\n  res.writeHead(200, { \"content-type\": \"text/event-stream\", \"cache-control\": \"no-cache\" });\n  const timer = setInterval(() => res.write(`data: ${JSON.stringify({ t: Date.now() })}\\n\\n`), 15000);\n  req.on(\"close\", () => clearInterval(timer));\n});",
              "output": "event: message\ndata: {\"t\":1710000000000}",
              "tip": "忘记清理定时器；代理缓冲导致事件不实时；把 SSE 当成双向通道。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：结果和预期不一致。检查：忘记清理定时器；代理缓冲导致事件不实时；把 SSE 当成双向通道。\n\n• 症状：本地能跑、换环境失败。检查：运行时版本、环境变量、依赖锁文件和端口是否一致。\n\n• 症状：只成功一次、无法复现。检查：是否缺少超时、重试、清理或失败注入；把验证命令写进脚本。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在通知、进度条等单向场景优先 SSE，并记录连接数、心跳和代理配置。\n\n在课程社区项目里，把本课动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：忘记清理定时器；代理缓冲导致事件不实时；把 SSE 当成双向通道。 反例是只跑成功路径、不制造失败，把“碰巧能跑”误判成“已经掌握”。\n\n验收：用 curl -N 连接 /events，确认每 15 秒收到一条；断开后确认服务端定时器被清理。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "SSE 用普通 HTTP 长响应发送 text/event-stream，适合服务器到客户端的单向通知；断线后浏览器会自动重连。",
            "能独立解释「5.2 SSE 与单向推送」的输入、输出和失败条件。",
            "失败时先检查：忘记清理定时器；代理缓冲导致事件不实时；把 SSE 当成双向通道。",
            "交付证据：用 curl -N 连接 /events，确认每 15 秒收到一条；断开后确认服务端定时器被清理。"
          ],
          "practice": "完成本课验证：用 curl -N 连接 /events，确认每 15 秒收到一条；断开后确认服务端定时器被清理。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "node-ch05-3",
          "title": "5.3 消息协议与事件契约",
          "minutes": 38,
          "lead": "实时消息要有版本化信封：type、id、room、payload、ts；服务端和客户端按同一 schema 解析，未知类型要拒绝而不是忽略。",
          "source": "Node.js 官方文档、Express/Fastify、Prisma/pg 与生产服务实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "实时消息要有版本化信封：type、id、room、payload、ts；服务端和客户端按同一 schema 解析，未知类型要拒绝而不是忽略。\n\n本课是本章第 3/5 个口径。上一课先把相邻概念分开，下一课再组合；先能说清本课的输入、输出和失败条件，再谈工程化。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "只发裸字符串会在扩展时失控；没有消息 ID 就无法去重、排序和追踪。\n\n代价通常来自边界没有说清：协议没有版本；客户端发送未知 type 被静默丢弃；payload 不做二次校验。 先承认这条代价，再判断是否值得接进项目；只会背定义不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "用合法与非法消息各发一条，确认非法消息被关闭连接并记录原因；合法消息进入房间。\n\n先原样跑一次并保存命令与输出；再只改一个参数、输入或失败条件，观察差异。没有基线，就无法判断问题来自代码、环境还是网络。",
              "code": "const Envelope = z.object({\n  v: z.literal(1), type: z.enum([\"join\",\"leave\",\"chat\"]),\n  id: z.string().uuid(), room: z.string().min(1), payload: z.unknown(), ts: z.number().int()\n});\nconst msg = Envelope.parse(JSON.parse(raw));",
              "output": "非法 type → close code 1008；合法 chat → 广播给房间",
              "tip": "协议没有版本；客户端发送未知 type 被静默丢弃；payload 不做二次校验。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：结果和预期不一致。检查：协议没有版本；客户端发送未知 type 被静默丢弃；payload 不做二次校验。\n\n• 症状：本地能跑、换环境失败。检查：运行时版本、环境变量、依赖锁文件和端口是否一致。\n\n• 症状：只成功一次、无法复现。检查：是否缺少超时、重试、清理或失败注入；把验证命令写进脚本。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "交付一份消息协议文档、schema 和版本升级策略，客户端按同一契约实现。\n\n在课程社区项目里，把本课动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：协议没有版本；客户端发送未知 type 被静默丢弃；payload 不做二次校验。 反例是只跑成功路径、不制造失败，把“碰巧能跑”误判成“已经掌握”。\n\n验收：用合法与非法消息各发一条，确认非法消息被关闭连接并记录原因；合法消息进入房间。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "实时消息要有版本化信封：type、id、room、payload、ts；服务端和客户端按同一 schema 解析，未知类型要拒绝而不是忽略。",
            "能独立解释「5.3 消息协议与事件契约」的输入、输出和失败条件。",
            "失败时先检查：协议没有版本；客户端发送未知 type 被静默丢弃；payload 不做二次校验。",
            "交付证据：用合法与非法消息各发一条，确认非法消息被关闭连接并记录原因；合法消息进入房间。"
          ],
          "practice": "完成本课验证：用合法与非法消息各发一条，确认非法消息被关闭连接并记录原因；合法消息进入房间。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "node-ch05-4",
          "title": "5.4 Vitest 与 supertest 接口测试",
          "minutes": 45,
          "lead": "测试金字塔底层是纯函数和 service 单测，中层是用 supertest 打真实 HTTP 的接口测试，上层只保留少量端到端链路。",
          "source": "Node.js 官方文档、Express/Fastify、Prisma/pg 与生产服务实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "测试金字塔底层是纯函数和 service 单测，中层是用 supertest 打真实 HTTP 的接口测试，上层只保留少量端到端链路。\n\n本课是本章第 4/5 个口径。上一课先把相邻概念分开，下一课再组合；先能说清本课的输入、输出和失败条件，再谈工程化。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "只测 happy path 会把“碰巧能跑”当成掌握；测试共享数据库状态会互相污染。\n\n代价通常来自边界没有说清：测试直接连生产库；每个用例不清理数据；只断言状态码不断言响应结构。 先承认这条代价，再判断是否值得接进项目；只会背定义不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "把 /health 故意改成 500，确认测试变红；恢复后确认变绿，并检查测试库隔离。\n\n先原样跑一次并保存命令与输出；再只改一个参数、输入或失败条件，观察差异。没有基线，就无法判断问题来自代码、环境还是网络。",
              "code": "import request from \"supertest\";\nimport { app } from \"../src/app.js\";\n\ntest(\"health\", async () => {\n  const res = await request(app).get(\"/health\");\n  expect(res.status).toBe(200);\n  expect(res.body.status).toBe(\"ok\");\n});",
              "output": "✓ health (12ms)\nTest Files 1 passed",
              "tip": "测试直接连生产库；每个用例不清理数据；只断言状态码不断言响应结构。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：结果和预期不一致。检查：测试直接连生产库；每个用例不清理数据；只断言状态码不断言响应结构。\n\n• 症状：本地能跑、换环境失败。检查：运行时版本、环境变量、依赖锁文件和端口是否一致。\n\n• 症状：只成功一次、无法复现。检查：是否缺少超时、重试、清理或失败注入；把验证命令写进脚本。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "给健康、登录、创建课程各写一条接口测试，接入 npm test 与 CI。\n\n在课程社区项目里，把本课动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：测试直接连生产库；每个用例不清理数据；只断言状态码不断言响应结构。 反例是只跑成功路径、不制造失败，把“碰巧能跑”误判成“已经掌握”。\n\n验收：把 /health 故意改成 500，确认测试变红；恢复后确认变绿，并检查测试库隔离。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "测试金字塔底层是纯函数和 service 单测，中层是用 supertest 打真实 HTTP 的接口测试，上层只保留少量端到端链路。",
            "能独立解释「5.4 Vitest 与 supertest 接口测试」的输入、输出和失败条件。",
            "失败时先检查：测试直接连生产库；每个用例不清理数据；只断言状态码不断言响应结构。",
            "交付证据：把 /health 故意改成 500，确认测试变红；恢复后确认变绿，并检查测试库隔离。"
          ],
          "practice": "完成本课验证：把 /health 故意改成 500，确认测试变红；恢复后确认变绿，并检查测试库隔离。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "node-ch05-5",
          "title": "5.5 结构化日志、指标与 Trace",
          "minutes": 52,
          "lead": "日志用 JSON 结构化输出，带 requestId、userId、route、latency、status；指标记录请求数、错误率、延迟分位；Trace 串起跨服务调用。",
          "source": "Node.js 官方文档、Express/Fastify、Prisma/pg 与生产服务实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "日志用 JSON 结构化输出，带 requestId、userId、route、latency、status；指标记录请求数、错误率、延迟分位；Trace 串起跨服务调用。\n\n本课是本章第 5/5 个口径。上一课先把相邻概念分开，下一课再组合；先能说清本课的输入、输出和失败条件，再谈工程化。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "console.log 拼字符串无法聚合；日志里打印密码、token 和完整请求体会造成泄露。\n\n代价通常来自边界没有说清：日志没有 requestId；把 token 打进日志；只记录错误不记录延迟。 先承认这条代价，再判断是否值得接进项目；只会背定义不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "发一条请求，确认日志含 requestId 与 latency；用 grep 搜索 token 确认被 redact。\n\n先原样跑一次并保存命令与输出；再只改一个参数、输入或失败条件，观察差异。没有基线，就无法判断问题来自代码、环境还是网络。",
              "code": "import pino from \"pino\";\nconst log = pino({ redact: [\"req.headers.authorization\", \"password\", \"token\"] });\nlog.info({ requestId, route, status, latencyMs }, \"request completed\");",
              "output": "{\"level\":30,\"requestId\":\"req-...\",\"route\":\"/health\",\"status\":200,\"latencyMs\":3,\"msg\":\"request completed\"}",
              "tip": "日志没有 requestId；把 token 打进日志；只记录错误不记录延迟。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：结果和预期不一致。检查：日志没有 requestId；把 token 打进日志；只记录错误不记录延迟。\n\n• 症状：本地能跑、换环境失败。检查：运行时版本、环境变量、依赖锁文件和端口是否一致。\n\n• 症状：只成功一次、无法复现。检查：是否缺少超时、重试、清理或失败注入；把验证命令写进脚本。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "交付日志规范、redact 清单和三个核心指标，确保线上问题能按 requestId 追踪。\n\n在课程社区项目里，把本课动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：日志没有 requestId；把 token 打进日志；只记录错误不记录延迟。 反例是只跑成功路径、不制造失败，把“碰巧能跑”误判成“已经掌握”。\n\n验收：发一条请求，确认日志含 requestId 与 latency；用 grep 搜索 token 确认被 redact。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "日志用 JSON 结构化输出，带 requestId、userId、route、latency、status；指标记录请求数、错误率、延迟分位；Trace 串起跨服务调用。",
            "能独立解释「5.5 结构化日志、指标与 Trace」的输入、输出和失败条件。",
            "失败时先检查：日志没有 requestId；把 token 打进日志；只记录错误不记录延迟。",
            "交付证据：发一条请求，确认日志含 requestId 与 latency；用 grep 搜索 token 确认被 redact。"
          ],
          "practice": "完成本课验证：发一条请求，确认日志含 requestId 与 latency；用 grep 搜索 token 确认被 redact。 把命令、输出和失败提示写进 README 或测试。"
        }
      ]
    },
    {
      "id": "node-ch06",
      "part": 6,
      "number": 6,
      "title": "性能、容器与生产可靠性",
      "summary": "最后一章把 Node 服务推到公网：避免阻塞、控制内存、容器化、优雅停机和可回滚。",
      "goals": [
        "能识别并移走事件循环阻塞。",
        "能给缓存设上限并观察内存。",
        "能构建非 root 的多阶段镜像。",
        "能优雅停机并完成一次回滚演练。"
      ],
      "source": "Node.js 官方文档、Express/Fastify、Prisma/pg 与生产服务实践",
      "lessons": [
        {
          "id": "node-ch06-1",
          "title": "6.1 事件循环阻塞与 worker_threads",
          "minutes": 45,
          "lead": "CPU 密集任务会阻塞事件循环，让所有请求排队；把它移到 worker_threads 或独立服务，主线程只做 I/O 调度。",
          "source": "Node.js 官方文档、Express/Fastify、Prisma/pg 与生产服务实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "CPU 密集任务会阻塞事件循环，让所有请求排队；把它移到 worker_threads 或独立服务，主线程只做 I/O 调度。\n\n本课是本章第 1/5 个口径。上一课先把相邻概念分开，下一课再组合；先能说清本课的输入、输出和失败条件，再谈工程化。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "Node 适合 I/O 密集，不适合在主线程做图像处理、压缩、加密暴力计算；worker 也有启动和通信成本。\n\n代价通常来自边界没有说清：在主线程同步 bcrypt 12 轮；每个请求 new Worker；worker 出错不重启。 先承认这条代价，再判断是否值得接进项目；只会背定义不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "用 200ms 同步循环压测 /health，观察 P99 飙升；再移到 worker 对比。\n\n先原样跑一次并保存命令与输出；再只改一个参数、输入或失败条件，观察差异。没有基线，就无法判断问题来自代码、环境还是网络。",
              "code": "import { Worker } from \"node:worker_threads\";\nconst worker = new Worker(new URL(\"./hash-worker.js\", import.meta.url));\nworker.postMessage({ input });\nworker.on(\"message\", (hash) => console.log(hash));",
              "output": "主线程响应 /health 仍为 3ms；worker 完成后返回 hash",
              "tip": "在主线程同步 bcrypt 12 轮；每个请求 new Worker；worker 出错不重启。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：结果和预期不一致。检查：在主线程同步 bcrypt 12 轮；每个请求 new Worker；worker 出错不重启。\n\n• 症状：本地能跑、换环境失败。检查：运行时版本、环境变量、依赖锁文件和端口是否一致。\n\n• 症状：只成功一次、无法复现。检查：是否缺少超时、重试、清理或失败注入；把验证命令写进脚本。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "把 CPU 密集任务移出主线程，并记录主线程延迟基线。\n\n在课程社区项目里，把本课动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：在主线程同步 bcrypt 12 轮；每个请求 new Worker；worker 出错不重启。 反例是只跑成功路径、不制造失败，把“碰巧能跑”误判成“已经掌握”。\n\n验收：用 200ms 同步循环压测 /health，观察 P99 飙升；再移到 worker 对比。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "CPU 密集任务会阻塞事件循环，让所有请求排队；把它移到 worker_threads 或独立服务，主线程只做 I/O 调度。",
            "能独立解释「6.1 事件循环阻塞与 worker_threads」的输入、输出和失败条件。",
            "失败时先检查：在主线程同步 bcrypt 12 轮；每个请求 new Worker；worker 出错不重启。",
            "交付证据：用 200ms 同步循环压测 /health，观察 P99 飙升；再移到 worker 对比。"
          ],
          "practice": "完成本课验证：用 200ms 同步循环压测 /health，观察 P99 飙升；再移到 worker 对比。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "node-ch06-2",
          "title": "6.2 内存、缓存与泄漏",
          "minutes": 52,
          "lead": "Node 堆内存有限；缓存要有上限和淘汰策略，闭包、全局 Map、未清理的监听器都会让对象无法回收。",
          "source": "Node.js 官方文档、Express/Fastify、Prisma/pg 与生产服务实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "Node 堆内存有限；缓存要有上限和淘汰策略，闭包、全局 Map、未清理的监听器都会让对象无法回收。\n\n本课是本章第 2/5 个口径。上一课先把相邻概念分开，下一课再组合；先能说清本课的输入、输出和失败条件，再谈工程化。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "没有上限的 Map 就是内存泄漏；大对象缓存会触发频繁 GC，表现为延迟抖动。\n\n代价通常来自边界没有说清：用全局 Map 存每个用户结果；监听器只加不删；把大 Buffer 挂在闭包里。 先承认这条代价，再判断是否值得接进项目；只会背定义不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "连续请求 10 分钟并每 30 秒打印 memoryUsage，确认 heapUsed 不持续上升；用 --inspect 看堆快照。\n\n先原样跑一次并保存命令与输出；再只改一个参数、输入或失败条件，观察差异。没有基线，就无法判断问题来自代码、环境还是网络。",
              "code": "const cache = new Map();\nfunction set(key, value) {\n  if (cache.size >= 1000) cache.delete(cache.keys().next().value);\n  cache.set(key, value);\n}\nprocess.on(\"SIGUSR2\", () => console.log(process.memoryUsage()));",
              "output": "{ rss: 180MB, heapUsed: 92MB } 稳定不增长",
              "tip": "用全局 Map 存每个用户结果；监听器只加不删；把大 Buffer 挂在闭包里。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：结果和预期不一致。检查：用全局 Map 存每个用户结果；监听器只加不删；把大 Buffer 挂在闭包里。\n\n• 症状：本地能跑、换环境失败。检查：运行时版本、环境变量、依赖锁文件和端口是否一致。\n\n• 症状：只成功一次、无法复现。检查：是否缺少超时、重试、清理或失败注入；把验证命令写进脚本。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "给缓存设上限、淘汰和指标，并在 README 记录内存基线。\n\n在课程社区项目里，把本课动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：用全局 Map 存每个用户结果；监听器只加不删；把大 Buffer 挂在闭包里。 反例是只跑成功路径、不制造失败，把“碰巧能跑”误判成“已经掌握”。\n\n验收：连续请求 10 分钟并每 30 秒打印 memoryUsage，确认 heapUsed 不持续上升；用 --inspect 看堆快照。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "Node 堆内存有限；缓存要有上限和淘汰策略，闭包、全局 Map、未清理的监听器都会让对象无法回收。",
            "能独立解释「6.2 内存、缓存与泄漏」的输入、输出和失败条件。",
            "失败时先检查：用全局 Map 存每个用户结果；监听器只加不删；把大 Buffer 挂在闭包里。",
            "交付证据：连续请求 10 分钟并每 30 秒打印 memoryUsage，确认 heapUsed 不持续上升；用 --inspect 看堆快照。"
          ],
          "practice": "完成本课验证：连续请求 10 分钟并每 30 秒打印 memoryUsage，确认 heapUsed 不持续上升；用 --inspect 看堆快照。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "node-ch06-3",
          "title": "6.3 Docker 多阶段构建",
          "minutes": 38,
          "lead": "多阶段构建把编译环境和运行环境分开：builder 装 devDependencies 并编译，runner 只复制 dist、production 依赖和非 root 用户。",
          "source": "Node.js 官方文档、Express/Fastify、Prisma/pg 与生产服务实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "多阶段构建把编译环境和运行环境分开：builder 装 devDependencies 并编译，runner 只复制 dist、production 依赖和非 root 用户。\n\n本课是本章第 3/5 个口径。上一课先把相邻概念分开，下一课再组合；先能说清本课的输入、输出和失败条件，再谈工程化。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "镜像里带源码、测试依赖和 root 用户会放大体积与攻击面；没有 .dockerignore 会把 node_modules 和密钥打进上下文。\n\n代价通常来自边界没有说清：用 latest 标签；以 root 运行；把 .env 复制进镜像。 先承认这条代价，再判断是否值得接进项目；只会背定义不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "构建镜像后用 docker image inspect 看用户和大小；扫描镜像确认没有 devDependencies。\n\n先原样跑一次并保存命令与输出；再只改一个参数、输入或失败条件，观察差异。没有基线，就无法判断问题来自代码、环境还是网络。",
              "code": "FROM node:20-alpine AS build\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci\nCOPY . .\nRUN npm run build\n\nFROM node:20-alpine\nWORKDIR /app\nENV NODE_ENV=production\nCOPY --from=build /app/dist ./dist\nCOPY package*.json ./\nRUN npm ci --omit=dev && npm cache clean --force\nUSER node\nCMD [\"node\",\"dist/server.js\"]",
              "output": "$ docker build -t course-api .\n$ docker run --rm -p 3000:3000 course-api",
              "tip": "用 latest 标签；以 root 运行；把 .env 复制进镜像。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：结果和预期不一致。检查：用 latest 标签；以 root 运行；把 .env 复制进镜像。\n\n• 症状：本地能跑、换环境失败。检查：运行时版本、环境变量、依赖锁文件和端口是否一致。\n\n• 症状：只成功一次、无法复现。检查：是否缺少超时、重试、清理或失败注入；把验证命令写进脚本。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "交付 Dockerfile、.dockerignore 和非 root 运行配置，记录镜像大小。\n\n在课程社区项目里，把本课动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：用 latest 标签；以 root 运行；把 .env 复制进镜像。 反例是只跑成功路径、不制造失败，把“碰巧能跑”误判成“已经掌握”。\n\n验收：构建镜像后用 docker image inspect 看用户和大小；扫描镜像确认没有 devDependencies。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "多阶段构建把编译环境和运行环境分开：builder 装 devDependencies 并编译，runner 只复制 dist、production 依赖和非 root 用户。",
            "能独立解释「6.3 Docker 多阶段构建」的输入、输出和失败条件。",
            "失败时先检查：用 latest 标签；以 root 运行；把 .env 复制进镜像。",
            "交付证据：构建镜像后用 docker image inspect 看用户和大小；扫描镜像确认没有 devDependencies。"
          ],
          "practice": "完成本课验证：构建镜像后用 docker image inspect 看用户和大小；扫描镜像确认没有 devDependencies。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "node-ch06-4",
          "title": "6.4 优雅停机与连接排空",
          "minutes": 45,
          "lead": "收到 SIGTERM 后停止接收新请求，等待在途请求完成，关闭数据库和 WS 连接，再退出；超过超时时间强制结束。",
          "source": "Node.js 官方文档、Express/Fastify、Prisma/pg 与生产服务实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "收到 SIGTERM 后停止接收新请求，等待在途请求完成，关闭数据库和 WS 连接，再退出；超过超时时间强制结束。\n\n本课是本章第 4/5 个口径。上一课先把相邻概念分开，下一课再组合；先能说清本课的输入、输出和失败条件，再谈工程化。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "直接 process.exit 会截断响应、丢任务、留下未提交事务；Kubernetes 滚动发布时尤其明显。\n\n代价通常来自边界没有说清：没有关闭数据库；没有超时兜底；SIGTERM 处理函数里做长任务。 先承认这条代价，再判断是否值得接进项目；只会背定义不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "发一个 2 秒慢请求，同时发 SIGTERM，确认请求完成且新请求被拒绝；记录退出码。\n\n先原样跑一次并保存命令与输出；再只改一个参数、输入或失败条件，观察差异。没有基线，就无法判断问题来自代码、环境还是网络。",
              "code": "const server = app.listen(3000);\nprocess.on(\"SIGTERM\", async () => {\n  server.close();\n  await pool.end();\n  setTimeout(() => process.exit(1), 10000).unref();\n});",
              "output": "SIGTERM → 新请求 503；在途请求完成后进程退出 0",
              "tip": "没有关闭数据库；没有超时兜底；SIGTERM 处理函数里做长任务。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：结果和预期不一致。检查：没有关闭数据库；没有超时兜底；SIGTERM 处理函数里做长任务。\n\n• 症状：本地能跑、换环境失败。检查：运行时版本、环境变量、依赖锁文件和端口是否一致。\n\n• 症状：只成功一次、无法复现。检查：是否缺少超时、重试、清理或失败注入；把验证命令写进脚本。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "交付 SIGTERM 处理、健康检查联动和发布演练记录。\n\n在课程社区项目里，把本课动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：没有关闭数据库；没有超时兜底；SIGTERM 处理函数里做长任务。 反例是只跑成功路径、不制造失败，把“碰巧能跑”误判成“已经掌握”。\n\n验收：发一个 2 秒慢请求，同时发 SIGTERM，确认请求完成且新请求被拒绝；记录退出码。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "收到 SIGTERM 后停止接收新请求，等待在途请求完成，关闭数据库和 WS 连接，再退出；超过超时时间强制结束。",
            "能独立解释「6.4 优雅停机与连接排空」的输入、输出和失败条件。",
            "失败时先检查：没有关闭数据库；没有超时兜底；SIGTERM 处理函数里做长任务。",
            "交付证据：发一个 2 秒慢请求，同时发 SIGTERM，确认请求完成且新请求被拒绝；记录退出码。"
          ],
          "practice": "完成本课验证：发一个 2 秒慢请求，同时发 SIGTERM，确认请求完成且新请求被拒绝；记录退出码。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "node-ch06-5",
          "title": "6.5 生产发布清单与回滚",
          "minutes": 52,
          "lead": "发布前确认版本、迁移、环境变量、健康检查、日志、备份和回滚命令；发布后用真实请求验证，不只看看进程是否启动。",
          "source": "Node.js 官方文档、Express/Fastify、Prisma/pg 与生产服务实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "发布前确认版本、迁移、环境变量、健康检查、日志、备份和回滚命令；发布后用真实请求验证，不只看看进程是否启动。\n\n本课是本章第 5/5 个口径。上一课先把相邻概念分开，下一课再组合；先能说清本课的输入、输出和失败条件，再谈工程化。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "没有迁移回滚和旧镜像保留，出问题时只能现场改代码；没有健康检查会把坏版本继续接流量。\n\n代价通常来自边界没有说清：只发布不验证；数据库迁移不可逆；没有保留上一个镜像。 先承认这条代价，再判断是否值得接进项目；只会背定义不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "按清单发布一次到预发，执行健康检查和一条核心接口；再回滚到旧 tag，确认 2 分钟内恢复。\n\n先原样跑一次并保存命令与输出；再只改一个参数、输入或失败条件，观察差异。没有基线，就无法判断问题来自代码、环境还是网络。",
              "code": "docker build -t registry/course-api:1.4.2 .\ndocker push registry/course-api:1.4.2\nkubectl set image deploy/course-api api=registry/course-api:1.4.2\nkubectl rollout status deploy/course-api",
              "output": "deployment \"course-api\" successfully rolled out\nGET /health → 200",
              "tip": "只发布不验证；数据库迁移不可逆；没有保留上一个镜像。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：结果和预期不一致。检查：只发布不验证；数据库迁移不可逆；没有保留上一个镜像。\n\n• 症状：本地能跑、换环境失败。检查：运行时版本、环境变量、依赖锁文件和端口是否一致。\n\n• 症状：只成功一次、无法复现。检查：是否缺少超时、重试、清理或失败注入；把验证命令写进脚本。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "交付发布清单、回滚脚本和一次演练记录，写清谁在什么条件下回滚。\n\n在课程社区项目里，把本课动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：只发布不验证；数据库迁移不可逆；没有保留上一个镜像。 反例是只跑成功路径、不制造失败，把“碰巧能跑”误判成“已经掌握”。\n\n验收：按清单发布一次到预发，执行健康检查和一条核心接口；再回滚到旧 tag，确认 2 分钟内恢复。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "发布前确认版本、迁移、环境变量、健康检查、日志、备份和回滚命令；发布后用真实请求验证，不只看看进程是否启动。",
            "能独立解释「6.5 生产发布清单与回滚」的输入、输出和失败条件。",
            "失败时先检查：只发布不验证；数据库迁移不可逆；没有保留上一个镜像。",
            "交付证据：按清单发布一次到预发，执行健康检查和一条核心接口；再回滚到旧 tag，确认 2 分钟内恢复。"
          ],
          "practice": "完成本课验证：按清单发布一次到预发，执行健康检查和一条核心接口；再回滚到旧 tag，确认 2 分钟内恢复。 把命令、输出和失败提示写进 README 或测试。"
        }
      ]
    }
  ]
};
