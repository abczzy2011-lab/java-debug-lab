#!/usr/bin/env python3
"""Append 30 scenario questions to the terminal quiz (10 per platform)."""
from __future__ import annotations

import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
VERSION = "20261129z125"

Q = []

def q(platform, group, group_id, prompt, options, answer, explain):
    Q.append({
        "id": f"z125-{platform}-{len([x for x in Q if x['platform'] == platform]) + 1:02d}",
        "platform": platform,
        "group": group,
        "groupId": group_id,
        "prompt": prompt,
        "options": options,
        "answer": answer,
        "explain": explain,
    })


# macOS
q("macos", "基础与导航", "nav",
  "在 macOS 终端里，想打印当前工作目录的绝对路径，最直接的是哪条？",
  ["pwd", "cd .", "ls -d", "open ."], 0,
  "pwd 输出当前目录的绝对路径；cd . 不改变目录，ls -d 和 open . 也不会打印路径。")
q("macos", "文件与目录", "file",
  "要一次性创建 a/b/c 这种多层目录，且父目录不存在也不要报错，用哪条？",
  ["mkdir a/b/c", "mkdir -p a/b/c", "touch -p a/b/c", "cp -r a/b/c"], 1,
  "mkdir -p 会逐级创建缺失的父目录；不带 -p 时父目录不存在会失败。")
q("macos", "查看与文本", "view",
  "只想查看 app.log 的前 20 行，用哪条最合适？",
  ["tail -n 20 app.log", "head -n 20 app.log", "sed -n '20p' app.log", "cat app.log"], 1,
  "head -n 20 显示前 20 行；tail 显示末尾，sed 的 20p 只打印第 20 行。")
q("macos", "权限与账号", "perm",
  "要让 deploy.sh 获得执行权限，同时不改动其他权限位，用哪条？",
  ["chmod 777 deploy.sh", "chmod -x deploy.sh", "chmod +x deploy.sh", "chown +x deploy.sh"], 2,
  "chmod +x 只添加执行位；777 会放开所有权限，-x 反而移除执行位。")
q("macos", "进程与系统", "proc",
  "想按完整命令行查找正在运行的 nginx 进程并显示 PID，用哪条？",
  ["pgrep -fl nginx", "pkill nginx", "killall -0 nginx", "launchctl list nginx"], 0,
  "pgrep -fl 同时匹配完整命令行并输出 PID 和命令行；pkill 会终止进程而不是只查看。")
q("macos", "网络与远程", "net",
  "查看本机所有 TCP 监听端口及其对应进程，macOS 上常用哪条？",
  ["ifconfig", "netstat -an", "sudo lsof -nP -iTCP -sTCP:LISTEN", "scutil --dns"], 2,
  "lsof 的 -iTCP -sTCP:LISTEN 可以列出监听套接字和进程；ifconfig 只看网卡，netstat 不显示进程。")
q("macos", "开发与版本控制", "dev",
  "想确认当前命令行实际使用的是哪一个 Xcode 开发者目录，用哪条？",
  ["xcode-select -p", "xcodebuild -version", "swift --version", "xcrun --sdk iphoneos --show-sdk-path"], 0,
  "xcode-select -p 打印当前 developer 目录；xcodebuild -version 只显示版本，不显示选中的路径。")
q("macos", "包管理与运行时", "pkg",
  "列出 Homebrew 当前注册的服务及其运行状态，用哪条？",
  ["brew list", "brew services list", "brew doctor", "launchctl list"], 1,
  "brew services list 专门列出由 Homebrew 管理的服务；brew list 列出已安装包。")
q("macos", "磁盘与归档", "disk",
  "用人类可读单位查看各卷的总容量和剩余空间，用哪条？",
  ["df -h", "du -sh", "diskutil list", "lsblk"], 0,
  "df -h 按 GB/MB 显示文件系统空间；du 统计目录占用，diskutil list 只列分区结构。")
