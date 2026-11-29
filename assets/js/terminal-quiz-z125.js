/* z125 · 终端指令题库 +30 题（三平台各 10 题，共 75 题）。 */
(function (quiz, questions) {
  if (!quiz || !Array.isArray(quiz.questions)) return;
  quiz.questions.push.apply(quiz.questions, questions);
  quiz.total = quiz.questions.length;
  quiz.version = '20261129z125';
})(window.TERMINAL_QUIZ, [
  {
    "id": "z125-macos-01",
    "platform": "macos",
    "group": "基础与导航",
    "groupId": "nav",
    "prompt": "在 macOS 终端里，想打印当前工作目录的绝对路径，最直接的是哪条？",
    "options": [
      "pwd",
      "cd .",
      "ls -d",
      "open ."
    ],
    "answer": 0,
    "explain": "pwd 输出当前目录的绝对路径；cd . 不改变目录，ls -d 和 open . 也不会打印路径。"
  },
  {
    "id": "z125-macos-02",
    "platform": "macos",
    "group": "文件与目录",
    "groupId": "file",
    "prompt": "要一次性创建 a/b/c 这种多层目录，且父目录不存在也不要报错，用哪条？",
    "options": [
      "mkdir a/b/c",
      "mkdir -p a/b/c",
      "touch -p a/b/c",
      "cp -r a/b/c"
    ],
    "answer": 1,
    "explain": "mkdir -p 会逐级创建缺失的父目录；不带 -p 时父目录不存在会失败。"
  },
  {
    "id": "z125-macos-03",
    "platform": "macos",
    "group": "查看与文本",
    "groupId": "view",
    "prompt": "只想查看 app.log 的前 20 行，用哪条最合适？",
    "options": [
      "tail -n 20 app.log",
      "head -n 20 app.log",
      "sed -n '20p' app.log",
      "cat app.log"
    ],
    "answer": 1,
    "explain": "head -n 20 显示前 20 行；tail 显示末尾，sed 的 20p 只打印第 20 行。"
  },
  {
    "id": "z125-macos-04",
    "platform": "macos",
    "group": "权限与账号",
    "groupId": "perm",
    "prompt": "要让 deploy.sh 获得执行权限，同时不改动其他权限位，用哪条？",
    "options": [
      "chmod 777 deploy.sh",
      "chmod -x deploy.sh",
      "chmod +x deploy.sh",
      "chown +x deploy.sh"
    ],
    "answer": 2,
    "explain": "chmod +x 只添加执行位；777 会放开所有权限，-x 反而移除执行位。"
  },
  {
    "id": "z125-macos-05",
    "platform": "macos",
    "group": "进程与系统",
    "groupId": "proc",
    "prompt": "想按完整命令行查找正在运行的 nginx 进程并显示 PID，用哪条？",
    "options": [
      "pgrep -fl nginx",
      "pkill nginx",
      "killall -0 nginx",
      "launchctl list nginx"
    ],
    "answer": 0,
    "explain": "pgrep -fl 同时匹配完整命令行并输出 PID 和命令行；pkill 会终止进程而不是只查看。"
  },
  {
    "id": "z125-macos-06",
    "platform": "macos",
    "group": "网络与远程",
    "groupId": "net",
    "prompt": "查看本机所有 TCP 监听端口及其对应进程，macOS 上常用哪条？",
    "options": [
      "ifconfig",
      "netstat -an",
      "sudo lsof -nP -iTCP -sTCP:LISTEN",
      "scutil --dns"
    ],
    "answer": 2,
    "explain": "lsof 的 -iTCP -sTCP:LISTEN 可以列出监听套接字和进程；ifconfig 只看网卡，netstat 不显示进程。"
  },
  {
    "id": "z125-macos-07",
    "platform": "macos",
    "group": "开发与版本控制",
    "groupId": "dev",
    "prompt": "想确认当前命令行实际使用的是哪一个 Xcode 开发者目录，用哪条？",
    "options": [
      "xcode-select -p",
      "xcodebuild -version",
      "swift --version",
      "xcrun --sdk iphoneos --show-sdk-path"
    ],
    "answer": 0,
    "explain": "xcode-select -p 打印当前 developer 目录；xcodebuild -version 只显示版本，不显示选中的路径。"
  },
  {
    "id": "z125-macos-08",
    "platform": "macos",
    "group": "包管理与运行时",
    "groupId": "pkg",
    "prompt": "列出 Homebrew 当前注册的服务及其运行状态，用哪条？",
    "options": [
      "brew list",
      "brew services list",
      "brew doctor",
      "launchctl list"
    ],
    "answer": 1,
    "explain": "brew services list 专门列出由 Homebrew 管理的服务；brew list 列出已安装包。"
  },
  {
    "id": "z125-macos-09",
    "platform": "macos",
    "group": "磁盘与归档",
    "groupId": "disk",
    "prompt": "用人类可读单位查看各卷的总容量和剩余空间，用哪条？",
    "options": [
      "df -h",
      "du -sh",
      "diskutil list",
      "lsblk"
    ],
    "answer": 0,
    "explain": "df -h 按 GB/MB 显示文件系统空间；du 统计目录占用，diskutil list 只列分区结构。"
  },
  {
    "id": "z125-macos-10",
    "platform": "macos",
    "group": "安全与加密",
    "groupId": "sec",
    "prompt": "验证一个 .app 的代码签名是否完整有效，用哪条？",
    "options": [
      "codesign --verify --deep --strict Foo.app",
      "spctl --master-disable",
      "xattr -d com.apple.quarantine Foo.app",
      "security find-identity -v -p codesigning"
    ],
    "answer": 0,
    "explain": "codesign --verify 检查签名；spctl 管 Gatekeeper 策略，xattr 只是去隔离属性。"
  },
  {
    "id": "z125-linux-01",
    "platform": "linux",
    "group": "基础与导航",
    "groupId": "nav",
    "prompt": "在 Linux shell 中想回到上一次所在的目录，用哪条？",
    "options": [
      "cd ~",
      "cd ..",
      "cd -",
      "pushd /tmp"
    ],
    "answer": 2,
    "explain": "cd - 回到 OLDPWD，也就是上一次的工作目录；cd .. 只是上一级目录。"
  },
  {
    "id": "z125-linux-02",
    "platform": "linux",
    "group": "文件与目录",
    "groupId": "file",
    "prompt": "复制目录时想保留权限、时间戳和符号链接，用哪条？",
    "options": [
      "cp -r src dst",
      "cp -a src dst",
      "mv src dst",
      "tar -cf dst src"
    ],
    "answer": 1,
    "explain": "cp -a 等价于归档模式，会保留权限、时间戳和链接；cp -r 只递归复制。"
  },
  {
    "id": "z125-linux-03",
    "platform": "linux",
    "group": "查看与文本",
    "groupId": "view",
    "prompt": "想实时追踪 app.log 新追加的日志，用哪条？",
    "options": [
      "head -n 20 app.log",
      "cat app.log",
      "less app.log",
      "tail -f app.log"
    ],
    "answer": 3,
    "explain": "tail -f 会持续输出新追加的行；less 是分页查看，不会自动跟踪。"
  },
  {
    "id": "z125-linux-04",
    "platform": "linux",
    "group": "权限与账号",
    "groupId": "perm",
    "prompt": "想给用户 alice 单独添加 file 的读写 ACL，而不改动文件所有者，用哪条？",
    "options": [
      "chmod u+rw file",
      "setfacl -m u:alice:rw file",
      "chown alice file",
      "usermod -aG alice file"
    ],
    "answer": 1,
    "explain": "setfacl -m 给指定用户添加 ACL；chmod u+rw 改的是所有者权限，chown 改所有者。"
  },
  {
    "id": "z125-linux-05",
    "platform": "linux",
    "group": "进程与系统",
    "groupId": "proc",
    "prompt": "想按完整命令行匹配并向 python3 进程发送 TERM 信号，用哪条？",
    "options": [
      "kill -9 1",
      "pkill -f python3",
      "ps aux",
      "nice -n 10 python3"
    ],
    "answer": 1,
    "explain": "pkill -f 按完整命令行匹配并默认发送 TERM；kill -9 1 会攻击 init，ps 只查看。"
  },
  {
    "id": "z125-linux-06",
    "platform": "linux",
    "group": "网络与远程",
    "groupId": "net",
    "prompt": "查看所有 TCP/UDP 监听端口及对应进程，Linux 上常用哪条？",
    "options": [
      "ss -tulpen",
      "ifconfig",
      "ip route",
      "dig +short"
    ],
    "answer": 0,
    "explain": "ss -tulpen 同时显示 TCP/UDP、监听状态、进程和用户；ip route 只看路由。"
  },
  {
    "id": "z125-linux-07",
    "platform": "linux",
    "group": "开发与版本控制",
    "groupId": "dev",
    "prompt": "想反汇编一个可执行文件，查看机器码对应的汇编指令，用哪条？",
    "options": [
      "nm app",
      "ldd app",
      "objdump -d app",
      "strace app"
    ],
    "answer": 2,
    "explain": "objdump -d 做反汇编；nm 看符号表，ldd 看动态库依赖，strace 跟踪系统调用。"
  },
  {
    "id": "z125-linux-08",
    "platform": "linux",
    "group": "包管理与运行时",
    "groupId": "pkg",
    "prompt": "在 Debian/Ubuntu 上列出已经安装的 apt 软件包，用哪条？",
    "options": [
      "apt update",
      "apt list --installed",
      "dpkg -L",
      "snap list"
    ],
    "answer": 1,
    "explain": "apt list --installed 列出已安装包；apt update 只刷新索引，dpkg -L 需要指定包名。"
  },
  {
    "id": "z125-linux-09",
    "platform": "linux",
    "group": "磁盘与归档",
    "groupId": "disk",
    "prompt": "以树状结构列出所有挂载点、设备和文件系统类型，用哪条？",
    "options": [
      "df -h",
      "lsblk",
      "findmnt",
      "mount -a"
    ],
    "answer": 2,
    "explain": "findmnt 默认以树状显示挂载关系、设备和类型；df 侧重空间，lsblk 侧重块设备。"
  },
  {
    "id": "z125-linux-10",
    "platform": "linux",
    "group": "安全与加密",
    "groupId": "sec",
    "prompt": "生成一对 Ed25519 SSH 密钥，用哪条？",
    "options": [
      "ssh-keygen -t rsa",
      "ssh-keygen -t ed25519",
      "openssl genrsa 4096",
      "gpg --full-generate-key"
    ],
    "answer": 1,
    "explain": "ssh-keygen -t ed25519 直接生成 Ed25519 密钥；rsa 是另一种算法，openssl 生成的是通用 RSA 密钥。"
  },
  {
    "id": "z125-windows-01",
    "platform": "windows",
    "group": "基础与导航",
    "groupId": "nav",
    "prompt": "PowerShell 中返回当前工作目录对象的 cmdlet 是哪条？",
    "options": [
      "Get-Location",
      "Set-Location",
      "Get-ChildItem",
      "Resolve-Path"
    ],
    "answer": 0,
    "explain": "Get-Location 返回当前目录对象；Set-Location 是切换目录，Resolve-Path 解析路径。"
  },
  {
    "id": "z125-windows-02",
    "platform": "windows",
    "group": "文件与目录",
    "groupId": "file",
    "prompt": "递归查找当前目录下所有 .log 文件，用哪条？",
    "options": [
      "Get-ChildItem *.log",
      "Get-ChildItem -Recurse -Filter *.log",
      "Select-String *.log",
      "Copy-Item *.log"
    ],
    "answer": 1,
    "explain": "Get-ChildItem -Recurse -Filter 会进入子目录并按扩展名过滤；不带 -Recurse 只看当前层。"
  },
  {
    "id": "z125-windows-03",
    "platform": "windows",
    "group": "查看与文本",
    "groupId": "view",
    "prompt": "只查看 app.log 的最后 20 行，用哪条？",
    "options": [
      "Get-Content app.log -Head 20",
      "Get-Content app.log -Tail 20",
      "Set-Content app.log -Tail 20",
      "Out-File app.log -Tail 20"
    ],
    "answer": 1,
    "explain": "Get-Content -Tail 20 读取末尾 20 行；-Head 读开头，Set-Content/Out-File 是写入。"
  },
  {
    "id": "z125-windows-04",
    "platform": "windows",
    "group": "权限与账号",
    "groupId": "perm",
    "prompt": "查看文件或目录当前的 ACL 权限，用哪条？",
    "options": [
      "Get-Acl .\\data",
      "Set-Acl .\\data",
      "icacls .\\data /grant Everyone:F",
      "Get-Item .\\data"
    ],
    "answer": 0,
    "explain": "Get-Acl 读取访问控制列表；Set-Acl 是写入，icacls /grant 会修改权限。"
  },
  {
    "id": "z125-windows-05",
    "platform": "windows",
    "group": "进程与系统",
    "groupId": "proc",
    "prompt": "按进程名停止所有 notepad 进程，用哪条？",
    "options": [
      "Stop-Process -Name notepad",
      "Start-Process notepad",
      "Get-Process notepad",
      "Wait-Process notepad"
    ],
    "answer": 0,
    "explain": "Stop-Process -Name 按名称终止进程；Get-Process 只查看，Start-Process 是启动。"
  },
  {
    "id": "z125-windows-06",
    "platform": "windows",
    "group": "网络与远程",
    "groupId": "net",
    "prompt": "测试到 example.com 的 443 端口是否可连接，用哪条？",
    "options": [
      "Test-Connection example.com",
      "Test-NetConnection example.com -Port 443",
      "Resolve-DnsName example.com",
      "Get-NetTCPConnection -RemotePort 443"
    ],
    "answer": 1,
    "explain": "Test-NetConnection -Port 会发起 TCP 连接测试；Test-Connection 只做 ICMP ping。"
  },
  {
    "id": "z125-windows-07",
    "platform": "windows",
    "group": "开发与版本控制",
    "groupId": "dev",
    "prompt": "列出本机安装的 .NET SDK 版本，用哪条？",
    "options": [
      "dotnet --info",
      "dotnet --list-sdks",
      "dotnet build",
      "nuget list"
    ],
    "answer": 1,
    "explain": "dotnet --list-sdks 专门列出 SDK；--info 显示整体环境信息，包含但不限于 SDK 列表。"
  },
  {
    "id": "z125-windows-08",
    "platform": "windows",
    "group": "包管理与运行时",
    "groupId": "pkg",
    "prompt": "用 winget 查看本机已安装的软件，用哪条？",
    "options": [
      "winget search",
      "winget list",
      "winget install",
      "Get-Package"
    ],
    "answer": 1,
    "explain": "winget list 列出已安装；winget search 搜索源，install 安装，Get-Package 属于 PackageManagement。"
  },
  {
    "id": "z125-windows-09",
    "platform": "windows",
    "group": "磁盘与归档",
    "groupId": "disk",
    "prompt": "查看所有卷的剩余空间和文件系统类型，用哪条？",
    "options": [
      "Get-Disk",
      "Get-Partition",
      "Get-Volume",
      "Format-Volume"
    ],
    "answer": 2,
    "explain": "Get-Volume 返回卷的空间、文件系统和健康状态；Get-Disk/Get-Partition 更偏底层结构。"
  },
  {
    "id": "z125-windows-10",
    "platform": "windows",
    "group": "安全与加密",
    "groupId": "sec",
    "prompt": "把当前用户证书存储中的一张证书导出为文件，用哪条？",
    "options": [
      "Export-Certificate -Cert $cert -FilePath out.cer",
      "Import-Certificate -FilePath out.cer",
      "New-SelfSignedCertificate -DnsName example.com",
      "Get-Credential"
    ],
    "answer": 0,
    "explain": "Export-Certificate 负责导出；Import 是导入，New-SelfSignedCertificate 是新建自签名证书。"
  }
]);
