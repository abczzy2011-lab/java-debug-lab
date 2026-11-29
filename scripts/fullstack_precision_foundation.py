# -*- coding: utf-8 -*-
"""工程基础 1–10 章 50 课的逐课精确内容：概念口径、最小验证、边界与验收。"""

DETAILS = {
# 第 1 章 终端、Shell 与工程目录
"1-1": dict(
    note="工作目录是每个进程自己的状态，`cd` 只改变当前 shell 进程，不会改变另一个终端。绝对路径从 `/` 开始，`~` 由 shell 展开为当前用户家目录；相对路径依赖当前工作目录，`..` 也按当前目录解析。脚本里不能假设“用户从哪里启动”，先 `cd \"$(dirname \"$0\")\"` 或用绝对路径固定基准。",
    code="""pwd
mkdir -p ~/work/course-community/src
cd ~/work/course-community
pwd
ls src
cd src/../src
pwd""",
    output="""/Users/you
/Users/you/work/course-community
/Users/you/work/course-community/src""",
    tip="路径含空格时整体加引号；`~` 只在 shell 中展开，写进配置文件时优先用绝对路径或 `${HOME}`。",
    check="在任意目录启动脚本，脚本仍能把文件写入自己的目录，而不是启动者的当前目录。",
),
"1-2": dict(
    note="`PATH` 是用冒号分隔的目录列表；执行 `node` 时，shell 从左到右查找第一个可执行文件，找到即停止。`command -v` 是 POSIX 兼容的查询方式，`which -a` 能列出多个候选，但 `which` 本身不是所有系统都保证存在。别名、函数和 shell 内建命令可能绕过 PATH，排障时先确认到底命中了哪个文件。",
    code="""printf '%s\\n' "$PATH" | tr ':' '\\n'
command -v node
command -v python3
which -a python3 2>/dev/null || true
type -a node""",
    output="""/usr/local/bin
/usr/bin
/bin
/usr/local/bin/node
/usr/bin/python3""",
    tip="不要用 `export PATH=...` 覆盖原值；写成 `export PATH=\"$HOME/.local/bin:$PATH\"`，并放进 shell 的启动文件。",
    check="能解释为什么 `node -v` 与 `command -v node` 指向同一文件，以及改 PATH 顺序后哪个版本会先被选中。",
),
"1-3": dict(
    note="管道只连接前一个命令的标准输出到后一个命令的标准输入，标准错误默认仍落在终端。`>` 覆盖文件，`>>` 追加，`2>` 重定向 stderr；`2>&1` 把 stderr 并入 stdout，顺序会影响结果。管道的退出码默认取最后一个命令，开启 `set -o pipefail` 后才会把中间失败暴露出来。",
    code="""printf 'a\\nb\\n' | wc -l
ls /definitely-missing 2>err.log
echo "exit=$?"
printf 'one\\ntwo\\n' | grep -c 'two' | cat""",
    output="""2
exit=2
1""",
    tip="调试管道时先去掉 `|` 逐段运行；不要把 `2>&1` 写成 `2>1`，后者会创建名为 `1` 的文件。",
    check="能把 stdout 与 stderr 分别写入两个文件，并解释管道失败时 `$?` 的来源。",
),
"1-4": dict(
    note="退出码 0 表示成功，非 0 表示失败；`&&` 只有左侧成功才执行右侧，`||` 只有左侧失败才执行右侧。它们不是三元表达式，`A && B || C` 在 B 失败时也会执行 C。`set -e` 对管道、子 shell、条件上下文有例外，脚本需要显式 `if` 或 `|| exit` 才能可靠传播失败。",
    code="""false; echo "false=$?"
true; echo "true=$?"
false && echo "不会执行"
false || echo "fallback"
set -o pipefail
false | true; echo "pipeline=$?"
""",
    output="""false=1
true=0
fallback
pipeline=1""",
    tip="写 CI 脚本时用 `set -euo pipefail`，但不要把它当成万能：需要判断失败的分支仍要显式写 `if`。",
    check="能写出“依赖命令失败就退出、清理命令始终执行”的脚本，并验证退出码。",
),
"1-5": dict(
    note="README 的环境部分要写清操作系统、运行时版本、依赖服务、端口、环境变量和启动命令，而不是只写一句“先安装依赖”。可复现的脚本应把版本检查与失败退出写进去，让下一个人在同一台机器上得到同样的结果。`#!/usr/bin/env bash` 依赖 PATH 找 bash；`set -euo pipefail` 让未定义变量、失败命令和管道错误尽早暴露。",
    code="""#!/usr/bin/env bash
set -euo pipefail
command -v node >/dev/null || { echo "missing node" >&2; exit 1; }
command -v java >/dev/null || { echo "missing java" >&2; exit 1; }
printf 'node=%s java=%s\\n' "$(node -v)" "$(java -version 2>&1 | head -n1)"
""",
    output="""node=v22.23.2 java=openjdk version \"21.0.2\" 2024-01-16""",
    tip="README 里的命令要能直接复制运行；不要写“按你的环境修改”，把变量和默认值列成表格。",
    check="另一个人只读 README 就能启动项目；缺依赖时脚本返回非 0 并指出缺什么。",
),
# 第 2 章 Git 基础
"2-1": dict(
    note="工作区是你看得见的文件，暂存区（index）是下一次提交的快照，版本库是 `.git` 里的对象数据库。`git diff` 比较工作区与暂存区，`git diff --cached` 比较暂存区与 HEAD；`git status` 只是在帮你区分这三层。理解这三层，才不会把“没 add”和“没 commit”混为一谈。",
    code="""git status --short
printf 'draft\\n' >> notes.txt
git diff -- notes.txt
git add notes.txt
git diff --cached -- notes.txt
git status --short""",
    output=""" M notes.txt
+ draft
 M  notes.txt""",
    tip="提交前先看 `git diff --cached`；`git add -p` 可以只暂存同一文件里的部分改动。",
    check="能指出某个改动当前位于工作区、暂存区还是已经进入 HEAD，并用两条 diff 命令证明。",
),
"2-2": dict(
    note="`git init` 创建仓库和默认分支；第一条 commit 把暂存区的内容写成不可变对象，并让 HEAD 指向它。提交前必须配置 `user.name` 和 `user.email`，否则 Git 会拒绝或写入错误身份。`git init -b main` 可以避免依赖全局默认分支名。",
    code="""git init -b main course-community
cd course-community
git config user.name "Ada"
git config user.email "ada@example.com"
printf '# Course Community\\n' > README.md
git add README.md
git commit -m "docs: add project readme"
git log --oneline --decorate""",
    output="""Initialized empty Git repository in .../course-community/.git/
[main (root-commit) 4f2a1c7] docs: add project readme
4f2a1c7 (HEAD -> main) docs: add project readme""",
    tip="仓库级身份用 `git config`（不带 `--global`）；团队仓库不要提交个人 `.git/config`。",
    check="新仓库有一条根提交，`git log` 能看到作者、时间和提交信息，`git status` 干净。",
),
"2-3": dict(
    note="`status` 回答“现在处于什么状态”，`diff` 回答“具体改了哪几行”，`log` 回答“历史发生了什么”。`git log --oneline --graph --decorate` 适合看分支结构；`git log -p -- path` 只看某文件的演变。不要用 `git status` 代替 diff，它不会告诉你代码差异。",
    code="""git status -sb
git diff --stat
git diff -- src/api/CourseController.java
git log --oneline --decorate --graph -5
git log -p -- README.md | head -n 30""",
    output="""## main...origin/main [ahead 1]
 src/api/CourseController.java | 12 ++++++------
4f2a1c7 (HEAD -> main) docs: add project readme""",
    tip="`git diff` 默认不显示未跟踪文件；新文件先 `git add -N` 或直接看文件内容。",
    check="能给出一条命令，分别回答“改了哪些文件”“某个文件改了什么”“这次提交属于哪个分支”。",
),
"2-4": dict(
    note="提交信息的第一行是摘要，写“做了什么”而不是“改了文件”；正文写为什么、影响和验证方式。常用 Conventional Commits 前缀 `feat:`、`fix:`、`docs:`、`refactor:`、`test:`、`chore:`，让 changelog 和审查有稳定口径。一个提交只表达一个意图，不要把格式化与功能混在一起。",
    code="""git commit -m "feat: add course progress filter" \\
  -m "Why: learners need to resume in-progress courses." \\
  -m "Test: pnpm test -- CourseFilter"
git log -1 --format='%h%n%s%n%b'""",
    output="""a1b2c3d
feat: add course progress filter
Why: learners need to resume in-progress courses.
Test: pnpm test -- CourseFilter""",
    tip="摘要用祈使句、不超过约 72 个字符；破坏性变更写 `BREAKING CHANGE:` 并说明迁移方式。",
    check="一个提交的摘要能独立说明意图，正文能回答“为什么”和“怎么验证”。",
),
"2-5": dict(
    note="`.gitignore` 只忽略未跟踪文件；已经提交过的文件即使写进 ignore 也仍会被跟踪。忽略规则按行匹配，`/` 开头锚定仓库根，`!` 表示例外，`**` 匹配任意层级。`.env`、`node_modules/`、构建产物和本地缓存必须进 ignore，但锁文件要提交。",
    code="""printf '.env\\nnode_modules/\\ndist/\\n*.log\\n' >> .gitignore
git check-ignore -v .env
git rm --cached .env
git status --short""",
    output=""".gitignore:1:.env\\t.env
rm '.env'
 D .env""",
    tip="怀疑规则没生效时用 `git check-ignore -v <path>`；它会告诉你命中了哪一行。",
    check="能解释为什么某个文件仍出现在 status，并用 `git rm --cached` 把它移出跟踪但保留本地文件。",
),
# 第 3 章 分支、合并与冲突
"3-1": dict(
    note="分支只是一个指向提交的引用，创建分支不会复制文件。HEAD 通常指向当前分支；`git switch` 改变 HEAD 和工作区。分离头指针（detached HEAD）表示 HEAD 直接指向某个提交，此时提交不属于任何分支，必须先建分支再继续。",
    code="""git branch -v
cat .git/HEAD
git switch -c feature/course-filter
git branch --show-current
git rev-parse --short HEAD""",
    output="""  main 4f2a1c7 docs: add project readme
ref: refs/heads/main
feature/course-filter
4f2a1c7""",
    tip="不要直接编辑 `.git/HEAD`；用 `git switch` / `git branch`，让引用和工作区一起更新。",
    check="能画出 HEAD → 分支 → 提交的关系，并解释为什么删除分支不会删除提交。",
),
"3-2": dict(
    note="`git switch -c <name>` 从当前 HEAD 创建并切换分支；命名要能看出意图和范围，例如 `feature/course-filter`、`fix/login-expiry`。分支名不是权限边界，真正的保护靠远端规则和评审。创建前先确认工作区干净或已暂存，否则改动会跟着你到新分支。",
    code="""git status --short
git switch -c feature/course-filter
git branch --show-current
git status -sb""",
    output="""## feature/course-filter
feature/course-filter
## feature/course-filter...origin/main""",
    tip="分支名用短横线分隔、避免空格和中文；长期分支用 `release/`、`hotfix/` 前缀区分。",
    check="能从 main 创建功能分支、完成一次提交，并说清它基于哪个提交。",
),
"3-3": dict(
    note="fast-forward 合并只是把目标分支指针前移，不产生合并提交；`--no-ff` 强制创建合并提交，保留“这里曾有一个功能分支”的历史。快进要求目标分支是当前分支的祖先，否则 Git 会拒绝。团队要在合并策略上统一，否则历史图会一半线性、一半合并提交。",
    code="""git switch main
git merge --ff-only feature/course-filter
git log --graph --oneline --all -5
git switch -c feature/footer
git commit --allow-empty -m "feat: footer"
git switch main
git merge --no-ff feature/footer -m "merge: footer"
git log --graph --oneline --all -5""",
    output="""*   e5f6a7b merge: footer
|\\
| * d4c3b2a feat: footer
|/
* a1b2c3d feat: add course progress filter""",
    tip="发布分支或需要保留功能边界时用 `--no-ff`；小团队线性历史可以用 rebase/squash，但不要混用导致重复提交。",
    check="能解释当前合并是快进还是三方合并，并用 `git log --graph` 指出合并提交的父提交。",
),
"3-4": dict(
    note="冲突发生在两个提交修改了同一文件的同一区域，Git 无法自动决定保留哪边。冲突标记 `<<<<<<<`、`=======`、`>>>>>>>` 只是提示，不是要你选一边删除；正确做法是读两边的意图，合成一个能通过测试的结果。解决后用 `git add` 标记已解决，再 `git commit` 完成合并。",
    code="""git switch -c feature/title
printf 'Course Community v2\\n' > README.md
git commit -am "feat: update title"
git switch main
printf 'Course Community\\n' > README.md
git commit -am "docs: fix title"
git merge feature/title
git diff --name-only --diff-filter=U
git add README.md
git commit -m 'merge: reconcile title'
""",
    output="""Auto-merging README.md
CONFLICT (content): Merge conflict in README.md
README.md
[main 9c1d0aa] merge: reconcile title""",
    tip="冲突时先看 `git log --merge` 和两边 diff；不要用 `--ours/--theirs` 盲选，除非你确定另一边完全不需要。",
    check="能制造一次冲突，说明两边各改了什么，并让合并后的文件通过原有测试。",
),
"3-5": dict(
    note="`git merge --abort` 放弃未完成的合并，把工作区恢复到合并前；它不能撤销已经完成的合并提交。`git revert <commit>` 生成一个反向提交，安全地撤销历史中的某次变更；`git reset --hard` 会改写当前分支并丢工作区，只适合未共享的本地提交。",
    code="""git merge --abort
git log --oneline -3
git revert --no-edit 9c1d0aa
git log --oneline -3""",
    output="""a1b2c3d docs: fix title
e5f6a7b merge: footer
[main f7e8d9c] Revert "merge: footer"
a1b2c3d docs: fix title""",
    tip="已经推送的提交用 revert，不要用 reset + force push；回滚也要走 PR 和测试。",
    check="能区分“取消未完成合并”和“撤销已完成提交”，并各演练一次。",
),
# 第 4 章 远程协作与 Pull Request
"4-1": dict(
    note="`origin` 只是团队约定的默认远程名，不是特殊关键字；它指向一个 URL，可以有多个 remote。`git remote -v` 查看 fetch/push 地址，`git remote show origin` 查看跟踪分支和 HEAD。远程名可以改，但团队脚本和文档要同步，否则别人复制命令会失败。",
    code="""git remote -v
git remote add origin git@github.com:team/course-community.git
git remote show origin
git remote rename origin upstream""",
    output="""origin  git@github.com:team/course-community.git (fetch)
origin  git@github.com:team/course-community.git (push)
* remote origin
  Fetch URL: git@github.com:team/course-community.git
  HEAD branch: main""",
    tip="HTTPS 与 SSH 是两种认证方式，不要混用；CI 里通常用只读 token 或 deploy key。",
    check="能说出当前分支跟踪哪个远程分支，并解释 `origin` 与 URL 的关系。",
),
"4-2": dict(
    note="`fetch` 只更新远程跟踪引用，不改工作区；`pull` 等于 fetch 后再 merge 或 rebase；`push` 把本地提交写到远程。`pull` 的默认行为取决于配置，团队应统一 `pull.ff` 或 `pull.rebase`。不要盲目 `pull` 后再 `push`，先看 `git log HEAD..origin/main` 有什么新提交。",
    code="""git fetch origin
git log --oneline HEAD..origin/main
git pull --ff-only origin main
git push origin main
git status -sb""",
    output="""## main...origin/main
(no output from log)
Already up to date.
To github.com:team/course-community.git
   a1b2c3d..e5f6a7b  main -> main""",
    tip="本地有未提交改动时先 stash 或提交；`pull` 失败不要用 `--force` 硬覆盖。",
    check="能解释 fetch 后工作区为什么没变，以及 pull 的合并方式由什么配置决定。",
),
"4-3": dict(
    note="upstream 是当前本地分支跟踪的远程分支；`git push -u origin <branch>` 建立跟踪，之后可以直接 `git push` / `git pull`。`git branch -vv` 显示 ahead/behind 和跟踪关系。没有 upstream 时 `git status` 不会告诉你落后多少，协作时容易漏拉。",
    code="""git switch -c docs/api-example
git push -u origin docs/api-example
git branch -vv
git branch --set-upstream-to=origin/main main
git status -sb""",
    output="""* docs/api-example a1b2c3d [origin/docs/api-example] docs: add API example
  main             e5f6a7b [origin/main] merge: footer""",
    tip="分支名与远程不一致时用 `-u` 明确指定；删除远程分支后本地跟踪引用也要 `fetch --prune`。",
    check="新建分支后能一次 `push` 成功，并能用 `branch -vv` 读出 ahead/behind。",
),
"4-4": dict(
    note="PR 描述要让审查者在不开会的情况下理解：改了什么、为什么、怎么验证、有什么风险。标题写意图，正文写背景、方案、测试和截图；关联 issue 用 `Closes #12`。小而单一的 PR 更容易获得高质量 review，超过几百行的改动应先拆。",
    code="""gh pr create --title "feat: add course progress filter" --body "$(cat <<'EOF'
## What
Add an in-progress filter to the course list.

## Why
Learners need to resume unfinished courses.

## Test
- pnpm test -- CourseFilter
- manual: filter with 0 / 3 / completed courses
EOF
)"
""",
    output="""https://github.com/team/course-community/pull/12
Checks: 3 passing
Reviewers: 1 requested""",
    tip="不要把 diff 直接贴进 PR 描述；写“ reviewer 需要知道什么”，而不是“我改了哪些行”。",
    check="一个不熟悉上下文的人只读 PR 描述就能复现测试并判断风险。",
),
"4-5": dict(
    note="保护分支通过规则阻止直接 push、强制推送和删除，并要求 CI、评审或签名通过。合并策略要统一：merge commit 保留分支历史，squash 把分支压成一个提交，rebase 保持线性。选择取决于团队对历史可读性和回滚粒度的要求，不要在同一仓库随意切换。",
    code="""gh api repos/team/course-community/branches/main/protection
gh pr merge 12 --squash --delete-branch
git log --oneline --graph -5
git fetch --prune""",
    output="""required_status_checks: { strict: true, contexts: [ci/test] }
required_pull_request_reviews: { required_approving_review_count: 1 }
[main 7a8b9c0] feat: add course progress filter (#12)""",
    tip="保护分支规则要在仓库设置里验证，不要只看文档；合并后删除远程分支并本地 prune。",
    check="能说出本仓库要求哪些检查、几个评审，以及 squash 后原分支提交去了哪里。",
),
# 第 5 章 Linux 文件、权限与进程
"5-1": dict(
    note="Linux 把文件、目录和设备都当文件；目录的 `x` 权限决定能否进入，`r` 决定能否列出名称。`find` 按路径、名称、时间、大小筛选并执行动作，`stat` 看 inode、权限和时间。不要用 `ls` 的输出做脚本判断，解析文件名要用 `find -print0` 配合 `xargs -0`。",
    code="""ls -la
find . -maxdepth 2 -type f -name '*.md' -print
stat -c '%n %U:%G %a %s' README.md 2>/dev/null || stat -f '%N %Su:%Sg %Sp %z' README.md
du -sh .git""",
    output="""./README.md
README.md deploy:deploy 640 128
1.2M\t.git""",
    tip="文件名可能含空格或换行；批量处理用 `find ... -print0 | xargs -0`，不要用 `for f in $(ls)`。",
    check="能找出两层内所有 Markdown 文件，并读出某个文件的属主、权限和大小。",
),
"5-2": dict(
    note="`chmod` 改权限位，`chown` 改属主/属组；服务应以专用低权限用户运行，文件只给必要权限。数字模式 `640` 表示属主读写、属组只读、其他无权限；目录通常需要 `x` 才能进入。`chmod 777` 让任何用户可写，等于把漏洞敞开；先确认进程以谁运行，再给最小权限。",
    code="""id
chown deploy:deploy .env
chmod 640 .env
stat -c '%U:%G %a' .env 2>/dev/null || stat -f '%Su:%Sg %Sp' .env
namei -l .env""",
    output="""uid=1000(deploy) gid=1000(deploy)
deploy:deploy 640
-rw-r-----  deploy deploy .env""",
    tip="改权限前先 `namei -l` 看整条路径；父目录没有 `x`，文件权限再对也打不开。",
    check="能解释 640 与 777 的差别，并把一个敏感文件收敛到属主可读、属组只读。",
),
"5-3": dict(
    note="进程有 PID、父进程、启动用户和命令行；`ps` 抓快照，`top`/`htop` 看动态资源占用。`kill` 发送信号，默认 `TERM` 让进程优雅退出，`KILL` 不可捕获、可能丢数据，只作为最后手段。停止服务前先确认 PID 和启动用户，避免杀错同名进程。",
    code="""ps -o pid,ppid,user,%cpu,%mem,cmd -p 18422
pgrep -af 'course-api'
kill -TERM 18422
sleep 1
ps -p 18422 >/dev/null && echo alive || echo stopped""",
    output="""  PID  PPID USER   %CPU %MEM CMD
18422 18390 deploy  0.4  2.1 java -jar app.jar
18422 java -jar /opt/course-api/app.jar
stopped""",
    tip="优先用 systemd / 容器编排停止服务，而不是手工 kill；它们会处理重启和依赖顺序。",
    check="能根据 `ps` 找到父进程和启动用户，并用 TERM 安全停止后确认端口释放。",
),
"5-4": dict(
    note="端口被占用时，先确认是监听进程还是客户端连接；`ss -ltnp` 看 TCP 监听与进程，`lsof -nP -iTCP:8080 -sTCP:LISTEN` 在 macOS 更常用。`0.0.0.0` 监听所有 IPv4 地址，`127.0.0.1` 只接受本机；容器里还要区分容器端口与宿主映射。不要直接杀进程，先确认它是不是被编排系统管理。",
    code="""ss -ltnp 'sport = :8080' 2>/dev/null || true
lsof -nP -iTCP:8080 -sTCP:LISTEN
curl -i --max-time 2 http://127.0.0.1:8080/healthz""",
    output="""State  Recv-Q Send-Q Local Address:Port Peer Address:Port Process
LISTEN 0      128    0.0.0.0:8080       0.0.0.0:*     users:((\"java\",pid=18422,fd=18))
HTTP/1.1 200 OK
{"status":"ok"}""",
    tip="`ss` 的 `-p` 需要权限才能看到其他用户的进程；看不到时用 `sudo` 或从服务管理工具查。",
    check="能区分“端口没监听”和“监听在错误地址”，并给出对应证据。",
),
"5-5": dict(
    note="Linux 服务日志通常由 journald 管理，`journalctl -u <unit>` 按单元、时间、优先级过滤；容器日志用 `docker logs`，应用日志则看配置的滚动文件。macOS 用 `log show`，不是 journalctl。排障时要同时记录时间戳、单元名和请求 ID，否则日志对不上。",
    code="""journalctl -u course-api --since '10 minutes ago' --no-pager | tail -n 30
journalctl -u course-api -p err -n 20 --no-pager
docker logs --since 10m --tail 30 course-api 2>&1 | tail -n 20""",
    output="""Nov 26 10:20:31 host course-api[18422]: ERROR requestId=req-7f2 page must be >= 1
Nov 26 10:20:32 host course-api[18422]: INFO  requestId=req-7f2 status=500""",
    tip="先确认服务是否由 systemd 管理；手工启动的进程不会自动进 journalctl。",
    check="能用单元名和时间窗定位一条错误日志，并说明日志来自 journald 还是应用文件。",
),
# 第 6 章 调试、日志与故障定位
"6-1": dict(
    note="可复现步骤必须包含版本、输入、环境、命令和预期/实际结果；只写“打不开”无法定位。先固定一个变量，再改另一个，确保每次差异只有一个来源。把复现命令写成可复制的一段，最好附上失败截图或日志片段，别人才能独立重放。",
    code="""node -v
java -version 2>&1 | head -n1
curl -i --max-time 5 'http://127.0.0.1:8080/api/courses?page=1'
printf 'exit=%s\\n' "$?"
""",
    output="""v22.23.2
openjdk version \"21.0.2\"
HTTP/1.1 500 Internal Server Error
exit=0""",
    tip="`curl` 成功返回 HTTP 500 时退出码仍是 0；要判断业务失败，检查状态码或 `--fail-with-body`。",
    check="把一次故障写成 5 行可复现记录：版本、命令、输入、实际输出、预期输出。",
),
"6-2": dict(
    note="断点让你停在现场检查作用域、调用栈和变量；异常链要看 `cause` / `Caused by`，最外层消息常常只是包装。Java 用 `jstack <pid>` 抓线程栈，浏览器在 Sources 面板看 async 调用栈。不要只看最后一行异常，先找第一个属于自己代码的帧。",
    code="""try {
  run();
} catch (Exception e) {
  throw new IllegalStateException(\"load course failed\", e);
}
# 终端抓栈
jstack 18422 | sed -n '/\"http-nio-8080-exec-1\"/,/^$/p'""",
    output="""java.lang.IllegalStateException: load course failed
Caused by: java.sql.SQLException: connection timeout
  at com.example.CourseRepository.load(CourseRepository.java:42)""",
    tip="捕获后包装异常要保留 cause；只打 `e.getMessage()` 会丢掉根因和堆栈。",
    check="能从异常链找到第一个项目代码帧，并说明触发它的输入。",
),
"6-3": dict(
    note="日志级别表达严重性和处理方式：ERROR 需要人介入，WARN 表示可恢复异常，INFO 记录关键业务事件，DEBUG 只用于排障。生产不要全量 DEBUG，也不要把密码、token、手机号写进日志。采样要按请求或用户稳定取样，避免同一请求一半有一半没有。",
    code="""logging.level.root=INFO
logging.level.com.example.course=DEBUG
logging.pattern.console=%d{ISO8601} %-5level [%X{requestId}] %logger{36} - %msg%n
# 生产只对 1% 请求开 DEBUG，用 requestId 哈希取样""",
    output="""2026-11-26T10:20:31.482 INFO  [req-7f2] c.e.c.CourseService - loading course 42
2026-11-26T10:20:31.489 DEBUG [req-7f2] c.e.c.CourseRepository - SQL args: [42]""",
    tip="ERROR 日志要能落到告警；不要用 ERROR 记录“用户输错参数”这类正常业务分支。",
    check="能说清每个级别的使用条件，并指出当前日志里哪些字段属于敏感信息。",
),
"6-4": dict(
    note="结构化日志用固定字段（时间、级别、服务、请求 ID、用户/租户、错误码）代替拼接字符串，方便检索和聚合。请求 ID 要在入口生成或透传，贯穿控制器、服务、数据库和下游调用；否则跨服务排障只能靠时间猜。日志格式一旦被监控消费，就不要随意改字段名。",
    code="""{
  "ts": "2026-11-26T10:20:31.482Z",
  "level": "ERROR",
  "service": "course-api",
  "requestId": "req-7f2",
  "route": "GET /api/courses",
  "status": 500,
  "errorCode": "VALIDATION_FAILED",
  "message": "page must be >= 1"
}""",
    output="""grep '\"requestId\":\"req-7f2\"' logs/app.log
# 入口、服务、SQL、下游调用使用同一个 requestId""",
    tip="请求 ID 用不可预测的随机值，不要直接用自增 ID；响应头也回传，方便用户反馈时提供。",
    check="一次请求的入口、服务、数据库日志能通过同一个 requestId 串起来。",
),
"6-5": dict(
    note="二分定位是每次把可疑范围缩小一半：先确认最近改动，再按提交、依赖、输入或网络层逐段禁用。`git bisect` 用已知好/坏提交自动找第一个坏提交；最小复现则删掉无关代码和依赖，直到只剩触发问题的最小输入。先稳定复现，再谈修复。",
    code="""git bisect start
git bisect bad HEAD
git bisect good v1.3.0
# 每次构建并运行同一复现命令，标记 good/bad
git bisect run ./scripts/repro.sh
git bisect reset""",
    output="""Bisecting: 3 revisions left to test after this (roughly 2 steps)
a1b2c3d is the first bad commit
commit a1b2c3d
    feat: add course progress filter""",
    tip="二分前先确保复现脚本退出码可靠：0 表示好，非 0 表示坏；否则会得到错误结论。",
    check="能把一个跨多个提交的回归缩到第一个坏提交，并保留可重复的复现脚本。",
),
# 第 7 章 目录结构、代码规范与重构
"7-1": dict(
    note="按职责分层（api、service、repository、domain、config、test）让依赖方向清晰：外层依赖内层，domain 不依赖框架和数据库。目录不是越细越好，按“变化原因”分组比按“文件类型”分组更可持续。建目录前先想清楚谁可以依赖谁，否则会制造循环引用。",
    code="""mkdir -p src/{api,service,repository,domain,config,test}
find src -maxdepth 2 -type d | sort
# 依赖方向：api -> service -> repository -> domain
# domain 不 import framework / repository""",
    output="""src/api
src/config
src/domain
src/repository
src/service
src/test""",
    tip="先画依赖图再建目录；如果两个目录互相 import，先合并职责或引入接口。",
    check="能说出每个目录的职责和允许的依赖方向，并指出一个不允许的 import。",
),
"7-2": dict(
    note="命名要使用领域语言，让代码里的词和产品/文档一致；`Course`、`Enrollment`、`Progress` 比 `Data`、`Item`、`Manager` 更可读。布尔值用 `is/has/can` 前缀，函数用动词，集合用复数。避免缩写和拼音，除非它是团队公认的领域术语。",
    code="""// 不推荐
CourseDataManager.process(data)
// 推荐
CourseProgressService.markCompleted(courseId, userId)
boolean hasAccess = acl.canView(userId, courseId);
List<Course> publishedCourses = courseRepository.findPublished();""",
    output="""CourseProgressService.markCompleted(...)
hasAccess / publishedCourses""",
    tip="重命名时用 IDE 的 rename 而不是全局替换；先改领域词，再改调用点，最后跑测试。",
    check="能在一个模块里找出 3 个模糊命名，并改成与领域文档一致的名称。",
),
"7-3": dict(
    note="lint 管静态错误和风格，format 管排版，pre-commit 钩子只做快速检查；全量测试、构建和端到端放 CI。钩子太慢会被 `--no-verify` 绕过，太松又拦不住问题。规则要版本化在仓库里，不能依赖每个人本地插件。",
    code="""# .pre-commit-config.yaml
repos:
  - repo: local
    hooks:
      - id: lint
        name: lint
        entry: pnpm lint --since HEAD
        language: system
        pass_filenames: false
      - id: format-check
        name: format-check
        entry: pnpm prettier --check .
        language: system
        pass_filenames: false""",
    output="""lint.....................................Passed
format-check.............................Passed
[main 7db676d] feat: add course progress""",
    tip="钩子控制在几秒内；把慢检查放到 CI，并在 README 写清如何本地复现同一命令。",
    check="能故意提交一个 lint 错误并看到钩子失败，同时确认 CI 会跑完整测试。",
),
"7-4": dict(
    note="重构是不改变外部行为的结构调整；功能改动和重构要分开提交，review 才能判断哪一行改变了行为。小步重构：先加测试固定行为，再移动/改名/抽接口，每步可编译、可回滚。不要在一次提交里同时改目录、改逻辑、改格式。",
    code="""# 1. 先补一个行为测试
pnpm test -- CourseService
# 2. 只移动文件
git mv src/CourseService.java src/service/CourseService.java
git commit -m "refactor: move CourseService into service layer"
# 3. 单独改逻辑
git commit -m 'feat: reject empty course title'
""",
    output="""[main 8a91f0e] refactor: move CourseService into service layer
[main 9b02a1f] feat: reject empty course title""",
    tip="重构前先确认测试能覆盖要动的行为；没有测试就先补一个最小回归，否则“没坏”只是没发现。",
    check="一次重构提交只包含移动/改名，测试全绿；功能改动在另一个提交里。",
),
"7-5": dict(
    note="依赖方向应该从外层指向内层，domain 保持独立；循环引用通常意味着职责边界错了。Java 用 `jdeps`、前端用 `madge`、Python 用 `pydeps` 可以可视化依赖。发现循环时优先合并职责或引入接口，不要用运行时反射掩盖设计问题。",
    code="""# Java
jdeps --multi-release 21 -summary build/classes
# 前端
npx madge --circular src
# Python
pydeps src --max-bacon 2 --cluster""",
    output="""src/api -> src/service -> src/repository -> src/domain
✖ Found 1 circular dependency
src/service/CourseService.ts -> src/api/CourseController.ts""",
    tip="循环依赖不是“包一层就能解决”；先问两个模块为什么要互相知道对方。",
    check="能画出当前模块依赖图，指出一个循环并说明准备如何切断。",
),
# 第 8 章 Code Review
"8-1": dict(
    note="Review 先读 PR 描述和 diff 范围，再决定重点看哪里；不要从第一行逐字读到尾。先确认改动意图、影响面和测试证据，再看实现细节。diff 范围过大时，要求作者拆分或提供设计说明，否则审查质量必然下降。",
    code="""gh pr view 12 --json title,body,files
git diff --stat main...HEAD
git diff main...HEAD -- src/service/CourseService.java
gh pr checks 12""",
    output="""title: feat: add course progress filter
files: 4 changed
 src/service/CourseService.java | 18 +++++++++++-----
checks: test pass, lint pass""",
    tip="先看 `--stat` 判断范围，再挑风险最高的文件精读；格式改动不应混在功能 PR 里。",
    check="能在 5 分钟内说出 PR 的意图、影响文件、测试证据和最大风险点。",
),
"8-2": dict(
    note="评论对事不对人，指出触发条件、影响和可执行修改；用 `must` / `should` / `nit` / `question` 标注优先级。不要只说“这里不好”，也不要替作者重写整段代码。好的评论让作者能自己判断，而不是被动执行。",
    code="""[must] `page` 为 0 时会传给 repository，触发 SQL 负偏移；建议在 service 层校验 `page >= 1`。
[should] 这里可以复用 `CourseMapper.toView`，避免两处字段映射不一致。
[nit] `publishedCourses` 比 `list` 更贴近领域语言。
[praise] 错误态处理得很完整，测试也覆盖了空结果。""",
    output="""must: 1 / should: 1 / nit: 1 / praise: 1
Author resolved 3 threads；CI 通过后合并""",
    tip="每条 must 都要给出可验证的失败场景；没有触发条件的“建议”容易被忽略。",
    check="能给一个 PR 写出 4 类评论，并让作者不需要追问就能动手修改。",
),
"8-3": dict(
    note="小 PR 的标准是单一意图、可独立回滚、审查时间可控；经验阈值约 200–400 行有效 diff，超过就拆。拆法可以按“基础设施 → 业务逻辑 → 界面”或按垂直切片，但每步都要能构建和测试。大 PR 不是罪，无法解释边界才是。",
    code="""git diff --stat main...HEAD
# 超过 400 行时按意图拆：
# PR 1: add repository query + tests
# PR 2: add service validation
# PR 3: wire UI filter""",
    output="""3 files changed, 286 insertions(+), 41 deletions(-)
Review time: 15 min
Rollback: revert one commit""",
    tip="拆分不是按文件切，而是按可独立验收的行为切；每个 PR 都要能单独合并。",
    check="能把一个 600 行改动拆成 3 个可独立合并、各自有测试的 PR。",
),
"8-4": dict(
    note="设计说明写清目标、约束、备选方案和取舍，让 review 讨论“为什么这样选”，而不是只讨论代码风格。ADR 适合记录长期决策：背景、决策、后果、替代方案。没有设计说明的大改动，评审只能看表面，风险会在合并后暴露。",
    code="""# ADR 0002: 课程进度使用独立表
## Context
进度更新频繁，课程表写入少；混在一张表会放大锁竞争。
## Decision
新增 course_progress，按 (user_id, course_id) 唯一。
## Consequences
多一次 join；可独立分区和清理。
## Alternatives
JSON 字段（查询难）、Redis 唯一存储（持久化弱）。""",
    output="""docs/adr/0002-course-progress-table.md
Review focus: 约束、迁移、回滚，而不是缩进""",
    tip="ADR 不是事后补的文档；在动手前写一页，能逼出被忽略的约束和替代方案。",
    check="能为一处架构改动写出 1 页 ADR，包含至少 2 个备选方案和取舍。",
),
"8-5": dict(
    note="意见冲突先回到目标和约束，而不是争“谁对”。把分歧写成可验证的假设：在什么负载/数据/版本下会失败，谁能提供证据。无法达成一致时，找领域负责人做决定，并记录决策与复查条件。不要在评论里反复拉锯。",
    code="""# 分歧记录
假设 A：单表查询在 10 万课程下 P95 < 50ms
假设 B：分表后维护成本高于收益
验证：用 10 万行种子数据跑 EXPLAIN ANALYZE
决策：保留单表 + 索引，3 个月后复查""",
    output="""P95: 42ms (single table, composite index)
Decision: keep single table; revisit after 3 months""",
    tip="冲突升级前先约 15 分钟同步，把评论里的“我觉得”换成数据和约束。",
    check="能把一次 review 分歧转成一个可验证实验，并记录决策与复查时间。",
),
# 第 9 章 需求拆解与任务估算
"9-1": dict(
    note="用户故事写“谁、想要什么、为什么”，而不是技术方案；角色要具体到能影响行为的人。故事是对话的起点，不是合同；验收标准才是可检验的边界。没有明确角色和动机的故事，通常说明需求还没想清楚。",
    code="""作为已登录学员，
我希望按“进行中”筛选课程，
以便继续最近未完成的学习。

不包含：教师端筛选、跨设备同步、推荐排序。""",
    output="""角色：已登录学员
动作：筛选进行中课程
价值：快速继续学习
范围外：教师端 / 推荐 / 跨设备""",
    tip="故事卡不要写“使用 React 做筛选”；技术方案留给设计阶段，故事只描述用户价值。",
    check="一个用户故事能回答谁、什么场景、为什么，以及明确不做什么。",
),
"9-2": dict(
    note="Given/When/Then 把验收标准写成可执行场景：Given 是前置状态，When 是触发动作，Then 是可观察结果。每条标准只验证一个行为，避免“并且”堆叠。边界场景（空、零、最大、重复、权限）要单独列，不要藏在正常路径里。",
    code="""Given 我有 3 门进行中的课程
When 我打开“进行中”筛选
Then 只显示进度 1–99 的课程
And 按最近学习时间倒序

Given 我没有进行中的课程
When 我打开筛选
Then 显示“还没有进行中的课程”""",
    output="""场景 1：3 门 → 只显示进行中，倒序
场景 2：0 门 → 空状态
场景 3：全部完成 → 0 门进行中""",
    tip="验收标准用业务语言，不写“调用 /api/courses?status=doing”；实现方式可以变，行为不能变。",
    check="每条验收标准都能被一个自动化或手工测试直接验证，且没有歧义。",
),
"9-3": dict(
    note="垂直切片是按“用户可感知的完整行为”拆任务，而不是按“前端/后端/数据库”分层拆。每个切片应能独立演示和验收，理想情况下一天内完成。先做最小可用路径，再加权限、空态、异常和性能。",
    code="""切片 1：列表显示全部课程（只读）
切片 2：加“进行中”筛选 + 空态
切片 3：加排序与分页
切片 4：加权限与错误重试
每个切片：API + UI + 测试 + 文档""",
    output="""Slice 1: 1 day / demo: list
Slice 2: 1 day / demo: filter + empty
Slice 3: 1 day / demo: sort + page
Slice 4: 1 day / demo: permission + retry""",
    tip="按层拆会让每个任务都无法单独演示；按垂直切片拆，才能每天拿到可验收结果。",
    check="能把一个需求拆成 4 个可独立演示、每个不超过一天的垂直切片。",
),
"9-4": dict(
    note="估算给区间而不是单点：乐观、最可能、悲观三值加权，能暴露不确定性。估算依据是历史数据和任务拆分，不是“感觉”。不确定项单独列风险，不要用“加个 buffer”掩盖没想清的部分。",
    code="""任务：课程进度筛选
乐观 4h / 最可能 8h / 悲观 16h
期望 = (4 + 4*8 + 16) / 6 ≈ 8.7h
风险：旧数据进度字段为空 → +4h
结论：1.5 人日（含测试）""",
    output="""期望 8.7h
风险缓冲 +4h
承诺：1.5 人日""",
    tip="把估算单位统一为人日或小时，并写清包含测试/评审；不要只报编码时间。",
    check="一个任务有乐观/最可能/悲观三值、计算过程和明确的风险项。",
),
"9-5": dict(
    note="风险缓冲按不确定性和影响设置，不按心情；依赖要写清提供方、交付时间和失败替代。关键路径上的外部依赖应提前做接口契约或 mock，不能等对方上线再联调。缓冲不是隐藏的“多报几天”，要在计划里显式可见。",
    code="""风险表
| 风险 | 概率 | 影响 | 缓解 |
| 旧进度为空 | 高 | 中 | 迁移脚本 + 默认 0 |
| 支付回调延迟 | 中 | 高 | 本地 mock + 重试 |
| 第三方 API 限流 | 低 | 高 | 缓存 + 降级 |

缓冲：关键路径 +20%，非关键 +10%""",
    output="""关键路径 5 天 → 承诺 6 天
依赖：支付回调（第 3 天前提供 sandbox）
替代：失败时显示“稍后重试”""",
    tip="缓冲要写在计划里并说明触发条件；偷偷加在每项估算里，会让承诺失真。",
    check="能列出 3 个风险、概率/影响、缓解措施和关键路径缓冲。",
),
# 第 10 章 技术文档与交付清单
"10-1": dict(
    note="README 的最小结构是：项目是什么、如何安装、如何配置、如何运行、如何测试、如何部署、已知限制。命令要可直接复制，版本和端口要写清，环境变量给默认值与是否必填。README 不是广告页，目标是让新人独立跑起来。",
    code="""# Course Community
## Requirements
Node 22+, Java 21+, PostgreSQL 16+
## Setup
cp .env.example .env
pnpm install
## Run
pnpm dev  # web :5173, api :8080
## Test
pnpm test
## Known limits
Upload max 10 MB; no virus scan yet.""",
    output="""New contributor: clone → cp env → install → run → test
Time to first request: < 10 min""",
    tip="README 里的每条命令都要在干净环境验证；过时的命令比没有文档更糟。",
    check="一个没接触过项目的人只读 README，能在 10 分钟内启动并访问健康接口。",
),
"10-2": dict(
    note="ADR 记录“为什么这样选”，包括背景、决策、后果和替代方案；它不是设计文档的替代品，而是决策日志。编号、日期、状态（提议/接受/废弃）要固定，后续变更用新 ADR 取代旧 ADR，不要悄悄改历史。",
    code="""# ADR 0003: JWT access + refresh
Status: Accepted
Date: 2026-11-26
## Context
多端登录，服务无状态；需要可撤销。
## Decision
Access 15 min；Refresh 7 days，轮换并记录 jti。
## Consequences
需要刷新端点与重放检测；登出要黑名单。
## Alternatives
Session（易撤销但需共享存储）；长期 JWT（难撤销）。""",
    output="""docs/adr/0003-jwt-access-refresh.md
Status: Accepted / Supersedes: ADR-0002""",
    tip="ADR 要写“被否掉的方案为什么被否”，否则下一个人会重新提同样的方案。",
    check="能为一处关键选型写 ADR，包含至少 2 个替代方案和可验证的后果。",
),
"10-3": dict(
    note="API 文档要写清端点、方法、鉴权、请求参数、响应 schema、错误码和示例；OpenAPI 是契约，不只是展示。示例要能直接复制运行，错误响应要和真实服务一致。文档与实现不一致时，以契约为准并补契约测试。",
    code="""openapi: 3.1.0
paths:
  /api/courses:
    get:
      security: [{ bearerAuth: [] }]
      parameters:
        - name: page
          in: query
          schema: { type: integer, minimum: 1, default: 1 }
      responses:
        '200':
          description: OK
          content:
            application/json:
              schema: { $ref: '#/components/schemas/CoursePage' }
        '401': { description: Missing token }""",
    output="""GET /api/courses?page=1 → 200 CoursePage
GET /api/courses?page=0 → 422 validation_error
无 token → 401 unauthorized""",
    tip="错误响应也要进 schema；只写 200 会让客户端把 500 当成网络错误。",
    check="文档里的每个端点都有成功/失败示例，并至少有一条契约测试覆盖。",
),
"10-4": dict(
    note="运行手册面向值班的人，写清告警含义、检查步骤、回滚命令、联系人、升级路径和事后复盘模板。每一步都要可复制执行，并说明预期结果；不要写“检查服务是否正常”这种无法操作的句子。手册要随部署方式更新。",
    code="""# Runbook: API 5xx
1. 看仪表盘：错误率、P95、实例数
2. `kubectl get pods -n course`
3. `kubectl logs deploy/course-api --since=10m | grep ERROR`
4. 回滚：`kubectl rollout undo deploy/course-api`
5. 验证：`curl -f https://course.example.com/healthz`
6. 通知：@oncall / INC 频道""",
    output="""Step 4 → rollout status: rolled back
Step 5 → healthz: ok
MTTR: 8 min""",
    tip="回滚命令要提前演练；事故现场不要第一次尝试没验证过的命令。",
    check="值班人员按 runbook 能在 10 分钟内完成一次回滚并验证健康检查。",
),
"10-5": dict(
    note="交付清单把“能跑”变成“可交接”：代码、配置、迁移、密钥、监控、告警、备份、回滚、文档和负责人逐项确认。每项要有证据链接或命令，不是打勾了事。上线前由非作者按清单走一遍，才能发现默认假设。",
    code="""- [ ] CI 绿，镜像 digest 已记录
- [ ] 数据库迁移已在 staging 跑过
- [ ] 环境变量/密钥已配置，无明文
- [ ] 健康/就绪检查通过
- [ ] 仪表盘与告警已接
- [ ] 回滚命令已演练
- [ ] README / runbook / ADR 已更新
- [ ] 负责人和值班表已确认""",
    output="""8/8 checked by: reviewer (not author)
Release: v1.4.0 / sha 7db676d
Rollback: tested in staging""",
    tip="清单由作者以外的人验收；自己检查自己的发布，容易漏掉“我以为配好了”的项。",
    check="另一个人按清单独立完成一次预发布检查，并留下每项证据。",
),
}