q("macos", "安全与加密", "sec",
  "验证一个 .app 的代码签名是否完整有效，用哪条？",
  ["codesign --verify --deep --strict Foo.app", "spctl --master-disable", "xattr -d com.apple.quarantine Foo.app", "security find-identity -v -p codesigning"], 0,
  "codesign --verify 检查签名；spctl 管 Gatekeeper 策略，xattr 只是去隔离属性。")

# Linux
q("linux", "基础与导航", "nav",
  "在 Linux shell 中想回到上一次所在的目录，用哪条？",
  ["cd ~", "cd ..", "cd -", "pushd /tmp"], 2,
  "cd - 回到 OLDPWD，也就是上一次的工作目录；cd .. 只是上一级目录。")
q("linux", "文件与目录", "file",
  "复制目录时想保留权限、时间戳和符号链接，用哪条？",
  ["cp -r src dst", "cp -a src dst", "mv src dst", "tar -cf dst src"], 1,
  "cp -a 等价于归档模式，会保留权限、时间戳和链接；cp -r 只递归复制。")
q("linux", "查看与文本", "view",
  "想实时追踪 app.log 新追加的日志，用哪条？",
  ["head -n 20 app.log", "cat app.log", "less app.log", "tail -f app.log"], 3,
  "tail -f 会持续输出新追加的行；less 是分页查看，不会自动跟踪。")
q("linux", "权限与账号", "perm",
  "想给用户 alice 单独添加 file 的读写 ACL，而不改动文件所有者，用哪条？",
  ["chmod u+rw file", "setfacl -m u:alice:rw file", "chown alice file", "usermod -aG alice file"], 1,
  "setfacl -m 给指定用户添加 ACL；chmod u+rw 改的是所有者权限，chown 改所有者。")
q("linux", "进程与系统", "proc",
  "想按完整命令行匹配并向 python3 进程发送 TERM 信号，用哪条？",
  ["kill -9 1", "pkill -f python3", "ps aux", "nice -n 10 python3"], 1,
  "pkill -f 按完整命令行匹配并默认发送 TERM；kill -9 1 会攻击 init，ps 只查看。")
q("linux", "网络与远程", "net",
  "查看所有 TCP/UDP 监听端口及对应进程，Linux 上常用哪条？",
  ["ss -tulpen", "ifconfig", "ip route", "dig +short"], 0,
  "ss -tulpen 同时显示 TCP/UDP、监听状态、进程和用户；ip route 只看路由。")
q("linux", "开发与版本控制", "dev",
  "想反汇编一个可执行文件，查看机器码对应的汇编指令，用哪条？",
  ["nm app", "ldd app", "objdump -d app", "strace app"], 2,
  "objdump -d 做反汇编；nm 看符号表，ldd 看动态库依赖，strace 跟踪系统调用。")
q("linux", "包管理与运行时", "pkg",
  "在 Debian/Ubuntu 上列出已经安装的 apt 软件包，用哪条？",
  ["apt update", "apt list --installed", "dpkg -L", "snap list"], 1,
  "apt list --installed 列出已安装包；apt update 只刷新索引，dpkg -L 需要指定包名。")
q("linux", "磁盘与归档", "disk",
  "以树状结构列出所有挂载点、设备和文件系统类型，用哪条？",
  ["df -h", "lsblk", "findmnt", "mount -a"], 2,
  "findmnt 默认以树状显示挂载关系、设备和类型；df 侧重空间，lsblk 侧重块设备。")
q("linux", "安全与加密", "sec",
  "生成一对 Ed25519 SSH 密钥，用哪条？",
  ["ssh-keygen -t rsa", "ssh-keygen -t ed25519", "openssl genrsa 4096", "gpg --full-generate-key"], 1,
  "ssh-keygen -t ed25519 直接生成 Ed25519 密钥；rsa 是另一种算法，openssl 生成的是通用 RSA 密钥。")

# Windows / PowerShell
q("windows", "基础与导航", "nav",
  "PowerShell 中返回当前工作目录对象的 cmdlet 是哪条？",
  ["Get-Location", "Set-Location", "Get-ChildItem", "Resolve-Path"], 0,
  "Get-Location 返回当前目录对象；Set-Location 是切换目录，Resolve-Path 解析路径。")
