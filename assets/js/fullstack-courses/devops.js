/* DevOps 与云部署 · 逐课精确内容（z124）。 */
window.FS_COURSE_CFG = {
  "chapters": [
    {
      "id": "devops-ch01",
      "part": 1,
      "number": 1,
      "title": "Linux 服务与进程",
      "summary": "线上服务首先是一个进程。用户、工作目录、环境变量、端口和重启策略决定它能不能稳定运行。",
      "goals": [
        "能解释本章核心：Linux 服务要回答四个问题：用哪个用户跑、工作目录在哪、配置从哪来、失败怎么重启。",
        "能跑通最小验证：写一个 systemd unit：User=app、WorkingDirectory=/srv/app、ExecStart、Restart=on-failure。",
        "能定位一类失败：ExecStart 路径/权限/工作目录；看 journalctl 第一行。",
        "能交付章节产物：把课程 API 配成 systemd 服务，使用专用用户、环境文件和失败重启，并验证日志。"
      ],
      "source": "Linux、Docker、Nginx、GitHub Actions 与云平台部署实践",
      "lessons": [
        {
          "id": "devops-1-1",
          "title": "1.1 用户与工作目录",
          "minutes": 40,
          "lead": "服务用户应最小权限，不用 root；工作目录/日志目录要有明确 owner，避免权限漂移。",
          "source": "Linux、Docker、Nginx、GitHub Actions 与云平台部署实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "服务用户应最小权限，不用 root；工作目录/日志目录要有明确 owner，避免权限漂移。\n\n本课位于本章第 1/5 个口径：上一课是「上一章的验收」，下一课是「环境变量与配置文件」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "Linux 服务要回答四个问题：用哪个用户跑、工作目录在哪、配置从哪来、失败怎么重启。systemd 把这些变成可审计的单元，而不是一串手工命令。\n\n这一层的典型代价是：用 root 跑服务、把密钥写进命令行，会把权限和密钥一起放大；专用用户 + 环境文件。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "写一个 systemd unit：User=app、WorkingDirectory=/srv/app、ExecStart、Restart=on-failure。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "[Unit]\nDescription=Course API\nAfter=network.target\n\n[Service]\nUser=course\nWorkingDirectory=/opt/course-api\nExecStart=/opt/course-api/bin/course-api\nRestart=on-failure\nEnvironmentFile=/etc/course-api/env\n\n[Install]\nWantedBy=multi-user.target",
              "output": "systemctl status course-api → active (running)\nss -ltnp | grep 8080 → java\njournalctl -u course-api -n 20",
              "tip": "用 root 跑服务、把密钥写进命令行，会把权限和密钥一起放大；专用用户 + 环境文件。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：服务启动即退出。检查：ExecStart 路径/权限/工作目录；看 journalctl 第一行。\n\n• 症状：端口被占用。检查：ss -lntp 找进程；不要直接 kill 未知进程。\n\n• 症状：重启风暴。检查：Restart 策略与退避；补 StartLimitInterval。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在把课程社区从本地进程部署成可回滚、可监控的在线服务里，本章的场景是：线上服务首先是一个进程。用户、工作目录、环境变量、端口和重启策略决定它能不能稳定运行。\n\n本章要交付的是：把课程 API 配成 systemd 服务，使用专用用户、环境文件和失败重启，并验证日志。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：systemd 与容器编排的职责不同；EnvironmentFile 权限要 600；不同发行版的 unit 路径不同。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：写一个 systemd unit：User=app、WorkingDirectory=/srv/app、ExecStart、Restart=on-failure。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "服务用户应最小权限，不用 root；工作目录/日志目录要有明确 owner，避免权限漂移。",
            "能独立解释「用户与工作目录」的输入、输出和失败条件。",
            "失败时先检查：症状：服务启动即退出。",
            "交付证据：写一个 systemd unit：User=app、WorkingDirectory=/srv/app、ExecStart、Restart=on-failure。"
          ],
          "practice": "完成本课验证：写一个 systemd unit：User=app、WorkingDirectory=/srv/app、ExecStart、Restart=on-failure。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "devops-1-2",
          "title": "1.2 环境变量与配置文件",
          "minutes": 45,
          "lead": "环境变量与配置文件分层：默认配置进包，环境差异进 env file，密钥进 secret manager。",
          "source": "Linux、Docker、Nginx、GitHub Actions 与云平台部署实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "环境变量与配置文件分层：默认配置进包，环境差异进 env file，密钥进 secret manager。\n\n本课位于本章第 2/5 个口径：上一课是「用户与工作目录」，下一课是「端口与监听」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "Linux 服务要回答四个问题：用哪个用户跑、工作目录在哪、配置从哪来、失败怎么重启。systemd 把这些变成可审计的单元，而不是一串手工命令。\n\n这一层的典型代价是：用 root 跑服务、把密钥写进命令行，会把权限和密钥一起放大；专用用户 + 环境文件。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "用 `systemctl status` 与 `journalctl -u` 查看启动失败原因，记录退出码。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "[Unit]\nDescription=Course API\nAfter=network.target\n\n[Service]\nUser=course\nWorkingDirectory=/opt/course-api\nExecStart=/opt/course-api/bin/course-api\nRestart=on-failure\nEnvironmentFile=/etc/course-api/env\n\n[Install]\nWantedBy=multi-user.target",
              "output": "systemctl status course-api → active (running)\nss -ltnp | grep 8080 → java\njournalctl -u course-api -n 20",
              "tip": "用 root 跑服务、把密钥写进命令行，会把权限和密钥一起放大；专用用户 + 环境文件。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：服务启动即退出。检查：ExecStart 路径/权限/工作目录；看 journalctl 第一行。\n\n• 症状：端口被占用。检查：ss -lntp 找进程；不要直接 kill 未知进程。\n\n• 症状：重启风暴。检查：Restart 策略与退避；补 StartLimitInterval。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在把课程社区从本地进程部署成可回滚、可监控的在线服务里，本章的场景是：线上服务首先是一个进程。用户、工作目录、环境变量、端口和重启策略决定它能不能稳定运行。\n\n本章要交付的是：把课程 API 配成 systemd 服务，使用专用用户、环境文件和失败重启，并验证日志。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：systemd 与容器编排的职责不同；EnvironmentFile 权限要 600；不同发行版的 unit 路径不同。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：用 `systemctl status` 与 `journalctl -u` 查看启动失败原因，记录退出码。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "环境变量与配置文件分层：默认配置进包，环境差异进 env file，密钥进 secret manager。",
            "能独立解释「环境变量与配置文件」的输入、输出和失败条件。",
            "失败时先检查：症状：服务启动即退出。",
            "交付证据：用 `systemctl status` 与 `journalctl -u` 查看启动失败原因，记录退出码。"
          ],
          "practice": "完成本课验证：用 `systemctl status` 与 `journalctl -u` 查看启动失败原因，记录退出码。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "devops-1-3",
          "title": "1.3 端口与监听",
          "minutes": 50,
          "lead": "端口监听要区分 0.0.0.0 与 127.0.0.1；只对内网/代理暴露时不要监听全部网卡。",
          "source": "Linux、Docker、Nginx、GitHub Actions 与云平台部署实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "端口监听要区分 0.0.0.0 与 127.0.0.1；只对内网/代理暴露时不要监听全部网卡。\n\n本课位于本章第 3/5 个口径：上一课是「环境变量与配置文件」，下一课是「systemd 单元」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "Linux 服务要回答四个问题：用哪个用户跑、工作目录在哪、配置从哪来、失败怎么重启。systemd 把这些变成可审计的单元，而不是一串手工命令。\n\n这一层的典型代价是：用 root 跑服务、把密钥写进命令行，会把权限和密钥一起放大；专用用户 + 环境文件。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "把服务监听改成 127.0.0.1，确认外部无法访问、代理仍可访问。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "[Unit]\nDescription=Course API\nAfter=network.target\n\n[Service]\nUser=course\nWorkingDirectory=/opt/course-api\nExecStart=/opt/course-api/bin/course-api\nRestart=on-failure\nEnvironmentFile=/etc/course-api/env\n\n[Install]\nWantedBy=multi-user.target",
              "output": "systemctl status course-api → active (running)\nss -ltnp | grep 8080 → java\njournalctl -u course-api -n 20",
              "tip": "用 root 跑服务、把密钥写进命令行，会把权限和密钥一起放大；专用用户 + 环境文件。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：服务启动即退出。检查：ExecStart 路径/权限/工作目录；看 journalctl 第一行。\n\n• 症状：端口被占用。检查：ss -lntp 找进程；不要直接 kill 未知进程。\n\n• 症状：重启风暴。检查：Restart 策略与退避；补 StartLimitInterval。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在把课程社区从本地进程部署成可回滚、可监控的在线服务里，本章的场景是：线上服务首先是一个进程。用户、工作目录、环境变量、端口和重启策略决定它能不能稳定运行。\n\n本章要交付的是：把课程 API 配成 systemd 服务，使用专用用户、环境文件和失败重启，并验证日志。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：systemd 与容器编排的职责不同；EnvironmentFile 权限要 600；不同发行版的 unit 路径不同。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：把服务监听改成 127.0.0.1，确认外部无法访问、代理仍可访问。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "端口监听要区分 0.0.0.0 与 127.0.0.1；只对内网/代理暴露时不要监听全部网卡。",
            "能独立解释「端口与监听」的输入、输出和失败条件。",
            "失败时先检查：症状：服务启动即退出。",
            "交付证据：把服务监听改成 127.0.0.1，确认外部无法访问、代理仍可访问。"
          ],
          "practice": "完成本课验证：把服务监听改成 127.0.0.1，确认外部无法访问、代理仍可访问。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "devops-1-4",
          "title": "1.4 systemd 单元",
          "minutes": 40,
          "lead": "systemd 单元定义 ExecStart、User、WorkingDirectory、Restart、EnvironmentFile；失败重启要有退避。",
          "source": "Linux、Docker、Nginx、GitHub Actions 与云平台部署实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "systemd 单元定义 ExecStart、User、WorkingDirectory、Restart、EnvironmentFile；失败重启要有退避。\n\n本课位于本章第 4/5 个口径：上一课是「端口与监听」，下一课是「日志与重启」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "Linux 服务要回答四个问题：用哪个用户跑、工作目录在哪、配置从哪来、失败怎么重启。systemd 把这些变成可审计的单元，而不是一串手工命令。\n\n这一层的典型代价是：用 root 跑服务、把密钥写进命令行，会把权限和密钥一起放大；专用用户 + 环境文件。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "用 `ss -lntp` 确认服务用户与端口；再用 `ps -o user,cmd -p` 确认进程身份。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "[Unit]\nDescription=Course API\nAfter=network.target\n\n[Service]\nUser=course\nWorkingDirectory=/opt/course-api\nExecStart=/opt/course-api/bin/course-api\nRestart=on-failure\nEnvironmentFile=/etc/course-api/env\n\n[Install]\nWantedBy=multi-user.target",
              "output": "systemctl status course-api → active (running)\nss -ltnp | grep 8080 → java\njournalctl -u course-api -n 20",
              "tip": "用 root 跑服务、把密钥写进命令行，会把权限和密钥一起放大；专用用户 + 环境文件。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：服务启动即退出。检查：ExecStart 路径/权限/工作目录；看 journalctl 第一行。\n\n• 症状：端口被占用。检查：ss -lntp 找进程；不要直接 kill 未知进程。\n\n• 症状：重启风暴。检查：Restart 策略与退避；补 StartLimitInterval。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在把课程社区从本地进程部署成可回滚、可监控的在线服务里，本章的场景是：线上服务首先是一个进程。用户、工作目录、环境变量、端口和重启策略决定它能不能稳定运行。\n\n本章要交付的是：把课程 API 配成 systemd 服务，使用专用用户、环境文件和失败重启，并验证日志。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：systemd 与容器编排的职责不同；EnvironmentFile 权限要 600；不同发行版的 unit 路径不同。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：用 `ss -lntp` 确认服务用户与端口；再用 `ps -o user,cmd -p` 确认进程身份。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "systemd 单元定义 ExecStart、User、WorkingDirectory、Restart、EnvironmentFile；失败重启要有退避。",
            "能独立解释「systemd 单元」的输入、输出和失败条件。",
            "失败时先检查：症状：服务启动即退出。",
            "交付证据：用 `ss -lntp` 确认服务用户与端口；再用 `ps -o user,cmd -p` 确认进程身份。"
          ],
          "practice": "完成本课验证：用 `ss -lntp` 确认服务用户与端口；再用 `ps -o user,cmd -p` 确认进程身份。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "devops-1-5",
          "title": "1.5 日志与重启",
          "minutes": 45,
          "lead": "日志走 journald/stdout，不要只写本地文件；用 journalctl -u 服务名 -f 追踪。",
          "source": "Linux、Docker、Nginx、GitHub Actions 与云平台部署实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "日志走 journald/stdout，不要只写本地文件；用 journalctl -u 服务名 -f 追踪。\n\n本课位于本章第 5/5 个口径：上一课是「systemd 单元」，下一课是「下一章的综合任务」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "Linux 服务要回答四个问题：用哪个用户跑、工作目录在哪、配置从哪来、失败怎么重启。systemd 把这些变成可审计的单元，而不是一串手工命令。\n\n这一层的典型代价是：用 root 跑服务、把密钥写进命令行，会把权限和密钥一起放大；专用用户 + 环境文件。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "手动 kill 进程，确认 systemd 按 Restart 策略拉起，并记录重启间隔。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "[Unit]\nDescription=Course API\nAfter=network.target\n\n[Service]\nUser=course\nWorkingDirectory=/opt/course-api\nExecStart=/opt/course-api/bin/course-api\nRestart=on-failure\nEnvironmentFile=/etc/course-api/env\n\n[Install]\nWantedBy=multi-user.target",
              "output": "systemctl status course-api → active (running)\nss -ltnp | grep 8080 → java\njournalctl -u course-api -n 20",
              "tip": "用 root 跑服务、把密钥写进命令行，会把权限和密钥一起放大；专用用户 + 环境文件。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：服务启动即退出。检查：ExecStart 路径/权限/工作目录；看 journalctl 第一行。\n\n• 症状：端口被占用。检查：ss -lntp 找进程；不要直接 kill 未知进程。\n\n• 症状：重启风暴。检查：Restart 策略与退避；补 StartLimitInterval。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在把课程社区从本地进程部署成可回滚、可监控的在线服务里，本章的场景是：线上服务首先是一个进程。用户、工作目录、环境变量、端口和重启策略决定它能不能稳定运行。\n\n本章要交付的是：把课程 API 配成 systemd 服务，使用专用用户、环境文件和失败重启，并验证日志。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：systemd 与容器编排的职责不同；EnvironmentFile 权限要 600；不同发行版的 unit 路径不同。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：手动 kill 进程，确认 systemd 按 Restart 策略拉起，并记录重启间隔。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "日志走 journald/stdout，不要只写本地文件；用 journalctl -u 服务名 -f 追踪。",
            "能独立解释「日志与重启」的输入、输出和失败条件。",
            "失败时先检查：症状：服务启动即退出。",
            "交付证据：手动 kill 进程，确认 systemd 按 Restart 策略拉起，并记录重启间隔。"
          ],
          "practice": "完成本课验证：手动 kill 进程，确认 systemd 按 Restart 策略拉起，并记录重启间隔。 把命令、输出和失败提示写进 README 或测试。"
        }
      ],
      "precision": {
        "thesis": "Linux 服务要回答四个问题：用哪个用户跑、工作目录在哪、配置从哪来、失败怎么重启。systemd 把这些变成可审计的单元，而不是一串手工命令。",
        "goals": [
          "能解释本章核心：Linux 服务要回答四个问题：用哪个用户跑、工作目录在哪、配置从哪来、失败怎么重启。",
          "能跑通最小验证：写一个 systemd unit：User=app、WorkingDirectory=/srv/app、ExecStart、Restart=on-failure。",
          "能定位一类失败：ExecStart 路径/权限/工作目录；看 journalctl 第一行。",
          "能交付章节产物：把课程 API 配成 systemd 服务，使用专用用户、环境文件和失败重启，并验证日志。"
        ],
        "rules": [
          "服务用户应最小权限，不用 root；工作目录/日志目录要有明确 owner，避免权限漂移。",
          "环境变量与配置文件分层：默认配置进包，环境差异进 env file，密钥进 secret manager。",
          "端口监听要区分 0.0.0.0 与 127.0.0.1；只对内网/代理暴露时不要监听全部网卡。",
          "systemd 单元定义 ExecStart、User、WorkingDirectory、Restart、EnvironmentFile；失败重启要有退避。"
        ],
        "errors": [
          "症状：服务启动即退出。检查：ExecStart 路径/权限/工作目录；看 journalctl 第一行。",
          "症状：端口被占用。检查：ss -lntp 找进程；不要直接 kill 未知进程。",
          "症状：重启风暴。检查：Restart 策略与退避；补 StartLimitInterval。"
        ],
        "boundary": "systemd 与容器编排的职责不同；EnvironmentFile 权限要 600；不同发行版的 unit 路径不同。",
        "code": "",
        "output": "",
        "lang": ""
      }
    },
    {
      "id": "devops-ch02",
      "part": 1,
      "number": 2,
      "title": "Docker 镜像与容器",
      "summary": "镜像要小、可重复、无密钥。多阶段构建把编译环境和运行环境分开，减少攻击面。",
      "goals": [
        "能解释本章核心：Docker 镜像的可复现性来自“分层 + 固定基础镜像 + 最小运行时”。",
        "能跑通最小验证：写一个多阶段 Dockerfile：builder 装依赖/构建，runtime 只复制 dist 和启动脚本。",
        "能定位一类失败：是否把 node_modules/编译工具带进运行层；多阶段构建。",
        "能交付章节产物：为课程 API 写多阶段 Dockerfile，使用非 root 用户，构建并运行一个最小健康检查。"
      ],
      "source": "Linux、Docker、Nginx、GitHub Actions 与云平台部署实践",
      "lessons": [
        {
          "id": "devops-2-1",
          "title": "2.1 Dockerfile 分层",
          "minutes": 40,
          "lead": "Dockerfile 每条指令一层；把变化少的依赖放前面，变化多的源码放后面，才能命中缓存。",
          "source": "Linux、Docker、Nginx、GitHub Actions 与云平台部署实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "Dockerfile 每条指令一层；把变化少的依赖放前面，变化多的源码放后面，才能命中缓存。\n\n本课位于本章第 1/5 个口径：上一课是「上一章的验收」，下一课是「多阶段构建」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "Docker 镜像的可复现性来自“分层 + 固定基础镜像 + 最小运行时”。多阶段构建、非 root、固定标签/摘要，是镜像能上生产的三条底线。\n\n这一层的典型代价是：用 latest 标签部署，回滚时不知道回哪个版本；每次构建打不可变标签或摘要。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "写一个多阶段 Dockerfile：builder 装依赖/构建，runtime 只复制 dist 和启动脚本。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "FROM eclipse-temurin:21-jdk AS build\nWORKDIR /src\nCOPY . .\nRUN ./mvnw -q package -DskipTests\n\nFROM eclipse-temurin:21-jre\nRUN useradd -r -u 1001 course\nUSER course\nCOPY --from=build /src/target/app.jar /app.jar\nENTRYPOINT [\"java\",\"-jar\",\"/app.jar\"]",
              "output": "docker build -t course-api:20261126 .\ndocker run --rm -p 8080:8080 course-api:20261126\n容器内 user=course，不是 root",
              "tip": "用 latest 标签部署，回滚时不知道回哪个版本；每次构建打不可变标签或摘要。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：镜像巨大。检查：是否把 node_modules/编译工具带进运行层；多阶段构建。\n\n• 症状：容器里权限错误。检查：非 root 用户是否对工作目录有写权限；chown。\n\n• 症状：latest 部署回滚不了。检查：是否没固定 tag/digest；用版本+sha。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在把课程社区从本地进程部署成可回滚、可监控的在线服务里，本章的场景是：镜像要小、可重复、无密钥。多阶段构建把编译环境和运行环境分开，减少攻击面。\n\n本章要交付的是：为课程 API 写多阶段 Dockerfile，使用非 root 用户，构建并运行一个最小健康检查。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：镜像层缓存依赖 Dockerfile 顺序；不同架构需要 buildx；非 root 可能影响绑定低端口。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：写一个多阶段 Dockerfile：builder 装依赖/构建，runtime 只复制 dist 和启动脚本。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "Dockerfile 每条指令一层；把变化少的依赖放前面，变化多的源码放后面，才能命中缓存。",
            "能独立解释「Dockerfile 分层」的输入、输出和失败条件。",
            "失败时先检查：症状：镜像巨大。",
            "交付证据：写一个多阶段 Dockerfile：builder 装依赖/构建，runtime 只复制 dist 和启动脚本。"
          ],
          "practice": "完成本课验证：写一个多阶段 Dockerfile：builder 装依赖/构建，runtime 只复制 dist 和启动脚本。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "devops-2-2",
          "title": "2.2 多阶段构建",
          "minutes": 45,
          "lead": "多阶段构建用 builder 装编译工具，最终镜像只复制产物；不要把 node_modules/编译器等带进运行层。",
          "source": "Linux、Docker、Nginx、GitHub Actions 与云平台部署实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "多阶段构建用 builder 装编译工具，最终镜像只复制产物；不要把 node_modules/编译器等带进运行层。\n\n本课位于本章第 2/5 个口径：上一课是「Dockerfile 分层」，下一课是「非 root 用户」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "Docker 镜像的可复现性来自“分层 + 固定基础镜像 + 最小运行时”。多阶段构建、非 root、固定标签/摘要，是镜像能上生产的三条底线。\n\n这一层的典型代价是：用 latest 标签部署，回滚时不知道回哪个版本；每次构建打不可变标签或摘要。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "构建两次，第二次不改源码，确认依赖层命中缓存。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "FROM eclipse-temurin:21-jdk AS build\nWORKDIR /src\nCOPY . .\nRUN ./mvnw -q package -DskipTests\n\nFROM eclipse-temurin:21-jre\nRUN useradd -r -u 1001 course\nUSER course\nCOPY --from=build /src/target/app.jar /app.jar\nENTRYPOINT [\"java\",\"-jar\",\"/app.jar\"]",
              "output": "docker build -t course-api:20261126 .\ndocker run --rm -p 8080:8080 course-api:20261126\n容器内 user=course，不是 root",
              "tip": "用 latest 标签部署，回滚时不知道回哪个版本；每次构建打不可变标签或摘要。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：镜像巨大。检查：是否把 node_modules/编译工具带进运行层；多阶段构建。\n\n• 症状：容器里权限错误。检查：非 root 用户是否对工作目录有写权限；chown。\n\n• 症状：latest 部署回滚不了。检查：是否没固定 tag/digest；用版本+sha。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在把课程社区从本地进程部署成可回滚、可监控的在线服务里，本章的场景是：镜像要小、可重复、无密钥。多阶段构建把编译环境和运行环境分开，减少攻击面。\n\n本章要交付的是：为课程 API 写多阶段 Dockerfile，使用非 root 用户，构建并运行一个最小健康检查。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：镜像层缓存依赖 Dockerfile 顺序；不同架构需要 buildx；非 root 可能影响绑定低端口。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：构建两次，第二次不改源码，确认依赖层命中缓存。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "多阶段构建用 builder 装编译工具，最终镜像只复制产物；不要把 node_modules/编译器等带进运行层。",
            "能独立解释「多阶段构建」的输入、输出和失败条件。",
            "失败时先检查：症状：镜像巨大。",
            "交付证据：构建两次，第二次不改源码，确认依赖层命中缓存。"
          ],
          "practice": "完成本课验证：构建两次，第二次不改源码，确认依赖层命中缓存。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "devops-2-3",
          "title": "2.3 非 root 用户",
          "minutes": 50,
          "lead": "运行用户用非 root；创建 app 用户并 chown 工作目录，避免容器逃逸后直接拿到 root。",
          "source": "Linux、Docker、Nginx、GitHub Actions 与云平台部署实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "运行用户用非 root；创建 app 用户并 chown 工作目录，避免容器逃逸后直接拿到 root。\n\n本课位于本章第 3/5 个口径：上一课是「多阶段构建」，下一课是「镜像标签与摘要」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "Docker 镜像的可复现性来自“分层 + 固定基础镜像 + 最小运行时”。多阶段构建、非 root、固定标签/摘要，是镜像能上生产的三条底线。\n\n这一层的典型代价是：用 latest 标签部署，回滚时不知道回哪个版本；每次构建打不可变标签或摘要。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "用 `docker run --user 1000` 启动，确认应用不以 root 运行。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "FROM eclipse-temurin:21-jdk AS build\nWORKDIR /src\nCOPY . .\nRUN ./mvnw -q package -DskipTests\n\nFROM eclipse-temurin:21-jre\nRUN useradd -r -u 1001 course\nUSER course\nCOPY --from=build /src/target/app.jar /app.jar\nENTRYPOINT [\"java\",\"-jar\",\"/app.jar\"]",
              "output": "docker build -t course-api:20261126 .\ndocker run --rm -p 8080:8080 course-api:20261126\n容器内 user=course，不是 root",
              "tip": "用 latest 标签部署，回滚时不知道回哪个版本；每次构建打不可变标签或摘要。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：镜像巨大。检查：是否把 node_modules/编译工具带进运行层；多阶段构建。\n\n• 症状：容器里权限错误。检查：非 root 用户是否对工作目录有写权限；chown。\n\n• 症状：latest 部署回滚不了。检查：是否没固定 tag/digest；用版本+sha。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在把课程社区从本地进程部署成可回滚、可监控的在线服务里，本章的场景是：镜像要小、可重复、无密钥。多阶段构建把编译环境和运行环境分开，减少攻击面。\n\n本章要交付的是：为课程 API 写多阶段 Dockerfile，使用非 root 用户，构建并运行一个最小健康检查。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：镜像层缓存依赖 Dockerfile 顺序；不同架构需要 buildx；非 root 可能影响绑定低端口。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：用 `docker run --user 1000` 启动，确认应用不以 root 运行。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "运行用户用非 root；创建 app 用户并 chown 工作目录，避免容器逃逸后直接拿到 root。",
            "能独立解释「非 root 用户」的输入、输出和失败条件。",
            "失败时先检查：症状：镜像巨大。",
            "交付证据：用 `docker run --user 1000` 启动，确认应用不以 root 运行。"
          ],
          "practice": "完成本课验证：用 `docker run --user 1000` 启动，确认应用不以 root 运行。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "devops-2-4",
          "title": "2.4 镜像标签与摘要",
          "minutes": 40,
          "lead": "镜像标签用版本 + git sha，生产用 digest 固定；不要用 latest 部署。",
          "source": "Linux、Docker、Nginx、GitHub Actions 与云平台部署实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "镜像标签用版本 + git sha，生产用 digest 固定；不要用 latest 部署。\n\n本课位于本章第 4/5 个口径：上一课是「非 root 用户」，下一课是「容器日志与退出码」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "Docker 镜像的可复现性来自“分层 + 固定基础镜像 + 最小运行时”。多阶段构建、非 root、固定标签/摘要，是镜像能上生产的三条底线。\n\n这一层的典型代价是：用 latest 标签部署，回滚时不知道回哪个版本；每次构建打不可变标签或摘要。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "给镜像打 `app:1.2.3-<sha>` 标签，再用 digest 拉取，确认可复现。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "FROM eclipse-temurin:21-jdk AS build\nWORKDIR /src\nCOPY . .\nRUN ./mvnw -q package -DskipTests\n\nFROM eclipse-temurin:21-jre\nRUN useradd -r -u 1001 course\nUSER course\nCOPY --from=build /src/target/app.jar /app.jar\nENTRYPOINT [\"java\",\"-jar\",\"/app.jar\"]",
              "output": "docker build -t course-api:20261126 .\ndocker run --rm -p 8080:8080 course-api:20261126\n容器内 user=course，不是 root",
              "tip": "用 latest 标签部署，回滚时不知道回哪个版本；每次构建打不可变标签或摘要。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：镜像巨大。检查：是否把 node_modules/编译工具带进运行层；多阶段构建。\n\n• 症状：容器里权限错误。检查：非 root 用户是否对工作目录有写权限；chown。\n\n• 症状：latest 部署回滚不了。检查：是否没固定 tag/digest；用版本+sha。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在把课程社区从本地进程部署成可回滚、可监控的在线服务里，本章的场景是：镜像要小、可重复、无密钥。多阶段构建把编译环境和运行环境分开，减少攻击面。\n\n本章要交付的是：为课程 API 写多阶段 Dockerfile，使用非 root 用户，构建并运行一个最小健康检查。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：镜像层缓存依赖 Dockerfile 顺序；不同架构需要 buildx；非 root 可能影响绑定低端口。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：给镜像打 `app:1.2.3-<sha>` 标签，再用 digest 拉取，确认可复现。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "镜像标签用版本 + git sha，生产用 digest 固定；不要用 latest 部署。",
            "能独立解释「镜像标签与摘要」的输入、输出和失败条件。",
            "失败时先检查：症状：镜像巨大。",
            "交付证据：给镜像打 `app:1.2.3-<sha>` 标签，再用 digest 拉取，确认可复现。"
          ],
          "practice": "完成本课验证：给镜像打 `app:1.2.3-<sha>` 标签，再用 digest 拉取，确认可复现。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "devops-2-5",
          "title": "2.5 容器日志与退出码",
          "minutes": 45,
          "lead": "容器日志走 stdout/stderr，退出码 0/非 0 表达成败；不要在容器里写无限增长的本地日志。",
          "source": "Linux、Docker、Nginx、GitHub Actions 与云平台部署实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "容器日志走 stdout/stderr，退出码 0/非 0 表达成败；不要在容器里写无限增长的本地日志。\n\n本课位于本章第 5/5 个口径：上一课是「镜像标签与摘要」，下一课是「下一章的综合任务」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "Docker 镜像的可复现性来自“分层 + 固定基础镜像 + 最小运行时”。多阶段构建、非 root、固定标签/摘要，是镜像能上生产的三条底线。\n\n这一层的典型代价是：用 latest 标签部署，回滚时不知道回哪个版本；每次构建打不可变标签或摘要。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "让容器启动失败，查看 `docker logs` 与 `docker inspect` 的 ExitCode。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "FROM eclipse-temurin:21-jdk AS build\nWORKDIR /src\nCOPY . .\nRUN ./mvnw -q package -DskipTests\n\nFROM eclipse-temurin:21-jre\nRUN useradd -r -u 1001 course\nUSER course\nCOPY --from=build /src/target/app.jar /app.jar\nENTRYPOINT [\"java\",\"-jar\",\"/app.jar\"]",
              "output": "docker build -t course-api:20261126 .\ndocker run --rm -p 8080:8080 course-api:20261126\n容器内 user=course，不是 root",
              "tip": "用 latest 标签部署，回滚时不知道回哪个版本；每次构建打不可变标签或摘要。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：镜像巨大。检查：是否把 node_modules/编译工具带进运行层；多阶段构建。\n\n• 症状：容器里权限错误。检查：非 root 用户是否对工作目录有写权限；chown。\n\n• 症状：latest 部署回滚不了。检查：是否没固定 tag/digest；用版本+sha。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在把课程社区从本地进程部署成可回滚、可监控的在线服务里，本章的场景是：镜像要小、可重复、无密钥。多阶段构建把编译环境和运行环境分开，减少攻击面。\n\n本章要交付的是：为课程 API 写多阶段 Dockerfile，使用非 root 用户，构建并运行一个最小健康检查。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：镜像层缓存依赖 Dockerfile 顺序；不同架构需要 buildx；非 root 可能影响绑定低端口。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：让容器启动失败，查看 `docker logs` 与 `docker inspect` 的 ExitCode。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "容器日志走 stdout/stderr，退出码 0/非 0 表达成败；不要在容器里写无限增长的本地日志。",
            "能独立解释「容器日志与退出码」的输入、输出和失败条件。",
            "失败时先检查：症状：镜像巨大。",
            "交付证据：让容器启动失败，查看 `docker logs` 与 `docker inspect` 的 ExitCode。"
          ],
          "practice": "完成本课验证：让容器启动失败，查看 `docker logs` 与 `docker inspect` 的 ExitCode。 把命令、输出和失败提示写进 README 或测试。"
        }
      ],
      "precision": {
        "thesis": "Docker 镜像的可复现性来自“分层 + 固定基础镜像 + 最小运行时”。多阶段构建、非 root、固定标签/摘要，是镜像能上生产的三条底线。",
        "goals": [
          "能解释本章核心：Docker 镜像的可复现性来自“分层 + 固定基础镜像 + 最小运行时”。",
          "能跑通最小验证：写一个多阶段 Dockerfile：builder 装依赖/构建，runtime 只复制 dist 和启动脚本。",
          "能定位一类失败：是否把 node_modules/编译工具带进运行层；多阶段构建。",
          "能交付章节产物：为课程 API 写多阶段 Dockerfile，使用非 root 用户，构建并运行一个最小健康检查。"
        ],
        "rules": [
          "Dockerfile 每条指令一层；把变化少的依赖放前面，变化多的源码放后面，才能命中缓存。",
          "多阶段构建用 builder 装编译工具，最终镜像只复制产物；不要把 node_modules/编译器等带进运行层。",
          "运行用户用非 root；创建 app 用户并 chown 工作目录，避免容器逃逸后直接拿到 root。",
          "镜像标签用版本 + git sha，生产用 digest 固定；不要用 latest 部署。"
        ],
        "errors": [
          "症状：镜像巨大。检查：是否把 node_modules/编译工具带进运行层；多阶段构建。",
          "症状：容器里权限错误。检查：非 root 用户是否对工作目录有写权限；chown。",
          "症状：latest 部署回滚不了。检查：是否没固定 tag/digest；用版本+sha。"
        ],
        "boundary": "镜像层缓存依赖 Dockerfile 顺序；不同架构需要 buildx；非 root 可能影响绑定低端口。",
        "code": "",
        "output": "",
        "lang": ""
      }
    },
    {
      "id": "devops-ch03",
      "part": 2,
      "number": 3,
      "title": "Docker Compose 与环境编排",
      "summary": "Compose 适合单机多服务：应用、数据库、缓存和反向代理。网络、卷、健康检查和依赖顺序要显式声明。",
      "goals": [
        "能解释本章核心：Compose 把多容器应用变成一个可复现的本地拓扑：网络、卷、健康检查、依赖顺序和环境变量都要显式。",
        "能跑通最小验证：写一个 web + db 的 compose，web 用 db 服务名连接，确认 DNS 解析。",
        "能定位一类失败：depends_on 是否只写启动顺序；加 healthcheck condition。",
        "能交付章节产物：用 Compose 编排 API + PostgreSQL，配健康检查、持久化卷和环境文件，并验证重启后数据还在。"
      ],
      "source": "Linux、Docker、Nginx、GitHub Actions 与云平台部署实践",
      "lessons": [
        {
          "id": "devops-3-1",
          "title": "3.1 compose.yaml 结构",
          "minutes": 40,
          "lead": "compose.yaml 定义 services、networks、volumes；服务名即 DNS 名，容器间用服务名互访。",
          "source": "Linux、Docker、Nginx、GitHub Actions 与云平台部署实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "compose.yaml 定义 services、networks、volumes；服务名即 DNS 名，容器间用服务名互访。\n\n本课位于本章第 1/5 个口径：上一课是「上一章的验收」，下一课是「服务网络与端口」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "Compose 把多容器应用变成一个可复现的本地拓扑：网络、卷、健康检查、依赖顺序和环境变量都要显式。depends_on 只控制启动顺序，不保证依赖就绪。\n\n这一层的典型代价是：数据库数据放在容器可写层，重建容器就丢；必须挂命名卷或外部存储。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "写一个 web + db 的 compose，web 用 db 服务名连接，确认 DNS 解析。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "services:\n  api:\n    image: course-api:20261126\n    env_file: .env\n    depends_on:\n      db:\n        condition: service_healthy\n  db:\n    image: postgres:16\n    volumes: [db-data:/var/lib/postgresql/data]\n    healthcheck:\n      test: [\"CMD-SHELL\", \"pg_isready -U course\"]\nvolumes: { db-data: {} }",
              "output": "docker compose up -d\ndocker compose ps → api healthy, db healthy\ndocker compose logs -f api",
              "tip": "数据库数据放在容器可写层，重建容器就丢；必须挂命名卷或外部存储。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：web 启动时 db 还没就绪。检查：depends_on 是否只写启动顺序；加 healthcheck condition。\n\n• 症状：重启后数据丢。检查：是否没挂卷；用命名卷持久化。\n\n• 症状：容器间连不上。检查：服务名/网络/端口；不要用 localhost 访问另一个容器。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在把课程社区从本地进程部署成可回滚、可监控的在线服务里，本章的场景是：Compose 适合单机多服务：应用、数据库、缓存和反向代理。网络、卷、健康检查和依赖顺序要显式声明。\n\n本章要交付的是：用 Compose 编排 API + PostgreSQL，配健康检查、持久化卷和环境文件，并验证重启后数据还在。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：Compose 适合本地/单机，不是生产编排；depends_on 不解决应用重试；不同版本的 condition 支持不同。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：写一个 web + db 的 compose，web 用 db 服务名连接，确认 DNS 解析。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "compose.yaml 定义 services、networks、volumes；服务名即 DNS 名，容器间用服务名互访。",
            "能独立解释「compose.yaml 结构」的输入、输出和失败条件。",
            "失败时先检查：症状：web 启动时 db 还没就绪。",
            "交付证据：写一个 web + db 的 compose，web 用 db 服务名连接，确认 DNS 解析。"
          ],
          "practice": "完成本课验证：写一个 web + db 的 compose，web 用 db 服务名连接，确认 DNS 解析。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "devops-3-2",
          "title": "3.2 服务网络与端口",
          "minutes": 45,
          "lead": "端口映射 host:container；只对内网暴露的服务不要写 ports，用 expose/网络。",
          "source": "Linux、Docker、Nginx、GitHub Actions 与云平台部署实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "端口映射 host:container；只对内网暴露的服务不要写 ports，用 expose/网络。\n\n本课位于本章第 2/5 个口径：上一课是「compose.yaml 结构」，下一课是「卷与数据持久化」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "Compose 把多容器应用变成一个可复现的本地拓扑：网络、卷、健康检查、依赖顺序和环境变量都要显式。depends_on 只控制启动顺序，不保证依赖就绪。\n\n这一层的典型代价是：数据库数据放在容器可写层，重建容器就丢；必须挂命名卷或外部存储。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "给 db 加 healthcheck，web 用 depends_on condition: service_healthy，观察启动顺序。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "services:\n  api:\n    image: course-api:20261126\n    env_file: .env\n    depends_on:\n      db:\n        condition: service_healthy\n  db:\n    image: postgres:16\n    volumes: [db-data:/var/lib/postgresql/data]\n    healthcheck:\n      test: [\"CMD-SHELL\", \"pg_isready -U course\"]\nvolumes: { db-data: {} }",
              "output": "docker compose up -d\ndocker compose ps → api healthy, db healthy\ndocker compose logs -f api",
              "tip": "数据库数据放在容器可写层，重建容器就丢；必须挂命名卷或外部存储。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：web 启动时 db 还没就绪。检查：depends_on 是否只写启动顺序；加 healthcheck condition。\n\n• 症状：重启后数据丢。检查：是否没挂卷；用命名卷持久化。\n\n• 症状：容器间连不上。检查：服务名/网络/端口；不要用 localhost 访问另一个容器。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在把课程社区从本地进程部署成可回滚、可监控的在线服务里，本章的场景是：Compose 适合单机多服务：应用、数据库、缓存和反向代理。网络、卷、健康检查和依赖顺序要显式声明。\n\n本章要交付的是：用 Compose 编排 API + PostgreSQL，配健康检查、持久化卷和环境文件，并验证重启后数据还在。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：Compose 适合本地/单机，不是生产编排；depends_on 不解决应用重试；不同版本的 condition 支持不同。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：给 db 加 healthcheck，web 用 depends_on condition: service_healthy，观察启动顺序。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "端口映射 host:container；只对内网暴露的服务不要写 ports，用 expose/网络。",
            "能独立解释「服务网络与端口」的输入、输出和失败条件。",
            "失败时先检查：症状：web 启动时 db 还没就绪。",
            "交付证据：给 db 加 healthcheck，web 用 depends_on condition: service_healthy，观察启动顺序。"
          ],
          "practice": "完成本课验证：给 db 加 healthcheck，web 用 depends_on condition: service_healthy，观察启动顺序。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "devops-3-3",
          "title": "3.3 卷与数据持久化",
          "minutes": 50,
          "lead": "卷分命名卷与绑定挂载；数据库数据用命名卷持久化，代码用绑定挂载开发。",
          "source": "Linux、Docker、Nginx、GitHub Actions 与云平台部署实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "卷分命名卷与绑定挂载；数据库数据用命名卷持久化，代码用绑定挂载开发。\n\n本课位于本章第 3/5 个口径：上一课是「服务网络与端口」，下一课是「健康检查与 depends_on」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "Compose 把多容器应用变成一个可复现的本地拓扑：网络、卷、健康检查、依赖顺序和环境变量都要显式。depends_on 只控制启动顺序，不保证依赖就绪。\n\n这一层的典型代价是：数据库数据放在容器可写层，重建容器就丢；必须挂命名卷或外部存储。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "把 db 数据写到命名卷，down 再 up，确认数据仍在。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "services:\n  api:\n    image: course-api:20261126\n    env_file: .env\n    depends_on:\n      db:\n        condition: service_healthy\n  db:\n    image: postgres:16\n    volumes: [db-data:/var/lib/postgresql/data]\n    healthcheck:\n      test: [\"CMD-SHELL\", \"pg_isready -U course\"]\nvolumes: { db-data: {} }",
              "output": "docker compose up -d\ndocker compose ps → api healthy, db healthy\ndocker compose logs -f api",
              "tip": "数据库数据放在容器可写层，重建容器就丢；必须挂命名卷或外部存储。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：web 启动时 db 还没就绪。检查：depends_on 是否只写启动顺序；加 healthcheck condition。\n\n• 症状：重启后数据丢。检查：是否没挂卷；用命名卷持久化。\n\n• 症状：容器间连不上。检查：服务名/网络/端口；不要用 localhost 访问另一个容器。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在把课程社区从本地进程部署成可回滚、可监控的在线服务里，本章的场景是：Compose 适合单机多服务：应用、数据库、缓存和反向代理。网络、卷、健康检查和依赖顺序要显式声明。\n\n本章要交付的是：用 Compose 编排 API + PostgreSQL，配健康检查、持久化卷和环境文件，并验证重启后数据还在。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：Compose 适合本地/单机，不是生产编排；depends_on 不解决应用重试；不同版本的 condition 支持不同。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：把 db 数据写到命名卷，down 再 up，确认数据仍在。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "卷分命名卷与绑定挂载；数据库数据用命名卷持久化，代码用绑定挂载开发。",
            "能独立解释「卷与数据持久化」的输入、输出和失败条件。",
            "失败时先检查：症状：web 启动时 db 还没就绪。",
            "交付证据：把 db 数据写到命名卷，down 再 up，确认数据仍在。"
          ],
          "practice": "完成本课验证：把 db 数据写到命名卷，down 再 up，确认数据仍在。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "devops-3-4",
          "title": "3.4 健康检查与 depends_on",
          "minutes": 40,
          "lead": "健康检查用健康命令 + interval/timeout/retries；depends_on 的 condition: service_healthy 才等就绪。",
          "source": "Linux、Docker、Nginx、GitHub Actions 与云平台部署实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "健康检查用健康命令 + interval/timeout/retries；depends_on 的 condition: service_healthy 才等就绪。\n\n本课位于本章第 4/5 个口径：上一课是「卷与数据持久化」，下一课是「环境变量与秘密」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "Compose 把多容器应用变成一个可复现的本地拓扑：网络、卷、健康检查、依赖顺序和环境变量都要显式。depends_on 只控制启动顺序，不保证依赖就绪。\n\n这一层的典型代价是：数据库数据放在容器可写层，重建容器就丢；必须挂命名卷或外部存储。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "只给 web 映射 8080，db 不写 ports，确认宿主机无法直连 db。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "services:\n  api:\n    image: course-api:20261126\n    env_file: .env\n    depends_on:\n      db:\n        condition: service_healthy\n  db:\n    image: postgres:16\n    volumes: [db-data:/var/lib/postgresql/data]\n    healthcheck:\n      test: [\"CMD-SHELL\", \"pg_isready -U course\"]\nvolumes: { db-data: {} }",
              "output": "docker compose up -d\ndocker compose ps → api healthy, db healthy\ndocker compose logs -f api",
              "tip": "数据库数据放在容器可写层，重建容器就丢；必须挂命名卷或外部存储。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：web 启动时 db 还没就绪。检查：depends_on 是否只写启动顺序；加 healthcheck condition。\n\n• 症状：重启后数据丢。检查：是否没挂卷；用命名卷持久化。\n\n• 症状：容器间连不上。检查：服务名/网络/端口；不要用 localhost 访问另一个容器。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在把课程社区从本地进程部署成可回滚、可监控的在线服务里，本章的场景是：Compose 适合单机多服务：应用、数据库、缓存和反向代理。网络、卷、健康检查和依赖顺序要显式声明。\n\n本章要交付的是：用 Compose 编排 API + PostgreSQL，配健康检查、持久化卷和环境文件，并验证重启后数据还在。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：Compose 适合本地/单机，不是生产编排；depends_on 不解决应用重试；不同版本的 condition 支持不同。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：只给 web 映射 8080，db 不写 ports，确认宿主机无法直连 db。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "健康检查用健康命令 + interval/timeout/retries；depends_on 的 condition: service_healthy 才等就绪。",
            "能独立解释「健康检查与 depends_on」的输入、输出和失败条件。",
            "失败时先检查：症状：web 启动时 db 还没就绪。",
            "交付证据：只给 web 映射 8080，db 不写 ports，确认宿主机无法直连 db。"
          ],
          "practice": "完成本课验证：只给 web 映射 8080，db 不写 ports，确认宿主机无法直连 db。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "devops-3-5",
          "title": "3.5 环境变量与秘密",
          "minutes": 45,
          "lead": "环境变量与 secret 分开；不要把生产密码写进 compose.yaml 提交。",
          "source": "Linux、Docker、Nginx、GitHub Actions 与云平台部署实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "环境变量与 secret 分开；不要把生产密码写进 compose.yaml 提交。\n\n本课位于本章第 5/5 个口径：上一课是「健康检查与 depends_on」，下一课是「下一章的综合任务」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "Compose 把多容器应用变成一个可复现的本地拓扑：网络、卷、健康检查、依赖顺序和环境变量都要显式。depends_on 只控制启动顺序，不保证依赖就绪。\n\n这一层的典型代价是：数据库数据放在容器可写层，重建容器就丢；必须挂命名卷或外部存储。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "用 `.env` 注入数据库密码，确认 compose config 能解析且不提交密钥。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "services:\n  api:\n    image: course-api:20261126\n    env_file: .env\n    depends_on:\n      db:\n        condition: service_healthy\n  db:\n    image: postgres:16\n    volumes: [db-data:/var/lib/postgresql/data]\n    healthcheck:\n      test: [\"CMD-SHELL\", \"pg_isready -U course\"]\nvolumes: { db-data: {} }",
              "output": "docker compose up -d\ndocker compose ps → api healthy, db healthy\ndocker compose logs -f api",
              "tip": "数据库数据放在容器可写层，重建容器就丢；必须挂命名卷或外部存储。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：web 启动时 db 还没就绪。检查：depends_on 是否只写启动顺序；加 healthcheck condition。\n\n• 症状：重启后数据丢。检查：是否没挂卷；用命名卷持久化。\n\n• 症状：容器间连不上。检查：服务名/网络/端口；不要用 localhost 访问另一个容器。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在把课程社区从本地进程部署成可回滚、可监控的在线服务里，本章的场景是：Compose 适合单机多服务：应用、数据库、缓存和反向代理。网络、卷、健康检查和依赖顺序要显式声明。\n\n本章要交付的是：用 Compose 编排 API + PostgreSQL，配健康检查、持久化卷和环境文件，并验证重启后数据还在。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：Compose 适合本地/单机，不是生产编排；depends_on 不解决应用重试；不同版本的 condition 支持不同。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：用 `.env` 注入数据库密码，确认 compose config 能解析且不提交密钥。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "环境变量与 secret 分开；不要把生产密码写进 compose.yaml 提交。",
            "能独立解释「环境变量与秘密」的输入、输出和失败条件。",
            "失败时先检查：症状：web 启动时 db 还没就绪。",
            "交付证据：用 `.env` 注入数据库密码，确认 compose config 能解析且不提交密钥。"
          ],
          "practice": "完成本课验证：用 `.env` 注入数据库密码，确认 compose config 能解析且不提交密钥。 把命令、输出和失败提示写进 README 或测试。"
        }
      ],
      "precision": {
        "thesis": "Compose 把多容器应用变成一个可复现的本地拓扑：网络、卷、健康检查、依赖顺序和环境变量都要显式。depends_on 只控制启动顺序，不保证依赖就绪。",
        "goals": [
          "能解释本章核心：Compose 把多容器应用变成一个可复现的本地拓扑：网络、卷、健康检查、依赖顺序和环境变量都要显式。",
          "能跑通最小验证：写一个 web + db 的 compose，web 用 db 服务名连接，确认 DNS 解析。",
          "能定位一类失败：depends_on 是否只写启动顺序；加 healthcheck condition。",
          "能交付章节产物：用 Compose 编排 API + PostgreSQL，配健康检查、持久化卷和环境文件，并验证重启后数据还在。"
        ],
        "rules": [
          "compose.yaml 定义 services、networks、volumes；服务名即 DNS 名，容器间用服务名互访。",
          "端口映射 host:container；只对内网暴露的服务不要写 ports，用 expose/网络。",
          "卷分命名卷与绑定挂载；数据库数据用命名卷持久化，代码用绑定挂载开发。",
          "健康检查用健康命令 + interval/timeout/retries；depends_on 的 condition: service_healthy 才等就绪。"
        ],
        "errors": [
          "症状：web 启动时 db 还没就绪。检查：depends_on 是否只写启动顺序；加 healthcheck condition。",
          "症状：重启后数据丢。检查：是否没挂卷；用命名卷持久化。",
          "症状：容器间连不上。检查：服务名/网络/端口；不要用 localhost 访问另一个容器。"
        ],
        "boundary": "Compose 适合本地/单机，不是生产编排；depends_on 不解决应用重试；不同版本的 condition 支持不同。",
        "code": "",
        "output": "",
        "lang": ""
      }
    },
    {
      "id": "devops-ch04",
      "part": 2,
      "number": 4,
      "title": "Nginx 反向代理",
      "summary": "Nginx 负责 TLS 终止、静态资源、上游转发和超时。代理配置错了，后端再快也会 502/504。",
      "goals": [
        "能解释本章核心：Nginx 反向代理的核心是“匹配 + 转发 + 超时”。",
        "能跑通最小验证：配置 `/api/` 与 `/api` 两个 location，proxy_pass 到同一上游，比较请求 URI。",
        "能定位一类失败：location 前缀与 proxy_pass 斜杠拼接；用 nginx -T 看最终配置。",
        "能交付章节产物：配置 Nginx 反代 API 和静态前端，设置转发头、超时和 SPA fallback，并用 curl 验证。"
      ],
      "source": "Linux、Docker、Nginx、GitHub Actions 与云平台部署实践",
      "lessons": [
        {
          "id": "devops-4-1",
          "title": "4.1 server / location",
          "minutes": 40,
          "lead": "server 块按 listen/server_name 匹配；location 前缀/正则/精确匹配优先级不同，先精确再正则再前缀。",
          "source": "Linux、Docker、Nginx、GitHub Actions 与云平台部署实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "server 块按 listen/server_name 匹配；location 前缀/正则/精确匹配优先级不同，先精确再正则再前缀。\n\n本课位于本章第 1/5 个口径：上一课是「上一章的验收」，下一课是「proxy_pass 与 upstream」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "Nginx 反向代理的核心是“匹配 + 转发 + 超时”。location 决定谁处理，proxy_pass 决定 URI 怎么拼，转发头决定后端看到的客户端。\n\n这一层的典型代价是：proxy_read_timeout 比后端处理时间短，会出现 504 但后端成功；两层超时要对齐。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "配置 `/api/` 与 `/api` 两个 location，proxy_pass 到同一上游，比较请求 URI。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "upstream course_api { server api:8080; }\n\nserver {\n  listen 80;\n  server_name course.example.com;\n  location /api/ {\n    proxy_pass http://course_api;\n    proxy_set_header Host $host;\n    proxy_set_header X-Forwarded-Proto $scheme;\n    proxy_read_timeout 30s;\n  }\n  location / { root /var/www/course; try_files $uri /index.html; }\n}",
              "output": "nginx -t → syntax is ok\ncurl -i http://course.example.com/api/health → 200\ncurl -I / → 200 text/html",
              "tip": "proxy_read_timeout 比后端处理时间短，会出现 504 但后端成功；两层超时要对齐。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：接口 404。检查：location 前缀与 proxy_pass 斜杠拼接；用 nginx -T 看最终配置。\n\n• 症状：后端拿到错误 IP。检查：X-Forwarded-For 是否被覆盖/伪造；信任链配置。\n\n• 症状：SSE 延迟。检查：proxy_buffering 是否开启；关闭并设 chunked。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在把课程社区从本地进程部署成可回滚、可监控的在线服务里，本章的场景是：Nginx 负责 TLS 终止、静态资源、上游转发和超时。代理配置错了，后端再快也会 502/504。\n\n本章要交付的是：配置 Nginx 反代 API 和静态前端，设置转发头、超时和 SPA fallback，并用 curl 验证。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：Nginx 的 location 优先级随配置变化；proxy_pass 与 rewrite 组合复杂；gzip 对已压缩内容无效。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：配置 `/api/` 与 `/api` 两个 location，proxy_pass 到同一上游，比较请求 URI。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "server 块按 listen/server_name 匹配；location 前缀/正则/精确匹配优先级不同，先精确再正则再前缀。",
            "能独立解释「server / location」的输入、输出和失败条件。",
            "失败时先检查：症状：接口 404。",
            "交付证据：配置 `/api/` 与 `/api` 两个 location，proxy_pass 到同一上游，比较请求 URI。"
          ],
          "practice": "完成本课验证：配置 `/api/` 与 `/api` 两个 location，proxy_pass 到同一上游，比较请求 URI。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "devops-4-2",
          "title": "4.2 proxy_pass 与 upstream",
          "minutes": 45,
          "lead": "proxy_pass 结尾带斜杠会替换 location 前缀，不带则保留；URI 拼接必须用真实请求验证。",
          "source": "Linux、Docker、Nginx、GitHub Actions 与云平台部署实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "proxy_pass 结尾带斜杠会替换 location 前缀，不带则保留；URI 拼接必须用真实请求验证。\n\n本课位于本章第 2/5 个口径：上一课是「server / location」，下一课是「转发头」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "Nginx 反向代理的核心是“匹配 + 转发 + 超时”。location 决定谁处理，proxy_pass 决定 URI 怎么拼，转发头决定后端看到的客户端。\n\n这一层的典型代价是：proxy_read_timeout 比后端处理时间短，会出现 504 但后端成功；两层超时要对齐。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "在日志打印 `$remote_addr` 与 `$http_x_forwarded_for`，用代理请求验证差异。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "upstream course_api { server api:8080; }\n\nserver {\n  listen 80;\n  server_name course.example.com;\n  location /api/ {\n    proxy_pass http://course_api;\n    proxy_set_header Host $host;\n    proxy_set_header X-Forwarded-Proto $scheme;\n    proxy_read_timeout 30s;\n  }\n  location / { root /var/www/course; try_files $uri /index.html; }\n}",
              "output": "nginx -t → syntax is ok\ncurl -i http://course.example.com/api/health → 200\ncurl -I / → 200 text/html",
              "tip": "proxy_read_timeout 比后端处理时间短，会出现 504 但后端成功；两层超时要对齐。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：接口 404。检查：location 前缀与 proxy_pass 斜杠拼接；用 nginx -T 看最终配置。\n\n• 症状：后端拿到错误 IP。检查：X-Forwarded-For 是否被覆盖/伪造；信任链配置。\n\n• 症状：SSE 延迟。检查：proxy_buffering 是否开启；关闭并设 chunked。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在把课程社区从本地进程部署成可回滚、可监控的在线服务里，本章的场景是：Nginx 负责 TLS 终止、静态资源、上游转发和超时。代理配置错了，后端再快也会 502/504。\n\n本章要交付的是：配置 Nginx 反代 API 和静态前端，设置转发头、超时和 SPA fallback，并用 curl 验证。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：Nginx 的 location 优先级随配置变化；proxy_pass 与 rewrite 组合复杂；gzip 对已压缩内容无效。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：在日志打印 `$remote_addr` 与 `$http_x_forwarded_for`，用代理请求验证差异。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "proxy_pass 结尾带斜杠会替换 location 前缀，不带则保留；URI 拼接必须用真实请求验证。",
            "能独立解释「proxy_pass 与 upstream」的输入、输出和失败条件。",
            "失败时先检查：症状：接口 404。",
            "交付证据：在日志打印 `$remote_addr` 与 `$http_x_forwarded_for`，用代理请求验证差异。"
          ],
          "practice": "完成本课验证：在日志打印 `$remote_addr` 与 `$http_x_forwarded_for`，用代理请求验证差异。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "devops-4-3",
          "title": "4.3 转发头",
          "minutes": 50,
          "lead": "转发头设置 Host、X-Real-IP、X-Forwarded-For、X-Forwarded-Proto；后端只信任直接代理。",
          "source": "Linux、Docker、Nginx、GitHub Actions 与云平台部署实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "转发头设置 Host、X-Real-IP、X-Forwarded-For、X-Forwarded-Proto；后端只信任直接代理。\n\n本课位于本章第 3/5 个口径：上一课是「proxy_pass 与 upstream」，下一课是「超时与缓冲」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "Nginx 反向代理的核心是“匹配 + 转发 + 超时”。location 决定谁处理，proxy_pass 决定 URI 怎么拼，转发头决定后端看到的客户端。\n\n这一层的典型代价是：proxy_read_timeout 比后端处理时间短，会出现 504 但后端成功；两层超时要对齐。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "把 proxy_read_timeout 设 5 秒，上游 sleep 10 秒，确认 504 与耗时。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "upstream course_api { server api:8080; }\n\nserver {\n  listen 80;\n  server_name course.example.com;\n  location /api/ {\n    proxy_pass http://course_api;\n    proxy_set_header Host $host;\n    proxy_set_header X-Forwarded-Proto $scheme;\n    proxy_read_timeout 30s;\n  }\n  location / { root /var/www/course; try_files $uri /index.html; }\n}",
              "output": "nginx -t → syntax is ok\ncurl -i http://course.example.com/api/health → 200\ncurl -I / → 200 text/html",
              "tip": "proxy_read_timeout 比后端处理时间短，会出现 504 但后端成功；两层超时要对齐。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：接口 404。检查：location 前缀与 proxy_pass 斜杠拼接；用 nginx -T 看最终配置。\n\n• 症状：后端拿到错误 IP。检查：X-Forwarded-For 是否被覆盖/伪造；信任链配置。\n\n• 症状：SSE 延迟。检查：proxy_buffering 是否开启；关闭并设 chunked。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在把课程社区从本地进程部署成可回滚、可监控的在线服务里，本章的场景是：Nginx 负责 TLS 终止、静态资源、上游转发和超时。代理配置错了，后端再快也会 502/504。\n\n本章要交付的是：配置 Nginx 反代 API 和静态前端，设置转发头、超时和 SPA fallback，并用 curl 验证。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：Nginx 的 location 优先级随配置变化；proxy_pass 与 rewrite 组合复杂；gzip 对已压缩内容无效。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：把 proxy_read_timeout 设 5 秒，上游 sleep 10 秒，确认 504 与耗时。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "转发头设置 Host、X-Real-IP、X-Forwarded-For、X-Forwarded-Proto；后端只信任直接代理。",
            "能独立解释「转发头」的输入、输出和失败条件。",
            "失败时先检查：症状：接口 404。",
            "交付证据：把 proxy_read_timeout 设 5 秒，上游 sleep 10 秒，确认 504 与耗时。"
          ],
          "practice": "完成本课验证：把 proxy_read_timeout 设 5 秒，上游 sleep 10 秒，确认 504 与耗时。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "devops-4-4",
          "title": "4.4 超时与缓冲",
          "minutes": 40,
          "lead": "超时分 connect/send/read；read 超时对应上游处理慢，504 不是“Nginx 挂了”。",
          "source": "Linux、Docker、Nginx、GitHub Actions 与云平台部署实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "超时分 connect/send/read；read 超时对应上游处理慢，504 不是“Nginx 挂了”。\n\n本课位于本章第 4/5 个口径：上一课是「转发头」，下一课是「静态资源与 gzip」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "Nginx 反向代理的核心是“匹配 + 转发 + 超时”。location 决定谁处理，proxy_pass 决定 URI 怎么拼，转发头决定后端看到的客户端。\n\n这一层的典型代价是：proxy_read_timeout 比后端处理时间短，会出现 504 但后端成功；两层超时要对齐。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "给 SSE 端点加 `proxy_buffering off`，确认事件即时到达。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "upstream course_api { server api:8080; }\n\nserver {\n  listen 80;\n  server_name course.example.com;\n  location /api/ {\n    proxy_pass http://course_api;\n    proxy_set_header Host $host;\n    proxy_set_header X-Forwarded-Proto $scheme;\n    proxy_read_timeout 30s;\n  }\n  location / { root /var/www/course; try_files $uri /index.html; }\n}",
              "output": "nginx -t → syntax is ok\ncurl -i http://course.example.com/api/health → 200\ncurl -I / → 200 text/html",
              "tip": "proxy_read_timeout 比后端处理时间短，会出现 504 但后端成功；两层超时要对齐。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：接口 404。检查：location 前缀与 proxy_pass 斜杠拼接；用 nginx -T 看最终配置。\n\n• 症状：后端拿到错误 IP。检查：X-Forwarded-For 是否被覆盖/伪造；信任链配置。\n\n• 症状：SSE 延迟。检查：proxy_buffering 是否开启；关闭并设 chunked。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在把课程社区从本地进程部署成可回滚、可监控的在线服务里，本章的场景是：Nginx 负责 TLS 终止、静态资源、上游转发和超时。代理配置错了，后端再快也会 502/504。\n\n本章要交付的是：配置 Nginx 反代 API 和静态前端，设置转发头、超时和 SPA fallback，并用 curl 验证。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：Nginx 的 location 优先级随配置变化；proxy_pass 与 rewrite 组合复杂；gzip 对已压缩内容无效。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：给 SSE 端点加 `proxy_buffering off`，确认事件即时到达。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "超时分 connect/send/read；read 超时对应上游处理慢，504 不是“Nginx 挂了”。",
            "能独立解释「超时与缓冲」的输入、输出和失败条件。",
            "失败时先检查：症状：接口 404。",
            "交付证据：给 SSE 端点加 `proxy_buffering off`，确认事件即时到达。"
          ],
          "practice": "完成本课验证：给 SSE 端点加 `proxy_buffering off`，确认事件即时到达。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "devops-4-5",
          "title": "4.5 静态资源与 gzip",
          "minutes": 45,
          "lead": "静态资源可开 gzip/brotli 与缓存头；代理缓冲可能让流式响应延迟，SSE 要关 buffering。",
          "source": "Linux、Docker、Nginx、GitHub Actions 与云平台部署实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "静态资源可开 gzip/brotli 与缓存头；代理缓冲可能让流式响应延迟，SSE 要关 buffering。\n\n本课位于本章第 5/5 个口径：上一课是「超时与缓冲」，下一课是「下一章的综合任务」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "Nginx 反向代理的核心是“匹配 + 转发 + 超时”。location 决定谁处理，proxy_pass 决定 URI 怎么拼，转发头决定后端看到的客户端。\n\n这一层的典型代价是：proxy_read_timeout 比后端处理时间短，会出现 504 但后端成功；两层超时要对齐。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "开启 gzip 后请求静态 JS，确认 Content-Encoding 与体积变化。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "upstream course_api { server api:8080; }\n\nserver {\n  listen 80;\n  server_name course.example.com;\n  location /api/ {\n    proxy_pass http://course_api;\n    proxy_set_header Host $host;\n    proxy_set_header X-Forwarded-Proto $scheme;\n    proxy_read_timeout 30s;\n  }\n  location / { root /var/www/course; try_files $uri /index.html; }\n}",
              "output": "nginx -t → syntax is ok\ncurl -i http://course.example.com/api/health → 200\ncurl -I / → 200 text/html",
              "tip": "proxy_read_timeout 比后端处理时间短，会出现 504 但后端成功；两层超时要对齐。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：接口 404。检查：location 前缀与 proxy_pass 斜杠拼接；用 nginx -T 看最终配置。\n\n• 症状：后端拿到错误 IP。检查：X-Forwarded-For 是否被覆盖/伪造；信任链配置。\n\n• 症状：SSE 延迟。检查：proxy_buffering 是否开启；关闭并设 chunked。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在把课程社区从本地进程部署成可回滚、可监控的在线服务里，本章的场景是：Nginx 负责 TLS 终止、静态资源、上游转发和超时。代理配置错了，后端再快也会 502/504。\n\n本章要交付的是：配置 Nginx 反代 API 和静态前端，设置转发头、超时和 SPA fallback，并用 curl 验证。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：Nginx 的 location 优先级随配置变化；proxy_pass 与 rewrite 组合复杂；gzip 对已压缩内容无效。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：开启 gzip 后请求静态 JS，确认 Content-Encoding 与体积变化。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "静态资源可开 gzip/brotli 与缓存头；代理缓冲可能让流式响应延迟，SSE 要关 buffering。",
            "能独立解释「静态资源与 gzip」的输入、输出和失败条件。",
            "失败时先检查：症状：接口 404。",
            "交付证据：开启 gzip 后请求静态 JS，确认 Content-Encoding 与体积变化。"
          ],
          "practice": "完成本课验证：开启 gzip 后请求静态 JS，确认 Content-Encoding 与体积变化。 把命令、输出和失败提示写进 README 或测试。"
        }
      ],
      "precision": {
        "thesis": "Nginx 反向代理的核心是“匹配 + 转发 + 超时”。location 决定谁处理，proxy_pass 决定 URI 怎么拼，转发头决定后端看到的客户端。",
        "goals": [
          "能解释本章核心：Nginx 反向代理的核心是“匹配 + 转发 + 超时”。",
          "能跑通最小验证：配置 `/api/` 与 `/api` 两个 location，proxy_pass 到同一上游，比较请求 URI。",
          "能定位一类失败：location 前缀与 proxy_pass 斜杠拼接；用 nginx -T 看最终配置。",
          "能交付章节产物：配置 Nginx 反代 API 和静态前端，设置转发头、超时和 SPA fallback，并用 curl 验证。"
        ],
        "rules": [
          "server 块按 listen/server_name 匹配；location 前缀/正则/精确匹配优先级不同，先精确再正则再前缀。",
          "proxy_pass 结尾带斜杠会替换 location 前缀，不带则保留；URI 拼接必须用真实请求验证。",
          "转发头设置 Host、X-Real-IP、X-Forwarded-For、X-Forwarded-Proto；后端只信任直接代理。",
          "超时分 connect/send/read；read 超时对应上游处理慢，504 不是“Nginx 挂了”。"
        ],
        "errors": [
          "症状：接口 404。检查：location 前缀与 proxy_pass 斜杠拼接；用 nginx -T 看最终配置。",
          "症状：后端拿到错误 IP。检查：X-Forwarded-For 是否被覆盖/伪造；信任链配置。",
          "症状：SSE 延迟。检查：proxy_buffering 是否开启；关闭并设 chunked。"
        ],
        "boundary": "Nginx 的 location 优先级随配置变化；proxy_pass 与 rewrite 组合复杂；gzip 对已压缩内容无效。",
        "code": "",
        "output": "",
        "lang": ""
      }
    },
    {
      "id": "devops-ch05",
      "part": 3,
      "number": 5,
      "title": "域名、HTTPS 与证书",
      "summary": "域名解析、TLS 证书和 HTTPS 重定向是公网入口的三件事。证书过期和混合内容会让站点直接不可用。",
      "goals": [
        "能解释本章核心：域名 + HTTPS 是一条链：DNS 指向、ACME 验证、证书签发、TLS 配置、HSTS 与续期监控。",
        "能跑通最小验证：用 `dig` 确认域名 A/AAAA 指向入口；再用 `curl -I http://` 确认 301 到 https。",
        "能定位一类失败：80 端口/防火墙/重定向是否把 challenge 跳走。",
        "能交付章节产物：给课程社区配置域名、HTTPS、HTTP 跳转和证书续期检查，并用 curl 验证协议与证书。"
      ],
      "source": "Linux、Docker、Nginx、GitHub Actions 与云平台部署实践",
      "lessons": [
        {
          "id": "devops-5-1",
          "title": "5.1 DNS 记录与解析",
          "minutes": 40,
          "lead": "DNS A/AAAA 要指向入口 IP；CNAME 用于 CDN/托管；切换前降低 TTL。",
          "source": "Linux、Docker、Nginx、GitHub Actions 与云平台部署实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "DNS A/AAAA 要指向入口 IP；CNAME 用于 CDN/托管；切换前降低 TTL。\n\n本课位于本章第 1/5 个口径：上一课是「上一章的验收」，下一课是「Let's Encrypt / ACME」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "域名 + HTTPS 是一条链：DNS 指向、ACME 验证、证书签发、TLS 配置、HSTS 与续期监控。任何一环缺失，都会表现为“证书错误”或“打不开”。\n\n这一层的典型代价是：只配 HTTPS 不配 HTTP 跳转，用户仍可能走明文；80 端口要 301 到 443。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "用 `dig` 确认域名 A/AAAA 指向入口；再用 `curl -I http://` 确认 301 到 https。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "server {\n  listen 443 ssl http2;\n  server_name course.example.com;\n  ssl_certificate /etc/letsencrypt/live/course.example.com/fullchain.pem;\n  ssl_certificate_key /etc/letsencrypt/live/course.example.com/privkey.pem;\n  add_header Strict-Transport-Security \"max-age=31536000\" always;\n}\nserver { listen 80; server_name course.example.com; return 301 https://$host$request_uri; }",
              "output": "curl -I https://course.example.com → HTTP/2 200\nHTTP → 301 https\n证书 notAfter 在 90 天内自动续期",
              "tip": "只配 HTTPS 不配 HTTP 跳转，用户仍可能走明文；80 端口要 301 到 443。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：ACME 验证失败。检查：80 端口/防火墙/重定向是否把 challenge 跳走。\n\n• 症状：证书链不完整。检查：fullchain 是否包含中间证书；用 openssl 验证。\n\n• 症状：HSTS 配太长导致无法回退。检查：首次用短 max-age；确认所有子域 HTTPS。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在把课程社区从本地进程部署成可回滚、可监控的在线服务里，本章的场景是：域名解析、TLS 证书和 HTTPS 重定向是公网入口的三件事。证书过期和混合内容会让站点直接不可用。\n\n本章要交付的是：给课程社区配置域名、HTTPS、HTTP 跳转和证书续期检查，并用 curl 验证协议与证书。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：Let’s Encrypt 有速率限制；HSTS 预加载不可快速撤销；CDN 终结 TLS 时源站证书要求不同。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：用 `dig` 确认域名 A/AAAA 指向入口；再用 `curl -I http://` 确认 301 到 https。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "DNS A/AAAA 要指向入口 IP；CNAME 用于 CDN/托管；切换前降低 TTL。",
            "能独立解释「DNS 记录与解析」的输入、输出和失败条件。",
            "失败时先检查：症状：ACME 验证失败。",
            "交付证据：用 `dig` 确认域名 A/AAAA 指向入口；再用 `curl -I http://` 确认 301 到 https。"
          ],
          "practice": "完成本课验证：用 `dig` 确认域名 A/AAAA 指向入口；再用 `curl -I http://` 确认 301 到 https。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "devops-5-2",
          "title": "5.2 Let's Encrypt / ACME",
          "minutes": 45,
          "lead": "ACME HTTP-01 需要 80 端口可访问 /.well-known/acme-challenge；DNS-01 用 TXT 记录，适合无公网 80。",
          "source": "Linux、Docker、Nginx、GitHub Actions 与云平台部署实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "ACME HTTP-01 需要 80 端口可访问 /.well-known/acme-challenge；DNS-01 用 TXT 记录，适合无公网 80。\n\n本课位于本章第 2/5 个口径：上一课是「DNS 记录与解析」，下一课是「TLS 配置与协议版本」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "域名 + HTTPS 是一条链：DNS 指向、ACME 验证、证书签发、TLS 配置、HSTS 与续期监控。任何一环缺失，都会表现为“证书错误”或“打不开”。\n\n这一层的典型代价是：只配 HTTPS 不配 HTTP 跳转，用户仍可能走明文；80 端口要 301 到 443。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "用 certbot 申请测试证书，确认 80 验证路径可访问；记录证书路径。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "server {\n  listen 443 ssl http2;\n  server_name course.example.com;\n  ssl_certificate /etc/letsencrypt/live/course.example.com/fullchain.pem;\n  ssl_certificate_key /etc/letsencrypt/live/course.example.com/privkey.pem;\n  add_header Strict-Transport-Security \"max-age=31536000\" always;\n}\nserver { listen 80; server_name course.example.com; return 301 https://$host$request_uri; }",
              "output": "curl -I https://course.example.com → HTTP/2 200\nHTTP → 301 https\n证书 notAfter 在 90 天内自动续期",
              "tip": "只配 HTTPS 不配 HTTP 跳转，用户仍可能走明文；80 端口要 301 到 443。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：ACME 验证失败。检查：80 端口/防火墙/重定向是否把 challenge 跳走。\n\n• 症状：证书链不完整。检查：fullchain 是否包含中间证书；用 openssl 验证。\n\n• 症状：HSTS 配太长导致无法回退。检查：首次用短 max-age；确认所有子域 HTTPS。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在把课程社区从本地进程部署成可回滚、可监控的在线服务里，本章的场景是：域名解析、TLS 证书和 HTTPS 重定向是公网入口的三件事。证书过期和混合内容会让站点直接不可用。\n\n本章要交付的是：给课程社区配置域名、HTTPS、HTTP 跳转和证书续期检查，并用 curl 验证协议与证书。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：Let’s Encrypt 有速率限制；HSTS 预加载不可快速撤销；CDN 终结 TLS 时源站证书要求不同。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：用 certbot 申请测试证书，确认 80 验证路径可访问；记录证书路径。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "ACME HTTP-01 需要 80 端口可访问 /.well-known/acme-challenge；DNS-01 用 TXT 记录，适合无公网 80。",
            "能独立解释「Let's Encrypt / ACME」的输入、输出和失败条件。",
            "失败时先检查：症状：ACME 验证失败。",
            "交付证据：用 certbot 申请测试证书，确认 80 验证路径可访问；记录证书路径。"
          ],
          "practice": "完成本课验证：用 certbot 申请测试证书，确认 80 验证路径可访问；记录证书路径。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "devops-5-3",
          "title": "5.3 TLS 配置与协议版本",
          "minutes": 50,
          "lead": "TLS 配证书链、私钥、协议版本与加密套件；启用 TLS 1.2/1.3，禁用弱套件。",
          "source": "Linux、Docker、Nginx、GitHub Actions 与云平台部署实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "TLS 配证书链、私钥、协议版本与加密套件；启用 TLS 1.2/1.3，禁用弱套件。\n\n本课位于本章第 3/5 个口径：上一课是「Let's Encrypt / ACME」，下一课是「HSTS 与重定向」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "域名 + HTTPS 是一条链：DNS 指向、ACME 验证、证书签发、TLS 配置、HSTS 与续期监控。任何一环缺失，都会表现为“证书错误”或“打不开”。\n\n这一层的典型代价是：只配 HTTPS 不配 HTTP 跳转，用户仍可能走明文；80 端口要 301 到 443。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "用 `openssl s_client` 检查协议版本与证书链；再用 SSL Labs 思路检查弱套件。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "server {\n  listen 443 ssl http2;\n  server_name course.example.com;\n  ssl_certificate /etc/letsencrypt/live/course.example.com/fullchain.pem;\n  ssl_certificate_key /etc/letsencrypt/live/course.example.com/privkey.pem;\n  add_header Strict-Transport-Security \"max-age=31536000\" always;\n}\nserver { listen 80; server_name course.example.com; return 301 https://$host$request_uri; }",
              "output": "curl -I https://course.example.com → HTTP/2 200\nHTTP → 301 https\n证书 notAfter 在 90 天内自动续期",
              "tip": "只配 HTTPS 不配 HTTP 跳转，用户仍可能走明文；80 端口要 301 到 443。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：ACME 验证失败。检查：80 端口/防火墙/重定向是否把 challenge 跳走。\n\n• 症状：证书链不完整。检查：fullchain 是否包含中间证书；用 openssl 验证。\n\n• 症状：HSTS 配太长导致无法回退。检查：首次用短 max-age；确认所有子域 HTTPS。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在把课程社区从本地进程部署成可回滚、可监控的在线服务里，本章的场景是：域名解析、TLS 证书和 HTTPS 重定向是公网入口的三件事。证书过期和混合内容会让站点直接不可用。\n\n本章要交付的是：给课程社区配置域名、HTTPS、HTTP 跳转和证书续期检查，并用 curl 验证协议与证书。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：Let’s Encrypt 有速率限制；HSTS 预加载不可快速撤销；CDN 终结 TLS 时源站证书要求不同。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：用 `openssl s_client` 检查协议版本与证书链；再用 SSL Labs 思路检查弱套件。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "TLS 配证书链、私钥、协议版本与加密套件；启用 TLS 1.2/1.3，禁用弱套件。",
            "能独立解释「TLS 配置与协议版本」的输入、输出和失败条件。",
            "失败时先检查：症状：ACME 验证失败。",
            "交付证据：用 `openssl s_client` 检查协议版本与证书链；再用 SSL Labs 思路检查弱套件。"
          ],
          "practice": "完成本课验证：用 `openssl s_client` 检查协议版本与证书链；再用 SSL Labs 思路检查弱套件。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "devops-5-4",
          "title": "5.4 HSTS 与重定向",
          "minutes": 40,
          "lead": "HSTS 让浏览器强制 HTTPS；首次部署先短 max-age，确认全站 HTTPS 后再加长。",
          "source": "Linux、Docker、Nginx、GitHub Actions 与云平台部署实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "HSTS 让浏览器强制 HTTPS；首次部署先短 max-age，确认全站 HTTPS 后再加长。\n\n本课位于本章第 4/5 个口径：上一课是「TLS 配置与协议版本」，下一课是「证书续期与监控」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "域名 + HTTPS 是一条链：DNS 指向、ACME 验证、证书签发、TLS 配置、HSTS 与续期监控。任何一环缺失，都会表现为“证书错误”或“打不开”。\n\n这一层的典型代价是：只配 HTTPS 不配 HTTP 跳转，用户仍可能走明文；80 端口要 301 到 443。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "先设 HSTS max-age=300，确认全站 HTTPS 后改为一年；记录回滚方式。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "server {\n  listen 443 ssl http2;\n  server_name course.example.com;\n  ssl_certificate /etc/letsencrypt/live/course.example.com/fullchain.pem;\n  ssl_certificate_key /etc/letsencrypt/live/course.example.com/privkey.pem;\n  add_header Strict-Transport-Security \"max-age=31536000\" always;\n}\nserver { listen 80; server_name course.example.com; return 301 https://$host$request_uri; }",
              "output": "curl -I https://course.example.com → HTTP/2 200\nHTTP → 301 https\n证书 notAfter 在 90 天内自动续期",
              "tip": "只配 HTTPS 不配 HTTP 跳转，用户仍可能走明文；80 端口要 301 到 443。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：ACME 验证失败。检查：80 端口/防火墙/重定向是否把 challenge 跳走。\n\n• 症状：证书链不完整。检查：fullchain 是否包含中间证书；用 openssl 验证。\n\n• 症状：HSTS 配太长导致无法回退。检查：首次用短 max-age；确认所有子域 HTTPS。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在把课程社区从本地进程部署成可回滚、可监控的在线服务里，本章的场景是：域名解析、TLS 证书和 HTTPS 重定向是公网入口的三件事。证书过期和混合内容会让站点直接不可用。\n\n本章要交付的是：给课程社区配置域名、HTTPS、HTTP 跳转和证书续期检查，并用 curl 验证协议与证书。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：Let’s Encrypt 有速率限制；HSTS 预加载不可快速撤销；CDN 终结 TLS 时源站证书要求不同。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：先设 HSTS max-age=300，确认全站 HTTPS 后改为一年；记录回滚方式。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "HSTS 让浏览器强制 HTTPS；首次部署先短 max-age，确认全站 HTTPS 后再加长。",
            "能独立解释「HSTS 与重定向」的输入、输出和失败条件。",
            "失败时先检查：症状：ACME 验证失败。",
            "交付证据：先设 HSTS max-age=300，确认全站 HTTPS 后改为一年；记录回滚方式。"
          ],
          "practice": "完成本课验证：先设 HSTS max-age=300，确认全站 HTTPS 后改为一年；记录回滚方式。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "devops-5-5",
          "title": "5.5 证书续期与监控",
          "minutes": 45,
          "lead": "证书续期要监控到期时间与续期任务；续期失败要告警，不要等到过期。",
          "source": "Linux、Docker、Nginx、GitHub Actions 与云平台部署实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "证书续期要监控到期时间与续期任务；续期失败要告警，不要等到过期。\n\n本课位于本章第 5/5 个口径：上一课是「HSTS 与重定向」，下一课是「下一章的综合任务」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "域名 + HTTPS 是一条链：DNS 指向、ACME 验证、证书签发、TLS 配置、HSTS 与续期监控。任何一环缺失，都会表现为“证书错误”或“打不开”。\n\n这一层的典型代价是：只配 HTTPS 不配 HTTP 跳转，用户仍可能走明文；80 端口要 301 到 443。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "模拟证书过期，确认监控告警触发；再续期并复测。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "server {\n  listen 443 ssl http2;\n  server_name course.example.com;\n  ssl_certificate /etc/letsencrypt/live/course.example.com/fullchain.pem;\n  ssl_certificate_key /etc/letsencrypt/live/course.example.com/privkey.pem;\n  add_header Strict-Transport-Security \"max-age=31536000\" always;\n}\nserver { listen 80; server_name course.example.com; return 301 https://$host$request_uri; }",
              "output": "curl -I https://course.example.com → HTTP/2 200\nHTTP → 301 https\n证书 notAfter 在 90 天内自动续期",
              "tip": "只配 HTTPS 不配 HTTP 跳转，用户仍可能走明文；80 端口要 301 到 443。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：ACME 验证失败。检查：80 端口/防火墙/重定向是否把 challenge 跳走。\n\n• 症状：证书链不完整。检查：fullchain 是否包含中间证书；用 openssl 验证。\n\n• 症状：HSTS 配太长导致无法回退。检查：首次用短 max-age；确认所有子域 HTTPS。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在把课程社区从本地进程部署成可回滚、可监控的在线服务里，本章的场景是：域名解析、TLS 证书和 HTTPS 重定向是公网入口的三件事。证书过期和混合内容会让站点直接不可用。\n\n本章要交付的是：给课程社区配置域名、HTTPS、HTTP 跳转和证书续期检查，并用 curl 验证协议与证书。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：Let’s Encrypt 有速率限制；HSTS 预加载不可快速撤销；CDN 终结 TLS 时源站证书要求不同。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：模拟证书过期，确认监控告警触发；再续期并复测。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "证书续期要监控到期时间与续期任务；续期失败要告警，不要等到过期。",
            "能独立解释「证书续期与监控」的输入、输出和失败条件。",
            "失败时先检查：症状：ACME 验证失败。",
            "交付证据：模拟证书过期，确认监控告警触发；再续期并复测。"
          ],
          "practice": "完成本课验证：模拟证书过期，确认监控告警触发；再续期并复测。 把命令、输出和失败提示写进 README 或测试。"
        }
      ],
      "precision": {
        "thesis": "域名 + HTTPS 是一条链：DNS 指向、ACME 验证、证书签发、TLS 配置、HSTS 与续期监控。任何一环缺失，都会表现为“证书错误”或“打不开”。",
        "goals": [
          "能解释本章核心：域名 + HTTPS 是一条链：DNS 指向、ACME 验证、证书签发、TLS 配置、HSTS 与续期监控。",
          "能跑通最小验证：用 `dig` 确认域名 A/AAAA 指向入口；再用 `curl -I http://` 确认 301 到 https。",
          "能定位一类失败：80 端口/防火墙/重定向是否把 challenge 跳走。",
          "能交付章节产物：给课程社区配置域名、HTTPS、HTTP 跳转和证书续期检查，并用 curl 验证协议与证书。"
        ],
        "rules": [
          "DNS A/AAAA 要指向入口 IP；CNAME 用于 CDN/托管；切换前降低 TTL。",
          "ACME HTTP-01 需要 80 端口可访问 /.well-known/acme-challenge；DNS-01 用 TXT 记录，适合无公网 80。",
          "TLS 配证书链、私钥、协议版本与加密套件；启用 TLS 1.2/1.3，禁用弱套件。",
          "HSTS 让浏览器强制 HTTPS；首次部署先短 max-age，确认全站 HTTPS 后再加长。"
        ],
        "errors": [
          "症状：ACME 验证失败。检查：80 端口/防火墙/重定向是否把 challenge 跳走。",
          "症状：证书链不完整。检查：fullchain 是否包含中间证书；用 openssl 验证。",
          "症状：HSTS 配太长导致无法回退。检查：首次用短 max-age；确认所有子域 HTTPS。"
        ],
        "boundary": "Let’s Encrypt 有速率限制；HSTS 预加载不可快速撤销；CDN 终结 TLS 时源站证书要求不同。",
        "code": "",
        "output": "",
        "lang": ""
      }
    },
    {
      "id": "devops-ch06",
      "part": 3,
      "number": 6,
      "title": "GitHub Actions 与自动部署",
      "summary": "CI 负责验证，CD 负责发布。构建一次、按版本发布、部署后健康检查，是自动化的最小闭环。",
      "goals": [
        "能解释本章核心：GitHub Actions 自动部署 = 触发 + 构建 + 发布 + 验证。",
        "能跑通最小验证：写一个 PR 测试 workflow，再写一个 main 部署 workflow，确认触发条件不同。",
        "能定位一类失败：触发条件是否在 pull_request 也部署；分离 job。",
        "能交付章节产物：为课程社区写一条 main 分支自动部署流水线，包含构建、部署、健康检查和失败中止。"
      ],
      "source": "Linux、Docker、Nginx、GitHub Actions 与云平台部署实践",
      "lessons": [
        {
          "id": "devops-6-1",
          "title": "6.1 workflow 触发条件",
          "minutes": 40,
          "lead": "workflow 触发用 on.push/pull_request/workflow_dispatch；PR 只跑测试，main 才部署。",
          "source": "Linux、Docker、Nginx、GitHub Actions 与云平台部署实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "workflow 触发用 on.push/pull_request/workflow_dispatch；PR 只跑测试，main 才部署。\n\n本课位于本章第 1/5 个口径：上一课是「上一章的验收」，下一课是「构建与测试」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "GitHub Actions 自动部署 = 触发 + 构建 + 发布 + 验证。密钥用 OIDC/环境 secret，部署 job 要环境保护与健康检查，失败必须中止并可回滚。\n\n这一层的典型代价是：自动部署没有健康检查，坏了也会显示绿色；部署最后一步必须验证真实入口。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "写一个 PR 测试 workflow，再写一个 main 部署 workflow，确认触发条件不同。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "name: deploy\non:\n  push:\n    branches: [main]\njobs:\n  deploy:\n    runs-on: ubuntu-latest\n    environment: production\n    steps:\n      - uses: actions/checkout@v4\n      - run: docker build -t course-api:${{ github.sha }} .\n      - run: ./scripts/deploy.sh ${{ github.sha }}\n      - run: ./scripts/healthcheck.sh https://course.example.com/api/health",
              "output": "push main → build → deploy → healthcheck 200\n健康检查失败 → job 失败，发布中止\n部署记录保留 git sha",
              "tip": "自动部署没有健康检查，坏了也会显示绿色；部署最后一步必须验证真实入口。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：PR 合并后自动上生产。检查：触发条件是否在 pull_request 也部署；分离 job。\n\n• 症状：部署成功但服务坏。检查：是否没有健康检查/冒烟；补 post-deploy verify。\n\n• 症状：密钥泄露在日志。检查：是否 echo secret；用 GitHub secret 并掩码。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在把课程社区从本地进程部署成可回滚、可监控的在线服务里，本章的场景是：CI 负责验证，CD 负责发布。构建一次、按版本发布、部署后健康检查，是自动化的最小闭环。\n\n本章要交付的是：为课程社区写一条 main 分支自动部署流水线，包含构建、部署、健康检查和失败中止。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：Actions 运行器网络/权限受限；OIDC 比长期密钥更安全；环境审批需要仓库计划支持。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：写一个 PR 测试 workflow，再写一个 main 部署 workflow，确认触发条件不同。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "workflow 触发用 on.push/pull_request/workflow_dispatch；PR 只跑测试，main 才部署。",
            "能独立解释「workflow 触发条件」的输入、输出和失败条件。",
            "失败时先检查：症状：PR 合并后自动上生产。",
            "交付证据：写一个 PR 测试 workflow，再写一个 main 部署 workflow，确认触发条件不同。"
          ],
          "practice": "完成本课验证：写一个 PR 测试 workflow，再写一个 main 部署 workflow，确认触发条件不同。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "devops-6-2",
          "title": "6.2 构建与测试",
          "minutes": 45,
          "lead": "构建与测试分开 job，失败即停；产物用 artifact 传递，避免重复构建。",
          "source": "Linux、Docker、Nginx、GitHub Actions 与云平台部署实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "构建与测试分开 job，失败即停；产物用 artifact 传递，避免重复构建。\n\n本课位于本章第 2/5 个口径：上一课是「workflow 触发条件」，下一课是「镜像推送」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "GitHub Actions 自动部署 = 触发 + 构建 + 发布 + 验证。密钥用 OIDC/环境 secret，部署 job 要环境保护与健康检查，失败必须中止并可回滚。\n\n这一层的典型代价是：自动部署没有健康检查，坏了也会显示绿色；部署最后一步必须验证真实入口。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "把构建产物用 upload-artifact 传递，部署 job 下载，确认不重复构建。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "name: deploy\non:\n  push:\n    branches: [main]\njobs:\n  deploy:\n    runs-on: ubuntu-latest\n    environment: production\n    steps:\n      - uses: actions/checkout@v4\n      - run: docker build -t course-api:${{ github.sha }} .\n      - run: ./scripts/deploy.sh ${{ github.sha }}\n      - run: ./scripts/healthcheck.sh https://course.example.com/api/health",
              "output": "push main → build → deploy → healthcheck 200\n健康检查失败 → job 失败，发布中止\n部署记录保留 git sha",
              "tip": "自动部署没有健康检查，坏了也会显示绿色；部署最后一步必须验证真实入口。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：PR 合并后自动上生产。检查：触发条件是否在 pull_request 也部署；分离 job。\n\n• 症状：部署成功但服务坏。检查：是否没有健康检查/冒烟；补 post-deploy verify。\n\n• 症状：密钥泄露在日志。检查：是否 echo secret；用 GitHub secret 并掩码。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在把课程社区从本地进程部署成可回滚、可监控的在线服务里，本章的场景是：CI 负责验证，CD 负责发布。构建一次、按版本发布、部署后健康检查，是自动化的最小闭环。\n\n本章要交付的是：为课程社区写一条 main 分支自动部署流水线，包含构建、部署、健康检查和失败中止。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：Actions 运行器网络/权限受限；OIDC 比长期密钥更安全；环境审批需要仓库计划支持。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：把构建产物用 upload-artifact 传递，部署 job 下载，确认不重复构建。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "构建与测试分开 job，失败即停；产物用 artifact 传递，避免重复构建。",
            "能独立解释「构建与测试」的输入、输出和失败条件。",
            "失败时先检查：症状：PR 合并后自动上生产。",
            "交付证据：把构建产物用 upload-artifact 传递，部署 job 下载，确认不重复构建。"
          ],
          "practice": "完成本课验证：把构建产物用 upload-artifact 传递，部署 job 下载，确认不重复构建。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "devops-6-3",
          "title": "6.3 镜像推送",
          "minutes": 50,
          "lead": "镜像推送用 registry token，标签带 git sha；不要用长期密码硬编码。",
          "source": "Linux、Docker、Nginx、GitHub Actions 与云平台部署实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "镜像推送用 registry token，标签带 git sha；不要用长期密码硬编码。\n\n本课位于本章第 3/5 个口径：上一课是「构建与测试」，下一课是「部署 job 与环境保护」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "GitHub Actions 自动部署 = 触发 + 构建 + 发布 + 验证。密钥用 OIDC/环境 secret，部署 job 要环境保护与健康检查，失败必须中止并可回滚。\n\n这一层的典型代价是：自动部署没有健康检查，坏了也会显示绿色；部署最后一步必须验证真实入口。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "给镜像打 `sha-${{ github.sha }}` 标签并推送，确认 registry 可见。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "name: deploy\non:\n  push:\n    branches: [main]\njobs:\n  deploy:\n    runs-on: ubuntu-latest\n    environment: production\n    steps:\n      - uses: actions/checkout@v4\n      - run: docker build -t course-api:${{ github.sha }} .\n      - run: ./scripts/deploy.sh ${{ github.sha }}\n      - run: ./scripts/healthcheck.sh https://course.example.com/api/health",
              "output": "push main → build → deploy → healthcheck 200\n健康检查失败 → job 失败，发布中止\n部署记录保留 git sha",
              "tip": "自动部署没有健康检查，坏了也会显示绿色；部署最后一步必须验证真实入口。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：PR 合并后自动上生产。检查：触发条件是否在 pull_request 也部署；分离 job。\n\n• 症状：部署成功但服务坏。检查：是否没有健康检查/冒烟；补 post-deploy verify。\n\n• 症状：密钥泄露在日志。检查：是否 echo secret；用 GitHub secret 并掩码。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在把课程社区从本地进程部署成可回滚、可监控的在线服务里，本章的场景是：CI 负责验证，CD 负责发布。构建一次、按版本发布、部署后健康检查，是自动化的最小闭环。\n\n本章要交付的是：为课程社区写一条 main 分支自动部署流水线，包含构建、部署、健康检查和失败中止。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：Actions 运行器网络/权限受限；OIDC 比长期密钥更安全；环境审批需要仓库计划支持。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：给镜像打 `sha-${{ github.sha }}` 标签并推送，确认 registry 可见。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "镜像推送用 registry token，标签带 git sha；不要用长期密码硬编码。",
            "能独立解释「镜像推送」的输入、输出和失败条件。",
            "失败时先检查：症状：PR 合并后自动上生产。",
            "交付证据：给镜像打 `sha-${{ github.sha }}` 标签并推送，确认 registry 可见。"
          ],
          "practice": "完成本课验证：给镜像打 `sha-${{ github.sha }}` 标签并推送，确认 registry 可见。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "devops-6-4",
          "title": "6.4 部署 job 与环境保护",
          "minutes": 40,
          "lead": "部署 job 用 environment 保护（审批/限制分支），通过 SSH/K8s/云 API 发布。",
          "source": "Linux、Docker、Nginx、GitHub Actions 与云平台部署实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "部署 job 用 environment 保护（审批/限制分支），通过 SSH/K8s/云 API 发布。\n\n本课位于本章第 4/5 个口径：上一课是「镜像推送」，下一课是「健康检查与失败中止」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "GitHub Actions 自动部署 = 触发 + 构建 + 发布 + 验证。密钥用 OIDC/环境 secret，部署 job 要环境保护与健康检查，失败必须中止并可回滚。\n\n这一层的典型代价是：自动部署没有健康检查，坏了也会显示绿色；部署最后一步必须验证真实入口。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "给 deploy job 配 environment + required reviewers，确认未审批不执行。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "name: deploy\non:\n  push:\n    branches: [main]\njobs:\n  deploy:\n    runs-on: ubuntu-latest\n    environment: production\n    steps:\n      - uses: actions/checkout@v4\n      - run: docker build -t course-api:${{ github.sha }} .\n      - run: ./scripts/deploy.sh ${{ github.sha }}\n      - run: ./scripts/healthcheck.sh https://course.example.com/api/health",
              "output": "push main → build → deploy → healthcheck 200\n健康检查失败 → job 失败，发布中止\n部署记录保留 git sha",
              "tip": "自动部署没有健康检查，坏了也会显示绿色；部署最后一步必须验证真实入口。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：PR 合并后自动上生产。检查：触发条件是否在 pull_request 也部署；分离 job。\n\n• 症状：部署成功但服务坏。检查：是否没有健康检查/冒烟；补 post-deploy verify。\n\n• 症状：密钥泄露在日志。检查：是否 echo secret；用 GitHub secret 并掩码。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在把课程社区从本地进程部署成可回滚、可监控的在线服务里，本章的场景是：CI 负责验证，CD 负责发布。构建一次、按版本发布、部署后健康检查，是自动化的最小闭环。\n\n本章要交付的是：为课程社区写一条 main 分支自动部署流水线，包含构建、部署、健康检查和失败中止。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：Actions 运行器网络/权限受限；OIDC 比长期密钥更安全；环境审批需要仓库计划支持。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：给 deploy job 配 environment + required reviewers，确认未审批不执行。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "部署 job 用 environment 保护（审批/限制分支），通过 SSH/K8s/云 API 发布。",
            "能独立解释「部署 job 与环境保护」的输入、输出和失败条件。",
            "失败时先检查：症状：PR 合并后自动上生产。",
            "交付证据：给 deploy job 配 environment + required reviewers，确认未审批不执行。"
          ],
          "practice": "完成本课验证：给 deploy job 配 environment + required reviewers，确认未审批不执行。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "devops-6-5",
          "title": "6.5 健康检查与失败中止",
          "minutes": 45,
          "lead": "部署后跑健康检查/冒烟，失败自动回滚或停止；不要只看 workflow 绿。",
          "source": "Linux、Docker、Nginx、GitHub Actions 与云平台部署实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "部署后跑健康检查/冒烟，失败自动回滚或停止；不要只看 workflow 绿。\n\n本课位于本章第 5/5 个口径：上一课是「部署 job 与环境保护」，下一课是「下一章的综合任务」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "GitHub Actions 自动部署 = 触发 + 构建 + 发布 + 验证。密钥用 OIDC/环境 secret，部署 job 要环境保护与健康检查，失败必须中止并可回滚。\n\n这一层的典型代价是：自动部署没有健康检查，坏了也会显示绿色；部署最后一步必须验证真实入口。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "部署后 curl /ready，故意让健康检查失败，确认 workflow 红且停止。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "name: deploy\non:\n  push:\n    branches: [main]\njobs:\n  deploy:\n    runs-on: ubuntu-latest\n    environment: production\n    steps:\n      - uses: actions/checkout@v4\n      - run: docker build -t course-api:${{ github.sha }} .\n      - run: ./scripts/deploy.sh ${{ github.sha }}\n      - run: ./scripts/healthcheck.sh https://course.example.com/api/health",
              "output": "push main → build → deploy → healthcheck 200\n健康检查失败 → job 失败，发布中止\n部署记录保留 git sha",
              "tip": "自动部署没有健康检查，坏了也会显示绿色；部署最后一步必须验证真实入口。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：PR 合并后自动上生产。检查：触发条件是否在 pull_request 也部署；分离 job。\n\n• 症状：部署成功但服务坏。检查：是否没有健康检查/冒烟；补 post-deploy verify。\n\n• 症状：密钥泄露在日志。检查：是否 echo secret；用 GitHub secret 并掩码。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在把课程社区从本地进程部署成可回滚、可监控的在线服务里，本章的场景是：CI 负责验证，CD 负责发布。构建一次、按版本发布、部署后健康检查，是自动化的最小闭环。\n\n本章要交付的是：为课程社区写一条 main 分支自动部署流水线，包含构建、部署、健康检查和失败中止。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：Actions 运行器网络/权限受限；OIDC 比长期密钥更安全；环境审批需要仓库计划支持。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：部署后 curl /ready，故意让健康检查失败，确认 workflow 红且停止。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "部署后跑健康检查/冒烟，失败自动回滚或停止；不要只看 workflow 绿。",
            "能独立解释「健康检查与失败中止」的输入、输出和失败条件。",
            "失败时先检查：症状：PR 合并后自动上生产。",
            "交付证据：部署后 curl /ready，故意让健康检查失败，确认 workflow 红且停止。"
          ],
          "practice": "完成本课验证：部署后 curl /ready，故意让健康检查失败，确认 workflow 红且停止。 把命令、输出和失败提示写进 README 或测试。"
        }
      ],
      "precision": {
        "thesis": "GitHub Actions 自动部署 = 触发 + 构建 + 发布 + 验证。密钥用 OIDC/环境 secret，部署 job 要环境保护与健康检查，失败必须中止并可回滚。",
        "goals": [
          "能解释本章核心：GitHub Actions 自动部署 = 触发 + 构建 + 发布 + 验证。",
          "能跑通最小验证：写一个 PR 测试 workflow，再写一个 main 部署 workflow，确认触发条件不同。",
          "能定位一类失败：触发条件是否在 pull_request 也部署；分离 job。",
          "能交付章节产物：为课程社区写一条 main 分支自动部署流水线，包含构建、部署、健康检查和失败中止。"
        ],
        "rules": [
          "workflow 触发用 on.push/pull_request/workflow_dispatch；PR 只跑测试，main 才部署。",
          "构建与测试分开 job，失败即停；产物用 artifact 传递，避免重复构建。",
          "镜像推送用 registry token，标签带 git sha；不要用长期密码硬编码。",
          "部署 job 用 environment 保护（审批/限制分支），通过 SSH/K8s/云 API 发布。"
        ],
        "errors": [
          "症状：PR 合并后自动上生产。检查：触发条件是否在 pull_request 也部署；分离 job。",
          "症状：部署成功但服务坏。检查：是否没有健康检查/冒烟；补 post-deploy verify。",
          "症状：密钥泄露在日志。检查：是否 echo secret；用 GitHub secret 并掩码。"
        ],
        "boundary": "Actions 运行器网络/权限受限；OIDC 比长期密钥更安全；环境审批需要仓库计划支持。",
        "code": "",
        "output": "",
        "lang": ""
      }
    },
    {
      "id": "devops-ch07",
      "part": 4,
      "number": 7,
      "title": "版本、回滚与发布策略",
      "summary": "发布要有版本号和回滚路径。蓝绿、滚动或单机切换各有代价，关键是小步、可观测、能退回。",
      "goals": [
        "能解释本章核心：发布策略的核心是“可回滚”。",
        "能跑通最小验证：给一次发布写版本号、镜像 digest、迁移脚本和回滚命令。",
        "能定位一类失败：迁移是否不可逆；镜像是否固定 digest；回滚步骤是否演练。",
        "能交付章节产物：设计一次发布和回滚演练：保留上一版、执行迁移、健康检查失败后 5 分钟内退回。"
      ],
      "source": "Linux、Docker、Nginx、GitHub Actions 与云平台部署实践",
      "lessons": [
        {
          "id": "devops-7-1",
          "title": "7.1 语义化版本与 git sha",
          "minutes": 40,
          "lead": "版本用语义化版本 + git sha；镜像/制品不可变，部署引用 digest。",
          "source": "Linux、Docker、Nginx、GitHub Actions 与云平台部署实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "版本用语义化版本 + git sha；镜像/制品不可变，部署引用 digest。\n\n本课位于本章第 1/5 个口径：上一课是「上一章的验收」，下一课是「蓝绿 / 滚动发布」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "发布策略的核心是“可回滚”。版本、迁移兼容、蓝绿/滚动、回滚步骤和冻结窗口要一起设计；不能回滚的发布只是赌博。\n\n这一层的典型代价是：数据库迁移不可逆，代码回滚了数据却回不去；迁移要先兼容旧代码。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "给一次发布写版本号、镜像 digest、迁移脚本和回滚命令。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "# 发布前记录当前版本\nkubectl rollout status deploy/course-api\n# 回滚到上一个 revision\nkubectl rollout undo deploy/course-api\n\n# 单机 Docker：保留上一个镜像标签\ndocker tag course-api:20261126 course-api:previous",
              "output": "当前 20261126 → 健康检查失败 → 回滚 20261125\n回滚后 /api/health 200，错误率下降",
              "tip": "数据库迁移不可逆，代码回滚了数据却回不去；迁移要先兼容旧代码。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：发布后回滚不了。检查：迁移是否不可逆；镜像是否固定 digest；回滚步骤是否演练。\n\n• 症状：滚动发布时新旧版本冲突。检查：API/数据库是否向前兼容；先兼容再删旧。\n\n• 症状：大促发布导致故障。检查：是否没有冻结窗口；加发布日历。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在把课程社区从本地进程部署成可回滚、可监控的在线服务里，本章的场景是：发布要有版本号和回滚路径。蓝绿、滚动或单机切换各有代价，关键是小步、可观测、能退回。\n\n本章要交付的是：设计一次发布和回滚演练：保留上一版、执行迁移、健康检查失败后 5 分钟内退回。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：蓝绿需要双倍资源；滚动依赖编排器；数据库迁移回滚可能丢数据，必须备份。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：给一次发布写版本号、镜像 digest、迁移脚本和回滚命令。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "版本用语义化版本 + git sha；镜像/制品不可变，部署引用 digest。",
            "能独立解释「语义化版本与 git sha」的输入、输出和失败条件。",
            "失败时先检查：症状：发布后回滚不了。",
            "交付证据：给一次发布写版本号、镜像 digest、迁移脚本和回滚命令。"
          ],
          "practice": "完成本课验证：给一次发布写版本号、镜像 digest、迁移脚本和回滚命令。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "devops-7-2",
          "title": "7.2 蓝绿 / 滚动发布",
          "minutes": 45,
          "lead": "蓝绿用两套环境切流量，回滚快但成本高；滚动逐步替换，回滚需要版本兼容。",
          "source": "Linux、Docker、Nginx、GitHub Actions 与云平台部署实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "蓝绿用两套环境切流量，回滚快但成本高；滚动逐步替换，回滚需要版本兼容。\n\n本课位于本章第 2/5 个口径：上一课是「语义化版本与 git sha」，下一课是「数据库迁移兼容」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "发布策略的核心是“可回滚”。版本、迁移兼容、蓝绿/滚动、回滚步骤和冻结窗口要一起设计；不能回滚的发布只是赌博。\n\n这一层的典型代价是：数据库迁移不可逆，代码回滚了数据却回不去；迁移要先兼容旧代码。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "设计一个“加列→双写→切读→删旧列”的迁移序列，标出每步可回滚点。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "# 发布前记录当前版本\nkubectl rollout status deploy/course-api\n# 回滚到上一个 revision\nkubectl rollout undo deploy/course-api\n\n# 单机 Docker：保留上一个镜像标签\ndocker tag course-api:20261126 course-api:previous",
              "output": "当前 20261126 → 健康检查失败 → 回滚 20261125\n回滚后 /api/health 200，错误率下降",
              "tip": "数据库迁移不可逆，代码回滚了数据却回不去；迁移要先兼容旧代码。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：发布后回滚不了。检查：迁移是否不可逆；镜像是否固定 digest；回滚步骤是否演练。\n\n• 症状：滚动发布时新旧版本冲突。检查：API/数据库是否向前兼容；先兼容再删旧。\n\n• 症状：大促发布导致故障。检查：是否没有冻结窗口；加发布日历。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在把课程社区从本地进程部署成可回滚、可监控的在线服务里，本章的场景是：发布要有版本号和回滚路径。蓝绿、滚动或单机切换各有代价，关键是小步、可观测、能退回。\n\n本章要交付的是：设计一次发布和回滚演练：保留上一版、执行迁移、健康检查失败后 5 分钟内退回。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：蓝绿需要双倍资源；滚动依赖编排器；数据库迁移回滚可能丢数据，必须备份。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：设计一个“加列→双写→切读→删旧列”的迁移序列，标出每步可回滚点。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "蓝绿用两套环境切流量，回滚快但成本高；滚动逐步替换，回滚需要版本兼容。",
            "能独立解释「蓝绿 / 滚动发布」的输入、输出和失败条件。",
            "失败时先检查：症状：发布后回滚不了。",
            "交付证据：设计一个“加列→双写→切读→删旧列”的迁移序列，标出每步可回滚点。"
          ],
          "practice": "完成本课验证：设计一个“加列→双写→切读→删旧列”的迁移序列，标出每步可回滚点。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "devops-7-3",
          "title": "7.3 数据库迁移兼容",
          "minutes": 50,
          "lead": "数据库迁移要向前兼容：先加列/双写，再切读，最后删旧列；不要在发布中做不可逆删除。",
          "source": "Linux、Docker、Nginx、GitHub Actions 与云平台部署实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "数据库迁移要向前兼容：先加列/双写，再切读，最后删旧列；不要在发布中做不可逆删除。\n\n本课位于本章第 3/5 个口径：上一课是「蓝绿 / 滚动发布」，下一课是「回滚步骤」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "发布策略的核心是“可回滚”。版本、迁移兼容、蓝绿/滚动、回滚步骤和冻结窗口要一起设计；不能回滚的发布只是赌博。\n\n这一层的典型代价是：数据库迁移不可逆，代码回滚了数据却回不去；迁移要先兼容旧代码。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "模拟蓝绿切换：把流量切到绿环境，再切回蓝，记录耗时。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "# 发布前记录当前版本\nkubectl rollout status deploy/course-api\n# 回滚到上一个 revision\nkubectl rollout undo deploy/course-api\n\n# 单机 Docker：保留上一个镜像标签\ndocker tag course-api:20261126 course-api:previous",
              "output": "当前 20261126 → 健康检查失败 → 回滚 20261125\n回滚后 /api/health 200，错误率下降",
              "tip": "数据库迁移不可逆，代码回滚了数据却回不去；迁移要先兼容旧代码。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：发布后回滚不了。检查：迁移是否不可逆；镜像是否固定 digest；回滚步骤是否演练。\n\n• 症状：滚动发布时新旧版本冲突。检查：API/数据库是否向前兼容；先兼容再删旧。\n\n• 症状：大促发布导致故障。检查：是否没有冻结窗口；加发布日历。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在把课程社区从本地进程部署成可回滚、可监控的在线服务里，本章的场景是：发布要有版本号和回滚路径。蓝绿、滚动或单机切换各有代价，关键是小步、可观测、能退回。\n\n本章要交付的是：设计一次发布和回滚演练：保留上一版、执行迁移、健康检查失败后 5 分钟内退回。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：蓝绿需要双倍资源；滚动依赖编排器；数据库迁移回滚可能丢数据，必须备份。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：模拟蓝绿切换：把流量切到绿环境，再切回蓝，记录耗时。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "数据库迁移要向前兼容：先加列/双写，再切读，最后删旧列；不要在发布中做不可逆删除。",
            "能独立解释「数据库迁移兼容」的输入、输出和失败条件。",
            "失败时先检查：症状：发布后回滚不了。",
            "交付证据：模拟蓝绿切换：把流量切到绿环境，再切回蓝，记录耗时。"
          ],
          "practice": "完成本课验证：模拟蓝绿切换：把流量切到绿环境，再切回蓝，记录耗时。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "devops-7-4",
          "title": "7.4 回滚步骤",
          "minutes": 40,
          "lead": "回滚步骤要写清：切流量、回旧镜像、回滚迁移、清缓存、验证；每步有时限。",
          "source": "Linux、Docker、Nginx、GitHub Actions 与云平台部署实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "回滚步骤要写清：切流量、回旧镜像、回滚迁移、清缓存、验证；每步有时限。\n\n本课位于本章第 4/5 个口径：上一课是「数据库迁移兼容」，下一课是「发布窗口与冻结」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "发布策略的核心是“可回滚”。版本、迁移兼容、蓝绿/滚动、回滚步骤和冻结窗口要一起设计；不能回滚的发布只是赌博。\n\n这一层的典型代价是：数据库迁移不可逆，代码回滚了数据却回不去；迁移要先兼容旧代码。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "模拟滚动发布中旧新版本并存，确认 API 兼容。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "# 发布前记录当前版本\nkubectl rollout status deploy/course-api\n# 回滚到上一个 revision\nkubectl rollout undo deploy/course-api\n\n# 单机 Docker：保留上一个镜像标签\ndocker tag course-api:20261126 course-api:previous",
              "output": "当前 20261126 → 健康检查失败 → 回滚 20261125\n回滚后 /api/health 200，错误率下降",
              "tip": "数据库迁移不可逆，代码回滚了数据却回不去；迁移要先兼容旧代码。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：发布后回滚不了。检查：迁移是否不可逆；镜像是否固定 digest；回滚步骤是否演练。\n\n• 症状：滚动发布时新旧版本冲突。检查：API/数据库是否向前兼容；先兼容再删旧。\n\n• 症状：大促发布导致故障。检查：是否没有冻结窗口；加发布日历。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在把课程社区从本地进程部署成可回滚、可监控的在线服务里，本章的场景是：发布要有版本号和回滚路径。蓝绿、滚动或单机切换各有代价，关键是小步、可观测、能退回。\n\n本章要交付的是：设计一次发布和回滚演练：保留上一版、执行迁移、健康检查失败后 5 分钟内退回。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：蓝绿需要双倍资源；滚动依赖编排器；数据库迁移回滚可能丢数据，必须备份。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：模拟滚动发布中旧新版本并存，确认 API 兼容。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "回滚步骤要写清：切流量、回旧镜像、回滚迁移、清缓存、验证；每步有时限。",
            "能独立解释「回滚步骤」的输入、输出和失败条件。",
            "失败时先检查：症状：发布后回滚不了。",
            "交付证据：模拟滚动发布中旧新版本并存，确认 API 兼容。"
          ],
          "practice": "完成本课验证：模拟滚动发布中旧新版本并存，确认 API 兼容。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "devops-7-5",
          "title": "7.5 发布窗口与冻结",
          "minutes": 45,
          "lead": "发布窗口与冻结：高峰期/大促不发布；紧急修复走热修流程并补复盘。",
          "source": "Linux、Docker、Nginx、GitHub Actions 与云平台部署实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "发布窗口与冻结：高峰期/大促不发布；紧急修复走热修流程并补复盘。\n\n本课位于本章第 5/5 个口径：上一课是「回滚步骤」，下一课是「下一章的综合任务」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "发布策略的核心是“可回滚”。版本、迁移兼容、蓝绿/滚动、回滚步骤和冻结窗口要一起设计；不能回滚的发布只是赌博。\n\n这一层的典型代价是：数据库迁移不可逆，代码回滚了数据却回不去；迁移要先兼容旧代码。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "写一个发布冻结窗口与紧急热修审批流程。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "# 发布前记录当前版本\nkubectl rollout status deploy/course-api\n# 回滚到上一个 revision\nkubectl rollout undo deploy/course-api\n\n# 单机 Docker：保留上一个镜像标签\ndocker tag course-api:20261126 course-api:previous",
              "output": "当前 20261126 → 健康检查失败 → 回滚 20261125\n回滚后 /api/health 200，错误率下降",
              "tip": "数据库迁移不可逆，代码回滚了数据却回不去；迁移要先兼容旧代码。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：发布后回滚不了。检查：迁移是否不可逆；镜像是否固定 digest；回滚步骤是否演练。\n\n• 症状：滚动发布时新旧版本冲突。检查：API/数据库是否向前兼容；先兼容再删旧。\n\n• 症状：大促发布导致故障。检查：是否没有冻结窗口；加发布日历。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在把课程社区从本地进程部署成可回滚、可监控的在线服务里，本章的场景是：发布要有版本号和回滚路径。蓝绿、滚动或单机切换各有代价，关键是小步、可观测、能退回。\n\n本章要交付的是：设计一次发布和回滚演练：保留上一版、执行迁移、健康检查失败后 5 分钟内退回。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：蓝绿需要双倍资源；滚动依赖编排器；数据库迁移回滚可能丢数据，必须备份。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：写一个发布冻结窗口与紧急热修审批流程。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "发布窗口与冻结：高峰期/大促不发布；紧急修复走热修流程并补复盘。",
            "能独立解释「发布窗口与冻结」的输入、输出和失败条件。",
            "失败时先检查：症状：发布后回滚不了。",
            "交付证据：写一个发布冻结窗口与紧急热修审批流程。"
          ],
          "practice": "完成本课验证：写一个发布冻结窗口与紧急热修审批流程。 把命令、输出和失败提示写进 README 或测试。"
        }
      ],
      "precision": {
        "thesis": "发布策略的核心是“可回滚”。版本、迁移兼容、蓝绿/滚动、回滚步骤和冻结窗口要一起设计；不能回滚的发布只是赌博。",
        "goals": [
          "能解释本章核心：发布策略的核心是“可回滚”。",
          "能跑通最小验证：给一次发布写版本号、镜像 digest、迁移脚本和回滚命令。",
          "能定位一类失败：迁移是否不可逆；镜像是否固定 digest；回滚步骤是否演练。",
          "能交付章节产物：设计一次发布和回滚演练：保留上一版、执行迁移、健康检查失败后 5 分钟内退回。"
        ],
        "rules": [
          "版本用语义化版本 + git sha；镜像/制品不可变，部署引用 digest。",
          "蓝绿用两套环境切流量，回滚快但成本高；滚动逐步替换，回滚需要版本兼容。",
          "数据库迁移要向前兼容：先加列/双写，再切读，最后删旧列；不要在发布中做不可逆删除。",
          "回滚步骤要写清：切流量、回旧镜像、回滚迁移、清缓存、验证；每步有时限。"
        ],
        "errors": [
          "症状：发布后回滚不了。检查：迁移是否不可逆；镜像是否固定 digest；回滚步骤是否演练。",
          "症状：滚动发布时新旧版本冲突。检查：API/数据库是否向前兼容；先兼容再删旧。",
          "症状：大促发布导致故障。检查：是否没有冻结窗口；加发布日历。"
        ],
        "boundary": "蓝绿需要双倍资源；滚动依赖编排器；数据库迁移回滚可能丢数据，必须备份。",
        "code": "",
        "output": "",
        "lang": ""
      }
    },
    {
      "id": "devops-ch08",
      "part": 4,
      "number": 8,
      "title": "日志、指标与告警",
      "summary": "线上问题不能靠用户反馈。结构化日志、关键指标和告警阈值，让你在用户之前发现异常。",
      "goals": [
        "能解释本章核心：可观测性三件套：日志回答“发生了什么”，指标回答“趋势如何”，追踪回答“慢在哪”。",
        "能跑通最小验证：给一个请求加 request_id，串起 gateway/service/db 三条日志。",
        "能定位一类失败：是否没有 request_id 或中间件未透传。",
        "能交付章节产物：为课程 API 定义 3 个黄金指标和告警阈值，并让每条错误日志带 requestId。"
      ],
      "source": "Linux、Docker、Nginx、GitHub Actions 与云平台部署实践",
      "lessons": [
        {
          "id": "devops-8-1",
          "title": "8.1 结构化日志与请求 ID",
          "minutes": 40,
          "lead": "结构化日志带 timestamp、level、service、request_id、trace_id；自由文本只用于人类补充。",
          "source": "Linux、Docker、Nginx、GitHub Actions 与云平台部署实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "结构化日志带 timestamp、level、service、request_id、trace_id；自由文本只用于人类补充。\n\n本课位于本章第 1/5 个口径：上一课是「上一章的验收」，下一课是「指标：延迟 / 错误率 / 饱和度」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "可观测性三件套：日志回答“发生了什么”，指标回答“趋势如何”，追踪回答“慢在哪”。告警要基于症状与 SLO，而不是每个错误都响。\n\n这一层的典型代价是：只告警 CPU，不告警错误率和延迟，用户已经在报错你才知道；从用户体验指标出发。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "给一个请求加 request_id，串起 gateway/service/db 三条日志。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "{\"level\":\"error\",\"requestId\":\"req-7f2\",\"route\":\"/api/courses\",\"status\":500,\"latencyMs\":1200}\n\n# 关键指标\nhttp_requests_total{status=\"500\"}\nhttp_request_duration_seconds{route=\"/api/courses\"}",
              "output": "错误率 > 1% 持续 5 分钟 → 告警\nP95 延迟 > 800ms → 告警\n每条错误日志带 requestId，可关联一次请求",
              "tip": "只告警 CPU，不告警错误率和延迟，用户已经在报错你才知道；从用户体验指标出发。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：日志找不到请求。检查：是否没有 request_id 或中间件未透传。\n\n• 症状：平均延迟正常但用户慢。检查：是否只看平均；补 P95/P99。\n\n• 症状：告警太多被忽略。检查：是否每个错误都告警；按 SLO 分组抑制。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在把课程社区从本地进程部署成可回滚、可监控的在线服务里，本章的场景是：线上问题不能靠用户反馈。结构化日志、关键指标和告警阈值，让你在用户之前发现异常。\n\n本章要交付的是：为课程 API 定义 3 个黄金指标和告警阈值，并让每条错误日志带 requestId。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：日志/指标/追踪有采样与成本；P99 需要足够样本；告警阈值要随流量变化调整。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：给一个请求加 request_id，串起 gateway/service/db 三条日志。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "结构化日志带 timestamp、level、service、request_id、trace_id；自由文本只用于人类补充。",
            "能独立解释「结构化日志与请求 ID」的输入、输出和失败条件。",
            "失败时先检查：症状：日志找不到请求。",
            "交付证据：给一个请求加 request_id，串起 gateway/service/db 三条日志。"
          ],
          "practice": "完成本课验证：给一个请求加 request_id，串起 gateway/service/db 三条日志。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "devops-8-2",
          "title": "8.2 指标：延迟 / 错误率 / 饱和度",
          "minutes": 45,
          "lead": "指标看延迟（P50/P95/P99）、错误率、饱和度、队列深度；平均值会掩盖长尾。",
          "source": "Linux、Docker、Nginx、GitHub Actions 与云平台部署实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "指标看延迟（P50/P95/P99）、错误率、饱和度、队列深度；平均值会掩盖长尾。\n\n本课位于本章第 2/5 个口径：上一课是「结构化日志与请求 ID」，下一课是「日志聚合」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "可观测性三件套：日志回答“发生了什么”，指标回答“趋势如何”，追踪回答“慢在哪”。告警要基于症状与 SLO，而不是每个错误都响。\n\n这一层的典型代价是：只告警 CPU，不告警错误率和延迟，用户已经在报错你才知道；从用户体验指标出发。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "统计一个接口的 P50/P95/P99 与错误率，画出最近 1 小时趋势。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "{\"level\":\"error\",\"requestId\":\"req-7f2\",\"route\":\"/api/courses\",\"status\":500,\"latencyMs\":1200}\n\n# 关键指标\nhttp_requests_total{status=\"500\"}\nhttp_request_duration_seconds{route=\"/api/courses\"}",
              "output": "错误率 > 1% 持续 5 分钟 → 告警\nP95 延迟 > 800ms → 告警\n每条错误日志带 requestId，可关联一次请求",
              "tip": "只告警 CPU，不告警错误率和延迟，用户已经在报错你才知道；从用户体验指标出发。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：日志找不到请求。检查：是否没有 request_id 或中间件未透传。\n\n• 症状：平均延迟正常但用户慢。检查：是否只看平均；补 P95/P99。\n\n• 症状：告警太多被忽略。检查：是否每个错误都告警；按 SLO 分组抑制。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在把课程社区从本地进程部署成可回滚、可监控的在线服务里，本章的场景是：线上问题不能靠用户反馈。结构化日志、关键指标和告警阈值，让你在用户之前发现异常。\n\n本章要交付的是：为课程 API 定义 3 个黄金指标和告警阈值，并让每条错误日志带 requestId。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：日志/指标/追踪有采样与成本；P99 需要足够样本；告警阈值要随流量变化调整。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：统计一个接口的 P50/P95/P99 与错误率，画出最近 1 小时趋势。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "指标看延迟（P50/P95/P99）、错误率、饱和度、队列深度；平均值会掩盖长尾。",
            "能独立解释「指标：延迟 / 错误率 / 饱和度」的输入、输出和失败条件。",
            "失败时先检查：症状：日志找不到请求。",
            "交付证据：统计一个接口的 P50/P95/P99 与错误率，画出最近 1 小时趋势。"
          ],
          "practice": "完成本课验证：统计一个接口的 P50/P95/P99 与错误率，画出最近 1 小时趋势。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "devops-8-3",
          "title": "8.3 日志聚合",
          "minutes": 50,
          "lead": "日志聚合按服务/请求 ID 检索；保留期与采样要平衡成本与排障。",
          "source": "Linux、Docker、Nginx、GitHub Actions 与云平台部署实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "日志聚合按服务/请求 ID 检索；保留期与采样要平衡成本与排障。\n\n本课位于本章第 3/5 个口径：上一课是「指标：延迟 / 错误率 / 饱和度」，下一课是「告警阈值与降噪」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "可观测性三件套：日志回答“发生了什么”，指标回答“趋势如何”，追踪回答“慢在哪”。告警要基于症状与 SLO，而不是每个错误都响。\n\n这一层的典型代价是：只告警 CPU，不告警错误率和延迟，用户已经在报错你才知道；从用户体验指标出发。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "配置一条“P95 > 500ms 持续 5 分钟”的告警，确认能触发并带 runbook。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "{\"level\":\"error\",\"requestId\":\"req-7f2\",\"route\":\"/api/courses\",\"status\":500,\"latencyMs\":1200}\n\n# 关键指标\nhttp_requests_total{status=\"500\"}\nhttp_request_duration_seconds{route=\"/api/courses\"}",
              "output": "错误率 > 1% 持续 5 分钟 → 告警\nP95 延迟 > 800ms → 告警\n每条错误日志带 requestId，可关联一次请求",
              "tip": "只告警 CPU，不告警错误率和延迟，用户已经在报错你才知道；从用户体验指标出发。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：日志找不到请求。检查：是否没有 request_id 或中间件未透传。\n\n• 症状：平均延迟正常但用户慢。检查：是否只看平均；补 P95/P99。\n\n• 症状：告警太多被忽略。检查：是否每个错误都告警；按 SLO 分组抑制。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在把课程社区从本地进程部署成可回滚、可监控的在线服务里，本章的场景是：线上问题不能靠用户反馈。结构化日志、关键指标和告警阈值，让你在用户之前发现异常。\n\n本章要交付的是：为课程 API 定义 3 个黄金指标和告警阈值，并让每条错误日志带 requestId。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：日志/指标/追踪有采样与成本；P99 需要足够样本；告警阈值要随流量变化调整。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：配置一条“P95 > 500ms 持续 5 分钟”的告警，确认能触发并带 runbook。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "日志聚合按服务/请求 ID 检索；保留期与采样要平衡成本与排障。",
            "能独立解释「日志聚合」的输入、输出和失败条件。",
            "失败时先检查：症状：日志找不到请求。",
            "交付证据：配置一条“P95 > 500ms 持续 5 分钟”的告警，确认能触发并带 runbook。"
          ],
          "practice": "完成本课验证：配置一条“P95 > 500ms 持续 5 分钟”的告警，确认能触发并带 runbook。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "devops-8-4",
          "title": "8.4 告警阈值与降噪",
          "minutes": 40,
          "lead": "告警阈值基于 SLO 与历史基线，配抑制/分组/静默；告警风暴会让人忽略真正问题。",
          "source": "Linux、Docker、Nginx、GitHub Actions 与云平台部署实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "告警阈值基于 SLO 与历史基线，配抑制/分组/静默；告警风暴会让人忽略真正问题。\n\n本课位于本章第 4/5 个口径：上一课是「日志聚合」，下一课是「仪表盘与排障路径」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "可观测性三件套：日志回答“发生了什么”，指标回答“趋势如何”，追踪回答“慢在哪”。告警要基于症状与 SLO，而不是每个错误都响。\n\n这一层的典型代价是：只告警 CPU，不告警错误率和延迟，用户已经在报错你才知道；从用户体验指标出发。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "制造 100 条重复错误，确认告警分组/抑制生效。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "{\"level\":\"error\",\"requestId\":\"req-7f2\",\"route\":\"/api/courses\",\"status\":500,\"latencyMs\":1200}\n\n# 关键指标\nhttp_requests_total{status=\"500\"}\nhttp_request_duration_seconds{route=\"/api/courses\"}",
              "output": "错误率 > 1% 持续 5 分钟 → 告警\nP95 延迟 > 800ms → 告警\n每条错误日志带 requestId，可关联一次请求",
              "tip": "只告警 CPU，不告警错误率和延迟，用户已经在报错你才知道；从用户体验指标出发。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：日志找不到请求。检查：是否没有 request_id 或中间件未透传。\n\n• 症状：平均延迟正常但用户慢。检查：是否只看平均；补 P95/P99。\n\n• 症状：告警太多被忽略。检查：是否每个错误都告警；按 SLO 分组抑制。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在把课程社区从本地进程部署成可回滚、可监控的在线服务里，本章的场景是：线上问题不能靠用户反馈。结构化日志、关键指标和告警阈值，让你在用户之前发现异常。\n\n本章要交付的是：为课程 API 定义 3 个黄金指标和告警阈值，并让每条错误日志带 requestId。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：日志/指标/追踪有采样与成本；P99 需要足够样本；告警阈值要随流量变化调整。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：制造 100 条重复错误，确认告警分组/抑制生效。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "告警阈值基于 SLO 与历史基线，配抑制/分组/静默；告警风暴会让人忽略真正问题。",
            "能独立解释「告警阈值与降噪」的输入、输出和失败条件。",
            "失败时先检查：症状：日志找不到请求。",
            "交付证据：制造 100 条重复错误，确认告警分组/抑制生效。"
          ],
          "practice": "完成本课验证：制造 100 条重复错误，确认告警分组/抑制生效。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "devops-8-5",
          "title": "8.5 仪表盘与排障路径",
          "minutes": 45,
          "lead": "仪表盘按“入口→依赖→数据库”分层，排障时从症状面板往下钻。",
          "source": "Linux、Docker、Nginx、GitHub Actions 与云平台部署实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "仪表盘按“入口→依赖→数据库”分层，排障时从症状面板往下钻。\n\n本课位于本章第 5/5 个口径：上一课是「告警阈值与降噪」，下一课是「下一章的综合任务」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "可观测性三件套：日志回答“发生了什么”，指标回答“趋势如何”，追踪回答“慢在哪”。告警要基于症状与 SLO，而不是每个错误都响。\n\n这一层的典型代价是：只告警 CPU，不告警错误率和延迟，用户已经在报错你才知道；从用户体验指标出发。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "从入口仪表盘下钻到慢 SQL 面板，记录一条排障路径。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "{\"level\":\"error\",\"requestId\":\"req-7f2\",\"route\":\"/api/courses\",\"status\":500,\"latencyMs\":1200}\n\n# 关键指标\nhttp_requests_total{status=\"500\"}\nhttp_request_duration_seconds{route=\"/api/courses\"}",
              "output": "错误率 > 1% 持续 5 分钟 → 告警\nP95 延迟 > 800ms → 告警\n每条错误日志带 requestId，可关联一次请求",
              "tip": "只告警 CPU，不告警错误率和延迟，用户已经在报错你才知道；从用户体验指标出发。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：日志找不到请求。检查：是否没有 request_id 或中间件未透传。\n\n• 症状：平均延迟正常但用户慢。检查：是否只看平均；补 P95/P99。\n\n• 症状：告警太多被忽略。检查：是否每个错误都告警；按 SLO 分组抑制。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在把课程社区从本地进程部署成可回滚、可监控的在线服务里，本章的场景是：线上问题不能靠用户反馈。结构化日志、关键指标和告警阈值，让你在用户之前发现异常。\n\n本章要交付的是：为课程 API 定义 3 个黄金指标和告警阈值，并让每条错误日志带 requestId。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：日志/指标/追踪有采样与成本；P99 需要足够样本；告警阈值要随流量变化调整。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：从入口仪表盘下钻到慢 SQL 面板，记录一条排障路径。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "仪表盘按“入口→依赖→数据库”分层，排障时从症状面板往下钻。",
            "能独立解释「仪表盘与排障路径」的输入、输出和失败条件。",
            "失败时先检查：症状：日志找不到请求。",
            "交付证据：从入口仪表盘下钻到慢 SQL 面板，记录一条排障路径。"
          ],
          "practice": "完成本课验证：从入口仪表盘下钻到慢 SQL 面板，记录一条排障路径。 把命令、输出和失败提示写进 README 或测试。"
        }
      ],
      "precision": {
        "thesis": "可观测性三件套：日志回答“发生了什么”，指标回答“趋势如何”，追踪回答“慢在哪”。告警要基于症状与 SLO，而不是每个错误都响。",
        "goals": [
          "能解释本章核心：可观测性三件套：日志回答“发生了什么”，指标回答“趋势如何”，追踪回答“慢在哪”。",
          "能跑通最小验证：给一个请求加 request_id，串起 gateway/service/db 三条日志。",
          "能定位一类失败：是否没有 request_id 或中间件未透传。",
          "能交付章节产物：为课程 API 定义 3 个黄金指标和告警阈值，并让每条错误日志带 requestId。"
        ],
        "rules": [
          "结构化日志带 timestamp、level、service、request_id、trace_id；自由文本只用于人类补充。",
          "指标看延迟（P50/P95/P99）、错误率、饱和度、队列深度；平均值会掩盖长尾。",
          "日志聚合按服务/请求 ID 检索；保留期与采样要平衡成本与排障。",
          "告警阈值基于 SLO 与历史基线，配抑制/分组/静默；告警风暴会让人忽略真正问题。"
        ],
        "errors": [
          "症状：日志找不到请求。检查：是否没有 request_id 或中间件未透传。",
          "症状：平均延迟正常但用户慢。检查：是否只看平均；补 P95/P99。",
          "症状：告警太多被忽略。检查：是否每个错误都告警；按 SLO 分组抑制。"
        ],
        "boundary": "日志/指标/追踪有采样与成本；P99 需要足够样本；告警阈值要随流量变化调整。",
        "code": "",
        "output": "",
        "lang": ""
      }
    },
    {
      "id": "devops-ch09",
      "part": 5,
      "number": 9,
      "title": "备份、灾备与恢复演练",
      "summary": "备份只有能恢复才算数。备份频率、保留期、异地存储和恢复时间目标，要一起写进方案。",
      "goals": [
        "能解释本章核心：备份不是“有文件”，而是“能恢复”。",
        "能跑通最小验证：给课程社区定 RPO=15 分钟、RTO=1 小时，设计备份频率与恢复步骤。",
        "能定位一类失败：是否演练过；备份是否包含 schema/权限/密钥。",
        "能交付章节产物：为课程社区写备份与恢复方案，包含 RPO/RTO、保留期、异地存储和一次恢复演练记录。"
      ],
      "source": "Linux、Docker、Nginx、GitHub Actions 与云平台部署实践",
      "lessons": [
        {
          "id": "devops-9-1",
          "title": "9.1 数据库备份策略",
          "minutes": 40,
          "lead": "RPO 是可接受的数据丢失时间，RTO 是可接受的恢复时间；备份频率按 RPO 定。",
          "source": "Linux、Docker、Nginx、GitHub Actions 与云平台部署实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "RPO 是可接受的数据丢失时间，RTO 是可接受的恢复时间；备份频率按 RPO 定。\n\n本课位于本章第 1/5 个口径：上一课是「上一章的验收」，下一课是「对象存储与静态资源」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "备份不是“有文件”，而是“能恢复”。RPO/RTO 决定备份频率与恢复方式；恢复演练必须定期做，否则备份只是心理安慰。\n\n这一层的典型代价是：备份文件和数据库在同一块盘，磁盘坏了备份一起没；至少一份异地或对象存储。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "给课程社区定 RPO=15 分钟、RTO=1 小时，设计备份频率与恢复步骤。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "pg_dump -Fc course > /backup/course-$(date +%F).dump\naws s3 cp /backup/course-2026-11-26.dump s3://course-backups/\n\n# 每季度演练：在隔离环境恢复并校验行数\npg_restore -d course_restore /backup/course-2026-11-26.dump",
              "output": "每日 02:00 全量备份，保留 30 天\nRPO ≤ 24h，RTO ≤ 2h\n季度恢复演练成功，课程行数一致",
              "tip": "备份文件和数据库在同一块盘，磁盘坏了备份一起没；至少一份异地或对象存储。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：备份文件在但恢复失败。检查：是否演练过；备份是否包含 schema/权限/密钥。\n\n• 症状：数据库和备份一起丢。检查：是否同账号/同区域；异地异账号。\n\n• 症状：恢复后旧密钥泄露。检查：是否轮换；备份加密与访问审计。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在把课程社区从本地进程部署成可回滚、可监控的在线服务里，本章的场景是：备份只有能恢复才算数。备份频率、保留期、异地存储和恢复时间目标，要一起写进方案。\n\n本章要交付的是：为课程社区写备份与恢复方案，包含 RPO/RTO、保留期、异地存储和一次恢复演练记录。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：RPO/RTO 是业务决策；备份有成本；恢复演练会占资源，需计划窗口。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：给课程社区定 RPO=15 分钟、RTO=1 小时，设计备份频率与恢复步骤。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "RPO 是可接受的数据丢失时间，RTO 是可接受的恢复时间；备份频率按 RPO 定。",
            "能独立解释「数据库备份策略」的输入、输出和失败条件。",
            "失败时先检查：症状：备份文件在但恢复失败。",
            "交付证据：给课程社区定 RPO=15 分钟、RTO=1 小时，设计备份频率与恢复步骤。"
          ],
          "practice": "完成本课验证：给课程社区定 RPO=15 分钟、RTO=1 小时，设计备份频率与恢复步骤。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "devops-9-2",
          "title": "9.2 对象存储与静态资源",
          "minutes": 45,
          "lead": "数据库备份分全量/增量/日志备份；备份要异地/异账号，防止一起丢。",
          "source": "Linux、Docker、Nginx、GitHub Actions 与云平台部署实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "数据库备份分全量/增量/日志备份；备份要异地/异账号，防止一起丢。\n\n本课位于本章第 2/5 个口径：上一课是「数据库备份策略」，下一课是「恢复点 / 恢复时间目标」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "备份不是“有文件”，而是“能恢复”。RPO/RTO 决定备份频率与恢复方式；恢复演练必须定期做，否则备份只是心理安慰。\n\n这一层的典型代价是：备份文件和数据库在同一块盘，磁盘坏了备份一起没；至少一份异地或对象存储。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "做一次数据库全量备份 + 恢复到临时库，校验行数与关键表。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "pg_dump -Fc course > /backup/course-$(date +%F).dump\naws s3 cp /backup/course-2026-11-26.dump s3://course-backups/\n\n# 每季度演练：在隔离环境恢复并校验行数\npg_restore -d course_restore /backup/course-2026-11-26.dump",
              "output": "每日 02:00 全量备份，保留 30 天\nRPO ≤ 24h，RTO ≤ 2h\n季度恢复演练成功，课程行数一致",
              "tip": "备份文件和数据库在同一块盘，磁盘坏了备份一起没；至少一份异地或对象存储。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：备份文件在但恢复失败。检查：是否演练过；备份是否包含 schema/权限/密钥。\n\n• 症状：数据库和备份一起丢。检查：是否同账号/同区域；异地异账号。\n\n• 症状：恢复后旧密钥泄露。检查：是否轮换；备份加密与访问审计。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在把课程社区从本地进程部署成可回滚、可监控的在线服务里，本章的场景是：备份只有能恢复才算数。备份频率、保留期、异地存储和恢复时间目标，要一起写进方案。\n\n本章要交付的是：为课程社区写备份与恢复方案，包含 RPO/RTO、保留期、异地存储和一次恢复演练记录。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：RPO/RTO 是业务决策；备份有成本；恢复演练会占资源，需计划窗口。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：做一次数据库全量备份 + 恢复到临时库，校验行数与关键表。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "数据库备份分全量/增量/日志备份；备份要异地/异账号，防止一起丢。",
            "能独立解释「对象存储与静态资源」的输入、输出和失败条件。",
            "失败时先检查：症状：备份文件在但恢复失败。",
            "交付证据：做一次数据库全量备份 + 恢复到临时库，校验行数与关键表。"
          ],
          "practice": "完成本课验证：做一次数据库全量备份 + 恢复到临时库，校验行数与关键表。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "devops-9-3",
          "title": "9.3 恢复点 / 恢复时间目标",
          "minutes": 50,
          "lead": "对象存储/静态资源也要备份或开启版本控制；只备份数据库会丢用户上传。",
          "source": "Linux、Docker、Nginx、GitHub Actions 与云平台部署实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "对象存储/静态资源也要备份或开启版本控制；只备份数据库会丢用户上传。\n\n本课位于本章第 3/5 个口径：上一课是「对象存储与静态资源」，下一课是「恢复演练」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "备份不是“有文件”，而是“能恢复”。RPO/RTO 决定备份频率与恢复方式；恢复演练必须定期做，否则备份只是心理安慰。\n\n这一层的典型代价是：备份文件和数据库在同一块盘，磁盘坏了备份一起没；至少一份异地或对象存储。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "删除一个测试对象文件，从对象存储版本恢复，确认可访问。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "pg_dump -Fc course > /backup/course-$(date +%F).dump\naws s3 cp /backup/course-2026-11-26.dump s3://course-backups/\n\n# 每季度演练：在隔离环境恢复并校验行数\npg_restore -d course_restore /backup/course-2026-11-26.dump",
              "output": "每日 02:00 全量备份，保留 30 天\nRPO ≤ 24h，RTO ≤ 2h\n季度恢复演练成功，课程行数一致",
              "tip": "备份文件和数据库在同一块盘，磁盘坏了备份一起没；至少一份异地或对象存储。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：备份文件在但恢复失败。检查：是否演练过；备份是否包含 schema/权限/密钥。\n\n• 症状：数据库和备份一起丢。检查：是否同账号/同区域；异地异账号。\n\n• 症状：恢复后旧密钥泄露。检查：是否轮换；备份加密与访问审计。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在把课程社区从本地进程部署成可回滚、可监控的在线服务里，本章的场景是：备份只有能恢复才算数。备份频率、保留期、异地存储和恢复时间目标，要一起写进方案。\n\n本章要交付的是：为课程社区写备份与恢复方案，包含 RPO/RTO、保留期、异地存储和一次恢复演练记录。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：RPO/RTO 是业务决策；备份有成本；恢复演练会占资源，需计划窗口。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：删除一个测试对象文件，从对象存储版本恢复，确认可访问。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "对象存储/静态资源也要备份或开启版本控制；只备份数据库会丢用户上传。",
            "能独立解释「恢复点 / 恢复时间目标」的输入、输出和失败条件。",
            "失败时先检查：症状：备份文件在但恢复失败。",
            "交付证据：删除一个测试对象文件，从对象存储版本恢复，确认可访问。"
          ],
          "practice": "完成本课验证：删除一个测试对象文件，从对象存储版本恢复，确认可访问。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "devops-9-4",
          "title": "9.4 恢复演练",
          "minutes": 40,
          "lead": "恢复演练从空环境开始，按 runbook 恢复并验证数据/权限/证书。",
          "source": "Linux、Docker、Nginx、GitHub Actions 与云平台部署实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "恢复演练从空环境开始，按 runbook 恢复并验证数据/权限/证书。\n\n本课位于本章第 4/5 个口径：上一课是「恢复点 / 恢复时间目标」，下一课是「密钥与配置备份」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "备份不是“有文件”，而是“能恢复”。RPO/RTO 决定备份频率与恢复方式；恢复演练必须定期做，否则备份只是心理安慰。\n\n这一层的典型代价是：备份文件和数据库在同一块盘，磁盘坏了备份一起没；至少一份异地或对象存储。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "从空环境按 runbook 恢复服务，记录实际 RTO。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "pg_dump -Fc course > /backup/course-$(date +%F).dump\naws s3 cp /backup/course-2026-11-26.dump s3://course-backups/\n\n# 每季度演练：在隔离环境恢复并校验行数\npg_restore -d course_restore /backup/course-2026-11-26.dump",
              "output": "每日 02:00 全量备份，保留 30 天\nRPO ≤ 24h，RTO ≤ 2h\n季度恢复演练成功，课程行数一致",
              "tip": "备份文件和数据库在同一块盘，磁盘坏了备份一起没；至少一份异地或对象存储。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：备份文件在但恢复失败。检查：是否演练过；备份是否包含 schema/权限/密钥。\n\n• 症状：数据库和备份一起丢。检查：是否同账号/同区域；异地异账号。\n\n• 症状：恢复后旧密钥泄露。检查：是否轮换；备份加密与访问审计。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在把课程社区从本地进程部署成可回滚、可监控的在线服务里，本章的场景是：备份只有能恢复才算数。备份频率、保留期、异地存储和恢复时间目标，要一起写进方案。\n\n本章要交付的是：为课程社区写备份与恢复方案，包含 RPO/RTO、保留期、异地存储和一次恢复演练记录。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：RPO/RTO 是业务决策；备份有成本；恢复演练会占资源，需计划窗口。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：从空环境按 runbook 恢复服务，记录实际 RTO。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "恢复演练从空环境开始，按 runbook 恢复并验证数据/权限/证书。",
            "能独立解释「恢复演练」的输入、输出和失败条件。",
            "失败时先检查：症状：备份文件在但恢复失败。",
            "交付证据：从空环境按 runbook 恢复服务，记录实际 RTO。"
          ],
          "practice": "完成本课验证：从空环境按 runbook 恢复服务，记录实际 RTO。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "devops-9-5",
          "title": "9.5 密钥与配置备份",
          "minutes": 45,
          "lead": "密钥/配置备份要加密并限制访问；恢复后轮换泄露过的密钥。",
          "source": "Linux、Docker、Nginx、GitHub Actions 与云平台部署实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "密钥/配置备份要加密并限制访问；恢复后轮换泄露过的密钥。\n\n本课位于本章第 5/5 个口径：上一课是「恢复演练」，下一课是「下一章的综合任务」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "备份不是“有文件”，而是“能恢复”。RPO/RTO 决定备份频率与恢复方式；恢复演练必须定期做，否则备份只是心理安慰。\n\n这一层的典型代价是：备份文件和数据库在同一块盘，磁盘坏了备份一起没；至少一份异地或对象存储。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "检查备份文件权限与加密，确认非运维账号不可读。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "pg_dump -Fc course > /backup/course-$(date +%F).dump\naws s3 cp /backup/course-2026-11-26.dump s3://course-backups/\n\n# 每季度演练：在隔离环境恢复并校验行数\npg_restore -d course_restore /backup/course-2026-11-26.dump",
              "output": "每日 02:00 全量备份，保留 30 天\nRPO ≤ 24h，RTO ≤ 2h\n季度恢复演练成功，课程行数一致",
              "tip": "备份文件和数据库在同一块盘，磁盘坏了备份一起没；至少一份异地或对象存储。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：备份文件在但恢复失败。检查：是否演练过；备份是否包含 schema/权限/密钥。\n\n• 症状：数据库和备份一起丢。检查：是否同账号/同区域；异地异账号。\n\n• 症状：恢复后旧密钥泄露。检查：是否轮换；备份加密与访问审计。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在把课程社区从本地进程部署成可回滚、可监控的在线服务里，本章的场景是：备份只有能恢复才算数。备份频率、保留期、异地存储和恢复时间目标，要一起写进方案。\n\n本章要交付的是：为课程社区写备份与恢复方案，包含 RPO/RTO、保留期、异地存储和一次恢复演练记录。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：RPO/RTO 是业务决策；备份有成本；恢复演练会占资源，需计划窗口。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：检查备份文件权限与加密，确认非运维账号不可读。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "密钥/配置备份要加密并限制访问；恢复后轮换泄露过的密钥。",
            "能独立解释「密钥与配置备份」的输入、输出和失败条件。",
            "失败时先检查：症状：备份文件在但恢复失败。",
            "交付证据：检查备份文件权限与加密，确认非运维账号不可读。"
          ],
          "practice": "完成本课验证：检查备份文件权限与加密，确认非运维账号不可读。 把命令、输出和失败提示写进 README 或测试。"
        }
      ],
      "precision": {
        "thesis": "备份不是“有文件”，而是“能恢复”。RPO/RTO 决定备份频率与恢复方式；恢复演练必须定期做，否则备份只是心理安慰。",
        "goals": [
          "能解释本章核心：备份不是“有文件”，而是“能恢复”。",
          "能跑通最小验证：给课程社区定 RPO=15 分钟、RTO=1 小时，设计备份频率与恢复步骤。",
          "能定位一类失败：是否演练过；备份是否包含 schema/权限/密钥。",
          "能交付章节产物：为课程社区写备份与恢复方案，包含 RPO/RTO、保留期、异地存储和一次恢复演练记录。"
        ],
        "rules": [
          "RPO 是可接受的数据丢失时间，RTO 是可接受的恢复时间；备份频率按 RPO 定。",
          "数据库备份分全量/增量/日志备份；备份要异地/异账号，防止一起丢。",
          "对象存储/静态资源也要备份或开启版本控制；只备份数据库会丢用户上传。",
          "恢复演练从空环境开始，按 runbook 恢复并验证数据/权限/证书。"
        ],
        "errors": [
          "症状：备份文件在但恢复失败。检查：是否演练过；备份是否包含 schema/权限/密钥。",
          "症状：数据库和备份一起丢。检查：是否同账号/同区域；异地异账号。",
          "症状：恢复后旧密钥泄露。检查：是否轮换；备份加密与访问审计。"
        ],
        "boundary": "RPO/RTO 是业务决策；备份有成本；恢复演练会占资源，需计划窗口。",
        "code": "",
        "output": "",
        "lang": ""
      }
    },
    {
      "id": "devops-ch10",
      "part": 5,
      "number": 10,
      "title": "发布手册与综合实战",
      "summary": "发布手册把隐性经验变成可执行步骤。任何人按手册都能发布、验证、回滚和交接。",
      "goals": [
        "能解释本章核心：发布手册把“个人记忆”变成“团队可执行流程”：检查、审批、步骤、验证、回滚、复盘。",
        "能跑通最小验证：写一份 10 步发布手册，每步带命令、预期输出和失败动作。",
        "能定位一类失败：手册是否可被新人照着执行；补命令/输出。",
        "能交付章节产物：写一份课程社区发布手册，覆盖检查、步骤、验证、回滚和事故复盘，并做一次桌面演练。"
      ],
      "source": "Linux、Docker、Nginx、GitHub Actions 与云平台部署实践",
      "lessons": [
        {
          "id": "devops-10-1",
          "title": "10.1 发布前检查",
          "minutes": 40,
          "lead": "发布前检查：测试绿、迁移已审、镜像固定、配置/密钥就绪、监控告警在线、回滚方案已演练。",
          "source": "Linux、Docker、Nginx、GitHub Actions 与云平台部署实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "发布前检查：测试绿、迁移已审、镜像固定、配置/密钥就绪、监控告警在线、回滚方案已演练。\n\n本课位于本章第 1/5 个口径：上一课是「上一章的验收」，下一课是「变更记录与审批」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "发布手册把“个人记忆”变成“团队可执行流程”：检查、审批、步骤、验证、回滚、复盘。手册要短到能照着做，又要全到不漏关键步骤。\n\n这一层的典型代价是：发布靠某个人记忆，换班就出事故；把步骤、验证和回滚写进仓库。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "写一份 10 步发布手册，每步带命令、预期输出和失败动作。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "# 发布清单\n- [ ] CI 全绿，镜像标签 = git sha\n- [ ] 数据库迁移已在 staging 验证\n- [ ] 备份完成，回滚镜像存在\n- [ ] 发布后 /api/health 200，错误率正常\n- [ ] 记录发布时间、版本、负责人",
              "output": "发布记录：2026-11-26 20:00 / z83 / 负责人 / 健康检查通过\n回滚演练：2026-11-20，耗时 4 分钟",
              "tip": "发布靠某个人记忆，换班就出事故；把步骤、验证和回滚写进仓库。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：发布靠某个人记忆。检查：手册是否可被新人照着执行；补命令/输出。\n\n• 症状：发布后才发现迁移问题。检查：发布前检查是否含迁移演练/备份。\n\n• 症状：复盘没有改进。检查：是否只写“加强注意”；补可验证行动项。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在把课程社区从本地进程部署成可回滚、可监控的在线服务里，本章的场景是：发布手册把隐性经验变成可执行步骤。任何人按手册都能发布、验证、回滚和交接。\n\n本章要交付的是：写一份课程社区发布手册，覆盖检查、步骤、验证、回滚和事故复盘，并做一次桌面演练。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：手册会过时，需随架构更新；审批不能替代测试；事故复盘要保护隐私/安全信息。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：写一份 10 步发布手册，每步带命令、预期输出和失败动作。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "发布前检查：测试绿、迁移已审、镜像固定、配置/密钥就绪、监控告警在线、回滚方案已演练。",
            "能独立解释「发布前检查」的输入、输出和失败条件。",
            "失败时先检查：症状：发布靠某个人记忆。",
            "交付证据：写一份 10 步发布手册，每步带命令、预期输出和失败动作。"
          ],
          "practice": "完成本课验证：写一份 10 步发布手册，每步带命令、预期输出和失败动作。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "devops-10-2",
          "title": "10.2 变更记录与审批",
          "minutes": 45,
          "lead": "变更记录写清范围、影响面、风险、审批人、发布时间；不要只写“修复 bug”。",
          "source": "Linux、Docker、Nginx、GitHub Actions 与云平台部署实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "变更记录写清范围、影响面、风险、审批人、发布时间；不要只写“修复 bug”。\n\n本课位于本章第 2/5 个口径：上一课是「发布前检查」，下一课是「发布步骤」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "发布手册把“个人记忆”变成“团队可执行流程”：检查、审批、步骤、验证、回滚、复盘。手册要短到能照着做，又要全到不漏关键步骤。\n\n这一层的典型代价是：发布靠某个人记忆，换班就出事故；把步骤、验证和回滚写进仓库。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "给一次发布填变更记录：范围/影响/风险/审批/时间。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "# 发布清单\n- [ ] CI 全绿，镜像标签 = git sha\n- [ ] 数据库迁移已在 staging 验证\n- [ ] 备份完成，回滚镜像存在\n- [ ] 发布后 /api/health 200，错误率正常\n- [ ] 记录发布时间、版本、负责人",
              "output": "发布记录：2026-11-26 20:00 / z83 / 负责人 / 健康检查通过\n回滚演练：2026-11-20，耗时 4 分钟",
              "tip": "发布靠某个人记忆，换班就出事故；把步骤、验证和回滚写进仓库。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：发布靠某个人记忆。检查：手册是否可被新人照着执行；补命令/输出。\n\n• 症状：发布后才发现迁移问题。检查：发布前检查是否含迁移演练/备份。\n\n• 症状：复盘没有改进。检查：是否只写“加强注意”；补可验证行动项。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在把课程社区从本地进程部署成可回滚、可监控的在线服务里，本章的场景是：发布手册把隐性经验变成可执行步骤。任何人按手册都能发布、验证、回滚和交接。\n\n本章要交付的是：写一份课程社区发布手册，覆盖检查、步骤、验证、回滚和事故复盘，并做一次桌面演练。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：手册会过时，需随架构更新；审批不能替代测试；事故复盘要保护隐私/安全信息。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：给一次发布填变更记录：范围/影响/风险/审批/时间。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "变更记录写清范围、影响面、风险、审批人、发布时间；不要只写“修复 bug”。",
            "能独立解释「变更记录与审批」的输入、输出和失败条件。",
            "失败时先检查：症状：发布靠某个人记忆。",
            "交付证据：给一次发布填变更记录：范围/影响/风险/审批/时间。"
          ],
          "practice": "完成本课验证：给一次发布填变更记录：范围/影响/风险/审批/时间。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "devops-10-3",
          "title": "10.3 发布步骤",
          "minutes": 50,
          "lead": "发布步骤按顺序编号，每步有命令/预期输出/失败处理；不要写“部署一下”。",
          "source": "Linux、Docker、Nginx、GitHub Actions 与云平台部署实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "发布步骤按顺序编号，每步有命令/预期输出/失败处理；不要写“部署一下”。\n\n本课位于本章第 3/5 个口径：上一课是「变更记录与审批」，下一课是「验证与回滚」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "发布手册把“个人记忆”变成“团队可执行流程”：检查、审批、步骤、验证、回滚、复盘。手册要短到能照着做，又要全到不漏关键步骤。\n\n这一层的典型代价是：发布靠某个人记忆，换班就出事故；把步骤、验证和回滚写进仓库。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "执行发布后检查：/ready、核心 API、错误率、P95，记录结果。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "# 发布清单\n- [ ] CI 全绿，镜像标签 = git sha\n- [ ] 数据库迁移已在 staging 验证\n- [ ] 备份完成，回滚镜像存在\n- [ ] 发布后 /api/health 200，错误率正常\n- [ ] 记录发布时间、版本、负责人",
              "output": "发布记录：2026-11-26 20:00 / z83 / 负责人 / 健康检查通过\n回滚演练：2026-11-20，耗时 4 分钟",
              "tip": "发布靠某个人记忆，换班就出事故；把步骤、验证和回滚写进仓库。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：发布靠某个人记忆。检查：手册是否可被新人照着执行；补命令/输出。\n\n• 症状：发布后才发现迁移问题。检查：发布前检查是否含迁移演练/备份。\n\n• 症状：复盘没有改进。检查：是否只写“加强注意”；补可验证行动项。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在把课程社区从本地进程部署成可回滚、可监控的在线服务里，本章的场景是：发布手册把隐性经验变成可执行步骤。任何人按手册都能发布、验证、回滚和交接。\n\n本章要交付的是：写一份课程社区发布手册，覆盖检查、步骤、验证、回滚和事故复盘，并做一次桌面演练。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：手册会过时，需随架构更新；审批不能替代测试；事故复盘要保护隐私/安全信息。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：执行发布后检查：/ready、核心 API、错误率、P95，记录结果。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "发布步骤按顺序编号，每步有命令/预期输出/失败处理；不要写“部署一下”。",
            "能独立解释「发布步骤」的输入、输出和失败条件。",
            "失败时先检查：症状：发布靠某个人记忆。",
            "交付证据：执行发布后检查：/ready、核心 API、错误率、P95，记录结果。"
          ],
          "practice": "完成本课验证：执行发布后检查：/ready、核心 API、错误率、P95，记录结果。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "devops-10-4",
          "title": "10.4 验证与回滚",
          "minutes": 40,
          "lead": "发布后验证：健康/就绪、核心链路冒烟、错误率/延迟、日志无新异常。",
          "source": "Linux、Docker、Nginx、GitHub Actions 与云平台部署实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "发布后验证：健康/就绪、核心链路冒烟、错误率/延迟、日志无新异常。\n\n本课位于本章第 4/5 个口径：上一课是「发布步骤」，下一课是「事故复盘与交接」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "发布手册把“个人记忆”变成“团队可执行流程”：检查、审批、步骤、验证、回滚、复盘。手册要短到能照着做，又要全到不漏关键步骤。\n\n这一层的典型代价是：发布靠某个人记忆，换班就出事故；把步骤、验证和回滚写进仓库。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "模拟一步失败，按手册回滚，记录耗时与数据影响。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "# 发布清单\n- [ ] CI 全绿，镜像标签 = git sha\n- [ ] 数据库迁移已在 staging 验证\n- [ ] 备份完成，回滚镜像存在\n- [ ] 发布后 /api/health 200，错误率正常\n- [ ] 记录发布时间、版本、负责人",
              "output": "发布记录：2026-11-26 20:00 / z83 / 负责人 / 健康检查通过\n回滚演练：2026-11-20，耗时 4 分钟",
              "tip": "发布靠某个人记忆，换班就出事故；把步骤、验证和回滚写进仓库。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：发布靠某个人记忆。检查：手册是否可被新人照着执行；补命令/输出。\n\n• 症状：发布后才发现迁移问题。检查：发布前检查是否含迁移演练/备份。\n\n• 症状：复盘没有改进。检查：是否只写“加强注意”；补可验证行动项。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在把课程社区从本地进程部署成可回滚、可监控的在线服务里，本章的场景是：发布手册把隐性经验变成可执行步骤。任何人按手册都能发布、验证、回滚和交接。\n\n本章要交付的是：写一份课程社区发布手册，覆盖检查、步骤、验证、回滚和事故复盘，并做一次桌面演练。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：手册会过时，需随架构更新；审批不能替代测试；事故复盘要保护隐私/安全信息。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：模拟一步失败，按手册回滚，记录耗时与数据影响。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "发布后验证：健康/就绪、核心链路冒烟、错误率/延迟、日志无新异常。",
            "能独立解释「验证与回滚」的输入、输出和失败条件。",
            "失败时先检查：症状：发布靠某个人记忆。",
            "交付证据：模拟一步失败，按手册回滚，记录耗时与数据影响。"
          ],
          "practice": "完成本课验证：模拟一步失败，按手册回滚，记录耗时与数据影响。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "devops-10-5",
          "title": "10.5 事故复盘与交接",
          "minutes": 45,
          "lead": "事故复盘聚焦事实、根因、改进项与负责人；不要找人背锅。",
          "source": "Linux、Docker、Nginx、GitHub Actions 与云平台部署实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "事故复盘聚焦事实、根因、改进项与负责人；不要找人背锅。\n\n本课位于本章第 5/5 个口径：上一课是「验证与回滚」，下一课是「下一章的综合任务」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "发布手册把“个人记忆”变成“团队可执行流程”：检查、审批、步骤、验证、回滚、复盘。手册要短到能照着做，又要全到不漏关键步骤。\n\n这一层的典型代价是：发布靠某个人记忆，换班就出事故；把步骤、验证和回滚写进仓库。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "写一份 5 行事故复盘，列出 3 个改进项与负责人。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "# 发布清单\n- [ ] CI 全绿，镜像标签 = git sha\n- [ ] 数据库迁移已在 staging 验证\n- [ ] 备份完成，回滚镜像存在\n- [ ] 发布后 /api/health 200，错误率正常\n- [ ] 记录发布时间、版本、负责人",
              "output": "发布记录：2026-11-26 20:00 / z83 / 负责人 / 健康检查通过\n回滚演练：2026-11-20，耗时 4 分钟",
              "tip": "发布靠某个人记忆，换班就出事故；把步骤、验证和回滚写进仓库。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：发布靠某个人记忆。检查：手册是否可被新人照着执行；补命令/输出。\n\n• 症状：发布后才发现迁移问题。检查：发布前检查是否含迁移演练/备份。\n\n• 症状：复盘没有改进。检查：是否只写“加强注意”；补可验证行动项。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在把课程社区从本地进程部署成可回滚、可监控的在线服务里，本章的场景是：发布手册把隐性经验变成可执行步骤。任何人按手册都能发布、验证、回滚和交接。\n\n本章要交付的是：写一份课程社区发布手册，覆盖检查、步骤、验证、回滚和事故复盘，并做一次桌面演练。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：手册会过时，需随架构更新；审批不能替代测试；事故复盘要保护隐私/安全信息。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：写一份 5 行事故复盘，列出 3 个改进项与负责人。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "事故复盘聚焦事实、根因、改进项与负责人；不要找人背锅。",
            "能独立解释「事故复盘与交接」的输入、输出和失败条件。",
            "失败时先检查：症状：发布靠某个人记忆。",
            "交付证据：写一份 5 行事故复盘，列出 3 个改进项与负责人。"
          ],
          "practice": "完成本课验证：写一份 5 行事故复盘，列出 3 个改进项与负责人。 把命令、输出和失败提示写进 README 或测试。"
        }
      ],
      "precision": {
        "thesis": "发布手册把“个人记忆”变成“团队可执行流程”：检查、审批、步骤、验证、回滚、复盘。手册要短到能照着做，又要全到不漏关键步骤。",
        "goals": [
          "能解释本章核心：发布手册把“个人记忆”变成“团队可执行流程”：检查、审批、步骤、验证、回滚、复盘。",
          "能跑通最小验证：写一份 10 步发布手册，每步带命令、预期输出和失败动作。",
          "能定位一类失败：手册是否可被新人照着执行；补命令/输出。",
          "能交付章节产物：写一份课程社区发布手册，覆盖检查、步骤、验证、回滚和事故复盘，并做一次桌面演练。"
        ],
        "rules": [
          "发布前检查：测试绿、迁移已审、镜像固定、配置/密钥就绪、监控告警在线、回滚方案已演练。",
          "变更记录写清范围、影响面、风险、审批人、发布时间；不要只写“修复 bug”。",
          "发布步骤按顺序编号，每步有命令/预期输出/失败处理；不要写“部署一下”。",
          "发布后验证：健康/就绪、核心链路冒烟、错误率/延迟、日志无新异常。"
        ],
        "errors": [
          "症状：发布靠某个人记忆。检查：手册是否可被新人照着执行；补命令/输出。",
          "症状：发布后才发现迁移问题。检查：发布前检查是否含迁移演练/备份。",
          "症状：复盘没有改进。检查：是否只写“加强注意”；补可验证行动项。"
        ],
        "boundary": "手册会过时，需随架构更新；审批不能替代测试；事故复盘要保护隐私/安全信息。",
        "code": "",
        "output": "",
        "lang": ""
      }
    },
    {
      "id": "devops-ch11",
      "part": 6,
      "number": "11",
      "title": "交付、运行与容量",
      "summary": "部署成功不等于运行可控。这一章补齐 IaC、K8s 探针、金丝雀、密钥管理和 SLO 告警。",
      "goals": [
        "能用 Terraform plan 发现 drift，并让变更可审阅。",
        "能配置 readiness/liveness，滚动发布 0 个 5xx。",
        "能用金丝雀按比例放量，并在错误率超阈值时回滚。",
        "能用 SLO 和错误预算设计告警，而不是每个指标都响。"
      ],
      "source": "Linux、Docker、Nginx、GitHub Actions 与云平台部署实践",
      "lessons": [
        {
          "id": "devops-11-1",
          "title": "11.1 IaC 与环境一致性",
          "minutes": 60,
          "lead": "手改控制台会让环境变成“只有某个人知道的配置”。IaC 的价值是 plan 可审阅、state 可回滚。 这一课只处理「交付、运行与容量」里的一个具体动作：**IaC 与环境一致性**。先做一次最小实验，再把它接进课程社区生产环境，最后用一个反例确认自己真的能解释结果。",
          "source": "Linux、Docker、Nginx、GitHub Actions 与云平台部署实践",
          "sections": [
            {
              "h": "生产环境为什么会卡在这里",
              "p": "手改控制台会让环境变成“只有某个人知道的配置”。IaC 的价值是 plan 可审阅、state 可回滚。\n\n部署成功不等于运行可控。这一章补齐 IaC、K8s 探针、金丝雀、密钥管理和 SLO 告警。 本课聚焦 **IaC 与环境一致性**，目标不是背概念，而是能说清它的输入、输出、失败条件和可复查证据。"
            },
            {
              "h": "最小实验：IaC 与环境一致性",
              "p": "先只改一个变量，把输出跑成可预测的基线；不要同时动项目里的十个地方。执行时把命令、版本和当前目录一起记下来，否则下次复现会分不清是代码变了还是环境变了。",
              "code": "module \"api\" {\n  source   = \"./modules/service\"\n  image    = \"ghcr.io/acme/course-api:${var.tag}\"\n  replicas = 2\n}\n\nterraform plan -out=tfplan\nterraform apply tfplan",
              "output": "Plan: 2 to add, 1 to change, 0 to destroy\ndrift check: 0 resources\napply: 1 module updated",
              "tip": "state 锁和 plan diff 是安全边界；不要把密钥写进 tfvars 提交。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "把这一章接进课程社区：从单机 Docker 走到可重复、可观测、可回滚的云上运行。\n\n具体到 **IaC 与环境一致性**，它不是一段演示代码，而是要写进配置、代码、文档或测试的一项能力。先接最小成功路径，再补失败路径、观测点和回滚方式。"
            },
            {
              "h": "边界、反例与验收",
              "p": "反例先记住：state 锁和 plan diff 是安全边界；不要把密钥写进 tfvars 提交。\n\n本章验收：plan 只包含预期变更，drift 检查为零。做不到就回到实验重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "部署成功不等于运行可控。这一章补齐 IaC、K8s 探针、金丝雀、密钥管理和 SLO 告警。",
            "能把「IaC 与环境一致性」放回一次真实请求、一次发布或一次故障复盘，而不是只会背定义。",
            "失败时先检查：state 锁和 plan diff 是安全边界；不要把密钥写进 tfvars 提交。",
            "交付证据：plan 只包含预期变更，drift 检查为零。"
          ],
          "practice": "在课程社区生产环境中完成一次「IaC 与环境一致性」的最小实验，并把命令、输出和失败提示写进 README 或测试。验收线：plan 只包含预期变更，drift 检查为零。"
        },
        {
          "id": "devops-11-2",
          "title": "11.2 K8s 探针、资源与滚动发布",
          "minutes": 60,
          "lead": "readiness 失败只是摘流量，liveness 失败才重启；两者配反，会把启动慢的服务反复杀掉。 这一课只处理「交付、运行与容量」里的一个具体动作：**K8s 探针、资源与滚动发布**。先做一次最小实验，再把它接进课程社区生产环境，最后用一个反例确认自己真的能解释结果。",
          "source": "Linux、Docker、Nginx、GitHub Actions 与云平台部署实践",
          "sections": [
            {
              "h": "生产环境为什么会卡在这里",
              "p": "readiness 失败只是摘流量，liveness 失败才重启；两者配反，会把启动慢的服务反复杀掉。\n\n部署成功不等于运行可控。这一章补齐 IaC、K8s 探针、金丝雀、密钥管理和 SLO 告警。 本课聚焦 **K8s 探针、资源与滚动发布**，目标不是背概念，而是能说清它的输入、输出、失败条件和可复查证据。"
            },
            {
              "h": "最小实验：K8s 探针、资源与滚动发布",
              "p": "先只改一个变量，把输出跑成可预测的基线；不要同时动项目里的十个地方。执行时把命令、版本和当前目录一起记下来，否则下次复现会分不清是代码变了还是环境变了。",
              "code": "readinessProbe:\n  httpGet: { path: /healthz, port: 8080 }\n  periodSeconds: 5\nlivenessProbe:\n  httpGet: { path: /livez, port: 8080 }\n  periodSeconds: 10\nresources:\n  requests: { cpu: 250m, memory: 512Mi }\n  limits: { memory: 1Gi }",
              "output": "rollout: 3 replicas\nready: 3/3\n5xx during rollout: 0\nstartup 18s < readiness failureThreshold",
              "tip": "readiness 检查依赖是否就绪，liveness 只检查进程是否卡死；启动慢用 startupProbe。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "把这一章接进课程社区：从单机 Docker 走到可重复、可观测、可回滚的云上运行。\n\n具体到 **K8s 探针、资源与滚动发布**，它不是一段演示代码，而是要写进配置、代码、文档或测试的一项能力。先接最小成功路径，再补失败路径、观测点和回滚方式。"
            },
            {
              "h": "边界、反例与验收",
              "p": "反例先记住：readiness 检查依赖是否就绪，liveness 只检查进程是否卡死；启动慢用 startupProbe。\n\n本章验收：滚动发布时 0 个 5xx，启动慢不会杀 pod。做不到就回到实验重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "部署成功不等于运行可控。这一章补齐 IaC、K8s 探针、金丝雀、密钥管理和 SLO 告警。",
            "能把「K8s 探针、资源与滚动发布」放回一次真实请求、一次发布或一次故障复盘，而不是只会背定义。",
            "失败时先检查：readiness 检查依赖是否就绪，liveness 只检查进程是否卡死；启动慢用 startupProbe。",
            "交付证据：滚动发布时 0 个 5xx，启动慢不会杀 pod。"
          ],
          "practice": "在课程社区生产环境中完成一次「K8s 探针、资源与滚动发布」的最小实验，并把命令、输出和失败提示写进 README 或测试。验收线：滚动发布时 0 个 5xx，启动慢不会杀 pod。"
        },
        {
          "id": "devops-11-3",
          "title": "11.3 蓝绿与金丝雀",
          "minutes": 60,
          "lead": "全量发布是赌博。金丝雀先放 10%，看错误率、延迟和业务指标，再决定是否继续。 这一课只处理「交付、运行与容量」里的一个具体动作：**蓝绿与金丝雀**。先做一次最小实验，再把它接进课程社区生产环境，最后用一个反例确认自己真的能解释结果。",
          "source": "Linux、Docker、Nginx、GitHub Actions 与云平台部署实践",
          "sections": [
            {
              "h": "生产环境为什么会卡在这里",
              "p": "全量发布是赌博。金丝雀先放 10%，看错误率、延迟和业务指标，再决定是否继续。\n\n部署成功不等于运行可控。这一章补齐 IaC、K8s 探针、金丝雀、密钥管理和 SLO 告警。 本课聚焦 **蓝绿与金丝雀**，目标不是背概念，而是能说清它的输入、输出、失败条件和可复查证据。"
            },
            {
              "h": "最小实验：蓝绿与金丝雀",
              "p": "先只改一个变量，把输出跑成可预测的基线；不要同时动项目里的十个地方。执行时把命令、版本和当前目录一起记下来，否则下次复现会分不清是代码变了还是环境变了。",
              "code": "annotations:\n  nginx.ingress.kubernetes.io/canary: \"true\"\n  nginx.ingress.kubernetes.io/canary-weight: \"10\"\n# 10% → 50% → 100%，任一步超阈值回滚",
              "output": "canary 10%: error 0.2%, p95 180ms\ncanary 50%: error 0.3%, p95 190ms\npromote 100%",
              "tip": "金丝雀看错误率/延迟，不只看请求成功；放量要自动化，不要手工改权重。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "把这一章接进课程社区：从单机 Docker 走到可重复、可观测、可回滚的云上运行。\n\n具体到 **蓝绿与金丝雀**，它不是一段演示代码，而是要写进配置、代码、文档或测试的一项能力。先接最小成功路径，再补失败路径、观测点和回滚方式。"
            },
            {
              "h": "边界、反例与验收",
              "p": "反例先记住：金丝雀看错误率/延迟，不只看请求成功；放量要自动化，不要手工改权重。\n\n本章验收：10%→50%→100%，任一步超阈值自动回滚。做不到就回到实验重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "部署成功不等于运行可控。这一章补齐 IaC、K8s 探针、金丝雀、密钥管理和 SLO 告警。",
            "能把「蓝绿与金丝雀」放回一次真实请求、一次发布或一次故障复盘，而不是只会背定义。",
            "失败时先检查：金丝雀看错误率/延迟，不只看请求成功；放量要自动化，不要手工改权重。",
            "交付证据：10%→50%→100%，任一步超阈值自动回滚。"
          ],
          "practice": "在课程社区生产环境中完成一次「蓝绿与金丝雀」的最小实验，并把命令、输出和失败提示写进 README 或测试。验收线：10%→50%→100%，任一步超阈值自动回滚。"
        },
        {
          "id": "devops-11-4",
          "title": "11.4 密钥与配置管理",
          "minutes": 60,
          "lead": "密钥进 Git 就等于泄露，即使仓库后来删了，历史里还在。加密、注入、轮换要成为流程。 这一课只处理「交付、运行与容量」里的一个具体动作：**密钥与配置管理**。先做一次最小实验，再把它接进课程社区生产环境，最后用一个反例确认自己真的能解释结果。",
          "source": "Linux、Docker、Nginx、GitHub Actions 与云平台部署实践",
          "sections": [
            {
              "h": "生产环境为什么会卡在这里",
              "p": "密钥进 Git 就等于泄露，即使仓库后来删了，历史里还在。加密、注入、轮换要成为流程。\n\n部署成功不等于运行可控。这一章补齐 IaC、K8s 探针、金丝雀、密钥管理和 SLO 告警。 本课聚焦 **密钥与配置管理**，目标不是背概念，而是能说清它的输入、输出、失败条件和可复查证据。"
            },
            {
              "h": "最小实验：密钥与配置管理",
              "p": "先只改一个变量，把输出跑成可预测的基线；不要同时动项目里的十个地方。执行时把命令、版本和当前目录一起记下来，否则下次复现会分不清是代码变了还是环境变了。",
              "code": "sops:\n  age:\n    recipient: age1...\n  encrypted_regex: ^(data|stringData)$\n\n# 运行时注入\nenvFrom:\n  - secretRef: { name: course-api-secrets }",
              "output": "secret decrypted at deploy only\nimage contains no credentials\nrotation: db password changed, pods rolled",
              "tip": "密钥进 Git 必须加密，运行时注入，不写镜像；轮换要不需要重建镜像。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "把这一章接进课程社区：从单机 Docker 走到可重复、可观测、可回滚的云上运行。\n\n具体到 **密钥与配置管理**，它不是一段演示代码，而是要写进配置、代码、文档或测试的一项能力。先接最小成功路径，再补失败路径、观测点和回滚方式。"
            },
            {
              "h": "边界、反例与验收",
              "p": "反例先记住：密钥进 Git 必须加密，运行时注入，不写镜像；轮换要不需要重建镜像。\n\n本章验收：轮换数据库密码无需重建镜像，滚动后连接正常。做不到就回到实验重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "部署成功不等于运行可控。这一章补齐 IaC、K8s 探针、金丝雀、密钥管理和 SLO 告警。",
            "能把「密钥与配置管理」放回一次真实请求、一次发布或一次故障复盘，而不是只会背定义。",
            "失败时先检查：密钥进 Git 必须加密，运行时注入，不写镜像；轮换要不需要重建镜像。",
            "交付证据：轮换数据库密码无需重建镜像，滚动后连接正常。"
          ],
          "practice": "在课程社区生产环境中完成一次「密钥与配置管理」的最小实验，并把命令、输出和失败提示写进 README 或测试。验收线：轮换数据库密码无需重建镜像，滚动后连接正常。"
        },
        {
          "id": "devops-11-5",
          "title": "11.5 SLO、告警与容量",
          "minutes": 60,
          "lead": "告警太多等于没有告警。用 SLO 和错误预算决定什么时候叫醒人，什么时候只记录。 这一课只处理「交付、运行与容量」里的一个具体动作：**SLO、告警与容量**。先做一次最小实验，再把它接进课程社区生产环境，最后用一个反例确认自己真的能解释结果。",
          "source": "Linux、Docker、Nginx、GitHub Actions 与云平台部署实践",
          "sections": [
            {
              "h": "生产环境为什么会卡在这里",
              "p": "告警太多等于没有告警。用 SLO 和错误预算决定什么时候叫醒人，什么时候只记录。\n\n部署成功不等于运行可控。这一章补齐 IaC、K8s 探针、金丝雀、密钥管理和 SLO 告警。 本课聚焦 **SLO、告警与容量**，目标不是背概念，而是能说清它的输入、输出、失败条件和可复查证据。"
            },
            {
              "h": "最小实验：SLO、告警与容量",
              "p": "先只改一个变量，把输出跑成可预测的基线；不要同时动项目里的十个地方。执行时把命令、版本和当前目录一起记下来，否则下次复现会分不清是代码变了还是环境变了。",
              "code": "sum(rate(http_requests_total{status=~\"5..\"}[5m]))\n/\nsum(rate(http_requests_total[5m]))\n\n# SLO: 99.9% availability / 30d\n# burn rate > 14.4 → page",
              "output": "availability 99.94%\nerror budget remaining 62%\npage: burn rate 0.8 (no page)\nticket: capacity at 71%",
              "tip": "告警绑 SLO 和错误预算；容量按峰值和增长趋势预留，不要等打满。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "把这一章接进课程社区：从单机 Docker 走到可重复、可观测、可回滚的云上运行。\n\n具体到 **SLO、告警与容量**，它不是一段演示代码，而是要写进配置、代码、文档或测试的一项能力。先接最小成功路径，再补失败路径、观测点和回滚方式。"
            },
            {
              "h": "边界、反例与验收",
              "p": "反例先记住：告警绑 SLO 和错误预算；容量按峰值和增长趋势预留，不要等打满。\n\n本章验收：定义 99.9% 可用性，演练一次预算耗尽告警。做不到就回到实验重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "部署成功不等于运行可控。这一章补齐 IaC、K8s 探针、金丝雀、密钥管理和 SLO 告警。",
            "能把「SLO、告警与容量」放回一次真实请求、一次发布或一次故障复盘，而不是只会背定义。",
            "失败时先检查：告警绑 SLO 和错误预算；容量按峰值和增长趋势预留，不要等打满。",
            "交付证据：定义 99.9% 可用性，演练一次预算耗尽告警。"
          ],
          "practice": "在课程社区生产环境中完成一次「SLO、告警与容量」的最小实验，并把命令、输出和失败提示写进 README 或测试。验收线：定义 99.9% 可用性，演练一次预算耗尽告警。"
        }
      ]
    }
  ],
  "partMeta": {
    "1": {
      "title": "主机与容器",
      "note": "Linux 服务、进程、Docker 镜像与容器"
    },
    "2": {
      "title": "编排与入口",
      "note": "Compose、网络、Nginx、域名与 HTTPS"
    },
    "3": {
      "title": "流水线与发布",
      "note": "GitHub Actions、自动部署、版本与回滚"
    },
    "4": {
      "title": "运行与恢复",
      "note": "日志、指标、告警、备份与灾备"
    },
    "5": {
      "title": "发布治理",
      "note": "发布手册、变更管理、演练与项目交付"
    },
    "6": {
      "title": "交付与运行",
      "note": "Terraform、K8s、金丝雀、密钥与 SLO"
    }
  },
  "storageKey": "devopsCourse.progress.v1",
  "lastKey": "devopsCourse.lastLesson.v1",
  "lessonUnit": "课",
  "languageLabel": "bash",
  "kicker": "DEVOPS · FULL COURSE · SIX PARTS",
  "overviewTitle": "DevOps 与云部署",
  "overviewSub": "部署不是把文件传上去。这条课从<strong>Linux 进程</strong>开始，走到 Docker、Compose、Nginx、HTTPS、CI/CD、自动部署、回滚、日志指标、备份灾备和发布手册，最后让课程社区成为一套可重复上线的服务。",
  "materialLabel": "Linux / Docker / Nginx / CI",
  "outcomes": [
    {
      "title": "环境可重建",
      "desc": "依赖、镜像、配置和启动命令都在仓库里，换一台机器也能跑起来。"
    },
    {
      "title": "发布可回滚",
      "desc": "每次发布有版本、有健康检查、有回滚步骤，出问题能在分钟级恢复。"
    },
    {
      "title": "运行可观测",
      "desc": "日志、指标、告警和备份不是可选项，是线上服务的基本配置。"
    }
  ],
  "apiHref": "./fullstack.html?v=20261127z93n#module-devops",
  "apiLabel": "查看全栈科目位置",
  "routeNote": "01–02 Linux 服务、进程、Docker 镜像 → 03–04 Compose、网络、Nginx 反代 → 05–06 域名、HTTPS、Actions 与自动部署 → 07–08 回滚、日志、指标与告警 → 09–10 备份灾备、发布手册与综合实战 → 11 交付、运行与容量与生产交付。",
  "overviewDocTitle": "DevOps 与云部署 · 六篇 11 章 55 课",
  "lessonDocSuffix": "DevOps 与云部署",
  "defaultSource": "Linux、Docker、Nginx、GitHub Actions 与云平台部署实践",
  "sourceNote": "命令以 Ubuntu 22.04 和 Docker Compose v2 为基准；云平台差异在章节内说明。",
  "emptyMessage": "DevOps 与云部署课程数据未载入。请检查 assets/js/fullstack-courses/devops.js。"
};
