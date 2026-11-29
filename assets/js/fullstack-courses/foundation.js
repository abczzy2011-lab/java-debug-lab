/* 工程基础与 Git · 逐课精确内容（z123）。 */
window.FS_COURSE_CFG = {
  "chapters": [
    {
      "id": "foundation-ch01",
      "part": 1,
      "number": 1,
      "title": "终端、Shell 与工程目录",
      "summary": "把终端从“黑框”变成可复现的工作台：路径、环境变量、管道、退出码和目录约定，决定你能否在别人的机器上重跑同一条命令。",
      "goals": [
        "能用自己的话说清「工作目录、绝对路径与相对路径」的输入、输出和失败条件。",
        "能用自己的话说清「环境变量与 PATH 的查找顺序」的输入、输出和失败条件。",
        "能用自己的话说清「标准输入、输出、错误与管道」的输入、输出和失败条件。",
        "写一个 setup.sh：创建目录、检查 node/java/python 版本，并在任一依赖缺失时返回非零退出码。"
      ],
      "source": "Git 官方文档、Pro Git、Linux man-pages 与真实工程流程",
      "lessons": [
        {
          "id": "foundation-1-1",
          "title": "1.1 工作目录、绝对路径与相对路径",
          "minutes": 40,
          "lead": "工作目录是每个进程自己的状态，`cd` 只改变当前 shell 进程，不会改变另一个终端。 这一课把「工作目录、绝对路径与相对路径」放进可复现实验，再接到课程社区。",
          "source": "Git 官方文档、Pro Git、Linux man-pages 与真实工程流程",
          "sections": [
            {
              "h": "精确口径：先把概念钉准",
              "p": "工作目录是每个进程自己的状态，`cd` 只改变当前 shell 进程，不会改变另一个终端。绝对路径从 `/` 开始，`~` 由 shell 展开为当前用户家目录；相对路径依赖当前工作目录，`..` 也按当前目录解析。脚本里不能假设“用户从哪里启动”，先 `cd \"$(dirname \"$0\")\"` 或用绝对路径固定基准。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "`cd` 是 shell 内建命令，改变的是当前 shell 进程的 cwd；子进程会继承这个 cwd，但不会反向影响父进程。`pwd -P` 解析符号链接后的物理路径，`pwd -L` 保留逻辑路径；脚本若通过软链启动，`$0` 可能仍是软链路径，需要 `readlink -f`（Linux）或 `realpath`（macOS）取真实目录。"
            },
            {
              "h": "最小验证：工作目录、绝对路径与相对路径",
              "p": "只改一个变量，先拿到可重复的基线；示例以 macOS/Linux 为准，路径、版本或 shell 不同时记录实际值，不要照抄预期。",
              "code": "pwd\nmkdir -p ~/work/course-community/src\ncd ~/work/course-community\npwd\nls src\ncd src/../src\npwd",
              "output": "/Users/you\n/Users/you/work/course-community\n/Users/you/work/course-community/src",
              "tip": "路径含空格时整体加引号；`~` 只在 shell 中展开，写进配置文件时优先用绝对路径或 `${HOME}`。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：`ls` 能看见文件，脚本却报找不到 → 用 `pwd -P` 和 `dirname \"$0\"` 对比真实起点。\n\n• 症状：路径含空格被拆成两个参数 → 用 `printf '<%s>\\n' \"$path\"` 确认引号是否丢失。\n\n• 症状：软链启动后相对路径错位 → 用 `realpath \"$0\"` 取真实脚本路径。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在一个从单人脚本长成三人协作的课程社区仓库里，这一章的项目场景是：把终端从“黑框”变成可复现的工作台：路径、环境变量、管道、退出码和目录约定，决定你能否在别人的机器上重跑同一条命令。\n\n本课对应的交付物是：一条可复查的证据。先把上面的命令、断言或结构落进 README、脚本、代码或测试，再补一个失败分支；不要只留下截图，留一条别人能重跑的命令和一条能回归的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：路径含空格时整体加引号；`~` 只在 shell 中展开，写进配置文件时优先用绝对路径或 `${HOME}`。\n\n验收：在任意目录启动脚本，脚本仍能把文件写入自己的目录，而不是启动者的当前目录。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "工作目录是每个进程自己的状态，`cd` 只改变当前 shell 进程，不会改变另一个终端。",
            "能独立解释「工作目录、绝对路径与相对路径」的输入、输出和失败条件。",
            "失败时先检查：路径含空格时整体加引号；`~` 只在 shell 中展开，写进配置文件时优先用绝对路径或 `${HOME}`。",
            "交付证据：在任意目录启动脚本，脚本仍能把文件写入自己的目录，而不是启动者的当前目录。"
          ],
          "practice": "在一个从单人脚本长成三人协作的课程社区仓库中完成一次「工作目录、绝对路径与相对路径」的最小验证，把命令、输出和失败提示写进 README 或测试。验收线：在任意目录启动脚本，脚本仍能把文件写入自己的目录，而不是启动者的当前目录。"
        },
        {
          "id": "foundation-1-2",
          "title": "1.2 环境变量与 PATH 的查找顺序",
          "minutes": 45,
          "lead": "`PATH` 是用冒号分隔的目录列表；执行 `node` 时，shell 从左到右查找第一个可执行文件，找到即停止。 这一课把「环境变量与 PATH 的查找顺序」放进可复现实验，再接到课程社区。",
          "source": "Git 官方文档、Pro Git、Linux man-pages 与真实工程流程",
          "sections": [
            {
              "h": "精确口径：先把概念钉准",
              "p": "`PATH` 是用冒号分隔的目录列表；执行 `node` 时，shell 从左到右查找第一个可执行文件，找到即停止。`command -v` 是 POSIX 兼容的查询方式，`which -a` 能列出多个候选，但 `which` 本身不是所有系统都保证存在。别名、函数和 shell 内建命令可能绕过 PATH，排障时先确认到底命中了哪个文件。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "bash 会缓存已找到的命令路径（hash table），同一 shell 里换 PATH 顺序后可能仍命中旧路径；`hash -r` 清空缓存。`command -v` 还会命中函数、别名和内建命令，所以它返回的不一定是磁盘上的可执行文件；要判断文件位置，再用 `type -a` 或 `command -V` 看类型。"
            },
            {
              "h": "最小验证：环境变量与 PATH 的查找顺序",
              "p": "只改一个变量，先拿到可重复的基线；示例以 macOS/Linux 为准，路径、版本或 shell 不同时记录实际值，不要照抄预期。",
              "code": "printf '%s\\n' \"$PATH\" | tr ':' '\\n'\ncommand -v node\ncommand -v python3\nwhich -a python3 2>/dev/null || true\ntype -a node",
              "output": "/usr/local/bin\n/usr/bin\n/bin\n/usr/local/bin/node\n/usr/bin/python3",
              "tip": "不要用 `export PATH=...` 覆盖原值；写成 `export PATH=\"$HOME/.local/bin:$PATH\"`，并放进 shell 的启动文件。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：改了 PATH 但命令还是旧版本 → `hash -r` 后重试 `command -v node`。\n\n• 症状：`command -v` 有输出但 `which` 没有 → 检查别名/函数：`type -a node`。\n\n• 症状：CI 与本地版本不同 → 在日志打印 `$PATH` 与 `command -v` 的绝对路径。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在一个从单人脚本长成三人协作的课程社区仓库里，这一章的项目场景是：把终端从“黑框”变成可复现的工作台：路径、环境变量、管道、退出码和目录约定，决定你能否在别人的机器上重跑同一条命令。\n\n本课对应的交付物是：一条可复查的证据。先把上面的命令、断言或结构落进 README、脚本、代码或测试，再补一个失败分支；不要只留下截图，留一条别人能重跑的命令和一条能回归的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：不要用 `export PATH=...` 覆盖原值；写成 `export PATH=\"$HOME/.local/bin:$PATH\"`，并放进 shell 的启动文件。\n\n验收：能解释为什么 `node -v` 与 `command -v node` 指向同一文件，以及改 PATH 顺序后哪个版本会先被选中。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "`PATH` 是用冒号分隔的目录列表；执行 `node` 时，shell 从左到右查找第一个可执行文件，找到即停止。",
            "能独立解释「环境变量与 PATH 的查找顺序」的输入、输出和失败条件。",
            "失败时先检查：不要用 `export PATH=...` 覆盖原值；写成 `export PATH=\"$HOME/.local/bin:$PATH\"`，并放进 shell 的启动文件。",
            "交付证据：能解释为什么 `node -v` 与 `command -v node` 指向同一文件，以及改 PATH 顺序后哪个版本会先被选中。"
          ],
          "practice": "在一个从单人脚本长成三人协作的课程社区仓库中完成一次「环境变量与 PATH 的查找顺序」的最小验证，把命令、输出和失败提示写进 README 或测试。验收线：能解释为什么 `node -v` 与 `command -v node` 指向同一文件，以及改 PATH 顺序后哪个版本会先被选中。"
        },
        {
          "id": "foundation-1-3",
          "title": "1.3 标准输入、输出、错误与管道",
          "minutes": 50,
          "lead": "管道只连接前一个命令的标准输出到后一个命令的标准输入，标准错误默认仍落在终端。 这一课把「标准输入、输出、错误与管道」放进可复现实验，再接到课程社区。",
          "source": "Git 官方文档、Pro Git、Linux man-pages 与真实工程流程",
          "sections": [
            {
              "h": "精确口径：先把概念钉准",
              "p": "管道只连接前一个命令的标准输出到后一个命令的标准输入，标准错误默认仍落在终端。`>` 覆盖文件，`>>` 追加，`2>` 重定向 stderr；`2>&1` 把 stderr 并入 stdout，顺序会影响结果。管道的退出码默认取最后一个命令，开启 `set -o pipefail` 后才会把中间失败暴露出来。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "管道两端是并发进程，内核用有限缓冲区连接；上游写得太快、下游读得慢时，写端会阻塞。下游提前退出时，上游可能收到 `SIGPIPE`，但 shell 默认不把这个信号暴露成普通错误。`2>&1` 的顺序也重要：`cmd 2>&1 >file` 会先把 stderr 指向终端，再把 stdout 指向文件，两者去向不同。"
            },
            {
              "h": "最小验证：标准输入、输出、错误与管道",
              "p": "只改一个变量，先拿到可重复的基线；示例以 macOS/Linux 为准，路径、版本或 shell 不同时记录实际值，不要照抄预期。",
              "code": "printf 'a\\nb\\n' | wc -l\nls /definitely-missing 2>err.log\necho \"exit=$?\"\nprintf 'one\\ntwo\\n' | grep -c 'two' | cat",
              "output": "2\nexit=2\n1",
              "tip": "调试管道时先去掉 `|` 逐段运行；不要把 `2>&1` 写成 `2>1`，后者会创建名为 `1` 的文件。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：管道中间命令失败但 `$?` 是 0 → 开启 `set -o pipefail` 后重跑。\n\n• 症状：错误信息没进日志文件 → 检查重定向顺序，先 `>file 2>&1`。\n\n• 症状：`head` 后上游报 broken pipe → 用 `grep -m1` 或让上游处理 `SIGPIPE`。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在一个从单人脚本长成三人协作的课程社区仓库里，这一章的项目场景是：把终端从“黑框”变成可复现的工作台：路径、环境变量、管道、退出码和目录约定，决定你能否在别人的机器上重跑同一条命令。\n\n本课对应的交付物是：一条可复查的证据。先把上面的命令、断言或结构落进 README、脚本、代码或测试，再补一个失败分支；不要只留下截图，留一条别人能重跑的命令和一条能回归的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：调试管道时先去掉 `|` 逐段运行；不要把 `2>&1` 写成 `2>1`，后者会创建名为 `1` 的文件。\n\n验收：能把 stdout 与 stderr 分别写入两个文件，并解释管道失败时 `$?` 的来源。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "管道只连接前一个命令的标准输出到后一个命令的标准输入，标准错误默认仍落在终端。",
            "能独立解释「标准输入、输出、错误与管道」的输入、输出和失败条件。",
            "失败时先检查：调试管道时先去掉 `|` 逐段运行；不要把 `2>&1` 写成 `2>1`，后者会创建名为 `1` 的文件。",
            "交付证据：能把 stdout 与 stderr 分别写入两个文件，并解释管道失败时 `$?` 的来源。"
          ],
          "practice": "在一个从单人脚本长成三人协作的课程社区仓库中完成一次「标准输入、输出、错误与管道」的最小验证，把命令、输出和失败提示写进 README 或测试。验收线：能把 stdout 与 stderr 分别写入两个文件，并解释管道失败时 `$?` 的来源。"
        },
        {
          "id": "foundation-1-4",
          "title": "1.4 退出码与 && / || 的组合",
          "minutes": 40,
          "lead": "退出码 0 表示成功，非 0 表示失败；`&&` 只有左侧成功才执行右侧，`||` 只有左侧失败才执行右侧。 这一课把「退出码与 && / || 的组合」放进可复现实验，再接到课程社区。",
          "source": "Git 官方文档、Pro Git、Linux man-pages 与真实工程流程",
          "sections": [
            {
              "h": "精确口径：先把概念钉准",
              "p": "退出码 0 表示成功，非 0 表示失败；`&&` 只有左侧成功才执行右侧，`||` 只有左侧失败才执行右侧。它们不是三元表达式，`A && B || C` 在 B 失败时也会执行 C。`set -e` 对管道、子 shell、条件上下文有例外，脚本需要显式 `if` 或 `|| exit` 才能可靠传播失败。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "`set -e` 不会在 `if` 条件、`&&`/`||` 左侧、`!` 取反或管道非最后一段中生效；这些位置本来就是“允许失败”的上下文。需要精确控制时，用 `if ! cmd; then ...; fi` 或 `cmd || { echo ...; exit 1; }`，并在 `trap` 里做清理。"
            },
            {
              "h": "最小验证：退出码与 && / || 的组合",
              "p": "只改一个变量，先拿到可重复的基线；示例以 macOS/Linux 为准，路径、版本或 shell 不同时记录实际值，不要照抄预期。",
              "code": "false; echo \"false=$?\"\ntrue; echo \"true=$?\"\nfalse && echo \"不会执行\"\nfalse || echo \"fallback\"\nset -o pipefail\nfalse | true; echo \"pipeline=$?\"\n",
              "output": "false=1\ntrue=0\nfallback\npipeline=1",
              "tip": "写 CI 脚本时用 `set -euo pipefail`，但不要把它当成万能：需要判断失败的分支仍要显式写 `if`。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：脚本中间失败却继续执行 → 用 `bash -x` 看每个命令的退出码与分支。\n\n• 症状：`set -e` 在函数里失效 → 检查调用是否位于 `if`/`&&` 上下文。\n\n• 症状：清理没执行 → 用 `trap 'cleanup' EXIT`，不要依赖最后一行。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在一个从单人脚本长成三人协作的课程社区仓库里，这一章的项目场景是：把终端从“黑框”变成可复现的工作台：路径、环境变量、管道、退出码和目录约定，决定你能否在别人的机器上重跑同一条命令。\n\n本课对应的交付物是：一条可复查的证据。先把上面的命令、断言或结构落进 README、脚本、代码或测试，再补一个失败分支；不要只留下截图，留一条别人能重跑的命令和一条能回归的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：写 CI 脚本时用 `set -euo pipefail`，但不要把它当成万能：需要判断失败的分支仍要显式写 `if`。\n\n验收：能写出“依赖命令失败就退出、清理命令始终执行”的脚本，并验证退出码。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "退出码 0 表示成功，非 0 表示失败；`&&` 只有左侧成功才执行右侧，`||` 只有左侧失败才执行右侧。",
            "能独立解释「退出码与 && / || 的组合」的输入、输出和失败条件。",
            "失败时先检查：写 CI 脚本时用 `set -euo pipefail`，但不要把它当成万能：需要判断失败的分支仍要显式写 `if`。",
            "交付证据：能写出“依赖命令失败就退出、清理命令始终执行”的脚本，并验证退出码。"
          ],
          "practice": "在一个从单人脚本长成三人协作的课程社区仓库中完成一次「退出码与 && / || 的组合」的最小验证，把命令、输出和失败提示写进 README 或测试。验收线：能写出“依赖命令失败就退出、清理命令始终执行”的脚本，并验证退出码。"
        },
        {
          "id": "foundation-1-5",
          "title": "1.5 把本地环境写进 README 与脚本",
          "minutes": 45,
          "lead": "README 的环境部分要写清操作系统、运行时版本、依赖服务、端口、环境变量和启动命令，而不是只写一句“先安装依赖”。 这一课把「把本地环境写进 README 与脚本」放进可复现实验，再接到课程社区。",
          "source": "Git 官方文档、Pro Git、Linux man-pages 与真实工程流程",
          "sections": [
            {
              "h": "精确口径：先把概念钉准",
              "p": "README 的环境部分要写清操作系统、运行时版本、依赖服务、端口、环境变量和启动命令，而不是只写一句“先安装依赖”。可复现的脚本应把版本检查与失败退出写进去，让下一个人在同一台机器上得到同样的结果。`#!/usr/bin/env bash` 依赖 PATH 找 bash；`set -euo pipefail` 让未定义变量、失败命令和管道错误尽早暴露。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "shebang 只在直接执行脚本时生效；`bash script.sh` 会忽略它。`env -i` 可以模拟干净环境，验证脚本是否偷偷依赖了当前 shell 的变量。README 与脚本要一起维护：命令、版本、端口、默认值任何一项变了，都要在同一提交里更新。"
            },
            {
              "h": "最小验证：把本地环境写进 README 与脚本",
              "p": "只改一个变量，先拿到可重复的基线；示例以 macOS/Linux 为准，路径、版本或 shell 不同时记录实际值，不要照抄预期。",
              "code": "#!/usr/bin/env bash\nset -euo pipefail\ncommand -v node >/dev/null || { echo \"missing node\" >&2; exit 1; }\ncommand -v java >/dev/null || { echo \"missing java\" >&2; exit 1; }\nprintf 'node=%s java=%s\\n' \"$(node -v)\" \"$(java -version 2>&1 | head -n1)\"\n",
              "output": "node=v22.23.2 java=openjdk version \"21.0.2\" 2024-01-16",
              "tip": "README 里的命令要能直接复制运行；不要写“按你的环境修改”，把变量和默认值列成表格。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：本地能跑、CI 报缺命令 → 用 `env -i PATH=/usr/bin:/bin bash setup.sh` 复现。\n\n• 症状：脚本语法错误但没提示 → `bash -n setup.sh` 先做语法检查。\n\n• 症状：README 命令过时 → 在 CI 跑一段 `markdown` 命令块或 shellcheck。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在一个从单人脚本长成三人协作的课程社区仓库里，这一章的项目场景是：把终端从“黑框”变成可复现的工作台：路径、环境变量、管道、退出码和目录约定，决定你能否在别人的机器上重跑同一条命令。\n\n本课对应的交付物是：一条可复查的证据。先把上面的命令、断言或结构落进 README、脚本、代码或测试，再补一个失败分支；不要只留下截图，留一条别人能重跑的命令和一条能回归的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：README 里的命令要能直接复制运行；不要写“按你的环境修改”，把变量和默认值列成表格。\n\n验收：另一个人只读 README 就能启动项目；缺依赖时脚本返回非 0 并指出缺什么。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "README 的环境部分要写清操作系统、运行时版本、依赖服务、端口、环境变量和启动命令，而不是只写一句“先安装依赖”。",
            "能独立解释「把本地环境写进 README 与脚本」的输入、输出和失败条件。",
            "失败时先检查：README 里的命令要能直接复制运行；不要写“按你的环境修改”，把变量和默认值列成表格。",
            "交付证据：另一个人只读 README 就能启动项目；缺依赖时脚本返回非 0 并指出缺什么。"
          ],
          "practice": "在一个从单人脚本长成三人协作的课程社区仓库中完成一次「把本地环境写进 README 与脚本」的最小验证，把命令、输出和失败提示写进 README 或测试。验收线：另一个人只读 README 就能启动项目；缺依赖时脚本返回非 0 并指出缺什么。"
        }
      ]
    },
    {
      "id": "foundation-ch02",
      "part": 1,
      "number": 2,
      "title": "Git 基础：提交是项目的骨架",
      "summary": "Git 不是网盘。它记录的是“从哪个版本、改了哪些行、为什么改”，工作区、暂存区和版本库三层要能分开看。",
      "goals": [
        "能用自己的话说清「工作区、暂存区与版本库」的输入、输出和失败条件。",
        "能用自己的话说清「git init 与第一条 commit」的输入、输出和失败条件。",
        "能用自己的话说清「status / diff / log 三件套」的输入、输出和失败条件。",
        "建一个有 3 次清晰提交的仓库，包含 .gitignore、README 和一次用 git diff 解释的改动。"
      ],
      "source": "Git 官方文档、Pro Git、Linux man-pages 与真实工程流程",
      "lessons": [
        {
          "id": "foundation-2-1",
          "title": "2.1 工作区、暂存区与版本库",
          "minutes": 40,
          "lead": "工作区是你看得见的文件，暂存区（index）是下一次提交的快照，版本库是 `.git` 里的对象数据库。 这一课把「工作区、暂存区与版本库」放进可复现实验，再接到课程社区。",
          "source": "Git 官方文档、Pro Git、Linux man-pages 与真实工程流程",
          "sections": [
            {
              "h": "精确口径：先把概念钉准",
              "p": "工作区是你看得见的文件，暂存区（index）是下一次提交的快照，版本库是 `.git` 里的对象数据库。`git diff` 比较工作区与暂存区，`git diff --cached` 比较暂存区与 HEAD；`git status` 只是在帮你区分这三层。理解这三层，才不会把“没 add”和“没 commit”混为一谈。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "index 不是“文件列表”，而是一棵记录 blob、tree 和路径的树；`git add` 把工作区内容写入对象库并更新索引。`git diff --cached` 比较的是 index 与 HEAD，不是“暂存区文件内容”与工作区。理解 tree 结构，才能解释为什么 `git add` 后修改文件，`git diff` 会再次出现同一路径。"
            },
            {
              "h": "最小验证：工作区、暂存区与版本库",
              "p": "只改一个变量，先拿到可重复的基线；示例以 macOS/Linux 为准，路径、版本或 shell 不同时记录实际值，不要照抄预期。",
              "code": "git status --short\nprintf 'draft\\n' >> notes.txt\ngit diff -- notes.txt\ngit add notes.txt\ngit diff --cached -- notes.txt\ngit status --short",
              "output": " M notes.txt\n+ draft\n M  notes.txt",
              "tip": "提交前先看 `git diff --cached`；`git add -p` 可以只暂存同一文件里的部分改动。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：`git diff` 看不到刚改的文件 → 文件可能未跟踪，先 `git status`。\n\n• 症状：提交内容与预期不符 → 对比 `git diff` 与 `git diff --cached`。\n\n• 症状：想撤销暂存但保留工作区 → `git restore --staged <path>`。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在一个从单人脚本长成三人协作的课程社区仓库里，这一章的项目场景是：Git 不是网盘。它记录的是“从哪个版本、改了哪些行、为什么改”，工作区、暂存区和版本库三层要能分开看。\n\n本课对应的交付物是：一条可复查的证据。先把上面的命令、断言或结构落进 README、脚本、代码或测试，再补一个失败分支；不要只留下截图，留一条别人能重跑的命令和一条能回归的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：提交前先看 `git diff --cached`；`git add -p` 可以只暂存同一文件里的部分改动。\n\n验收：能指出某个改动当前位于工作区、暂存区还是已经进入 HEAD，并用两条 diff 命令证明。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "工作区是你看得见的文件，暂存区（index）是下一次提交的快照，版本库是 `.git` 里的对象数据库。",
            "能独立解释「工作区、暂存区与版本库」的输入、输出和失败条件。",
            "失败时先检查：提交前先看 `git diff --cached`；`git add -p` 可以只暂存同一文件里的部分改动。",
            "交付证据：能指出某个改动当前位于工作区、暂存区还是已经进入 HEAD，并用两条 diff 命令证明。"
          ],
          "practice": "在一个从单人脚本长成三人协作的课程社区仓库中完成一次「工作区、暂存区与版本库」的最小验证，把命令、输出和失败提示写进 README 或测试。验收线：能指出某个改动当前位于工作区、暂存区还是已经进入 HEAD，并用两条 diff 命令证明。"
        },
        {
          "id": "foundation-2-2",
          "title": "2.2 git init 与第一条 commit",
          "minutes": 45,
          "lead": "`git init` 创建仓库和默认分支；第一条 commit 把暂存区的内容写成不可变对象，并让 HEAD 指向它。 这一课把「git init 与第一条 commit」放进可复现实验，再接到课程社区。",
          "source": "Git 官方文档、Pro Git、Linux man-pages 与真实工程流程",
          "sections": [
            {
              "h": "精确口径：先把概念钉准",
              "p": "`git init` 创建仓库和默认分支；第一条 commit 把暂存区的内容写成不可变对象，并让 HEAD 指向它。提交前必须配置 `user.name` 和 `user.email`，否则 Git 会拒绝或写入错误身份。`git init -b main` 可以避免依赖全局默认分支名。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "commit 对象包含 tree、parent、author、committer 和 message；tree 指向本次快照的目录结构。`git cat-file -p HEAD` 可以看到这些字段。第一条 commit 没有 parent，因此是根提交；分支名只是指向它的 ref，删除分支不会删除 commit 对象，除非垃圾回收。"
            },
            {
              "h": "最小验证：git init 与第一条 commit",
              "p": "只改一个变量，先拿到可重复的基线；示例以 macOS/Linux 为准，路径、版本或 shell 不同时记录实际值，不要照抄预期。",
              "code": "git init -b main course-community\ncd course-community\ngit config user.name \"Ada\"\ngit config user.email \"ada@example.com\"\nprintf '# Course Community\\n' > README.md\ngit add README.md\ngit commit -m \"docs: add project readme\"\ngit log --oneline --decorate",
              "output": "Initialized empty Git repository in .../course-community/.git/\n[main (root-commit) 4f2a1c7] docs: add project readme\n4f2a1c7 (HEAD -> main) docs: add project readme",
              "tip": "仓库级身份用 `git config`（不带 `--global`）；团队仓库不要提交个人 `.git/config`。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：commit 作者是别人 → `git config user.email` 检查仓库级配置。\n\n• 症状：空提交被拒绝 → 确认 index 有变化，或显式 `--allow-empty`。\n\n• 症状：想看清提交内容 → `git cat-file -p HEAD` + `git ls-tree HEAD`。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在一个从单人脚本长成三人协作的课程社区仓库里，这一章的项目场景是：Git 不是网盘。它记录的是“从哪个版本、改了哪些行、为什么改”，工作区、暂存区和版本库三层要能分开看。\n\n本课对应的交付物是：一条可复查的证据。先把上面的命令、断言或结构落进 README、脚本、代码或测试，再补一个失败分支；不要只留下截图，留一条别人能重跑的命令和一条能回归的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：仓库级身份用 `git config`（不带 `--global`）；团队仓库不要提交个人 `.git/config`。\n\n验收：新仓库有一条根提交，`git log` 能看到作者、时间和提交信息，`git status` 干净。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "`git init` 创建仓库和默认分支；第一条 commit 把暂存区的内容写成不可变对象，并让 HEAD 指向它。",
            "能独立解释「git init 与第一条 commit」的输入、输出和失败条件。",
            "失败时先检查：仓库级身份用 `git config`（不带 `--global`）；团队仓库不要提交个人 `.git/config`。",
            "交付证据：新仓库有一条根提交，`git log` 能看到作者、时间和提交信息，`git status` 干净。"
          ],
          "practice": "在一个从单人脚本长成三人协作的课程社区仓库中完成一次「git init 与第一条 commit」的最小验证，把命令、输出和失败提示写进 README 或测试。验收线：新仓库有一条根提交，`git log` 能看到作者、时间和提交信息，`git status` 干净。"
        },
        {
          "id": "foundation-2-3",
          "title": "2.3 status / diff / log 三件套",
          "minutes": 50,
          "lead": "`status` 回答“现在处于什么状态”，`diff` 回答“具体改了哪几行”，`log` 回答“历史发生了什么”。 这一课把「status / diff / log 三件套」放进可复现实验，再接到课程社区。",
          "source": "Git 官方文档、Pro Git、Linux man-pages 与真实工程流程",
          "sections": [
            {
              "h": "精确口径：先把概念钉准",
              "p": "`status` 回答“现在处于什么状态”，`diff` 回答“具体改了哪几行”，`log` 回答“历史发生了什么”。`git log --oneline --graph --decorate` 适合看分支结构；`git log -p -- path` 只看某文件的演变。不要用 `git status` 代替 diff，它不会告诉你代码差异。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "`git diff` 默认做行级比较并启用重命名检测；二进制文件只显示“Binary files differ”。`git log --follow` 能跨重命名追踪单文件，但只在单一路径历史上有效。`--stat` 是摘要，`--numstat` 适合脚本统计增删行。"
            },
            {
              "h": "最小验证：status / diff / log 三件套",
              "p": "只改一个变量，先拿到可重复的基线；示例以 macOS/Linux 为准，路径、版本或 shell 不同时记录实际值，不要照抄预期。",
              "code": "git status -sb\ngit diff --stat\ngit diff -- src/api/CourseController.java\ngit log --oneline --decorate --graph -5\ngit log -p -- README.md | head -n 30",
              "output": "## main...origin/main [ahead 1]\n src/api/CourseController.java | 12 ++++++------\n4f2a1c7 (HEAD -> main) docs: add project readme",
              "tip": "`git diff` 默认不显示未跟踪文件；新文件先 `git add -N` 或直接看文件内容。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：重命名后历史断了 → 用 `git log --follow -- <new-path>`。\n\n• 症状：diff 太大看不清 → `git diff --word-diff` 或 `--color-moved`。\n\n• 症状：想只看 staged → `git diff --cached --stat`。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在一个从单人脚本长成三人协作的课程社区仓库里，这一章的项目场景是：Git 不是网盘。它记录的是“从哪个版本、改了哪些行、为什么改”，工作区、暂存区和版本库三层要能分开看。\n\n本课对应的交付物是：一条可复查的证据。先把上面的命令、断言或结构落进 README、脚本、代码或测试，再补一个失败分支；不要只留下截图，留一条别人能重跑的命令和一条能回归的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：`git diff` 默认不显示未跟踪文件；新文件先 `git add -N` 或直接看文件内容。\n\n验收：能给出一条命令，分别回答“改了哪些文件”“某个文件改了什么”“这次提交属于哪个分支”。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "`status` 回答“现在处于什么状态”，`diff` 回答“具体改了哪几行”，`log` 回答“历史发生了什么”。",
            "能独立解释「status / diff / log 三件套」的输入、输出和失败条件。",
            "失败时先检查：`git diff` 默认不显示未跟踪文件；新文件先 `git add -N` 或直接看文件内容。",
            "交付证据：能给出一条命令，分别回答“改了哪些文件”“某个文件改了什么”“这次提交属于哪个分支”。"
          ],
          "practice": "在一个从单人脚本长成三人协作的课程社区仓库中完成一次「status / diff / log 三件套」的最小验证，把命令、输出和失败提示写进 README 或测试。验收线：能给出一条命令，分别回答“改了哪些文件”“某个文件改了什么”“这次提交属于哪个分支”。"
        },
        {
          "id": "foundation-2-4",
          "title": "2.4 提交信息写什么",
          "minutes": 40,
          "lead": "提交信息的第一行是摘要，写“做了什么”而不是“改了文件”；正文写为什么、影响和验证方式。 这一课把「提交信息写什么」放进可复现实验，再接到课程社区。",
          "source": "Git 官方文档、Pro Git、Linux man-pages 与真实工程流程",
          "sections": [
            {
              "h": "精确口径：先把概念钉准",
              "p": "提交信息的第一行是摘要，写“做了什么”而不是“改了文件”；正文写为什么、影响和验证方式。常用 Conventional Commits 前缀 `feat:`、`fix:`、`docs:`、`refactor:`、`test:`、`chore:`，让 changelog 和审查有稳定口径。一个提交只表达一个意图，不要把格式化与功能混在一起。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "提交信息也是协作接口：`git log --format`、changelog 工具和 release note 都会解析它。Conventional Commits 的 `type(scope): subject` 只是约定，不是 Git 强制；团队要在 CONTRIBUTING 里写清 type 列表和 breaking change 的写法，否则工具生成的结果不可信。"
            },
            {
              "h": "最小验证：提交信息写什么",
              "p": "只改一个变量，先拿到可重复的基线；示例以 macOS/Linux 为准，路径、版本或 shell 不同时记录实际值，不要照抄预期。",
              "code": "git commit -m \"feat: add course progress filter\" \\\n  -m \"Why: learners need to resume in-progress courses.\" \\\n  -m \"Test: pnpm test -- CourseFilter\"\ngit log -1 --format='%h%n%s%n%b'",
              "output": "a1b2c3d\nfeat: add course progress filter\nWhy: learners need to resume in-progress courses.\nTest: pnpm test -- CourseFilter",
              "tip": "摘要用祈使句、不超过约 72 个字符；破坏性变更写 `BREAKING CHANGE:` 并说明迁移方式。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：changelog 把 feat 漏了 → 检查标题是否符合 `type:` 前缀。\n\n• 症状：合并提交信息污染历史 → squash 或统一 merge commit 模板。\n\n• 症状：想补 trailer → `git commit --amend` 后用 `git interpret-trailers` 检查。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在一个从单人脚本长成三人协作的课程社区仓库里，这一章的项目场景是：Git 不是网盘。它记录的是“从哪个版本、改了哪些行、为什么改”，工作区、暂存区和版本库三层要能分开看。\n\n本课对应的交付物是：一条可复查的证据。先把上面的命令、断言或结构落进 README、脚本、代码或测试，再补一个失败分支；不要只留下截图，留一条别人能重跑的命令和一条能回归的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：摘要用祈使句、不超过约 72 个字符；破坏性变更写 `BREAKING CHANGE:` 并说明迁移方式。\n\n验收：一个提交的摘要能独立说明意图，正文能回答“为什么”和“怎么验证”。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "提交信息的第一行是摘要，写“做了什么”而不是“改了文件”；正文写为什么、影响和验证方式。",
            "能独立解释「提交信息写什么」的输入、输出和失败条件。",
            "失败时先检查：摘要用祈使句、不超过约 72 个字符；破坏性变更写 `BREAKING CHANGE:` 并说明迁移方式。",
            "交付证据：一个提交的摘要能独立说明意图，正文能回答“为什么”和“怎么验证”。"
          ],
          "practice": "在一个从单人脚本长成三人协作的课程社区仓库中完成一次「提交信息写什么」的最小验证，把命令、输出和失败提示写进 README 或测试。验收线：一个提交的摘要能独立说明意图，正文能回答“为什么”和“怎么验证”。"
        },
        {
          "id": "foundation-2-5",
          "title": "2.5 .gitignore 与不该进库的文件",
          "minutes": 45,
          "lead": "`.gitignore` 只忽略未跟踪文件；已经提交过的文件即使写进 ignore 也仍会被跟踪。 这一课把「.gitignore 与不该进库的文件」放进可复现实验，再接到课程社区。",
          "source": "Git 官方文档、Pro Git、Linux man-pages 与真实工程流程",
          "sections": [
            {
              "h": "精确口径：先把概念钉准",
              "p": "`.gitignore` 只忽略未跟踪文件；已经提交过的文件即使写进 ignore 也仍会被跟踪。忽略规则按行匹配，`/` 开头锚定仓库根，`!` 表示例外，`**` 匹配任意层级。`.env`、`node_modules/`、构建产物和本地缓存必须进 ignore，但锁文件要提交。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "ignore 规则的优先级按最后匹配决定，`!` 可以重新包含被前面忽略的路径，但父目录被忽略时子文件通常无法单独恢复。`.gitignore` 只影响未跟踪文件；对已跟踪文件无效。检查规则命中哪一条，用 `git check-ignore -v`，不要凭直觉猜。"
            },
            {
              "h": "最小验证：.gitignore 与不该进库的文件",
              "p": "只改一个变量，先拿到可重复的基线；示例以 macOS/Linux 为准，路径、版本或 shell 不同时记录实际值，不要照抄预期。",
              "code": "printf '.env\\nnode_modules/\\ndist/\\n*.log\\n' >> .gitignore\ngit check-ignore -v .env\ngit rm --cached .env\ngit status --short",
              "output": ".gitignore:1:.env\\t.env\nrm '.env'\n D .env",
              "tip": "怀疑规则没生效时用 `git check-ignore -v <path>`；它会告诉你命中了哪一行。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：`.env` 仍被提交 → `git ls-files .env` 确认已跟踪，再 `git rm --cached`。\n\n• 症状：`!` 规则不生效 → 检查父目录是否先被忽略。\n\n• 症状：规则跨平台不一致 → 用 `git check-ignore -v` 在 macOS/Linux 各跑一次。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在一个从单人脚本长成三人协作的课程社区仓库里，这一章的项目场景是：Git 不是网盘。它记录的是“从哪个版本、改了哪些行、为什么改”，工作区、暂存区和版本库三层要能分开看。\n\n本课对应的交付物是：一条可复查的证据。先把上面的命令、断言或结构落进 README、脚本、代码或测试，再补一个失败分支；不要只留下截图，留一条别人能重跑的命令和一条能回归的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：怀疑规则没生效时用 `git check-ignore -v <path>`；它会告诉你命中了哪一行。\n\n验收：能解释为什么某个文件仍出现在 status，并用 `git rm --cached` 把它移出跟踪但保留本地文件。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "`.gitignore` 只忽略未跟踪文件；已经提交过的文件即使写进 ignore 也仍会被跟踪。",
            "能独立解释「.gitignore 与不该进库的文件」的输入、输出和失败条件。",
            "失败时先检查：怀疑规则没生效时用 `git check-ignore -v <path>`；它会告诉你命中了哪一行。",
            "交付证据：能解释为什么某个文件仍出现在 status，并用 `git rm --cached` 把它移出跟踪但保留本地文件。"
          ],
          "practice": "在一个从单人脚本长成三人协作的课程社区仓库中完成一次「.gitignore 与不该进库的文件」的最小验证，把命令、输出和失败提示写进 README 或测试。验收线：能解释为什么某个文件仍出现在 status，并用 `git rm --cached` 把它移出跟踪但保留本地文件。"
        }
      ]
    },
    {
      "id": "foundation-ch03",
      "part": 2,
      "number": 3,
      "title": "分支、合并与冲突",
      "summary": "分支不是复制文件夹，而是一个可移动的提交指针。真正要学的是：什么时候开分支、怎么合并、冲突时如何保留两边意图。",
      "goals": [
        "能用自己的话说清「branch 的本质是指针」的输入、输出和失败条件。",
        "能用自己的话说清「switch -c 与命名约定」的输入、输出和失败条件。",
        "能用自己的话说清「fast-forward 与 --no-ff」的输入、输出和失败条件。",
        "在一个仓库里制造一次 README 冲突，保留双方意图解决，并用 git log --graph 解释合并历史。"
      ],
      "source": "Git 官方文档、Pro Git、Linux man-pages 与真实工程流程",
      "lessons": [
        {
          "id": "foundation-3-1",
          "title": "3.1 branch 的本质是指针",
          "minutes": 40,
          "lead": "分支只是一个指向提交的引用，创建分支不会复制文件。 这一课把「branch 的本质是指针」放进可复现实验，再接到课程社区。",
          "source": "Git 官方文档、Pro Git、Linux man-pages 与真实工程流程",
          "sections": [
            {
              "h": "精确口径：先把概念钉准",
              "p": "分支只是一个指向提交的引用，创建分支不会复制文件。HEAD 通常指向当前分支；`git switch` 改变 HEAD 和工作区。分离头指针（detached HEAD）表示 HEAD 直接指向某个提交，此时提交不属于任何分支，必须先建分支再继续。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "分支引用存放在 `.git/refs/heads/`，也可能被 packed 到 `packed-refs`；HEAD 是指向 ref 的符号引用。分离头指针时 HEAD 直接存 commit SHA，`git switch -c` 会把当前提交变成新分支的起点。删除分支只删 ref，commit 仍可被 reflog 找到一段时间。"
            },
            {
              "h": "最小验证：branch 的本质是指针",
              "p": "只改一个变量，先拿到可重复的基线；示例以 macOS/Linux 为准，路径、版本或 shell 不同时记录实际值，不要照抄预期。",
              "code": "git branch -v\ncat .git/HEAD\ngit switch -c feature/course-filter\ngit branch --show-current\ngit rev-parse --short HEAD",
              "output": "  main 4f2a1c7 docs: add project readme\nref: refs/heads/main\nfeature/course-filter\n4f2a1c7",
              "tip": "不要直接编辑 `.git/HEAD`；用 `git switch` / `git branch`，让引用和工作区一起更新。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：`git branch` 看不到当前分支 → `git symbolic-ref -q HEAD` 检查是否 detached。\n\n• 症状：提交后切走丢失 → `git reflog` 找回，再建分支。\n\n• 症状：分支指向不对 → `git show-ref --heads` 对比 SHA。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在一个从单人脚本长成三人协作的课程社区仓库里，这一章的项目场景是：分支不是复制文件夹，而是一个可移动的提交指针。真正要学的是：什么时候开分支、怎么合并、冲突时如何保留两边意图。\n\n本课对应的交付物是：一条可复查的证据。先把上面的命令、断言或结构落进 README、脚本、代码或测试，再补一个失败分支；不要只留下截图，留一条别人能重跑的命令和一条能回归的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：不要直接编辑 `.git/HEAD`；用 `git switch` / `git branch`，让引用和工作区一起更新。\n\n验收：能画出 HEAD → 分支 → 提交的关系，并解释为什么删除分支不会删除提交。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "分支只是一个指向提交的引用，创建分支不会复制文件。",
            "能独立解释「branch 的本质是指针」的输入、输出和失败条件。",
            "失败时先检查：不要直接编辑 `.git/HEAD`；用 `git switch` / `git branch`，让引用和工作区一起更新。",
            "交付证据：能画出 HEAD → 分支 → 提交的关系，并解释为什么删除分支不会删除提交。"
          ],
          "practice": "在一个从单人脚本长成三人协作的课程社区仓库中完成一次「branch 的本质是指针」的最小验证，把命令、输出和失败提示写进 README 或测试。验收线：能画出 HEAD → 分支 → 提交的关系，并解释为什么删除分支不会删除提交。"
        },
        {
          "id": "foundation-3-2",
          "title": "3.2 switch -c 与命名约定",
          "minutes": 45,
          "lead": "`git switch -c <name>` 从当前 HEAD 创建并切换分支；命名要能看出意图和范围，例如 `feature/course-filter`、`fix/login-expiry`。 这一课把「switch -c 与命名约定」放进可复现实验，再接到课程社区。",
          "source": "Git 官方文档、Pro Git、Linux man-pages 与真实工程流程",
          "sections": [
            {
              "h": "精确口径：先把概念钉准",
              "p": "`git switch -c <name>` 从当前 HEAD 创建并切换分支；命名要能看出意图和范围，例如 `feature/course-filter`、`fix/login-expiry`。分支名不是权限边界，真正的保护靠远端规则和评审。创建前先确认工作区干净或已暂存，否则改动会跟着你到新分支。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "分支名会变成 ref 路径的一部分，因此不能包含空格、`..`、`~`、`^`、`:` 等字符；`git check-ref-format --branch` 可以预检。命名约定是团队协议，不是 Git 功能；用 `feature/`、`fix/`、`release/` 前缀能让 CI 和权限规则按模式匹配。"
            },
            {
              "h": "最小验证：switch -c 与命名约定",
              "p": "只改一个变量，先拿到可重复的基线；示例以 macOS/Linux 为准，路径、版本或 shell 不同时记录实际值，不要照抄预期。",
              "code": "git status --short\ngit switch -c feature/course-filter\ngit branch --show-current\ngit status -sb",
              "output": "## feature/course-filter\nfeature/course-filter\n## feature/course-filter...origin/main",
              "tip": "分支名用短横线分隔、避免空格和中文；长期分支用 `release/`、`hotfix/` 前缀区分。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：`git switch -c` 报 invalid reference → 用 `git check-ref-format --branch <name>` 验证。\n\n• 症状：分支基于错误提交 → `git merge-base <branch> main` 对比。\n\n• 症状：本地分支名与远程不一致 → `git push -u origin <local>:<remote>`。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在一个从单人脚本长成三人协作的课程社区仓库里，这一章的项目场景是：分支不是复制文件夹，而是一个可移动的提交指针。真正要学的是：什么时候开分支、怎么合并、冲突时如何保留两边意图。\n\n本课对应的交付物是：一条可复查的证据。先把上面的命令、断言或结构落进 README、脚本、代码或测试，再补一个失败分支；不要只留下截图，留一条别人能重跑的命令和一条能回归的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：分支名用短横线分隔、避免空格和中文；长期分支用 `release/`、`hotfix/` 前缀区分。\n\n验收：能从 main 创建功能分支、完成一次提交，并说清它基于哪个提交。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "`git switch -c <name>` 从当前 HEAD 创建并切换分支；",
            "能独立解释「switch -c 与命名约定」的输入、输出和失败条件。",
            "失败时先检查：分支名用短横线分隔、避免空格和中文；长期分支用 `release/`、`hotfix/` 前缀区分。",
            "交付证据：能从 main 创建功能分支、完成一次提交，并说清它基于哪个提交。"
          ],
          "practice": "在一个从单人脚本长成三人协作的课程社区仓库中完成一次「switch -c 与命名约定」的最小验证，把命令、输出和失败提示写进 README 或测试。验收线：能从 main 创建功能分支、完成一次提交，并说清它基于哪个提交。"
        },
        {
          "id": "foundation-3-3",
          "title": "3.3 fast-forward 与 --no-ff",
          "minutes": 50,
          "lead": "fast-forward 合并只是把目标分支指针前移，不产生合并提交；`--no-ff` 强制创建合并提交，保留“这里曾有一个功能分支”的历史。 这一课把「fast-forward 与 --no-ff」放进可复现实验，再接到课程社区。",
          "source": "Git 官方文档、Pro Git、Linux man-pages 与真实工程流程",
          "sections": [
            {
              "h": "精确口径：先把概念钉准",
              "p": "fast-forward 合并只是把目标分支指针前移，不产生合并提交；`--no-ff` 强制创建合并提交，保留“这里曾有一个功能分支”的历史。快进要求目标分支是当前分支的祖先，否则 Git 会拒绝。团队要在合并策略上统一，否则历史图会一半线性、一半合并提交。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "合并的三方是当前分支、目标分支和它们的 merge base；`--no-ff` 仍以 merge base 做三方合并，只是强制生成合并提交。快进不创建新树，只移动指针；因此 `git log --first-parent` 会把快进的历史压平。合并策略影响回滚粒度：一个 merge commit 可以整体 revert。"
            },
            {
              "h": "最小验证：fast-forward 与 --no-ff",
              "p": "只改一个变量，先拿到可重复的基线；示例以 macOS/Linux 为准，路径、版本或 shell 不同时记录实际值，不要照抄预期。",
              "code": "git switch main\ngit merge --ff-only feature/course-filter\ngit log --graph --oneline --all -5\ngit switch -c feature/footer\ngit commit --allow-empty -m \"feat: footer\"\ngit switch main\ngit merge --no-ff feature/footer -m \"merge: footer\"\ngit log --graph --oneline --all -5",
              "output": "*   e5f6a7b merge: footer\n|\\\n| * d4c3b2a feat: footer\n|/\n* a1b2c3d feat: add course progress filter",
              "tip": "发布分支或需要保留功能边界时用 `--no-ff`；小团队线性历史可以用 rebase/squash，但不要混用导致重复提交。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：`--ff-only` 失败 → `git merge-base --is-ancestor origin/main main` 判断是否可快进。\n\n• 症状：合并后历史图混乱 → 统一 `merge.ff` / `pull.rebase` 配置。\n\n• 症状：想取消合并提交 → `git revert -m 1 <merge-sha>`。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在一个从单人脚本长成三人协作的课程社区仓库里，这一章的项目场景是：分支不是复制文件夹，而是一个可移动的提交指针。真正要学的是：什么时候开分支、怎么合并、冲突时如何保留两边意图。\n\n本课对应的交付物是：一条可复查的证据。先把上面的命令、断言或结构落进 README、脚本、代码或测试，再补一个失败分支；不要只留下截图，留一条别人能重跑的命令和一条能回归的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：发布分支或需要保留功能边界时用 `--no-ff`；小团队线性历史可以用 rebase/squash，但不要混用导致重复提交。\n\n验收：能解释当前合并是快进还是三方合并，并用 `git log --graph` 指出合并提交的父提交。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "fast-forward 合并只是把目标分支指针前移，不产生合并提交；`--no-ff` 强制创建合并提交，保留“这里曾有一个功能分支”的历史。",
            "能独立解释「fast-forward 与 --no-ff」的输入、输出和失败条件。",
            "失败时先检查：发布分支或需要保留功能边界时用 `--no-ff`；小团队线性历史可以用 rebase/squash，但不要混用导致重复提交。",
            "交付证据：能解释当前合并是快进还是三方合并，并用 `git log --graph` 指出合并提交的父提交。"
          ],
          "practice": "在一个从单人脚本长成三人协作的课程社区仓库中完成一次「fast-forward 与 --no-ff」的最小验证，把命令、输出和失败提示写进 README 或测试。验收线：能解释当前合并是快进还是三方合并，并用 `git log --graph` 指出合并提交的父提交。"
        },
        {
          "id": "foundation-3-4",
          "title": "3.4 冲突标记与三方合并",
          "minutes": 40,
          "lead": "冲突发生在两个提交修改了同一文件的同一区域，Git 无法自动决定保留哪边。 这一课把「冲突标记与三方合并」放进可复现实验，再接到课程社区。",
          "source": "Git 官方文档、Pro Git、Linux man-pages 与真实工程流程",
          "sections": [
            {
              "h": "精确口径：先把概念钉准",
              "p": "冲突发生在两个提交修改了同一文件的同一区域，Git 无法自动决定保留哪边。冲突标记 `<<<<<<<`、`=======`、`>>>>>>>` 只是提示，不是要你选一边删除；正确做法是读两边的意图，合成一个能通过测试的结果。解决后用 `git add` 标记已解决，再 `git commit` 完成合并。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "冲突标记只是文本，真正的解决发生在索引里：`git add` 把工作区版本写入 stage 0，清除 stage 1/2/3。`merge.conflictStyle=zdiff3` 会显示共同祖先，帮助判断两边意图。`git rerere` 可以记录并复用冲突解决，但只适合重复冲突，不适合替代理解。"
            },
            {
              "h": "最小验证：冲突标记与三方合并",
              "p": "只改一个变量，先拿到可重复的基线；示例以 macOS/Linux 为准，路径、版本或 shell 不同时记录实际值，不要照抄预期。",
              "code": "git switch -c feature/title\nprintf 'Course Community v2\\n' > README.md\ngit commit -am \"feat: update title\"\ngit switch main\nprintf 'Course Community\\n' > README.md\ngit commit -am \"docs: fix title\"\ngit merge feature/title\ngit diff --name-only --diff-filter=U\ngit add README.md\ngit commit -m 'merge: reconcile title'\n",
              "output": "Auto-merging README.md\nCONFLICT (content): Merge conflict in README.md\nREADME.md\n[main 9c1d0aa] merge: reconcile title",
              "tip": "冲突时先看 `git log --merge` 和两边 diff；不要用 `--ours/--theirs` 盲选，除非你确定另一边完全不需要。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：冲突文件太多 → `git diff --name-only --diff-filter=U` 列出未解决。\n\n• 症状：误用 ours/theirs 丢代码 → 用 `git checkout --conflict=zdiff3` 重新生成标记。\n\n• 症状：解决后仍有标记 → `grep -R '<<<<<<<'` 全仓检查。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在一个从单人脚本长成三人协作的课程社区仓库里，这一章的项目场景是：分支不是复制文件夹，而是一个可移动的提交指针。真正要学的是：什么时候开分支、怎么合并、冲突时如何保留两边意图。\n\n本课对应的交付物是：一条可复查的证据。先把上面的命令、断言或结构落进 README、脚本、代码或测试，再补一个失败分支；不要只留下截图，留一条别人能重跑的命令和一条能回归的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：冲突时先看 `git log --merge` 和两边 diff；不要用 `--ours/--theirs` 盲选，除非你确定另一边完全不需要。\n\n验收：能制造一次冲突，说明两边各改了什么，并让合并后的文件通过原有测试。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "冲突发生在两个提交修改了同一文件的同一区域，Git 无法自动决定保留哪边。",
            "能独立解释「冲突标记与三方合并」的输入、输出和失败条件。",
            "失败时先检查：冲突时先看 `git log --merge` 和两边 diff；不要用 `--ours/--theirs` 盲选，除非你确定另一边完全不需要。",
            "交付证据：能制造一次冲突，说明两边各改了什么，并让合并后的文件通过原有测试。"
          ],
          "practice": "在一个从单人脚本长成三人协作的课程社区仓库中完成一次「冲突标记与三方合并」的最小验证，把命令、输出和失败提示写进 README 或测试。验收线：能制造一次冲突，说明两边各改了什么，并让合并后的文件通过原有测试。"
        },
        {
          "id": "foundation-3-5",
          "title": "3.5 merge --abort / revert 回滚",
          "minutes": 45,
          "lead": "`git merge --abort` 放弃未完成的合并，把工作区恢复到合并前；它不能撤销已经完成的合并提交。 这一课把「merge --abort / revert 回滚」放进可复现实验，再接到课程社区。",
          "source": "Git 官方文档、Pro Git、Linux man-pages 与真实工程流程",
          "sections": [
            {
              "h": "精确口径：先把概念钉准",
              "p": "`git merge --abort` 放弃未完成的合并，把工作区恢复到合并前；它不能撤销已经完成的合并提交。`git revert <commit>` 生成一个反向提交，安全地撤销历史中的某次变更；`git reset --hard` 会改写当前分支并丢工作区，只适合未共享的本地提交。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "`revert` 生成反向补丁，历史保留完整，适合已共享分支；`reset` 移动当前分支指针，可能丢提交，只适合本地未推送。`reflog` 是最后的安全网，但不会永久保留。回滚合并提交要指定 `-m 1` 保留主线父提交。"
            },
            {
              "h": "最小验证：merge --abort / revert 回滚",
              "p": "只改一个变量，先拿到可重复的基线；示例以 macOS/Linux 为准，路径、版本或 shell 不同时记录实际值，不要照抄预期。",
              "code": "git merge --abort\ngit log --oneline -3\ngit revert --no-edit 9c1d0aa\ngit log --oneline -3",
              "output": "a1b2c3d docs: fix title\ne5f6a7b merge: footer\n[main f7e8d9c] Revert \"merge: footer\"\na1b2c3d docs: fix title",
              "tip": "已经推送的提交用 revert，不要用 reset + force push；回滚也要走 PR 和测试。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：revert 后仍有冲突 → 先 `git revert --abort`，再逐个文件解决。\n\n• 症状：误 reset 丢提交 → `git reflog` 找 SHA，建临时分支恢复。\n\n• 症状：回滚合并后代码少了一半 → 检查 `-m 1` 是否选对父提交。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在一个从单人脚本长成三人协作的课程社区仓库里，这一章的项目场景是：分支不是复制文件夹，而是一个可移动的提交指针。真正要学的是：什么时候开分支、怎么合并、冲突时如何保留两边意图。\n\n本课对应的交付物是：一条可复查的证据。先把上面的命令、断言或结构落进 README、脚本、代码或测试，再补一个失败分支；不要只留下截图，留一条别人能重跑的命令和一条能回归的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：已经推送的提交用 revert，不要用 reset + force push；回滚也要走 PR 和测试。\n\n验收：能区分“取消未完成合并”和“撤销已完成提交”，并各演练一次。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "`git merge --abort` 放弃未完成的合并，把工作区恢复到合并前；它不能撤销已经完成的合并提交。",
            "能独立解释「merge --abort / revert 回滚」的输入、输出和失败条件。",
            "失败时先检查：已经推送的提交用 revert，不要用 reset + force push；回滚也要走 PR 和测试。",
            "交付证据：能区分“取消未完成合并”和“撤销已完成提交”，并各演练一次。"
          ],
          "practice": "在一个从单人脚本长成三人协作的课程社区仓库中完成一次「merge --abort / revert 回滚」的最小验证，把命令、输出和失败提示写进 README 或测试。验收线：能区分“取消未完成合并”和“撤销已完成提交”，并各演练一次。"
        }
      ]
    },
    {
      "id": "foundation-ch04",
      "part": 2,
      "number": 4,
      "title": "远程协作与 Pull Request",
      "summary": "本地提交只完成一半。远程、upstream、fetch 与 push 决定你的历史如何交给团队；PR 则是让别人理解、审查和合并的入口。",
      "goals": [
        "能用自己的话说清「remote 与 origin」的输入、输出和失败条件。",
        "能用自己的话说清「fetch / pull / push 的差异」的输入、输出和失败条件。",
        "能用自己的话说清「upstream 与分支跟踪」的输入、输出和失败条件。",
        "为一个真实小改动开分支、写 PR 描述、回应一条 review 意见，并完成合并。"
      ],
      "source": "Git 官方文档、Pro Git、Linux man-pages 与真实工程流程",
      "lessons": [
        {
          "id": "foundation-4-1",
          "title": "4.1 remote 与 origin",
          "minutes": 40,
          "lead": "`origin` 只是团队约定的默认远程名，不是特殊关键字；它指向一个 URL，可以有多个 remote。 这一课把「remote 与 origin」放进可复现实验，再接到课程社区。",
          "source": "Git 官方文档、Pro Git、Linux man-pages 与真实工程流程",
          "sections": [
            {
              "h": "精确口径：先把概念钉准",
              "p": "`origin` 只是团队约定的默认远程名，不是特殊关键字；它指向一个 URL，可以有多个 remote。`git remote -v` 查看 fetch/push 地址，`git remote show origin` 查看跟踪分支和 HEAD。远程名可以改，但团队脚本和文档要同步，否则别人复制命令会失败。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "remote 配置包含 fetch 和 push 两个 URL 以及 refspec；`origin` 只是名字，`git remote rename` 会改本地配置，不会改服务器。`git ls-remote` 不下载对象，只列远程 ref，适合检查分支/tag 是否存在。认证失败要先区分 DNS、TCP、SSH key 和 token 权限。"
            },
            {
              "h": "最小验证：remote 与 origin",
              "p": "只改一个变量，先拿到可重复的基线；示例以 macOS/Linux 为准，路径、版本或 shell 不同时记录实际值，不要照抄预期。",
              "code": "git remote -v\ngit remote add origin git@github.com:team/course-community.git\ngit remote show origin\ngit remote rename origin upstream",
              "output": "origin  git@github.com:team/course-community.git (fetch)\norigin  git@github.com:team/course-community.git (push)\n* remote origin\n  Fetch URL: git@github.com:team/course-community.git\n  HEAD branch: main",
              "tip": "HTTPS 与 SSH 是两种认证方式，不要混用；CI 里通常用只读 token 或 deploy key。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：push 403 → `git remote get-url --push origin` 确认账号/URL。\n\n• 症状：远程分支看不到 → `git ls-remote --heads origin`。\n\n• 症状：fetch 很慢 → `git fetch --prune --dry-run` 看要更新哪些 ref。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在一个从单人脚本长成三人协作的课程社区仓库里，这一章的项目场景是：本地提交只完成一半。远程、upstream、fetch 与 push 决定你的历史如何交给团队；PR 则是让别人理解、审查和合并的入口。\n\n本课对应的交付物是：一条可复查的证据。先把上面的命令、断言或结构落进 README、脚本、代码或测试，再补一个失败分支；不要只留下截图，留一条别人能重跑的命令和一条能回归的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：HTTPS 与 SSH 是两种认证方式，不要混用；CI 里通常用只读 token 或 deploy key。\n\n验收：能说出当前分支跟踪哪个远程分支，并解释 `origin` 与 URL 的关系。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "`origin` 只是团队约定的默认远程名，不是特殊关键字；它指向一个 URL，可以有多个 remote。",
            "能独立解释「remote 与 origin」的输入、输出和失败条件。",
            "失败时先检查：HTTPS 与 SSH 是两种认证方式，不要混用；CI 里通常用只读 token 或 deploy key。",
            "交付证据：能说出当前分支跟踪哪个远程分支，并解释 `origin` 与 URL 的关系。"
          ],
          "practice": "在一个从单人脚本长成三人协作的课程社区仓库中完成一次「remote 与 origin」的最小验证，把命令、输出和失败提示写进 README 或测试。验收线：能说出当前分支跟踪哪个远程分支，并解释 `origin` 与 URL 的关系。"
        },
        {
          "id": "foundation-4-2",
          "title": "4.2 fetch / pull / push 的差异",
          "minutes": 45,
          "lead": "`fetch` 只更新远程跟踪引用，不改工作区；`pull` 等于 fetch 后再 merge 或 rebase；`push` 把本地提交写到远程。 这一课把「fetch / pull / push 的差异」放进可复现实验，再接到课程社区。",
          "source": "Git 官方文档、Pro Git、Linux man-pages 与真实工程流程",
          "sections": [
            {
              "h": "精确口径：先把概念钉准",
              "p": "`fetch` 只更新远程跟踪引用，不改工作区；`pull` 等于 fetch 后再 merge 或 rebase；`push` 把本地提交写到远程。`pull` 的默认行为取决于配置，团队应统一 `pull.ff` 或 `pull.rebase`。不要盲目 `pull` 后再 `push`，先看 `git log HEAD..origin/main` 有什么新提交。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "fetch 更新 `refs/remotes/origin/*`，这些是远程跟踪引用，不是本地分支。`pull` 的合并方式由 `pull.rebase`、`pull.ff` 和分支配置决定；`pull --ff-only` 在分叉时直接失败，是最安全的默认。`push` 被拒通常表示远程有新提交，先 fetch 再决定 merge/rebase。"
            },
            {
              "h": "最小验证：fetch / pull / push 的差异",
              "p": "只改一个变量，先拿到可重复的基线；示例以 macOS/Linux 为准，路径、版本或 shell 不同时记录实际值，不要照抄预期。",
              "code": "git fetch origin\ngit log --oneline HEAD..origin/main\ngit pull --ff-only origin main\ngit push origin main\ngit status -sb",
              "output": "## main...origin/main\n(no output from log)\nAlready up to date.\nTo github.com:team/course-community.git\n   a1b2c3d..e5f6a7b  main -> main",
              "tip": "本地有未提交改动时先 stash 或提交；`pull` 失败不要用 `--force` 硬覆盖。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：pull 产生意外 merge commit → 设置 `pull.ff=only` 或 `pull.rebase=true`。\n\n• 症状：push 被 non-fast-forward 拒绝 → `git fetch` 后 `git log HEAD..origin/main`。\n\n• 症状：远程删除的分支仍在本地 → `git fetch --prune`。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在一个从单人脚本长成三人协作的课程社区仓库里，这一章的项目场景是：本地提交只完成一半。远程、upstream、fetch 与 push 决定你的历史如何交给团队；PR 则是让别人理解、审查和合并的入口。\n\n本课对应的交付物是：一条可复查的证据。先把上面的命令、断言或结构落进 README、脚本、代码或测试，再补一个失败分支；不要只留下截图，留一条别人能重跑的命令和一条能回归的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：本地有未提交改动时先 stash 或提交；`pull` 失败不要用 `--force` 硬覆盖。\n\n验收：能解释 fetch 后工作区为什么没变，以及 pull 的合并方式由什么配置决定。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "`fetch` 只更新远程跟踪引用，不改工作区；`pull` 等于 fetch 后再 merge 或 rebase；`push` 把本地提交写到远程。",
            "能独立解释「fetch / pull / push 的差异」的输入、输出和失败条件。",
            "失败时先检查：本地有未提交改动时先 stash 或提交；`pull` 失败不要用 `--force` 硬覆盖。",
            "交付证据：能解释 fetch 后工作区为什么没变，以及 pull 的合并方式由什么配置决定。"
          ],
          "practice": "在一个从单人脚本长成三人协作的课程社区仓库中完成一次「fetch / pull / push 的差异」的最小验证，把命令、输出和失败提示写进 README 或测试。验收线：能解释 fetch 后工作区为什么没变，以及 pull 的合并方式由什么配置决定。"
        },
        {
          "id": "foundation-4-3",
          "title": "4.3 upstream 与分支跟踪",
          "minutes": 50,
          "lead": "upstream 是当前本地分支跟踪的远程分支；`git push -u origin <branch>` 建立跟踪，之后可以直接 `git push` / `git pull`。 这一课把「upstream 与分支跟踪」放进可复现实验，再接到课程社区。",
          "source": "Git 官方文档、Pro Git、Linux man-pages 与真实工程流程",
          "sections": [
            {
              "h": "精确口径：先把概念钉准",
              "p": "upstream 是当前本地分支跟踪的远程分支；`git push -u origin <branch>` 建立跟踪，之后可以直接 `git push` / `git pull`。`git branch -vv` 显示 ahead/behind 和跟踪关系。没有 upstream 时 `git status` 不会告诉你落后多少，协作时容易漏拉。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "upstream 配置存在 `.git/config` 的 `branch.<name>.merge` 与 `remote` 字段；`@{u}` 是它的简写。没有 upstream 时 `git status` 不显示 ahead/behind。`push.default` 决定不带参数的 push 推到哪里，`simple` 是常见默认。"
            },
            {
              "h": "最小验证：upstream 与分支跟踪",
              "p": "只改一个变量，先拿到可重复的基线；示例以 macOS/Linux 为准，路径、版本或 shell 不同时记录实际值，不要照抄预期。",
              "code": "git switch -c docs/api-example\ngit push -u origin docs/api-example\ngit branch -vv\ngit branch --set-upstream-to=origin/main main\ngit status -sb",
              "output": "* docs/api-example a1b2c3d [origin/docs/api-example] docs: add API example\n  main             e5f6a7b [origin/main] merge: footer",
              "tip": "分支名与远程不一致时用 `-u` 明确指定；删除远程分支后本地跟踪引用也要 `fetch --prune`。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：`git status` 不显示领先/落后 → `git branch -vv` 检查 upstream。\n\n• 症状：`git push` 推到错误分支 → `git config push.default` 与 `@{u}` 对比。\n\n• 症状：远程分支改名 → `git branch --set-upstream-to=origin/<new>`。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在一个从单人脚本长成三人协作的课程社区仓库里，这一章的项目场景是：本地提交只完成一半。远程、upstream、fetch 与 push 决定你的历史如何交给团队；PR 则是让别人理解、审查和合并的入口。\n\n本课对应的交付物是：一条可复查的证据。先把上面的命令、断言或结构落进 README、脚本、代码或测试，再补一个失败分支；不要只留下截图，留一条别人能重跑的命令和一条能回归的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：分支名与远程不一致时用 `-u` 明确指定；删除远程分支后本地跟踪引用也要 `fetch --prune`。\n\n验收：新建分支后能一次 `push` 成功，并能用 `branch -vv` 读出 ahead/behind。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "upstream 是当前本地分支跟踪的远程分支；`git push -u origin <branch>` 建立跟踪，之后可以直接 `git push` / `git pull`。",
            "能独立解释「upstream 与分支跟踪」的输入、输出和失败条件。",
            "失败时先检查：分支名与远程不一致时用 `-u` 明确指定；删除远程分支后本地跟踪引用也要 `fetch --prune`。",
            "交付证据：新建分支后能一次 `push` 成功，并能用 `branch -vv` 读出 ahead/behind。"
          ],
          "practice": "在一个从单人脚本长成三人协作的课程社区仓库中完成一次「upstream 与分支跟踪」的最小验证，把命令、输出和失败提示写进 README 或测试。验收线：新建分支后能一次 `push` 成功，并能用 `branch -vv` 读出 ahead/behind。"
        },
        {
          "id": "foundation-4-4",
          "title": "4.4 PR 描述与审查流程",
          "minutes": 40,
          "lead": "PR 描述要让审查者在不开会的情况下理解：改了什么、为什么、怎么验证、有什么风险。 这一课把「PR 描述与审查流程」放进可复现实验，再接到课程社区。",
          "source": "Git 官方文档、Pro Git、Linux man-pages 与真实工程流程",
          "sections": [
            {
              "h": "精确口径：先把概念钉准",
              "p": "PR 描述要让审查者在不开会的情况下理解：改了什么、为什么、怎么验证、有什么风险。标题写意图，正文写背景、方案、测试和截图；关联 issue 用 `Closes #12`。小而单一的 PR 更容易获得高质量 review，超过几百行的改动应先拆。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "PR 是审查单元，不是 commit 的展示页；描述要写意图、约束、测试和风险。Draft PR 适合 early feedback，但不要让 draft 长期挂着。PR 大小与 review 质量强相关：超过几百行时，审查者会转向“看起来没问题”，缺陷更容易漏过。"
            },
            {
              "h": "最小验证：PR 描述与审查流程",
              "p": "只改一个变量，先拿到可重复的基线；示例以 macOS/Linux 为准，路径、版本或 shell 不同时记录实际值，不要照抄预期。",
              "code": "gh pr create --title \"feat: add course progress filter\" --body \"$(cat <<'EOF'\n## What\nAdd an in-progress filter to the course list.\n\n## Why\nLearners need to resume unfinished courses.\n\n## Test\n- pnpm test -- CourseFilter\n- manual: filter with 0 / 3 / completed courses\nEOF\n)\"\n",
              "output": "https://github.com/team/course-community/pull/12\nChecks: 3 passing\nReviewers: 1 requested",
              "tip": "不要把 diff 直接贴进 PR 描述；写“ reviewer 需要知道什么”，而不是“我改了哪些行”。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：reviewer 只评论格式 → PR 描述缺少意图和风险，补 What/Why/Test。\n\n• 症状：CI 通过但线上失败 → 检查 PR 是否漏了迁移/配置/环境变量。\n\n• 症状：PR 太久没合 → 拆小或 rebase，减少冲突面。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在一个从单人脚本长成三人协作的课程社区仓库里，这一章的项目场景是：本地提交只完成一半。远程、upstream、fetch 与 push 决定你的历史如何交给团队；PR 则是让别人理解、审查和合并的入口。\n\n本课对应的交付物是：一条可复查的证据。先把上面的命令、断言或结构落进 README、脚本、代码或测试，再补一个失败分支；不要只留下截图，留一条别人能重跑的命令和一条能回归的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：不要把 diff 直接贴进 PR 描述；写“ reviewer 需要知道什么”，而不是“我改了哪些行”。\n\n验收：一个不熟悉上下文的人只读 PR 描述就能复现测试并判断风险。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "PR 描述要让审查者在不开会的情况下理解：改了什么、为什么、怎么验证、有什么风险。",
            "能独立解释「PR 描述与审查流程」的输入、输出和失败条件。",
            "失败时先检查：不要把 diff 直接贴进 PR 描述；写“ reviewer 需要知道什么”，而不是“我改了哪些行”。",
            "交付证据：一个不熟悉上下文的人只读 PR 描述就能复现测试并判断风险。"
          ],
          "practice": "在一个从单人脚本长成三人协作的课程社区仓库中完成一次「PR 描述与审查流程」的最小验证，把命令、输出和失败提示写进 README 或测试。验收线：一个不熟悉上下文的人只读 PR 描述就能复现测试并判断风险。"
        },
        {
          "id": "foundation-4-5",
          "title": "4.5 保护分支与合并策略",
          "minutes": 45,
          "lead": "保护分支通过规则阻止直接 push、强制推送和删除，并要求 CI、评审或签名通过。 这一课把「保护分支与合并策略」放进可复现实验，再接到课程社区。",
          "source": "Git 官方文档、Pro Git、Linux man-pages 与真实工程流程",
          "sections": [
            {
              "h": "精确口径：先把概念钉准",
              "p": "保护分支通过规则阻止直接 push、强制推送和删除，并要求 CI、评审或签名通过。合并策略要统一：merge commit 保留分支历史，squash 把分支压成一个提交，rebase 保持线性。选择取决于团队对历史可读性和回滚粒度的要求，不要在同一仓库随意切换。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "保护分支规则通常包含 required checks、review 数、linear history、禁止 force push 和删除。GitHub 的 rulesets 与 branch protection 有重叠，企业仓库可能两层都开。squash 合并会把分支多个 commit 压成一个，原 commit SHA 不再在主线上，但仍在 reflog/PR 里可查。"
            },
            {
              "h": "最小验证：保护分支与合并策略",
              "p": "只改一个变量，先拿到可重复的基线；示例以 macOS/Linux 为准，路径、版本或 shell 不同时记录实际值，不要照抄预期。",
              "code": "gh api repos/team/course-community/branches/main/protection\ngh pr merge 12 --squash --delete-branch\ngit log --oneline --graph -5\ngit fetch --prune",
              "output": "required_status_checks: { strict: true, contexts: [ci/test] }\nrequired_pull_request_reviews: { required_approving_review_count: 1 }\n[main 7a8b9c0] feat: add course progress filter (#12)",
              "tip": "保护分支规则要在仓库设置里验证，不要只看文档；合并后删除远程分支并本地 prune。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：无法 push main → 保护规则或权限限制，走 PR。\n\n• 症状：required check 一直 pending → 检查 workflow 触发条件与 job 名。\n\n• 症状：squash 后找不到原提交 → 在 PR 页面看 commit 列表或 reflog。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在一个从单人脚本长成三人协作的课程社区仓库里，这一章的项目场景是：本地提交只完成一半。远程、upstream、fetch 与 push 决定你的历史如何交给团队；PR 则是让别人理解、审查和合并的入口。\n\n本课对应的交付物是：一条可复查的证据。先把上面的命令、断言或结构落进 README、脚本、代码或测试，再补一个失败分支；不要只留下截图，留一条别人能重跑的命令和一条能回归的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：保护分支规则要在仓库设置里验证，不要只看文档；合并后删除远程分支并本地 prune。\n\n验收：能说出本仓库要求哪些检查、几个评审，以及 squash 后原分支提交去了哪里。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "保护分支通过规则阻止直接 push、强制推送和删除，并要求 CI、评审或签名通过。",
            "能独立解释「保护分支与合并策略」的输入、输出和失败条件。",
            "失败时先检查：保护分支规则要在仓库设置里验证，不要只看文档；合并后删除远程分支并本地 prune。",
            "交付证据：能说出本仓库要求哪些检查、几个评审，以及 squash 后原分支提交去了哪里。"
          ],
          "practice": "在一个从单人脚本长成三人协作的课程社区仓库中完成一次「保护分支与合并策略」的最小验证，把命令、输出和失败提示写进 README 或测试。验收线：能说出本仓库要求哪些检查、几个评审，以及 squash 后原分支提交去了哪里。"
        }
      ]
    },
    {
      "id": "foundation-ch05",
      "part": 3,
      "number": 5,
      "title": "Linux 文件、权限与进程",
      "summary": "服务跑不起来，很多时候不是代码错，而是文件权限、端口占用、进程残留或日志没看。Linux 基本功是全栈排障的地基。",
      "goals": [
        "能用自己的话说清「文件、目录与查找」的输入、输出和失败条件。",
        "能用自己的话说清「chmod / chown 与最小权限」的输入、输出和失败条件。",
        "能用自己的话说清「ps / top / kill 与信号」的输入、输出和失败条件。",
        "用 ss 找到占用 8080 的进程，写出它的启动用户、父进程和一条安全的停止命令。"
      ],
      "source": "Git 官方文档、Pro Git、Linux man-pages 与真实工程流程",
      "lessons": [
        {
          "id": "foundation-5-1",
          "title": "5.1 文件、目录与查找",
          "minutes": 40,
          "lead": "Linux 把文件、目录和设备都当文件；目录的 `x` 权限决定能否进入，`r` 决定能否列出名称。 这一课把「文件、目录与查找」放进可复现实验，再接到课程社区。",
          "source": "Git 官方文档、Pro Git、Linux man-pages 与真实工程流程",
          "sections": [
            {
              "h": "精确口径：先把概念钉准",
              "p": "Linux 把文件、目录和设备都当文件；目录的 `x` 权限决定能否进入，`r` 决定能否列出名称。`find` 按路径、名称、时间、大小筛选并执行动作，`stat` 看 inode、权限和时间。不要用 `ls` 的输出做脚本判断，解析文件名要用 `find -print0` 配合 `xargs -0`。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "目录的 `r` 只允许列名字，`x` 才允许穿过；删除文件需要父目录的 `w+x`，不是文件自身的 `w`。硬链接共享 inode，软链只是路径；`find -L` 跟随软链，`-P` 不跟随。`du` 统计磁盘块，`stat` 的 size 是逻辑字节数，两者可能不同。"
            },
            {
              "h": "最小验证：文件、目录与查找",
              "p": "只改一个变量，先拿到可重复的基线；示例以 macOS/Linux 为准，路径、版本或 shell 不同时记录实际值，不要照抄预期。",
              "code": "ls -la\nfind . -maxdepth 2 -type f -name '*.md' -print\nstat -c '%n %U:%G %a %s' README.md 2>/dev/null || stat -f '%N %Su:%Sg %Sp %z' README.md\ndu -sh .git",
              "output": "./README.md\nREADME.md deploy:deploy 640 128\n1.2M\t.git",
              "tip": "文件名可能含空格或换行；批量处理用 `find ... -print0 | xargs -0`，不要用 `for f in $(ls)`。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：`find` 结果重复 → 检查软链与 `-L`，或用 `-xdev` 限制文件系统。\n\n• 症状：文件删不掉 → 检查父目录权限与 immutable 属性 `lsattr`。\n\n• 症状：磁盘满但 `du` 不大 → 检查被删除但仍被进程占用的文件 `lsof +L1`。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在一个从单人脚本长成三人协作的课程社区仓库里，这一章的项目场景是：服务跑不起来，很多时候不是代码错，而是文件权限、端口占用、进程残留或日志没看。Linux 基本功是全栈排障的地基。\n\n本课对应的交付物是：一条可复查的证据。先把上面的命令、断言或结构落进 README、脚本、代码或测试，再补一个失败分支；不要只留下截图，留一条别人能重跑的命令和一条能回归的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：文件名可能含空格或换行；批量处理用 `find ... -print0 | xargs -0`，不要用 `for f in $(ls)`。\n\n验收：能找出两层内所有 Markdown 文件，并读出某个文件的属主、权限和大小。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "Linux 把文件、目录和设备都当文件；目录的 `x` 权限决定能否进入，`r` 决定能否列出名称。",
            "能独立解释「文件、目录与查找」的输入、输出和失败条件。",
            "失败时先检查：文件名可能含空格或换行；批量处理用 `find ... -print0 | xargs -0`，不要用 `for f in $(ls)`。",
            "交付证据：能找出两层内所有 Markdown 文件，并读出某个文件的属主、权限和大小。"
          ],
          "practice": "在一个从单人脚本长成三人协作的课程社区仓库中完成一次「文件、目录与查找」的最小验证，把命令、输出和失败提示写进 README 或测试。验收线：能找出两层内所有 Markdown 文件，并读出某个文件的属主、权限和大小。"
        },
        {
          "id": "foundation-5-2",
          "title": "5.2 chmod / chown 与最小权限",
          "minutes": 45,
          "lead": "`chmod` 改权限位，`chown` 改属主/属组；服务应以专用低权限用户运行，文件只给必要权限。 这一课把「chmod / chown 与最小权限」放进可复现实验，再接到课程社区。",
          "source": "Git 官方文档、Pro Git、Linux man-pages 与真实工程流程",
          "sections": [
            {
              "h": "精确口径：先把概念钉准",
              "p": "`chmod` 改权限位，`chown` 改属主/属组；服务应以专用低权限用户运行，文件只给必要权限。数字模式 `640` 表示属主读写、属组只读、其他无权限；目录通常需要 `x` 才能进入。`chmod 777` 让任何用户可写，等于把漏洞敞开；先确认进程以谁运行，再给最小权限。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "权限位之外还有 ACL、SELinux/AppArmor 和 umask；`chmod` 只改传统位，ACL 可能仍然允许访问。`umask` 决定新建文件的默认权限，常见 022 得到 644。服务账号应使用独立用户、最小权限，不要把 `root` 或 `777` 当默认。"
            },
            {
              "h": "最小验证：chmod / chown 与最小权限",
              "p": "只改一个变量，先拿到可重复的基线；示例以 macOS/Linux 为准，路径、版本或 shell 不同时记录实际值，不要照抄预期。",
              "code": "id\nchown deploy:deploy .env\nchmod 640 .env\nstat -c '%U:%G %a' .env 2>/dev/null || stat -f '%Su:%Sg %Sp' .env\nnamei -l .env",
              "output": "uid=1000(deploy) gid=1000(deploy)\ndeploy:deploy 640\n-rw-r-----  deploy deploy .env",
              "tip": "改权限前先 `namei -l` 看整条路径；父目录没有 `x`，文件权限再对也打不开。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：chmod 后仍无权 → `getfacl` 检查 ACL，`ls -Z` 检查 SELinux。\n\n• 症状：新建文件权限不对 → `umask` 与父目录 setgid 位。\n\n• 症状：服务能读但写失败 → `namei -l` 看整条路径每一级权限。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在一个从单人脚本长成三人协作的课程社区仓库里，这一章的项目场景是：服务跑不起来，很多时候不是代码错，而是文件权限、端口占用、进程残留或日志没看。Linux 基本功是全栈排障的地基。\n\n本课对应的交付物是：一条可复查的证据。先把上面的命令、断言或结构落进 README、脚本、代码或测试，再补一个失败分支；不要只留下截图，留一条别人能重跑的命令和一条能回归的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：改权限前先 `namei -l` 看整条路径；父目录没有 `x`，文件权限再对也打不开。\n\n验收：能解释 640 与 777 的差别，并把一个敏感文件收敛到属主可读、属组只读。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "`chmod` 改权限位，`chown` 改属主/属组；服务应以专用低权限用户运行，文件只给必要权限。",
            "能独立解释「chmod / chown 与最小权限」的输入、输出和失败条件。",
            "失败时先检查：改权限前先 `namei -l` 看整条路径；父目录没有 `x`，文件权限再对也打不开。",
            "交付证据：能解释 640 与 777 的差别，并把一个敏感文件收敛到属主可读、属组只读。"
          ],
          "practice": "在一个从单人脚本长成三人协作的课程社区仓库中完成一次「chmod / chown 与最小权限」的最小验证，把命令、输出和失败提示写进 README 或测试。验收线：能解释 640 与 777 的差别，并把一个敏感文件收敛到属主可读、属组只读。"
        },
        {
          "id": "foundation-5-3",
          "title": "5.3 ps / top / kill 与信号",
          "minutes": 50,
          "lead": "进程有 PID、父进程、启动用户和命令行；`ps` 抓快照，`top`/`htop` 看动态资源占用。 这一课把「ps / top / kill 与信号」放进可复现实验，再接到课程社区。",
          "source": "Git 官方文档、Pro Git、Linux man-pages 与真实工程流程",
          "sections": [
            {
              "h": "精确口径：先把概念钉准",
              "p": "进程有 PID、父进程、启动用户和命令行；`ps` 抓快照，`top`/`htop` 看动态资源占用。`kill` 发送信号，默认 `TERM` 让进程优雅退出，`KILL` 不可捕获、可能丢数据，只作为最后手段。停止服务前先确认 PID 和启动用户，避免杀错同名进程。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "`ps` 的 CPU/内存是瞬时快照，`top` 首次刷新也可能失真；要看趋势用 `pidstat` 或监控。容器里的 PID 1 与宿主 PID 不同，`kill` 进入容器命名空间才有效。systemd 服务由 cgroup 管理，手工 kill 可能被自动重启。"
            },
            {
              "h": "最小验证：ps / top / kill 与信号",
              "p": "只改一个变量，先拿到可重复的基线；示例以 macOS/Linux 为准，路径、版本或 shell 不同时记录实际值，不要照抄预期。",
              "code": "ps -o pid,ppid,user,%cpu,%mem,cmd -p 18422\npgrep -af 'course-api'\nkill -TERM 18422\nsleep 1\nps -p 18422 >/dev/null && echo alive || echo stopped",
              "output": "  PID  PPID USER   %CPU %MEM CMD\n18422 18390 deploy  0.4  2.1 java -jar app.jar\n18422 java -jar /opt/course-api/app.jar\nstopped",
              "tip": "优先用 systemd / 容器编排停止服务，而不是手工 kill；它们会处理重启和依赖顺序。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：kill 后进程又起来 → `systemctl status` 看 Restart 策略。\n\n• 症状：容器里看不到宿主进程 → 进入容器命名空间或用 `docker top`。\n\n• 症状：CPU 高但找不到进程 → `top -H` 看线程，再 `jstack` 对线程。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在一个从单人脚本长成三人协作的课程社区仓库里，这一章的项目场景是：服务跑不起来，很多时候不是代码错，而是文件权限、端口占用、进程残留或日志没看。Linux 基本功是全栈排障的地基。\n\n本课对应的交付物是：一条可复查的证据。先把上面的命令、断言或结构落进 README、脚本、代码或测试，再补一个失败分支；不要只留下截图，留一条别人能重跑的命令和一条能回归的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：优先用 systemd / 容器编排停止服务，而不是手工 kill；它们会处理重启和依赖顺序。\n\n验收：能根据 `ps` 找到父进程和启动用户，并用 TERM 安全停止后确认端口释放。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "进程有 PID、父进程、启动用户和命令行；`ps` 抓快照，`top`/`htop` 看动态资源占用。",
            "能独立解释「ps / top / kill 与信号」的输入、输出和失败条件。",
            "失败时先检查：优先用 systemd / 容器编排停止服务，而不是手工 kill；它们会处理重启和依赖顺序。",
            "交付证据：能根据 `ps` 找到父进程和启动用户，并用 TERM 安全停止后确认端口释放。"
          ],
          "practice": "在一个从单人脚本长成三人协作的课程社区仓库中完成一次「ps / top / kill 与信号」的最小验证，把命令、输出和失败提示写进 README 或测试。验收线：能根据 `ps` 找到父进程和启动用户，并用 TERM 安全停止后确认端口释放。"
        },
        {
          "id": "foundation-5-4",
          "title": "5.4 端口、ss / lsof 与占用",
          "minutes": 40,
          "lead": "端口被占用时，先确认是监听进程还是客户端连接；`ss -ltnp` 看 TCP 监听与进程，`lsof -nP -iTCP:8080 -sTCP:LISTEN` 在 macOS 更常用。 这一课把「端口、ss / lsof 与占用」放进可复现实验，再接到课程社区。",
          "source": "Git 官方文档、Pro Git、Linux man-pages 与真实工程流程",
          "sections": [
            {
              "h": "精确口径：先把概念钉准",
              "p": "端口被占用时，先确认是监听进程还是客户端连接；`ss -ltnp` 看 TCP 监听与进程，`lsof -nP -iTCP:8080 -sTCP:LISTEN` 在 macOS 更常用。`0.0.0.0` 监听所有 IPv4 地址，`127.0.0.1` 只接受本机；容器里还要区分容器端口与宿主映射。不要直接杀进程，先确认它是不是被编排系统管理。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "`LISTEN` 是服务端 socket，`ESTAB` 是已建立连接；`TIME_WAIT` 是主动关闭方的正常状态，不等于泄漏。`ss` 的 `-l` 只看监听，`-t` 看 TCP，`-n` 不做服务名解析。容器端口映射后，宿主 `ss` 看到的是 docker-proxy 或宿主进程，不一定是容器内 PID。"
            },
            {
              "h": "最小验证：端口、ss / lsof 与占用",
              "p": "只改一个变量，先拿到可重复的基线；示例以 macOS/Linux 为准，路径、版本或 shell 不同时记录实际值，不要照抄预期。",
              "code": "ss -ltnp 'sport = :8080' 2>/dev/null || true\nlsof -nP -iTCP:8080 -sTCP:LISTEN\ncurl -i --max-time 2 http://127.0.0.1:8080/healthz",
              "output": "State  Recv-Q Send-Q Local Address:Port Peer Address:Port Process\nLISTEN 0      128    0.0.0.0:8080       0.0.0.0:*     users:((\"java\",pid=18422,fd=18))\nHTTP/1.1 200 OK\n{\"status\":\"ok\"}",
              "tip": "`ss` 的 `-p` 需要权限才能看到其他用户的进程；看不到时用 `sudo` 或从服务管理工具查。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：端口没监听 → 检查进程是否绑定 `127.0.0.1` 或 `::1`。\n\n• 症状：连接被拒 → `curl -v` 区分 connect refused 与 timeout。\n\n• 症状：TIME_WAIT 很多 → 看短连接频率与 `tcp_tw_reuse`，不要盲目调参。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在一个从单人脚本长成三人协作的课程社区仓库里，这一章的项目场景是：服务跑不起来，很多时候不是代码错，而是文件权限、端口占用、进程残留或日志没看。Linux 基本功是全栈排障的地基。\n\n本课对应的交付物是：一条可复查的证据。先把上面的命令、断言或结构落进 README、脚本、代码或测试，再补一个失败分支；不要只留下截图，留一条别人能重跑的命令和一条能回归的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：`ss` 的 `-p` 需要权限才能看到其他用户的进程；看不到时用 `sudo` 或从服务管理工具查。\n\n验收：能区分“端口没监听”和“监听在错误地址”，并给出对应证据。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "端口被占用时，先确认是监听进程还是客户端连接；`ss -ltnp` 看 TCP 监听与进程，`lsof -nP -iTCP:8080 -sTCP:LISTEN` 在 macOS 更常用。",
            "能独立解释「端口、ss / lsof 与占用」的输入、输出和失败条件。",
            "失败时先检查：`ss` 的 `-p` 需要权限才能看到其他用户的进程；看不到时用 `sudo` 或从服务管理工具查。",
            "交付证据：能区分“端口没监听”和“监听在错误地址”，并给出对应证据。"
          ],
          "practice": "在一个从单人脚本长成三人协作的课程社区仓库中完成一次「端口、ss / lsof 与占用」的最小验证，把命令、输出和失败提示写进 README 或测试。验收线：能区分“端口没监听”和“监听在错误地址”，并给出对应证据。"
        },
        {
          "id": "foundation-5-5",
          "title": "5.5 journalctl 与日志位置",
          "minutes": 45,
          "lead": "Linux 服务日志通常由 journald 管理，`journalctl -u <unit>` 按单元、时间、优先级过滤；容器日志用 `docker logs`，应用日志则看配置的滚动文件。 这一课把「journalctl 与日志位置」放进可复现实验，再接到课程社区。",
          "source": "Git 官方文档、Pro Git、Linux man-pages 与真实工程流程",
          "sections": [
            {
              "h": "精确口径：先把概念钉准",
              "p": "Linux 服务日志通常由 journald 管理，`journalctl -u <unit>` 按单元、时间、优先级过滤；容器日志用 `docker logs`，应用日志则看配置的滚动文件。macOS 用 `log show`，不是 journalctl。排障时要同时记录时间戳、单元名和请求 ID，否则日志对不上。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "journald 会按服务和优先级索引，但默认有速率限制，突发日志可能被丢弃；`RateLimitBurst` 可在 journald.conf 调整。容器 stdout 由容器运行时收集，`journalctl` 看不到。应用日志要自己轮转，否则磁盘会被写满。"
            },
            {
              "h": "最小验证：journalctl 与日志位置",
              "p": "只改一个变量，先拿到可重复的基线；示例以 macOS/Linux 为准，路径、版本或 shell 不同时记录实际值，不要照抄预期。",
              "code": "journalctl -u course-api --since '10 minutes ago' --no-pager | tail -n 30\njournalctl -u course-api -p err -n 20 --no-pager\ndocker logs --since 10m --tail 30 course-api 2>&1 | tail -n 20",
              "output": "Nov 26 10:20:31 host course-api[18422]: ERROR requestId=req-7f2 page must be >= 1\nNov 26 10:20:32 host course-api[18422]: INFO  requestId=req-7f2 status=500",
              "tip": "先确认服务是否由 systemd 管理；手工启动的进程不会自动进 journalctl。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：journalctl 缺日志 → `journalctl --since` 扩大时间窗并检查 rate limit。\n\n• 症状：容器日志为空 → `docker logs` 看 stdout/stderr 是否分离。\n\n• 症状：日志时间对不上 → 统一 UTC 或带时区，检查主机时区。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在一个从单人脚本长成三人协作的课程社区仓库里，这一章的项目场景是：服务跑不起来，很多时候不是代码错，而是文件权限、端口占用、进程残留或日志没看。Linux 基本功是全栈排障的地基。\n\n本课对应的交付物是：一条可复查的证据。先把上面的命令、断言或结构落进 README、脚本、代码或测试，再补一个失败分支；不要只留下截图，留一条别人能重跑的命令和一条能回归的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：先确认服务是否由 systemd 管理；手工启动的进程不会自动进 journalctl。\n\n验收：能用单元名和时间窗定位一条错误日志，并说明日志来自 journald 还是应用文件。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "Linux 服务日志通常由 journald 管理，`journalctl -u <unit>` 按单元、时间、优先级过滤；容器日志用 `docker logs`，应用日志则看配置的滚动文件。",
            "能独立解释「journalctl 与日志位置」的输入、输出和失败条件。",
            "失败时先检查：先确认服务是否由 systemd 管理；手工启动的进程不会自动进 journalctl。",
            "交付证据：能用单元名和时间窗定位一条错误日志，并说明日志来自 journald 还是应用文件。"
          ],
          "practice": "在一个从单人脚本长成三人协作的课程社区仓库中完成一次「journalctl 与日志位置」的最小验证，把命令、输出和失败提示写进 README 或测试。验收线：能用单元名和时间窗定位一条错误日志，并说明日志来自 journald 还是应用文件。"
        }
      ]
    },
    {
      "id": "foundation-ch06",
      "part": 3,
      "number": 6,
      "title": "调试、日志与故障定位",
      "summary": "调试不是乱加 print。先稳定复现，再读堆栈、缩小变量、看日志时间线；最后用二分法把问题从“整个系统”缩到“一行输入”。",
      "goals": [
        "能用自己的话说清「先写可复现步骤」的输入、输出和失败条件。",
        "能用自己的话说清「断点、调用栈与异常链」的输入、输出和失败条件。",
        "能用自己的话说清「日志级别与采样」的输入、输出和失败条件。",
        "为一个 500 错误写出一页排障记录：复现步骤、日志片段、根因、修复和回归证据。"
      ],
      "source": "Git 官方文档、Pro Git、Linux man-pages 与真实工程流程",
      "lessons": [
        {
          "id": "foundation-6-1",
          "title": "6.1 先写可复现步骤",
          "minutes": 40,
          "lead": "可复现步骤必须包含版本、输入、环境、命令和预期/实际结果；只写“打不开”无法定位。 这一课把「先写可复现步骤」放进可复现实验，再接到课程社区。",
          "source": "Git 官方文档、Pro Git、Linux man-pages 与真实工程流程",
          "sections": [
            {
              "h": "精确口径：先把概念钉准",
              "p": "可复现步骤必须包含版本、输入、环境、命令和预期/实际结果；只写“打不开”无法定位。先固定一个变量，再改另一个，确保每次差异只有一个来源。把复现命令写成可复制的一段，最好附上失败截图或日志片段，别人才能独立重放。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "可复现的核心是控制变量：固定版本、输入、环境、并发和时间。随机数、当前时间、本地缓存都会让结果漂移。把复现命令写进 issue 模板，并在修复后用它做回归；否则“修好了”无法证明。"
            },
            {
              "h": "最小验证：先写可复现步骤",
              "p": "只改一个变量，先拿到可重复的基线；示例以 macOS/Linux 为准，路径、版本或 shell 不同时记录实际值，不要照抄预期。",
              "code": "node -v\njava -version 2>&1 | head -n1\ncurl -i --max-time 5 'http://127.0.0.1:8080/api/courses?page=1'\nprintf 'exit=%s\\n' \"$?\"\n",
              "output": "v22.23.2\nopenjdk version \"21.0.2\"\nHTTP/1.1 500 Internal Server Error\nexit=0",
              "tip": "`curl` 成功返回 HTTP 500 时退出码仍是 0；要判断业务失败，检查状态码或 `--fail-with-body`。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：本地复现不了 → 用 `env -i`、固定 seed、冻结时钟。\n\n• 症状：偶发失败 → 记录请求 ID、时间、输入和并发数，跑 10 次统计。\n\n• 症状：curl 返回 500 但退出码 0 → 加 `--fail-with-body` 或检查状态码。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在一个从单人脚本长成三人协作的课程社区仓库里，这一章的项目场景是：调试不是乱加 print。先稳定复现，再读堆栈、缩小变量、看日志时间线；最后用二分法把问题从“整个系统”缩到“一行输入”。\n\n本课对应的交付物是：一条可复查的证据。先把上面的命令、断言或结构落进 README、脚本、代码或测试，再补一个失败分支；不要只留下截图，留一条别人能重跑的命令和一条能回归的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：`curl` 成功返回 HTTP 500 时退出码仍是 0；要判断业务失败，检查状态码或 `--fail-with-body`。\n\n验收：把一次故障写成 5 行可复现记录：版本、命令、输入、实际输出、预期输出。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "可复现步骤必须包含版本、输入、环境、命令和预期/实际结果；只写“打不开”无法定位。",
            "能独立解释「先写可复现步骤」的输入、输出和失败条件。",
            "失败时先检查：`curl` 成功返回 HTTP 500 时退出码仍是 0；要判断业务失败，检查状态码或 `--fail-with-body`。",
            "交付证据：把一次故障写成 5 行可复现记录：版本、命令、输入、实际输出、预期输出。"
          ],
          "practice": "在一个从单人脚本长成三人协作的课程社区仓库中完成一次「先写可复现步骤」的最小验证，把命令、输出和失败提示写进 README 或测试。验收线：把一次故障写成 5 行可复现记录：版本、命令、输入、实际输出、预期输出。"
        },
        {
          "id": "foundation-6-2",
          "title": "6.2 断点、调用栈与异常链",
          "minutes": 45,
          "lead": "断点让你停在现场检查作用域、调用栈和变量；异常链要看 `cause` / `Caused by`，最外层消息常常只是包装。 这一课把「断点、调用栈与异常链」放进可复现实验，再接到课程社区。",
          "source": "Git 官方文档、Pro Git、Linux man-pages 与真实工程流程",
          "sections": [
            {
              "h": "精确口径：先把概念钉准",
              "p": "断点让你停在现场检查作用域、调用栈和变量；异常链要看 `cause` / `Caused by`，最外层消息常常只是包装。Java 用 `jstack <pid>` 抓线程栈，浏览器在 Sources 面板看 async 调用栈。不要只看最后一行异常，先找第一个属于自己代码的帧。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "异常链的根因通常在最后一个 `Caused by`；但异步代码的调用栈是分段的，Promise/反应式框架会丢失同步栈。Java 的 `jstack` 只抓瞬时线程栈，线程池空闲时可能看不到问题。浏览器 async stack 需要在 DevTools 开启异步调用栈。"
            },
            {
              "h": "最小验证：断点、调用栈与异常链",
              "p": "只改一个变量，先拿到可重复的基线；示例以 macOS/Linux 为准，路径、版本或 shell 不同时记录实际值，不要照抄预期。",
              "code": "try {\n  run();\n} catch (Exception e) {\n  throw new IllegalStateException(\"load course failed\", e);\n}\n# 终端抓栈\njstack 18422 | sed -n '/\"http-nio-8080-exec-1\"/,/^$/p'",
              "output": "java.lang.IllegalStateException: load course failed\nCaused by: java.sql.SQLException: connection timeout\n  at com.example.CourseRepository.load(CourseRepository.java:42)",
              "tip": "捕获后包装异常要保留 cause；只打 `e.getMessage()` 会丢掉根因和堆栈。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：日志只有外层异常 → 打印 `Throwable.printStackTrace` 或结构化 cause。\n\n• 症状：线程卡死但无异常 → 连续抓 3 次 `jstack`，对比同一线程栈。\n\n• 症状：前端错误栈只有框架 → 开 async stack，或在 catch 里补上下文。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在一个从单人脚本长成三人协作的课程社区仓库里，这一章的项目场景是：调试不是乱加 print。先稳定复现，再读堆栈、缩小变量、看日志时间线；最后用二分法把问题从“整个系统”缩到“一行输入”。\n\n本课对应的交付物是：一条可复查的证据。先把上面的命令、断言或结构落进 README、脚本、代码或测试，再补一个失败分支；不要只留下截图，留一条别人能重跑的命令和一条能回归的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：捕获后包装异常要保留 cause；只打 `e.getMessage()` 会丢掉根因和堆栈。\n\n验收：能从异常链找到第一个项目代码帧，并说明触发它的输入。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "断点让你停在现场检查作用域、调用栈和变量；异常链要看 `cause` / `Caused by`，最外层消息常常只是包装。",
            "能独立解释「断点、调用栈与异常链」的输入、输出和失败条件。",
            "失败时先检查：捕获后包装异常要保留 cause；只打 `e.getMessage()` 会丢掉根因和堆栈。",
            "交付证据：能从异常链找到第一个项目代码帧，并说明触发它的输入。"
          ],
          "practice": "在一个从单人脚本长成三人协作的课程社区仓库中完成一次「断点、调用栈与异常链」的最小验证，把命令、输出和失败提示写进 README 或测试。验收线：能从异常链找到第一个项目代码帧，并说明触发它的输入。"
        },
        {
          "id": "foundation-6-3",
          "title": "6.3 日志级别与采样",
          "minutes": 50,
          "lead": "日志级别表达严重性和处理方式：ERROR 需要人介入，WARN 表示可恢复异常，INFO 记录关键业务事件，DEBUG 只用于排障。 这一课把「日志级别与采样」放进可复现实验，再接到课程社区。",
          "source": "Git 官方文档、Pro Git、Linux man-pages 与真实工程流程",
          "sections": [
            {
              "h": "精确口径：先把概念钉准",
              "p": "日志级别表达严重性和处理方式：ERROR 需要人介入，WARN 表示可恢复异常，INFO 记录关键业务事件，DEBUG 只用于排障。生产不要全量 DEBUG，也不要把密码、token、手机号写进日志。采样要按请求或用户稳定取样，避免同一请求一半有一半没有。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "日志级别是运行时策略，不是代码装饰；生产开启 DEBUG 会放大 I/O 和 PII 风险。异步 appender 有队列，进程崩溃可能丢尾部日志；关键审计日志应同步落盘或走独立通道。采样要按 requestId 稳定哈希，保证同请求日志完整。"
            },
            {
              "h": "最小验证：日志级别与采样",
              "p": "只改一个变量，先拿到可重复的基线；示例以 macOS/Linux 为准，路径、版本或 shell 不同时记录实际值，不要照抄预期。",
              "code": "logging.level.root=INFO\nlogging.level.com.example.course=DEBUG\nlogging.pattern.console=%d{ISO8601} %-5level [%X{requestId}] %logger{36} - %msg%n\n# 生产只对 1% 请求开 DEBUG，用 requestId 哈希取样",
              "output": "2026-11-26T10:20:31.482 INFO  [req-7f2] c.e.c.CourseService - loading course 42\n2026-11-26T10:20:31.489 DEBUG [req-7f2] c.e.c.CourseRepository - SQL args: [42]",
              "tip": "ERROR 日志要能落到告警；不要用 ERROR 记录“用户输错参数”这类正常业务分支。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：日志量突然暴涨 → 按 logger/级别统计，找循环或异常重试。\n\n• 症状：关键日志丢失 → 检查 async 队列、磁盘和 rate limit。\n\n• 症状：日志含敏感信息 → 在 appender 层做脱敏，不要靠每个调用点自觉。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在一个从单人脚本长成三人协作的课程社区仓库里，这一章的项目场景是：调试不是乱加 print。先稳定复现，再读堆栈、缩小变量、看日志时间线；最后用二分法把问题从“整个系统”缩到“一行输入”。\n\n本课对应的交付物是：一条可复查的证据。先把上面的命令、断言或结构落进 README、脚本、代码或测试，再补一个失败分支；不要只留下截图，留一条别人能重跑的命令和一条能回归的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：ERROR 日志要能落到告警；不要用 ERROR 记录“用户输错参数”这类正常业务分支。\n\n验收：能说清每个级别的使用条件，并指出当前日志里哪些字段属于敏感信息。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "日志级别表达严重性和处理方式：ERROR 需要人介入，WARN 表示可恢复异常，INFO 记录关键业务事件，DEBUG 只用于排障。",
            "能独立解释「日志级别与采样」的输入、输出和失败条件。",
            "失败时先检查：ERROR 日志要能落到告警；不要用 ERROR 记录“用户输错参数”这类正常业务分支。",
            "交付证据：能说清每个级别的使用条件，并指出当前日志里哪些字段属于敏感信息。"
          ],
          "practice": "在一个从单人脚本长成三人协作的课程社区仓库中完成一次「日志级别与采样」的最小验证，把命令、输出和失败提示写进 README 或测试。验收线：能说清每个级别的使用条件，并指出当前日志里哪些字段属于敏感信息。"
        },
        {
          "id": "foundation-6-4",
          "title": "6.4 结构化日志与请求 ID",
          "minutes": 40,
          "lead": "结构化日志用固定字段（时间、级别、服务、请求 ID、用户/租户、错误码）代替拼接字符串，方便检索和聚合。 这一课把「结构化日志与请求 ID」放进可复现实验，再接到课程社区。",
          "source": "Git 官方文档、Pro Git、Linux man-pages 与真实工程流程",
          "sections": [
            {
              "h": "精确口径：先把概念钉准",
              "p": "结构化日志用固定字段（时间、级别、服务、请求 ID、用户/租户、错误码）代替拼接字符串，方便检索和聚合。请求 ID 要在入口生成或透传，贯穿控制器、服务、数据库和下游调用；否则跨服务排障只能靠时间猜。日志格式一旦被监控消费，就不要随意改字段名。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "MDC/NDC 依赖线程上下文，线程池复用时必须清理，否则请求 ID 会串到下一个请求。异步/反应式切换线程时，要显式传递上下文。结构化日志字段一旦被日志平台索引，改名会破坏查询和告警。"
            },
            {
              "h": "最小验证：结构化日志与请求 ID",
              "p": "只改一个变量，先拿到可重复的基线；示例以 macOS/Linux 为准，路径、版本或 shell 不同时记录实际值，不要照抄预期。",
              "code": "{\n  \"ts\": \"2026-11-26T10:20:31.482Z\",\n  \"level\": \"ERROR\",\n  \"service\": \"course-api\",\n  \"requestId\": \"req-7f2\",\n  \"route\": \"GET /api/courses\",\n  \"status\": 500,\n  \"errorCode\": \"VALIDATION_FAILED\",\n  \"message\": \"page must be >= 1\"\n}",
              "output": "grep '\"requestId\":\"req-7f2\"' logs/app.log\n# 入口、服务、SQL、下游调用使用同一个 requestId",
              "tip": "请求 ID 用不可预测的随机值，不要直接用自增 ID；响应头也回传，方便用户反馈时提供。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：requestId 串请求 → 在 finally 清理 MDC，或使用上下文传播库。\n\n• 症状：日志平台查不到字段 → 检查 JSON 字段名与类型。\n\n• 症状：跨服务追踪断链 → 在 HTTP 头透传 traceparent/requestId。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在一个从单人脚本长成三人协作的课程社区仓库里，这一章的项目场景是：调试不是乱加 print。先稳定复现，再读堆栈、缩小变量、看日志时间线；最后用二分法把问题从“整个系统”缩到“一行输入”。\n\n本课对应的交付物是：一条可复查的证据。先把上面的命令、断言或结构落进 README、脚本、代码或测试，再补一个失败分支；不要只留下截图，留一条别人能重跑的命令和一条能回归的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：请求 ID 用不可预测的随机值，不要直接用自增 ID；响应头也回传，方便用户反馈时提供。\n\n验收：一次请求的入口、服务、数据库日志能通过同一个 requestId 串起来。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "结构化日志用固定字段（时间、级别、服务、请求 ID、用户/租户、错误码）代替拼接字符串，方便检索和聚合。",
            "能独立解释「结构化日志与请求 ID」的输入、输出和失败条件。",
            "失败时先检查：请求 ID 用不可预测的随机值，不要直接用自增 ID；响应头也回传，方便用户反馈时提供。",
            "交付证据：一次请求的入口、服务、数据库日志能通过同一个 requestId 串起来。"
          ],
          "practice": "在一个从单人脚本长成三人协作的课程社区仓库中完成一次「结构化日志与请求 ID」的最小验证，把命令、输出和失败提示写进 README 或测试。验收线：一次请求的入口、服务、数据库日志能通过同一个 requestId 串起来。"
        },
        {
          "id": "foundation-6-5",
          "title": "6.5 二分定位与最小复现",
          "minutes": 45,
          "lead": "二分定位是每次把可疑范围缩小一半：先确认最近改动，再按提交、依赖、输入或网络层逐段禁用。 这一课把「二分定位与最小复现」放进可复现实验，再接到课程社区。",
          "source": "Git 官方文档、Pro Git、Linux man-pages 与真实工程流程",
          "sections": [
            {
              "h": "精确口径：先把概念钉准",
              "p": "二分定位是每次把可疑范围缩小一半：先确认最近改动，再按提交、依赖、输入或网络层逐段禁用。`git bisect` 用已知好/坏提交自动找第一个坏提交；最小复现则删掉无关代码和依赖，直到只剩触发问题的最小输入。先稳定复现，再谈修复。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "二分假设历史是单调的：某个提交之后一直坏。如果问题间歇出现或依赖环境，二分可能给出错误结论。`git bisect run` 的脚本必须稳定返回 0/非 0，且每次构建干净。最小复现要删到只剩触发条件，不要保留“可能有用”的代码。"
            },
            {
              "h": "最小验证：二分定位与最小复现",
              "p": "只改一个变量，先拿到可重复的基线；示例以 macOS/Linux 为准，路径、版本或 shell 不同时记录实际值，不要照抄预期。",
              "code": "git bisect start\ngit bisect bad HEAD\ngit bisect good v1.3.0\n# 每次构建并运行同一复现命令，标记 good/bad\ngit bisect run ./scripts/repro.sh\ngit bisect reset",
              "output": "Bisecting: 3 revisions left to test after this (roughly 2 steps)\na1b2c3d is the first bad commit\ncommit a1b2c3d\n    feat: add course progress filter",
              "tip": "二分前先确保复现脚本退出码可靠：0 表示好，非 0 表示坏；否则会得到错误结论。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：bisect 结果不可信 → 先手动验证 good/bad 端点。\n\n• 症状：复现脚本偶尔失败 → 固定 seed/时钟/网络，跑多次再标记。\n\n• 症状：第一个坏提交看起来无关 → 检查构建缓存、依赖锁文件和生成代码。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在一个从单人脚本长成三人协作的课程社区仓库里，这一章的项目场景是：调试不是乱加 print。先稳定复现，再读堆栈、缩小变量、看日志时间线；最后用二分法把问题从“整个系统”缩到“一行输入”。\n\n本课对应的交付物是：一条可复查的证据。先把上面的命令、断言或结构落进 README、脚本、代码或测试，再补一个失败分支；不要只留下截图，留一条别人能重跑的命令和一条能回归的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：二分前先确保复现脚本退出码可靠：0 表示好，非 0 表示坏；否则会得到错误结论。\n\n验收：能把一个跨多个提交的回归缩到第一个坏提交，并保留可重复的复现脚本。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "二分定位是每次把可疑范围缩小一半：先确认最近改动，再按提交、依赖、输入或网络层逐段禁用。",
            "能独立解释「二分定位与最小复现」的输入、输出和失败条件。",
            "失败时先检查：二分前先确保复现脚本退出码可靠：0 表示好，非 0 表示坏；否则会得到错误结论。",
            "交付证据：能把一个跨多个提交的回归缩到第一个坏提交，并保留可重复的复现脚本。"
          ],
          "practice": "在一个从单人脚本长成三人协作的课程社区仓库中完成一次「二分定位与最小复现」的最小验证，把命令、输出和失败提示写进 README 或测试。验收线：能把一个跨多个提交的回归缩到第一个坏提交，并保留可重复的复现脚本。"
        }
      ]
    },
    {
      "id": "foundation-ch07",
      "part": 4,
      "number": 7,
      "title": "目录结构、代码规范与重构",
      "summary": "项目变大后，最先坏掉的不是功能，而是边界。目录、命名、格式和依赖方向决定别人能否在十分钟内找到该改的文件。",
      "goals": [
        "能用自己的话说清「按职责分层目录」的输入、输出和失败条件。",
        "能用自己的话说清「命名与领域语言」的输入、输出和失败条件。",
        "能用自己的话说清「lint / format / 提交钩子」的输入、输出和失败条件。",
        "把课程社区后端按 api / service / repository / domain 分层，提交一次“只移动不改行为”的重构。"
      ],
      "source": "Git 官方文档、Pro Git、Linux man-pages 与真实工程流程",
      "lessons": [
        {
          "id": "foundation-7-1",
          "title": "7.1 按职责分层目录",
          "minutes": 40,
          "lead": "按职责分层（api、service、repository、domain、config、test）让依赖方向清晰：外层依赖内层，domain 不依赖框架和数据库。 这一课把「按职责分层目录」放进可复现实验，再接到课程社区。",
          "source": "Git 官方文档、Pro Git、Linux man-pages 与真实工程流程",
          "sections": [
            {
              "h": "精确口径：先把概念钉准",
              "p": "按职责分层（api、service、repository、domain、config、test）让依赖方向清晰：外层依赖内层，domain 不依赖框架和数据库。目录不是越细越好，按“变化原因”分组比按“文件类型”分组更可持续。建目录前先想清楚谁可以依赖谁，否则会制造循环引用。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "按职责分层是逻辑边界，不是目录表演；domain 层不依赖框架，才能独立测试和替换基础设施。包结构可以按 feature 组织，再在 feature 内分层；跨 feature 的共享能力下沉到 shared，但不要制造“万能 utils”。"
            },
            {
              "h": "最小验证：按职责分层目录",
              "p": "只改一个变量，先拿到可重复的基线；示例以 macOS/Linux 为准，路径、版本或 shell 不同时记录实际值，不要照抄预期。",
              "code": "mkdir -p src/{api,service,repository,domain,config,test}\nfind src -maxdepth 2 -type d | sort\n# 依赖方向：api -> service -> repository -> domain\n# domain 不 import framework / repository",
              "output": "src/api\nsrc/config\nsrc/domain\nsrc/repository\nsrc/service\nsrc/test",
              "tip": "先画依赖图再建目录；如果两个目录互相 import，先合并职责或引入接口。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：domain 里出现框架 import → 用 `jdeps`/`madge` 或 grep 检查依赖方向。\n\n• 症状：目录越分越多但找不到代码 → 按 feature 重组，减少跨层跳转。\n\n• 症状：循环依赖 → `madge --circular` 或 `jdeps --cycle` 找环。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在一个从单人脚本长成三人协作的课程社区仓库里，这一章的项目场景是：项目变大后，最先坏掉的不是功能，而是边界。目录、命名、格式和依赖方向决定别人能否在十分钟内找到该改的文件。\n\n本课对应的交付物是：一条可复查的证据。先把上面的命令、断言或结构落进 README、脚本、代码或测试，再补一个失败分支；不要只留下截图，留一条别人能重跑的命令和一条能回归的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：先画依赖图再建目录；如果两个目录互相 import，先合并职责或引入接口。\n\n验收：能说出每个目录的职责和允许的依赖方向，并指出一个不允许的 import。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "按职责分层（api、service、repository、domain、config、test）让依赖方向清晰：外层依赖内层，domain 不依赖框架和数据库。",
            "能独立解释「按职责分层目录」的输入、输出和失败条件。",
            "失败时先检查：先画依赖图再建目录；如果两个目录互相 import，先合并职责或引入接口。",
            "交付证据：能说出每个目录的职责和允许的依赖方向，并指出一个不允许的 import。"
          ],
          "practice": "在一个从单人脚本长成三人协作的课程社区仓库中完成一次「按职责分层目录」的最小验证，把命令、输出和失败提示写进 README 或测试。验收线：能说出每个目录的职责和允许的依赖方向，并指出一个不允许的 import。"
        },
        {
          "id": "foundation-7-2",
          "title": "7.2 命名与领域语言",
          "minutes": 45,
          "lead": "命名要使用领域语言，让代码里的词和产品/文档一致；`Course`、`Enrollment`、`Progress` 比 `Data`、`Item`、`Manager` 更可读。 这一课把「命名与领域语言」放进可复现实验，再接到课程社区。",
          "source": "Git 官方文档、Pro Git、Linux man-pages 与真实工程流程",
          "sections": [
            {
              "h": "精确口径：先把概念钉准",
              "p": "命名要使用领域语言，让代码里的词和产品/文档一致；`Course`、`Enrollment`、`Progress` 比 `Data`、`Item`、`Manager` 更可读。布尔值用 `is/has/can` 前缀，函数用动词，集合用复数。避免缩写和拼音，除非它是团队公认的领域术语。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "命名是领域模型的压缩；同一个概念在不同层要用同一个词，避免 `Course`/`Class`/`Lesson` 混用。缩写只在团队词典里定义后使用。重命名是重构的一部分，要配合测试和提交分离，不要和逻辑改动混在一起。"
            },
            {
              "h": "最小验证：命名与领域语言",
              "p": "只改一个变量，先拿到可重复的基线；示例以 macOS/Linux 为准，路径、版本或 shell 不同时记录实际值，不要照抄预期。",
              "code": "// 不推荐\nCourseDataManager.process(data)\n// 推荐\nCourseProgressService.markCompleted(courseId, userId)\nboolean hasAccess = acl.canView(userId, courseId);\nList<Course> publishedCourses = courseRepository.findPublished();",
              "output": "CourseProgressService.markCompleted(...)\nhasAccess / publishedCourses",
              "tip": "重命名时用 IDE 的 rename 而不是全局替换；先改领域词，再改调用点，最后跑测试。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：同一概念三个名字 → 建领域词汇表，统一 DTO、实体和 UI 文案。\n\n• 症状：重命名漏调用点 → 用 IDE rename + 全仓编译/测试。\n\n• 症状：命名过长 → 提取领域对象或函数，而不是硬缩写。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在一个从单人脚本长成三人协作的课程社区仓库里，这一章的项目场景是：项目变大后，最先坏掉的不是功能，而是边界。目录、命名、格式和依赖方向决定别人能否在十分钟内找到该改的文件。\n\n本课对应的交付物是：一条可复查的证据。先把上面的命令、断言或结构落进 README、脚本、代码或测试，再补一个失败分支；不要只留下截图，留一条别人能重跑的命令和一条能回归的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：重命名时用 IDE 的 rename 而不是全局替换；先改领域词，再改调用点，最后跑测试。\n\n验收：能在一个模块里找出 3 个模糊命名，并改成与领域文档一致的名称。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "命名要使用领域语言，让代码里的词和产品/文档一致；`Course`、`Enrollment`、`Progress` 比 `Data`、`Item`、`Manager` 更可读。",
            "能独立解释「命名与领域语言」的输入、输出和失败条件。",
            "失败时先检查：重命名时用 IDE 的 rename 而不是全局替换；先改领域词，再改调用点，最后跑测试。",
            "交付证据：能在一个模块里找出 3 个模糊命名，并改成与领域文档一致的名称。"
          ],
          "practice": "在一个从单人脚本长成三人协作的课程社区仓库中完成一次「命名与领域语言」的最小验证，把命令、输出和失败提示写进 README 或测试。验收线：能在一个模块里找出 3 个模糊命名，并改成与领域文档一致的名称。"
        },
        {
          "id": "foundation-7-3",
          "title": "7.3 lint / format / 提交钩子",
          "minutes": 50,
          "lead": "lint 管静态错误和风格，format 管排版，pre-commit 钩子只做快速检查；全量测试、构建和端到端放 CI。 这一课把「lint / format / 提交钩子」放进可复现实验，再接到课程社区。",
          "source": "Git 官方文档、Pro Git、Linux man-pages 与真实工程流程",
          "sections": [
            {
              "h": "精确口径：先把概念钉准",
              "p": "lint 管静态错误和风格，format 管排版，pre-commit 钩子只做快速检查；全量测试、构建和端到端放 CI。钩子太慢会被 `--no-verify` 绕过，太松又拦不住问题。规则要版本化在仓库里，不能依赖每个人本地插件。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "钩子运行在本地，可被 `--no-verify` 绕过；CI 才是最终门禁。lint 规则要能解释“为什么”，否则团队会用 disable 注释绕过。格式化应自动修复，审查不应讨论空格。"
            },
            {
              "h": "最小验证：lint / format / 提交钩子",
              "p": "只改一个变量，先拿到可重复的基线；示例以 macOS/Linux 为准，路径、版本或 shell 不同时记录实际值，不要照抄预期。",
              "code": "# .pre-commit-config.yaml\nrepos:\n  - repo: local\n    hooks:\n      - id: lint\n        name: lint\n        entry: pnpm lint --since HEAD\n        language: system\n        pass_filenames: false\n      - id: format-check\n        name: format-check\n        entry: pnpm prettier --check .\n        language: system\n        pass_filenames: false",
              "output": "lint.....................................Passed\nformat-check.............................Passed\n[main 7db676d] feat: add course progress",
              "tip": "钩子控制在几秒内；把慢检查放到 CI，并在 README 写清如何本地复现同一命令。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：钩子太慢 → 只跑改动文件，全量放 CI。\n\n• 症状：规则频繁误报 → 收敛规则集，给例外写理由。\n\n• 症状：CI 与本地结果不同 → 固定 Node/Java 版本和依赖锁文件。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在一个从单人脚本长成三人协作的课程社区仓库里，这一章的项目场景是：项目变大后，最先坏掉的不是功能，而是边界。目录、命名、格式和依赖方向决定别人能否在十分钟内找到该改的文件。\n\n本课对应的交付物是：一条可复查的证据。先把上面的命令、断言或结构落进 README、脚本、代码或测试，再补一个失败分支；不要只留下截图，留一条别人能重跑的命令和一条能回归的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：钩子控制在几秒内；把慢检查放到 CI，并在 README 写清如何本地复现同一命令。\n\n验收：能故意提交一个 lint 错误并看到钩子失败，同时确认 CI 会跑完整测试。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "lint 管静态错误和风格，format 管排版，pre-commit 钩子只做快速检查；全量测试、构建和端到端放 CI。",
            "能独立解释「lint / format / 提交钩子」的输入、输出和失败条件。",
            "失败时先检查：钩子控制在几秒内；把慢检查放到 CI，并在 README 写清如何本地复现同一命令。",
            "交付证据：能故意提交一个 lint 错误并看到钩子失败，同时确认 CI 会跑完整测试。"
          ],
          "practice": "在一个从单人脚本长成三人协作的课程社区仓库中完成一次「lint / format / 提交钩子」的最小验证，把命令、输出和失败提示写进 README 或测试。验收线：能故意提交一个 lint 错误并看到钩子失败，同时确认 CI 会跑完整测试。"
        },
        {
          "id": "foundation-7-4",
          "title": "7.4 小步重构不改行为",
          "minutes": 40,
          "lead": "重构是不改变外部行为的结构调整；功能改动和重构要分开提交，review 才能判断哪一行改变了行为。 这一课把「小步重构不改行为」放进可复现实验，再接到课程社区。",
          "source": "Git 官方文档、Pro Git、Linux man-pages 与真实工程流程",
          "sections": [
            {
              "h": "精确口径：先把概念钉准",
              "p": "重构是不改变外部行为的结构调整；功能改动和重构要分开提交，review 才能判断哪一行改变了行为。小步重构：先加测试固定行为，再移动/改名/抽接口，每步可编译、可回滚。不要在一次提交里同时改目录、改逻辑、改格式。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "重构的安全网是测试，不是“我小心”。先写 characterization test 固定当前行为（哪怕行为不完美），再小步改结构。每次只做一种变换：移动、改名、抽接口、内联；每步可编译、可回滚。"
            },
            {
              "h": "最小验证：小步重构不改行为",
              "p": "只改一个变量，先拿到可重复的基线；示例以 macOS/Linux 为准，路径、版本或 shell 不同时记录实际值，不要照抄预期。",
              "code": "# 1. 先补一个行为测试\npnpm test -- CourseService\n# 2. 只移动文件\ngit mv src/CourseService.java src/service/CourseService.java\ngit commit -m \"refactor: move CourseService into service layer\"\n# 3. 单独改逻辑\ngit commit -m 'feat: reject empty course title'\n",
              "output": "[main 8a91f0e] refactor: move CourseService into service layer\n[main 9b02a1f] feat: reject empty course title",
              "tip": "重构前先确认测试能覆盖要动的行为；没有测试就先补一个最小回归，否则“没坏”只是没发现。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：重构后行为变了 → 对比重构前后的测试与 golden master。\n\n• 症状：review 看不出改动 → 用 `git diff --color-moved` 区分移动与修改。\n\n• 症状：重构提交太大 → 按变换拆成多个提交，每个都跑测试。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在一个从单人脚本长成三人协作的课程社区仓库里，这一章的项目场景是：项目变大后，最先坏掉的不是功能，而是边界。目录、命名、格式和依赖方向决定别人能否在十分钟内找到该改的文件。\n\n本课对应的交付物是：一条可复查的证据。先把上面的命令、断言或结构落进 README、脚本、代码或测试，再补一个失败分支；不要只留下截图，留一条别人能重跑的命令和一条能回归的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：重构前先确认测试能覆盖要动的行为；没有测试就先补一个最小回归，否则“没坏”只是没发现。\n\n验收：一次重构提交只包含移动/改名，测试全绿；功能改动在另一个提交里。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "重构是不改变外部行为的结构调整；功能改动和重构要分开提交，review 才能判断哪一行改变了行为。",
            "能独立解释「小步重构不改行为」的输入、输出和失败条件。",
            "失败时先检查：重构前先确认测试能覆盖要动的行为；没有测试就先补一个最小回归，否则“没坏”只是没发现。",
            "交付证据：一次重构提交只包含移动/改名，测试全绿；功能改动在另一个提交里。"
          ],
          "practice": "在一个从单人脚本长成三人协作的课程社区仓库中完成一次「小步重构不改行为」的最小验证，把命令、输出和失败提示写进 README 或测试。验收线：一次重构提交只包含移动/改名，测试全绿；功能改动在另一个提交里。"
        },
        {
          "id": "foundation-7-5",
          "title": "7.5 依赖方向与循环引用",
          "minutes": 45,
          "lead": "依赖方向应该从外层指向内层，domain 保持独立；循环引用通常意味着职责边界错了。 这一课把「依赖方向与循环引用」放进可复现实验，再接到课程社区。",
          "source": "Git 官方文档、Pro Git、Linux man-pages 与真实工程流程",
          "sections": [
            {
              "h": "精确口径：先把概念钉准",
              "p": "依赖方向应该从外层指向内层，domain 保持独立；循环引用通常意味着职责边界错了。Java 用 `jdeps`、前端用 `madge`、Python 用 `pydeps` 可以可视化依赖。发现循环时优先合并职责或引入接口，不要用运行时反射掩盖设计问题。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "依赖环通常来自双向调用：A 需要 B 的数据，B 又需要 A 的回调。切断方法包括提取接口、事件/消息、共享 domain 或合并模块。运行时依赖注入不能消除静态环，只是把它藏起来。"
            },
            {
              "h": "最小验证：依赖方向与循环引用",
              "p": "只改一个变量，先拿到可重复的基线；示例以 macOS/Linux 为准，路径、版本或 shell 不同时记录实际值，不要照抄预期。",
              "code": "# Java\njdeps --multi-release 21 -summary build/classes\n# 前端\nnpx madge --circular src\n# Python\npydeps src --max-bacon 2 --cluster",
              "output": "src/api -> src/service -> src/repository -> src/domain\n✖ Found 1 circular dependency\nsrc/service/CourseService.ts -> src/api/CourseController.ts",
              "tip": "循环依赖不是“包一层就能解决”；先问两个模块为什么要互相知道对方。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：编译报循环 → `jdeps --cycle` / `madge --circular` 找具体路径。\n\n• 症状：循环只在测试出现 → 检查测试工具是否反向依赖生产代码。\n\n• 症状：拆环后性能下降 → 用接口/缓存/批处理补偿，不要恢复双向依赖。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在一个从单人脚本长成三人协作的课程社区仓库里，这一章的项目场景是：项目变大后，最先坏掉的不是功能，而是边界。目录、命名、格式和依赖方向决定别人能否在十分钟内找到该改的文件。\n\n本课对应的交付物是：一条可复查的证据。先把上面的命令、断言或结构落进 README、脚本、代码或测试，再补一个失败分支；不要只留下截图，留一条别人能重跑的命令和一条能回归的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：循环依赖不是“包一层就能解决”；先问两个模块为什么要互相知道对方。\n\n验收：能画出当前模块依赖图，指出一个循环并说明准备如何切断。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "依赖方向应该从外层指向内层，domain 保持独立；循环引用通常意味着职责边界错了。",
            "能独立解释「依赖方向与循环引用」的输入、输出和失败条件。",
            "失败时先检查：循环依赖不是“包一层就能解决”；先问两个模块为什么要互相知道对方。",
            "交付证据：能画出当前模块依赖图，指出一个循环并说明准备如何切断。"
          ],
          "practice": "在一个从单人脚本长成三人协作的课程社区仓库中完成一次「依赖方向与循环引用」的最小验证，把命令、输出和失败提示写进 README 或测试。验收线：能画出当前模块依赖图，指出一个循环并说明准备如何切断。"
        }
      ]
    },
    {
      "id": "foundation-ch08",
      "part": 4,
      "number": 8,
      "title": "Code Review 与协作沟通",
      "summary": "Review 不是找茬，是让改动在合并前获得第二次理解。好的 review 先看意图和风险，再看命名和格式。",
      "goals": [
        "能用自己的话说清「先读 PR 描述与 diff 范围」的输入、输出和失败条件。",
        "能用自己的话说清「评论对事不对人」的输入、输出和失败条件。",
        "能用自己的话说清「小 PR 与单一意图」的输入、输出和失败条件。",
        "给一个 100 行以内的 PR 写 3 条评论：一条 must、一条 suggestion、一条 praise。"
      ],
      "source": "Git 官方文档、Pro Git、Linux man-pages 与真实工程流程",
      "lessons": [
        {
          "id": "foundation-8-1",
          "title": "8.1 先读 PR 描述与 diff 范围",
          "minutes": 40,
          "lead": "Review 先读 PR 描述和 diff 范围，再决定重点看哪里；不要从第一行逐字读到尾。 这一课把「先读 PR 描述与 diff 范围」放进可复现实验，再接到课程社区。",
          "source": "Git 官方文档、Pro Git、Linux man-pages 与真实工程流程",
          "sections": [
            {
              "h": "精确口径：先把概念钉准",
              "p": "Review 先读 PR 描述和 diff 范围，再决定重点看哪里；不要从第一行逐字读到尾。先确认改动意图、影响面和测试证据，再看实现细节。diff 范围过大时，要求作者拆分或提供设计说明，否则审查质量必然下降。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "审查顺序影响发现缺陷的概率：先看描述与范围，再看高风险文件（鉴权、迁移、并发、金额），最后看测试是否覆盖失败路径。格式问题交给工具，不要占用人的注意力。"
            },
            {
              "h": "最小验证：先读 PR 描述与 diff 范围",
              "p": "只改一个变量，先拿到可重复的基线；示例以 macOS/Linux 为准，路径、版本或 shell 不同时记录实际值，不要照抄预期。",
              "code": "gh pr view 12 --json title,body,files\ngit diff --stat main...HEAD\ngit diff main...HEAD -- src/service/CourseService.java\ngh pr checks 12",
              "output": "title: feat: add course progress filter\nfiles: 4 changed\n src/service/CourseService.java | 18 +++++++++++-----\nchecks: test pass, lint pass",
              "tip": "先看 `--stat` 判断范围，再挑风险最高的文件精读；格式改动不应混在功能 PR 里。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：review 漏掉边界 → 用 checklist：空、零、最大、重复、权限、超时。\n\n• 症状：diff 太大 → 要求拆分或先看 `--stat` 选重点。\n\n• 症状：测试全绿但没测失败 → 看测试是否只覆盖 happy path。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在一个从单人脚本长成三人协作的课程社区仓库里，这一章的项目场景是：Review 不是找茬，是让改动在合并前获得第二次理解。好的 review 先看意图和风险，再看命名和格式。\n\n本课对应的交付物是：一条可复查的证据。先把上面的命令、断言或结构落进 README、脚本、代码或测试，再补一个失败分支；不要只留下截图，留一条别人能重跑的命令和一条能回归的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：先看 `--stat` 判断范围，再挑风险最高的文件精读；格式改动不应混在功能 PR 里。\n\n验收：能在 5 分钟内说出 PR 的意图、影响文件、测试证据和最大风险点。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "Review 先读 PR 描述和 diff 范围，再决定重点看哪里；不要从第一行逐字读到尾。",
            "能独立解释「先读 PR 描述与 diff 范围」的输入、输出和失败条件。",
            "失败时先检查：先看 `--stat` 判断范围，再挑风险最高的文件精读；格式改动不应混在功能 PR 里。",
            "交付证据：能在 5 分钟内说出 PR 的意图、影响文件、测试证据和最大风险点。"
          ],
          "practice": "在一个从单人脚本长成三人协作的课程社区仓库中完成一次「先读 PR 描述与 diff 范围」的最小验证，把命令、输出和失败提示写进 README 或测试。验收线：能在 5 分钟内说出 PR 的意图、影响文件、测试证据和最大风险点。"
        },
        {
          "id": "foundation-8-2",
          "title": "8.2 评论对事不对人",
          "minutes": 45,
          "lead": "评论对事不对人，指出触发条件、影响和可执行修改；用 `must` / `should` / `nit` / `question` 标注优先级。 这一课把「评论对事不对人」放进可复现实验，再接到课程社区。",
          "source": "Git 官方文档、Pro Git、Linux man-pages 与真实工程流程",
          "sections": [
            {
              "h": "精确口径：先把概念钉准",
              "p": "评论对事不对人，指出触发条件、影响和可执行修改；用 `must` / `should` / `nit` / `question` 标注优先级。不要只说“这里不好”，也不要替作者重写整段代码。好的评论让作者能自己判断，而不是被动执行。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "评论的优先级要显式：must 阻塞合并，should 建议改，nit 可不改，question 需要作者解释。每条 must 要给出触发条件和影响，最好附一个失败用例。praise 也要具体，否则只是社交噪音。"
            },
            {
              "h": "最小验证：评论对事不对人",
              "p": "只改一个变量，先拿到可重复的基线；示例以 macOS/Linux 为准，路径、版本或 shell 不同时记录实际值，不要照抄预期。",
              "code": "[must] `page` 为 0 时会传给 repository，触发 SQL 负偏移；建议在 service 层校验 `page >= 1`。\n[should] 这里可以复用 `CourseMapper.toView`，避免两处字段映射不一致。\n[nit] `publishedCourses` 比 `list` 更贴近领域语言。\n[praise] 错误态处理得很完整，测试也覆盖了空结果。",
              "output": "must: 1 / should: 1 / nit: 1 / praise: 1\nAuthor resolved 3 threads；CI 通过后合并",
              "tip": "每条 must 都要给出可验证的失败场景；没有触发条件的“建议”容易被忽略。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：作者不理解 must → 补失败场景和复现步骤。\n\n• 症状：评论区变成争论 → 转 15 分钟同步，记录结论。\n\n• 症状：nit 太多 → 交给 formatter/linter，减少人工评论。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在一个从单人脚本长成三人协作的课程社区仓库里，这一章的项目场景是：Review 不是找茬，是让改动在合并前获得第二次理解。好的 review 先看意图和风险，再看命名和格式。\n\n本课对应的交付物是：一条可复查的证据。先把上面的命令、断言或结构落进 README、脚本、代码或测试，再补一个失败分支；不要只留下截图，留一条别人能重跑的命令和一条能回归的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：每条 must 都要给出可验证的失败场景；没有触发条件的“建议”容易被忽略。\n\n验收：能给一个 PR 写出 4 类评论，并让作者不需要追问就能动手修改。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "评论对事不对人，指出触发条件、影响和可执行修改；用 `must` / `should` / `nit` / `question` 标注优先级。",
            "能独立解释「评论对事不对人」的输入、输出和失败条件。",
            "失败时先检查：每条 must 都要给出可验证的失败场景；没有触发条件的“建议”容易被忽略。",
            "交付证据：能给一个 PR 写出 4 类评论，并让作者不需要追问就能动手修改。"
          ],
          "practice": "在一个从单人脚本长成三人协作的课程社区仓库中完成一次「评论对事不对人」的最小验证，把命令、输出和失败提示写进 README 或测试。验收线：能给一个 PR 写出 4 类评论，并让作者不需要追问就能动手修改。"
        },
        {
          "id": "foundation-8-3",
          "title": "8.3 小 PR 与单一意图",
          "minutes": 50,
          "lead": "小 PR 的标准是单一意图、可独立回滚、审查时间可控；经验阈值约 200–400 行有效 diff，超过就拆。 这一课把「小 PR 与单一意图」放进可复现实验，再接到课程社区。",
          "source": "Git 官方文档、Pro Git、Linux man-pages 与真实工程流程",
          "sections": [
            {
              "h": "精确口径：先把概念钉准",
              "p": "小 PR 的标准是单一意图、可独立回滚、审查时间可控；经验阈值约 200–400 行有效 diff，超过就拆。拆法可以按“基础设施 → 业务逻辑 → 界面”或按垂直切片，但每步都要能构建和测试。大 PR 不是罪，无法解释边界才是。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "小 PR 的本质是降低审查者的认知负荷，不是行数少。一个 PR 应只有一个可描述的意图，并能独立回滚。堆叠 PR 可以并行，但每层都要有清晰的 base 和测试；合并顺序要写清。"
            },
            {
              "h": "最小验证：小 PR 与单一意图",
              "p": "只改一个变量，先拿到可重复的基线；示例以 macOS/Linux 为准，路径、版本或 shell 不同时记录实际值，不要照抄预期。",
              "code": "git diff --stat main...HEAD\n# 超过 400 行时按意图拆：\n# PR 1: add repository query + tests\n# PR 2: add service validation\n# PR 3: wire UI filter",
              "output": "3 files changed, 286 insertions(+), 41 deletions(-)\nReview time: 15 min\nRollback: revert one commit",
              "tip": "拆分不是按文件切，而是按可独立验收的行为切；每个 PR 都要能单独合并。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：PR 依赖另一个未合并 PR → 标明 base，或用 feature flag 解耦。\n\n• 症状：拆分后每个 PR 都不能构建 → 按垂直切片拆，保证每步可运行。\n\n• 症状：合并顺序错乱 → 用 `git range-diff` 对比补丁。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在一个从单人脚本长成三人协作的课程社区仓库里，这一章的项目场景是：Review 不是找茬，是让改动在合并前获得第二次理解。好的 review 先看意图和风险，再看命名和格式。\n\n本课对应的交付物是：一条可复查的证据。先把上面的命令、断言或结构落进 README、脚本、代码或测试，再补一个失败分支；不要只留下截图，留一条别人能重跑的命令和一条能回归的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：拆分不是按文件切，而是按可独立验收的行为切；每个 PR 都要能单独合并。\n\n验收：能把一个 600 行改动拆成 3 个可独立合并、各自有测试的 PR。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "小 PR 的标准是单一意图、可独立回滚、审查时间可控；经验阈值约 200–400 行有效 diff，超过就拆。",
            "能独立解释「小 PR 与单一意图」的输入、输出和失败条件。",
            "失败时先检查：拆分不是按文件切，而是按可独立验收的行为切；每个 PR 都要能单独合并。",
            "交付证据：能把一个 600 行改动拆成 3 个可独立合并、各自有测试的 PR。"
          ],
          "practice": "在一个从单人脚本长成三人协作的课程社区仓库中完成一次「小 PR 与单一意图」的最小验证，把命令、输出和失败提示写进 README 或测试。验收线：能把一个 600 行改动拆成 3 个可独立合并、各自有测试的 PR。"
        },
        {
          "id": "foundation-8-4",
          "title": "8.4 设计说明与替代方案",
          "minutes": 40,
          "lead": "设计说明写清目标、约束、备选方案和取舍，让 review 讨论“为什么这样选”，而不是只讨论代码风格。 这一课把「设计说明与替代方案」放进可复现实验，再接到课程社区。",
          "source": "Git 官方文档、Pro Git、Linux man-pages 与真实工程流程",
          "sections": [
            {
              "h": "精确口径：先把概念钉准",
              "p": "设计说明写清目标、约束、备选方案和取舍，让 review 讨论“为什么这样选”，而不是只讨论代码风格。ADR 适合记录长期决策：背景、决策、后果、替代方案。没有设计说明的大改动，评审只能看表面，风险会在合并后暴露。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "设计说明的价值在于暴露约束和替代方案；ADR 是决策日志，不是长篇设计文档。一个 ADR 只记录一个决策，状态要能追踪（提议/接受/废弃/被取代）。代码可以改，ADR 不应悄悄改；用新 ADR 记录变更。"
            },
            {
              "h": "最小验证：设计说明与替代方案",
              "p": "只改一个变量，先拿到可重复的基线；示例以 macOS/Linux 为准，路径、版本或 shell 不同时记录实际值，不要照抄预期。",
              "code": "# ADR 0002: 课程进度使用独立表\n## Context\n进度更新频繁，课程表写入少；混在一张表会放大锁竞争。\n## Decision\n新增 course_progress，按 (user_id, course_id) 唯一。\n## Consequences\n多一次 join；可独立分区和清理。\n## Alternatives\nJSON 字段（查询难）、Redis 唯一存储（持久化弱）。",
              "output": "docs/adr/0002-course-progress-table.md\nReview focus: 约束、迁移、回滚，而不是缩进",
              "tip": "ADR 不是事后补的文档；在动手前写一页，能逼出被忽略的约束和替代方案。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：评审只讨论实现 → 先让作者补目标、约束、备选方案。\n\n• 症状：ADR 过时 → 新 ADR 标注 `Supersedes`，并在索引里更新状态。\n\n• 症状：决策反复 → 检查是否缺少可验证的假设和复查条件。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在一个从单人脚本长成三人协作的课程社区仓库里，这一章的项目场景是：Review 不是找茬，是让改动在合并前获得第二次理解。好的 review 先看意图和风险，再看命名和格式。\n\n本课对应的交付物是：一条可复查的证据。先把上面的命令、断言或结构落进 README、脚本、代码或测试，再补一个失败分支；不要只留下截图，留一条别人能重跑的命令和一条能回归的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：ADR 不是事后补的文档；在动手前写一页，能逼出被忽略的约束和替代方案。\n\n验收：能为一处架构改动写出 1 页 ADR，包含至少 2 个备选方案和取舍。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "设计说明写清目标、约束、备选方案和取舍，让 review 讨论“为什么这样选”，而不是只讨论代码风格。",
            "能独立解释「设计说明与替代方案」的输入、输出和失败条件。",
            "失败时先检查：ADR 不是事后补的文档；在动手前写一页，能逼出被忽略的约束和替代方案。",
            "交付证据：能为一处架构改动写出 1 页 ADR，包含至少 2 个备选方案和取舍。"
          ],
          "practice": "在一个从单人脚本长成三人协作的课程社区仓库中完成一次「设计说明与替代方案」的最小验证，把命令、输出和失败提示写进 README 或测试。验收线：能为一处架构改动写出 1 页 ADR，包含至少 2 个备选方案和取舍。"
        },
        {
          "id": "foundation-8-5",
          "title": "8.5 意见冲突如何收敛",
          "minutes": 45,
          "lead": "意见冲突先回到目标和约束，而不是争“谁对”。 这一课把「意见冲突如何收敛」放进可复现实验，再接到课程社区。",
          "source": "Git 官方文档、Pro Git、Linux man-pages 与真实工程流程",
          "sections": [
            {
              "h": "精确口径：先把概念钉准",
              "p": "意见冲突先回到目标和约束，而不是争“谁对”。把分歧写成可验证的假设：在什么负载/数据/版本下会失败，谁能提供证据。无法达成一致时，找领域负责人做决定，并记录决策与复查条件。不要在评论里反复拉锯。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "分歧往往不是技术对错，而是目标权重不同（速度/成本/风险）。先把假设写成可验证命题，再用数据或小实验裁决。无法裁决时，明确谁有权做决定、复查时间是什么，避免无限拉锯。"
            },
            {
              "h": "最小验证：意见冲突如何收敛",
              "p": "只改一个变量，先拿到可重复的基线；示例以 macOS/Linux 为准，路径、版本或 shell 不同时记录实际值，不要照抄预期。",
              "code": "# 分歧记录\n假设 A：单表查询在 10 万课程下 P95 < 50ms\n假设 B：分表后维护成本高于收益\n验证：用 10 万行种子数据跑 EXPLAIN ANALYZE\n决策：保留单表 + 索引，3 个月后复查",
              "output": "P95: 42ms (single table, composite index)\nDecision: keep single table; revisit after 3 months",
              "tip": "冲突升级前先约 15 分钟同步，把评论里的“我觉得”换成数据和约束。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：评论来回十轮 → 约同步，列出双方假设与验证方式。\n\n• 症状：决策后没人执行 → 写清 owner、截止时间和验收证据。\n\n• 症状：同样争论再次出现 → 查是否有 ADR/文档记录。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在一个从单人脚本长成三人协作的课程社区仓库里，这一章的项目场景是：Review 不是找茬，是让改动在合并前获得第二次理解。好的 review 先看意图和风险，再看命名和格式。\n\n本课对应的交付物是：一条可复查的证据。先把上面的命令、断言或结构落进 README、脚本、代码或测试，再补一个失败分支；不要只留下截图，留一条别人能重跑的命令和一条能回归的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：冲突升级前先约 15 分钟同步，把评论里的“我觉得”换成数据和约束。\n\n验收：能把一次 review 分歧转成一个可验证实验，并记录决策与复查时间。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "意见冲突先回到目标和约束，而不是争“谁对”。",
            "能独立解释「意见冲突如何收敛」的输入、输出和失败条件。",
            "失败时先检查：冲突升级前先约 15 分钟同步，把评论里的“我觉得”换成数据和约束。",
            "交付证据：能把一次 review 分歧转成一个可验证实验，并记录决策与复查时间。"
          ],
          "practice": "在一个从单人脚本长成三人协作的课程社区仓库中完成一次「意见冲突如何收敛」的最小验证，把命令、输出和失败提示写进 README 或测试。验收线：能把一次 review 分歧转成一个可验证实验，并记录决策与复查时间。"
        }
      ]
    },
    {
      "id": "foundation-ch09",
      "part": 5,
      "number": 9,
      "title": "需求拆解与任务估算",
      "summary": "需求不是一句话，而是一组可验收的行为。把它拆成用户故事、验收标准和小任务，估算才有依据。",
      "goals": [
        "能用自己的话说清「用户故事与角色」的输入、输出和失败条件。",
        "能用自己的话说清「验收标准 Given / When / Then」的输入、输出和失败条件。",
        "能用自己的话说清「按垂直切片拆任务」的输入、输出和失败条件。",
        "把一个模糊需求拆成 1 个用户故事、3 条验收标准、5 个不超过半天的任务。"
      ],
      "source": "Git 官方文档、Pro Git、Linux man-pages 与真实工程流程",
      "lessons": [
        {
          "id": "foundation-9-1",
          "title": "9.1 用户故事与角色",
          "minutes": 40,
          "lead": "用户故事写“谁、想要什么、为什么”，而不是技术方案；角色要具体到能影响行为的人。 这一课把「用户故事与角色」放进可复现实验，再接到课程社区。",
          "source": "Git 官方文档、Pro Git、Linux man-pages 与真实工程流程",
          "sections": [
            {
              "h": "精确口径：先把概念钉准",
              "p": "用户故事写“谁、想要什么、为什么”，而不是技术方案；角色要具体到能影响行为的人。故事是对话的起点，不是合同；验收标准才是可检验的边界。没有明确角色和动机的故事，通常说明需求还没想清楚。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "用户故事不是需求文档的缩写，而是对话的锚点； INVEST 原则（独立、可协商、有价值、可估算、小、可测试）用来检查故事是否可执行。角色要具体到有权限/动机的人，否则容易写出“用户想要一个万能后台”。"
            },
            {
              "h": "最小验证：用户故事与角色",
              "p": "只改一个变量，先拿到可重复的基线；示例以 macOS/Linux 为准，路径、版本或 shell 不同时记录实际值，不要照抄预期。",
              "code": "作为已登录学员，\n我希望按“进行中”筛选课程，\n以便继续最近未完成的学习。\n\n不包含：教师端筛选、跨设备同步、推荐排序。",
              "output": "角色：已登录学员\n动作：筛选进行中课程\n价值：快速继续学习\n范围外：教师端 / 推荐 / 跨设备",
              "tip": "故事卡不要写“使用 React 做筛选”；技术方案留给设计阶段，故事只描述用户价值。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：故事无法估算 → 拆小或补验收标准。\n\n• 症状：故事没有价值 → 问“谁在什么场景下得到什么”。\n\n• 症状：范围蔓延 → 明确 out of scope 并记录。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在一个从单人脚本长成三人协作的课程社区仓库里，这一章的项目场景是：需求不是一句话，而是一组可验收的行为。把它拆成用户故事、验收标准和小任务，估算才有依据。\n\n本课对应的交付物是：一条可复查的证据。先把上面的命令、断言或结构落进 README、脚本、代码或测试，再补一个失败分支；不要只留下截图，留一条别人能重跑的命令和一条能回归的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：故事卡不要写“使用 React 做筛选”；技术方案留给设计阶段，故事只描述用户价值。\n\n验收：一个用户故事能回答谁、什么场景、为什么，以及明确不做什么。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "用户故事写“谁、想要什么、为什么”，而不是技术方案；角色要具体到能影响行为的人。",
            "能独立解释「用户故事与角色」的输入、输出和失败条件。",
            "失败时先检查：故事卡不要写“使用 React 做筛选”；技术方案留给设计阶段，故事只描述用户价值。",
            "交付证据：一个用户故事能回答谁、什么场景、为什么，以及明确不做什么。"
          ],
          "practice": "在一个从单人脚本长成三人协作的课程社区仓库中完成一次「用户故事与角色」的最小验证，把命令、输出和失败提示写进 README 或测试。验收线：一个用户故事能回答谁、什么场景、为什么，以及明确不做什么。"
        },
        {
          "id": "foundation-9-2",
          "title": "9.2 验收标准 Given / When / Then",
          "minutes": 45,
          "lead": "Given/When/Then 把验收标准写成可执行场景：Given 是前置状态，When 是触发动作，Then 是可观察结果。 这一课把「验收标准 Given / When / Then」放进可复现实验，再接到课程社区。",
          "source": "Git 官方文档、Pro Git、Linux man-pages 与真实工程流程",
          "sections": [
            {
              "h": "精确口径：先把概念钉准",
              "p": "Given/When/Then 把验收标准写成可执行场景：Given 是前置状态，When 是触发动作，Then 是可观察结果。每条标准只验证一个行为，避免“并且”堆叠。边界场景（空、零、最大、重复、权限）要单独列，不要藏在正常路径里。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "Given/When/Then 的关键是“可观察结果”，不是内部实现。一个场景只验证一个行为；多个 Then 往往意味着多个场景。边界和错误路径要和 happy path 同等对待，否则测试覆盖会假高。"
            },
            {
              "h": "最小验证：验收标准 Given / When / Then",
              "p": "只改一个变量，先拿到可重复的基线；示例以 macOS/Linux 为准，路径、版本或 shell 不同时记录实际值，不要照抄预期。",
              "code": "Given 我有 3 门进行中的课程\nWhen 我打开“进行中”筛选\nThen 只显示进度 1–99 的课程\nAnd 按最近学习时间倒序\n\nGiven 我没有进行中的课程\nWhen 我打开筛选\nThen 显示“还没有进行中的课程”",
              "output": "场景 1：3 门 → 只显示进行中，倒序\n场景 2：0 门 → 空状态\n场景 3：全部完成 → 0 门进行中",
              "tip": "验收标准用业务语言，不写“调用 /api/courses?status=doing”；实现方式可以变，行为不能变。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：验收标准无法测试 → 把“友好提示”改成具体文案/状态码。\n\n• 症状：场景太多 → 用等价类和边界值合并。\n\n• 症状：实现改了但行为没变 → 验收应绑定行为，不绑定函数名。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在一个从单人脚本长成三人协作的课程社区仓库里，这一章的项目场景是：需求不是一句话，而是一组可验收的行为。把它拆成用户故事、验收标准和小任务，估算才有依据。\n\n本课对应的交付物是：一条可复查的证据。先把上面的命令、断言或结构落进 README、脚本、代码或测试，再补一个失败分支；不要只留下截图，留一条别人能重跑的命令和一条能回归的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：验收标准用业务语言，不写“调用 /api/courses?status=doing”；实现方式可以变，行为不能变。\n\n验收：每条验收标准都能被一个自动化或手工测试直接验证，且没有歧义。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "Given/When/Then 把验收标准写成可执行场景：Given 是前置状态，When 是触发动作，Then 是可观察结果。",
            "能独立解释「验收标准 Given / When / Then」的输入、输出和失败条件。",
            "失败时先检查：验收标准用业务语言，不写“调用 /api/courses?status=doing”；实现方式可以变，行为不能变。",
            "交付证据：每条验收标准都能被一个自动化或手工测试直接验证，且没有歧义。"
          ],
          "practice": "在一个从单人脚本长成三人协作的课程社区仓库中完成一次「验收标准 Given / When / Then」的最小验证，把命令、输出和失败提示写进 README 或测试。验收线：每条验收标准都能被一个自动化或手工测试直接验证，且没有歧义。"
        },
        {
          "id": "foundation-9-3",
          "title": "9.3 按垂直切片拆任务",
          "minutes": 50,
          "lead": "垂直切片是按“用户可感知的完整行为”拆任务，而不是按“前端/后端/数据库”分层拆。 这一课把「按垂直切片拆任务」放进可复现实验，再接到课程社区。",
          "source": "Git 官方文档、Pro Git、Linux man-pages 与真实工程流程",
          "sections": [
            {
              "h": "精确口径：先把概念钉准",
              "p": "垂直切片是按“用户可感知的完整行为”拆任务，而不是按“前端/后端/数据库”分层拆。每个切片应能独立演示和验收，理想情况下一天内完成。先做最小可用路径，再加权限、空态、异常和性能。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "垂直切片让每个任务都穿过 UI、API、数据和测试，能独立演示；水平分层（先做所有 API 再做所有 UI）会导致长时间没有可验收结果。切片顺序按风险和价值排，先做能验证核心假设的最小路径。"
            },
            {
              "h": "最小验证：按垂直切片拆任务",
              "p": "只改一个变量，先拿到可重复的基线；示例以 macOS/Linux 为准，路径、版本或 shell 不同时记录实际值，不要照抄预期。",
              "code": "切片 1：列表显示全部课程（只读）\n切片 2：加“进行中”筛选 + 空态\n切片 3：加排序与分页\n切片 4：加权限与错误重试\n每个切片：API + UI + 测试 + 文档",
              "output": "Slice 1: 1 day / demo: list\nSlice 2: 1 day / demo: filter + empty\nSlice 3: 1 day / demo: sort + page\nSlice 4: 1 day / demo: permission + retry",
              "tip": "按层拆会让每个任务都无法单独演示；按垂直切片拆，才能每天拿到可验收结果。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：任务做了两周还不能演示 → 改成垂直切片。\n\n• 症状：切片之间互相阻塞 → 明确接口契约或 mock。\n\n• 症状：每片都太大 → 按“一天内可验收”继续拆。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在一个从单人脚本长成三人协作的课程社区仓库里，这一章的项目场景是：需求不是一句话，而是一组可验收的行为。把它拆成用户故事、验收标准和小任务，估算才有依据。\n\n本课对应的交付物是：一条可复查的证据。先把上面的命令、断言或结构落进 README、脚本、代码或测试，再补一个失败分支；不要只留下截图，留一条别人能重跑的命令和一条能回归的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：按层拆会让每个任务都无法单独演示；按垂直切片拆，才能每天拿到可验收结果。\n\n验收：能把一个需求拆成 4 个可独立演示、每个不超过一天的垂直切片。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "垂直切片是按“用户可感知的完整行为”拆任务，而不是按“前端/后端/数据库”分层拆。",
            "能独立解释「按垂直切片拆任务」的输入、输出和失败条件。",
            "失败时先检查：按层拆会让每个任务都无法单独演示；按垂直切片拆，才能每天拿到可验收结果。",
            "交付证据：能把一个需求拆成 4 个可独立演示、每个不超过一天的垂直切片。"
          ],
          "practice": "在一个从单人脚本长成三人协作的课程社区仓库中完成一次「按垂直切片拆任务」的最小验证，把命令、输出和失败提示写进 README 或测试。验收线：能把一个需求拆成 4 个可独立演示、每个不超过一天的垂直切片。"
        },
        {
          "id": "foundation-9-4",
          "title": "9.4 估算与不确定性",
          "minutes": 40,
          "lead": "估算给区间而不是单点：乐观、最可能、悲观三值加权，能暴露不确定性。 这一课把「估算与不确定性」放进可复现实验，再接到课程社区。",
          "source": "Git 官方文档、Pro Git、Linux man-pages 与真实工程流程",
          "sections": [
            {
              "h": "精确口径：先把概念钉准",
              "p": "估算给区间而不是单点：乐观、最可能、悲观三值加权，能暴露不确定性。估算依据是历史数据和任务拆分，不是“感觉”。不确定项单独列风险，不要用“加个 buffer”掩盖没想清的部分。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "估算的不确定性随信息增加而收敛；早期给区间，后期给承诺。三点估算适合有历史数据的任务，不适用于完全未知的探索。把“学习/ spike”单独列任务，不要藏在编码估算里。"
            },
            {
              "h": "最小验证：估算与不确定性",
              "p": "只改一个变量，先拿到可重复的基线；示例以 macOS/Linux 为准，路径、版本或 shell 不同时记录实际值，不要照抄预期。",
              "code": "任务：课程进度筛选\n乐观 4h / 最可能 8h / 悲观 16h\n期望 = (4 + 4*8 + 16) / 6 ≈ 8.7h\n风险：旧数据进度字段为空 → +4h\n结论：1.5 人日（含测试）",
              "output": "期望 8.7h\n风险缓冲 +4h\n承诺：1.5 人日",
              "tip": "把估算单位统一为人日或小时，并写清包含测试/评审；不要只报编码时间。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：估算总是偏低 → 对比历史实际值，加入测试/评审/联调。\n\n• 症状：区间过宽 → 先做 spike 降低不确定性。\n\n• 症状：团队对同一任务差 3 倍 → 对齐任务粒度和完成定义。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在一个从单人脚本长成三人协作的课程社区仓库里，这一章的项目场景是：需求不是一句话，而是一组可验收的行为。把它拆成用户故事、验收标准和小任务，估算才有依据。\n\n本课对应的交付物是：一条可复查的证据。先把上面的命令、断言或结构落进 README、脚本、代码或测试，再补一个失败分支；不要只留下截图，留一条别人能重跑的命令和一条能回归的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：把估算单位统一为人日或小时，并写清包含测试/评审；不要只报编码时间。\n\n验收：一个任务有乐观/最可能/悲观三值、计算过程和明确的风险项。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "估算给区间而不是单点：乐观、最可能、悲观三值加权，能暴露不确定性。",
            "能独立解释「估算与不确定性」的输入、输出和失败条件。",
            "失败时先检查：把估算单位统一为人日或小时，并写清包含测试/评审；不要只报编码时间。",
            "交付证据：一个任务有乐观/最可能/悲观三值、计算过程和明确的风险项。"
          ],
          "practice": "在一个从单人脚本长成三人协作的课程社区仓库中完成一次「估算与不确定性」的最小验证，把命令、输出和失败提示写进 README 或测试。验收线：一个任务有乐观/最可能/悲观三值、计算过程和明确的风险项。"
        },
        {
          "id": "foundation-9-5",
          "title": "9.5 风险缓冲与依赖",
          "minutes": 45,
          "lead": "风险缓冲按不确定性和影响设置，不按心情；依赖要写清提供方、交付时间和失败替代。 这一课把「风险缓冲与依赖」放进可复现实验，再接到课程社区。",
          "source": "Git 官方文档、Pro Git、Linux man-pages 与真实工程流程",
          "sections": [
            {
              "h": "精确口径：先把概念钉准",
              "p": "风险缓冲按不确定性和影响设置，不按心情；依赖要写清提供方、交付时间和失败替代。关键路径上的外部依赖应提前做接口契约或 mock，不能等对方上线再联调。缓冲不是隐藏的“多报几天”，要在计划里显式可见。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "关键路径上的依赖决定交付日期；非关键路径的延迟可以用浮动时间吸收。风险缓冲应集中在关键路径，而不是平均撒在每个任务。外部依赖要有失败替代和明确的截止时间。"
            },
            {
              "h": "最小验证：风险缓冲与依赖",
              "p": "只改一个变量，先拿到可重复的基线；示例以 macOS/Linux 为准，路径、版本或 shell 不同时记录实际值，不要照抄预期。",
              "code": "风险表\n| 风险 | 概率 | 影响 | 缓解 |\n| 旧进度为空 | 高 | 中 | 迁移脚本 + 默认 0 |\n| 支付回调延迟 | 中 | 高 | 本地 mock + 重试 |\n| 第三方 API 限流 | 低 | 高 | 缓存 + 降级 |\n\n缓冲：关键路径 +20%，非关键 +10%",
              "output": "关键路径 5 天 → 承诺 6 天\n依赖：支付回调（第 3 天前提供 sandbox）\n替代：失败时显示“稍后重试”",
              "tip": "缓冲要写在计划里并说明触发条件；偷偷加在每项估算里，会让承诺失真。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：依赖方延期 → 启用 mock/降级，或调整范围。\n\n• 症状：缓冲被提前消耗 → 每周重算关键路径与剩余缓冲。\n\n• 症状：所有任务都“关键” → 用依赖图找真正的最长路径。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在一个从单人脚本长成三人协作的课程社区仓库里，这一章的项目场景是：需求不是一句话，而是一组可验收的行为。把它拆成用户故事、验收标准和小任务，估算才有依据。\n\n本课对应的交付物是：一条可复查的证据。先把上面的命令、断言或结构落进 README、脚本、代码或测试，再补一个失败分支；不要只留下截图，留一条别人能重跑的命令和一条能回归的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：缓冲要写在计划里并说明触发条件；偷偷加在每项估算里，会让承诺失真。\n\n验收：能列出 3 个风险、概率/影响、缓解措施和关键路径缓冲。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "风险缓冲按不确定性和影响设置，不按心情；依赖要写清提供方、交付时间和失败替代。",
            "能独立解释「风险缓冲与依赖」的输入、输出和失败条件。",
            "失败时先检查：缓冲要写在计划里并说明触发条件；偷偷加在每项估算里，会让承诺失真。",
            "交付证据：能列出 3 个风险、概率/影响、缓解措施和关键路径缓冲。"
          ],
          "practice": "在一个从单人脚本长成三人协作的课程社区仓库中完成一次「风险缓冲与依赖」的最小验证，把命令、输出和失败提示写进 README 或测试。验收线：能列出 3 个风险、概率/影响、缓解措施和关键路径缓冲。"
        }
      ]
    },
    {
      "id": "foundation-ch10",
      "part": 5,
      "number": 10,
      "title": "技术文档与交付清单",
      "summary": "代码能跑只是开始。README、ADR、API 文档、运行手册和交付检查，决定项目能否被别人安装、理解和维护。",
      "goals": [
        "能用自己的话说清「README 的最小结构」的输入、输出和失败条件。",
        "能用自己的话说清「ADR 记录关键决策」的输入、输出和失败条件。",
        "能用自己的话说清「API 文档与示例」的输入、输出和失败条件。",
        "为一个可运行项目补齐 README、ADR、运行手册和 10 项交付检查，并让另一个人照做一次。"
      ],
      "source": "Git 官方文档、Pro Git、Linux man-pages 与真实工程流程",
      "lessons": [
        {
          "id": "foundation-10-1",
          "title": "10.1 README 的最小结构",
          "minutes": 40,
          "lead": "README 的最小结构是：项目是什么、如何安装、如何配置、如何运行、如何测试、如何部署、已知限制。 这一课把「README 的最小结构」放进可复现实验，再接到课程社区。",
          "source": "Git 官方文档、Pro Git、Linux man-pages 与真实工程流程",
          "sections": [
            {
              "h": "精确口径：先把概念钉准",
              "p": "README 的最小结构是：项目是什么、如何安装、如何配置、如何运行、如何测试、如何部署、已知限制。命令要可直接复制，版本和端口要写清，环境变量给默认值与是否必填。README 不是广告页，目标是让新人独立跑起来。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "README 是项目的入口文档，不是完整手册；它应把读者带到“能跑”，再链接到 ADR、API、runbook。命令要可复制，环境变量要表格化，已知限制要诚实。文档漂移比没有文档更危险，CI 可以做链接/命令检查。"
            },
            {
              "h": "最小验证：README 的最小结构",
              "p": "只改一个变量，先拿到可重复的基线；示例以 macOS/Linux 为准，路径、版本或 shell 不同时记录实际值，不要照抄预期。",
              "code": "# Course Community\n## Requirements\nNode 22+, Java 21+, PostgreSQL 16+\n## Setup\ncp .env.example .env\npnpm install\n## Run\npnpm dev  # web :5173, api :8080\n## Test\npnpm test\n## Known limits\nUpload max 10 MB; no virus scan yet.",
              "output": "New contributor: clone → cp env → install → run → test\nTime to first request: < 10 min",
              "tip": "README 里的每条命令都要在干净环境验证；过时的命令比没有文档更糟。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：新人跑不起来 → 按 README 从干净容器走一遍。\n\n• 症状：命令过时 → 在 CI 跑 markdown 命令块或 shellcheck。\n\n• 症状：环境变量漏写 → 用 `.env.example` 与代码读取列表对比。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在一个从单人脚本长成三人协作的课程社区仓库里，这一章的项目场景是：代码能跑只是开始。README、ADR、API 文档、运行手册和交付检查，决定项目能否被别人安装、理解和维护。\n\n本课对应的交付物是：一条可复查的证据。先把上面的命令、断言或结构落进 README、脚本、代码或测试，再补一个失败分支；不要只留下截图，留一条别人能重跑的命令和一条能回归的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：README 里的每条命令都要在干净环境验证；过时的命令比没有文档更糟。\n\n验收：一个没接触过项目的人只读 README，能在 10 分钟内启动并访问健康接口。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "README 的最小结构是：项目是什么、如何安装、如何配置、如何运行、如何测试、如何部署、已知限制。",
            "能独立解释「README 的最小结构」的输入、输出和失败条件。",
            "失败时先检查：README 里的每条命令都要在干净环境验证；过时的命令比没有文档更糟。",
            "交付证据：一个没接触过项目的人只读 README，能在 10 分钟内启动并访问健康接口。"
          ],
          "practice": "在一个从单人脚本长成三人协作的课程社区仓库中完成一次「README 的最小结构」的最小验证，把命令、输出和失败提示写进 README 或测试。验收线：一个没接触过项目的人只读 README，能在 10 分钟内启动并访问健康接口。"
        },
        {
          "id": "foundation-10-2",
          "title": "10.2 ADR 记录关键决策",
          "minutes": 45,
          "lead": "ADR 记录“为什么这样选”，包括背景、决策、后果和替代方案；它不是设计文档的替代品，而是决策日志。 这一课把「ADR 记录关键决策」放进可复现实验，再接到课程社区。",
          "source": "Git 官方文档、Pro Git、Linux man-pages 与真实工程流程",
          "sections": [
            {
              "h": "精确口径：先把概念钉准",
              "p": "ADR 记录“为什么这样选”，包括背景、决策、后果和替代方案；它不是设计文档的替代品，而是决策日志。编号、日期、状态（提议/接受/废弃）要固定，后续变更用新 ADR 取代旧 ADR，不要悄悄改历史。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "ADR 的编号和状态是索引的一部分；被取代的 ADR 不要删除，保留历史并链接新决策。ADR 不是架构图，不需要面面俱到；它要回答“当时为什么这样选，以及代价是什么”。"
            },
            {
              "h": "最小验证：ADR 记录关键决策",
              "p": "只改一个变量，先拿到可重复的基线；示例以 macOS/Linux 为准，路径、版本或 shell 不同时记录实际值，不要照抄预期。",
              "code": "# ADR 0003: JWT access + refresh\nStatus: Accepted\nDate: 2026-11-26\n## Context\n多端登录，服务无状态；需要可撤销。\n## Decision\nAccess 15 min；Refresh 7 days，轮换并记录 jti。\n## Consequences\n需要刷新端点与重放检测；登出要黑名单。\n## Alternatives\nSession（易撤销但需共享存储）；长期 JWT（难撤销）。",
              "output": "docs/adr/0003-jwt-access-refresh.md\nStatus: Accepted / Supersedes: ADR-0002",
              "tip": "ADR 要写“被否掉的方案为什么被否”，否则下一个人会重新提同样的方案。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：找不到某个决策 → 建 ADR 索引 README。\n\n• 症状：旧 ADR 被悄悄修改 → 用新 ADR supersede，保留原文。\n\n• 症状：ADR 没人读 → 在 PR 模板里要求关联 ADR。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在一个从单人脚本长成三人协作的课程社区仓库里，这一章的项目场景是：代码能跑只是开始。README、ADR、API 文档、运行手册和交付检查，决定项目能否被别人安装、理解和维护。\n\n本课对应的交付物是：一条可复查的证据。先把上面的命令、断言或结构落进 README、脚本、代码或测试，再补一个失败分支；不要只留下截图，留一条别人能重跑的命令和一条能回归的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：ADR 要写“被否掉的方案为什么被否”，否则下一个人会重新提同样的方案。\n\n验收：能为一处关键选型写 ADR，包含至少 2 个替代方案和可验证的后果。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "ADR 记录“为什么这样选”，包括背景、决策、后果和替代方案；它不是设计文档的替代品，而是决策日志。",
            "能独立解释「ADR 记录关键决策」的输入、输出和失败条件。",
            "失败时先检查：ADR 要写“被否掉的方案为什么被否”，否则下一个人会重新提同样的方案。",
            "交付证据：能为一处关键选型写 ADR，包含至少 2 个替代方案和可验证的后果。"
          ],
          "practice": "在一个从单人脚本长成三人协作的课程社区仓库中完成一次「ADR 记录关键决策」的最小验证，把命令、输出和失败提示写进 README 或测试。验收线：能为一处关键选型写 ADR，包含至少 2 个替代方案和可验证的后果。"
        },
        {
          "id": "foundation-10-3",
          "title": "10.3 API 文档与示例",
          "minutes": 50,
          "lead": "API 文档要写清端点、方法、鉴权、请求参数、响应 schema、错误码和示例；OpenAPI 是契约，不只是展示。 这一课把「API 文档与示例」放进可复现实验，再接到课程社区。",
          "source": "Git 官方文档、Pro Git、Linux man-pages 与真实工程流程",
          "sections": [
            {
              "h": "精确口径：先把概念钉准",
              "p": "API 文档要写清端点、方法、鉴权、请求参数、响应 schema、错误码和示例；OpenAPI 是契约，不只是展示。示例要能直接复制运行，错误响应要和真实服务一致。文档与实现不一致时，以契约为准并补契约测试。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "OpenAPI 3.1 与 JSON Schema 对齐，`nullable` 应改用 `type: [string, null]`；`components` 复用 schema，避免复制。契约测试要验证实现与文档一致，不只是文档能渲染。错误响应也要有 schema 和示例。"
            },
            {
              "h": "最小验证：API 文档与示例",
              "p": "只改一个变量，先拿到可重复的基线；示例以 macOS/Linux 为准，路径、版本或 shell 不同时记录实际值，不要照抄预期。",
              "code": "openapi: 3.1.0\npaths:\n  /api/courses:\n    get:\n      security: [{ bearerAuth: [] }]\n      parameters:\n        - name: page\n          in: query\n          schema: { type: integer, minimum: 1, default: 1 }\n      responses:\n        '200':\n          description: OK\n          content:\n            application/json:\n              schema: { $ref: '#/components/schemas/CoursePage' }\n        '401': { description: Missing token }",
              "output": "GET /api/courses?page=1 → 200 CoursePage\nGET /api/courses?page=0 → 422 validation_error\n无 token → 401 unauthorized",
              "tip": "错误响应也要进 schema；只写 200 会让客户端把 500 当成网络错误。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：文档与实现不符 → 跑 Schemathesis/Dredd 或契约测试。\n\n• 症状：客户端生成类型不对 → 检查 `nullable`/`oneOf` 与 3.1 版本。\n\n• 症状：错误码缺失 → 把 4xx/5xx 全部列入 responses。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在一个从单人脚本长成三人协作的课程社区仓库里，这一章的项目场景是：代码能跑只是开始。README、ADR、API 文档、运行手册和交付检查，决定项目能否被别人安装、理解和维护。\n\n本课对应的交付物是：一条可复查的证据。先把上面的命令、断言或结构落进 README、脚本、代码或测试，再补一个失败分支；不要只留下截图，留一条别人能重跑的命令和一条能回归的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：错误响应也要进 schema；只写 200 会让客户端把 500 当成网络错误。\n\n验收：文档里的每个端点都有成功/失败示例，并至少有一条契约测试覆盖。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "API 文档要写清端点、方法、鉴权、请求参数、响应 schema、错误码和示例；OpenAPI 是契约，不只是展示。",
            "能独立解释「API 文档与示例」的输入、输出和失败条件。",
            "失败时先检查：错误响应也要进 schema；只写 200 会让客户端把 500 当成网络错误。",
            "交付证据：文档里的每个端点都有成功/失败示例，并至少有一条契约测试覆盖。"
          ],
          "practice": "在一个从单人脚本长成三人协作的课程社区仓库中完成一次「API 文档与示例」的最小验证，把命令、输出和失败提示写进 README 或测试。验收线：文档里的每个端点都有成功/失败示例，并至少有一条契约测试覆盖。"
        },
        {
          "id": "foundation-10-4",
          "title": "10.4 运行手册与故障处理",
          "minutes": 40,
          "lead": "运行手册面向值班的人，写清告警含义、检查步骤、回滚命令、联系人、升级路径和事后复盘模板。 这一课把「运行手册与故障处理」放进可复现实验，再接到课程社区。",
          "source": "Git 官方文档、Pro Git、Linux man-pages 与真实工程流程",
          "sections": [
            {
              "h": "精确口径：先把概念钉准",
              "p": "运行手册面向值班的人，写清告警含义、检查步骤、回滚命令、联系人、升级路径和事后复盘模板。每一步都要可复制执行，并说明预期结果；不要写“检查服务是否正常”这种无法操作的句子。手册要随部署方式更新。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "Runbook 是可执行文档：每步有命令、预期结果、失败分支和升级路径。回滚要区分应用、配置、数据库和流量；数据库迁移的回滚往往不可逆，必须提前设计兼容期。定期演练比写得更长更重要。"
            },
            {
              "h": "最小验证：运行手册与故障处理",
              "p": "只改一个变量，先拿到可重复的基线；示例以 macOS/Linux 为准，路径、版本或 shell 不同时记录实际值，不要照抄预期。",
              "code": "# Runbook: API 5xx\n1. 看仪表盘：错误率、P95、实例数\n2. `kubectl get pods -n course`\n3. `kubectl logs deploy/course-api --since=10m | grep ERROR`\n4. 回滚：`kubectl rollout undo deploy/course-api`\n5. 验证：`curl -f https://course.example.com/healthz`\n6. 通知：@oncall / INC 频道",
              "output": "Step 4 → rollout status: rolled back\nStep 5 → healthz: ok\nMTTR: 8 min",
              "tip": "回滚命令要提前演练；事故现场不要第一次尝试没验证过的命令。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：事故时找不到命令 → 把命令放代码块并验证可复制。\n\n• 症状：回滚后仍故障 → 检查配置/缓存/迁移是否也回滚。\n\n• 症状：告警没人处理 → 明确 oncall、升级链和静默规则。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在一个从单人脚本长成三人协作的课程社区仓库里，这一章的项目场景是：代码能跑只是开始。README、ADR、API 文档、运行手册和交付检查，决定项目能否被别人安装、理解和维护。\n\n本课对应的交付物是：一条可复查的证据。先把上面的命令、断言或结构落进 README、脚本、代码或测试，再补一个失败分支；不要只留下截图，留一条别人能重跑的命令和一条能回归的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：回滚命令要提前演练；事故现场不要第一次尝试没验证过的命令。\n\n验收：值班人员按 runbook 能在 10 分钟内完成一次回滚并验证健康检查。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "运行手册面向值班的人，写清告警含义、检查步骤、回滚命令、联系人、升级路径和事后复盘模板。",
            "能独立解释「运行手册与故障处理」的输入、输出和失败条件。",
            "失败时先检查：回滚命令要提前演练；事故现场不要第一次尝试没验证过的命令。",
            "交付证据：值班人员按 runbook 能在 10 分钟内完成一次回滚并验证健康检查。"
          ],
          "practice": "在一个从单人脚本长成三人协作的课程社区仓库中完成一次「运行手册与故障处理」的最小验证，把命令、输出和失败提示写进 README 或测试。验收线：值班人员按 runbook 能在 10 分钟内完成一次回滚并验证健康检查。"
        },
        {
          "id": "foundation-10-5",
          "title": "10.5 交付前检查清单",
          "minutes": 45,
          "lead": "交付清单把“能跑”变成“可交接”：代码、配置、迁移、密钥、监控、告警、备份、回滚、文档和负责人逐项确认。 这一课把「交付前检查清单」放进可复现实验，再接到课程社区。",
          "source": "Git 官方文档、Pro Git、Linux man-pages 与真实工程流程",
          "sections": [
            {
              "h": "精确口径：先把概念钉准",
              "p": "交付清单把“能跑”变成“可交接”：代码、配置、迁移、密钥、监控、告警、备份、回滚、文档和负责人逐项确认。每项要有证据链接或命令，不是打勾了事。上线前由非作者按清单走一遍，才能发现默认假设。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "交付清单是“可交接”的最小证据集，不是形式主义。每项要有链接、命令输出或负责人，不能只打勾。由非作者验收能发现默认假设；上线后 24 小时复查错误率、延迟和告警。"
            },
            {
              "h": "最小验证：交付前检查清单",
              "p": "只改一个变量，先拿到可重复的基线；示例以 macOS/Linux 为准，路径、版本或 shell 不同时记录实际值，不要照抄预期。",
              "code": "- [ ] CI 绿，镜像 digest 已记录\n- [ ] 数据库迁移已在 staging 跑过\n- [ ] 环境变量/密钥已配置，无明文\n- [ ] 健康/就绪检查通过\n- [ ] 仪表盘与告警已接\n- [ ] 回滚命令已演练\n- [ ] README / runbook / ADR 已更新\n- [ ] 负责人和值班表已确认",
              "output": "8/8 checked by: reviewer (not author)\nRelease: v1.4.0 / sha 7db676d\nRollback: tested in staging",
              "tip": "清单由作者以外的人验收；自己检查自己的发布，容易漏掉“我以为配好了”的项。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：上线后才发现漏配置 → 在 staging 用同一清单预演。\n\n• 症状：回滚没验证 → 发布前在 staging 真跑一次回滚。\n\n• 症状：清单项太多没人填 → 收敛到 10 项关键证据。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在一个从单人脚本长成三人协作的课程社区仓库里，这一章的项目场景是：代码能跑只是开始。README、ADR、API 文档、运行手册和交付检查，决定项目能否被别人安装、理解和维护。\n\n本课对应的交付物是：一条可复查的证据。先把上面的命令、断言或结构落进 README、脚本、代码或测试，再补一个失败分支；不要只留下截图，留一条别人能重跑的命令和一条能回归的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：清单由作者以外的人验收；自己检查自己的发布，容易漏掉“我以为配好了”的项。\n\n验收：另一个人按清单独立完成一次预发布检查，并留下每项证据。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "交付清单把“能跑”变成“可交接”：代码、配置、迁移、密钥、监控、告警、备份、回滚、文档和负责人逐项确认。",
            "能独立解释「交付前检查清单」的输入、输出和失败条件。",
            "失败时先检查：清单由作者以外的人验收；自己检查自己的发布，容易漏掉“我以为配好了”的项。",
            "交付证据：另一个人按清单独立完成一次预发布检查，并留下每项证据。"
          ],
          "practice": "在一个从单人脚本长成三人协作的课程社区仓库中完成一次「交付前检查清单」的最小验证，把命令、输出和失败提示写进 README 或测试。验收线：另一个人按清单独立完成一次预发布检查，并留下每项证据。"
        }
      ]
    },
    {
      "id": "foundation-ch11",
      "part": 6,
      "number": "11",
      "title": "生产发布与仓库治理",
      "summary": "仓库能提交不等于能发布。这一章把依赖边界、提交门禁、版本与变更日志、可回滚制品和事故运行手册连成一条可执行的发布链。",
      "goals": [
        "能画出 apps/packages 的依赖图，并让 CI 只构建受影响包。",
        "能让类型错误在提交前失败，而不是在发布后才发现。",
        "能用 changeset 生成版本、CHANGELOG 和 tag。",
        "能用一个脚本完成发布、健康检查和五分钟回滚。"
      ],
      "source": "Git 官方文档、Pro Git、Linux man-pages 与真实工程流程",
      "lessons": [
        {
          "id": "foundation-11-1",
          "title": "11.1 Monorepo 的边界与依赖图",
          "minutes": 60,
          "lead": "单仓库不等于单包。没有依赖边界，任何一个小改动都会触发全量构建，最后没人知道哪个包该发版。 这一课只处理「生产发布与仓库治理」里的一个具体动作：**Monorepo 的边界与依赖图**。先做一次最小实验，再把它接进课程社区仓库，最后用一个反例确认自己真的能解释结果。",
          "source": "Git 官方文档、Pro Git、Linux man-pages 与真实工程流程",
          "sections": [
            {
              "h": "生产环境为什么会卡在这里",
              "p": "单仓库不等于单包。没有依赖边界，任何一个小改动都会触发全量构建，最后没人知道哪个包该发版。\n\n仓库能提交不等于能发布。这一章把依赖边界、提交门禁、版本与变更日志、可回滚制品和事故运行手册连成一条可执行的发布链。 本课聚焦 **Monorepo 的边界与依赖图**，目标不是背概念，而是能说清它的输入、输出、失败条件和可复查证据。"
            },
            {
              "h": "最小实验：Monorepo 的边界与依赖图",
              "p": "先只改一个变量，把输出跑成可预测的基线；不要同时动项目里的十个地方。执行时把命令、版本和当前目录一起记下来，否则下次复现会分不清是代码变了还是环境变了。",
              "code": "course-community/\n  apps/web\n  apps/api\n  packages/ui\n  packages/config\npnpm-workspace.yaml\n\npnpm -r --depth 0 ls\npnpm --filter @course/web... build",
              "output": "@course/web\n@course/api\n@course/ui\n@course/config\n# --filter ... 只构建 web 及其依赖",
              "tip": "先画依赖图，禁止 app 直接引用另一个 app；共享能力下沉到 packages。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "把这一章接进课程社区：发布不是“把代码传上去”，而是让每次变更都有边界、有证据、有退路。\n\n具体到 **Monorepo 的边界与依赖图**，它不是一段演示代码，而是要写进配置、代码、文档或测试的一项能力。先接最小成功路径，再补失败路径、观测点和回滚方式。"
            },
            {
              "h": "边界、反例与验收",
              "p": "反例先记住：先画依赖图，禁止 app 直接引用另一个 app；共享能力下沉到 packages。\n\n本章验收：交付一张依赖图，并让 CI 只构建受影响包。做不到就回到实验重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "仓库能提交不等于能发布。这一章把依赖边界、提交门禁、版本与变更日志、可回滚制品和事故运行手册连成一条可执行的发布链。",
            "能把「Monorepo 的边界与依赖图」放回一次真实请求、一次发布或一次故障复盘，而不是只会背定义。",
            "失败时先检查：先画依赖图，禁止 app 直接引用另一个 app；共享能力下沉到 packages。",
            "交付证据：交付一张依赖图，并让 CI 只构建受影响包。"
          ],
          "practice": "在课程社区仓库中完成一次「Monorepo 的边界与依赖图」的最小实验，并把命令、输出和失败提示写进 README 或测试。验收线：交付一张依赖图，并让 CI 只构建受影响包。"
        },
        {
          "id": "foundation-11-2",
          "title": "11.2 提交前的质量门",
          "minutes": 60,
          "lead": "提交门禁不是“多一道麻烦”，而是把最便宜的错误拦在最便宜的阶段。慢测试放 CI，快检查放本地。 这一课只处理「生产发布与仓库治理」里的一个具体动作：**提交前的质量门**。先做一次最小实验，再把它接进课程社区仓库，最后用一个反例确认自己真的能解释结果。",
          "source": "Git 官方文档、Pro Git、Linux man-pages 与真实工程流程",
          "sections": [
            {
              "h": "生产环境为什么会卡在这里",
              "p": "提交门禁不是“多一道麻烦”，而是把最便宜的错误拦在最便宜的阶段。慢测试放 CI，快检查放本地。\n\n仓库能提交不等于能发布。这一章把依赖边界、提交门禁、版本与变更日志、可回滚制品和事故运行手册连成一条可执行的发布链。 本课聚焦 **提交前的质量门**，目标不是背概念，而是能说清它的输入、输出、失败条件和可复查证据。"
            },
            {
              "h": "最小实验：提交前的质量门",
              "p": "先只改一个变量，把输出跑成可预测的基线；不要同时动项目里的十个地方。执行时把命令、版本和当前目录一起记下来，否则下次复现会分不清是代码变了还是环境变了。",
              "code": "# .pre-commit-config.yaml\nrepos:\n  - repo: local\n    hooks:\n      - id: typecheck\n        name: typecheck\n        entry: pnpm -r typecheck\n        language: system\n        pass_filenames: false\n      - id: lint\n        name: lint\n        entry: pnpm -r lint --since HEAD\n        language: system\n        pass_filenames: false",
              "output": "typecheck................................Passed\nlint.....................................Passed\n[main 7db676d] feat: add course progress",
              "tip": "钩子只做快检查；全量测试、E2E 和构建放 CI，否则大家会用 --no-verify 绕过。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "把这一章接进课程社区：发布不是“把代码传上去”，而是让每次变更都有边界、有证据、有退路。\n\n具体到 **提交前的质量门**，它不是一段演示代码，而是要写进配置、代码、文档或测试的一项能力。先接最小成功路径，再补失败路径、观测点和回滚方式。"
            },
            {
              "h": "边界、反例与验收",
              "p": "反例先记住：钩子只做快检查；全量测试、E2E 和构建放 CI，否则大家会用 --no-verify 绕过。\n\n本章验收：故意提交一个类型错误，确认 commit 被拦下并记录耗时。做不到就回到实验重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "仓库能提交不等于能发布。这一章把依赖边界、提交门禁、版本与变更日志、可回滚制品和事故运行手册连成一条可执行的发布链。",
            "能把「提交前的质量门」放回一次真实请求、一次发布或一次故障复盘，而不是只会背定义。",
            "失败时先检查：钩子只做快检查；全量测试、E2E 和构建放 CI，否则大家会用 --no-verify 绕过。",
            "交付证据：故意提交一个类型错误，确认 commit 被拦下并记录耗时。"
          ],
          "practice": "在课程社区仓库中完成一次「提交前的质量门」的最小实验，并把命令、输出和失败提示写进 README 或测试。验收线：故意提交一个类型错误，确认 commit 被拦下并记录耗时。"
        },
        {
          "id": "foundation-11-3",
          "title": "11.3 语义化版本与变更日志",
          "minutes": 60,
          "lead": "版本号不是装饰。它告诉调用方这次是修 bug、加功能还是破坏兼容；没有变更日志，升级只能靠猜。 这一课只处理「生产发布与仓库治理」里的一个具体动作：**语义化版本与变更日志**。先做一次最小实验，再把它接进课程社区仓库，最后用一个反例确认自己真的能解释结果。",
          "source": "Git 官方文档、Pro Git、Linux man-pages 与真实工程流程",
          "sections": [
            {
              "h": "生产环境为什么会卡在这里",
              "p": "版本号不是装饰。它告诉调用方这次是修 bug、加功能还是破坏兼容；没有变更日志，升级只能靠猜。\n\n仓库能提交不等于能发布。这一章把依赖边界、提交门禁、版本与变更日志、可回滚制品和事故运行手册连成一条可执行的发布链。 本课聚焦 **语义化版本与变更日志**，目标不是背概念，而是能说清它的输入、输出、失败条件和可复查证据。"
            },
            {
              "h": "最小实验：语义化版本与变更日志",
              "p": "先只改一个变量，把输出跑成可预测的基线；不要同时动项目里的十个地方。执行时把命令、版本和当前目录一起记下来，否则下次复现会分不清是代码变了还是环境变了。",
              "code": "pnpm add -Dw @changesets/cli\npnpm changeset\n# 选择 minor，描述：新增课程进度 API\npnpm changeset version\ngit add .\ngit commit -m \"chore: release v1.4.0\"\ngit tag v1.4.0",
              "output": "🦋  What kind of change is this? minor\n🦋  What is the summary? add course progress API\nAll files have been updated.\nv1.4.0",
              "tip": "版本跟发布单元走，不要给每个内部包都单独发版；破坏性变更必须写 BREAKING CHANGE。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "把这一章接进课程社区：发布不是“把代码传上去”，而是让每次变更都有边界、有证据、有退路。\n\n具体到 **语义化版本与变更日志**，它不是一段演示代码，而是要写进配置、代码、文档或测试的一项能力。先接最小成功路径，再补失败路径、观测点和回滚方式。"
            },
            {
              "h": "边界、反例与验收",
              "p": "反例先记住：版本跟发布单元走，不要给每个内部包都单独发版；破坏性变更必须写 BREAKING CHANGE。\n\n本章验收：为一个 feat 生成 minor 版本、CHANGELOG 和 git tag。做不到就回到实验重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "仓库能提交不等于能发布。这一章把依赖边界、提交门禁、版本与变更日志、可回滚制品和事故运行手册连成一条可执行的发布链。",
            "能把「语义化版本与变更日志」放回一次真实请求、一次发布或一次故障复盘，而不是只会背定义。",
            "失败时先检查：版本跟发布单元走，不要给每个内部包都单独发版；破坏性变更必须写 BREAKING CHANGE。",
            "交付证据：为一个 feat 生成 minor 版本、CHANGELOG 和 git tag。"
          ],
          "practice": "在课程社区仓库中完成一次「语义化版本与变更日志」的最小实验，并把命令、输出和失败提示写进 README 或测试。验收线：为一个 feat 生成 minor 版本、CHANGELOG 和 git tag。"
        },
        {
          "id": "foundation-11-4",
          "title": "11.4 构建制品与可回滚发布",
          "minutes": 60,
          "lead": "发布脚本最重要的不是“成功时做什么”，而是“失败时怎么退回去”。软链切换比重新构建快得多。 这一课只处理「生产发布与仓库治理」里的一个具体动作：**构建制品与可回滚发布**。先做一次最小实验，再把它接进课程社区仓库，最后用一个反例确认自己真的能解释结果。",
          "source": "Git 官方文档、Pro Git、Linux man-pages 与真实工程流程",
          "sections": [
            {
              "h": "生产环境为什么会卡在这里",
              "p": "发布脚本最重要的不是“成功时做什么”，而是“失败时怎么退回去”。软链切换比重新构建快得多。\n\n仓库能提交不等于能发布。这一章把依赖边界、提交门禁、版本与变更日志、可回滚制品和事故运行手册连成一条可执行的发布链。 本课聚焦 **构建制品与可回滚发布**，目标不是背概念，而是能说清它的输入、输出、失败条件和可复查证据。"
            },
            {
              "h": "最小实验：构建制品与可回滚发布",
              "p": "先只改一个变量，把输出跑成可预测的基线；不要同时动项目里的十个地方。执行时把命令、版本和当前目录一起记下来，否则下次复现会分不清是代码变了还是环境变了。",
              "code": "#!/usr/bin/env bash\nset -euo pipefail\nSHA=$(git rev-parse --short HEAD)\nmkdir -p releases/$SHA\ntar -czf releases/$SHA/app.tgz dist\nPREV=$(readlink current || true)\nln -sfn releases/$SHA current\nif ! curl -fsS http://127.0.0.1:8080/healthz; then\n  ln -sfn \"$PREV\" current\n  systemctl reload course-api\n  exit 1\nfi",
              "output": "current -> releases/7db676d\nhealthz: ok\n# 失败时自动恢复上一版",
              "tip": "先保存 current 指针再切换；回滚不是重新构建，而是把流量切回已验证的制品。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "把这一章接进课程社区：发布不是“把代码传上去”，而是让每次变更都有边界、有证据、有退路。\n\n具体到 **构建制品与可回滚发布**，它不是一段演示代码，而是要写进配置、代码、文档或测试的一项能力。先接最小成功路径，再补失败路径、观测点和回滚方式。"
            },
            {
              "h": "边界、反例与验收",
              "p": "反例先记住：先保存 current 指针再切换；回滚不是重新构建，而是把流量切回已验证的制品。\n\n本章验收：发布脚本在健康检查失败时自动回滚，并留下日志。做不到就回到实验重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "仓库能提交不等于能发布。这一章把依赖边界、提交门禁、版本与变更日志、可回滚制品和事故运行手册连成一条可执行的发布链。",
            "能把「构建制品与可回滚发布」放回一次真实请求、一次发布或一次故障复盘，而不是只会背定义。",
            "失败时先检查：先保存 current 指针再切换；回滚不是重新构建，而是把流量切回已验证的制品。",
            "交付证据：发布脚本在健康检查失败时自动回滚，并留下日志。"
          ],
          "practice": "在课程社区仓库中完成一次「构建制品与可回滚发布」的最小实验，并把命令、输出和失败提示写进 README 或测试。验收线：发布脚本在健康检查失败时自动回滚，并留下日志。"
        },
        {
          "id": "foundation-11-5",
          "title": "11.5 事故复盘与运行手册",
          "minutes": 60,
          "lead": "事故现场最缺的不是技术，而是下一步做什么。运行手册把“慌”变成一组可执行的检查。 这一课只处理「生产发布与仓库治理」里的一个具体动作：**事故复盘与运行手册**。先做一次最小实验，再把它接进课程社区仓库，最后用一个反例确认自己真的能解释结果。",
          "source": "Git 官方文档、Pro Git、Linux man-pages 与真实工程流程",
          "sections": [
            {
              "h": "生产环境为什么会卡在这里",
              "p": "事故现场最缺的不是技术，而是下一步做什么。运行手册把“慌”变成一组可执行的检查。\n\n仓库能提交不等于能发布。这一章把依赖边界、提交门禁、版本与变更日志、可回滚制品和事故运行手册连成一条可执行的发布链。 本课聚焦 **事故复盘与运行手册**，目标不是背概念，而是能说清它的输入、输出、失败条件和可复查证据。"
            },
            {
              "h": "最小实验：事故复盘与运行手册",
              "p": "先只改一个变量，把输出跑成可预测的基线；不要同时动项目里的十个地方。执行时把命令、版本和当前目录一起记下来，否则下次复现会分不清是代码变了还是环境变了。",
              "code": "# INC-20261127 API 504\n影响：课程列表 5 分钟超时\n时间线：09:12 告警 → 09:15 回滚 → 09:20 恢复\n根因：连接池耗尽（pool=10，等待队列 200）\n行动：pool=20→50；增加等待队列指标；补压测\n复盘：只写事实、影响、根因、行动和负责人",
              "output": "severity: P2\nstatus: resolved\nfollow-up: 3 actions / 2 owners / due 2026-12-04",
              "tip": "复盘只写事实和行动，不写追责；每个行动要有负责人和截止日期。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "把这一章接进课程社区：发布不是“把代码传上去”，而是让每次变更都有边界、有证据、有退路。\n\n具体到 **事故复盘与运行手册**，它不是一段演示代码，而是要写进配置、代码、文档或测试的一项能力。先接最小成功路径，再补失败路径、观测点和回滚方式。"
            },
            {
              "h": "边界、反例与验收",
              "p": "反例先记住：复盘只写事实和行动，不写追责；每个行动要有负责人和截止日期。\n\n本章验收：写一页 runbook：告警、检查、回滚、联系人和复盘模板。做不到就回到实验重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "仓库能提交不等于能发布。这一章把依赖边界、提交门禁、版本与变更日志、可回滚制品和事故运行手册连成一条可执行的发布链。",
            "能把「事故复盘与运行手册」放回一次真实请求、一次发布或一次故障复盘，而不是只会背定义。",
            "失败时先检查：复盘只写事实和行动，不写追责；每个行动要有负责人和截止日期。",
            "交付证据：写一页 runbook：告警、检查、回滚、联系人和复盘模板。"
          ],
          "practice": "在课程社区仓库中完成一次「事故复盘与运行手册」的最小实验，并把命令、输出和失败提示写进 README 或测试。验收线：写一页 runbook：告警、检查、回滚、联系人和复盘模板。"
        }
      ]
    }
  ],
  "partMeta": {
    "1": {
      "title": "工作台与版本",
      "note": "终端、路径、环境变量、提交、diff 与 .gitignore"
    },
    "2": {
      "title": "分支与协作",
      "note": "分支、合并、冲突、远程、PR 与保护分支"
    },
    "3": {
      "title": "系统与故障",
      "note": "Linux 文件、权限、进程、端口、日志与调试"
    },
    "4": {
      "title": "规范与评审",
      "note": "目录结构、命名、lint、重构、小 PR 与评论"
    },
    "5": {
      "title": "需求与交付",
      "note": "用户故事、验收标准、估算、文档与交付清单"
    },
    "6": {
      "title": "发布与治理",
      "note": "monorepo 边界、质量门、语义化版本、制品回滚与 runbook"
    }
  },
  "storageKey": "foundationCourse.progress.v1",
  "lastKey": "foundationCourse.lastLesson.v1",
  "lessonUnit": "课",
  "languageLabel": "bash",
  "kicker": "FOUNDATION · FULL COURSE · SIX PARTS",
  "overviewTitle": "工程基础与 Git",
  "overviewSub": "会写代码不等于会协作。这条课从<strong>终端与 Git</strong>开始，走到 Linux 权限、日志调试、目录规范、Code Review、需求拆解和交付文档，最后用三人协作的课程社区仓库把工程习惯串起来。",
  "materialLabel": "Git / Linux / 工程流程",
  "outcomes": [
    {
      "title": "先把环境变成证据",
      "desc": "每条命令都落到可复现的目录、版本和输出，不靠“在我电脑上能跑”。"
    },
    {
      "title": "Git 不是备份，是叙事",
      "desc": "提交、分支、PR 和回滚都要能解释为什么这样改，而不是把 diff 堆成一团。"
    },
    {
      "title": "让别人敢接手",
      "desc": "README、任务切片、评审意见和运行手册，才是团队协作真正的接口。"
    }
  ],
  "apiHref": "./fullstack.html?v=20261127z93n#module-foundation",
  "apiLabel": "查看全栈科目位置",
  "routeNote": "01–02 终端与 Git 基础 → 03–04 分支、远程与 PR → 05–06 Linux、日志与调试 → 07–08 目录规范与 Code Review → 09–10 需求拆解、技术文档与交付 → 11 生产发布与仓库治理与生产交付。",
  "overviewDocTitle": "工程基础与 Git · 六篇 11 章 55 课",
  "lessonDocSuffix": "工程基础与 Git",
  "defaultSource": "Git 官方文档、Pro Git、Linux man-pages 与真实工程流程",
  "sourceNote": "命令默认 macOS / Linux；Windows 请使用 WSL 或 Git Bash，路径与权限差异会在正文标注。",
  "emptyMessage": "工程基础与 Git课程数据未载入。请检查 assets/js/fullstack-courses/foundation.js。"
};