q("windows", "文件与目录", "file",
  "递归查找当前目录下所有 .log 文件，用哪条？",
  ["Get-ChildItem *.log", "Get-ChildItem -Recurse -Filter *.log", "Select-String *.log", "Copy-Item *.log"], 1,
  "Get-ChildItem -Recurse -Filter 会进入子目录并按扩展名过滤；不带 -Recurse 只看当前层。")
q("windows", "查看与文本", "view",
  "只查看 app.log 的最后 20 行，用哪条？",
  ["Get-Content app.log -Head 20", "Get-Content app.log -Tail 20", "Set-Content app.log -Tail 20", "Out-File app.log -Tail 20"], 1,
  "Get-Content -Tail 20 读取末尾 20 行；-Head 读开头，Set-Content/Out-File 是写入。")
q("windows", "权限与账号", "perm",
  "查看文件或目录当前的 ACL 权限，用哪条？",
  ["Get-Acl .\\data", "Set-Acl .\\data", "icacls .\\data /grant Everyone:F", "Get-Item .\\data"], 0,
  "Get-Acl 读取访问控制列表；Set-Acl 是写入，icacls /grant 会修改权限。")
q("windows", "进程与系统", "proc",
  "按进程名停止所有 notepad 进程，用哪条？",
  ["Stop-Process -Name notepad", "Start-Process notepad", "Get-Process notepad", "Wait-Process notepad"], 0,
  "Stop-Process -Name 按名称终止进程；Get-Process 只查看，Start-Process 是启动。")
q("windows", "网络与远程", "net",
  "测试到 example.com 的 443 端口是否可连接，用哪条？",
  ["Test-Connection example.com", "Test-NetConnection example.com -Port 443", "Resolve-DnsName example.com", "Get-NetTCPConnection -RemotePort 443"], 1,
  "Test-NetConnection -Port 会发起 TCP 连接测试；Test-Connection 只做 ICMP ping。")
q("windows", "开发与版本控制", "dev",
  "列出本机安装的 .NET SDK 版本，用哪条？",
  ["dotnet --info", "dotnet --list-sdks", "dotnet build", "nuget list"], 1,
  "dotnet --list-sdks 专门列出 SDK；--info 显示整体环境信息，包含但不限于 SDK 列表。")
q("windows", "包管理与运行时", "pkg",
  "用 winget 查看本机已安装的软件，用哪条？",
  ["winget search", "winget list", "winget install", "Get-Package"], 1,
  "winget list 列出已安装；winget search 搜索源，install 安装，Get-Package 属于 PackageManagement。")
q("windows", "磁盘与归档", "disk",
  "查看所有卷的剩余空间和文件系统类型，用哪条？",
  ["Get-Disk", "Get-Partition", "Get-Volume", "Format-Volume"], 2,
  "Get-Volume 返回卷的空间、文件系统和健康状态；Get-Disk/Get-Partition 更偏底层结构。")
q("windows", "安全与加密", "sec",
  "把当前用户证书存储中的一张证书导出为文件，用哪条？",
  ["Export-Certificate -Cert $cert -FilePath out.cer", "Import-Certificate -FilePath out.cer", "New-SelfSignedCertificate -DnsName example.com", "Get-Credential"], 0,
  "Export-Certificate 负责导出；Import 是导入，New-SelfSignedCertificate 是新建自签名证书。")

payload = (
    "/* z125 · 终端指令题库 +30 题（三平台各 10 题，共 75 题）。 */\n"
    "(function (quiz, questions) {\n"
    "  if (!quiz || !Array.isArray(quiz.questions)) return;\n"
    "  quiz.questions.push.apply(quiz.questions, questions);\n"
    "  quiz.total = quiz.questions.length;\n"
    f"  quiz.version = '{VERSION}';\n"
    "})(window.TERMINAL_QUIZ, "
    + json.dumps(Q, ensure_ascii=False, indent=2)
    + ");\n"
)
path = ROOT / "assets/js/terminal-quiz-z125.js"
path.write_text(payload, encoding="utf-8")
print(f"terminal: {len(Q)} questions -> {path.relative_to(ROOT)}")
