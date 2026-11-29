# -*- coding: utf-8 -*-
"""工程基础 1–10 章的机制展开与排错清单。"""

EXTRA = {
"1-1": dict(
    deep="`cd` 是 shell 内建命令，改变的是当前 shell 进程的 cwd；子进程会继承这个 cwd，但不会反向影响父进程。`pwd -P` 解析符号链接后的物理路径，`pwd -L` 保留逻辑路径；脚本若通过软链启动，`$0` 可能仍是软链路径，需要 `readlink -f`（Linux）或 `realpath`（macOS）取真实目录。",
    debug=["症状：`ls` 能看见文件，脚本却报找不到 → 用 `pwd -P` 和 `dirname \"$0\"` 对比真实起点。", "症状：路径含空格被拆成两个参数 → 用 `printf '<%s>\\n' \"$path\"` 确认引号是否丢失。", "症状：软链启动后相对路径错位 → 用 `realpath \"$0\"` 取真实脚本路径。"],
),
"1-2": dict(
    deep="bash 会缓存已找到的命令路径（hash table），同一 shell 里换 PATH 顺序后可能仍命中旧路径；`hash -r` 清空缓存。`command -v` 还会命中函数、别名和内建命令，所以它返回的不一定是磁盘上的可执行文件；要判断文件位置，再用 `type -a` 或 `command -V` 看类型。",
    debug=["症状：改了 PATH 但命令还是旧版本 → `hash -r` 后重试 `command -v node`。", "症状：`command -v` 有输出但 `which` 没有 → 检查别名/函数：`type -a node`。", "症状：CI 与本地版本不同 → 在日志打印 `$PATH` 与 `command -v` 的绝对路径。"],
),
"1-3": dict(
    deep="管道两端是并发进程，内核用有限缓冲区连接；上游写得太快、下游读得慢时，写端会阻塞。下游提前退出时，上游可能收到 `SIGPIPE`，但 shell 默认不把这个信号暴露成普通错误。`2>&1` 的顺序也重要：`cmd 2>&1 >file` 会先把 stderr 指向终端，再把 stdout 指向文件，两者去向不同。",
    debug=["症状：管道中间命令失败但 `$?` 是 0 → 开启 `set -o pipefail` 后重跑。", "症状：错误信息没进日志文件 → 检查重定向顺序，先 `>file 2>&1`。", "症状：`head` 后上游报 broken pipe → 用 `grep -m1` 或让上游处理 `SIGPIPE`。"],
),
"1-4": dict(
    deep="`set -e` 不会在 `if` 条件、`&&`/`||` 左侧、`!` 取反或管道非最后一段中生效；这些位置本来就是“允许失败”的上下文。需要精确控制时，用 `if ! cmd; then ...; fi` 或 `cmd || { echo ...; exit 1; }`，并在 `trap` 里做清理。",
    debug=["症状：脚本中间失败却继续执行 → 用 `bash -x` 看每个命令的退出码与分支。", "症状：`set -e` 在函数里失效 → 检查调用是否位于 `if`/`&&` 上下文。", "症状：清理没执行 → 用 `trap 'cleanup' EXIT`，不要依赖最后一行。"],
),
"1-5": dict(
    deep="shebang 只在直接执行脚本时生效；`bash script.sh` 会忽略它。`env -i` 可以模拟干净环境，验证脚本是否偷偷依赖了当前 shell 的变量。README 与脚本要一起维护：命令、版本、端口、默认值任何一项变了，都要在同一提交里更新。",
    debug=["症状：本地能跑、CI 报缺命令 → 用 `env -i PATH=/usr/bin:/bin bash setup.sh` 复现。", "症状：脚本语法错误但没提示 → `bash -n setup.sh` 先做语法检查。", "症状：README 命令过时 → 在 CI 跑一段 `markdown` 命令块或 shellcheck。"],
),
"2-1": dict(
    deep="index 不是“文件列表”，而是一棵记录 blob、tree 和路径的树；`git add` 把工作区内容写入对象库并更新索引。`git diff --cached` 比较的是 index 与 HEAD，不是“暂存区文件内容”与工作区。理解 tree 结构，才能解释为什么 `git add` 后修改文件，`git diff` 会再次出现同一路径。",
    debug=["症状：`git diff` 看不到刚改的文件 → 文件可能未跟踪，先 `git status`。", "症状：提交内容与预期不符 → 对比 `git diff` 与 `git diff --cached`。", "症状：想撤销暂存但保留工作区 → `git restore --staged <path>`。"],
),
"2-2": dict(
    deep="commit 对象包含 tree、parent、author、committer 和 message；tree 指向本次快照的目录结构。`git cat-file -p HEAD` 可以看到这些字段。第一条 commit 没有 parent，因此是根提交；分支名只是指向它的 ref，删除分支不会删除 commit 对象，除非垃圾回收。",
    debug=["症状：commit 作者是别人 → `git config user.email` 检查仓库级配置。", "症状：空提交被拒绝 → 确认 index 有变化，或显式 `--allow-empty`。", "症状：想看清提交内容 → `git cat-file -p HEAD` + `git ls-tree HEAD`。"],
),
"2-3": dict(
    deep="`git diff` 默认做行级比较并启用重命名检测；二进制文件只显示“Binary files differ”。`git log --follow` 能跨重命名追踪单文件，但只在单一路径历史上有效。`--stat` 是摘要，`--numstat` 适合脚本统计增删行。",
    debug=["症状：重命名后历史断了 → 用 `git log --follow -- <new-path>`。", "症状：diff 太大看不清 → `git diff --word-diff` 或 `--color-moved`。", "症状：想只看 staged → `git diff --cached --stat`。"],
),
"2-4": dict(
    deep="提交信息也是协作接口：`git log --format`、changelog 工具和 release note 都会解析它。Conventional Commits 的 `type(scope): subject` 只是约定，不是 Git 强制；团队要在 CONTRIBUTING 里写清 type 列表和 breaking change 的写法，否则工具生成的结果不可信。",
    debug=["症状：changelog 把 feat 漏了 → 检查标题是否符合 `type:` 前缀。", "症状：合并提交信息污染历史 → squash 或统一 merge commit 模板。", "症状：想补 trailer → `git commit --amend` 后用 `git interpret-trailers` 检查。"],
),
"2-5": dict(
    deep="ignore 规则的优先级按最后匹配决定，`!` 可以重新包含被前面忽略的路径，但父目录被忽略时子文件通常无法单独恢复。`.gitignore` 只影响未跟踪文件；对已跟踪文件无效。检查规则命中哪一条，用 `git check-ignore -v`，不要凭直觉猜。",
    debug=["症状：`.env` 仍被提交 → `git ls-files .env` 确认已跟踪，再 `git rm --cached`。", "症状：`!` 规则不生效 → 检查父目录是否先被忽略。", "症状：规则跨平台不一致 → 用 `git check-ignore -v` 在 macOS/Linux 各跑一次。"],
),
"3-1": dict(
    deep="分支引用存放在 `.git/refs/heads/`，也可能被 packed 到 `packed-refs`；HEAD 是指向 ref 的符号引用。分离头指针时 HEAD 直接存 commit SHA，`git switch -c` 会把当前提交变成新分支的起点。删除分支只删 ref，commit 仍可被 reflog 找到一段时间。",
    debug=["症状：`git branch` 看不到当前分支 → `git symbolic-ref -q HEAD` 检查是否 detached。", "症状：提交后切走丢失 → `git reflog` 找回，再建分支。", "症状：分支指向不对 → `git show-ref --heads` 对比 SHA。"],
),
"3-2": dict(
    deep="分支名会变成 ref 路径的一部分，因此不能包含空格、`..`、`~`、`^`、`:` 等字符；`git check-ref-format --branch` 可以预检。命名约定是团队协议，不是 Git 功能；用 `feature/`、`fix/`、`release/` 前缀能让 CI 和权限规则按模式匹配。",
    debug=["症状：`git switch -c` 报 invalid reference → 用 `git check-ref-format --branch <name>` 验证。", "症状：分支基于错误提交 → `git merge-base <branch> main` 对比。", "症状：本地分支名与远程不一致 → `git push -u origin <local>:<remote>`。"],
),
"3-3": dict(
    deep="合并的三方是当前分支、目标分支和它们的 merge base；`--no-ff` 仍以 merge base 做三方合并，只是强制生成合并提交。快进不创建新树，只移动指针；因此 `git log --first-parent` 会把快进的历史压平。合并策略影响回滚粒度：一个 merge commit 可以整体 revert。",
    debug=["症状：`--ff-only` 失败 → `git merge-base --is-ancestor origin/main main` 判断是否可快进。", "症状：合并后历史图混乱 → 统一 `merge.ff` / `pull.rebase` 配置。", "症状：想取消合并提交 → `git revert -m 1 <merge-sha>`。"],
),
"3-4": dict(
    deep="冲突标记只是文本，真正的解决发生在索引里：`git add` 把工作区版本写入 stage 0，清除 stage 1/2/3。`merge.conflictStyle=zdiff3` 会显示共同祖先，帮助判断两边意图。`git rerere` 可以记录并复用冲突解决，但只适合重复冲突，不适合替代理解。",
    debug=["症状：冲突文件太多 → `git diff --name-only --diff-filter=U` 列出未解决。", "症状：误用 ours/theirs 丢代码 → 用 `git checkout --conflict=zdiff3` 重新生成标记。", "症状：解决后仍有标记 → `grep -R '<<<<<<<'` 全仓检查。"],
),
"3-5": dict(
    deep="`revert` 生成反向补丁，历史保留完整，适合已共享分支；`reset` 移动当前分支指针，可能丢提交，只适合本地未推送。`reflog` 是最后的安全网，但不会永久保留。回滚合并提交要指定 `-m 1` 保留主线父提交。",
    debug=["症状：revert 后仍有冲突 → 先 `git revert --abort`，再逐个文件解决。", "症状：误 reset 丢提交 → `git reflog` 找 SHA，建临时分支恢复。", "症状：回滚合并后代码少了一半 → 检查 `-m 1` 是否选对父提交。"],
),
"4-1": dict(
    deep="remote 配置包含 fetch 和 push 两个 URL 以及 refspec；`origin` 只是名字，`git remote rename` 会改本地配置，不会改服务器。`git ls-remote` 不下载对象，只列远程 ref，适合检查分支/tag 是否存在。认证失败要先区分 DNS、TCP、SSH key 和 token 权限。",
    debug=["症状：push 403 → `git remote get-url --push origin` 确认账号/URL。", "症状：远程分支看不到 → `git ls-remote --heads origin`。", "症状：fetch 很慢 → `git fetch --prune --dry-run` 看要更新哪些 ref。"],
),
"4-2": dict(
    deep="fetch 更新 `refs/remotes/origin/*`，这些是远程跟踪引用，不是本地分支。`pull` 的合并方式由 `pull.rebase`、`pull.ff` 和分支配置决定；`pull --ff-only` 在分叉时直接失败，是最安全的默认。`push` 被拒通常表示远程有新提交，先 fetch 再决定 merge/rebase。",
    debug=["症状：pull 产生意外 merge commit → 设置 `pull.ff=only` 或 `pull.rebase=true`。", "症状：push 被 non-fast-forward 拒绝 → `git fetch` 后 `git log HEAD..origin/main`。", "症状：远程删除的分支仍在本地 → `git fetch --prune`。"],
),
"4-3": dict(
    deep="upstream 配置存在 `.git/config` 的 `branch.<name>.merge` 与 `remote` 字段；`@{u}` 是它的简写。没有 upstream 时 `git status` 不显示 ahead/behind。`push.default` 决定不带参数的 push 推到哪里，`simple` 是常见默认。",
    debug=["症状：`git status` 不显示领先/落后 → `git branch -vv` 检查 upstream。", "症状：`git push` 推到错误分支 → `git config push.default` 与 `@{u}` 对比。", "症状：远程分支改名 → `git branch --set-upstream-to=origin/<new>`。"],
),
"4-4": dict(
    deep="PR 是审查单元，不是 commit 的展示页；描述要写意图、约束、测试和风险。Draft PR 适合 early feedback，但不要让 draft 长期挂着。PR 大小与 review 质量强相关：超过几百行时，审查者会转向“看起来没问题”，缺陷更容易漏过。",
    debug=["症状：reviewer 只评论格式 → PR 描述缺少意图和风险，补 What/Why/Test。", "症状：CI 通过但线上失败 → 检查 PR 是否漏了迁移/配置/环境变量。", "症状：PR 太久没合 → 拆小或 rebase，减少冲突面。"],
),
"4-5": dict(
    deep="保护分支规则通常包含 required checks、review 数、linear history、禁止 force push 和删除。GitHub 的 rulesets 与 branch protection 有重叠，企业仓库可能两层都开。squash 合并会把分支多个 commit 压成一个，原 commit SHA 不再在主线上，但仍在 reflog/PR 里可查。",
    debug=["症状：无法 push main → 保护规则或权限限制，走 PR。", "症状：required check 一直 pending → 检查 workflow 触发条件与 job 名。", "症状：squash 后找不到原提交 → 在 PR 页面看 commit 列表或 reflog。"],
),
"5-1": dict(
    deep="目录的 `r` 只允许列名字，`x` 才允许穿过；删除文件需要父目录的 `w+x`，不是文件自身的 `w`。硬链接共享 inode，软链只是路径；`find -L` 跟随软链，`-P` 不跟随。`du` 统计磁盘块，`stat` 的 size 是逻辑字节数，两者可能不同。",
    debug=["症状：`find` 结果重复 → 检查软链与 `-L`，或用 `-xdev` 限制文件系统。", "症状：文件删不掉 → 检查父目录权限与 immutable 属性 `lsattr`。", "症状：磁盘满但 `du` 不大 → 检查被删除但仍被进程占用的文件 `lsof +L1`。"],
),
"5-2": dict(
    deep="权限位之外还有 ACL、SELinux/AppArmor 和 umask；`chmod` 只改传统位，ACL 可能仍然允许访问。`umask` 决定新建文件的默认权限，常见 022 得到 644。服务账号应使用独立用户、最小权限，不要把 `root` 或 `777` 当默认。",
    debug=["症状：chmod 后仍无权 → `getfacl` 检查 ACL，`ls -Z` 检查 SELinux。", "症状：新建文件权限不对 → `umask` 与父目录 setgid 位。", "症状：服务能读但写失败 → `namei -l` 看整条路径每一级权限。"],
),
"5-3": dict(
    deep="`ps` 的 CPU/内存是瞬时快照，`top` 首次刷新也可能失真；要看趋势用 `pidstat` 或监控。容器里的 PID 1 与宿主 PID 不同，`kill` 进入容器命名空间才有效。systemd 服务由 cgroup 管理，手工 kill 可能被自动重启。",
    debug=["症状：kill 后进程又起来 → `systemctl status` 看 Restart 策略。", "症状：容器里看不到宿主进程 → 进入容器命名空间或用 `docker top`。", "症状：CPU 高但找不到进程 → `top -H` 看线程，再 `jstack` 对线程。"],
),
"5-4": dict(
    deep="`LISTEN` 是服务端 socket，`ESTAB` 是已建立连接；`TIME_WAIT` 是主动关闭方的正常状态，不等于泄漏。`ss` 的 `-l` 只看监听，`-t` 看 TCP，`-n` 不做服务名解析。容器端口映射后，宿主 `ss` 看到的是 docker-proxy 或宿主进程，不一定是容器内 PID。",
    debug=["症状：端口没监听 → 检查进程是否绑定 `127.0.0.1` 或 `::1`。", "症状：连接被拒 → `curl -v` 区分 connect refused 与 timeout。", "症状：TIME_WAIT 很多 → 看短连接频率与 `tcp_tw_reuse`，不要盲目调参。"],
),
"5-5": dict(
    deep="journald 会按服务和优先级索引，但默认有速率限制，突发日志可能被丢弃；`RateLimitBurst` 可在 journald.conf 调整。容器 stdout 由容器运行时收集，`journalctl` 看不到。应用日志要自己轮转，否则磁盘会被写满。",
    debug=["症状：journalctl 缺日志 → `journalctl --since` 扩大时间窗并检查 rate limit。", "症状：容器日志为空 → `docker logs` 看 stdout/stderr 是否分离。", "症状：日志时间对不上 → 统一 UTC 或带时区，检查主机时区。"],
),
"6-1": dict(
    deep="可复现的核心是控制变量：固定版本、输入、环境、并发和时间。随机数、当前时间、本地缓存都会让结果漂移。把复现命令写进 issue 模板，并在修复后用它做回归；否则“修好了”无法证明。",
    debug=["症状：本地复现不了 → 用 `env -i`、固定 seed、冻结时钟。", "症状：偶发失败 → 记录请求 ID、时间、输入和并发数，跑 10 次统计。", "症状：curl 返回 500 但退出码 0 → 加 `--fail-with-body` 或检查状态码。"],
),
"6-2": dict(
    deep="异常链的根因通常在最后一个 `Caused by`；但异步代码的调用栈是分段的，Promise/反应式框架会丢失同步栈。Java 的 `jstack` 只抓瞬时线程栈，线程池空闲时可能看不到问题。浏览器 async stack 需要在 DevTools 开启异步调用栈。",
    debug=["症状：日志只有外层异常 → 打印 `Throwable.printStackTrace` 或结构化 cause。", "症状：线程卡死但无异常 → 连续抓 3 次 `jstack`，对比同一线程栈。", "症状：前端错误栈只有框架 → 开 async stack，或在 catch 里补上下文。"],
),
"6-3": dict(
    deep="日志级别是运行时策略，不是代码装饰；生产开启 DEBUG 会放大 I/O 和 PII 风险。异步 appender 有队列，进程崩溃可能丢尾部日志；关键审计日志应同步落盘或走独立通道。采样要按 requestId 稳定哈希，保证同请求日志完整。",
    debug=["症状：日志量突然暴涨 → 按 logger/级别统计，找循环或异常重试。", "症状：关键日志丢失 → 检查 async 队列、磁盘和 rate limit。", "症状：日志含敏感信息 → 在 appender 层做脱敏，不要靠每个调用点自觉。"],
),
"6-4": dict(
    deep="MDC/NDC 依赖线程上下文，线程池复用时必须清理，否则请求 ID 会串到下一个请求。异步/反应式切换线程时，要显式传递上下文。结构化日志字段一旦被日志平台索引，改名会破坏查询和告警。",
    debug=["症状：requestId 串请求 → 在 finally 清理 MDC，或使用上下文传播库。", "症状：日志平台查不到字段 → 检查 JSON 字段名与类型。", "症状：跨服务追踪断链 → 在 HTTP 头透传 traceparent/requestId。"],
),
"6-5": dict(
    deep="二分假设历史是单调的：某个提交之后一直坏。如果问题间歇出现或依赖环境，二分可能给出错误结论。`git bisect run` 的脚本必须稳定返回 0/非 0，且每次构建干净。最小复现要删到只剩触发条件，不要保留“可能有用”的代码。",
    debug=["症状：bisect 结果不可信 → 先手动验证 good/bad 端点。", "症状：复现脚本偶尔失败 → 固定 seed/时钟/网络，跑多次再标记。", "症状：第一个坏提交看起来无关 → 检查构建缓存、依赖锁文件和生成代码。"],
),
"7-1": dict(
    deep="按职责分层是逻辑边界，不是目录表演；domain 层不依赖框架，才能独立测试和替换基础设施。包结构可以按 feature 组织，再在 feature 内分层；跨 feature 的共享能力下沉到 shared，但不要制造“万能 utils”。",
    debug=["症状：domain 里出现框架 import → 用 `jdeps`/`madge` 或 grep 检查依赖方向。", "症状：目录越分越多但找不到代码 → 按 feature 重组，减少跨层跳转。", "症状：循环依赖 → `madge --circular` 或 `jdeps --cycle` 找环。"],
),
"7-2": dict(
    deep="命名是领域模型的压缩；同一个概念在不同层要用同一个词，避免 `Course`/`Class`/`Lesson` 混用。缩写只在团队词典里定义后使用。重命名是重构的一部分，要配合测试和提交分离，不要和逻辑改动混在一起。",
    debug=["症状：同一概念三个名字 → 建领域词汇表，统一 DTO、实体和 UI 文案。", "症状：重命名漏调用点 → 用 IDE rename + 全仓编译/测试。", "症状：命名过长 → 提取领域对象或函数，而不是硬缩写。"],
),
"7-3": dict(
    deep="钩子运行在本地，可被 `--no-verify` 绕过；CI 才是最终门禁。lint 规则要能解释“为什么”，否则团队会用 disable 注释绕过。格式化应自动修复，审查不应讨论空格。",
    debug=["症状：钩子太慢 → 只跑改动文件，全量放 CI。", "症状：规则频繁误报 → 收敛规则集，给例外写理由。", "症状：CI 与本地结果不同 → 固定 Node/Java 版本和依赖锁文件。"],
),
"7-4": dict(
    deep="重构的安全网是测试，不是“我小心”。先写 characterization test 固定当前行为（哪怕行为不完美），再小步改结构。每次只做一种变换：移动、改名、抽接口、内联；每步可编译、可回滚。",
    debug=["症状：重构后行为变了 → 对比重构前后的测试与 golden master。", "症状：review 看不出改动 → 用 `git diff --color-moved` 区分移动与修改。", "症状：重构提交太大 → 按变换拆成多个提交，每个都跑测试。"],
),
"7-5": dict(
    deep="依赖环通常来自双向调用：A 需要 B 的数据，B 又需要 A 的回调。切断方法包括提取接口、事件/消息、共享 domain 或合并模块。运行时依赖注入不能消除静态环，只是把它藏起来。",
    debug=["症状：编译报循环 → `jdeps --cycle` / `madge --circular` 找具体路径。", "症状：循环只在测试出现 → 检查测试工具是否反向依赖生产代码。", "症状：拆环后性能下降 → 用接口/缓存/批处理补偿，不要恢复双向依赖。"],
),
"8-1": dict(
        deep="审查顺序影响发现缺陷的概率：先看描述与范围，再看高风险文件（鉴权、迁移、并发、金额），最后看测试是否覆盖失败路径。格式问题交给工具，不要占用人的注意力。",
        debug=["症状：review 漏掉边界 → 用 checklist：空、零、最大、重复、权限、超时。", "症状：diff 太大 → 要求拆分或先看 `--stat` 选重点。", "症状：测试全绿但没测失败 → 看测试是否只覆盖 happy path。"],
),
"8-2": dict(
    deep="评论的优先级要显式：must 阻塞合并，should 建议改，nit 可不改，question 需要作者解释。每条 must 要给出触发条件和影响，最好附一个失败用例。praise 也要具体，否则只是社交噪音。",
    debug=["症状：作者不理解 must → 补失败场景和复现步骤。", "症状：评论区变成争论 → 转 15 分钟同步，记录结论。", "症状：nit 太多 → 交给 formatter/linter，减少人工评论。"],
),
"8-3": dict(
    deep="小 PR 的本质是降低审查者的认知负荷，不是行数少。一个 PR 应只有一个可描述的意图，并能独立回滚。堆叠 PR 可以并行，但每层都要有清晰的 base 和测试；合并顺序要写清。",
    debug=["症状：PR 依赖另一个未合并 PR → 标明 base，或用 feature flag 解耦。", "症状：拆分后每个 PR 都不能构建 → 按垂直切片拆，保证每步可运行。", "症状：合并顺序错乱 → 用 `git range-diff` 对比补丁。"],
),
"8-4": dict(
    deep="设计说明的价值在于暴露约束和替代方案；ADR 是决策日志，不是长篇设计文档。一个 ADR 只记录一个决策，状态要能追踪（提议/接受/废弃/被取代）。代码可以改，ADR 不应悄悄改；用新 ADR 记录变更。",
    debug=["症状：评审只讨论实现 → 先让作者补目标、约束、备选方案。", "症状：ADR 过时 → 新 ADR 标注 `Supersedes`，并在索引里更新状态。", "症状：决策反复 → 检查是否缺少可验证的假设和复查条件。"],
),
"8-5": dict(
    deep="分歧往往不是技术对错，而是目标权重不同（速度/成本/风险）。先把假设写成可验证命题，再用数据或小实验裁决。无法裁决时，明确谁有权做决定、复查时间是什么，避免无限拉锯。",
    debug=["症状：评论来回十轮 → 约同步，列出双方假设与验证方式。", "症状：决策后没人执行 → 写清 owner、截止时间和验收证据。", "症状：同样争论再次出现 → 查是否有 ADR/文档记录。"],
),
"9-1": dict(
    deep="用户故事不是需求文档的缩写，而是对话的锚点； INVEST 原则（独立、可协商、有价值、可估算、小、可测试）用来检查故事是否可执行。角色要具体到有权限/动机的人，否则容易写出“用户想要一个万能后台”。",
    debug=["症状：故事无法估算 → 拆小或补验收标准。", "症状：故事没有价值 → 问“谁在什么场景下得到什么”。", "症状：范围蔓延 → 明确 out of scope 并记录。"],
),
"9-2": dict(
    deep="Given/When/Then 的关键是“可观察结果”，不是内部实现。一个场景只验证一个行为；多个 Then 往往意味着多个场景。边界和错误路径要和 happy path 同等对待，否则测试覆盖会假高。",
    debug=["症状：验收标准无法测试 → 把“友好提示”改成具体文案/状态码。", "症状：场景太多 → 用等价类和边界值合并。", "症状：实现改了但行为没变 → 验收应绑定行为，不绑定函数名。"],
),
"9-3": dict(
    deep="垂直切片让每个任务都穿过 UI、API、数据和测试，能独立演示；水平分层（先做所有 API 再做所有 UI）会导致长时间没有可验收结果。切片顺序按风险和价值排，先做能验证核心假设的最小路径。",
    debug=["症状：任务做了两周还不能演示 → 改成垂直切片。", "症状：切片之间互相阻塞 → 明确接口契约或 mock。", "症状：每片都太大 → 按“一天内可验收”继续拆。"],
),
"9-4": dict(
    deep="估算的不确定性随信息增加而收敛；早期给区间，后期给承诺。三点估算适合有历史数据的任务，不适用于完全未知的探索。把“学习/ spike”单独列任务，不要藏在编码估算里。",
    debug=["症状：估算总是偏低 → 对比历史实际值，加入测试/评审/联调。", "症状：区间过宽 → 先做 spike 降低不确定性。", "症状：团队对同一任务差 3 倍 → 对齐任务粒度和完成定义。"],
),
"9-5": dict(
    deep="关键路径上的依赖决定交付日期；非关键路径的延迟可以用浮动时间吸收。风险缓冲应集中在关键路径，而不是平均撒在每个任务。外部依赖要有失败替代和明确的截止时间。",
    debug=["症状：依赖方延期 → 启用 mock/降级，或调整范围。", "症状：缓冲被提前消耗 → 每周重算关键路径与剩余缓冲。", "症状：所有任务都“关键” → 用依赖图找真正的最长路径。"],
),
"10-1": dict(
    deep="README 是项目的入口文档，不是完整手册；它应把读者带到“能跑”，再链接到 ADR、API、runbook。命令要可复制，环境变量要表格化，已知限制要诚实。文档漂移比没有文档更危险，CI 可以做链接/命令检查。",
    debug=["症状：新人跑不起来 → 按 README 从干净容器走一遍。", "症状：命令过时 → 在 CI 跑 markdown 命令块或 shellcheck。", "症状：环境变量漏写 → 用 `.env.example` 与代码读取列表对比。"],
),
"10-2": dict(
    deep="ADR 的编号和状态是索引的一部分；被取代的 ADR 不要删除，保留历史并链接新决策。ADR 不是架构图，不需要面面俱到；它要回答“当时为什么这样选，以及代价是什么”。",
    debug=["症状：找不到某个决策 → 建 ADR 索引 README。", "症状：旧 ADR 被悄悄修改 → 用新 ADR supersede，保留原文。", "症状：ADR 没人读 → 在 PR 模板里要求关联 ADR。"],
),
"10-3": dict(
    deep="OpenAPI 3.1 与 JSON Schema 对齐，`nullable` 应改用 `type: [string, null]`；`components` 复用 schema，避免复制。契约测试要验证实现与文档一致，不只是文档能渲染。错误响应也要有 schema 和示例。",
    debug=["症状：文档与实现不符 → 跑 Schemathesis/Dredd 或契约测试。", "症状：客户端生成类型不对 → 检查 `nullable`/`oneOf` 与 3.1 版本。", "症状：错误码缺失 → 把 4xx/5xx 全部列入 responses。"],
),
"10-4": dict(
    deep="Runbook 是可执行文档：每步有命令、预期结果、失败分支和升级路径。回滚要区分应用、配置、数据库和流量；数据库迁移的回滚往往不可逆，必须提前设计兼容期。定期演练比写得更长更重要。",
    debug=["症状：事故时找不到命令 → 把命令放代码块并验证可复制。", "症状：回滚后仍故障 → 检查配置/缓存/迁移是否也回滚。", "症状：告警没人处理 → 明确 oncall、升级链和静默规则。"],
),
"10-5": dict(
    deep="交付清单是“可交接”的最小证据集，不是形式主义。每项要有链接、命令输出或负责人，不能只打勾。由非作者验收能发现默认假设；上线后 24 小时复查错误率、延迟和告警。",
    debug=["症状：上线后才发现漏配置 → 在 staging 用同一清单预演。", "症状：回滚没验证 → 发布前在 staging 真跑一次回滚。", "症状：清单项太多没人填 → 收敛到 10 项关键证据。"],
),
}
