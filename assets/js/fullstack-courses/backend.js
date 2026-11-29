/* 后端工程 · 逐课精确内容（z124）。 */
window.FS_COURSE_CFG = {
  "chapters": [
    {
      "id": "backend-ch01",
      "part": 1,
      "number": 1,
      "title": "服务骨架与分层",
      "summary": "先把项目骨架搭对：入口、配置、领域、数据访问和测试目录各就各位。分层不是为了多写文件，而是为了让改动有边界。",
      "goals": [
        "能解释本章核心：后端分层的核心不是目录好看，而是依赖方向：api 依赖 service，service 依赖 repository/domain，domain 不依赖框架。",
        "能跑通最小验证：启动服务后执行 `curl -i http://127.0.0.1:8080/health`，记录状态码与响应体；再把数据库停掉，确认 health 是否仍然 200。",
        "能定位一类失败：业务逻辑是否写在 controller；把用例下沉到 service。",
        "能交付章节产物：搭出一个能启动的最小服务，包含健康接口、分层目录和一条本地启动命令。"
      ],
      "source": "Spring Boot 3、FastAPI、REST 实践与生产服务经验",
      "lessons": [
        {
          "id": "backend-1-1",
          "title": "1.1 启动类与配置加载",
          "minutes": 40,
          "lead": "启动类负责装配容器、读取配置、注册路由；配置加载顺序通常是默认值 → 环境变量 → 命令行/密钥服务，后加载的覆盖先加载的。",
          "source": "Spring Boot 3、FastAPI、REST 实践与生产服务经验",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "启动类负责装配容器、读取配置、注册路由；配置加载顺序通常是默认值 → 环境变量 → 命令行/密钥服务，后加载的覆盖先加载的。\n\n本课位于本章第 1/5 个口径：上一课是「上一章的验收」，下一课是「api / service / repository / domain」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "后端分层的核心不是目录好看，而是依赖方向：api 依赖 service，service 依赖 repository/domain，domain 不依赖框架。这样业务规则才能脱离 HTTP 和数据库被测试。\n\n这一层的典型代价是：Controller 里直接 new Repository、直接拼 SQL，会让业务无法测试；依赖从构造器注入，边界才清楚。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "启动服务后执行 `curl -i http://127.0.0.1:8080/health`，记录状态码与响应体；再把数据库停掉，确认 health 是否仍然 200。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "@SpringBootApplication\npublic class CourseApplication {\n  public static void main(String[] args) {\n    SpringApplication.run(CourseApplication.class, args);\n  }\n}\n\n@RestController\nclass HealthController {\n  @GetMapping(\"/api/health\")\n  Map<String, String> health() { return Map.of(\"status\", \"ok\"); }\n}",
              "output": "GET /api/health → 200\n{\"status\":\"ok\"}",
              "tip": "Controller 里直接 new Repository、直接拼 SQL，会让业务无法测试；依赖从构造器注入，边界才清楚。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：改一个控制器要动数据库代码。检查：业务逻辑是否写在 controller；把用例下沉到 service。\n\n• 症状：单元测试必须启动数据库。检查：service 是否直接依赖 repository 实现；用接口注入替身。\n\n• 症状：接口返回了不该返回的字段。检查：是否直接序列化 entity；建立 DTO 映射并显式列出字段。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在课程社区 API 从单文件 Controller 长成可交付服务里，本章的场景是：先把项目骨架搭对：入口、配置、领域、数据访问和测试目录各就各位。分层不是为了多写文件，而是为了让改动有边界。\n\n本章要交付的是：搭出一个能启动的最小服务，包含健康接口、分层目录和一条本地启动命令。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：分层不是越多越好；小项目可以合并 repository/domain，但依赖方向不能反转；健康检查不要暴露密钥或内部版本。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：启动服务后执行 `curl -i http://127.0.0.1:8080/health`，记录状态码与响应体；再把数据库停掉，确认 health 是否仍然 200。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "启动类负责装配容器、读取配置、注册路由；配置加载顺序通常是默认值 → 环境变量 → 命令行/密钥服务，后加载的覆盖先加载的。",
            "能独立解释「启动类与配置加载」的输入、输出和失败条件。",
            "失败时先检查：症状：改一个控制器要动数据库代码。",
            "交付证据：启动服务后执行 `curl -i http://127.0.0.1:8080/health`，记录状态码与响应体；再把数据库停掉，确认 health 是否仍然 200。"
          ],
          "practice": "完成本课验证：启动服务后执行 `curl -i http://127.0.0.1:8080/health`，记录状态码与响应体；再把数据库停掉，确认 health 是否仍然 200。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "backend-1-2",
          "title": "1.2 api / service / repository / domain",
          "minutes": 45,
          "lead": "api 层只做协议适配：解析请求、校验参数、调用 service、映射响应；service 层承载用例与事务；repository 层封装持久化；domain 层放实体和不变量。",
          "source": "Spring Boot 3、FastAPI、REST 实践与生产服务经验",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "api 层只做协议适配：解析请求、校验参数、调用 service、映射响应；service 层承载用例与事务；repository 层封装持久化；domain 层放实体和不变量。\n\n本课位于本章第 2/5 个口径：上一课是「启动类与配置加载」，下一课是「依赖注入与构造器」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "后端分层的核心不是目录好看，而是依赖方向：api 依赖 service，service 依赖 repository/domain，domain 不依赖框架。这样业务规则才能脱离 HTTP 和数据库被测试。\n\n这一层的典型代价是：Controller 里直接 new Repository、直接拼 SQL，会让业务无法测试；依赖从构造器注入，边界才清楚。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "在代码里画一张依赖图：api → service → repository → domain，标出是否存在 domain 反向依赖框架的箭头。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "@SpringBootApplication\npublic class CourseApplication {\n  public static void main(String[] args) {\n    SpringApplication.run(CourseApplication.class, args);\n  }\n}\n\n@RestController\nclass HealthController {\n  @GetMapping(\"/api/health\")\n  Map<String, String> health() { return Map.of(\"status\", \"ok\"); }\n}",
              "output": "GET /api/health → 200\n{\"status\":\"ok\"}",
              "tip": "Controller 里直接 new Repository、直接拼 SQL，会让业务无法测试；依赖从构造器注入，边界才清楚。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：改一个控制器要动数据库代码。检查：业务逻辑是否写在 controller；把用例下沉到 service。\n\n• 症状：单元测试必须启动数据库。检查：service 是否直接依赖 repository 实现；用接口注入替身。\n\n• 症状：接口返回了不该返回的字段。检查：是否直接序列化 entity；建立 DTO 映射并显式列出字段。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在课程社区 API 从单文件 Controller 长成可交付服务里，本章的场景是：先把项目骨架搭对：入口、配置、领域、数据访问和测试目录各就各位。分层不是为了多写文件，而是为了让改动有边界。\n\n本章要交付的是：搭出一个能启动的最小服务，包含健康接口、分层目录和一条本地启动命令。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：分层不是越多越好；小项目可以合并 repository/domain，但依赖方向不能反转；健康检查不要暴露密钥或内部版本。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：在代码里画一张依赖图：api → service → repository → domain，标出是否存在 domain 反向依赖框架的箭头。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "api 层只做协议适配：解析请求、校验参数、调用 service、映射响应；service 层承载用例与事务；repository 层封装持久化；domain 层放实体和不变量。",
            "能独立解释「api / service / repository / domain」的输入、输出和失败条件。",
            "失败时先检查：症状：改一个控制器要动数据库代码。",
            "交付证据：在代码里画一张依赖图：api → service → repository → domain，标出是否存在 domain 反向依赖框架的箭头。"
          ],
          "practice": "完成本课验证：在代码里画一张依赖图：api → service → repository → domain，标出是否存在 domain 反向依赖框架的箭头。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "backend-1-3",
          "title": "1.3 依赖注入与构造器",
          "minutes": 50,
          "lead": "依赖注入用构造器传依赖，而不是在方法里 new 数据库连接；构造器注入让依赖显式、可替换、可测试。",
          "source": "Spring Boot 3、FastAPI、REST 实践与生产服务经验",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "依赖注入用构造器传依赖，而不是在方法里 new 数据库连接；构造器注入让依赖显式、可替换、可测试。\n\n本课位于本章第 3/5 个口径：上一课是「api / service / repository / domain」，下一课是「DTO 与实体分离」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "后端分层的核心不是目录好看，而是依赖方向：api 依赖 service，service 依赖 repository/domain，domain 不依赖框架。这样业务规则才能脱离 HTTP 和数据库被测试。\n\n这一层的典型代价是：Controller 里直接 new Repository、直接拼 SQL，会让业务无法测试；依赖从构造器注入，边界才清楚。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "把某个 service 的构造器参数打印出来，确认依赖是注入的而不是方法内 new 的。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "@SpringBootApplication\npublic class CourseApplication {\n  public static void main(String[] args) {\n    SpringApplication.run(CourseApplication.class, args);\n  }\n}\n\n@RestController\nclass HealthController {\n  @GetMapping(\"/api/health\")\n  Map<String, String> health() { return Map.of(\"status\", \"ok\"); }\n}",
              "output": "GET /api/health → 200\n{\"status\":\"ok\"}",
              "tip": "Controller 里直接 new Repository、直接拼 SQL，会让业务无法测试；依赖从构造器注入，边界才清楚。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：改一个控制器要动数据库代码。检查：业务逻辑是否写在 controller；把用例下沉到 service。\n\n• 症状：单元测试必须启动数据库。检查：service 是否直接依赖 repository 实现；用接口注入替身。\n\n• 症状：接口返回了不该返回的字段。检查：是否直接序列化 entity；建立 DTO 映射并显式列出字段。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在课程社区 API 从单文件 Controller 长成可交付服务里，本章的场景是：先把项目骨架搭对：入口、配置、领域、数据访问和测试目录各就各位。分层不是为了多写文件，而是为了让改动有边界。\n\n本章要交付的是：搭出一个能启动的最小服务，包含健康接口、分层目录和一条本地启动命令。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：分层不是越多越好；小项目可以合并 repository/domain，但依赖方向不能反转；健康检查不要暴露密钥或内部版本。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：把某个 service 的构造器参数打印出来，确认依赖是注入的而不是方法内 new 的。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "依赖注入用构造器传依赖，而不是在方法里 new 数据库连接；构造器注入让依赖显式、可替换、可测试。",
            "能独立解释「依赖注入与构造器」的输入、输出和失败条件。",
            "失败时先检查：症状：改一个控制器要动数据库代码。",
            "交付证据：把某个 service 的构造器参数打印出来，确认依赖是注入的而不是方法内 new 的。"
          ],
          "practice": "完成本课验证：把某个 service 的构造器参数打印出来，确认依赖是注入的而不是方法内 new 的。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "backend-1-4",
          "title": "1.4 DTO 与实体分离",
          "minutes": 40,
          "lead": "DTO 是边界契约，实体是持久化模型；直接把实体序列化给前端会泄露内部字段、懒加载关系和数据库结构。",
          "source": "Spring Boot 3、FastAPI、REST 实践与生产服务经验",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "DTO 是边界契约，实体是持久化模型；直接把实体序列化给前端会泄露内部字段、懒加载关系和数据库结构。\n\n本课位于本章第 4/5 个口径：上一课是「依赖注入与构造器」，下一课是「本地启动与最小健康接口」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "后端分层的核心不是目录好看，而是依赖方向：api 依赖 service，service 依赖 repository/domain，domain 不依赖框架。这样业务规则才能脱离 HTTP 和数据库被测试。\n\n这一层的典型代价是：Controller 里直接 new Repository、直接拼 SQL，会让业务无法测试；依赖从构造器注入，边界才清楚。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "给同一个课程资源分别返回 entity 与 DTO，比较 JSON 字段，找出多暴露的内部字段。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "@SpringBootApplication\npublic class CourseApplication {\n  public static void main(String[] args) {\n    SpringApplication.run(CourseApplication.class, args);\n  }\n}\n\n@RestController\nclass HealthController {\n  @GetMapping(\"/api/health\")\n  Map<String, String> health() { return Map.of(\"status\", \"ok\"); }\n}",
              "output": "GET /api/health → 200\n{\"status\":\"ok\"}",
              "tip": "Controller 里直接 new Repository、直接拼 SQL，会让业务无法测试；依赖从构造器注入，边界才清楚。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：改一个控制器要动数据库代码。检查：业务逻辑是否写在 controller；把用例下沉到 service。\n\n• 症状：单元测试必须启动数据库。检查：service 是否直接依赖 repository 实现；用接口注入替身。\n\n• 症状：接口返回了不该返回的字段。检查：是否直接序列化 entity；建立 DTO 映射并显式列出字段。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在课程社区 API 从单文件 Controller 长成可交付服务里，本章的场景是：先把项目骨架搭对：入口、配置、领域、数据访问和测试目录各就各位。分层不是为了多写文件，而是为了让改动有边界。\n\n本章要交付的是：搭出一个能启动的最小服务，包含健康接口、分层目录和一条本地启动命令。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：分层不是越多越好；小项目可以合并 repository/domain，但依赖方向不能反转；健康检查不要暴露密钥或内部版本。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：给同一个课程资源分别返回 entity 与 DTO，比较 JSON 字段，找出多暴露的内部字段。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "DTO 是边界契约，实体是持久化模型；直接把实体序列化给前端会泄露内部字段、懒加载关系和数据库结构。",
            "能独立解释「DTO 与实体分离」的输入、输出和失败条件。",
            "失败时先检查：症状：改一个控制器要动数据库代码。",
            "交付证据：给同一个课程资源分别返回 entity 与 DTO，比较 JSON 字段，找出多暴露的内部字段。"
          ],
          "practice": "完成本课验证：给同一个课程资源分别返回 entity 与 DTO，比较 JSON 字段，找出多暴露的内部字段。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "backend-1-5",
          "title": "1.5 本地启动与最小健康接口",
          "minutes": 45,
          "lead": "最小健康接口只证明进程活着，不证明依赖可用；健康检查与就绪检查要分开，后者才检查数据库/缓存/下游。",
          "source": "Spring Boot 3、FastAPI、REST 实践与生产服务经验",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "最小健康接口只证明进程活着，不证明依赖可用；健康检查与就绪检查要分开，后者才检查数据库/缓存/下游。\n\n本课位于本章第 5/5 个口径：上一课是「DTO 与实体分离」，下一课是「下一章的综合任务」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "后端分层的核心不是目录好看，而是依赖方向：api 依赖 service，service 依赖 repository/domain，domain 不依赖框架。这样业务规则才能脱离 HTTP 和数据库被测试。\n\n这一层的典型代价是：Controller 里直接 new Repository、直接拼 SQL，会让业务无法测试；依赖从构造器注入，边界才清楚。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "写一个只启动 web 层、不连数据库的测试，确认健康接口能跑；再写一个就绪检查测试。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "@SpringBootApplication\npublic class CourseApplication {\n  public static void main(String[] args) {\n    SpringApplication.run(CourseApplication.class, args);\n  }\n}\n\n@RestController\nclass HealthController {\n  @GetMapping(\"/api/health\")\n  Map<String, String> health() { return Map.of(\"status\", \"ok\"); }\n}",
              "output": "GET /api/health → 200\n{\"status\":\"ok\"}",
              "tip": "Controller 里直接 new Repository、直接拼 SQL，会让业务无法测试；依赖从构造器注入，边界才清楚。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：改一个控制器要动数据库代码。检查：业务逻辑是否写在 controller；把用例下沉到 service。\n\n• 症状：单元测试必须启动数据库。检查：service 是否直接依赖 repository 实现；用接口注入替身。\n\n• 症状：接口返回了不该返回的字段。检查：是否直接序列化 entity；建立 DTO 映射并显式列出字段。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在课程社区 API 从单文件 Controller 长成可交付服务里，本章的场景是：先把项目骨架搭对：入口、配置、领域、数据访问和测试目录各就各位。分层不是为了多写文件，而是为了让改动有边界。\n\n本章要交付的是：搭出一个能启动的最小服务，包含健康接口、分层目录和一条本地启动命令。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：分层不是越多越好；小项目可以合并 repository/domain，但依赖方向不能反转；健康检查不要暴露密钥或内部版本。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：写一个只启动 web 层、不连数据库的测试，确认健康接口能跑；再写一个就绪检查测试。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "最小健康接口只证明进程活着，不证明依赖可用；健康检查与就绪检查要分开，后者才检查数据库/缓存/下游。",
            "能独立解释「本地启动与最小健康接口」的输入、输出和失败条件。",
            "失败时先检查：症状：改一个控制器要动数据库代码。",
            "交付证据：写一个只启动 web 层、不连数据库的测试，确认健康接口能跑；再写一个就绪检查测试。"
          ],
          "practice": "完成本课验证：写一个只启动 web 层、不连数据库的测试，确认健康接口能跑；再写一个就绪检查测试。 把命令、输出和失败提示写进 README 或测试。"
        }
      ],
      "precision": {
        "thesis": "后端分层的核心不是目录好看，而是依赖方向：api 依赖 service，service 依赖 repository/domain，domain 不依赖框架。这样业务规则才能脱离 HTTP 和数据库被测试。",
        "goals": [
          "能解释本章核心：后端分层的核心不是目录好看，而是依赖方向：api 依赖 service，service 依赖 repository/domain，domain 不依赖框架。",
          "能跑通最小验证：启动服务后执行 `curl -i http://127.0.0.1:8080/health`，记录状态码与响应体；再把数据库停掉，确认 health 是否仍然 200。",
          "能定位一类失败：业务逻辑是否写在 controller；把用例下沉到 service。",
          "能交付章节产物：搭出一个能启动的最小服务，包含健康接口、分层目录和一条本地启动命令。"
        ],
        "rules": [
          "启动类负责装配容器、读取配置、注册路由；配置加载顺序通常是默认值 → 环境变量 → 命令行/密钥服务，后加载的覆盖先加载的。",
          "api 层只做协议适配：解析请求、校验参数、调用 service、映射响应；service 层承载用例与事务；repository 层封装持久化；domain 层放实体和不变量。",
          "依赖注入用构造器传依赖，而不是在方法里 new 数据库连接；构造器注入让依赖显式、可替换、可测试。",
          "DTO 是边界契约，实体是持久化模型；直接把实体序列化给前端会泄露内部字段、懒加载关系和数据库结构。"
        ],
        "errors": [
          "症状：改一个控制器要动数据库代码。检查：业务逻辑是否写在 controller；把用例下沉到 service。",
          "症状：单元测试必须启动数据库。检查：service 是否直接依赖 repository 实现；用接口注入替身。",
          "症状：接口返回了不该返回的字段。检查：是否直接序列化 entity；建立 DTO 映射并显式列出字段。"
        ],
        "boundary": "分层不是越多越好；小项目可以合并 repository/domain，但依赖方向不能反转；健康检查不要暴露密钥或内部版本。",
        "code": "",
        "output": "",
        "lang": ""
      }
    },
    {
      "id": "backend-ch02",
      "part": 1,
      "number": 2,
      "title": "路由、控制器与请求上下文",
      "summary": "控制器只负责协议层：解析路径、查询参数、请求头和 body，再把结果交给 Service。它不应该知道数据库表名。",
      "goals": [
        "能解释本章核心：路由层只负责“把 HTTP 输入翻译成用例参数，再把用例结果翻译成 HTTP 响应”。",
        "能跑通最小验证：为 `/courses/{id}` 和 `/courses?page=2&size=20` 各发一次请求，记录路径变量与查询参数的解析结果。",
        "能定位一类失败：查询参数是否被 DTO 丢弃，框架是否把 `page` 当成路径变量。",
        "能交付章节产物：为课程列表、详情、创建写三个控制器方法，并让每个方法只调用一次 Service。"
      ],
      "source": "Spring Boot 3、FastAPI、REST 实践与生产服务经验",
      "lessons": [
        {
          "id": "backend-2-1",
          "title": "2.1 路径变量与查询参数",
          "minutes": 40,
          "lead": "路径变量标识资源，查询参数做筛选/分页/排序；不要把敏感信息放路径，也不要把分页参数塞进 path。",
          "source": "Spring Boot 3、FastAPI、REST 实践与生产服务经验",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "路径变量标识资源，查询参数做筛选/分页/排序；不要把敏感信息放路径，也不要把分页参数塞进 path。\n\n本课位于本章第 1/5 个口径：上一课是「上一章的验收」，下一课是「请求体与 DTO」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "路由层只负责“把 HTTP 输入翻译成用例参数，再把用例结果翻译成 HTTP 响应”。路径、查询、正文、头部和请求 ID 的边界必须显式，不能靠框架默认。\n\n这一层的典型代价是：把业务规则写进 Controller，换一个入口（CLI、消息队列）就要复制一遍；协议层只做转换和校验。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "为 `/courses/{id}` 和 `/courses?page=2&size=20` 各发一次请求，记录路径变量与查询参数的解析结果。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "@RestController\n@RequestMapping(\"/api/courses\")\nclass CourseController {\n  private final CourseService service;\n  CourseController(CourseService service) { this.service = service; }\n\n  @GetMapping(\"/{id}\")\n  CourseView get(@PathVariable long id) { return service.get(id); }\n}",
              "output": "GET /api/courses/42 → 200\n{\"id\":42,\"title\":\"后端工程\",\"published\":true}",
              "tip": "把业务规则写进 Controller，换一个入口（CLI、消息队列）就要复制一遍；协议层只做转换和校验。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：分页参数改了但接口没变。检查：查询参数是否被 DTO 丢弃，框架是否把 `page` 当成路径变量。\n\n• 症状：前端收到 500 而不是 400。检查：请求体解析/校验异常是否被全局异常处理器误分类。\n\n• 症状：重复提交产生两条记录。检查：是否只依赖前端禁用按钮，服务端是否校验 Idempotency-Key。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在课程社区 API 从单文件 Controller 长成可交付服务里，本章的场景是：控制器只负责协议层：解析路径、查询参数、请求头和 body，再把结果交给 Service。它不应该知道数据库表名。\n\n本章要交付的是：为课程列表、详情、创建写三个控制器方法，并让每个方法只调用一次 Service。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：不同框架对路径尾部斜杠、大小写、重复查询参数的处理不同；响应封装不要吞掉 204 的空正文语义。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：为 `/courses/{id}` 和 `/courses?page=2&size=20` 各发一次请求，记录路径变量与查询参数的解析结果。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "路径变量标识资源，查询参数做筛选/分页/排序；不要把敏感信息放路径，也不要把分页参数塞进 path。",
            "能独立解释「路径变量与查询参数」的输入、输出和失败条件。",
            "失败时先检查：症状：分页参数改了但接口没变。",
            "交付证据：为 `/courses/{id}` 和 `/courses?page=2&size=20` 各发一次请求，记录路径变量与查询参数的解析结果。"
          ],
          "practice": "完成本课验证：为 `/courses/{id}` 和 `/courses?page=2&size=20` 各发一次请求，记录路径变量与查询参数的解析结果。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "backend-2-2",
          "title": "2.2 请求体与 DTO",
          "minutes": 45,
          "lead": "请求体必须是 DTO，并限制大小和 Content-Type；不要直接把 JSON 反序列化成实体，否则批量赋值漏洞会绕过业务校验。",
          "source": "Spring Boot 3、FastAPI、REST 实践与生产服务经验",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "请求体必须是 DTO，并限制大小和 Content-Type；不要直接把 JSON 反序列化成实体，否则批量赋值漏洞会绕过业务校验。\n\n本课位于本章第 2/5 个口径：上一课是「路径变量与查询参数」，下一课是「请求头与用户上下文」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "路由层只负责“把 HTTP 输入翻译成用例参数，再把用例结果翻译成 HTTP 响应”。路径、查询、正文、头部和请求 ID 的边界必须显式，不能靠框架默认。\n\n这一层的典型代价是：把业务规则写进 Controller，换一个入口（CLI、消息队列）就要复制一遍；协议层只做转换和校验。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "发送一个 Content-Type 为 text/plain 的 JSON 正文，确认服务端返回 415 而不是静默解析。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "@RestController\n@RequestMapping(\"/api/courses\")\nclass CourseController {\n  private final CourseService service;\n  CourseController(CourseService service) { this.service = service; }\n\n  @GetMapping(\"/{id}\")\n  CourseView get(@PathVariable long id) { return service.get(id); }\n}",
              "output": "GET /api/courses/42 → 200\n{\"id\":42,\"title\":\"后端工程\",\"published\":true}",
              "tip": "把业务规则写进 Controller，换一个入口（CLI、消息队列）就要复制一遍；协议层只做转换和校验。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：分页参数改了但接口没变。检查：查询参数是否被 DTO 丢弃，框架是否把 `page` 当成路径变量。\n\n• 症状：前端收到 500 而不是 400。检查：请求体解析/校验异常是否被全局异常处理器误分类。\n\n• 症状：重复提交产生两条记录。检查：是否只依赖前端禁用按钮，服务端是否校验 Idempotency-Key。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在课程社区 API 从单文件 Controller 长成可交付服务里，本章的场景是：控制器只负责协议层：解析路径、查询参数、请求头和 body，再把结果交给 Service。它不应该知道数据库表名。\n\n本章要交付的是：为课程列表、详情、创建写三个控制器方法，并让每个方法只调用一次 Service。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：不同框架对路径尾部斜杠、大小写、重复查询参数的处理不同；响应封装不要吞掉 204 的空正文语义。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：发送一个 Content-Type 为 text/plain 的 JSON 正文，确认服务端返回 415 而不是静默解析。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "请求体必须是 DTO，并限制大小和 Content-Type；不要直接把 JSON 反序列化成实体，否则批量赋值漏洞会绕过业务校验。",
            "能独立解释「请求体与 DTO」的输入、输出和失败条件。",
            "失败时先检查：症状：分页参数改了但接口没变。",
            "交付证据：发送一个 Content-Type 为 text/plain 的 JSON 正文，确认服务端返回 415 而不是静默解析。"
          ],
          "practice": "完成本课验证：发送一个 Content-Type 为 text/plain 的 JSON 正文，确认服务端返回 415 而不是静默解析。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "backend-2-3",
          "title": "2.3 请求头与用户上下文",
          "minutes": 50,
          "lead": "请求头承载认证、追踪 ID、内容协商；用户上下文应由认证中间件注入，而不是每个 controller 自己解析 token。",
          "source": "Spring Boot 3、FastAPI、REST 实践与生产服务经验",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "请求头承载认证、追踪 ID、内容协商；用户上下文应由认证中间件注入，而不是每个 controller 自己解析 token。\n\n本课位于本章第 3/5 个口径：上一课是「请求体与 DTO」，下一课是「响应封装与序列化」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "路由层只负责“把 HTTP 输入翻译成用例参数，再把用例结果翻译成 HTTP 响应”。路径、查询、正文、头部和请求 ID 的边界必须显式，不能靠框架默认。\n\n这一层的典型代价是：把业务规则写进 Controller，换一个入口（CLI、消息队列）就要复制一遍；协议层只做转换和校验。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "构造一个带 Bearer token 的请求，在 controller 里打印当前用户；确认用户来自中间件而不是请求体。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "@RestController\n@RequestMapping(\"/api/courses\")\nclass CourseController {\n  private final CourseService service;\n  CourseController(CourseService service) { this.service = service; }\n\n  @GetMapping(\"/{id}\")\n  CourseView get(@PathVariable long id) { return service.get(id); }\n}",
              "output": "GET /api/courses/42 → 200\n{\"id\":42,\"title\":\"后端工程\",\"published\":true}",
              "tip": "把业务规则写进 Controller，换一个入口（CLI、消息队列）就要复制一遍；协议层只做转换和校验。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：分页参数改了但接口没变。检查：查询参数是否被 DTO 丢弃，框架是否把 `page` 当成路径变量。\n\n• 症状：前端收到 500 而不是 400。检查：请求体解析/校验异常是否被全局异常处理器误分类。\n\n• 症状：重复提交产生两条记录。检查：是否只依赖前端禁用按钮，服务端是否校验 Idempotency-Key。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在课程社区 API 从单文件 Controller 长成可交付服务里，本章的场景是：控制器只负责协议层：解析路径、查询参数、请求头和 body，再把结果交给 Service。它不应该知道数据库表名。\n\n本章要交付的是：为课程列表、详情、创建写三个控制器方法，并让每个方法只调用一次 Service。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：不同框架对路径尾部斜杠、大小写、重复查询参数的处理不同；响应封装不要吞掉 204 的空正文语义。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：构造一个带 Bearer token 的请求，在 controller 里打印当前用户；确认用户来自中间件而不是请求体。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "请求头承载认证、追踪 ID、内容协商；用户上下文应由认证中间件注入，而不是每个 controller 自己解析 token。",
            "能独立解释「请求头与用户上下文」的输入、输出和失败条件。",
            "失败时先检查：症状：分页参数改了但接口没变。",
            "交付证据：构造一个带 Bearer token 的请求，在 controller 里打印当前用户；确认用户来自中间件而不是请求体。"
          ],
          "practice": "完成本课验证：构造一个带 Bearer token 的请求，在 controller 里打印当前用户；确认用户来自中间件而不是请求体。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "backend-2-4",
          "title": "2.4 响应封装与序列化",
          "minutes": 40,
          "lead": "响应封装要稳定：成功结构、错误结构、分页结构各有一套 schema；不要随开发人员心情改变字段名。",
          "source": "Spring Boot 3、FastAPI、REST 实践与生产服务经验",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "响应封装要稳定：成功结构、错误结构、分页结构各有一套 schema；不要随开发人员心情改变字段名。\n\n本课位于本章第 4/5 个口径：上一课是「请求头与用户上下文」，下一课是「幂等键与请求 ID」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "路由层只负责“把 HTTP 输入翻译成用例参数，再把用例结果翻译成 HTTP 响应”。路径、查询、正文、头部和请求 ID 的边界必须显式，不能靠框架默认。\n\n这一层的典型代价是：把业务规则写进 Controller，换一个入口（CLI、消息队列）就要复制一遍；协议层只做转换和校验。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "分别请求成功、校验失败、资源不存在三种情况，抄下三份响应结构，检查是否有统一字段。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "@RestController\n@RequestMapping(\"/api/courses\")\nclass CourseController {\n  private final CourseService service;\n  CourseController(CourseService service) { this.service = service; }\n\n  @GetMapping(\"/{id}\")\n  CourseView get(@PathVariable long id) { return service.get(id); }\n}",
              "output": "GET /api/courses/42 → 200\n{\"id\":42,\"title\":\"后端工程\",\"published\":true}",
              "tip": "把业务规则写进 Controller，换一个入口（CLI、消息队列）就要复制一遍；协议层只做转换和校验。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：分页参数改了但接口没变。检查：查询参数是否被 DTO 丢弃，框架是否把 `page` 当成路径变量。\n\n• 症状：前端收到 500 而不是 400。检查：请求体解析/校验异常是否被全局异常处理器误分类。\n\n• 症状：重复提交产生两条记录。检查：是否只依赖前端禁用按钮，服务端是否校验 Idempotency-Key。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在课程社区 API 从单文件 Controller 长成可交付服务里，本章的场景是：控制器只负责协议层：解析路径、查询参数、请求头和 body，再把结果交给 Service。它不应该知道数据库表名。\n\n本章要交付的是：为课程列表、详情、创建写三个控制器方法，并让每个方法只调用一次 Service。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：不同框架对路径尾部斜杠、大小写、重复查询参数的处理不同；响应封装不要吞掉 204 的空正文语义。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：分别请求成功、校验失败、资源不存在三种情况，抄下三份响应结构，检查是否有统一字段。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "响应封装要稳定：成功结构、错误结构、分页结构各有一套 schema；不要随开发人员心情改变字段名。",
            "能独立解释「响应封装与序列化」的输入、输出和失败条件。",
            "失败时先检查：症状：分页参数改了但接口没变。",
            "交付证据：分别请求成功、校验失败、资源不存在三种情况，抄下三份响应结构，检查是否有统一字段。"
          ],
          "practice": "完成本课验证：分别请求成功、校验失败、资源不存在三种情况，抄下三份响应结构，检查是否有统一字段。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "backend-2-5",
          "title": "2.5 幂等键与请求 ID",
          "minutes": 45,
          "lead": "Idempotency-Key 让重复提交可识别；请求 ID 用于日志追踪，两者不是一回事，不能互相替代。",
          "source": "Spring Boot 3、FastAPI、REST 实践与生产服务经验",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "Idempotency-Key 让重复提交可识别；请求 ID 用于日志追踪，两者不是一回事，不能互相替代。\n\n本课位于本章第 5/5 个口径：上一课是「响应封装与序列化」，下一课是「下一章的综合任务」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "路由层只负责“把 HTTP 输入翻译成用例参数，再把用例结果翻译成 HTTP 响应”。路径、查询、正文、头部和请求 ID 的边界必须显式，不能靠框架默认。\n\n这一层的典型代价是：把业务规则写进 Controller，换一个入口（CLI、消息队列）就要复制一遍；协议层只做转换和校验。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "用同一个 Idempotency-Key 发两次 POST，确认第二次不重复创建；再换 key 发一次，确认会创建。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "@RestController\n@RequestMapping(\"/api/courses\")\nclass CourseController {\n  private final CourseService service;\n  CourseController(CourseService service) { this.service = service; }\n\n  @GetMapping(\"/{id}\")\n  CourseView get(@PathVariable long id) { return service.get(id); }\n}",
              "output": "GET /api/courses/42 → 200\n{\"id\":42,\"title\":\"后端工程\",\"published\":true}",
              "tip": "把业务规则写进 Controller，换一个入口（CLI、消息队列）就要复制一遍；协议层只做转换和校验。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：分页参数改了但接口没变。检查：查询参数是否被 DTO 丢弃，框架是否把 `page` 当成路径变量。\n\n• 症状：前端收到 500 而不是 400。检查：请求体解析/校验异常是否被全局异常处理器误分类。\n\n• 症状：重复提交产生两条记录。检查：是否只依赖前端禁用按钮，服务端是否校验 Idempotency-Key。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在课程社区 API 从单文件 Controller 长成可交付服务里，本章的场景是：控制器只负责协议层：解析路径、查询参数、请求头和 body，再把结果交给 Service。它不应该知道数据库表名。\n\n本章要交付的是：为课程列表、详情、创建写三个控制器方法，并让每个方法只调用一次 Service。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：不同框架对路径尾部斜杠、大小写、重复查询参数的处理不同；响应封装不要吞掉 204 的空正文语义。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：用同一个 Idempotency-Key 发两次 POST，确认第二次不重复创建；再换 key 发一次，确认会创建。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "Idempotency-Key 让重复提交可识别；请求 ID 用于日志追踪，两者不是一回事，不能互相替代。",
            "能独立解释「幂等键与请求 ID」的输入、输出和失败条件。",
            "失败时先检查：症状：分页参数改了但接口没变。",
            "交付证据：用同一个 Idempotency-Key 发两次 POST，确认第二次不重复创建；再换 key 发一次，确认会创建。"
          ],
          "practice": "完成本课验证：用同一个 Idempotency-Key 发两次 POST，确认第二次不重复创建；再换 key 发一次，确认会创建。 把命令、输出和失败提示写进 README 或测试。"
        }
      ],
      "precision": {
        "thesis": "路由层只负责“把 HTTP 输入翻译成用例参数，再把用例结果翻译成 HTTP 响应”。路径、查询、正文、头部和请求 ID 的边界必须显式，不能靠框架默认。",
        "goals": [
          "能解释本章核心：路由层只负责“把 HTTP 输入翻译成用例参数，再把用例结果翻译成 HTTP 响应”。",
          "能跑通最小验证：为 `/courses/{id}` 和 `/courses?page=2&size=20` 各发一次请求，记录路径变量与查询参数的解析结果。",
          "能定位一类失败：查询参数是否被 DTO 丢弃，框架是否把 `page` 当成路径变量。",
          "能交付章节产物：为课程列表、详情、创建写三个控制器方法，并让每个方法只调用一次 Service。"
        ],
        "rules": [
          "路径变量标识资源，查询参数做筛选/分页/排序；不要把敏感信息放路径，也不要把分页参数塞进 path。",
          "请求体必须是 DTO，并限制大小和 Content-Type；不要直接把 JSON 反序列化成实体，否则批量赋值漏洞会绕过业务校验。",
          "请求头承载认证、追踪 ID、内容协商；用户上下文应由认证中间件注入，而不是每个 controller 自己解析 token。",
          "响应封装要稳定：成功结构、错误结构、分页结构各有一套 schema；不要随开发人员心情改变字段名。"
        ],
        "errors": [
          "症状：分页参数改了但接口没变。检查：查询参数是否被 DTO 丢弃，框架是否把 `page` 当成路径变量。",
          "症状：前端收到 500 而不是 400。检查：请求体解析/校验异常是否被全局异常处理器误分类。",
          "症状：重复提交产生两条记录。检查：是否只依赖前端禁用按钮，服务端是否校验 Idempotency-Key。"
        ],
        "boundary": "不同框架对路径尾部斜杠、大小写、重复查询参数的处理不同；响应封装不要吞掉 204 的空正文语义。",
        "code": "",
        "output": "",
        "lang": ""
      }
    },
    {
      "id": "backend-ch03",
      "part": 2,
      "number": 3,
      "title": "参数校验与统一错误契约",
      "summary": "前端最怕后端“有时返回字符串、有时返回对象、有时直接 500”。把校验和错误格式统一，接口才可消费。",
      "goals": [
        "能解释本章核心：校验的目标不是“字段非空”，而是把无效输入挡在业务层之前，并给出可定位的错误契约。",
        "能跑通最小验证：给创建课程接口加三个校验：title 非空且长度 ≤ 80，price ≥ 0，startAt 早于 endAt；分别触发并记录错误码。",
        "能定位一类失败：错误 details 是否带字段路径和具体规则。",
        "能交付章节产物：写出统一的错误响应结构，覆盖参数校验、资源不存在、冲突和系统异常四类。"
      ],
      "source": "Spring Boot 3、FastAPI、REST 实践与生产服务经验",
      "lessons": [
        {
          "id": "backend-3-1",
          "title": "3.1 Bean Validation / Pydantic",
          "minutes": 40,
          "lead": "Bean Validation / Pydantic 负责声明式字段校验；跨字段规则（开始时间早于结束时间）需要自定义校验器或 service 层不变量。",
          "source": "Spring Boot 3、FastAPI、REST 实践与生产服务经验",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "Bean Validation / Pydantic 负责声明式字段校验；跨字段规则（开始时间早于结束时间）需要自定义校验器或 service 层不变量。\n\n本课位于本章第 1/5 个口径：上一课是「上一章的验收」，下一课是「路径与查询参数校验」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "校验的目标不是“字段非空”，而是把无效输入挡在业务层之前，并给出可定位的错误契约。400/404/409/422 的选择，取决于错误是格式、资源、冲突还是语义。\n\n这一层的典型代价是：所有异常都返回 500 会让前端无法区分“用户输入错”和“服务坏了”；先分类，再统一格式。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "给创建课程接口加三个校验：title 非空且长度 ≤ 80，price ≥ 0，startAt 早于 endAt；分别触发并记录错误码。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "public record CreateCourseRequest(\n  @NotBlank @Size(min = 2, max = 120) String title,\n  @Min(0) int priceCents\n) {}\n\n@RestControllerAdvice\nclass ApiErrors {\n  @ExceptionHandler(MethodArgumentNotValidException.class)\n  ResponseEntity<ApiError> badRequest(MethodArgumentNotValidException e) {\n    return ResponseEntity.unprocessableEntity().body(ApiError.of(\"VALIDATION_ERROR\", e.getMessage()));\n  }\n}",
              "output": "POST /api/courses {} → 422\n{\"code\":\"VALIDATION_ERROR\",\"message\":\"title must not be blank\",\"details\":[...]}",
              "tip": "所有异常都返回 500 会让前端无法区分“用户输入错”和“服务坏了”；先分类，再统一格式。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：前端只看到“参数错误”。检查：错误 details 是否带字段路径和具体规则。\n\n• 症状：唯一约束冲突变成 500。检查：是否捕获数据库唯一异常并映射 409。\n\n• 症状：非法 page/size 拖垮数据库。检查：是否在进入 repository 前做范围与上限校验。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在课程社区 API 从单文件 Controller 长成可交付服务里，本章的场景是：前端最怕后端“有时返回字符串、有时返回对象、有时直接 500”。把校验和错误格式统一，接口才可消费。\n\n本章要交付的是：写出统一的错误响应结构，覆盖参数校验、资源不存在、冲突和系统异常四类。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：不同框架的校验注解/模型默认值不同；校验错误码要稳定，文案可以改；不要用 422 替代所有 400。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：给创建课程接口加三个校验：title 非空且长度 ≤ 80，price ≥ 0，startAt 早于 endAt；分别触发并记录错误码。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "Bean Validation / Pydantic 负责声明式字段校验；跨字段规则（开始时间早于结束时间）需要自定义校验器或 service 层不变量。",
            "能独立解释「Bean Validation / Pydantic」的输入、输出和失败条件。",
            "失败时先检查：症状：前端只看到“参数错误”。",
            "交付证据：给创建课程接口加三个校验：title 非空且长度 ≤ 80，price ≥ 0，startAt 早于 endAt；分别触发并记录错误码。"
          ],
          "practice": "完成本课验证：给创建课程接口加三个校验：title 非空且长度 ≤ 80，price ≥ 0，startAt 早于 endAt；分别触发并记录错误码。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "backend-3-2",
          "title": "3.2 路径与查询参数校验",
          "minutes": 45,
          "lead": "路径参数和查询参数同样要校验：id 必须是正整数，page 不能为负，size 要有上限，否则会被拿来打资源耗尽。",
          "source": "Spring Boot 3、FastAPI、REST 实践与生产服务经验",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "路径参数和查询参数同样要校验：id 必须是正整数，page 不能为负，size 要有上限，否则会被拿来打资源耗尽。\n\n本课位于本章第 2/5 个口径：上一课是「Bean Validation / Pydantic」，下一课是「业务异常与系统异常」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "校验的目标不是“字段非空”，而是把无效输入挡在业务层之前，并给出可定位的错误契约。400/404/409/422 的选择，取决于错误是格式、资源、冲突还是语义。\n\n这一层的典型代价是：所有异常都返回 500 会让前端无法区分“用户输入错”和“服务坏了”；先分类，再统一格式。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "请求 `?page=-1&size=10000`，确认服务端拒绝而不是把负 offset 传给数据库。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "public record CreateCourseRequest(\n  @NotBlank @Size(min = 2, max = 120) String title,\n  @Min(0) int priceCents\n) {}\n\n@RestControllerAdvice\nclass ApiErrors {\n  @ExceptionHandler(MethodArgumentNotValidException.class)\n  ResponseEntity<ApiError> badRequest(MethodArgumentNotValidException e) {\n    return ResponseEntity.unprocessableEntity().body(ApiError.of(\"VALIDATION_ERROR\", e.getMessage()));\n  }\n}",
              "output": "POST /api/courses {} → 422\n{\"code\":\"VALIDATION_ERROR\",\"message\":\"title must not be blank\",\"details\":[...]}",
              "tip": "所有异常都返回 500 会让前端无法区分“用户输入错”和“服务坏了”；先分类，再统一格式。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：前端只看到“参数错误”。检查：错误 details 是否带字段路径和具体规则。\n\n• 症状：唯一约束冲突变成 500。检查：是否捕获数据库唯一异常并映射 409。\n\n• 症状：非法 page/size 拖垮数据库。检查：是否在进入 repository 前做范围与上限校验。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在课程社区 API 从单文件 Controller 长成可交付服务里，本章的场景是：前端最怕后端“有时返回字符串、有时返回对象、有时直接 500”。把校验和错误格式统一，接口才可消费。\n\n本章要交付的是：写出统一的错误响应结构，覆盖参数校验、资源不存在、冲突和系统异常四类。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：不同框架的校验注解/模型默认值不同；校验错误码要稳定，文案可以改；不要用 422 替代所有 400。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：请求 `?page=-1&size=10000`，确认服务端拒绝而不是把负 offset 传给数据库。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "路径参数和查询参数同样要校验：id 必须是正整数，page 不能为负，size 要有上限，否则会被拿来打资源耗尽。",
            "能独立解释「路径与查询参数校验」的输入、输出和失败条件。",
            "失败时先检查：症状：前端只看到“参数错误”。",
            "交付证据：请求 `?page=-1&size=10000`，确认服务端拒绝而不是把负 offset 传给数据库。"
          ],
          "practice": "完成本课验证：请求 `?page=-1&size=10000`，确认服务端拒绝而不是把负 offset 传给数据库。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "backend-3-3",
          "title": "3.3 业务异常与系统异常",
          "minutes": 50,
          "lead": "业务异常与系统异常要分开：业务异常映射 4xx 并带错误码，系统异常映射 5xx 并隐藏堆栈；不要把数据库异常直接抛给前端。",
          "source": "Spring Boot 3、FastAPI、REST 实践与生产服务经验",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "业务异常与系统异常要分开：业务异常映射 4xx 并带错误码，系统异常映射 5xx 并隐藏堆栈；不要把数据库异常直接抛给前端。\n\n本课位于本章第 3/5 个口径：上一课是「路径与查询参数校验」，下一课是「错误码、message 与 details」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "校验的目标不是“字段非空”，而是把无效输入挡在业务层之前，并给出可定位的错误契约。400/404/409/422 的选择，取决于错误是格式、资源、冲突还是语义。\n\n这一层的典型代价是：所有异常都返回 500 会让前端无法区分“用户输入错”和“服务坏了”；先分类，再统一格式。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "构造一个重复 slug 的创建请求，确认返回 409 而不是 500；检查错误 details 是否指出字段。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "public record CreateCourseRequest(\n  @NotBlank @Size(min = 2, max = 120) String title,\n  @Min(0) int priceCents\n) {}\n\n@RestControllerAdvice\nclass ApiErrors {\n  @ExceptionHandler(MethodArgumentNotValidException.class)\n  ResponseEntity<ApiError> badRequest(MethodArgumentNotValidException e) {\n    return ResponseEntity.unprocessableEntity().body(ApiError.of(\"VALIDATION_ERROR\", e.getMessage()));\n  }\n}",
              "output": "POST /api/courses {} → 422\n{\"code\":\"VALIDATION_ERROR\",\"message\":\"title must not be blank\",\"details\":[...]}",
              "tip": "所有异常都返回 500 会让前端无法区分“用户输入错”和“服务坏了”；先分类，再统一格式。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：前端只看到“参数错误”。检查：错误 details 是否带字段路径和具体规则。\n\n• 症状：唯一约束冲突变成 500。检查：是否捕获数据库唯一异常并映射 409。\n\n• 症状：非法 page/size 拖垮数据库。检查：是否在进入 repository 前做范围与上限校验。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在课程社区 API 从单文件 Controller 长成可交付服务里，本章的场景是：前端最怕后端“有时返回字符串、有时返回对象、有时直接 500”。把校验和错误格式统一，接口才可消费。\n\n本章要交付的是：写出统一的错误响应结构，覆盖参数校验、资源不存在、冲突和系统异常四类。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：不同框架的校验注解/模型默认值不同；校验错误码要稳定，文案可以改；不要用 422 替代所有 400。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：构造一个重复 slug 的创建请求，确认返回 409 而不是 500；检查错误 details 是否指出字段。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "业务异常与系统异常要分开：业务异常映射 4xx 并带错误码，系统异常映射 5xx 并隐藏堆栈；不要把数据库异常直接抛给前端。",
            "能独立解释「业务异常与系统异常」的输入、输出和失败条件。",
            "失败时先检查：症状：前端只看到“参数错误”。",
            "交付证据：构造一个重复 slug 的创建请求，确认返回 409 而不是 500；检查错误 details 是否指出字段。"
          ],
          "practice": "完成本课验证：构造一个重复 slug 的创建请求，确认返回 409 而不是 500；检查错误 details 是否指出字段。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "backend-3-4",
          "title": "3.4 错误码、message 与 details",
          "minutes": 40,
          "lead": "错误结构至少包含 code、message、details、request_id；details 用字段路径定位，不要只返回一句“参数错误”。",
          "source": "Spring Boot 3、FastAPI、REST 实践与生产服务经验",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "错误结构至少包含 code、message、details、request_id；details 用字段路径定位，不要只返回一句“参数错误”。\n\n本课位于本章第 4/5 个口径：上一课是「业务异常与系统异常」，下一课是「404 / 409 / 422 的选择」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "校验的目标不是“字段非空”，而是把无效输入挡在业务层之前，并给出可定位的错误契约。400/404/409/422 的选择，取决于错误是格式、资源、冲突还是语义。\n\n这一层的典型代价是：所有异常都返回 500 会让前端无法区分“用户输入错”和“服务坏了”；先分类，再统一格式。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "临时让数据库抛唯一约束异常，确认全局异常处理器返回稳定错误结构且不泄露 SQL。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "public record CreateCourseRequest(\n  @NotBlank @Size(min = 2, max = 120) String title,\n  @Min(0) int priceCents\n) {}\n\n@RestControllerAdvice\nclass ApiErrors {\n  @ExceptionHandler(MethodArgumentNotValidException.class)\n  ResponseEntity<ApiError> badRequest(MethodArgumentNotValidException e) {\n    return ResponseEntity.unprocessableEntity().body(ApiError.of(\"VALIDATION_ERROR\", e.getMessage()));\n  }\n}",
              "output": "POST /api/courses {} → 422\n{\"code\":\"VALIDATION_ERROR\",\"message\":\"title must not be blank\",\"details\":[...]}",
              "tip": "所有异常都返回 500 会让前端无法区分“用户输入错”和“服务坏了”；先分类，再统一格式。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：前端只看到“参数错误”。检查：错误 details 是否带字段路径和具体规则。\n\n• 症状：唯一约束冲突变成 500。检查：是否捕获数据库唯一异常并映射 409。\n\n• 症状：非法 page/size 拖垮数据库。检查：是否在进入 repository 前做范围与上限校验。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在课程社区 API 从单文件 Controller 长成可交付服务里，本章的场景是：前端最怕后端“有时返回字符串、有时返回对象、有时直接 500”。把校验和错误格式统一，接口才可消费。\n\n本章要交付的是：写出统一的错误响应结构，覆盖参数校验、资源不存在、冲突和系统异常四类。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：不同框架的校验注解/模型默认值不同；校验错误码要稳定，文案可以改；不要用 422 替代所有 400。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：临时让数据库抛唯一约束异常，确认全局异常处理器返回稳定错误结构且不泄露 SQL。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "错误结构至少包含 code、message、details、request_id；details 用字段路径定位，不要只返回一句“参数错误”。",
            "能独立解释「错误码、message 与 details」的输入、输出和失败条件。",
            "失败时先检查：症状：前端只看到“参数错误”。",
            "交付证据：临时让数据库抛唯一约束异常，确认全局异常处理器返回稳定错误结构且不泄露 SQL。"
          ],
          "practice": "完成本课验证：临时让数据库抛唯一约束异常，确认全局异常处理器返回稳定错误结构且不泄露 SQL。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "backend-3-5",
          "title": "3.5 404 / 409 / 422 的选择",
          "minutes": 45,
          "lead": "404 表示资源不存在，409 表示状态冲突（如重复创建），422 表示语义校验失败；不要把所有客户端错误都塞成 400。",
          "source": "Spring Boot 3、FastAPI、REST 实践与生产服务经验",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "404 表示资源不存在，409 表示状态冲突（如重复创建），422 表示语义校验失败；不要把所有客户端错误都塞成 400。\n\n本课位于本章第 5/5 个口径：上一课是「错误码、message 与 details」，下一课是「下一章的综合任务」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "校验的目标不是“字段非空”，而是把无效输入挡在业务层之前，并给出可定位的错误契约。400/404/409/422 的选择，取决于错误是格式、资源、冲突还是语义。\n\n这一层的典型代价是：所有异常都返回 500 会让前端无法区分“用户输入错”和“服务坏了”；先分类，再统一格式。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "给每个错误响应加 request_id，并在日志里用同一 ID 找到对应请求。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "public record CreateCourseRequest(\n  @NotBlank @Size(min = 2, max = 120) String title,\n  @Min(0) int priceCents\n) {}\n\n@RestControllerAdvice\nclass ApiErrors {\n  @ExceptionHandler(MethodArgumentNotValidException.class)\n  ResponseEntity<ApiError> badRequest(MethodArgumentNotValidException e) {\n    return ResponseEntity.unprocessableEntity().body(ApiError.of(\"VALIDATION_ERROR\", e.getMessage()));\n  }\n}",
              "output": "POST /api/courses {} → 422\n{\"code\":\"VALIDATION_ERROR\",\"message\":\"title must not be blank\",\"details\":[...]}",
              "tip": "所有异常都返回 500 会让前端无法区分“用户输入错”和“服务坏了”；先分类，再统一格式。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：前端只看到“参数错误”。检查：错误 details 是否带字段路径和具体规则。\n\n• 症状：唯一约束冲突变成 500。检查：是否捕获数据库唯一异常并映射 409。\n\n• 症状：非法 page/size 拖垮数据库。检查：是否在进入 repository 前做范围与上限校验。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在课程社区 API 从单文件 Controller 长成可交付服务里，本章的场景是：前端最怕后端“有时返回字符串、有时返回对象、有时直接 500”。把校验和错误格式统一，接口才可消费。\n\n本章要交付的是：写出统一的错误响应结构，覆盖参数校验、资源不存在、冲突和系统异常四类。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：不同框架的校验注解/模型默认值不同；校验错误码要稳定，文案可以改；不要用 422 替代所有 400。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：给每个错误响应加 request_id，并在日志里用同一 ID 找到对应请求。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "404 表示资源不存在，409 表示状态冲突（如重复创建），422 表示语义校验失败；不要把所有客户端错误都塞成 400。",
            "能独立解释「404 / 409 / 422 的选择」的输入、输出和失败条件。",
            "失败时先检查：症状：前端只看到“参数错误”。",
            "交付证据：给每个错误响应加 request_id，并在日志里用同一 ID 找到对应请求。"
          ],
          "practice": "完成本课验证：给每个错误响应加 request_id，并在日志里用同一 ID 找到对应请求。 把命令、输出和失败提示写进 README 或测试。"
        }
      ],
      "precision": {
        "thesis": "校验的目标不是“字段非空”，而是把无效输入挡在业务层之前，并给出可定位的错误契约。400/404/409/422 的选择，取决于错误是格式、资源、冲突还是语义。",
        "goals": [
          "能解释本章核心：校验的目标不是“字段非空”，而是把无效输入挡在业务层之前，并给出可定位的错误契约。",
          "能跑通最小验证：给创建课程接口加三个校验：title 非空且长度 ≤ 80，price ≥ 0，startAt 早于 endAt；分别触发并记录错误码。",
          "能定位一类失败：错误 details 是否带字段路径和具体规则。",
          "能交付章节产物：写出统一的错误响应结构，覆盖参数校验、资源不存在、冲突和系统异常四类。"
        ],
        "rules": [
          "Bean Validation / Pydantic 负责声明式字段校验；跨字段规则（开始时间早于结束时间）需要自定义校验器或 service 层不变量。",
          "路径参数和查询参数同样要校验：id 必须是正整数，page 不能为负，size 要有上限，否则会被拿来打资源耗尽。",
          "业务异常与系统异常要分开：业务异常映射 4xx 并带错误码，系统异常映射 5xx 并隐藏堆栈；不要把数据库异常直接抛给前端。",
          "错误结构至少包含 code、message、details、request_id；details 用字段路径定位，不要只返回一句“参数错误”。"
        ],
        "errors": [
          "症状：前端只看到“参数错误”。检查：错误 details 是否带字段路径和具体规则。",
          "症状：唯一约束冲突变成 500。检查：是否捕获数据库唯一异常并映射 409。",
          "症状：非法 page/size 拖垮数据库。检查：是否在进入 repository 前做范围与上限校验。"
        ],
        "boundary": "不同框架的校验注解/模型默认值不同；校验错误码要稳定，文案可以改；不要用 422 替代所有 400。",
        "code": "",
        "output": "",
        "lang": ""
      }
    },
    {
      "id": "backend-ch04",
      "part": 2,
      "number": 4,
      "title": "Service 与业务规则",
      "summary": "Service 是业务的家：它决定“能不能发布”“能不能重复报名”“事务从哪里开始”，也应该是单元测试的主要目标。",
      "goals": [
        "能解释本章核心：Service 层承载“一个用例”：它决定业务不变量、事务边界和返回视图。",
        "能跑通最小验证：为一个“发布课程”用例画出输入、前置条件、不变量、事务范围、输出和失败码。",
        "能定位一类失败：规则是否在 service/domain 统一，而不是复制到 controller。",
        "能交付章节产物：把“发布课程”写成 Service 方法，包含不变量、异常和一条单元测试。"
      ],
      "source": "Spring Boot 3、FastAPI、REST 实践与生产服务经验",
      "lessons": [
        {
          "id": "backend-4-1",
          "title": "4.1 业务方法与应用服务",
          "minutes": 40,
          "lead": "应用服务方法对应一个用例，例如“发布课程”；方法名用动词，输入是命令 DTO，输出是结果 DTO 或领域对象。",
          "source": "Spring Boot 3、FastAPI、REST 实践与生产服务经验",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "应用服务方法对应一个用例，例如“发布课程”；方法名用动词，输入是命令 DTO，输出是结果 DTO 或领域对象。\n\n本课位于本章第 1/5 个口径：上一课是「上一章的验收」，下一课是「领域规则与不变量」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "Service 层承载“一个用例”：它决定业务不变量、事务边界和返回视图。Controller 不应知道事务，Repository 不应知道 HTTP。\n\n这一层的典型代价是：事务开在 Controller 或 Repository 里，业务失败时边界会错；应用服务方法通常是事务边界。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "为一个“发布课程”用例画出输入、前置条件、不变量、事务范围、输出和失败码。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "@Service\nclass CourseService {\n  private final CourseRepository repo;\n  CourseService(CourseRepository repo) { this.repo = repo; }\n\n  @Transactional\n  public CourseView publish(long id) {\n    Course c = repo.find(id).orElseThrow(() -> new NotFound(\"COURSE_NOT_FOUND\"));\n    c.publish();\n    return CourseView.from(c);\n  }\n}",
              "output": "POST /api/courses/42/publish → 200\n{\"id\":42,\"published\":true}",
              "tip": "事务开在 Controller 或 Repository 里，业务失败时边界会错；应用服务方法通常是事务边界。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：同一规则在三个接口里各写一遍。检查：规则是否在 service/domain 统一，而不是复制到 controller。\n\n• 症状：事务里发邮件导致回滚后邮件已发出。检查：把副作用移到事务提交后的事件/任务。\n\n• 症状：service 测试依赖当前时间。检查：是否直接调用系统时钟；改为注入 Clock。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在课程社区 API 从单文件 Controller 长成可交付服务里，本章的场景是：Service 是业务的家：它决定“能不能发布”“能不能重复报名”“事务从哪里开始”，也应该是单元测试的主要目标。\n\n本章要交付的是：把“发布课程”写成 Service 方法，包含不变量、异常和一条单元测试。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：事务不是越大越安全；跨服务一致性需要补偿/事件，不能靠本地事务；领域模型不必和数据库表一一对应。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：为一个“发布课程”用例画出输入、前置条件、不变量、事务范围、输出和失败码。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "应用服务方法对应一个用例，例如“发布课程”；方法名用动词，输入是命令 DTO，输出是结果 DTO 或领域对象。",
            "能独立解释「业务方法与应用服务」的输入、输出和失败条件。",
            "失败时先检查：症状：同一规则在三个接口里各写一遍。",
            "交付证据：为一个“发布课程”用例画出输入、前置条件、不变量、事务范围、输出和失败码。"
          ],
          "practice": "完成本课验证：为一个“发布课程”用例画出输入、前置条件、不变量、事务范围、输出和失败码。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "backend-4-2",
          "title": "4.2 领域规则与不变量",
          "minutes": 45,
          "lead": "领域规则和不变量放在 service/domain：课程必须已审核才能发布、进度不能回退；不要把这些规则散落在 controller 和 SQL 里。",
          "source": "Spring Boot 3、FastAPI、REST 实践与生产服务经验",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "领域规则和不变量放在 service/domain：课程必须已审核才能发布、进度不能回退；不要把这些规则散落在 controller 和 SQL 里。\n\n本课位于本章第 2/5 个口径：上一课是「业务方法与应用服务」，下一课是「事务边界放在哪」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "Service 层承载“一个用例”：它决定业务不变量、事务边界和返回视图。Controller 不应知道事务，Repository 不应知道 HTTP。\n\n这一层的典型代价是：事务开在 Controller 或 Repository 里，业务失败时边界会错；应用服务方法通常是事务边界。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "把“课程必须已审核”从 controller 移到 service，写一个未审核课程发布失败的测试。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "@Service\nclass CourseService {\n  private final CourseRepository repo;\n  CourseService(CourseRepository repo) { this.repo = repo; }\n\n  @Transactional\n  public CourseView publish(long id) {\n    Course c = repo.find(id).orElseThrow(() -> new NotFound(\"COURSE_NOT_FOUND\"));\n    c.publish();\n    return CourseView.from(c);\n  }\n}",
              "output": "POST /api/courses/42/publish → 200\n{\"id\":42,\"published\":true}",
              "tip": "事务开在 Controller 或 Repository 里，业务失败时边界会错；应用服务方法通常是事务边界。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：同一规则在三个接口里各写一遍。检查：规则是否在 service/domain 统一，而不是复制到 controller。\n\n• 症状：事务里发邮件导致回滚后邮件已发出。检查：把副作用移到事务提交后的事件/任务。\n\n• 症状：service 测试依赖当前时间。检查：是否直接调用系统时钟；改为注入 Clock。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在课程社区 API 从单文件 Controller 长成可交付服务里，本章的场景是：Service 是业务的家：它决定“能不能发布”“能不能重复报名”“事务从哪里开始”，也应该是单元测试的主要目标。\n\n本章要交付的是：把“发布课程”写成 Service 方法，包含不变量、异常和一条单元测试。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：事务不是越大越安全；跨服务一致性需要补偿/事件，不能靠本地事务；领域模型不必和数据库表一一对应。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：把“课程必须已审核”从 controller 移到 service，写一个未审核课程发布失败的测试。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "领域规则和不变量放在 service/domain：课程必须已审核才能发布、进度不能回退；不要把这些规则散落在 controller 和 SQL 里。",
            "能独立解释「领域规则与不变量」的输入、输出和失败条件。",
            "失败时先检查：症状：同一规则在三个接口里各写一遍。",
            "交付证据：把“课程必须已审核”从 controller 移到 service，写一个未审核课程发布失败的测试。"
          ],
          "practice": "完成本课验证：把“课程必须已审核”从 controller 移到 service，写一个未审核课程发布失败的测试。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "backend-4-3",
          "title": "4.3 事务边界放在哪",
          "minutes": 50,
          "lead": "事务边界通常放在 service 的公共方法上；一个事务只包住必须原子的一组写操作，不要把远程调用和长循环包进事务。",
          "source": "Spring Boot 3、FastAPI、REST 实践与生产服务经验",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "事务边界通常放在 service 的公共方法上；一个事务只包住必须原子的一组写操作，不要把远程调用和长循环包进事务。\n\n本课位于本章第 3/5 个口径：上一课是「领域规则与不变量」，下一课是「DTO 转换与返回视图」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "Service 层承载“一个用例”：它决定业务不变量、事务边界和返回视图。Controller 不应知道事务，Repository 不应知道 HTTP。\n\n这一层的典型代价是：事务开在 Controller 或 Repository 里，业务失败时边界会错；应用服务方法通常是事务边界。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "在 service 方法上标出事务开始/结束位置，确认事务内没有调用外部 HTTP 或发送邮件。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "@Service\nclass CourseService {\n  private final CourseRepository repo;\n  CourseService(CourseRepository repo) { this.repo = repo; }\n\n  @Transactional\n  public CourseView publish(long id) {\n    Course c = repo.find(id).orElseThrow(() -> new NotFound(\"COURSE_NOT_FOUND\"));\n    c.publish();\n    return CourseView.from(c);\n  }\n}",
              "output": "POST /api/courses/42/publish → 200\n{\"id\":42,\"published\":true}",
              "tip": "事务开在 Controller 或 Repository 里，业务失败时边界会错；应用服务方法通常是事务边界。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：同一规则在三个接口里各写一遍。检查：规则是否在 service/domain 统一，而不是复制到 controller。\n\n• 症状：事务里发邮件导致回滚后邮件已发出。检查：把副作用移到事务提交后的事件/任务。\n\n• 症状：service 测试依赖当前时间。检查：是否直接调用系统时钟；改为注入 Clock。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在课程社区 API 从单文件 Controller 长成可交付服务里，本章的场景是：Service 是业务的家：它决定“能不能发布”“能不能重复报名”“事务从哪里开始”，也应该是单元测试的主要目标。\n\n本章要交付的是：把“发布课程”写成 Service 方法，包含不变量、异常和一条单元测试。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：事务不是越大越安全；跨服务一致性需要补偿/事件，不能靠本地事务；领域模型不必和数据库表一一对应。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：在 service 方法上标出事务开始/结束位置，确认事务内没有调用外部 HTTP 或发送邮件。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "事务边界通常放在 service 的公共方法上；一个事务只包住必须原子的一组写操作，不要把远程调用和长循环包进事务。",
            "能独立解释「事务边界放在哪」的输入、输出和失败条件。",
            "失败时先检查：症状：同一规则在三个接口里各写一遍。",
            "交付证据：在 service 方法上标出事务开始/结束位置，确认事务内没有调用外部 HTTP 或发送邮件。"
          ],
          "practice": "完成本课验证：在 service 方法上标出事务开始/结束位置，确认事务内没有调用外部 HTTP 或发送邮件。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "backend-4-4",
          "title": "4.4 DTO 转换与返回视图",
          "minutes": 40,
          "lead": "DTO 转换放在边界：入参 DTO → 领域对象，领域对象 → 出参 DTO；不要在实体上直接做 JSON 序列化。",
          "source": "Spring Boot 3、FastAPI、REST 实践与生产服务经验",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "DTO 转换放在边界：入参 DTO → 领域对象，领域对象 → 出参 DTO；不要在实体上直接做 JSON 序列化。\n\n本课位于本章第 4/5 个口径：上一课是「事务边界放在哪」，下一课是「Service 的可测试性」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "Service 层承载“一个用例”：它决定业务不变量、事务边界和返回视图。Controller 不应知道事务，Repository 不应知道 HTTP。\n\n这一层的典型代价是：事务开在 Controller 或 Repository 里，业务失败时边界会错；应用服务方法通常是事务边界。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "构造一个入参 DTO 与领域对象字段不一致的场景，确认转换层显式处理默认值。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "@Service\nclass CourseService {\n  private final CourseRepository repo;\n  CourseService(CourseRepository repo) { this.repo = repo; }\n\n  @Transactional\n  public CourseView publish(long id) {\n    Course c = repo.find(id).orElseThrow(() -> new NotFound(\"COURSE_NOT_FOUND\"));\n    c.publish();\n    return CourseView.from(c);\n  }\n}",
              "output": "POST /api/courses/42/publish → 200\n{\"id\":42,\"published\":true}",
              "tip": "事务开在 Controller 或 Repository 里，业务失败时边界会错；应用服务方法通常是事务边界。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：同一规则在三个接口里各写一遍。检查：规则是否在 service/domain 统一，而不是复制到 controller。\n\n• 症状：事务里发邮件导致回滚后邮件已发出。检查：把副作用移到事务提交后的事件/任务。\n\n• 症状：service 测试依赖当前时间。检查：是否直接调用系统时钟；改为注入 Clock。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在课程社区 API 从单文件 Controller 长成可交付服务里，本章的场景是：Service 是业务的家：它决定“能不能发布”“能不能重复报名”“事务从哪里开始”，也应该是单元测试的主要目标。\n\n本章要交付的是：把“发布课程”写成 Service 方法，包含不变量、异常和一条单元测试。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：事务不是越大越安全；跨服务一致性需要补偿/事件，不能靠本地事务；领域模型不必和数据库表一一对应。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：构造一个入参 DTO 与领域对象字段不一致的场景，确认转换层显式处理默认值。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "DTO 转换放在边界：入参 DTO → 领域对象，领域对象 → 出参 DTO；不要在实体上直接做 JSON 序列化。",
            "能独立解释「DTO 转换与返回视图」的输入、输出和失败条件。",
            "失败时先检查：症状：同一规则在三个接口里各写一遍。",
            "交付证据：构造一个入参 DTO 与领域对象字段不一致的场景，确认转换层显式处理默认值。"
          ],
          "practice": "完成本课验证：构造一个入参 DTO 与领域对象字段不一致的场景，确认转换层显式处理默认值。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "backend-4-5",
          "title": "4.5 Service 的可测试性",
          "minutes": 45,
          "lead": "Service 的可测试性来自依赖注入和纯函数化：把时钟、ID 生成器、HTTP 客户端都作为依赖传入，测试才能稳定。",
          "source": "Spring Boot 3、FastAPI、REST 实践与生产服务经验",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "Service 的可测试性来自依赖注入和纯函数化：把时钟、ID 生成器、HTTP 客户端都作为依赖传入，测试才能稳定。\n\n本课位于本章第 5/5 个口径：上一课是「DTO 转换与返回视图」，下一课是「下一章的综合任务」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "Service 层承载“一个用例”：它决定业务不变量、事务边界和返回视图。Controller 不应知道事务，Repository 不应知道 HTTP。\n\n这一层的典型代价是：事务开在 Controller 或 Repository 里，业务失败时边界会错；应用服务方法通常是事务边界。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "给 service 注入固定时钟和固定 ID 生成器，跑两次测试，确认结果完全一致。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "@Service\nclass CourseService {\n  private final CourseRepository repo;\n  CourseService(CourseRepository repo) { this.repo = repo; }\n\n  @Transactional\n  public CourseView publish(long id) {\n    Course c = repo.find(id).orElseThrow(() -> new NotFound(\"COURSE_NOT_FOUND\"));\n    c.publish();\n    return CourseView.from(c);\n  }\n}",
              "output": "POST /api/courses/42/publish → 200\n{\"id\":42,\"published\":true}",
              "tip": "事务开在 Controller 或 Repository 里，业务失败时边界会错；应用服务方法通常是事务边界。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：同一规则在三个接口里各写一遍。检查：规则是否在 service/domain 统一，而不是复制到 controller。\n\n• 症状：事务里发邮件导致回滚后邮件已发出。检查：把副作用移到事务提交后的事件/任务。\n\n• 症状：service 测试依赖当前时间。检查：是否直接调用系统时钟；改为注入 Clock。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在课程社区 API 从单文件 Controller 长成可交付服务里，本章的场景是：Service 是业务的家：它决定“能不能发布”“能不能重复报名”“事务从哪里开始”，也应该是单元测试的主要目标。\n\n本章要交付的是：把“发布课程”写成 Service 方法，包含不变量、异常和一条单元测试。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：事务不是越大越安全；跨服务一致性需要补偿/事件，不能靠本地事务；领域模型不必和数据库表一一对应。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：给 service 注入固定时钟和固定 ID 生成器，跑两次测试，确认结果完全一致。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "Service 的可测试性来自依赖注入和纯函数化：把时钟、ID 生成器、HTTP 客户端都作为依赖传入，测试才能稳定。",
            "能独立解释「Service 的可测试性」的输入、输出和失败条件。",
            "失败时先检查：症状：同一规则在三个接口里各写一遍。",
            "交付证据：给 service 注入固定时钟和固定 ID 生成器，跑两次测试，确认结果完全一致。"
          ],
          "practice": "完成本课验证：给 service 注入固定时钟和固定 ID 生成器，跑两次测试，确认结果完全一致。 把命令、输出和失败提示写进 README 或测试。"
        }
      ],
      "precision": {
        "thesis": "Service 层承载“一个用例”：它决定业务不变量、事务边界和返回视图。Controller 不应知道事务，Repository 不应知道 HTTP。",
        "goals": [
          "能解释本章核心：Service 层承载“一个用例”：它决定业务不变量、事务边界和返回视图。",
          "能跑通最小验证：为一个“发布课程”用例画出输入、前置条件、不变量、事务范围、输出和失败码。",
          "能定位一类失败：规则是否在 service/domain 统一，而不是复制到 controller。",
          "能交付章节产物：把“发布课程”写成 Service 方法，包含不变量、异常和一条单元测试。"
        ],
        "rules": [
          "应用服务方法对应一个用例，例如“发布课程”；方法名用动词，输入是命令 DTO，输出是结果 DTO 或领域对象。",
          "领域规则和不变量放在 service/domain：课程必须已审核才能发布、进度不能回退；不要把这些规则散落在 controller 和 SQL 里。",
          "事务边界通常放在 service 的公共方法上；一个事务只包住必须原子的一组写操作，不要把远程调用和长循环包进事务。",
          "DTO 转换放在边界：入参 DTO → 领域对象，领域对象 → 出参 DTO；不要在实体上直接做 JSON 序列化。"
        ],
        "errors": [
          "症状：同一规则在三个接口里各写一遍。检查：规则是否在 service/domain 统一，而不是复制到 controller。",
          "症状：事务里发邮件导致回滚后邮件已发出。检查：把副作用移到事务提交后的事件/任务。",
          "症状：service 测试依赖当前时间。检查：是否直接调用系统时钟；改为注入 Clock。"
        ],
        "boundary": "事务不是越大越安全；跨服务一致性需要补偿/事件，不能靠本地事务；领域模型不必和数据库表一一对应。",
        "code": "",
        "output": "",
        "lang": ""
      }
    },
    {
      "id": "backend-ch05",
      "part": 3,
      "number": 5,
      "title": "Repository、ORM 与事务",
      "summary": "ORM 让增删改查更快，也会隐藏 N+1、懒加载和事务失效。要能看懂它生成的 SQL，知道什么时候该手写查询。",
      "goals": [
        "能解释本章核心：Repository 把查询语言隔离在持久化层；ORM 不是“免 SQL”，N+1、懒加载、事务传播和连接池才是它真正的成本中心。",
        "能跑通最小验证：打开 SQL 日志，请求一个带关联的列表接口，数出实际 SQL 条数；再用 fetch join 重跑，比较条数。",
        "能定位一类失败：SQL 条数是否随行数增长（N+1），用日志/APM 统计。",
        "能交付章节产物：为一个一对多关系写出 fetch join 查询，并用 SQL 日志证明查询次数从 N+1 降到 1。"
      ],
      "source": "Spring Boot 3、FastAPI、REST 实践与生产服务经验",
      "lessons": [
        {
          "id": "backend-5-1",
          "title": "5.1 Repository 接口与查询方法",
          "minutes": 40,
          "lead": "Repository 接口按用例暴露查询方法，不暴露 Query 对象；实现可以是 ORM、JPA、MyBatis 或原生 SQL。",
          "source": "Spring Boot 3、FastAPI、REST 实践与生产服务经验",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "Repository 接口按用例暴露查询方法，不暴露 Query 对象；实现可以是 ORM、JPA、MyBatis 或原生 SQL。\n\n本课位于本章第 1/5 个口径：上一课是「上一章的验收」，下一课是「实体映射与懒加载」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "Repository 把查询语言隔离在持久化层；ORM 不是“免 SQL”，N+1、懒加载、事务传播和连接池才是它真正的成本中心。\n\n这一层的典型代价是：在循环里调用 repository.findAll() 会产生 N+1；先用日志或 SQL 监控确认查询次数。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "打开 SQL 日志，请求一个带关联的列表接口，数出实际 SQL 条数；再用 fetch join 重跑，比较条数。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "@Repository\ninterface CourseRepository extends JpaRepository<Course, Long> {\n  @Query(\"select c from Course c join fetch c.lessons where c.id = :id\")\n  Optional<Course> findWithLessons(long id);\n}\n\n@Transactional(readOnly = true)\npublic List<CourseView> list() { return repo.findAll().stream().map(CourseView::from).toList(); }",
              "output": "Hibernate: select c.*, l.* from courses c left join lessons l ...\n-- 一次查询取回课程和课节，避免 N+1",
              "tip": "在循环里调用 repository.findAll() 会产生 N+1；先用日志或 SQL 监控确认查询次数。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：列表接口越来越慢。检查：SQL 条数是否随行数增长（N+1），用日志/APM 统计。\n\n• 症状：懒加载在接口层报错。检查：实体是否在事务外被序列化；改为 DTO 投影。\n\n• 症状：高并发下大量获取连接超时。检查：连接池上限、慢查询占用、连接泄漏。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在课程社区 API 从单文件 Controller 长成可交付服务里，本章的场景是：ORM 让增删改查更快，也会隐藏 N+1、懒加载和事务失效。要能看懂它生成的 SQL，知道什么时候该手写查询。\n\n本章要交付的是：为一个一对多关系写出 fetch join 查询，并用 SQL 日志证明查询次数从 N+1 降到 1。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：ORM 的批量抓取策略因框架/版本不同；`JOIN FETCH` 可能放大结果集；连接池上限必须小于数据库 max_connections。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：打开 SQL 日志，请求一个带关联的列表接口，数出实际 SQL 条数；再用 fetch join 重跑，比较条数。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "Repository 接口按用例暴露查询方法，不暴露 Query 对象；实现可以是 ORM、JPA、MyBatis 或原生 SQL。",
            "能独立解释「Repository 接口与查询方法」的输入、输出和失败条件。",
            "失败时先检查：症状：列表接口越来越慢。",
            "交付证据：打开 SQL 日志，请求一个带关联的列表接口，数出实际 SQL 条数；再用 fetch join 重跑，比较条数。"
          ],
          "practice": "完成本课验证：打开 SQL 日志，请求一个带关联的列表接口，数出实际 SQL 条数；再用 fetch join 重跑，比较条数。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "backend-5-2",
          "title": "5.2 实体映射与懒加载",
          "minutes": 45,
          "lead": "实体映射要明确字段、类型、空值、索引；懒加载在事务外访问会抛 LazyInitializationException，接口层应只返回 DTO。",
          "source": "Spring Boot 3、FastAPI、REST 实践与生产服务经验",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "实体映射要明确字段、类型、空值、索引；懒加载在事务外访问会抛 LazyInitializationException，接口层应只返回 DTO。\n\n本课位于本章第 2/5 个口径：上一课是「Repository 接口与查询方法」，下一课是「N+1 与 fetch join」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "Repository 把查询语言隔离在持久化层；ORM 不是“免 SQL”，N+1、懒加载、事务传播和连接池才是它真正的成本中心。\n\n这一层的典型代价是：在循环里调用 repository.findAll() 会产生 N+1；先用日志或 SQL 监控确认查询次数。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "在事务外访问一个懒加载关联，记录异常；把接口改成 DTO 投影后复测。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "@Repository\ninterface CourseRepository extends JpaRepository<Course, Long> {\n  @Query(\"select c from Course c join fetch c.lessons where c.id = :id\")\n  Optional<Course> findWithLessons(long id);\n}\n\n@Transactional(readOnly = true)\npublic List<CourseView> list() { return repo.findAll().stream().map(CourseView::from).toList(); }",
              "output": "Hibernate: select c.*, l.* from courses c left join lessons l ...\n-- 一次查询取回课程和课节，避免 N+1",
              "tip": "在循环里调用 repository.findAll() 会产生 N+1；先用日志或 SQL 监控确认查询次数。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：列表接口越来越慢。检查：SQL 条数是否随行数增长（N+1），用日志/APM 统计。\n\n• 症状：懒加载在接口层报错。检查：实体是否在事务外被序列化；改为 DTO 投影。\n\n• 症状：高并发下大量获取连接超时。检查：连接池上限、慢查询占用、连接泄漏。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在课程社区 API 从单文件 Controller 长成可交付服务里，本章的场景是：ORM 让增删改查更快，也会隐藏 N+1、懒加载和事务失效。要能看懂它生成的 SQL，知道什么时候该手写查询。\n\n本章要交付的是：为一个一对多关系写出 fetch join 查询，并用 SQL 日志证明查询次数从 N+1 降到 1。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：ORM 的批量抓取策略因框架/版本不同；`JOIN FETCH` 可能放大结果集；连接池上限必须小于数据库 max_connections。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：在事务外访问一个懒加载关联，记录异常；把接口改成 DTO 投影后复测。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "实体映射要明确字段、类型、空值、索引；懒加载在事务外访问会抛 LazyInitializationException，接口层应只返回 DTO。",
            "能独立解释「实体映射与懒加载」的输入、输出和失败条件。",
            "失败时先检查：症状：列表接口越来越慢。",
            "交付证据：在事务外访问一个懒加载关联，记录异常；把接口改成 DTO 投影后复测。"
          ],
          "practice": "完成本课验证：在事务外访问一个懒加载关联，记录异常；把接口改成 DTO 投影后复测。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "backend-5-3",
          "title": "5.3 N+1 与 fetch join",
          "minutes": 50,
          "lead": "N+1 是一次查询带出 N 条关联，再对每条关联发一次查询；用 fetch join、EntityGraph 或批量查询消除，不要靠日志“看起来快”。",
          "source": "Spring Boot 3、FastAPI、REST 实践与生产服务经验",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "N+1 是一次查询带出 N 条关联，再对每条关联发一次查询；用 fetch join、EntityGraph 或批量查询消除，不要靠日志“看起来快”。\n\n本课位于本章第 3/5 个口径：上一课是「实体映射与懒加载」，下一课是「事务传播与只读事务」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "Repository 把查询语言隔离在持久化层；ORM 不是“免 SQL”，N+1、懒加载、事务传播和连接池才是它真正的成本中心。\n\n这一层的典型代价是：在循环里调用 repository.findAll() 会产生 N+1；先用日志或 SQL 监控确认查询次数。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "把连接池最大连接数调小到 2，压测 10 并发，观察获取连接超时与 P95。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "@Repository\ninterface CourseRepository extends JpaRepository<Course, Long> {\n  @Query(\"select c from Course c join fetch c.lessons where c.id = :id\")\n  Optional<Course> findWithLessons(long id);\n}\n\n@Transactional(readOnly = true)\npublic List<CourseView> list() { return repo.findAll().stream().map(CourseView::from).toList(); }",
              "output": "Hibernate: select c.*, l.* from courses c left join lessons l ...\n-- 一次查询取回课程和课节，避免 N+1",
              "tip": "在循环里调用 repository.findAll() 会产生 N+1；先用日志或 SQL 监控确认查询次数。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：列表接口越来越慢。检查：SQL 条数是否随行数增长（N+1），用日志/APM 统计。\n\n• 症状：懒加载在接口层报错。检查：实体是否在事务外被序列化；改为 DTO 投影。\n\n• 症状：高并发下大量获取连接超时。检查：连接池上限、慢查询占用、连接泄漏。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在课程社区 API 从单文件 Controller 长成可交付服务里，本章的场景是：ORM 让增删改查更快，也会隐藏 N+1、懒加载和事务失效。要能看懂它生成的 SQL，知道什么时候该手写查询。\n\n本章要交付的是：为一个一对多关系写出 fetch join 查询，并用 SQL 日志证明查询次数从 N+1 降到 1。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：ORM 的批量抓取策略因框架/版本不同；`JOIN FETCH` 可能放大结果集；连接池上限必须小于数据库 max_connections。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：把连接池最大连接数调小到 2，压测 10 并发，观察获取连接超时与 P95。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "N+1 是一次查询带出 N 条关联，再对每条关联发一次查询；用 fetch join、EntityGraph 或批量查询消除，不要靠日志“看起来快”。",
            "能独立解释「N+1 与 fetch join」的输入、输出和失败条件。",
            "失败时先检查：症状：列表接口越来越慢。",
            "交付证据：把连接池最大连接数调小到 2，压测 10 并发，观察获取连接超时与 P95。"
          ],
          "practice": "完成本课验证：把连接池最大连接数调小到 2，压测 10 并发，观察获取连接超时与 P95。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "backend-5-4",
          "title": "5.4 事务传播与只读事务",
          "minutes": 40,
          "lead": "事务传播决定多个 service 调用是否共用事务；只读事务可以优化，但不要假设所有数据库都支持。",
          "source": "Spring Boot 3、FastAPI、REST 实践与生产服务经验",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "事务传播决定多个 service 调用是否共用事务；只读事务可以优化，但不要假设所有数据库都支持。\n\n本课位于本章第 4/5 个口径：上一课是「N+1 与 fetch join」，下一课是「连接池与超时」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "Repository 把查询语言隔离在持久化层；ORM 不是“免 SQL”，N+1、懒加载、事务传播和连接池才是它真正的成本中心。\n\n这一层的典型代价是：在循环里调用 repository.findAll() 会产生 N+1；先用日志或 SQL 监控确认查询次数。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "给查询加 `EXPLAIN`，确认是否走索引；把 `WHERE` 从 `LIKE '%x%'` 改成前缀匹配再对比。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "@Repository\ninterface CourseRepository extends JpaRepository<Course, Long> {\n  @Query(\"select c from Course c join fetch c.lessons where c.id = :id\")\n  Optional<Course> findWithLessons(long id);\n}\n\n@Transactional(readOnly = true)\npublic List<CourseView> list() { return repo.findAll().stream().map(CourseView::from).toList(); }",
              "output": "Hibernate: select c.*, l.* from courses c left join lessons l ...\n-- 一次查询取回课程和课节，避免 N+1",
              "tip": "在循环里调用 repository.findAll() 会产生 N+1；先用日志或 SQL 监控确认查询次数。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：列表接口越来越慢。检查：SQL 条数是否随行数增长（N+1），用日志/APM 统计。\n\n• 症状：懒加载在接口层报错。检查：实体是否在事务外被序列化；改为 DTO 投影。\n\n• 症状：高并发下大量获取连接超时。检查：连接池上限、慢查询占用、连接泄漏。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在课程社区 API 从单文件 Controller 长成可交付服务里，本章的场景是：ORM 让增删改查更快，也会隐藏 N+1、懒加载和事务失效。要能看懂它生成的 SQL，知道什么时候该手写查询。\n\n本章要交付的是：为一个一对多关系写出 fetch join 查询，并用 SQL 日志证明查询次数从 N+1 降到 1。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：ORM 的批量抓取策略因框架/版本不同；`JOIN FETCH` 可能放大结果集；连接池上限必须小于数据库 max_connections。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：给查询加 `EXPLAIN`，确认是否走索引；把 `WHERE` 从 `LIKE '%x%'` 改成前缀匹配再对比。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "事务传播决定多个 service 调用是否共用事务；只读事务可以优化，但不要假设所有数据库都支持。",
            "能独立解释「事务传播与只读事务」的输入、输出和失败条件。",
            "失败时先检查：症状：列表接口越来越慢。",
            "交付证据：给查询加 `EXPLAIN`，确认是否走索引；把 `WHERE` 从 `LIKE '%x%'` 改成前缀匹配再对比。"
          ],
          "practice": "完成本课验证：给查询加 `EXPLAIN`，确认是否走索引；把 `WHERE` 从 `LIKE '%x%'` 改成前缀匹配再对比。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "backend-5-5",
          "title": "5.5 连接池与超时",
          "minutes": 45,
          "lead": "连接池不是越大越好：池大小应匹配数据库连接上限和请求并发，超时与泄漏检测必须配置。",
          "source": "Spring Boot 3、FastAPI、REST 实践与生产服务经验",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "连接池不是越大越好：池大小应匹配数据库连接上限和请求并发，超时与泄漏检测必须配置。\n\n本课位于本章第 5/5 个口径：上一课是「事务传播与只读事务」，下一课是「下一章的综合任务」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "Repository 把查询语言隔离在持久化层；ORM 不是“免 SQL”，N+1、懒加载、事务传播和连接池才是它真正的成本中心。\n\n这一层的典型代价是：在循环里调用 repository.findAll() 会产生 N+1；先用日志或 SQL 监控确认查询次数。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "构造一个只读事务调用，确认没有写入；再故意在只读事务里写，记录数据库报错。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "@Repository\ninterface CourseRepository extends JpaRepository<Course, Long> {\n  @Query(\"select c from Course c join fetch c.lessons where c.id = :id\")\n  Optional<Course> findWithLessons(long id);\n}\n\n@Transactional(readOnly = true)\npublic List<CourseView> list() { return repo.findAll().stream().map(CourseView::from).toList(); }",
              "output": "Hibernate: select c.*, l.* from courses c left join lessons l ...\n-- 一次查询取回课程和课节，避免 N+1",
              "tip": "在循环里调用 repository.findAll() 会产生 N+1；先用日志或 SQL 监控确认查询次数。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：列表接口越来越慢。检查：SQL 条数是否随行数增长（N+1），用日志/APM 统计。\n\n• 症状：懒加载在接口层报错。检查：实体是否在事务外被序列化；改为 DTO 投影。\n\n• 症状：高并发下大量获取连接超时。检查：连接池上限、慢查询占用、连接泄漏。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在课程社区 API 从单文件 Controller 长成可交付服务里，本章的场景是：ORM 让增删改查更快，也会隐藏 N+1、懒加载和事务失效。要能看懂它生成的 SQL，知道什么时候该手写查询。\n\n本章要交付的是：为一个一对多关系写出 fetch join 查询，并用 SQL 日志证明查询次数从 N+1 降到 1。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：ORM 的批量抓取策略因框架/版本不同；`JOIN FETCH` 可能放大结果集；连接池上限必须小于数据库 max_connections。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：构造一个只读事务调用，确认没有写入；再故意在只读事务里写，记录数据库报错。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "连接池不是越大越好：池大小应匹配数据库连接上限和请求并发，超时与泄漏检测必须配置。",
            "能独立解释「连接池与超时」的输入、输出和失败条件。",
            "失败时先检查：症状：列表接口越来越慢。",
            "交付证据：构造一个只读事务调用，确认没有写入；再故意在只读事务里写，记录数据库报错。"
          ],
          "practice": "完成本课验证：构造一个只读事务调用，确认没有写入；再故意在只读事务里写，记录数据库报错。 把命令、输出和失败提示写进 README 或测试。"
        }
      ],
      "precision": {
        "thesis": "Repository 把查询语言隔离在持久化层；ORM 不是“免 SQL”，N+1、懒加载、事务传播和连接池才是它真正的成本中心。",
        "goals": [
          "能解释本章核心：Repository 把查询语言隔离在持久化层；ORM 不是“免 SQL”，N+1、懒加载、事务传播和连接池才是它真正的成本中心。",
          "能跑通最小验证：打开 SQL 日志，请求一个带关联的列表接口，数出实际 SQL 条数；再用 fetch join 重跑，比较条数。",
          "能定位一类失败：SQL 条数是否随行数增长（N+1），用日志/APM 统计。",
          "能交付章节产物：为一个一对多关系写出 fetch join 查询，并用 SQL 日志证明查询次数从 N+1 降到 1。"
        ],
        "rules": [
          "Repository 接口按用例暴露查询方法，不暴露 Query 对象；实现可以是 ORM、JPA、MyBatis 或原生 SQL。",
          "实体映射要明确字段、类型、空值、索引；懒加载在事务外访问会抛 LazyInitializationException，接口层应只返回 DTO。",
          "N+1 是一次查询带出 N 条关联，再对每条关联发一次查询；用 fetch join、EntityGraph 或批量查询消除，不要靠日志“看起来快”。",
          "事务传播决定多个 service 调用是否共用事务；只读事务可以优化，但不要假设所有数据库都支持。"
        ],
        "errors": [
          "症状：列表接口越来越慢。检查：SQL 条数是否随行数增长（N+1），用日志/APM 统计。",
          "症状：懒加载在接口层报错。检查：实体是否在事务外被序列化；改为 DTO 投影。",
          "症状：高并发下大量获取连接超时。检查：连接池上限、慢查询占用、连接泄漏。"
        ],
        "boundary": "ORM 的批量抓取策略因框架/版本不同；`JOIN FETCH` 可能放大结果集；连接池上限必须小于数据库 max_connections。",
        "code": "",
        "output": "",
        "lang": ""
      }
    },
    {
      "id": "backend-ch06",
      "part": 3,
      "number": 6,
      "title": "登录、会话与中间件",
      "summary": "认证解决“你是谁”，授权解决“你能做什么”。后端要在每个入口统一识别用户，而不是让每个 Controller 自己解析 token。",
      "goals": [
        "能解释本章核心：登录不是“比对密码”，而是建立可撤销的身份会话。",
        "能跑通最小验证：用 bcrypt 生成一个哈希，确认同一密码两次哈希结果不同；再用错误密码验证失败。",
        "能定位一类失败：JWT 是否只在前端删除；服务端是否有撤销/短过期策略。",
        "能交付章节产物：实现一个认证过滤器，让 Controller 只能通过当前用户上下文取身份，并补一条 401 测试。"
      ],
      "source": "Spring Boot 3、FastAPI、REST 实践与生产服务经验",
      "lessons": [
        {
          "id": "backend-6-1",
          "title": "6.1 登录接口与密码哈希",
          "minutes": 40,
          "lead": "密码必须用慢哈希（bcrypt/Argon2id）并加盐；不要用 MD5/SHA1，也不要把明文密码写日志。",
          "source": "Spring Boot 3、FastAPI、REST 实践与生产服务经验",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "密码必须用慢哈希（bcrypt/Argon2id）并加盐；不要用 MD5/SHA1，也不要把明文密码写日志。\n\n本课位于本章第 1/5 个口径：上一课是「上一章的验收」，下一课是「Session / JWT 的选择」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "登录不是“比对密码”，而是建立可撤销的身份会话。密码哈希、会话存储、过滤器顺序、登出失效和多端策略，缺一项都会留下账户风险。\n\n这一层的典型代价是：把用户 ID 从请求参数里直接取，等于允许任何人冒充；身份必须来自可信 token 或 session。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "用 bcrypt 生成一个哈希，确认同一密码两次哈希结果不同；再用错误密码验证失败。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "@Component\nclass AuthFilter extends OncePerRequestFilter {\n  protected void doFilterInternal(HttpServletRequest req, HttpServletResponse res, FilterChain chain) {\n    String token = req.getHeader(\"Authorization\");\n    CurrentUser user = tokens.verify(token);\n    UserContext.set(user);\n    try { chain.doFilter(req, res); } finally { UserContext.clear(); }\n  }\n}",
              "output": "Authorization: Bearer <token> → UserContext.userId=42\n无效 token → 401 {\"code\":\"UNAUTHENTICATED\"}",
              "tip": "把用户 ID 从请求参数里直接取，等于允许任何人冒充；身份必须来自可信 token 或 session。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：退出登录后旧 token 还能用。检查：JWT 是否只在前端删除；服务端是否有撤销/短过期策略。\n\n• 症状：所有接口都 401。检查：过滤器顺序、Authorization 头格式、token 公钥/密钥是否匹配。\n\n• 症状：普通用户能看别人数据。检查：是否只校验角色未校验资源 owner；补资源级授权。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在课程社区 API 从单文件 Controller 长成可交付服务里，本章的场景是：认证解决“你是谁”，授权解决“你能做什么”。后端要在每个入口统一识别用户，而不是让每个 Controller 自己解析 token。\n\n本章要交付的是：实现一个认证过滤器，让 Controller 只能通过当前用户上下文取身份，并补一条 401 测试。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：JWT 不是加密，只是签名；access token 放 localStorage 有 XSS 风险；SameSite 不能替代 CSRF token 的全部场景。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：用 bcrypt 生成一个哈希，确认同一密码两次哈希结果不同；再用错误密码验证失败。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "密码必须用慢哈希（bcrypt/Argon2id）并加盐；不要用 MD5/SHA1，也不要把明文密码写日志。",
            "能独立解释「登录接口与密码哈希」的输入、输出和失败条件。",
            "失败时先检查：症状：退出登录后旧 token 还能用。",
            "交付证据：用 bcrypt 生成一个哈希，确认同一密码两次哈希结果不同；再用错误密码验证失败。"
          ],
          "practice": "完成本课验证：用 bcrypt 生成一个哈希，确认同一密码两次哈希结果不同；再用错误密码验证失败。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "backend-6-2",
          "title": "6.2 Session / JWT 的选择",
          "minutes": 45,
          "lead": "Session 把状态放服务端，JWT 把状态放令牌；Session 易撤销但需要共享存储，JWT 无状态但撤销需要黑名单/版本号。",
          "source": "Spring Boot 3、FastAPI、REST 实践与生产服务经验",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "Session 把状态放服务端，JWT 把状态放令牌；Session 易撤销但需要共享存储，JWT 无状态但撤销需要黑名单/版本号。\n\n本课位于本章第 2/5 个口径：上一课是「登录接口与密码哈希」，下一课是「过滤器与拦截器」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "登录不是“比对密码”，而是建立可撤销的身份会话。密码哈希、会话存储、过滤器顺序、登出失效和多端策略，缺一项都会留下账户风险。\n\n这一层的典型代价是：把用户 ID 从请求参数里直接取，等于允许任何人冒充；身份必须来自可信 token 或 session。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "登录后检查响应是否设置 HttpOnly、Secure、SameSite 的 Cookie；用 DevTools 确认 JS 读不到。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "@Component\nclass AuthFilter extends OncePerRequestFilter {\n  protected void doFilterInternal(HttpServletRequest req, HttpServletResponse res, FilterChain chain) {\n    String token = req.getHeader(\"Authorization\");\n    CurrentUser user = tokens.verify(token);\n    UserContext.set(user);\n    try { chain.doFilter(req, res); } finally { UserContext.clear(); }\n  }\n}",
              "output": "Authorization: Bearer <token> → UserContext.userId=42\n无效 token → 401 {\"code\":\"UNAUTHENTICATED\"}",
              "tip": "把用户 ID 从请求参数里直接取，等于允许任何人冒充；身份必须来自可信 token 或 session。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：退出登录后旧 token 还能用。检查：JWT 是否只在前端删除；服务端是否有撤销/短过期策略。\n\n• 症状：所有接口都 401。检查：过滤器顺序、Authorization 头格式、token 公钥/密钥是否匹配。\n\n• 症状：普通用户能看别人数据。检查：是否只校验角色未校验资源 owner；补资源级授权。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在课程社区 API 从单文件 Controller 长成可交付服务里，本章的场景是：认证解决“你是谁”，授权解决“你能做什么”。后端要在每个入口统一识别用户，而不是让每个 Controller 自己解析 token。\n\n本章要交付的是：实现一个认证过滤器，让 Controller 只能通过当前用户上下文取身份，并补一条 401 测试。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：JWT 不是加密，只是签名；access token 放 localStorage 有 XSS 风险；SameSite 不能替代 CSRF token 的全部场景。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：登录后检查响应是否设置 HttpOnly、Secure、SameSite 的 Cookie；用 DevTools 确认 JS 读不到。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "Session 把状态放服务端，JWT 把状态放令牌；Session 易撤销但需要共享存储，JWT 无状态但撤销需要黑名单/版本号。",
            "能独立解释「Session / JWT 的选择」的输入、输出和失败条件。",
            "失败时先检查：症状：退出登录后旧 token 还能用。",
            "交付证据：登录后检查响应是否设置 HttpOnly、Secure、SameSite 的 Cookie；用 DevTools 确认 JS 读不到。"
          ],
          "practice": "完成本课验证：登录后检查响应是否设置 HttpOnly、Secure、SameSite 的 Cookie；用 DevTools 确认 JS 读不到。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "backend-6-3",
          "title": "6.3 过滤器与拦截器",
          "minutes": 50,
          "lead": "过滤器/拦截器顺序决定认证是否生效：先解析 token，再注入用户上下文，最后做授权；顺序错了会出现“匿名也能访问”。",
          "source": "Spring Boot 3、FastAPI、REST 实践与生产服务经验",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "过滤器/拦截器顺序决定认证是否生效：先解析 token，再注入用户上下文，最后做授权；顺序错了会出现“匿名也能访问”。\n\n本课位于本章第 3/5 个口径：上一课是「Session / JWT 的选择」，下一课是「当前用户上下文」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "登录不是“比对密码”，而是建立可撤销的身份会话。密码哈希、会话存储、过滤器顺序、登出失效和多端策略，缺一项都会留下账户风险。\n\n这一层的典型代价是：把用户 ID 从请求参数里直接取，等于允许任何人冒充；身份必须来自可信 token 或 session。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "把认证过滤器顺序调后，验证匿名请求是否能访问受保护接口；恢复顺序后复测 401。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "@Component\nclass AuthFilter extends OncePerRequestFilter {\n  protected void doFilterInternal(HttpServletRequest req, HttpServletResponse res, FilterChain chain) {\n    String token = req.getHeader(\"Authorization\");\n    CurrentUser user = tokens.verify(token);\n    UserContext.set(user);\n    try { chain.doFilter(req, res); } finally { UserContext.clear(); }\n  }\n}",
              "output": "Authorization: Bearer <token> → UserContext.userId=42\n无效 token → 401 {\"code\":\"UNAUTHENTICATED\"}",
              "tip": "把用户 ID 从请求参数里直接取，等于允许任何人冒充；身份必须来自可信 token 或 session。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：退出登录后旧 token 还能用。检查：JWT 是否只在前端删除；服务端是否有撤销/短过期策略。\n\n• 症状：所有接口都 401。检查：过滤器顺序、Authorization 头格式、token 公钥/密钥是否匹配。\n\n• 症状：普通用户能看别人数据。检查：是否只校验角色未校验资源 owner；补资源级授权。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在课程社区 API 从单文件 Controller 长成可交付服务里，本章的场景是：认证解决“你是谁”，授权解决“你能做什么”。后端要在每个入口统一识别用户，而不是让每个 Controller 自己解析 token。\n\n本章要交付的是：实现一个认证过滤器，让 Controller 只能通过当前用户上下文取身份，并补一条 401 测试。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：JWT 不是加密，只是签名；access token 放 localStorage 有 XSS 风险；SameSite 不能替代 CSRF token 的全部场景。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：把认证过滤器顺序调后，验证匿名请求是否能访问受保护接口；恢复顺序后复测 401。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "过滤器/拦截器顺序决定认证是否生效：先解析 token，再注入用户上下文，最后做授权；顺序错了会出现“匿名也能访问”。",
            "能独立解释「过滤器与拦截器」的输入、输出和失败条件。",
            "失败时先检查：症状：退出登录后旧 token 还能用。",
            "交付证据：把认证过滤器顺序调后，验证匿名请求是否能访问受保护接口；恢复顺序后复测 401。"
          ],
          "practice": "完成本课验证：把认证过滤器顺序调后，验证匿名请求是否能访问受保护接口；恢复顺序后复测 401。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "backend-6-4",
          "title": "6.4 当前用户上下文",
          "minutes": 40,
          "lead": "当前用户上下文应从认证结果注入，不能相信请求体里的 userId；资源级权限还要检查 owner，而不只是角色。",
          "source": "Spring Boot 3、FastAPI、REST 实践与生产服务经验",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "当前用户上下文应从认证结果注入，不能相信请求体里的 userId；资源级权限还要检查 owner，而不只是角色。\n\n本课位于本章第 4/5 个口径：上一课是「过滤器与拦截器」，下一课是「登出、失效与多端」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "登录不是“比对密码”，而是建立可撤销的身份会话。密码哈希、会话存储、过滤器顺序、登出失效和多端策略，缺一项都会留下账户风险。\n\n这一层的典型代价是：把用户 ID 从请求参数里直接取，等于允许任何人冒充；身份必须来自可信 token 或 session。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "构造一个普通用户访问他人课程进度，确认返回 403 而不是 200；再检查 owner 校验。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "@Component\nclass AuthFilter extends OncePerRequestFilter {\n  protected void doFilterInternal(HttpServletRequest req, HttpServletResponse res, FilterChain chain) {\n    String token = req.getHeader(\"Authorization\");\n    CurrentUser user = tokens.verify(token);\n    UserContext.set(user);\n    try { chain.doFilter(req, res); } finally { UserContext.clear(); }\n  }\n}",
              "output": "Authorization: Bearer <token> → UserContext.userId=42\n无效 token → 401 {\"code\":\"UNAUTHENTICATED\"}",
              "tip": "把用户 ID 从请求参数里直接取，等于允许任何人冒充；身份必须来自可信 token 或 session。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：退出登录后旧 token 还能用。检查：JWT 是否只在前端删除；服务端是否有撤销/短过期策略。\n\n• 症状：所有接口都 401。检查：过滤器顺序、Authorization 头格式、token 公钥/密钥是否匹配。\n\n• 症状：普通用户能看别人数据。检查：是否只校验角色未校验资源 owner；补资源级授权。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在课程社区 API 从单文件 Controller 长成可交付服务里，本章的场景是：认证解决“你是谁”，授权解决“你能做什么”。后端要在每个入口统一识别用户，而不是让每个 Controller 自己解析 token。\n\n本章要交付的是：实现一个认证过滤器，让 Controller 只能通过当前用户上下文取身份，并补一条 401 测试。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：JWT 不是加密，只是签名；access token 放 localStorage 有 XSS 风险；SameSite 不能替代 CSRF token 的全部场景。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：构造一个普通用户访问他人课程进度，确认返回 403 而不是 200；再检查 owner 校验。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "当前用户上下文应从认证结果注入，不能相信请求体里的 userId；资源级权限还要检查 owner，而不只是角色。",
            "能独立解释「当前用户上下文」的输入、输出和失败条件。",
            "失败时先检查：症状：退出登录后旧 token 还能用。",
            "交付证据：构造一个普通用户访问他人课程进度，确认返回 403 而不是 200；再检查 owner 校验。"
          ],
          "practice": "完成本课验证：构造一个普通用户访问他人课程进度，确认返回 403 而不是 200；再检查 owner 校验。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "backend-6-5",
          "title": "6.5 登出、失效与多端",
          "minutes": 45,
          "lead": "登出要真正失效：Session 删除服务端记录，JWT 缩短 access 过期并撤销 refresh；多端登录要能按设备撤销。",
          "source": "Spring Boot 3、FastAPI、REST 实践与生产服务经验",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "登出要真正失效：Session 删除服务端记录，JWT 缩短 access 过期并撤销 refresh；多端登录要能按设备撤销。\n\n本课位于本章第 5/5 个口径：上一课是「当前用户上下文」，下一课是「下一章的综合任务」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "登录不是“比对密码”，而是建立可撤销的身份会话。密码哈希、会话存储、过滤器顺序、登出失效和多端策略，缺一项都会留下账户风险。\n\n这一层的典型代价是：把用户 ID 从请求参数里直接取，等于允许任何人冒充；身份必须来自可信 token 或 session。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "调用登出后重放旧 access token，确认在预期窗口内失效；记录 refresh 是否被撤销。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "@Component\nclass AuthFilter extends OncePerRequestFilter {\n  protected void doFilterInternal(HttpServletRequest req, HttpServletResponse res, FilterChain chain) {\n    String token = req.getHeader(\"Authorization\");\n    CurrentUser user = tokens.verify(token);\n    UserContext.set(user);\n    try { chain.doFilter(req, res); } finally { UserContext.clear(); }\n  }\n}",
              "output": "Authorization: Bearer <token> → UserContext.userId=42\n无效 token → 401 {\"code\":\"UNAUTHENTICATED\"}",
              "tip": "把用户 ID 从请求参数里直接取，等于允许任何人冒充；身份必须来自可信 token 或 session。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：退出登录后旧 token 还能用。检查：JWT 是否只在前端删除；服务端是否有撤销/短过期策略。\n\n• 症状：所有接口都 401。检查：过滤器顺序、Authorization 头格式、token 公钥/密钥是否匹配。\n\n• 症状：普通用户能看别人数据。检查：是否只校验角色未校验资源 owner；补资源级授权。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在课程社区 API 从单文件 Controller 长成可交付服务里，本章的场景是：认证解决“你是谁”，授权解决“你能做什么”。后端要在每个入口统一识别用户，而不是让每个 Controller 自己解析 token。\n\n本章要交付的是：实现一个认证过滤器，让 Controller 只能通过当前用户上下文取身份，并补一条 401 测试。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：JWT 不是加密，只是签名；access token 放 localStorage 有 XSS 风险；SameSite 不能替代 CSRF token 的全部场景。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：调用登出后重放旧 access token，确认在预期窗口内失效；记录 refresh 是否被撤销。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "登出要真正失效：Session 删除服务端记录，JWT 缩短 access 过期并撤销 refresh；多端登录要能按设备撤销。",
            "能独立解释「登出、失效与多端」的输入、输出和失败条件。",
            "失败时先检查：症状：退出登录后旧 token 还能用。",
            "交付证据：调用登出后重放旧 access token，确认在预期窗口内失效；记录 refresh 是否被撤销。"
          ],
          "practice": "完成本课验证：调用登出后重放旧 access token，确认在预期窗口内失效；记录 refresh 是否被撤销。 把命令、输出和失败提示写进 README 或测试。"
        }
      ],
      "precision": {
        "thesis": "登录不是“比对密码”，而是建立可撤销的身份会话。密码哈希、会话存储、过滤器顺序、登出失效和多端策略，缺一项都会留下账户风险。",
        "goals": [
          "能解释本章核心：登录不是“比对密码”，而是建立可撤销的身份会话。",
          "能跑通最小验证：用 bcrypt 生成一个哈希，确认同一密码两次哈希结果不同；再用错误密码验证失败。",
          "能定位一类失败：JWT 是否只在前端删除；服务端是否有撤销/短过期策略。",
          "能交付章节产物：实现一个认证过滤器，让 Controller 只能通过当前用户上下文取身份，并补一条 401 测试。"
        ],
        "rules": [
          "密码必须用慢哈希（bcrypt/Argon2id）并加盐；不要用 MD5/SHA1，也不要把明文密码写日志。",
          "Session 把状态放服务端，JWT 把状态放令牌；Session 易撤销但需要共享存储，JWT 无状态但撤销需要黑名单/版本号。",
          "过滤器/拦截器顺序决定认证是否生效：先解析 token，再注入用户上下文，最后做授权；顺序错了会出现“匿名也能访问”。",
          "当前用户上下文应从认证结果注入，不能相信请求体里的 userId；资源级权限还要检查 owner，而不只是角色。"
        ],
        "errors": [
          "症状：退出登录后旧 token 还能用。检查：JWT 是否只在前端删除；服务端是否有撤销/短过期策略。",
          "症状：所有接口都 401。检查：过滤器顺序、Authorization 头格式、token 公钥/密钥是否匹配。",
          "症状：普通用户能看别人数据。检查：是否只校验角色未校验资源 owner；补资源级授权。"
        ],
        "boundary": "JWT 不是加密，只是签名；access token 放 localStorage 有 XSS 风险；SameSite 不能替代 CSRF token 的全部场景。",
        "code": "",
        "output": "",
        "lang": ""
      }
    },
    {
      "id": "backend-ch07",
      "part": 4,
      "number": 7,
      "title": "分页、排序与查询契约",
      "summary": "分页不是 LIMIT 就完事。排序字段、每页上限、总数统计和游标分页都会影响性能与结果稳定性。",
      "goals": [
        "能解释本章核心：分页不是 `LIMIT/OFFSET` 一贴就完：排序稳定性、总数成本、越界页和游标一致性问题，决定列表在数据变化时是否可信。",
        "能跑通最小验证：请求 `page=1&size=20` 与 `page=50&size=20`，记录 SQL 扫描行数与响应时间。",
        "能定位一类失败：排序是否稳定唯一；offset 分页在数据变化时必然漂移。",
        "能交付章节产物：实现分页接口，限制 size 上限、校验排序字段，并写一条空结果和最后一页测试。"
      ],
      "source": "Spring Boot 3、FastAPI、REST 实践与生产服务经验",
      "lessons": [
        {
          "id": "backend-7-1",
          "title": "7.1 offset / limit 与页数",
          "minutes": 40,
          "lead": "offset/limit 适合后台小数据量；页码越深，数据库扫描越多。大列表优先用游标（keyset）分页。",
          "source": "Spring Boot 3、FastAPI、REST 实践与生产服务经验",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "offset/limit 适合后台小数据量；页码越深，数据库扫描越多。大列表优先用游标（keyset）分页。\n\n本课位于本章第 1/5 个口径：上一课是「上一章的验收」，下一课是「排序字段白名单」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "分页不是 `LIMIT/OFFSET` 一贴就完：排序稳定性、总数成本、越界页和游标一致性问题，决定列表在数据变化时是否可信。\n\n这一层的典型代价是：让前端传任意 sort 字段会拼出非法 SQL 或慢查询；排序字段必须白名单。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "请求 `page=1&size=20` 与 `page=50&size=20`，记录 SQL 扫描行数与响应时间。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "@GetMapping\nPage<CourseView> list(\n  @RequestParam(defaultValue = \"0\") @Max(1000) int page,\n  @RequestParam(defaultValue = \"20\") @Max(100) int size,\n  @RequestParam(defaultValue = \"createdAt,desc\") String sort\n) {\n  return service.list(PageRequest.of(page, size, Sort.by(parse(sort))));\n}",
              "output": "GET /api/courses?page=0&size=20&sort=createdAt,desc → 200\n{\"content\":[...],\"totalElements\":58,\"totalPages\":3}",
              "tip": "让前端传任意 sort 字段会拼出非法 SQL 或慢查询；排序字段必须白名单。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：翻页时重复/漏数据。检查：排序是否稳定唯一；offset 分页在数据变化时必然漂移。\n\n• 症状：深分页越来越慢。检查：offset 是否很大；改游标或限制最大页。\n\n• 症状：总数接口拖慢列表。检查：是否每次 count(*)，能否用近似或缓存。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在课程社区 API 从单文件 Controller 长成可交付服务里，本章的场景是：分页不是 LIMIT 就完事。排序字段、每页上限、总数统计和游标分页都会影响性能与结果稳定性。\n\n本章要交付的是：实现分页接口，限制 size 上限、校验排序字段，并写一条空结果和最后一页测试。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：不同数据库的游标语法不同；`LIMIT` 上限要限制；总数与列表不在同一事务时可能不一致。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：请求 `page=1&size=20` 与 `page=50&size=20`，记录 SQL 扫描行数与响应时间。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "offset/limit 适合后台小数据量；页码越深，数据库扫描越多。",
            "能独立解释「offset / limit 与页数」的输入、输出和失败条件。",
            "失败时先检查：症状：翻页时重复/漏数据。",
            "交付证据：请求 `page=1&size=20` 与 `page=50&size=20`，记录 SQL 扫描行数与响应时间。"
          ],
          "practice": "完成本课验证：请求 `page=1&size=20` 与 `page=50&size=20`，记录 SQL 扫描行数与响应时间。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "backend-7-2",
          "title": "7.2 排序字段白名单",
          "minutes": 45,
          "lead": "排序字段必须白名单，否则用户可以按任意列排序，甚至注入 SQL；默认排序要稳定，通常加 id 作为最后 tie-breaker。",
          "source": "Spring Boot 3、FastAPI、REST 实践与生产服务经验",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "排序字段必须白名单，否则用户可以按任意列排序，甚至注入 SQL；默认排序要稳定，通常加 id 作为最后 tie-breaker。\n\n本课位于本章第 2/5 个口径：上一课是「offset / limit 与页数」，下一课是「总数与近似总数」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "分页不是 `LIMIT/OFFSET` 一贴就完：排序稳定性、总数成本、越界页和游标一致性问题，决定列表在数据变化时是否可信。\n\n这一层的典型代价是：让前端传任意 sort 字段会拼出非法 SQL 或慢查询；排序字段必须白名单。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "尝试 `sort=price;DROP TABLE`，确认服务端拒绝；再用合法字段排序。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "@GetMapping\nPage<CourseView> list(\n  @RequestParam(defaultValue = \"0\") @Max(1000) int page,\n  @RequestParam(defaultValue = \"20\") @Max(100) int size,\n  @RequestParam(defaultValue = \"createdAt,desc\") String sort\n) {\n  return service.list(PageRequest.of(page, size, Sort.by(parse(sort))));\n}",
              "output": "GET /api/courses?page=0&size=20&sort=createdAt,desc → 200\n{\"content\":[...],\"totalElements\":58,\"totalPages\":3}",
              "tip": "让前端传任意 sort 字段会拼出非法 SQL 或慢查询；排序字段必须白名单。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：翻页时重复/漏数据。检查：排序是否稳定唯一；offset 分页在数据变化时必然漂移。\n\n• 症状：深分页越来越慢。检查：offset 是否很大；改游标或限制最大页。\n\n• 症状：总数接口拖慢列表。检查：是否每次 count(*)，能否用近似或缓存。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在课程社区 API 从单文件 Controller 长成可交付服务里，本章的场景是：分页不是 LIMIT 就完事。排序字段、每页上限、总数统计和游标分页都会影响性能与结果稳定性。\n\n本章要交付的是：实现分页接口，限制 size 上限、校验排序字段，并写一条空结果和最后一页测试。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：不同数据库的游标语法不同；`LIMIT` 上限要限制；总数与列表不在同一事务时可能不一致。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：尝试 `sort=price;DROP TABLE`，确认服务端拒绝；再用合法字段排序。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "排序字段必须白名单，否则用户可以按任意列排序，甚至注入 SQL；默认排序要稳定，通常加 id 作为最后 tie-breaker。",
            "能独立解释「排序字段白名单」的输入、输出和失败条件。",
            "失败时先检查：症状：翻页时重复/漏数据。",
            "交付证据：尝试 `sort=price;DROP TABLE`，确认服务端拒绝；再用合法字段排序。"
          ],
          "practice": "完成本课验证：尝试 `sort=price;DROP TABLE`，确认服务端拒绝；再用合法字段排序。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "backend-7-3",
          "title": "7.3 总数与近似总数",
          "minutes": 50,
          "lead": "总数查询可能比列表查询更贵；可以返回精确总数、近似总数或“是否有下一页”，并在契约里写清楚。",
          "source": "Spring Boot 3、FastAPI、REST 实践与生产服务经验",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "总数查询可能比列表查询更贵；可以返回精确总数、近似总数或“是否有下一页”，并在契约里写清楚。\n\n本课位于本章第 3/5 个口径：上一课是「排序字段白名单」，下一课是「游标分页」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "分页不是 `LIMIT/OFFSET` 一贴就完：排序稳定性、总数成本、越界页和游标一致性问题，决定列表在数据变化时是否可信。\n\n这一层的典型代价是：让前端传任意 sort 字段会拼出非法 SQL 或慢查询；排序字段必须白名单。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "构造两条价格相同的课程，确认默认排序有 id tie-breaker，翻页不重复/不丢行。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "@GetMapping\nPage<CourseView> list(\n  @RequestParam(defaultValue = \"0\") @Max(1000) int page,\n  @RequestParam(defaultValue = \"20\") @Max(100) int size,\n  @RequestParam(defaultValue = \"createdAt,desc\") String sort\n) {\n  return service.list(PageRequest.of(page, size, Sort.by(parse(sort))));\n}",
              "output": "GET /api/courses?page=0&size=20&sort=createdAt,desc → 200\n{\"content\":[...],\"totalElements\":58,\"totalPages\":3}",
              "tip": "让前端传任意 sort 字段会拼出非法 SQL 或慢查询；排序字段必须白名单。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：翻页时重复/漏数据。检查：排序是否稳定唯一；offset 分页在数据变化时必然漂移。\n\n• 症状：深分页越来越慢。检查：offset 是否很大；改游标或限制最大页。\n\n• 症状：总数接口拖慢列表。检查：是否每次 count(*)，能否用近似或缓存。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在课程社区 API 从单文件 Controller 长成可交付服务里，本章的场景是：分页不是 LIMIT 就完事。排序字段、每页上限、总数统计和游标分页都会影响性能与结果稳定性。\n\n本章要交付的是：实现分页接口，限制 size 上限、校验排序字段，并写一条空结果和最后一页测试。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：不同数据库的游标语法不同；`LIMIT` 上限要限制；总数与列表不在同一事务时可能不一致。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：构造两条价格相同的课程，确认默认排序有 id tie-breaker，翻页不重复/不丢行。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "总数查询可能比列表查询更贵；可以返回精确总数、近似总数或“是否有下一页”，并在契约里写清楚。",
            "能独立解释「总数与近似总数」的输入、输出和失败条件。",
            "失败时先检查：症状：翻页时重复/漏数据。",
            "交付证据：构造两条价格相同的课程，确认默认排序有 id tie-breaker，翻页不重复/不丢行。"
          ],
          "practice": "完成本课验证：构造两条价格相同的课程，确认默认排序有 id tie-breaker，翻页不重复/不丢行。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "backend-7-4",
          "title": "7.4 游标分页",
          "minutes": 40,
          "lead": "游标分页把上一页最后一条的排序键编码成 cursor；数据插入/删除时不会像 offset 那样跳行，但需要稳定唯一排序键。",
          "source": "Spring Boot 3、FastAPI、REST 实践与生产服务经验",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "游标分页把上一页最后一条的排序键编码成 cursor；数据插入/删除时不会像 offset 那样跳行，但需要稳定唯一排序键。\n\n本课位于本章第 4/5 个口径：上一课是「总数与近似总数」，下一课是「空结果与边界页」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "分页不是 `LIMIT/OFFSET` 一贴就完：排序稳定性、总数成本、越界页和游标一致性问题，决定列表在数据变化时是否可信。\n\n这一层的典型代价是：让前端传任意 sort 字段会拼出非法 SQL 或慢查询；排序字段必须白名单。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "用游标接口取第一页，记录最后一条的排序键；插入一条新数据后再取下一页，确认不跳行。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "@GetMapping\nPage<CourseView> list(\n  @RequestParam(defaultValue = \"0\") @Max(1000) int page,\n  @RequestParam(defaultValue = \"20\") @Max(100) int size,\n  @RequestParam(defaultValue = \"createdAt,desc\") String sort\n) {\n  return service.list(PageRequest.of(page, size, Sort.by(parse(sort))));\n}",
              "output": "GET /api/courses?page=0&size=20&sort=createdAt,desc → 200\n{\"content\":[...],\"totalElements\":58,\"totalPages\":3}",
              "tip": "让前端传任意 sort 字段会拼出非法 SQL 或慢查询；排序字段必须白名单。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：翻页时重复/漏数据。检查：排序是否稳定唯一；offset 分页在数据变化时必然漂移。\n\n• 症状：深分页越来越慢。检查：offset 是否很大；改游标或限制最大页。\n\n• 症状：总数接口拖慢列表。检查：是否每次 count(*)，能否用近似或缓存。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在课程社区 API 从单文件 Controller 长成可交付服务里，本章的场景是：分页不是 LIMIT 就完事。排序字段、每页上限、总数统计和游标分页都会影响性能与结果稳定性。\n\n本章要交付的是：实现分页接口，限制 size 上限、校验排序字段，并写一条空结果和最后一页测试。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：不同数据库的游标语法不同；`LIMIT` 上限要限制；总数与列表不在同一事务时可能不一致。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：用游标接口取第一页，记录最后一条的排序键；插入一条新数据后再取下一页，确认不跳行。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "游标分页把上一页最后一条的排序键编码成 cursor；数据插入/删除时不会像 offset 那样跳行，但需要稳定唯一排序键。",
            "能独立解释「游标分页」的输入、输出和失败条件。",
            "失败时先检查：症状：翻页时重复/漏数据。",
            "交付证据：用游标接口取第一页，记录最后一条的排序键；插入一条新数据后再取下一页，确认不跳行。"
          ],
          "practice": "完成本课验证：用游标接口取第一页，记录最后一条的排序键；插入一条新数据后再取下一页，确认不跳行。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "backend-7-5",
          "title": "7.5 空结果与边界页",
          "minutes": 45,
          "lead": "空结果、最后一页、超出范围页要有明确响应：空数组 + hasNext=false，而不是 500 或重复最后一页。",
          "source": "Spring Boot 3、FastAPI、REST 实践与生产服务经验",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "空结果、最后一页、超出范围页要有明确响应：空数组 + hasNext=false，而不是 500 或重复最后一页。\n\n本课位于本章第 5/5 个口径：上一课是「游标分页」，下一课是「下一章的综合任务」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "分页不是 `LIMIT/OFFSET` 一贴就完：排序稳定性、总数成本、越界页和游标一致性问题，决定列表在数据变化时是否可信。\n\n这一层的典型代价是：让前端传任意 sort 字段会拼出非法 SQL 或慢查询；排序字段必须白名单。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "请求超出范围的页，确认返回空数组与 hasNext=false，而不是报错。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "@GetMapping\nPage<CourseView> list(\n  @RequestParam(defaultValue = \"0\") @Max(1000) int page,\n  @RequestParam(defaultValue = \"20\") @Max(100) int size,\n  @RequestParam(defaultValue = \"createdAt,desc\") String sort\n) {\n  return service.list(PageRequest.of(page, size, Sort.by(parse(sort))));\n}",
              "output": "GET /api/courses?page=0&size=20&sort=createdAt,desc → 200\n{\"content\":[...],\"totalElements\":58,\"totalPages\":3}",
              "tip": "让前端传任意 sort 字段会拼出非法 SQL 或慢查询；排序字段必须白名单。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：翻页时重复/漏数据。检查：排序是否稳定唯一；offset 分页在数据变化时必然漂移。\n\n• 症状：深分页越来越慢。检查：offset 是否很大；改游标或限制最大页。\n\n• 症状：总数接口拖慢列表。检查：是否每次 count(*)，能否用近似或缓存。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在课程社区 API 从单文件 Controller 长成可交付服务里，本章的场景是：分页不是 LIMIT 就完事。排序字段、每页上限、总数统计和游标分页都会影响性能与结果稳定性。\n\n本章要交付的是：实现分页接口，限制 size 上限、校验排序字段，并写一条空结果和最后一页测试。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：不同数据库的游标语法不同；`LIMIT` 上限要限制；总数与列表不在同一事务时可能不一致。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：请求超出范围的页，确认返回空数组与 hasNext=false，而不是报错。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "空结果、最后一页、超出范围页要有明确响应：空数组 + hasNext=false，而不是 500 或重复最后一页。",
            "能独立解释「空结果与边界页」的输入、输出和失败条件。",
            "失败时先检查：症状：翻页时重复/漏数据。",
            "交付证据：请求超出范围的页，确认返回空数组与 hasNext=false，而不是报错。"
          ],
          "practice": "完成本课验证：请求超出范围的页，确认返回空数组与 hasNext=false，而不是报错。 把命令、输出和失败提示写进 README 或测试。"
        }
      ],
      "precision": {
        "thesis": "分页不是 `LIMIT/OFFSET` 一贴就完：排序稳定性、总数成本、越界页和游标一致性问题，决定列表在数据变化时是否可信。",
        "goals": [
          "能解释本章核心：分页不是 `LIMIT/OFFSET` 一贴就完：排序稳定性、总数成本、越界页和游标一致性问题，决定列表在数据变化时是否可信。",
          "能跑通最小验证：请求 `page=1&size=20` 与 `page=50&size=20`，记录 SQL 扫描行数与响应时间。",
          "能定位一类失败：排序是否稳定唯一；offset 分页在数据变化时必然漂移。",
          "能交付章节产物：实现分页接口，限制 size 上限、校验排序字段，并写一条空结果和最后一页测试。"
        ],
        "rules": [
          "offset/limit 适合后台小数据量；页码越深，数据库扫描越多。",
          "排序字段必须白名单，否则用户可以按任意列排序，甚至注入 SQL；默认排序要稳定，通常加 id 作为最后 tie-breaker。",
          "总数查询可能比列表查询更贵；可以返回精确总数、近似总数或“是否有下一页”，并在契约里写清楚。",
          "游标分页把上一页最后一条的排序键编码成 cursor；数据插入/删除时不会像 offset 那样跳行，但需要稳定唯一排序键。"
        ],
        "errors": [
          "症状：翻页时重复/漏数据。检查：排序是否稳定唯一；offset 分页在数据变化时必然漂移。",
          "症状：深分页越来越慢。检查：offset 是否很大；改游标或限制最大页。",
          "症状：总数接口拖慢列表。检查：是否每次 count(*)，能否用近似或缓存。"
        ],
        "boundary": "不同数据库的游标语法不同；`LIMIT` 上限要限制；总数与列表不在同一事务时可能不一致。",
        "code": "",
        "output": "",
        "lang": ""
      }
    },
    {
      "id": "backend-ch08",
      "part": 4,
      "number": 8,
      "title": "文件上传与对象存储",
      "summary": "上传不是把文件写进项目目录。要做大小限制、类型校验、随机文件名、对象存储、访问控制和清理策略。",
      "goals": [
        "能解释本章核心：上传是“不可信字节进入系统”的入口：大小、类型、内容、存储位置和访问权限，每一层都要校验。",
        "能跑通最小验证：用一个 10MB 文件和 1KB 文件分别上传，确认服务端大小限制生效并返回 413。",
        "能定位一类失败：是否把整个 multipart 读进内存；改流式并限制大小。",
        "能交付章节产物：实现一个 10MB 限制的图片上传，返回短期签名 URL，并写出恶意文件的拒绝用例。"
      ],
      "source": "Spring Boot 3、FastAPI、REST 实践与生产服务经验",
      "lessons": [
        {
          "id": "backend-8-1",
          "title": "8.1 multipart 请求与大小限制",
          "minutes": 40,
          "lead": "multipart 请求由 boundary 分隔多个 part；服务端要限制总大小、单文件大小和 part 数量，避免内存/磁盘耗尽。",
          "source": "Spring Boot 3、FastAPI、REST 实践与生产服务经验",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "multipart 请求由 boundary 分隔多个 part；服务端要限制总大小、单文件大小和 part 数量，避免内存/磁盘耗尽。\n\n本课位于本章第 1/5 个口径：上一课是「上一章的验收」，下一课是「MIME 与扩展名校验」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "上传是“不可信字节进入系统”的入口：大小、类型、内容、存储位置和访问权限，每一层都要校验。把文件当普通 JSON 字段处理，是最常见的错误。\n\n这一层的典型代价是：用原始文件名拼路径会导致路径穿越和覆盖；生成随机 key，并把文件类型和大小在服务端再校验一次。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "用一个 10MB 文件和 1KB 文件分别上传，确认服务端大小限制生效并返回 413。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "@PostMapping(\"/api/uploads\")\nUploadView upload(@RequestPart MultipartFile file) {\n  if (file.getSize() > 10 * 1024 * 1024) throw new BadRequest(\"FILE_TOO_LARGE\");\n  String key = storage.put(file.getBytes(), file.getContentType());\n  return new UploadView(key, storage.signedUrl(key, Duration.ofMinutes(10)));\n}",
              "output": "POST /api/uploads (multipart) → 201\n{\"key\":\"uploads/2026/11/abc.png\",\"url\":\"https://cdn.example.com/...?sig=...\"}",
              "tip": "用原始文件名拼路径会导致路径穿越和覆盖；生成随机 key，并把文件类型和大小在服务端再校验一次。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：上传大文件导致服务 OOM。检查：是否把整个 multipart 读进内存；改流式并限制大小。\n\n• 症状：伪装图片被接受。检查：是否只校验扩展名/Content-Type；补魔数或解码校验。\n\n• 症状：上传文件可被直接执行。检查：存储目录是否在 web 根、Content-Disposition 是否 inline、是否同源。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在课程社区 API 从单文件 Controller 长成可交付服务里，本章的场景是：上传不是把文件写进项目目录。要做大小限制、类型校验、随机文件名、对象存储、访问控制和清理策略。\n\n本章要交付的是：实现一个 10MB 限制的图片上传，返回短期签名 URL，并写出恶意文件的拒绝用例。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：不同对象存储的预签名参数不同；图片重编码会丢 EXIF；病毒扫描有延迟，扫描前不要公开访问。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：用一个 10MB 文件和 1KB 文件分别上传，确认服务端大小限制生效并返回 413。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "multipart 请求由 boundary 分隔多个 part；服务端要限制总大小、单文件大小和 part 数量，避免内存/磁盘耗尽。",
            "能独立解释「multipart 请求与大小限制」的输入、输出和失败条件。",
            "失败时先检查：症状：上传大文件导致服务 OOM。",
            "交付证据：用一个 10MB 文件和 1KB 文件分别上传，确认服务端大小限制生效并返回 413。"
          ],
          "practice": "完成本课验证：用一个 10MB 文件和 1KB 文件分别上传，确认服务端大小限制生效并返回 413。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "backend-8-2",
          "title": "8.2 MIME 与扩展名校验",
          "minutes": 45,
          "lead": "MIME 和扩展名都可伪造；必须读取文件头做魔数校验，并对图片做解码重编码，不能只信 Content-Type。",
          "source": "Spring Boot 3、FastAPI、REST 实践与生产服务经验",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "MIME 和扩展名都可伪造；必须读取文件头做魔数校验，并对图片做解码重编码，不能只信 Content-Type。\n\n本课位于本章第 2/5 个口径：上一课是「multipart 请求与大小限制」，下一课是「本地存储与对象存储」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "上传是“不可信字节进入系统”的入口：大小、类型、内容、存储位置和访问权限，每一层都要校验。把文件当普通 JSON 字段处理，是最常见的错误。\n\n这一层的典型代价是：用原始文件名拼路径会导致路径穿越和覆盖；生成随机 key，并把文件类型和大小在服务端再校验一次。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "把 `.exe` 改名为 `.png` 上传，确认魔数校验拒绝；再上传真实 PNG 验证通过。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "@PostMapping(\"/api/uploads\")\nUploadView upload(@RequestPart MultipartFile file) {\n  if (file.getSize() > 10 * 1024 * 1024) throw new BadRequest(\"FILE_TOO_LARGE\");\n  String key = storage.put(file.getBytes(), file.getContentType());\n  return new UploadView(key, storage.signedUrl(key, Duration.ofMinutes(10)));\n}",
              "output": "POST /api/uploads (multipart) → 201\n{\"key\":\"uploads/2026/11/abc.png\",\"url\":\"https://cdn.example.com/...?sig=...\"}",
              "tip": "用原始文件名拼路径会导致路径穿越和覆盖；生成随机 key，并把文件类型和大小在服务端再校验一次。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：上传大文件导致服务 OOM。检查：是否把整个 multipart 读进内存；改流式并限制大小。\n\n• 症状：伪装图片被接受。检查：是否只校验扩展名/Content-Type；补魔数或解码校验。\n\n• 症状：上传文件可被直接执行。检查：存储目录是否在 web 根、Content-Disposition 是否 inline、是否同源。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在课程社区 API 从单文件 Controller 长成可交付服务里，本章的场景是：上传不是把文件写进项目目录。要做大小限制、类型校验、随机文件名、对象存储、访问控制和清理策略。\n\n本章要交付的是：实现一个 10MB 限制的图片上传，返回短期签名 URL，并写出恶意文件的拒绝用例。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：不同对象存储的预签名参数不同；图片重编码会丢 EXIF；病毒扫描有延迟，扫描前不要公开访问。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：把 `.exe` 改名为 `.png` 上传，确认魔数校验拒绝；再上传真实 PNG 验证通过。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "MIME 和扩展名都可伪造；必须读取文件头做魔数校验，并对图片做解码重编码，不能只信 Content-Type。",
            "能独立解释「MIME 与扩展名校验」的输入、输出和失败条件。",
            "失败时先检查：症状：上传大文件导致服务 OOM。",
            "交付证据：把 `.exe` 改名为 `.png` 上传，确认魔数校验拒绝；再上传真实 PNG 验证通过。"
          ],
          "practice": "完成本课验证：把 `.exe` 改名为 `.png` 上传，确认魔数校验拒绝；再上传真实 PNG 验证通过。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "backend-8-3",
          "title": "8.3 本地存储与对象存储",
          "minutes": 50,
          "lead": "本地存储适合开发，生产应使用对象存储；文件名要随机化，保留原始名只作为元数据，避免路径穿越。",
          "source": "Spring Boot 3、FastAPI、REST 实践与生产服务经验",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "本地存储适合开发，生产应使用对象存储；文件名要随机化，保留原始名只作为元数据，避免路径穿越。\n\n本课位于本章第 3/5 个口径：上一课是「MIME 与扩展名校验」，下一课是「预签名 URL」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "上传是“不可信字节进入系统”的入口：大小、类型、内容、存储位置和访问权限，每一层都要校验。把文件当普通 JSON 字段处理，是最常见的错误。\n\n这一层的典型代价是：用原始文件名拼路径会导致路径穿越和覆盖；生成随机 key，并把文件类型和大小在服务端再校验一次。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "构造文件名 `../../etc/passwd`，确认存储层随机化文件名且不落到目标路径。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "@PostMapping(\"/api/uploads\")\nUploadView upload(@RequestPart MultipartFile file) {\n  if (file.getSize() > 10 * 1024 * 1024) throw new BadRequest(\"FILE_TOO_LARGE\");\n  String key = storage.put(file.getBytes(), file.getContentType());\n  return new UploadView(key, storage.signedUrl(key, Duration.ofMinutes(10)));\n}",
              "output": "POST /api/uploads (multipart) → 201\n{\"key\":\"uploads/2026/11/abc.png\",\"url\":\"https://cdn.example.com/...?sig=...\"}",
              "tip": "用原始文件名拼路径会导致路径穿越和覆盖；生成随机 key，并把文件类型和大小在服务端再校验一次。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：上传大文件导致服务 OOM。检查：是否把整个 multipart 读进内存；改流式并限制大小。\n\n• 症状：伪装图片被接受。检查：是否只校验扩展名/Content-Type；补魔数或解码校验。\n\n• 症状：上传文件可被直接执行。检查：存储目录是否在 web 根、Content-Disposition 是否 inline、是否同源。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在课程社区 API 从单文件 Controller 长成可交付服务里，本章的场景是：上传不是把文件写进项目目录。要做大小限制、类型校验、随机文件名、对象存储、访问控制和清理策略。\n\n本章要交付的是：实现一个 10MB 限制的图片上传，返回短期签名 URL，并写出恶意文件的拒绝用例。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：不同对象存储的预签名参数不同；图片重编码会丢 EXIF；病毒扫描有延迟，扫描前不要公开访问。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：构造文件名 `../../etc/passwd`，确认存储层随机化文件名且不落到目标路径。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "本地存储适合开发，生产应使用对象存储；文件名要随机化，保留原始名只作为元数据，避免路径穿越。",
            "能独立解释「本地存储与对象存储」的输入、输出和失败条件。",
            "失败时先检查：症状：上传大文件导致服务 OOM。",
            "交付证据：构造文件名 `../../etc/passwd`，确认存储层随机化文件名且不落到目标路径。"
          ],
          "practice": "完成本课验证：构造文件名 `../../etc/passwd`，确认存储层随机化文件名且不落到目标路径。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "backend-8-4",
          "title": "8.4 预签名 URL",
          "minutes": 40,
          "lead": "预签名 URL 让客户端直传对象存储，服务端只签发短期凭证；要限制方法、大小、内容和过期时间。",
          "source": "Spring Boot 3、FastAPI、REST 实践与生产服务经验",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "预签名 URL 让客户端直传对象存储，服务端只签发短期凭证；要限制方法、大小、内容和过期时间。\n\n本课位于本章第 4/5 个口径：上一课是「本地存储与对象存储」，下一课是「病毒扫描与清理」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "上传是“不可信字节进入系统”的入口：大小、类型、内容、存储位置和访问权限，每一层都要校验。把文件当普通 JSON 字段处理，是最常见的错误。\n\n这一层的典型代价是：用原始文件名拼路径会导致路径穿越和覆盖；生成随机 key，并把文件类型和大小在服务端再校验一次。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "生成一个预签名 PUT URL，用 curl 直传；确认过期后返回 403。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "@PostMapping(\"/api/uploads\")\nUploadView upload(@RequestPart MultipartFile file) {\n  if (file.getSize() > 10 * 1024 * 1024) throw new BadRequest(\"FILE_TOO_LARGE\");\n  String key = storage.put(file.getBytes(), file.getContentType());\n  return new UploadView(key, storage.signedUrl(key, Duration.ofMinutes(10)));\n}",
              "output": "POST /api/uploads (multipart) → 201\n{\"key\":\"uploads/2026/11/abc.png\",\"url\":\"https://cdn.example.com/...?sig=...\"}",
              "tip": "用原始文件名拼路径会导致路径穿越和覆盖；生成随机 key，并把文件类型和大小在服务端再校验一次。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：上传大文件导致服务 OOM。检查：是否把整个 multipart 读进内存；改流式并限制大小。\n\n• 症状：伪装图片被接受。检查：是否只校验扩展名/Content-Type；补魔数或解码校验。\n\n• 症状：上传文件可被直接执行。检查：存储目录是否在 web 根、Content-Disposition 是否 inline、是否同源。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在课程社区 API 从单文件 Controller 长成可交付服务里，本章的场景是：上传不是把文件写进项目目录。要做大小限制、类型校验、随机文件名、对象存储、访问控制和清理策略。\n\n本章要交付的是：实现一个 10MB 限制的图片上传，返回短期签名 URL，并写出恶意文件的拒绝用例。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：不同对象存储的预签名参数不同；图片重编码会丢 EXIF；病毒扫描有延迟，扫描前不要公开访问。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：生成一个预签名 PUT URL，用 curl 直传；确认过期后返回 403。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "预签名 URL 让客户端直传对象存储，服务端只签发短期凭证；要限制方法、大小、内容和过期时间。",
            "能独立解释「预签名 URL」的输入、输出和失败条件。",
            "失败时先检查：症状：上传大文件导致服务 OOM。",
            "交付证据：生成一个预签名 PUT URL，用 curl 直传；确认过期后返回 403。"
          ],
          "practice": "完成本课验证：生成一个预签名 PUT URL，用 curl 直传；确认过期后返回 403。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "backend-8-5",
          "title": "8.5 病毒扫描与清理",
          "minutes": 45,
          "lead": "上传后要扫描病毒/恶意内容，并设置清理策略；公开 bucket 会让未扫描文件直接被访问。",
          "source": "Spring Boot 3、FastAPI、REST 实践与生产服务经验",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "上传后要扫描病毒/恶意内容，并设置清理策略；公开 bucket 会让未扫描文件直接被访问。\n\n本课位于本章第 5/5 个口径：上一课是「预签名 URL」，下一课是「下一章的综合任务」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "上传是“不可信字节进入系统”的入口：大小、类型、内容、存储位置和访问权限，每一层都要校验。把文件当普通 JSON 字段处理，是最常见的错误。\n\n这一层的典型代价是：用原始文件名拼路径会导致路径穿越和覆盖；生成随机 key，并把文件类型和大小在服务端再校验一次。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "上传一个带脚本的 SVG，确认被拒绝或强制下载，不在同源直接渲染。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "@PostMapping(\"/api/uploads\")\nUploadView upload(@RequestPart MultipartFile file) {\n  if (file.getSize() > 10 * 1024 * 1024) throw new BadRequest(\"FILE_TOO_LARGE\");\n  String key = storage.put(file.getBytes(), file.getContentType());\n  return new UploadView(key, storage.signedUrl(key, Duration.ofMinutes(10)));\n}",
              "output": "POST /api/uploads (multipart) → 201\n{\"key\":\"uploads/2026/11/abc.png\",\"url\":\"https://cdn.example.com/...?sig=...\"}",
              "tip": "用原始文件名拼路径会导致路径穿越和覆盖；生成随机 key，并把文件类型和大小在服务端再校验一次。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：上传大文件导致服务 OOM。检查：是否把整个 multipart 读进内存；改流式并限制大小。\n\n• 症状：伪装图片被接受。检查：是否只校验扩展名/Content-Type；补魔数或解码校验。\n\n• 症状：上传文件可被直接执行。检查：存储目录是否在 web 根、Content-Disposition 是否 inline、是否同源。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在课程社区 API 从单文件 Controller 长成可交付服务里，本章的场景是：上传不是把文件写进项目目录。要做大小限制、类型校验、随机文件名、对象存储、访问控制和清理策略。\n\n本章要交付的是：实现一个 10MB 限制的图片上传，返回短期签名 URL，并写出恶意文件的拒绝用例。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：不同对象存储的预签名参数不同；图片重编码会丢 EXIF；病毒扫描有延迟，扫描前不要公开访问。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：上传一个带脚本的 SVG，确认被拒绝或强制下载，不在同源直接渲染。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "上传后要扫描病毒/恶意内容，并设置清理策略；公开 bucket 会让未扫描文件直接被访问。",
            "能独立解释「病毒扫描与清理」的输入、输出和失败条件。",
            "失败时先检查：症状：上传大文件导致服务 OOM。",
            "交付证据：上传一个带脚本的 SVG，确认被拒绝或强制下载，不在同源直接渲染。"
          ],
          "practice": "完成本课验证：上传一个带脚本的 SVG，确认被拒绝或强制下载，不在同源直接渲染。 把命令、输出和失败提示写进 README 或测试。"
        }
      ],
      "precision": {
        "thesis": "上传是“不可信字节进入系统”的入口：大小、类型、内容、存储位置和访问权限，每一层都要校验。把文件当普通 JSON 字段处理，是最常见的错误。",
        "goals": [
          "能解释本章核心：上传是“不可信字节进入系统”的入口：大小、类型、内容、存储位置和访问权限，每一层都要校验。",
          "能跑通最小验证：用一个 10MB 文件和 1KB 文件分别上传，确认服务端大小限制生效并返回 413。",
          "能定位一类失败：是否把整个 multipart 读进内存；改流式并限制大小。",
          "能交付章节产物：实现一个 10MB 限制的图片上传，返回短期签名 URL，并写出恶意文件的拒绝用例。"
        ],
        "rules": [
          "multipart 请求由 boundary 分隔多个 part；服务端要限制总大小、单文件大小和 part 数量，避免内存/磁盘耗尽。",
          "MIME 和扩展名都可伪造；必须读取文件头做魔数校验，并对图片做解码重编码，不能只信 Content-Type。",
          "本地存储适合开发，生产应使用对象存储；文件名要随机化，保留原始名只作为元数据，避免路径穿越。",
          "预签名 URL 让客户端直传对象存储，服务端只签发短期凭证；要限制方法、大小、内容和过期时间。"
        ],
        "errors": [
          "症状：上传大文件导致服务 OOM。检查：是否把整个 multipart 读进内存；改流式并限制大小。",
          "症状：伪装图片被接受。检查：是否只校验扩展名/Content-Type；补魔数或解码校验。",
          "症状：上传文件可被直接执行。检查：存储目录是否在 web 根、Content-Disposition 是否 inline、是否同源。"
        ],
        "boundary": "不同对象存储的预签名参数不同；图片重编码会丢 EXIF；病毒扫描有延迟，扫描前不要公开访问。",
        "code": "",
        "output": "",
        "lang": ""
      }
    },
    {
      "id": "backend-ch09",
      "part": 5,
      "number": 9,
      "title": "后台任务、调度与幂等",
      "summary": "不是所有工作都适合在请求线程里做。发邮件、生成报表、清理临时文件要进任务队列；重复执行必须安全。",
      "goals": [
        "能解释本章核心：异步不是“把耗时操作丢到后台”就完事：队列、重试、幂等、死信和告警必须一起设计，否则失败会静默消失。",
        "能跑通最小验证：画一个“发布课程后发通知”的流程，标出同步返回点、消息入队点、消费者和失败补偿。",
        "能定位一类失败：是否有失败率/死信/最老消息告警；日志是否带业务 ID。",
        "能交付章节产物：把一个耗时任务移出请求线程，设计重试、幂等键和失败告警，并验证重复执行不会产生副作用。"
      ],
      "source": "Spring Boot 3、FastAPI、REST 实践与生产服务经验",
      "lessons": [
        {
          "id": "backend-9-1",
          "title": "9.1 同步与异步边界",
          "minutes": 40,
          "lead": "同步适合必须立即返回结果的操作；异步适合可延迟、可重试、可最终一致的操作，如发邮件、生成报表、写审计。",
          "source": "Spring Boot 3、FastAPI、REST 实践与生产服务经验",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "同步适合必须立即返回结果的操作；异步适合可延迟、可重试、可最终一致的操作，如发邮件、生成报表、写审计。\n\n本课位于本章第 1/5 个口径：上一课是「上一章的验收」，下一课是「任务队列与重试」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "异步不是“把耗时操作丢到后台”就完事：队列、重试、幂等、死信和告警必须一起设计，否则失败会静默消失。\n\n这一层的典型代价是：多实例部署后每个实例都跑定时任务，会重复清理或重复发邮件；用分布式锁或单实例调度。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "画一个“发布课程后发通知”的流程，标出同步返回点、消息入队点、消费者和失败补偿。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "@Scheduled(cron = \"0 0 3 * * *\")\nvoid cleanExpiredUploads() {\n  if (!lock.tryLock(\"cleanup\", Duration.ofMinutes(10))) return;\n  try { storage.deleteExpired(LocalDate.now().minusDays(7)); }\n  finally { lock.unlock(\"cleanup\"); }\n}",
              "output": "03:00 cleanup started\n03:00 deleted 18 expired objects\n03:00 cleanup finished in 420ms",
              "tip": "多实例部署后每个实例都跑定时任务，会重复清理或重复发邮件；用分布式锁或单实例调度。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：后台任务失败但没人知道。检查：是否有失败率/死信/最老消息告警；日志是否带业务 ID。\n\n• 症状：同一任务执行两次。检查：消费者是否幂等，是否只依赖队列的“至少一次”。\n\n• 症状：多实例定时任务重复跑。检查：是否没有分布式锁或 leader election。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在课程社区 API 从单文件 Controller 长成可交付服务里，本章的场景是：不是所有工作都适合在请求线程里做。发邮件、生成报表、清理临时文件要进任务队列；重复执行必须安全。\n\n本章要交付的是：把一个耗时任务移出请求线程，设计重试、幂等键和失败告警，并验证重复执行不会产生副作用。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：大多数队列是至少一次投递，不是恰好一次；重试要防雪崩，加退避和抖动；死信队列也需要有人处理。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：画一个“发布课程后发通知”的流程，标出同步返回点、消息入队点、消费者和失败补偿。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "同步适合必须立即返回结果的操作；异步适合可延迟、可重试、可最终一致的操作，如发邮件、生成报表、写审计。",
            "能独立解释「同步与异步边界」的输入、输出和失败条件。",
            "失败时先检查：症状：后台任务失败但没人知道。",
            "交付证据：画一个“发布课程后发通知”的流程，标出同步返回点、消息入队点、消费者和失败补偿。"
          ],
          "practice": "完成本课验证：画一个“发布课程后发通知”的流程，标出同步返回点、消息入队点、消费者和失败补偿。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "backend-9-2",
          "title": "9.2 任务队列与重试",
          "minutes": 45,
          "lead": "队列消息要包含业务 ID、幂等键、重试次数和 trace ID；消费者失败后按策略重试，超过上限进入死信队列。",
          "source": "Spring Boot 3、FastAPI、REST 实践与生产服务经验",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "队列消息要包含业务 ID、幂等键、重试次数和 trace ID；消费者失败后按策略重试，超过上限进入死信队列。\n\n本课位于本章第 2/5 个口径：上一课是「同步与异步边界」，下一课是「定时任务与分布式锁」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "异步不是“把耗时操作丢到后台”就完事：队列、重试、幂等、死信和告警必须一起设计，否则失败会静默消失。\n\n这一层的典型代价是：多实例部署后每个实例都跑定时任务，会重复清理或重复发邮件；用分布式锁或单实例调度。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "让消费者故意抛异常，观察重试次数与死信队列；确认消息没有被静默丢弃。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "@Scheduled(cron = \"0 0 3 * * *\")\nvoid cleanExpiredUploads() {\n  if (!lock.tryLock(\"cleanup\", Duration.ofMinutes(10))) return;\n  try { storage.deleteExpired(LocalDate.now().minusDays(7)); }\n  finally { lock.unlock(\"cleanup\"); }\n}",
              "output": "03:00 cleanup started\n03:00 deleted 18 expired objects\n03:00 cleanup finished in 420ms",
              "tip": "多实例部署后每个实例都跑定时任务，会重复清理或重复发邮件；用分布式锁或单实例调度。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：后台任务失败但没人知道。检查：是否有失败率/死信/最老消息告警；日志是否带业务 ID。\n\n• 症状：同一任务执行两次。检查：消费者是否幂等，是否只依赖队列的“至少一次”。\n\n• 症状：多实例定时任务重复跑。检查：是否没有分布式锁或 leader election。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在课程社区 API 从单文件 Controller 长成可交付服务里，本章的场景是：不是所有工作都适合在请求线程里做。发邮件、生成报表、清理临时文件要进任务队列；重复执行必须安全。\n\n本章要交付的是：把一个耗时任务移出请求线程，设计重试、幂等键和失败告警，并验证重复执行不会产生副作用。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：大多数队列是至少一次投递，不是恰好一次；重试要防雪崩，加退避和抖动；死信队列也需要有人处理。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：让消费者故意抛异常，观察重试次数与死信队列；确认消息没有被静默丢弃。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "队列消息要包含业务 ID、幂等键、重试次数和 trace ID；消费者失败后按策略重试，超过上限进入死信队列。",
            "能独立解释「任务队列与重试」的输入、输出和失败条件。",
            "失败时先检查：症状：后台任务失败但没人知道。",
            "交付证据：让消费者故意抛异常，观察重试次数与死信队列；确认消息没有被静默丢弃。"
          ],
          "practice": "完成本课验证：让消费者故意抛异常，观察重试次数与死信队列；确认消息没有被静默丢弃。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "backend-9-3",
          "title": "9.3 定时任务与分布式锁",
          "minutes": 50,
          "lead": "定时任务要防止多实例重复执行：用数据库锁、分布式锁或 leader election；任务本身也要幂等。",
          "source": "Spring Boot 3、FastAPI、REST 实践与生产服务经验",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "定时任务要防止多实例重复执行：用数据库锁、分布式锁或 leader election；任务本身也要幂等。\n\n本课位于本章第 3/5 个口径：上一课是「任务队列与重试」，下一课是「幂等键与去重」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "异步不是“把耗时操作丢到后台”就完事：队列、重试、幂等、死信和告警必须一起设计，否则失败会静默消失。\n\n这一层的典型代价是：多实例部署后每个实例都跑定时任务，会重复清理或重复发邮件；用分布式锁或单实例调度。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "启动两个消费者实例，用同一消息并发消费，确认幂等键只允许一次副作用。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "@Scheduled(cron = \"0 0 3 * * *\")\nvoid cleanExpiredUploads() {\n  if (!lock.tryLock(\"cleanup\", Duration.ofMinutes(10))) return;\n  try { storage.deleteExpired(LocalDate.now().minusDays(7)); }\n  finally { lock.unlock(\"cleanup\"); }\n}",
              "output": "03:00 cleanup started\n03:00 deleted 18 expired objects\n03:00 cleanup finished in 420ms",
              "tip": "多实例部署后每个实例都跑定时任务，会重复清理或重复发邮件；用分布式锁或单实例调度。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：后台任务失败但没人知道。检查：是否有失败率/死信/最老消息告警；日志是否带业务 ID。\n\n• 症状：同一任务执行两次。检查：消费者是否幂等，是否只依赖队列的“至少一次”。\n\n• 症状：多实例定时任务重复跑。检查：是否没有分布式锁或 leader election。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在课程社区 API 从单文件 Controller 长成可交付服务里，本章的场景是：不是所有工作都适合在请求线程里做。发邮件、生成报表、清理临时文件要进任务队列；重复执行必须安全。\n\n本章要交付的是：把一个耗时任务移出请求线程，设计重试、幂等键和失败告警，并验证重复执行不会产生副作用。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：大多数队列是至少一次投递，不是恰好一次；重试要防雪崩，加退避和抖动；死信队列也需要有人处理。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：启动两个消费者实例，用同一消息并发消费，确认幂等键只允许一次副作用。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "定时任务要防止多实例重复执行：用数据库锁、分布式锁或 leader election；任务本身也要幂等。",
            "能独立解释「定时任务与分布式锁」的输入、输出和失败条件。",
            "失败时先检查：症状：后台任务失败但没人知道。",
            "交付证据：启动两个消费者实例，用同一消息并发消费，确认幂等键只允许一次副作用。"
          ],
          "practice": "完成本课验证：启动两个消费者实例，用同一消息并发消费，确认幂等键只允许一次副作用。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "backend-9-4",
          "title": "9.4 幂等键与去重",
          "minutes": 40,
          "lead": "幂等键应由业务唯一标识生成，消费前先查/写去重表；只靠“消息只投一次”不可靠。",
          "source": "Spring Boot 3、FastAPI、REST 实践与生产服务经验",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "幂等键应由业务唯一标识生成，消费前先查/写去重表；只靠“消息只投一次”不可靠。\n\n本课位于本章第 4/5 个口径：上一课是「定时任务与分布式锁」，下一课是「失败告警与死信」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "异步不是“把耗时操作丢到后台”就完事：队列、重试、幂等、死信和告警必须一起设计，否则失败会静默消失。\n\n这一层的典型代价是：多实例部署后每个实例都跑定时任务，会重复清理或重复发邮件；用分布式锁或单实例调度。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "把定时任务部署到两个实例，确认分布式锁只有一个执行；停掉锁服务后观察行为。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "@Scheduled(cron = \"0 0 3 * * *\")\nvoid cleanExpiredUploads() {\n  if (!lock.tryLock(\"cleanup\", Duration.ofMinutes(10))) return;\n  try { storage.deleteExpired(LocalDate.now().minusDays(7)); }\n  finally { lock.unlock(\"cleanup\"); }\n}",
              "output": "03:00 cleanup started\n03:00 deleted 18 expired objects\n03:00 cleanup finished in 420ms",
              "tip": "多实例部署后每个实例都跑定时任务，会重复清理或重复发邮件；用分布式锁或单实例调度。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：后台任务失败但没人知道。检查：是否有失败率/死信/最老消息告警；日志是否带业务 ID。\n\n• 症状：同一任务执行两次。检查：消费者是否幂等，是否只依赖队列的“至少一次”。\n\n• 症状：多实例定时任务重复跑。检查：是否没有分布式锁或 leader election。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在课程社区 API 从单文件 Controller 长成可交付服务里，本章的场景是：不是所有工作都适合在请求线程里做。发邮件、生成报表、清理临时文件要进任务队列；重复执行必须安全。\n\n本章要交付的是：把一个耗时任务移出请求线程，设计重试、幂等键和失败告警，并验证重复执行不会产生副作用。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：大多数队列是至少一次投递，不是恰好一次；重试要防雪崩，加退避和抖动；死信队列也需要有人处理。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：把定时任务部署到两个实例，确认分布式锁只有一个执行；停掉锁服务后观察行为。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "幂等键应由业务唯一标识生成，消费前先查/写去重表；只靠“消息只投一次”不可靠。",
            "能独立解释「幂等键与去重」的输入、输出和失败条件。",
            "失败时先检查：症状：后台任务失败但没人知道。",
            "交付证据：把定时任务部署到两个实例，确认分布式锁只有一个执行；停掉锁服务后观察行为。"
          ],
          "practice": "完成本课验证：把定时任务部署到两个实例，确认分布式锁只有一个执行；停掉锁服务后观察行为。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "backend-9-5",
          "title": "9.5 失败告警与死信",
          "minutes": 45,
          "lead": "失败告警要带队列深度、失败率、最老消息年龄；只监控消费者进程存活，发现不了消息堆积。",
          "source": "Spring Boot 3、FastAPI、REST 实践与生产服务经验",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "失败告警要带队列深度、失败率、最老消息年龄；只监控消费者进程存活，发现不了消息堆积。\n\n本课位于本章第 5/5 个口径：上一课是「幂等键与去重」，下一课是「下一章的综合任务」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "异步不是“把耗时操作丢到后台”就完事：队列、重试、幂等、死信和告警必须一起设计，否则失败会静默消失。\n\n这一层的典型代价是：多实例部署后每个实例都跑定时任务，会重复清理或重复发邮件；用分布式锁或单实例调度。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "构造 100 条积压消息，观察队列深度告警与最老消息年龄；再扩容消费者。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "@Scheduled(cron = \"0 0 3 * * *\")\nvoid cleanExpiredUploads() {\n  if (!lock.tryLock(\"cleanup\", Duration.ofMinutes(10))) return;\n  try { storage.deleteExpired(LocalDate.now().minusDays(7)); }\n  finally { lock.unlock(\"cleanup\"); }\n}",
              "output": "03:00 cleanup started\n03:00 deleted 18 expired objects\n03:00 cleanup finished in 420ms",
              "tip": "多实例部署后每个实例都跑定时任务，会重复清理或重复发邮件；用分布式锁或单实例调度。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：后台任务失败但没人知道。检查：是否有失败率/死信/最老消息告警；日志是否带业务 ID。\n\n• 症状：同一任务执行两次。检查：消费者是否幂等，是否只依赖队列的“至少一次”。\n\n• 症状：多实例定时任务重复跑。检查：是否没有分布式锁或 leader election。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在课程社区 API 从单文件 Controller 长成可交付服务里，本章的场景是：不是所有工作都适合在请求线程里做。发邮件、生成报表、清理临时文件要进任务队列；重复执行必须安全。\n\n本章要交付的是：把一个耗时任务移出请求线程，设计重试、幂等键和失败告警，并验证重复执行不会产生副作用。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：大多数队列是至少一次投递，不是恰好一次；重试要防雪崩，加退避和抖动；死信队列也需要有人处理。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：构造 100 条积压消息，观察队列深度告警与最老消息年龄；再扩容消费者。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "失败告警要带队列深度、失败率、最老消息年龄；只监控消费者进程存活，发现不了消息堆积。",
            "能独立解释「失败告警与死信」的输入、输出和失败条件。",
            "失败时先检查：症状：后台任务失败但没人知道。",
            "交付证据：构造 100 条积压消息，观察队列深度告警与最老消息年龄；再扩容消费者。"
          ],
          "practice": "完成本课验证：构造 100 条积压消息，观察队列深度告警与最老消息年龄；再扩容消费者。 把命令、输出和失败提示写进 README 或测试。"
        }
      ],
      "precision": {
        "thesis": "异步不是“把耗时操作丢到后台”就完事：队列、重试、幂等、死信和告警必须一起设计，否则失败会静默消失。",
        "goals": [
          "能解释本章核心：异步不是“把耗时操作丢到后台”就完事：队列、重试、幂等、死信和告警必须一起设计，否则失败会静默消失。",
          "能跑通最小验证：画一个“发布课程后发通知”的流程，标出同步返回点、消息入队点、消费者和失败补偿。",
          "能定位一类失败：是否有失败率/死信/最老消息告警；日志是否带业务 ID。",
          "能交付章节产物：把一个耗时任务移出请求线程，设计重试、幂等键和失败告警，并验证重复执行不会产生副作用。"
        ],
        "rules": [
          "同步适合必须立即返回结果的操作；异步适合可延迟、可重试、可最终一致的操作，如发邮件、生成报表、写审计。",
          "队列消息要包含业务 ID、幂等键、重试次数和 trace ID；消费者失败后按策略重试，超过上限进入死信队列。",
          "定时任务要防止多实例重复执行：用数据库锁、分布式锁或 leader election；任务本身也要幂等。",
          "幂等键应由业务唯一标识生成，消费前先查/写去重表；只靠“消息只投一次”不可靠。"
        ],
        "errors": [
          "症状：后台任务失败但没人知道。检查：是否有失败率/死信/最老消息告警；日志是否带业务 ID。",
          "症状：同一任务执行两次。检查：消费者是否幂等，是否只依赖队列的“至少一次”。",
          "症状：多实例定时任务重复跑。检查：是否没有分布式锁或 leader election。"
        ],
        "boundary": "大多数队列是至少一次投递，不是恰好一次；重试要防雪崩，加退避和抖动；死信队列也需要有人处理。",
        "code": "",
        "output": "",
        "lang": ""
      }
    },
    {
      "id": "backend-ch10",
      "part": 5,
      "number": 10,
      "title": "配置、日志、健康检查与发布准备",
      "summary": "服务能不能上线，看的不是 main 方法能跑，而是配置是否外置、日志是否能追踪、健康检查是否能被负载均衡读懂。",
      "goals": [
        "能解释本章核心：配置、日志、健康检查和优雅停机是“可运维”的四个支点。",
        "能跑通最小验证：打印启动时实际生效的配置项（脱敏），确认环境变量覆盖了默认值；缺少必填密钥时让启动失败。",
        "能定位一类失败：密钥/数据库 URL 是否缺失；启动时应 fail fast。",
        "能交付章节产物：写出生产配置清单：环境变量、日志格式、健康检查、优雅停机和一条回滚步骤。"
      ],
      "source": "Spring Boot 3、FastAPI、REST 实践与生产服务经验",
      "lessons": [
        {
          "id": "backend-10-1",
          "title": "10.1 环境变量与配置分层",
          "minutes": 40,
          "lead": "配置分层：默认值进代码，环境差异进环境变量，密钥进密钥服务；不要把生产密钥提交进仓库。",
          "source": "Spring Boot 3、FastAPI、REST 实践与生产服务经验",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "配置分层：默认值进代码，环境差异进环境变量，密钥进密钥服务；不要把生产密钥提交进仓库。\n\n本课位于本章第 1/5 个口径：上一课是「上一章的验收」，下一课是「密钥与本地默认值」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "配置、日志、健康检查和优雅停机是“可运维”的四个支点。它们不直接实现业务，但决定故障时能否快速定位、发布时能否安全退出。\n\n这一层的典型代价是：把数据库密码写进 application.yml 并提交，等于把生产钥匙放进历史；配置外置、密钥走环境或密钥管理。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "打印启动时实际生效的配置项（脱敏），确认环境变量覆盖了默认值；缺少必填密钥时让启动失败。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "management.endpoints.web.exposure.include=health,info\nlogging.pattern.console=%d{ISO8601} level=%level requestId=%X{requestId} %msg%n\n\ncurl -i http://127.0.0.1:8080/actuator/health\ncurl -i http://127.0.0.1:8080/actuator/health/readiness",
              "output": "{\"status\":\"UP\"}\n{\"status\":\"UP\"}",
              "tip": "把数据库密码写进 application.yml 并提交，等于把生产钥匙放进历史；配置外置、密钥走环境或密钥管理。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：生产启动成功但所有请求 500。检查：密钥/数据库 URL 是否缺失；启动时应 fail fast。\n\n• 症状：日志无法按请求串联。检查：是否没有 request_id，或中间件没有把 ID 放进 MDC/上下文。\n\n• 症状：发布时请求被硬中断。检查：优雅停机超时、编排器 kill 宽限、就绪检查摘流顺序。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在课程社区 API 从单文件 Controller 长成可交付服务里，本章的场景是：服务能不能上线，看的不是 main 方法能跑，而是配置是否外置、日志是否能追踪、健康检查是否能被负载均衡读懂。\n\n本章要交付的是：写出生产配置清单：环境变量、日志格式、健康检查、优雅停机和一条回滚步骤。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：健康检查不要检查所有依赖，否则依赖抖动会误杀整个服务；日志脱敏规则要覆盖嵌套字段；不同编排器的信号/宽限不同。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：打印启动时实际生效的配置项（脱敏），确认环境变量覆盖了默认值；缺少必填密钥时让启动失败。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "配置分层：默认值进代码，环境差异进环境变量，密钥进密钥服务；不要把生产密钥提交进仓库。",
            "能独立解释「环境变量与配置分层」的输入、输出和失败条件。",
            "失败时先检查：症状：生产启动成功但所有请求 500。",
            "交付证据：打印启动时实际生效的配置项（脱敏），确认环境变量覆盖了默认值；缺少必填密钥时让启动失败。"
          ],
          "practice": "完成本课验证：打印启动时实际生效的配置项（脱敏），确认环境变量覆盖了默认值；缺少必填密钥时让启动失败。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "backend-10-2",
          "title": "10.2 密钥与本地默认值",
          "minutes": 45,
          "lead": "密钥要有轮换和最小权限；本地默认值只能用于开发，生产缺少密钥应启动失败，而不是静默降级。",
          "source": "Spring Boot 3、FastAPI、REST 实践与生产服务经验",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "密钥要有轮换和最小权限；本地默认值只能用于开发，生产缺少密钥应启动失败，而不是静默降级。\n\n本课位于本章第 2/5 个口径：上一课是「环境变量与配置分层」，下一课是「结构化日志与请求 ID」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "配置、日志、健康检查和优雅停机是“可运维”的四个支点。它们不直接实现业务，但决定故障时能否快速定位、发布时能否安全退出。\n\n这一层的典型代价是：把数据库密码写进 application.yml 并提交，等于把生产钥匙放进历史；配置外置、密钥走环境或密钥管理。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "发一个请求，按 request_id 在日志里串起 gateway、service、repository 三条记录。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "management.endpoints.web.exposure.include=health,info\nlogging.pattern.console=%d{ISO8601} level=%level requestId=%X{requestId} %msg%n\n\ncurl -i http://127.0.0.1:8080/actuator/health\ncurl -i http://127.0.0.1:8080/actuator/health/readiness",
              "output": "{\"status\":\"UP\"}\n{\"status\":\"UP\"}",
              "tip": "把数据库密码写进 application.yml 并提交，等于把生产钥匙放进历史；配置外置、密钥走环境或密钥管理。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：生产启动成功但所有请求 500。检查：密钥/数据库 URL 是否缺失；启动时应 fail fast。\n\n• 症状：日志无法按请求串联。检查：是否没有 request_id，或中间件没有把 ID 放进 MDC/上下文。\n\n• 症状：发布时请求被硬中断。检查：优雅停机超时、编排器 kill 宽限、就绪检查摘流顺序。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在课程社区 API 从单文件 Controller 长成可交付服务里，本章的场景是：服务能不能上线，看的不是 main 方法能跑，而是配置是否外置、日志是否能追踪、健康检查是否能被负载均衡读懂。\n\n本章要交付的是：写出生产配置清单：环境变量、日志格式、健康检查、优雅停机和一条回滚步骤。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：健康检查不要检查所有依赖，否则依赖抖动会误杀整个服务；日志脱敏规则要覆盖嵌套字段；不同编排器的信号/宽限不同。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：发一个请求，按 request_id 在日志里串起 gateway、service、repository 三条记录。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "密钥要有轮换和最小权限；本地默认值只能用于开发，生产缺少密钥应启动失败，而不是静默降级。",
            "能独立解释「密钥与本地默认值」的输入、输出和失败条件。",
            "失败时先检查：症状：生产启动成功但所有请求 500。",
            "交付证据：发一个请求，按 request_id 在日志里串起 gateway、service、repository 三条记录。"
          ],
          "practice": "完成本课验证：发一个请求，按 request_id 在日志里串起 gateway、service、repository 三条记录。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "backend-10-3",
          "title": "10.3 结构化日志与请求 ID",
          "minutes": 50,
          "lead": "结构化日志用 JSON 字段承载 timestamp、level、service、request_id、user_id、error_code；不要只打一行自由文本。",
          "source": "Spring Boot 3、FastAPI、REST 实践与生产服务经验",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "结构化日志用 JSON 字段承载 timestamp、level、service、request_id、user_id、error_code；不要只打一行自由文本。\n\n本课位于本章第 3/5 个口径：上一课是「密钥与本地默认值」，下一课是「健康 / 就绪检查」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "配置、日志、健康检查和优雅停机是“可运维”的四个支点。它们不直接实现业务，但决定故障时能否快速定位、发布时能否安全退出。\n\n这一层的典型代价是：把数据库密码写进 application.yml 并提交，等于把生产钥匙放进历史；配置外置、密钥走环境或密钥管理。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "停掉数据库，分别请求 /health 与 /ready，确认前者 200、后者 503。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "management.endpoints.web.exposure.include=health,info\nlogging.pattern.console=%d{ISO8601} level=%level requestId=%X{requestId} %msg%n\n\ncurl -i http://127.0.0.1:8080/actuator/health\ncurl -i http://127.0.0.1:8080/actuator/health/readiness",
              "output": "{\"status\":\"UP\"}\n{\"status\":\"UP\"}",
              "tip": "把数据库密码写进 application.yml 并提交，等于把生产钥匙放进历史；配置外置、密钥走环境或密钥管理。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：生产启动成功但所有请求 500。检查：密钥/数据库 URL 是否缺失；启动时应 fail fast。\n\n• 症状：日志无法按请求串联。检查：是否没有 request_id，或中间件没有把 ID 放进 MDC/上下文。\n\n• 症状：发布时请求被硬中断。检查：优雅停机超时、编排器 kill 宽限、就绪检查摘流顺序。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在课程社区 API 从单文件 Controller 长成可交付服务里，本章的场景是：服务能不能上线，看的不是 main 方法能跑，而是配置是否外置、日志是否能追踪、健康检查是否能被负载均衡读懂。\n\n本章要交付的是：写出生产配置清单：环境变量、日志格式、健康检查、优雅停机和一条回滚步骤。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：健康检查不要检查所有依赖，否则依赖抖动会误杀整个服务；日志脱敏规则要覆盖嵌套字段；不同编排器的信号/宽限不同。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：停掉数据库，分别请求 /health 与 /ready，确认前者 200、后者 503。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "结构化日志用 JSON 字段承载 timestamp、level、service、request_id、user_id、error_code；不要只打一行自由文本。",
            "能独立解释「结构化日志与请求 ID」的输入、输出和失败条件。",
            "失败时先检查：症状：生产启动成功但所有请求 500。",
            "交付证据：停掉数据库，分别请求 /health 与 /ready，确认前者 200、后者 503。"
          ],
          "practice": "完成本课验证：停掉数据库，分别请求 /health 与 /ready，确认前者 200、后者 503。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "backend-10-4",
          "title": "10.4 健康 / 就绪检查",
          "minutes": 40,
          "lead": "健康检查证明进程活着，就绪检查证明能接流量；就绪检查应验证数据库/缓存/下游关键依赖。",
          "source": "Spring Boot 3、FastAPI、REST 实践与生产服务经验",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "健康检查证明进程活着，就绪检查证明能接流量；就绪检查应验证数据库/缓存/下游关键依赖。\n\n本课位于本章第 4/5 个口径：上一课是「结构化日志与请求 ID」，下一课是「优雅停机与发布清单」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "配置、日志、健康检查和优雅停机是“可运维”的四个支点。它们不直接实现业务，但决定故障时能否快速定位、发布时能否安全退出。\n\n这一层的典型代价是：把数据库密码写进 application.yml 并提交，等于把生产钥匙放进历史；配置外置、密钥走环境或密钥管理。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "给服务发 SIGTERM，观察是否先停止接流量、等待在途请求，再退出；记录总耗时。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "management.endpoints.web.exposure.include=health,info\nlogging.pattern.console=%d{ISO8601} level=%level requestId=%X{requestId} %msg%n\n\ncurl -i http://127.0.0.1:8080/actuator/health\ncurl -i http://127.0.0.1:8080/actuator/health/readiness",
              "output": "{\"status\":\"UP\"}\n{\"status\":\"UP\"}",
              "tip": "把数据库密码写进 application.yml 并提交，等于把生产钥匙放进历史；配置外置、密钥走环境或密钥管理。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：生产启动成功但所有请求 500。检查：密钥/数据库 URL 是否缺失；启动时应 fail fast。\n\n• 症状：日志无法按请求串联。检查：是否没有 request_id，或中间件没有把 ID 放进 MDC/上下文。\n\n• 症状：发布时请求被硬中断。检查：优雅停机超时、编排器 kill 宽限、就绪检查摘流顺序。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在课程社区 API 从单文件 Controller 长成可交付服务里，本章的场景是：服务能不能上线，看的不是 main 方法能跑，而是配置是否外置、日志是否能追踪、健康检查是否能被负载均衡读懂。\n\n本章要交付的是：写出生产配置清单：环境变量、日志格式、健康检查、优雅停机和一条回滚步骤。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：健康检查不要检查所有依赖，否则依赖抖动会误杀整个服务；日志脱敏规则要覆盖嵌套字段；不同编排器的信号/宽限不同。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：给服务发 SIGTERM，观察是否先停止接流量、等待在途请求，再退出；记录总耗时。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "健康检查证明进程活着，就绪检查证明能接流量；就绪检查应验证数据库/缓存/下游关键依赖。",
            "能独立解释「健康 / 就绪检查」的输入、输出和失败条件。",
            "失败时先检查：症状：生产启动成功但所有请求 500。",
            "交付证据：给服务发 SIGTERM，观察是否先停止接流量、等待在途请求，再退出；记录总耗时。"
          ],
          "practice": "完成本课验证：给服务发 SIGTERM，观察是否先停止接流量、等待在途请求，再退出；记录总耗时。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "backend-10-5",
          "title": "10.5 优雅停机与发布清单",
          "minutes": 45,
          "lead": "优雅停机先停止接收新请求，再等待在途请求完成，最后关闭连接池/队列消费者；超时要小于编排器的 kill 宽限。",
          "source": "Spring Boot 3、FastAPI、REST 实践与生产服务经验",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "优雅停机先停止接收新请求，再等待在途请求完成，最后关闭连接池/队列消费者；超时要小于编排器的 kill 宽限。\n\n本课位于本章第 5/5 个口径：上一课是「健康 / 就绪检查」，下一课是「下一章的综合任务」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "配置、日志、健康检查和优雅停机是“可运维”的四个支点。它们不直接实现业务，但决定故障时能否快速定位、发布时能否安全退出。\n\n这一层的典型代价是：把数据库密码写进 application.yml 并提交，等于把生产钥匙放进历史；配置外置、密钥走环境或密钥管理。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "把日志级别从 INFO 调到 DEBUG，确认敏感字段被脱敏且日志量可控。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "management.endpoints.web.exposure.include=health,info\nlogging.pattern.console=%d{ISO8601} level=%level requestId=%X{requestId} %msg%n\n\ncurl -i http://127.0.0.1:8080/actuator/health\ncurl -i http://127.0.0.1:8080/actuator/health/readiness",
              "output": "{\"status\":\"UP\"}\n{\"status\":\"UP\"}",
              "tip": "把数据库密码写进 application.yml 并提交，等于把生产钥匙放进历史；配置外置、密钥走环境或密钥管理。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：生产启动成功但所有请求 500。检查：密钥/数据库 URL 是否缺失；启动时应 fail fast。\n\n• 症状：日志无法按请求串联。检查：是否没有 request_id，或中间件没有把 ID 放进 MDC/上下文。\n\n• 症状：发布时请求被硬中断。检查：优雅停机超时、编排器 kill 宽限、就绪检查摘流顺序。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在课程社区 API 从单文件 Controller 长成可交付服务里，本章的场景是：服务能不能上线，看的不是 main 方法能跑，而是配置是否外置、日志是否能追踪、健康检查是否能被负载均衡读懂。\n\n本章要交付的是：写出生产配置清单：环境变量、日志格式、健康检查、优雅停机和一条回滚步骤。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：健康检查不要检查所有依赖，否则依赖抖动会误杀整个服务；日志脱敏规则要覆盖嵌套字段；不同编排器的信号/宽限不同。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：把日志级别从 INFO 调到 DEBUG，确认敏感字段被脱敏且日志量可控。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "优雅停机先停止接收新请求，再等待在途请求完成，最后关闭连接池/队列消费者；超时要小于编排器的 kill 宽限。",
            "能独立解释「优雅停机与发布清单」的输入、输出和失败条件。",
            "失败时先检查：症状：生产启动成功但所有请求 500。",
            "交付证据：把日志级别从 INFO 调到 DEBUG，确认敏感字段被脱敏且日志量可控。"
          ],
          "practice": "完成本课验证：把日志级别从 INFO 调到 DEBUG，确认敏感字段被脱敏且日志量可控。 把命令、输出和失败提示写进 README 或测试。"
        }
      ],
      "precision": {
        "thesis": "配置、日志、健康检查和优雅停机是“可运维”的四个支点。它们不直接实现业务，但决定故障时能否快速定位、发布时能否安全退出。",
        "goals": [
          "能解释本章核心：配置、日志、健康检查和优雅停机是“可运维”的四个支点。",
          "能跑通最小验证：打印启动时实际生效的配置项（脱敏），确认环境变量覆盖了默认值；缺少必填密钥时让启动失败。",
          "能定位一类失败：密钥/数据库 URL 是否缺失；启动时应 fail fast。",
          "能交付章节产物：写出生产配置清单：环境变量、日志格式、健康检查、优雅停机和一条回滚步骤。"
        ],
        "rules": [
          "配置分层：默认值进代码，环境差异进环境变量，密钥进密钥服务；不要把生产密钥提交进仓库。",
          "密钥要有轮换和最小权限；本地默认值只能用于开发，生产缺少密钥应启动失败，而不是静默降级。",
          "结构化日志用 JSON 字段承载 timestamp、level、service、request_id、user_id、error_code；不要只打一行自由文本。",
          "健康检查证明进程活着，就绪检查证明能接流量；就绪检查应验证数据库/缓存/下游关键依赖。"
        ],
        "errors": [
          "症状：生产启动成功但所有请求 500。检查：密钥/数据库 URL 是否缺失；启动时应 fail fast。",
          "症状：日志无法按请求串联。检查：是否没有 request_id，或中间件没有把 ID 放进 MDC/上下文。",
          "症状：发布时请求被硬中断。检查：优雅停机超时、编排器 kill 宽限、就绪检查摘流顺序。"
        ],
        "boundary": "健康检查不要检查所有依赖，否则依赖抖动会误杀整个服务；日志脱敏规则要覆盖嵌套字段；不同编排器的信号/宽限不同。",
        "code": "",
        "output": "",
        "lang": ""
      }
    },
    {
      "id": "backend-ch11",
      "part": 6,
      "number": "11",
      "title": "生产后端可靠性",
      "summary": "能返回 200 只是开始。生产后端要处理重复请求、双写不一致、突发流量、滚动发布和线上可观测性。",
      "goals": [
        "能用幂等键让重复报名只产生一条记录。",
        "能用 Outbox 避免数据库与消息队列双写不一致。",
        "能设计限流、熔断和降级，并解释 429/503 的边界。",
        "能在滚动发布时做到 0 个 5xx，并用日志、指标、Trace 关联故障。"
      ],
      "source": "Spring Boot 3、FastAPI、REST 实践与生产服务经验",
      "lessons": [
        {
          "id": "backend-11-1",
          "title": "11.1 幂等键与安全重试",
          "minutes": 60,
          "lead": "用户点两次、网关重试一次、客户端超时再发一次，同一件事可能到达三次。幂等不是可选优化，是写路径的基本约束。 这一课只处理「生产后端可靠性」里的一个具体动作：**幂等键与安全重试**。先做一次最小实验，再把它接进课程社区 API，最后用一个反例确认自己真的能解释结果。",
          "source": "Spring Boot 3、FastAPI、REST 实践与生产服务经验",
          "sections": [
            {
              "h": "生产环境为什么会卡在这里",
              "p": "用户点两次、网关重试一次、客户端超时再发一次，同一件事可能到达三次。幂等不是可选优化，是写路径的基本约束。\n\n能返回 200 只是开始。生产后端要处理重复请求、双写不一致、突发流量、滚动发布和线上可观测性。 本课聚焦 **幂等键与安全重试**，目标不是背概念，而是能说清它的输入、输出、失败条件和可复查证据。"
            },
            {
              "h": "最小实验：幂等键与安全重试",
              "p": "先只改一个变量，把输出跑成可预测的基线；不要同时动项目里的十个地方。执行时把命令、版本和当前目录一起记下来，否则下次复现会分不清是代码变了还是环境变了。",
              "code": "@PostMapping(\"/api/enrollments\")\npublic Enrollment enroll(\n    @RequestHeader(\"Idempotency-Key\") String key,\n    @RequestBody EnrollRequest req) {\n  String redisKey = \"idem:enroll:\" + key;\n  if (!redis.setIfAbsent(redisKey, \"processing\", Duration.ofHours(24))) {\n    return repo.findByIdempotencyKey(key).orElseThrow(Conflict::new);\n  }\n  return repo.saveAndReturn(key, req);\n}",
              "output": "POST /api/enrollments 201 id=E-1008\nPOST /api/enrollments 200 id=E-1008 (same body)\n# 第二次没有新增记录",
              "tip": "幂等键要绑定用户、操作和参数摘要；只绑 key 会被跨用户复用。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "把这一章接进课程社区：报名、发布课程和通知都不是单步操作，必须考虑重试、事务和失败恢复。\n\n具体到 **幂等键与安全重试**，它不是一段演示代码，而是要写进配置、代码、文档或测试的一项能力。先接最小成功路径，再补失败路径、观测点和回滚方式。"
            },
            {
              "h": "边界、反例与验收",
              "p": "反例先记住：幂等键要绑定用户、操作和参数摘要；只绑 key 会被跨用户复用。\n\n本章验收：重复提交只产生一条报名记录，并返回同一个 ID。做不到就回到实验重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "能返回 200 只是开始。生产后端要处理重复请求、双写不一致、突发流量、滚动发布和线上可观测性。",
            "能把「幂等键与安全重试」放回一次真实请求、一次发布或一次故障复盘，而不是只会背定义。",
            "失败时先检查：幂等键要绑定用户、操作和参数摘要；只绑 key 会被跨用户复用。",
            "交付证据：重复提交只产生一条报名记录，并返回同一个 ID。"
          ],
          "practice": "在课程社区 API中完成一次「幂等键与安全重试」的最小实验，并把命令、输出和失败提示写进 README 或测试。验收线：重复提交只产生一条报名记录，并返回同一个 ID。"
        },
        {
          "id": "backend-11-2",
          "title": "11.2 事务边界与 Outbox",
          "minutes": 60,
          "lead": "在同一事务里写数据库再发消息，是两个系统双写；消息发失败，数据库已经提交，最终一致性就断了。 这一课只处理「生产后端可靠性」里的一个具体动作：**事务边界与 Outbox**。先做一次最小实验，再把它接进课程社区 API，最后用一个反例确认自己真的能解释结果。",
          "source": "Spring Boot 3、FastAPI、REST 实践与生产服务经验",
          "sections": [
            {
              "h": "生产环境为什么会卡在这里",
              "p": "在同一事务里写数据库再发消息，是两个系统双写；消息发失败，数据库已经提交，最终一致性就断了。\n\n能返回 200 只是开始。生产后端要处理重复请求、双写不一致、突发流量、滚动发布和线上可观测性。 本课聚焦 **事务边界与 Outbox**，目标不是背概念，而是能说清它的输入、输出、失败条件和可复查证据。"
            },
            {
              "h": "最小实验：事务边界与 Outbox",
              "p": "先只改一个变量，把输出跑成可预测的基线；不要同时动项目里的十个地方。执行时把命令、版本和当前目录一起记下来，否则下次复现会分不清是代码变了还是环境变了。",
              "code": "@Transactional\npublic void publishCourse(long id) {\n  courseRepo.markPublished(id);\n  outboxRepo.save(new OutboxEvent(\"course.published\", id));\n}\n\n// 独立 poller\nSELECT * FROM outbox\nWHERE status = 'pending'\nORDER BY id\nFOR UPDATE SKIP LOCKED LIMIT 20;",
              "output": "outbox id=91 event=course.published status=sent\noutbox id=92 event=course.published status=sent\n# MQ 恢复后继续投递，无丢失",
              "tip": "不要在同一事务里既写库又发 MQ；Outbox 要可重放、可去重，发送失败不能丢事件。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "把这一章接进课程社区：报名、发布课程和通知都不是单步操作，必须考虑重试、事务和失败恢复。\n\n具体到 **事务边界与 Outbox**，它不是一段演示代码，而是要写进配置、代码、文档或测试的一项能力。先接最小成功路径，再补失败路径、观测点和回滚方式。"
            },
            {
              "h": "边界、反例与验收",
              "p": "反例先记住：不要在同一事务里既写库又发 MQ；Outbox 要可重放、可去重，发送失败不能丢事件。\n\n本章验收：模拟 MQ 宕机，确认事件不丢、恢复后可重放。做不到就回到实验重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "能返回 200 只是开始。生产后端要处理重复请求、双写不一致、突发流量、滚动发布和线上可观测性。",
            "能把「事务边界与 Outbox」放回一次真实请求、一次发布或一次故障复盘，而不是只会背定义。",
            "失败时先检查：不要在同一事务里既写库又发 MQ；Outbox 要可重放、可去重，发送失败不能丢事件。",
            "交付证据：模拟 MQ 宕机，确认事件不丢、恢复后可重放。"
          ],
          "practice": "在课程社区 API中完成一次「事务边界与 Outbox」的最小实验，并把命令、输出和失败提示写进 README 或测试。验收线：模拟 MQ 宕机，确认事件不丢、恢复后可重放。"
        },
        {
          "id": "backend-11-3",
          "title": "11.3 限流、熔断与降级",
          "minutes": 60,
          "lead": "限流不是把用户挡在外面，而是保护核心链路；熔断不是失败，而是快速失败并给出可解释的降级。 这一课只处理「生产后端可靠性」里的一个具体动作：**限流、熔断与降级**。先做一次最小实验，再把它接进课程社区 API，最后用一个反例确认自己真的能解释结果。",
          "source": "Spring Boot 3、FastAPI、REST 实践与生产服务经验",
          "sections": [
            {
              "h": "生产环境为什么会卡在这里",
              "p": "限流不是把用户挡在外面，而是保护核心链路；熔断不是失败，而是快速失败并给出可解释的降级。\n\n能返回 200 只是开始。生产后端要处理重复请求、双写不一致、突发流量、滚动发布和线上可观测性。 本课聚焦 **限流、熔断与降级**，目标不是背概念，而是能说清它的输入、输出、失败条件和可复查证据。"
            },
            {
              "h": "最小实验：限流、熔断与降级",
              "p": "先只改一个变量，把输出跑成可预测的基线；不要同时动项目里的十个地方。执行时把命令、版本和当前目录一起记下来，否则下次复现会分不清是代码变了还是环境变了。",
              "code": "@RateLimiter(name = \"courseApi\", fallbackMethod = \"fallback\")\npublic CourseDto get(long id) { return service.get(id); }\n\npublic CourseDto fallback(long id, RequestNotPermitted e) {\n  return cache.get(id).orElseThrow(\n    () -> new ServiceUnavailable(\"busy, retry later\"));\n}",
              "output": "200 OK x 980\n429 Too Many Requests x 20\n503 busy, retry later x 3\n# 缓存命中时降级成功",
              "tip": "限流按用户/租户/接口分层；熔断要看错误率和延迟，不要因为一次超时就全断。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "把这一章接进课程社区：报名、发布课程和通知都不是单步操作，必须考虑重试、事务和失败恢复。\n\n具体到 **限流、熔断与降级**，它不是一段演示代码，而是要写进配置、代码、文档或测试的一项能力。先接最小成功路径，再补失败路径、观测点和回滚方式。"
            },
            {
              "h": "边界、反例与验收",
              "p": "反例先记住：限流按用户/租户/接口分层；熔断要看错误率和延迟，不要因为一次超时就全断。\n\n本章验收：压测触发 429/503，验证缓存命中时降级仍然可用。做不到就回到实验重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "能返回 200 只是开始。生产后端要处理重复请求、双写不一致、突发流量、滚动发布和线上可观测性。",
            "能把「限流、熔断与降级」放回一次真实请求、一次发布或一次故障复盘，而不是只会背定义。",
            "失败时先检查：限流按用户/租户/接口分层；熔断要看错误率和延迟，不要因为一次超时就全断。",
            "交付证据：压测触发 429/503，验证缓存命中时降级仍然可用。"
          ],
          "practice": "在课程社区 API中完成一次「限流、熔断与降级」的最小实验，并把命令、输出和失败提示写进 README 或测试。验收线：压测触发 429/503，验证缓存命中时降级仍然可用。"
        },
        {
          "id": "backend-11-4",
          "title": "11.4 优雅停机与连接排空",
          "minutes": 60,
          "lead": "滚动发布时最容易被忽略的是正在处理的请求：进程被 kill，连接被断，用户看到 502。 这一课只处理「生产后端可靠性」里的一个具体动作：**优雅停机与连接排空**。先做一次最小实验，再把它接进课程社区 API，最后用一个反例确认自己真的能解释结果。",
          "source": "Spring Boot 3、FastAPI、REST 实践与生产服务经验",
          "sections": [
            {
              "h": "生产环境为什么会卡在这里",
              "p": "滚动发布时最容易被忽略的是正在处理的请求：进程被 kill，连接被断，用户看到 502。\n\n能返回 200 只是开始。生产后端要处理重复请求、双写不一致、突发流量、滚动发布和线上可观测性。 本课聚焦 **优雅停机与连接排空**，目标不是背概念，而是能说清它的输入、输出、失败条件和可复查证据。"
            },
            {
              "h": "最小实验：优雅停机与连接排空",
              "p": "先只改一个变量，把输出跑成可预测的基线；不要同时动项目里的十个地方。执行时把命令、版本和当前目录一起记下来，否则下次复现会分不清是代码变了还是环境变了。",
              "code": "server:\n  shutdown: graceful\nspring:\n  lifecycle:\n    timeout-per-shutdown-phase: 20s\n\n# K8s\nlifecycle:\n  preStop:\n    exec:\n      command: [\"sh\", \"-c\", \"sleep 5\"]",
              "output": "SIGTERM received\nreadiness=false\nin-flight requests: 0\nshutdown complete in 6.2s",
              "tip": "先摘流量再停进程；readiness 失败只是不再接新请求，liveness 失败才会重启。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "把这一章接进课程社区：报名、发布课程和通知都不是单步操作，必须考虑重试、事务和失败恢复。\n\n具体到 **优雅停机与连接排空**，它不是一段演示代码，而是要写进配置、代码、文档或测试的一项能力。先接最小成功路径，再补失败路径、观测点和回滚方式。"
            },
            {
              "h": "边界、反例与验收",
              "p": "反例先记住：先摘流量再停进程；readiness 失败只是不再接新请求，liveness 失败才会重启。\n\n本章验收：滚动发布 10 次，确认 0 个 5xx 且日志显示 in-flight 排空。做不到就回到实验重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "能返回 200 只是开始。生产后端要处理重复请求、双写不一致、突发流量、滚动发布和线上可观测性。",
            "能把「优雅停机与连接排空」放回一次真实请求、一次发布或一次故障复盘，而不是只会背定义。",
            "失败时先检查：先摘流量再停进程；readiness 失败只是不再接新请求，liveness 失败才会重启。",
            "交付证据：滚动发布 10 次，确认 0 个 5xx 且日志显示 in-flight 排空。"
          ],
          "practice": "在课程社区 API中完成一次「优雅停机与连接排空」的最小实验，并把命令、输出和失败提示写进 README 或测试。验收线：滚动发布 10 次，确认 0 个 5xx 且日志显示 in-flight 排空。"
        },
        {
          "id": "backend-11-5",
          "title": "11.5 日志、指标与 Trace 三件套",
          "minutes": 60,
          "lead": "线上问题不是“没有日志”，而是日志、指标和 Trace 各说各话，无法证明是同一次请求。 这一课只处理「生产后端可靠性」里的一个具体动作：**日志、指标与 Trace 三件套**。先做一次最小实验，再把它接进课程社区 API，最后用一个反例确认自己真的能解释结果。",
          "source": "Spring Boot 3、FastAPI、REST 实践与生产服务经验",
          "sections": [
            {
              "h": "生产环境为什么会卡在这里",
              "p": "线上问题不是“没有日志”，而是日志、指标和 Trace 各说各话，无法证明是同一次请求。\n\n能返回 200 只是开始。生产后端要处理重复请求、双写不一致、突发流量、滚动发布和线上可观测性。 本课聚焦 **日志、指标与 Trace 三件套**，目标不是背概念，而是能说清它的输入、输出、失败条件和可复查证据。"
            },
            {
              "h": "最小实验：日志、指标与 Trace 三件套",
              "p": "先只改一个变量，把输出跑成可预测的基线；不要同时动项目里的十个地方。执行时把命令、版本和当前目录一起记下来，否则下次复现会分不清是代码变了还是环境变了。",
              "code": "Counter enroll = Counter.builder(\"course_enroll_total\")\n    .tag(\"result\", \"ok\").register(registry);\n\ntry (var span = tracer.nextSpan().name(\"enroll\").start()) {\n  log.info(\"enroll userId={} courseId={} traceId={}\",\n      uid, cid, span.context().traceId());\n}",
              "output": "course_enroll_total{result=\"ok\"} 1,204\nlog traceId=4bf92f... userId=42 courseId=91\nspan enroll duration=42ms status=ok",
              "tip": "日志、指标、Trace 用同一组业务键关联；错误日志必须带 trace id 和可检索字段。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "把这一章接进课程社区：报名、发布课程和通知都不是单步操作，必须考虑重试、事务和失败恢复。\n\n具体到 **日志、指标与 Trace 三件套**，它不是一段演示代码，而是要写进配置、代码、文档或测试的一项能力。先接最小成功路径，再补失败路径、观测点和回滚方式。"
            },
            {
              "h": "边界、反例与验收",
              "p": "反例先记住：日志、指标、Trace 用同一组业务键关联；错误日志必须带 trace id 和可检索字段。\n\n本章验收：从一条错误日志跳到对应 trace，再跳到指标峰值。做不到就回到实验重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "能返回 200 只是开始。生产后端要处理重复请求、双写不一致、突发流量、滚动发布和线上可观测性。",
            "能把「日志、指标与 Trace 三件套」放回一次真实请求、一次发布或一次故障复盘，而不是只会背定义。",
            "失败时先检查：日志、指标、Trace 用同一组业务键关联；错误日志必须带 trace id 和可检索字段。",
            "交付证据：从一条错误日志跳到对应 trace，再跳到指标峰值。"
          ],
          "practice": "在课程社区 API中完成一次「日志、指标与 Trace 三件套」的最小实验，并把命令、输出和失败提示写进 README 或测试。验收线：从一条错误日志跳到对应 trace，再跳到指标峰值。"
        }
      ]
    }
  ],
  "partMeta": {
    "1": {
      "title": "骨架与入口",
      "note": "项目骨架、分层、路由、控制器与请求上下文"
    },
    "2": {
      "title": "业务与数据",
      "note": "参数校验、错误契约、Service、ORM 与事务"
    },
    "3": {
      "title": "身份与资源",
      "note": "登录、会话、中间件、分页、上传与对象存储"
    },
    "4": {
      "title": "异步与运维",
      "note": "后台任务、调度、幂等、配置、日志与健康检查"
    },
    "5": {
      "title": "交付与项目",
      "note": "接口联调、性能边界、部署准备与课程社区实战"
    },
    "6": {
      "title": "可靠性",
      "note": "幂等、Outbox、限流熔断、优雅停机与可观测性"
    }
  },
  "storageKey": "backendCourse.progress.v1",
  "lastKey": "backendCourse.lastLesson.v1",
  "lessonUnit": "课",
  "languageLabel": "java",
  "kicker": "BACKEND · FULL COURSE · SIX PARTS",
  "overviewTitle": "后端工程",
  "overviewSub": "后端不是“把 SQL 包进接口”。这条课从<strong>服务骨架</strong>开始，走到控制器、业务层、Repository、事务、登录中间件、分页、上传、后台任务、配置与健康检查，最后交付一个能接前端、能部署的课程社区 API。",
  "materialLabel": "Spring Boot / API / 服务分层",
  "outcomes": [
    {
      "title": "分层不是形式",
      "desc": "Controller 只做协议，Service 管业务与事务，Repository 管数据访问，边界清楚才可测试。"
    },
    {
      "title": "错误也是契约",
      "desc": "参数校验、业务异常和系统异常要统一成可消费的错误码，而不是把堆栈丢给前端。"
    },
    {
      "title": "能部署才算服务",
      "desc": "配置、日志、健康检查、连接池和优雅停机，缺一项都不算可交付。"
    }
  ],
  "apiHref": "./fullstack.html?v=20261127z93n#module-backend",
  "apiLabel": "查看全栈科目位置",
  "routeNote": "01–02 骨架、路由与控制器 → 03–04 校验、错误契约与 Service → 05–06 ORM、事务、登录与中间件 → 07–08 分页、查询契约、上传与对象存储 → 09–10 后台任务、配置、日志与发布准备 → 11 生产后端可靠性与生产交付。",
  "overviewDocTitle": "后端工程 · 六篇 11 章 55 课",
  "lessonDocSuffix": "后端工程",
  "defaultSource": "Spring Boot 3、FastAPI、REST 实践与生产服务经验",
  "sourceNote": "示例以 Java 21 + Spring Boot 3 为主；FastAPI / Express 的对照会在关键章节标注。",
  "emptyMessage": "后端工程课程数据未载入。请检查 assets/js/fullstack-courses/backend.js。"
};
