/* z146 · 终端题库 75 -> 1000：925 道选项重排变式。 */
window.TERMINAL_QUIZ.questions = (window.TERMINAL_QUIZ.questions || []).concat([
  {
    "id": "z146-terminal-macos-001",
    "platform": "macos",
    "group": "基础与导航",
    "groupId": "nav",
    "prompt": "在 zsh 里，想把 Ctrl-R 改成按当前输入前缀搜索历史，应该执行哪条？（变式 1）",
    "options": [
      "setopt hist_ignore_all_dups",
      "bind -x '\"\\C-r\": history-search-backward'",
      "stty -ixon",
      "bindkey '^R' history-search-backward"
    ],
    "answer": 3,
    "explain": "zsh 用 bindkey 管理键位；bind -x 属于 bash。history-search-backward 会按已输入前缀搜索历史。"
  },
  {
    "id": "z146-terminal-macos-002",
    "platform": "macos",
    "group": "文件与目录",
    "groupId": "file",
    "prompt": "需要让两个进程通过一条命名管道传递数据，第一步创建 FIFO，用哪条？（变式 1）",
    "options": [
      "mkfile 1m /tmp/myfifo",
      "mkfifo /tmp/myfifo",
      "touch /tmp/myfifo",
      "ln -s /tmp/myfifo /tmp/fifo-link"
    ],
    "answer": 1,
    "explain": "mkfifo 创建 FIFO 特殊文件。touch 只创建普通空文件，ln -s 是符号链接，mkfile 创建的是普通文件。"
  },
  {
    "id": "z146-terminal-macos-003",
    "platform": "macos",
    "group": "查看与文本",
    "groupId": "view",
    "prompt": "日志追加得很快，你想从最后一行往上倒着查看完整 app.log，用哪条？（变式 1）",
    "options": [
      "head -n 5 app.log",
      "tac app.log",
      "tail -f app.log",
      "less +F app.log"
    ],
    "answer": 1,
    "explain": "tac 按行倒序输出，适合先看最新日志；tail -f 会持续追踪，less +F 也是追踪模式，都不是倒序查看完整文件。"
  },
  {
    "id": "z146-terminal-macos-004",
    "platform": "macos",
    "group": "权限与账号",
    "groupId": "perm",
    "prompt": "macOS 上把当前用户的默认登录 Shell 改成 /bin/zsh，用哪条？（变式 1）",
    "options": [
      "chsh -s /bin/zsh",
      "sudo passwd -s /bin/zsh",
      "usermod -s /bin/zsh $USER",
      "dscl . -create /Users/$USER shell /bin/zsh"
    ],
    "answer": 0,
    "explain": "chsh 修改登录 Shell；目标必须出现在 /etc/shells。macOS 没有 Linux 的 usermod，dscl 的字段名也不是 shell。"
  },
  {
    "id": "z146-terminal-macos-005",
    "platform": "macos",
    "group": "进程与系统",
    "groupId": "proc",
    "prompt": "某个进程 PID 1234 卡住，想采样 5 秒看调用栈，用哪条？（变式 1）",
    "options": [
      "kill -INFO 1234",
      "ps -p 1234",
      "top -pid 1234",
      "sample 1234 5 -file /tmp/sample.txt"
    ],
    "answer": 3,
    "explain": "sample 会对进程做短时间采样并输出调用栈；ps 和 top 只能看快照，kill -INFO 不会生成调用栈报告。"
  },
  {
    "id": "z146-terminal-macos-006",
    "platform": "macos",
    "group": "网络与远程",
    "groupId": "net",
    "prompt": "想在 Mac 上浏览局域网 _http._tcp 的 Bonjour 服务，用哪条？（变式 1）",
    "options": [
      "mdfind _http._tcp",
      "arp -a",
      "networksetup -listallnetworkservices",
      "dns-sd -B _http._tcp"
    ],
    "answer": 3,
    "explain": "dns-sd -B 浏览 mDNS/Bonjour 服务实例；mdfind 是 Spotlight 搜索，networksetup 管理网络服务，arp 看邻居缓存。"
  },
  {
    "id": "z146-terminal-macos-007",
    "platform": "macos",
    "group": "开发与版本控制",
    "groupId": "dev",
    "prompt": "把单文件 hello.swift 编译成名为 hello 的可执行文件，用哪条？（变式 1）",
    "options": [
      "swiftc hello.swift -o hello",
      "clang hello.swift -o hello",
      "xcodebuild -scheme hello",
      "swift build hello.swift"
    ],
    "answer": 0,
    "explain": "swiftc 直接编译 Swift 源文件，-o 指定输出名。swift build 面向 Swift Package，xcodebuild 面向 Xcode 工程，clang 不能编译 Swift。"
  },
  {
    "id": "z146-terminal-macos-008",
    "platform": "macos",
    "group": "包管理与运行时",
    "groupId": "pkg",
    "prompt": "查看 Homebrew 管理的后台服务及运行状态，用哪条？（变式 1）",
    "options": [
      "launchctl list",
      "brew services list",
      "brew doctor",
      "brew list"
    ],
    "answer": 1,
    "explain": "brew services list 专门列出由 Homebrew 管理的 launchd 服务；brew list 列已安装包，brew doctor 做环境体检。"
  },
  {
    "id": "z146-terminal-macos-009",
    "platform": "macos",
    "group": "磁盘与归档",
    "groupId": "disk",
    "prompt": "查看 APFS 容器、卷和角色的层级关系，用哪条？（变式 1）",
    "options": [
      "df -h",
      "mount",
      "diskutil list",
      "diskutil apfs list"
    ],
    "answer": 3,
    "explain": "diskutil apfs list 会展示 APFS 容器与卷的关系；diskutil list 只看分区概览，df 和 mount 不展示 APFS 层级。"
  },
  {
    "id": "z146-terminal-macos-010",
    "platform": "macos",
    "group": "安全与加密",
    "groupId": "sec",
    "prompt": "App 已完成公证，想把公证票据附加到 MyApp.app，用哪条？（变式 1）",
    "options": [
      "notarytool submit MyApp.app",
      "stapler staple MyApp.app",
      "codesign --deep -s 'Developer ID' MyApp.app",
      "spctl --add MyApp.app"
    ],
    "answer": 1,
    "explain": "stapler staple 把已获取的公证票据附加到 App；codesign 负责签名，spctl 管评估策略，notarytool 负责提交公证。"
  },
  {
    "id": "z146-terminal-macos-011",
    "platform": "macos",
    "group": "容器与云",
    "groupId": "container",
    "prompt": "在 Apple Silicon Mac 上启动 Colima 的 Linux 容器虚拟机，用哪条？（变式 1）",
    "options": [
      "multipass launch",
      "docker desktop start",
      "limactl start default",
      "colima start"
    ],
    "answer": 3,
    "explain": "colima start 启动 Colima 管理的 Lima 虚拟机；limactl 是底层工具，Docker Desktop 是另一套产品。"
  },
  {
    "id": "z146-terminal-macos-012",
    "platform": "macos",
    "group": "多媒体与文档",
    "groupId": "media",
    "prompt": "把包含多尺寸 PNG 的 MyIcon.iconset 目录打包成 .icns，用哪条？（变式 1）",
    "options": [
      "assetutil --icns MyIcon.iconset",
      "iconutil -c icns MyIcon.iconset",
      "sips -s format icns MyIcon.iconset",
      "png2icns MyIcon.iconset"
    ],
    "answer": 1,
    "explain": "iconutil -c icns 专门把 iconset 目录转成 icns；sips 主要处理单张位图，命名和尺寸规则要由 iconset 保证。"
  },
  {
    "id": "z146-terminal-macos-013",
    "platform": "macos",
    "group": "平台专属",
    "groupId": "os",
    "prompt": "读取当前 Mac 的 NVRAM 启动参数 boot-args，用哪条？（变式 1）",
    "options": [
      "nvram boot-args",
      "system_profiler SPHardwareDataType",
      "defaults read boot-args",
      "pmset -g"
    ],
    "answer": 0,
    "explain": "nvram 直接读取固件 NVRAM 变量；defaults 读用户偏好，pmset 管电源，system_profiler 看硬件概览。"
  },
  {
    "id": "z146-terminal-macos-014",
    "platform": "macos",
    "group": "别名与符号",
    "groupId": "alias",
    "prompt": "在 zsh 中列出 PATH 里所有名为 python3 的匹配项，用哪条？（变式 1）",
    "options": [
      "whereis python3",
      "which python3",
      "command -v python3",
      "whence -a python3"
    ],
    "answer": 3,
    "explain": "whence -a 会列出所有匹配项；which 和 command -v 通常只给第一个，whereis 查的是文档和源码位置。"
  },
  {
    "id": "z146-terminal-macos-015",
    "platform": "macos",
    "group": "其他工具",
    "groupId": "other",
    "prompt": "只想筛出 app.log 中包含 ERROR 的行，以下哪条 Perl 单行命令正确？（变式 1）",
    "options": [
      "perl -pe 's/ERROR//' app.log",
      "perl -ne 'print unless /ERROR/' app.log",
      "perl -ne 'print if /ERROR/' app.log",
      "perl -e 'print ERROR' app.log"
    ],
    "answer": 2,
    "explain": "-n 逐行循环，-e 执行代码，print if /ERROR/ 只输出匹配行；-p 会自动打印所有行，unless 反而排除了 ERROR。"
  },
  {
    "id": "z146-terminal-macos-016",
    "platform": "macos",
    "group": "基础与导航",
    "groupId": "nav",
    "prompt": "在 macOS 终端里，想打印当前工作目录的绝对路径，最直接的是哪条？（变式 1）",
    "options": [
      "cd .",
      "open .",
      "pwd",
      "ls -d"
    ],
    "answer": 2,
    "explain": "pwd 输出当前目录的绝对路径；cd . 不改变目录，ls -d 和 open . 也不会打印路径。"
  },
  {
    "id": "z146-terminal-macos-017",
    "platform": "macos",
    "group": "文件与目录",
    "groupId": "file",
    "prompt": "要一次性创建 a/b/c 这种多层目录，且父目录不存在也不要报错，用哪条？（变式 1）",
    "options": [
      "mkdir -p a/b/c",
      "cp -r a/b/c",
      "mkdir a/b/c",
      "touch -p a/b/c"
    ],
    "answer": 0,
    "explain": "mkdir -p 会逐级创建缺失的父目录；不带 -p 时父目录不存在会失败。"
  },
  {
    "id": "z146-terminal-macos-018",
    "platform": "macos",
    "group": "查看与文本",
    "groupId": "view",
    "prompt": "只想查看 app.log 的前 20 行，用哪条最合适？（变式 1）",
    "options": [
      "head -n 20 app.log",
      "cat app.log",
      "tail -n 20 app.log",
      "sed -n '20p' app.log"
    ],
    "answer": 0,
    "explain": "head -n 20 显示前 20 行；tail 显示末尾，sed 的 20p 只打印第 20 行。"
  },
  {
    "id": "z146-terminal-macos-019",
    "platform": "macos",
    "group": "权限与账号",
    "groupId": "perm",
    "prompt": "要让 deploy.sh 获得执行权限，同时不改动其他权限位，用哪条？（变式 1）",
    "options": [
      "chmod -x deploy.sh",
      "chown +x deploy.sh",
      "chmod 777 deploy.sh",
      "chmod +x deploy.sh"
    ],
    "answer": 3,
    "explain": "chmod +x 只添加执行位；777 会放开所有权限，-x 反而移除执行位。"
  },
  {
    "id": "z146-terminal-macos-020",
    "platform": "macos",
    "group": "进程与系统",
    "groupId": "proc",
    "prompt": "想按完整命令行查找正在运行的 nginx 进程并显示 PID，用哪条？（变式 1）",
    "options": [
      "pkill nginx",
      "launchctl list nginx",
      "pgrep -fl nginx",
      "killall -0 nginx"
    ],
    "answer": 2,
    "explain": "pgrep -fl 同时匹配完整命令行并输出 PID 和命令行；pkill 会终止进程而不是只查看。"
  },
  {
    "id": "z146-terminal-macos-021",
    "platform": "macos",
    "group": "网络与远程",
    "groupId": "net",
    "prompt": "查看本机所有 TCP 监听端口及其对应进程，macOS 上常用哪条？（变式 1）",
    "options": [
      "netstat -an",
      "scutil --dns",
      "ifconfig",
      "sudo lsof -nP -iTCP -sTCP:LISTEN"
    ],
    "answer": 3,
    "explain": "lsof 的 -iTCP -sTCP:LISTEN 可以列出监听套接字和进程；ifconfig 只看网卡，netstat 不显示进程。"
  },
  {
    "id": "z146-terminal-macos-022",
    "platform": "macos",
    "group": "开发与版本控制",
    "groupId": "dev",
    "prompt": "想确认当前命令行实际使用的是哪一个 Xcode 开发者目录，用哪条？（变式 1）",
    "options": [
      "xcodebuild -version",
      "xcrun --sdk iphoneos --show-sdk-path",
      "xcode-select -p",
      "swift --version"
    ],
    "answer": 2,
    "explain": "xcode-select -p 打印当前 developer 目录；xcodebuild -version 只显示版本，不显示选中的路径。"
  },
  {
    "id": "z146-terminal-macos-023",
    "platform": "macos",
    "group": "包管理与运行时",
    "groupId": "pkg",
    "prompt": "列出 Homebrew 当前注册的服务及其运行状态，用哪条？（变式 1）",
    "options": [
      "brew services list",
      "launchctl list",
      "brew list",
      "brew doctor"
    ],
    "answer": 0,
    "explain": "brew services list 专门列出由 Homebrew 管理的服务；brew list 列出已安装包。"
  },
  {
    "id": "z146-terminal-macos-024",
    "platform": "macos",
    "group": "磁盘与归档",
    "groupId": "disk",
    "prompt": "用人类可读单位查看各卷的总容量和剩余空间，用哪条？（变式 1）",
    "options": [
      "du -sh",
      "lsblk",
      "df -h",
      "diskutil list"
    ],
    "answer": 2,
    "explain": "df -h 按 GB/MB 显示文件系统空间；du 统计目录占用，diskutil list 只列分区结构。"
  },
  {
    "id": "z146-terminal-macos-025",
    "platform": "macos",
    "group": "安全与加密",
    "groupId": "sec",
    "prompt": "验证一个 .app 的代码签名是否完整有效，用哪条？（变式 1）",
    "options": [
      "spctl --master-disable",
      "security find-identity -v -p codesigning",
      "codesign --verify --deep --strict Foo.app",
      "xattr -d com.apple.quarantine Foo.app"
    ],
    "answer": 2,
    "explain": "codesign --verify 检查签名；spctl 管 Gatekeeper 策略，xattr 只是去隔离属性。"
  },
  {
    "id": "z146-terminal-macos-026",
    "platform": "macos",
    "group": "基础与导航",
    "groupId": "nav",
    "prompt": "在 zsh 里，想把 Ctrl-R 改成按当前输入前缀搜索历史，应该执行哪条？（变式 2）",
    "options": [
      "bindkey '^R' history-search-backward",
      "bind -x '\"\\C-r\": history-search-backward'",
      "setopt hist_ignore_all_dups",
      "stty -ixon"
    ],
    "answer": 0,
    "explain": "zsh 用 bindkey 管理键位；bind -x 属于 bash。history-search-backward 会按已输入前缀搜索历史。"
  },
  {
    "id": "z146-terminal-macos-027",
    "platform": "macos",
    "group": "文件与目录",
    "groupId": "file",
    "prompt": "需要让两个进程通过一条命名管道传递数据，第一步创建 FIFO，用哪条？（变式 2）",
    "options": [
      "ln -s /tmp/myfifo /tmp/fifo-link",
      "mkfifo /tmp/myfifo",
      "mkfile 1m /tmp/myfifo",
      "touch /tmp/myfifo"
    ],
    "answer": 1,
    "explain": "mkfifo 创建 FIFO 特殊文件。touch 只创建普通空文件，ln -s 是符号链接，mkfile 创建的是普通文件。"
  },
  {
    "id": "z146-terminal-macos-028",
    "platform": "macos",
    "group": "查看与文本",
    "groupId": "view",
    "prompt": "日志追加得很快，你想从最后一行往上倒着查看完整 app.log，用哪条？（变式 2）",
    "options": [
      "head -n 5 app.log",
      "less +F app.log",
      "tail -f app.log",
      "tac app.log"
    ],
    "answer": 3,
    "explain": "tac 按行倒序输出，适合先看最新日志；tail -f 会持续追踪，less +F 也是追踪模式，都不是倒序查看完整文件。"
  },
  {
    "id": "z146-terminal-macos-029",
    "platform": "macos",
    "group": "权限与账号",
    "groupId": "perm",
    "prompt": "macOS 上把当前用户的默认登录 Shell 改成 /bin/zsh，用哪条？（变式 2）",
    "options": [
      "sudo passwd -s /bin/zsh",
      "dscl . -create /Users/$USER shell /bin/zsh",
      "chsh -s /bin/zsh",
      "usermod -s /bin/zsh $USER"
    ],
    "answer": 2,
    "explain": "chsh 修改登录 Shell；目标必须出现在 /etc/shells。macOS 没有 Linux 的 usermod，dscl 的字段名也不是 shell。"
  },
  {
    "id": "z146-terminal-macos-030",
    "platform": "macos",
    "group": "进程与系统",
    "groupId": "proc",
    "prompt": "某个进程 PID 1234 卡住，想采样 5 秒看调用栈，用哪条？（变式 2）",
    "options": [
      "sample 1234 5 -file /tmp/sample.txt",
      "ps -p 1234",
      "kill -INFO 1234",
      "top -pid 1234"
    ],
    "answer": 0,
    "explain": "sample 会对进程做短时间采样并输出调用栈；ps 和 top 只能看快照，kill -INFO 不会生成调用栈报告。"
  },
  {
    "id": "z146-terminal-macos-031",
    "platform": "macos",
    "group": "网络与远程",
    "groupId": "net",
    "prompt": "想在 Mac 上浏览局域网 _http._tcp 的 Bonjour 服务，用哪条？（变式 2）",
    "options": [
      "dns-sd -B _http._tcp",
      "networksetup -listallnetworkservices",
      "mdfind _http._tcp",
      "arp -a"
    ],
    "answer": 0,
    "explain": "dns-sd -B 浏览 mDNS/Bonjour 服务实例；mdfind 是 Spotlight 搜索，networksetup 管理网络服务，arp 看邻居缓存。"
  },
  {
    "id": "z146-terminal-macos-032",
    "platform": "macos",
    "group": "开发与版本控制",
    "groupId": "dev",
    "prompt": "把单文件 hello.swift 编译成名为 hello 的可执行文件，用哪条？（变式 2）",
    "options": [
      "swift build hello.swift",
      "xcodebuild -scheme hello",
      "swiftc hello.swift -o hello",
      "clang hello.swift -o hello"
    ],
    "answer": 2,
    "explain": "swiftc 直接编译 Swift 源文件，-o 指定输出名。swift build 面向 Swift Package，xcodebuild 面向 Xcode 工程，clang 不能编译 Swift。"
  },
  {
    "id": "z146-terminal-macos-033",
    "platform": "macos",
    "group": "包管理与运行时",
    "groupId": "pkg",
    "prompt": "查看 Homebrew 管理的后台服务及运行状态，用哪条？（变式 2）",
    "options": [
      "brew services list",
      "brew list",
      "brew doctor",
      "launchctl list"
    ],
    "answer": 0,
    "explain": "brew services list 专门列出由 Homebrew 管理的 launchd 服务；brew list 列已安装包，brew doctor 做环境体检。"
  },
  {
    "id": "z146-terminal-macos-034",
    "platform": "macos",
    "group": "磁盘与归档",
    "groupId": "disk",
    "prompt": "查看 APFS 容器、卷和角色的层级关系，用哪条？（变式 2）",
    "options": [
      "mount",
      "diskutil apfs list",
      "df -h",
      "diskutil list"
    ],
    "answer": 1,
    "explain": "diskutil apfs list 会展示 APFS 容器与卷的关系；diskutil list 只看分区概览，df 和 mount 不展示 APFS 层级。"
  },
  {
    "id": "z146-terminal-macos-035",
    "platform": "macos",
    "group": "安全与加密",
    "groupId": "sec",
    "prompt": "App 已完成公证，想把公证票据附加到 MyApp.app，用哪条？（变式 2）",
    "options": [
      "spctl --add MyApp.app",
      "stapler staple MyApp.app",
      "notarytool submit MyApp.app",
      "codesign --deep -s 'Developer ID' MyApp.app"
    ],
    "answer": 1,
    "explain": "stapler staple 把已获取的公证票据附加到 App；codesign 负责签名，spctl 管评估策略，notarytool 负责提交公证。"
  },
  {
    "id": "z146-terminal-macos-036",
    "platform": "macos",
    "group": "容器与云",
    "groupId": "container",
    "prompt": "在 Apple Silicon Mac 上启动 Colima 的 Linux 容器虚拟机，用哪条？（变式 2）",
    "options": [
      "multipass launch",
      "docker desktop start",
      "limactl start default",
      "colima start"
    ],
    "answer": 3,
    "explain": "colima start 启动 Colima 管理的 Lima 虚拟机；limactl 是底层工具，Docker Desktop 是另一套产品。"
  },
  {
    "id": "z146-terminal-macos-037",
    "platform": "macos",
    "group": "多媒体与文档",
    "groupId": "media",
    "prompt": "把包含多尺寸 PNG 的 MyIcon.iconset 目录打包成 .icns，用哪条？（变式 2）",
    "options": [
      "iconutil -c icns MyIcon.iconset",
      "png2icns MyIcon.iconset",
      "sips -s format icns MyIcon.iconset",
      "assetutil --icns MyIcon.iconset"
    ],
    "answer": 0,
    "explain": "iconutil -c icns 专门把 iconset 目录转成 icns；sips 主要处理单张位图，命名和尺寸规则要由 iconset 保证。"
  },
  {
    "id": "z146-terminal-macos-038",
    "platform": "macos",
    "group": "平台专属",
    "groupId": "os",
    "prompt": "读取当前 Mac 的 NVRAM 启动参数 boot-args，用哪条？（变式 2）",
    "options": [
      "nvram boot-args",
      "pmset -g",
      "defaults read boot-args",
      "system_profiler SPHardwareDataType"
    ],
    "answer": 0,
    "explain": "nvram 直接读取固件 NVRAM 变量；defaults 读用户偏好，pmset 管电源，system_profiler 看硬件概览。"
  },
  {
    "id": "z146-terminal-macos-039",
    "platform": "macos",
    "group": "别名与符号",
    "groupId": "alias",
    "prompt": "在 zsh 中列出 PATH 里所有名为 python3 的匹配项，用哪条？（变式 2）",
    "options": [
      "which python3",
      "command -v python3",
      "whence -a python3",
      "whereis python3"
    ],
    "answer": 2,
    "explain": "whence -a 会列出所有匹配项；which 和 command -v 通常只给第一个，whereis 查的是文档和源码位置。"
  },
  {
    "id": "z146-terminal-macos-040",
    "platform": "macos",
    "group": "其他工具",
    "groupId": "other",
    "prompt": "只想筛出 app.log 中包含 ERROR 的行，以下哪条 Perl 单行命令正确？（变式 2）",
    "options": [
      "perl -e 'print ERROR' app.log",
      "perl -ne 'print if /ERROR/' app.log",
      "perl -pe 's/ERROR//' app.log",
      "perl -ne 'print unless /ERROR/' app.log"
    ],
    "answer": 1,
    "explain": "-n 逐行循环，-e 执行代码，print if /ERROR/ 只输出匹配行；-p 会自动打印所有行，unless 反而排除了 ERROR。"
  },
  {
    "id": "z146-terminal-macos-041",
    "platform": "macos",
    "group": "基础与导航",
    "groupId": "nav",
    "prompt": "在 macOS 终端里，想打印当前工作目录的绝对路径，最直接的是哪条？（变式 2）",
    "options": [
      "open .",
      "ls -d",
      "cd .",
      "pwd"
    ],
    "answer": 3,
    "explain": "pwd 输出当前目录的绝对路径；cd . 不改变目录，ls -d 和 open . 也不会打印路径。"
  },
  {
    "id": "z146-terminal-macos-042",
    "platform": "macos",
    "group": "文件与目录",
    "groupId": "file",
    "prompt": "要一次性创建 a/b/c 这种多层目录，且父目录不存在也不要报错，用哪条？（变式 2）",
    "options": [
      "cp -r a/b/c",
      "touch -p a/b/c",
      "mkdir -p a/b/c",
      "mkdir a/b/c"
    ],
    "answer": 2,
    "explain": "mkdir -p 会逐级创建缺失的父目录；不带 -p 时父目录不存在会失败。"
  },
  {
    "id": "z146-terminal-macos-043",
    "platform": "macos",
    "group": "查看与文本",
    "groupId": "view",
    "prompt": "只想查看 app.log 的前 20 行，用哪条最合适？（变式 2）",
    "options": [
      "cat app.log",
      "sed -n '20p' app.log",
      "head -n 20 app.log",
      "tail -n 20 app.log"
    ],
    "answer": 2,
    "explain": "head -n 20 显示前 20 行；tail 显示末尾，sed 的 20p 只打印第 20 行。"
  },
  {
    "id": "z146-terminal-macos-044",
    "platform": "macos",
    "group": "权限与账号",
    "groupId": "perm",
    "prompt": "要让 deploy.sh 获得执行权限，同时不改动其他权限位，用哪条？（变式 2）",
    "options": [
      "chown +x deploy.sh",
      "chmod +x deploy.sh",
      "chmod -x deploy.sh",
      "chmod 777 deploy.sh"
    ],
    "answer": 1,
    "explain": "chmod +x 只添加执行位；777 会放开所有权限，-x 反而移除执行位。"
  },
  {
    "id": "z146-terminal-macos-045",
    "platform": "macos",
    "group": "进程与系统",
    "groupId": "proc",
    "prompt": "想按完整命令行查找正在运行的 nginx 进程并显示 PID，用哪条？（变式 2）",
    "options": [
      "launchctl list nginx",
      "killall -0 nginx",
      "pkill nginx",
      "pgrep -fl nginx"
    ],
    "answer": 3,
    "explain": "pgrep -fl 同时匹配完整命令行并输出 PID 和命令行；pkill 会终止进程而不是只查看。"
  },
  {
    "id": "z146-terminal-macos-046",
    "platform": "macos",
    "group": "网络与远程",
    "groupId": "net",
    "prompt": "查看本机所有 TCP 监听端口及其对应进程，macOS 上常用哪条？（变式 2）",
    "options": [
      "scutil --dns",
      "sudo lsof -nP -iTCP -sTCP:LISTEN",
      "netstat -an",
      "ifconfig"
    ],
    "answer": 1,
    "explain": "lsof 的 -iTCP -sTCP:LISTEN 可以列出监听套接字和进程；ifconfig 只看网卡，netstat 不显示进程。"
  },
  {
    "id": "z146-terminal-macos-047",
    "platform": "macos",
    "group": "开发与版本控制",
    "groupId": "dev",
    "prompt": "想确认当前命令行实际使用的是哪一个 Xcode 开发者目录，用哪条？（变式 2）",
    "options": [
      "xcrun --sdk iphoneos --show-sdk-path",
      "swift --version",
      "xcodebuild -version",
      "xcode-select -p"
    ],
    "answer": 3,
    "explain": "xcode-select -p 打印当前 developer 目录；xcodebuild -version 只显示版本，不显示选中的路径。"
  },
  {
    "id": "z146-terminal-macos-048",
    "platform": "macos",
    "group": "包管理与运行时",
    "groupId": "pkg",
    "prompt": "列出 Homebrew 当前注册的服务及其运行状态，用哪条？（变式 2）",
    "options": [
      "launchctl list",
      "brew doctor",
      "brew services list",
      "brew list"
    ],
    "answer": 2,
    "explain": "brew services list 专门列出由 Homebrew 管理的服务；brew list 列出已安装包。"
  },
  {
    "id": "z146-terminal-macos-049",
    "platform": "macos",
    "group": "磁盘与归档",
    "groupId": "disk",
    "prompt": "用人类可读单位查看各卷的总容量和剩余空间，用哪条？（变式 2）",
    "options": [
      "lsblk",
      "diskutil list",
      "du -sh",
      "df -h"
    ],
    "answer": 3,
    "explain": "df -h 按 GB/MB 显示文件系统空间；du 统计目录占用，diskutil list 只列分区结构。"
  },
  {
    "id": "z146-terminal-macos-050",
    "platform": "macos",
    "group": "安全与加密",
    "groupId": "sec",
    "prompt": "验证一个 .app 的代码签名是否完整有效，用哪条？（变式 2）",
    "options": [
      "security find-identity -v -p codesigning",
      "xattr -d com.apple.quarantine Foo.app",
      "spctl --master-disable",
      "codesign --verify --deep --strict Foo.app"
    ],
    "answer": 3,
    "explain": "codesign --verify 检查签名；spctl 管 Gatekeeper 策略，xattr 只是去隔离属性。"
  },
  {
    "id": "z146-terminal-macos-051",
    "platform": "macos",
    "group": "基础与导航",
    "groupId": "nav",
    "prompt": "在 zsh 里，想把 Ctrl-R 改成按当前输入前缀搜索历史，应该执行哪条？（变式 3）",
    "options": [
      "bindkey '^R' history-search-backward",
      "bind -x '\"\\C-r\": history-search-backward'",
      "stty -ixon",
      "setopt hist_ignore_all_dups"
    ],
    "answer": 0,
    "explain": "zsh 用 bindkey 管理键位；bind -x 属于 bash。history-search-backward 会按已输入前缀搜索历史。"
  },
  {
    "id": "z146-terminal-macos-052",
    "platform": "macos",
    "group": "文件与目录",
    "groupId": "file",
    "prompt": "需要让两个进程通过一条命名管道传递数据，第一步创建 FIFO，用哪条？（变式 3）",
    "options": [
      "ln -s /tmp/myfifo /tmp/fifo-link",
      "mkfifo /tmp/myfifo",
      "touch /tmp/myfifo",
      "mkfile 1m /tmp/myfifo"
    ],
    "answer": 1,
    "explain": "mkfifo 创建 FIFO 特殊文件。touch 只创建普通空文件，ln -s 是符号链接，mkfile 创建的是普通文件。"
  },
  {
    "id": "z146-terminal-macos-053",
    "platform": "macos",
    "group": "查看与文本",
    "groupId": "view",
    "prompt": "日志追加得很快，你想从最后一行往上倒着查看完整 app.log，用哪条？（变式 3）",
    "options": [
      "less +F app.log",
      "tac app.log",
      "head -n 5 app.log",
      "tail -f app.log"
    ],
    "answer": 1,
    "explain": "tac 按行倒序输出，适合先看最新日志；tail -f 会持续追踪，less +F 也是追踪模式，都不是倒序查看完整文件。"
  },
  {
    "id": "z146-terminal-macos-054",
    "platform": "macos",
    "group": "权限与账号",
    "groupId": "perm",
    "prompt": "macOS 上把当前用户的默认登录 Shell 改成 /bin/zsh，用哪条？（变式 3）",
    "options": [
      "usermod -s /bin/zsh $USER",
      "sudo passwd -s /bin/zsh",
      "dscl . -create /Users/$USER shell /bin/zsh",
      "chsh -s /bin/zsh"
    ],
    "answer": 3,
    "explain": "chsh 修改登录 Shell；目标必须出现在 /etc/shells。macOS 没有 Linux 的 usermod，dscl 的字段名也不是 shell。"
  },
  {
    "id": "z146-terminal-macos-055",
    "platform": "macos",
    "group": "进程与系统",
    "groupId": "proc",
    "prompt": "某个进程 PID 1234 卡住，想采样 5 秒看调用栈，用哪条？（变式 3）",
    "options": [
      "sample 1234 5 -file /tmp/sample.txt",
      "ps -p 1234",
      "top -pid 1234",
      "kill -INFO 1234"
    ],
    "answer": 0,
    "explain": "sample 会对进程做短时间采样并输出调用栈；ps 和 top 只能看快照，kill -INFO 不会生成调用栈报告。"
  },
  {
    "id": "z146-terminal-macos-056",
    "platform": "macos",
    "group": "网络与远程",
    "groupId": "net",
    "prompt": "想在 Mac 上浏览局域网 _http._tcp 的 Bonjour 服务，用哪条？（变式 3）",
    "options": [
      "networksetup -listallnetworkservices",
      "mdfind _http._tcp",
      "arp -a",
      "dns-sd -B _http._tcp"
    ],
    "answer": 3,
    "explain": "dns-sd -B 浏览 mDNS/Bonjour 服务实例；mdfind 是 Spotlight 搜索，networksetup 管理网络服务，arp 看邻居缓存。"
  },
  {
    "id": "z146-terminal-macos-057",
    "platform": "macos",
    "group": "开发与版本控制",
    "groupId": "dev",
    "prompt": "把单文件 hello.swift 编译成名为 hello 的可执行文件，用哪条？（变式 3）",
    "options": [
      "xcodebuild -scheme hello",
      "swiftc hello.swift -o hello",
      "clang hello.swift -o hello",
      "swift build hello.swift"
    ],
    "answer": 1,
    "explain": "swiftc 直接编译 Swift 源文件，-o 指定输出名。swift build 面向 Swift Package，xcodebuild 面向 Xcode 工程，clang 不能编译 Swift。"
  },
  {
    "id": "z146-terminal-macos-058",
    "platform": "macos",
    "group": "包管理与运行时",
    "groupId": "pkg",
    "prompt": "查看 Homebrew 管理的后台服务及运行状态，用哪条？（变式 3）",
    "options": [
      "launchctl list",
      "brew list",
      "brew doctor",
      "brew services list"
    ],
    "answer": 3,
    "explain": "brew services list 专门列出由 Homebrew 管理的 launchd 服务；brew list 列已安装包，brew doctor 做环境体检。"
  },
  {
    "id": "z146-terminal-macos-059",
    "platform": "macos",
    "group": "磁盘与归档",
    "groupId": "disk",
    "prompt": "查看 APFS 容器、卷和角色的层级关系，用哪条？（变式 3）",
    "options": [
      "diskutil list",
      "mount",
      "diskutil apfs list",
      "df -h"
    ],
    "answer": 2,
    "explain": "diskutil apfs list 会展示 APFS 容器与卷的关系；diskutil list 只看分区概览，df 和 mount 不展示 APFS 层级。"
  },
  {
    "id": "z146-terminal-macos-060",
    "platform": "macos",
    "group": "安全与加密",
    "groupId": "sec",
    "prompt": "App 已完成公证，想把公证票据附加到 MyApp.app，用哪条？（变式 3）",
    "options": [
      "spctl --add MyApp.app",
      "stapler staple MyApp.app",
      "codesign --deep -s 'Developer ID' MyApp.app",
      "notarytool submit MyApp.app"
    ],
    "answer": 1,
    "explain": "stapler staple 把已获取的公证票据附加到 App；codesign 负责签名，spctl 管评估策略，notarytool 负责提交公证。"
  },
  {
    "id": "z146-terminal-macos-061",
    "platform": "macos",
    "group": "容器与云",
    "groupId": "container",
    "prompt": "在 Apple Silicon Mac 上启动 Colima 的 Linux 容器虚拟机，用哪条？（变式 3）",
    "options": [
      "colima start",
      "docker desktop start",
      "multipass launch",
      "limactl start default"
    ],
    "answer": 0,
    "explain": "colima start 启动 Colima 管理的 Lima 虚拟机；limactl 是底层工具，Docker Desktop 是另一套产品。"
  },
  {
    "id": "z146-terminal-macos-062",
    "platform": "macos",
    "group": "多媒体与文档",
    "groupId": "media",
    "prompt": "把包含多尺寸 PNG 的 MyIcon.iconset 目录打包成 .icns，用哪条？（变式 3）",
    "options": [
      "png2icns MyIcon.iconset",
      "iconutil -c icns MyIcon.iconset",
      "sips -s format icns MyIcon.iconset",
      "assetutil --icns MyIcon.iconset"
    ],
    "answer": 1,
    "explain": "iconutil -c icns 专门把 iconset 目录转成 icns；sips 主要处理单张位图，命名和尺寸规则要由 iconset 保证。"
  },
  {
    "id": "z146-terminal-macos-063",
    "platform": "macos",
    "group": "平台专属",
    "groupId": "os",
    "prompt": "读取当前 Mac 的 NVRAM 启动参数 boot-args，用哪条？（变式 3）",
    "options": [
      "pmset -g",
      "system_profiler SPHardwareDataType",
      "nvram boot-args",
      "defaults read boot-args"
    ],
    "answer": 2,
    "explain": "nvram 直接读取固件 NVRAM 变量；defaults 读用户偏好，pmset 管电源，system_profiler 看硬件概览。"
  },
  {
    "id": "z146-terminal-macos-064",
    "platform": "macos",
    "group": "别名与符号",
    "groupId": "alias",
    "prompt": "在 zsh 中列出 PATH 里所有名为 python3 的匹配项，用哪条？（变式 3）",
    "options": [
      "command -v python3",
      "which python3",
      "whence -a python3",
      "whereis python3"
    ],
    "answer": 2,
    "explain": "whence -a 会列出所有匹配项；which 和 command -v 通常只给第一个，whereis 查的是文档和源码位置。"
  },
  {
    "id": "z146-terminal-macos-065",
    "platform": "macos",
    "group": "其他工具",
    "groupId": "other",
    "prompt": "只想筛出 app.log 中包含 ERROR 的行，以下哪条 Perl 单行命令正确？（变式 3）",
    "options": [
      "perl -ne 'print if /ERROR/' app.log",
      "perl -pe 's/ERROR//' app.log",
      "perl -ne 'print unless /ERROR/' app.log",
      "perl -e 'print ERROR' app.log"
    ],
    "answer": 0,
    "explain": "-n 逐行循环，-e 执行代码，print if /ERROR/ 只输出匹配行；-p 会自动打印所有行，unless 反而排除了 ERROR。"
  },
  {
    "id": "z146-terminal-macos-066",
    "platform": "macos",
    "group": "基础与导航",
    "groupId": "nav",
    "prompt": "在 macOS 终端里，想打印当前工作目录的绝对路径，最直接的是哪条？（变式 3）",
    "options": [
      "pwd",
      "open .",
      "ls -d",
      "cd ."
    ],
    "answer": 0,
    "explain": "pwd 输出当前目录的绝对路径；cd . 不改变目录，ls -d 和 open . 也不会打印路径。"
  },
  {
    "id": "z146-terminal-macos-067",
    "platform": "macos",
    "group": "文件与目录",
    "groupId": "file",
    "prompt": "要一次性创建 a/b/c 这种多层目录，且父目录不存在也不要报错，用哪条？（变式 3）",
    "options": [
      "mkdir a/b/c",
      "cp -r a/b/c",
      "touch -p a/b/c",
      "mkdir -p a/b/c"
    ],
    "answer": 3,
    "explain": "mkdir -p 会逐级创建缺失的父目录；不带 -p 时父目录不存在会失败。"
  },
  {
    "id": "z146-terminal-macos-068",
    "platform": "macos",
    "group": "查看与文本",
    "groupId": "view",
    "prompt": "只想查看 app.log 的前 20 行，用哪条最合适？（变式 3）",
    "options": [
      "tail -n 20 app.log",
      "cat app.log",
      "sed -n '20p' app.log",
      "head -n 20 app.log"
    ],
    "answer": 3,
    "explain": "head -n 20 显示前 20 行；tail 显示末尾，sed 的 20p 只打印第 20 行。"
  },
  {
    "id": "z146-terminal-macos-069",
    "platform": "macos",
    "group": "权限与账号",
    "groupId": "perm",
    "prompt": "要让 deploy.sh 获得执行权限，同时不改动其他权限位，用哪条？（变式 3）",
    "options": [
      "chmod 777 deploy.sh",
      "chown +x deploy.sh",
      "chmod +x deploy.sh",
      "chmod -x deploy.sh"
    ],
    "answer": 2,
    "explain": "chmod +x 只添加执行位；777 会放开所有权限，-x 反而移除执行位。"
  },
  {
    "id": "z146-terminal-macos-070",
    "platform": "macos",
    "group": "进程与系统",
    "groupId": "proc",
    "prompt": "想按完整命令行查找正在运行的 nginx 进程并显示 PID，用哪条？（变式 3）",
    "options": [
      "pgrep -fl nginx",
      "launchctl list nginx",
      "killall -0 nginx",
      "pkill nginx"
    ],
    "answer": 0,
    "explain": "pgrep -fl 同时匹配完整命令行并输出 PID 和命令行；pkill 会终止进程而不是只查看。"
  },
  {
    "id": "z146-terminal-macos-071",
    "platform": "macos",
    "group": "网络与远程",
    "groupId": "net",
    "prompt": "查看本机所有 TCP 监听端口及其对应进程，macOS 上常用哪条？（变式 3）",
    "options": [
      "ifconfig",
      "scutil --dns",
      "sudo lsof -nP -iTCP -sTCP:LISTEN",
      "netstat -an"
    ],
    "answer": 2,
    "explain": "lsof 的 -iTCP -sTCP:LISTEN 可以列出监听套接字和进程；ifconfig 只看网卡，netstat 不显示进程。"
  },
  {
    "id": "z146-terminal-macos-072",
    "platform": "macos",
    "group": "开发与版本控制",
    "groupId": "dev",
    "prompt": "想确认当前命令行实际使用的是哪一个 Xcode 开发者目录，用哪条？（变式 3）",
    "options": [
      "xcode-select -p",
      "xcrun --sdk iphoneos --show-sdk-path",
      "swift --version",
      "xcodebuild -version"
    ],
    "answer": 0,
    "explain": "xcode-select -p 打印当前 developer 目录；xcodebuild -version 只显示版本，不显示选中的路径。"
  },
  {
    "id": "z146-terminal-macos-073",
    "platform": "macos",
    "group": "包管理与运行时",
    "groupId": "pkg",
    "prompt": "列出 Homebrew 当前注册的服务及其运行状态，用哪条？（变式 3）",
    "options": [
      "brew list",
      "launchctl list",
      "brew doctor",
      "brew services list"
    ],
    "answer": 3,
    "explain": "brew services list 专门列出由 Homebrew 管理的服务；brew list 列出已安装包。"
  },
  {
    "id": "z146-terminal-macos-074",
    "platform": "macos",
    "group": "磁盘与归档",
    "groupId": "disk",
    "prompt": "用人类可读单位查看各卷的总容量和剩余空间，用哪条？（变式 3）",
    "options": [
      "df -h",
      "lsblk",
      "diskutil list",
      "du -sh"
    ],
    "answer": 0,
    "explain": "df -h 按 GB/MB 显示文件系统空间；du 统计目录占用，diskutil list 只列分区结构。"
  },
  {
    "id": "z146-terminal-macos-075",
    "platform": "macos",
    "group": "安全与加密",
    "groupId": "sec",
    "prompt": "验证一个 .app 的代码签名是否完整有效，用哪条？（变式 3）",
    "options": [
      "codesign --verify --deep --strict Foo.app",
      "security find-identity -v -p codesigning",
      "xattr -d com.apple.quarantine Foo.app",
      "spctl --master-disable"
    ],
    "answer": 0,
    "explain": "codesign --verify 检查签名；spctl 管 Gatekeeper 策略，xattr 只是去隔离属性。"
  },
  {
    "id": "z146-terminal-macos-076",
    "platform": "macos",
    "group": "基础与导航",
    "groupId": "nav",
    "prompt": "在 zsh 里，想把 Ctrl-R 改成按当前输入前缀搜索历史，应该执行哪条？（变式 4）",
    "options": [
      "bind -x '\"\\C-r\": history-search-backward'",
      "setopt hist_ignore_all_dups",
      "stty -ixon",
      "bindkey '^R' history-search-backward"
    ],
    "answer": 3,
    "explain": "zsh 用 bindkey 管理键位；bind -x 属于 bash。history-search-backward 会按已输入前缀搜索历史。"
  },
  {
    "id": "z146-terminal-macos-077",
    "platform": "macos",
    "group": "文件与目录",
    "groupId": "file",
    "prompt": "需要让两个进程通过一条命名管道传递数据，第一步创建 FIFO，用哪条？（变式 4）",
    "options": [
      "mkfifo /tmp/myfifo",
      "mkfile 1m /tmp/myfifo",
      "touch /tmp/myfifo",
      "ln -s /tmp/myfifo /tmp/fifo-link"
    ],
    "answer": 0,
    "explain": "mkfifo 创建 FIFO 特殊文件。touch 只创建普通空文件，ln -s 是符号链接，mkfile 创建的是普通文件。"
  },
  {
    "id": "z146-terminal-macos-078",
    "platform": "macos",
    "group": "查看与文本",
    "groupId": "view",
    "prompt": "日志追加得很快，你想从最后一行往上倒着查看完整 app.log，用哪条？（变式 4）",
    "options": [
      "head -n 5 app.log",
      "tail -f app.log",
      "less +F app.log",
      "tac app.log"
    ],
    "answer": 3,
    "explain": "tac 按行倒序输出，适合先看最新日志；tail -f 会持续追踪，less +F 也是追踪模式，都不是倒序查看完整文件。"
  },
  {
    "id": "z146-terminal-macos-079",
    "platform": "macos",
    "group": "权限与账号",
    "groupId": "perm",
    "prompt": "macOS 上把当前用户的默认登录 Shell 改成 /bin/zsh，用哪条？（变式 4）",
    "options": [
      "chsh -s /bin/zsh",
      "dscl . -create /Users/$USER shell /bin/zsh",
      "sudo passwd -s /bin/zsh",
      "usermod -s /bin/zsh $USER"
    ],
    "answer": 0,
    "explain": "chsh 修改登录 Shell；目标必须出现在 /etc/shells。macOS 没有 Linux 的 usermod，dscl 的字段名也不是 shell。"
  },
  {
    "id": "z146-terminal-macos-080",
    "platform": "macos",
    "group": "进程与系统",
    "groupId": "proc",
    "prompt": "某个进程 PID 1234 卡住，想采样 5 秒看调用栈，用哪条？（变式 4）",
    "options": [
      "ps -p 1234",
      "kill -INFO 1234",
      "top -pid 1234",
      "sample 1234 5 -file /tmp/sample.txt"
    ],
    "answer": 3,
    "explain": "sample 会对进程做短时间采样并输出调用栈；ps 和 top 只能看快照，kill -INFO 不会生成调用栈报告。"
  },
  {
    "id": "z146-terminal-macos-081",
    "platform": "macos",
    "group": "网络与远程",
    "groupId": "net",
    "prompt": "想在 Mac 上浏览局域网 _http._tcp 的 Bonjour 服务，用哪条？（变式 4）",
    "options": [
      "networksetup -listallnetworkservices",
      "dns-sd -B _http._tcp",
      "arp -a",
      "mdfind _http._tcp"
    ],
    "answer": 1,
    "explain": "dns-sd -B 浏览 mDNS/Bonjour 服务实例；mdfind 是 Spotlight 搜索，networksetup 管理网络服务，arp 看邻居缓存。"
  },
  {
    "id": "z146-terminal-macos-082",
    "platform": "macos",
    "group": "开发与版本控制",
    "groupId": "dev",
    "prompt": "把单文件 hello.swift 编译成名为 hello 的可执行文件，用哪条？（变式 4）",
    "options": [
      "xcodebuild -scheme hello",
      "swift build hello.swift",
      "clang hello.swift -o hello",
      "swiftc hello.swift -o hello"
    ],
    "answer": 3,
    "explain": "swiftc 直接编译 Swift 源文件，-o 指定输出名。swift build 面向 Swift Package，xcodebuild 面向 Xcode 工程，clang 不能编译 Swift。"
  },
  {
    "id": "z146-terminal-macos-083",
    "platform": "macos",
    "group": "包管理与运行时",
    "groupId": "pkg",
    "prompt": "查看 Homebrew 管理的后台服务及运行状态，用哪条？（变式 4）",
    "options": [
      "brew list",
      "brew services list",
      "launchctl list",
      "brew doctor"
    ],
    "answer": 1,
    "explain": "brew services list 专门列出由 Homebrew 管理的 launchd 服务；brew list 列已安装包，brew doctor 做环境体检。"
  },
  {
    "id": "z146-terminal-macos-084",
    "platform": "macos",
    "group": "磁盘与归档",
    "groupId": "disk",
    "prompt": "查看 APFS 容器、卷和角色的层级关系，用哪条？（变式 4）",
    "options": [
      "df -h",
      "diskutil apfs list",
      "mount",
      "diskutil list"
    ],
    "answer": 1,
    "explain": "diskutil apfs list 会展示 APFS 容器与卷的关系；diskutil list 只看分区概览，df 和 mount 不展示 APFS 层级。"
  },
  {
    "id": "z146-terminal-macos-085",
    "platform": "macos",
    "group": "安全与加密",
    "groupId": "sec",
    "prompt": "App 已完成公证，想把公证票据附加到 MyApp.app，用哪条？（变式 4）",
    "options": [
      "stapler staple MyApp.app",
      "notarytool submit MyApp.app",
      "codesign --deep -s 'Developer ID' MyApp.app",
      "spctl --add MyApp.app"
    ],
    "answer": 0,
    "explain": "stapler staple 把已获取的公证票据附加到 App；codesign 负责签名，spctl 管评估策略，notarytool 负责提交公证。"
  },
  {
    "id": "z146-terminal-macos-086",
    "platform": "macos",
    "group": "容器与云",
    "groupId": "container",
    "prompt": "在 Apple Silicon Mac 上启动 Colima 的 Linux 容器虚拟机，用哪条？（变式 4）",
    "options": [
      "docker desktop start",
      "limactl start default",
      "colima start",
      "multipass launch"
    ],
    "answer": 2,
    "explain": "colima start 启动 Colima 管理的 Lima 虚拟机；limactl 是底层工具，Docker Desktop 是另一套产品。"
  },
  {
    "id": "z146-terminal-macos-087",
    "platform": "macos",
    "group": "多媒体与文档",
    "groupId": "media",
    "prompt": "把包含多尺寸 PNG 的 MyIcon.iconset 目录打包成 .icns，用哪条？（变式 4）",
    "options": [
      "assetutil --icns MyIcon.iconset",
      "png2icns MyIcon.iconset",
      "sips -s format icns MyIcon.iconset",
      "iconutil -c icns MyIcon.iconset"
    ],
    "answer": 3,
    "explain": "iconutil -c icns 专门把 iconset 目录转成 icns；sips 主要处理单张位图，命名和尺寸规则要由 iconset 保证。"
  },
  {
    "id": "z146-terminal-macos-088",
    "platform": "macos",
    "group": "平台专属",
    "groupId": "os",
    "prompt": "读取当前 Mac 的 NVRAM 启动参数 boot-args，用哪条？（变式 4）",
    "options": [
      "nvram boot-args",
      "defaults read boot-args",
      "pmset -g",
      "system_profiler SPHardwareDataType"
    ],
    "answer": 0,
    "explain": "nvram 直接读取固件 NVRAM 变量；defaults 读用户偏好，pmset 管电源，system_profiler 看硬件概览。"
  },
  {
    "id": "z146-terminal-macos-089",
    "platform": "macos",
    "group": "别名与符号",
    "groupId": "alias",
    "prompt": "在 zsh 中列出 PATH 里所有名为 python3 的匹配项，用哪条？（变式 4）",
    "options": [
      "whence -a python3",
      "command -v python3",
      "whereis python3",
      "which python3"
    ],
    "answer": 0,
    "explain": "whence -a 会列出所有匹配项；which 和 command -v 通常只给第一个，whereis 查的是文档和源码位置。"
  },
  {
    "id": "z146-terminal-macos-090",
    "platform": "macos",
    "group": "其他工具",
    "groupId": "other",
    "prompt": "只想筛出 app.log 中包含 ERROR 的行，以下哪条 Perl 单行命令正确？（变式 4）",
    "options": [
      "perl -ne 'print if /ERROR/' app.log",
      "perl -e 'print ERROR' app.log",
      "perl -ne 'print unless /ERROR/' app.log",
      "perl -pe 's/ERROR//' app.log"
    ],
    "answer": 0,
    "explain": "-n 逐行循环，-e 执行代码，print if /ERROR/ 只输出匹配行；-p 会自动打印所有行，unless 反而排除了 ERROR。"
  },
  {
    "id": "z146-terminal-macos-091",
    "platform": "macos",
    "group": "基础与导航",
    "groupId": "nav",
    "prompt": "在 macOS 终端里，想打印当前工作目录的绝对路径，最直接的是哪条？（变式 4）",
    "options": [
      "cd .",
      "ls -d",
      "open .",
      "pwd"
    ],
    "answer": 3,
    "explain": "pwd 输出当前目录的绝对路径；cd . 不改变目录，ls -d 和 open . 也不会打印路径。"
  },
  {
    "id": "z146-terminal-macos-092",
    "platform": "macos",
    "group": "文件与目录",
    "groupId": "file",
    "prompt": "要一次性创建 a/b/c 这种多层目录，且父目录不存在也不要报错，用哪条？（变式 4）",
    "options": [
      "mkdir -p a/b/c",
      "touch -p a/b/c",
      "cp -r a/b/c",
      "mkdir a/b/c"
    ],
    "answer": 0,
    "explain": "mkdir -p 会逐级创建缺失的父目录；不带 -p 时父目录不存在会失败。"
  },
  {
    "id": "z146-terminal-macos-093",
    "platform": "macos",
    "group": "查看与文本",
    "groupId": "view",
    "prompt": "只想查看 app.log 的前 20 行，用哪条最合适？（变式 4）",
    "options": [
      "head -n 20 app.log",
      "sed -n '20p' app.log",
      "cat app.log",
      "tail -n 20 app.log"
    ],
    "answer": 0,
    "explain": "head -n 20 显示前 20 行；tail 显示末尾，sed 的 20p 只打印第 20 行。"
  },
  {
    "id": "z146-terminal-macos-094",
    "platform": "macos",
    "group": "权限与账号",
    "groupId": "perm",
    "prompt": "要让 deploy.sh 获得执行权限，同时不改动其他权限位，用哪条？（变式 4）",
    "options": [
      "chmod -x deploy.sh",
      "chmod +x deploy.sh",
      "chown +x deploy.sh",
      "chmod 777 deploy.sh"
    ],
    "answer": 1,
    "explain": "chmod +x 只添加执行位；777 会放开所有权限，-x 反而移除执行位。"
  },
  {
    "id": "z146-terminal-macos-095",
    "platform": "macos",
    "group": "进程与系统",
    "groupId": "proc",
    "prompt": "想按完整命令行查找正在运行的 nginx 进程并显示 PID，用哪条？（变式 4）",
    "options": [
      "pkill nginx",
      "killall -0 nginx",
      "launchctl list nginx",
      "pgrep -fl nginx"
    ],
    "answer": 3,
    "explain": "pgrep -fl 同时匹配完整命令行并输出 PID 和命令行；pkill 会终止进程而不是只查看。"
  },
  {
    "id": "z146-terminal-macos-096",
    "platform": "macos",
    "group": "网络与远程",
    "groupId": "net",
    "prompt": "查看本机所有 TCP 监听端口及其对应进程，macOS 上常用哪条？（变式 4）",
    "options": [
      "netstat -an",
      "sudo lsof -nP -iTCP -sTCP:LISTEN",
      "scutil --dns",
      "ifconfig"
    ],
    "answer": 1,
    "explain": "lsof 的 -iTCP -sTCP:LISTEN 可以列出监听套接字和进程；ifconfig 只看网卡，netstat 不显示进程。"
  },
  {
    "id": "z146-terminal-macos-097",
    "platform": "macos",
    "group": "开发与版本控制",
    "groupId": "dev",
    "prompt": "想确认当前命令行实际使用的是哪一个 Xcode 开发者目录，用哪条？（变式 4）",
    "options": [
      "xcodebuild -version",
      "swift --version",
      "xcrun --sdk iphoneos --show-sdk-path",
      "xcode-select -p"
    ],
    "answer": 3,
    "explain": "xcode-select -p 打印当前 developer 目录；xcodebuild -version 只显示版本，不显示选中的路径。"
  },
  {
    "id": "z146-terminal-macos-098",
    "platform": "macos",
    "group": "包管理与运行时",
    "groupId": "pkg",
    "prompt": "列出 Homebrew 当前注册的服务及其运行状态，用哪条？（变式 4）",
    "options": [
      "brew services list",
      "brew doctor",
      "launchctl list",
      "brew list"
    ],
    "answer": 0,
    "explain": "brew services list 专门列出由 Homebrew 管理的服务；brew list 列出已安装包。"
  },
  {
    "id": "z146-terminal-macos-099",
    "platform": "macos",
    "group": "磁盘与归档",
    "groupId": "disk",
    "prompt": "用人类可读单位查看各卷的总容量和剩余空间，用哪条？（变式 4）",
    "options": [
      "du -sh",
      "diskutil list",
      "lsblk",
      "df -h"
    ],
    "answer": 3,
    "explain": "df -h 按 GB/MB 显示文件系统空间；du 统计目录占用，diskutil list 只列分区结构。"
  },
  {
    "id": "z146-terminal-macos-100",
    "platform": "macos",
    "group": "安全与加密",
    "groupId": "sec",
    "prompt": "验证一个 .app 的代码签名是否完整有效，用哪条？（变式 4）",
    "options": [
      "spctl --master-disable",
      "xattr -d com.apple.quarantine Foo.app",
      "security find-identity -v -p codesigning",
      "codesign --verify --deep --strict Foo.app"
    ],
    "answer": 3,
    "explain": "codesign --verify 检查签名；spctl 管 Gatekeeper 策略，xattr 只是去隔离属性。"
  },
  {
    "id": "z146-terminal-macos-101",
    "platform": "macos",
    "group": "基础与导航",
    "groupId": "nav",
    "prompt": "在 zsh 里，想把 Ctrl-R 改成按当前输入前缀搜索历史，应该执行哪条？（变式 5）",
    "options": [
      "bindkey '^R' history-search-backward",
      "bind -x '\"\\C-r\": history-search-backward'",
      "stty -ixon",
      "setopt hist_ignore_all_dups"
    ],
    "answer": 0,
    "explain": "zsh 用 bindkey 管理键位；bind -x 属于 bash。history-search-backward 会按已输入前缀搜索历史。"
  },
  {
    "id": "z146-terminal-macos-102",
    "platform": "macos",
    "group": "文件与目录",
    "groupId": "file",
    "prompt": "需要让两个进程通过一条命名管道传递数据，第一步创建 FIFO，用哪条？（变式 5）",
    "options": [
      "ln -s /tmp/myfifo /tmp/fifo-link",
      "mkfifo /tmp/myfifo",
      "touch /tmp/myfifo",
      "mkfile 1m /tmp/myfifo"
    ],
    "answer": 1,
    "explain": "mkfifo 创建 FIFO 特殊文件。touch 只创建普通空文件，ln -s 是符号链接，mkfile 创建的是普通文件。"
  },
  {
    "id": "z146-terminal-macos-103",
    "platform": "macos",
    "group": "查看与文本",
    "groupId": "view",
    "prompt": "日志追加得很快，你想从最后一行往上倒着查看完整 app.log，用哪条？（变式 5）",
    "options": [
      "tac app.log",
      "tail -f app.log",
      "less +F app.log",
      "head -n 5 app.log"
    ],
    "answer": 0,
    "explain": "tac 按行倒序输出，适合先看最新日志；tail -f 会持续追踪，less +F 也是追踪模式，都不是倒序查看完整文件。"
  },
  {
    "id": "z146-terminal-macos-104",
    "platform": "macos",
    "group": "权限与账号",
    "groupId": "perm",
    "prompt": "macOS 上把当前用户的默认登录 Shell 改成 /bin/zsh，用哪条？（变式 5）",
    "options": [
      "chsh -s /bin/zsh",
      "usermod -s /bin/zsh $USER",
      "dscl . -create /Users/$USER shell /bin/zsh",
      "sudo passwd -s /bin/zsh"
    ],
    "answer": 0,
    "explain": "chsh 修改登录 Shell；目标必须出现在 /etc/shells。macOS 没有 Linux 的 usermod，dscl 的字段名也不是 shell。"
  },
  {
    "id": "z146-terminal-macos-105",
    "platform": "macos",
    "group": "进程与系统",
    "groupId": "proc",
    "prompt": "某个进程 PID 1234 卡住，想采样 5 秒看调用栈，用哪条？（变式 5）",
    "options": [
      "sample 1234 5 -file /tmp/sample.txt",
      "ps -p 1234",
      "top -pid 1234",
      "kill -INFO 1234"
    ],
    "answer": 0,
    "explain": "sample 会对进程做短时间采样并输出调用栈；ps 和 top 只能看快照，kill -INFO 不会生成调用栈报告。"
  },
  {
    "id": "z146-terminal-macos-106",
    "platform": "macos",
    "group": "网络与远程",
    "groupId": "net",
    "prompt": "想在 Mac 上浏览局域网 _http._tcp 的 Bonjour 服务，用哪条？（变式 5）",
    "options": [
      "dns-sd -B _http._tcp",
      "networksetup -listallnetworkservices",
      "arp -a",
      "mdfind _http._tcp"
    ],
    "answer": 0,
    "explain": "dns-sd -B 浏览 mDNS/Bonjour 服务实例；mdfind 是 Spotlight 搜索，networksetup 管理网络服务，arp 看邻居缓存。"
  },
  {
    "id": "z146-terminal-macos-107",
    "platform": "macos",
    "group": "开发与版本控制",
    "groupId": "dev",
    "prompt": "把单文件 hello.swift 编译成名为 hello 的可执行文件，用哪条？（变式 5）",
    "options": [
      "swift build hello.swift",
      "xcodebuild -scheme hello",
      "clang hello.swift -o hello",
      "swiftc hello.swift -o hello"
    ],
    "answer": 3,
    "explain": "swiftc 直接编译 Swift 源文件，-o 指定输出名。swift build 面向 Swift Package，xcodebuild 面向 Xcode 工程，clang 不能编译 Swift。"
  },
  {
    "id": "z146-terminal-macos-108",
    "platform": "macos",
    "group": "包管理与运行时",
    "groupId": "pkg",
    "prompt": "查看 Homebrew 管理的后台服务及运行状态，用哪条？（变式 5）",
    "options": [
      "brew services list",
      "launchctl list",
      "brew list",
      "brew doctor"
    ],
    "answer": 0,
    "explain": "brew services list 专门列出由 Homebrew 管理的 launchd 服务；brew list 列已安装包，brew doctor 做环境体检。"
  },
  {
    "id": "z146-terminal-macos-109",
    "platform": "macos",
    "group": "磁盘与归档",
    "groupId": "disk",
    "prompt": "查看 APFS 容器、卷和角色的层级关系，用哪条？（变式 5）",
    "options": [
      "df -h",
      "diskutil list",
      "diskutil apfs list",
      "mount"
    ],
    "answer": 2,
    "explain": "diskutil apfs list 会展示 APFS 容器与卷的关系；diskutil list 只看分区概览，df 和 mount 不展示 APFS 层级。"
  },
  {
    "id": "z146-terminal-macos-110",
    "platform": "macos",
    "group": "安全与加密",
    "groupId": "sec",
    "prompt": "App 已完成公证，想把公证票据附加到 MyApp.app，用哪条？（变式 5）",
    "options": [
      "spctl --add MyApp.app",
      "stapler staple MyApp.app",
      "codesign --deep -s 'Developer ID' MyApp.app",
      "notarytool submit MyApp.app"
    ],
    "answer": 1,
    "explain": "stapler staple 把已获取的公证票据附加到 App；codesign 负责签名，spctl 管评估策略，notarytool 负责提交公证。"
  },
  {
    "id": "z146-terminal-macos-111",
    "platform": "macos",
    "group": "容器与云",
    "groupId": "container",
    "prompt": "在 Apple Silicon Mac 上启动 Colima 的 Linux 容器虚拟机，用哪条？（变式 5）",
    "options": [
      "limactl start default",
      "multipass launch",
      "docker desktop start",
      "colima start"
    ],
    "answer": 3,
    "explain": "colima start 启动 Colima 管理的 Lima 虚拟机；limactl 是底层工具，Docker Desktop 是另一套产品。"
  },
  {
    "id": "z146-terminal-macos-112",
    "platform": "macos",
    "group": "多媒体与文档",
    "groupId": "media",
    "prompt": "把包含多尺寸 PNG 的 MyIcon.iconset 目录打包成 .icns，用哪条？（变式 5）",
    "options": [
      "sips -s format icns MyIcon.iconset",
      "assetutil --icns MyIcon.iconset",
      "png2icns MyIcon.iconset",
      "iconutil -c icns MyIcon.iconset"
    ],
    "answer": 3,
    "explain": "iconutil -c icns 专门把 iconset 目录转成 icns；sips 主要处理单张位图，命名和尺寸规则要由 iconset 保证。"
  },
  {
    "id": "z146-terminal-macos-113",
    "platform": "macos",
    "group": "平台专属",
    "groupId": "os",
    "prompt": "读取当前 Mac 的 NVRAM 启动参数 boot-args，用哪条？（变式 5）",
    "options": [
      "system_profiler SPHardwareDataType",
      "defaults read boot-args",
      "pmset -g",
      "nvram boot-args"
    ],
    "answer": 3,
    "explain": "nvram 直接读取固件 NVRAM 变量；defaults 读用户偏好，pmset 管电源，system_profiler 看硬件概览。"
  },
  {
    "id": "z146-terminal-macos-114",
    "platform": "macos",
    "group": "别名与符号",
    "groupId": "alias",
    "prompt": "在 zsh 中列出 PATH 里所有名为 python3 的匹配项，用哪条？（变式 5）",
    "options": [
      "whence -a python3",
      "command -v python3",
      "whereis python3",
      "which python3"
    ],
    "answer": 0,
    "explain": "whence -a 会列出所有匹配项；which 和 command -v 通常只给第一个，whereis 查的是文档和源码位置。"
  },
  {
    "id": "z146-terminal-macos-115",
    "platform": "macos",
    "group": "其他工具",
    "groupId": "other",
    "prompt": "只想筛出 app.log 中包含 ERROR 的行，以下哪条 Perl 单行命令正确？（变式 5）",
    "options": [
      "perl -e 'print ERROR' app.log",
      "perl -ne 'print if /ERROR/' app.log",
      "perl -ne 'print unless /ERROR/' app.log",
      "perl -pe 's/ERROR//' app.log"
    ],
    "answer": 1,
    "explain": "-n 逐行循环，-e 执行代码，print if /ERROR/ 只输出匹配行；-p 会自动打印所有行，unless 反而排除了 ERROR。"
  },
  {
    "id": "z146-terminal-macos-116",
    "platform": "macos",
    "group": "基础与导航",
    "groupId": "nav",
    "prompt": "在 macOS 终端里，想打印当前工作目录的绝对路径，最直接的是哪条？（变式 5）",
    "options": [
      "cd .",
      "pwd",
      "ls -d",
      "open ."
    ],
    "answer": 1,
    "explain": "pwd 输出当前目录的绝对路径；cd . 不改变目录，ls -d 和 open . 也不会打印路径。"
  },
  {
    "id": "z146-terminal-macos-117",
    "platform": "macos",
    "group": "文件与目录",
    "groupId": "file",
    "prompt": "要一次性创建 a/b/c 这种多层目录，且父目录不存在也不要报错，用哪条？（变式 5）",
    "options": [
      "mkdir -p a/b/c",
      "mkdir a/b/c",
      "touch -p a/b/c",
      "cp -r a/b/c"
    ],
    "answer": 0,
    "explain": "mkdir -p 会逐级创建缺失的父目录；不带 -p 时父目录不存在会失败。"
  },
  {
    "id": "z146-terminal-macos-118",
    "platform": "macos",
    "group": "查看与文本",
    "groupId": "view",
    "prompt": "只想查看 app.log 的前 20 行，用哪条最合适？（变式 5）",
    "options": [
      "head -n 20 app.log",
      "tail -n 20 app.log",
      "sed -n '20p' app.log",
      "cat app.log"
    ],
    "answer": 0,
    "explain": "head -n 20 显示前 20 行；tail 显示末尾，sed 的 20p 只打印第 20 行。"
  },
  {
    "id": "z146-terminal-macos-119",
    "platform": "macos",
    "group": "权限与账号",
    "groupId": "perm",
    "prompt": "要让 deploy.sh 获得执行权限，同时不改动其他权限位，用哪条？（变式 5）",
    "options": [
      "chmod -x deploy.sh",
      "chmod 777 deploy.sh",
      "chmod +x deploy.sh",
      "chown +x deploy.sh"
    ],
    "answer": 2,
    "explain": "chmod +x 只添加执行位；777 会放开所有权限，-x 反而移除执行位。"
  },
  {
    "id": "z146-terminal-macos-120",
    "platform": "macos",
    "group": "进程与系统",
    "groupId": "proc",
    "prompt": "想按完整命令行查找正在运行的 nginx 进程并显示 PID，用哪条？（变式 5）",
    "options": [
      "pkill nginx",
      "pgrep -fl nginx",
      "killall -0 nginx",
      "launchctl list nginx"
    ],
    "answer": 1,
    "explain": "pgrep -fl 同时匹配完整命令行并输出 PID 和命令行；pkill 会终止进程而不是只查看。"
  },
  {
    "id": "z146-terminal-macos-121",
    "platform": "macos",
    "group": "网络与远程",
    "groupId": "net",
    "prompt": "查看本机所有 TCP 监听端口及其对应进程，macOS 上常用哪条？（变式 5）",
    "options": [
      "netstat -an",
      "ifconfig",
      "sudo lsof -nP -iTCP -sTCP:LISTEN",
      "scutil --dns"
    ],
    "answer": 2,
    "explain": "lsof 的 -iTCP -sTCP:LISTEN 可以列出监听套接字和进程；ifconfig 只看网卡，netstat 不显示进程。"
  },
  {
    "id": "z146-terminal-macos-122",
    "platform": "macos",
    "group": "开发与版本控制",
    "groupId": "dev",
    "prompt": "想确认当前命令行实际使用的是哪一个 Xcode 开发者目录，用哪条？（变式 5）",
    "options": [
      "xcodebuild -version",
      "xcode-select -p",
      "swift --version",
      "xcrun --sdk iphoneos --show-sdk-path"
    ],
    "answer": 1,
    "explain": "xcode-select -p 打印当前 developer 目录；xcodebuild -version 只显示版本，不显示选中的路径。"
  },
  {
    "id": "z146-terminal-macos-123",
    "platform": "macos",
    "group": "包管理与运行时",
    "groupId": "pkg",
    "prompt": "列出 Homebrew 当前注册的服务及其运行状态，用哪条？（变式 5）",
    "options": [
      "brew services list",
      "brew list",
      "brew doctor",
      "launchctl list"
    ],
    "answer": 0,
    "explain": "brew services list 专门列出由 Homebrew 管理的服务；brew list 列出已安装包。"
  },
  {
    "id": "z146-terminal-macos-124",
    "platform": "macos",
    "group": "磁盘与归档",
    "groupId": "disk",
    "prompt": "用人类可读单位查看各卷的总容量和剩余空间，用哪条？（变式 5）",
    "options": [
      "du -sh",
      "df -h",
      "diskutil list",
      "lsblk"
    ],
    "answer": 1,
    "explain": "df -h 按 GB/MB 显示文件系统空间；du 统计目录占用，diskutil list 只列分区结构。"
  },
  {
    "id": "z146-terminal-macos-125",
    "platform": "macos",
    "group": "安全与加密",
    "groupId": "sec",
    "prompt": "验证一个 .app 的代码签名是否完整有效，用哪条？（变式 5）",
    "options": [
      "spctl --master-disable",
      "codesign --verify --deep --strict Foo.app",
      "xattr -d com.apple.quarantine Foo.app",
      "security find-identity -v -p codesigning"
    ],
    "answer": 1,
    "explain": "codesign --verify 检查签名；spctl 管 Gatekeeper 策略，xattr 只是去隔离属性。"
  },
  {
    "id": "z146-terminal-macos-126",
    "platform": "macos",
    "group": "基础与导航",
    "groupId": "nav",
    "prompt": "在 zsh 里，想把 Ctrl-R 改成按当前输入前缀搜索历史，应该执行哪条？（变式 6）",
    "options": [
      "bindkey '^R' history-search-backward",
      "bind -x '\"\\C-r\": history-search-backward'",
      "setopt hist_ignore_all_dups",
      "stty -ixon"
    ],
    "answer": 0,
    "explain": "zsh 用 bindkey 管理键位；bind -x 属于 bash。history-search-backward 会按已输入前缀搜索历史。"
  },
  {
    "id": "z146-terminal-macos-127",
    "platform": "macos",
    "group": "文件与目录",
    "groupId": "file",
    "prompt": "需要让两个进程通过一条命名管道传递数据，第一步创建 FIFO，用哪条？（变式 6）",
    "options": [
      "ln -s /tmp/myfifo /tmp/fifo-link",
      "mkfifo /tmp/myfifo",
      "mkfile 1m /tmp/myfifo",
      "touch /tmp/myfifo"
    ],
    "answer": 1,
    "explain": "mkfifo 创建 FIFO 特殊文件。touch 只创建普通空文件，ln -s 是符号链接，mkfile 创建的是普通文件。"
  },
  {
    "id": "z146-terminal-macos-128",
    "platform": "macos",
    "group": "查看与文本",
    "groupId": "view",
    "prompt": "日志追加得很快，你想从最后一行往上倒着查看完整 app.log，用哪条？（变式 6）",
    "options": [
      "less +F app.log",
      "head -n 5 app.log",
      "tac app.log",
      "tail -f app.log"
    ],
    "answer": 2,
    "explain": "tac 按行倒序输出，适合先看最新日志；tail -f 会持续追踪，less +F 也是追踪模式，都不是倒序查看完整文件。"
  },
  {
    "id": "z146-terminal-macos-129",
    "platform": "macos",
    "group": "权限与账号",
    "groupId": "perm",
    "prompt": "macOS 上把当前用户的默认登录 Shell 改成 /bin/zsh，用哪条？（变式 6）",
    "options": [
      "dscl . -create /Users/$USER shell /bin/zsh",
      "usermod -s /bin/zsh $USER",
      "chsh -s /bin/zsh",
      "sudo passwd -s /bin/zsh"
    ],
    "answer": 2,
    "explain": "chsh 修改登录 Shell；目标必须出现在 /etc/shells。macOS 没有 Linux 的 usermod，dscl 的字段名也不是 shell。"
  },
  {
    "id": "z146-terminal-macos-130",
    "platform": "macos",
    "group": "进程与系统",
    "groupId": "proc",
    "prompt": "某个进程 PID 1234 卡住，想采样 5 秒看调用栈，用哪条？（变式 6）",
    "options": [
      "sample 1234 5 -file /tmp/sample.txt",
      "ps -p 1234",
      "kill -INFO 1234",
      "top -pid 1234"
    ],
    "answer": 0,
    "explain": "sample 会对进程做短时间采样并输出调用栈；ps 和 top 只能看快照，kill -INFO 不会生成调用栈报告。"
  },
  {
    "id": "z146-terminal-macos-131",
    "platform": "macos",
    "group": "网络与远程",
    "groupId": "net",
    "prompt": "想在 Mac 上浏览局域网 _http._tcp 的 Bonjour 服务，用哪条？（变式 6）",
    "options": [
      "dns-sd -B _http._tcp",
      "mdfind _http._tcp",
      "networksetup -listallnetworkservices",
      "arp -a"
    ],
    "answer": 0,
    "explain": "dns-sd -B 浏览 mDNS/Bonjour 服务实例；mdfind 是 Spotlight 搜索，networksetup 管理网络服务，arp 看邻居缓存。"
  },
  {
    "id": "z146-terminal-macos-132",
    "platform": "macos",
    "group": "开发与版本控制",
    "groupId": "dev",
    "prompt": "把单文件 hello.swift 编译成名为 hello 的可执行文件，用哪条？（变式 6）",
    "options": [
      "swift build hello.swift",
      "swiftc hello.swift -o hello",
      "xcodebuild -scheme hello",
      "clang hello.swift -o hello"
    ],
    "answer": 1,
    "explain": "swiftc 直接编译 Swift 源文件，-o 指定输出名。swift build 面向 Swift Package，xcodebuild 面向 Xcode 工程，clang 不能编译 Swift。"
  },
  {
    "id": "z146-terminal-macos-133",
    "platform": "macos",
    "group": "包管理与运行时",
    "groupId": "pkg",
    "prompt": "查看 Homebrew 管理的后台服务及运行状态，用哪条？（变式 6）",
    "options": [
      "launchctl list",
      "brew list",
      "brew services list",
      "brew doctor"
    ],
    "answer": 2,
    "explain": "brew services list 专门列出由 Homebrew 管理的 launchd 服务；brew list 列已安装包，brew doctor 做环境体检。"
  },
  {
    "id": "z146-terminal-macos-134",
    "platform": "macos",
    "group": "磁盘与归档",
    "groupId": "disk",
    "prompt": "查看 APFS 容器、卷和角色的层级关系，用哪条？（变式 6）",
    "options": [
      "diskutil apfs list",
      "diskutil list",
      "df -h",
      "mount"
    ],
    "answer": 0,
    "explain": "diskutil apfs list 会展示 APFS 容器与卷的关系；diskutil list 只看分区概览，df 和 mount 不展示 APFS 层级。"
  },
  {
    "id": "z146-terminal-macos-135",
    "platform": "macos",
    "group": "安全与加密",
    "groupId": "sec",
    "prompt": "App 已完成公证，想把公证票据附加到 MyApp.app，用哪条？（变式 6）",
    "options": [
      "spctl --add MyApp.app",
      "stapler staple MyApp.app",
      "notarytool submit MyApp.app",
      "codesign --deep -s 'Developer ID' MyApp.app"
    ],
    "answer": 1,
    "explain": "stapler staple 把已获取的公证票据附加到 App；codesign 负责签名，spctl 管评估策略，notarytool 负责提交公证。"
  },
  {
    "id": "z146-terminal-macos-136",
    "platform": "macos",
    "group": "容器与云",
    "groupId": "container",
    "prompt": "在 Apple Silicon Mac 上启动 Colima 的 Linux 容器虚拟机，用哪条？（变式 6）",
    "options": [
      "colima start",
      "limactl start default",
      "multipass launch",
      "docker desktop start"
    ],
    "answer": 0,
    "explain": "colima start 启动 Colima 管理的 Lima 虚拟机；limactl 是底层工具，Docker Desktop 是另一套产品。"
  },
  {
    "id": "z146-terminal-macos-137",
    "platform": "macos",
    "group": "多媒体与文档",
    "groupId": "media",
    "prompt": "把包含多尺寸 PNG 的 MyIcon.iconset 目录打包成 .icns，用哪条？（变式 6）",
    "options": [
      "iconutil -c icns MyIcon.iconset",
      "png2icns MyIcon.iconset",
      "assetutil --icns MyIcon.iconset",
      "sips -s format icns MyIcon.iconset"
    ],
    "answer": 0,
    "explain": "iconutil -c icns 专门把 iconset 目录转成 icns；sips 主要处理单张位图，命名和尺寸规则要由 iconset 保证。"
  },
  {
    "id": "z146-terminal-macos-138",
    "platform": "macos",
    "group": "平台专属",
    "groupId": "os",
    "prompt": "读取当前 Mac 的 NVRAM 启动参数 boot-args，用哪条？（变式 6）",
    "options": [
      "pmset -g",
      "nvram boot-args",
      "system_profiler SPHardwareDataType",
      "defaults read boot-args"
    ],
    "answer": 1,
    "explain": "nvram 直接读取固件 NVRAM 变量；defaults 读用户偏好，pmset 管电源，system_profiler 看硬件概览。"
  },
  {
    "id": "z146-terminal-macos-139",
    "platform": "macos",
    "group": "别名与符号",
    "groupId": "alias",
    "prompt": "在 zsh 中列出 PATH 里所有名为 python3 的匹配项，用哪条？（变式 6）",
    "options": [
      "which python3",
      "whereis python3",
      "command -v python3",
      "whence -a python3"
    ],
    "answer": 3,
    "explain": "whence -a 会列出所有匹配项；which 和 command -v 通常只给第一个，whereis 查的是文档和源码位置。"
  },
  {
    "id": "z146-terminal-macos-140",
    "platform": "macos",
    "group": "其他工具",
    "groupId": "other",
    "prompt": "只想筛出 app.log 中包含 ERROR 的行，以下哪条 Perl 单行命令正确？（变式 6）",
    "options": [
      "perl -e 'print ERROR' app.log",
      "perl -pe 's/ERROR//' app.log",
      "perl -ne 'print if /ERROR/' app.log",
      "perl -ne 'print unless /ERROR/' app.log"
    ],
    "answer": 2,
    "explain": "-n 逐行循环，-e 执行代码，print if /ERROR/ 只输出匹配行；-p 会自动打印所有行，unless 反而排除了 ERROR。"
  },
  {
    "id": "z146-terminal-macos-141",
    "platform": "macos",
    "group": "基础与导航",
    "groupId": "nav",
    "prompt": "在 macOS 终端里，想打印当前工作目录的绝对路径，最直接的是哪条？（变式 6）",
    "options": [
      "ls -d",
      "pwd",
      "cd .",
      "open ."
    ],
    "answer": 1,
    "explain": "pwd 输出当前目录的绝对路径；cd . 不改变目录，ls -d 和 open . 也不会打印路径。"
  },
  {
    "id": "z146-terminal-macos-142",
    "platform": "macos",
    "group": "文件与目录",
    "groupId": "file",
    "prompt": "要一次性创建 a/b/c 这种多层目录，且父目录不存在也不要报错，用哪条？（变式 6）",
    "options": [
      "touch -p a/b/c",
      "mkdir a/b/c",
      "mkdir -p a/b/c",
      "cp -r a/b/c"
    ],
    "answer": 2,
    "explain": "mkdir -p 会逐级创建缺失的父目录；不带 -p 时父目录不存在会失败。"
  },
  {
    "id": "z146-terminal-macos-143",
    "platform": "macos",
    "group": "查看与文本",
    "groupId": "view",
    "prompt": "只想查看 app.log 的前 20 行，用哪条最合适？（变式 6）",
    "options": [
      "sed -n '20p' app.log",
      "tail -n 20 app.log",
      "head -n 20 app.log",
      "cat app.log"
    ],
    "answer": 2,
    "explain": "head -n 20 显示前 20 行；tail 显示末尾，sed 的 20p 只打印第 20 行。"
  },
  {
    "id": "z146-terminal-macos-144",
    "platform": "macos",
    "group": "权限与账号",
    "groupId": "perm",
    "prompt": "要让 deploy.sh 获得执行权限，同时不改动其他权限位，用哪条？（变式 6）",
    "options": [
      "chmod +x deploy.sh",
      "chmod 777 deploy.sh",
      "chmod -x deploy.sh",
      "chown +x deploy.sh"
    ],
    "answer": 0,
    "explain": "chmod +x 只添加执行位；777 会放开所有权限，-x 反而移除执行位。"
  },
  {
    "id": "z146-terminal-macos-145",
    "platform": "macos",
    "group": "进程与系统",
    "groupId": "proc",
    "prompt": "想按完整命令行查找正在运行的 nginx 进程并显示 PID，用哪条？（变式 6）",
    "options": [
      "killall -0 nginx",
      "pgrep -fl nginx",
      "pkill nginx",
      "launchctl list nginx"
    ],
    "answer": 1,
    "explain": "pgrep -fl 同时匹配完整命令行并输出 PID 和命令行；pkill 会终止进程而不是只查看。"
  },
  {
    "id": "z146-terminal-macos-146",
    "platform": "macos",
    "group": "网络与远程",
    "groupId": "net",
    "prompt": "查看本机所有 TCP 监听端口及其对应进程，macOS 上常用哪条？（变式 6）",
    "options": [
      "sudo lsof -nP -iTCP -sTCP:LISTEN",
      "ifconfig",
      "netstat -an",
      "scutil --dns"
    ],
    "answer": 0,
    "explain": "lsof 的 -iTCP -sTCP:LISTEN 可以列出监听套接字和进程；ifconfig 只看网卡，netstat 不显示进程。"
  },
  {
    "id": "z146-terminal-macos-147",
    "platform": "macos",
    "group": "开发与版本控制",
    "groupId": "dev",
    "prompt": "想确认当前命令行实际使用的是哪一个 Xcode 开发者目录，用哪条？（变式 6）",
    "options": [
      "swift --version",
      "xcode-select -p",
      "xcodebuild -version",
      "xcrun --sdk iphoneos --show-sdk-path"
    ],
    "answer": 1,
    "explain": "xcode-select -p 打印当前 developer 目录；xcodebuild -version 只显示版本，不显示选中的路径。"
  },
  {
    "id": "z146-terminal-macos-148",
    "platform": "macos",
    "group": "包管理与运行时",
    "groupId": "pkg",
    "prompt": "列出 Homebrew 当前注册的服务及其运行状态，用哪条？（变式 6）",
    "options": [
      "brew doctor",
      "brew list",
      "brew services list",
      "launchctl list"
    ],
    "answer": 2,
    "explain": "brew services list 专门列出由 Homebrew 管理的服务；brew list 列出已安装包。"
  },
  {
    "id": "z146-terminal-macos-149",
    "platform": "macos",
    "group": "磁盘与归档",
    "groupId": "disk",
    "prompt": "用人类可读单位查看各卷的总容量和剩余空间，用哪条？（变式 6）",
    "options": [
      "diskutil list",
      "df -h",
      "du -sh",
      "lsblk"
    ],
    "answer": 1,
    "explain": "df -h 按 GB/MB 显示文件系统空间；du 统计目录占用，diskutil list 只列分区结构。"
  },
  {
    "id": "z146-terminal-macos-150",
    "platform": "macos",
    "group": "安全与加密",
    "groupId": "sec",
    "prompt": "验证一个 .app 的代码签名是否完整有效，用哪条？（变式 6）",
    "options": [
      "xattr -d com.apple.quarantine Foo.app",
      "codesign --verify --deep --strict Foo.app",
      "spctl --master-disable",
      "security find-identity -v -p codesigning"
    ],
    "answer": 1,
    "explain": "codesign --verify 检查签名；spctl 管 Gatekeeper 策略，xattr 只是去隔离属性。"
  },
  {
    "id": "z146-terminal-macos-151",
    "platform": "macos",
    "group": "基础与导航",
    "groupId": "nav",
    "prompt": "在 zsh 里，想把 Ctrl-R 改成按当前输入前缀搜索历史，应该执行哪条？（变式 7）",
    "options": [
      "stty -ixon",
      "setopt hist_ignore_all_dups",
      "bind -x '\"\\C-r\": history-search-backward'",
      "bindkey '^R' history-search-backward"
    ],
    "answer": 3,
    "explain": "zsh 用 bindkey 管理键位；bind -x 属于 bash。history-search-backward 会按已输入前缀搜索历史。"
  },
  {
    "id": "z146-terminal-macos-152",
    "platform": "macos",
    "group": "文件与目录",
    "groupId": "file",
    "prompt": "需要让两个进程通过一条命名管道传递数据，第一步创建 FIFO，用哪条？（变式 7）",
    "options": [
      "touch /tmp/myfifo",
      "mkfile 1m /tmp/myfifo",
      "mkfifo /tmp/myfifo",
      "ln -s /tmp/myfifo /tmp/fifo-link"
    ],
    "answer": 2,
    "explain": "mkfifo 创建 FIFO 特殊文件。touch 只创建普通空文件，ln -s 是符号链接，mkfile 创建的是普通文件。"
  },
  {
    "id": "z146-terminal-macos-153",
    "platform": "macos",
    "group": "查看与文本",
    "groupId": "view",
    "prompt": "日志追加得很快，你想从最后一行往上倒着查看完整 app.log，用哪条？（变式 7）",
    "options": [
      "less +F app.log",
      "head -n 5 app.log",
      "tac app.log",
      "tail -f app.log"
    ],
    "answer": 2,
    "explain": "tac 按行倒序输出，适合先看最新日志；tail -f 会持续追踪，less +F 也是追踪模式，都不是倒序查看完整文件。"
  },
  {
    "id": "z146-terminal-macos-154",
    "platform": "macos",
    "group": "权限与账号",
    "groupId": "perm",
    "prompt": "macOS 上把当前用户的默认登录 Shell 改成 /bin/zsh，用哪条？（变式 7）",
    "options": [
      "chsh -s /bin/zsh",
      "usermod -s /bin/zsh $USER",
      "sudo passwd -s /bin/zsh",
      "dscl . -create /Users/$USER shell /bin/zsh"
    ],
    "answer": 0,
    "explain": "chsh 修改登录 Shell；目标必须出现在 /etc/shells。macOS 没有 Linux 的 usermod，dscl 的字段名也不是 shell。"
  },
  {
    "id": "z146-terminal-macos-155",
    "platform": "macos",
    "group": "进程与系统",
    "groupId": "proc",
    "prompt": "某个进程 PID 1234 卡住，想采样 5 秒看调用栈，用哪条？（变式 7）",
    "options": [
      "top -pid 1234",
      "kill -INFO 1234",
      "ps -p 1234",
      "sample 1234 5 -file /tmp/sample.txt"
    ],
    "answer": 3,
    "explain": "sample 会对进程做短时间采样并输出调用栈；ps 和 top 只能看快照，kill -INFO 不会生成调用栈报告。"
  },
  {
    "id": "z146-terminal-macos-156",
    "platform": "macos",
    "group": "网络与远程",
    "groupId": "net",
    "prompt": "想在 Mac 上浏览局域网 _http._tcp 的 Bonjour 服务，用哪条？（变式 7）",
    "options": [
      "arp -a",
      "mdfind _http._tcp",
      "dns-sd -B _http._tcp",
      "networksetup -listallnetworkservices"
    ],
    "answer": 2,
    "explain": "dns-sd -B 浏览 mDNS/Bonjour 服务实例；mdfind 是 Spotlight 搜索，networksetup 管理网络服务，arp 看邻居缓存。"
  },
  {
    "id": "z146-terminal-macos-157",
    "platform": "macos",
    "group": "开发与版本控制",
    "groupId": "dev",
    "prompt": "把单文件 hello.swift 编译成名为 hello 的可执行文件，用哪条？（变式 7）",
    "options": [
      "clang hello.swift -o hello",
      "swiftc hello.swift -o hello",
      "swift build hello.swift",
      "xcodebuild -scheme hello"
    ],
    "answer": 1,
    "explain": "swiftc 直接编译 Swift 源文件，-o 指定输出名。swift build 面向 Swift Package，xcodebuild 面向 Xcode 工程，clang 不能编译 Swift。"
  },
  {
    "id": "z146-terminal-macos-158",
    "platform": "macos",
    "group": "包管理与运行时",
    "groupId": "pkg",
    "prompt": "查看 Homebrew 管理的后台服务及运行状态，用哪条？（变式 7）",
    "options": [
      "brew list",
      "launchctl list",
      "brew doctor",
      "brew services list"
    ],
    "answer": 3,
    "explain": "brew services list 专门列出由 Homebrew 管理的 launchd 服务；brew list 列已安装包，brew doctor 做环境体检。"
  },
  {
    "id": "z146-terminal-macos-159",
    "platform": "macos",
    "group": "磁盘与归档",
    "groupId": "disk",
    "prompt": "查看 APFS 容器、卷和角色的层级关系，用哪条？（变式 7）",
    "options": [
      "df -h",
      "diskutil list",
      "mount",
      "diskutil apfs list"
    ],
    "answer": 3,
    "explain": "diskutil apfs list 会展示 APFS 容器与卷的关系；diskutil list 只看分区概览，df 和 mount 不展示 APFS 层级。"
  },
  {
    "id": "z146-terminal-macos-160",
    "platform": "macos",
    "group": "安全与加密",
    "groupId": "sec",
    "prompt": "App 已完成公证，想把公证票据附加到 MyApp.app，用哪条？（变式 7）",
    "options": [
      "codesign --deep -s 'Developer ID' MyApp.app",
      "notarytool submit MyApp.app",
      "stapler staple MyApp.app",
      "spctl --add MyApp.app"
    ],
    "answer": 2,
    "explain": "stapler staple 把已获取的公证票据附加到 App；codesign 负责签名，spctl 管评估策略，notarytool 负责提交公证。"
  },
  {
    "id": "z146-terminal-macos-161",
    "platform": "macos",
    "group": "容器与云",
    "groupId": "container",
    "prompt": "在 Apple Silicon Mac 上启动 Colima 的 Linux 容器虚拟机，用哪条？（变式 7）",
    "options": [
      "limactl start default",
      "docker desktop start",
      "multipass launch",
      "colima start"
    ],
    "answer": 3,
    "explain": "colima start 启动 Colima 管理的 Lima 虚拟机；limactl 是底层工具，Docker Desktop 是另一套产品。"
  },
  {
    "id": "z146-terminal-macos-162",
    "platform": "macos",
    "group": "多媒体与文档",
    "groupId": "media",
    "prompt": "把包含多尺寸 PNG 的 MyIcon.iconset 目录打包成 .icns，用哪条？（变式 7）",
    "options": [
      "assetutil --icns MyIcon.iconset",
      "png2icns MyIcon.iconset",
      "iconutil -c icns MyIcon.iconset",
      "sips -s format icns MyIcon.iconset"
    ],
    "answer": 2,
    "explain": "iconutil -c icns 专门把 iconset 目录转成 icns；sips 主要处理单张位图，命名和尺寸规则要由 iconset 保证。"
  },
  {
    "id": "z146-terminal-macos-163",
    "platform": "macos",
    "group": "平台专属",
    "groupId": "os",
    "prompt": "读取当前 Mac 的 NVRAM 启动参数 boot-args，用哪条？（变式 7）",
    "options": [
      "pmset -g",
      "nvram boot-args",
      "system_profiler SPHardwareDataType",
      "defaults read boot-args"
    ],
    "answer": 1,
    "explain": "nvram 直接读取固件 NVRAM 变量；defaults 读用户偏好，pmset 管电源，system_profiler 看硬件概览。"
  },
  {
    "id": "z146-terminal-macos-164",
    "platform": "macos",
    "group": "别名与符号",
    "groupId": "alias",
    "prompt": "在 zsh 中列出 PATH 里所有名为 python3 的匹配项，用哪条？（变式 7）",
    "options": [
      "whereis python3",
      "command -v python3",
      "which python3",
      "whence -a python3"
    ],
    "answer": 3,
    "explain": "whence -a 会列出所有匹配项；which 和 command -v 通常只给第一个，whereis 查的是文档和源码位置。"
  },
  {
    "id": "z146-terminal-macos-165",
    "platform": "macos",
    "group": "其他工具",
    "groupId": "other",
    "prompt": "只想筛出 app.log 中包含 ERROR 的行，以下哪条 Perl 单行命令正确？（变式 7）",
    "options": [
      "perl -ne 'print unless /ERROR/' app.log",
      "perl -pe 's/ERROR//' app.log",
      "perl -e 'print ERROR' app.log",
      "perl -ne 'print if /ERROR/' app.log"
    ],
    "answer": 3,
    "explain": "-n 逐行循环，-e 执行代码，print if /ERROR/ 只输出匹配行；-p 会自动打印所有行，unless 反而排除了 ERROR。"
  },
  {
    "id": "z146-terminal-macos-166",
    "platform": "macos",
    "group": "基础与导航",
    "groupId": "nav",
    "prompt": "在 macOS 终端里，想打印当前工作目录的绝对路径，最直接的是哪条？（变式 7）",
    "options": [
      "cd .",
      "pwd",
      "open .",
      "ls -d"
    ],
    "answer": 1,
    "explain": "pwd 输出当前目录的绝对路径；cd . 不改变目录，ls -d 和 open . 也不会打印路径。"
  },
  {
    "id": "z146-terminal-macos-167",
    "platform": "macos",
    "group": "文件与目录",
    "groupId": "file",
    "prompt": "要一次性创建 a/b/c 这种多层目录，且父目录不存在也不要报错，用哪条？（变式 7）",
    "options": [
      "mkdir -p a/b/c",
      "mkdir a/b/c",
      "cp -r a/b/c",
      "touch -p a/b/c"
    ],
    "answer": 0,
    "explain": "mkdir -p 会逐级创建缺失的父目录；不带 -p 时父目录不存在会失败。"
  },
  {
    "id": "z146-terminal-macos-168",
    "platform": "macos",
    "group": "查看与文本",
    "groupId": "view",
    "prompt": "只想查看 app.log 的前 20 行，用哪条最合适？（变式 7）",
    "options": [
      "head -n 20 app.log",
      "tail -n 20 app.log",
      "cat app.log",
      "sed -n '20p' app.log"
    ],
    "answer": 0,
    "explain": "head -n 20 显示前 20 行；tail 显示末尾，sed 的 20p 只打印第 20 行。"
  },
  {
    "id": "z146-terminal-macos-169",
    "platform": "macos",
    "group": "权限与账号",
    "groupId": "perm",
    "prompt": "要让 deploy.sh 获得执行权限，同时不改动其他权限位，用哪条？（变式 7）",
    "options": [
      "chmod -x deploy.sh",
      "chmod 777 deploy.sh",
      "chown +x deploy.sh",
      "chmod +x deploy.sh"
    ],
    "answer": 3,
    "explain": "chmod +x 只添加执行位；777 会放开所有权限，-x 反而移除执行位。"
  },
  {
    "id": "z146-terminal-macos-170",
    "platform": "macos",
    "group": "进程与系统",
    "groupId": "proc",
    "prompt": "想按完整命令行查找正在运行的 nginx 进程并显示 PID，用哪条？（变式 7）",
    "options": [
      "pkill nginx",
      "pgrep -fl nginx",
      "launchctl list nginx",
      "killall -0 nginx"
    ],
    "answer": 1,
    "explain": "pgrep -fl 同时匹配完整命令行并输出 PID 和命令行；pkill 会终止进程而不是只查看。"
  },
  {
    "id": "z146-terminal-macos-171",
    "platform": "macos",
    "group": "网络与远程",
    "groupId": "net",
    "prompt": "查看本机所有 TCP 监听端口及其对应进程，macOS 上常用哪条？（变式 7）",
    "options": [
      "netstat -an",
      "ifconfig",
      "scutil --dns",
      "sudo lsof -nP -iTCP -sTCP:LISTEN"
    ],
    "answer": 3,
    "explain": "lsof 的 -iTCP -sTCP:LISTEN 可以列出监听套接字和进程；ifconfig 只看网卡，netstat 不显示进程。"
  },
  {
    "id": "z146-terminal-macos-172",
    "platform": "macos",
    "group": "开发与版本控制",
    "groupId": "dev",
    "prompt": "想确认当前命令行实际使用的是哪一个 Xcode 开发者目录，用哪条？（变式 7）",
    "options": [
      "xcodebuild -version",
      "xcode-select -p",
      "xcrun --sdk iphoneos --show-sdk-path",
      "swift --version"
    ],
    "answer": 1,
    "explain": "xcode-select -p 打印当前 developer 目录；xcodebuild -version 只显示版本，不显示选中的路径。"
  },
  {
    "id": "z146-terminal-macos-173",
    "platform": "macos",
    "group": "包管理与运行时",
    "groupId": "pkg",
    "prompt": "列出 Homebrew 当前注册的服务及其运行状态，用哪条？（变式 7）",
    "options": [
      "brew services list",
      "brew list",
      "launchctl list",
      "brew doctor"
    ],
    "answer": 0,
    "explain": "brew services list 专门列出由 Homebrew 管理的服务；brew list 列出已安装包。"
  },
  {
    "id": "z146-terminal-macos-174",
    "platform": "macos",
    "group": "磁盘与归档",
    "groupId": "disk",
    "prompt": "用人类可读单位查看各卷的总容量和剩余空间，用哪条？（变式 7）",
    "options": [
      "du -sh",
      "df -h",
      "lsblk",
      "diskutil list"
    ],
    "answer": 1,
    "explain": "df -h 按 GB/MB 显示文件系统空间；du 统计目录占用，diskutil list 只列分区结构。"
  },
  {
    "id": "z146-terminal-macos-175",
    "platform": "macos",
    "group": "安全与加密",
    "groupId": "sec",
    "prompt": "验证一个 .app 的代码签名是否完整有效，用哪条？（变式 7）",
    "options": [
      "spctl --master-disable",
      "codesign --verify --deep --strict Foo.app",
      "security find-identity -v -p codesigning",
      "xattr -d com.apple.quarantine Foo.app"
    ],
    "answer": 1,
    "explain": "codesign --verify 检查签名；spctl 管 Gatekeeper 策略，xattr 只是去隔离属性。"
  },
  {
    "id": "z146-terminal-macos-176",
    "platform": "macos",
    "group": "基础与导航",
    "groupId": "nav",
    "prompt": "在 zsh 里，想把 Ctrl-R 改成按当前输入前缀搜索历史，应该执行哪条？（变式 8）",
    "options": [
      "bind -x '\"\\C-r\": history-search-backward'",
      "bindkey '^R' history-search-backward",
      "setopt hist_ignore_all_dups",
      "stty -ixon"
    ],
    "answer": 1,
    "explain": "zsh 用 bindkey 管理键位；bind -x 属于 bash。history-search-backward 会按已输入前缀搜索历史。"
  },
  {
    "id": "z146-terminal-macos-177",
    "platform": "macos",
    "group": "文件与目录",
    "groupId": "file",
    "prompt": "需要让两个进程通过一条命名管道传递数据，第一步创建 FIFO，用哪条？（变式 8）",
    "options": [
      "mkfifo /tmp/myfifo",
      "ln -s /tmp/myfifo /tmp/fifo-link",
      "mkfile 1m /tmp/myfifo",
      "touch /tmp/myfifo"
    ],
    "answer": 0,
    "explain": "mkfifo 创建 FIFO 特殊文件。touch 只创建普通空文件，ln -s 是符号链接，mkfile 创建的是普通文件。"
  },
  {
    "id": "z146-terminal-macos-178",
    "platform": "macos",
    "group": "查看与文本",
    "groupId": "view",
    "prompt": "日志追加得很快，你想从最后一行往上倒着查看完整 app.log，用哪条？（变式 8）",
    "options": [
      "tac app.log",
      "head -n 5 app.log",
      "less +F app.log",
      "tail -f app.log"
    ],
    "answer": 0,
    "explain": "tac 按行倒序输出，适合先看最新日志；tail -f 会持续追踪，less +F 也是追踪模式，都不是倒序查看完整文件。"
  },
  {
    "id": "z146-terminal-macos-179",
    "platform": "macos",
    "group": "权限与账号",
    "groupId": "perm",
    "prompt": "macOS 上把当前用户的默认登录 Shell 改成 /bin/zsh，用哪条？（变式 8）",
    "options": [
      "sudo passwd -s /bin/zsh",
      "chsh -s /bin/zsh",
      "usermod -s /bin/zsh $USER",
      "dscl . -create /Users/$USER shell /bin/zsh"
    ],
    "answer": 1,
    "explain": "chsh 修改登录 Shell；目标必须出现在 /etc/shells。macOS 没有 Linux 的 usermod，dscl 的字段名也不是 shell。"
  },
  {
    "id": "z146-terminal-macos-180",
    "platform": "macos",
    "group": "进程与系统",
    "groupId": "proc",
    "prompt": "某个进程 PID 1234 卡住，想采样 5 秒看调用栈，用哪条？（变式 8）",
    "options": [
      "ps -p 1234",
      "sample 1234 5 -file /tmp/sample.txt",
      "kill -INFO 1234",
      "top -pid 1234"
    ],
    "answer": 1,
    "explain": "sample 会对进程做短时间采样并输出调用栈；ps 和 top 只能看快照，kill -INFO 不会生成调用栈报告。"
  },
  {
    "id": "z146-terminal-macos-181",
    "platform": "macos",
    "group": "网络与远程",
    "groupId": "net",
    "prompt": "想在 Mac 上浏览局域网 _http._tcp 的 Bonjour 服务，用哪条？（变式 8）",
    "options": [
      "arp -a",
      "dns-sd -B _http._tcp",
      "networksetup -listallnetworkservices",
      "mdfind _http._tcp"
    ],
    "answer": 1,
    "explain": "dns-sd -B 浏览 mDNS/Bonjour 服务实例；mdfind 是 Spotlight 搜索，networksetup 管理网络服务，arp 看邻居缓存。"
  },
  {
    "id": "z146-terminal-macos-182",
    "platform": "macos",
    "group": "开发与版本控制",
    "groupId": "dev",
    "prompt": "把单文件 hello.swift 编译成名为 hello 的可执行文件，用哪条？（变式 8）",
    "options": [
      "clang hello.swift -o hello",
      "swift build hello.swift",
      "xcodebuild -scheme hello",
      "swiftc hello.swift -o hello"
    ],
    "answer": 3,
    "explain": "swiftc 直接编译 Swift 源文件，-o 指定输出名。swift build 面向 Swift Package，xcodebuild 面向 Xcode 工程，clang 不能编译 Swift。"
  },
  {
    "id": "z146-terminal-macos-183",
    "platform": "macos",
    "group": "包管理与运行时",
    "groupId": "pkg",
    "prompt": "查看 Homebrew 管理的后台服务及运行状态，用哪条？（变式 8）",
    "options": [
      "brew doctor",
      "brew list",
      "brew services list",
      "launchctl list"
    ],
    "answer": 2,
    "explain": "brew services list 专门列出由 Homebrew 管理的 launchd 服务；brew list 列已安装包，brew doctor 做环境体检。"
  },
  {
    "id": "z146-terminal-macos-184",
    "platform": "macos",
    "group": "磁盘与归档",
    "groupId": "disk",
    "prompt": "查看 APFS 容器、卷和角色的层级关系，用哪条？（变式 8）",
    "options": [
      "mount",
      "df -h",
      "diskutil list",
      "diskutil apfs list"
    ],
    "answer": 3,
    "explain": "diskutil apfs list 会展示 APFS 容器与卷的关系；diskutil list 只看分区概览，df 和 mount 不展示 APFS 层级。"
  },
  {
    "id": "z146-terminal-macos-185",
    "platform": "macos",
    "group": "安全与加密",
    "groupId": "sec",
    "prompt": "App 已完成公证，想把公证票据附加到 MyApp.app，用哪条？（变式 8）",
    "options": [
      "stapler staple MyApp.app",
      "spctl --add MyApp.app",
      "notarytool submit MyApp.app",
      "codesign --deep -s 'Developer ID' MyApp.app"
    ],
    "answer": 0,
    "explain": "stapler staple 把已获取的公证票据附加到 App；codesign 负责签名，spctl 管评估策略，notarytool 负责提交公证。"
  },
  {
    "id": "z146-terminal-macos-186",
    "platform": "macos",
    "group": "容器与云",
    "groupId": "container",
    "prompt": "在 Apple Silicon Mac 上启动 Colima 的 Linux 容器虚拟机，用哪条？（变式 8）",
    "options": [
      "docker desktop start",
      "limactl start default",
      "multipass launch",
      "colima start"
    ],
    "answer": 3,
    "explain": "colima start 启动 Colima 管理的 Lima 虚拟机；limactl 是底层工具，Docker Desktop 是另一套产品。"
  },
  {
    "id": "z146-terminal-macos-187",
    "platform": "macos",
    "group": "多媒体与文档",
    "groupId": "media",
    "prompt": "把包含多尺寸 PNG 的 MyIcon.iconset 目录打包成 .icns，用哪条？（变式 8）",
    "options": [
      "assetutil --icns MyIcon.iconset",
      "png2icns MyIcon.iconset",
      "iconutil -c icns MyIcon.iconset",
      "sips -s format icns MyIcon.iconset"
    ],
    "answer": 2,
    "explain": "iconutil -c icns 专门把 iconset 目录转成 icns；sips 主要处理单张位图，命名和尺寸规则要由 iconset 保证。"
  },
  {
    "id": "z146-terminal-macos-188",
    "platform": "macos",
    "group": "平台专属",
    "groupId": "os",
    "prompt": "读取当前 Mac 的 NVRAM 启动参数 boot-args，用哪条？（变式 8）",
    "options": [
      "system_profiler SPHardwareDataType",
      "nvram boot-args",
      "pmset -g",
      "defaults read boot-args"
    ],
    "answer": 1,
    "explain": "nvram 直接读取固件 NVRAM 变量；defaults 读用户偏好，pmset 管电源，system_profiler 看硬件概览。"
  },
  {
    "id": "z146-terminal-macos-189",
    "platform": "macos",
    "group": "别名与符号",
    "groupId": "alias",
    "prompt": "在 zsh 中列出 PATH 里所有名为 python3 的匹配项，用哪条？（变式 8）",
    "options": [
      "whereis python3",
      "whence -a python3",
      "which python3",
      "command -v python3"
    ],
    "answer": 1,
    "explain": "whence -a 会列出所有匹配项；which 和 command -v 通常只给第一个，whereis 查的是文档和源码位置。"
  },
  {
    "id": "z146-terminal-macos-190",
    "platform": "macos",
    "group": "其他工具",
    "groupId": "other",
    "prompt": "只想筛出 app.log 中包含 ERROR 的行，以下哪条 Perl 单行命令正确？（变式 8）",
    "options": [
      "perl -ne 'print unless /ERROR/' app.log",
      "perl -e 'print ERROR' app.log",
      "perl -ne 'print if /ERROR/' app.log",
      "perl -pe 's/ERROR//' app.log"
    ],
    "answer": 2,
    "explain": "-n 逐行循环，-e 执行代码，print if /ERROR/ 只输出匹配行；-p 会自动打印所有行，unless 反而排除了 ERROR。"
  },
  {
    "id": "z146-terminal-macos-191",
    "platform": "macos",
    "group": "基础与导航",
    "groupId": "nav",
    "prompt": "在 macOS 终端里，想打印当前工作目录的绝对路径，最直接的是哪条？（变式 8）",
    "options": [
      "open .",
      "cd .",
      "pwd",
      "ls -d"
    ],
    "answer": 2,
    "explain": "pwd 输出当前目录的绝对路径；cd . 不改变目录，ls -d 和 open . 也不会打印路径。"
  },
  {
    "id": "z146-terminal-macos-192",
    "platform": "macos",
    "group": "文件与目录",
    "groupId": "file",
    "prompt": "要一次性创建 a/b/c 这种多层目录，且父目录不存在也不要报错，用哪条？（变式 8）",
    "options": [
      "cp -r a/b/c",
      "mkdir -p a/b/c",
      "mkdir a/b/c",
      "touch -p a/b/c"
    ],
    "answer": 1,
    "explain": "mkdir -p 会逐级创建缺失的父目录；不带 -p 时父目录不存在会失败。"
  },
  {
    "id": "z146-terminal-macos-193",
    "platform": "macos",
    "group": "查看与文本",
    "groupId": "view",
    "prompt": "只想查看 app.log 的前 20 行，用哪条最合适？（变式 8）",
    "options": [
      "cat app.log",
      "head -n 20 app.log",
      "tail -n 20 app.log",
      "sed -n '20p' app.log"
    ],
    "answer": 1,
    "explain": "head -n 20 显示前 20 行；tail 显示末尾，sed 的 20p 只打印第 20 行。"
  },
  {
    "id": "z146-terminal-macos-194",
    "platform": "macos",
    "group": "权限与账号",
    "groupId": "perm",
    "prompt": "要让 deploy.sh 获得执行权限，同时不改动其他权限位，用哪条？（变式 8）",
    "options": [
      "chown +x deploy.sh",
      "chmod -x deploy.sh",
      "chmod 777 deploy.sh",
      "chmod +x deploy.sh"
    ],
    "answer": 3,
    "explain": "chmod +x 只添加执行位；777 会放开所有权限，-x 反而移除执行位。"
  },
  {
    "id": "z146-terminal-macos-195",
    "platform": "macos",
    "group": "进程与系统",
    "groupId": "proc",
    "prompt": "想按完整命令行查找正在运行的 nginx 进程并显示 PID，用哪条？（变式 8）",
    "options": [
      "launchctl list nginx",
      "pkill nginx",
      "pgrep -fl nginx",
      "killall -0 nginx"
    ],
    "answer": 2,
    "explain": "pgrep -fl 同时匹配完整命令行并输出 PID 和命令行；pkill 会终止进程而不是只查看。"
  },
  {
    "id": "z146-terminal-macos-196",
    "platform": "macos",
    "group": "网络与远程",
    "groupId": "net",
    "prompt": "查看本机所有 TCP 监听端口及其对应进程，macOS 上常用哪条？（变式 8）",
    "options": [
      "scutil --dns",
      "netstat -an",
      "ifconfig",
      "sudo lsof -nP -iTCP -sTCP:LISTEN"
    ],
    "answer": 3,
    "explain": "lsof 的 -iTCP -sTCP:LISTEN 可以列出监听套接字和进程；ifconfig 只看网卡，netstat 不显示进程。"
  },
  {
    "id": "z146-terminal-macos-197",
    "platform": "macos",
    "group": "开发与版本控制",
    "groupId": "dev",
    "prompt": "想确认当前命令行实际使用的是哪一个 Xcode 开发者目录，用哪条？（变式 8）",
    "options": [
      "xcrun --sdk iphoneos --show-sdk-path",
      "xcodebuild -version",
      "xcode-select -p",
      "swift --version"
    ],
    "answer": 2,
    "explain": "xcode-select -p 打印当前 developer 目录；xcodebuild -version 只显示版本，不显示选中的路径。"
  },
  {
    "id": "z146-terminal-macos-198",
    "platform": "macos",
    "group": "包管理与运行时",
    "groupId": "pkg",
    "prompt": "列出 Homebrew 当前注册的服务及其运行状态，用哪条？（变式 8）",
    "options": [
      "launchctl list",
      "brew services list",
      "brew list",
      "brew doctor"
    ],
    "answer": 1,
    "explain": "brew services list 专门列出由 Homebrew 管理的服务；brew list 列出已安装包。"
  },
  {
    "id": "z146-terminal-macos-199",
    "platform": "macos",
    "group": "磁盘与归档",
    "groupId": "disk",
    "prompt": "用人类可读单位查看各卷的总容量和剩余空间，用哪条？（变式 8）",
    "options": [
      "lsblk",
      "du -sh",
      "df -h",
      "diskutil list"
    ],
    "answer": 2,
    "explain": "df -h 按 GB/MB 显示文件系统空间；du 统计目录占用，diskutil list 只列分区结构。"
  },
  {
    "id": "z146-terminal-macos-200",
    "platform": "macos",
    "group": "安全与加密",
    "groupId": "sec",
    "prompt": "验证一个 .app 的代码签名是否完整有效，用哪条？（变式 8）",
    "options": [
      "security find-identity -v -p codesigning",
      "spctl --master-disable",
      "codesign --verify --deep --strict Foo.app",
      "xattr -d com.apple.quarantine Foo.app"
    ],
    "answer": 2,
    "explain": "codesign --verify 检查签名；spctl 管 Gatekeeper 策略，xattr 只是去隔离属性。"
  },
  {
    "id": "z146-terminal-macos-201",
    "platform": "macos",
    "group": "基础与导航",
    "groupId": "nav",
    "prompt": "在 zsh 里，想把 Ctrl-R 改成按当前输入前缀搜索历史，应该执行哪条？（变式 9）",
    "options": [
      "stty -ixon",
      "bind -x '\"\\C-r\": history-search-backward'",
      "bindkey '^R' history-search-backward",
      "setopt hist_ignore_all_dups"
    ],
    "answer": 2,
    "explain": "zsh 用 bindkey 管理键位；bind -x 属于 bash。history-search-backward 会按已输入前缀搜索历史。"
  },
  {
    "id": "z146-terminal-macos-202",
    "platform": "macos",
    "group": "文件与目录",
    "groupId": "file",
    "prompt": "需要让两个进程通过一条命名管道传递数据，第一步创建 FIFO，用哪条？（变式 9）",
    "options": [
      "touch /tmp/myfifo",
      "mkfifo /tmp/myfifo",
      "ln -s /tmp/myfifo /tmp/fifo-link",
      "mkfile 1m /tmp/myfifo"
    ],
    "answer": 1,
    "explain": "mkfifo 创建 FIFO 特殊文件。touch 只创建普通空文件，ln -s 是符号链接，mkfile 创建的是普通文件。"
  },
  {
    "id": "z146-terminal-macos-203",
    "platform": "macos",
    "group": "查看与文本",
    "groupId": "view",
    "prompt": "日志追加得很快，你想从最后一行往上倒着查看完整 app.log，用哪条？（变式 9）",
    "options": [
      "tail -f app.log",
      "less +F app.log",
      "tac app.log",
      "head -n 5 app.log"
    ],
    "answer": 2,
    "explain": "tac 按行倒序输出，适合先看最新日志；tail -f 会持续追踪，less +F 也是追踪模式，都不是倒序查看完整文件。"
  },
  {
    "id": "z146-terminal-macos-204",
    "platform": "macos",
    "group": "权限与账号",
    "groupId": "perm",
    "prompt": "macOS 上把当前用户的默认登录 Shell 改成 /bin/zsh，用哪条？（变式 9）",
    "options": [
      "sudo passwd -s /bin/zsh",
      "chsh -s /bin/zsh",
      "dscl . -create /Users/$USER shell /bin/zsh",
      "usermod -s /bin/zsh $USER"
    ],
    "answer": 1,
    "explain": "chsh 修改登录 Shell；目标必须出现在 /etc/shells。macOS 没有 Linux 的 usermod，dscl 的字段名也不是 shell。"
  },
  {
    "id": "z146-terminal-macos-205",
    "platform": "macos",
    "group": "进程与系统",
    "groupId": "proc",
    "prompt": "某个进程 PID 1234 卡住，想采样 5 秒看调用栈，用哪条？（变式 9）",
    "options": [
      "top -pid 1234",
      "ps -p 1234",
      "sample 1234 5 -file /tmp/sample.txt",
      "kill -INFO 1234"
    ],
    "answer": 2,
    "explain": "sample 会对进程做短时间采样并输出调用栈；ps 和 top 只能看快照，kill -INFO 不会生成调用栈报告。"
  },
  {
    "id": "z146-terminal-macos-206",
    "platform": "macos",
    "group": "网络与远程",
    "groupId": "net",
    "prompt": "想在 Mac 上浏览局域网 _http._tcp 的 Bonjour 服务，用哪条？（变式 9）",
    "options": [
      "mdfind _http._tcp",
      "arp -a",
      "dns-sd -B _http._tcp",
      "networksetup -listallnetworkservices"
    ],
    "answer": 2,
    "explain": "dns-sd -B 浏览 mDNS/Bonjour 服务实例；mdfind 是 Spotlight 搜索，networksetup 管理网络服务，arp 看邻居缓存。"
  },
  {
    "id": "z146-terminal-macos-207",
    "platform": "macos",
    "group": "开发与版本控制",
    "groupId": "dev",
    "prompt": "把单文件 hello.swift 编译成名为 hello 的可执行文件，用哪条？（变式 9）",
    "options": [
      "swiftc hello.swift -o hello",
      "clang hello.swift -o hello",
      "swift build hello.swift",
      "xcodebuild -scheme hello"
    ],
    "answer": 0,
    "explain": "swiftc 直接编译 Swift 源文件，-o 指定输出名。swift build 面向 Swift Package，xcodebuild 面向 Xcode 工程，clang 不能编译 Swift。"
  },
  {
    "id": "z146-terminal-macos-208",
    "platform": "macos",
    "group": "包管理与运行时",
    "groupId": "pkg",
    "prompt": "查看 Homebrew 管理的后台服务及运行状态，用哪条？（变式 9）",
    "options": [
      "brew services list",
      "launchctl list",
      "brew list",
      "brew doctor"
    ],
    "answer": 0,
    "explain": "brew services list 专门列出由 Homebrew 管理的 launchd 服务；brew list 列已安装包，brew doctor 做环境体检。"
  },
  {
    "id": "z146-terminal-macos-209",
    "platform": "macos",
    "group": "磁盘与归档",
    "groupId": "disk",
    "prompt": "查看 APFS 容器、卷和角色的层级关系，用哪条？（变式 9）",
    "options": [
      "mount",
      "df -h",
      "diskutil apfs list",
      "diskutil list"
    ],
    "answer": 2,
    "explain": "diskutil apfs list 会展示 APFS 容器与卷的关系；diskutil list 只看分区概览，df 和 mount 不展示 APFS 层级。"
  },
  {
    "id": "z146-terminal-macos-210",
    "platform": "macos",
    "group": "安全与加密",
    "groupId": "sec",
    "prompt": "App 已完成公证，想把公证票据附加到 MyApp.app，用哪条？（变式 9）",
    "options": [
      "codesign --deep -s 'Developer ID' MyApp.app",
      "stapler staple MyApp.app",
      "spctl --add MyApp.app",
      "notarytool submit MyApp.app"
    ],
    "answer": 1,
    "explain": "stapler staple 把已获取的公证票据附加到 App；codesign 负责签名，spctl 管评估策略，notarytool 负责提交公证。"
  },
  {
    "id": "z146-terminal-macos-211",
    "platform": "macos",
    "group": "容器与云",
    "groupId": "container",
    "prompt": "在 Apple Silicon Mac 上启动 Colima 的 Linux 容器虚拟机，用哪条？（变式 9）",
    "options": [
      "docker desktop start",
      "limactl start default",
      "multipass launch",
      "colima start"
    ],
    "answer": 3,
    "explain": "colima start 启动 Colima 管理的 Lima 虚拟机；limactl 是底层工具，Docker Desktop 是另一套产品。"
  },
  {
    "id": "z146-terminal-macos-212",
    "platform": "macos",
    "group": "多媒体与文档",
    "groupId": "media",
    "prompt": "把包含多尺寸 PNG 的 MyIcon.iconset 目录打包成 .icns，用哪条？（变式 9）",
    "options": [
      "assetutil --icns MyIcon.iconset",
      "sips -s format icns MyIcon.iconset",
      "iconutil -c icns MyIcon.iconset",
      "png2icns MyIcon.iconset"
    ],
    "answer": 2,
    "explain": "iconutil -c icns 专门把 iconset 目录转成 icns；sips 主要处理单张位图，命名和尺寸规则要由 iconset 保证。"
  },
  {
    "id": "z146-terminal-macos-213",
    "platform": "macos",
    "group": "平台专属",
    "groupId": "os",
    "prompt": "读取当前 Mac 的 NVRAM 启动参数 boot-args，用哪条？（变式 9）",
    "options": [
      "defaults read boot-args",
      "pmset -g",
      "system_profiler SPHardwareDataType",
      "nvram boot-args"
    ],
    "answer": 3,
    "explain": "nvram 直接读取固件 NVRAM 变量；defaults 读用户偏好，pmset 管电源，system_profiler 看硬件概览。"
  },
  {
    "id": "z146-terminal-macos-214",
    "platform": "macos",
    "group": "别名与符号",
    "groupId": "alias",
    "prompt": "在 zsh 中列出 PATH 里所有名为 python3 的匹配项，用哪条？（变式 9）",
    "options": [
      "whence -a python3",
      "which python3",
      "command -v python3",
      "whereis python3"
    ],
    "answer": 0,
    "explain": "whence -a 会列出所有匹配项；which 和 command -v 通常只给第一个，whereis 查的是文档和源码位置。"
  },
  {
    "id": "z146-terminal-macos-215",
    "platform": "macos",
    "group": "其他工具",
    "groupId": "other",
    "prompt": "只想筛出 app.log 中包含 ERROR 的行，以下哪条 Perl 单行命令正确？（变式 9）",
    "options": [
      "perl -pe 's/ERROR//' app.log",
      "perl -ne 'print unless /ERROR/' app.log",
      "perl -e 'print ERROR' app.log",
      "perl -ne 'print if /ERROR/' app.log"
    ],
    "answer": 3,
    "explain": "-n 逐行循环，-e 执行代码，print if /ERROR/ 只输出匹配行；-p 会自动打印所有行，unless 反而排除了 ERROR。"
  },
  {
    "id": "z146-terminal-macos-216",
    "platform": "macos",
    "group": "基础与导航",
    "groupId": "nav",
    "prompt": "在 macOS 终端里，想打印当前工作目录的绝对路径，最直接的是哪条？（变式 9）",
    "options": [
      "open .",
      "cd .",
      "ls -d",
      "pwd"
    ],
    "answer": 3,
    "explain": "pwd 输出当前目录的绝对路径；cd . 不改变目录，ls -d 和 open . 也不会打印路径。"
  },
  {
    "id": "z146-terminal-macos-217",
    "platform": "macos",
    "group": "文件与目录",
    "groupId": "file",
    "prompt": "要一次性创建 a/b/c 这种多层目录，且父目录不存在也不要报错，用哪条？（变式 9）",
    "options": [
      "cp -r a/b/c",
      "mkdir -p a/b/c",
      "touch -p a/b/c",
      "mkdir a/b/c"
    ],
    "answer": 1,
    "explain": "mkdir -p 会逐级创建缺失的父目录；不带 -p 时父目录不存在会失败。"
  },
  {
    "id": "z146-terminal-macos-218",
    "platform": "macos",
    "group": "查看与文本",
    "groupId": "view",
    "prompt": "只想查看 app.log 的前 20 行，用哪条最合适？（变式 9）",
    "options": [
      "cat app.log",
      "head -n 20 app.log",
      "sed -n '20p' app.log",
      "tail -n 20 app.log"
    ],
    "answer": 1,
    "explain": "head -n 20 显示前 20 行；tail 显示末尾，sed 的 20p 只打印第 20 行。"
  },
  {
    "id": "z146-terminal-macos-219",
    "platform": "macos",
    "group": "权限与账号",
    "groupId": "perm",
    "prompt": "要让 deploy.sh 获得执行权限，同时不改动其他权限位，用哪条？（变式 9）",
    "options": [
      "chown +x deploy.sh",
      "chmod -x deploy.sh",
      "chmod +x deploy.sh",
      "chmod 777 deploy.sh"
    ],
    "answer": 2,
    "explain": "chmod +x 只添加执行位；777 会放开所有权限，-x 反而移除执行位。"
  },
  {
    "id": "z146-terminal-macos-220",
    "platform": "macos",
    "group": "进程与系统",
    "groupId": "proc",
    "prompt": "想按完整命令行查找正在运行的 nginx 进程并显示 PID，用哪条？（变式 9）",
    "options": [
      "launchctl list nginx",
      "pkill nginx",
      "killall -0 nginx",
      "pgrep -fl nginx"
    ],
    "answer": 3,
    "explain": "pgrep -fl 同时匹配完整命令行并输出 PID 和命令行；pkill 会终止进程而不是只查看。"
  },
  {
    "id": "z146-terminal-macos-221",
    "platform": "macos",
    "group": "网络与远程",
    "groupId": "net",
    "prompt": "查看本机所有 TCP 监听端口及其对应进程，macOS 上常用哪条？（变式 9）",
    "options": [
      "scutil --dns",
      "netstat -an",
      "sudo lsof -nP -iTCP -sTCP:LISTEN",
      "ifconfig"
    ],
    "answer": 2,
    "explain": "lsof 的 -iTCP -sTCP:LISTEN 可以列出监听套接字和进程；ifconfig 只看网卡，netstat 不显示进程。"
  },
  {
    "id": "z146-terminal-macos-222",
    "platform": "macos",
    "group": "开发与版本控制",
    "groupId": "dev",
    "prompt": "想确认当前命令行实际使用的是哪一个 Xcode 开发者目录，用哪条？（变式 9）",
    "options": [
      "xcrun --sdk iphoneos --show-sdk-path",
      "xcodebuild -version",
      "swift --version",
      "xcode-select -p"
    ],
    "answer": 3,
    "explain": "xcode-select -p 打印当前 developer 目录；xcodebuild -version 只显示版本，不显示选中的路径。"
  },
  {
    "id": "z146-terminal-macos-223",
    "platform": "macos",
    "group": "包管理与运行时",
    "groupId": "pkg",
    "prompt": "列出 Homebrew 当前注册的服务及其运行状态，用哪条？（变式 9）",
    "options": [
      "launchctl list",
      "brew services list",
      "brew doctor",
      "brew list"
    ],
    "answer": 1,
    "explain": "brew services list 专门列出由 Homebrew 管理的服务；brew list 列出已安装包。"
  },
  {
    "id": "z146-terminal-macos-224",
    "platform": "macos",
    "group": "磁盘与归档",
    "groupId": "disk",
    "prompt": "用人类可读单位查看各卷的总容量和剩余空间，用哪条？（变式 9）",
    "options": [
      "lsblk",
      "du -sh",
      "diskutil list",
      "df -h"
    ],
    "answer": 3,
    "explain": "df -h 按 GB/MB 显示文件系统空间；du 统计目录占用，diskutil list 只列分区结构。"
  },
  {
    "id": "z146-terminal-macos-225",
    "platform": "macos",
    "group": "安全与加密",
    "groupId": "sec",
    "prompt": "验证一个 .app 的代码签名是否完整有效，用哪条？（变式 9）",
    "options": [
      "security find-identity -v -p codesigning",
      "spctl --master-disable",
      "xattr -d com.apple.quarantine Foo.app",
      "codesign --verify --deep --strict Foo.app"
    ],
    "answer": 3,
    "explain": "codesign --verify 检查签名；spctl 管 Gatekeeper 策略，xattr 只是去隔离属性。"
  },
  {
    "id": "z146-terminal-macos-226",
    "platform": "macos",
    "group": "基础与导航",
    "groupId": "nav",
    "prompt": "在 zsh 里，想把 Ctrl-R 改成按当前输入前缀搜索历史，应该执行哪条？（变式 10）",
    "options": [
      "bind -x '\"\\C-r\": history-search-backward'",
      "bindkey '^R' history-search-backward",
      "setopt hist_ignore_all_dups",
      "stty -ixon"
    ],
    "answer": 1,
    "explain": "zsh 用 bindkey 管理键位；bind -x 属于 bash。history-search-backward 会按已输入前缀搜索历史。"
  },
  {
    "id": "z146-terminal-macos-227",
    "platform": "macos",
    "group": "文件与目录",
    "groupId": "file",
    "prompt": "需要让两个进程通过一条命名管道传递数据，第一步创建 FIFO，用哪条？（变式 10）",
    "options": [
      "mkfifo /tmp/myfifo",
      "ln -s /tmp/myfifo /tmp/fifo-link",
      "mkfile 1m /tmp/myfifo",
      "touch /tmp/myfifo"
    ],
    "answer": 0,
    "explain": "mkfifo 创建 FIFO 特殊文件。touch 只创建普通空文件，ln -s 是符号链接，mkfile 创建的是普通文件。"
  },
  {
    "id": "z146-terminal-macos-228",
    "platform": "macos",
    "group": "查看与文本",
    "groupId": "view",
    "prompt": "日志追加得很快，你想从最后一行往上倒着查看完整 app.log，用哪条？（变式 10）",
    "options": [
      "head -n 5 app.log",
      "tac app.log",
      "less +F app.log",
      "tail -f app.log"
    ],
    "answer": 1,
    "explain": "tac 按行倒序输出，适合先看最新日志；tail -f 会持续追踪，less +F 也是追踪模式，都不是倒序查看完整文件。"
  },
  {
    "id": "z146-terminal-macos-229",
    "platform": "macos",
    "group": "权限与账号",
    "groupId": "perm",
    "prompt": "macOS 上把当前用户的默认登录 Shell 改成 /bin/zsh，用哪条？（变式 10）",
    "options": [
      "dscl . -create /Users/$USER shell /bin/zsh",
      "sudo passwd -s /bin/zsh",
      "usermod -s /bin/zsh $USER",
      "chsh -s /bin/zsh"
    ],
    "answer": 3,
    "explain": "chsh 修改登录 Shell；目标必须出现在 /etc/shells。macOS 没有 Linux 的 usermod，dscl 的字段名也不是 shell。"
  },
  {
    "id": "z146-terminal-macos-230",
    "platform": "macos",
    "group": "进程与系统",
    "groupId": "proc",
    "prompt": "某个进程 PID 1234 卡住，想采样 5 秒看调用栈，用哪条？（变式 10）",
    "options": [
      "ps -p 1234",
      "sample 1234 5 -file /tmp/sample.txt",
      "kill -INFO 1234",
      "top -pid 1234"
    ],
    "answer": 1,
    "explain": "sample 会对进程做短时间采样并输出调用栈；ps 和 top 只能看快照，kill -INFO 不会生成调用栈报告。"
  },
  {
    "id": "z146-terminal-macos-231",
    "platform": "macos",
    "group": "网络与远程",
    "groupId": "net",
    "prompt": "想在 Mac 上浏览局域网 _http._tcp 的 Bonjour 服务，用哪条？（变式 10）",
    "options": [
      "arp -a",
      "dns-sd -B _http._tcp",
      "mdfind _http._tcp",
      "networksetup -listallnetworkservices"
    ],
    "answer": 1,
    "explain": "dns-sd -B 浏览 mDNS/Bonjour 服务实例；mdfind 是 Spotlight 搜索，networksetup 管理网络服务，arp 看邻居缓存。"
  },
  {
    "id": "z146-terminal-macos-232",
    "platform": "macos",
    "group": "开发与版本控制",
    "groupId": "dev",
    "prompt": "把单文件 hello.swift 编译成名为 hello 的可执行文件，用哪条？（变式 10）",
    "options": [
      "clang hello.swift -o hello",
      "swift build hello.swift",
      "swiftc hello.swift -o hello",
      "xcodebuild -scheme hello"
    ],
    "answer": 2,
    "explain": "swiftc 直接编译 Swift 源文件，-o 指定输出名。swift build 面向 Swift Package，xcodebuild 面向 Xcode 工程，clang 不能编译 Swift。"
  },
  {
    "id": "z146-terminal-macos-233",
    "platform": "macos",
    "group": "包管理与运行时",
    "groupId": "pkg",
    "prompt": "查看 Homebrew 管理的后台服务及运行状态，用哪条？（变式 10）",
    "options": [
      "launchctl list",
      "brew list",
      "brew doctor",
      "brew services list"
    ],
    "answer": 3,
    "explain": "brew services list 专门列出由 Homebrew 管理的 launchd 服务；brew list 列已安装包，brew doctor 做环境体检。"
  },
  {
    "id": "z146-terminal-macos-234",
    "platform": "macos",
    "group": "磁盘与归档",
    "groupId": "disk",
    "prompt": "查看 APFS 容器、卷和角色的层级关系，用哪条？（变式 10）",
    "options": [
      "diskutil apfs list",
      "mount",
      "diskutil list",
      "df -h"
    ],
    "answer": 0,
    "explain": "diskutil apfs list 会展示 APFS 容器与卷的关系；diskutil list 只看分区概览，df 和 mount 不展示 APFS 层级。"
  },
  {
    "id": "z146-terminal-macos-235",
    "platform": "macos",
    "group": "安全与加密",
    "groupId": "sec",
    "prompt": "App 已完成公证，想把公证票据附加到 MyApp.app，用哪条？（变式 10）",
    "options": [
      "stapler staple MyApp.app",
      "spctl --add MyApp.app",
      "notarytool submit MyApp.app",
      "codesign --deep -s 'Developer ID' MyApp.app"
    ],
    "answer": 0,
    "explain": "stapler staple 把已获取的公证票据附加到 App；codesign 负责签名，spctl 管评估策略，notarytool 负责提交公证。"
  },
  {
    "id": "z146-terminal-macos-236",
    "platform": "macos",
    "group": "容器与云",
    "groupId": "container",
    "prompt": "在 Apple Silicon Mac 上启动 Colima 的 Linux 容器虚拟机，用哪条？（变式 10）",
    "options": [
      "docker desktop start",
      "multipass launch",
      "limactl start default",
      "colima start"
    ],
    "answer": 3,
    "explain": "colima start 启动 Colima 管理的 Lima 虚拟机；limactl 是底层工具，Docker Desktop 是另一套产品。"
  },
  {
    "id": "z146-terminal-macos-237",
    "platform": "macos",
    "group": "多媒体与文档",
    "groupId": "media",
    "prompt": "把包含多尺寸 PNG 的 MyIcon.iconset 目录打包成 .icns，用哪条？（变式 10）",
    "options": [
      "iconutil -c icns MyIcon.iconset",
      "assetutil --icns MyIcon.iconset",
      "png2icns MyIcon.iconset",
      "sips -s format icns MyIcon.iconset"
    ],
    "answer": 0,
    "explain": "iconutil -c icns 专门把 iconset 目录转成 icns；sips 主要处理单张位图，命名和尺寸规则要由 iconset 保证。"
  },
  {
    "id": "z146-terminal-macos-238",
    "platform": "macos",
    "group": "平台专属",
    "groupId": "os",
    "prompt": "读取当前 Mac 的 NVRAM 启动参数 boot-args，用哪条？（变式 10）",
    "options": [
      "nvram boot-args",
      "system_profiler SPHardwareDataType",
      "pmset -g",
      "defaults read boot-args"
    ],
    "answer": 0,
    "explain": "nvram 直接读取固件 NVRAM 变量；defaults 读用户偏好，pmset 管电源，system_profiler 看硬件概览。"
  },
  {
    "id": "z146-terminal-macos-239",
    "platform": "macos",
    "group": "别名与符号",
    "groupId": "alias",
    "prompt": "在 zsh 中列出 PATH 里所有名为 python3 的匹配项，用哪条？（变式 10）",
    "options": [
      "whereis python3",
      "which python3",
      "command -v python3",
      "whence -a python3"
    ],
    "answer": 3,
    "explain": "whence -a 会列出所有匹配项；which 和 command -v 通常只给第一个，whereis 查的是文档和源码位置。"
  },
  {
    "id": "z146-terminal-macos-240",
    "platform": "macos",
    "group": "其他工具",
    "groupId": "other",
    "prompt": "只想筛出 app.log 中包含 ERROR 的行，以下哪条 Perl 单行命令正确？（变式 10）",
    "options": [
      "perl -ne 'print unless /ERROR/' app.log",
      "perl -e 'print ERROR' app.log",
      "perl -pe 's/ERROR//' app.log",
      "perl -ne 'print if /ERROR/' app.log"
    ],
    "answer": 3,
    "explain": "-n 逐行循环，-e 执行代码，print if /ERROR/ 只输出匹配行；-p 会自动打印所有行，unless 反而排除了 ERROR。"
  },
  {
    "id": "z146-terminal-macos-241",
    "platform": "macos",
    "group": "基础与导航",
    "groupId": "nav",
    "prompt": "在 macOS 终端里，想打印当前工作目录的绝对路径，最直接的是哪条？（变式 10）",
    "options": [
      "ls -d",
      "open .",
      "pwd",
      "cd ."
    ],
    "answer": 2,
    "explain": "pwd 输出当前目录的绝对路径；cd . 不改变目录，ls -d 和 open . 也不会打印路径。"
  },
  {
    "id": "z146-terminal-macos-242",
    "platform": "macos",
    "group": "文件与目录",
    "groupId": "file",
    "prompt": "要一次性创建 a/b/c 这种多层目录，且父目录不存在也不要报错，用哪条？（变式 10）",
    "options": [
      "touch -p a/b/c",
      "cp -r a/b/c",
      "mkdir a/b/c",
      "mkdir -p a/b/c"
    ],
    "answer": 3,
    "explain": "mkdir -p 会逐级创建缺失的父目录；不带 -p 时父目录不存在会失败。"
  },
  {
    "id": "z146-terminal-macos-243",
    "platform": "macos",
    "group": "查看与文本",
    "groupId": "view",
    "prompt": "只想查看 app.log 的前 20 行，用哪条最合适？（变式 10）",
    "options": [
      "sed -n '20p' app.log",
      "cat app.log",
      "tail -n 20 app.log",
      "head -n 20 app.log"
    ],
    "answer": 3,
    "explain": "head -n 20 显示前 20 行；tail 显示末尾，sed 的 20p 只打印第 20 行。"
  },
  {
    "id": "z146-terminal-macos-244",
    "platform": "macos",
    "group": "权限与账号",
    "groupId": "perm",
    "prompt": "要让 deploy.sh 获得执行权限，同时不改动其他权限位，用哪条？（变式 10）",
    "options": [
      "chmod +x deploy.sh",
      "chown +x deploy.sh",
      "chmod 777 deploy.sh",
      "chmod -x deploy.sh"
    ],
    "answer": 0,
    "explain": "chmod +x 只添加执行位；777 会放开所有权限，-x 反而移除执行位。"
  },
  {
    "id": "z146-terminal-macos-245",
    "platform": "macos",
    "group": "进程与系统",
    "groupId": "proc",
    "prompt": "想按完整命令行查找正在运行的 nginx 进程并显示 PID，用哪条？（变式 10）",
    "options": [
      "killall -0 nginx",
      "launchctl list nginx",
      "pgrep -fl nginx",
      "pkill nginx"
    ],
    "answer": 2,
    "explain": "pgrep -fl 同时匹配完整命令行并输出 PID 和命令行；pkill 会终止进程而不是只查看。"
  },
  {
    "id": "z146-terminal-macos-246",
    "platform": "macos",
    "group": "网络与远程",
    "groupId": "net",
    "prompt": "查看本机所有 TCP 监听端口及其对应进程，macOS 上常用哪条？（变式 10）",
    "options": [
      "sudo lsof -nP -iTCP -sTCP:LISTEN",
      "scutil --dns",
      "ifconfig",
      "netstat -an"
    ],
    "answer": 0,
    "explain": "lsof 的 -iTCP -sTCP:LISTEN 可以列出监听套接字和进程；ifconfig 只看网卡，netstat 不显示进程。"
  },
  {
    "id": "z146-terminal-macos-247",
    "platform": "macos",
    "group": "开发与版本控制",
    "groupId": "dev",
    "prompt": "想确认当前命令行实际使用的是哪一个 Xcode 开发者目录，用哪条？（变式 10）",
    "options": [
      "swift --version",
      "xcrun --sdk iphoneos --show-sdk-path",
      "xcode-select -p",
      "xcodebuild -version"
    ],
    "answer": 2,
    "explain": "xcode-select -p 打印当前 developer 目录；xcodebuild -version 只显示版本，不显示选中的路径。"
  },
  {
    "id": "z146-terminal-macos-248",
    "platform": "macos",
    "group": "包管理与运行时",
    "groupId": "pkg",
    "prompt": "列出 Homebrew 当前注册的服务及其运行状态，用哪条？（变式 10）",
    "options": [
      "brew doctor",
      "launchctl list",
      "brew list",
      "brew services list"
    ],
    "answer": 3,
    "explain": "brew services list 专门列出由 Homebrew 管理的服务；brew list 列出已安装包。"
  },
  {
    "id": "z146-terminal-macos-249",
    "platform": "macos",
    "group": "磁盘与归档",
    "groupId": "disk",
    "prompt": "用人类可读单位查看各卷的总容量和剩余空间，用哪条？（变式 10）",
    "options": [
      "diskutil list",
      "lsblk",
      "df -h",
      "du -sh"
    ],
    "answer": 2,
    "explain": "df -h 按 GB/MB 显示文件系统空间；du 统计目录占用，diskutil list 只列分区结构。"
  },
  {
    "id": "z146-terminal-macos-250",
    "platform": "macos",
    "group": "安全与加密",
    "groupId": "sec",
    "prompt": "验证一个 .app 的代码签名是否完整有效，用哪条？（变式 10）",
    "options": [
      "xattr -d com.apple.quarantine Foo.app",
      "security find-identity -v -p codesigning",
      "codesign --verify --deep --strict Foo.app",
      "spctl --master-disable"
    ],
    "answer": 2,
    "explain": "codesign --verify 检查签名；spctl 管 Gatekeeper 策略，xattr 只是去隔离属性。"
  },
  {
    "id": "z146-terminal-macos-251",
    "platform": "macos",
    "group": "基础与导航",
    "groupId": "nav",
    "prompt": "在 zsh 里，想把 Ctrl-R 改成按当前输入前缀搜索历史，应该执行哪条？（变式 11）",
    "options": [
      "stty -ixon",
      "bindkey '^R' history-search-backward",
      "bind -x '\"\\C-r\": history-search-backward'",
      "setopt hist_ignore_all_dups"
    ],
    "answer": 1,
    "explain": "zsh 用 bindkey 管理键位；bind -x 属于 bash。history-search-backward 会按已输入前缀搜索历史。"
  },
  {
    "id": "z146-terminal-macos-252",
    "platform": "macos",
    "group": "文件与目录",
    "groupId": "file",
    "prompt": "需要让两个进程通过一条命名管道传递数据，第一步创建 FIFO，用哪条？（变式 11）",
    "options": [
      "touch /tmp/myfifo",
      "ln -s /tmp/myfifo /tmp/fifo-link",
      "mkfifo /tmp/myfifo",
      "mkfile 1m /tmp/myfifo"
    ],
    "answer": 2,
    "explain": "mkfifo 创建 FIFO 特殊文件。touch 只创建普通空文件，ln -s 是符号链接，mkfile 创建的是普通文件。"
  },
  {
    "id": "z146-terminal-macos-253",
    "platform": "macos",
    "group": "查看与文本",
    "groupId": "view",
    "prompt": "日志追加得很快，你想从最后一行往上倒着查看完整 app.log，用哪条？（变式 11）",
    "options": [
      "tail -f app.log",
      "tac app.log",
      "head -n 5 app.log",
      "less +F app.log"
    ],
    "answer": 1,
    "explain": "tac 按行倒序输出，适合先看最新日志；tail -f 会持续追踪，less +F 也是追踪模式，都不是倒序查看完整文件。"
  },
  {
    "id": "z146-terminal-macos-254",
    "platform": "macos",
    "group": "权限与账号",
    "groupId": "perm",
    "prompt": "macOS 上把当前用户的默认登录 Shell 改成 /bin/zsh，用哪条？（变式 11）",
    "options": [
      "usermod -s /bin/zsh $USER",
      "chsh -s /bin/zsh",
      "sudo passwd -s /bin/zsh",
      "dscl . -create /Users/$USER shell /bin/zsh"
    ],
    "answer": 1,
    "explain": "chsh 修改登录 Shell；目标必须出现在 /etc/shells。macOS 没有 Linux 的 usermod，dscl 的字段名也不是 shell。"
  },
  {
    "id": "z146-terminal-macos-255",
    "platform": "macos",
    "group": "进程与系统",
    "groupId": "proc",
    "prompt": "某个进程 PID 1234 卡住，想采样 5 秒看调用栈，用哪条？（变式 11）",
    "options": [
      "top -pid 1234",
      "sample 1234 5 -file /tmp/sample.txt",
      "ps -p 1234",
      "kill -INFO 1234"
    ],
    "answer": 1,
    "explain": "sample 会对进程做短时间采样并输出调用栈；ps 和 top 只能看快照，kill -INFO 不会生成调用栈报告。"
  },
  {
    "id": "z146-terminal-macos-256",
    "platform": "macos",
    "group": "网络与远程",
    "groupId": "net",
    "prompt": "想在 Mac 上浏览局域网 _http._tcp 的 Bonjour 服务，用哪条？（变式 11）",
    "options": [
      "arp -a",
      "dns-sd -B _http._tcp",
      "networksetup -listallnetworkservices",
      "mdfind _http._tcp"
    ],
    "answer": 1,
    "explain": "dns-sd -B 浏览 mDNS/Bonjour 服务实例；mdfind 是 Spotlight 搜索，networksetup 管理网络服务，arp 看邻居缓存。"
  },
  {
    "id": "z146-terminal-macos-257",
    "platform": "macos",
    "group": "开发与版本控制",
    "groupId": "dev",
    "prompt": "把单文件 hello.swift 编译成名为 hello 的可执行文件，用哪条？（变式 11）",
    "options": [
      "clang hello.swift -o hello",
      "swift build hello.swift",
      "xcodebuild -scheme hello",
      "swiftc hello.swift -o hello"
    ],
    "answer": 3,
    "explain": "swiftc 直接编译 Swift 源文件，-o 指定输出名。swift build 面向 Swift Package，xcodebuild 面向 Xcode 工程，clang 不能编译 Swift。"
  },
  {
    "id": "z146-terminal-macos-258",
    "platform": "macos",
    "group": "包管理与运行时",
    "groupId": "pkg",
    "prompt": "查看 Homebrew 管理的后台服务及运行状态，用哪条？（变式 11）",
    "options": [
      "brew services list",
      "brew doctor",
      "brew list",
      "launchctl list"
    ],
    "answer": 0,
    "explain": "brew services list 专门列出由 Homebrew 管理的 launchd 服务；brew list 列已安装包，brew doctor 做环境体检。"
  },
  {
    "id": "z146-terminal-macos-259",
    "platform": "macos",
    "group": "磁盘与归档",
    "groupId": "disk",
    "prompt": "查看 APFS 容器、卷和角色的层级关系，用哪条？（变式 11）",
    "options": [
      "diskutil list",
      "df -h",
      "mount",
      "diskutil apfs list"
    ],
    "answer": 3,
    "explain": "diskutil apfs list 会展示 APFS 容器与卷的关系；diskutil list 只看分区概览，df 和 mount 不展示 APFS 层级。"
  },
  {
    "id": "z146-terminal-macos-260",
    "platform": "macos",
    "group": "安全与加密",
    "groupId": "sec",
    "prompt": "App 已完成公证，想把公证票据附加到 MyApp.app，用哪条？（变式 11）",
    "options": [
      "codesign --deep -s 'Developer ID' MyApp.app",
      "spctl --add MyApp.app",
      "stapler staple MyApp.app",
      "notarytool submit MyApp.app"
    ],
    "answer": 2,
    "explain": "stapler staple 把已获取的公证票据附加到 App；codesign 负责签名，spctl 管评估策略，notarytool 负责提交公证。"
  },
  {
    "id": "z146-terminal-macos-261",
    "platform": "macos",
    "group": "容器与云",
    "groupId": "container",
    "prompt": "在 Apple Silicon Mac 上启动 Colima 的 Linux 容器虚拟机，用哪条？（变式 11）",
    "options": [
      "colima start",
      "limactl start default",
      "multipass launch",
      "docker desktop start"
    ],
    "answer": 0,
    "explain": "colima start 启动 Colima 管理的 Lima 虚拟机；limactl 是底层工具，Docker Desktop 是另一套产品。"
  },
  {
    "id": "z146-terminal-macos-262",
    "platform": "macos",
    "group": "多媒体与文档",
    "groupId": "media",
    "prompt": "把包含多尺寸 PNG 的 MyIcon.iconset 目录打包成 .icns，用哪条？（变式 11）",
    "options": [
      "png2icns MyIcon.iconset",
      "iconutil -c icns MyIcon.iconset",
      "assetutil --icns MyIcon.iconset",
      "sips -s format icns MyIcon.iconset"
    ],
    "answer": 1,
    "explain": "iconutil -c icns 专门把 iconset 目录转成 icns；sips 主要处理单张位图，命名和尺寸规则要由 iconset 保证。"
  },
  {
    "id": "z146-terminal-macos-263",
    "platform": "macos",
    "group": "平台专属",
    "groupId": "os",
    "prompt": "读取当前 Mac 的 NVRAM 启动参数 boot-args，用哪条？（变式 11）",
    "options": [
      "defaults read boot-args",
      "system_profiler SPHardwareDataType",
      "nvram boot-args",
      "pmset -g"
    ],
    "answer": 2,
    "explain": "nvram 直接读取固件 NVRAM 变量；defaults 读用户偏好，pmset 管电源，system_profiler 看硬件概览。"
  },
  {
    "id": "z146-terminal-macos-264",
    "platform": "macos",
    "group": "别名与符号",
    "groupId": "alias",
    "prompt": "在 zsh 中列出 PATH 里所有名为 python3 的匹配项，用哪条？（变式 11）",
    "options": [
      "which python3",
      "whence -a python3",
      "command -v python3",
      "whereis python3"
    ],
    "answer": 1,
    "explain": "whence -a 会列出所有匹配项；which 和 command -v 通常只给第一个，whereis 查的是文档和源码位置。"
  },
  {
    "id": "z146-terminal-macos-265",
    "platform": "macos",
    "group": "其他工具",
    "groupId": "other",
    "prompt": "只想筛出 app.log 中包含 ERROR 的行，以下哪条 Perl 单行命令正确？（变式 11）",
    "options": [
      "perl -ne 'print unless /ERROR/' app.log",
      "perl -e 'print ERROR' app.log",
      "perl -ne 'print if /ERROR/' app.log",
      "perl -pe 's/ERROR//' app.log"
    ],
    "answer": 2,
    "explain": "-n 逐行循环，-e 执行代码，print if /ERROR/ 只输出匹配行；-p 会自动打印所有行，unless 反而排除了 ERROR。"
  },
  {
    "id": "z146-terminal-macos-266",
    "platform": "macos",
    "group": "基础与导航",
    "groupId": "nav",
    "prompt": "在 macOS 终端里，想打印当前工作目录的绝对路径，最直接的是哪条？（变式 11）",
    "options": [
      "pwd",
      "cd .",
      "open .",
      "ls -d"
    ],
    "answer": 0,
    "explain": "pwd 输出当前目录的绝对路径；cd . 不改变目录，ls -d 和 open . 也不会打印路径。"
  },
  {
    "id": "z146-terminal-macos-267",
    "platform": "macos",
    "group": "文件与目录",
    "groupId": "file",
    "prompt": "要一次性创建 a/b/c 这种多层目录，且父目录不存在也不要报错，用哪条？（变式 11）",
    "options": [
      "mkdir a/b/c",
      "mkdir -p a/b/c",
      "cp -r a/b/c",
      "touch -p a/b/c"
    ],
    "answer": 1,
    "explain": "mkdir -p 会逐级创建缺失的父目录；不带 -p 时父目录不存在会失败。"
  },
  {
    "id": "z146-terminal-macos-268",
    "platform": "macos",
    "group": "查看与文本",
    "groupId": "view",
    "prompt": "只想查看 app.log 的前 20 行，用哪条最合适？（变式 11）",
    "options": [
      "tail -n 20 app.log",
      "head -n 20 app.log",
      "cat app.log",
      "sed -n '20p' app.log"
    ],
    "answer": 1,
    "explain": "head -n 20 显示前 20 行；tail 显示末尾，sed 的 20p 只打印第 20 行。"
  },
  {
    "id": "z146-terminal-macos-269",
    "platform": "macos",
    "group": "权限与账号",
    "groupId": "perm",
    "prompt": "要让 deploy.sh 获得执行权限，同时不改动其他权限位，用哪条？（变式 11）",
    "options": [
      "chmod 777 deploy.sh",
      "chmod -x deploy.sh",
      "chown +x deploy.sh",
      "chmod +x deploy.sh"
    ],
    "answer": 3,
    "explain": "chmod +x 只添加执行位；777 会放开所有权限，-x 反而移除执行位。"
  },
  {
    "id": "z146-terminal-macos-270",
    "platform": "macos",
    "group": "进程与系统",
    "groupId": "proc",
    "prompt": "想按完整命令行查找正在运行的 nginx 进程并显示 PID，用哪条？（变式 11）",
    "options": [
      "pgrep -fl nginx",
      "pkill nginx",
      "launchctl list nginx",
      "killall -0 nginx"
    ],
    "answer": 0,
    "explain": "pgrep -fl 同时匹配完整命令行并输出 PID 和命令行；pkill 会终止进程而不是只查看。"
  },
  {
    "id": "z146-terminal-macos-271",
    "platform": "macos",
    "group": "网络与远程",
    "groupId": "net",
    "prompt": "查看本机所有 TCP 监听端口及其对应进程，macOS 上常用哪条？（变式 11）",
    "options": [
      "ifconfig",
      "netstat -an",
      "scutil --dns",
      "sudo lsof -nP -iTCP -sTCP:LISTEN"
    ],
    "answer": 3,
    "explain": "lsof 的 -iTCP -sTCP:LISTEN 可以列出监听套接字和进程；ifconfig 只看网卡，netstat 不显示进程。"
  },
  {
    "id": "z146-terminal-macos-272",
    "platform": "macos",
    "group": "开发与版本控制",
    "groupId": "dev",
    "prompt": "想确认当前命令行实际使用的是哪一个 Xcode 开发者目录，用哪条？（变式 11）",
    "options": [
      "xcode-select -p",
      "xcodebuild -version",
      "xcrun --sdk iphoneos --show-sdk-path",
      "swift --version"
    ],
    "answer": 0,
    "explain": "xcode-select -p 打印当前 developer 目录；xcodebuild -version 只显示版本，不显示选中的路径。"
  },
  {
    "id": "z146-terminal-macos-273",
    "platform": "macos",
    "group": "包管理与运行时",
    "groupId": "pkg",
    "prompt": "列出 Homebrew 当前注册的服务及其运行状态，用哪条？（变式 11）",
    "options": [
      "brew list",
      "brew services list",
      "launchctl list",
      "brew doctor"
    ],
    "answer": 1,
    "explain": "brew services list 专门列出由 Homebrew 管理的服务；brew list 列出已安装包。"
  },
  {
    "id": "z146-terminal-macos-274",
    "platform": "macos",
    "group": "磁盘与归档",
    "groupId": "disk",
    "prompt": "用人类可读单位查看各卷的总容量和剩余空间，用哪条？（变式 11）",
    "options": [
      "df -h",
      "du -sh",
      "lsblk",
      "diskutil list"
    ],
    "answer": 0,
    "explain": "df -h 按 GB/MB 显示文件系统空间；du 统计目录占用，diskutil list 只列分区结构。"
  },
  {
    "id": "z146-terminal-macos-275",
    "platform": "macos",
    "group": "安全与加密",
    "groupId": "sec",
    "prompt": "验证一个 .app 的代码签名是否完整有效，用哪条？（变式 11）",
    "options": [
      "codesign --verify --deep --strict Foo.app",
      "spctl --master-disable",
      "security find-identity -v -p codesigning",
      "xattr -d com.apple.quarantine Foo.app"
    ],
    "answer": 0,
    "explain": "codesign --verify 检查签名；spctl 管 Gatekeeper 策略，xattr 只是去隔离属性。"
  },
  {
    "id": "z146-terminal-macos-276",
    "platform": "macos",
    "group": "基础与导航",
    "groupId": "nav",
    "prompt": "在 zsh 里，想把 Ctrl-R 改成按当前输入前缀搜索历史，应该执行哪条？（变式 12）",
    "options": [
      "bindkey '^R' history-search-backward",
      "stty -ixon",
      "setopt hist_ignore_all_dups",
      "bind -x '\"\\C-r\": history-search-backward'"
    ],
    "answer": 0,
    "explain": "zsh 用 bindkey 管理键位；bind -x 属于 bash。history-search-backward 会按已输入前缀搜索历史。"
  },
  {
    "id": "z146-terminal-macos-277",
    "platform": "macos",
    "group": "文件与目录",
    "groupId": "file",
    "prompt": "需要让两个进程通过一条命名管道传递数据，第一步创建 FIFO，用哪条？（变式 12）",
    "options": [
      "ln -s /tmp/myfifo /tmp/fifo-link",
      "touch /tmp/myfifo",
      "mkfile 1m /tmp/myfifo",
      "mkfifo /tmp/myfifo"
    ],
    "answer": 3,
    "explain": "mkfifo 创建 FIFO 特殊文件。touch 只创建普通空文件，ln -s 是符号链接，mkfile 创建的是普通文件。"
  },
  {
    "id": "z146-terminal-macos-278",
    "platform": "macos",
    "group": "查看与文本",
    "groupId": "view",
    "prompt": "日志追加得很快，你想从最后一行往上倒着查看完整 app.log，用哪条？（变式 12）",
    "options": [
      "less +F app.log",
      "tail -f app.log",
      "tac app.log",
      "head -n 5 app.log"
    ],
    "answer": 2,
    "explain": "tac 按行倒序输出，适合先看最新日志；tail -f 会持续追踪，less +F 也是追踪模式，都不是倒序查看完整文件。"
  },
  {
    "id": "z146-terminal-macos-279",
    "platform": "macos",
    "group": "权限与账号",
    "groupId": "perm",
    "prompt": "macOS 上把当前用户的默认登录 Shell 改成 /bin/zsh，用哪条？（变式 12）",
    "options": [
      "sudo passwd -s /bin/zsh",
      "dscl . -create /Users/$USER shell /bin/zsh",
      "usermod -s /bin/zsh $USER",
      "chsh -s /bin/zsh"
    ],
    "answer": 3,
    "explain": "chsh 修改登录 Shell；目标必须出现在 /etc/shells。macOS 没有 Linux 的 usermod，dscl 的字段名也不是 shell。"
  },
  {
    "id": "z146-terminal-macos-280",
    "platform": "macos",
    "group": "进程与系统",
    "groupId": "proc",
    "prompt": "某个进程 PID 1234 卡住，想采样 5 秒看调用栈，用哪条？（变式 12）",
    "options": [
      "sample 1234 5 -file /tmp/sample.txt",
      "top -pid 1234",
      "kill -INFO 1234",
      "ps -p 1234"
    ],
    "answer": 0,
    "explain": "sample 会对进程做短时间采样并输出调用栈；ps 和 top 只能看快照，kill -INFO 不会生成调用栈报告。"
  },
  {
    "id": "z146-terminal-macos-281",
    "platform": "macos",
    "group": "网络与远程",
    "groupId": "net",
    "prompt": "想在 Mac 上浏览局域网 _http._tcp 的 Bonjour 服务，用哪条？（变式 12）",
    "options": [
      "arp -a",
      "dns-sd -B _http._tcp",
      "networksetup -listallnetworkservices",
      "mdfind _http._tcp"
    ],
    "answer": 1,
    "explain": "dns-sd -B 浏览 mDNS/Bonjour 服务实例；mdfind 是 Spotlight 搜索，networksetup 管理网络服务，arp 看邻居缓存。"
  },
  {
    "id": "z146-terminal-macos-282",
    "platform": "macos",
    "group": "开发与版本控制",
    "groupId": "dev",
    "prompt": "把单文件 hello.swift 编译成名为 hello 的可执行文件，用哪条？（变式 12）",
    "options": [
      "clang hello.swift -o hello",
      "swift build hello.swift",
      "xcodebuild -scheme hello",
      "swiftc hello.swift -o hello"
    ],
    "answer": 3,
    "explain": "swiftc 直接编译 Swift 源文件，-o 指定输出名。swift build 面向 Swift Package，xcodebuild 面向 Xcode 工程，clang 不能编译 Swift。"
  },
  {
    "id": "z146-terminal-macos-283",
    "platform": "macos",
    "group": "包管理与运行时",
    "groupId": "pkg",
    "prompt": "查看 Homebrew 管理的后台服务及运行状态，用哪条？（变式 12）",
    "options": [
      "brew list",
      "launchctl list",
      "brew doctor",
      "brew services list"
    ],
    "answer": 3,
    "explain": "brew services list 专门列出由 Homebrew 管理的 launchd 服务；brew list 列已安装包，brew doctor 做环境体检。"
  },
  {
    "id": "z146-terminal-macos-284",
    "platform": "macos",
    "group": "磁盘与归档",
    "groupId": "disk",
    "prompt": "查看 APFS 容器、卷和角色的层级关系，用哪条？（变式 12）",
    "options": [
      "mount",
      "diskutil apfs list",
      "diskutil list",
      "df -h"
    ],
    "answer": 1,
    "explain": "diskutil apfs list 会展示 APFS 容器与卷的关系；diskutil list 只看分区概览，df 和 mount 不展示 APFS 层级。"
  },
  {
    "id": "z146-terminal-macos-285",
    "platform": "macos",
    "group": "安全与加密",
    "groupId": "sec",
    "prompt": "App 已完成公证，想把公证票据附加到 MyApp.app，用哪条？（变式 12）",
    "options": [
      "spctl --add MyApp.app",
      "codesign --deep -s 'Developer ID' MyApp.app",
      "notarytool submit MyApp.app",
      "stapler staple MyApp.app"
    ],
    "answer": 3,
    "explain": "stapler staple 把已获取的公证票据附加到 App；codesign 负责签名，spctl 管评估策略，notarytool 负责提交公证。"
  },
  {
    "id": "z146-terminal-macos-286",
    "platform": "macos",
    "group": "容器与云",
    "groupId": "container",
    "prompt": "在 Apple Silicon Mac 上启动 Colima 的 Linux 容器虚拟机，用哪条？（变式 12）",
    "options": [
      "docker desktop start",
      "colima start",
      "multipass launch",
      "limactl start default"
    ],
    "answer": 1,
    "explain": "colima start 启动 Colima 管理的 Lima 虚拟机；limactl 是底层工具，Docker Desktop 是另一套产品。"
  },
  {
    "id": "z146-terminal-macos-287",
    "platform": "macos",
    "group": "多媒体与文档",
    "groupId": "media",
    "prompt": "把包含多尺寸 PNG 的 MyIcon.iconset 目录打包成 .icns，用哪条？（变式 12）",
    "options": [
      "iconutil -c icns MyIcon.iconset",
      "png2icns MyIcon.iconset",
      "sips -s format icns MyIcon.iconset",
      "assetutil --icns MyIcon.iconset"
    ],
    "answer": 0,
    "explain": "iconutil -c icns 专门把 iconset 目录转成 icns；sips 主要处理单张位图，命名和尺寸规则要由 iconset 保证。"
  },
  {
    "id": "z146-terminal-macos-288",
    "platform": "macos",
    "group": "平台专属",
    "groupId": "os",
    "prompt": "读取当前 Mac 的 NVRAM 启动参数 boot-args，用哪条？（变式 12）",
    "options": [
      "pmset -g",
      "defaults read boot-args",
      "system_profiler SPHardwareDataType",
      "nvram boot-args"
    ],
    "answer": 3,
    "explain": "nvram 直接读取固件 NVRAM 变量；defaults 读用户偏好，pmset 管电源，system_profiler 看硬件概览。"
  },
  {
    "id": "z146-terminal-macos-289",
    "platform": "macos",
    "group": "别名与符号",
    "groupId": "alias",
    "prompt": "在 zsh 中列出 PATH 里所有名为 python3 的匹配项，用哪条？（变式 12）",
    "options": [
      "which python3",
      "whereis python3",
      "whence -a python3",
      "command -v python3"
    ],
    "answer": 2,
    "explain": "whence -a 会列出所有匹配项；which 和 command -v 通常只给第一个，whereis 查的是文档和源码位置。"
  },
  {
    "id": "z146-terminal-macos-290",
    "platform": "macos",
    "group": "其他工具",
    "groupId": "other",
    "prompt": "只想筛出 app.log 中包含 ERROR 的行，以下哪条 Perl 单行命令正确？（变式 12）",
    "options": [
      "perl -ne 'print unless /ERROR/' app.log",
      "perl -e 'print ERROR' app.log",
      "perl -ne 'print if /ERROR/' app.log",
      "perl -pe 's/ERROR//' app.log"
    ],
    "answer": 2,
    "explain": "-n 逐行循环，-e 执行代码，print if /ERROR/ 只输出匹配行；-p 会自动打印所有行，unless 反而排除了 ERROR。"
  },
  {
    "id": "z146-terminal-macos-291",
    "platform": "macos",
    "group": "基础与导航",
    "groupId": "nav",
    "prompt": "在 macOS 终端里，想打印当前工作目录的绝对路径，最直接的是哪条？（变式 12）",
    "options": [
      "open .",
      "ls -d",
      "pwd",
      "cd ."
    ],
    "answer": 2,
    "explain": "pwd 输出当前目录的绝对路径；cd . 不改变目录，ls -d 和 open . 也不会打印路径。"
  },
  {
    "id": "z146-terminal-macos-292",
    "platform": "macos",
    "group": "文件与目录",
    "groupId": "file",
    "prompt": "要一次性创建 a/b/c 这种多层目录，且父目录不存在也不要报错，用哪条？（变式 12）",
    "options": [
      "cp -r a/b/c",
      "touch -p a/b/c",
      "mkdir a/b/c",
      "mkdir -p a/b/c"
    ],
    "answer": 3,
    "explain": "mkdir -p 会逐级创建缺失的父目录；不带 -p 时父目录不存在会失败。"
  },
  {
    "id": "z146-terminal-macos-293",
    "platform": "macos",
    "group": "查看与文本",
    "groupId": "view",
    "prompt": "只想查看 app.log 的前 20 行，用哪条最合适？（变式 12）",
    "options": [
      "cat app.log",
      "sed -n '20p' app.log",
      "tail -n 20 app.log",
      "head -n 20 app.log"
    ],
    "answer": 3,
    "explain": "head -n 20 显示前 20 行；tail 显示末尾，sed 的 20p 只打印第 20 行。"
  },
  {
    "id": "z146-terminal-macos-294",
    "platform": "macos",
    "group": "权限与账号",
    "groupId": "perm",
    "prompt": "要让 deploy.sh 获得执行权限，同时不改动其他权限位，用哪条？（变式 12）",
    "options": [
      "chown +x deploy.sh",
      "chmod +x deploy.sh",
      "chmod 777 deploy.sh",
      "chmod -x deploy.sh"
    ],
    "answer": 1,
    "explain": "chmod +x 只添加执行位；777 会放开所有权限，-x 反而移除执行位。"
  },
  {
    "id": "z146-terminal-macos-295",
    "platform": "macos",
    "group": "进程与系统",
    "groupId": "proc",
    "prompt": "想按完整命令行查找正在运行的 nginx 进程并显示 PID，用哪条？（变式 12）",
    "options": [
      "launchctl list nginx",
      "killall -0 nginx",
      "pgrep -fl nginx",
      "pkill nginx"
    ],
    "answer": 2,
    "explain": "pgrep -fl 同时匹配完整命令行并输出 PID 和命令行；pkill 会终止进程而不是只查看。"
  },
  {
    "id": "z146-terminal-macos-296",
    "platform": "macos",
    "group": "网络与远程",
    "groupId": "net",
    "prompt": "查看本机所有 TCP 监听端口及其对应进程，macOS 上常用哪条？（变式 12）",
    "options": [
      "scutil --dns",
      "sudo lsof -nP -iTCP -sTCP:LISTEN",
      "ifconfig",
      "netstat -an"
    ],
    "answer": 1,
    "explain": "lsof 的 -iTCP -sTCP:LISTEN 可以列出监听套接字和进程；ifconfig 只看网卡，netstat 不显示进程。"
  },
  {
    "id": "z146-terminal-macos-297",
    "platform": "macos",
    "group": "开发与版本控制",
    "groupId": "dev",
    "prompt": "想确认当前命令行实际使用的是哪一个 Xcode 开发者目录，用哪条？（变式 12）",
    "options": [
      "xcrun --sdk iphoneos --show-sdk-path",
      "swift --version",
      "xcode-select -p",
      "xcodebuild -version"
    ],
    "answer": 2,
    "explain": "xcode-select -p 打印当前 developer 目录；xcodebuild -version 只显示版本，不显示选中的路径。"
  },
  {
    "id": "z146-terminal-macos-298",
    "platform": "macos",
    "group": "包管理与运行时",
    "groupId": "pkg",
    "prompt": "列出 Homebrew 当前注册的服务及其运行状态，用哪条？（变式 12）",
    "options": [
      "launchctl list",
      "brew doctor",
      "brew list",
      "brew services list"
    ],
    "answer": 3,
    "explain": "brew services list 专门列出由 Homebrew 管理的服务；brew list 列出已安装包。"
  },
  {
    "id": "z146-terminal-macos-299",
    "platform": "macos",
    "group": "磁盘与归档",
    "groupId": "disk",
    "prompt": "用人类可读单位查看各卷的总容量和剩余空间，用哪条？（变式 12）",
    "options": [
      "lsblk",
      "diskutil list",
      "df -h",
      "du -sh"
    ],
    "answer": 2,
    "explain": "df -h 按 GB/MB 显示文件系统空间；du 统计目录占用，diskutil list 只列分区结构。"
  },
  {
    "id": "z146-terminal-macos-300",
    "platform": "macos",
    "group": "安全与加密",
    "groupId": "sec",
    "prompt": "验证一个 .app 的代码签名是否完整有效，用哪条？（变式 12）",
    "options": [
      "security find-identity -v -p codesigning",
      "xattr -d com.apple.quarantine Foo.app",
      "codesign --verify --deep --strict Foo.app",
      "spctl --master-disable"
    ],
    "answer": 2,
    "explain": "codesign --verify 检查签名；spctl 管 Gatekeeper 策略，xattr 只是去隔离属性。"
  },
  {
    "id": "z146-terminal-macos-301",
    "platform": "macos",
    "group": "基础与导航",
    "groupId": "nav",
    "prompt": "在 zsh 里，想把 Ctrl-R 改成按当前输入前缀搜索历史，应该执行哪条？（变式 13）",
    "options": [
      "bind -x '\"\\C-r\": history-search-backward'",
      "bindkey '^R' history-search-backward",
      "stty -ixon",
      "setopt hist_ignore_all_dups"
    ],
    "answer": 1,
    "explain": "zsh 用 bindkey 管理键位；bind -x 属于 bash。history-search-backward 会按已输入前缀搜索历史。"
  },
  {
    "id": "z146-terminal-macos-302",
    "platform": "macos",
    "group": "文件与目录",
    "groupId": "file",
    "prompt": "需要让两个进程通过一条命名管道传递数据，第一步创建 FIFO，用哪条？（变式 13）",
    "options": [
      "mkfifo /tmp/myfifo",
      "ln -s /tmp/myfifo /tmp/fifo-link",
      "touch /tmp/myfifo",
      "mkfile 1m /tmp/myfifo"
    ],
    "answer": 0,
    "explain": "mkfifo 创建 FIFO 特殊文件。touch 只创建普通空文件，ln -s 是符号链接，mkfile 创建的是普通文件。"
  },
  {
    "id": "z146-terminal-macos-303",
    "platform": "macos",
    "group": "查看与文本",
    "groupId": "view",
    "prompt": "日志追加得很快，你想从最后一行往上倒着查看完整 app.log，用哪条？（变式 13）",
    "options": [
      "tac app.log",
      "less +F app.log",
      "tail -f app.log",
      "head -n 5 app.log"
    ],
    "answer": 0,
    "explain": "tac 按行倒序输出，适合先看最新日志；tail -f 会持续追踪，less +F 也是追踪模式，都不是倒序查看完整文件。"
  },
  {
    "id": "z146-terminal-macos-304",
    "platform": "macos",
    "group": "权限与账号",
    "groupId": "perm",
    "prompt": "macOS 上把当前用户的默认登录 Shell 改成 /bin/zsh，用哪条？（变式 13）",
    "options": [
      "dscl . -create /Users/$USER shell /bin/zsh",
      "usermod -s /bin/zsh $USER",
      "sudo passwd -s /bin/zsh",
      "chsh -s /bin/zsh"
    ],
    "answer": 3,
    "explain": "chsh 修改登录 Shell；目标必须出现在 /etc/shells。macOS 没有 Linux 的 usermod，dscl 的字段名也不是 shell。"
  },
  {
    "id": "z146-terminal-macos-305",
    "platform": "macos",
    "group": "进程与系统",
    "groupId": "proc",
    "prompt": "某个进程 PID 1234 卡住，想采样 5 秒看调用栈，用哪条？（变式 13）",
    "options": [
      "ps -p 1234",
      "sample 1234 5 -file /tmp/sample.txt",
      "top -pid 1234",
      "kill -INFO 1234"
    ],
    "answer": 1,
    "explain": "sample 会对进程做短时间采样并输出调用栈；ps 和 top 只能看快照，kill -INFO 不会生成调用栈报告。"
  },
  {
    "id": "z146-terminal-macos-306",
    "platform": "macos",
    "group": "网络与远程",
    "groupId": "net",
    "prompt": "想在 Mac 上浏览局域网 _http._tcp 的 Bonjour 服务，用哪条？（变式 13）",
    "options": [
      "arp -a",
      "networksetup -listallnetworkservices",
      "dns-sd -B _http._tcp",
      "mdfind _http._tcp"
    ],
    "answer": 2,
    "explain": "dns-sd -B 浏览 mDNS/Bonjour 服务实例；mdfind 是 Spotlight 搜索，networksetup 管理网络服务，arp 看邻居缓存。"
  },
  {
    "id": "z146-terminal-macos-307",
    "platform": "macos",
    "group": "开发与版本控制",
    "groupId": "dev",
    "prompt": "把单文件 hello.swift 编译成名为 hello 的可执行文件，用哪条？（变式 13）",
    "options": [
      "clang hello.swift -o hello",
      "xcodebuild -scheme hello",
      "swift build hello.swift",
      "swiftc hello.swift -o hello"
    ],
    "answer": 3,
    "explain": "swiftc 直接编译 Swift 源文件，-o 指定输出名。swift build 面向 Swift Package，xcodebuild 面向 Xcode 工程，clang 不能编译 Swift。"
  },
  {
    "id": "z146-terminal-macos-308",
    "platform": "macos",
    "group": "包管理与运行时",
    "groupId": "pkg",
    "prompt": "查看 Homebrew 管理的后台服务及运行状态，用哪条？（变式 13）",
    "options": [
      "brew services list",
      "launchctl list",
      "brew doctor",
      "brew list"
    ],
    "answer": 0,
    "explain": "brew services list 专门列出由 Homebrew 管理的 launchd 服务；brew list 列已安装包，brew doctor 做环境体检。"
  },
  {
    "id": "z146-terminal-macos-309",
    "platform": "macos",
    "group": "磁盘与归档",
    "groupId": "disk",
    "prompt": "查看 APFS 容器、卷和角色的层级关系，用哪条？（变式 13）",
    "options": [
      "diskutil apfs list",
      "diskutil list",
      "mount",
      "df -h"
    ],
    "answer": 0,
    "explain": "diskutil apfs list 会展示 APFS 容器与卷的关系；diskutil list 只看分区概览，df 和 mount 不展示 APFS 层级。"
  },
  {
    "id": "z146-terminal-linux-001",
    "platform": "linux",
    "group": "基础与导航",
    "groupId": "nav",
    "prompt": "刚换了 python3 的安装路径，想让 bash 立即重新查找命令，用哪条？（变式 1）",
    "options": [
      "rehash",
      "hash -r",
      "unset PATH",
      "clear"
    ],
    "answer": 1,
    "explain": "hash -r 清空 bash 的命令路径缓存；rehash 是 zsh/fish 的写法，clear 只清屏，unset PATH 会破坏当前会话。"
  },
  {
    "id": "z146-terminal-linux-002",
    "platform": "linux",
    "group": "文件与目录",
    "groupId": "file",
    "prompt": "需要让两个脚本通过命名管道传递数据，先创建 FIFO，用哪条？（变式 1）",
    "options": [
      "touch /tmp/myfifo",
      "mktemp /tmp/myfifo",
      "mkfifo /tmp/myfifo",
      "ln -s /tmp/myfifo /tmp/fifo"
    ],
    "answer": 2,
    "explain": "mkfifo 创建 FIFO；touch 创建普通文件，mktemp 生成临时普通文件，ln -s 创建符号链接。"
  },
  {
    "id": "z146-terminal-linux-003",
    "platform": "linux",
    "group": "查看与文本",
    "groupId": "view",
    "prompt": "想把 journalctl 的输出同时显示在终端并保存到 /tmp/nginx.log，用哪条？（变式 1）",
    "options": [
      "journalctl -u nginx > /tmp/nginx.log",
      "journalctl -u nginx | grep /tmp/nginx.log",
      "journalctl -u nginx | cat /tmp/nginx.log",
      "journalctl -u nginx | tee /tmp/nginx.log"
    ],
    "answer": 3,
    "explain": "tee 把标准输入复制到终端和文件；> 只写文件，cat 和 grep 不会把输出保存下来。"
  },
  {
    "id": "z146-terminal-linux-004",
    "platform": "linux",
    "group": "权限与账号",
    "groupId": "perm",
    "prompt": "只给 alice 对 /srv/report.txt 的读写权限，且不改动其他用户，用哪条？（变式 1）",
    "options": [
      "setfacl -m u:alice:rw /srv/report.txt",
      "usermod -aG alice /srv/report.txt",
      "chmod 777 /srv/report.txt",
      "chown alice /srv/report.txt"
    ],
    "answer": 0,
    "explain": "setfacl 追加一条用户 ACL；chmod 777 会放开所有人，chown 改所有者，usermod 不接受文件路径。"
  },
  {
    "id": "z146-terminal-linux-005",
    "platform": "linux",
    "group": "进程与系统",
    "groupId": "proc",
    "prompt": "把 PID 1234 的调度优先级调低 5，用哪条？（变式 1）",
    "options": [
      "kill -5 1234",
      "chrt -p 5 1234",
      "nice -n 5 1234",
      "renice +5 -p 1234"
    ],
    "answer": 3,
    "explain": "renice 修改已运行进程的 nice 值；nice 是启动新命令时设置，kill -5 发送信号，chrt 改实时调度策略。"
  },
  {
    "id": "z146-terminal-linux-006",
    "platform": "linux",
    "group": "网络与远程",
    "groupId": "net",
    "prompt": "查看 eth0 的协商速率、双工和链路状态，用哪条？（变式 1）",
    "options": [
      "ethtool eth0",
      "ss -lntp",
      "ip addr show eth0",
      "nmap -p 22 localhost"
    ],
    "answer": 0,
    "explain": "ethtool 读取网卡链路协商信息；ip addr 看 IP 和 MAC，ss 看套接字，nmap 扫描端口。"
  },
  {
    "id": "z146-terminal-linux-007",
    "platform": "linux",
    "group": "开发与版本控制",
    "groupId": "dev",
    "prompt": "用 GDB 调试带 -g 编译的 ./a.out，启动命令是哪条？（变式 1）",
    "options": [
      "lldb ./a.out",
      "valgrind ./a.out",
      "gdb ./a.out",
      "strace ./a.out"
    ],
    "answer": 2,
    "explain": "gdb ./a.out 进入 GNU 调试器；lldb 是另一套调试器，strace 跟踪系统调用，valgrind 主要查内存错误。"
  },
  {
    "id": "z146-terminal-linux-008",
    "platform": "linux",
    "group": "包管理与运行时",
    "groupId": "pkg",
    "prompt": "列出当前系统已安装的 Snap 包，用哪条？（变式 1）",
    "options": [
      "snap find postgresql",
      "flatpak list",
      "snap list",
      "apt list --installed"
    ],
    "answer": 2,
    "explain": "snap list 列出已安装 Snap；snap find 搜索商店，apt 和 flatpak 是其他包体系。"
  },
  {
    "id": "z146-terminal-linux-009",
    "platform": "linux",
    "group": "磁盘与归档",
    "groupId": "disk",
    "prompt": "想精确反查 /home 来自哪块设备、哪个挂载点，用哪条？（变式 1）",
    "options": [
      "mount | grep home",
      "findmnt -T /home",
      "df -h /home",
      "lsblk /home"
    ],
    "answer": 1,
    "explain": "findmnt -T 按目标路径反查挂载来源；df 只看容量，lsblk 面向块设备，mount 输出需要再筛选。"
  },
  {
    "id": "z146-terminal-linux-010",
    "platform": "linux",
    "group": "安全与加密",
    "groupId": "sec",
    "prompt": "生成一对 Ed25519 SSH 密钥，并用邮箱做注释，用哪条？（变式 1）",
    "options": [
      "gpg --full-generate-key",
      "ssh-keygen -t ed25519 -C 'me@example.com'",
      "openssl genrsa -out id_ed25519",
      "ssh-keygen -t rsa -b 4096"
    ],
    "answer": 1,
    "explain": "ssh-keygen -t ed25519 生成 Ed25519 密钥，-C 添加注释；RSA 不是 Ed25519，openssl 和 gpg 生成的是其他密钥体系。"
  },
  {
    "id": "z146-terminal-linux-011",
    "platform": "linux",
    "group": "容器与云",
    "groupId": "container",
    "prompt": "列出 Podman 中包括已停止在内的所有容器，用哪条？（变式 1）",
    "options": [
      "podman ps -a",
      "podman inspect",
      "docker ps -a",
      "podman images"
    ],
    "answer": 0,
    "explain": "podman ps -a 列出所有容器；docker ps 是另一个引擎，images 看镜像，inspect 查看单个对象详情。"
  },
  {
    "id": "z146-terminal-linux-012",
    "platform": "linux",
    "group": "多媒体与文档",
    "groupId": "media",
    "prompt": "用 SoX 把 input.wav 转成 output.mp3，用哪条？（变式 1）",
    "options": [
      "sox input.wav output.mp3",
      "ffmpeg -i input.wav output.mp3",
      "soxi input.wav output.mp3",
      "lame input.wav output.mp3"
    ],
    "answer": 0,
    "explain": "sox 是 SoX 的主命令；ffmpeg 和 lame 也能转码，但题目指定用 SoX，soxi 只查看音频信息。"
  },
  {
    "id": "z146-terminal-linux-013",
    "platform": "linux",
    "group": "平台专属",
    "groupId": "os",
    "prompt": "查看 systemd-resolved 为每个网络接口配置的 DNS 服务器，用哪条？（变式 1）",
    "options": [
      "resolvectl status",
      "cat /etc/resolv.conf",
      "ip route",
      "dig example.com"
    ],
    "answer": 0,
    "explain": "resolvectl status 展示按接口的 DNS、搜索域和解析状态；resolv.conf 可能只是兼容存根，dig 只查单次解析。"
  },
  {
    "id": "z146-terminal-linux-014",
    "platform": "linux",
    "group": "别名与符号",
    "groupId": "alias",
    "prompt": "在 bash 中确认 python3 是内建、别名还是 PATH 中的外部程序，用哪条？（变式 1）",
    "options": [
      "whereis python3",
      "which python3",
      "command -v python3",
      "type -a python3"
    ],
    "answer": 3,
    "explain": "type -a 按 bash 的解析顺序列出所有来源，包含别名、函数和内建；which 只看 PATH 中的可执行文件。"
  },
  {
    "id": "z146-terminal-linux-015",
    "platform": "linux",
    "group": "其他工具",
    "groupId": "other",
    "prompt": "想全屏浏览 /var/log 下各目录占用并按大小排序，用哪条？（变式 1）",
    "options": [
      "tree /var/log",
      "ncdu /var/log",
      "find /var/log -type f",
      "du -sh /var/log"
    ],
    "answer": 1,
    "explain": "ncdu 提供可交互的目录占用浏览和排序；du -sh 只给总量，tree 看结构，find 只列文件。"
  },
  {
    "id": "z146-terminal-linux-016",
    "platform": "linux",
    "group": "基础与导航",
    "groupId": "nav",
    "prompt": "在 Linux shell 中想回到上一次所在的目录，用哪条？（变式 1）",
    "options": [
      "cd ..",
      "pushd /tmp",
      "cd ~",
      "cd -"
    ],
    "answer": 3,
    "explain": "cd - 回到 OLDPWD，也就是上一次的工作目录；cd .. 只是上一级目录。"
  },
  {
    "id": "z146-terminal-linux-017",
    "platform": "linux",
    "group": "文件与目录",
    "groupId": "file",
    "prompt": "复制目录时想保留权限、时间戳和符号链接，用哪条？（变式 1）",
    "options": [
      "cp -a src dst",
      "tar -cf dst src",
      "cp -r src dst",
      "mv src dst"
    ],
    "answer": 0,
    "explain": "cp -a 等价于归档模式，会保留权限、时间戳和链接；cp -r 只递归复制。"
  },
  {
    "id": "z146-terminal-linux-018",
    "platform": "linux",
    "group": "查看与文本",
    "groupId": "view",
    "prompt": "想实时追踪 app.log 新追加的日志，用哪条？（变式 1）",
    "options": [
      "cat app.log",
      "tail -f app.log",
      "head -n 20 app.log",
      "less app.log"
    ],
    "answer": 1,
    "explain": "tail -f 会持续输出新追加的行；less 是分页查看，不会自动跟踪。"
  },
  {
    "id": "z146-terminal-linux-019",
    "platform": "linux",
    "group": "权限与账号",
    "groupId": "perm",
    "prompt": "想给用户 alice 单独添加 file 的读写 ACL，而不改动文件所有者，用哪条？（变式 1）",
    "options": [
      "setfacl -m u:alice:rw file",
      "usermod -aG alice file",
      "chmod u+rw file",
      "chown alice file"
    ],
    "answer": 0,
    "explain": "setfacl -m 给指定用户添加 ACL；chmod u+rw 改的是所有者权限，chown 改所有者。"
  },
  {
    "id": "z146-terminal-linux-020",
    "platform": "linux",
    "group": "进程与系统",
    "groupId": "proc",
    "prompt": "想按完整命令行匹配并向 python3 进程发送 TERM 信号，用哪条？（变式 1）",
    "options": [
      "pkill -f python3",
      "nice -n 10 python3",
      "kill -9 1",
      "ps aux"
    ],
    "answer": 0,
    "explain": "pkill -f 按完整命令行匹配并默认发送 TERM；kill -9 1 会攻击 init，ps 只查看。"
  },
  {
    "id": "z146-terminal-linux-021",
    "platform": "linux",
    "group": "网络与远程",
    "groupId": "net",
    "prompt": "查看所有 TCP/UDP 监听端口及对应进程，Linux 上常用哪条？（变式 1）",
    "options": [
      "ifconfig",
      "dig +short",
      "ss -tulpen",
      "ip route"
    ],
    "answer": 2,
    "explain": "ss -tulpen 同时显示 TCP/UDP、监听状态、进程和用户；ip route 只看路由。"
  },
  {
    "id": "z146-terminal-linux-022",
    "platform": "linux",
    "group": "开发与版本控制",
    "groupId": "dev",
    "prompt": "想反汇编一个可执行文件，查看机器码对应的汇编指令，用哪条？（变式 1）",
    "options": [
      "ldd app",
      "strace app",
      "nm app",
      "objdump -d app"
    ],
    "answer": 3,
    "explain": "objdump -d 做反汇编；nm 看符号表，ldd 看动态库依赖，strace 跟踪系统调用。"
  },
  {
    "id": "z146-terminal-linux-023",
    "platform": "linux",
    "group": "包管理与运行时",
    "groupId": "pkg",
    "prompt": "在 Debian/Ubuntu 上列出已经安装的 apt 软件包，用哪条？（变式 1）",
    "options": [
      "apt list --installed",
      "snap list",
      "apt update",
      "dpkg -L"
    ],
    "answer": 0,
    "explain": "apt list --installed 列出已安装包；apt update 只刷新索引，dpkg -L 需要指定包名。"
  },
  {
    "id": "z146-terminal-linux-024",
    "platform": "linux",
    "group": "磁盘与归档",
    "groupId": "disk",
    "prompt": "以树状结构列出所有挂载点、设备和文件系统类型，用哪条？（变式 1）",
    "options": [
      "lsblk",
      "mount -a",
      "df -h",
      "findmnt"
    ],
    "answer": 3,
    "explain": "findmnt 默认以树状显示挂载关系、设备和类型；df 侧重空间，lsblk 侧重块设备。"
  },
  {
    "id": "z146-terminal-linux-025",
    "platform": "linux",
    "group": "安全与加密",
    "groupId": "sec",
    "prompt": "生成一对 Ed25519 SSH 密钥，用哪条？（变式 1）",
    "options": [
      "ssh-keygen -t ed25519",
      "gpg --full-generate-key",
      "ssh-keygen -t rsa",
      "openssl genrsa 4096"
    ],
    "answer": 0,
    "explain": "ssh-keygen -t ed25519 直接生成 Ed25519 密钥；rsa 是另一种算法，openssl 生成的是通用 RSA 密钥。"
  },
  {
    "id": "z146-terminal-linux-026",
    "platform": "linux",
    "group": "基础与导航",
    "groupId": "nav",
    "prompt": "刚换了 python3 的安装路径，想让 bash 立即重新查找命令，用哪条？（变式 2）",
    "options": [
      "clear",
      "unset PATH",
      "rehash",
      "hash -r"
    ],
    "answer": 3,
    "explain": "hash -r 清空 bash 的命令路径缓存；rehash 是 zsh/fish 的写法，clear 只清屏，unset PATH 会破坏当前会话。"
  },
  {
    "id": "z146-terminal-linux-027",
    "platform": "linux",
    "group": "文件与目录",
    "groupId": "file",
    "prompt": "需要让两个脚本通过命名管道传递数据，先创建 FIFO，用哪条？（变式 2）",
    "options": [
      "touch /tmp/myfifo",
      "ln -s /tmp/myfifo /tmp/fifo",
      "mkfifo /tmp/myfifo",
      "mktemp /tmp/myfifo"
    ],
    "answer": 2,
    "explain": "mkfifo 创建 FIFO；touch 创建普通文件，mktemp 生成临时普通文件，ln -s 创建符号链接。"
  },
  {
    "id": "z146-terminal-linux-028",
    "platform": "linux",
    "group": "查看与文本",
    "groupId": "view",
    "prompt": "想把 journalctl 的输出同时显示在终端并保存到 /tmp/nginx.log，用哪条？（变式 2）",
    "options": [
      "journalctl -u nginx | tee /tmp/nginx.log",
      "journalctl -u nginx | cat /tmp/nginx.log",
      "journalctl -u nginx > /tmp/nginx.log",
      "journalctl -u nginx | grep /tmp/nginx.log"
    ],
    "answer": 0,
    "explain": "tee 把标准输入复制到终端和文件；> 只写文件，cat 和 grep 不会把输出保存下来。"
  },
  {
    "id": "z146-terminal-linux-029",
    "platform": "linux",
    "group": "权限与账号",
    "groupId": "perm",
    "prompt": "只给 alice 对 /srv/report.txt 的读写权限，且不改动其他用户，用哪条？（变式 2）",
    "options": [
      "usermod -aG alice /srv/report.txt",
      "chown alice /srv/report.txt",
      "chmod 777 /srv/report.txt",
      "setfacl -m u:alice:rw /srv/report.txt"
    ],
    "answer": 3,
    "explain": "setfacl 追加一条用户 ACL；chmod 777 会放开所有人，chown 改所有者，usermod 不接受文件路径。"
  },
  {
    "id": "z146-terminal-linux-030",
    "platform": "linux",
    "group": "进程与系统",
    "groupId": "proc",
    "prompt": "把 PID 1234 的调度优先级调低 5，用哪条？（变式 2）",
    "options": [
      "kill -5 1234",
      "renice +5 -p 1234",
      "nice -n 5 1234",
      "chrt -p 5 1234"
    ],
    "answer": 1,
    "explain": "renice 修改已运行进程的 nice 值；nice 是启动新命令时设置，kill -5 发送信号，chrt 改实时调度策略。"
  },
  {
    "id": "z146-terminal-linux-031",
    "platform": "linux",
    "group": "网络与远程",
    "groupId": "net",
    "prompt": "查看 eth0 的协商速率、双工和链路状态，用哪条？（变式 2）",
    "options": [
      "ethtool eth0",
      "nmap -p 22 localhost",
      "ip addr show eth0",
      "ss -lntp"
    ],
    "answer": 0,
    "explain": "ethtool 读取网卡链路协商信息；ip addr 看 IP 和 MAC，ss 看套接字，nmap 扫描端口。"
  },
  {
    "id": "z146-terminal-linux-032",
    "platform": "linux",
    "group": "开发与版本控制",
    "groupId": "dev",
    "prompt": "用 GDB 调试带 -g 编译的 ./a.out，启动命令是哪条？（变式 2）",
    "options": [
      "valgrind ./a.out",
      "strace ./a.out",
      "lldb ./a.out",
      "gdb ./a.out"
    ],
    "answer": 3,
    "explain": "gdb ./a.out 进入 GNU 调试器；lldb 是另一套调试器，strace 跟踪系统调用，valgrind 主要查内存错误。"
  },
  {
    "id": "z146-terminal-linux-033",
    "platform": "linux",
    "group": "包管理与运行时",
    "groupId": "pkg",
    "prompt": "列出当前系统已安装的 Snap 包，用哪条？（变式 2）",
    "options": [
      "apt list --installed",
      "snap list",
      "snap find postgresql",
      "flatpak list"
    ],
    "answer": 1,
    "explain": "snap list 列出已安装 Snap；snap find 搜索商店，apt 和 flatpak 是其他包体系。"
  },
  {
    "id": "z146-terminal-linux-034",
    "platform": "linux",
    "group": "磁盘与归档",
    "groupId": "disk",
    "prompt": "想精确反查 /home 来自哪块设备、哪个挂载点，用哪条？（变式 2）",
    "options": [
      "findmnt -T /home",
      "lsblk /home",
      "df -h /home",
      "mount | grep home"
    ],
    "answer": 0,
    "explain": "findmnt -T 按目标路径反查挂载来源；df 只看容量，lsblk 面向块设备，mount 输出需要再筛选。"
  },
  {
    "id": "z146-terminal-linux-035",
    "platform": "linux",
    "group": "安全与加密",
    "groupId": "sec",
    "prompt": "生成一对 Ed25519 SSH 密钥，并用邮箱做注释，用哪条？（变式 2）",
    "options": [
      "gpg --full-generate-key",
      "ssh-keygen -t ed25519 -C 'me@example.com'",
      "openssl genrsa -out id_ed25519",
      "ssh-keygen -t rsa -b 4096"
    ],
    "answer": 1,
    "explain": "ssh-keygen -t ed25519 生成 Ed25519 密钥，-C 添加注释；RSA 不是 Ed25519，openssl 和 gpg 生成的是其他密钥体系。"
  },
  {
    "id": "z146-terminal-linux-036",
    "platform": "linux",
    "group": "容器与云",
    "groupId": "container",
    "prompt": "列出 Podman 中包括已停止在内的所有容器，用哪条？（变式 2）",
    "options": [
      "podman images",
      "docker ps -a",
      "podman inspect",
      "podman ps -a"
    ],
    "answer": 3,
    "explain": "podman ps -a 列出所有容器；docker ps 是另一个引擎，images 看镜像，inspect 查看单个对象详情。"
  },
  {
    "id": "z146-terminal-linux-037",
    "platform": "linux",
    "group": "多媒体与文档",
    "groupId": "media",
    "prompt": "用 SoX 把 input.wav 转成 output.mp3，用哪条？（变式 2）",
    "options": [
      "lame input.wav output.mp3",
      "ffmpeg -i input.wav output.mp3",
      "sox input.wav output.mp3",
      "soxi input.wav output.mp3"
    ],
    "answer": 2,
    "explain": "sox 是 SoX 的主命令；ffmpeg 和 lame 也能转码，但题目指定用 SoX，soxi 只查看音频信息。"
  },
  {
    "id": "z146-terminal-linux-038",
    "platform": "linux",
    "group": "平台专属",
    "groupId": "os",
    "prompt": "查看 systemd-resolved 为每个网络接口配置的 DNS 服务器，用哪条？（变式 2）",
    "options": [
      "cat /etc/resolv.conf",
      "ip route",
      "dig example.com",
      "resolvectl status"
    ],
    "answer": 3,
    "explain": "resolvectl status 展示按接口的 DNS、搜索域和解析状态；resolv.conf 可能只是兼容存根，dig 只查单次解析。"
  },
  {
    "id": "z146-terminal-linux-039",
    "platform": "linux",
    "group": "别名与符号",
    "groupId": "alias",
    "prompt": "在 bash 中确认 python3 是内建、别名还是 PATH 中的外部程序，用哪条？（变式 2）",
    "options": [
      "which python3",
      "command -v python3",
      "type -a python3",
      "whereis python3"
    ],
    "answer": 2,
    "explain": "type -a 按 bash 的解析顺序列出所有来源，包含别名、函数和内建；which 只看 PATH 中的可执行文件。"
  },
  {
    "id": "z146-terminal-linux-040",
    "platform": "linux",
    "group": "其他工具",
    "groupId": "other",
    "prompt": "想全屏浏览 /var/log 下各目录占用并按大小排序，用哪条？（变式 2）",
    "options": [
      "ncdu /var/log",
      "find /var/log -type f",
      "du -sh /var/log",
      "tree /var/log"
    ],
    "answer": 0,
    "explain": "ncdu 提供可交互的目录占用浏览和排序；du -sh 只给总量，tree 看结构，find 只列文件。"
  },
  {
    "id": "z146-terminal-linux-041",
    "platform": "linux",
    "group": "基础与导航",
    "groupId": "nav",
    "prompt": "在 Linux shell 中想回到上一次所在的目录，用哪条？（变式 2）",
    "options": [
      "pushd /tmp",
      "cd -",
      "cd ..",
      "cd ~"
    ],
    "answer": 1,
    "explain": "cd - 回到 OLDPWD，也就是上一次的工作目录；cd .. 只是上一级目录。"
  },
  {
    "id": "z146-terminal-linux-042",
    "platform": "linux",
    "group": "文件与目录",
    "groupId": "file",
    "prompt": "复制目录时想保留权限、时间戳和符号链接，用哪条？（变式 2）",
    "options": [
      "tar -cf dst src",
      "mv src dst",
      "cp -a src dst",
      "cp -r src dst"
    ],
    "answer": 2,
    "explain": "cp -a 等价于归档模式，会保留权限、时间戳和链接；cp -r 只递归复制。"
  },
  {
    "id": "z146-terminal-linux-043",
    "platform": "linux",
    "group": "查看与文本",
    "groupId": "view",
    "prompt": "想实时追踪 app.log 新追加的日志，用哪条？（变式 2）",
    "options": [
      "tail -f app.log",
      "less app.log",
      "cat app.log",
      "head -n 20 app.log"
    ],
    "answer": 0,
    "explain": "tail -f 会持续输出新追加的行；less 是分页查看，不会自动跟踪。"
  },
  {
    "id": "z146-terminal-linux-044",
    "platform": "linux",
    "group": "权限与账号",
    "groupId": "perm",
    "prompt": "想给用户 alice 单独添加 file 的读写 ACL，而不改动文件所有者，用哪条？（变式 2）",
    "options": [
      "usermod -aG alice file",
      "chown alice file",
      "setfacl -m u:alice:rw file",
      "chmod u+rw file"
    ],
    "answer": 2,
    "explain": "setfacl -m 给指定用户添加 ACL；chmod u+rw 改的是所有者权限，chown 改所有者。"
  },
  {
    "id": "z146-terminal-linux-045",
    "platform": "linux",
    "group": "进程与系统",
    "groupId": "proc",
    "prompt": "想按完整命令行匹配并向 python3 进程发送 TERM 信号，用哪条？（变式 2）",
    "options": [
      "nice -n 10 python3",
      "ps aux",
      "pkill -f python3",
      "kill -9 1"
    ],
    "answer": 2,
    "explain": "pkill -f 按完整命令行匹配并默认发送 TERM；kill -9 1 会攻击 init，ps 只查看。"
  },
  {
    "id": "z146-terminal-linux-046",
    "platform": "linux",
    "group": "网络与远程",
    "groupId": "net",
    "prompt": "查看所有 TCP/UDP 监听端口及对应进程，Linux 上常用哪条？（变式 2）",
    "options": [
      "dig +short",
      "ip route",
      "ifconfig",
      "ss -tulpen"
    ],
    "answer": 3,
    "explain": "ss -tulpen 同时显示 TCP/UDP、监听状态、进程和用户；ip route 只看路由。"
  },
  {
    "id": "z146-terminal-linux-047",
    "platform": "linux",
    "group": "开发与版本控制",
    "groupId": "dev",
    "prompt": "想反汇编一个可执行文件，查看机器码对应的汇编指令，用哪条？（变式 2）",
    "options": [
      "strace app",
      "objdump -d app",
      "ldd app",
      "nm app"
    ],
    "answer": 1,
    "explain": "objdump -d 做反汇编；nm 看符号表，ldd 看动态库依赖，strace 跟踪系统调用。"
  },
  {
    "id": "z146-terminal-linux-048",
    "platform": "linux",
    "group": "包管理与运行时",
    "groupId": "pkg",
    "prompt": "在 Debian/Ubuntu 上列出已经安装的 apt 软件包，用哪条？（变式 2）",
    "options": [
      "snap list",
      "dpkg -L",
      "apt list --installed",
      "apt update"
    ],
    "answer": 2,
    "explain": "apt list --installed 列出已安装包；apt update 只刷新索引，dpkg -L 需要指定包名。"
  },
  {
    "id": "z146-terminal-linux-049",
    "platform": "linux",
    "group": "磁盘与归档",
    "groupId": "disk",
    "prompt": "以树状结构列出所有挂载点、设备和文件系统类型，用哪条？（变式 2）",
    "options": [
      "mount -a",
      "findmnt",
      "lsblk",
      "df -h"
    ],
    "answer": 1,
    "explain": "findmnt 默认以树状显示挂载关系、设备和类型；df 侧重空间，lsblk 侧重块设备。"
  },
  {
    "id": "z146-terminal-linux-050",
    "platform": "linux",
    "group": "安全与加密",
    "groupId": "sec",
    "prompt": "生成一对 Ed25519 SSH 密钥，用哪条？（变式 2）",
    "options": [
      "gpg --full-generate-key",
      "openssl genrsa 4096",
      "ssh-keygen -t ed25519",
      "ssh-keygen -t rsa"
    ],
    "answer": 2,
    "explain": "ssh-keygen -t ed25519 直接生成 Ed25519 密钥；rsa 是另一种算法，openssl 生成的是通用 RSA 密钥。"
  },
  {
    "id": "z146-terminal-linux-051",
    "platform": "linux",
    "group": "基础与导航",
    "groupId": "nav",
    "prompt": "刚换了 python3 的安装路径，想让 bash 立即重新查找命令，用哪条？（变式 3）",
    "options": [
      "unset PATH",
      "rehash",
      "hash -r",
      "clear"
    ],
    "answer": 2,
    "explain": "hash -r 清空 bash 的命令路径缓存；rehash 是 zsh/fish 的写法，clear 只清屏，unset PATH 会破坏当前会话。"
  },
  {
    "id": "z146-terminal-linux-052",
    "platform": "linux",
    "group": "文件与目录",
    "groupId": "file",
    "prompt": "需要让两个脚本通过命名管道传递数据，先创建 FIFO，用哪条？（变式 3）",
    "options": [
      "touch /tmp/myfifo",
      "mkfifo /tmp/myfifo",
      "mktemp /tmp/myfifo",
      "ln -s /tmp/myfifo /tmp/fifo"
    ],
    "answer": 1,
    "explain": "mkfifo 创建 FIFO；touch 创建普通文件，mktemp 生成临时普通文件，ln -s 创建符号链接。"
  },
  {
    "id": "z146-terminal-linux-053",
    "platform": "linux",
    "group": "查看与文本",
    "groupId": "view",
    "prompt": "想把 journalctl 的输出同时显示在终端并保存到 /tmp/nginx.log，用哪条？（变式 3）",
    "options": [
      "journalctl -u nginx | cat /tmp/nginx.log",
      "journalctl -u nginx > /tmp/nginx.log",
      "journalctl -u nginx | grep /tmp/nginx.log",
      "journalctl -u nginx | tee /tmp/nginx.log"
    ],
    "answer": 3,
    "explain": "tee 把标准输入复制到终端和文件；> 只写文件，cat 和 grep 不会把输出保存下来。"
  },
  {
    "id": "z146-terminal-linux-054",
    "platform": "linux",
    "group": "权限与账号",
    "groupId": "perm",
    "prompt": "只给 alice 对 /srv/report.txt 的读写权限，且不改动其他用户，用哪条？（变式 3）",
    "options": [
      "chown alice /srv/report.txt",
      "usermod -aG alice /srv/report.txt",
      "chmod 777 /srv/report.txt",
      "setfacl -m u:alice:rw /srv/report.txt"
    ],
    "answer": 3,
    "explain": "setfacl 追加一条用户 ACL；chmod 777 会放开所有人，chown 改所有者，usermod 不接受文件路径。"
  },
  {
    "id": "z146-terminal-linux-055",
    "platform": "linux",
    "group": "进程与系统",
    "groupId": "proc",
    "prompt": "把 PID 1234 的调度优先级调低 5，用哪条？（变式 3）",
    "options": [
      "kill -5 1234",
      "nice -n 5 1234",
      "chrt -p 5 1234",
      "renice +5 -p 1234"
    ],
    "answer": 3,
    "explain": "renice 修改已运行进程的 nice 值；nice 是启动新命令时设置，kill -5 发送信号，chrt 改实时调度策略。"
  },
  {
    "id": "z146-terminal-linux-056",
    "platform": "linux",
    "group": "网络与远程",
    "groupId": "net",
    "prompt": "查看 eth0 的协商速率、双工和链路状态，用哪条？（变式 3）",
    "options": [
      "ethtool eth0",
      "ip addr show eth0",
      "ss -lntp",
      "nmap -p 22 localhost"
    ],
    "answer": 0,
    "explain": "ethtool 读取网卡链路协商信息；ip addr 看 IP 和 MAC，ss 看套接字，nmap 扫描端口。"
  },
  {
    "id": "z146-terminal-linux-057",
    "platform": "linux",
    "group": "开发与版本控制",
    "groupId": "dev",
    "prompt": "用 GDB 调试带 -g 编译的 ./a.out，启动命令是哪条？（变式 3）",
    "options": [
      "gdb ./a.out",
      "valgrind ./a.out",
      "strace ./a.out",
      "lldb ./a.out"
    ],
    "answer": 0,
    "explain": "gdb ./a.out 进入 GNU 调试器；lldb 是另一套调试器，strace 跟踪系统调用，valgrind 主要查内存错误。"
  },
  {
    "id": "z146-terminal-linux-058",
    "platform": "linux",
    "group": "包管理与运行时",
    "groupId": "pkg",
    "prompt": "列出当前系统已安装的 Snap 包，用哪条？（变式 3）",
    "options": [
      "snap list",
      "snap find postgresql",
      "flatpak list",
      "apt list --installed"
    ],
    "answer": 0,
    "explain": "snap list 列出已安装 Snap；snap find 搜索商店，apt 和 flatpak 是其他包体系。"
  },
  {
    "id": "z146-terminal-linux-059",
    "platform": "linux",
    "group": "磁盘与归档",
    "groupId": "disk",
    "prompt": "想精确反查 /home 来自哪块设备、哪个挂载点，用哪条？（变式 3）",
    "options": [
      "lsblk /home",
      "findmnt -T /home",
      "df -h /home",
      "mount | grep home"
    ],
    "answer": 1,
    "explain": "findmnt -T 按目标路径反查挂载来源；df 只看容量，lsblk 面向块设备，mount 输出需要再筛选。"
  },
  {
    "id": "z146-terminal-linux-060",
    "platform": "linux",
    "group": "安全与加密",
    "groupId": "sec",
    "prompt": "生成一对 Ed25519 SSH 密钥，并用邮箱做注释，用哪条？（变式 3）",
    "options": [
      "ssh-keygen -t rsa -b 4096",
      "ssh-keygen -t ed25519 -C 'me@example.com'",
      "gpg --full-generate-key",
      "openssl genrsa -out id_ed25519"
    ],
    "answer": 1,
    "explain": "ssh-keygen -t ed25519 生成 Ed25519 密钥，-C 添加注释；RSA 不是 Ed25519，openssl 和 gpg 生成的是其他密钥体系。"
  },
  {
    "id": "z146-terminal-linux-061",
    "platform": "linux",
    "group": "容器与云",
    "groupId": "container",
    "prompt": "列出 Podman 中包括已停止在内的所有容器，用哪条？（变式 3）",
    "options": [
      "podman inspect",
      "podman ps -a",
      "podman images",
      "docker ps -a"
    ],
    "answer": 1,
    "explain": "podman ps -a 列出所有容器；docker ps 是另一个引擎，images 看镜像，inspect 查看单个对象详情。"
  },
  {
    "id": "z146-terminal-linux-062",
    "platform": "linux",
    "group": "多媒体与文档",
    "groupId": "media",
    "prompt": "用 SoX 把 input.wav 转成 output.mp3，用哪条？（变式 3）",
    "options": [
      "lame input.wav output.mp3",
      "ffmpeg -i input.wav output.mp3",
      "soxi input.wav output.mp3",
      "sox input.wav output.mp3"
    ],
    "answer": 3,
    "explain": "sox 是 SoX 的主命令；ffmpeg 和 lame 也能转码，但题目指定用 SoX，soxi 只查看音频信息。"
  },
  {
    "id": "z146-terminal-linux-063",
    "platform": "linux",
    "group": "平台专属",
    "groupId": "os",
    "prompt": "查看 systemd-resolved 为每个网络接口配置的 DNS 服务器，用哪条？（变式 3）",
    "options": [
      "resolvectl status",
      "dig example.com",
      "ip route",
      "cat /etc/resolv.conf"
    ],
    "answer": 0,
    "explain": "resolvectl status 展示按接口的 DNS、搜索域和解析状态；resolv.conf 可能只是兼容存根，dig 只查单次解析。"
  },
  {
    "id": "z146-terminal-linux-064",
    "platform": "linux",
    "group": "别名与符号",
    "groupId": "alias",
    "prompt": "在 bash 中确认 python3 是内建、别名还是 PATH 中的外部程序，用哪条？（变式 3）",
    "options": [
      "command -v python3",
      "which python3",
      "type -a python3",
      "whereis python3"
    ],
    "answer": 2,
    "explain": "type -a 按 bash 的解析顺序列出所有来源，包含别名、函数和内建；which 只看 PATH 中的可执行文件。"
  },
  {
    "id": "z146-terminal-linux-065",
    "platform": "linux",
    "group": "其他工具",
    "groupId": "other",
    "prompt": "想全屏浏览 /var/log 下各目录占用并按大小排序，用哪条？（变式 3）",
    "options": [
      "find /var/log -type f",
      "ncdu /var/log",
      "du -sh /var/log",
      "tree /var/log"
    ],
    "answer": 1,
    "explain": "ncdu 提供可交互的目录占用浏览和排序；du -sh 只给总量，tree 看结构，find 只列文件。"
  },
  {
    "id": "z146-terminal-linux-066",
    "platform": "linux",
    "group": "基础与导航",
    "groupId": "nav",
    "prompt": "在 Linux shell 中想回到上一次所在的目录，用哪条？（变式 3）",
    "options": [
      "cd ~",
      "pushd /tmp",
      "cd -",
      "cd .."
    ],
    "answer": 2,
    "explain": "cd - 回到 OLDPWD，也就是上一次的工作目录；cd .. 只是上一级目录。"
  },
  {
    "id": "z146-terminal-linux-067",
    "platform": "linux",
    "group": "文件与目录",
    "groupId": "file",
    "prompt": "复制目录时想保留权限、时间戳和符号链接，用哪条？（变式 3）",
    "options": [
      "cp -r src dst",
      "tar -cf dst src",
      "mv src dst",
      "cp -a src dst"
    ],
    "answer": 3,
    "explain": "cp -a 等价于归档模式，会保留权限、时间戳和链接；cp -r 只递归复制。"
  },
  {
    "id": "z146-terminal-linux-068",
    "platform": "linux",
    "group": "查看与文本",
    "groupId": "view",
    "prompt": "想实时追踪 app.log 新追加的日志，用哪条？（变式 3）",
    "options": [
      "head -n 20 app.log",
      "tail -f app.log",
      "less app.log",
      "cat app.log"
    ],
    "answer": 1,
    "explain": "tail -f 会持续输出新追加的行；less 是分页查看，不会自动跟踪。"
  },
  {
    "id": "z146-terminal-linux-069",
    "platform": "linux",
    "group": "权限与账号",
    "groupId": "perm",
    "prompt": "想给用户 alice 单独添加 file 的读写 ACL，而不改动文件所有者，用哪条？（变式 3）",
    "options": [
      "chmod u+rw file",
      "usermod -aG alice file",
      "chown alice file",
      "setfacl -m u:alice:rw file"
    ],
    "answer": 3,
    "explain": "setfacl -m 给指定用户添加 ACL；chmod u+rw 改的是所有者权限，chown 改所有者。"
  },
  {
    "id": "z146-terminal-linux-070",
    "platform": "linux",
    "group": "进程与系统",
    "groupId": "proc",
    "prompt": "想按完整命令行匹配并向 python3 进程发送 TERM 信号，用哪条？（变式 3）",
    "options": [
      "kill -9 1",
      "nice -n 10 python3",
      "ps aux",
      "pkill -f python3"
    ],
    "answer": 3,
    "explain": "pkill -f 按完整命令行匹配并默认发送 TERM；kill -9 1 会攻击 init，ps 只查看。"
  },
  {
    "id": "z146-terminal-linux-071",
    "platform": "linux",
    "group": "网络与远程",
    "groupId": "net",
    "prompt": "查看所有 TCP/UDP 监听端口及对应进程，Linux 上常用哪条？（变式 3）",
    "options": [
      "ss -tulpen",
      "dig +short",
      "ip route",
      "ifconfig"
    ],
    "answer": 0,
    "explain": "ss -tulpen 同时显示 TCP/UDP、监听状态、进程和用户；ip route 只看路由。"
  },
  {
    "id": "z146-terminal-linux-072",
    "platform": "linux",
    "group": "开发与版本控制",
    "groupId": "dev",
    "prompt": "想反汇编一个可执行文件，查看机器码对应的汇编指令，用哪条？（变式 3）",
    "options": [
      "nm app",
      "strace app",
      "objdump -d app",
      "ldd app"
    ],
    "answer": 2,
    "explain": "objdump -d 做反汇编；nm 看符号表，ldd 看动态库依赖，strace 跟踪系统调用。"
  },
  {
    "id": "z146-terminal-linux-073",
    "platform": "linux",
    "group": "包管理与运行时",
    "groupId": "pkg",
    "prompt": "在 Debian/Ubuntu 上列出已经安装的 apt 软件包，用哪条？（变式 3）",
    "options": [
      "apt update",
      "snap list",
      "dpkg -L",
      "apt list --installed"
    ],
    "answer": 3,
    "explain": "apt list --installed 列出已安装包；apt update 只刷新索引，dpkg -L 需要指定包名。"
  },
  {
    "id": "z146-terminal-linux-074",
    "platform": "linux",
    "group": "磁盘与归档",
    "groupId": "disk",
    "prompt": "以树状结构列出所有挂载点、设备和文件系统类型，用哪条？（变式 3）",
    "options": [
      "df -h",
      "mount -a",
      "findmnt",
      "lsblk"
    ],
    "answer": 2,
    "explain": "findmnt 默认以树状显示挂载关系、设备和类型；df 侧重空间，lsblk 侧重块设备。"
  },
  {
    "id": "z146-terminal-linux-075",
    "platform": "linux",
    "group": "安全与加密",
    "groupId": "sec",
    "prompt": "生成一对 Ed25519 SSH 密钥，用哪条？（变式 3）",
    "options": [
      "ssh-keygen -t rsa",
      "gpg --full-generate-key",
      "openssl genrsa 4096",
      "ssh-keygen -t ed25519"
    ],
    "answer": 3,
    "explain": "ssh-keygen -t ed25519 直接生成 Ed25519 密钥；rsa 是另一种算法，openssl 生成的是通用 RSA 密钥。"
  },
  {
    "id": "z146-terminal-linux-076",
    "platform": "linux",
    "group": "基础与导航",
    "groupId": "nav",
    "prompt": "刚换了 python3 的安装路径，想让 bash 立即重新查找命令，用哪条？（变式 4）",
    "options": [
      "unset PATH",
      "clear",
      "hash -r",
      "rehash"
    ],
    "answer": 2,
    "explain": "hash -r 清空 bash 的命令路径缓存；rehash 是 zsh/fish 的写法，clear 只清屏，unset PATH 会破坏当前会话。"
  },
  {
    "id": "z146-terminal-linux-077",
    "platform": "linux",
    "group": "文件与目录",
    "groupId": "file",
    "prompt": "需要让两个脚本通过命名管道传递数据，先创建 FIFO，用哪条？（变式 4）",
    "options": [
      "ln -s /tmp/myfifo /tmp/fifo",
      "touch /tmp/myfifo",
      "mktemp /tmp/myfifo",
      "mkfifo /tmp/myfifo"
    ],
    "answer": 3,
    "explain": "mkfifo 创建 FIFO；touch 创建普通文件，mktemp 生成临时普通文件，ln -s 创建符号链接。"
  },
  {
    "id": "z146-terminal-linux-078",
    "platform": "linux",
    "group": "查看与文本",
    "groupId": "view",
    "prompt": "想把 journalctl 的输出同时显示在终端并保存到 /tmp/nginx.log，用哪条？（变式 4）",
    "options": [
      "journalctl -u nginx | cat /tmp/nginx.log",
      "journalctl -u nginx | tee /tmp/nginx.log",
      "journalctl -u nginx | grep /tmp/nginx.log",
      "journalctl -u nginx > /tmp/nginx.log"
    ],
    "answer": 1,
    "explain": "tee 把标准输入复制到终端和文件；> 只写文件，cat 和 grep 不会把输出保存下来。"
  },
  {
    "id": "z146-terminal-linux-079",
    "platform": "linux",
    "group": "权限与账号",
    "groupId": "perm",
    "prompt": "只给 alice 对 /srv/report.txt 的读写权限，且不改动其他用户，用哪条？（变式 4）",
    "options": [
      "setfacl -m u:alice:rw /srv/report.txt",
      "chown alice /srv/report.txt",
      "chmod 777 /srv/report.txt",
      "usermod -aG alice /srv/report.txt"
    ],
    "answer": 0,
    "explain": "setfacl 追加一条用户 ACL；chmod 777 会放开所有人，chown 改所有者，usermod 不接受文件路径。"
  },
  {
    "id": "z146-terminal-linux-080",
    "platform": "linux",
    "group": "进程与系统",
    "groupId": "proc",
    "prompt": "把 PID 1234 的调度优先级调低 5，用哪条？（变式 4）",
    "options": [
      "renice +5 -p 1234",
      "kill -5 1234",
      "chrt -p 5 1234",
      "nice -n 5 1234"
    ],
    "answer": 0,
    "explain": "renice 修改已运行进程的 nice 值；nice 是启动新命令时设置，kill -5 发送信号，chrt 改实时调度策略。"
  },
  {
    "id": "z146-terminal-linux-081",
    "platform": "linux",
    "group": "网络与远程",
    "groupId": "net",
    "prompt": "查看 eth0 的协商速率、双工和链路状态，用哪条？（变式 4）",
    "options": [
      "nmap -p 22 localhost",
      "ethtool eth0",
      "ss -lntp",
      "ip addr show eth0"
    ],
    "answer": 1,
    "explain": "ethtool 读取网卡链路协商信息；ip addr 看 IP 和 MAC，ss 看套接字，nmap 扫描端口。"
  },
  {
    "id": "z146-terminal-linux-082",
    "platform": "linux",
    "group": "开发与版本控制",
    "groupId": "dev",
    "prompt": "用 GDB 调试带 -g 编译的 ./a.out，启动命令是哪条？（变式 4）",
    "options": [
      "lldb ./a.out",
      "strace ./a.out",
      "valgrind ./a.out",
      "gdb ./a.out"
    ],
    "answer": 3,
    "explain": "gdb ./a.out 进入 GNU 调试器；lldb 是另一套调试器，strace 跟踪系统调用，valgrind 主要查内存错误。"
  },
  {
    "id": "z146-terminal-linux-083",
    "platform": "linux",
    "group": "包管理与运行时",
    "groupId": "pkg",
    "prompt": "列出当前系统已安装的 Snap 包，用哪条？（变式 4）",
    "options": [
      "snap list",
      "apt list --installed",
      "flatpak list",
      "snap find postgresql"
    ],
    "answer": 0,
    "explain": "snap list 列出已安装 Snap；snap find 搜索商店，apt 和 flatpak 是其他包体系。"
  },
  {
    "id": "z146-terminal-linux-084",
    "platform": "linux",
    "group": "磁盘与归档",
    "groupId": "disk",
    "prompt": "想精确反查 /home 来自哪块设备、哪个挂载点，用哪条？（变式 4）",
    "options": [
      "mount | grep home",
      "lsblk /home",
      "df -h /home",
      "findmnt -T /home"
    ],
    "answer": 3,
    "explain": "findmnt -T 按目标路径反查挂载来源；df 只看容量，lsblk 面向块设备，mount 输出需要再筛选。"
  },
  {
    "id": "z146-terminal-linux-085",
    "platform": "linux",
    "group": "安全与加密",
    "groupId": "sec",
    "prompt": "生成一对 Ed25519 SSH 密钥，并用邮箱做注释，用哪条？（变式 4）",
    "options": [
      "ssh-keygen -t ed25519 -C 'me@example.com'",
      "openssl genrsa -out id_ed25519",
      "ssh-keygen -t rsa -b 4096",
      "gpg --full-generate-key"
    ],
    "answer": 0,
    "explain": "ssh-keygen -t ed25519 生成 Ed25519 密钥，-C 添加注释；RSA 不是 Ed25519，openssl 和 gpg 生成的是其他密钥体系。"
  },
  {
    "id": "z146-terminal-linux-086",
    "platform": "linux",
    "group": "容器与云",
    "groupId": "container",
    "prompt": "列出 Podman 中包括已停止在内的所有容器，用哪条？（变式 4）",
    "options": [
      "podman inspect",
      "podman ps -a",
      "docker ps -a",
      "podman images"
    ],
    "answer": 1,
    "explain": "podman ps -a 列出所有容器；docker ps 是另一个引擎，images 看镜像，inspect 查看单个对象详情。"
  },
  {
    "id": "z146-terminal-linux-087",
    "platform": "linux",
    "group": "多媒体与文档",
    "groupId": "media",
    "prompt": "用 SoX 把 input.wav 转成 output.mp3，用哪条？（变式 4）",
    "options": [
      "ffmpeg -i input.wav output.mp3",
      "sox input.wav output.mp3",
      "soxi input.wav output.mp3",
      "lame input.wav output.mp3"
    ],
    "answer": 1,
    "explain": "sox 是 SoX 的主命令；ffmpeg 和 lame 也能转码，但题目指定用 SoX，soxi 只查看音频信息。"
  },
  {
    "id": "z146-terminal-linux-088",
    "platform": "linux",
    "group": "平台专属",
    "groupId": "os",
    "prompt": "查看 systemd-resolved 为每个网络接口配置的 DNS 服务器，用哪条？（变式 4）",
    "options": [
      "dig example.com",
      "resolvectl status",
      "cat /etc/resolv.conf",
      "ip route"
    ],
    "answer": 1,
    "explain": "resolvectl status 展示按接口的 DNS、搜索域和解析状态；resolv.conf 可能只是兼容存根，dig 只查单次解析。"
  },
  {
    "id": "z146-terminal-linux-089",
    "platform": "linux",
    "group": "别名与符号",
    "groupId": "alias",
    "prompt": "在 bash 中确认 python3 是内建、别名还是 PATH 中的外部程序，用哪条？（变式 4）",
    "options": [
      "type -a python3",
      "command -v python3",
      "whereis python3",
      "which python3"
    ],
    "answer": 0,
    "explain": "type -a 按 bash 的解析顺序列出所有来源，包含别名、函数和内建；which 只看 PATH 中的可执行文件。"
  },
  {
    "id": "z146-terminal-linux-090",
    "platform": "linux",
    "group": "其他工具",
    "groupId": "other",
    "prompt": "想全屏浏览 /var/log 下各目录占用并按大小排序，用哪条？（变式 4）",
    "options": [
      "du -sh /var/log",
      "find /var/log -type f",
      "tree /var/log",
      "ncdu /var/log"
    ],
    "answer": 3,
    "explain": "ncdu 提供可交互的目录占用浏览和排序；du -sh 只给总量，tree 看结构，find 只列文件。"
  },
  {
    "id": "z146-terminal-linux-091",
    "platform": "linux",
    "group": "基础与导航",
    "groupId": "nav",
    "prompt": "在 Linux shell 中想回到上一次所在的目录，用哪条？（变式 4）",
    "options": [
      "cd ..",
      "cd -",
      "pushd /tmp",
      "cd ~"
    ],
    "answer": 1,
    "explain": "cd - 回到 OLDPWD，也就是上一次的工作目录；cd .. 只是上一级目录。"
  },
  {
    "id": "z146-terminal-linux-092",
    "platform": "linux",
    "group": "文件与目录",
    "groupId": "file",
    "prompt": "复制目录时想保留权限、时间戳和符号链接，用哪条？（变式 4）",
    "options": [
      "cp -a src dst",
      "mv src dst",
      "tar -cf dst src",
      "cp -r src dst"
    ],
    "answer": 0,
    "explain": "cp -a 等价于归档模式，会保留权限、时间戳和链接；cp -r 只递归复制。"
  },
  {
    "id": "z146-terminal-linux-093",
    "platform": "linux",
    "group": "查看与文本",
    "groupId": "view",
    "prompt": "想实时追踪 app.log 新追加的日志，用哪条？（变式 4）",
    "options": [
      "cat app.log",
      "less app.log",
      "tail -f app.log",
      "head -n 20 app.log"
    ],
    "answer": 2,
    "explain": "tail -f 会持续输出新追加的行；less 是分页查看，不会自动跟踪。"
  },
  {
    "id": "z146-terminal-linux-094",
    "platform": "linux",
    "group": "权限与账号",
    "groupId": "perm",
    "prompt": "想给用户 alice 单独添加 file 的读写 ACL，而不改动文件所有者，用哪条？（变式 4）",
    "options": [
      "setfacl -m u:alice:rw file",
      "chown alice file",
      "usermod -aG alice file",
      "chmod u+rw file"
    ],
    "answer": 0,
    "explain": "setfacl -m 给指定用户添加 ACL；chmod u+rw 改的是所有者权限，chown 改所有者。"
  },
  {
    "id": "z146-terminal-linux-095",
    "platform": "linux",
    "group": "进程与系统",
    "groupId": "proc",
    "prompt": "想按完整命令行匹配并向 python3 进程发送 TERM 信号，用哪条？（变式 4）",
    "options": [
      "pkill -f python3",
      "ps aux",
      "nice -n 10 python3",
      "kill -9 1"
    ],
    "answer": 0,
    "explain": "pkill -f 按完整命令行匹配并默认发送 TERM；kill -9 1 会攻击 init，ps 只查看。"
  },
  {
    "id": "z146-terminal-linux-096",
    "platform": "linux",
    "group": "网络与远程",
    "groupId": "net",
    "prompt": "查看所有 TCP/UDP 监听端口及对应进程，Linux 上常用哪条？（变式 4）",
    "options": [
      "ifconfig",
      "ip route",
      "dig +short",
      "ss -tulpen"
    ],
    "answer": 3,
    "explain": "ss -tulpen 同时显示 TCP/UDP、监听状态、进程和用户；ip route 只看路由。"
  },
  {
    "id": "z146-terminal-linux-097",
    "platform": "linux",
    "group": "开发与版本控制",
    "groupId": "dev",
    "prompt": "想反汇编一个可执行文件，查看机器码对应的汇编指令，用哪条？（变式 4）",
    "options": [
      "ldd app",
      "objdump -d app",
      "strace app",
      "nm app"
    ],
    "answer": 1,
    "explain": "objdump -d 做反汇编；nm 看符号表，ldd 看动态库依赖，strace 跟踪系统调用。"
  },
  {
    "id": "z146-terminal-linux-098",
    "platform": "linux",
    "group": "包管理与运行时",
    "groupId": "pkg",
    "prompt": "在 Debian/Ubuntu 上列出已经安装的 apt 软件包，用哪条？（变式 4）",
    "options": [
      "apt list --installed",
      "dpkg -L",
      "snap list",
      "apt update"
    ],
    "answer": 0,
    "explain": "apt list --installed 列出已安装包；apt update 只刷新索引，dpkg -L 需要指定包名。"
  },
  {
    "id": "z146-terminal-linux-099",
    "platform": "linux",
    "group": "磁盘与归档",
    "groupId": "disk",
    "prompt": "以树状结构列出所有挂载点、设备和文件系统类型，用哪条？（变式 4）",
    "options": [
      "lsblk",
      "findmnt",
      "mount -a",
      "df -h"
    ],
    "answer": 1,
    "explain": "findmnt 默认以树状显示挂载关系、设备和类型；df 侧重空间，lsblk 侧重块设备。"
  },
  {
    "id": "z146-terminal-linux-100",
    "platform": "linux",
    "group": "安全与加密",
    "groupId": "sec",
    "prompt": "生成一对 Ed25519 SSH 密钥，用哪条？（变式 4）",
    "options": [
      "ssh-keygen -t ed25519",
      "openssl genrsa 4096",
      "gpg --full-generate-key",
      "ssh-keygen -t rsa"
    ],
    "answer": 0,
    "explain": "ssh-keygen -t ed25519 直接生成 Ed25519 密钥；rsa 是另一种算法，openssl 生成的是通用 RSA 密钥。"
  },
  {
    "id": "z146-terminal-linux-101",
    "platform": "linux",
    "group": "基础与导航",
    "groupId": "nav",
    "prompt": "刚换了 python3 的安装路径，想让 bash 立即重新查找命令，用哪条？（变式 5）",
    "options": [
      "clear",
      "unset PATH",
      "hash -r",
      "rehash"
    ],
    "answer": 2,
    "explain": "hash -r 清空 bash 的命令路径缓存；rehash 是 zsh/fish 的写法，clear 只清屏，unset PATH 会破坏当前会话。"
  },
  {
    "id": "z146-terminal-linux-102",
    "platform": "linux",
    "group": "文件与目录",
    "groupId": "file",
    "prompt": "需要让两个脚本通过命名管道传递数据，先创建 FIFO，用哪条？（变式 5）",
    "options": [
      "mkfifo /tmp/myfifo",
      "ln -s /tmp/myfifo /tmp/fifo",
      "touch /tmp/myfifo",
      "mktemp /tmp/myfifo"
    ],
    "answer": 0,
    "explain": "mkfifo 创建 FIFO；touch 创建普通文件，mktemp 生成临时普通文件，ln -s 创建符号链接。"
  },
  {
    "id": "z146-terminal-linux-103",
    "platform": "linux",
    "group": "查看与文本",
    "groupId": "view",
    "prompt": "想把 journalctl 的输出同时显示在终端并保存到 /tmp/nginx.log，用哪条？（变式 5）",
    "options": [
      "journalctl -u nginx | tee /tmp/nginx.log",
      "journalctl -u nginx | cat /tmp/nginx.log",
      "journalctl -u nginx | grep /tmp/nginx.log",
      "journalctl -u nginx > /tmp/nginx.log"
    ],
    "answer": 0,
    "explain": "tee 把标准输入复制到终端和文件；> 只写文件，cat 和 grep 不会把输出保存下来。"
  },
  {
    "id": "z146-terminal-linux-104",
    "platform": "linux",
    "group": "权限与账号",
    "groupId": "perm",
    "prompt": "只给 alice 对 /srv/report.txt 的读写权限，且不改动其他用户，用哪条？（变式 5）",
    "options": [
      "chmod 777 /srv/report.txt",
      "setfacl -m u:alice:rw /srv/report.txt",
      "chown alice /srv/report.txt",
      "usermod -aG alice /srv/report.txt"
    ],
    "answer": 1,
    "explain": "setfacl 追加一条用户 ACL；chmod 777 会放开所有人，chown 改所有者，usermod 不接受文件路径。"
  },
  {
    "id": "z146-terminal-linux-105",
    "platform": "linux",
    "group": "进程与系统",
    "groupId": "proc",
    "prompt": "把 PID 1234 的调度优先级调低 5，用哪条？（变式 5）",
    "options": [
      "nice -n 5 1234",
      "renice +5 -p 1234",
      "kill -5 1234",
      "chrt -p 5 1234"
    ],
    "answer": 1,
    "explain": "renice 修改已运行进程的 nice 值；nice 是启动新命令时设置，kill -5 发送信号，chrt 改实时调度策略。"
  },
  {
    "id": "z146-terminal-linux-106",
    "platform": "linux",
    "group": "网络与远程",
    "groupId": "net",
    "prompt": "查看 eth0 的协商速率、双工和链路状态，用哪条？（变式 5）",
    "options": [
      "ip addr show eth0",
      "nmap -p 22 localhost",
      "ethtool eth0",
      "ss -lntp"
    ],
    "answer": 2,
    "explain": "ethtool 读取网卡链路协商信息；ip addr 看 IP 和 MAC，ss 看套接字，nmap 扫描端口。"
  },
  {
    "id": "z146-terminal-linux-107",
    "platform": "linux",
    "group": "开发与版本控制",
    "groupId": "dev",
    "prompt": "用 GDB 调试带 -g 编译的 ./a.out，启动命令是哪条？（变式 5）",
    "options": [
      "lldb ./a.out",
      "gdb ./a.out",
      "strace ./a.out",
      "valgrind ./a.out"
    ],
    "answer": 1,
    "explain": "gdb ./a.out 进入 GNU 调试器；lldb 是另一套调试器，strace 跟踪系统调用，valgrind 主要查内存错误。"
  },
  {
    "id": "z146-terminal-linux-108",
    "platform": "linux",
    "group": "包管理与运行时",
    "groupId": "pkg",
    "prompt": "列出当前系统已安装的 Snap 包，用哪条？（变式 5）",
    "options": [
      "apt list --installed",
      "snap list",
      "flatpak list",
      "snap find postgresql"
    ],
    "answer": 1,
    "explain": "snap list 列出已安装 Snap；snap find 搜索商店，apt 和 flatpak 是其他包体系。"
  },
  {
    "id": "z146-terminal-linux-109",
    "platform": "linux",
    "group": "磁盘与归档",
    "groupId": "disk",
    "prompt": "想精确反查 /home 来自哪块设备、哪个挂载点，用哪条？（变式 5）",
    "options": [
      "df -h /home",
      "mount | grep home",
      "lsblk /home",
      "findmnt -T /home"
    ],
    "answer": 3,
    "explain": "findmnt -T 按目标路径反查挂载来源；df 只看容量，lsblk 面向块设备，mount 输出需要再筛选。"
  },
  {
    "id": "z146-terminal-linux-110",
    "platform": "linux",
    "group": "安全与加密",
    "groupId": "sec",
    "prompt": "生成一对 Ed25519 SSH 密钥，并用邮箱做注释，用哪条？（变式 5）",
    "options": [
      "openssl genrsa -out id_ed25519",
      "gpg --full-generate-key",
      "ssh-keygen -t ed25519 -C 'me@example.com'",
      "ssh-keygen -t rsa -b 4096"
    ],
    "answer": 2,
    "explain": "ssh-keygen -t ed25519 生成 Ed25519 密钥，-C 添加注释；RSA 不是 Ed25519，openssl 和 gpg 生成的是其他密钥体系。"
  },
  {
    "id": "z146-terminal-linux-111",
    "platform": "linux",
    "group": "容器与云",
    "groupId": "container",
    "prompt": "列出 Podman 中包括已停止在内的所有容器，用哪条？（变式 5）",
    "options": [
      "docker ps -a",
      "podman images",
      "podman inspect",
      "podman ps -a"
    ],
    "answer": 3,
    "explain": "podman ps -a 列出所有容器；docker ps 是另一个引擎，images 看镜像，inspect 查看单个对象详情。"
  },
  {
    "id": "z146-terminal-linux-112",
    "platform": "linux",
    "group": "多媒体与文档",
    "groupId": "media",
    "prompt": "用 SoX 把 input.wav 转成 output.mp3，用哪条？（变式 5）",
    "options": [
      "lame input.wav output.mp3",
      "ffmpeg -i input.wav output.mp3",
      "soxi input.wav output.mp3",
      "sox input.wav output.mp3"
    ],
    "answer": 3,
    "explain": "sox 是 SoX 的主命令；ffmpeg 和 lame 也能转码，但题目指定用 SoX，soxi 只查看音频信息。"
  },
  {
    "id": "z146-terminal-linux-113",
    "platform": "linux",
    "group": "平台专属",
    "groupId": "os",
    "prompt": "查看 systemd-resolved 为每个网络接口配置的 DNS 服务器，用哪条？（变式 5）",
    "options": [
      "ip route",
      "dig example.com",
      "cat /etc/resolv.conf",
      "resolvectl status"
    ],
    "answer": 3,
    "explain": "resolvectl status 展示按接口的 DNS、搜索域和解析状态；resolv.conf 可能只是兼容存根，dig 只查单次解析。"
  },
  {
    "id": "z146-terminal-linux-114",
    "platform": "linux",
    "group": "别名与符号",
    "groupId": "alias",
    "prompt": "在 bash 中确认 python3 是内建、别名还是 PATH 中的外部程序，用哪条？（变式 5）",
    "options": [
      "type -a python3",
      "command -v python3",
      "whereis python3",
      "which python3"
    ],
    "answer": 0,
    "explain": "type -a 按 bash 的解析顺序列出所有来源，包含别名、函数和内建；which 只看 PATH 中的可执行文件。"
  },
  {
    "id": "z146-terminal-linux-115",
    "platform": "linux",
    "group": "其他工具",
    "groupId": "other",
    "prompt": "想全屏浏览 /var/log 下各目录占用并按大小排序，用哪条？（变式 5）",
    "options": [
      "du -sh /var/log",
      "find /var/log -type f",
      "tree /var/log",
      "ncdu /var/log"
    ],
    "answer": 3,
    "explain": "ncdu 提供可交互的目录占用浏览和排序；du -sh 只给总量，tree 看结构，find 只列文件。"
  },
  {
    "id": "z146-terminal-linux-116",
    "platform": "linux",
    "group": "基础与导航",
    "groupId": "nav",
    "prompt": "在 Linux shell 中想回到上一次所在的目录，用哪条？（变式 5）",
    "options": [
      "cd ..",
      "cd ~",
      "cd -",
      "pushd /tmp"
    ],
    "answer": 2,
    "explain": "cd - 回到 OLDPWD，也就是上一次的工作目录；cd .. 只是上一级目录。"
  },
  {
    "id": "z146-terminal-linux-117",
    "platform": "linux",
    "group": "文件与目录",
    "groupId": "file",
    "prompt": "复制目录时想保留权限、时间戳和符号链接，用哪条？（变式 5）",
    "options": [
      "cp -a src dst",
      "cp -r src dst",
      "mv src dst",
      "tar -cf dst src"
    ],
    "answer": 0,
    "explain": "cp -a 等价于归档模式，会保留权限、时间戳和链接；cp -r 只递归复制。"
  },
  {
    "id": "z146-terminal-linux-118",
    "platform": "linux",
    "group": "查看与文本",
    "groupId": "view",
    "prompt": "想实时追踪 app.log 新追加的日志，用哪条？（变式 5）",
    "options": [
      "cat app.log",
      "head -n 20 app.log",
      "less app.log",
      "tail -f app.log"
    ],
    "answer": 3,
    "explain": "tail -f 会持续输出新追加的行；less 是分页查看，不会自动跟踪。"
  },
  {
    "id": "z146-terminal-linux-119",
    "platform": "linux",
    "group": "权限与账号",
    "groupId": "perm",
    "prompt": "想给用户 alice 单独添加 file 的读写 ACL，而不改动文件所有者，用哪条？（变式 5）",
    "options": [
      "setfacl -m u:alice:rw file",
      "chmod u+rw file",
      "chown alice file",
      "usermod -aG alice file"
    ],
    "answer": 0,
    "explain": "setfacl -m 给指定用户添加 ACL；chmod u+rw 改的是所有者权限，chown 改所有者。"
  },
  {
    "id": "z146-terminal-linux-120",
    "platform": "linux",
    "group": "进程与系统",
    "groupId": "proc",
    "prompt": "想按完整命令行匹配并向 python3 进程发送 TERM 信号，用哪条？（变式 5）",
    "options": [
      "pkill -f python3",
      "kill -9 1",
      "ps aux",
      "nice -n 10 python3"
    ],
    "answer": 0,
    "explain": "pkill -f 按完整命令行匹配并默认发送 TERM；kill -9 1 会攻击 init，ps 只查看。"
  },
  {
    "id": "z146-terminal-linux-121",
    "platform": "linux",
    "group": "网络与远程",
    "groupId": "net",
    "prompt": "查看所有 TCP/UDP 监听端口及对应进程，Linux 上常用哪条？（变式 5）",
    "options": [
      "ifconfig",
      "ss -tulpen",
      "ip route",
      "dig +short"
    ],
    "answer": 1,
    "explain": "ss -tulpen 同时显示 TCP/UDP、监听状态、进程和用户；ip route 只看路由。"
  },
  {
    "id": "z146-terminal-linux-122",
    "platform": "linux",
    "group": "开发与版本控制",
    "groupId": "dev",
    "prompt": "想反汇编一个可执行文件，查看机器码对应的汇编指令，用哪条？（变式 5）",
    "options": [
      "ldd app",
      "nm app",
      "objdump -d app",
      "strace app"
    ],
    "answer": 2,
    "explain": "objdump -d 做反汇编；nm 看符号表，ldd 看动态库依赖，strace 跟踪系统调用。"
  },
  {
    "id": "z146-terminal-linux-123",
    "platform": "linux",
    "group": "包管理与运行时",
    "groupId": "pkg",
    "prompt": "在 Debian/Ubuntu 上列出已经安装的 apt 软件包，用哪条？（变式 5）",
    "options": [
      "apt list --installed",
      "apt update",
      "dpkg -L",
      "snap list"
    ],
    "answer": 0,
    "explain": "apt list --installed 列出已安装包；apt update 只刷新索引，dpkg -L 需要指定包名。"
  },
  {
    "id": "z146-terminal-linux-124",
    "platform": "linux",
    "group": "磁盘与归档",
    "groupId": "disk",
    "prompt": "以树状结构列出所有挂载点、设备和文件系统类型，用哪条？（变式 5）",
    "options": [
      "lsblk",
      "df -h",
      "findmnt",
      "mount -a"
    ],
    "answer": 2,
    "explain": "findmnt 默认以树状显示挂载关系、设备和类型；df 侧重空间，lsblk 侧重块设备。"
  },
  {
    "id": "z146-terminal-linux-125",
    "platform": "linux",
    "group": "安全与加密",
    "groupId": "sec",
    "prompt": "生成一对 Ed25519 SSH 密钥，用哪条？（变式 5）",
    "options": [
      "ssh-keygen -t ed25519",
      "ssh-keygen -t rsa",
      "openssl genrsa 4096",
      "gpg --full-generate-key"
    ],
    "answer": 0,
    "explain": "ssh-keygen -t ed25519 直接生成 Ed25519 密钥；rsa 是另一种算法，openssl 生成的是通用 RSA 密钥。"
  },
  {
    "id": "z146-terminal-linux-126",
    "platform": "linux",
    "group": "基础与导航",
    "groupId": "nav",
    "prompt": "刚换了 python3 的安装路径，想让 bash 立即重新查找命令，用哪条？（变式 6）",
    "options": [
      "clear",
      "rehash",
      "unset PATH",
      "hash -r"
    ],
    "answer": 3,
    "explain": "hash -r 清空 bash 的命令路径缓存；rehash 是 zsh/fish 的写法，clear 只清屏，unset PATH 会破坏当前会话。"
  },
  {
    "id": "z146-terminal-linux-127",
    "platform": "linux",
    "group": "文件与目录",
    "groupId": "file",
    "prompt": "需要让两个脚本通过命名管道传递数据，先创建 FIFO，用哪条？（变式 6）",
    "options": [
      "ln -s /tmp/myfifo /tmp/fifo",
      "touch /tmp/myfifo",
      "mkfifo /tmp/myfifo",
      "mktemp /tmp/myfifo"
    ],
    "answer": 2,
    "explain": "mkfifo 创建 FIFO；touch 创建普通文件，mktemp 生成临时普通文件，ln -s 创建符号链接。"
  },
  {
    "id": "z146-terminal-linux-128",
    "platform": "linux",
    "group": "查看与文本",
    "groupId": "view",
    "prompt": "想把 journalctl 的输出同时显示在终端并保存到 /tmp/nginx.log，用哪条？（变式 6）",
    "options": [
      "journalctl -u nginx | tee /tmp/nginx.log",
      "journalctl -u nginx > /tmp/nginx.log",
      "journalctl -u nginx | cat /tmp/nginx.log",
      "journalctl -u nginx | grep /tmp/nginx.log"
    ],
    "answer": 0,
    "explain": "tee 把标准输入复制到终端和文件；> 只写文件，cat 和 grep 不会把输出保存下来。"
  },
  {
    "id": "z146-terminal-linux-129",
    "platform": "linux",
    "group": "权限与账号",
    "groupId": "perm",
    "prompt": "只给 alice 对 /srv/report.txt 的读写权限，且不改动其他用户，用哪条？（变式 6）",
    "options": [
      "usermod -aG alice /srv/report.txt",
      "chown alice /srv/report.txt",
      "setfacl -m u:alice:rw /srv/report.txt",
      "chmod 777 /srv/report.txt"
    ],
    "answer": 2,
    "explain": "setfacl 追加一条用户 ACL；chmod 777 会放开所有人，chown 改所有者，usermod 不接受文件路径。"
  },
  {
    "id": "z146-terminal-linux-130",
    "platform": "linux",
    "group": "进程与系统",
    "groupId": "proc",
    "prompt": "把 PID 1234 的调度优先级调低 5，用哪条？（变式 6）",
    "options": [
      "renice +5 -p 1234",
      "kill -5 1234",
      "nice -n 5 1234",
      "chrt -p 5 1234"
    ],
    "answer": 0,
    "explain": "renice 修改已运行进程的 nice 值；nice 是启动新命令时设置，kill -5 发送信号，chrt 改实时调度策略。"
  },
  {
    "id": "z146-terminal-linux-131",
    "platform": "linux",
    "group": "网络与远程",
    "groupId": "net",
    "prompt": "查看 eth0 的协商速率、双工和链路状态，用哪条？（变式 6）",
    "options": [
      "nmap -p 22 localhost",
      "ethtool eth0",
      "ip addr show eth0",
      "ss -lntp"
    ],
    "answer": 1,
    "explain": "ethtool 读取网卡链路协商信息；ip addr 看 IP 和 MAC，ss 看套接字，nmap 扫描端口。"
  },
  {
    "id": "z146-terminal-linux-132",
    "platform": "linux",
    "group": "开发与版本控制",
    "groupId": "dev",
    "prompt": "用 GDB 调试带 -g 编译的 ./a.out，启动命令是哪条？（变式 6）",
    "options": [
      "strace ./a.out",
      "gdb ./a.out",
      "lldb ./a.out",
      "valgrind ./a.out"
    ],
    "answer": 1,
    "explain": "gdb ./a.out 进入 GNU 调试器；lldb 是另一套调试器，strace 跟踪系统调用，valgrind 主要查内存错误。"
  },
  {
    "id": "z146-terminal-linux-133",
    "platform": "linux",
    "group": "包管理与运行时",
    "groupId": "pkg",
    "prompt": "列出当前系统已安装的 Snap 包，用哪条？（变式 6）",
    "options": [
      "apt list --installed",
      "snap find postgresql",
      "snap list",
      "flatpak list"
    ],
    "answer": 2,
    "explain": "snap list 列出已安装 Snap；snap find 搜索商店，apt 和 flatpak 是其他包体系。"
  },
  {
    "id": "z146-terminal-linux-134",
    "platform": "linux",
    "group": "磁盘与归档",
    "groupId": "disk",
    "prompt": "想精确反查 /home 来自哪块设备、哪个挂载点，用哪条？（变式 6）",
    "options": [
      "findmnt -T /home",
      "lsblk /home",
      "mount | grep home",
      "df -h /home"
    ],
    "answer": 0,
    "explain": "findmnt -T 按目标路径反查挂载来源；df 只看容量，lsblk 面向块设备，mount 输出需要再筛选。"
  },
  {
    "id": "z146-terminal-linux-135",
    "platform": "linux",
    "group": "安全与加密",
    "groupId": "sec",
    "prompt": "生成一对 Ed25519 SSH 密钥，并用邮箱做注释，用哪条？（变式 6）",
    "options": [
      "ssh-keygen -t rsa -b 4096",
      "openssl genrsa -out id_ed25519",
      "gpg --full-generate-key",
      "ssh-keygen -t ed25519 -C 'me@example.com'"
    ],
    "answer": 3,
    "explain": "ssh-keygen -t ed25519 生成 Ed25519 密钥，-C 添加注释；RSA 不是 Ed25519，openssl 和 gpg 生成的是其他密钥体系。"
  },
  {
    "id": "z146-terminal-linux-136",
    "platform": "linux",
    "group": "容器与云",
    "groupId": "container",
    "prompt": "列出 Podman 中包括已停止在内的所有容器，用哪条？（变式 6）",
    "options": [
      "docker ps -a",
      "podman inspect",
      "podman images",
      "podman ps -a"
    ],
    "answer": 3,
    "explain": "podman ps -a 列出所有容器；docker ps 是另一个引擎，images 看镜像，inspect 查看单个对象详情。"
  },
  {
    "id": "z146-terminal-linux-137",
    "platform": "linux",
    "group": "多媒体与文档",
    "groupId": "media",
    "prompt": "用 SoX 把 input.wav 转成 output.mp3，用哪条？（变式 6）",
    "options": [
      "lame input.wav output.mp3",
      "ffmpeg -i input.wav output.mp3",
      "sox input.wav output.mp3",
      "soxi input.wav output.mp3"
    ],
    "answer": 2,
    "explain": "sox 是 SoX 的主命令；ffmpeg 和 lame 也能转码，但题目指定用 SoX，soxi 只查看音频信息。"
  },
  {
    "id": "z146-terminal-linux-138",
    "platform": "linux",
    "group": "平台专属",
    "groupId": "os",
    "prompt": "查看 systemd-resolved 为每个网络接口配置的 DNS 服务器，用哪条？（变式 6）",
    "options": [
      "dig example.com",
      "ip route",
      "resolvectl status",
      "cat /etc/resolv.conf"
    ],
    "answer": 2,
    "explain": "resolvectl status 展示按接口的 DNS、搜索域和解析状态；resolv.conf 可能只是兼容存根，dig 只查单次解析。"
  },
  {
    "id": "z146-terminal-linux-139",
    "platform": "linux",
    "group": "别名与符号",
    "groupId": "alias",
    "prompt": "在 bash 中确认 python3 是内建、别名还是 PATH 中的外部程序，用哪条？（变式 6）",
    "options": [
      "which python3",
      "whereis python3",
      "command -v python3",
      "type -a python3"
    ],
    "answer": 3,
    "explain": "type -a 按 bash 的解析顺序列出所有来源，包含别名、函数和内建；which 只看 PATH 中的可执行文件。"
  },
  {
    "id": "z146-terminal-linux-140",
    "platform": "linux",
    "group": "其他工具",
    "groupId": "other",
    "prompt": "想全屏浏览 /var/log 下各目录占用并按大小排序，用哪条？（变式 6）",
    "options": [
      "ncdu /var/log",
      "tree /var/log",
      "find /var/log -type f",
      "du -sh /var/log"
    ],
    "answer": 0,
    "explain": "ncdu 提供可交互的目录占用浏览和排序；du -sh 只给总量，tree 看结构，find 只列文件。"
  },
  {
    "id": "z146-terminal-linux-141",
    "platform": "linux",
    "group": "基础与导航",
    "groupId": "nav",
    "prompt": "在 Linux shell 中想回到上一次所在的目录，用哪条？（变式 6）",
    "options": [
      "cd -",
      "cd ~",
      "cd ..",
      "pushd /tmp"
    ],
    "answer": 0,
    "explain": "cd - 回到 OLDPWD，也就是上一次的工作目录；cd .. 只是上一级目录。"
  },
  {
    "id": "z146-terminal-linux-142",
    "platform": "linux",
    "group": "文件与目录",
    "groupId": "file",
    "prompt": "复制目录时想保留权限、时间戳和符号链接，用哪条？（变式 6）",
    "options": [
      "mv src dst",
      "cp -r src dst",
      "cp -a src dst",
      "tar -cf dst src"
    ],
    "answer": 2,
    "explain": "cp -a 等价于归档模式，会保留权限、时间戳和链接；cp -r 只递归复制。"
  },
  {
    "id": "z146-terminal-linux-143",
    "platform": "linux",
    "group": "查看与文本",
    "groupId": "view",
    "prompt": "想实时追踪 app.log 新追加的日志，用哪条？（变式 6）",
    "options": [
      "less app.log",
      "head -n 20 app.log",
      "cat app.log",
      "tail -f app.log"
    ],
    "answer": 3,
    "explain": "tail -f 会持续输出新追加的行；less 是分页查看，不会自动跟踪。"
  },
  {
    "id": "z146-terminal-linux-144",
    "platform": "linux",
    "group": "权限与账号",
    "groupId": "perm",
    "prompt": "想给用户 alice 单独添加 file 的读写 ACL，而不改动文件所有者，用哪条？（变式 6）",
    "options": [
      "chown alice file",
      "chmod u+rw file",
      "setfacl -m u:alice:rw file",
      "usermod -aG alice file"
    ],
    "answer": 2,
    "explain": "setfacl -m 给指定用户添加 ACL；chmod u+rw 改的是所有者权限，chown 改所有者。"
  },
  {
    "id": "z146-terminal-linux-145",
    "platform": "linux",
    "group": "进程与系统",
    "groupId": "proc",
    "prompt": "想按完整命令行匹配并向 python3 进程发送 TERM 信号，用哪条？（变式 6）",
    "options": [
      "ps aux",
      "kill -9 1",
      "pkill -f python3",
      "nice -n 10 python3"
    ],
    "answer": 2,
    "explain": "pkill -f 按完整命令行匹配并默认发送 TERM；kill -9 1 会攻击 init，ps 只查看。"
  },
  {
    "id": "z146-terminal-linux-146",
    "platform": "linux",
    "group": "网络与远程",
    "groupId": "net",
    "prompt": "查看所有 TCP/UDP 监听端口及对应进程，Linux 上常用哪条？（变式 6）",
    "options": [
      "ip route",
      "ss -tulpen",
      "ifconfig",
      "dig +short"
    ],
    "answer": 1,
    "explain": "ss -tulpen 同时显示 TCP/UDP、监听状态、进程和用户；ip route 只看路由。"
  },
  {
    "id": "z146-terminal-linux-147",
    "platform": "linux",
    "group": "开发与版本控制",
    "groupId": "dev",
    "prompt": "想反汇编一个可执行文件，查看机器码对应的汇编指令，用哪条？（变式 6）",
    "options": [
      "objdump -d app",
      "nm app",
      "ldd app",
      "strace app"
    ],
    "answer": 0,
    "explain": "objdump -d 做反汇编；nm 看符号表，ldd 看动态库依赖，strace 跟踪系统调用。"
  },
  {
    "id": "z146-terminal-linux-148",
    "platform": "linux",
    "group": "包管理与运行时",
    "groupId": "pkg",
    "prompt": "在 Debian/Ubuntu 上列出已经安装的 apt 软件包，用哪条？（变式 6）",
    "options": [
      "dpkg -L",
      "apt update",
      "apt list --installed",
      "snap list"
    ],
    "answer": 2,
    "explain": "apt list --installed 列出已安装包；apt update 只刷新索引，dpkg -L 需要指定包名。"
  },
  {
    "id": "z146-terminal-linux-149",
    "platform": "linux",
    "group": "磁盘与归档",
    "groupId": "disk",
    "prompt": "以树状结构列出所有挂载点、设备和文件系统类型，用哪条？（变式 6）",
    "options": [
      "findmnt",
      "df -h",
      "lsblk",
      "mount -a"
    ],
    "answer": 0,
    "explain": "findmnt 默认以树状显示挂载关系、设备和类型；df 侧重空间，lsblk 侧重块设备。"
  },
  {
    "id": "z146-terminal-linux-150",
    "platform": "linux",
    "group": "安全与加密",
    "groupId": "sec",
    "prompt": "生成一对 Ed25519 SSH 密钥，用哪条？（变式 6）",
    "options": [
      "openssl genrsa 4096",
      "ssh-keygen -t rsa",
      "ssh-keygen -t ed25519",
      "gpg --full-generate-key"
    ],
    "answer": 2,
    "explain": "ssh-keygen -t ed25519 直接生成 Ed25519 密钥；rsa 是另一种算法，openssl 生成的是通用 RSA 密钥。"
  },
  {
    "id": "z146-terminal-linux-151",
    "platform": "linux",
    "group": "基础与导航",
    "groupId": "nav",
    "prompt": "刚换了 python3 的安装路径，想让 bash 立即重新查找命令，用哪条？（变式 7）",
    "options": [
      "hash -r",
      "rehash",
      "clear",
      "unset PATH"
    ],
    "answer": 0,
    "explain": "hash -r 清空 bash 的命令路径缓存；rehash 是 zsh/fish 的写法，clear 只清屏，unset PATH 会破坏当前会话。"
  },
  {
    "id": "z146-terminal-linux-152",
    "platform": "linux",
    "group": "文件与目录",
    "groupId": "file",
    "prompt": "需要让两个脚本通过命名管道传递数据，先创建 FIFO，用哪条？（变式 7）",
    "options": [
      "mktemp /tmp/myfifo",
      "ln -s /tmp/myfifo /tmp/fifo",
      "touch /tmp/myfifo",
      "mkfifo /tmp/myfifo"
    ],
    "answer": 3,
    "explain": "mkfifo 创建 FIFO；touch 创建普通文件，mktemp 生成临时普通文件，ln -s 创建符号链接。"
  },
  {
    "id": "z146-terminal-linux-153",
    "platform": "linux",
    "group": "查看与文本",
    "groupId": "view",
    "prompt": "想把 journalctl 的输出同时显示在终端并保存到 /tmp/nginx.log，用哪条？（变式 7）",
    "options": [
      "journalctl -u nginx | grep /tmp/nginx.log",
      "journalctl -u nginx > /tmp/nginx.log",
      "journalctl -u nginx | tee /tmp/nginx.log",
      "journalctl -u nginx | cat /tmp/nginx.log"
    ],
    "answer": 2,
    "explain": "tee 把标准输入复制到终端和文件；> 只写文件，cat 和 grep 不会把输出保存下来。"
  },
  {
    "id": "z146-terminal-linux-154",
    "platform": "linux",
    "group": "权限与账号",
    "groupId": "perm",
    "prompt": "只给 alice 对 /srv/report.txt 的读写权限，且不改动其他用户，用哪条？（变式 7）",
    "options": [
      "setfacl -m u:alice:rw /srv/report.txt",
      "chown alice /srv/report.txt",
      "usermod -aG alice /srv/report.txt",
      "chmod 777 /srv/report.txt"
    ],
    "answer": 0,
    "explain": "setfacl 追加一条用户 ACL；chmod 777 会放开所有人，chown 改所有者，usermod 不接受文件路径。"
  },
  {
    "id": "z146-terminal-linux-155",
    "platform": "linux",
    "group": "进程与系统",
    "groupId": "proc",
    "prompt": "把 PID 1234 的调度优先级调低 5，用哪条？（变式 7）",
    "options": [
      "chrt -p 5 1234",
      "renice +5 -p 1234",
      "kill -5 1234",
      "nice -n 5 1234"
    ],
    "answer": 1,
    "explain": "renice 修改已运行进程的 nice 值；nice 是启动新命令时设置，kill -5 发送信号，chrt 改实时调度策略。"
  },
  {
    "id": "z146-terminal-linux-156",
    "platform": "linux",
    "group": "网络与远程",
    "groupId": "net",
    "prompt": "查看 eth0 的协商速率、双工和链路状态，用哪条？（变式 7）",
    "options": [
      "ss -lntp",
      "nmap -p 22 localhost",
      "ethtool eth0",
      "ip addr show eth0"
    ],
    "answer": 2,
    "explain": "ethtool 读取网卡链路协商信息；ip addr 看 IP 和 MAC，ss 看套接字，nmap 扫描端口。"
  },
  {
    "id": "z146-terminal-linux-157",
    "platform": "linux",
    "group": "开发与版本控制",
    "groupId": "dev",
    "prompt": "用 GDB 调试带 -g 编译的 ./a.out，启动命令是哪条？（变式 7）",
    "options": [
      "lldb ./a.out",
      "gdb ./a.out",
      "valgrind ./a.out",
      "strace ./a.out"
    ],
    "answer": 1,
    "explain": "gdb ./a.out 进入 GNU 调试器；lldb 是另一套调试器，strace 跟踪系统调用，valgrind 主要查内存错误。"
  },
  {
    "id": "z146-terminal-linux-158",
    "platform": "linux",
    "group": "包管理与运行时",
    "groupId": "pkg",
    "prompt": "列出当前系统已安装的 Snap 包，用哪条？（变式 7）",
    "options": [
      "flatpak list",
      "snap find postgresql",
      "apt list --installed",
      "snap list"
    ],
    "answer": 3,
    "explain": "snap list 列出已安装 Snap；snap find 搜索商店，apt 和 flatpak 是其他包体系。"
  },
  {
    "id": "z146-terminal-linux-159",
    "platform": "linux",
    "group": "磁盘与归档",
    "groupId": "disk",
    "prompt": "想精确反查 /home 来自哪块设备、哪个挂载点，用哪条？（变式 7）",
    "options": [
      "mount | grep home",
      "lsblk /home",
      "findmnt -T /home",
      "df -h /home"
    ],
    "answer": 2,
    "explain": "findmnt -T 按目标路径反查挂载来源；df 只看容量，lsblk 面向块设备，mount 输出需要再筛选。"
  },
  {
    "id": "z146-terminal-linux-160",
    "platform": "linux",
    "group": "安全与加密",
    "groupId": "sec",
    "prompt": "生成一对 Ed25519 SSH 密钥，并用邮箱做注释，用哪条？（变式 7）",
    "options": [
      "openssl genrsa -out id_ed25519",
      "ssh-keygen -t ed25519 -C 'me@example.com'",
      "gpg --full-generate-key",
      "ssh-keygen -t rsa -b 4096"
    ],
    "answer": 1,
    "explain": "ssh-keygen -t ed25519 生成 Ed25519 密钥，-C 添加注释；RSA 不是 Ed25519，openssl 和 gpg 生成的是其他密钥体系。"
  },
  {
    "id": "z146-terminal-linux-161",
    "platform": "linux",
    "group": "容器与云",
    "groupId": "container",
    "prompt": "列出 Podman 中包括已停止在内的所有容器，用哪条？（变式 7）",
    "options": [
      "podman ps -a",
      "podman images",
      "docker ps -a",
      "podman inspect"
    ],
    "answer": 0,
    "explain": "podman ps -a 列出所有容器；docker ps 是另一个引擎，images 看镜像，inspect 查看单个对象详情。"
  },
  {
    "id": "z146-terminal-linux-162",
    "platform": "linux",
    "group": "多媒体与文档",
    "groupId": "media",
    "prompt": "用 SoX 把 input.wav 转成 output.mp3，用哪条？（变式 7）",
    "options": [
      "soxi input.wav output.mp3",
      "sox input.wav output.mp3",
      "ffmpeg -i input.wav output.mp3",
      "lame input.wav output.mp3"
    ],
    "answer": 1,
    "explain": "sox 是 SoX 的主命令；ffmpeg 和 lame 也能转码，但题目指定用 SoX，soxi 只查看音频信息。"
  },
  {
    "id": "z146-terminal-linux-163",
    "platform": "linux",
    "group": "平台专属",
    "groupId": "os",
    "prompt": "查看 systemd-resolved 为每个网络接口配置的 DNS 服务器，用哪条？（变式 7）",
    "options": [
      "cat /etc/resolv.conf",
      "resolvectl status",
      "dig example.com",
      "ip route"
    ],
    "answer": 1,
    "explain": "resolvectl status 展示按接口的 DNS、搜索域和解析状态；resolv.conf 可能只是兼容存根，dig 只查单次解析。"
  },
  {
    "id": "z146-terminal-linux-164",
    "platform": "linux",
    "group": "别名与符号",
    "groupId": "alias",
    "prompt": "在 bash 中确认 python3 是内建、别名还是 PATH 中的外部程序，用哪条？（变式 7）",
    "options": [
      "whereis python3",
      "command -v python3",
      "which python3",
      "type -a python3"
    ],
    "answer": 3,
    "explain": "type -a 按 bash 的解析顺序列出所有来源，包含别名、函数和内建；which 只看 PATH 中的可执行文件。"
  },
  {
    "id": "z146-terminal-linux-165",
    "platform": "linux",
    "group": "其他工具",
    "groupId": "other",
    "prompt": "想全屏浏览 /var/log 下各目录占用并按大小排序，用哪条？（变式 7）",
    "options": [
      "tree /var/log",
      "find /var/log -type f",
      "ncdu /var/log",
      "du -sh /var/log"
    ],
    "answer": 2,
    "explain": "ncdu 提供可交互的目录占用浏览和排序；du -sh 只给总量，tree 看结构，find 只列文件。"
  },
  {
    "id": "z146-terminal-linux-166",
    "platform": "linux",
    "group": "基础与导航",
    "groupId": "nav",
    "prompt": "在 Linux shell 中想回到上一次所在的目录，用哪条？（变式 7）",
    "options": [
      "cd ..",
      "cd ~",
      "pushd /tmp",
      "cd -"
    ],
    "answer": 3,
    "explain": "cd - 回到 OLDPWD，也就是上一次的工作目录；cd .. 只是上一级目录。"
  },
  {
    "id": "z146-terminal-linux-167",
    "platform": "linux",
    "group": "文件与目录",
    "groupId": "file",
    "prompt": "复制目录时想保留权限、时间戳和符号链接，用哪条？（变式 7）",
    "options": [
      "cp -a src dst",
      "cp -r src dst",
      "tar -cf dst src",
      "mv src dst"
    ],
    "answer": 0,
    "explain": "cp -a 等价于归档模式，会保留权限、时间戳和链接；cp -r 只递归复制。"
  },
  {
    "id": "z146-terminal-linux-168",
    "platform": "linux",
    "group": "查看与文本",
    "groupId": "view",
    "prompt": "想实时追踪 app.log 新追加的日志，用哪条？（变式 7）",
    "options": [
      "cat app.log",
      "head -n 20 app.log",
      "tail -f app.log",
      "less app.log"
    ],
    "answer": 2,
    "explain": "tail -f 会持续输出新追加的行；less 是分页查看，不会自动跟踪。"
  },
  {
    "id": "z146-terminal-linux-169",
    "platform": "linux",
    "group": "权限与账号",
    "groupId": "perm",
    "prompt": "想给用户 alice 单独添加 file 的读写 ACL，而不改动文件所有者，用哪条？（变式 7）",
    "options": [
      "setfacl -m u:alice:rw file",
      "chmod u+rw file",
      "usermod -aG alice file",
      "chown alice file"
    ],
    "answer": 0,
    "explain": "setfacl -m 给指定用户添加 ACL；chmod u+rw 改的是所有者权限，chown 改所有者。"
  },
  {
    "id": "z146-terminal-linux-170",
    "platform": "linux",
    "group": "进程与系统",
    "groupId": "proc",
    "prompt": "想按完整命令行匹配并向 python3 进程发送 TERM 信号，用哪条？（变式 7）",
    "options": [
      "pkill -f python3",
      "kill -9 1",
      "nice -n 10 python3",
      "ps aux"
    ],
    "answer": 0,
    "explain": "pkill -f 按完整命令行匹配并默认发送 TERM；kill -9 1 会攻击 init，ps 只查看。"
  },
  {
    "id": "z146-terminal-linux-171",
    "platform": "linux",
    "group": "网络与远程",
    "groupId": "net",
    "prompt": "查看所有 TCP/UDP 监听端口及对应进程，Linux 上常用哪条？（变式 7）",
    "options": [
      "ifconfig",
      "ss -tulpen",
      "dig +short",
      "ip route"
    ],
    "answer": 1,
    "explain": "ss -tulpen 同时显示 TCP/UDP、监听状态、进程和用户；ip route 只看路由。"
  },
  {
    "id": "z146-terminal-linux-172",
    "platform": "linux",
    "group": "开发与版本控制",
    "groupId": "dev",
    "prompt": "想反汇编一个可执行文件，查看机器码对应的汇编指令，用哪条？（变式 7）",
    "options": [
      "ldd app",
      "nm app",
      "strace app",
      "objdump -d app"
    ],
    "answer": 3,
    "explain": "objdump -d 做反汇编；nm 看符号表，ldd 看动态库依赖，strace 跟踪系统调用。"
  },
  {
    "id": "z146-terminal-linux-173",
    "platform": "linux",
    "group": "包管理与运行时",
    "groupId": "pkg",
    "prompt": "在 Debian/Ubuntu 上列出已经安装的 apt 软件包，用哪条？（变式 7）",
    "options": [
      "apt list --installed",
      "apt update",
      "snap list",
      "dpkg -L"
    ],
    "answer": 0,
    "explain": "apt list --installed 列出已安装包；apt update 只刷新索引，dpkg -L 需要指定包名。"
  },
  {
    "id": "z146-terminal-linux-174",
    "platform": "linux",
    "group": "磁盘与归档",
    "groupId": "disk",
    "prompt": "以树状结构列出所有挂载点、设备和文件系统类型，用哪条？（变式 7）",
    "options": [
      "lsblk",
      "df -h",
      "mount -a",
      "findmnt"
    ],
    "answer": 3,
    "explain": "findmnt 默认以树状显示挂载关系、设备和类型；df 侧重空间，lsblk 侧重块设备。"
  },
  {
    "id": "z146-terminal-linux-175",
    "platform": "linux",
    "group": "安全与加密",
    "groupId": "sec",
    "prompt": "生成一对 Ed25519 SSH 密钥，用哪条？（变式 7）",
    "options": [
      "ssh-keygen -t ed25519",
      "ssh-keygen -t rsa",
      "gpg --full-generate-key",
      "openssl genrsa 4096"
    ],
    "answer": 0,
    "explain": "ssh-keygen -t ed25519 直接生成 Ed25519 密钥；rsa 是另一种算法，openssl 生成的是通用 RSA 密钥。"
  },
  {
    "id": "z146-terminal-linux-176",
    "platform": "linux",
    "group": "基础与导航",
    "groupId": "nav",
    "prompt": "刚换了 python3 的安装路径，想让 bash 立即重新查找命令，用哪条？（变式 8）",
    "options": [
      "hash -r",
      "clear",
      "unset PATH",
      "rehash"
    ],
    "answer": 0,
    "explain": "hash -r 清空 bash 的命令路径缓存；rehash 是 zsh/fish 的写法，clear 只清屏，unset PATH 会破坏当前会话。"
  },
  {
    "id": "z146-terminal-linux-177",
    "platform": "linux",
    "group": "文件与目录",
    "groupId": "file",
    "prompt": "需要让两个脚本通过命名管道传递数据，先创建 FIFO，用哪条？（变式 8）",
    "options": [
      "mktemp /tmp/myfifo",
      "mkfifo /tmp/myfifo",
      "ln -s /tmp/myfifo /tmp/fifo",
      "touch /tmp/myfifo"
    ],
    "answer": 1,
    "explain": "mkfifo 创建 FIFO；touch 创建普通文件，mktemp 生成临时普通文件，ln -s 创建符号链接。"
  },
  {
    "id": "z146-terminal-linux-178",
    "platform": "linux",
    "group": "查看与文本",
    "groupId": "view",
    "prompt": "想把 journalctl 的输出同时显示在终端并保存到 /tmp/nginx.log，用哪条？（变式 8）",
    "options": [
      "journalctl -u nginx | grep /tmp/nginx.log",
      "journalctl -u nginx | tee /tmp/nginx.log",
      "journalctl -u nginx | cat /tmp/nginx.log",
      "journalctl -u nginx > /tmp/nginx.log"
    ],
    "answer": 1,
    "explain": "tee 把标准输入复制到终端和文件；> 只写文件，cat 和 grep 不会把输出保存下来。"
  },
  {
    "id": "z146-terminal-linux-179",
    "platform": "linux",
    "group": "权限与账号",
    "groupId": "perm",
    "prompt": "只给 alice 对 /srv/report.txt 的读写权限，且不改动其他用户，用哪条？（变式 8）",
    "options": [
      "setfacl -m u:alice:rw /srv/report.txt",
      "chown alice /srv/report.txt",
      "usermod -aG alice /srv/report.txt",
      "chmod 777 /srv/report.txt"
    ],
    "answer": 0,
    "explain": "setfacl 追加一条用户 ACL；chmod 777 会放开所有人，chown 改所有者，usermod 不接受文件路径。"
  },
  {
    "id": "z146-terminal-linux-180",
    "platform": "linux",
    "group": "进程与系统",
    "groupId": "proc",
    "prompt": "把 PID 1234 的调度优先级调低 5，用哪条？（变式 8）",
    "options": [
      "chrt -p 5 1234",
      "nice -n 5 1234",
      "renice +5 -p 1234",
      "kill -5 1234"
    ],
    "answer": 2,
    "explain": "renice 修改已运行进程的 nice 值；nice 是启动新命令时设置，kill -5 发送信号，chrt 改实时调度策略。"
  },
  {
    "id": "z146-terminal-linux-181",
    "platform": "linux",
    "group": "网络与远程",
    "groupId": "net",
    "prompt": "查看 eth0 的协商速率、双工和链路状态，用哪条？（变式 8）",
    "options": [
      "ss -lntp",
      "ip addr show eth0",
      "nmap -p 22 localhost",
      "ethtool eth0"
    ],
    "answer": 3,
    "explain": "ethtool 读取网卡链路协商信息；ip addr 看 IP 和 MAC，ss 看套接字，nmap 扫描端口。"
  },
  {
    "id": "z146-terminal-linux-182",
    "platform": "linux",
    "group": "开发与版本控制",
    "groupId": "dev",
    "prompt": "用 GDB 调试带 -g 编译的 ./a.out，启动命令是哪条？（变式 8）",
    "options": [
      "valgrind ./a.out",
      "lldb ./a.out",
      "gdb ./a.out",
      "strace ./a.out"
    ],
    "answer": 2,
    "explain": "gdb ./a.out 进入 GNU 调试器；lldb 是另一套调试器，strace 跟踪系统调用，valgrind 主要查内存错误。"
  },
  {
    "id": "z146-terminal-linux-183",
    "platform": "linux",
    "group": "包管理与运行时",
    "groupId": "pkg",
    "prompt": "列出当前系统已安装的 Snap 包，用哪条？（变式 8）",
    "options": [
      "flatpak list",
      "apt list --installed",
      "snap list",
      "snap find postgresql"
    ],
    "answer": 2,
    "explain": "snap list 列出已安装 Snap；snap find 搜索商店，apt 和 flatpak 是其他包体系。"
  },
  {
    "id": "z146-terminal-linux-184",
    "platform": "linux",
    "group": "磁盘与归档",
    "groupId": "disk",
    "prompt": "想精确反查 /home 来自哪块设备、哪个挂载点，用哪条？（变式 8）",
    "options": [
      "mount | grep home",
      "lsblk /home",
      "findmnt -T /home",
      "df -h /home"
    ],
    "answer": 2,
    "explain": "findmnt -T 按目标路径反查挂载来源；df 只看容量，lsblk 面向块设备，mount 输出需要再筛选。"
  },
  {
    "id": "z146-terminal-linux-185",
    "platform": "linux",
    "group": "安全与加密",
    "groupId": "sec",
    "prompt": "生成一对 Ed25519 SSH 密钥，并用邮箱做注释，用哪条？（变式 8）",
    "options": [
      "ssh-keygen -t ed25519 -C 'me@example.com'",
      "openssl genrsa -out id_ed25519",
      "gpg --full-generate-key",
      "ssh-keygen -t rsa -b 4096"
    ],
    "answer": 0,
    "explain": "ssh-keygen -t ed25519 生成 Ed25519 密钥，-C 添加注释；RSA 不是 Ed25519，openssl 和 gpg 生成的是其他密钥体系。"
  },
  {
    "id": "z146-terminal-linux-186",
    "platform": "linux",
    "group": "容器与云",
    "groupId": "container",
    "prompt": "列出 Podman 中包括已停止在内的所有容器，用哪条？（变式 8）",
    "options": [
      "podman inspect",
      "podman ps -a",
      "podman images",
      "docker ps -a"
    ],
    "answer": 1,
    "explain": "podman ps -a 列出所有容器；docker ps 是另一个引擎，images 看镜像，inspect 查看单个对象详情。"
  },
  {
    "id": "z146-terminal-linux-187",
    "platform": "linux",
    "group": "多媒体与文档",
    "groupId": "media",
    "prompt": "用 SoX 把 input.wav 转成 output.mp3，用哪条？（变式 8）",
    "options": [
      "ffmpeg -i input.wav output.mp3",
      "lame input.wav output.mp3",
      "sox input.wav output.mp3",
      "soxi input.wav output.mp3"
    ],
    "answer": 2,
    "explain": "sox 是 SoX 的主命令；ffmpeg 和 lame 也能转码，但题目指定用 SoX，soxi 只查看音频信息。"
  },
  {
    "id": "z146-terminal-linux-188",
    "platform": "linux",
    "group": "平台专属",
    "groupId": "os",
    "prompt": "查看 systemd-resolved 为每个网络接口配置的 DNS 服务器，用哪条？（变式 8）",
    "options": [
      "dig example.com",
      "cat /etc/resolv.conf",
      "resolvectl status",
      "ip route"
    ],
    "answer": 2,
    "explain": "resolvectl status 展示按接口的 DNS、搜索域和解析状态；resolv.conf 可能只是兼容存根，dig 只查单次解析。"
  },
  {
    "id": "z146-terminal-linux-189",
    "platform": "linux",
    "group": "别名与符号",
    "groupId": "alias",
    "prompt": "在 bash 中确认 python3 是内建、别名还是 PATH 中的外部程序，用哪条？（变式 8）",
    "options": [
      "whereis python3",
      "type -a python3",
      "which python3",
      "command -v python3"
    ],
    "answer": 1,
    "explain": "type -a 按 bash 的解析顺序列出所有来源，包含别名、函数和内建；which 只看 PATH 中的可执行文件。"
  },
  {
    "id": "z146-terminal-linux-190",
    "platform": "linux",
    "group": "其他工具",
    "groupId": "other",
    "prompt": "想全屏浏览 /var/log 下各目录占用并按大小排序，用哪条？（变式 8）",
    "options": [
      "tree /var/log",
      "du -sh /var/log",
      "ncdu /var/log",
      "find /var/log -type f"
    ],
    "answer": 2,
    "explain": "ncdu 提供可交互的目录占用浏览和排序；du -sh 只给总量，tree 看结构，find 只列文件。"
  },
  {
    "id": "z146-terminal-linux-191",
    "platform": "linux",
    "group": "基础与导航",
    "groupId": "nav",
    "prompt": "在 Linux shell 中想回到上一次所在的目录，用哪条？（变式 8）",
    "options": [
      "pushd /tmp",
      "cd ..",
      "cd ~",
      "cd -"
    ],
    "answer": 3,
    "explain": "cd - 回到 OLDPWD，也就是上一次的工作目录；cd .. 只是上一级目录。"
  },
  {
    "id": "z146-terminal-linux-192",
    "platform": "linux",
    "group": "文件与目录",
    "groupId": "file",
    "prompt": "复制目录时想保留权限、时间戳和符号链接，用哪条？（变式 8）",
    "options": [
      "tar -cf dst src",
      "cp -a src dst",
      "cp -r src dst",
      "mv src dst"
    ],
    "answer": 1,
    "explain": "cp -a 等价于归档模式，会保留权限、时间戳和链接；cp -r 只递归复制。"
  },
  {
    "id": "z146-terminal-linux-193",
    "platform": "linux",
    "group": "查看与文本",
    "groupId": "view",
    "prompt": "想实时追踪 app.log 新追加的日志，用哪条？（变式 8）",
    "options": [
      "tail -f app.log",
      "cat app.log",
      "head -n 20 app.log",
      "less app.log"
    ],
    "answer": 0,
    "explain": "tail -f 会持续输出新追加的行；less 是分页查看，不会自动跟踪。"
  },
  {
    "id": "z146-terminal-linux-194",
    "platform": "linux",
    "group": "权限与账号",
    "groupId": "perm",
    "prompt": "想给用户 alice 单独添加 file 的读写 ACL，而不改动文件所有者，用哪条？（变式 8）",
    "options": [
      "usermod -aG alice file",
      "setfacl -m u:alice:rw file",
      "chmod u+rw file",
      "chown alice file"
    ],
    "answer": 1,
    "explain": "setfacl -m 给指定用户添加 ACL；chmod u+rw 改的是所有者权限，chown 改所有者。"
  },
  {
    "id": "z146-terminal-linux-195",
    "platform": "linux",
    "group": "进程与系统",
    "groupId": "proc",
    "prompt": "想按完整命令行匹配并向 python3 进程发送 TERM 信号，用哪条？（变式 8）",
    "options": [
      "nice -n 10 python3",
      "pkill -f python3",
      "kill -9 1",
      "ps aux"
    ],
    "answer": 1,
    "explain": "pkill -f 按完整命令行匹配并默认发送 TERM；kill -9 1 会攻击 init，ps 只查看。"
  },
  {
    "id": "z146-terminal-linux-196",
    "platform": "linux",
    "group": "网络与远程",
    "groupId": "net",
    "prompt": "查看所有 TCP/UDP 监听端口及对应进程，Linux 上常用哪条？（变式 8）",
    "options": [
      "dig +short",
      "ifconfig",
      "ss -tulpen",
      "ip route"
    ],
    "answer": 2,
    "explain": "ss -tulpen 同时显示 TCP/UDP、监听状态、进程和用户；ip route 只看路由。"
  },
  {
    "id": "z146-terminal-linux-197",
    "platform": "linux",
    "group": "开发与版本控制",
    "groupId": "dev",
    "prompt": "想反汇编一个可执行文件，查看机器码对应的汇编指令，用哪条？（变式 8）",
    "options": [
      "strace app",
      "ldd app",
      "nm app",
      "objdump -d app"
    ],
    "answer": 3,
    "explain": "objdump -d 做反汇编；nm 看符号表，ldd 看动态库依赖，strace 跟踪系统调用。"
  },
  {
    "id": "z146-terminal-linux-198",
    "platform": "linux",
    "group": "包管理与运行时",
    "groupId": "pkg",
    "prompt": "在 Debian/Ubuntu 上列出已经安装的 apt 软件包，用哪条？（变式 8）",
    "options": [
      "snap list",
      "apt list --installed",
      "apt update",
      "dpkg -L"
    ],
    "answer": 1,
    "explain": "apt list --installed 列出已安装包；apt update 只刷新索引，dpkg -L 需要指定包名。"
  },
  {
    "id": "z146-terminal-linux-199",
    "platform": "linux",
    "group": "磁盘与归档",
    "groupId": "disk",
    "prompt": "以树状结构列出所有挂载点、设备和文件系统类型，用哪条？（变式 8）",
    "options": [
      "mount -a",
      "lsblk",
      "df -h",
      "findmnt"
    ],
    "answer": 3,
    "explain": "findmnt 默认以树状显示挂载关系、设备和类型；df 侧重空间，lsblk 侧重块设备。"
  },
  {
    "id": "z146-terminal-linux-200",
    "platform": "linux",
    "group": "安全与加密",
    "groupId": "sec",
    "prompt": "生成一对 Ed25519 SSH 密钥，用哪条？（变式 8）",
    "options": [
      "gpg --full-generate-key",
      "ssh-keygen -t ed25519",
      "ssh-keygen -t rsa",
      "openssl genrsa 4096"
    ],
    "answer": 1,
    "explain": "ssh-keygen -t ed25519 直接生成 Ed25519 密钥；rsa 是另一种算法，openssl 生成的是通用 RSA 密钥。"
  },
  {
    "id": "z146-terminal-linux-201",
    "platform": "linux",
    "group": "基础与导航",
    "groupId": "nav",
    "prompt": "刚换了 python3 的安装路径，想让 bash 立即重新查找命令，用哪条？（变式 9）",
    "options": [
      "rehash",
      "hash -r",
      "clear",
      "unset PATH"
    ],
    "answer": 1,
    "explain": "hash -r 清空 bash 的命令路径缓存；rehash 是 zsh/fish 的写法，clear 只清屏，unset PATH 会破坏当前会话。"
  },
  {
    "id": "z146-terminal-linux-202",
    "platform": "linux",
    "group": "文件与目录",
    "groupId": "file",
    "prompt": "需要让两个脚本通过命名管道传递数据，先创建 FIFO，用哪条？（变式 9）",
    "options": [
      "touch /tmp/myfifo",
      "mkfifo /tmp/myfifo",
      "ln -s /tmp/myfifo /tmp/fifo",
      "mktemp /tmp/myfifo"
    ],
    "answer": 1,
    "explain": "mkfifo 创建 FIFO；touch 创建普通文件，mktemp 生成临时普通文件，ln -s 创建符号链接。"
  },
  {
    "id": "z146-terminal-linux-203",
    "platform": "linux",
    "group": "查看与文本",
    "groupId": "view",
    "prompt": "想把 journalctl 的输出同时显示在终端并保存到 /tmp/nginx.log，用哪条？（变式 9）",
    "options": [
      "journalctl -u nginx > /tmp/nginx.log",
      "journalctl -u nginx | grep /tmp/nginx.log",
      "journalctl -u nginx | tee /tmp/nginx.log",
      "journalctl -u nginx | cat /tmp/nginx.log"
    ],
    "answer": 2,
    "explain": "tee 把标准输入复制到终端和文件；> 只写文件，cat 和 grep 不会把输出保存下来。"
  },
  {
    "id": "z146-terminal-linux-204",
    "platform": "linux",
    "group": "权限与账号",
    "groupId": "perm",
    "prompt": "只给 alice 对 /srv/report.txt 的读写权限，且不改动其他用户，用哪条？（变式 9）",
    "options": [
      "setfacl -m u:alice:rw /srv/report.txt",
      "chmod 777 /srv/report.txt",
      "usermod -aG alice /srv/report.txt",
      "chown alice /srv/report.txt"
    ],
    "answer": 0,
    "explain": "setfacl 追加一条用户 ACL；chmod 777 会放开所有人，chown 改所有者，usermod 不接受文件路径。"
  },
  {
    "id": "z146-terminal-linux-205",
    "platform": "linux",
    "group": "进程与系统",
    "groupId": "proc",
    "prompt": "把 PID 1234 的调度优先级调低 5，用哪条？（变式 9）",
    "options": [
      "kill -5 1234",
      "nice -n 5 1234",
      "renice +5 -p 1234",
      "chrt -p 5 1234"
    ],
    "answer": 2,
    "explain": "renice 修改已运行进程的 nice 值；nice 是启动新命令时设置，kill -5 发送信号，chrt 改实时调度策略。"
  },
  {
    "id": "z146-terminal-linux-206",
    "platform": "linux",
    "group": "网络与远程",
    "groupId": "net",
    "prompt": "查看 eth0 的协商速率、双工和链路状态，用哪条？（变式 9）",
    "options": [
      "ethtool eth0",
      "ip addr show eth0",
      "nmap -p 22 localhost",
      "ss -lntp"
    ],
    "answer": 0,
    "explain": "ethtool 读取网卡链路协商信息；ip addr 看 IP 和 MAC，ss 看套接字，nmap 扫描端口。"
  },
  {
    "id": "z146-terminal-linux-207",
    "platform": "linux",
    "group": "开发与版本控制",
    "groupId": "dev",
    "prompt": "用 GDB 调试带 -g 编译的 ./a.out，启动命令是哪条？（变式 9）",
    "options": [
      "valgrind ./a.out",
      "lldb ./a.out",
      "strace ./a.out",
      "gdb ./a.out"
    ],
    "answer": 3,
    "explain": "gdb ./a.out 进入 GNU 调试器；lldb 是另一套调试器，strace 跟踪系统调用，valgrind 主要查内存错误。"
  },
  {
    "id": "z146-terminal-linux-208",
    "platform": "linux",
    "group": "包管理与运行时",
    "groupId": "pkg",
    "prompt": "列出当前系统已安装的 Snap 包，用哪条？（变式 9）",
    "options": [
      "snap find postgresql",
      "flatpak list",
      "apt list --installed",
      "snap list"
    ],
    "answer": 3,
    "explain": "snap list 列出已安装 Snap；snap find 搜索商店，apt 和 flatpak 是其他包体系。"
  },
  {
    "id": "z146-terminal-linux-209",
    "platform": "linux",
    "group": "磁盘与归档",
    "groupId": "disk",
    "prompt": "想精确反查 /home 来自哪块设备、哪个挂载点，用哪条？（变式 9）",
    "options": [
      "mount | grep home",
      "df -h /home",
      "findmnt -T /home",
      "lsblk /home"
    ],
    "answer": 2,
    "explain": "findmnt -T 按目标路径反查挂载来源；df 只看容量，lsblk 面向块设备，mount 输出需要再筛选。"
  },
  {
    "id": "z146-terminal-linux-210",
    "platform": "linux",
    "group": "安全与加密",
    "groupId": "sec",
    "prompt": "生成一对 Ed25519 SSH 密钥，并用邮箱做注释，用哪条？（变式 9）",
    "options": [
      "ssh-keygen -t ed25519 -C 'me@example.com'",
      "openssl genrsa -out id_ed25519",
      "gpg --full-generate-key",
      "ssh-keygen -t rsa -b 4096"
    ],
    "answer": 0,
    "explain": "ssh-keygen -t ed25519 生成 Ed25519 密钥，-C 添加注释；RSA 不是 Ed25519，openssl 和 gpg 生成的是其他密钥体系。"
  },
  {
    "id": "z146-terminal-linux-211",
    "platform": "linux",
    "group": "容器与云",
    "groupId": "container",
    "prompt": "列出 Podman 中包括已停止在内的所有容器，用哪条？（变式 9）",
    "options": [
      "docker ps -a",
      "podman inspect",
      "podman ps -a",
      "podman images"
    ],
    "answer": 2,
    "explain": "podman ps -a 列出所有容器；docker ps 是另一个引擎，images 看镜像，inspect 查看单个对象详情。"
  },
  {
    "id": "z146-terminal-linux-212",
    "platform": "linux",
    "group": "多媒体与文档",
    "groupId": "media",
    "prompt": "用 SoX 把 input.wav 转成 output.mp3，用哪条？（变式 9）",
    "options": [
      "soxi input.wav output.mp3",
      "ffmpeg -i input.wav output.mp3",
      "lame input.wav output.mp3",
      "sox input.wav output.mp3"
    ],
    "answer": 3,
    "explain": "sox 是 SoX 的主命令；ffmpeg 和 lame 也能转码，但题目指定用 SoX，soxi 只查看音频信息。"
  },
  {
    "id": "z146-terminal-linux-213",
    "platform": "linux",
    "group": "平台专属",
    "groupId": "os",
    "prompt": "查看 systemd-resolved 为每个网络接口配置的 DNS 服务器，用哪条？（变式 9）",
    "options": [
      "ip route",
      "resolvectl status",
      "cat /etc/resolv.conf",
      "dig example.com"
    ],
    "answer": 1,
    "explain": "resolvectl status 展示按接口的 DNS、搜索域和解析状态；resolv.conf 可能只是兼容存根，dig 只查单次解析。"
  },
  {
    "id": "z146-terminal-linux-214",
    "platform": "linux",
    "group": "别名与符号",
    "groupId": "alias",
    "prompt": "在 bash 中确认 python3 是内建、别名还是 PATH 中的外部程序，用哪条？（变式 9）",
    "options": [
      "type -a python3",
      "which python3",
      "command -v python3",
      "whereis python3"
    ],
    "answer": 0,
    "explain": "type -a 按 bash 的解析顺序列出所有来源，包含别名、函数和内建；which 只看 PATH 中的可执行文件。"
  },
  {
    "id": "z146-terminal-linux-215",
    "platform": "linux",
    "group": "其他工具",
    "groupId": "other",
    "prompt": "想全屏浏览 /var/log 下各目录占用并按大小排序，用哪条？（变式 9）",
    "options": [
      "du -sh /var/log",
      "ncdu /var/log",
      "find /var/log -type f",
      "tree /var/log"
    ],
    "answer": 1,
    "explain": "ncdu 提供可交互的目录占用浏览和排序；du -sh 只给总量，tree 看结构，find 只列文件。"
  },
  {
    "id": "z146-terminal-linux-216",
    "platform": "linux",
    "group": "基础与导航",
    "groupId": "nav",
    "prompt": "在 Linux shell 中想回到上一次所在的目录，用哪条？（变式 9）",
    "options": [
      "pushd /tmp",
      "cd ..",
      "cd -",
      "cd ~"
    ],
    "answer": 2,
    "explain": "cd - 回到 OLDPWD，也就是上一次的工作目录；cd .. 只是上一级目录。"
  },
  {
    "id": "z146-terminal-linux-217",
    "platform": "linux",
    "group": "文件与目录",
    "groupId": "file",
    "prompt": "复制目录时想保留权限、时间戳和符号链接，用哪条？（变式 9）",
    "options": [
      "tar -cf dst src",
      "cp -a src dst",
      "mv src dst",
      "cp -r src dst"
    ],
    "answer": 1,
    "explain": "cp -a 等价于归档模式，会保留权限、时间戳和链接；cp -r 只递归复制。"
  },
  {
    "id": "z146-terminal-linux-218",
    "platform": "linux",
    "group": "查看与文本",
    "groupId": "view",
    "prompt": "想实时追踪 app.log 新追加的日志，用哪条？（变式 9）",
    "options": [
      "tail -f app.log",
      "cat app.log",
      "less app.log",
      "head -n 20 app.log"
    ],
    "answer": 0,
    "explain": "tail -f 会持续输出新追加的行；less 是分页查看，不会自动跟踪。"
  },
  {
    "id": "z146-terminal-linux-219",
    "platform": "linux",
    "group": "权限与账号",
    "groupId": "perm",
    "prompt": "想给用户 alice 单独添加 file 的读写 ACL，而不改动文件所有者，用哪条？（变式 9）",
    "options": [
      "usermod -aG alice file",
      "setfacl -m u:alice:rw file",
      "chown alice file",
      "chmod u+rw file"
    ],
    "answer": 1,
    "explain": "setfacl -m 给指定用户添加 ACL；chmod u+rw 改的是所有者权限，chown 改所有者。"
  },
  {
    "id": "z146-terminal-linux-220",
    "platform": "linux",
    "group": "进程与系统",
    "groupId": "proc",
    "prompt": "想按完整命令行匹配并向 python3 进程发送 TERM 信号，用哪条？（变式 9）",
    "options": [
      "nice -n 10 python3",
      "pkill -f python3",
      "ps aux",
      "kill -9 1"
    ],
    "answer": 1,
    "explain": "pkill -f 按完整命令行匹配并默认发送 TERM；kill -9 1 会攻击 init，ps 只查看。"
  },
  {
    "id": "z146-terminal-linux-221",
    "platform": "linux",
    "group": "网络与远程",
    "groupId": "net",
    "prompt": "查看所有 TCP/UDP 监听端口及对应进程，Linux 上常用哪条？（变式 9）",
    "options": [
      "dig +short",
      "ifconfig",
      "ip route",
      "ss -tulpen"
    ],
    "answer": 3,
    "explain": "ss -tulpen 同时显示 TCP/UDP、监听状态、进程和用户；ip route 只看路由。"
  },
  {
    "id": "z146-terminal-linux-222",
    "platform": "linux",
    "group": "开发与版本控制",
    "groupId": "dev",
    "prompt": "想反汇编一个可执行文件，查看机器码对应的汇编指令，用哪条？（变式 9）",
    "options": [
      "strace app",
      "ldd app",
      "objdump -d app",
      "nm app"
    ],
    "answer": 2,
    "explain": "objdump -d 做反汇编；nm 看符号表，ldd 看动态库依赖，strace 跟踪系统调用。"
  },
  {
    "id": "z146-terminal-linux-223",
    "platform": "linux",
    "group": "包管理与运行时",
    "groupId": "pkg",
    "prompt": "在 Debian/Ubuntu 上列出已经安装的 apt 软件包，用哪条？（变式 9）",
    "options": [
      "snap list",
      "apt list --installed",
      "dpkg -L",
      "apt update"
    ],
    "answer": 1,
    "explain": "apt list --installed 列出已安装包；apt update 只刷新索引，dpkg -L 需要指定包名。"
  },
  {
    "id": "z146-terminal-linux-224",
    "platform": "linux",
    "group": "磁盘与归档",
    "groupId": "disk",
    "prompt": "以树状结构列出所有挂载点、设备和文件系统类型，用哪条？（变式 9）",
    "options": [
      "mount -a",
      "lsblk",
      "findmnt",
      "df -h"
    ],
    "answer": 2,
    "explain": "findmnt 默认以树状显示挂载关系、设备和类型；df 侧重空间，lsblk 侧重块设备。"
  },
  {
    "id": "z146-terminal-linux-225",
    "platform": "linux",
    "group": "安全与加密",
    "groupId": "sec",
    "prompt": "生成一对 Ed25519 SSH 密钥，用哪条？（变式 9）",
    "options": [
      "gpg --full-generate-key",
      "ssh-keygen -t ed25519",
      "openssl genrsa 4096",
      "ssh-keygen -t rsa"
    ],
    "answer": 1,
    "explain": "ssh-keygen -t ed25519 直接生成 Ed25519 密钥；rsa 是另一种算法，openssl 生成的是通用 RSA 密钥。"
  },
  {
    "id": "z146-terminal-linux-226",
    "platform": "linux",
    "group": "基础与导航",
    "groupId": "nav",
    "prompt": "刚换了 python3 的安装路径，想让 bash 立即重新查找命令，用哪条？（变式 10）",
    "options": [
      "hash -r",
      "clear",
      "rehash",
      "unset PATH"
    ],
    "answer": 0,
    "explain": "hash -r 清空 bash 的命令路径缓存；rehash 是 zsh/fish 的写法，clear 只清屏，unset PATH 会破坏当前会话。"
  },
  {
    "id": "z146-terminal-linux-227",
    "platform": "linux",
    "group": "文件与目录",
    "groupId": "file",
    "prompt": "需要让两个脚本通过命名管道传递数据，先创建 FIFO，用哪条？（变式 10）",
    "options": [
      "touch /tmp/myfifo",
      "mkfifo /tmp/myfifo",
      "ln -s /tmp/myfifo /tmp/fifo",
      "mktemp /tmp/myfifo"
    ],
    "answer": 1,
    "explain": "mkfifo 创建 FIFO；touch 创建普通文件，mktemp 生成临时普通文件，ln -s 创建符号链接。"
  },
  {
    "id": "z146-terminal-linux-228",
    "platform": "linux",
    "group": "查看与文本",
    "groupId": "view",
    "prompt": "想把 journalctl 的输出同时显示在终端并保存到 /tmp/nginx.log，用哪条？（变式 10）",
    "options": [
      "journalctl -u nginx | grep /tmp/nginx.log",
      "journalctl -u nginx | tee /tmp/nginx.log",
      "journalctl -u nginx > /tmp/nginx.log",
      "journalctl -u nginx | cat /tmp/nginx.log"
    ],
    "answer": 1,
    "explain": "tee 把标准输入复制到终端和文件；> 只写文件，cat 和 grep 不会把输出保存下来。"
  },
  {
    "id": "z146-terminal-linux-229",
    "platform": "linux",
    "group": "权限与账号",
    "groupId": "perm",
    "prompt": "只给 alice 对 /srv/report.txt 的读写权限，且不改动其他用户，用哪条？（变式 10）",
    "options": [
      "usermod -aG alice /srv/report.txt",
      "setfacl -m u:alice:rw /srv/report.txt",
      "chown alice /srv/report.txt",
      "chmod 777 /srv/report.txt"
    ],
    "answer": 1,
    "explain": "setfacl 追加一条用户 ACL；chmod 777 会放开所有人，chown 改所有者，usermod 不接受文件路径。"
  },
  {
    "id": "z146-terminal-linux-230",
    "platform": "linux",
    "group": "进程与系统",
    "groupId": "proc",
    "prompt": "把 PID 1234 的调度优先级调低 5，用哪条？（变式 10）",
    "options": [
      "kill -5 1234",
      "nice -n 5 1234",
      "renice +5 -p 1234",
      "chrt -p 5 1234"
    ],
    "answer": 2,
    "explain": "renice 修改已运行进程的 nice 值；nice 是启动新命令时设置，kill -5 发送信号，chrt 改实时调度策略。"
  },
  {
    "id": "z146-terminal-linux-231",
    "platform": "linux",
    "group": "网络与远程",
    "groupId": "net",
    "prompt": "查看 eth0 的协商速率、双工和链路状态，用哪条？（变式 10）",
    "options": [
      "ethtool eth0",
      "ip addr show eth0",
      "nmap -p 22 localhost",
      "ss -lntp"
    ],
    "answer": 0,
    "explain": "ethtool 读取网卡链路协商信息；ip addr 看 IP 和 MAC，ss 看套接字，nmap 扫描端口。"
  },
  {
    "id": "z146-terminal-linux-232",
    "platform": "linux",
    "group": "开发与版本控制",
    "groupId": "dev",
    "prompt": "用 GDB 调试带 -g 编译的 ./a.out，启动命令是哪条？（变式 10）",
    "options": [
      "strace ./a.out",
      "valgrind ./a.out",
      "gdb ./a.out",
      "lldb ./a.out"
    ],
    "answer": 2,
    "explain": "gdb ./a.out 进入 GNU 调试器；lldb 是另一套调试器，strace 跟踪系统调用，valgrind 主要查内存错误。"
  },
  {
    "id": "z146-terminal-linux-233",
    "platform": "linux",
    "group": "包管理与运行时",
    "groupId": "pkg",
    "prompt": "列出当前系统已安装的 Snap 包，用哪条？（变式 10）",
    "options": [
      "flatpak list",
      "apt list --installed",
      "snap find postgresql",
      "snap list"
    ],
    "answer": 3,
    "explain": "snap list 列出已安装 Snap；snap find 搜索商店，apt 和 flatpak 是其他包体系。"
  },
  {
    "id": "z146-terminal-linux-234",
    "platform": "linux",
    "group": "磁盘与归档",
    "groupId": "disk",
    "prompt": "想精确反查 /home 来自哪块设备、哪个挂载点，用哪条？（变式 10）",
    "options": [
      "findmnt -T /home",
      "mount | grep home",
      "lsblk /home",
      "df -h /home"
    ],
    "answer": 0,
    "explain": "findmnt -T 按目标路径反查挂载来源；df 只看容量，lsblk 面向块设备，mount 输出需要再筛选。"
  },
  {
    "id": "z146-terminal-linux-235",
    "platform": "linux",
    "group": "安全与加密",
    "groupId": "sec",
    "prompt": "生成一对 Ed25519 SSH 密钥，并用邮箱做注释，用哪条？（变式 10）",
    "options": [
      "ssh-keygen -t ed25519 -C 'me@example.com'",
      "gpg --full-generate-key",
      "openssl genrsa -out id_ed25519",
      "ssh-keygen -t rsa -b 4096"
    ],
    "answer": 0,
    "explain": "ssh-keygen -t ed25519 生成 Ed25519 密钥，-C 添加注释；RSA 不是 Ed25519，openssl 和 gpg 生成的是其他密钥体系。"
  },
  {
    "id": "z146-terminal-linux-236",
    "platform": "linux",
    "group": "容器与云",
    "groupId": "container",
    "prompt": "列出 Podman 中包括已停止在内的所有容器，用哪条？（变式 10）",
    "options": [
      "podman ps -a",
      "podman inspect",
      "docker ps -a",
      "podman images"
    ],
    "answer": 0,
    "explain": "podman ps -a 列出所有容器；docker ps 是另一个引擎，images 看镜像，inspect 查看单个对象详情。"
  },
  {
    "id": "z146-terminal-linux-237",
    "platform": "linux",
    "group": "多媒体与文档",
    "groupId": "media",
    "prompt": "用 SoX 把 input.wav 转成 output.mp3，用哪条？（变式 10）",
    "options": [
      "ffmpeg -i input.wav output.mp3",
      "lame input.wav output.mp3",
      "sox input.wav output.mp3",
      "soxi input.wav output.mp3"
    ],
    "answer": 2,
    "explain": "sox 是 SoX 的主命令；ffmpeg 和 lame 也能转码，但题目指定用 SoX，soxi 只查看音频信息。"
  },
  {
    "id": "z146-terminal-linux-238",
    "platform": "linux",
    "group": "平台专属",
    "groupId": "os",
    "prompt": "查看 systemd-resolved 为每个网络接口配置的 DNS 服务器，用哪条？（变式 10）",
    "options": [
      "dig example.com",
      "ip route",
      "resolvectl status",
      "cat /etc/resolv.conf"
    ],
    "answer": 2,
    "explain": "resolvectl status 展示按接口的 DNS、搜索域和解析状态；resolv.conf 可能只是兼容存根，dig 只查单次解析。"
  },
  {
    "id": "z146-terminal-linux-239",
    "platform": "linux",
    "group": "别名与符号",
    "groupId": "alias",
    "prompt": "在 bash 中确认 python3 是内建、别名还是 PATH 中的外部程序，用哪条？（变式 10）",
    "options": [
      "whereis python3",
      "which python3",
      "command -v python3",
      "type -a python3"
    ],
    "answer": 3,
    "explain": "type -a 按 bash 的解析顺序列出所有来源，包含别名、函数和内建；which 只看 PATH 中的可执行文件。"
  },
  {
    "id": "z146-terminal-linux-240",
    "platform": "linux",
    "group": "其他工具",
    "groupId": "other",
    "prompt": "想全屏浏览 /var/log 下各目录占用并按大小排序，用哪条？（变式 10）",
    "options": [
      "tree /var/log",
      "ncdu /var/log",
      "find /var/log -type f",
      "du -sh /var/log"
    ],
    "answer": 1,
    "explain": "ncdu 提供可交互的目录占用浏览和排序；du -sh 只给总量，tree 看结构，find 只列文件。"
  },
  {
    "id": "z146-terminal-linux-241",
    "platform": "linux",
    "group": "基础与导航",
    "groupId": "nav",
    "prompt": "在 Linux shell 中想回到上一次所在的目录，用哪条？（变式 10）",
    "options": [
      "cd -",
      "pushd /tmp",
      "cd ~",
      "cd .."
    ],
    "answer": 0,
    "explain": "cd - 回到 OLDPWD，也就是上一次的工作目录；cd .. 只是上一级目录。"
  },
  {
    "id": "z146-terminal-linux-242",
    "platform": "linux",
    "group": "文件与目录",
    "groupId": "file",
    "prompt": "复制目录时想保留权限、时间戳和符号链接，用哪条？（变式 10）",
    "options": [
      "mv src dst",
      "tar -cf dst src",
      "cp -r src dst",
      "cp -a src dst"
    ],
    "answer": 3,
    "explain": "cp -a 等价于归档模式，会保留权限、时间戳和链接；cp -r 只递归复制。"
  },
  {
    "id": "z146-terminal-linux-243",
    "platform": "linux",
    "group": "查看与文本",
    "groupId": "view",
    "prompt": "想实时追踪 app.log 新追加的日志，用哪条？（变式 10）",
    "options": [
      "less app.log",
      "tail -f app.log",
      "head -n 20 app.log",
      "cat app.log"
    ],
    "answer": 1,
    "explain": "tail -f 会持续输出新追加的行；less 是分页查看，不会自动跟踪。"
  },
  {
    "id": "z146-terminal-linux-244",
    "platform": "linux",
    "group": "权限与账号",
    "groupId": "perm",
    "prompt": "想给用户 alice 单独添加 file 的读写 ACL，而不改动文件所有者，用哪条？（变式 10）",
    "options": [
      "chown alice file",
      "usermod -aG alice file",
      "chmod u+rw file",
      "setfacl -m u:alice:rw file"
    ],
    "answer": 3,
    "explain": "setfacl -m 给指定用户添加 ACL；chmod u+rw 改的是所有者权限，chown 改所有者。"
  },
  {
    "id": "z146-terminal-linux-245",
    "platform": "linux",
    "group": "进程与系统",
    "groupId": "proc",
    "prompt": "想按完整命令行匹配并向 python3 进程发送 TERM 信号，用哪条？（变式 10）",
    "options": [
      "ps aux",
      "nice -n 10 python3",
      "kill -9 1",
      "pkill -f python3"
    ],
    "answer": 3,
    "explain": "pkill -f 按完整命令行匹配并默认发送 TERM；kill -9 1 会攻击 init，ps 只查看。"
  },
  {
    "id": "z146-terminal-linux-246",
    "platform": "linux",
    "group": "网络与远程",
    "groupId": "net",
    "prompt": "查看所有 TCP/UDP 监听端口及对应进程，Linux 上常用哪条？（变式 10）",
    "options": [
      "ip route",
      "dig +short",
      "ss -tulpen",
      "ifconfig"
    ],
    "answer": 2,
    "explain": "ss -tulpen 同时显示 TCP/UDP、监听状态、进程和用户；ip route 只看路由。"
  },
  {
    "id": "z146-terminal-linux-247",
    "platform": "linux",
    "group": "开发与版本控制",
    "groupId": "dev",
    "prompt": "想反汇编一个可执行文件，查看机器码对应的汇编指令，用哪条？（变式 10）",
    "options": [
      "objdump -d app",
      "strace app",
      "nm app",
      "ldd app"
    ],
    "answer": 0,
    "explain": "objdump -d 做反汇编；nm 看符号表，ldd 看动态库依赖，strace 跟踪系统调用。"
  },
  {
    "id": "z146-terminal-linux-248",
    "platform": "linux",
    "group": "包管理与运行时",
    "groupId": "pkg",
    "prompt": "在 Debian/Ubuntu 上列出已经安装的 apt 软件包，用哪条？（变式 10）",
    "options": [
      "dpkg -L",
      "snap list",
      "apt update",
      "apt list --installed"
    ],
    "answer": 3,
    "explain": "apt list --installed 列出已安装包；apt update 只刷新索引，dpkg -L 需要指定包名。"
  },
  {
    "id": "z146-terminal-linux-249",
    "platform": "linux",
    "group": "磁盘与归档",
    "groupId": "disk",
    "prompt": "以树状结构列出所有挂载点、设备和文件系统类型，用哪条？（变式 10）",
    "options": [
      "findmnt",
      "mount -a",
      "df -h",
      "lsblk"
    ],
    "answer": 0,
    "explain": "findmnt 默认以树状显示挂载关系、设备和类型；df 侧重空间，lsblk 侧重块设备。"
  },
  {
    "id": "z146-terminal-linux-250",
    "platform": "linux",
    "group": "安全与加密",
    "groupId": "sec",
    "prompt": "生成一对 Ed25519 SSH 密钥，用哪条？（变式 10）",
    "options": [
      "openssl genrsa 4096",
      "gpg --full-generate-key",
      "ssh-keygen -t rsa",
      "ssh-keygen -t ed25519"
    ],
    "answer": 3,
    "explain": "ssh-keygen -t ed25519 直接生成 Ed25519 密钥；rsa 是另一种算法，openssl 生成的是通用 RSA 密钥。"
  },
  {
    "id": "z146-terminal-linux-251",
    "platform": "linux",
    "group": "基础与导航",
    "groupId": "nav",
    "prompt": "刚换了 python3 的安装路径，想让 bash 立即重新查找命令，用哪条？（变式 11）",
    "options": [
      "hash -r",
      "clear",
      "unset PATH",
      "rehash"
    ],
    "answer": 0,
    "explain": "hash -r 清空 bash 的命令路径缓存；rehash 是 zsh/fish 的写法，clear 只清屏，unset PATH 会破坏当前会话。"
  },
  {
    "id": "z146-terminal-linux-252",
    "platform": "linux",
    "group": "文件与目录",
    "groupId": "file",
    "prompt": "需要让两个脚本通过命名管道传递数据，先创建 FIFO，用哪条？（变式 11）",
    "options": [
      "ln -s /tmp/myfifo /tmp/fifo",
      "mkfifo /tmp/myfifo",
      "mktemp /tmp/myfifo",
      "touch /tmp/myfifo"
    ],
    "answer": 1,
    "explain": "mkfifo 创建 FIFO；touch 创建普通文件，mktemp 生成临时普通文件，ln -s 创建符号链接。"
  },
  {
    "id": "z146-terminal-linux-253",
    "platform": "linux",
    "group": "查看与文本",
    "groupId": "view",
    "prompt": "想把 journalctl 的输出同时显示在终端并保存到 /tmp/nginx.log，用哪条？（变式 11）",
    "options": [
      "journalctl -u nginx | grep /tmp/nginx.log",
      "journalctl -u nginx | tee /tmp/nginx.log",
      "journalctl -u nginx | cat /tmp/nginx.log",
      "journalctl -u nginx > /tmp/nginx.log"
    ],
    "answer": 1,
    "explain": "tee 把标准输入复制到终端和文件；> 只写文件，cat 和 grep 不会把输出保存下来。"
  },
  {
    "id": "z146-terminal-linux-254",
    "platform": "linux",
    "group": "权限与账号",
    "groupId": "perm",
    "prompt": "只给 alice 对 /srv/report.txt 的读写权限，且不改动其他用户，用哪条？（变式 11）",
    "options": [
      "chown alice /srv/report.txt",
      "usermod -aG alice /srv/report.txt",
      "setfacl -m u:alice:rw /srv/report.txt",
      "chmod 777 /srv/report.txt"
    ],
    "answer": 2,
    "explain": "setfacl 追加一条用户 ACL；chmod 777 会放开所有人，chown 改所有者，usermod 不接受文件路径。"
  },
  {
    "id": "z146-terminal-linux-255",
    "platform": "linux",
    "group": "进程与系统",
    "groupId": "proc",
    "prompt": "把 PID 1234 的调度优先级调低 5，用哪条？（变式 11）",
    "options": [
      "renice +5 -p 1234",
      "nice -n 5 1234",
      "chrt -p 5 1234",
      "kill -5 1234"
    ],
    "answer": 0,
    "explain": "renice 修改已运行进程的 nice 值；nice 是启动新命令时设置，kill -5 发送信号，chrt 改实时调度策略。"
  },
  {
    "id": "z146-terminal-linux-256",
    "platform": "linux",
    "group": "网络与远程",
    "groupId": "net",
    "prompt": "查看 eth0 的协商速率、双工和链路状态，用哪条？（变式 11）",
    "options": [
      "nmap -p 22 localhost",
      "ip addr show eth0",
      "ss -lntp",
      "ethtool eth0"
    ],
    "answer": 3,
    "explain": "ethtool 读取网卡链路协商信息；ip addr 看 IP 和 MAC，ss 看套接字，nmap 扫描端口。"
  },
  {
    "id": "z146-terminal-linux-257",
    "platform": "linux",
    "group": "开发与版本控制",
    "groupId": "dev",
    "prompt": "用 GDB 调试带 -g 编译的 ./a.out，启动命令是哪条？（变式 11）",
    "options": [
      "gdb ./a.out",
      "lldb ./a.out",
      "valgrind ./a.out",
      "strace ./a.out"
    ],
    "answer": 0,
    "explain": "gdb ./a.out 进入 GNU 调试器；lldb 是另一套调试器，strace 跟踪系统调用，valgrind 主要查内存错误。"
  },
  {
    "id": "z146-terminal-linux-258",
    "platform": "linux",
    "group": "包管理与运行时",
    "groupId": "pkg",
    "prompt": "列出当前系统已安装的 Snap 包，用哪条？（变式 11）",
    "options": [
      "flatpak list",
      "apt list --installed",
      "snap list",
      "snap find postgresql"
    ],
    "answer": 2,
    "explain": "snap list 列出已安装 Snap；snap find 搜索商店，apt 和 flatpak 是其他包体系。"
  },
  {
    "id": "z146-terminal-linux-259",
    "platform": "linux",
    "group": "磁盘与归档",
    "groupId": "disk",
    "prompt": "想精确反查 /home 来自哪块设备、哪个挂载点，用哪条？（变式 11）",
    "options": [
      "lsblk /home",
      "findmnt -T /home",
      "mount | grep home",
      "df -h /home"
    ],
    "answer": 1,
    "explain": "findmnt -T 按目标路径反查挂载来源；df 只看容量，lsblk 面向块设备，mount 输出需要再筛选。"
  },
  {
    "id": "z146-terminal-linux-260",
    "platform": "linux",
    "group": "安全与加密",
    "groupId": "sec",
    "prompt": "生成一对 Ed25519 SSH 密钥，并用邮箱做注释，用哪条？（变式 11）",
    "options": [
      "ssh-keygen -t rsa -b 4096",
      "openssl genrsa -out id_ed25519",
      "gpg --full-generate-key",
      "ssh-keygen -t ed25519 -C 'me@example.com'"
    ],
    "answer": 3,
    "explain": "ssh-keygen -t ed25519 生成 Ed25519 密钥，-C 添加注释；RSA 不是 Ed25519，openssl 和 gpg 生成的是其他密钥体系。"
  },
  {
    "id": "z146-terminal-linux-261",
    "platform": "linux",
    "group": "容器与云",
    "groupId": "container",
    "prompt": "列出 Podman 中包括已停止在内的所有容器，用哪条？（变式 11）",
    "options": [
      "podman ps -a",
      "podman images",
      "docker ps -a",
      "podman inspect"
    ],
    "answer": 0,
    "explain": "podman ps -a 列出所有容器；docker ps 是另一个引擎，images 看镜像，inspect 查看单个对象详情。"
  },
  {
    "id": "z146-terminal-linux-262",
    "platform": "linux",
    "group": "多媒体与文档",
    "groupId": "media",
    "prompt": "用 SoX 把 input.wav 转成 output.mp3，用哪条？（变式 11）",
    "options": [
      "soxi input.wav output.mp3",
      "lame input.wav output.mp3",
      "ffmpeg -i input.wav output.mp3",
      "sox input.wav output.mp3"
    ],
    "answer": 3,
    "explain": "sox 是 SoX 的主命令；ffmpeg 和 lame 也能转码，但题目指定用 SoX，soxi 只查看音频信息。"
  },
  {
    "id": "z146-terminal-linux-263",
    "platform": "linux",
    "group": "平台专属",
    "groupId": "os",
    "prompt": "查看 systemd-resolved 为每个网络接口配置的 DNS 服务器，用哪条？（变式 11）",
    "options": [
      "ip route",
      "resolvectl status",
      "cat /etc/resolv.conf",
      "dig example.com"
    ],
    "answer": 1,
    "explain": "resolvectl status 展示按接口的 DNS、搜索域和解析状态；resolv.conf 可能只是兼容存根，dig 只查单次解析。"
  },
  {
    "id": "z146-terminal-linux-264",
    "platform": "linux",
    "group": "别名与符号",
    "groupId": "alias",
    "prompt": "在 bash 中确认 python3 是内建、别名还是 PATH 中的外部程序，用哪条？（变式 11）",
    "options": [
      "which python3",
      "type -a python3",
      "command -v python3",
      "whereis python3"
    ],
    "answer": 1,
    "explain": "type -a 按 bash 的解析顺序列出所有来源，包含别名、函数和内建；which 只看 PATH 中的可执行文件。"
  },
  {
    "id": "z146-terminal-linux-265",
    "platform": "linux",
    "group": "其他工具",
    "groupId": "other",
    "prompt": "想全屏浏览 /var/log 下各目录占用并按大小排序，用哪条？（变式 11）",
    "options": [
      "ncdu /var/log",
      "du -sh /var/log",
      "find /var/log -type f",
      "tree /var/log"
    ],
    "answer": 0,
    "explain": "ncdu 提供可交互的目录占用浏览和排序；du -sh 只给总量，tree 看结构，find 只列文件。"
  },
  {
    "id": "z146-terminal-linux-266",
    "platform": "linux",
    "group": "基础与导航",
    "groupId": "nav",
    "prompt": "在 Linux shell 中想回到上一次所在的目录，用哪条？（变式 11）",
    "options": [
      "cd ~",
      "cd ..",
      "pushd /tmp",
      "cd -"
    ],
    "answer": 3,
    "explain": "cd - 回到 OLDPWD，也就是上一次的工作目录；cd .. 只是上一级目录。"
  },
  {
    "id": "z146-terminal-linux-267",
    "platform": "linux",
    "group": "文件与目录",
    "groupId": "file",
    "prompt": "复制目录时想保留权限、时间戳和符号链接，用哪条？（变式 11）",
    "options": [
      "cp -r src dst",
      "cp -a src dst",
      "tar -cf dst src",
      "mv src dst"
    ],
    "answer": 1,
    "explain": "cp -a 等价于归档模式，会保留权限、时间戳和链接；cp -r 只递归复制。"
  },
  {
    "id": "z146-terminal-linux-268",
    "platform": "linux",
    "group": "查看与文本",
    "groupId": "view",
    "prompt": "想实时追踪 app.log 新追加的日志，用哪条？（变式 11）",
    "options": [
      "head -n 20 app.log",
      "cat app.log",
      "tail -f app.log",
      "less app.log"
    ],
    "answer": 2,
    "explain": "tail -f 会持续输出新追加的行；less 是分页查看，不会自动跟踪。"
  },
  {
    "id": "z146-terminal-linux-269",
    "platform": "linux",
    "group": "权限与账号",
    "groupId": "perm",
    "prompt": "想给用户 alice 单独添加 file 的读写 ACL，而不改动文件所有者，用哪条？（变式 11）",
    "options": [
      "chmod u+rw file",
      "setfacl -m u:alice:rw file",
      "usermod -aG alice file",
      "chown alice file"
    ],
    "answer": 1,
    "explain": "setfacl -m 给指定用户添加 ACL；chmod u+rw 改的是所有者权限，chown 改所有者。"
  },
  {
    "id": "z146-terminal-linux-270",
    "platform": "linux",
    "group": "进程与系统",
    "groupId": "proc",
    "prompt": "想按完整命令行匹配并向 python3 进程发送 TERM 信号，用哪条？（变式 11）",
    "options": [
      "kill -9 1",
      "pkill -f python3",
      "nice -n 10 python3",
      "ps aux"
    ],
    "answer": 1,
    "explain": "pkill -f 按完整命令行匹配并默认发送 TERM；kill -9 1 会攻击 init，ps 只查看。"
  },
  {
    "id": "z146-terminal-linux-271",
    "platform": "linux",
    "group": "网络与远程",
    "groupId": "net",
    "prompt": "查看所有 TCP/UDP 监听端口及对应进程，Linux 上常用哪条？（变式 11）",
    "options": [
      "ss -tulpen",
      "ifconfig",
      "dig +short",
      "ip route"
    ],
    "answer": 0,
    "explain": "ss -tulpen 同时显示 TCP/UDP、监听状态、进程和用户；ip route 只看路由。"
  },
  {
    "id": "z146-terminal-linux-272",
    "platform": "linux",
    "group": "开发与版本控制",
    "groupId": "dev",
    "prompt": "想反汇编一个可执行文件，查看机器码对应的汇编指令，用哪条？（变式 11）",
    "options": [
      "nm app",
      "ldd app",
      "strace app",
      "objdump -d app"
    ],
    "answer": 3,
    "explain": "objdump -d 做反汇编；nm 看符号表，ldd 看动态库依赖，strace 跟踪系统调用。"
  },
  {
    "id": "z146-terminal-linux-273",
    "platform": "linux",
    "group": "包管理与运行时",
    "groupId": "pkg",
    "prompt": "在 Debian/Ubuntu 上列出已经安装的 apt 软件包，用哪条？（变式 11）",
    "options": [
      "apt update",
      "apt list --installed",
      "snap list",
      "dpkg -L"
    ],
    "answer": 1,
    "explain": "apt list --installed 列出已安装包；apt update 只刷新索引，dpkg -L 需要指定包名。"
  },
  {
    "id": "z146-terminal-linux-274",
    "platform": "linux",
    "group": "磁盘与归档",
    "groupId": "disk",
    "prompt": "以树状结构列出所有挂载点、设备和文件系统类型，用哪条？（变式 11）",
    "options": [
      "df -h",
      "lsblk",
      "mount -a",
      "findmnt"
    ],
    "answer": 3,
    "explain": "findmnt 默认以树状显示挂载关系、设备和类型；df 侧重空间，lsblk 侧重块设备。"
  },
  {
    "id": "z146-terminal-linux-275",
    "platform": "linux",
    "group": "安全与加密",
    "groupId": "sec",
    "prompt": "生成一对 Ed25519 SSH 密钥，用哪条？（变式 11）",
    "options": [
      "ssh-keygen -t rsa",
      "ssh-keygen -t ed25519",
      "gpg --full-generate-key",
      "openssl genrsa 4096"
    ],
    "answer": 1,
    "explain": "ssh-keygen -t ed25519 直接生成 Ed25519 密钥；rsa 是另一种算法，openssl 生成的是通用 RSA 密钥。"
  },
  {
    "id": "z146-terminal-linux-276",
    "platform": "linux",
    "group": "基础与导航",
    "groupId": "nav",
    "prompt": "刚换了 python3 的安装路径，想让 bash 立即重新查找命令，用哪条？（变式 12）",
    "options": [
      "hash -r",
      "clear",
      "unset PATH",
      "rehash"
    ],
    "answer": 0,
    "explain": "hash -r 清空 bash 的命令路径缓存；rehash 是 zsh/fish 的写法，clear 只清屏，unset PATH 会破坏当前会话。"
  },
  {
    "id": "z146-terminal-linux-277",
    "platform": "linux",
    "group": "文件与目录",
    "groupId": "file",
    "prompt": "需要让两个脚本通过命名管道传递数据，先创建 FIFO，用哪条？（变式 12）",
    "options": [
      "ln -s /tmp/myfifo /tmp/fifo",
      "mktemp /tmp/myfifo",
      "touch /tmp/myfifo",
      "mkfifo /tmp/myfifo"
    ],
    "answer": 3,
    "explain": "mkfifo 创建 FIFO；touch 创建普通文件，mktemp 生成临时普通文件，ln -s 创建符号链接。"
  },
  {
    "id": "z146-terminal-linux-278",
    "platform": "linux",
    "group": "查看与文本",
    "groupId": "view",
    "prompt": "想把 journalctl 的输出同时显示在终端并保存到 /tmp/nginx.log，用哪条？（变式 12）",
    "options": [
      "journalctl -u nginx | grep /tmp/nginx.log",
      "journalctl -u nginx | tee /tmp/nginx.log",
      "journalctl -u nginx | cat /tmp/nginx.log",
      "journalctl -u nginx > /tmp/nginx.log"
    ],
    "answer": 1,
    "explain": "tee 把标准输入复制到终端和文件；> 只写文件，cat 和 grep 不会把输出保存下来。"
  },
  {
    "id": "z146-terminal-linux-279",
    "platform": "linux",
    "group": "权限与账号",
    "groupId": "perm",
    "prompt": "只给 alice 对 /srv/report.txt 的读写权限，且不改动其他用户，用哪条？（变式 12）",
    "options": [
      "usermod -aG alice /srv/report.txt",
      "chown alice /srv/report.txt",
      "chmod 777 /srv/report.txt",
      "setfacl -m u:alice:rw /srv/report.txt"
    ],
    "answer": 3,
    "explain": "setfacl 追加一条用户 ACL；chmod 777 会放开所有人，chown 改所有者，usermod 不接受文件路径。"
  },
  {
    "id": "z146-terminal-linux-280",
    "platform": "linux",
    "group": "进程与系统",
    "groupId": "proc",
    "prompt": "把 PID 1234 的调度优先级调低 5，用哪条？（变式 12）",
    "options": [
      "renice +5 -p 1234",
      "chrt -p 5 1234",
      "kill -5 1234",
      "nice -n 5 1234"
    ],
    "answer": 0,
    "explain": "renice 修改已运行进程的 nice 值；nice 是启动新命令时设置，kill -5 发送信号，chrt 改实时调度策略。"
  },
  {
    "id": "z146-terminal-linux-281",
    "platform": "linux",
    "group": "网络与远程",
    "groupId": "net",
    "prompt": "查看 eth0 的协商速率、双工和链路状态，用哪条？（变式 12）",
    "options": [
      "nmap -p 22 localhost",
      "ss -lntp",
      "ethtool eth0",
      "ip addr show eth0"
    ],
    "answer": 2,
    "explain": "ethtool 读取网卡链路协商信息；ip addr 看 IP 和 MAC，ss 看套接字，nmap 扫描端口。"
  },
  {
    "id": "z146-terminal-linux-282",
    "platform": "linux",
    "group": "开发与版本控制",
    "groupId": "dev",
    "prompt": "用 GDB 调试带 -g 编译的 ./a.out，启动命令是哪条？（变式 12）",
    "options": [
      "valgrind ./a.out",
      "strace ./a.out",
      "gdb ./a.out",
      "lldb ./a.out"
    ],
    "answer": 2,
    "explain": "gdb ./a.out 进入 GNU 调试器；lldb 是另一套调试器，strace 跟踪系统调用，valgrind 主要查内存错误。"
  },
  {
    "id": "z146-terminal-linux-283",
    "platform": "linux",
    "group": "包管理与运行时",
    "groupId": "pkg",
    "prompt": "列出当前系统已安装的 Snap 包，用哪条？（变式 12）",
    "options": [
      "flatpak list",
      "apt list --installed",
      "snap list",
      "snap find postgresql"
    ],
    "answer": 2,
    "explain": "snap list 列出已安装 Snap；snap find 搜索商店，apt 和 flatpak 是其他包体系。"
  },
  {
    "id": "z146-terminal-linux-284",
    "platform": "linux",
    "group": "磁盘与归档",
    "groupId": "disk",
    "prompt": "想精确反查 /home 来自哪块设备、哪个挂载点，用哪条？（变式 12）",
    "options": [
      "findmnt -T /home",
      "lsblk /home",
      "df -h /home",
      "mount | grep home"
    ],
    "answer": 0,
    "explain": "findmnt -T 按目标路径反查挂载来源；df 只看容量，lsblk 面向块设备，mount 输出需要再筛选。"
  },
  {
    "id": "z146-terminal-linux-285",
    "platform": "linux",
    "group": "安全与加密",
    "groupId": "sec",
    "prompt": "生成一对 Ed25519 SSH 密钥，并用邮箱做注释，用哪条？（变式 12）",
    "options": [
      "ssh-keygen -t ed25519 -C 'me@example.com'",
      "ssh-keygen -t rsa -b 4096",
      "gpg --full-generate-key",
      "openssl genrsa -out id_ed25519"
    ],
    "answer": 0,
    "explain": "ssh-keygen -t ed25519 生成 Ed25519 密钥，-C 添加注释；RSA 不是 Ed25519，openssl 和 gpg 生成的是其他密钥体系。"
  },
  {
    "id": "z146-terminal-linux-286",
    "platform": "linux",
    "group": "容器与云",
    "groupId": "container",
    "prompt": "列出 Podman 中包括已停止在内的所有容器，用哪条？（变式 12）",
    "options": [
      "podman images",
      "podman ps -a",
      "podman inspect",
      "docker ps -a"
    ],
    "answer": 1,
    "explain": "podman ps -a 列出所有容器；docker ps 是另一个引擎，images 看镜像，inspect 查看单个对象详情。"
  },
  {
    "id": "z146-terminal-linux-287",
    "platform": "linux",
    "group": "多媒体与文档",
    "groupId": "media",
    "prompt": "用 SoX 把 input.wav 转成 output.mp3，用哪条？（变式 12）",
    "options": [
      "lame input.wav output.mp3",
      "soxi input.wav output.mp3",
      "sox input.wav output.mp3",
      "ffmpeg -i input.wav output.mp3"
    ],
    "answer": 2,
    "explain": "sox 是 SoX 的主命令；ffmpeg 和 lame 也能转码，但题目指定用 SoX，soxi 只查看音频信息。"
  },
  {
    "id": "z146-terminal-linux-288",
    "platform": "linux",
    "group": "平台专属",
    "groupId": "os",
    "prompt": "查看 systemd-resolved 为每个网络接口配置的 DNS 服务器，用哪条？（变式 12）",
    "options": [
      "dig example.com",
      "resolvectl status",
      "ip route",
      "cat /etc/resolv.conf"
    ],
    "answer": 1,
    "explain": "resolvectl status 展示按接口的 DNS、搜索域和解析状态；resolv.conf 可能只是兼容存根，dig 只查单次解析。"
  },
  {
    "id": "z146-terminal-linux-289",
    "platform": "linux",
    "group": "别名与符号",
    "groupId": "alias",
    "prompt": "在 bash 中确认 python3 是内建、别名还是 PATH 中的外部程序，用哪条？（变式 12）",
    "options": [
      "which python3",
      "whereis python3",
      "type -a python3",
      "command -v python3"
    ],
    "answer": 2,
    "explain": "type -a 按 bash 的解析顺序列出所有来源，包含别名、函数和内建；which 只看 PATH 中的可执行文件。"
  },
  {
    "id": "z146-terminal-linux-290",
    "platform": "linux",
    "group": "其他工具",
    "groupId": "other",
    "prompt": "想全屏浏览 /var/log 下各目录占用并按大小排序，用哪条？（变式 12）",
    "options": [
      "ncdu /var/log",
      "tree /var/log",
      "du -sh /var/log",
      "find /var/log -type f"
    ],
    "answer": 0,
    "explain": "ncdu 提供可交互的目录占用浏览和排序；du -sh 只给总量，tree 看结构，find 只列文件。"
  },
  {
    "id": "z146-terminal-linux-291",
    "platform": "linux",
    "group": "基础与导航",
    "groupId": "nav",
    "prompt": "在 Linux shell 中想回到上一次所在的目录，用哪条？（变式 12）",
    "options": [
      "pushd /tmp",
      "cd -",
      "cd ~",
      "cd .."
    ],
    "answer": 1,
    "explain": "cd - 回到 OLDPWD，也就是上一次的工作目录；cd .. 只是上一级目录。"
  },
  {
    "id": "z146-terminal-linux-292",
    "platform": "linux",
    "group": "文件与目录",
    "groupId": "file",
    "prompt": "复制目录时想保留权限、时间戳和符号链接，用哪条？（变式 12）",
    "options": [
      "tar -cf dst src",
      "mv src dst",
      "cp -r src dst",
      "cp -a src dst"
    ],
    "answer": 3,
    "explain": "cp -a 等价于归档模式，会保留权限、时间戳和链接；cp -r 只递归复制。"
  },
  {
    "id": "z146-terminal-linux-293",
    "platform": "linux",
    "group": "查看与文本",
    "groupId": "view",
    "prompt": "想实时追踪 app.log 新追加的日志，用哪条？（变式 12）",
    "options": [
      "tail -f app.log",
      "less app.log",
      "head -n 20 app.log",
      "cat app.log"
    ],
    "answer": 0,
    "explain": "tail -f 会持续输出新追加的行；less 是分页查看，不会自动跟踪。"
  },
  {
    "id": "z146-terminal-linux-294",
    "platform": "linux",
    "group": "权限与账号",
    "groupId": "perm",
    "prompt": "想给用户 alice 单独添加 file 的读写 ACL，而不改动文件所有者，用哪条？（变式 12）",
    "options": [
      "usermod -aG alice file",
      "chown alice file",
      "chmod u+rw file",
      "setfacl -m u:alice:rw file"
    ],
    "answer": 3,
    "explain": "setfacl -m 给指定用户添加 ACL；chmod u+rw 改的是所有者权限，chown 改所有者。"
  },
  {
    "id": "z146-terminal-linux-295",
    "platform": "linux",
    "group": "进程与系统",
    "groupId": "proc",
    "prompt": "想按完整命令行匹配并向 python3 进程发送 TERM 信号，用哪条？（变式 12）",
    "options": [
      "nice -n 10 python3",
      "ps aux",
      "kill -9 1",
      "pkill -f python3"
    ],
    "answer": 3,
    "explain": "pkill -f 按完整命令行匹配并默认发送 TERM；kill -9 1 会攻击 init，ps 只查看。"
  },
  {
    "id": "z146-terminal-linux-296",
    "platform": "linux",
    "group": "网络与远程",
    "groupId": "net",
    "prompt": "查看所有 TCP/UDP 监听端口及对应进程，Linux 上常用哪条？（变式 12）",
    "options": [
      "dig +short",
      "ip route",
      "ss -tulpen",
      "ifconfig"
    ],
    "answer": 2,
    "explain": "ss -tulpen 同时显示 TCP/UDP、监听状态、进程和用户；ip route 只看路由。"
  },
  {
    "id": "z146-terminal-linux-297",
    "platform": "linux",
    "group": "开发与版本控制",
    "groupId": "dev",
    "prompt": "想反汇编一个可执行文件，查看机器码对应的汇编指令，用哪条？（变式 12）",
    "options": [
      "strace app",
      "objdump -d app",
      "nm app",
      "ldd app"
    ],
    "answer": 1,
    "explain": "objdump -d 做反汇编；nm 看符号表，ldd 看动态库依赖，strace 跟踪系统调用。"
  },
  {
    "id": "z146-terminal-linux-298",
    "platform": "linux",
    "group": "包管理与运行时",
    "groupId": "pkg",
    "prompt": "在 Debian/Ubuntu 上列出已经安装的 apt 软件包，用哪条？（变式 12）",
    "options": [
      "snap list",
      "dpkg -L",
      "apt update",
      "apt list --installed"
    ],
    "answer": 3,
    "explain": "apt list --installed 列出已安装包；apt update 只刷新索引，dpkg -L 需要指定包名。"
  },
  {
    "id": "z146-terminal-linux-299",
    "platform": "linux",
    "group": "磁盘与归档",
    "groupId": "disk",
    "prompt": "以树状结构列出所有挂载点、设备和文件系统类型，用哪条？（变式 12）",
    "options": [
      "mount -a",
      "findmnt",
      "df -h",
      "lsblk"
    ],
    "answer": 1,
    "explain": "findmnt 默认以树状显示挂载关系、设备和类型；df 侧重空间，lsblk 侧重块设备。"
  },
  {
    "id": "z146-terminal-linux-300",
    "platform": "linux",
    "group": "安全与加密",
    "groupId": "sec",
    "prompt": "生成一对 Ed25519 SSH 密钥，用哪条？（变式 12）",
    "options": [
      "gpg --full-generate-key",
      "openssl genrsa 4096",
      "ssh-keygen -t rsa",
      "ssh-keygen -t ed25519"
    ],
    "answer": 3,
    "explain": "ssh-keygen -t ed25519 直接生成 Ed25519 密钥；rsa 是另一种算法，openssl 生成的是通用 RSA 密钥。"
  },
  {
    "id": "z146-terminal-linux-301",
    "platform": "linux",
    "group": "基础与导航",
    "groupId": "nav",
    "prompt": "刚换了 python3 的安装路径，想让 bash 立即重新查找命令，用哪条？（变式 13）",
    "options": [
      "hash -r",
      "unset PATH",
      "clear",
      "rehash"
    ],
    "answer": 0,
    "explain": "hash -r 清空 bash 的命令路径缓存；rehash 是 zsh/fish 的写法，clear 只清屏，unset PATH 会破坏当前会话。"
  },
  {
    "id": "z146-terminal-linux-302",
    "platform": "linux",
    "group": "文件与目录",
    "groupId": "file",
    "prompt": "需要让两个脚本通过命名管道传递数据，先创建 FIFO，用哪条？（变式 13）",
    "options": [
      "ln -s /tmp/myfifo /tmp/fifo",
      "mkfifo /tmp/myfifo",
      "touch /tmp/myfifo",
      "mktemp /tmp/myfifo"
    ],
    "answer": 1,
    "explain": "mkfifo 创建 FIFO；touch 创建普通文件，mktemp 生成临时普通文件，ln -s 创建符号链接。"
  },
  {
    "id": "z146-terminal-linux-303",
    "platform": "linux",
    "group": "查看与文本",
    "groupId": "view",
    "prompt": "想把 journalctl 的输出同时显示在终端并保存到 /tmp/nginx.log，用哪条？（变式 13）",
    "options": [
      "journalctl -u nginx | grep /tmp/nginx.log",
      "journalctl -u nginx | cat /tmp/nginx.log",
      "journalctl -u nginx | tee /tmp/nginx.log",
      "journalctl -u nginx > /tmp/nginx.log"
    ],
    "answer": 2,
    "explain": "tee 把标准输入复制到终端和文件；> 只写文件，cat 和 grep 不会把输出保存下来。"
  },
  {
    "id": "z146-terminal-linux-304",
    "platform": "linux",
    "group": "权限与账号",
    "groupId": "perm",
    "prompt": "只给 alice 对 /srv/report.txt 的读写权限，且不改动其他用户，用哪条？（变式 13）",
    "options": [
      "usermod -aG alice /srv/report.txt",
      "chown alice /srv/report.txt",
      "chmod 777 /srv/report.txt",
      "setfacl -m u:alice:rw /srv/report.txt"
    ],
    "answer": 3,
    "explain": "setfacl 追加一条用户 ACL；chmod 777 会放开所有人，chown 改所有者，usermod 不接受文件路径。"
  },
  {
    "id": "z146-terminal-linux-305",
    "platform": "linux",
    "group": "进程与系统",
    "groupId": "proc",
    "prompt": "把 PID 1234 的调度优先级调低 5，用哪条？（变式 13）",
    "options": [
      "renice +5 -p 1234",
      "nice -n 5 1234",
      "kill -5 1234",
      "chrt -p 5 1234"
    ],
    "answer": 0,
    "explain": "renice 修改已运行进程的 nice 值；nice 是启动新命令时设置，kill -5 发送信号，chrt 改实时调度策略。"
  },
  {
    "id": "z146-terminal-linux-306",
    "platform": "linux",
    "group": "网络与远程",
    "groupId": "net",
    "prompt": "查看 eth0 的协商速率、双工和链路状态，用哪条？（变式 13）",
    "options": [
      "nmap -p 22 localhost",
      "ip addr show eth0",
      "ethtool eth0",
      "ss -lntp"
    ],
    "answer": 2,
    "explain": "ethtool 读取网卡链路协商信息；ip addr 看 IP 和 MAC，ss 看套接字，nmap 扫描端口。"
  },
  {
    "id": "z146-terminal-linux-307",
    "platform": "linux",
    "group": "开发与版本控制",
    "groupId": "dev",
    "prompt": "用 GDB 调试带 -g 编译的 ./a.out，启动命令是哪条？（变式 13）",
    "options": [
      "strace ./a.out",
      "gdb ./a.out",
      "valgrind ./a.out",
      "lldb ./a.out"
    ],
    "answer": 1,
    "explain": "gdb ./a.out 进入 GNU 调试器；lldb 是另一套调试器，strace 跟踪系统调用，valgrind 主要查内存错误。"
  },
  {
    "id": "z146-terminal-linux-308",
    "platform": "linux",
    "group": "包管理与运行时",
    "groupId": "pkg",
    "prompt": "列出当前系统已安装的 Snap 包，用哪条？（变式 13）",
    "options": [
      "flatpak list",
      "snap list",
      "apt list --installed",
      "snap find postgresql"
    ],
    "answer": 1,
    "explain": "snap list 列出已安装 Snap；snap find 搜索商店，apt 和 flatpak 是其他包体系。"
  },
  {
    "id": "z146-terminal-windows-001",
    "platform": "windows",
    "group": "基础与导航",
    "groupId": "nav",
    "prompt": "查看当前 PowerShell 会话执行过的命令，用哪条？（变式 1）",
    "options": [
      "Get-EventLog",
      "history",
      "Get-History",
      "Get-Command"
    ],
    "answer": 2,
    "explain": "Get-History 返回当前会话的命令历史；Get-Command 查命令本身，Get-EventLog 查事件日志。"
  },
  {
    "id": "z146-terminal-windows-002",
    "platform": "windows",
    "group": "文件与目录",
    "groupId": "file",
    "prompt": "读取单个 report.txt 的长度和修改时间，用哪条？（变式 1）",
    "options": [
      "Get-ChildItem .\\report.txt",
      "Get-Content .\\report.txt",
      "Get-Item .\\report.txt",
      "Select-String .\\report.txt"
    ],
    "answer": 2,
    "explain": "Get-Item 返回单个文件对象及属性；Get-ChildItem 适合批量枚举，Get-Content 读内容，Select-String 做文本匹配。"
  },
  {
    "id": "z146-terminal-windows-003",
    "platform": "windows",
    "group": "查看与文本",
    "groupId": "view",
    "prompt": "只显示前 5 个进程的 Name 和 CPU，用哪条？（变式 1）",
    "options": [
      "Get-Process | Format-List Name,CPU",
      "Get-Process | Measure-Object CPU",
      "Get-Process | Where-Object { $_.CPU -gt 0 }",
      "Get-Process | Select-Object -First 5 Name,CPU"
    ],
    "answer": 3,
    "explain": "Select-Object -First 5 Name,CPU 只保留前五项和两个属性；Where-Object 过滤，Format-List 全量展示，Measure-Object 做统计。"
  },
  {
    "id": "z146-terminal-windows-004",
    "platform": "windows",
    "group": "权限与账号",
    "groupId": "perm",
    "prompt": "列出本机所有本地用户组，用哪条？（变式 1）",
    "options": [
      "Get-LocalGroup",
      "whoami /groups",
      "Get-LocalUser",
      "Get-ADGroup"
    ],
    "answer": 0,
    "explain": "Get-LocalGroup 列出本地组；Get-LocalUser 列用户，Get-ADGroup 面向域，whoami /groups 只显示当前用户所属组。"
  },
  {
    "id": "z146-terminal-windows-005",
    "platform": "windows",
    "group": "进程与系统",
    "groupId": "proc",
    "prompt": "脚本启动 notepad 后，想等它退出再继续，用哪条？（变式 1）",
    "options": [
      "Get-Process notepad",
      "Wait-Process -Name notepad",
      "Start-Process notepad",
      "Stop-Process -Name notepad"
    ],
    "answer": 1,
    "explain": "Wait-Process 会阻塞到进程退出；Stop-Process 结束进程，Start-Process 只启动，Get-Process 只查看。"
  },
  {
    "id": "z146-terminal-windows-006",
    "platform": "windows",
    "group": "网络与远程",
    "groupId": "net",
    "prompt": "用 PowerShell 向 example.com 发 4 次连通性测试，用哪条？（变式 1）",
    "options": [
      "ping example.com -n 4",
      "Resolve-DnsName example.com",
      "Test-Connection example.com -Count 4",
      "Test-NetConnection example.com"
    ],
    "answer": 2,
    "explain": "Test-Connection 是 PowerShell 的 ping 封装，-Count 指定次数；ping.exe 也能用，但不是 PowerShell 命令。"
  },
  {
    "id": "z146-terminal-windows-007",
    "platform": "windows",
    "group": "开发与版本控制",
    "groupId": "dev",
    "prompt": "查看已安装的 .NET SDK、运行时和架构，用哪条？（变式 1）",
    "options": [
      "dotnet --list-sdks",
      "msbuild -version",
      "dotnet --info",
      "nuget --version"
    ],
    "answer": 2,
    "explain": "dotnet --info 汇总 SDK、运行时和环境；--list-sdks 只列 SDK，nuget 和 msbuild 是另外的工具。"
  },
  {
    "id": "z146-terminal-windows-008",
    "platform": "windows",
    "group": "包管理与运行时",
    "groupId": "pkg",
    "prompt": "搜索 NuGet 源中的 Newtonsoft.Json 包，用哪条？（变式 1）",
    "options": [
      "nuget list Newtonsoft.Json",
      "nuget sources",
      "dotnet list package",
      "nuget install Newtonsoft.Json"
    ],
    "answer": 0,
    "explain": "nuget list 搜索包和版本；dotnet list package 看项目已引用包，install 直接安装，sources 管源地址。"
  },
  {
    "id": "z146-terminal-windows-009",
    "platform": "windows",
    "group": "磁盘与归档",
    "groupId": "disk",
    "prompt": "把 E: 盘格式化为 exFAT（会清空数据），用哪条？（变式 1）",
    "options": [
      "New-Volume -DriveLetter E -FileSystem exFAT",
      "Format-Volume -DriveLetter E -FileSystem exFAT",
      "Clear-Disk -Number 1",
      "Optimize-Volume -DriveLetter E"
    ],
    "answer": 1,
    "explain": "Format-Volume 对现有卷做格式化；Clear-Disk 清分区表，New-Volume 创建新卷，Optimize-Volume 只做优化。执行前必须确认盘符并备份。"
  },
  {
    "id": "z146-terminal-windows-010",
    "platform": "windows",
    "group": "安全与加密",
    "groupId": "sec",
    "prompt": "把明文 P@ssw0rd 转成 SecureString 供凭据对象使用，用哪条？（变式 1）",
    "options": [
      "Protect-CmsMessage",
      "ConvertTo-SecureString 'P@ssw0rd' -AsPlainText -Force",
      "Get-Credential",
      "Read-Host -AsSecureString"
    ],
    "answer": 1,
    "explain": "ConvertTo-SecureString 把已知明文转成 SecureString；Read-Host 从输入读取，Get-Credential 弹窗，Protect-CmsMessage 做 CMS 加密。"
  },
  {
    "id": "z146-terminal-windows-011",
    "platform": "windows",
    "group": "容器与云",
    "groupId": "container",
    "prompt": "列出 Podman 中包括已停止在内的所有容器，用哪条？（变式 1）",
    "options": [
      "kubectl get pods",
      "docker ps",
      "podman ps -a",
      "podman images"
    ],
    "answer": 2,
    "explain": "podman ps -a 显示所有容器；docker ps 默认只看运行中，images 看镜像，kubectl 面向 Kubernetes。"
  },
  {
    "id": "z146-terminal-windows-012",
    "platform": "windows",
    "group": "多媒体与文档",
    "groupId": "media",
    "prompt": "用 FFmpeg 自带播放器快速预览 demo.mp4，用哪条？（变式 1）",
    "options": [
      "vlc --headless .\\demo.mp4",
      "ffplay .\\demo.mp4",
      "mpv --no-video .\\demo.mp4",
      "ffmpeg -i .\\demo.mp4"
    ],
    "answer": 1,
    "explain": "ffplay 是 FFmpeg 套件中的播放器；ffmpeg -i 只探测信息，vlc 和 mpv 是另外的播放器，不是 FFmpeg 自带。"
  },
  {
    "id": "z146-terminal-windows-013",
    "platform": "windows",
    "group": "平台专属",
    "groupId": "os",
    "prompt": "查看最近安装的 Windows 补丁，按安装时间倒序，用哪条？（变式 1）",
    "options": [
      "Get-HotFix",
      "Get-WinEvent -LogName System",
      "Get-HotFix | Sort-Object InstalledOn -Descending",
      "Get-ComputerInfo"
    ],
    "answer": 2,
    "explain": "Get-HotFix 取补丁列表，再按 InstalledOn 倒序才能看最近的；Get-WinEvent 和 Get-ComputerInfo 不专门列补丁。"
  },
  {
    "id": "z146-terminal-windows-014",
    "platform": "windows",
    "group": "别名与符号",
    "groupId": "alias",
    "prompt": "查看 ll 这个 PowerShell 别名实际指向哪条命令，用哪条？（变式 1）",
    "options": [
      "Get-History ll",
      "Get-Command ll",
      "Get-Alias ll",
      "where.exe ll"
    ],
    "answer": 2,
    "explain": "Get-Alias 专门查询别名定义；Get-Command 查命令，where.exe 只找可执行文件，Get-History 看历史。"
  },
  {
    "id": "z146-terminal-windows-015",
    "platform": "windows",
    "group": "其他工具",
    "groupId": "other",
    "prompt": "用记事本打开当前目录的 notes.txt，用哪条？（变式 1）",
    "options": [
      "notepad .\\notes.txt",
      "type .\\notes.txt",
      "start .\\notes.txt",
      "edit .\\notes.txt"
    ],
    "answer": 0,
    "explain": "notepad 路径 会直接用记事本打开；start 用默认关联程序，type 在终端打印内容，edit 不是 Windows 默认命令。"
  },
  {
    "id": "z146-terminal-windows-016",
    "platform": "windows",
    "group": "基础与导航",
    "groupId": "nav",
    "prompt": "PowerShell 中返回当前工作目录对象的 cmdlet 是哪条？（变式 1）",
    "options": [
      "Resolve-Path",
      "Get-Location",
      "Set-Location",
      "Get-ChildItem"
    ],
    "answer": 1,
    "explain": "Get-Location 返回当前目录对象；Set-Location 是切换目录，Resolve-Path 解析路径。"
  },
  {
    "id": "z146-terminal-windows-017",
    "platform": "windows",
    "group": "文件与目录",
    "groupId": "file",
    "prompt": "递归查找当前目录下所有 .log 文件，用哪条？（变式 1）",
    "options": [
      "Copy-Item *.log",
      "Get-ChildItem *.log",
      "Get-ChildItem -Recurse -Filter *.log",
      "Select-String *.log"
    ],
    "answer": 2,
    "explain": "Get-ChildItem -Recurse -Filter 会进入子目录并按扩展名过滤；不带 -Recurse 只看当前层。"
  },
  {
    "id": "z146-terminal-windows-018",
    "platform": "windows",
    "group": "查看与文本",
    "groupId": "view",
    "prompt": "只查看 app.log 的最后 20 行，用哪条？（变式 1）",
    "options": [
      "Out-File app.log -Tail 20",
      "Get-Content app.log -Head 20",
      "Get-Content app.log -Tail 20",
      "Set-Content app.log -Tail 20"
    ],
    "answer": 2,
    "explain": "Get-Content -Tail 20 读取末尾 20 行；-Head 读开头，Set-Content/Out-File 是写入。"
  },
  {
    "id": "z146-terminal-windows-019",
    "platform": "windows",
    "group": "权限与账号",
    "groupId": "perm",
    "prompt": "查看文件或目录当前的 ACL 权限，用哪条？（变式 1）",
    "options": [
      "Get-Item .\\data",
      "Get-Acl .\\data",
      "Set-Acl .\\data",
      "icacls .\\data /grant Everyone:F"
    ],
    "answer": 1,
    "explain": "Get-Acl 读取访问控制列表；Set-Acl 是写入，icacls /grant 会修改权限。"
  },
  {
    "id": "z146-terminal-windows-020",
    "platform": "windows",
    "group": "进程与系统",
    "groupId": "proc",
    "prompt": "按进程名停止所有 notepad 进程，用哪条？（变式 1）",
    "options": [
      "Wait-Process notepad",
      "Stop-Process -Name notepad",
      "Start-Process notepad",
      "Get-Process notepad"
    ],
    "answer": 1,
    "explain": "Stop-Process -Name 按名称终止进程；Get-Process 只查看，Start-Process 是启动。"
  },
  {
    "id": "z146-terminal-windows-021",
    "platform": "windows",
    "group": "网络与远程",
    "groupId": "net",
    "prompt": "测试到 example.com 的 443 端口是否可连接，用哪条？（变式 1）",
    "options": [
      "Get-NetTCPConnection -RemotePort 443",
      "Test-Connection example.com",
      "Test-NetConnection example.com -Port 443",
      "Resolve-DnsName example.com"
    ],
    "answer": 2,
    "explain": "Test-NetConnection -Port 会发起 TCP 连接测试；Test-Connection 只做 ICMP ping。"
  },
  {
    "id": "z146-terminal-windows-022",
    "platform": "windows",
    "group": "开发与版本控制",
    "groupId": "dev",
    "prompt": "列出本机安装的 .NET SDK 版本，用哪条？（变式 1）",
    "options": [
      "nuget list",
      "dotnet --info",
      "dotnet --list-sdks",
      "dotnet build"
    ],
    "answer": 2,
    "explain": "dotnet --list-sdks 专门列出 SDK；--info 显示整体环境信息，包含但不限于 SDK 列表。"
  },
  {
    "id": "z146-terminal-windows-023",
    "platform": "windows",
    "group": "包管理与运行时",
    "groupId": "pkg",
    "prompt": "用 winget 查看本机已安装的软件，用哪条？（变式 1）",
    "options": [
      "Get-Package",
      "winget search",
      "winget list",
      "winget install"
    ],
    "answer": 2,
    "explain": "winget list 列出已安装；winget search 搜索源，install 安装，Get-Package 属于 PackageManagement。"
  },
  {
    "id": "z146-terminal-windows-024",
    "platform": "windows",
    "group": "磁盘与归档",
    "groupId": "disk",
    "prompt": "查看所有卷的剩余空间和文件系统类型，用哪条？（变式 1）",
    "options": [
      "Format-Volume",
      "Get-Disk",
      "Get-Partition",
      "Get-Volume"
    ],
    "answer": 3,
    "explain": "Get-Volume 返回卷的空间、文件系统和健康状态；Get-Disk/Get-Partition 更偏底层结构。"
  },
  {
    "id": "z146-terminal-windows-025",
    "platform": "windows",
    "group": "安全与加密",
    "groupId": "sec",
    "prompt": "把当前用户证书存储中的一张证书导出为文件，用哪条？（变式 1）",
    "options": [
      "Get-Credential",
      "Export-Certificate -Cert $cert -FilePath out.cer",
      "Import-Certificate -FilePath out.cer",
      "New-SelfSignedCertificate -DnsName example.com"
    ],
    "answer": 1,
    "explain": "Export-Certificate 负责导出；Import 是导入，New-SelfSignedCertificate 是新建自签名证书。"
  },
  {
    "id": "z146-terminal-windows-026",
    "platform": "windows",
    "group": "基础与导航",
    "groupId": "nav",
    "prompt": "查看当前 PowerShell 会话执行过的命令，用哪条？（变式 2）",
    "options": [
      "history",
      "Get-History",
      "Get-Command",
      "Get-EventLog"
    ],
    "answer": 1,
    "explain": "Get-History 返回当前会话的命令历史；Get-Command 查命令本身，Get-EventLog 查事件日志。"
  },
  {
    "id": "z146-terminal-windows-027",
    "platform": "windows",
    "group": "文件与目录",
    "groupId": "file",
    "prompt": "读取单个 report.txt 的长度和修改时间，用哪条？（变式 2）",
    "options": [
      "Get-ChildItem .\\report.txt",
      "Select-String .\\report.txt",
      "Get-Item .\\report.txt",
      "Get-Content .\\report.txt"
    ],
    "answer": 2,
    "explain": "Get-Item 返回单个文件对象及属性；Get-ChildItem 适合批量枚举，Get-Content 读内容，Select-String 做文本匹配。"
  },
  {
    "id": "z146-terminal-windows-028",
    "platform": "windows",
    "group": "查看与文本",
    "groupId": "view",
    "prompt": "只显示前 5 个进程的 Name 和 CPU，用哪条？（变式 2）",
    "options": [
      "Get-Process | Select-Object -First 5 Name,CPU",
      "Get-Process | Where-Object { $_.CPU -gt 0 }",
      "Get-Process | Measure-Object CPU",
      "Get-Process | Format-List Name,CPU"
    ],
    "answer": 0,
    "explain": "Select-Object -First 5 Name,CPU 只保留前五项和两个属性；Where-Object 过滤，Format-List 全量展示，Measure-Object 做统计。"
  },
  {
    "id": "z146-terminal-windows-029",
    "platform": "windows",
    "group": "权限与账号",
    "groupId": "perm",
    "prompt": "列出本机所有本地用户组，用哪条？（变式 2）",
    "options": [
      "Get-LocalUser",
      "Get-ADGroup",
      "whoami /groups",
      "Get-LocalGroup"
    ],
    "answer": 3,
    "explain": "Get-LocalGroup 列出本地组；Get-LocalUser 列用户，Get-ADGroup 面向域，whoami /groups 只显示当前用户所属组。"
  },
  {
    "id": "z146-terminal-windows-030",
    "platform": "windows",
    "group": "进程与系统",
    "groupId": "proc",
    "prompt": "脚本启动 notepad 后，想等它退出再继续，用哪条？（变式 2）",
    "options": [
      "Wait-Process -Name notepad",
      "Stop-Process -Name notepad",
      "Start-Process notepad",
      "Get-Process notepad"
    ],
    "answer": 0,
    "explain": "Wait-Process 会阻塞到进程退出；Stop-Process 结束进程，Start-Process 只启动，Get-Process 只查看。"
  },
  {
    "id": "z146-terminal-windows-031",
    "platform": "windows",
    "group": "网络与远程",
    "groupId": "net",
    "prompt": "用 PowerShell 向 example.com 发 4 次连通性测试，用哪条？（变式 2）",
    "options": [
      "Test-Connection example.com -Count 4",
      "Test-NetConnection example.com",
      "Resolve-DnsName example.com",
      "ping example.com -n 4"
    ],
    "answer": 0,
    "explain": "Test-Connection 是 PowerShell 的 ping 封装，-Count 指定次数；ping.exe 也能用，但不是 PowerShell 命令。"
  },
  {
    "id": "z146-terminal-windows-032",
    "platform": "windows",
    "group": "开发与版本控制",
    "groupId": "dev",
    "prompt": "查看已安装的 .NET SDK、运行时和架构，用哪条？（变式 2）",
    "options": [
      "nuget --version",
      "dotnet --info",
      "dotnet --list-sdks",
      "msbuild -version"
    ],
    "answer": 1,
    "explain": "dotnet --info 汇总 SDK、运行时和环境；--list-sdks 只列 SDK，nuget 和 msbuild 是另外的工具。"
  },
  {
    "id": "z146-terminal-windows-033",
    "platform": "windows",
    "group": "包管理与运行时",
    "groupId": "pkg",
    "prompt": "搜索 NuGet 源中的 Newtonsoft.Json 包，用哪条？（变式 2）",
    "options": [
      "nuget sources",
      "nuget install Newtonsoft.Json",
      "nuget list Newtonsoft.Json",
      "dotnet list package"
    ],
    "answer": 2,
    "explain": "nuget list 搜索包和版本；dotnet list package 看项目已引用包，install 直接安装，sources 管源地址。"
  },
  {
    "id": "z146-terminal-windows-034",
    "platform": "windows",
    "group": "磁盘与归档",
    "groupId": "disk",
    "prompt": "把 E: 盘格式化为 exFAT（会清空数据），用哪条？（变式 2）",
    "options": [
      "Optimize-Volume -DriveLetter E",
      "Clear-Disk -Number 1",
      "Format-Volume -DriveLetter E -FileSystem exFAT",
      "New-Volume -DriveLetter E -FileSystem exFAT"
    ],
    "answer": 2,
    "explain": "Format-Volume 对现有卷做格式化；Clear-Disk 清分区表，New-Volume 创建新卷，Optimize-Volume 只做优化。执行前必须确认盘符并备份。"
  },
  {
    "id": "z146-terminal-windows-035",
    "platform": "windows",
    "group": "安全与加密",
    "groupId": "sec",
    "prompt": "把明文 P@ssw0rd 转成 SecureString 供凭据对象使用，用哪条？（变式 2）",
    "options": [
      "Protect-CmsMessage",
      "ConvertTo-SecureString 'P@ssw0rd' -AsPlainText -Force",
      "Get-Credential",
      "Read-Host -AsSecureString"
    ],
    "answer": 1,
    "explain": "ConvertTo-SecureString 把已知明文转成 SecureString；Read-Host 从输入读取，Get-Credential 弹窗，Protect-CmsMessage 做 CMS 加密。"
  },
  {
    "id": "z146-terminal-windows-036",
    "platform": "windows",
    "group": "容器与云",
    "groupId": "container",
    "prompt": "列出 Podman 中包括已停止在内的所有容器，用哪条？（变式 2）",
    "options": [
      "kubectl get pods",
      "docker ps",
      "podman ps -a",
      "podman images"
    ],
    "answer": 2,
    "explain": "podman ps -a 显示所有容器；docker ps 默认只看运行中，images 看镜像，kubectl 面向 Kubernetes。"
  },
  {
    "id": "z146-terminal-windows-037",
    "platform": "windows",
    "group": "多媒体与文档",
    "groupId": "media",
    "prompt": "用 FFmpeg 自带播放器快速预览 demo.mp4，用哪条？（变式 2）",
    "options": [
      "ffplay .\\demo.mp4",
      "mpv --no-video .\\demo.mp4",
      "ffmpeg -i .\\demo.mp4",
      "vlc --headless .\\demo.mp4"
    ],
    "answer": 0,
    "explain": "ffplay 是 FFmpeg 套件中的播放器；ffmpeg -i 只探测信息，vlc 和 mpv 是另外的播放器，不是 FFmpeg 自带。"
  },
  {
    "id": "z146-terminal-windows-038",
    "platform": "windows",
    "group": "平台专属",
    "groupId": "os",
    "prompt": "查看最近安装的 Windows 补丁，按安装时间倒序，用哪条？（变式 2）",
    "options": [
      "Get-HotFix",
      "Get-ComputerInfo",
      "Get-HotFix | Sort-Object InstalledOn -Descending",
      "Get-WinEvent -LogName System"
    ],
    "answer": 2,
    "explain": "Get-HotFix 取补丁列表，再按 InstalledOn 倒序才能看最近的；Get-WinEvent 和 Get-ComputerInfo 不专门列补丁。"
  },
  {
    "id": "z146-terminal-windows-039",
    "platform": "windows",
    "group": "别名与符号",
    "groupId": "alias",
    "prompt": "查看 ll 这个 PowerShell 别名实际指向哪条命令，用哪条？（变式 2）",
    "options": [
      "Get-Command ll",
      "Get-Alias ll",
      "where.exe ll",
      "Get-History ll"
    ],
    "answer": 1,
    "explain": "Get-Alias 专门查询别名定义；Get-Command 查命令，where.exe 只找可执行文件，Get-History 看历史。"
  },
  {
    "id": "z146-terminal-windows-040",
    "platform": "windows",
    "group": "其他工具",
    "groupId": "other",
    "prompt": "用记事本打开当前目录的 notes.txt，用哪条？（变式 2）",
    "options": [
      "notepad .\\notes.txt",
      "edit .\\notes.txt",
      "start .\\notes.txt",
      "type .\\notes.txt"
    ],
    "answer": 0,
    "explain": "notepad 路径 会直接用记事本打开；start 用默认关联程序，type 在终端打印内容，edit 不是 Windows 默认命令。"
  },
  {
    "id": "z146-terminal-windows-041",
    "platform": "windows",
    "group": "基础与导航",
    "groupId": "nav",
    "prompt": "PowerShell 中返回当前工作目录对象的 cmdlet 是哪条？（变式 2）",
    "options": [
      "Get-ChildItem",
      "Get-Location",
      "Resolve-Path",
      "Set-Location"
    ],
    "answer": 1,
    "explain": "Get-Location 返回当前目录对象；Set-Location 是切换目录，Resolve-Path 解析路径。"
  },
  {
    "id": "z146-terminal-windows-042",
    "platform": "windows",
    "group": "文件与目录",
    "groupId": "file",
    "prompt": "递归查找当前目录下所有 .log 文件，用哪条？（变式 2）",
    "options": [
      "Select-String *.log",
      "Get-ChildItem *.log",
      "Copy-Item *.log",
      "Get-ChildItem -Recurse -Filter *.log"
    ],
    "answer": 3,
    "explain": "Get-ChildItem -Recurse -Filter 会进入子目录并按扩展名过滤；不带 -Recurse 只看当前层。"
  },
  {
    "id": "z146-terminal-windows-043",
    "platform": "windows",
    "group": "查看与文本",
    "groupId": "view",
    "prompt": "只查看 app.log 的最后 20 行，用哪条？（变式 2）",
    "options": [
      "Set-Content app.log -Tail 20",
      "Get-Content app.log -Head 20",
      "Out-File app.log -Tail 20",
      "Get-Content app.log -Tail 20"
    ],
    "answer": 3,
    "explain": "Get-Content -Tail 20 读取末尾 20 行；-Head 读开头，Set-Content/Out-File 是写入。"
  },
  {
    "id": "z146-terminal-windows-044",
    "platform": "windows",
    "group": "权限与账号",
    "groupId": "perm",
    "prompt": "查看文件或目录当前的 ACL 权限，用哪条？（变式 2）",
    "options": [
      "icacls .\\data /grant Everyone:F",
      "Get-Acl .\\data",
      "Get-Item .\\data",
      "Set-Acl .\\data"
    ],
    "answer": 1,
    "explain": "Get-Acl 读取访问控制列表；Set-Acl 是写入，icacls /grant 会修改权限。"
  },
  {
    "id": "z146-terminal-windows-045",
    "platform": "windows",
    "group": "进程与系统",
    "groupId": "proc",
    "prompt": "按进程名停止所有 notepad 进程，用哪条？（变式 2）",
    "options": [
      "Get-Process notepad",
      "Stop-Process -Name notepad",
      "Wait-Process notepad",
      "Start-Process notepad"
    ],
    "answer": 1,
    "explain": "Stop-Process -Name 按名称终止进程；Get-Process 只查看，Start-Process 是启动。"
  },
  {
    "id": "z146-terminal-windows-046",
    "platform": "windows",
    "group": "网络与远程",
    "groupId": "net",
    "prompt": "测试到 example.com 的 443 端口是否可连接，用哪条？（变式 2）",
    "options": [
      "Resolve-DnsName example.com",
      "Test-Connection example.com",
      "Get-NetTCPConnection -RemotePort 443",
      "Test-NetConnection example.com -Port 443"
    ],
    "answer": 3,
    "explain": "Test-NetConnection -Port 会发起 TCP 连接测试；Test-Connection 只做 ICMP ping。"
  },
  {
    "id": "z146-terminal-windows-047",
    "platform": "windows",
    "group": "开发与版本控制",
    "groupId": "dev",
    "prompt": "列出本机安装的 .NET SDK 版本，用哪条？（变式 2）",
    "options": [
      "dotnet build",
      "dotnet --info",
      "nuget list",
      "dotnet --list-sdks"
    ],
    "answer": 3,
    "explain": "dotnet --list-sdks 专门列出 SDK；--info 显示整体环境信息，包含但不限于 SDK 列表。"
  },
  {
    "id": "z146-terminal-windows-048",
    "platform": "windows",
    "group": "包管理与运行时",
    "groupId": "pkg",
    "prompt": "用 winget 查看本机已安装的软件，用哪条？（变式 2）",
    "options": [
      "winget install",
      "winget search",
      "Get-Package",
      "winget list"
    ],
    "answer": 3,
    "explain": "winget list 列出已安装；winget search 搜索源，install 安装，Get-Package 属于 PackageManagement。"
  },
  {
    "id": "z146-terminal-windows-049",
    "platform": "windows",
    "group": "磁盘与归档",
    "groupId": "disk",
    "prompt": "查看所有卷的剩余空间和文件系统类型，用哪条？（变式 2）",
    "options": [
      "Get-Volume",
      "Get-Disk",
      "Format-Volume",
      "Get-Partition"
    ],
    "answer": 0,
    "explain": "Get-Volume 返回卷的空间、文件系统和健康状态；Get-Disk/Get-Partition 更偏底层结构。"
  },
  {
    "id": "z146-terminal-windows-050",
    "platform": "windows",
    "group": "安全与加密",
    "groupId": "sec",
    "prompt": "把当前用户证书存储中的一张证书导出为文件，用哪条？（变式 2）",
    "options": [
      "New-SelfSignedCertificate -DnsName example.com",
      "Export-Certificate -Cert $cert -FilePath out.cer",
      "Get-Credential",
      "Import-Certificate -FilePath out.cer"
    ],
    "answer": 1,
    "explain": "Export-Certificate 负责导出；Import 是导入，New-SelfSignedCertificate 是新建自签名证书。"
  },
  {
    "id": "z146-terminal-windows-051",
    "platform": "windows",
    "group": "基础与导航",
    "groupId": "nav",
    "prompt": "查看当前 PowerShell 会话执行过的命令，用哪条？（变式 3）",
    "options": [
      "Get-EventLog",
      "Get-Command",
      "Get-History",
      "history"
    ],
    "answer": 2,
    "explain": "Get-History 返回当前会话的命令历史；Get-Command 查命令本身，Get-EventLog 查事件日志。"
  },
  {
    "id": "z146-terminal-windows-052",
    "platform": "windows",
    "group": "文件与目录",
    "groupId": "file",
    "prompt": "读取单个 report.txt 的长度和修改时间，用哪条？（变式 3）",
    "options": [
      "Get-ChildItem .\\report.txt",
      "Get-Item .\\report.txt",
      "Get-Content .\\report.txt",
      "Select-String .\\report.txt"
    ],
    "answer": 1,
    "explain": "Get-Item 返回单个文件对象及属性；Get-ChildItem 适合批量枚举，Get-Content 读内容，Select-String 做文本匹配。"
  },
  {
    "id": "z146-terminal-windows-053",
    "platform": "windows",
    "group": "查看与文本",
    "groupId": "view",
    "prompt": "只显示前 5 个进程的 Name 和 CPU，用哪条？（变式 3）",
    "options": [
      "Get-Process | Measure-Object CPU",
      "Get-Process | Format-List Name,CPU",
      "Get-Process | Select-Object -First 5 Name,CPU",
      "Get-Process | Where-Object { $_.CPU -gt 0 }"
    ],
    "answer": 2,
    "explain": "Select-Object -First 5 Name,CPU 只保留前五项和两个属性；Where-Object 过滤，Format-List 全量展示，Measure-Object 做统计。"
  },
  {
    "id": "z146-terminal-windows-054",
    "platform": "windows",
    "group": "权限与账号",
    "groupId": "perm",
    "prompt": "列出本机所有本地用户组，用哪条？（变式 3）",
    "options": [
      "Get-ADGroup",
      "Get-LocalGroup",
      "Get-LocalUser",
      "whoami /groups"
    ],
    "answer": 1,
    "explain": "Get-LocalGroup 列出本地组；Get-LocalUser 列用户，Get-ADGroup 面向域，whoami /groups 只显示当前用户所属组。"
  },
  {
    "id": "z146-terminal-windows-055",
    "platform": "windows",
    "group": "进程与系统",
    "groupId": "proc",
    "prompt": "脚本启动 notepad 后，想等它退出再继续，用哪条？（变式 3）",
    "options": [
      "Get-Process notepad",
      "Stop-Process -Name notepad",
      "Start-Process notepad",
      "Wait-Process -Name notepad"
    ],
    "answer": 3,
    "explain": "Wait-Process 会阻塞到进程退出；Stop-Process 结束进程，Start-Process 只启动，Get-Process 只查看。"
  },
  {
    "id": "z146-terminal-windows-056",
    "platform": "windows",
    "group": "网络与远程",
    "groupId": "net",
    "prompt": "用 PowerShell 向 example.com 发 4 次连通性测试，用哪条？（变式 3）",
    "options": [
      "Test-NetConnection example.com",
      "ping example.com -n 4",
      "Test-Connection example.com -Count 4",
      "Resolve-DnsName example.com"
    ],
    "answer": 2,
    "explain": "Test-Connection 是 PowerShell 的 ping 封装，-Count 指定次数；ping.exe 也能用，但不是 PowerShell 命令。"
  },
  {
    "id": "z146-terminal-windows-057",
    "platform": "windows",
    "group": "开发与版本控制",
    "groupId": "dev",
    "prompt": "查看已安装的 .NET SDK、运行时和架构，用哪条？（变式 3）",
    "options": [
      "dotnet --info",
      "dotnet --list-sdks",
      "msbuild -version",
      "nuget --version"
    ],
    "answer": 0,
    "explain": "dotnet --info 汇总 SDK、运行时和环境；--list-sdks 只列 SDK，nuget 和 msbuild 是另外的工具。"
  },
  {
    "id": "z146-terminal-windows-058",
    "platform": "windows",
    "group": "包管理与运行时",
    "groupId": "pkg",
    "prompt": "搜索 NuGet 源中的 Newtonsoft.Json 包，用哪条？（变式 3）",
    "options": [
      "dotnet list package",
      "nuget sources",
      "nuget install Newtonsoft.Json",
      "nuget list Newtonsoft.Json"
    ],
    "answer": 3,
    "explain": "nuget list 搜索包和版本；dotnet list package 看项目已引用包，install 直接安装，sources 管源地址。"
  },
  {
    "id": "z146-terminal-windows-059",
    "platform": "windows",
    "group": "磁盘与归档",
    "groupId": "disk",
    "prompt": "把 E: 盘格式化为 exFAT（会清空数据），用哪条？（变式 3）",
    "options": [
      "Format-Volume -DriveLetter E -FileSystem exFAT",
      "New-Volume -DriveLetter E -FileSystem exFAT",
      "Optimize-Volume -DriveLetter E",
      "Clear-Disk -Number 1"
    ],
    "answer": 0,
    "explain": "Format-Volume 对现有卷做格式化；Clear-Disk 清分区表，New-Volume 创建新卷，Optimize-Volume 只做优化。执行前必须确认盘符并备份。"
  },
  {
    "id": "z146-terminal-windows-060",
    "platform": "windows",
    "group": "安全与加密",
    "groupId": "sec",
    "prompt": "把明文 P@ssw0rd 转成 SecureString 供凭据对象使用，用哪条？（变式 3）",
    "options": [
      "Read-Host -AsSecureString",
      "ConvertTo-SecureString 'P@ssw0rd' -AsPlainText -Force",
      "Protect-CmsMessage",
      "Get-Credential"
    ],
    "answer": 1,
    "explain": "ConvertTo-SecureString 把已知明文转成 SecureString；Read-Host 从输入读取，Get-Credential 弹窗，Protect-CmsMessage 做 CMS 加密。"
  },
  {
    "id": "z146-terminal-windows-061",
    "platform": "windows",
    "group": "容器与云",
    "groupId": "container",
    "prompt": "列出 Podman 中包括已停止在内的所有容器，用哪条？（变式 3）",
    "options": [
      "podman images",
      "docker ps",
      "kubectl get pods",
      "podman ps -a"
    ],
    "answer": 3,
    "explain": "podman ps -a 显示所有容器；docker ps 默认只看运行中，images 看镜像，kubectl 面向 Kubernetes。"
  },
  {
    "id": "z146-terminal-windows-062",
    "platform": "windows",
    "group": "多媒体与文档",
    "groupId": "media",
    "prompt": "用 FFmpeg 自带播放器快速预览 demo.mp4，用哪条？（变式 3）",
    "options": [
      "mpv --no-video .\\demo.mp4",
      "ffplay .\\demo.mp4",
      "ffmpeg -i .\\demo.mp4",
      "vlc --headless .\\demo.mp4"
    ],
    "answer": 1,
    "explain": "ffplay 是 FFmpeg 套件中的播放器；ffmpeg -i 只探测信息，vlc 和 mpv 是另外的播放器，不是 FFmpeg 自带。"
  },
  {
    "id": "z146-terminal-windows-063",
    "platform": "windows",
    "group": "平台专属",
    "groupId": "os",
    "prompt": "查看最近安装的 Windows 补丁，按安装时间倒序，用哪条？（变式 3）",
    "options": [
      "Get-HotFix",
      "Get-HotFix | Sort-Object InstalledOn -Descending",
      "Get-WinEvent -LogName System",
      "Get-ComputerInfo"
    ],
    "answer": 1,
    "explain": "Get-HotFix 取补丁列表，再按 InstalledOn 倒序才能看最近的；Get-WinEvent 和 Get-ComputerInfo 不专门列补丁。"
  },
  {
    "id": "z146-terminal-windows-064",
    "platform": "windows",
    "group": "别名与符号",
    "groupId": "alias",
    "prompt": "查看 ll 这个 PowerShell 别名实际指向哪条命令，用哪条？（变式 3）",
    "options": [
      "Get-History ll",
      "where.exe ll",
      "Get-Alias ll",
      "Get-Command ll"
    ],
    "answer": 2,
    "explain": "Get-Alias 专门查询别名定义；Get-Command 查命令，where.exe 只找可执行文件，Get-History 看历史。"
  },
  {
    "id": "z146-terminal-windows-065",
    "platform": "windows",
    "group": "其他工具",
    "groupId": "other",
    "prompt": "用记事本打开当前目录的 notes.txt，用哪条？（变式 3）",
    "options": [
      "notepad .\\notes.txt",
      "start .\\notes.txt",
      "type .\\notes.txt",
      "edit .\\notes.txt"
    ],
    "answer": 0,
    "explain": "notepad 路径 会直接用记事本打开；start 用默认关联程序，type 在终端打印内容，edit 不是 Windows 默认命令。"
  },
  {
    "id": "z146-terminal-windows-066",
    "platform": "windows",
    "group": "基础与导航",
    "groupId": "nav",
    "prompt": "PowerShell 中返回当前工作目录对象的 cmdlet 是哪条？（变式 3）",
    "options": [
      "Get-ChildItem",
      "Get-Location",
      "Set-Location",
      "Resolve-Path"
    ],
    "answer": 1,
    "explain": "Get-Location 返回当前目录对象；Set-Location 是切换目录，Resolve-Path 解析路径。"
  },
  {
    "id": "z146-terminal-windows-067",
    "platform": "windows",
    "group": "文件与目录",
    "groupId": "file",
    "prompt": "递归查找当前目录下所有 .log 文件，用哪条？（变式 3）",
    "options": [
      "Select-String *.log",
      "Get-ChildItem *.log",
      "Get-ChildItem -Recurse -Filter *.log",
      "Copy-Item *.log"
    ],
    "answer": 2,
    "explain": "Get-ChildItem -Recurse -Filter 会进入子目录并按扩展名过滤；不带 -Recurse 只看当前层。"
  },
  {
    "id": "z146-terminal-windows-068",
    "platform": "windows",
    "group": "查看与文本",
    "groupId": "view",
    "prompt": "只查看 app.log 的最后 20 行，用哪条？（变式 3）",
    "options": [
      "Set-Content app.log -Tail 20",
      "Get-Content app.log -Head 20",
      "Get-Content app.log -Tail 20",
      "Out-File app.log -Tail 20"
    ],
    "answer": 2,
    "explain": "Get-Content -Tail 20 读取末尾 20 行；-Head 读开头，Set-Content/Out-File 是写入。"
  },
  {
    "id": "z146-terminal-windows-069",
    "platform": "windows",
    "group": "权限与账号",
    "groupId": "perm",
    "prompt": "查看文件或目录当前的 ACL 权限，用哪条？（变式 3）",
    "options": [
      "icacls .\\data /grant Everyone:F",
      "Get-Acl .\\data",
      "Set-Acl .\\data",
      "Get-Item .\\data"
    ],
    "answer": 1,
    "explain": "Get-Acl 读取访问控制列表；Set-Acl 是写入，icacls /grant 会修改权限。"
  },
  {
    "id": "z146-terminal-windows-070",
    "platform": "windows",
    "group": "进程与系统",
    "groupId": "proc",
    "prompt": "按进程名停止所有 notepad 进程，用哪条？（变式 3）",
    "options": [
      "Get-Process notepad",
      "Stop-Process -Name notepad",
      "Start-Process notepad",
      "Wait-Process notepad"
    ],
    "answer": 1,
    "explain": "Stop-Process -Name 按名称终止进程；Get-Process 只查看，Start-Process 是启动。"
  },
  {
    "id": "z146-terminal-windows-071",
    "platform": "windows",
    "group": "网络与远程",
    "groupId": "net",
    "prompt": "测试到 example.com 的 443 端口是否可连接，用哪条？（变式 3）",
    "options": [
      "Resolve-DnsName example.com",
      "Test-Connection example.com",
      "Test-NetConnection example.com -Port 443",
      "Get-NetTCPConnection -RemotePort 443"
    ],
    "answer": 2,
    "explain": "Test-NetConnection -Port 会发起 TCP 连接测试；Test-Connection 只做 ICMP ping。"
  },
  {
    "id": "z146-terminal-windows-072",
    "platform": "windows",
    "group": "开发与版本控制",
    "groupId": "dev",
    "prompt": "列出本机安装的 .NET SDK 版本，用哪条？（变式 3）",
    "options": [
      "dotnet build",
      "dotnet --info",
      "dotnet --list-sdks",
      "nuget list"
    ],
    "answer": 2,
    "explain": "dotnet --list-sdks 专门列出 SDK；--info 显示整体环境信息，包含但不限于 SDK 列表。"
  },
  {
    "id": "z146-terminal-windows-073",
    "platform": "windows",
    "group": "包管理与运行时",
    "groupId": "pkg",
    "prompt": "用 winget 查看本机已安装的软件，用哪条？（变式 3）",
    "options": [
      "winget install",
      "winget search",
      "winget list",
      "Get-Package"
    ],
    "answer": 2,
    "explain": "winget list 列出已安装；winget search 搜索源，install 安装，Get-Package 属于 PackageManagement。"
  },
  {
    "id": "z146-terminal-windows-074",
    "platform": "windows",
    "group": "磁盘与归档",
    "groupId": "disk",
    "prompt": "查看所有卷的剩余空间和文件系统类型，用哪条？（变式 3）",
    "options": [
      "Get-Volume",
      "Get-Disk",
      "Get-Partition",
      "Format-Volume"
    ],
    "answer": 0,
    "explain": "Get-Volume 返回卷的空间、文件系统和健康状态；Get-Disk/Get-Partition 更偏底层结构。"
  },
  {
    "id": "z146-terminal-windows-075",
    "platform": "windows",
    "group": "安全与加密",
    "groupId": "sec",
    "prompt": "把当前用户证书存储中的一张证书导出为文件，用哪条？（变式 3）",
    "options": [
      "New-SelfSignedCertificate -DnsName example.com",
      "Export-Certificate -Cert $cert -FilePath out.cer",
      "Import-Certificate -FilePath out.cer",
      "Get-Credential"
    ],
    "answer": 1,
    "explain": "Export-Certificate 负责导出；Import 是导入，New-SelfSignedCertificate 是新建自签名证书。"
  },
  {
    "id": "z146-terminal-windows-076",
    "platform": "windows",
    "group": "基础与导航",
    "groupId": "nav",
    "prompt": "查看当前 PowerShell 会话执行过的命令，用哪条？（变式 4）",
    "options": [
      "Get-Command",
      "Get-EventLog",
      "history",
      "Get-History"
    ],
    "answer": 3,
    "explain": "Get-History 返回当前会话的命令历史；Get-Command 查命令本身，Get-EventLog 查事件日志。"
  },
  {
    "id": "z146-terminal-windows-077",
    "platform": "windows",
    "group": "文件与目录",
    "groupId": "file",
    "prompt": "读取单个 report.txt 的长度和修改时间，用哪条？（变式 4）",
    "options": [
      "Select-String .\\report.txt",
      "Get-ChildItem .\\report.txt",
      "Get-Content .\\report.txt",
      "Get-Item .\\report.txt"
    ],
    "answer": 3,
    "explain": "Get-Item 返回单个文件对象及属性；Get-ChildItem 适合批量枚举，Get-Content 读内容，Select-String 做文本匹配。"
  },
  {
    "id": "z146-terminal-windows-078",
    "platform": "windows",
    "group": "查看与文本",
    "groupId": "view",
    "prompt": "只显示前 5 个进程的 Name 和 CPU，用哪条？（变式 4）",
    "options": [
      "Get-Process | Measure-Object CPU",
      "Get-Process | Format-List Name,CPU",
      "Get-Process | Where-Object { $_.CPU -gt 0 }",
      "Get-Process | Select-Object -First 5 Name,CPU"
    ],
    "answer": 3,
    "explain": "Select-Object -First 5 Name,CPU 只保留前五项和两个属性；Where-Object 过滤，Format-List 全量展示，Measure-Object 做统计。"
  },
  {
    "id": "z146-terminal-windows-079",
    "platform": "windows",
    "group": "权限与账号",
    "groupId": "perm",
    "prompt": "列出本机所有本地用户组，用哪条？（变式 4）",
    "options": [
      "Get-ADGroup",
      "whoami /groups",
      "Get-LocalUser",
      "Get-LocalGroup"
    ],
    "answer": 3,
    "explain": "Get-LocalGroup 列出本地组；Get-LocalUser 列用户，Get-ADGroup 面向域，whoami /groups 只显示当前用户所属组。"
  },
  {
    "id": "z146-terminal-windows-080",
    "platform": "windows",
    "group": "进程与系统",
    "groupId": "proc",
    "prompt": "脚本启动 notepad 后，想等它退出再继续，用哪条？（变式 4）",
    "options": [
      "Stop-Process -Name notepad",
      "Wait-Process -Name notepad",
      "Get-Process notepad",
      "Start-Process notepad"
    ],
    "answer": 1,
    "explain": "Wait-Process 会阻塞到进程退出；Stop-Process 结束进程，Start-Process 只启动，Get-Process 只查看。"
  },
  {
    "id": "z146-terminal-windows-081",
    "platform": "windows",
    "group": "网络与远程",
    "groupId": "net",
    "prompt": "用 PowerShell 向 example.com 发 4 次连通性测试，用哪条？（变式 4）",
    "options": [
      "Test-NetConnection example.com",
      "Resolve-DnsName example.com",
      "Test-Connection example.com -Count 4",
      "ping example.com -n 4"
    ],
    "answer": 2,
    "explain": "Test-Connection 是 PowerShell 的 ping 封装，-Count 指定次数；ping.exe 也能用，但不是 PowerShell 命令。"
  },
  {
    "id": "z146-terminal-windows-082",
    "platform": "windows",
    "group": "开发与版本控制",
    "groupId": "dev",
    "prompt": "查看已安装的 .NET SDK、运行时和架构，用哪条？（变式 4）",
    "options": [
      "dotnet --info",
      "nuget --version",
      "msbuild -version",
      "dotnet --list-sdks"
    ],
    "answer": 0,
    "explain": "dotnet --info 汇总 SDK、运行时和环境；--list-sdks 只列 SDK，nuget 和 msbuild 是另外的工具。"
  },
  {
    "id": "z146-terminal-windows-083",
    "platform": "windows",
    "group": "包管理与运行时",
    "groupId": "pkg",
    "prompt": "搜索 NuGet 源中的 Newtonsoft.Json 包，用哪条？（变式 4）",
    "options": [
      "nuget list Newtonsoft.Json",
      "nuget install Newtonsoft.Json",
      "nuget sources",
      "dotnet list package"
    ],
    "answer": 0,
    "explain": "nuget list 搜索包和版本；dotnet list package 看项目已引用包，install 直接安装，sources 管源地址。"
  },
  {
    "id": "z146-terminal-windows-084",
    "platform": "windows",
    "group": "磁盘与归档",
    "groupId": "disk",
    "prompt": "把 E: 盘格式化为 exFAT（会清空数据），用哪条？（变式 4）",
    "options": [
      "Format-Volume -DriveLetter E -FileSystem exFAT",
      "New-Volume -DriveLetter E -FileSystem exFAT",
      "Clear-Disk -Number 1",
      "Optimize-Volume -DriveLetter E"
    ],
    "answer": 0,
    "explain": "Format-Volume 对现有卷做格式化；Clear-Disk 清分区表，New-Volume 创建新卷，Optimize-Volume 只做优化。执行前必须确认盘符并备份。"
  },
  {
    "id": "z146-terminal-windows-085",
    "platform": "windows",
    "group": "安全与加密",
    "groupId": "sec",
    "prompt": "把明文 P@ssw0rd 转成 SecureString 供凭据对象使用，用哪条？（变式 4）",
    "options": [
      "ConvertTo-SecureString 'P@ssw0rd' -AsPlainText -Force",
      "Get-Credential",
      "Read-Host -AsSecureString",
      "Protect-CmsMessage"
    ],
    "answer": 0,
    "explain": "ConvertTo-SecureString 把已知明文转成 SecureString；Read-Host 从输入读取，Get-Credential 弹窗，Protect-CmsMessage 做 CMS 加密。"
  },
  {
    "id": "z146-terminal-windows-086",
    "platform": "windows",
    "group": "容器与云",
    "groupId": "container",
    "prompt": "列出 Podman 中包括已停止在内的所有容器，用哪条？（变式 4）",
    "options": [
      "docker ps",
      "podman ps -a",
      "podman images",
      "kubectl get pods"
    ],
    "answer": 1,
    "explain": "podman ps -a 显示所有容器；docker ps 默认只看运行中，images 看镜像，kubectl 面向 Kubernetes。"
  },
  {
    "id": "z146-terminal-windows-087",
    "platform": "windows",
    "group": "多媒体与文档",
    "groupId": "media",
    "prompt": "用 FFmpeg 自带播放器快速预览 demo.mp4，用哪条？（变式 4）",
    "options": [
      "ffmpeg -i .\\demo.mp4",
      "mpv --no-video .\\demo.mp4",
      "vlc --headless .\\demo.mp4",
      "ffplay .\\demo.mp4"
    ],
    "answer": 3,
    "explain": "ffplay 是 FFmpeg 套件中的播放器；ffmpeg -i 只探测信息，vlc 和 mpv 是另外的播放器，不是 FFmpeg 自带。"
  },
  {
    "id": "z146-terminal-windows-088",
    "platform": "windows",
    "group": "平台专属",
    "groupId": "os",
    "prompt": "查看最近安装的 Windows 补丁，按安装时间倒序，用哪条？（变式 4）",
    "options": [
      "Get-ComputerInfo",
      "Get-HotFix",
      "Get-WinEvent -LogName System",
      "Get-HotFix | Sort-Object InstalledOn -Descending"
    ],
    "answer": 3,
    "explain": "Get-HotFix 取补丁列表，再按 InstalledOn 倒序才能看最近的；Get-WinEvent 和 Get-ComputerInfo 不专门列补丁。"
  },
  {
    "id": "z146-terminal-windows-089",
    "platform": "windows",
    "group": "别名与符号",
    "groupId": "alias",
    "prompt": "查看 ll 这个 PowerShell 别名实际指向哪条命令，用哪条？（变式 4）",
    "options": [
      "where.exe ll",
      "Get-History ll",
      "Get-Command ll",
      "Get-Alias ll"
    ],
    "answer": 3,
    "explain": "Get-Alias 专门查询别名定义；Get-Command 查命令，where.exe 只找可执行文件，Get-History 看历史。"
  },
  {
    "id": "z146-terminal-windows-090",
    "platform": "windows",
    "group": "其他工具",
    "groupId": "other",
    "prompt": "用记事本打开当前目录的 notes.txt，用哪条？（变式 4）",
    "options": [
      "edit .\\notes.txt",
      "notepad .\\notes.txt",
      "type .\\notes.txt",
      "start .\\notes.txt"
    ],
    "answer": 1,
    "explain": "notepad 路径 会直接用记事本打开；start 用默认关联程序，type 在终端打印内容，edit 不是 Windows 默认命令。"
  },
  {
    "id": "z146-terminal-windows-091",
    "platform": "windows",
    "group": "基础与导航",
    "groupId": "nav",
    "prompt": "PowerShell 中返回当前工作目录对象的 cmdlet 是哪条？（变式 4）",
    "options": [
      "Get-Location",
      "Resolve-Path",
      "Set-Location",
      "Get-ChildItem"
    ],
    "answer": 0,
    "explain": "Get-Location 返回当前目录对象；Set-Location 是切换目录，Resolve-Path 解析路径。"
  },
  {
    "id": "z146-terminal-windows-092",
    "platform": "windows",
    "group": "文件与目录",
    "groupId": "file",
    "prompt": "递归查找当前目录下所有 .log 文件，用哪条？（变式 4）",
    "options": [
      "Get-ChildItem *.log",
      "Copy-Item *.log",
      "Get-ChildItem -Recurse -Filter *.log",
      "Select-String *.log"
    ],
    "answer": 2,
    "explain": "Get-ChildItem -Recurse -Filter 会进入子目录并按扩展名过滤；不带 -Recurse 只看当前层。"
  },
  {
    "id": "z146-terminal-windows-093",
    "platform": "windows",
    "group": "查看与文本",
    "groupId": "view",
    "prompt": "只查看 app.log 的最后 20 行，用哪条？（变式 4）",
    "options": [
      "Get-Content app.log -Head 20",
      "Out-File app.log -Tail 20",
      "Get-Content app.log -Tail 20",
      "Set-Content app.log -Tail 20"
    ],
    "answer": 2,
    "explain": "Get-Content -Tail 20 读取末尾 20 行；-Head 读开头，Set-Content/Out-File 是写入。"
  },
  {
    "id": "z146-terminal-windows-094",
    "platform": "windows",
    "group": "权限与账号",
    "groupId": "perm",
    "prompt": "查看文件或目录当前的 ACL 权限，用哪条？（变式 4）",
    "options": [
      "Get-Acl .\\data",
      "Get-Item .\\data",
      "Set-Acl .\\data",
      "icacls .\\data /grant Everyone:F"
    ],
    "answer": 0,
    "explain": "Get-Acl 读取访问控制列表；Set-Acl 是写入，icacls /grant 会修改权限。"
  },
  {
    "id": "z146-terminal-windows-095",
    "platform": "windows",
    "group": "进程与系统",
    "groupId": "proc",
    "prompt": "按进程名停止所有 notepad 进程，用哪条？（变式 4）",
    "options": [
      "Stop-Process -Name notepad",
      "Wait-Process notepad",
      "Start-Process notepad",
      "Get-Process notepad"
    ],
    "answer": 0,
    "explain": "Stop-Process -Name 按名称终止进程；Get-Process 只查看，Start-Process 是启动。"
  },
  {
    "id": "z146-terminal-windows-096",
    "platform": "windows",
    "group": "网络与远程",
    "groupId": "net",
    "prompt": "测试到 example.com 的 443 端口是否可连接，用哪条？（变式 4）",
    "options": [
      "Test-Connection example.com",
      "Get-NetTCPConnection -RemotePort 443",
      "Test-NetConnection example.com -Port 443",
      "Resolve-DnsName example.com"
    ],
    "answer": 2,
    "explain": "Test-NetConnection -Port 会发起 TCP 连接测试；Test-Connection 只做 ICMP ping。"
  },
  {
    "id": "z146-terminal-windows-097",
    "platform": "windows",
    "group": "开发与版本控制",
    "groupId": "dev",
    "prompt": "列出本机安装的 .NET SDK 版本，用哪条？（变式 4）",
    "options": [
      "dotnet --info",
      "nuget list",
      "dotnet --list-sdks",
      "dotnet build"
    ],
    "answer": 2,
    "explain": "dotnet --list-sdks 专门列出 SDK；--info 显示整体环境信息，包含但不限于 SDK 列表。"
  },
  {
    "id": "z146-terminal-windows-098",
    "platform": "windows",
    "group": "包管理与运行时",
    "groupId": "pkg",
    "prompt": "用 winget 查看本机已安装的软件，用哪条？（变式 4）",
    "options": [
      "winget search",
      "Get-Package",
      "winget list",
      "winget install"
    ],
    "answer": 2,
    "explain": "winget list 列出已安装；winget search 搜索源，install 安装，Get-Package 属于 PackageManagement。"
  },
  {
    "id": "z146-terminal-windows-099",
    "platform": "windows",
    "group": "磁盘与归档",
    "groupId": "disk",
    "prompt": "查看所有卷的剩余空间和文件系统类型，用哪条？（变式 4）",
    "options": [
      "Get-Disk",
      "Format-Volume",
      "Get-Partition",
      "Get-Volume"
    ],
    "answer": 3,
    "explain": "Get-Volume 返回卷的空间、文件系统和健康状态；Get-Disk/Get-Partition 更偏底层结构。"
  },
  {
    "id": "z146-terminal-windows-100",
    "platform": "windows",
    "group": "安全与加密",
    "groupId": "sec",
    "prompt": "把当前用户证书存储中的一张证书导出为文件，用哪条？（变式 4）",
    "options": [
      "Export-Certificate -Cert $cert -FilePath out.cer",
      "Get-Credential",
      "Import-Certificate -FilePath out.cer",
      "New-SelfSignedCertificate -DnsName example.com"
    ],
    "answer": 0,
    "explain": "Export-Certificate 负责导出；Import 是导入，New-SelfSignedCertificate 是新建自签名证书。"
  },
  {
    "id": "z146-terminal-windows-101",
    "platform": "windows",
    "group": "基础与导航",
    "groupId": "nav",
    "prompt": "查看当前 PowerShell 会话执行过的命令，用哪条？（变式 5）",
    "options": [
      "Get-History",
      "Get-Command",
      "history",
      "Get-EventLog"
    ],
    "answer": 0,
    "explain": "Get-History 返回当前会话的命令历史；Get-Command 查命令本身，Get-EventLog 查事件日志。"
  },
  {
    "id": "z146-terminal-windows-102",
    "platform": "windows",
    "group": "文件与目录",
    "groupId": "file",
    "prompt": "读取单个 report.txt 的长度和修改时间，用哪条？（变式 5）",
    "options": [
      "Get-Item .\\report.txt",
      "Select-String .\\report.txt",
      "Get-ChildItem .\\report.txt",
      "Get-Content .\\report.txt"
    ],
    "answer": 0,
    "explain": "Get-Item 返回单个文件对象及属性；Get-ChildItem 适合批量枚举，Get-Content 读内容，Select-String 做文本匹配。"
  },
  {
    "id": "z146-terminal-windows-103",
    "platform": "windows",
    "group": "查看与文本",
    "groupId": "view",
    "prompt": "只显示前 5 个进程的 Name 和 CPU，用哪条？（变式 5）",
    "options": [
      "Get-Process | Where-Object { $_.CPU -gt 0 }",
      "Get-Process | Select-Object -First 5 Name,CPU",
      "Get-Process | Measure-Object CPU",
      "Get-Process | Format-List Name,CPU"
    ],
    "answer": 1,
    "explain": "Select-Object -First 5 Name,CPU 只保留前五项和两个属性；Where-Object 过滤，Format-List 全量展示，Measure-Object 做统计。"
  },
  {
    "id": "z146-terminal-windows-104",
    "platform": "windows",
    "group": "权限与账号",
    "groupId": "perm",
    "prompt": "列出本机所有本地用户组，用哪条？（变式 5）",
    "options": [
      "Get-LocalUser",
      "whoami /groups",
      "Get-LocalGroup",
      "Get-ADGroup"
    ],
    "answer": 2,
    "explain": "Get-LocalGroup 列出本地组；Get-LocalUser 列用户，Get-ADGroup 面向域，whoami /groups 只显示当前用户所属组。"
  },
  {
    "id": "z146-terminal-windows-105",
    "platform": "windows",
    "group": "进程与系统",
    "groupId": "proc",
    "prompt": "脚本启动 notepad 后，想等它退出再继续，用哪条？（变式 5）",
    "options": [
      "Wait-Process -Name notepad",
      "Get-Process notepad",
      "Stop-Process -Name notepad",
      "Start-Process notepad"
    ],
    "answer": 0,
    "explain": "Wait-Process 会阻塞到进程退出；Stop-Process 结束进程，Start-Process 只启动，Get-Process 只查看。"
  },
  {
    "id": "z146-terminal-windows-106",
    "platform": "windows",
    "group": "网络与远程",
    "groupId": "net",
    "prompt": "用 PowerShell 向 example.com 发 4 次连通性测试，用哪条？（变式 5）",
    "options": [
      "Test-Connection example.com -Count 4",
      "Resolve-DnsName example.com",
      "ping example.com -n 4",
      "Test-NetConnection example.com"
    ],
    "answer": 0,
    "explain": "Test-Connection 是 PowerShell 的 ping 封装，-Count 指定次数；ping.exe 也能用，但不是 PowerShell 命令。"
  },
  {
    "id": "z146-terminal-windows-107",
    "platform": "windows",
    "group": "开发与版本控制",
    "groupId": "dev",
    "prompt": "查看已安装的 .NET SDK、运行时和架构，用哪条？（变式 5）",
    "options": [
      "nuget --version",
      "dotnet --info",
      "msbuild -version",
      "dotnet --list-sdks"
    ],
    "answer": 1,
    "explain": "dotnet --info 汇总 SDK、运行时和环境；--list-sdks 只列 SDK，nuget 和 msbuild 是另外的工具。"
  },
  {
    "id": "z146-terminal-windows-108",
    "platform": "windows",
    "group": "包管理与运行时",
    "groupId": "pkg",
    "prompt": "搜索 NuGet 源中的 Newtonsoft.Json 包，用哪条？（变式 5）",
    "options": [
      "nuget list Newtonsoft.Json",
      "dotnet list package",
      "nuget install Newtonsoft.Json",
      "nuget sources"
    ],
    "answer": 0,
    "explain": "nuget list 搜索包和版本；dotnet list package 看项目已引用包，install 直接安装，sources 管源地址。"
  },
  {
    "id": "z146-terminal-windows-109",
    "platform": "windows",
    "group": "磁盘与归档",
    "groupId": "disk",
    "prompt": "把 E: 盘格式化为 exFAT（会清空数据），用哪条？（变式 5）",
    "options": [
      "Clear-Disk -Number 1",
      "Optimize-Volume -DriveLetter E",
      "Format-Volume -DriveLetter E -FileSystem exFAT",
      "New-Volume -DriveLetter E -FileSystem exFAT"
    ],
    "answer": 2,
    "explain": "Format-Volume 对现有卷做格式化；Clear-Disk 清分区表，New-Volume 创建新卷，Optimize-Volume 只做优化。执行前必须确认盘符并备份。"
  },
  {
    "id": "z146-terminal-windows-110",
    "platform": "windows",
    "group": "安全与加密",
    "groupId": "sec",
    "prompt": "把明文 P@ssw0rd 转成 SecureString 供凭据对象使用，用哪条？（变式 5）",
    "options": [
      "Get-Credential",
      "Protect-CmsMessage",
      "ConvertTo-SecureString 'P@ssw0rd' -AsPlainText -Force",
      "Read-Host -AsSecureString"
    ],
    "answer": 2,
    "explain": "ConvertTo-SecureString 把已知明文转成 SecureString；Read-Host 从输入读取，Get-Credential 弹窗，Protect-CmsMessage 做 CMS 加密。"
  },
  {
    "id": "z146-terminal-windows-111",
    "platform": "windows",
    "group": "容器与云",
    "groupId": "container",
    "prompt": "列出 Podman 中包括已停止在内的所有容器，用哪条？（变式 5）",
    "options": [
      "podman ps -a",
      "kubectl get pods",
      "docker ps",
      "podman images"
    ],
    "answer": 0,
    "explain": "podman ps -a 显示所有容器；docker ps 默认只看运行中，images 看镜像，kubectl 面向 Kubernetes。"
  },
  {
    "id": "z146-terminal-windows-112",
    "platform": "windows",
    "group": "多媒体与文档",
    "groupId": "media",
    "prompt": "用 FFmpeg 自带播放器快速预览 demo.mp4，用哪条？（变式 5）",
    "options": [
      "ffmpeg -i .\\demo.mp4",
      "mpv --no-video .\\demo.mp4",
      "vlc --headless .\\demo.mp4",
      "ffplay .\\demo.mp4"
    ],
    "answer": 3,
    "explain": "ffplay 是 FFmpeg 套件中的播放器；ffmpeg -i 只探测信息，vlc 和 mpv 是另外的播放器，不是 FFmpeg 自带。"
  },
  {
    "id": "z146-terminal-windows-113",
    "platform": "windows",
    "group": "平台专属",
    "groupId": "os",
    "prompt": "查看最近安装的 Windows 补丁，按安装时间倒序，用哪条？（变式 5）",
    "options": [
      "Get-HotFix | Sort-Object InstalledOn -Descending",
      "Get-ComputerInfo",
      "Get-HotFix",
      "Get-WinEvent -LogName System"
    ],
    "answer": 0,
    "explain": "Get-HotFix 取补丁列表，再按 InstalledOn 倒序才能看最近的；Get-WinEvent 和 Get-ComputerInfo 不专门列补丁。"
  },
  {
    "id": "z146-terminal-windows-114",
    "platform": "windows",
    "group": "别名与符号",
    "groupId": "alias",
    "prompt": "查看 ll 这个 PowerShell 别名实际指向哪条命令，用哪条？（变式 5）",
    "options": [
      "Get-Alias ll",
      "where.exe ll",
      "Get-Command ll",
      "Get-History ll"
    ],
    "answer": 0,
    "explain": "Get-Alias 专门查询别名定义；Get-Command 查命令，where.exe 只找可执行文件，Get-History 看历史。"
  },
  {
    "id": "z146-terminal-windows-115",
    "platform": "windows",
    "group": "其他工具",
    "groupId": "other",
    "prompt": "用记事本打开当前目录的 notes.txt，用哪条？（变式 5）",
    "options": [
      "start .\\notes.txt",
      "edit .\\notes.txt",
      "notepad .\\notes.txt",
      "type .\\notes.txt"
    ],
    "answer": 2,
    "explain": "notepad 路径 会直接用记事本打开；start 用默认关联程序，type 在终端打印内容，edit 不是 Windows 默认命令。"
  },
  {
    "id": "z146-terminal-windows-116",
    "platform": "windows",
    "group": "基础与导航",
    "groupId": "nav",
    "prompt": "PowerShell 中返回当前工作目录对象的 cmdlet 是哪条？（变式 5）",
    "options": [
      "Get-ChildItem",
      "Get-Location",
      "Set-Location",
      "Resolve-Path"
    ],
    "answer": 1,
    "explain": "Get-Location 返回当前目录对象；Set-Location 是切换目录，Resolve-Path 解析路径。"
  },
  {
    "id": "z146-terminal-windows-117",
    "platform": "windows",
    "group": "文件与目录",
    "groupId": "file",
    "prompt": "递归查找当前目录下所有 .log 文件，用哪条？（变式 5）",
    "options": [
      "Select-String *.log",
      "Get-ChildItem *.log",
      "Get-ChildItem -Recurse -Filter *.log",
      "Copy-Item *.log"
    ],
    "answer": 2,
    "explain": "Get-ChildItem -Recurse -Filter 会进入子目录并按扩展名过滤；不带 -Recurse 只看当前层。"
  },
  {
    "id": "z146-terminal-windows-118",
    "platform": "windows",
    "group": "查看与文本",
    "groupId": "view",
    "prompt": "只查看 app.log 的最后 20 行，用哪条？（变式 5）",
    "options": [
      "Set-Content app.log -Tail 20",
      "Get-Content app.log -Head 20",
      "Get-Content app.log -Tail 20",
      "Out-File app.log -Tail 20"
    ],
    "answer": 2,
    "explain": "Get-Content -Tail 20 读取末尾 20 行；-Head 读开头，Set-Content/Out-File 是写入。"
  },
  {
    "id": "z146-terminal-windows-119",
    "platform": "windows",
    "group": "权限与账号",
    "groupId": "perm",
    "prompt": "查看文件或目录当前的 ACL 权限，用哪条？（变式 5）",
    "options": [
      "icacls .\\data /grant Everyone:F",
      "Get-Acl .\\data",
      "Set-Acl .\\data",
      "Get-Item .\\data"
    ],
    "answer": 1,
    "explain": "Get-Acl 读取访问控制列表；Set-Acl 是写入，icacls /grant 会修改权限。"
  },
  {
    "id": "z146-terminal-windows-120",
    "platform": "windows",
    "group": "进程与系统",
    "groupId": "proc",
    "prompt": "按进程名停止所有 notepad 进程，用哪条？（变式 5）",
    "options": [
      "Get-Process notepad",
      "Stop-Process -Name notepad",
      "Start-Process notepad",
      "Wait-Process notepad"
    ],
    "answer": 1,
    "explain": "Stop-Process -Name 按名称终止进程；Get-Process 只查看，Start-Process 是启动。"
  },
  {
    "id": "z146-terminal-windows-121",
    "platform": "windows",
    "group": "网络与远程",
    "groupId": "net",
    "prompt": "测试到 example.com 的 443 端口是否可连接，用哪条？（变式 5）",
    "options": [
      "Resolve-DnsName example.com",
      "Test-Connection example.com",
      "Test-NetConnection example.com -Port 443",
      "Get-NetTCPConnection -RemotePort 443"
    ],
    "answer": 2,
    "explain": "Test-NetConnection -Port 会发起 TCP 连接测试；Test-Connection 只做 ICMP ping。"
  },
  {
    "id": "z146-terminal-windows-122",
    "platform": "windows",
    "group": "开发与版本控制",
    "groupId": "dev",
    "prompt": "列出本机安装的 .NET SDK 版本，用哪条？（变式 5）",
    "options": [
      "dotnet build",
      "dotnet --info",
      "dotnet --list-sdks",
      "nuget list"
    ],
    "answer": 2,
    "explain": "dotnet --list-sdks 专门列出 SDK；--info 显示整体环境信息，包含但不限于 SDK 列表。"
  },
  {
    "id": "z146-terminal-windows-123",
    "platform": "windows",
    "group": "包管理与运行时",
    "groupId": "pkg",
    "prompt": "用 winget 查看本机已安装的软件，用哪条？（变式 5）",
    "options": [
      "winget install",
      "winget search",
      "winget list",
      "Get-Package"
    ],
    "answer": 2,
    "explain": "winget list 列出已安装；winget search 搜索源，install 安装，Get-Package 属于 PackageManagement。"
  },
  {
    "id": "z146-terminal-windows-124",
    "platform": "windows",
    "group": "磁盘与归档",
    "groupId": "disk",
    "prompt": "查看所有卷的剩余空间和文件系统类型，用哪条？（变式 5）",
    "options": [
      "Get-Volume",
      "Get-Disk",
      "Get-Partition",
      "Format-Volume"
    ],
    "answer": 0,
    "explain": "Get-Volume 返回卷的空间、文件系统和健康状态；Get-Disk/Get-Partition 更偏底层结构。"
  },
  {
    "id": "z146-terminal-windows-125",
    "platform": "windows",
    "group": "安全与加密",
    "groupId": "sec",
    "prompt": "把当前用户证书存储中的一张证书导出为文件，用哪条？（变式 5）",
    "options": [
      "New-SelfSignedCertificate -DnsName example.com",
      "Export-Certificate -Cert $cert -FilePath out.cer",
      "Import-Certificate -FilePath out.cer",
      "Get-Credential"
    ],
    "answer": 1,
    "explain": "Export-Certificate 负责导出；Import 是导入，New-SelfSignedCertificate 是新建自签名证书。"
  },
  {
    "id": "z146-terminal-windows-126",
    "platform": "windows",
    "group": "基础与导航",
    "groupId": "nav",
    "prompt": "查看当前 PowerShell 会话执行过的命令，用哪条？（变式 6）",
    "options": [
      "Get-Command",
      "Get-History",
      "Get-EventLog",
      "history"
    ],
    "answer": 1,
    "explain": "Get-History 返回当前会话的命令历史；Get-Command 查命令本身，Get-EventLog 查事件日志。"
  },
  {
    "id": "z146-terminal-windows-127",
    "platform": "windows",
    "group": "文件与目录",
    "groupId": "file",
    "prompt": "读取单个 report.txt 的长度和修改时间，用哪条？（变式 6）",
    "options": [
      "Select-String .\\report.txt",
      "Get-ChildItem .\\report.txt",
      "Get-Item .\\report.txt",
      "Get-Content .\\report.txt"
    ],
    "answer": 2,
    "explain": "Get-Item 返回单个文件对象及属性；Get-ChildItem 适合批量枚举，Get-Content 读内容，Select-String 做文本匹配。"
  },
  {
    "id": "z146-terminal-windows-128",
    "platform": "windows",
    "group": "查看与文本",
    "groupId": "view",
    "prompt": "只显示前 5 个进程的 Name 和 CPU，用哪条？（变式 6）",
    "options": [
      "Get-Process | Where-Object { $_.CPU -gt 0 }",
      "Get-Process | Measure-Object CPU",
      "Get-Process | Select-Object -First 5 Name,CPU",
      "Get-Process | Format-List Name,CPU"
    ],
    "answer": 2,
    "explain": "Select-Object -First 5 Name,CPU 只保留前五项和两个属性；Where-Object 过滤，Format-List 全量展示，Measure-Object 做统计。"
  },
  {
    "id": "z146-terminal-windows-129",
    "platform": "windows",
    "group": "权限与账号",
    "groupId": "perm",
    "prompt": "列出本机所有本地用户组，用哪条？（变式 6）",
    "options": [
      "Get-LocalGroup",
      "Get-LocalUser",
      "Get-ADGroup",
      "whoami /groups"
    ],
    "answer": 0,
    "explain": "Get-LocalGroup 列出本地组；Get-LocalUser 列用户，Get-ADGroup 面向域，whoami /groups 只显示当前用户所属组。"
  },
  {
    "id": "z146-terminal-windows-130",
    "platform": "windows",
    "group": "进程与系统",
    "groupId": "proc",
    "prompt": "脚本启动 notepad 后，想等它退出再继续，用哪条？（变式 6）",
    "options": [
      "Get-Process notepad",
      "Stop-Process -Name notepad",
      "Wait-Process -Name notepad",
      "Start-Process notepad"
    ],
    "answer": 2,
    "explain": "Wait-Process 会阻塞到进程退出；Stop-Process 结束进程，Start-Process 只启动，Get-Process 只查看。"
  },
  {
    "id": "z146-terminal-windows-131",
    "platform": "windows",
    "group": "网络与远程",
    "groupId": "net",
    "prompt": "用 PowerShell 向 example.com 发 4 次连通性测试，用哪条？（变式 6）",
    "options": [
      "ping example.com -n 4",
      "Test-Connection example.com -Count 4",
      "Test-NetConnection example.com",
      "Resolve-DnsName example.com"
    ],
    "answer": 1,
    "explain": "Test-Connection 是 PowerShell 的 ping 封装，-Count 指定次数；ping.exe 也能用，但不是 PowerShell 命令。"
  },
  {
    "id": "z146-terminal-windows-132",
    "platform": "windows",
    "group": "开发与版本控制",
    "groupId": "dev",
    "prompt": "查看已安装的 .NET SDK、运行时和架构，用哪条？（变式 6）",
    "options": [
      "nuget --version",
      "dotnet --list-sdks",
      "dotnet --info",
      "msbuild -version"
    ],
    "answer": 2,
    "explain": "dotnet --info 汇总 SDK、运行时和环境；--list-sdks 只列 SDK，nuget 和 msbuild 是另外的工具。"
  },
  {
    "id": "z146-terminal-windows-133",
    "platform": "windows",
    "group": "包管理与运行时",
    "groupId": "pkg",
    "prompt": "搜索 NuGet 源中的 Newtonsoft.Json 包，用哪条？（变式 6）",
    "options": [
      "nuget install Newtonsoft.Json",
      "dotnet list package",
      "nuget list Newtonsoft.Json",
      "nuget sources"
    ],
    "answer": 2,
    "explain": "nuget list 搜索包和版本；dotnet list package 看项目已引用包，install 直接安装，sources 管源地址。"
  },
  {
    "id": "z146-terminal-windows-134",
    "platform": "windows",
    "group": "磁盘与归档",
    "groupId": "disk",
    "prompt": "把 E: 盘格式化为 exFAT（会清空数据），用哪条？（变式 6）",
    "options": [
      "Clear-Disk -Number 1",
      "Format-Volume -DriveLetter E -FileSystem exFAT",
      "Optimize-Volume -DriveLetter E",
      "New-Volume -DriveLetter E -FileSystem exFAT"
    ],
    "answer": 1,
    "explain": "Format-Volume 对现有卷做格式化；Clear-Disk 清分区表，New-Volume 创建新卷，Optimize-Volume 只做优化。执行前必须确认盘符并备份。"
  },
  {
    "id": "z146-terminal-windows-135",
    "platform": "windows",
    "group": "安全与加密",
    "groupId": "sec",
    "prompt": "把明文 P@ssw0rd 转成 SecureString 供凭据对象使用，用哪条？（变式 6）",
    "options": [
      "Read-Host -AsSecureString",
      "Get-Credential",
      "Protect-CmsMessage",
      "ConvertTo-SecureString 'P@ssw0rd' -AsPlainText -Force"
    ],
    "answer": 3,
    "explain": "ConvertTo-SecureString 把已知明文转成 SecureString；Read-Host 从输入读取，Get-Credential 弹窗，Protect-CmsMessage 做 CMS 加密。"
  },
  {
    "id": "z146-terminal-windows-136",
    "platform": "windows",
    "group": "容器与云",
    "groupId": "container",
    "prompt": "列出 Podman 中包括已停止在内的所有容器，用哪条？（变式 6）",
    "options": [
      "podman images",
      "podman ps -a",
      "kubectl get pods",
      "docker ps"
    ],
    "answer": 1,
    "explain": "podman ps -a 显示所有容器；docker ps 默认只看运行中，images 看镜像，kubectl 面向 Kubernetes。"
  },
  {
    "id": "z146-terminal-windows-137",
    "platform": "windows",
    "group": "多媒体与文档",
    "groupId": "media",
    "prompt": "用 FFmpeg 自带播放器快速预览 demo.mp4，用哪条？（变式 6）",
    "options": [
      "ffplay .\\demo.mp4",
      "vlc --headless .\\demo.mp4",
      "mpv --no-video .\\demo.mp4",
      "ffmpeg -i .\\demo.mp4"
    ],
    "answer": 0,
    "explain": "ffplay 是 FFmpeg 套件中的播放器；ffmpeg -i 只探测信息，vlc 和 mpv 是另外的播放器，不是 FFmpeg 自带。"
  },
  {
    "id": "z146-terminal-windows-138",
    "platform": "windows",
    "group": "平台专属",
    "groupId": "os",
    "prompt": "查看最近安装的 Windows 补丁，按安装时间倒序，用哪条？（变式 6）",
    "options": [
      "Get-ComputerInfo",
      "Get-HotFix",
      "Get-HotFix | Sort-Object InstalledOn -Descending",
      "Get-WinEvent -LogName System"
    ],
    "answer": 2,
    "explain": "Get-HotFix 取补丁列表，再按 InstalledOn 倒序才能看最近的；Get-WinEvent 和 Get-ComputerInfo 不专门列补丁。"
  },
  {
    "id": "z146-terminal-windows-139",
    "platform": "windows",
    "group": "别名与符号",
    "groupId": "alias",
    "prompt": "查看 ll 这个 PowerShell 别名实际指向哪条命令，用哪条？（变式 6）",
    "options": [
      "where.exe ll",
      "Get-Alias ll",
      "Get-History ll",
      "Get-Command ll"
    ],
    "answer": 1,
    "explain": "Get-Alias 专门查询别名定义；Get-Command 查命令，where.exe 只找可执行文件，Get-History 看历史。"
  },
  {
    "id": "z146-terminal-windows-140",
    "platform": "windows",
    "group": "其他工具",
    "groupId": "other",
    "prompt": "用记事本打开当前目录的 notes.txt，用哪条？（变式 6）",
    "options": [
      "edit .\\notes.txt",
      "notepad .\\notes.txt",
      "start .\\notes.txt",
      "type .\\notes.txt"
    ],
    "answer": 1,
    "explain": "notepad 路径 会直接用记事本打开；start 用默认关联程序，type 在终端打印内容，edit 不是 Windows 默认命令。"
  },
  {
    "id": "z146-terminal-windows-141",
    "platform": "windows",
    "group": "基础与导航",
    "groupId": "nav",
    "prompt": "PowerShell 中返回当前工作目录对象的 cmdlet 是哪条？（变式 6）",
    "options": [
      "Get-ChildItem",
      "Get-Location",
      "Resolve-Path",
      "Set-Location"
    ],
    "answer": 1,
    "explain": "Get-Location 返回当前目录对象；Set-Location 是切换目录，Resolve-Path 解析路径。"
  },
  {
    "id": "z146-terminal-windows-142",
    "platform": "windows",
    "group": "文件与目录",
    "groupId": "file",
    "prompt": "递归查找当前目录下所有 .log 文件，用哪条？（变式 6）",
    "options": [
      "Select-String *.log",
      "Get-ChildItem *.log",
      "Copy-Item *.log",
      "Get-ChildItem -Recurse -Filter *.log"
    ],
    "answer": 3,
    "explain": "Get-ChildItem -Recurse -Filter 会进入子目录并按扩展名过滤；不带 -Recurse 只看当前层。"
  },
  {
    "id": "z146-terminal-windows-143",
    "platform": "windows",
    "group": "查看与文本",
    "groupId": "view",
    "prompt": "只查看 app.log 的最后 20 行，用哪条？（变式 6）",
    "options": [
      "Set-Content app.log -Tail 20",
      "Get-Content app.log -Head 20",
      "Out-File app.log -Tail 20",
      "Get-Content app.log -Tail 20"
    ],
    "answer": 3,
    "explain": "Get-Content -Tail 20 读取末尾 20 行；-Head 读开头，Set-Content/Out-File 是写入。"
  },
  {
    "id": "z146-terminal-windows-144",
    "platform": "windows",
    "group": "权限与账号",
    "groupId": "perm",
    "prompt": "查看文件或目录当前的 ACL 权限，用哪条？（变式 6）",
    "options": [
      "icacls .\\data /grant Everyone:F",
      "Get-Acl .\\data",
      "Get-Item .\\data",
      "Set-Acl .\\data"
    ],
    "answer": 1,
    "explain": "Get-Acl 读取访问控制列表；Set-Acl 是写入，icacls /grant 会修改权限。"
  },
  {
    "id": "z146-terminal-windows-145",
    "platform": "windows",
    "group": "进程与系统",
    "groupId": "proc",
    "prompt": "按进程名停止所有 notepad 进程，用哪条？（变式 6）",
    "options": [
      "Get-Process notepad",
      "Stop-Process -Name notepad",
      "Wait-Process notepad",
      "Start-Process notepad"
    ],
    "answer": 1,
    "explain": "Stop-Process -Name 按名称终止进程；Get-Process 只查看，Start-Process 是启动。"
  },
  {
    "id": "z146-terminal-windows-146",
    "platform": "windows",
    "group": "网络与远程",
    "groupId": "net",
    "prompt": "测试到 example.com 的 443 端口是否可连接，用哪条？（变式 6）",
    "options": [
      "Resolve-DnsName example.com",
      "Test-Connection example.com",
      "Get-NetTCPConnection -RemotePort 443",
      "Test-NetConnection example.com -Port 443"
    ],
    "answer": 3,
    "explain": "Test-NetConnection -Port 会发起 TCP 连接测试；Test-Connection 只做 ICMP ping。"
  },
  {
    "id": "z146-terminal-windows-147",
    "platform": "windows",
    "group": "开发与版本控制",
    "groupId": "dev",
    "prompt": "列出本机安装的 .NET SDK 版本，用哪条？（变式 6）",
    "options": [
      "dotnet build",
      "dotnet --info",
      "nuget list",
      "dotnet --list-sdks"
    ],
    "answer": 3,
    "explain": "dotnet --list-sdks 专门列出 SDK；--info 显示整体环境信息，包含但不限于 SDK 列表。"
  },
  {
    "id": "z146-terminal-windows-148",
    "platform": "windows",
    "group": "包管理与运行时",
    "groupId": "pkg",
    "prompt": "用 winget 查看本机已安装的软件，用哪条？（变式 6）",
    "options": [
      "winget install",
      "winget search",
      "Get-Package",
      "winget list"
    ],
    "answer": 3,
    "explain": "winget list 列出已安装；winget search 搜索源，install 安装，Get-Package 属于 PackageManagement。"
  },
  {
    "id": "z146-terminal-windows-149",
    "platform": "windows",
    "group": "磁盘与归档",
    "groupId": "disk",
    "prompt": "查看所有卷的剩余空间和文件系统类型，用哪条？（变式 6）",
    "options": [
      "Get-Volume",
      "Get-Disk",
      "Format-Volume",
      "Get-Partition"
    ],
    "answer": 0,
    "explain": "Get-Volume 返回卷的空间、文件系统和健康状态；Get-Disk/Get-Partition 更偏底层结构。"
  },
  {
    "id": "z146-terminal-windows-150",
    "platform": "windows",
    "group": "安全与加密",
    "groupId": "sec",
    "prompt": "把当前用户证书存储中的一张证书导出为文件，用哪条？（变式 6）",
    "options": [
      "New-SelfSignedCertificate -DnsName example.com",
      "Export-Certificate -Cert $cert -FilePath out.cer",
      "Get-Credential",
      "Import-Certificate -FilePath out.cer"
    ],
    "answer": 1,
    "explain": "Export-Certificate 负责导出；Import 是导入，New-SelfSignedCertificate 是新建自签名证书。"
  },
  {
    "id": "z146-terminal-windows-151",
    "platform": "windows",
    "group": "基础与导航",
    "groupId": "nav",
    "prompt": "查看当前 PowerShell 会话执行过的命令，用哪条？（变式 7）",
    "options": [
      "history",
      "Get-EventLog",
      "Get-Command",
      "Get-History"
    ],
    "answer": 3,
    "explain": "Get-History 返回当前会话的命令历史；Get-Command 查命令本身，Get-EventLog 查事件日志。"
  },
  {
    "id": "z146-terminal-windows-152",
    "platform": "windows",
    "group": "文件与目录",
    "groupId": "file",
    "prompt": "读取单个 report.txt 的长度和修改时间，用哪条？（变式 7）",
    "options": [
      "Get-Content .\\report.txt",
      "Select-String .\\report.txt",
      "Get-ChildItem .\\report.txt",
      "Get-Item .\\report.txt"
    ],
    "answer": 3,
    "explain": "Get-Item 返回单个文件对象及属性；Get-ChildItem 适合批量枚举，Get-Content 读内容，Select-String 做文本匹配。"
  },
  {
    "id": "z146-terminal-windows-153",
    "platform": "windows",
    "group": "查看与文本",
    "groupId": "view",
    "prompt": "只显示前 5 个进程的 Name 和 CPU，用哪条？（变式 7）",
    "options": [
      "Get-Process | Format-List Name,CPU",
      "Get-Process | Select-Object -First 5 Name,CPU",
      "Get-Process | Where-Object { $_.CPU -gt 0 }",
      "Get-Process | Measure-Object CPU"
    ],
    "answer": 1,
    "explain": "Select-Object -First 5 Name,CPU 只保留前五项和两个属性；Where-Object 过滤，Format-List 全量展示，Measure-Object 做统计。"
  },
  {
    "id": "z146-terminal-windows-154",
    "platform": "windows",
    "group": "权限与账号",
    "groupId": "perm",
    "prompt": "列出本机所有本地用户组，用哪条？（变式 7）",
    "options": [
      "Get-LocalGroup",
      "whoami /groups",
      "Get-LocalUser",
      "Get-ADGroup"
    ],
    "answer": 0,
    "explain": "Get-LocalGroup 列出本地组；Get-LocalUser 列用户，Get-ADGroup 面向域，whoami /groups 只显示当前用户所属组。"
  },
  {
    "id": "z146-terminal-windows-155",
    "platform": "windows",
    "group": "进程与系统",
    "groupId": "proc",
    "prompt": "脚本启动 notepad 后，想等它退出再继续，用哪条？（变式 7）",
    "options": [
      "Stop-Process -Name notepad",
      "Get-Process notepad",
      "Start-Process notepad",
      "Wait-Process -Name notepad"
    ],
    "answer": 3,
    "explain": "Wait-Process 会阻塞到进程退出；Stop-Process 结束进程，Start-Process 只启动，Get-Process 只查看。"
  },
  {
    "id": "z146-terminal-windows-156",
    "platform": "windows",
    "group": "网络与远程",
    "groupId": "net",
    "prompt": "用 PowerShell 向 example.com 发 4 次连通性测试，用哪条？（变式 7）",
    "options": [
      "ping example.com -n 4",
      "Resolve-DnsName example.com",
      "Test-Connection example.com -Count 4",
      "Test-NetConnection example.com"
    ],
    "answer": 2,
    "explain": "Test-Connection 是 PowerShell 的 ping 封装，-Count 指定次数；ping.exe 也能用，但不是 PowerShell 命令。"
  },
  {
    "id": "z146-terminal-windows-157",
    "platform": "windows",
    "group": "开发与版本控制",
    "groupId": "dev",
    "prompt": "查看已安装的 .NET SDK、运行时和架构，用哪条？（变式 7）",
    "options": [
      "msbuild -version",
      "dotnet --list-sdks",
      "nuget --version",
      "dotnet --info"
    ],
    "answer": 3,
    "explain": "dotnet --info 汇总 SDK、运行时和环境；--list-sdks 只列 SDK，nuget 和 msbuild 是另外的工具。"
  },
  {
    "id": "z146-terminal-windows-158",
    "platform": "windows",
    "group": "包管理与运行时",
    "groupId": "pkg",
    "prompt": "搜索 NuGet 源中的 Newtonsoft.Json 包，用哪条？（变式 7）",
    "options": [
      "nuget list Newtonsoft.Json",
      "dotnet list package",
      "nuget sources",
      "nuget install Newtonsoft.Json"
    ],
    "answer": 0,
    "explain": "nuget list 搜索包和版本；dotnet list package 看项目已引用包，install 直接安装，sources 管源地址。"
  },
  {
    "id": "z146-terminal-windows-159",
    "platform": "windows",
    "group": "磁盘与归档",
    "groupId": "disk",
    "prompt": "把 E: 盘格式化为 exFAT（会清空数据），用哪条？（变式 7）",
    "options": [
      "New-Volume -DriveLetter E -FileSystem exFAT",
      "Optimize-Volume -DriveLetter E",
      "Clear-Disk -Number 1",
      "Format-Volume -DriveLetter E -FileSystem exFAT"
    ],
    "answer": 3,
    "explain": "Format-Volume 对现有卷做格式化；Clear-Disk 清分区表，New-Volume 创建新卷，Optimize-Volume 只做优化。执行前必须确认盘符并备份。"
  },
  {
    "id": "z146-terminal-windows-160",
    "platform": "windows",
    "group": "安全与加密",
    "groupId": "sec",
    "prompt": "把明文 P@ssw0rd 转成 SecureString 供凭据对象使用，用哪条？（变式 7）",
    "options": [
      "Get-Credential",
      "ConvertTo-SecureString 'P@ssw0rd' -AsPlainText -Force",
      "Protect-CmsMessage",
      "Read-Host -AsSecureString"
    ],
    "answer": 1,
    "explain": "ConvertTo-SecureString 把已知明文转成 SecureString；Read-Host 从输入读取，Get-Credential 弹窗，Protect-CmsMessage 做 CMS 加密。"
  },
  {
    "id": "z146-terminal-windows-161",
    "platform": "windows",
    "group": "容器与云",
    "groupId": "container",
    "prompt": "列出 Podman 中包括已停止在内的所有容器，用哪条？（变式 7）",
    "options": [
      "podman ps -a",
      "docker ps",
      "kubectl get pods",
      "podman images"
    ],
    "answer": 0,
    "explain": "podman ps -a 显示所有容器；docker ps 默认只看运行中，images 看镜像，kubectl 面向 Kubernetes。"
  },
  {
    "id": "z146-terminal-windows-162",
    "platform": "windows",
    "group": "多媒体与文档",
    "groupId": "media",
    "prompt": "用 FFmpeg 自带播放器快速预览 demo.mp4，用哪条？（变式 7）",
    "options": [
      "vlc --headless .\\demo.mp4",
      "mpv --no-video .\\demo.mp4",
      "ffplay .\\demo.mp4",
      "ffmpeg -i .\\demo.mp4"
    ],
    "answer": 2,
    "explain": "ffplay 是 FFmpeg 套件中的播放器；ffmpeg -i 只探测信息，vlc 和 mpv 是另外的播放器，不是 FFmpeg 自带。"
  },
  {
    "id": "z146-terminal-windows-163",
    "platform": "windows",
    "group": "平台专属",
    "groupId": "os",
    "prompt": "查看最近安装的 Windows 补丁，按安装时间倒序，用哪条？（变式 7）",
    "options": [
      "Get-WinEvent -LogName System",
      "Get-ComputerInfo",
      "Get-HotFix",
      "Get-HotFix | Sort-Object InstalledOn -Descending"
    ],
    "answer": 3,
    "explain": "Get-HotFix 取补丁列表，再按 InstalledOn 倒序才能看最近的；Get-WinEvent 和 Get-ComputerInfo 不专门列补丁。"
  },
  {
    "id": "z146-terminal-windows-164",
    "platform": "windows",
    "group": "别名与符号",
    "groupId": "alias",
    "prompt": "查看 ll 这个 PowerShell 别名实际指向哪条命令，用哪条？（变式 7）",
    "options": [
      "Get-Command ll",
      "Get-History ll",
      "where.exe ll",
      "Get-Alias ll"
    ],
    "answer": 3,
    "explain": "Get-Alias 专门查询别名定义；Get-Command 查命令，where.exe 只找可执行文件，Get-History 看历史。"
  },
  {
    "id": "z146-terminal-windows-165",
    "platform": "windows",
    "group": "其他工具",
    "groupId": "other",
    "prompt": "用记事本打开当前目录的 notes.txt，用哪条？（变式 7）",
    "options": [
      "type .\\notes.txt",
      "edit .\\notes.txt",
      "notepad .\\notes.txt",
      "start .\\notes.txt"
    ],
    "answer": 2,
    "explain": "notepad 路径 会直接用记事本打开；start 用默认关联程序，type 在终端打印内容，edit 不是 Windows 默认命令。"
  },
  {
    "id": "z146-terminal-windows-166",
    "platform": "windows",
    "group": "基础与导航",
    "groupId": "nav",
    "prompt": "PowerShell 中返回当前工作目录对象的 cmdlet 是哪条？（变式 7）",
    "options": [
      "Set-Location",
      "Resolve-Path",
      "Get-Location",
      "Get-ChildItem"
    ],
    "answer": 2,
    "explain": "Get-Location 返回当前目录对象；Set-Location 是切换目录，Resolve-Path 解析路径。"
  },
  {
    "id": "z146-terminal-windows-167",
    "platform": "windows",
    "group": "文件与目录",
    "groupId": "file",
    "prompt": "递归查找当前目录下所有 .log 文件，用哪条？（变式 7）",
    "options": [
      "Get-ChildItem -Recurse -Filter *.log",
      "Copy-Item *.log",
      "Get-ChildItem *.log",
      "Select-String *.log"
    ],
    "answer": 0,
    "explain": "Get-ChildItem -Recurse -Filter 会进入子目录并按扩展名过滤；不带 -Recurse 只看当前层。"
  },
  {
    "id": "z146-terminal-windows-168",
    "platform": "windows",
    "group": "查看与文本",
    "groupId": "view",
    "prompt": "只查看 app.log 的最后 20 行，用哪条？（变式 7）",
    "options": [
      "Get-Content app.log -Tail 20",
      "Out-File app.log -Tail 20",
      "Get-Content app.log -Head 20",
      "Set-Content app.log -Tail 20"
    ],
    "answer": 0,
    "explain": "Get-Content -Tail 20 读取末尾 20 行；-Head 读开头，Set-Content/Out-File 是写入。"
  },
  {
    "id": "z146-terminal-windows-169",
    "platform": "windows",
    "group": "权限与账号",
    "groupId": "perm",
    "prompt": "查看文件或目录当前的 ACL 权限，用哪条？（变式 7）",
    "options": [
      "Set-Acl .\\data",
      "Get-Item .\\data",
      "Get-Acl .\\data",
      "icacls .\\data /grant Everyone:F"
    ],
    "answer": 2,
    "explain": "Get-Acl 读取访问控制列表；Set-Acl 是写入，icacls /grant 会修改权限。"
  },
  {
    "id": "z146-terminal-windows-170",
    "platform": "windows",
    "group": "进程与系统",
    "groupId": "proc",
    "prompt": "按进程名停止所有 notepad 进程，用哪条？（变式 7）",
    "options": [
      "Start-Process notepad",
      "Wait-Process notepad",
      "Stop-Process -Name notepad",
      "Get-Process notepad"
    ],
    "answer": 2,
    "explain": "Stop-Process -Name 按名称终止进程；Get-Process 只查看，Start-Process 是启动。"
  },
  {
    "id": "z146-terminal-windows-171",
    "platform": "windows",
    "group": "网络与远程",
    "groupId": "net",
    "prompt": "测试到 example.com 的 443 端口是否可连接，用哪条？（变式 7）",
    "options": [
      "Test-NetConnection example.com -Port 443",
      "Get-NetTCPConnection -RemotePort 443",
      "Test-Connection example.com",
      "Resolve-DnsName example.com"
    ],
    "answer": 0,
    "explain": "Test-NetConnection -Port 会发起 TCP 连接测试；Test-Connection 只做 ICMP ping。"
  },
  {
    "id": "z146-terminal-windows-172",
    "platform": "windows",
    "group": "开发与版本控制",
    "groupId": "dev",
    "prompt": "列出本机安装的 .NET SDK 版本，用哪条？（变式 7）",
    "options": [
      "dotnet --list-sdks",
      "nuget list",
      "dotnet --info",
      "dotnet build"
    ],
    "answer": 0,
    "explain": "dotnet --list-sdks 专门列出 SDK；--info 显示整体环境信息，包含但不限于 SDK 列表。"
  },
  {
    "id": "z146-terminal-windows-173",
    "platform": "windows",
    "group": "包管理与运行时",
    "groupId": "pkg",
    "prompt": "用 winget 查看本机已安装的软件，用哪条？（变式 7）",
    "options": [
      "winget list",
      "Get-Package",
      "winget search",
      "winget install"
    ],
    "answer": 0,
    "explain": "winget list 列出已安装；winget search 搜索源，install 安装，Get-Package 属于 PackageManagement。"
  },
  {
    "id": "z146-terminal-windows-174",
    "platform": "windows",
    "group": "磁盘与归档",
    "groupId": "disk",
    "prompt": "查看所有卷的剩余空间和文件系统类型，用哪条？（变式 7）",
    "options": [
      "Get-Partition",
      "Format-Volume",
      "Get-Disk",
      "Get-Volume"
    ],
    "answer": 3,
    "explain": "Get-Volume 返回卷的空间、文件系统和健康状态；Get-Disk/Get-Partition 更偏底层结构。"
  },
  {
    "id": "z146-terminal-windows-175",
    "platform": "windows",
    "group": "安全与加密",
    "groupId": "sec",
    "prompt": "把当前用户证书存储中的一张证书导出为文件，用哪条？（变式 7）",
    "options": [
      "Import-Certificate -FilePath out.cer",
      "Get-Credential",
      "Export-Certificate -Cert $cert -FilePath out.cer",
      "New-SelfSignedCertificate -DnsName example.com"
    ],
    "answer": 2,
    "explain": "Export-Certificate 负责导出；Import 是导入，New-SelfSignedCertificate 是新建自签名证书。"
  },
  {
    "id": "z146-terminal-windows-176",
    "platform": "windows",
    "group": "基础与导航",
    "groupId": "nav",
    "prompt": "查看当前 PowerShell 会话执行过的命令，用哪条？（变式 8）",
    "options": [
      "Get-Command",
      "history",
      "Get-EventLog",
      "Get-History"
    ],
    "answer": 3,
    "explain": "Get-History 返回当前会话的命令历史；Get-Command 查命令本身，Get-EventLog 查事件日志。"
  },
  {
    "id": "z146-terminal-windows-177",
    "platform": "windows",
    "group": "文件与目录",
    "groupId": "file",
    "prompt": "读取单个 report.txt 的长度和修改时间，用哪条？（变式 8）",
    "options": [
      "Get-Content .\\report.txt",
      "Get-Item .\\report.txt",
      "Select-String .\\report.txt",
      "Get-ChildItem .\\report.txt"
    ],
    "answer": 1,
    "explain": "Get-Item 返回单个文件对象及属性；Get-ChildItem 适合批量枚举，Get-Content 读内容，Select-String 做文本匹配。"
  },
  {
    "id": "z146-terminal-windows-178",
    "platform": "windows",
    "group": "查看与文本",
    "groupId": "view",
    "prompt": "只显示前 5 个进程的 Name 和 CPU，用哪条？（变式 8）",
    "options": [
      "Get-Process | Measure-Object CPU",
      "Get-Process | Format-List Name,CPU",
      "Get-Process | Select-Object -First 5 Name,CPU",
      "Get-Process | Where-Object { $_.CPU -gt 0 }"
    ],
    "answer": 2,
    "explain": "Select-Object -First 5 Name,CPU 只保留前五项和两个属性；Where-Object 过滤，Format-List 全量展示，Measure-Object 做统计。"
  },
  {
    "id": "z146-terminal-windows-179",
    "platform": "windows",
    "group": "权限与账号",
    "groupId": "perm",
    "prompt": "列出本机所有本地用户组，用哪条？（变式 8）",
    "options": [
      "whoami /groups",
      "Get-LocalUser",
      "Get-LocalGroup",
      "Get-ADGroup"
    ],
    "answer": 2,
    "explain": "Get-LocalGroup 列出本地组；Get-LocalUser 列用户，Get-ADGroup 面向域，whoami /groups 只显示当前用户所属组。"
  },
  {
    "id": "z146-terminal-windows-180",
    "platform": "windows",
    "group": "进程与系统",
    "groupId": "proc",
    "prompt": "脚本启动 notepad 后，想等它退出再继续，用哪条？（变式 8）",
    "options": [
      "Start-Process notepad",
      "Stop-Process -Name notepad",
      "Wait-Process -Name notepad",
      "Get-Process notepad"
    ],
    "answer": 2,
    "explain": "Wait-Process 会阻塞到进程退出；Stop-Process 结束进程，Start-Process 只启动，Get-Process 只查看。"
  },
  {
    "id": "z146-terminal-windows-181",
    "platform": "windows",
    "group": "网络与远程",
    "groupId": "net",
    "prompt": "用 PowerShell 向 example.com 发 4 次连通性测试，用哪条？（变式 8）",
    "options": [
      "Resolve-DnsName example.com",
      "Test-Connection example.com -Count 4",
      "ping example.com -n 4",
      "Test-NetConnection example.com"
    ],
    "answer": 1,
    "explain": "Test-Connection 是 PowerShell 的 ping 封装，-Count 指定次数；ping.exe 也能用，但不是 PowerShell 命令。"
  },
  {
    "id": "z146-terminal-windows-182",
    "platform": "windows",
    "group": "开发与版本控制",
    "groupId": "dev",
    "prompt": "查看已安装的 .NET SDK、运行时和架构，用哪条？（变式 8）",
    "options": [
      "msbuild -version",
      "nuget --version",
      "dotnet --info",
      "dotnet --list-sdks"
    ],
    "answer": 2,
    "explain": "dotnet --info 汇总 SDK、运行时和环境；--list-sdks 只列 SDK，nuget 和 msbuild 是另外的工具。"
  },
  {
    "id": "z146-terminal-windows-183",
    "platform": "windows",
    "group": "包管理与运行时",
    "groupId": "pkg",
    "prompt": "搜索 NuGet 源中的 Newtonsoft.Json 包，用哪条？（变式 8）",
    "options": [
      "nuget sources",
      "nuget list Newtonsoft.Json",
      "dotnet list package",
      "nuget install Newtonsoft.Json"
    ],
    "answer": 1,
    "explain": "nuget list 搜索包和版本；dotnet list package 看项目已引用包，install 直接安装，sources 管源地址。"
  },
  {
    "id": "z146-terminal-windows-184",
    "platform": "windows",
    "group": "磁盘与归档",
    "groupId": "disk",
    "prompt": "把 E: 盘格式化为 exFAT（会清空数据），用哪条？（变式 8）",
    "options": [
      "Format-Volume -DriveLetter E -FileSystem exFAT",
      "New-Volume -DriveLetter E -FileSystem exFAT",
      "Optimize-Volume -DriveLetter E",
      "Clear-Disk -Number 1"
    ],
    "answer": 0,
    "explain": "Format-Volume 对现有卷做格式化；Clear-Disk 清分区表，New-Volume 创建新卷，Optimize-Volume 只做优化。执行前必须确认盘符并备份。"
  },
  {
    "id": "z146-terminal-windows-185",
    "platform": "windows",
    "group": "安全与加密",
    "groupId": "sec",
    "prompt": "把明文 P@ssw0rd 转成 SecureString 供凭据对象使用，用哪条？（变式 8）",
    "options": [
      "ConvertTo-SecureString 'P@ssw0rd' -AsPlainText -Force",
      "Get-Credential",
      "Protect-CmsMessage",
      "Read-Host -AsSecureString"
    ],
    "answer": 0,
    "explain": "ConvertTo-SecureString 把已知明文转成 SecureString；Read-Host 从输入读取，Get-Credential 弹窗，Protect-CmsMessage 做 CMS 加密。"
  },
  {
    "id": "z146-terminal-windows-186",
    "platform": "windows",
    "group": "容器与云",
    "groupId": "container",
    "prompt": "列出 Podman 中包括已停止在内的所有容器，用哪条？（变式 8）",
    "options": [
      "docker ps",
      "podman ps -a",
      "kubectl get pods",
      "podman images"
    ],
    "answer": 1,
    "explain": "podman ps -a 显示所有容器；docker ps 默认只看运行中，images 看镜像，kubectl 面向 Kubernetes。"
  },
  {
    "id": "z146-terminal-windows-187",
    "platform": "windows",
    "group": "多媒体与文档",
    "groupId": "media",
    "prompt": "用 FFmpeg 自带播放器快速预览 demo.mp4，用哪条？（变式 8）",
    "options": [
      "vlc --headless .\\demo.mp4",
      "ffmpeg -i .\\demo.mp4",
      "ffplay .\\demo.mp4",
      "mpv --no-video .\\demo.mp4"
    ],
    "answer": 2,
    "explain": "ffplay 是 FFmpeg 套件中的播放器；ffmpeg -i 只探测信息，vlc 和 mpv 是另外的播放器，不是 FFmpeg 自带。"
  },
  {
    "id": "z146-terminal-windows-188",
    "platform": "windows",
    "group": "平台专属",
    "groupId": "os",
    "prompt": "查看最近安装的 Windows 补丁，按安装时间倒序，用哪条？（变式 8）",
    "options": [
      "Get-WinEvent -LogName System",
      "Get-HotFix | Sort-Object InstalledOn -Descending",
      "Get-ComputerInfo",
      "Get-HotFix"
    ],
    "answer": 1,
    "explain": "Get-HotFix 取补丁列表，再按 InstalledOn 倒序才能看最近的；Get-WinEvent 和 Get-ComputerInfo 不专门列补丁。"
  },
  {
    "id": "z146-terminal-windows-189",
    "platform": "windows",
    "group": "别名与符号",
    "groupId": "alias",
    "prompt": "查看 ll 这个 PowerShell 别名实际指向哪条命令，用哪条？（变式 8）",
    "options": [
      "where.exe ll",
      "Get-Command ll",
      "Get-History ll",
      "Get-Alias ll"
    ],
    "answer": 3,
    "explain": "Get-Alias 专门查询别名定义；Get-Command 查命令，where.exe 只找可执行文件，Get-History 看历史。"
  },
  {
    "id": "z146-terminal-windows-190",
    "platform": "windows",
    "group": "其他工具",
    "groupId": "other",
    "prompt": "用记事本打开当前目录的 notes.txt，用哪条？（变式 8）",
    "options": [
      "type .\\notes.txt",
      "start .\\notes.txt",
      "edit .\\notes.txt",
      "notepad .\\notes.txt"
    ],
    "answer": 3,
    "explain": "notepad 路径 会直接用记事本打开；start 用默认关联程序，type 在终端打印内容，edit 不是 Windows 默认命令。"
  },
  {
    "id": "z146-terminal-windows-191",
    "platform": "windows",
    "group": "基础与导航",
    "groupId": "nav",
    "prompt": "PowerShell 中返回当前工作目录对象的 cmdlet 是哪条？（变式 8）",
    "options": [
      "Get-Location",
      "Get-ChildItem",
      "Resolve-Path",
      "Set-Location"
    ],
    "answer": 0,
    "explain": "Get-Location 返回当前目录对象；Set-Location 是切换目录，Resolve-Path 解析路径。"
  },
  {
    "id": "z146-terminal-windows-192",
    "platform": "windows",
    "group": "文件与目录",
    "groupId": "file",
    "prompt": "递归查找当前目录下所有 .log 文件，用哪条？（变式 8）",
    "options": [
      "Get-ChildItem *.log",
      "Select-String *.log",
      "Copy-Item *.log",
      "Get-ChildItem -Recurse -Filter *.log"
    ],
    "answer": 3,
    "explain": "Get-ChildItem -Recurse -Filter 会进入子目录并按扩展名过滤；不带 -Recurse 只看当前层。"
  },
  {
    "id": "z146-terminal-windows-193",
    "platform": "windows",
    "group": "查看与文本",
    "groupId": "view",
    "prompt": "只查看 app.log 的最后 20 行，用哪条？（变式 8）",
    "options": [
      "Get-Content app.log -Head 20",
      "Set-Content app.log -Tail 20",
      "Out-File app.log -Tail 20",
      "Get-Content app.log -Tail 20"
    ],
    "answer": 3,
    "explain": "Get-Content -Tail 20 读取末尾 20 行；-Head 读开头，Set-Content/Out-File 是写入。"
  },
  {
    "id": "z146-terminal-windows-194",
    "platform": "windows",
    "group": "权限与账号",
    "groupId": "perm",
    "prompt": "查看文件或目录当前的 ACL 权限，用哪条？（变式 8）",
    "options": [
      "Get-Acl .\\data",
      "icacls .\\data /grant Everyone:F",
      "Get-Item .\\data",
      "Set-Acl .\\data"
    ],
    "answer": 0,
    "explain": "Get-Acl 读取访问控制列表；Set-Acl 是写入，icacls /grant 会修改权限。"
  },
  {
    "id": "z146-terminal-windows-195",
    "platform": "windows",
    "group": "进程与系统",
    "groupId": "proc",
    "prompt": "按进程名停止所有 notepad 进程，用哪条？（变式 8）",
    "options": [
      "Stop-Process -Name notepad",
      "Get-Process notepad",
      "Wait-Process notepad",
      "Start-Process notepad"
    ],
    "answer": 0,
    "explain": "Stop-Process -Name 按名称终止进程；Get-Process 只查看，Start-Process 是启动。"
  },
  {
    "id": "z146-terminal-windows-196",
    "platform": "windows",
    "group": "网络与远程",
    "groupId": "net",
    "prompt": "测试到 example.com 的 443 端口是否可连接，用哪条？（变式 8）",
    "options": [
      "Test-Connection example.com",
      "Resolve-DnsName example.com",
      "Get-NetTCPConnection -RemotePort 443",
      "Test-NetConnection example.com -Port 443"
    ],
    "answer": 3,
    "explain": "Test-NetConnection -Port 会发起 TCP 连接测试；Test-Connection 只做 ICMP ping。"
  },
  {
    "id": "z146-terminal-windows-197",
    "platform": "windows",
    "group": "开发与版本控制",
    "groupId": "dev",
    "prompt": "列出本机安装的 .NET SDK 版本，用哪条？（变式 8）",
    "options": [
      "dotnet --info",
      "dotnet build",
      "nuget list",
      "dotnet --list-sdks"
    ],
    "answer": 3,
    "explain": "dotnet --list-sdks 专门列出 SDK；--info 显示整体环境信息，包含但不限于 SDK 列表。"
  },
  {
    "id": "z146-terminal-windows-198",
    "platform": "windows",
    "group": "包管理与运行时",
    "groupId": "pkg",
    "prompt": "用 winget 查看本机已安装的软件，用哪条？（变式 8）",
    "options": [
      "winget search",
      "winget install",
      "Get-Package",
      "winget list"
    ],
    "answer": 3,
    "explain": "winget list 列出已安装；winget search 搜索源，install 安装，Get-Package 属于 PackageManagement。"
  },
  {
    "id": "z146-terminal-windows-199",
    "platform": "windows",
    "group": "磁盘与归档",
    "groupId": "disk",
    "prompt": "查看所有卷的剩余空间和文件系统类型，用哪条？（变式 8）",
    "options": [
      "Get-Disk",
      "Get-Volume",
      "Format-Volume",
      "Get-Partition"
    ],
    "answer": 1,
    "explain": "Get-Volume 返回卷的空间、文件系统和健康状态；Get-Disk/Get-Partition 更偏底层结构。"
  },
  {
    "id": "z146-terminal-windows-200",
    "platform": "windows",
    "group": "安全与加密",
    "groupId": "sec",
    "prompt": "把当前用户证书存储中的一张证书导出为文件，用哪条？（变式 8）",
    "options": [
      "Export-Certificate -Cert $cert -FilePath out.cer",
      "New-SelfSignedCertificate -DnsName example.com",
      "Get-Credential",
      "Import-Certificate -FilePath out.cer"
    ],
    "answer": 0,
    "explain": "Export-Certificate 负责导出；Import 是导入，New-SelfSignedCertificate 是新建自签名证书。"
  },
  {
    "id": "z146-terminal-windows-201",
    "platform": "windows",
    "group": "基础与导航",
    "groupId": "nav",
    "prompt": "查看当前 PowerShell 会话执行过的命令，用哪条？（变式 9）",
    "options": [
      "Get-History",
      "Get-EventLog",
      "history",
      "Get-Command"
    ],
    "answer": 0,
    "explain": "Get-History 返回当前会话的命令历史；Get-Command 查命令本身，Get-EventLog 查事件日志。"
  },
  {
    "id": "z146-terminal-windows-202",
    "platform": "windows",
    "group": "文件与目录",
    "groupId": "file",
    "prompt": "读取单个 report.txt 的长度和修改时间，用哪条？（变式 9）",
    "options": [
      "Get-ChildItem .\\report.txt",
      "Get-Item .\\report.txt",
      "Select-String .\\report.txt",
      "Get-Content .\\report.txt"
    ],
    "answer": 1,
    "explain": "Get-Item 返回单个文件对象及属性；Get-ChildItem 适合批量枚举，Get-Content 读内容，Select-String 做文本匹配。"
  },
  {
    "id": "z146-terminal-windows-203",
    "platform": "windows",
    "group": "查看与文本",
    "groupId": "view",
    "prompt": "只显示前 5 个进程的 Name 和 CPU，用哪条？（变式 9）",
    "options": [
      "Get-Process | Where-Object { $_.CPU -gt 0 }",
      "Get-Process | Measure-Object CPU",
      "Get-Process | Format-List Name,CPU",
      "Get-Process | Select-Object -First 5 Name,CPU"
    ],
    "answer": 3,
    "explain": "Select-Object -First 5 Name,CPU 只保留前五项和两个属性；Where-Object 过滤，Format-List 全量展示，Measure-Object 做统计。"
  },
  {
    "id": "z146-terminal-windows-204",
    "platform": "windows",
    "group": "权限与账号",
    "groupId": "perm",
    "prompt": "列出本机所有本地用户组，用哪条？（变式 9）",
    "options": [
      "Get-LocalGroup",
      "Get-LocalUser",
      "Get-ADGroup",
      "whoami /groups"
    ],
    "answer": 0,
    "explain": "Get-LocalGroup 列出本地组；Get-LocalUser 列用户，Get-ADGroup 面向域，whoami /groups 只显示当前用户所属组。"
  },
  {
    "id": "z146-terminal-windows-205",
    "platform": "windows",
    "group": "进程与系统",
    "groupId": "proc",
    "prompt": "脚本启动 notepad 后，想等它退出再继续，用哪条？（变式 9）",
    "options": [
      "Wait-Process -Name notepad",
      "Get-Process notepad",
      "Stop-Process -Name notepad",
      "Start-Process notepad"
    ],
    "answer": 0,
    "explain": "Wait-Process 会阻塞到进程退出；Stop-Process 结束进程，Start-Process 只启动，Get-Process 只查看。"
  },
  {
    "id": "z146-terminal-windows-206",
    "platform": "windows",
    "group": "网络与远程",
    "groupId": "net",
    "prompt": "用 PowerShell 向 example.com 发 4 次连通性测试，用哪条？（变式 9）",
    "options": [
      "ping example.com -n 4",
      "Test-Connection example.com -Count 4",
      "Test-NetConnection example.com",
      "Resolve-DnsName example.com"
    ],
    "answer": 1,
    "explain": "Test-Connection 是 PowerShell 的 ping 封装，-Count 指定次数；ping.exe 也能用，但不是 PowerShell 命令。"
  },
  {
    "id": "z146-terminal-windows-207",
    "platform": "windows",
    "group": "开发与版本控制",
    "groupId": "dev",
    "prompt": "查看已安装的 .NET SDK、运行时和架构，用哪条？（变式 9）",
    "options": [
      "dotnet --list-sdks",
      "msbuild -version",
      "nuget --version",
      "dotnet --info"
    ],
    "answer": 3,
    "explain": "dotnet --info 汇总 SDK、运行时和环境；--list-sdks 只列 SDK，nuget 和 msbuild 是另外的工具。"
  },
  {
    "id": "z146-terminal-windows-208",
    "platform": "windows",
    "group": "包管理与运行时",
    "groupId": "pkg",
    "prompt": "搜索 NuGet 源中的 Newtonsoft.Json 包，用哪条？（变式 9）",
    "options": [
      "nuget sources",
      "nuget list Newtonsoft.Json",
      "nuget install Newtonsoft.Json",
      "dotnet list package"
    ],
    "answer": 1,
    "explain": "nuget list 搜索包和版本；dotnet list package 看项目已引用包，install 直接安装，sources 管源地址。"
  },
  {
    "id": "z146-terminal-windows-209",
    "platform": "windows",
    "group": "磁盘与归档",
    "groupId": "disk",
    "prompt": "把 E: 盘格式化为 exFAT（会清空数据），用哪条？（变式 9）",
    "options": [
      "Clear-Disk -Number 1",
      "Format-Volume -DriveLetter E -FileSystem exFAT",
      "New-Volume -DriveLetter E -FileSystem exFAT",
      "Optimize-Volume -DriveLetter E"
    ],
    "answer": 1,
    "explain": "Format-Volume 对现有卷做格式化；Clear-Disk 清分区表，New-Volume 创建新卷，Optimize-Volume 只做优化。执行前必须确认盘符并备份。"
  },
  {
    "id": "z146-terminal-windows-210",
    "platform": "windows",
    "group": "安全与加密",
    "groupId": "sec",
    "prompt": "把明文 P@ssw0rd 转成 SecureString 供凭据对象使用，用哪条？（变式 9）",
    "options": [
      "ConvertTo-SecureString 'P@ssw0rd' -AsPlainText -Force",
      "Get-Credential",
      "Protect-CmsMessage",
      "Read-Host -AsSecureString"
    ],
    "answer": 0,
    "explain": "ConvertTo-SecureString 把已知明文转成 SecureString；Read-Host 从输入读取，Get-Credential 弹窗，Protect-CmsMessage 做 CMS 加密。"
  },
  {
    "id": "z146-terminal-windows-211",
    "platform": "windows",
    "group": "容器与云",
    "groupId": "container",
    "prompt": "列出 Podman 中包括已停止在内的所有容器，用哪条？（变式 9）",
    "options": [
      "docker ps",
      "podman ps -a",
      "kubectl get pods",
      "podman images"
    ],
    "answer": 1,
    "explain": "podman ps -a 显示所有容器；docker ps 默认只看运行中，images 看镜像，kubectl 面向 Kubernetes。"
  },
  {
    "id": "z146-terminal-windows-212",
    "platform": "windows",
    "group": "多媒体与文档",
    "groupId": "media",
    "prompt": "用 FFmpeg 自带播放器快速预览 demo.mp4，用哪条？（变式 9）",
    "options": [
      "ffmpeg -i .\\demo.mp4",
      "ffplay .\\demo.mp4",
      "mpv --no-video .\\demo.mp4",
      "vlc --headless .\\demo.mp4"
    ],
    "answer": 1,
    "explain": "ffplay 是 FFmpeg 套件中的播放器；ffmpeg -i 只探测信息，vlc 和 mpv 是另外的播放器，不是 FFmpeg 自带。"
  },
  {
    "id": "z146-terminal-windows-213",
    "platform": "windows",
    "group": "平台专属",
    "groupId": "os",
    "prompt": "查看最近安装的 Windows 补丁，按安装时间倒序，用哪条？（变式 9）",
    "options": [
      "Get-HotFix",
      "Get-HotFix | Sort-Object InstalledOn -Descending",
      "Get-ComputerInfo",
      "Get-WinEvent -LogName System"
    ],
    "answer": 1,
    "explain": "Get-HotFix 取补丁列表，再按 InstalledOn 倒序才能看最近的；Get-WinEvent 和 Get-ComputerInfo 不专门列补丁。"
  },
  {
    "id": "z146-terminal-windows-214",
    "platform": "windows",
    "group": "别名与符号",
    "groupId": "alias",
    "prompt": "查看 ll 这个 PowerShell 别名实际指向哪条命令，用哪条？（变式 9）",
    "options": [
      "Get-Alias ll",
      "Get-History ll",
      "Get-Command ll",
      "where.exe ll"
    ],
    "answer": 0,
    "explain": "Get-Alias 专门查询别名定义；Get-Command 查命令，where.exe 只找可执行文件，Get-History 看历史。"
  },
  {
    "id": "z146-terminal-windows-215",
    "platform": "windows",
    "group": "其他工具",
    "groupId": "other",
    "prompt": "用记事本打开当前目录的 notes.txt，用哪条？（变式 9）",
    "options": [
      "notepad .\\notes.txt",
      "start .\\notes.txt",
      "edit .\\notes.txt",
      "type .\\notes.txt"
    ],
    "answer": 0,
    "explain": "notepad 路径 会直接用记事本打开；start 用默认关联程序，type 在终端打印内容，edit 不是 Windows 默认命令。"
  },
  {
    "id": "z146-terminal-windows-216",
    "platform": "windows",
    "group": "基础与导航",
    "groupId": "nav",
    "prompt": "PowerShell 中返回当前工作目录对象的 cmdlet 是哪条？（变式 9）",
    "options": [
      "Set-Location",
      "Get-Location",
      "Get-ChildItem",
      "Resolve-Path"
    ],
    "answer": 1,
    "explain": "Get-Location 返回当前目录对象；Set-Location 是切换目录，Resolve-Path 解析路径。"
  },
  {
    "id": "z146-terminal-windows-217",
    "platform": "windows",
    "group": "文件与目录",
    "groupId": "file",
    "prompt": "递归查找当前目录下所有 .log 文件，用哪条？（变式 9）",
    "options": [
      "Get-ChildItem -Recurse -Filter *.log",
      "Get-ChildItem *.log",
      "Select-String *.log",
      "Copy-Item *.log"
    ],
    "answer": 0,
    "explain": "Get-ChildItem -Recurse -Filter 会进入子目录并按扩展名过滤；不带 -Recurse 只看当前层。"
  },
  {
    "id": "z146-terminal-windows-218",
    "platform": "windows",
    "group": "查看与文本",
    "groupId": "view",
    "prompt": "只查看 app.log 的最后 20 行，用哪条？（变式 9）",
    "options": [
      "Get-Content app.log -Tail 20",
      "Get-Content app.log -Head 20",
      "Set-Content app.log -Tail 20",
      "Out-File app.log -Tail 20"
    ],
    "answer": 0,
    "explain": "Get-Content -Tail 20 读取末尾 20 行；-Head 读开头，Set-Content/Out-File 是写入。"
  },
  {
    "id": "z146-terminal-windows-219",
    "platform": "windows",
    "group": "权限与账号",
    "groupId": "perm",
    "prompt": "查看文件或目录当前的 ACL 权限，用哪条？（变式 9）",
    "options": [
      "Set-Acl .\\data",
      "Get-Acl .\\data",
      "icacls .\\data /grant Everyone:F",
      "Get-Item .\\data"
    ],
    "answer": 1,
    "explain": "Get-Acl 读取访问控制列表；Set-Acl 是写入，icacls /grant 会修改权限。"
  },
  {
    "id": "z146-terminal-windows-220",
    "platform": "windows",
    "group": "进程与系统",
    "groupId": "proc",
    "prompt": "按进程名停止所有 notepad 进程，用哪条？（变式 9）",
    "options": [
      "Start-Process notepad",
      "Stop-Process -Name notepad",
      "Get-Process notepad",
      "Wait-Process notepad"
    ],
    "answer": 1,
    "explain": "Stop-Process -Name 按名称终止进程；Get-Process 只查看，Start-Process 是启动。"
  },
  {
    "id": "z146-terminal-windows-221",
    "platform": "windows",
    "group": "网络与远程",
    "groupId": "net",
    "prompt": "测试到 example.com 的 443 端口是否可连接，用哪条？（变式 9）",
    "options": [
      "Test-NetConnection example.com -Port 443",
      "Test-Connection example.com",
      "Resolve-DnsName example.com",
      "Get-NetTCPConnection -RemotePort 443"
    ],
    "answer": 0,
    "explain": "Test-NetConnection -Port 会发起 TCP 连接测试；Test-Connection 只做 ICMP ping。"
  },
  {
    "id": "z146-terminal-windows-222",
    "platform": "windows",
    "group": "开发与版本控制",
    "groupId": "dev",
    "prompt": "列出本机安装的 .NET SDK 版本，用哪条？（变式 9）",
    "options": [
      "dotnet --list-sdks",
      "dotnet --info",
      "dotnet build",
      "nuget list"
    ],
    "answer": 0,
    "explain": "dotnet --list-sdks 专门列出 SDK；--info 显示整体环境信息，包含但不限于 SDK 列表。"
  },
  {
    "id": "z146-terminal-windows-223",
    "platform": "windows",
    "group": "包管理与运行时",
    "groupId": "pkg",
    "prompt": "用 winget 查看本机已安装的软件，用哪条？（变式 9）",
    "options": [
      "winget list",
      "winget search",
      "winget install",
      "Get-Package"
    ],
    "answer": 0,
    "explain": "winget list 列出已安装；winget search 搜索源，install 安装，Get-Package 属于 PackageManagement。"
  },
  {
    "id": "z146-terminal-windows-224",
    "platform": "windows",
    "group": "磁盘与归档",
    "groupId": "disk",
    "prompt": "查看所有卷的剩余空间和文件系统类型，用哪条？（变式 9）",
    "options": [
      "Get-Partition",
      "Get-Disk",
      "Get-Volume",
      "Format-Volume"
    ],
    "answer": 2,
    "explain": "Get-Volume 返回卷的空间、文件系统和健康状态；Get-Disk/Get-Partition 更偏底层结构。"
  },
  {
    "id": "z146-terminal-windows-225",
    "platform": "windows",
    "group": "安全与加密",
    "groupId": "sec",
    "prompt": "把当前用户证书存储中的一张证书导出为文件，用哪条？（变式 9）",
    "options": [
      "Import-Certificate -FilePath out.cer",
      "Export-Certificate -Cert $cert -FilePath out.cer",
      "New-SelfSignedCertificate -DnsName example.com",
      "Get-Credential"
    ],
    "answer": 1,
    "explain": "Export-Certificate 负责导出；Import 是导入，New-SelfSignedCertificate 是新建自签名证书。"
  },
  {
    "id": "z146-terminal-windows-226",
    "platform": "windows",
    "group": "基础与导航",
    "groupId": "nav",
    "prompt": "查看当前 PowerShell 会话执行过的命令，用哪条？（变式 10）",
    "options": [
      "Get-Command",
      "Get-History",
      "Get-EventLog",
      "history"
    ],
    "answer": 1,
    "explain": "Get-History 返回当前会话的命令历史；Get-Command 查命令本身，Get-EventLog 查事件日志。"
  },
  {
    "id": "z146-terminal-windows-227",
    "platform": "windows",
    "group": "文件与目录",
    "groupId": "file",
    "prompt": "读取单个 report.txt 的长度和修改时间，用哪条？（变式 10）",
    "options": [
      "Get-ChildItem .\\report.txt",
      "Get-Item .\\report.txt",
      "Select-String .\\report.txt",
      "Get-Content .\\report.txt"
    ],
    "answer": 1,
    "explain": "Get-Item 返回单个文件对象及属性；Get-ChildItem 适合批量枚举，Get-Content 读内容，Select-String 做文本匹配。"
  },
  {
    "id": "z146-terminal-windows-228",
    "platform": "windows",
    "group": "查看与文本",
    "groupId": "view",
    "prompt": "只显示前 5 个进程的 Name 和 CPU，用哪条？（变式 10）",
    "options": [
      "Get-Process | Format-List Name,CPU",
      "Get-Process | Measure-Object CPU",
      "Get-Process | Where-Object { $_.CPU -gt 0 }",
      "Get-Process | Select-Object -First 5 Name,CPU"
    ],
    "answer": 3,
    "explain": "Select-Object -First 5 Name,CPU 只保留前五项和两个属性；Where-Object 过滤，Format-List 全量展示，Measure-Object 做统计。"
  },
  {
    "id": "z146-terminal-windows-229",
    "platform": "windows",
    "group": "权限与账号",
    "groupId": "perm",
    "prompt": "列出本机所有本地用户组，用哪条？（变式 10）",
    "options": [
      "whoami /groups",
      "Get-ADGroup",
      "Get-LocalUser",
      "Get-LocalGroup"
    ],
    "answer": 3,
    "explain": "Get-LocalGroup 列出本地组；Get-LocalUser 列用户，Get-ADGroup 面向域，whoami /groups 只显示当前用户所属组。"
  },
  {
    "id": "z146-terminal-windows-230",
    "platform": "windows",
    "group": "进程与系统",
    "groupId": "proc",
    "prompt": "脚本启动 notepad 后，想等它退出再继续，用哪条？（变式 10）",
    "options": [
      "Get-Process notepad",
      "Stop-Process -Name notepad",
      "Start-Process notepad",
      "Wait-Process -Name notepad"
    ],
    "answer": 3,
    "explain": "Wait-Process 会阻塞到进程退出；Stop-Process 结束进程，Start-Process 只启动，Get-Process 只查看。"
  },
  {
    "id": "z146-terminal-windows-231",
    "platform": "windows",
    "group": "网络与远程",
    "groupId": "net",
    "prompt": "用 PowerShell 向 example.com 发 4 次连通性测试，用哪条？（变式 10）",
    "options": [
      "Resolve-DnsName example.com",
      "Test-NetConnection example.com",
      "Test-Connection example.com -Count 4",
      "ping example.com -n 4"
    ],
    "answer": 2,
    "explain": "Test-Connection 是 PowerShell 的 ping 封装，-Count 指定次数；ping.exe 也能用，但不是 PowerShell 命令。"
  },
  {
    "id": "z146-terminal-windows-232",
    "platform": "windows",
    "group": "开发与版本控制",
    "groupId": "dev",
    "prompt": "查看已安装的 .NET SDK、运行时和架构，用哪条？（变式 10）",
    "options": [
      "msbuild -version",
      "nuget --version",
      "dotnet --list-sdks",
      "dotnet --info"
    ],
    "answer": 3,
    "explain": "dotnet --info 汇总 SDK、运行时和环境；--list-sdks 只列 SDK，nuget 和 msbuild 是另外的工具。"
  },
  {
    "id": "z146-terminal-windows-233",
    "platform": "windows",
    "group": "包管理与运行时",
    "groupId": "pkg",
    "prompt": "搜索 NuGet 源中的 Newtonsoft.Json 包，用哪条？（变式 10）",
    "options": [
      "nuget install Newtonsoft.Json",
      "nuget sources",
      "dotnet list package",
      "nuget list Newtonsoft.Json"
    ],
    "answer": 3,
    "explain": "nuget list 搜索包和版本；dotnet list package 看项目已引用包，install 直接安装，sources 管源地址。"
  },
  {
    "id": "z146-terminal-windows-234",
    "platform": "windows",
    "group": "磁盘与归档",
    "groupId": "disk",
    "prompt": "把 E: 盘格式化为 exFAT（会清空数据），用哪条？（变式 10）",
    "options": [
      "New-Volume -DriveLetter E -FileSystem exFAT",
      "Format-Volume -DriveLetter E -FileSystem exFAT",
      "Clear-Disk -Number 1",
      "Optimize-Volume -DriveLetter E"
    ],
    "answer": 1,
    "explain": "Format-Volume 对现有卷做格式化；Clear-Disk 清分区表，New-Volume 创建新卷，Optimize-Volume 只做优化。执行前必须确认盘符并备份。"
  },
  {
    "id": "z146-terminal-windows-235",
    "platform": "windows",
    "group": "安全与加密",
    "groupId": "sec",
    "prompt": "把明文 P@ssw0rd 转成 SecureString 供凭据对象使用，用哪条？（变式 10）",
    "options": [
      "ConvertTo-SecureString 'P@ssw0rd' -AsPlainText -Force",
      "Protect-CmsMessage",
      "Get-Credential",
      "Read-Host -AsSecureString"
    ],
    "answer": 0,
    "explain": "ConvertTo-SecureString 把已知明文转成 SecureString；Read-Host 从输入读取，Get-Credential 弹窗，Protect-CmsMessage 做 CMS 加密。"
  },
  {
    "id": "z146-terminal-windows-236",
    "platform": "windows",
    "group": "容器与云",
    "groupId": "container",
    "prompt": "列出 Podman 中包括已停止在内的所有容器，用哪条？（变式 10）",
    "options": [
      "docker ps",
      "kubectl get pods",
      "podman ps -a",
      "podman images"
    ],
    "answer": 2,
    "explain": "podman ps -a 显示所有容器；docker ps 默认只看运行中，images 看镜像，kubectl 面向 Kubernetes。"
  },
  {
    "id": "z146-terminal-windows-237",
    "platform": "windows",
    "group": "多媒体与文档",
    "groupId": "media",
    "prompt": "用 FFmpeg 自带播放器快速预览 demo.mp4，用哪条？（变式 10）",
    "options": [
      "vlc --headless .\\demo.mp4",
      "ffplay .\\demo.mp4",
      "mpv --no-video .\\demo.mp4",
      "ffmpeg -i .\\demo.mp4"
    ],
    "answer": 1,
    "explain": "ffplay 是 FFmpeg 套件中的播放器；ffmpeg -i 只探测信息，vlc 和 mpv 是另外的播放器，不是 FFmpeg 自带。"
  },
  {
    "id": "z146-terminal-windows-238",
    "platform": "windows",
    "group": "平台专属",
    "groupId": "os",
    "prompt": "查看最近安装的 Windows 补丁，按安装时间倒序，用哪条？（变式 10）",
    "options": [
      "Get-HotFix",
      "Get-HotFix | Sort-Object InstalledOn -Descending",
      "Get-ComputerInfo",
      "Get-WinEvent -LogName System"
    ],
    "answer": 1,
    "explain": "Get-HotFix 取补丁列表，再按 InstalledOn 倒序才能看最近的；Get-WinEvent 和 Get-ComputerInfo 不专门列补丁。"
  },
  {
    "id": "z146-terminal-windows-239",
    "platform": "windows",
    "group": "别名与符号",
    "groupId": "alias",
    "prompt": "查看 ll 这个 PowerShell 别名实际指向哪条命令，用哪条？（变式 10）",
    "options": [
      "where.exe ll",
      "Get-Alias ll",
      "Get-History ll",
      "Get-Command ll"
    ],
    "answer": 1,
    "explain": "Get-Alias 专门查询别名定义；Get-Command 查命令，where.exe 只找可执行文件，Get-History 看历史。"
  },
  {
    "id": "z146-terminal-windows-240",
    "platform": "windows",
    "group": "其他工具",
    "groupId": "other",
    "prompt": "用记事本打开当前目录的 notes.txt，用哪条？（变式 10）",
    "options": [
      "notepad .\\notes.txt",
      "start .\\notes.txt",
      "edit .\\notes.txt",
      "type .\\notes.txt"
    ],
    "answer": 0,
    "explain": "notepad 路径 会直接用记事本打开；start 用默认关联程序，type 在终端打印内容，edit 不是 Windows 默认命令。"
  },
  {
    "id": "z146-terminal-windows-241",
    "platform": "windows",
    "group": "基础与导航",
    "groupId": "nav",
    "prompt": "PowerShell 中返回当前工作目录对象的 cmdlet 是哪条？（变式 10）",
    "options": [
      "Get-Location",
      "Get-ChildItem",
      "Resolve-Path",
      "Set-Location"
    ],
    "answer": 0,
    "explain": "Get-Location 返回当前目录对象；Set-Location 是切换目录，Resolve-Path 解析路径。"
  },
  {
    "id": "z146-terminal-windows-242",
    "platform": "windows",
    "group": "文件与目录",
    "groupId": "file",
    "prompt": "递归查找当前目录下所有 .log 文件，用哪条？（变式 10）",
    "options": [
      "Get-ChildItem *.log",
      "Select-String *.log",
      "Copy-Item *.log",
      "Get-ChildItem -Recurse -Filter *.log"
    ],
    "answer": 3,
    "explain": "Get-ChildItem -Recurse -Filter 会进入子目录并按扩展名过滤；不带 -Recurse 只看当前层。"
  },
  {
    "id": "z146-terminal-windows-243",
    "platform": "windows",
    "group": "查看与文本",
    "groupId": "view",
    "prompt": "只查看 app.log 的最后 20 行，用哪条？（变式 10）",
    "options": [
      "Get-Content app.log -Head 20",
      "Set-Content app.log -Tail 20",
      "Out-File app.log -Tail 20",
      "Get-Content app.log -Tail 20"
    ],
    "answer": 3,
    "explain": "Get-Content -Tail 20 读取末尾 20 行；-Head 读开头，Set-Content/Out-File 是写入。"
  },
  {
    "id": "z146-terminal-windows-244",
    "platform": "windows",
    "group": "权限与账号",
    "groupId": "perm",
    "prompt": "查看文件或目录当前的 ACL 权限，用哪条？（变式 10）",
    "options": [
      "Get-Acl .\\data",
      "icacls .\\data /grant Everyone:F",
      "Get-Item .\\data",
      "Set-Acl .\\data"
    ],
    "answer": 0,
    "explain": "Get-Acl 读取访问控制列表；Set-Acl 是写入，icacls /grant 会修改权限。"
  },
  {
    "id": "z146-terminal-windows-245",
    "platform": "windows",
    "group": "进程与系统",
    "groupId": "proc",
    "prompt": "按进程名停止所有 notepad 进程，用哪条？（变式 10）",
    "options": [
      "Stop-Process -Name notepad",
      "Get-Process notepad",
      "Wait-Process notepad",
      "Start-Process notepad"
    ],
    "answer": 0,
    "explain": "Stop-Process -Name 按名称终止进程；Get-Process 只查看，Start-Process 是启动。"
  },
  {
    "id": "z146-terminal-windows-246",
    "platform": "windows",
    "group": "网络与远程",
    "groupId": "net",
    "prompt": "测试到 example.com 的 443 端口是否可连接，用哪条？（变式 10）",
    "options": [
      "Test-Connection example.com",
      "Resolve-DnsName example.com",
      "Get-NetTCPConnection -RemotePort 443",
      "Test-NetConnection example.com -Port 443"
    ],
    "answer": 3,
    "explain": "Test-NetConnection -Port 会发起 TCP 连接测试；Test-Connection 只做 ICMP ping。"
  },
  {
    "id": "z146-terminal-windows-247",
    "platform": "windows",
    "group": "开发与版本控制",
    "groupId": "dev",
    "prompt": "列出本机安装的 .NET SDK 版本，用哪条？（变式 10）",
    "options": [
      "dotnet --info",
      "dotnet build",
      "nuget list",
      "dotnet --list-sdks"
    ],
    "answer": 3,
    "explain": "dotnet --list-sdks 专门列出 SDK；--info 显示整体环境信息，包含但不限于 SDK 列表。"
  },
  {
    "id": "z146-terminal-windows-248",
    "platform": "windows",
    "group": "包管理与运行时",
    "groupId": "pkg",
    "prompt": "用 winget 查看本机已安装的软件，用哪条？（变式 10）",
    "options": [
      "winget search",
      "winget install",
      "Get-Package",
      "winget list"
    ],
    "answer": 3,
    "explain": "winget list 列出已安装；winget search 搜索源，install 安装，Get-Package 属于 PackageManagement。"
  },
  {
    "id": "z146-terminal-windows-249",
    "platform": "windows",
    "group": "磁盘与归档",
    "groupId": "disk",
    "prompt": "查看所有卷的剩余空间和文件系统类型，用哪条？（变式 10）",
    "options": [
      "Get-Disk",
      "Get-Volume",
      "Format-Volume",
      "Get-Partition"
    ],
    "answer": 1,
    "explain": "Get-Volume 返回卷的空间、文件系统和健康状态；Get-Disk/Get-Partition 更偏底层结构。"
  },
  {
    "id": "z146-terminal-windows-250",
    "platform": "windows",
    "group": "安全与加密",
    "groupId": "sec",
    "prompt": "把当前用户证书存储中的一张证书导出为文件，用哪条？（变式 10）",
    "options": [
      "Export-Certificate -Cert $cert -FilePath out.cer",
      "New-SelfSignedCertificate -DnsName example.com",
      "Get-Credential",
      "Import-Certificate -FilePath out.cer"
    ],
    "answer": 0,
    "explain": "Export-Certificate 负责导出；Import 是导入，New-SelfSignedCertificate 是新建自签名证书。"
  },
  {
    "id": "z146-terminal-windows-251",
    "platform": "windows",
    "group": "基础与导航",
    "groupId": "nav",
    "prompt": "查看当前 PowerShell 会话执行过的命令，用哪条？（变式 11）",
    "options": [
      "Get-History",
      "Get-EventLog",
      "history",
      "Get-Command"
    ],
    "answer": 0,
    "explain": "Get-History 返回当前会话的命令历史；Get-Command 查命令本身，Get-EventLog 查事件日志。"
  },
  {
    "id": "z146-terminal-windows-252",
    "platform": "windows",
    "group": "文件与目录",
    "groupId": "file",
    "prompt": "读取单个 report.txt 的长度和修改时间，用哪条？（变式 11）",
    "options": [
      "Select-String .\\report.txt",
      "Get-Item .\\report.txt",
      "Get-Content .\\report.txt",
      "Get-ChildItem .\\report.txt"
    ],
    "answer": 1,
    "explain": "Get-Item 返回单个文件对象及属性；Get-ChildItem 适合批量枚举，Get-Content 读内容，Select-String 做文本匹配。"
  },
  {
    "id": "z146-terminal-windows-253",
    "platform": "windows",
    "group": "查看与文本",
    "groupId": "view",
    "prompt": "只显示前 5 个进程的 Name 和 CPU，用哪条？（变式 11）",
    "options": [
      "Get-Process | Format-List Name,CPU",
      "Get-Process | Select-Object -First 5 Name,CPU",
      "Get-Process | Where-Object { $_.CPU -gt 0 }",
      "Get-Process | Measure-Object CPU"
    ],
    "answer": 1,
    "explain": "Select-Object -First 5 Name,CPU 只保留前五项和两个属性；Where-Object 过滤，Format-List 全量展示，Measure-Object 做统计。"
  },
  {
    "id": "z146-terminal-windows-254",
    "platform": "windows",
    "group": "权限与账号",
    "groupId": "perm",
    "prompt": "列出本机所有本地用户组，用哪条？（变式 11）",
    "options": [
      "Get-LocalGroup",
      "Get-LocalUser",
      "whoami /groups",
      "Get-ADGroup"
    ],
    "answer": 0,
    "explain": "Get-LocalGroup 列出本地组；Get-LocalUser 列用户，Get-ADGroup 面向域，whoami /groups 只显示当前用户所属组。"
  },
  {
    "id": "z146-terminal-windows-255",
    "platform": "windows",
    "group": "进程与系统",
    "groupId": "proc",
    "prompt": "脚本启动 notepad 后，想等它退出再继续，用哪条？（变式 11）",
    "options": [
      "Wait-Process -Name notepad",
      "Start-Process notepad",
      "Stop-Process -Name notepad",
      "Get-Process notepad"
    ],
    "answer": 0,
    "explain": "Wait-Process 会阻塞到进程退出；Stop-Process 结束进程，Start-Process 只启动，Get-Process 只查看。"
  },
  {
    "id": "z146-terminal-windows-256",
    "platform": "windows",
    "group": "网络与远程",
    "groupId": "net",
    "prompt": "用 PowerShell 向 example.com 发 4 次连通性测试，用哪条？（变式 11）",
    "options": [
      "ping example.com -n 4",
      "Test-Connection example.com -Count 4",
      "Resolve-DnsName example.com",
      "Test-NetConnection example.com"
    ],
    "answer": 1,
    "explain": "Test-Connection 是 PowerShell 的 ping 封装，-Count 指定次数；ping.exe 也能用，但不是 PowerShell 命令。"
  },
  {
    "id": "z146-terminal-windows-257",
    "platform": "windows",
    "group": "开发与版本控制",
    "groupId": "dev",
    "prompt": "查看已安装的 .NET SDK、运行时和架构，用哪条？（变式 11）",
    "options": [
      "msbuild -version",
      "nuget --version",
      "dotnet --info",
      "dotnet --list-sdks"
    ],
    "answer": 2,
    "explain": "dotnet --info 汇总 SDK、运行时和环境；--list-sdks 只列 SDK，nuget 和 msbuild 是另外的工具。"
  },
  {
    "id": "z146-terminal-windows-258",
    "platform": "windows",
    "group": "包管理与运行时",
    "groupId": "pkg",
    "prompt": "搜索 NuGet 源中的 Newtonsoft.Json 包，用哪条？（变式 11）",
    "options": [
      "dotnet list package",
      "nuget list Newtonsoft.Json",
      "nuget sources",
      "nuget install Newtonsoft.Json"
    ],
    "answer": 1,
    "explain": "nuget list 搜索包和版本；dotnet list package 看项目已引用包，install 直接安装，sources 管源地址。"
  },
  {
    "id": "z146-terminal-windows-259",
    "platform": "windows",
    "group": "磁盘与归档",
    "groupId": "disk",
    "prompt": "把 E: 盘格式化为 exFAT（会清空数据），用哪条？（变式 11）",
    "options": [
      "New-Volume -DriveLetter E -FileSystem exFAT",
      "Optimize-Volume -DriveLetter E",
      "Clear-Disk -Number 1",
      "Format-Volume -DriveLetter E -FileSystem exFAT"
    ],
    "answer": 3,
    "explain": "Format-Volume 对现有卷做格式化；Clear-Disk 清分区表，New-Volume 创建新卷，Optimize-Volume 只做优化。执行前必须确认盘符并备份。"
  },
  {
    "id": "z146-terminal-windows-260",
    "platform": "windows",
    "group": "安全与加密",
    "groupId": "sec",
    "prompt": "把明文 P@ssw0rd 转成 SecureString 供凭据对象使用，用哪条？（变式 11）",
    "options": [
      "Read-Host -AsSecureString",
      "Get-Credential",
      "Protect-CmsMessage",
      "ConvertTo-SecureString 'P@ssw0rd' -AsPlainText -Force"
    ],
    "answer": 3,
    "explain": "ConvertTo-SecureString 把已知明文转成 SecureString；Read-Host 从输入读取，Get-Credential 弹窗，Protect-CmsMessage 做 CMS 加密。"
  },
  {
    "id": "z146-terminal-windows-261",
    "platform": "windows",
    "group": "容器与云",
    "groupId": "container",
    "prompt": "列出 Podman 中包括已停止在内的所有容器，用哪条？（变式 11）",
    "options": [
      "podman images",
      "podman ps -a",
      "kubectl get pods",
      "docker ps"
    ],
    "answer": 1,
    "explain": "podman ps -a 显示所有容器；docker ps 默认只看运行中，images 看镜像，kubectl 面向 Kubernetes。"
  },
  {
    "id": "z146-terminal-windows-262",
    "platform": "windows",
    "group": "多媒体与文档",
    "groupId": "media",
    "prompt": "用 FFmpeg 自带播放器快速预览 demo.mp4，用哪条？（变式 11）",
    "options": [
      "ffplay .\\demo.mp4",
      "ffmpeg -i .\\demo.mp4",
      "mpv --no-video .\\demo.mp4",
      "vlc --headless .\\demo.mp4"
    ],
    "answer": 0,
    "explain": "ffplay 是 FFmpeg 套件中的播放器；ffmpeg -i 只探测信息，vlc 和 mpv 是另外的播放器，不是 FFmpeg 自带。"
  },
  {
    "id": "z146-terminal-windows-263",
    "platform": "windows",
    "group": "平台专属",
    "groupId": "os",
    "prompt": "查看最近安装的 Windows 补丁，按安装时间倒序，用哪条？（变式 11）",
    "options": [
      "Get-ComputerInfo",
      "Get-HotFix | Sort-Object InstalledOn -Descending",
      "Get-WinEvent -LogName System",
      "Get-HotFix"
    ],
    "answer": 1,
    "explain": "Get-HotFix 取补丁列表，再按 InstalledOn 倒序才能看最近的；Get-WinEvent 和 Get-ComputerInfo 不专门列补丁。"
  },
  {
    "id": "z146-terminal-windows-264",
    "platform": "windows",
    "group": "别名与符号",
    "groupId": "alias",
    "prompt": "查看 ll 这个 PowerShell 别名实际指向哪条命令，用哪条？（变式 11）",
    "options": [
      "Get-Alias ll",
      "Get-History ll",
      "Get-Command ll",
      "where.exe ll"
    ],
    "answer": 0,
    "explain": "Get-Alias 专门查询别名定义；Get-Command 查命令，where.exe 只找可执行文件，Get-History 看历史。"
  },
  {
    "id": "z146-terminal-windows-265",
    "platform": "windows",
    "group": "其他工具",
    "groupId": "other",
    "prompt": "用记事本打开当前目录的 notes.txt，用哪条？（变式 11）",
    "options": [
      "edit .\\notes.txt",
      "start .\\notes.txt",
      "type .\\notes.txt",
      "notepad .\\notes.txt"
    ],
    "answer": 3,
    "explain": "notepad 路径 会直接用记事本打开；start 用默认关联程序，type 在终端打印内容，edit 不是 Windows 默认命令。"
  },
  {
    "id": "z146-terminal-windows-266",
    "platform": "windows",
    "group": "基础与导航",
    "groupId": "nav",
    "prompt": "PowerShell 中返回当前工作目录对象的 cmdlet 是哪条？（变式 11）",
    "options": [
      "Set-Location",
      "Get-ChildItem",
      "Get-Location",
      "Resolve-Path"
    ],
    "answer": 2,
    "explain": "Get-Location 返回当前目录对象；Set-Location 是切换目录，Resolve-Path 解析路径。"
  },
  {
    "id": "z146-terminal-windows-267",
    "platform": "windows",
    "group": "文件与目录",
    "groupId": "file",
    "prompt": "递归查找当前目录下所有 .log 文件，用哪条？（变式 11）",
    "options": [
      "Get-ChildItem -Recurse -Filter *.log",
      "Select-String *.log",
      "Get-ChildItem *.log",
      "Copy-Item *.log"
    ],
    "answer": 0,
    "explain": "Get-ChildItem -Recurse -Filter 会进入子目录并按扩展名过滤；不带 -Recurse 只看当前层。"
  },
  {
    "id": "z146-terminal-windows-268",
    "platform": "windows",
    "group": "查看与文本",
    "groupId": "view",
    "prompt": "只查看 app.log 的最后 20 行，用哪条？（变式 11）",
    "options": [
      "Get-Content app.log -Tail 20",
      "Set-Content app.log -Tail 20",
      "Get-Content app.log -Head 20",
      "Out-File app.log -Tail 20"
    ],
    "answer": 0,
    "explain": "Get-Content -Tail 20 读取末尾 20 行；-Head 读开头，Set-Content/Out-File 是写入。"
  },
  {
    "id": "z146-terminal-windows-269",
    "platform": "windows",
    "group": "权限与账号",
    "groupId": "perm",
    "prompt": "查看文件或目录当前的 ACL 权限，用哪条？（变式 11）",
    "options": [
      "Set-Acl .\\data",
      "icacls .\\data /grant Everyone:F",
      "Get-Acl .\\data",
      "Get-Item .\\data"
    ],
    "answer": 2,
    "explain": "Get-Acl 读取访问控制列表；Set-Acl 是写入，icacls /grant 会修改权限。"
  },
  {
    "id": "z146-terminal-windows-270",
    "platform": "windows",
    "group": "进程与系统",
    "groupId": "proc",
    "prompt": "按进程名停止所有 notepad 进程，用哪条？（变式 11）",
    "options": [
      "Start-Process notepad",
      "Get-Process notepad",
      "Stop-Process -Name notepad",
      "Wait-Process notepad"
    ],
    "answer": 2,
    "explain": "Stop-Process -Name 按名称终止进程；Get-Process 只查看，Start-Process 是启动。"
  },
  {
    "id": "z146-terminal-windows-271",
    "platform": "windows",
    "group": "网络与远程",
    "groupId": "net",
    "prompt": "测试到 example.com 的 443 端口是否可连接，用哪条？（变式 11）",
    "options": [
      "Test-NetConnection example.com -Port 443",
      "Resolve-DnsName example.com",
      "Test-Connection example.com",
      "Get-NetTCPConnection -RemotePort 443"
    ],
    "answer": 0,
    "explain": "Test-NetConnection -Port 会发起 TCP 连接测试；Test-Connection 只做 ICMP ping。"
  },
  {
    "id": "z146-terminal-windows-272",
    "platform": "windows",
    "group": "开发与版本控制",
    "groupId": "dev",
    "prompt": "列出本机安装的 .NET SDK 版本，用哪条？（变式 11）",
    "options": [
      "dotnet --list-sdks",
      "dotnet build",
      "dotnet --info",
      "nuget list"
    ],
    "answer": 0,
    "explain": "dotnet --list-sdks 专门列出 SDK；--info 显示整体环境信息，包含但不限于 SDK 列表。"
  },
  {
    "id": "z146-terminal-windows-273",
    "platform": "windows",
    "group": "包管理与运行时",
    "groupId": "pkg",
    "prompt": "用 winget 查看本机已安装的软件，用哪条？（变式 11）",
    "options": [
      "winget list",
      "winget install",
      "winget search",
      "Get-Package"
    ],
    "answer": 0,
    "explain": "winget list 列出已安装；winget search 搜索源，install 安装，Get-Package 属于 PackageManagement。"
  },
  {
    "id": "z146-terminal-windows-274",
    "platform": "windows",
    "group": "磁盘与归档",
    "groupId": "disk",
    "prompt": "查看所有卷的剩余空间和文件系统类型，用哪条？（变式 11）",
    "options": [
      "Get-Partition",
      "Get-Volume",
      "Get-Disk",
      "Format-Volume"
    ],
    "answer": 1,
    "explain": "Get-Volume 返回卷的空间、文件系统和健康状态；Get-Disk/Get-Partition 更偏底层结构。"
  },
  {
    "id": "z146-terminal-windows-275",
    "platform": "windows",
    "group": "安全与加密",
    "groupId": "sec",
    "prompt": "把当前用户证书存储中的一张证书导出为文件，用哪条？（变式 11）",
    "options": [
      "Import-Certificate -FilePath out.cer",
      "New-SelfSignedCertificate -DnsName example.com",
      "Export-Certificate -Cert $cert -FilePath out.cer",
      "Get-Credential"
    ],
    "answer": 2,
    "explain": "Export-Certificate 负责导出；Import 是导入，New-SelfSignedCertificate 是新建自签名证书。"
  },
  {
    "id": "z146-terminal-windows-276",
    "platform": "windows",
    "group": "基础与导航",
    "groupId": "nav",
    "prompt": "查看当前 PowerShell 会话执行过的命令，用哪条？（变式 12）",
    "options": [
      "Get-Command",
      "Get-EventLog",
      "Get-History",
      "history"
    ],
    "answer": 2,
    "explain": "Get-History 返回当前会话的命令历史；Get-Command 查命令本身，Get-EventLog 查事件日志。"
  },
  {
    "id": "z146-terminal-windows-277",
    "platform": "windows",
    "group": "文件与目录",
    "groupId": "file",
    "prompt": "读取单个 report.txt 的长度和修改时间，用哪条？（变式 12）",
    "options": [
      "Select-String .\\report.txt",
      "Get-Content .\\report.txt",
      "Get-ChildItem .\\report.txt",
      "Get-Item .\\report.txt"
    ],
    "answer": 3,
    "explain": "Get-Item 返回单个文件对象及属性；Get-ChildItem 适合批量枚举，Get-Content 读内容，Select-String 做文本匹配。"
  },
  {
    "id": "z146-terminal-windows-278",
    "platform": "windows",
    "group": "查看与文本",
    "groupId": "view",
    "prompt": "只显示前 5 个进程的 Name 和 CPU，用哪条？（变式 12）",
    "options": [
      "Get-Process | Select-Object -First 5 Name,CPU",
      "Get-Process | Format-List Name,CPU",
      "Get-Process | Measure-Object CPU",
      "Get-Process | Where-Object { $_.CPU -gt 0 }"
    ],
    "answer": 0,
    "explain": "Select-Object -First 5 Name,CPU 只保留前五项和两个属性；Where-Object 过滤，Format-List 全量展示，Measure-Object 做统计。"
  },
  {
    "id": "z146-terminal-windows-279",
    "platform": "windows",
    "group": "权限与账号",
    "groupId": "perm",
    "prompt": "列出本机所有本地用户组，用哪条？（变式 12）",
    "options": [
      "Get-LocalGroup",
      "Get-LocalUser",
      "Get-ADGroup",
      "whoami /groups"
    ],
    "answer": 0,
    "explain": "Get-LocalGroup 列出本地组；Get-LocalUser 列用户，Get-ADGroup 面向域，whoami /groups 只显示当前用户所属组。"
  },
  {
    "id": "z146-terminal-windows-280",
    "platform": "windows",
    "group": "进程与系统",
    "groupId": "proc",
    "prompt": "脚本启动 notepad 后，想等它退出再继续，用哪条？（变式 12）",
    "options": [
      "Stop-Process -Name notepad",
      "Get-Process notepad",
      "Start-Process notepad",
      "Wait-Process -Name notepad"
    ],
    "answer": 3,
    "explain": "Wait-Process 会阻塞到进程退出；Stop-Process 结束进程，Start-Process 只启动，Get-Process 只查看。"
  },
  {
    "id": "z146-terminal-windows-281",
    "platform": "windows",
    "group": "网络与远程",
    "groupId": "net",
    "prompt": "用 PowerShell 向 example.com 发 4 次连通性测试，用哪条？（变式 12）",
    "options": [
      "ping example.com -n 4",
      "Test-Connection example.com -Count 4",
      "Test-NetConnection example.com",
      "Resolve-DnsName example.com"
    ],
    "answer": 1,
    "explain": "Test-Connection 是 PowerShell 的 ping 封装，-Count 指定次数；ping.exe 也能用，但不是 PowerShell 命令。"
  },
  {
    "id": "z146-terminal-windows-282",
    "platform": "windows",
    "group": "开发与版本控制",
    "groupId": "dev",
    "prompt": "查看已安装的 .NET SDK、运行时和架构，用哪条？（变式 12）",
    "options": [
      "msbuild -version",
      "nuget --version",
      "dotnet --info",
      "dotnet --list-sdks"
    ],
    "answer": 2,
    "explain": "dotnet --info 汇总 SDK、运行时和环境；--list-sdks 只列 SDK，nuget 和 msbuild 是另外的工具。"
  },
  {
    "id": "z146-terminal-windows-283",
    "platform": "windows",
    "group": "包管理与运行时",
    "groupId": "pkg",
    "prompt": "搜索 NuGet 源中的 Newtonsoft.Json 包，用哪条？（变式 12）",
    "options": [
      "nuget sources",
      "nuget install Newtonsoft.Json",
      "dotnet list package",
      "nuget list Newtonsoft.Json"
    ],
    "answer": 3,
    "explain": "nuget list 搜索包和版本；dotnet list package 看项目已引用包，install 直接安装，sources 管源地址。"
  },
  {
    "id": "z146-terminal-windows-284",
    "platform": "windows",
    "group": "磁盘与归档",
    "groupId": "disk",
    "prompt": "把 E: 盘格式化为 exFAT（会清空数据），用哪条？（变式 12）",
    "options": [
      "Optimize-Volume -DriveLetter E",
      "New-Volume -DriveLetter E -FileSystem exFAT",
      "Format-Volume -DriveLetter E -FileSystem exFAT",
      "Clear-Disk -Number 1"
    ],
    "answer": 2,
    "explain": "Format-Volume 对现有卷做格式化；Clear-Disk 清分区表，New-Volume 创建新卷，Optimize-Volume 只做优化。执行前必须确认盘符并备份。"
  },
  {
    "id": "z146-terminal-windows-285",
    "platform": "windows",
    "group": "安全与加密",
    "groupId": "sec",
    "prompt": "把明文 P@ssw0rd 转成 SecureString 供凭据对象使用，用哪条？（变式 12）",
    "options": [
      "ConvertTo-SecureString 'P@ssw0rd' -AsPlainText -Force",
      "Read-Host -AsSecureString",
      "Protect-CmsMessage",
      "Get-Credential"
    ],
    "answer": 0,
    "explain": "ConvertTo-SecureString 把已知明文转成 SecureString；Read-Host 从输入读取，Get-Credential 弹窗，Protect-CmsMessage 做 CMS 加密。"
  },
  {
    "id": "z146-terminal-windows-286",
    "platform": "windows",
    "group": "容器与云",
    "groupId": "container",
    "prompt": "列出 Podman 中包括已停止在内的所有容器，用哪条？（变式 12）",
    "options": [
      "docker ps",
      "podman images",
      "kubectl get pods",
      "podman ps -a"
    ],
    "answer": 3,
    "explain": "podman ps -a 显示所有容器；docker ps 默认只看运行中，images 看镜像，kubectl 面向 Kubernetes。"
  },
  {
    "id": "z146-terminal-windows-287",
    "platform": "windows",
    "group": "多媒体与文档",
    "groupId": "media",
    "prompt": "用 FFmpeg 自带播放器快速预览 demo.mp4，用哪条？（变式 12）",
    "options": [
      "ffplay .\\demo.mp4",
      "vlc --headless .\\demo.mp4",
      "ffmpeg -i .\\demo.mp4",
      "mpv --no-video .\\demo.mp4"
    ],
    "answer": 0,
    "explain": "ffplay 是 FFmpeg 套件中的播放器；ffmpeg -i 只探测信息，vlc 和 mpv 是另外的播放器，不是 FFmpeg 自带。"
  },
  {
    "id": "z146-terminal-windows-288",
    "platform": "windows",
    "group": "平台专属",
    "groupId": "os",
    "prompt": "查看最近安装的 Windows 补丁，按安装时间倒序，用哪条？（变式 12）",
    "options": [
      "Get-ComputerInfo",
      "Get-WinEvent -LogName System",
      "Get-HotFix",
      "Get-HotFix | Sort-Object InstalledOn -Descending"
    ],
    "answer": 3,
    "explain": "Get-HotFix 取补丁列表，再按 InstalledOn 倒序才能看最近的；Get-WinEvent 和 Get-ComputerInfo 不专门列补丁。"
  },
  {
    "id": "z146-terminal-windows-289",
    "platform": "windows",
    "group": "别名与符号",
    "groupId": "alias",
    "prompt": "查看 ll 这个 PowerShell 别名实际指向哪条命令，用哪条？（变式 12）",
    "options": [
      "where.exe ll",
      "Get-History ll",
      "Get-Alias ll",
      "Get-Command ll"
    ],
    "answer": 2,
    "explain": "Get-Alias 专门查询别名定义；Get-Command 查命令，where.exe 只找可执行文件，Get-History 看历史。"
  },
  {
    "id": "z146-terminal-windows-290",
    "platform": "windows",
    "group": "其他工具",
    "groupId": "other",
    "prompt": "用记事本打开当前目录的 notes.txt，用哪条？（变式 12）",
    "options": [
      "edit .\\notes.txt",
      "type .\\notes.txt",
      "notepad .\\notes.txt",
      "start .\\notes.txt"
    ],
    "answer": 2,
    "explain": "notepad 路径 会直接用记事本打开；start 用默认关联程序，type 在终端打印内容，edit 不是 Windows 默认命令。"
  },
  {
    "id": "z146-terminal-windows-291",
    "platform": "windows",
    "group": "基础与导航",
    "groupId": "nav",
    "prompt": "PowerShell 中返回当前工作目录对象的 cmdlet 是哪条？（变式 12）",
    "options": [
      "Get-ChildItem",
      "Set-Location",
      "Resolve-Path",
      "Get-Location"
    ],
    "answer": 3,
    "explain": "Get-Location 返回当前目录对象；Set-Location 是切换目录，Resolve-Path 解析路径。"
  },
  {
    "id": "z146-terminal-windows-292",
    "platform": "windows",
    "group": "文件与目录",
    "groupId": "file",
    "prompt": "递归查找当前目录下所有 .log 文件，用哪条？（变式 12）",
    "options": [
      "Select-String *.log",
      "Get-ChildItem -Recurse -Filter *.log",
      "Copy-Item *.log",
      "Get-ChildItem *.log"
    ],
    "answer": 1,
    "explain": "Get-ChildItem -Recurse -Filter 会进入子目录并按扩展名过滤；不带 -Recurse 只看当前层。"
  },
  {
    "id": "z146-terminal-windows-293",
    "platform": "windows",
    "group": "查看与文本",
    "groupId": "view",
    "prompt": "只查看 app.log 的最后 20 行，用哪条？（变式 12）",
    "options": [
      "Set-Content app.log -Tail 20",
      "Get-Content app.log -Tail 20",
      "Out-File app.log -Tail 20",
      "Get-Content app.log -Head 20"
    ],
    "answer": 1,
    "explain": "Get-Content -Tail 20 读取末尾 20 行；-Head 读开头，Set-Content/Out-File 是写入。"
  },
  {
    "id": "z146-terminal-windows-294",
    "platform": "windows",
    "group": "权限与账号",
    "groupId": "perm",
    "prompt": "查看文件或目录当前的 ACL 权限，用哪条？（变式 12）",
    "options": [
      "icacls .\\data /grant Everyone:F",
      "Set-Acl .\\data",
      "Get-Item .\\data",
      "Get-Acl .\\data"
    ],
    "answer": 3,
    "explain": "Get-Acl 读取访问控制列表；Set-Acl 是写入，icacls /grant 会修改权限。"
  },
  {
    "id": "z146-terminal-windows-295",
    "platform": "windows",
    "group": "进程与系统",
    "groupId": "proc",
    "prompt": "按进程名停止所有 notepad 进程，用哪条？（变式 12）",
    "options": [
      "Get-Process notepad",
      "Start-Process notepad",
      "Wait-Process notepad",
      "Stop-Process -Name notepad"
    ],
    "answer": 3,
    "explain": "Stop-Process -Name 按名称终止进程；Get-Process 只查看，Start-Process 是启动。"
  },
  {
    "id": "z146-terminal-windows-296",
    "platform": "windows",
    "group": "网络与远程",
    "groupId": "net",
    "prompt": "测试到 example.com 的 443 端口是否可连接，用哪条？（变式 12）",
    "options": [
      "Resolve-DnsName example.com",
      "Test-NetConnection example.com -Port 443",
      "Get-NetTCPConnection -RemotePort 443",
      "Test-Connection example.com"
    ],
    "answer": 1,
    "explain": "Test-NetConnection -Port 会发起 TCP 连接测试；Test-Connection 只做 ICMP ping。"
  },
  {
    "id": "z146-terminal-windows-297",
    "platform": "windows",
    "group": "开发与版本控制",
    "groupId": "dev",
    "prompt": "列出本机安装的 .NET SDK 版本，用哪条？（变式 12）",
    "options": [
      "dotnet build",
      "dotnet --list-sdks",
      "nuget list",
      "dotnet --info"
    ],
    "answer": 1,
    "explain": "dotnet --list-sdks 专门列出 SDK；--info 显示整体环境信息，包含但不限于 SDK 列表。"
  },
  {
    "id": "z146-terminal-windows-298",
    "platform": "windows",
    "group": "包管理与运行时",
    "groupId": "pkg",
    "prompt": "用 winget 查看本机已安装的软件，用哪条？（变式 12）",
    "options": [
      "winget install",
      "winget list",
      "Get-Package",
      "winget search"
    ],
    "answer": 1,
    "explain": "winget list 列出已安装；winget search 搜索源，install 安装，Get-Package 属于 PackageManagement。"
  },
  {
    "id": "z146-terminal-windows-299",
    "platform": "windows",
    "group": "磁盘与归档",
    "groupId": "disk",
    "prompt": "查看所有卷的剩余空间和文件系统类型，用哪条？（变式 12）",
    "options": [
      "Get-Volume",
      "Get-Partition",
      "Format-Volume",
      "Get-Disk"
    ],
    "answer": 0,
    "explain": "Get-Volume 返回卷的空间、文件系统和健康状态；Get-Disk/Get-Partition 更偏底层结构。"
  },
  {
    "id": "z146-terminal-windows-300",
    "platform": "windows",
    "group": "安全与加密",
    "groupId": "sec",
    "prompt": "把当前用户证书存储中的一张证书导出为文件，用哪条？（变式 12）",
    "options": [
      "New-SelfSignedCertificate -DnsName example.com",
      "Import-Certificate -FilePath out.cer",
      "Get-Credential",
      "Export-Certificate -Cert $cert -FilePath out.cer"
    ],
    "answer": 3,
    "explain": "Export-Certificate 负责导出；Import 是导入，New-SelfSignedCertificate 是新建自签名证书。"
  },
  {
    "id": "z146-terminal-windows-301",
    "platform": "windows",
    "group": "基础与导航",
    "groupId": "nav",
    "prompt": "查看当前 PowerShell 会话执行过的命令，用哪条？（变式 13）",
    "options": [
      "Get-EventLog",
      "Get-History",
      "Get-Command",
      "history"
    ],
    "answer": 1,
    "explain": "Get-History 返回当前会话的命令历史；Get-Command 查命令本身，Get-EventLog 查事件日志。"
  },
  {
    "id": "z146-terminal-windows-302",
    "platform": "windows",
    "group": "文件与目录",
    "groupId": "file",
    "prompt": "读取单个 report.txt 的长度和修改时间，用哪条？（变式 13）",
    "options": [
      "Select-String .\\report.txt",
      "Get-Item .\\report.txt",
      "Get-ChildItem .\\report.txt",
      "Get-Content .\\report.txt"
    ],
    "answer": 1,
    "explain": "Get-Item 返回单个文件对象及属性；Get-ChildItem 适合批量枚举，Get-Content 读内容，Select-String 做文本匹配。"
  },
  {
    "id": "z146-terminal-windows-303",
    "platform": "windows",
    "group": "查看与文本",
    "groupId": "view",
    "prompt": "只显示前 5 个进程的 Name 和 CPU，用哪条？（变式 13）",
    "options": [
      "Get-Process | Select-Object -First 5 Name,CPU",
      "Get-Process | Measure-Object CPU",
      "Get-Process | Where-Object { $_.CPU -gt 0 }",
      "Get-Process | Format-List Name,CPU"
    ],
    "answer": 0,
    "explain": "Select-Object -First 5 Name,CPU 只保留前五项和两个属性；Where-Object 过滤，Format-List 全量展示，Measure-Object 做统计。"
  },
  {
    "id": "z146-terminal-windows-304",
    "platform": "windows",
    "group": "权限与账号",
    "groupId": "perm",
    "prompt": "列出本机所有本地用户组，用哪条？（变式 13）",
    "options": [
      "Get-LocalUser",
      "Get-LocalGroup",
      "whoami /groups",
      "Get-ADGroup"
    ],
    "answer": 1,
    "explain": "Get-LocalGroup 列出本地组；Get-LocalUser 列用户，Get-ADGroup 面向域，whoami /groups 只显示当前用户所属组。"
  },
  {
    "id": "z146-terminal-windows-305",
    "platform": "windows",
    "group": "进程与系统",
    "groupId": "proc",
    "prompt": "脚本启动 notepad 后，想等它退出再继续，用哪条？（变式 13）",
    "options": [
      "Wait-Process -Name notepad",
      "Get-Process notepad",
      "Start-Process notepad",
      "Stop-Process -Name notepad"
    ],
    "answer": 0,
    "explain": "Wait-Process 会阻塞到进程退出；Stop-Process 结束进程，Start-Process 只启动，Get-Process 只查看。"
  },
  {
    "id": "z146-terminal-windows-306",
    "platform": "windows",
    "group": "网络与远程",
    "groupId": "net",
    "prompt": "用 PowerShell 向 example.com 发 4 次连通性测试，用哪条？（变式 13）",
    "options": [
      "Test-Connection example.com -Count 4",
      "ping example.com -n 4",
      "Resolve-DnsName example.com",
      "Test-NetConnection example.com"
    ],
    "answer": 0,
    "explain": "Test-Connection 是 PowerShell 的 ping 封装，-Count 指定次数；ping.exe 也能用，但不是 PowerShell 命令。"
  },
  {
    "id": "z146-terminal-windows-307",
    "platform": "windows",
    "group": "开发与版本控制",
    "groupId": "dev",
    "prompt": "查看已安装的 .NET SDK、运行时和架构，用哪条？（变式 13）",
    "options": [
      "msbuild -version",
      "dotnet --info",
      "nuget --version",
      "dotnet --list-sdks"
    ],
    "answer": 1,
    "explain": "dotnet --info 汇总 SDK、运行时和环境；--list-sdks 只列 SDK，nuget 和 msbuild 是另外的工具。"
  },
  {
    "id": "z146-terminal-windows-308",
    "platform": "windows",
    "group": "包管理与运行时",
    "groupId": "pkg",
    "prompt": "搜索 NuGet 源中的 Newtonsoft.Json 包，用哪条？（变式 13）",
    "options": [
      "nuget install Newtonsoft.Json",
      "dotnet list package",
      "nuget sources",
      "nuget list Newtonsoft.Json"
    ],
    "answer": 3,
    "explain": "nuget list 搜索包和版本；dotnet list package 看项目已引用包，install 直接安装，sources 管源地址。"
  }
]);
window.TERMINAL_QUIZ.total = 1000;
