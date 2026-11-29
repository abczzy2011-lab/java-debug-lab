/* 计算机网络与 HTTP · 逐课精确内容（z124）。 */
window.FS_COURSE_CFG = {
  "chapters": [
    {
      "id": "network-ch01",
      "part": 1,
      "number": 1,
      "title": "一次请求的完整链路",
      "summary": "从地址栏回车到页面出现，中间至少经过浏览器缓存、DNS、TCP、TLS、HTTP、反向代理和后端服务。先建立完整地图，后面每一课才有位置。",
      "goals": [
        "能解释本章核心：从地址栏回车到页面出现，至少经过浏览器缓存、DNS、TCP、TLS、HTTP、反向代理和后端七层。",
        "能跑通最小验证：在 DevTools 打开 Network，勾选 Disable cache，刷新同一页面两次，记录 Size 列的 from disk cache、304 与完整 200 三种情况，并写出各…",
        "能定位一类失败：先用 curl -w 分层，DNS 失败看解析器，TCP 失败看端口/防火墙，TLS 失败看证书与 SNI，HTTP 5xx 才看应用。",
        "能交付章节产物：用 curl -w 记录一次请求的 DNS、连接、TLS、首字节和总耗时，并标出最慢的一段。"
      ],
      "source": "HTTP 语义标准、MDN、Cloudflare 学习中心与 Wireshark 实践",
      "lessons": [
        {
          "id": "network-1-1",
          "title": "1.1 浏览器缓存与地址栏",
          "minutes": 40,
          "lead": "浏览器缓存分强缓存和协商缓存：强缓存命中时浏览器根本不发请求，协商缓存会带 If-None-Match / If-Modified-Since 回源，服务器返回 304 才复用本地副本。地址栏回车、刷新、强制刷新三者的缓存策略并不相同。",
          "source": "HTTP 语义标准、MDN、Cloudflare 学习中心与 Wireshark 实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "浏览器缓存分强缓存和协商缓存：强缓存命中时浏览器根本不发请求，协商缓存会带 If-None-Match / If-Modified-Since 回源，服务器返回 304 才复用本地副本。地址栏回车、刷新、强制刷新三者的缓存策略并不相同。\n\n本课位于本章第 1/5 个口径：上一课是「上一章的验收」，下一课是「DNS 解析与 IP」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "从地址栏回车到页面出现，至少经过浏览器缓存、DNS、TCP、TLS、HTTP、反向代理和后端七层。任何一层失败都可能显示为“打不开”，所以排障必须先分层取时间，而不是先重启服务。\n\n这一层的典型代价是：只看到“打不开”就重启服务，会把 DNS、TLS、代理和业务错误混在一起；先分层拿时间。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "在 DevTools 打开 Network，勾选 Disable cache，刷新同一页面两次，记录 Size 列的 from disk cache、304 与完整 200 三种情况，并写出各自是否发了请求。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "curl -v https://course.example.com/api/courses?page=1\n# 观察 * 开头的连接过程、> 请求头、< 响应头\ncurl -w \"dns=%{time_namelookup}s connect=%{time_connect}s tls=%{time_appconnect}s ttfb=%{time_starttransfer}s total=%{time_total}s\\n\" -o /dev/null -s https://course.example.com/",
              "output": "* Connected to course.example.com\n> GET /api/courses?page=1 HTTP/2\n< HTTP/2 200\n< content-type: application/json\ndns=0.021s connect=0.034s tls=0.061s ttfb=0.094s total=0.101s",
              "tip": "只看到“打不开”就重启服务，会把 DNS、TLS、代理和业务错误混在一起；先分层拿时间。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：页面打不开就重启应用。检查：先用 curl -w 分层，DNS 失败看解析器，TCP 失败看端口/防火墙，TLS 失败看证书与 SNI，HTTP 5xx 才看应用。\n\n• 症状：看到 304 却以为页面没更新。检查：304 表示缓存副本仍有效，响应没有正文；要确认 ETag/Last-Modified 是否随内容变化。\n\n• 症状：本机 localhost 正常、线上失败。检查：代理、DNS、证书、Host 头和 CDN 缓存键都会在 localhost 被绕过，必须用真实域名复测。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在用户在浏览器打开课程社区页面的一次完整请求里，本章的场景是：从地址栏回车到页面出现，中间至少经过浏览器缓存、DNS、TCP、TLS、HTTP、反向代理和后端服务。先建立完整地图，后面每一课才有位置。\n\n本章要交付的是：用 curl -w 记录一次请求的 DNS、连接、TLS、首字节和总耗时，并标出最慢的一段。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：示例域名 course.example.com 必须替换成自己的域名；HTTP/3 需要 UDP 443 与 Alt-Svc 通告，不能只用 TCP 抓包判断。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：在 DevTools 打开 Network，勾选 Disable cache，刷新同一页面两次，记录 Size 列的 from disk cache、304 与完整 200 三种情况，并写出各自是否发了请求。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "浏览器缓存分强缓存和协商缓存：强缓存命中时浏览器根本不发请求，协商缓存会带 If-None-Match / If-Modified-Since 回源，服务器返回 304 才复用本地副本。",
            "能独立解释「浏览器缓存与地址栏」的输入、输出和失败条件。",
            "失败时先检查：症状：页面打不开就重启应用。",
            "交付证据：在 DevTools 打开 Network，勾选 Disable cache，刷新同一页面两次，记录 Size 列的 from disk cache、304 与完整 200 三种情况，并写出各自是否发了请求。"
          ],
          "practice": "完成本课验证：在 DevTools 打开 Network，勾选 Disable cache，刷新同一页面两次，记录 Size 列的 from disk cache、304 与完整 200 三种情况，并写出各自是否发了请求。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "network-1-2",
          "title": "1.2 DNS 解析与 IP",
          "minutes": 45,
          "lead": "DNS 把域名解析成 A（IPv4）或 AAAA（IPv6）地址；CNAME 只是别名，递归解析器负责从根、TLD 到权威服务器逐级查询。TTL 是缓存存活秒数，不是“改完立即全网生效”的开关。",
          "source": "HTTP 语义标准、MDN、Cloudflare 学习中心与 Wireshark 实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "DNS 把域名解析成 A（IPv4）或 AAAA（IPv6）地址；CNAME 只是别名，递归解析器负责从根、TLD 到权威服务器逐级查询。TTL 是缓存存活秒数，不是“改完立即全网生效”的开关。\n\n本课位于本章第 2/5 个口径：上一课是「浏览器缓存与地址栏」，下一课是「TCP / TLS 建连」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "从地址栏回车到页面出现，至少经过浏览器缓存、DNS、TCP、TLS、HTTP、反向代理和后端七层。任何一层失败都可能显示为“打不开”，所以排障必须先分层取时间，而不是先重启服务。\n\n这一层的典型代价是：只看到“打不开”就重启服务，会把 DNS、TLS、代理和业务错误混在一起；先分层拿时间。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "执行 `dig +trace course.example.com`，在输出里标出根服务器、TLD 和权威服务器三段，并记录最终 A / AAAA 结果与 TTL。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "curl -v https://course.example.com/api/courses?page=1\n# 观察 * 开头的连接过程、> 请求头、< 响应头\ncurl -w \"dns=%{time_namelookup}s connect=%{time_connect}s tls=%{time_appconnect}s ttfb=%{time_starttransfer}s total=%{time_total}s\\n\" -o /dev/null -s https://course.example.com/",
              "output": "* Connected to course.example.com\n> GET /api/courses?page=1 HTTP/2\n< HTTP/2 200\n< content-type: application/json\ndns=0.021s connect=0.034s tls=0.061s ttfb=0.094s total=0.101s",
              "tip": "只看到“打不开”就重启服务，会把 DNS、TLS、代理和业务错误混在一起；先分层拿时间。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：页面打不开就重启应用。检查：先用 curl -w 分层，DNS 失败看解析器，TCP 失败看端口/防火墙，TLS 失败看证书与 SNI，HTTP 5xx 才看应用。\n\n• 症状：看到 304 却以为页面没更新。检查：304 表示缓存副本仍有效，响应没有正文；要确认 ETag/Last-Modified 是否随内容变化。\n\n• 症状：本机 localhost 正常、线上失败。检查：代理、DNS、证书、Host 头和 CDN 缓存键都会在 localhost 被绕过，必须用真实域名复测。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在用户在浏览器打开课程社区页面的一次完整请求里，本章的场景是：从地址栏回车到页面出现，中间至少经过浏览器缓存、DNS、TCP、TLS、HTTP、反向代理和后端服务。先建立完整地图，后面每一课才有位置。\n\n本章要交付的是：用 curl -w 记录一次请求的 DNS、连接、TLS、首字节和总耗时，并标出最慢的一段。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：示例域名 course.example.com 必须替换成自己的域名；HTTP/3 需要 UDP 443 与 Alt-Svc 通告，不能只用 TCP 抓包判断。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：执行 `dig +trace course.example.com`，在输出里标出根服务器、TLD 和权威服务器三段，并记录最终 A / AAAA 结果与 TTL。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "DNS 把域名解析成 A（IPv4）或 AAAA（IPv6）地址；CNAME 只是别名，递归解析器负责从根、TLD 到权威服务器逐级查询。",
            "能独立解释「DNS 解析与 IP」的输入、输出和失败条件。",
            "失败时先检查：症状：页面打不开就重启应用。",
            "交付证据：执行 `dig +trace course.example.com`，在输出里标出根服务器、TLD 和权威服务器三段，并记录最终 A / AAAA 结果与 TTL。"
          ],
          "practice": "完成本课验证：执行 `dig +trace course.example.com`，在输出里标出根服务器、TLD 和权威服务器三段，并记录最终 A / AAAA 结果与 TTL。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "network-1-3",
          "title": "1.3 TCP / TLS 建连",
          "minutes": 50,
          "lead": "TCP 用 SYN / SYN-ACK / ACK 三次握手建立双向连接；TLS 在 TCP 之上校验证书链、协商密钥。TLS 1.3 正常握手 1-RTT，会话恢复可以 0-RTT，但 0-RTT 有重放风险。",
          "source": "HTTP 语义标准、MDN、Cloudflare 学习中心与 Wireshark 实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "TCP 用 SYN / SYN-ACK / ACK 三次握手建立双向连接；TLS 在 TCP 之上校验证书链、协商密钥。TLS 1.3 正常握手 1-RTT，会话恢复可以 0-RTT，但 0-RTT 有重放风险。\n\n本课位于本章第 3/5 个口径：上一课是「DNS 解析与 IP」，下一课是「HTTP 请求与响应」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "从地址栏回车到页面出现，至少经过浏览器缓存、DNS、TCP、TLS、HTTP、反向代理和后端七层。任何一层失败都可能显示为“打不开”，所以排障必须先分层取时间，而不是先重启服务。\n\n这一层的典型代价是：只看到“打不开”就重启服务，会把 DNS、TLS、代理和业务错误混在一起；先分层拿时间。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "执行 `openssl s_client -connect course.example.com:443 -servername course.example.com`，记录协议版本、证书 CN/SAN 与证书链层数。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "curl -v https://course.example.com/api/courses?page=1\n# 观察 * 开头的连接过程、> 请求头、< 响应头\ncurl -w \"dns=%{time_namelookup}s connect=%{time_connect}s tls=%{time_appconnect}s ttfb=%{time_starttransfer}s total=%{time_total}s\\n\" -o /dev/null -s https://course.example.com/",
              "output": "* Connected to course.example.com\n> GET /api/courses?page=1 HTTP/2\n< HTTP/2 200\n< content-type: application/json\ndns=0.021s connect=0.034s tls=0.061s ttfb=0.094s total=0.101s",
              "tip": "只看到“打不开”就重启服务，会把 DNS、TLS、代理和业务错误混在一起；先分层拿时间。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：页面打不开就重启应用。检查：先用 curl -w 分层，DNS 失败看解析器，TCP 失败看端口/防火墙，TLS 失败看证书与 SNI，HTTP 5xx 才看应用。\n\n• 症状：看到 304 却以为页面没更新。检查：304 表示缓存副本仍有效，响应没有正文；要确认 ETag/Last-Modified 是否随内容变化。\n\n• 症状：本机 localhost 正常、线上失败。检查：代理、DNS、证书、Host 头和 CDN 缓存键都会在 localhost 被绕过，必须用真实域名复测。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在用户在浏览器打开课程社区页面的一次完整请求里，本章的场景是：从地址栏回车到页面出现，中间至少经过浏览器缓存、DNS、TCP、TLS、HTTP、反向代理和后端服务。先建立完整地图，后面每一课才有位置。\n\n本章要交付的是：用 curl -w 记录一次请求的 DNS、连接、TLS、首字节和总耗时，并标出最慢的一段。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：示例域名 course.example.com 必须替换成自己的域名；HTTP/3 需要 UDP 443 与 Alt-Svc 通告，不能只用 TCP 抓包判断。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：执行 `openssl s_client -connect course.example.com:443 -servername course.example.com`，记录协议版本、证书 CN/SAN 与证书链层数。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "TCP 用 SYN / SYN-ACK / ACK 三次握手建立双向连接；TLS 在 TCP 之上校验证书链、协商密钥。",
            "能独立解释「TCP / TLS 建连」的输入、输出和失败条件。",
            "失败时先检查：症状：页面打不开就重启应用。",
            "交付证据：执行 `openssl s_client -connect course.example.com:443 -servername course.example.com`，记录协议版本、证书 CN/SAN 与证书链层数。"
          ],
          "practice": "完成本课验证：执行 `openssl s_client -connect course.example.com:443 -servername course.example.com`，记录协议版本、证书 CN/SAN 与证书链层数。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "network-1-4",
          "title": "1.4 HTTP 请求与响应",
          "minutes": 40,
          "lead": "HTTP 请求由请求行、头部、空行、可选正文组成；响应由状态行、头部、空行、正文组成。HTTP/2 把报文改成二进制帧并多路复用，HTTP/3 进一步把传输层换成 QUIC/UDP。",
          "source": "HTTP 语义标准、MDN、Cloudflare 学习中心与 Wireshark 实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "HTTP 请求由请求行、头部、空行、可选正文组成；响应由状态行、头部、空行、正文组成。HTTP/2 把报文改成二进制帧并多路复用，HTTP/3 进一步把传输层换成 QUIC/UDP。\n\n本课位于本章第 4/5 个口径：上一课是「TCP / TLS 建连」，下一课是「服务端处理与回包」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "从地址栏回车到页面出现，至少经过浏览器缓存、DNS、TCP、TLS、HTTP、反向代理和后端七层。任何一层失败都可能显示为“打不开”，所以排障必须先分层取时间，而不是先重启服务。\n\n这一层的典型代价是：只看到“打不开”就重启服务，会把 DNS、TLS、代理和业务错误混在一起；先分层拿时间。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "执行 `curl -v -H \"Accept: application/json\" https://course.example.com/api/courses`，抄下请求行、Host、Accept、Content-Type 和响应状态行。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "curl -v https://course.example.com/api/courses?page=1\n# 观察 * 开头的连接过程、> 请求头、< 响应头\ncurl -w \"dns=%{time_namelookup}s connect=%{time_connect}s tls=%{time_appconnect}s ttfb=%{time_starttransfer}s total=%{time_total}s\\n\" -o /dev/null -s https://course.example.com/",
              "output": "* Connected to course.example.com\n> GET /api/courses?page=1 HTTP/2\n< HTTP/2 200\n< content-type: application/json\ndns=0.021s connect=0.034s tls=0.061s ttfb=0.094s total=0.101s",
              "tip": "只看到“打不开”就重启服务，会把 DNS、TLS、代理和业务错误混在一起；先分层拿时间。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：页面打不开就重启应用。检查：先用 curl -w 分层，DNS 失败看解析器，TCP 失败看端口/防火墙，TLS 失败看证书与 SNI，HTTP 5xx 才看应用。\n\n• 症状：看到 304 却以为页面没更新。检查：304 表示缓存副本仍有效，响应没有正文；要确认 ETag/Last-Modified 是否随内容变化。\n\n• 症状：本机 localhost 正常、线上失败。检查：代理、DNS、证书、Host 头和 CDN 缓存键都会在 localhost 被绕过，必须用真实域名复测。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在用户在浏览器打开课程社区页面的一次完整请求里，本章的场景是：从地址栏回车到页面出现，中间至少经过浏览器缓存、DNS、TCP、TLS、HTTP、反向代理和后端服务。先建立完整地图，后面每一课才有位置。\n\n本章要交付的是：用 curl -w 记录一次请求的 DNS、连接、TLS、首字节和总耗时，并标出最慢的一段。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：示例域名 course.example.com 必须替换成自己的域名；HTTP/3 需要 UDP 443 与 Alt-Svc 通告，不能只用 TCP 抓包判断。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：执行 `curl -v -H \"Accept: application/json\" https://course.example.com/api/courses`，抄下请求行、Host、Accept、Content-Type 和响应状态行。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "HTTP 请求由请求行、头部、空行、可选正文组成；响应由状态行、头部、空行、正文组成。",
            "能独立解释「HTTP 请求与响应」的输入、输出和失败条件。",
            "失败时先检查：症状：页面打不开就重启应用。",
            "交付证据：执行 `curl -v -H \"Accept: application/json\" https://course.example.com/api/courses`，抄下请求行、Host、Accept、Content-Type 和响应状态行。"
          ],
          "practice": "完成本课验证：执行 `curl -v -H \"Accept: application/json\" https://course.example.com/api/courses`，抄下请求行、Host、Accept、Content-Type 和响应状态行。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "network-1-5",
          "title": "1.5 服务端处理与回包",
          "minutes": 45,
          "lead": "服务端收到请求后通常经过反向代理、应用服务、数据库或缓存，再把响应沿原链路回传。代理可能缓冲、压缩、改写头部，所以“应用日志正常”不等于“客户端收到的字节正常”。",
          "source": "HTTP 语义标准、MDN、Cloudflare 学习中心与 Wireshark 实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "服务端收到请求后通常经过反向代理、应用服务、数据库或缓存，再把响应沿原链路回传。代理可能缓冲、压缩、改写头部，所以“应用日志正常”不等于“客户端收到的字节正常”。\n\n本课位于本章第 5/5 个口径：上一课是「HTTP 请求与响应」，下一课是「下一章的综合任务」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "从地址栏回车到页面出现，至少经过浏览器缓存、DNS、TCP、TLS、HTTP、反向代理和后端七层。任何一层失败都可能显示为“打不开”，所以排障必须先分层取时间，而不是先重启服务。\n\n这一层的典型代价是：只看到“打不开”就重启服务，会把 DNS、TLS、代理和业务错误混在一起；先分层拿时间。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "执行 `curl -w \"dns=%{time_namelookup} connect=%{time_connect} tls=%{time_appconnect} ttfb=%{time_starttransfer} total=%{time_total}\\n\" -o /dev/null -s https://course.example.com/`，指出最慢的一段。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "curl -v https://course.example.com/api/courses?page=1\n# 观察 * 开头的连接过程、> 请求头、< 响应头\ncurl -w \"dns=%{time_namelookup}s connect=%{time_connect}s tls=%{time_appconnect}s ttfb=%{time_starttransfer}s total=%{time_total}s\\n\" -o /dev/null -s https://course.example.com/",
              "output": "* Connected to course.example.com\n> GET /api/courses?page=1 HTTP/2\n< HTTP/2 200\n< content-type: application/json\ndns=0.021s connect=0.034s tls=0.061s ttfb=0.094s total=0.101s",
              "tip": "只看到“打不开”就重启服务，会把 DNS、TLS、代理和业务错误混在一起；先分层拿时间。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：页面打不开就重启应用。检查：先用 curl -w 分层，DNS 失败看解析器，TCP 失败看端口/防火墙，TLS 失败看证书与 SNI，HTTP 5xx 才看应用。\n\n• 症状：看到 304 却以为页面没更新。检查：304 表示缓存副本仍有效，响应没有正文；要确认 ETag/Last-Modified 是否随内容变化。\n\n• 症状：本机 localhost 正常、线上失败。检查：代理、DNS、证书、Host 头和 CDN 缓存键都会在 localhost 被绕过，必须用真实域名复测。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在用户在浏览器打开课程社区页面的一次完整请求里，本章的场景是：从地址栏回车到页面出现，中间至少经过浏览器缓存、DNS、TCP、TLS、HTTP、反向代理和后端服务。先建立完整地图，后面每一课才有位置。\n\n本章要交付的是：用 curl -w 记录一次请求的 DNS、连接、TLS、首字节和总耗时，并标出最慢的一段。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：示例域名 course.example.com 必须替换成自己的域名；HTTP/3 需要 UDP 443 与 Alt-Svc 通告，不能只用 TCP 抓包判断。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：执行 `curl -w \"dns=%{time_namelookup} connect=%{time_connect} tls=%{time_appconnect} ttfb=%{time_starttransfer} total=%{time_total}\\n\" -o /dev/null -s https://course.example.com/`，指出最慢的一段。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "服务端收到请求后通常经过反向代理、应用服务、数据库或缓存，再把响应沿原链路回传。",
            "能独立解释「服务端处理与回包」的输入、输出和失败条件。",
            "失败时先检查：症状：页面打不开就重启应用。",
            "交付证据：执行 `curl -w \"dns=%{time_namelookup} connect=%{time_connect} tls=%{time_appconnect} ttfb=%{time_starttransfer} total=%{time_total}\\n\" -o /dev/null -s https://course.example.com/`，指出最慢的一段。"
          ],
          "practice": "完成本课验证：执行 `curl -w \"dns=%{time_namelookup} connect=%{time_connect} tls=%{time_appconnect} ttfb=%{time_starttransfer} total=%{time_total}\\n\" -o /dev/null -s https://course.example.com/`，指出最慢的一段。 把命令、输出和失败提示写进 README 或测试。"
        }
      ],
      "precision": {
        "thesis": "从地址栏回车到页面出现，至少经过浏览器缓存、DNS、TCP、TLS、HTTP、反向代理和后端七层。任何一层失败都可能显示为“打不开”，所以排障必须先分层取时间，而不是先重启服务。",
        "goals": [
          "能解释本章核心：从地址栏回车到页面出现，至少经过浏览器缓存、DNS、TCP、TLS、HTTP、反向代理和后端七层。",
          "能跑通最小验证：在 DevTools 打开 Network，勾选 Disable cache，刷新同一页面两次，记录 Size 列的 from disk cache、304 与完整 200 三种情况，并写出各…",
          "能定位一类失败：先用 curl -w 分层，DNS 失败看解析器，TCP 失败看端口/防火墙，TLS 失败看证书与 SNI，HTTP 5xx 才看应用。",
          "能交付章节产物：用 curl -w 记录一次请求的 DNS、连接、TLS、首字节和总耗时，并标出最慢的一段。"
        ],
        "rules": [
          "浏览器缓存分强缓存和协商缓存：强缓存命中时浏览器根本不发请求，协商缓存会带 If-None-Match / If-Modified-Since 回源，服务器返回 304 才复用本地副本。",
          "DNS 把域名解析成 A（IPv4）或 AAAA（IPv6）地址；CNAME 只是别名，递归解析器负责从根、TLD 到权威服务器逐级查询。",
          "TCP 用 SYN / SYN-ACK / ACK 三次握手建立双向连接；TLS 在 TCP 之上校验证书链、协商密钥。",
          "HTTP 请求由请求行、头部、空行、可选正文组成；响应由状态行、头部、空行、正文组成。"
        ],
        "errors": [
          "症状：页面打不开就重启应用。检查：先用 curl -w 分层，DNS 失败看解析器，TCP 失败看端口/防火墙，TLS 失败看证书与 SNI，HTTP 5xx 才看应用。",
          "症状：看到 304 却以为页面没更新。检查：304 表示缓存副本仍有效，响应没有正文；要确认 ETag/Last-Modified 是否随内容变化。",
          "症状：本机 localhost 正常、线上失败。检查：代理、DNS、证书、Host 头和 CDN 缓存键都会在 localhost 被绕过，必须用真实域名复测。"
        ],
        "boundary": "示例域名 course.example.com 必须替换成自己的域名；HTTP/3 需要 UDP 443 与 Alt-Svc 通告，不能只用 TCP 抓包判断。",
        "code": "",
        "output": "",
        "lang": ""
      }
    },
    {
      "id": "network-ch02",
      "part": 1,
      "number": 2,
      "title": "DNS、域名与解析",
      "summary": "DNS 把域名翻译成 IP，但缓存、TTL、CNAME 和权威服务器会让“刚改完为什么没生效”变成常见问题。",
      "goals": [
        "能解释本章核心：DNS 是一个带 TTL 的分布式缓存系统：记录类型决定语义，递归解析器负责代查，权威服务器持有真相。",
        "能跑通最小验证：执行 `dig A course.example.com +short` 与 `dig AAAA course.example.com +short`，记录两条结果；",
        "能定位一类失败：本地缓存、递归缓存、浏览器 DNS 缓存都按旧 TTL 存活，先用 dig 看剩余 TTL。",
        "能交付章节产物：用 dig 查一条域名的 A、CNAME 和 TTL，并解释为什么另一台机器可能还解析到旧 IP。"
      ],
      "source": "HTTP 语义标准、MDN、Cloudflare 学习中心与 Wireshark 实践",
      "lessons": [
        {
          "id": "network-2-1",
          "title": "2.1 A / AAAA / CNAME / TXT",
          "minutes": 40,
          "lead": "A 记录返回 IPv4，AAAA 返回 IPv6，CNAME 把一个名字指向另一个名字，TXT 常用于域名验证、SPF/DKIM。CNAME 不能和 MX、SOA 等记录随意共存在同一个名字上。",
          "source": "HTTP 语义标准、MDN、Cloudflare 学习中心与 Wireshark 实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "A 记录返回 IPv4，AAAA 返回 IPv6，CNAME 把一个名字指向另一个名字，TXT 常用于域名验证、SPF/DKIM。CNAME 不能和 MX、SOA 等记录随意共存在同一个名字上。\n\n本课位于本章第 1/5 个口径：上一课是「上一章的验收」，下一课是「递归查询与权威服务器」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "DNS 是一个带 TTL 的分布式缓存系统：记录类型决定语义，递归解析器负责代查，权威服务器持有真相。改记录、查记录、排解析问题，必须分别看这三层。\n\n这一层的典型代价是：改 DNS 后用浏览器“感觉好了”不算验证；用 dig 看权威答案和 TTL，别忽略本地缓存。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "执行 `dig A course.example.com +short` 与 `dig AAAA course.example.com +short`，记录两条结果；如果没有 AAAA，说明当前只配了 IPv4。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "dig course.example.com A +short\ndig course.example.com CNAME +short\ndig @8.8.8.8 course.example.com A +noall +answer\ncat /etc/hosts | grep course",
              "output": "203.0.113.24\ncdn-edge.example.net.\ncourse.example.com. 300 IN A 203.0.113.24\n# 本地 hosts 没有覆盖",
              "tip": "改 DNS 后用浏览器“感觉好了”不算验证；用 dig 看权威答案和 TTL，别忽略本地缓存。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：改完 DNS 立即访问仍到旧站。检查：本地缓存、递归缓存、浏览器 DNS 缓存都按旧 TTL 存活，先用 dig 看剩余 TTL。\n\n• 症状：CNAME 配到根域后部分记录失效。检查：根域通常已有 SOA/NS，不能随便加 CNAME；把别名放到子域。\n\n• 症状：只有 IPv6 客户端打不开。检查：是否只配了 A 记录；用 AAAA 查询和 IPv6 网络分别复测。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在用户在浏览器打开课程社区页面的一次完整请求里，本章的场景是：DNS 把域名翻译成 IP，但缓存、TTL、CNAME 和权威服务器会让“刚改完为什么没生效”变成常见问题。\n\n本章要交付的是：用 dig 查一条域名的 A、CNAME 和 TTL，并解释为什么另一台机器可能还解析到旧 IP。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：TTL 单位是秒；dig 显示的 TTL 是缓存剩余时间，不等于你最初设置的值；不同解析器可能返回不同 CDN 节点。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：执行 `dig A course.example.com +short` 与 `dig AAAA course.example.com +short`，记录两条结果；如果没有 AAAA，说明当前只配了 IPv4。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "A 记录返回 IPv4，AAAA 返回 IPv6，CNAME 把一个名字指向另一个名字，TXT 常用于域名验证、SPF/DKIM。",
            "能独立解释「A / AAAA / CNAME / TXT」的输入、输出和失败条件。",
            "失败时先检查：症状：改完 DNS 立即访问仍到旧站。",
            "交付证据：执行 `dig A course.example.com +short` 与 `dig AAAA course.example.com +short`，记录两条结果；如果没有 AAAA，说明当前只配了 IPv4。"
          ],
          "practice": "完成本课验证：执行 `dig A course.example.com +short` 与 `dig AAAA course.example.com +short`，记录两条结果；如果没有 AAAA，说明当前只配了 IPv4。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "network-2-2",
          "title": "2.2 递归查询与权威服务器",
          "minutes": 45,
          "lead": "递归解析器（如 1.1.1.1、8.8.8.8）替客户端逐级查询，权威服务器只回答自己负责的区。dig 返回的 ra 标志表示递归可用，aa 标志表示这是权威回答。",
          "source": "HTTP 语义标准、MDN、Cloudflare 学习中心与 Wireshark 实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "递归解析器（如 1.1.1.1、8.8.8.8）替客户端逐级查询，权威服务器只回答自己负责的区。dig 返回的 ra 标志表示递归可用，aa 标志表示这是权威回答。\n\n本课位于本章第 2/5 个口径：上一课是「A / AAAA / CNAME / TXT」，下一课是「TTL 与缓存传播」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "DNS 是一个带 TTL 的分布式缓存系统：记录类型决定语义，递归解析器负责代查，权威服务器持有真相。改记录、查记录、排解析问题，必须分别看这三层。\n\n这一层的典型代价是：改 DNS 后用浏览器“感觉好了”不算验证；用 dig 看权威答案和 TTL，别忽略本地缓存。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "执行 `dig +trace course.example.com`，标出根、TLD、权威三段，并记录每一段返回的 NS 名称。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "dig course.example.com A +short\ndig course.example.com CNAME +short\ndig @8.8.8.8 course.example.com A +noall +answer\ncat /etc/hosts | grep course",
              "output": "203.0.113.24\ncdn-edge.example.net.\ncourse.example.com. 300 IN A 203.0.113.24\n# 本地 hosts 没有覆盖",
              "tip": "改 DNS 后用浏览器“感觉好了”不算验证；用 dig 看权威答案和 TTL，别忽略本地缓存。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：改完 DNS 立即访问仍到旧站。检查：本地缓存、递归缓存、浏览器 DNS 缓存都按旧 TTL 存活，先用 dig 看剩余 TTL。\n\n• 症状：CNAME 配到根域后部分记录失效。检查：根域通常已有 SOA/NS，不能随便加 CNAME；把别名放到子域。\n\n• 症状：只有 IPv6 客户端打不开。检查：是否只配了 A 记录；用 AAAA 查询和 IPv6 网络分别复测。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在用户在浏览器打开课程社区页面的一次完整请求里，本章的场景是：DNS 把域名翻译成 IP，但缓存、TTL、CNAME 和权威服务器会让“刚改完为什么没生效”变成常见问题。\n\n本章要交付的是：用 dig 查一条域名的 A、CNAME 和 TTL，并解释为什么另一台机器可能还解析到旧 IP。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：TTL 单位是秒；dig 显示的 TTL 是缓存剩余时间，不等于你最初设置的值；不同解析器可能返回不同 CDN 节点。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：执行 `dig +trace course.example.com`，标出根、TLD、权威三段，并记录每一段返回的 NS 名称。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "递归解析器（如 1.1.1.1、8.8.8.8）替客户端逐级查询，权威服务器只回答自己负责的区。",
            "能独立解释「递归查询与权威服务器」的输入、输出和失败条件。",
            "失败时先检查：症状：改完 DNS 立即访问仍到旧站。",
            "交付证据：执行 `dig +trace course.example.com`，标出根、TLD、权威三段，并记录每一段返回的 NS 名称。"
          ],
          "practice": "完成本课验证：执行 `dig +trace course.example.com`，标出根、TLD、权威三段，并记录每一段返回的 NS 名称。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "network-2-3",
          "title": "2.3 TTL 与缓存传播",
          "minutes": 50,
          "lead": "TTL 决定解析结果在递归缓存里活多久。准备切流量时，应先提前把旧记录的 TTL 调低，等旧 TTL 过期后再切换，否则旧地址还会被缓存一段时间。",
          "source": "HTTP 语义标准、MDN、Cloudflare 学习中心与 Wireshark 实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "TTL 决定解析结果在递归缓存里活多久。准备切流量时，应先提前把旧记录的 TTL 调低，等旧 TTL 过期后再切换，否则旧地址还会被缓存一段时间。\n\n本课位于本章第 3/5 个口径：上一课是「递归查询与权威服务器」，下一课是「hosts 与本地覆盖」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "DNS 是一个带 TTL 的分布式缓存系统：记录类型决定语义，递归解析器负责代查，权威服务器持有真相。改记录、查记录、排解析问题，必须分别看这三层。\n\n这一层的典型代价是：改 DNS 后用浏览器“感觉好了”不算验证；用 dig 看权威答案和 TTL，别忽略本地缓存。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "执行 `dig course.example.com`，找到 ANSWER SECTION 的 TTL；把测试域名 TTL 改成 60 秒后重新查询，确认缓存剩余时间在下降。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "dig course.example.com A +short\ndig course.example.com CNAME +short\ndig @8.8.8.8 course.example.com A +noall +answer\ncat /etc/hosts | grep course",
              "output": "203.0.113.24\ncdn-edge.example.net.\ncourse.example.com. 300 IN A 203.0.113.24\n# 本地 hosts 没有覆盖",
              "tip": "改 DNS 后用浏览器“感觉好了”不算验证；用 dig 看权威答案和 TTL，别忽略本地缓存。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：改完 DNS 立即访问仍到旧站。检查：本地缓存、递归缓存、浏览器 DNS 缓存都按旧 TTL 存活，先用 dig 看剩余 TTL。\n\n• 症状：CNAME 配到根域后部分记录失效。检查：根域通常已有 SOA/NS，不能随便加 CNAME；把别名放到子域。\n\n• 症状：只有 IPv6 客户端打不开。检查：是否只配了 A 记录；用 AAAA 查询和 IPv6 网络分别复测。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在用户在浏览器打开课程社区页面的一次完整请求里，本章的场景是：DNS 把域名翻译成 IP，但缓存、TTL、CNAME 和权威服务器会让“刚改完为什么没生效”变成常见问题。\n\n本章要交付的是：用 dig 查一条域名的 A、CNAME 和 TTL，并解释为什么另一台机器可能还解析到旧 IP。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：TTL 单位是秒；dig 显示的 TTL 是缓存剩余时间，不等于你最初设置的值；不同解析器可能返回不同 CDN 节点。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：执行 `dig course.example.com`，找到 ANSWER SECTION 的 TTL；把测试域名 TTL 改成 60 秒后重新查询，确认缓存剩余时间在下降。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "TTL 决定解析结果在递归缓存里活多久。",
            "能独立解释「TTL 与缓存传播」的输入、输出和失败条件。",
            "失败时先检查：症状：改完 DNS 立即访问仍到旧站。",
            "交付证据：执行 `dig course.example.com`，找到 ANSWER SECTION 的 TTL；把测试域名 TTL 改成 60 秒后重新查询，确认缓存剩余时间在下降。"
          ],
          "practice": "完成本课验证：执行 `dig course.example.com`，找到 ANSWER SECTION 的 TTL；把测试域名 TTL 改成 60 秒后重新查询，确认缓存剩余时间在下降。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "network-2-4",
          "title": "2.4 hosts 与本地覆盖",
          "minutes": 40,
          "lead": "hosts 文件可以在本机覆盖 DNS，优先级由 nsswitch.conf 的 hosts 行决定；它只影响本机，不会改变线上解析，也不能用来验证 CDN 调度。",
          "source": "HTTP 语义标准、MDN、Cloudflare 学习中心与 Wireshark 实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "hosts 文件可以在本机覆盖 DNS，优先级由 nsswitch.conf 的 hosts 行决定；它只影响本机，不会改变线上解析，也不能用来验证 CDN 调度。\n\n本课位于本章第 4/5 个口径：上一课是「TTL 与缓存传播」，下一课是「dig / nslookup 排障」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "DNS 是一个带 TTL 的分布式缓存系统：记录类型决定语义，递归解析器负责代查，权威服务器持有真相。改记录、查记录、排解析问题，必须分别看这三层。\n\n这一层的典型代价是：改 DNS 后用浏览器“感觉好了”不算验证；用 dig 看权威答案和 TTL，别忽略本地缓存。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "执行 `getent hosts course.example.com`，再临时在 `/etc/hosts` 加一条测试记录，确认本机解析是否被覆盖；测试后删除。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "dig course.example.com A +short\ndig course.example.com CNAME +short\ndig @8.8.8.8 course.example.com A +noall +answer\ncat /etc/hosts | grep course",
              "output": "203.0.113.24\ncdn-edge.example.net.\ncourse.example.com. 300 IN A 203.0.113.24\n# 本地 hosts 没有覆盖",
              "tip": "改 DNS 后用浏览器“感觉好了”不算验证；用 dig 看权威答案和 TTL，别忽略本地缓存。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：改完 DNS 立即访问仍到旧站。检查：本地缓存、递归缓存、浏览器 DNS 缓存都按旧 TTL 存活，先用 dig 看剩余 TTL。\n\n• 症状：CNAME 配到根域后部分记录失效。检查：根域通常已有 SOA/NS，不能随便加 CNAME；把别名放到子域。\n\n• 症状：只有 IPv6 客户端打不开。检查：是否只配了 A 记录；用 AAAA 查询和 IPv6 网络分别复测。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在用户在浏览器打开课程社区页面的一次完整请求里，本章的场景是：DNS 把域名翻译成 IP，但缓存、TTL、CNAME 和权威服务器会让“刚改完为什么没生效”变成常见问题。\n\n本章要交付的是：用 dig 查一条域名的 A、CNAME 和 TTL，并解释为什么另一台机器可能还解析到旧 IP。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：TTL 单位是秒；dig 显示的 TTL 是缓存剩余时间，不等于你最初设置的值；不同解析器可能返回不同 CDN 节点。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：执行 `getent hosts course.example.com`，再临时在 `/etc/hosts` 加一条测试记录，确认本机解析是否被覆盖；测试后删除。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "hosts 文件可以在本机覆盖 DNS，优先级由 nsswitch.conf 的 hosts 行决定；它只影响本机，不会改变线上解析，也不能用来验证 CDN 调度。",
            "能独立解释「hosts 与本地覆盖」的输入、输出和失败条件。",
            "失败时先检查：症状：改完 DNS 立即访问仍到旧站。",
            "交付证据：执行 `getent hosts course.example.com`，再临时在 `/etc/hosts` 加一条测试记录，确认本机解析是否被覆盖；测试后删除。"
          ],
          "practice": "完成本课验证：执行 `getent hosts course.example.com`，再临时在 `/etc/hosts` 加一条测试记录，确认本机解析是否被覆盖；测试后删除。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "network-2-5",
          "title": "2.5 dig / nslookup 排障",
          "minutes": 45,
          "lead": "dig +trace 展示从根到权威的委派链；dig @server 指定解析器；nslookup 只适合快速看 A/AAAA，不适合看完整委派和 TTL 细节。",
          "source": "HTTP 语义标准、MDN、Cloudflare 学习中心与 Wireshark 实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "dig +trace 展示从根到权威的委派链；dig @server 指定解析器；nslookup 只适合快速看 A/AAAA，不适合看完整委派和 TTL 细节。\n\n本课位于本章第 5/5 个口径：上一课是「hosts 与本地覆盖」，下一课是「下一章的综合任务」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "DNS 是一个带 TTL 的分布式缓存系统：记录类型决定语义，递归解析器负责代查，权威服务器持有真相。改记录、查记录、排解析问题，必须分别看这三层。\n\n这一层的典型代价是：改 DNS 后用浏览器“感觉好了”不算验证；用 dig 看权威答案和 TTL，别忽略本地缓存。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "分别执行 `dig @1.1.1.1 course.example.com` 与默认 `dig course.example.com`，比较 ANSWER 与 TTL，判断是否存在解析器差异。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "dig course.example.com A +short\ndig course.example.com CNAME +short\ndig @8.8.8.8 course.example.com A +noall +answer\ncat /etc/hosts | grep course",
              "output": "203.0.113.24\ncdn-edge.example.net.\ncourse.example.com. 300 IN A 203.0.113.24\n# 本地 hosts 没有覆盖",
              "tip": "改 DNS 后用浏览器“感觉好了”不算验证；用 dig 看权威答案和 TTL，别忽略本地缓存。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：改完 DNS 立即访问仍到旧站。检查：本地缓存、递归缓存、浏览器 DNS 缓存都按旧 TTL 存活，先用 dig 看剩余 TTL。\n\n• 症状：CNAME 配到根域后部分记录失效。检查：根域通常已有 SOA/NS，不能随便加 CNAME；把别名放到子域。\n\n• 症状：只有 IPv6 客户端打不开。检查：是否只配了 A 记录；用 AAAA 查询和 IPv6 网络分别复测。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在用户在浏览器打开课程社区页面的一次完整请求里，本章的场景是：DNS 把域名翻译成 IP，但缓存、TTL、CNAME 和权威服务器会让“刚改完为什么没生效”变成常见问题。\n\n本章要交付的是：用 dig 查一条域名的 A、CNAME 和 TTL，并解释为什么另一台机器可能还解析到旧 IP。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：TTL 单位是秒；dig 显示的 TTL 是缓存剩余时间，不等于你最初设置的值；不同解析器可能返回不同 CDN 节点。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：分别执行 `dig @1.1.1.1 course.example.com` 与默认 `dig course.example.com`，比较 ANSWER 与 TTL，判断是否存在解析器差异。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "dig +trace 展示从根到权威的委派链；dig @server 指定解析器；nslookup 只适合快速看 A/AAAA，不适合看完整委派和 TTL 细节。",
            "能独立解释「dig / nslookup 排障」的输入、输出和失败条件。",
            "失败时先检查：症状：改完 DNS 立即访问仍到旧站。",
            "交付证据：分别执行 `dig @1.1.1.1 course.example.com` 与默认 `dig course.example.com`，比较 ANSWER 与 TTL，判断是否存在解析器差异。"
          ],
          "practice": "完成本课验证：分别执行 `dig @1.1.1.1 course.example.com` 与默认 `dig course.example.com`，比较 ANSWER 与 TTL，判断是否存在解析器差异。 把命令、输出和失败提示写进 README 或测试。"
        }
      ],
      "precision": {
        "thesis": "DNS 是一个带 TTL 的分布式缓存系统：记录类型决定语义，递归解析器负责代查，权威服务器持有真相。改记录、查记录、排解析问题，必须分别看这三层。",
        "goals": [
          "能解释本章核心：DNS 是一个带 TTL 的分布式缓存系统：记录类型决定语义，递归解析器负责代查，权威服务器持有真相。",
          "能跑通最小验证：执行 `dig A course.example.com +short` 与 `dig AAAA course.example.com +short`，记录两条结果；",
          "能定位一类失败：本地缓存、递归缓存、浏览器 DNS 缓存都按旧 TTL 存活，先用 dig 看剩余 TTL。",
          "能交付章节产物：用 dig 查一条域名的 A、CNAME 和 TTL，并解释为什么另一台机器可能还解析到旧 IP。"
        ],
        "rules": [
          "A 记录返回 IPv4，AAAA 返回 IPv6，CNAME 把一个名字指向另一个名字，TXT 常用于域名验证、SPF/DKIM。",
          "递归解析器（如 1.1.1.1、8.8.8.8）替客户端逐级查询，权威服务器只回答自己负责的区。",
          "TTL 决定解析结果在递归缓存里活多久。",
          "hosts 文件可以在本机覆盖 DNS，优先级由 nsswitch.conf 的 hosts 行决定；它只影响本机，不会改变线上解析，也不能用来验证 CDN 调度。"
        ],
        "errors": [
          "症状：改完 DNS 立即访问仍到旧站。检查：本地缓存、递归缓存、浏览器 DNS 缓存都按旧 TTL 存活，先用 dig 看剩余 TTL。",
          "症状：CNAME 配到根域后部分记录失效。检查：根域通常已有 SOA/NS，不能随便加 CNAME；把别名放到子域。",
          "症状：只有 IPv6 客户端打不开。检查：是否只配了 A 记录；用 AAAA 查询和 IPv6 网络分别复测。"
        ],
        "boundary": "TTL 单位是秒；dig 显示的 TTL 是缓存剩余时间，不等于你最初设置的值；不同解析器可能返回不同 CDN 节点。",
        "code": "",
        "output": "",
        "lang": ""
      }
    },
    {
      "id": "network-ch03",
      "part": 2,
      "number": 3,
      "title": "TCP、UDP 与端口",
      "summary": "HTTP 建立在 TCP 之上，实时和音视频又可能走 UDP。理解握手、端口和连接状态，才能看懂“连接被拒绝”和“连接超时”的区别。",
      "goals": [
        "能解释本章核心：TCP 提供可靠、有序、面向连接的字节流，UDP 只提供无连接的数据报。",
        "能跑通最小验证：对一个本地服务执行 `ss -lntp | grep 8080`，确认监听地址是 0.0.0.0 还是 127.0.0.1；再从另一台机器 telnet 该端口。",
        "能定位一类失败：目标端口没有进程监听，或监听在 127.0.0.1；先用 ss 看监听地址。",
        "能交付章节产物：用 ss 找到本机 8080 的监听进程，并解释一次“连接被拒绝”应该先查哪一层。"
      ],
      "source": "HTTP 语义标准、MDN、Cloudflare 学习中心与 Wireshark 实践",
      "lessons": [
        {
          "id": "network-3-1",
          "title": "3.1 三次握手与四次挥手",
          "minutes": 40,
          "lead": "三次握手是 SYN、SYN-ACK、ACK；四次挥手是双方各自 FIN 与 ACK。握手失败通常是端口没监听、防火墙丢包或 backlog 满，不是“应用代码慢”。",
          "source": "HTTP 语义标准、MDN、Cloudflare 学习中心与 Wireshark 实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "三次握手是 SYN、SYN-ACK、ACK；四次挥手是双方各自 FIN 与 ACK。握手失败通常是端口没监听、防火墙丢包或 backlog 满，不是“应用代码慢”。\n\n本课位于本章第 1/5 个口径：上一课是「上一章的验收」，下一课是「端口与服务监听」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "TCP 提供可靠、有序、面向连接的字节流，UDP 只提供无连接的数据报。端口标识服务，TIME_WAIT 保护旧连接不被新连接的迟到包污染。\n\n这一层的典型代价是：Connection refused 通常是端口没人监听；Connection timed out 更像网络/防火墙丢包，别混为一谈。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "对一个本地服务执行 `ss -lntp | grep 8080`，确认监听地址是 0.0.0.0 还是 127.0.0.1；再从另一台机器 telnet 该端口。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "ss -ltnp | grep -E ':(80|443|8080)'\nss -tan state time-wait | head\nnc -vz course.example.com 443\ncurl --http1.1 -v https://course.example.com/ 2>&1 | grep -E 'Connected|left intact'\n              ",
              "output": "LISTEN 0 4096 0.0.0.0:443 ... nginx\nLISTEN 0 128 127.0.0.1:8080 ... java\nConnection to course.example.com 443 port [tcp/https] succeeded!",
              "tip": "Connection refused 通常是端口没人监听；Connection timed out 更像网络/防火墙丢包，别混为一谈。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：Connection refused。检查：目标端口没有进程监听，或监听在 127.0.0.1；先用 ss 看监听地址。\n\n• 症状：连接一直挂起后超时。检查：防火墙/安全组丢包、backlog 满或中间代理不可达；用 tcping/curl -v 分层。\n\n• 症状：短连接压测报端口耗尽。检查：TIME_WAIT 堆积；启用连接复用或调整内核参数，不要盲目调大端口范围。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在用户在浏览器打开课程社区页面的一次完整请求里，本章的场景是：HTTP 建立在 TCP 之上，实时和音视频又可能走 UDP。理解握手、端口和连接状态，才能看懂“连接被拒绝”和“连接超时”的区别。\n\n本章要交付的是：用 ss 找到本机 8080 的监听进程，并解释一次“连接被拒绝”应该先查哪一层。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：TIME_WAIT 是正常状态，不是“内存泄漏”；2MSL 随系统实现不同；容器网络的端口映射与宿主机监听地址是两件事。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：对一个本地服务执行 `ss -lntp | grep 8080`，确认监听地址是 0.0.0.0 还是 127.0.0.1；再从另一台机器 telnet 该端口。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "三次握手是 SYN、SYN-ACK、ACK；四次挥手是双方各自 FIN 与 ACK。",
            "能独立解释「三次握手与四次挥手」的输入、输出和失败条件。",
            "失败时先检查：症状：Connection refused。",
            "交付证据：对一个本地服务执行 `ss -lntp | grep 8080`，确认监听地址是 0.0.0.0 还是 127.0.0.1；再从另一台机器 telnet 该端口。"
          ],
          "practice": "完成本课验证：对一个本地服务执行 `ss -lntp | grep 8080`，确认监听地址是 0.0.0.0 还是 127.0.0.1；再从另一台机器 telnet 该端口。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "network-3-2",
          "title": "3.2 端口与服务监听",
          "minutes": 45,
          "lead": "监听 0.0.0.0:8080 表示所有网卡，127.0.0.1:8080 只允许本机；容器里监听 127.0.0.1 会让端口映射失效。",
          "source": "HTTP 语义标准、MDN、Cloudflare 学习中心与 Wireshark 实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "监听 0.0.0.0:8080 表示所有网卡，127.0.0.1:8080 只允许本机；容器里监听 127.0.0.1 会让端口映射失效。\n\n本课位于本章第 2/5 个口径：上一课是「三次握手与四次挥手」，下一课是「TCP 与 UDP 的取舍」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "TCP 提供可靠、有序、面向连接的字节流，UDP 只提供无连接的数据报。端口标识服务，TIME_WAIT 保护旧连接不被新连接的迟到包污染。\n\n这一层的典型代价是：Connection refused 通常是端口没人监听；Connection timed out 更像网络/防火墙丢包，别混为一谈。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "用 `curl -v http://127.0.0.1:8080/health` 观察 `Connected to` 行；把服务停掉再跑一次，记录 Connection refused 与超时的区别。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "ss -ltnp | grep -E ':(80|443|8080)'\nss -tan state time-wait | head\nnc -vz course.example.com 443\ncurl --http1.1 -v https://course.example.com/ 2>&1 | grep -E 'Connected|left intact'\n              ",
              "output": "LISTEN 0 4096 0.0.0.0:443 ... nginx\nLISTEN 0 128 127.0.0.1:8080 ... java\nConnection to course.example.com 443 port [tcp/https] succeeded!",
              "tip": "Connection refused 通常是端口没人监听；Connection timed out 更像网络/防火墙丢包，别混为一谈。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：Connection refused。检查：目标端口没有进程监听，或监听在 127.0.0.1；先用 ss 看监听地址。\n\n• 症状：连接一直挂起后超时。检查：防火墙/安全组丢包、backlog 满或中间代理不可达；用 tcping/curl -v 分层。\n\n• 症状：短连接压测报端口耗尽。检查：TIME_WAIT 堆积；启用连接复用或调整内核参数，不要盲目调大端口范围。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在用户在浏览器打开课程社区页面的一次完整请求里，本章的场景是：HTTP 建立在 TCP 之上，实时和音视频又可能走 UDP。理解握手、端口和连接状态，才能看懂“连接被拒绝”和“连接超时”的区别。\n\n本章要交付的是：用 ss 找到本机 8080 的监听进程，并解释一次“连接被拒绝”应该先查哪一层。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：TIME_WAIT 是正常状态，不是“内存泄漏”；2MSL 随系统实现不同；容器网络的端口映射与宿主机监听地址是两件事。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：用 `curl -v http://127.0.0.1:8080/health` 观察 `Connected to` 行；把服务停掉再跑一次，记录 Connection refused 与超时的区别。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "监听 0.0.0.0:8080 表示所有网卡，127.0.0.1:8080 只允许本机；容器里监听 127.0.0.1 会让端口映射失效。",
            "能独立解释「端口与服务监听」的输入、输出和失败条件。",
            "失败时先检查：症状：Connection refused。",
            "交付证据：用 `curl -v http://127.0.0.1:8080/health` 观察 `Connected to` 行；把服务停掉再跑一次，记录 Connection refused 与超时的区别。"
          ],
          "practice": "完成本课验证：用 `curl -v http://127.0.0.1:8080/health` 观察 `Connected to` 行；把服务停掉再跑一次，记录 Connection refused 与超时的区别。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "network-3-3",
          "title": "3.3 TCP 与 UDP 的取舍",
          "minutes": 50,
          "lead": "TCP 有重传、拥塞控制、按序交付；UDP 延迟低但没有重传和顺序保证，DNS、QUIC、实时音视频都用 UDP，并在应用层补可靠性。",
          "source": "HTTP 语义标准、MDN、Cloudflare 学习中心与 Wireshark 实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "TCP 有重传、拥塞控制、按序交付；UDP 延迟低但没有重传和顺序保证，DNS、QUIC、实时音视频都用 UDP，并在应用层补可靠性。\n\n本课位于本章第 3/5 个口径：上一课是「端口与服务监听」，下一课是「TIME_WAIT 与连接复用」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "TCP 提供可靠、有序、面向连接的字节流，UDP 只提供无连接的数据报。端口标识服务，TIME_WAIT 保护旧连接不被新连接的迟到包污染。\n\n这一层的典型代价是：Connection refused 通常是端口没人监听；Connection timed out 更像网络/防火墙丢包，别混为一谈。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "执行 `ss -tnp state time-wait`，统计本地 TIME_WAIT 数量；再用短连接脚本制造 50 次请求，观察数量变化。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "ss -ltnp | grep -E ':(80|443|8080)'\nss -tan state time-wait | head\nnc -vz course.example.com 443\ncurl --http1.1 -v https://course.example.com/ 2>&1 | grep -E 'Connected|left intact'\n              ",
              "output": "LISTEN 0 4096 0.0.0.0:443 ... nginx\nLISTEN 0 128 127.0.0.1:8080 ... java\nConnection to course.example.com 443 port [tcp/https] succeeded!",
              "tip": "Connection refused 通常是端口没人监听；Connection timed out 更像网络/防火墙丢包，别混为一谈。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：Connection refused。检查：目标端口没有进程监听，或监听在 127.0.0.1；先用 ss 看监听地址。\n\n• 症状：连接一直挂起后超时。检查：防火墙/安全组丢包、backlog 满或中间代理不可达；用 tcping/curl -v 分层。\n\n• 症状：短连接压测报端口耗尽。检查：TIME_WAIT 堆积；启用连接复用或调整内核参数，不要盲目调大端口范围。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在用户在浏览器打开课程社区页面的一次完整请求里，本章的场景是：HTTP 建立在 TCP 之上，实时和音视频又可能走 UDP。理解握手、端口和连接状态，才能看懂“连接被拒绝”和“连接超时”的区别。\n\n本章要交付的是：用 ss 找到本机 8080 的监听进程，并解释一次“连接被拒绝”应该先查哪一层。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：TIME_WAIT 是正常状态，不是“内存泄漏”；2MSL 随系统实现不同；容器网络的端口映射与宿主机监听地址是两件事。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：执行 `ss -tnp state time-wait`，统计本地 TIME_WAIT 数量；再用短连接脚本制造 50 次请求，观察数量变化。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "TCP 有重传、拥塞控制、按序交付；UDP 延迟低但没有重传和顺序保证，DNS、QUIC、实时音视频都用 UDP，并在应用层补可靠性。",
            "能独立解释「TCP 与 UDP 的取舍」的输入、输出和失败条件。",
            "失败时先检查：症状：Connection refused。",
            "交付证据：执行 `ss -tnp state time-wait`，统计本地 TIME_WAIT 数量；再用短连接脚本制造 50 次请求，观察数量变化。"
          ],
          "practice": "完成本课验证：执行 `ss -tnp state time-wait`，统计本地 TIME_WAIT 数量；再用短连接脚本制造 50 次请求，观察数量变化。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "network-3-4",
          "title": "3.4 TIME_WAIT 与连接复用",
          "minutes": 40,
          "lead": "TIME_WAIT 出现在主动关闭方，通常等待 2MSL；大量短连接会占用本地端口，表现为 cannot assign requested address。",
          "source": "HTTP 语义标准、MDN、Cloudflare 学习中心与 Wireshark 实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "TIME_WAIT 出现在主动关闭方，通常等待 2MSL；大量短连接会占用本地端口，表现为 cannot assign requested address。\n\n本课位于本章第 4/5 个口径：上一课是「TCP 与 UDP 的取舍」，下一课是「ss / netstat 看连接」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "TCP 提供可靠、有序、面向连接的字节流，UDP 只提供无连接的数据报。端口标识服务，TIME_WAIT 保护旧连接不被新连接的迟到包污染。\n\n这一层的典型代价是：Connection refused 通常是端口没人监听；Connection timed out 更像网络/防火墙丢包，别混为一谈。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "用 `nc -u` 向一个 UDP 端口发一条消息，确认没有握手；再用 `nc` 走 TCP，比较两者行为。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "ss -ltnp | grep -E ':(80|443|8080)'\nss -tan state time-wait | head\nnc -vz course.example.com 443\ncurl --http1.1 -v https://course.example.com/ 2>&1 | grep -E 'Connected|left intact'\n              ",
              "output": "LISTEN 0 4096 0.0.0.0:443 ... nginx\nLISTEN 0 128 127.0.0.1:8080 ... java\nConnection to course.example.com 443 port [tcp/https] succeeded!",
              "tip": "Connection refused 通常是端口没人监听；Connection timed out 更像网络/防火墙丢包，别混为一谈。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：Connection refused。检查：目标端口没有进程监听，或监听在 127.0.0.1；先用 ss 看监听地址。\n\n• 症状：连接一直挂起后超时。检查：防火墙/安全组丢包、backlog 满或中间代理不可达；用 tcping/curl -v 分层。\n\n• 症状：短连接压测报端口耗尽。检查：TIME_WAIT 堆积；启用连接复用或调整内核参数，不要盲目调大端口范围。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在用户在浏览器打开课程社区页面的一次完整请求里，本章的场景是：HTTP 建立在 TCP 之上，实时和音视频又可能走 UDP。理解握手、端口和连接状态，才能看懂“连接被拒绝”和“连接超时”的区别。\n\n本章要交付的是：用 ss 找到本机 8080 的监听进程，并解释一次“连接被拒绝”应该先查哪一层。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：TIME_WAIT 是正常状态，不是“内存泄漏”；2MSL 随系统实现不同；容器网络的端口映射与宿主机监听地址是两件事。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：用 `nc -u` 向一个 UDP 端口发一条消息，确认没有握手；再用 `nc` 走 TCP，比较两者行为。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "TIME_WAIT 出现在主动关闭方，通常等待 2MSL；大量短连接会占用本地端口，表现为 cannot assign requested address。",
            "能独立解释「TIME_WAIT 与连接复用」的输入、输出和失败条件。",
            "失败时先检查：症状：Connection refused。",
            "交付证据：用 `nc -u` 向一个 UDP 端口发一条消息，确认没有握手；再用 `nc` 走 TCP，比较两者行为。"
          ],
          "practice": "完成本课验证：用 `nc -u` 向一个 UDP 端口发一条消息，确认没有握手；再用 `nc` 走 TCP，比较两者行为。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "network-3-5",
          "title": "3.5 ss / netstat 看连接",
          "minutes": 45,
          "lead": "ss -lntp 看监听，ss -tnp 看已建立连接，ss -tnp state time-wait 看等待状态；netstat 在部分新系统上已被 ss 取代。",
          "source": "HTTP 语义标准、MDN、Cloudflare 学习中心与 Wireshark 实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "ss -lntp 看监听，ss -tnp 看已建立连接，ss -tnp state time-wait 看等待状态；netstat 在部分新系统上已被 ss 取代。\n\n本课位于本章第 5/5 个口径：上一课是「TIME_WAIT 与连接复用」，下一课是「下一章的综合任务」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "TCP 提供可靠、有序、面向连接的字节流，UDP 只提供无连接的数据报。端口标识服务，TIME_WAIT 保护旧连接不被新连接的迟到包污染。\n\n这一层的典型代价是：Connection refused 通常是端口没人监听；Connection timed out 更像网络/防火墙丢包，别混为一谈。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "在容器内执行 `ss -lntp`，确认监听地址；如果只监听 127.0.0.1，修改为 0.0.0.0 后重新映射端口。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "ss -ltnp | grep -E ':(80|443|8080)'\nss -tan state time-wait | head\nnc -vz course.example.com 443\ncurl --http1.1 -v https://course.example.com/ 2>&1 | grep -E 'Connected|left intact'\n              ",
              "output": "LISTEN 0 4096 0.0.0.0:443 ... nginx\nLISTEN 0 128 127.0.0.1:8080 ... java\nConnection to course.example.com 443 port [tcp/https] succeeded!",
              "tip": "Connection refused 通常是端口没人监听；Connection timed out 更像网络/防火墙丢包，别混为一谈。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：Connection refused。检查：目标端口没有进程监听，或监听在 127.0.0.1；先用 ss 看监听地址。\n\n• 症状：连接一直挂起后超时。检查：防火墙/安全组丢包、backlog 满或中间代理不可达；用 tcping/curl -v 分层。\n\n• 症状：短连接压测报端口耗尽。检查：TIME_WAIT 堆积；启用连接复用或调整内核参数，不要盲目调大端口范围。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在用户在浏览器打开课程社区页面的一次完整请求里，本章的场景是：HTTP 建立在 TCP 之上，实时和音视频又可能走 UDP。理解握手、端口和连接状态，才能看懂“连接被拒绝”和“连接超时”的区别。\n\n本章要交付的是：用 ss 找到本机 8080 的监听进程，并解释一次“连接被拒绝”应该先查哪一层。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：TIME_WAIT 是正常状态，不是“内存泄漏”；2MSL 随系统实现不同；容器网络的端口映射与宿主机监听地址是两件事。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：在容器内执行 `ss -lntp`，确认监听地址；如果只监听 127.0.0.1，修改为 0.0.0.0 后重新映射端口。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "ss -lntp 看监听，ss -tnp 看已建立连接，ss -tnp state time-wait 看等待状态；netstat 在部分新系统上已被 ss 取代。",
            "能独立解释「ss / netstat 看连接」的输入、输出和失败条件。",
            "失败时先检查：症状：Connection refused。",
            "交付证据：在容器内执行 `ss -lntp`，确认监听地址；如果只监听 127.0.0.1，修改为 0.0.0.0 后重新映射端口。"
          ],
          "practice": "完成本课验证：在容器内执行 `ss -lntp`，确认监听地址；如果只监听 127.0.0.1，修改为 0.0.0.0 后重新映射端口。 把命令、输出和失败提示写进 README 或测试。"
        }
      ],
      "precision": {
        "thesis": "TCP 提供可靠、有序、面向连接的字节流，UDP 只提供无连接的数据报。端口标识服务，TIME_WAIT 保护旧连接不被新连接的迟到包污染。",
        "goals": [
          "能解释本章核心：TCP 提供可靠、有序、面向连接的字节流，UDP 只提供无连接的数据报。",
          "能跑通最小验证：对一个本地服务执行 `ss -lntp | grep 8080`，确认监听地址是 0.0.0.0 还是 127.0.0.1；再从另一台机器 telnet 该端口。",
          "能定位一类失败：目标端口没有进程监听，或监听在 127.0.0.1；先用 ss 看监听地址。",
          "能交付章节产物：用 ss 找到本机 8080 的监听进程，并解释一次“连接被拒绝”应该先查哪一层。"
        ],
        "rules": [
          "三次握手是 SYN、SYN-ACK、ACK；四次挥手是双方各自 FIN 与 ACK。",
          "监听 0.0.0.0:8080 表示所有网卡，127.0.0.1:8080 只允许本机；容器里监听 127.0.0.1 会让端口映射失效。",
          "TCP 有重传、拥塞控制、按序交付；UDP 延迟低但没有重传和顺序保证，DNS、QUIC、实时音视频都用 UDP，并在应用层补可靠性。",
          "TIME_WAIT 出现在主动关闭方，通常等待 2MSL；大量短连接会占用本地端口，表现为 cannot assign requested address。"
        ],
        "errors": [
          "症状：Connection refused。检查：目标端口没有进程监听，或监听在 127.0.0.1；先用 ss 看监听地址。",
          "症状：连接一直挂起后超时。检查：防火墙/安全组丢包、backlog 满或中间代理不可达；用 tcping/curl -v 分层。",
          "症状：短连接压测报端口耗尽。检查：TIME_WAIT 堆积；启用连接复用或调整内核参数，不要盲目调大端口范围。"
        ],
        "boundary": "TIME_WAIT 是正常状态，不是“内存泄漏”；2MSL 随系统实现不同；容器网络的端口映射与宿主机监听地址是两件事。",
        "code": "",
        "output": "",
        "lang": ""
      }
    },
    {
      "id": "network-ch04",
      "part": 2,
      "number": 4,
      "title": "TLS、HTTPS 与证书",
      "summary": "HTTPS 不只是加个小锁。证书链、SNI、握手和密钥交换决定浏览器是否信任你，也决定中间人能否偷看。",
      "goals": [
        "能解释本章核心：TLS 解决三件事：身份可信、密钥协商、传输加密。",
        "能跑通最小验证：执行 `openssl s_client -connect course.example.com:443 -servername course.example.com -showcerts`，…",
        "能定位一类失败：链是否完整、系统 CA 是否包含根、时间是否正确；不要先加 -k。",
        "能交付章节产物：用 openssl 检查一个 HTTPS 站点的证书主题、签发者、有效期和 SAN，并写出过期后的续期步骤。"
      ],
      "source": "HTTP 语义标准、MDN、Cloudflare 学习中心与 Wireshark 实践",
      "lessons": [
        {
          "id": "network-4-1",
          "title": "4.1 对称加密与非对称加密",
          "minutes": 40,
          "lead": "对称加密用同一把会话密钥加解密，速度快；非对称加密只用于握手阶段协商密钥和签名，不直接加密大段正文。",
          "source": "HTTP 语义标准、MDN、Cloudflare 学习中心与 Wireshark 实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "对称加密用同一把会话密钥加解密，速度快；非对称加密只用于握手阶段协商密钥和签名，不直接加密大段正文。\n\n本课位于本章第 1/5 个口径：上一课是「上一章的验收」，下一课是「证书链与 CA」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "TLS 解决三件事：身份可信、密钥协商、传输加密。证书链、主机名、有效期、SNI 任一不匹配，浏览器都会拒绝，而 curl 的错误信息通常只指向最后一环。\n\n这一层的典型代价是：证书域名不匹配和证书过期是两类错误；先用 openssl 看 subject / SAN / 有效期，再改配置。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "执行 `openssl s_client -connect course.example.com:443 -servername course.example.com -showcerts`，数出证书链层数并记录叶子证书的 SAN。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "openssl s_client -connect course.example.com:443 -servername course.example.com </dev/null 2>/dev/null | openssl x509 -noout -subject -issuer -dates\ncurl -vI https://course.example.com/ 2>&1 | grep -E 'SSL certificate|subject|issuer'",
              "output": "subject=CN = course.example.com\nissuer=C = US, O = Let's Encrypt\nnotBefore=Nov  1 00:00:00 2026 GMT\nnotAfter=Jan 30 23:59:59 2027 GMT",
              "tip": "证书域名不匹配和证书过期是两类错误；先用 openssl 看 subject / SAN / 有效期，再改配置。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：curl 报 certificate verify failed。检查：链是否完整、系统 CA 是否包含根、时间是否正确；不要先加 -k。\n\n• 症状：浏览器正常、Java/curl 失败。检查：浏览器会自动补中间证书，服务端应发送完整链；用 openssl s_client -showcerts 验证。\n\n• 症状：多域名站点返回错误证书。检查：SNI 是否传到后端、默认 server 是否配了正确证书；用 -servername 复测。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在用户在浏览器打开课程社区页面的一次完整请求里，本章的场景是：HTTPS 不只是加个小锁。证书链、SNI、握手和密钥交换决定浏览器是否信任你，也决定中间人能否偷看。\n\n本章要交付的是：用 openssl 检查一个 HTTPS 站点的证书主题、签发者、有效期和 SAN，并写出过期后的续期步骤。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：TLS 1.0/1.1 已被主流浏览器弃用；证书有效期上限与 CA 策略会变化；自签证书只适合本地测试。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：执行 `openssl s_client -connect course.example.com:443 -servername course.example.com -showcerts`，数出证书链层数并记录叶子证书的 SAN。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "对称加密用同一把会话密钥加解密，速度快；非对称加密只用于握手阶段协商密钥和签名，不直接加密大段正文。",
            "能独立解释「对称加密与非对称加密」的输入、输出和失败条件。",
            "失败时先检查：症状：curl 报 certificate verify failed。",
            "交付证据：执行 `openssl s_client -connect course.example.com:443 -servername course.example.com -showcerts`，数出证书链层数并记录叶子证书的 SAN。"
          ],
          "practice": "完成本课验证：执行 `openssl s_client -connect course.example.com:443 -servername course.example.com -showcerts`，数出证书链层数并记录叶子证书的 SAN。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "network-4-2",
          "title": "4.2 证书链与 CA",
          "minutes": 45,
          "lead": "证书链是叶子证书 → 中间 CA → 根 CA；浏览器信任根，服务器必须发送中间证书。缺中间证书时，桌面浏览器可能补全，curl/Java 客户端却会失败。",
          "source": "HTTP 语义标准、MDN、Cloudflare 学习中心与 Wireshark 实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "证书链是叶子证书 → 中间 CA → 根 CA；浏览器信任根，服务器必须发送中间证书。缺中间证书时，桌面浏览器可能补全，curl/Java 客户端却会失败。\n\n本课位于本章第 2/5 个口径：上一课是「对称加密与非对称加密」，下一课是「SNI 与多域名」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "TLS 解决三件事：身份可信、密钥协商、传输加密。证书链、主机名、有效期、SNI 任一不匹配，浏览器都会拒绝，而 curl 的错误信息通常只指向最后一环。\n\n这一层的典型代价是：证书域名不匹配和证书过期是两类错误；先用 openssl 看 subject / SAN / 有效期，再改配置。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "执行 `curl -vI https://course.example.com`，在输出里找到 TLS 版本、加密套件和证书验证结果。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "openssl s_client -connect course.example.com:443 -servername course.example.com </dev/null 2>/dev/null | openssl x509 -noout -subject -issuer -dates\ncurl -vI https://course.example.com/ 2>&1 | grep -E 'SSL certificate|subject|issuer'",
              "output": "subject=CN = course.example.com\nissuer=C = US, O = Let's Encrypt\nnotBefore=Nov  1 00:00:00 2026 GMT\nnotAfter=Jan 30 23:59:59 2027 GMT",
              "tip": "证书域名不匹配和证书过期是两类错误；先用 openssl 看 subject / SAN / 有效期，再改配置。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：curl 报 certificate verify failed。检查：链是否完整、系统 CA 是否包含根、时间是否正确；不要先加 -k。\n\n• 症状：浏览器正常、Java/curl 失败。检查：浏览器会自动补中间证书，服务端应发送完整链；用 openssl s_client -showcerts 验证。\n\n• 症状：多域名站点返回错误证书。检查：SNI 是否传到后端、默认 server 是否配了正确证书；用 -servername 复测。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在用户在浏览器打开课程社区页面的一次完整请求里，本章的场景是：HTTPS 不只是加个小锁。证书链、SNI、握手和密钥交换决定浏览器是否信任你，也决定中间人能否偷看。\n\n本章要交付的是：用 openssl 检查一个 HTTPS 站点的证书主题、签发者、有效期和 SAN，并写出过期后的续期步骤。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：TLS 1.0/1.1 已被主流浏览器弃用；证书有效期上限与 CA 策略会变化；自签证书只适合本地测试。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：执行 `curl -vI https://course.example.com`，在输出里找到 TLS 版本、加密套件和证书验证结果。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "证书链是叶子证书 → 中间 CA → 根 CA；浏览器信任根，服务器必须发送中间证书。",
            "能独立解释「证书链与 CA」的输入、输出和失败条件。",
            "失败时先检查：症状：curl 报 certificate verify failed。",
            "交付证据：执行 `curl -vI https://course.example.com`，在输出里找到 TLS 版本、加密套件和证书验证结果。"
          ],
          "practice": "完成本课验证：执行 `curl -vI https://course.example.com`，在输出里找到 TLS 版本、加密套件和证书验证结果。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "network-4-3",
          "title": "4.3 SNI 与多域名",
          "minutes": 50,
          "lead": "SNI 是客户端在握手时明文发送的域名，服务器据此选择证书；同一 IP 多域名必须依赖 SNI，老客户端不支持 SNI 时会拿到默认证书。",
          "source": "HTTP 语义标准、MDN、Cloudflare 学习中心与 Wireshark 实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "SNI 是客户端在握手时明文发送的域名，服务器据此选择证书；同一 IP 多域名必须依赖 SNI，老客户端不支持 SNI 时会拿到默认证书。\n\n本课位于本章第 3/5 个口径：上一课是「证书链与 CA」，下一课是「openssl 查看握手」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "TLS 解决三件事：身份可信、密钥协商、传输加密。证书链、主机名、有效期、SNI 任一不匹配，浏览器都会拒绝，而 curl 的错误信息通常只指向最后一环。\n\n这一层的典型代价是：证书域名不匹配和证书过期是两类错误；先用 openssl 看 subject / SAN / 有效期，再改配置。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "把 URL 换成 IP 直连并加 `-k`，再对比用域名访问，观察证书主机名校验的差异；不要把 `-k` 带进生产。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "openssl s_client -connect course.example.com:443 -servername course.example.com </dev/null 2>/dev/null | openssl x509 -noout -subject -issuer -dates\ncurl -vI https://course.example.com/ 2>&1 | grep -E 'SSL certificate|subject|issuer'",
              "output": "subject=CN = course.example.com\nissuer=C = US, O = Let's Encrypt\nnotBefore=Nov  1 00:00:00 2026 GMT\nnotAfter=Jan 30 23:59:59 2027 GMT",
              "tip": "证书域名不匹配和证书过期是两类错误；先用 openssl 看 subject / SAN / 有效期，再改配置。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：curl 报 certificate verify failed。检查：链是否完整、系统 CA 是否包含根、时间是否正确；不要先加 -k。\n\n• 症状：浏览器正常、Java/curl 失败。检查：浏览器会自动补中间证书，服务端应发送完整链；用 openssl s_client -showcerts 验证。\n\n• 症状：多域名站点返回错误证书。检查：SNI 是否传到后端、默认 server 是否配了正确证书；用 -servername 复测。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在用户在浏览器打开课程社区页面的一次完整请求里，本章的场景是：HTTPS 不只是加个小锁。证书链、SNI、握手和密钥交换决定浏览器是否信任你，也决定中间人能否偷看。\n\n本章要交付的是：用 openssl 检查一个 HTTPS 站点的证书主题、签发者、有效期和 SAN，并写出过期后的续期步骤。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：TLS 1.0/1.1 已被主流浏览器弃用；证书有效期上限与 CA 策略会变化；自签证书只适合本地测试。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：把 URL 换成 IP 直连并加 `-k`，再对比用域名访问，观察证书主机名校验的差异；不要把 `-k` 带进生产。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "SNI 是客户端在握手时明文发送的域名，服务器据此选择证书；同一 IP 多域名必须依赖 SNI，老客户端不支持 SNI 时会拿到默认证书。",
            "能独立解释「SNI 与多域名」的输入、输出和失败条件。",
            "失败时先检查：症状：curl 报 certificate verify failed。",
            "交付证据：把 URL 换成 IP 直连并加 `-k`，再对比用域名访问，观察证书主机名校验的差异；不要把 `-k` 带进生产。"
          ],
          "practice": "完成本课验证：把 URL 换成 IP 直连并加 `-k`，再对比用域名访问，观察证书主机名校验的差异；不要把 `-k` 带进生产。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "network-4-4",
          "title": "4.4 openssl 查看握手",
          "minutes": 40,
          "lead": "openssl s_client 可以看协议版本、证书链、SNI 和握手失败原因；`-servername` 必须填真实域名，否则可能拿到默认站点证书。",
          "source": "HTTP 语义标准、MDN、Cloudflare 学习中心与 Wireshark 实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "openssl s_client 可以看协议版本、证书链、SNI 和握手失败原因；`-servername` 必须填真实域名，否则可能拿到默认站点证书。\n\n本课位于本章第 4/5 个口径：上一课是「SNI 与多域名」，下一课是「证书过期 / 域名不匹配」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "TLS 解决三件事：身份可信、密钥协商、传输加密。证书链、主机名、有效期、SNI 任一不匹配，浏览器都会拒绝，而 curl 的错误信息通常只指向最后一环。\n\n这一层的典型代价是：证书域名不匹配和证书过期是两类错误；先用 openssl 看 subject / SAN / 有效期，再改配置。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "用 `openssl x509 -in cert.pem -noout -dates -subject -ext subjectAltName` 检查本地证书有效期与 SAN。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "openssl s_client -connect course.example.com:443 -servername course.example.com </dev/null 2>/dev/null | openssl x509 -noout -subject -issuer -dates\ncurl -vI https://course.example.com/ 2>&1 | grep -E 'SSL certificate|subject|issuer'",
              "output": "subject=CN = course.example.com\nissuer=C = US, O = Let's Encrypt\nnotBefore=Nov  1 00:00:00 2026 GMT\nnotAfter=Jan 30 23:59:59 2027 GMT",
              "tip": "证书域名不匹配和证书过期是两类错误；先用 openssl 看 subject / SAN / 有效期，再改配置。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：curl 报 certificate verify failed。检查：链是否完整、系统 CA 是否包含根、时间是否正确；不要先加 -k。\n\n• 症状：浏览器正常、Java/curl 失败。检查：浏览器会自动补中间证书，服务端应发送完整链；用 openssl s_client -showcerts 验证。\n\n• 症状：多域名站点返回错误证书。检查：SNI 是否传到后端、默认 server 是否配了正确证书；用 -servername 复测。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在用户在浏览器打开课程社区页面的一次完整请求里，本章的场景是：HTTPS 不只是加个小锁。证书链、SNI、握手和密钥交换决定浏览器是否信任你，也决定中间人能否偷看。\n\n本章要交付的是：用 openssl 检查一个 HTTPS 站点的证书主题、签发者、有效期和 SAN，并写出过期后的续期步骤。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：TLS 1.0/1.1 已被主流浏览器弃用；证书有效期上限与 CA 策略会变化；自签证书只适合本地测试。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：用 `openssl x509 -in cert.pem -noout -dates -subject -ext subjectAltName` 检查本地证书有效期与 SAN。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "openssl s_client 可以看协议版本、证书链、SNI 和握手失败原因；`-servername` 必须填真实域名，否则可能拿到默认站点证书。",
            "能独立解释「openssl 查看握手」的输入、输出和失败条件。",
            "失败时先检查：症状：curl 报 certificate verify failed。",
            "交付证据：用 `openssl x509 -in cert.pem -noout -dates -subject -ext subjectAltName` 检查本地证书有效期与 SAN。"
          ],
          "practice": "完成本课验证：用 `openssl x509 -in cert.pem -noout -dates -subject -ext subjectAltName` 检查本地证书有效期与 SAN。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "network-4-5",
          "title": "4.5 证书过期 / 域名不匹配",
          "minutes": 45,
          "lead": "证书过期、域名不匹配、链不完整是三类高频故障；HSTS 会把一次 HTTPS 失败放大成无法回退的硬错误。",
          "source": "HTTP 语义标准、MDN、Cloudflare 学习中心与 Wireshark 实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "证书过期、域名不匹配、链不完整是三类高频故障；HSTS 会把一次 HTTPS 失败放大成无法回退的硬错误。\n\n本课位于本章第 5/5 个口径：上一课是「openssl 查看握手」，下一课是「下一章的综合任务」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "TLS 解决三件事：身份可信、密钥协商、传输加密。证书链、主机名、有效期、SNI 任一不匹配，浏览器都会拒绝，而 curl 的错误信息通常只指向最后一环。\n\n这一层的典型代价是：证书域名不匹配和证书过期是两类错误；先用 openssl 看 subject / SAN / 有效期，再改配置。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "在 Nginx 配置里临时删掉中间证书后重载，用 `curl` 复测，记录链不完整时的报错；测试后恢复。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "openssl s_client -connect course.example.com:443 -servername course.example.com </dev/null 2>/dev/null | openssl x509 -noout -subject -issuer -dates\ncurl -vI https://course.example.com/ 2>&1 | grep -E 'SSL certificate|subject|issuer'",
              "output": "subject=CN = course.example.com\nissuer=C = US, O = Let's Encrypt\nnotBefore=Nov  1 00:00:00 2026 GMT\nnotAfter=Jan 30 23:59:59 2027 GMT",
              "tip": "证书域名不匹配和证书过期是两类错误；先用 openssl 看 subject / SAN / 有效期，再改配置。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：curl 报 certificate verify failed。检查：链是否完整、系统 CA 是否包含根、时间是否正确；不要先加 -k。\n\n• 症状：浏览器正常、Java/curl 失败。检查：浏览器会自动补中间证书，服务端应发送完整链；用 openssl s_client -showcerts 验证。\n\n• 症状：多域名站点返回错误证书。检查：SNI 是否传到后端、默认 server 是否配了正确证书；用 -servername 复测。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在用户在浏览器打开课程社区页面的一次完整请求里，本章的场景是：HTTPS 不只是加个小锁。证书链、SNI、握手和密钥交换决定浏览器是否信任你，也决定中间人能否偷看。\n\n本章要交付的是：用 openssl 检查一个 HTTPS 站点的证书主题、签发者、有效期和 SAN，并写出过期后的续期步骤。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：TLS 1.0/1.1 已被主流浏览器弃用；证书有效期上限与 CA 策略会变化；自签证书只适合本地测试。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：在 Nginx 配置里临时删掉中间证书后重载，用 `curl` 复测，记录链不完整时的报错；测试后恢复。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "证书过期、域名不匹配、链不完整是三类高频故障；HSTS 会把一次 HTTPS 失败放大成无法回退的硬错误。",
            "能独立解释「证书过期 / 域名不匹配」的输入、输出和失败条件。",
            "失败时先检查：症状：curl 报 certificate verify failed。",
            "交付证据：在 Nginx 配置里临时删掉中间证书后重载，用 `curl` 复测，记录链不完整时的报错；测试后恢复。"
          ],
          "practice": "完成本课验证：在 Nginx 配置里临时删掉中间证书后重载，用 `curl` 复测，记录链不完整时的报错；测试后恢复。 把命令、输出和失败提示写进 README 或测试。"
        }
      ],
      "precision": {
        "thesis": "TLS 解决三件事：身份可信、密钥协商、传输加密。证书链、主机名、有效期、SNI 任一不匹配，浏览器都会拒绝，而 curl 的错误信息通常只指向最后一环。",
        "goals": [
          "能解释本章核心：TLS 解决三件事：身份可信、密钥协商、传输加密。",
          "能跑通最小验证：执行 `openssl s_client -connect course.example.com:443 -servername course.example.com -showcerts`，…",
          "能定位一类失败：链是否完整、系统 CA 是否包含根、时间是否正确；不要先加 -k。",
          "能交付章节产物：用 openssl 检查一个 HTTPS 站点的证书主题、签发者、有效期和 SAN，并写出过期后的续期步骤。"
        ],
        "rules": [
          "对称加密用同一把会话密钥加解密，速度快；非对称加密只用于握手阶段协商密钥和签名，不直接加密大段正文。",
          "证书链是叶子证书 → 中间 CA → 根 CA；浏览器信任根，服务器必须发送中间证书。",
          "SNI 是客户端在握手时明文发送的域名，服务器据此选择证书；同一 IP 多域名必须依赖 SNI，老客户端不支持 SNI 时会拿到默认证书。",
          "openssl s_client 可以看协议版本、证书链、SNI 和握手失败原因；`-servername` 必须填真实域名，否则可能拿到默认站点证书。"
        ],
        "errors": [
          "症状：curl 报 certificate verify failed。检查：链是否完整、系统 CA 是否包含根、时间是否正确；不要先加 -k。",
          "症状：浏览器正常、Java/curl 失败。检查：浏览器会自动补中间证书，服务端应发送完整链；用 openssl s_client -showcerts 验证。",
          "症状：多域名站点返回错误证书。检查：SNI 是否传到后端、默认 server 是否配了正确证书；用 -servername 复测。"
        ],
        "boundary": "TLS 1.0/1.1 已被主流浏览器弃用；证书有效期上限与 CA 策略会变化；自签证书只适合本地测试。",
        "code": "",
        "output": "",
        "lang": ""
      }
    },
    {
      "id": "network-ch05",
      "part": 3,
      "number": 5,
      "title": "HTTP 报文、方法与内容协商",
      "summary": "HTTP 是“请求 + 响应”的文本协议。方法表达意图，头部表达条件，body 承载数据；看懂报文才能看懂接口。",
      "goals": [
        "能解释本章核心：HTTP 是“请求行 + 头 + 可选正文”和“状态行 + 头 + 可选正文”的文本/二进制协议。",
        "能跑通最小验证：用 `curl -v` 发一个 GET，再发一个带 JSON 的 POST，分别抄下请求行、Content-Type、Content-Length 和响应头。",
        "能定位一类失败：请求是否幂等，是否带 Idempotency-Key，服务端是否按 key 去重。",
        "能交付章节产物：用 curl 发一次带 JSON body 的 POST 和一次 PATCH，解释 Content-Type 缺失时服务端会怎样。"
      ],
      "source": "HTTP 语义标准、MDN、Cloudflare 学习中心与 Wireshark 实践",
      "lessons": [
        {
          "id": "network-5-1",
          "title": "5.1 请求行、状态行与头部",
          "minutes": 40,
          "lead": "请求行包含方法、目标、版本；状态行包含版本、状态码、原因短语。头部是键值对，空行之后才是正文。",
          "source": "HTTP 语义标准、MDN、Cloudflare 学习中心与 Wireshark 实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "请求行包含方法、目标、版本；状态行包含版本、状态码、原因短语。头部是键值对，空行之后才是正文。\n\n本课位于本章第 1/5 个口径：上一课是「上一章的验收」，下一课是「GET / POST / PUT / PATCH / DELETE」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "HTTP 是“请求行 + 头 + 可选正文”和“状态行 + 头 + 可选正文”的文本/二进制协议。方法语义、Content-Type、Content-Length 与幂等性，决定了代理和客户端能否安全重试。\n\n这一层的典型代价是：GET 不应该产生副作用；PUT 通常是整体替换，PATCH 是局部修改，DELETE 要可重复执行才安全。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "用 `curl -v` 发一个 GET，再发一个带 JSON 的 POST，分别抄下请求行、Content-Type、Content-Length 和响应头。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "curl -i -X POST https://course.example.com/api/courses \\\n  -H 'Content-Type: application/json' \\\n  -H 'Accept: application/json' \\\n  -d '{\"title\":\"HTTP 基础\",\"priceCents\":9900}'\n\ncurl -i -X PATCH https://course.example.com/api/courses/42 \\\n  -H 'Content-Type: application/json' -d '{\"published\":true}'\n              ",
              "output": "HTTP/2 201\ncontent-type: application/json\n{\"id\":42,\"title\":\"HTTP 基础\"}\nHTTP/2 200\n{\"id\":42,\"published\":true}",
              "tip": "GET 不应该产生副作用；PUT 通常是整体替换，PATCH 是局部修改，DELETE 要可重复执行才安全。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：POST 超时后重试产生两条记录。检查：请求是否幂等，是否带 Idempotency-Key，服务端是否按 key 去重。\n\n• 症状：前端收到 415。检查：Content-Type 是否与后端解析器一致；发送 JSON 必须声明 application/json。\n\n• 症状：代理返回 400 或请求走私告警。检查：Content-Length 与 Transfer-Encoding 是否冲突，是否有重复头。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在用户在浏览器打开课程社区页面的一次完整请求里，本章的场景是：HTTP 是“请求 + 响应”的文本协议。方法表达意图，头部表达条件，body 承载数据；看懂报文才能看懂接口。\n\n本章要交付的是：用 curl 发一次带 JSON body 的 POST 和一次 PATCH，解释 Content-Type 缺失时服务端会怎样。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：HTTP/1.1 默认持久连接；HTTP/2 的 :method/:path 是伪头；状态码语义以 RFC 9110 为准，不要只看框架默认。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：用 `curl -v` 发一个 GET，再发一个带 JSON 的 POST，分别抄下请求行、Content-Type、Content-Length 和响应头。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "请求行包含方法、目标、版本；状态行包含版本、状态码、原因短语。",
            "能独立解释「请求行、状态行与头部」的输入、输出和失败条件。",
            "失败时先检查：症状：POST 超时后重试产生两条记录。",
            "交付证据：用 `curl -v` 发一个 GET，再发一个带 JSON 的 POST，分别抄下请求行、Content-Type、Content-Length 和响应头。"
          ],
          "practice": "完成本课验证：用 `curl -v` 发一个 GET，再发一个带 JSON 的 POST，分别抄下请求行、Content-Type、Content-Length 和响应头。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "network-5-2",
          "title": "5.2 GET / POST / PUT / PATCH / DELETE",
          "minutes": 45,
          "lead": "GET 取资源且应安全、幂等；POST 常用来创建或提交；PUT 替换整份资源；PATCH 做部分更新；DELETE 删除。不要把“会改数据”简单等同于 POST。",
          "source": "HTTP 语义标准、MDN、Cloudflare 学习中心与 Wireshark 实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "GET 取资源且应安全、幂等；POST 常用来创建或提交；PUT 替换整份资源；PATCH 做部分更新；DELETE 删除。不要把“会改数据”简单等同于 POST。\n\n本课位于本章第 2/5 个口径：上一课是「请求行、状态行与头部」，下一课是「Content-Type 与 Accept」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "HTTP 是“请求行 + 头 + 可选正文”和“状态行 + 头 + 可选正文”的文本/二进制协议。方法语义、Content-Type、Content-Length 与幂等性，决定了代理和客户端能否安全重试。\n\n这一层的典型代价是：GET 不应该产生副作用；PUT 通常是整体替换，PATCH 是局部修改，DELETE 要可重复执行才安全。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "对同一资源分别用 PUT 与 PATCH 修改一个字段，比较请求体和响应结果，说明“替换”和“部分更新”的差异。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "curl -i -X POST https://course.example.com/api/courses \\\n  -H 'Content-Type: application/json' \\\n  -H 'Accept: application/json' \\\n  -d '{\"title\":\"HTTP 基础\",\"priceCents\":9900}'\n\ncurl -i -X PATCH https://course.example.com/api/courses/42 \\\n  -H 'Content-Type: application/json' -d '{\"published\":true}'\n              ",
              "output": "HTTP/2 201\ncontent-type: application/json\n{\"id\":42,\"title\":\"HTTP 基础\"}\nHTTP/2 200\n{\"id\":42,\"published\":true}",
              "tip": "GET 不应该产生副作用；PUT 通常是整体替换，PATCH 是局部修改，DELETE 要可重复执行才安全。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：POST 超时后重试产生两条记录。检查：请求是否幂等，是否带 Idempotency-Key，服务端是否按 key 去重。\n\n• 症状：前端收到 415。检查：Content-Type 是否与后端解析器一致；发送 JSON 必须声明 application/json。\n\n• 症状：代理返回 400 或请求走私告警。检查：Content-Length 与 Transfer-Encoding 是否冲突，是否有重复头。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在用户在浏览器打开课程社区页面的一次完整请求里，本章的场景是：HTTP 是“请求 + 响应”的文本协议。方法表达意图，头部表达条件，body 承载数据；看懂报文才能看懂接口。\n\n本章要交付的是：用 curl 发一次带 JSON body 的 POST 和一次 PATCH，解释 Content-Type 缺失时服务端会怎样。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：HTTP/1.1 默认持久连接；HTTP/2 的 :method/:path 是伪头；状态码语义以 RFC 9110 为准，不要只看框架默认。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：对同一资源分别用 PUT 与 PATCH 修改一个字段，比较请求体和响应结果，说明“替换”和“部分更新”的差异。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "GET 取资源且应安全、幂等；POST 常用来创建或提交；PUT 替换整份资源；PATCH 做部分更新；DELETE 删除。",
            "能独立解释「GET / POST / PUT / PATCH / DELETE」的输入、输出和失败条件。",
            "失败时先检查：症状：POST 超时后重试产生两条记录。",
            "交付证据：对同一资源分别用 PUT 与 PATCH 修改一个字段，比较请求体和响应结果，说明“替换”和“部分更新”的差异。"
          ],
          "practice": "完成本课验证：对同一资源分别用 PUT 与 PATCH 修改一个字段，比较请求体和响应结果，说明“替换”和“部分更新”的差异。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "network-5-3",
          "title": "5.3 Content-Type 与 Accept",
          "minutes": 50,
          "lead": "Content-Type 描述正文媒体类型，Accept 描述客户端能接受的类型；两者不匹配时服务器可能返回 406 或退回默认格式。",
          "source": "HTTP 语义标准、MDN、Cloudflare 学习中心与 Wireshark 实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "Content-Type 描述正文媒体类型，Accept 描述客户端能接受的类型；两者不匹配时服务器可能返回 406 或退回默认格式。\n\n本课位于本章第 3/5 个口径：上一课是「GET / POST / PUT / PATCH / DELETE」，下一课是「Content-Length / chunked」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "HTTP 是“请求行 + 头 + 可选正文”和“状态行 + 头 + 可选正文”的文本/二进制协议。方法语义、Content-Type、Content-Length 与幂等性，决定了代理和客户端能否安全重试。\n\n这一层的典型代价是：GET 不应该产生副作用；PUT 通常是整体替换，PATCH 是局部修改，DELETE 要可重复执行才安全。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "把 Accept 改成 `application/xml`，观察服务器返回 406 还是默认 JSON；记录 Content-Type 与 Vary。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "curl -i -X POST https://course.example.com/api/courses \\\n  -H 'Content-Type: application/json' \\\n  -H 'Accept: application/json' \\\n  -d '{\"title\":\"HTTP 基础\",\"priceCents\":9900}'\n\ncurl -i -X PATCH https://course.example.com/api/courses/42 \\\n  -H 'Content-Type: application/json' -d '{\"published\":true}'\n              ",
              "output": "HTTP/2 201\ncontent-type: application/json\n{\"id\":42,\"title\":\"HTTP 基础\"}\nHTTP/2 200\n{\"id\":42,\"published\":true}",
              "tip": "GET 不应该产生副作用；PUT 通常是整体替换，PATCH 是局部修改，DELETE 要可重复执行才安全。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：POST 超时后重试产生两条记录。检查：请求是否幂等，是否带 Idempotency-Key，服务端是否按 key 去重。\n\n• 症状：前端收到 415。检查：Content-Type 是否与后端解析器一致；发送 JSON 必须声明 application/json。\n\n• 症状：代理返回 400 或请求走私告警。检查：Content-Length 与 Transfer-Encoding 是否冲突，是否有重复头。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在用户在浏览器打开课程社区页面的一次完整请求里，本章的场景是：HTTP 是“请求 + 响应”的文本协议。方法表达意图，头部表达条件，body 承载数据；看懂报文才能看懂接口。\n\n本章要交付的是：用 curl 发一次带 JSON body 的 POST 和一次 PATCH，解释 Content-Type 缺失时服务端会怎样。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：HTTP/1.1 默认持久连接；HTTP/2 的 :method/:path 是伪头；状态码语义以 RFC 9110 为准，不要只看框架默认。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：把 Accept 改成 `application/xml`，观察服务器返回 406 还是默认 JSON；记录 Content-Type 与 Vary。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "Content-Type 描述正文媒体类型，Accept 描述客户端能接受的类型；两者不匹配时服务器可能返回 406 或退回默认格式。",
            "能独立解释「Content-Type 与 Accept」的输入、输出和失败条件。",
            "失败时先检查：症状：POST 超时后重试产生两条记录。",
            "交付证据：把 Accept 改成 `application/xml`，观察服务器返回 406 还是默认 JSON；记录 Content-Type 与 Vary。"
          ],
          "practice": "完成本课验证：把 Accept 改成 `application/xml`，观察服务器返回 406 还是默认 JSON；记录 Content-Type 与 Vary。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "network-5-4",
          "title": "5.4 Content-Length / chunked",
          "minutes": 40,
          "lead": "Content-Length 是正文字节数；Transfer-Encoding: chunked 用于未知长度流式响应。两者同时出现且冲突时，代理可能拒绝或走私请求。",
          "source": "HTTP 语义标准、MDN、Cloudflare 学习中心与 Wireshark 实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "Content-Length 是正文字节数；Transfer-Encoding: chunked 用于未知长度流式响应。两者同时出现且冲突时，代理可能拒绝或走私请求。\n\n本课位于本章第 4/5 个口径：上一课是「Content-Type 与 Accept」，下一课是「幂等与安全方法」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "HTTP 是“请求行 + 头 + 可选正文”和“状态行 + 头 + 可选正文”的文本/二进制协议。方法语义、Content-Type、Content-Length 与幂等性，决定了代理和客户端能否安全重试。\n\n这一层的典型代价是：GET 不应该产生副作用；PUT 通常是整体替换，PATCH 是局部修改，DELETE 要可重复执行才安全。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "用 `curl --http1.1 -v` 发一个响应较大的请求，观察 Content-Length 或 Transfer-Encoding: chunked。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "curl -i -X POST https://course.example.com/api/courses \\\n  -H 'Content-Type: application/json' \\\n  -H 'Accept: application/json' \\\n  -d '{\"title\":\"HTTP 基础\",\"priceCents\":9900}'\n\ncurl -i -X PATCH https://course.example.com/api/courses/42 \\\n  -H 'Content-Type: application/json' -d '{\"published\":true}'\n              ",
              "output": "HTTP/2 201\ncontent-type: application/json\n{\"id\":42,\"title\":\"HTTP 基础\"}\nHTTP/2 200\n{\"id\":42,\"published\":true}",
              "tip": "GET 不应该产生副作用；PUT 通常是整体替换，PATCH 是局部修改，DELETE 要可重复执行才安全。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：POST 超时后重试产生两条记录。检查：请求是否幂等，是否带 Idempotency-Key，服务端是否按 key 去重。\n\n• 症状：前端收到 415。检查：Content-Type 是否与后端解析器一致；发送 JSON 必须声明 application/json。\n\n• 症状：代理返回 400 或请求走私告警。检查：Content-Length 与 Transfer-Encoding 是否冲突，是否有重复头。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在用户在浏览器打开课程社区页面的一次完整请求里，本章的场景是：HTTP 是“请求 + 响应”的文本协议。方法表达意图，头部表达条件，body 承载数据；看懂报文才能看懂接口。\n\n本章要交付的是：用 curl 发一次带 JSON body 的 POST 和一次 PATCH，解释 Content-Type 缺失时服务端会怎样。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：HTTP/1.1 默认持久连接；HTTP/2 的 :method/:path 是伪头；状态码语义以 RFC 9110 为准，不要只看框架默认。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：用 `curl --http1.1 -v` 发一个响应较大的请求，观察 Content-Length 或 Transfer-Encoding: chunked。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "Content-Length 是正文字节数；Transfer-Encoding: chunked 用于未知长度流式响应。",
            "能独立解释「Content-Length / chunked」的输入、输出和失败条件。",
            "失败时先检查：症状：POST 超时后重试产生两条记录。",
            "交付证据：用 `curl --http1.1 -v` 发一个响应较大的请求，观察 Content-Length 或 Transfer-Encoding: chunked。"
          ],
          "practice": "完成本课验证：用 `curl --http1.1 -v` 发一个响应较大的请求，观察 Content-Length 或 Transfer-Encoding: chunked。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "network-5-5",
          "title": "5.5 幂等与安全方法",
          "minutes": 45,
          "lead": "幂等方法可以安全重试；非幂等请求重试必须配合 Idempotency-Key 或业务去重，否则一次超时会变成两次扣款。",
          "source": "HTTP 语义标准、MDN、Cloudflare 学习中心与 Wireshark 实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "幂等方法可以安全重试；非幂等请求重试必须配合 Idempotency-Key 或业务去重，否则一次超时会变成两次扣款。\n\n本课位于本章第 5/5 个口径：上一课是「Content-Length / chunked」，下一课是「下一章的综合任务」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "HTTP 是“请求行 + 头 + 可选正文”和“状态行 + 头 + 可选正文”的文本/二进制协议。方法语义、Content-Type、Content-Length 与幂等性，决定了代理和客户端能否安全重试。\n\n这一层的典型代价是：GET 不应该产生副作用；PUT 通常是整体替换，PATCH 是局部修改，DELETE 要可重复执行才安全。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "构造一个带 Idempotency-Key 的重复 POST，确认第二次返回同一结果而不是重复创建。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "curl -i -X POST https://course.example.com/api/courses \\\n  -H 'Content-Type: application/json' \\\n  -H 'Accept: application/json' \\\n  -d '{\"title\":\"HTTP 基础\",\"priceCents\":9900}'\n\ncurl -i -X PATCH https://course.example.com/api/courses/42 \\\n  -H 'Content-Type: application/json' -d '{\"published\":true}'\n              ",
              "output": "HTTP/2 201\ncontent-type: application/json\n{\"id\":42,\"title\":\"HTTP 基础\"}\nHTTP/2 200\n{\"id\":42,\"published\":true}",
              "tip": "GET 不应该产生副作用；PUT 通常是整体替换，PATCH 是局部修改，DELETE 要可重复执行才安全。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：POST 超时后重试产生两条记录。检查：请求是否幂等，是否带 Idempotency-Key，服务端是否按 key 去重。\n\n• 症状：前端收到 415。检查：Content-Type 是否与后端解析器一致；发送 JSON 必须声明 application/json。\n\n• 症状：代理返回 400 或请求走私告警。检查：Content-Length 与 Transfer-Encoding 是否冲突，是否有重复头。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在用户在浏览器打开课程社区页面的一次完整请求里，本章的场景是：HTTP 是“请求 + 响应”的文本协议。方法表达意图，头部表达条件，body 承载数据；看懂报文才能看懂接口。\n\n本章要交付的是：用 curl 发一次带 JSON body 的 POST 和一次 PATCH，解释 Content-Type 缺失时服务端会怎样。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：HTTP/1.1 默认持久连接；HTTP/2 的 :method/:path 是伪头；状态码语义以 RFC 9110 为准，不要只看框架默认。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：构造一个带 Idempotency-Key 的重复 POST，确认第二次返回同一结果而不是重复创建。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "幂等方法可以安全重试；非幂等请求重试必须配合 Idempotency-Key 或业务去重，否则一次超时会变成两次扣款。",
            "能独立解释「幂等与安全方法」的输入、输出和失败条件。",
            "失败时先检查：症状：POST 超时后重试产生两条记录。",
            "交付证据：构造一个带 Idempotency-Key 的重复 POST，确认第二次返回同一结果而不是重复创建。"
          ],
          "practice": "完成本课验证：构造一个带 Idempotency-Key 的重复 POST，确认第二次返回同一结果而不是重复创建。 把命令、输出和失败提示写进 README 或测试。"
        }
      ],
      "precision": {
        "thesis": "HTTP 是“请求行 + 头 + 可选正文”和“状态行 + 头 + 可选正文”的文本/二进制协议。方法语义、Content-Type、Content-Length 与幂等性，决定了代理和客户端能否安全重试。",
        "goals": [
          "能解释本章核心：HTTP 是“请求行 + 头 + 可选正文”和“状态行 + 头 + 可选正文”的文本/二进制协议。",
          "能跑通最小验证：用 `curl -v` 发一个 GET，再发一个带 JSON 的 POST，分别抄下请求行、Content-Type、Content-Length 和响应头。",
          "能定位一类失败：请求是否幂等，是否带 Idempotency-Key，服务端是否按 key 去重。",
          "能交付章节产物：用 curl 发一次带 JSON body 的 POST 和一次 PATCH，解释 Content-Type 缺失时服务端会怎样。"
        ],
        "rules": [
          "请求行包含方法、目标、版本；状态行包含版本、状态码、原因短语。",
          "GET 取资源且应安全、幂等；POST 常用来创建或提交；PUT 替换整份资源；PATCH 做部分更新；DELETE 删除。",
          "Content-Type 描述正文媒体类型，Accept 描述客户端能接受的类型；两者不匹配时服务器可能返回 406 或退回默认格式。",
          "Content-Length 是正文字节数；Transfer-Encoding: chunked 用于未知长度流式响应。"
        ],
        "errors": [
          "症状：POST 超时后重试产生两条记录。检查：请求是否幂等，是否带 Idempotency-Key，服务端是否按 key 去重。",
          "症状：前端收到 415。检查：Content-Type 是否与后端解析器一致；发送 JSON 必须声明 application/json。",
          "症状：代理返回 400 或请求走私告警。检查：Content-Length 与 Transfer-Encoding 是否冲突，是否有重复头。"
        ],
        "boundary": "HTTP/1.1 默认持久连接；HTTP/2 的 :method/:path 是伪头；状态码语义以 RFC 9110 为准，不要只看框架默认。",
        "code": "",
        "output": "",
        "lang": ""
      }
    },
    {
      "id": "network-ch06",
      "part": 3,
      "number": 6,
      "title": "状态码、缓存与条件请求",
      "summary": "状态码不是装饰，它决定客户端是重试、跳转、刷新还是放弃。缓存头则决定同一个 URL 能否复用旧响应。",
      "goals": [
        "能解释本章核心：状态码表达结果语义，缓存头表达“能不能复用、复用多久、什么时候必须回源”。",
        "能跑通最小验证：对一个静态资源连续请求两次，记录第一次 200 的 Cache-Control、ETag，第二次的 304 与请求头 If-None-Match。",
        "能定位一类失败：响应是否缺 Vary、Cache-Control 是否 public 且未按用户隔离。",
        "能交付章节产物：为静态资源和 API 分别设计缓存策略，并解释一次 304 响应需要哪些请求头。"
      ],
      "source": "HTTP 语义标准、MDN、Cloudflare 学习中心与 Wireshark 实践",
      "lessons": [
        {
          "id": "network-6-1",
          "title": "6.1 2xx / 3xx / 4xx / 5xx 的语义",
          "minutes": 40,
          "lead": "2xx 成功、3xx 重定向/缓存、4xx 客户端错误、5xx 服务端错误。401 是未认证，403 是已认证但无权限，404 是资源不存在，410 是明确删除。",
          "source": "HTTP 语义标准、MDN、Cloudflare 学习中心与 Wireshark 实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "2xx 成功、3xx 重定向/缓存、4xx 客户端错误、5xx 服务端错误。401 是未认证，403 是已认证但无权限，404 是资源不存在，410 是明确删除。\n\n本课位于本章第 1/5 个口径：上一课是「上一章的验收」，下一课是「Cache-Control 与 max-age」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "状态码表达结果语义，缓存头表达“能不能复用、复用多久、什么时候必须回源”。304 不是错误，是协商缓存命中的正常回包。\n\n这一层的典型代价是：API 响应默认不要长缓存；带用户信息的响应若被 CDN 缓存，会把 A 的数据发给 B。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "对一个静态资源连续请求两次，记录第一次 200 的 Cache-Control、ETag，第二次的 304 与请求头 If-None-Match。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "curl -i https://course.example.com/assets/app.css\ncurl -i -H 'If-None-Match: \"abc123\"' https://course.example.com/assets/app.css\ncurl -I https://course.example.com/api/courses",
              "output": "HTTP/2 200\ncache-control: public, max-age=31536000, immutable\netag: \"abc123\"\nHTTP/2 304\ncache-control: public, max-age=31536000",
              "tip": "API 响应默认不要长缓存；带用户信息的响应若被 CDN 缓存，会把 A 的数据发给 B。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：用户看到别人的数据。检查：响应是否缺 Vary、Cache-Control 是否 public 且未按用户隔离。\n\n• 症状：发布后用户仍看到旧资源。检查：HTML 是否被缓存、静态资源是否带 hash、CDN 是否按旧 cache key 命中。\n\n• 症状：304 后页面空白。检查：前端是否把 304 当 200 解析 body；304 应直接使用缓存。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在用户在浏览器打开课程社区页面的一次完整请求里，本章的场景是：状态码不是装饰，它决定客户端是重试、跳转、刷新还是放弃。缓存头则决定同一个 URL 能否复用旧响应。\n\n本章要交付的是：为静态资源和 API 分别设计缓存策略，并解释一次 304 响应需要哪些请求头。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：Cache-Control 与 Expires 同时存在时以 Cache-Control 为准；304 不能带正文；不同 CDN 对 Vary 的支持程度不同。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：对一个静态资源连续请求两次，记录第一次 200 的 Cache-Control、ETag，第二次的 304 与请求头 If-None-Match。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "2xx 成功、3xx 重定向/缓存、4xx 客户端错误、5xx 服务端错误。",
            "能独立解释「2xx / 3xx / 4xx / 5xx 的语义」的输入、输出和失败条件。",
            "失败时先检查：症状：用户看到别人的数据。",
            "交付证据：对一个静态资源连续请求两次，记录第一次 200 的 Cache-Control、ETag，第二次的 304 与请求头 If-None-Match。"
          ],
          "practice": "完成本课验证：对一个静态资源连续请求两次，记录第一次 200 的 Cache-Control、ETag，第二次的 304 与请求头 If-None-Match。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "network-6-2",
          "title": "6.2 Cache-Control 与 max-age",
          "minutes": 45,
          "lead": "Cache-Control 的 max-age 是相对秒数，s-maxage 只对共享缓存生效；no-store 禁止落盘，no-cache 允许缓存但每次必须校验。",
          "source": "HTTP 语义标准、MDN、Cloudflare 学习中心与 Wireshark 实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "Cache-Control 的 max-age 是相对秒数，s-maxage 只对共享缓存生效；no-store 禁止落盘，no-cache 允许缓存但每次必须校验。\n\n本课位于本章第 2/5 个口径：上一课是「2xx / 3xx / 4xx / 5xx 的语义」，下一课是「ETag / Last-Modified」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "状态码表达结果语义，缓存头表达“能不能复用、复用多久、什么时候必须回源”。304 不是错误，是协商缓存命中的正常回包。\n\n这一层的典型代价是：API 响应默认不要长缓存；带用户信息的响应若被 CDN 缓存，会把 A 的数据发给 B。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "把 Cache-Control 改成 `no-store` 后重新加载，确认 DevTools 不再显示 from cache；测试后恢复。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "curl -i https://course.example.com/assets/app.css\ncurl -i -H 'If-None-Match: \"abc123\"' https://course.example.com/assets/app.css\ncurl -I https://course.example.com/api/courses",
              "output": "HTTP/2 200\ncache-control: public, max-age=31536000, immutable\netag: \"abc123\"\nHTTP/2 304\ncache-control: public, max-age=31536000",
              "tip": "API 响应默认不要长缓存；带用户信息的响应若被 CDN 缓存，会把 A 的数据发给 B。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：用户看到别人的数据。检查：响应是否缺 Vary、Cache-Control 是否 public 且未按用户隔离。\n\n• 症状：发布后用户仍看到旧资源。检查：HTML 是否被缓存、静态资源是否带 hash、CDN 是否按旧 cache key 命中。\n\n• 症状：304 后页面空白。检查：前端是否把 304 当 200 解析 body；304 应直接使用缓存。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在用户在浏览器打开课程社区页面的一次完整请求里，本章的场景是：状态码不是装饰，它决定客户端是重试、跳转、刷新还是放弃。缓存头则决定同一个 URL 能否复用旧响应。\n\n本章要交付的是：为静态资源和 API 分别设计缓存策略，并解释一次 304 响应需要哪些请求头。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：Cache-Control 与 Expires 同时存在时以 Cache-Control 为准；304 不能带正文；不同 CDN 对 Vary 的支持程度不同。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：把 Cache-Control 改成 `no-store` 后重新加载，确认 DevTools 不再显示 from cache；测试后恢复。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "Cache-Control 的 max-age 是相对秒数，s-maxage 只对共享缓存生效；no-store 禁止落盘，no-cache 允许缓存但每次必须校验。",
            "能独立解释「Cache-Control 与 max-age」的输入、输出和失败条件。",
            "失败时先检查：症状：用户看到别人的数据。",
            "交付证据：把 Cache-Control 改成 `no-store` 后重新加载，确认 DevTools 不再显示 from cache；测试后恢复。"
          ],
          "practice": "完成本课验证：把 Cache-Control 改成 `no-store` 后重新加载，确认 DevTools 不再显示 from cache；测试后恢复。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "network-6-3",
          "title": "6.3 ETag / Last-Modified",
          "minutes": 50,
          "lead": "ETag 是资源版本标识，Last-Modified 是最后修改时间；条件请求用 If-None-Match / If-Modified-Since，命中返回 304。",
          "source": "HTTP 语义标准、MDN、Cloudflare 学习中心与 Wireshark 实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "ETag 是资源版本标识，Last-Modified 是最后修改时间；条件请求用 If-None-Match / If-Modified-Since，命中返回 304。\n\n本课位于本章第 3/5 个口径：上一课是「Cache-Control 与 max-age」，下一课是「Vary 与内容协商」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "状态码表达结果语义，缓存头表达“能不能复用、复用多久、什么时候必须回源”。304 不是错误，是协商缓存命中的正常回包。\n\n这一层的典型代价是：API 响应默认不要长缓存；带用户信息的响应若被 CDN 缓存，会把 A 的数据发给 B。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "构造带 `Vary: Accept-Language` 的响应，用两种语言请求头访问同一 URL，观察缓存是否分开。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "curl -i https://course.example.com/assets/app.css\ncurl -i -H 'If-None-Match: \"abc123\"' https://course.example.com/assets/app.css\ncurl -I https://course.example.com/api/courses",
              "output": "HTTP/2 200\ncache-control: public, max-age=31536000, immutable\netag: \"abc123\"\nHTTP/2 304\ncache-control: public, max-age=31536000",
              "tip": "API 响应默认不要长缓存；带用户信息的响应若被 CDN 缓存，会把 A 的数据发给 B。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：用户看到别人的数据。检查：响应是否缺 Vary、Cache-Control 是否 public 且未按用户隔离。\n\n• 症状：发布后用户仍看到旧资源。检查：HTML 是否被缓存、静态资源是否带 hash、CDN 是否按旧 cache key 命中。\n\n• 症状：304 后页面空白。检查：前端是否把 304 当 200 解析 body；304 应直接使用缓存。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在用户在浏览器打开课程社区页面的一次完整请求里，本章的场景是：状态码不是装饰，它决定客户端是重试、跳转、刷新还是放弃。缓存头则决定同一个 URL 能否复用旧响应。\n\n本章要交付的是：为静态资源和 API 分别设计缓存策略，并解释一次 304 响应需要哪些请求头。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：Cache-Control 与 Expires 同时存在时以 Cache-Control 为准；304 不能带正文；不同 CDN 对 Vary 的支持程度不同。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：构造带 `Vary: Accept-Language` 的响应，用两种语言请求头访问同一 URL，观察缓存是否分开。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "ETag 是资源版本标识，Last-Modified 是最后修改时间；条件请求用 If-None-Match / If-Modified-Since，命中返回 304。",
            "能独立解释「ETag / Last-Modified」的输入、输出和失败条件。",
            "失败时先检查：症状：用户看到别人的数据。",
            "交付证据：构造带 `Vary: Accept-Language` 的响应，用两种语言请求头访问同一 URL，观察缓存是否分开。"
          ],
          "practice": "完成本课验证：构造带 `Vary: Accept-Language` 的响应，用两种语言请求头访问同一 URL，观察缓存是否分开。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "network-6-4",
          "title": "6.4 Vary 与内容协商",
          "minutes": 40,
          "lead": "Vary 告诉缓存“同一 URL 还要按哪些请求头分桶”，例如 Accept-Encoding、Authorization；缺 Vary 会把用户相关响应错误共享。",
          "source": "HTTP 语义标准、MDN、Cloudflare 学习中心与 Wireshark 实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "Vary 告诉缓存“同一 URL 还要按哪些请求头分桶”，例如 Accept-Encoding、Authorization；缺 Vary 会把用户相关响应错误共享。\n\n本课位于本章第 4/5 个口径：上一课是「ETag / Last-Modified」，下一课是「304 与条件请求」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "状态码表达结果语义，缓存头表达“能不能复用、复用多久、什么时候必须回源”。304 不是错误，是协商缓存命中的正常回包。\n\n这一层的典型代价是：API 响应默认不要长缓存；带用户信息的响应若被 CDN 缓存，会把 A 的数据发给 B。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "用 `curl -I` 查看 301/302/307/308，说明临时与永久、是否保留方法/正文的差异。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "curl -i https://course.example.com/assets/app.css\ncurl -i -H 'If-None-Match: \"abc123\"' https://course.example.com/assets/app.css\ncurl -I https://course.example.com/api/courses",
              "output": "HTTP/2 200\ncache-control: public, max-age=31536000, immutable\netag: \"abc123\"\nHTTP/2 304\ncache-control: public, max-age=31536000",
              "tip": "API 响应默认不要长缓存；带用户信息的响应若被 CDN 缓存，会把 A 的数据发给 B。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：用户看到别人的数据。检查：响应是否缺 Vary、Cache-Control 是否 public 且未按用户隔离。\n\n• 症状：发布后用户仍看到旧资源。检查：HTML 是否被缓存、静态资源是否带 hash、CDN 是否按旧 cache key 命中。\n\n• 症状：304 后页面空白。检查：前端是否把 304 当 200 解析 body；304 应直接使用缓存。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在用户在浏览器打开课程社区页面的一次完整请求里，本章的场景是：状态码不是装饰，它决定客户端是重试、跳转、刷新还是放弃。缓存头则决定同一个 URL 能否复用旧响应。\n\n本章要交付的是：为静态资源和 API 分别设计缓存策略，并解释一次 304 响应需要哪些请求头。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：Cache-Control 与 Expires 同时存在时以 Cache-Control 为准；304 不能带正文；不同 CDN 对 Vary 的支持程度不同。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：用 `curl -I` 查看 301/302/307/308，说明临时与永久、是否保留方法/正文的差异。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "Vary 告诉缓存“同一 URL 还要按哪些请求头分桶”，例如 Accept-Encoding、Authorization；缺 Vary 会把用户相关响应错误共享。",
            "能独立解释「Vary 与内容协商」的输入、输出和失败条件。",
            "失败时先检查：症状：用户看到别人的数据。",
            "交付证据：用 `curl -I` 查看 301/302/307/308，说明临时与永久、是否保留方法/正文的差异。"
          ],
          "practice": "完成本课验证：用 `curl -I` 查看 301/302/307/308，说明临时与永久、是否保留方法/正文的差异。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "network-6-5",
          "title": "6.5 304 与条件请求",
          "minutes": 45,
          "lead": "304 没有响应体，客户端必须复用本地副本；把 304 当 200 解析会得到空 body，这是前端“偶发空白页”的常见原因。",
          "source": "HTTP 语义标准、MDN、Cloudflare 学习中心与 Wireshark 实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "304 没有响应体，客户端必须复用本地副本；把 304 当 200 解析会得到空 body，这是前端“偶发空白页”的常见原因。\n\n本课位于本章第 5/5 个口径：上一课是「Vary 与内容协商」，下一课是「下一章的综合任务」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "状态码表达结果语义，缓存头表达“能不能复用、复用多久、什么时候必须回源”。304 不是错误，是协商缓存命中的正常回包。\n\n这一层的典型代价是：API 响应默认不要长缓存；带用户信息的响应若被 CDN 缓存，会把 A 的数据发给 B。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "故意让 ETag 变化（改文件内容）后请求，确认返回 200 而不是 304。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "curl -i https://course.example.com/assets/app.css\ncurl -i -H 'If-None-Match: \"abc123\"' https://course.example.com/assets/app.css\ncurl -I https://course.example.com/api/courses",
              "output": "HTTP/2 200\ncache-control: public, max-age=31536000, immutable\netag: \"abc123\"\nHTTP/2 304\ncache-control: public, max-age=31536000",
              "tip": "API 响应默认不要长缓存；带用户信息的响应若被 CDN 缓存，会把 A 的数据发给 B。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：用户看到别人的数据。检查：响应是否缺 Vary、Cache-Control 是否 public 且未按用户隔离。\n\n• 症状：发布后用户仍看到旧资源。检查：HTML 是否被缓存、静态资源是否带 hash、CDN 是否按旧 cache key 命中。\n\n• 症状：304 后页面空白。检查：前端是否把 304 当 200 解析 body；304 应直接使用缓存。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在用户在浏览器打开课程社区页面的一次完整请求里，本章的场景是：状态码不是装饰，它决定客户端是重试、跳转、刷新还是放弃。缓存头则决定同一个 URL 能否复用旧响应。\n\n本章要交付的是：为静态资源和 API 分别设计缓存策略，并解释一次 304 响应需要哪些请求头。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：Cache-Control 与 Expires 同时存在时以 Cache-Control 为准；304 不能带正文；不同 CDN 对 Vary 的支持程度不同。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：故意让 ETag 变化（改文件内容）后请求，确认返回 200 而不是 304。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "304 没有响应体，客户端必须复用本地副本；把 304 当 200 解析会得到空 body，这是前端“偶发空白页”的常见原因。",
            "能独立解释「304 与条件请求」的输入、输出和失败条件。",
            "失败时先检查：症状：用户看到别人的数据。",
            "交付证据：故意让 ETag 变化（改文件内容）后请求，确认返回 200 而不是 304。"
          ],
          "practice": "完成本课验证：故意让 ETag 变化（改文件内容）后请求，确认返回 200 而不是 304。 把命令、输出和失败提示写进 README 或测试。"
        }
      ],
      "precision": {
        "thesis": "状态码表达结果语义，缓存头表达“能不能复用、复用多久、什么时候必须回源”。304 不是错误，是协商缓存命中的正常回包。",
        "goals": [
          "能解释本章核心：状态码表达结果语义，缓存头表达“能不能复用、复用多久、什么时候必须回源”。",
          "能跑通最小验证：对一个静态资源连续请求两次，记录第一次 200 的 Cache-Control、ETag，第二次的 304 与请求头 If-None-Match。",
          "能定位一类失败：响应是否缺 Vary、Cache-Control 是否 public 且未按用户隔离。",
          "能交付章节产物：为静态资源和 API 分别设计缓存策略，并解释一次 304 响应需要哪些请求头。"
        ],
        "rules": [
          "2xx 成功、3xx 重定向/缓存、4xx 客户端错误、5xx 服务端错误。",
          "Cache-Control 的 max-age 是相对秒数，s-maxage 只对共享缓存生效；no-store 禁止落盘，no-cache 允许缓存但每次必须校验。",
          "ETag 是资源版本标识，Last-Modified 是最后修改时间；条件请求用 If-None-Match / If-Modified-Since，命中返回 304。",
          "Vary 告诉缓存“同一 URL 还要按哪些请求头分桶”，例如 Accept-Encoding、Authorization；缺 Vary 会把用户相关响应错误共享。"
        ],
        "errors": [
          "症状：用户看到别人的数据。检查：响应是否缺 Vary、Cache-Control 是否 public 且未按用户隔离。",
          "症状：发布后用户仍看到旧资源。检查：HTML 是否被缓存、静态资源是否带 hash、CDN 是否按旧 cache key 命中。",
          "症状：304 后页面空白。检查：前端是否把 304 当 200 解析 body；304 应直接使用缓存。"
        ],
        "boundary": "Cache-Control 与 Expires 同时存在时以 Cache-Control 为准；304 不能带正文；不同 CDN 对 Vary 的支持程度不同。",
        "code": "",
        "output": "",
        "lang": ""
      }
    },
    {
      "id": "network-ch07",
      "part": 4,
      "number": 7,
      "title": "HTTP/2、HTTP/3 与传输性能",
      "summary": "HTTP/2 用多路复用减少连接数，HTTP/3 把传输层换到 QUIC。协议升级解决旧问题，也带来新的排障视角。",
      "goals": [
        "能解释本章核心：HTTP/2 用二进制帧和多路复用解决 HTTP/1.1 的队头阻塞；HTTP/3 用 QUIC 把可靠传输移到 UDP 上，减少握手和丢包恢复延迟。",
        "能跑通最小验证：在 DevTools Protocol 列查看 h2 或 h3；用 `curl --http2 -v` 观察 ALPN 协商结果。",
        "能定位一类失败：是否把大量小资源塞进同一连接、服务端是否频繁 RST_STREAM。",
        "能交付章节产物：用 curl 分别强制 HTTP/1.1、HTTP/2 和 HTTP/3 请求同一页面，记录版本与耗时差异。"
      ],
      "source": "HTTP 语义标准、MDN、Cloudflare 学习中心与 Wireshark 实践",
      "lessons": [
        {
          "id": "network-7-1",
          "title": "7.1 多路复用与流",
          "minutes": 40,
          "lead": "HTTP/2 一条连接可并发多个 stream，每个 stream 有独立 ID；帧类型包括 HEADERS、DATA、SETTINGS、RST_STREAM。",
          "source": "HTTP 语义标准、MDN、Cloudflare 学习中心与 Wireshark 实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "HTTP/2 一条连接可并发多个 stream，每个 stream 有独立 ID；帧类型包括 HEADERS、DATA、SETTINGS、RST_STREAM。\n\n本课位于本章第 1/5 个口径：上一课是「上一章的验收」，下一课是「HPACK 头部压缩」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "HTTP/2 用二进制帧和多路复用解决 HTTP/1.1 的队头阻塞；HTTP/3 用 QUIC 把可靠传输移到 UDP 上，减少握手和丢包恢复延迟。\n\n这一层的典型代价是：HTTP/2 不是“一定更快”；小资源多、连接复用差或代理不支持时，可能仍要走 HTTP/1.1。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "在 DevTools Protocol 列查看 h2 或 h3；用 `curl --http2 -v` 观察 ALPN 协商结果。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "curl --http2 -I https://course.example.com/\ncurl --http3 -I https://course.example.com/\ncurl -w \"http_version=%{http_version} connect=%{time_connect}s total=%{time_total}s\\n\" -o /dev/null -s https://course.example.com/",
              "output": "HTTP/2 200\nhttp_version=2\nHTTP/3 200\nhttp_version=3\nhttp_version=2 connect=0.031s total=0.087s",
              "tip": "HTTP/2 不是“一定更快”；小资源多、连接复用差或代理不支持时，可能仍要走 HTTP/1.1。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：上了 h2 但页面更慢。检查：是否把大量小资源塞进同一连接、服务端是否频繁 RST_STREAM。\n\n• 症状：h3 开启后部分网络打不开。检查：UDP 443 是否被防火墙拦截，是否有 Alt-Svc 缓存导致回退失败。\n\n• 症状：代理后面 h2 握手失败。检查：ALPN 是否透传、代理是否只支持 HTTP/1.1。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在用户在浏览器打开课程社区页面的一次完整请求里，本章的场景是：HTTP/2 用多路复用减少连接数，HTTP/3 把传输层换到 QUIC。协议升级解决旧问题，也带来新的排障视角。\n\n本章要交付的是：用 curl 分别强制 HTTP/1.1、HTTP/2 和 HTTP/3 请求同一页面，记录版本与耗时差异。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：h2 多路复用不等于“无限并发”；浏览器仍有每主机连接上限；h3 需要 UDP 与证书，部分企业网络会阻断。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：在 DevTools Protocol 列查看 h2 或 h3；用 `curl --http2 -v` 观察 ALPN 协商结果。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "HTTP/2 一条连接可并发多个 stream，每个 stream 有独立 ID；帧类型包括 HEADERS、DATA、SETTINGS、RST_STREAM。",
            "能独立解释「多路复用与流」的输入、输出和失败条件。",
            "失败时先检查：症状：上了 h2 但页面更慢。",
            "交付证据：在 DevTools Protocol 列查看 h2 或 h3；用 `curl --http2 -v` 观察 ALPN 协商结果。"
          ],
          "practice": "完成本课验证：在 DevTools Protocol 列查看 h2 或 h3；用 `curl --http2 -v` 观察 ALPN 协商结果。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "network-7-2",
          "title": "7.2 HPACK 头部压缩",
          "minutes": 45,
          "lead": "HPACK 压缩头部，减少重复 Cookie/User-Agent 的体积；动态表让头部压缩有状态，代理必须正确透传。",
          "source": "HTTP 语义标准、MDN、Cloudflare 学习中心与 Wireshark 实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "HPACK 压缩头部，减少重复 Cookie/User-Agent 的体积；动态表让头部压缩有状态，代理必须正确透传。\n\n本课位于本章第 2/5 个口径：上一课是「多路复用与流」，下一课是「队头阻塞与优先级」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "HTTP/2 用二进制帧和多路复用解决 HTTP/1.1 的队头阻塞；HTTP/3 用 QUIC 把可靠传输移到 UDP 上，减少握手和丢包恢复延迟。\n\n这一层的典型代价是：HTTP/2 不是“一定更快”；小资源多、连接复用差或代理不支持时，可能仍要走 HTTP/1.1。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "打开一个 h2 页面，在 Network 里按 Protocol 排序，记录同一连接复用了多少请求。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "curl --http2 -I https://course.example.com/\ncurl --http3 -I https://course.example.com/\ncurl -w \"http_version=%{http_version} connect=%{time_connect}s total=%{time_total}s\\n\" -o /dev/null -s https://course.example.com/",
              "output": "HTTP/2 200\nhttp_version=2\nHTTP/3 200\nhttp_version=3\nhttp_version=2 connect=0.031s total=0.087s",
              "tip": "HTTP/2 不是“一定更快”；小资源多、连接复用差或代理不支持时，可能仍要走 HTTP/1.1。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：上了 h2 但页面更慢。检查：是否把大量小资源塞进同一连接、服务端是否频繁 RST_STREAM。\n\n• 症状：h3 开启后部分网络打不开。检查：UDP 443 是否被防火墙拦截，是否有 Alt-Svc 缓存导致回退失败。\n\n• 症状：代理后面 h2 握手失败。检查：ALPN 是否透传、代理是否只支持 HTTP/1.1。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在用户在浏览器打开课程社区页面的一次完整请求里，本章的场景是：HTTP/2 用多路复用减少连接数，HTTP/3 把传输层换到 QUIC。协议升级解决旧问题，也带来新的排障视角。\n\n本章要交付的是：用 curl 分别强制 HTTP/1.1、HTTP/2 和 HTTP/3 请求同一页面，记录版本与耗时差异。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：h2 多路复用不等于“无限并发”；浏览器仍有每主机连接上限；h3 需要 UDP 与证书，部分企业网络会阻断。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：打开一个 h2 页面，在 Network 里按 Protocol 排序，记录同一连接复用了多少请求。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "HPACK 压缩头部，减少重复 Cookie/User-Agent 的体积；动态表让头部压缩有状态，代理必须正确透传。",
            "能独立解释「HPACK 头部压缩」的输入、输出和失败条件。",
            "失败时先检查：症状：上了 h2 但页面更慢。",
            "交付证据：打开一个 h2 页面，在 Network 里按 Protocol 排序，记录同一连接复用了多少请求。"
          ],
          "practice": "完成本课验证：打开一个 h2 页面，在 Network 里按 Protocol 排序，记录同一连接复用了多少请求。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "network-7-3",
          "title": "7.3 队头阻塞与优先级",
          "minutes": 50,
          "lead": "HTTP/1.1 的队头阻塞主要在连接级；HTTP/2 解决应用层排队，但 TCP 丢包仍会阻塞同连接所有 stream。",
          "source": "HTTP 语义标准、MDN、Cloudflare 学习中心与 Wireshark 实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "HTTP/1.1 的队头阻塞主要在连接级；HTTP/2 解决应用层排队，但 TCP 丢包仍会阻塞同连接所有 stream。\n\n本课位于本章第 3/5 个口径：上一课是「HPACK 头部压缩」，下一课是「QUIC 与 UDP」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "HTTP/2 用二进制帧和多路复用解决 HTTP/1.1 的队头阻塞；HTTP/3 用 QUIC 把可靠传输移到 UDP 上，减少握手和丢包恢复延迟。\n\n这一层的典型代价是：HTTP/2 不是“一定更快”；小资源多、连接复用差或代理不支持时，可能仍要走 HTTP/1.1。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "用 `curl --http1.1` 与 `--http2` 分别请求同一组资源，比较连接数与首字节时间。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "curl --http2 -I https://course.example.com/\ncurl --http3 -I https://course.example.com/\ncurl -w \"http_version=%{http_version} connect=%{time_connect}s total=%{time_total}s\\n\" -o /dev/null -s https://course.example.com/",
              "output": "HTTP/2 200\nhttp_version=2\nHTTP/3 200\nhttp_version=3\nhttp_version=2 connect=0.031s total=0.087s",
              "tip": "HTTP/2 不是“一定更快”；小资源多、连接复用差或代理不支持时，可能仍要走 HTTP/1.1。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：上了 h2 但页面更慢。检查：是否把大量小资源塞进同一连接、服务端是否频繁 RST_STREAM。\n\n• 症状：h3 开启后部分网络打不开。检查：UDP 443 是否被防火墙拦截，是否有 Alt-Svc 缓存导致回退失败。\n\n• 症状：代理后面 h2 握手失败。检查：ALPN 是否透传、代理是否只支持 HTTP/1.1。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在用户在浏览器打开课程社区页面的一次完整请求里，本章的场景是：HTTP/2 用多路复用减少连接数，HTTP/3 把传输层换到 QUIC。协议升级解决旧问题，也带来新的排障视角。\n\n本章要交付的是：用 curl 分别强制 HTTP/1.1、HTTP/2 和 HTTP/3 请求同一页面，记录版本与耗时差异。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：h2 多路复用不等于“无限并发”；浏览器仍有每主机连接上限；h3 需要 UDP 与证书，部分企业网络会阻断。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：用 `curl --http1.1` 与 `--http2` 分别请求同一组资源，比较连接数与首字节时间。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "HTTP/1.1 的队头阻塞主要在连接级；HTTP/2 解决应用层排队，但 TCP 丢包仍会阻塞同连接所有 stream。",
            "能独立解释「队头阻塞与优先级」的输入、输出和失败条件。",
            "失败时先检查：症状：上了 h2 但页面更慢。",
            "交付证据：用 `curl --http1.1` 与 `--http2` 分别请求同一组资源，比较连接数与首字节时间。"
          ],
          "practice": "完成本课验证：用 `curl --http1.1` 与 `--http2` 分别请求同一组资源，比较连接数与首字节时间。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "network-7-4",
          "title": "7.4 QUIC 与 UDP",
          "minutes": 40,
          "lead": "QUIC 把拥塞控制、重传、加密都放进 UDP 之上，握手更快，丢包恢复更细；HTTP/3 是 HTTP 语义跑在 QUIC 上。",
          "source": "HTTP 语义标准、MDN、Cloudflare 学习中心与 Wireshark 实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "QUIC 把拥塞控制、重传、加密都放进 UDP 之上，握手更快，丢包恢复更细；HTTP/3 是 HTTP 语义跑在 QUIC 上。\n\n本课位于本章第 4/5 个口径：上一课是「队头阻塞与优先级」，下一课是「协议选择与降级」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "HTTP/2 用二进制帧和多路复用解决 HTTP/1.1 的队头阻塞；HTTP/3 用 QUIC 把可靠传输移到 UDP 上，减少握手和丢包恢复延迟。\n\n这一层的典型代价是：HTTP/2 不是“一定更快”；小资源多、连接复用差或代理不支持时，可能仍要走 HTTP/1.1。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "用 `openssl s_client -alpn h2` 检查服务端是否支持 h2；再检查 `Alt-Svc` 是否通告 h3。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "curl --http2 -I https://course.example.com/\ncurl --http3 -I https://course.example.com/\ncurl -w \"http_version=%{http_version} connect=%{time_connect}s total=%{time_total}s\\n\" -o /dev/null -s https://course.example.com/",
              "output": "HTTP/2 200\nhttp_version=2\nHTTP/3 200\nhttp_version=3\nhttp_version=2 connect=0.031s total=0.087s",
              "tip": "HTTP/2 不是“一定更快”；小资源多、连接复用差或代理不支持时，可能仍要走 HTTP/1.1。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：上了 h2 但页面更慢。检查：是否把大量小资源塞进同一连接、服务端是否频繁 RST_STREAM。\n\n• 症状：h3 开启后部分网络打不开。检查：UDP 443 是否被防火墙拦截，是否有 Alt-Svc 缓存导致回退失败。\n\n• 症状：代理后面 h2 握手失败。检查：ALPN 是否透传、代理是否只支持 HTTP/1.1。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在用户在浏览器打开课程社区页面的一次完整请求里，本章的场景是：HTTP/2 用多路复用减少连接数，HTTP/3 把传输层换到 QUIC。协议升级解决旧问题，也带来新的排障视角。\n\n本章要交付的是：用 curl 分别强制 HTTP/1.1、HTTP/2 和 HTTP/3 请求同一页面，记录版本与耗时差异。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：h2 多路复用不等于“无限并发”；浏览器仍有每主机连接上限；h3 需要 UDP 与证书，部分企业网络会阻断。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：用 `openssl s_client -alpn h2` 检查服务端是否支持 h2；再检查 `Alt-Svc` 是否通告 h3。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "QUIC 把拥塞控制、重传、加密都放进 UDP 之上，握手更快，丢包恢复更细；HTTP/3 是 HTTP 语义跑在 QUIC 上。",
            "能独立解释「QUIC 与 UDP」的输入、输出和失败条件。",
            "失败时先检查：症状：上了 h2 但页面更慢。",
            "交付证据：用 `openssl s_client -alpn h2` 检查服务端是否支持 h2；再检查 `Alt-Svc` 是否通告 h3。"
          ],
          "practice": "完成本课验证：用 `openssl s_client -alpn h2` 检查服务端是否支持 h2；再检查 `Alt-Svc` 是否通告 h3。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "network-7-5",
          "title": "7.5 协议选择与降级",
          "minutes": 45,
          "lead": "协议选择通常由浏览器和服务器自动协商；降级到 HTTP/1.1 时，连接数、域名分片和资源优先级策略都要重新评估。",
          "source": "HTTP 语义标准、MDN、Cloudflare 学习中心与 Wireshark 实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "协议选择通常由浏览器和服务器自动协商；降级到 HTTP/1.1 时，连接数、域名分片和资源优先级策略都要重新评估。\n\n本课位于本章第 5/5 个口径：上一课是「QUIC 与 UDP」，下一课是「下一章的综合任务」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "HTTP/2 用二进制帧和多路复用解决 HTTP/1.1 的队头阻塞；HTTP/3 用 QUIC 把可靠传输移到 UDP 上，减少握手和丢包恢复延迟。\n\n这一层的典型代价是：HTTP/2 不是“一定更快”；小资源多、连接复用差或代理不支持时，可能仍要走 HTTP/1.1。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "在支持 h3 的站点上禁用 UDP 443，观察浏览器是否回退到 h2，并记录回退后的加载差异。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "curl --http2 -I https://course.example.com/\ncurl --http3 -I https://course.example.com/\ncurl -w \"http_version=%{http_version} connect=%{time_connect}s total=%{time_total}s\\n\" -o /dev/null -s https://course.example.com/",
              "output": "HTTP/2 200\nhttp_version=2\nHTTP/3 200\nhttp_version=3\nhttp_version=2 connect=0.031s total=0.087s",
              "tip": "HTTP/2 不是“一定更快”；小资源多、连接复用差或代理不支持时，可能仍要走 HTTP/1.1。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：上了 h2 但页面更慢。检查：是否把大量小资源塞进同一连接、服务端是否频繁 RST_STREAM。\n\n• 症状：h3 开启后部分网络打不开。检查：UDP 443 是否被防火墙拦截，是否有 Alt-Svc 缓存导致回退失败。\n\n• 症状：代理后面 h2 握手失败。检查：ALPN 是否透传、代理是否只支持 HTTP/1.1。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在用户在浏览器打开课程社区页面的一次完整请求里，本章的场景是：HTTP/2 用多路复用减少连接数，HTTP/3 把传输层换到 QUIC。协议升级解决旧问题，也带来新的排障视角。\n\n本章要交付的是：用 curl 分别强制 HTTP/1.1、HTTP/2 和 HTTP/3 请求同一页面，记录版本与耗时差异。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：h2 多路复用不等于“无限并发”；浏览器仍有每主机连接上限；h3 需要 UDP 与证书，部分企业网络会阻断。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：在支持 h3 的站点上禁用 UDP 443，观察浏览器是否回退到 h2，并记录回退后的加载差异。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "协议选择通常由浏览器和服务器自动协商；降级到 HTTP/1.1 时，连接数、域名分片和资源优先级策略都要重新评估。",
            "能独立解释「协议选择与降级」的输入、输出和失败条件。",
            "失败时先检查：症状：上了 h2 但页面更慢。",
            "交付证据：在支持 h3 的站点上禁用 UDP 443，观察浏览器是否回退到 h2，并记录回退后的加载差异。"
          ],
          "practice": "完成本课验证：在支持 h3 的站点上禁用 UDP 443，观察浏览器是否回退到 h2，并记录回退后的加载差异。 把命令、输出和失败提示写进 README 或测试。"
        }
      ],
      "precision": {
        "thesis": "HTTP/2 用二进制帧和多路复用解决 HTTP/1.1 的队头阻塞；HTTP/3 用 QUIC 把可靠传输移到 UDP 上，减少握手和丢包恢复延迟。",
        "goals": [
          "能解释本章核心：HTTP/2 用二进制帧和多路复用解决 HTTP/1.1 的队头阻塞；HTTP/3 用 QUIC 把可靠传输移到 UDP 上，减少握手和丢包恢复延迟。",
          "能跑通最小验证：在 DevTools Protocol 列查看 h2 或 h3；用 `curl --http2 -v` 观察 ALPN 协商结果。",
          "能定位一类失败：是否把大量小资源塞进同一连接、服务端是否频繁 RST_STREAM。",
          "能交付章节产物：用 curl 分别强制 HTTP/1.1、HTTP/2 和 HTTP/3 请求同一页面，记录版本与耗时差异。"
        ],
        "rules": [
          "HTTP/2 一条连接可并发多个 stream，每个 stream 有独立 ID；帧类型包括 HEADERS、DATA、SETTINGS、RST_STREAM。",
          "HPACK 压缩头部，减少重复 Cookie/User-Agent 的体积；动态表让头部压缩有状态，代理必须正确透传。",
          "HTTP/1.1 的队头阻塞主要在连接级；HTTP/2 解决应用层排队，但 TCP 丢包仍会阻塞同连接所有 stream。",
          "QUIC 把拥塞控制、重传、加密都放进 UDP 之上，握手更快，丢包恢复更细；HTTP/3 是 HTTP 语义跑在 QUIC 上。"
        ],
        "errors": [
          "症状：上了 h2 但页面更慢。检查：是否把大量小资源塞进同一连接、服务端是否频繁 RST_STREAM。",
          "症状：h3 开启后部分网络打不开。检查：UDP 443 是否被防火墙拦截，是否有 Alt-Svc 缓存导致回退失败。",
          "症状：代理后面 h2 握手失败。检查：ALPN 是否透传、代理是否只支持 HTTP/1.1。"
        ],
        "boundary": "h2 多路复用不等于“无限并发”；浏览器仍有每主机连接上限；h3 需要 UDP 与证书，部分企业网络会阻断。",
        "code": "",
        "output": "",
        "lang": ""
      }
    },
    {
      "id": "network-ch08",
      "part": 4,
      "number": 8,
      "title": "代理、Nginx 与 CDN",
      "summary": "真实入口通常不是应用服务器，而是 Nginx、负载均衡和 CDN。转发头、缓存键和超时设置会把问题放大或缩小。",
      "goals": [
        "能解释本章核心：代理是链路上的“中间人”：正向代理替客户端出网，反向代理替服务器接客。",
        "能跑通最小验证：用 `curl -v` 直接访问上游和经过 Nginx 的同一路径，比较响应头中 Server、Via、X-Forwarded-* 的差异。",
        "能定位一类失败：代理是否设置 X-Forwarded-For，应用是否信任代理链。",
        "能交付章节产物：画出一条 Nginx → 后端 → 数据库的请求链路，标出每一层超时和转发头。"
      ],
      "source": "HTTP 语义标准、MDN、Cloudflare 学习中心与 Wireshark 实践",
      "lessons": [
        {
          "id": "network-8-1",
          "title": "8.1 正向代理与反向代理",
          "minutes": 40,
          "lead": "正向代理代表客户端访问外部资源，反向代理代表服务器接收请求；两者都可能改写 Host、X-Forwarded-For、X-Forwarded-Proto。",
          "source": "HTTP 语义标准、MDN、Cloudflare 学习中心与 Wireshark 实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "正向代理代表客户端访问外部资源，反向代理代表服务器接收请求；两者都可能改写 Host、X-Forwarded-For、X-Forwarded-Proto。\n\n本课位于本章第 1/5 个口径：上一课是「上一章的验收」，下一课是「Nginx upstream 与 location」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "代理是链路上的“中间人”：正向代理替客户端出网，反向代理替服务器接客。Nginx/CDN 的缓存键、转发头、超时和重试，决定故障到底发生在哪一跳。\n\n这一层的典型代价是：代理层超时短于后端处理时间，会出现“浏览器 504、后端其实成功了”；两层超时要对齐。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "用 `curl -v` 直接访问上游和经过 Nginx 的同一路径，比较响应头中 Server、Via、X-Forwarded-* 的差异。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "server {\n  listen 443 ssl;\n  server_name course.example.com;\n  location /api/ {\n    proxy_pass http://127.0.0.1:8080;\n    proxy_set_header Host $host;\n    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;\n    proxy_set_header X-Forwarded-Proto $scheme;\n    proxy_read_timeout 30s;\n  }\n}",
              "output": "nginx: configuration file /etc/nginx/nginx.conf test is successful\ncurl -i https://course.example.com/api/health → HTTP/2 200",
              "tip": "代理层超时短于后端处理时间，会出现“浏览器 504、后端其实成功了”；两层超时要对齐。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：应用拿到 127.0.0.1 而不是真实 IP。检查：代理是否设置 X-Forwarded-For，应用是否信任代理链。\n\n• 症状：带斜杠的接口 404。检查：proxy_pass 末尾斜杠与 location 前缀的 URI 拼接规则。\n\n• 症状：CDN 缓存了登录用户页面。检查：缓存键是否包含 Authorization/Cookie，响应是否 private/no-store。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在用户在浏览器打开课程社区页面的一次完整请求里，本章的场景是：真实入口通常不是应用服务器，而是 Nginx、负载均衡和 CDN。转发头、缓存键和超时设置会把问题放大或缩小。\n\n本章要交付的是：画出一条 Nginx → 后端 → 数据库的请求链路，标出每一层超时和转发头。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：X-Forwarded-For 可伪造，只能信任直接代理；Nginx 的 proxy_pass 重写规则与正则 location 有关；CDN 厂商的缓存键语法不同。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：用 `curl -v` 直接访问上游和经过 Nginx 的同一路径，比较响应头中 Server、Via、X-Forwarded-* 的差异。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "正向代理代表客户端访问外部资源，反向代理代表服务器接收请求；两者都可能改写 Host、X-Forwarded-For、X-Forwarded-Proto。",
            "能独立解释「正向代理与反向代理」的输入、输出和失败条件。",
            "失败时先检查：症状：应用拿到 127.0.0.1 而不是真实 IP。",
            "交付证据：用 `curl -v` 直接访问上游和经过 Nginx 的同一路径，比较响应头中 Server、Via、X-Forwarded-* 的差异。"
          ],
          "practice": "完成本课验证：用 `curl -v` 直接访问上游和经过 Nginx 的同一路径，比较响应头中 Server、Via、X-Forwarded-* 的差异。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "network-8-2",
          "title": "8.2 Nginx upstream 与 location",
          "minutes": 45,
          "lead": "Nginx 的 location 决定匹配规则，proxy_pass 决定上游地址；结尾带不带斜杠会改变 URI 拼接结果，必须实测。",
          "source": "HTTP 语义标准、MDN、Cloudflare 学习中心与 Wireshark 实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "Nginx 的 location 决定匹配规则，proxy_pass 决定上游地址；结尾带不带斜杠会改变 URI 拼接结果，必须实测。\n\n本课位于本章第 2/5 个口径：上一课是「正向代理与反向代理」，下一课是「X-Forwarded-For / Proto」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "代理是链路上的“中间人”：正向代理替客户端出网，反向代理替服务器接客。Nginx/CDN 的缓存键、转发头、超时和重试，决定故障到底发生在哪一跳。\n\n这一层的典型代价是：代理层超时短于后端处理时间，会出现“浏览器 504、后端其实成功了”；两层超时要对齐。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "写两个 location：`/api/` 与 `/api`，分别 proxy_pass 到同一上游，观察请求 URI 是否多/少一个斜杠。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "server {\n  listen 443 ssl;\n  server_name course.example.com;\n  location /api/ {\n    proxy_pass http://127.0.0.1:8080;\n    proxy_set_header Host $host;\n    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;\n    proxy_set_header X-Forwarded-Proto $scheme;\n    proxy_read_timeout 30s;\n  }\n}",
              "output": "nginx: configuration file /etc/nginx/nginx.conf test is successful\ncurl -i https://course.example.com/api/health → HTTP/2 200",
              "tip": "代理层超时短于后端处理时间，会出现“浏览器 504、后端其实成功了”；两层超时要对齐。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：应用拿到 127.0.0.1 而不是真实 IP。检查：代理是否设置 X-Forwarded-For，应用是否信任代理链。\n\n• 症状：带斜杠的接口 404。检查：proxy_pass 末尾斜杠与 location 前缀的 URI 拼接规则。\n\n• 症状：CDN 缓存了登录用户页面。检查：缓存键是否包含 Authorization/Cookie，响应是否 private/no-store。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在用户在浏览器打开课程社区页面的一次完整请求里，本章的场景是：真实入口通常不是应用服务器，而是 Nginx、负载均衡和 CDN。转发头、缓存键和超时设置会把问题放大或缩小。\n\n本章要交付的是：画出一条 Nginx → 后端 → 数据库的请求链路，标出每一层超时和转发头。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：X-Forwarded-For 可伪造，只能信任直接代理；Nginx 的 proxy_pass 重写规则与正则 location 有关；CDN 厂商的缓存键语法不同。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：写两个 location：`/api/` 与 `/api`，分别 proxy_pass 到同一上游，观察请求 URI 是否多/少一个斜杠。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "Nginx 的 location 决定匹配规则，proxy_pass 决定上游地址；结尾带不带斜杠会改变 URI 拼接结果，必须实测。",
            "能独立解释「Nginx upstream 与 location」的输入、输出和失败条件。",
            "失败时先检查：症状：应用拿到 127.0.0.1 而不是真实 IP。",
            "交付证据：写两个 location：`/api/` 与 `/api`，分别 proxy_pass 到同一上游，观察请求 URI 是否多/少一个斜杠。"
          ],
          "practice": "完成本课验证：写两个 location：`/api/` 与 `/api`，分别 proxy_pass 到同一上游，观察请求 URI 是否多/少一个斜杠。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "network-8-3",
          "title": "8.3 X-Forwarded-For / Proto",
          "minutes": 50,
          "lead": "X-Forwarded-For 是逗号分隔的代理链，最左通常是客户端，但可被伪造；应用只应信任自己直接相连的代理追加的那一段。",
          "source": "HTTP 语义标准、MDN、Cloudflare 学习中心与 Wireshark 实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "X-Forwarded-For 是逗号分隔的代理链，最左通常是客户端，但可被伪造；应用只应信任自己直接相连的代理追加的那一段。\n\n本课位于本章第 3/5 个口径：上一课是「Nginx upstream 与 location」，下一课是「CDN 缓存键与回源」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "代理是链路上的“中间人”：正向代理替客户端出网，反向代理替服务器接客。Nginx/CDN 的缓存键、转发头、超时和重试，决定故障到底发生在哪一跳。\n\n这一层的典型代价是：代理层超时短于后端处理时间，会出现“浏览器 504、后端其实成功了”；两层超时要对齐。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "在 Nginx 日志里打印 `$http_x_forwarded_for` 与 `$remote_addr`，用带伪造 XFF 的请求验证应用是否错误信任。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "server {\n  listen 443 ssl;\n  server_name course.example.com;\n  location /api/ {\n    proxy_pass http://127.0.0.1:8080;\n    proxy_set_header Host $host;\n    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;\n    proxy_set_header X-Forwarded-Proto $scheme;\n    proxy_read_timeout 30s;\n  }\n}",
              "output": "nginx: configuration file /etc/nginx/nginx.conf test is successful\ncurl -i https://course.example.com/api/health → HTTP/2 200",
              "tip": "代理层超时短于后端处理时间，会出现“浏览器 504、后端其实成功了”；两层超时要对齐。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：应用拿到 127.0.0.1 而不是真实 IP。检查：代理是否设置 X-Forwarded-For，应用是否信任代理链。\n\n• 症状：带斜杠的接口 404。检查：proxy_pass 末尾斜杠与 location 前缀的 URI 拼接规则。\n\n• 症状：CDN 缓存了登录用户页面。检查：缓存键是否包含 Authorization/Cookie，响应是否 private/no-store。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在用户在浏览器打开课程社区页面的一次完整请求里，本章的场景是：真实入口通常不是应用服务器，而是 Nginx、负载均衡和 CDN。转发头、缓存键和超时设置会把问题放大或缩小。\n\n本章要交付的是：画出一条 Nginx → 后端 → 数据库的请求链路，标出每一层超时和转发头。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：X-Forwarded-For 可伪造，只能信任直接代理；Nginx 的 proxy_pass 重写规则与正则 location 有关；CDN 厂商的缓存键语法不同。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：在 Nginx 日志里打印 `$http_x_forwarded_for` 与 `$remote_addr`，用带伪造 XFF 的请求验证应用是否错误信任。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "X-Forwarded-For 是逗号分隔的代理链，最左通常是客户端，但可被伪造；应用只应信任自己直接相连的代理追加的那一段。",
            "能独立解释「X-Forwarded-For / Proto」的输入、输出和失败条件。",
            "失败时先检查：症状：应用拿到 127.0.0.1 而不是真实 IP。",
            "交付证据：在 Nginx 日志里打印 `$http_x_forwarded_for` 与 `$remote_addr`，用带伪造 XFF 的请求验证应用是否错误信任。"
          ],
          "practice": "完成本课验证：在 Nginx 日志里打印 `$http_x_forwarded_for` 与 `$remote_addr`，用带伪造 XFF 的请求验证应用是否错误信任。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "network-8-4",
          "title": "8.4 CDN 缓存键与回源",
          "minutes": 40,
          "lead": "CDN 缓存键通常由 host + path + query + 指定头组成；漏掉 Vary 或查询参数会导致缓存错内容，缓存键过细又会降低命中率。",
          "source": "HTTP 语义标准、MDN、Cloudflare 学习中心与 Wireshark 实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "CDN 缓存键通常由 host + path + query + 指定头组成；漏掉 Vary 或查询参数会导致缓存错内容，缓存键过细又会降低命中率。\n\n本课位于本章第 4/5 个口径：上一课是「X-Forwarded-For / Proto」，下一课是「超时与重试链路」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "代理是链路上的“中间人”：正向代理替客户端出网，反向代理替服务器接客。Nginx/CDN 的缓存键、转发头、超时和重试，决定故障到底发生在哪一跳。\n\n这一层的典型代价是：代理层超时短于后端处理时间，会出现“浏览器 504、后端其实成功了”；两层超时要对齐。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "给静态资源加 `Cache-Control: public, max-age=31536000, immutable`，再改文件名，确认 CDN 命中新 key。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "server {\n  listen 443 ssl;\n  server_name course.example.com;\n  location /api/ {\n    proxy_pass http://127.0.0.1:8080;\n    proxy_set_header Host $host;\n    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;\n    proxy_set_header X-Forwarded-Proto $scheme;\n    proxy_read_timeout 30s;\n  }\n}",
              "output": "nginx: configuration file /etc/nginx/nginx.conf test is successful\ncurl -i https://course.example.com/api/health → HTTP/2 200",
              "tip": "代理层超时短于后端处理时间，会出现“浏览器 504、后端其实成功了”；两层超时要对齐。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：应用拿到 127.0.0.1 而不是真实 IP。检查：代理是否设置 X-Forwarded-For，应用是否信任代理链。\n\n• 症状：带斜杠的接口 404。检查：proxy_pass 末尾斜杠与 location 前缀的 URI 拼接规则。\n\n• 症状：CDN 缓存了登录用户页面。检查：缓存键是否包含 Authorization/Cookie，响应是否 private/no-store。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在用户在浏览器打开课程社区页面的一次完整请求里，本章的场景是：真实入口通常不是应用服务器，而是 Nginx、负载均衡和 CDN。转发头、缓存键和超时设置会把问题放大或缩小。\n\n本章要交付的是：画出一条 Nginx → 后端 → 数据库的请求链路，标出每一层超时和转发头。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：X-Forwarded-For 可伪造，只能信任直接代理；Nginx 的 proxy_pass 重写规则与正则 location 有关；CDN 厂商的缓存键语法不同。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：给静态资源加 `Cache-Control: public, max-age=31536000, immutable`，再改文件名，确认 CDN 命中新 key。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "CDN 缓存键通常由 host + path + query + 指定头组成；漏掉 Vary 或查询参数会导致缓存错内容，缓存键过细又会降低命中率。",
            "能独立解释「CDN 缓存键与回源」的输入、输出和失败条件。",
            "失败时先检查：症状：应用拿到 127.0.0.1 而不是真实 IP。",
            "交付证据：给静态资源加 `Cache-Control: public, max-age=31536000, immutable`，再改文件名，确认 CDN 命中新 key。"
          ],
          "practice": "完成本课验证：给静态资源加 `Cache-Control: public, max-age=31536000, immutable`，再改文件名，确认 CDN 命中新 key。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "network-8-5",
          "title": "8.5 超时与重试链路",
          "minutes": 45,
          "lead": "超时分为连接超时、发送超时、读取超时；重试必须只对幂等请求或带幂等键的请求开启，否则会放大副作用。",
          "source": "HTTP 语义标准、MDN、Cloudflare 学习中心与 Wireshark 实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "超时分为连接超时、发送超时、读取超时；重试必须只对幂等请求或带幂等键的请求开启，否则会放大副作用。\n\n本课位于本章第 5/5 个口径：上一课是「CDN 缓存键与回源」，下一课是「下一章的综合任务」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "代理是链路上的“中间人”：正向代理替客户端出网，反向代理替服务器接客。Nginx/CDN 的缓存键、转发头、超时和重试，决定故障到底发生在哪一跳。\n\n这一层的典型代价是：代理层超时短于后端处理时间，会出现“浏览器 504、后端其实成功了”；两层超时要对齐。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "把 proxy_read_timeout 调小，制造上游慢响应，记录 504 与上游 200 的时间差。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "server {\n  listen 443 ssl;\n  server_name course.example.com;\n  location /api/ {\n    proxy_pass http://127.0.0.1:8080;\n    proxy_set_header Host $host;\n    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;\n    proxy_set_header X-Forwarded-Proto $scheme;\n    proxy_read_timeout 30s;\n  }\n}",
              "output": "nginx: configuration file /etc/nginx/nginx.conf test is successful\ncurl -i https://course.example.com/api/health → HTTP/2 200",
              "tip": "代理层超时短于后端处理时间，会出现“浏览器 504、后端其实成功了”；两层超时要对齐。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：应用拿到 127.0.0.1 而不是真实 IP。检查：代理是否设置 X-Forwarded-For，应用是否信任代理链。\n\n• 症状：带斜杠的接口 404。检查：proxy_pass 末尾斜杠与 location 前缀的 URI 拼接规则。\n\n• 症状：CDN 缓存了登录用户页面。检查：缓存键是否包含 Authorization/Cookie，响应是否 private/no-store。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在用户在浏览器打开课程社区页面的一次完整请求里，本章的场景是：真实入口通常不是应用服务器，而是 Nginx、负载均衡和 CDN。转发头、缓存键和超时设置会把问题放大或缩小。\n\n本章要交付的是：画出一条 Nginx → 后端 → 数据库的请求链路，标出每一层超时和转发头。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：X-Forwarded-For 可伪造，只能信任直接代理；Nginx 的 proxy_pass 重写规则与正则 location 有关；CDN 厂商的缓存键语法不同。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：把 proxy_read_timeout 调小，制造上游慢响应，记录 504 与上游 200 的时间差。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "超时分为连接超时、发送超时、读取超时；重试必须只对幂等请求或带幂等键的请求开启，否则会放大副作用。",
            "能独立解释「超时与重试链路」的输入、输出和失败条件。",
            "失败时先检查：症状：应用拿到 127.0.0.1 而不是真实 IP。",
            "交付证据：把 proxy_read_timeout 调小，制造上游慢响应，记录 504 与上游 200 的时间差。"
          ],
          "practice": "完成本课验证：把 proxy_read_timeout 调小，制造上游慢响应，记录 504 与上游 200 的时间差。 把命令、输出和失败提示写进 README 或测试。"
        }
      ],
      "precision": {
        "thesis": "代理是链路上的“中间人”：正向代理替客户端出网，反向代理替服务器接客。Nginx/CDN 的缓存键、转发头、超时和重试，决定故障到底发生在哪一跳。",
        "goals": [
          "能解释本章核心：代理是链路上的“中间人”：正向代理替客户端出网，反向代理替服务器接客。",
          "能跑通最小验证：用 `curl -v` 直接访问上游和经过 Nginx 的同一路径，比较响应头中 Server、Via、X-Forwarded-* 的差异。",
          "能定位一类失败：代理是否设置 X-Forwarded-For，应用是否信任代理链。",
          "能交付章节产物：画出一条 Nginx → 后端 → 数据库的请求链路，标出每一层超时和转发头。"
        ],
        "rules": [
          "正向代理代表客户端访问外部资源，反向代理代表服务器接收请求；两者都可能改写 Host、X-Forwarded-For、X-Forwarded-Proto。",
          "Nginx 的 location 决定匹配规则，proxy_pass 决定上游地址；结尾带不带斜杠会改变 URI 拼接结果，必须实测。",
          "X-Forwarded-For 是逗号分隔的代理链，最左通常是客户端，但可被伪造；应用只应信任自己直接相连的代理追加的那一段。",
          "CDN 缓存键通常由 host + path + query + 指定头组成；漏掉 Vary 或查询参数会导致缓存错内容，缓存键过细又会降低命中率。"
        ],
        "errors": [
          "症状：应用拿到 127.0.0.1 而不是真实 IP。检查：代理是否设置 X-Forwarded-For，应用是否信任代理链。",
          "症状：带斜杠的接口 404。检查：proxy_pass 末尾斜杠与 location 前缀的 URI 拼接规则。",
          "症状：CDN 缓存了登录用户页面。检查：缓存键是否包含 Authorization/Cookie，响应是否 private/no-store。"
        ],
        "boundary": "X-Forwarded-For 可伪造，只能信任直接代理；Nginx 的 proxy_pass 重写规则与正则 location 有关；CDN 厂商的缓存键语法不同。",
        "code": "",
        "output": "",
        "lang": ""
      }
    },
    {
      "id": "network-ch09",
      "part": 5,
      "number": 9,
      "title": "WebSocket、SSE 与实时通道",
      "summary": "不是所有实时都用 WebSocket。SSE 单向推送更简单，WebSocket 双向但要处理心跳、重连和鉴权。",
      "goals": [
        "能解释本章核心：WebSocket 是全双工长连接，SSE 是服务器到客户端的单向流。",
        "能跑通最小验证：用浏览器 WebSocket 客户端连接测试服务，在 DevTools 的 Messages 里观察 101 响应与帧；再断开网络，记录 close code。",
        "能定位一类失败：Nginx/负载均衡是否配置 Upgrade/Connection 头与读超时。",
        "能交付章节产物：分别用 SSE 和 WebSocket 做一个最小推送，记录断线后的重连行为和鉴权方式。"
      ],
      "source": "HTTP 语义标准、MDN、Cloudflare 学习中心与 Wireshark 实践",
      "lessons": [
        {
          "id": "network-9-1",
          "title": "9.1 HTTP Upgrade 与 101",
          "minutes": 40,
          "lead": "WebSocket 通过 HTTP Upgrade 请求切换协议，服务端返回 101；之后帧不再走 HTTP 语义，代理必须支持 upgrade 透传。",
          "source": "HTTP 语义标准、MDN、Cloudflare 学习中心与 Wireshark 实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "WebSocket 通过 HTTP Upgrade 请求切换协议，服务端返回 101；之后帧不再走 HTTP 语义，代理必须支持 upgrade 透传。\n\n本课位于本章第 1/5 个口径：上一课是「上一章的验收」，下一课是「WebSocket 帧与心跳」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "WebSocket 是全双工长连接，SSE 是服务器到客户端的单向流。两者都建立在 HTTP 升级或流式响应上，但鉴权、重连、心跳和背压策略完全不同。\n\n这一层的典型代价是：把 JWT 放在 URL query 里会被日志和代理记录；实时连接也要走 Authorization 或短期票据。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "用浏览器 WebSocket 客户端连接测试服务，在 DevTools 的 Messages 里观察 101 响应与帧；再断开网络，记录 close code。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "curl -N https://course.example.com/api/events\n# data: {\"type\":\"progress\",\"lessonId\":12}\n\nwebsocat wss://course.example.com/ws\n# {\"type\":\"ping\"} → {\"type\":\"pong\"}",
              "output": "event: progress\ndata: {\"lessonId\":12,\"percent\":80}\n\n{\"type\":\"pong\"}",
              "tip": "把 JWT 放在 URL query 里会被日志和代理记录；实时连接也要走 Authorization 或短期票据。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：本地 WebSocket 正常，线上 101 后立即断开。检查：Nginx/负载均衡是否配置 Upgrade/Connection 头与读超时。\n\n• 症状：SSE 收不到消息。检查：代理是否缓冲响应、Content-Type 是否正确、是否被 gzip 延迟。\n\n• 症状：断线后疯狂重连。检查：是否固定 1 秒重试；改为指数退避加随机抖动。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在用户在浏览器打开课程社区页面的一次完整请求里，本章的场景是：不是所有实时都用 WebSocket。SSE 单向推送更简单，WebSocket 双向但要处理心跳、重连和鉴权。\n\n本章要交付的是：分别用 SSE 和 WebSocket 做一个最小推送，记录断线后的重连行为和鉴权方式。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：WebSocket 不是“永久连接”，中间设备会按空闲超时断开；SSE 在 HTTP/1.1 下占用连接数，h2 下多路复用但仍有代理缓冲。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：用浏览器 WebSocket 客户端连接测试服务，在 DevTools 的 Messages 里观察 101 响应与帧；再断开网络，记录 close code。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "WebSocket 通过 HTTP Upgrade 请求切换协议，服务端返回 101；之后帧不再走 HTTP 语义，代理必须支持 upgrade 透传。",
            "能独立解释「HTTP Upgrade 与 101」的输入、输出和失败条件。",
            "失败时先检查：症状：本地 WebSocket 正常，线上 101 后立即断开。",
            "交付证据：用浏览器 WebSocket 客户端连接测试服务，在 DevTools 的 Messages 里观察 101 响应与帧；再断开网络，记录 close code。"
          ],
          "practice": "完成本课验证：用浏览器 WebSocket 客户端连接测试服务，在 DevTools 的 Messages 里观察 101 响应与帧；再断开网络，记录 close code。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "network-9-2",
          "title": "9.2 WebSocket 帧与心跳",
          "minutes": 45,
          "lead": "WebSocket 帧有 opcode、掩码、payload 长度；客户端到服务器的帧必须掩码。心跳用 ping/pong 保活，应用层还要处理断线重连。",
          "source": "HTTP 语义标准、MDN、Cloudflare 学习中心与 Wireshark 实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "WebSocket 帧有 opcode、掩码、payload 长度；客户端到服务器的帧必须掩码。心跳用 ping/pong 保活，应用层还要处理断线重连。\n\n本课位于本章第 2/5 个口径：上一课是「HTTP Upgrade 与 101」，下一课是「SSE 的 text/event-stream」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "WebSocket 是全双工长连接，SSE 是服务器到客户端的单向流。两者都建立在 HTTP 升级或流式响应上，但鉴权、重连、心跳和背压策略完全不同。\n\n这一层的典型代价是：把 JWT 放在 URL query 里会被日志和代理记录；实时连接也要走 Authorization 或短期票据。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "用 `curl -N -H \"Accept: text/event-stream\"` 连接 SSE 端点，观察 data 行和自动重连行为。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "curl -N https://course.example.com/api/events\n# data: {\"type\":\"progress\",\"lessonId\":12}\n\nwebsocat wss://course.example.com/ws\n# {\"type\":\"ping\"} → {\"type\":\"pong\"}",
              "output": "event: progress\ndata: {\"lessonId\":12,\"percent\":80}\n\n{\"type\":\"pong\"}",
              "tip": "把 JWT 放在 URL query 里会被日志和代理记录；实时连接也要走 Authorization 或短期票据。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：本地 WebSocket 正常，线上 101 后立即断开。检查：Nginx/负载均衡是否配置 Upgrade/Connection 头与读超时。\n\n• 症状：SSE 收不到消息。检查：代理是否缓冲响应、Content-Type 是否正确、是否被 gzip 延迟。\n\n• 症状：断线后疯狂重连。检查：是否固定 1 秒重试；改为指数退避加随机抖动。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在用户在浏览器打开课程社区页面的一次完整请求里，本章的场景是：不是所有实时都用 WebSocket。SSE 单向推送更简单，WebSocket 双向但要处理心跳、重连和鉴权。\n\n本章要交付的是：分别用 SSE 和 WebSocket 做一个最小推送，记录断线后的重连行为和鉴权方式。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：WebSocket 不是“永久连接”，中间设备会按空闲超时断开；SSE 在 HTTP/1.1 下占用连接数，h2 下多路复用但仍有代理缓冲。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：用 `curl -N -H \"Accept: text/event-stream\"` 连接 SSE 端点，观察 data 行和自动重连行为。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "WebSocket 帧有 opcode、掩码、payload 长度；客户端到服务器的帧必须掩码。",
            "能独立解释「WebSocket 帧与心跳」的输入、输出和失败条件。",
            "失败时先检查：症状：本地 WebSocket 正常，线上 101 后立即断开。",
            "交付证据：用 `curl -N -H \"Accept: text/event-stream\"` 连接 SSE 端点，观察 data 行和自动重连行为。"
          ],
          "practice": "完成本课验证：用 `curl -N -H \"Accept: text/event-stream\"` 连接 SSE 端点，观察 data 行和自动重连行为。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "network-9-3",
          "title": "9.3 SSE 的 text/event-stream",
          "minutes": 50,
          "lead": "SSE 使用 `Content-Type: text/event-stream`，事件以 `data:` 行推送；它天然支持自动重连，但只能服务器→客户端单向。",
          "source": "HTTP 语义标准、MDN、Cloudflare 学习中心与 Wireshark 实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "SSE 使用 `Content-Type: text/event-stream`，事件以 `data:` 行推送；它天然支持自动重连，但只能服务器→客户端单向。\n\n本课位于本章第 3/5 个口径：上一课是「WebSocket 帧与心跳」，下一课是「断线重连与退避」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "WebSocket 是全双工长连接，SSE 是服务器到客户端的单向流。两者都建立在 HTTP 升级或流式响应上，但鉴权、重连、心跳和背压策略完全不同。\n\n这一层的典型代价是：把 JWT 放在 URL query 里会被日志和代理记录；实时连接也要走 Authorization 或短期票据。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "把服务端心跳间隔调成 30 秒，客户端 35 秒无消息就重连；记录一次完整的重连日志。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "curl -N https://course.example.com/api/events\n# data: {\"type\":\"progress\",\"lessonId\":12}\n\nwebsocat wss://course.example.com/ws\n# {\"type\":\"ping\"} → {\"type\":\"pong\"}",
              "output": "event: progress\ndata: {\"lessonId\":12,\"percent\":80}\n\n{\"type\":\"pong\"}",
              "tip": "把 JWT 放在 URL query 里会被日志和代理记录；实时连接也要走 Authorization 或短期票据。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：本地 WebSocket 正常，线上 101 后立即断开。检查：Nginx/负载均衡是否配置 Upgrade/Connection 头与读超时。\n\n• 症状：SSE 收不到消息。检查：代理是否缓冲响应、Content-Type 是否正确、是否被 gzip 延迟。\n\n• 症状：断线后疯狂重连。检查：是否固定 1 秒重试；改为指数退避加随机抖动。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在用户在浏览器打开课程社区页面的一次完整请求里，本章的场景是：不是所有实时都用 WebSocket。SSE 单向推送更简单，WebSocket 双向但要处理心跳、重连和鉴权。\n\n本章要交付的是：分别用 SSE 和 WebSocket 做一个最小推送，记录断线后的重连行为和鉴权方式。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：WebSocket 不是“永久连接”，中间设备会按空闲超时断开；SSE 在 HTTP/1.1 下占用连接数，h2 下多路复用但仍有代理缓冲。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：把服务端心跳间隔调成 30 秒，客户端 35 秒无消息就重连；记录一次完整的重连日志。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "SSE 使用 `Content-Type: text/event-stream`，事件以 `data:` 行推送；它天然支持自动重连，但只能服务器→客户端单向。",
            "能独立解释「SSE 的 text/event-stream」的输入、输出和失败条件。",
            "失败时先检查：症状：本地 WebSocket 正常，线上 101 后立即断开。",
            "交付证据：把服务端心跳间隔调成 30 秒，客户端 35 秒无消息就重连；记录一次完整的重连日志。"
          ],
          "practice": "完成本课验证：把服务端心跳间隔调成 30 秒，客户端 35 秒无消息就重连；记录一次完整的重连日志。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "network-9-4",
          "title": "9.4 断线重连与退避",
          "minutes": 40,
          "lead": "断线重连要用指数退避 + 抖动，并携带 Last-Event-ID 续传；无脑 1 秒重连会在故障时形成重连风暴。",
          "source": "HTTP 语义标准、MDN、Cloudflare 学习中心与 Wireshark 实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "断线重连要用指数退避 + 抖动，并携带 Last-Event-ID 续传；无脑 1 秒重连会在故障时形成重连风暴。\n\n本课位于本章第 4/5 个口径：上一课是「SSE 的 text/event-stream」，下一课是「实时通道的鉴权」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "WebSocket 是全双工长连接，SSE 是服务器到客户端的单向流。两者都建立在 HTTP 升级或流式响应上，但鉴权、重连、心跳和背压策略完全不同。\n\n这一层的典型代价是：把 JWT 放在 URL query 里会被日志和代理记录；实时连接也要走 Authorization 或短期票据。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "用两个不同 Origin 发起 WebSocket 握手，确认服务端是否校验 Origin；不要只依赖前端限制。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "curl -N https://course.example.com/api/events\n# data: {\"type\":\"progress\",\"lessonId\":12}\n\nwebsocat wss://course.example.com/ws\n# {\"type\":\"ping\"} → {\"type\":\"pong\"}",
              "output": "event: progress\ndata: {\"lessonId\":12,\"percent\":80}\n\n{\"type\":\"pong\"}",
              "tip": "把 JWT 放在 URL query 里会被日志和代理记录；实时连接也要走 Authorization 或短期票据。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：本地 WebSocket 正常，线上 101 后立即断开。检查：Nginx/负载均衡是否配置 Upgrade/Connection 头与读超时。\n\n• 症状：SSE 收不到消息。检查：代理是否缓冲响应、Content-Type 是否正确、是否被 gzip 延迟。\n\n• 症状：断线后疯狂重连。检查：是否固定 1 秒重试；改为指数退避加随机抖动。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在用户在浏览器打开课程社区页面的一次完整请求里，本章的场景是：不是所有实时都用 WebSocket。SSE 单向推送更简单，WebSocket 双向但要处理心跳、重连和鉴权。\n\n本章要交付的是：分别用 SSE 和 WebSocket 做一个最小推送，记录断线后的重连行为和鉴权方式。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：WebSocket 不是“永久连接”，中间设备会按空闲超时断开；SSE 在 HTTP/1.1 下占用连接数，h2 下多路复用但仍有代理缓冲。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：用两个不同 Origin 发起 WebSocket 握手，确认服务端是否校验 Origin；不要只依赖前端限制。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "断线重连要用指数退避 + 抖动，并携带 Last-Event-ID 续传；无脑 1 秒重连会在故障时形成重连风暴。",
            "能独立解释「断线重连与退避」的输入、输出和失败条件。",
            "失败时先检查：症状：本地 WebSocket 正常，线上 101 后立即断开。",
            "交付证据：用两个不同 Origin 发起 WebSocket 握手，确认服务端是否校验 Origin；不要只依赖前端限制。"
          ],
          "practice": "完成本课验证：用两个不同 Origin 发起 WebSocket 握手，确认服务端是否校验 Origin；不要只依赖前端限制。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "network-9-5",
          "title": "9.5 实时通道的鉴权",
          "minutes": 45,
          "lead": "实时通道鉴权不能只靠 URL 里的长期 token；应在握手阶段校验短期票据、Origin 和用户权限，并定期重新校验。",
          "source": "HTTP 语义标准、MDN、Cloudflare 学习中心与 Wireshark 实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "实时通道鉴权不能只靠 URL 里的长期 token；应在握手阶段校验短期票据、Origin 和用户权限，并定期重新校验。\n\n本课位于本章第 5/5 个口径：上一课是「断线重连与退避」，下一课是「下一章的综合任务」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "WebSocket 是全双工长连接，SSE 是服务器到客户端的单向流。两者都建立在 HTTP 升级或流式响应上，但鉴权、重连、心跳和背压策略完全不同。\n\n这一层的典型代价是：把 JWT 放在 URL query 里会被日志和代理记录；实时连接也要走 Authorization 或短期票据。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "模拟 100 个客户端同时断线重连，观察重连曲线；加入指数退避后再对比。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "curl -N https://course.example.com/api/events\n# data: {\"type\":\"progress\",\"lessonId\":12}\n\nwebsocat wss://course.example.com/ws\n# {\"type\":\"ping\"} → {\"type\":\"pong\"}",
              "output": "event: progress\ndata: {\"lessonId\":12,\"percent\":80}\n\n{\"type\":\"pong\"}",
              "tip": "把 JWT 放在 URL query 里会被日志和代理记录；实时连接也要走 Authorization 或短期票据。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：本地 WebSocket 正常，线上 101 后立即断开。检查：Nginx/负载均衡是否配置 Upgrade/Connection 头与读超时。\n\n• 症状：SSE 收不到消息。检查：代理是否缓冲响应、Content-Type 是否正确、是否被 gzip 延迟。\n\n• 症状：断线后疯狂重连。检查：是否固定 1 秒重试；改为指数退避加随机抖动。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在用户在浏览器打开课程社区页面的一次完整请求里，本章的场景是：不是所有实时都用 WebSocket。SSE 单向推送更简单，WebSocket 双向但要处理心跳、重连和鉴权。\n\n本章要交付的是：分别用 SSE 和 WebSocket 做一个最小推送，记录断线后的重连行为和鉴权方式。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：WebSocket 不是“永久连接”，中间设备会按空闲超时断开；SSE 在 HTTP/1.1 下占用连接数，h2 下多路复用但仍有代理缓冲。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：模拟 100 个客户端同时断线重连，观察重连曲线；加入指数退避后再对比。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "实时通道鉴权不能只靠 URL 里的长期 token；应在握手阶段校验短期票据、Origin 和用户权限，并定期重新校验。",
            "能独立解释「实时通道的鉴权」的输入、输出和失败条件。",
            "失败时先检查：症状：本地 WebSocket 正常，线上 101 后立即断开。",
            "交付证据：模拟 100 个客户端同时断线重连，观察重连曲线；加入指数退避后再对比。"
          ],
          "practice": "完成本课验证：模拟 100 个客户端同时断线重连，观察重连曲线；加入指数退避后再对比。 把命令、输出和失败提示写进 README 或测试。"
        }
      ],
      "precision": {
        "thesis": "WebSocket 是全双工长连接，SSE 是服务器到客户端的单向流。两者都建立在 HTTP 升级或流式响应上，但鉴权、重连、心跳和背压策略完全不同。",
        "goals": [
          "能解释本章核心：WebSocket 是全双工长连接，SSE 是服务器到客户端的单向流。",
          "能跑通最小验证：用浏览器 WebSocket 客户端连接测试服务，在 DevTools 的 Messages 里观察 101 响应与帧；再断开网络，记录 close code。",
          "能定位一类失败：Nginx/负载均衡是否配置 Upgrade/Connection 头与读超时。",
          "能交付章节产物：分别用 SSE 和 WebSocket 做一个最小推送，记录断线后的重连行为和鉴权方式。"
        ],
        "rules": [
          "WebSocket 通过 HTTP Upgrade 请求切换协议，服务端返回 101；之后帧不再走 HTTP 语义，代理必须支持 upgrade 透传。",
          "WebSocket 帧有 opcode、掩码、payload 长度；客户端到服务器的帧必须掩码。",
          "SSE 使用 `Content-Type: text/event-stream`，事件以 `data:` 行推送；它天然支持自动重连，但只能服务器→客户端单向。",
          "断线重连要用指数退避 + 抖动，并携带 Last-Event-ID 续传；无脑 1 秒重连会在故障时形成重连风暴。"
        ],
        "errors": [
          "症状：本地 WebSocket 正常，线上 101 后立即断开。检查：Nginx/负载均衡是否配置 Upgrade/Connection 头与读超时。",
          "症状：SSE 收不到消息。检查：代理是否缓冲响应、Content-Type 是否正确、是否被 gzip 延迟。",
          "症状：断线后疯狂重连。检查：是否固定 1 秒重试；改为指数退避加随机抖动。"
        ],
        "boundary": "WebSocket 不是“永久连接”，中间设备会按空闲超时断开；SSE 在 HTTP/1.1 下占用连接数，h2 下多路复用但仍有代理缓冲。",
        "code": "",
        "output": "",
        "lang": ""
      }
    },
    {
      "id": "network-ch10",
      "part": 5,
      "number": 10,
      "title": "curl、DevTools 与超时排障",
      "summary": "排障的核心不是工具多，而是分层。先确认 DNS，再确认连接和 TLS，再看首字节和后端日志，最后才怀疑代码。",
      "goals": [
        "能解释本章核心：排障的顺序比工具更重要：先用 curl -w 分层拿时间，再用 DevTools 看浏览器侧，再抓包确认链路上的字节，最后才看应用日志。",
        "能跑通最小验证：对一个线上 URL 执行 `curl -w` 分层计时，连续跑 5 次，记录 P50/P95 与最慢阶段。",
        "能定位一类失败：先看 DNS 与连接阶段；如果 DNS 占比高，查解析器与 TTL，不要先优化 SQL。",
        "能交付章节产物：对一个慢请求做分层计时，写出 DNS、连接、TLS、TTFB、总耗时，并给出下一步排查方向。"
      ],
      "source": "HTTP 语义标准、MDN、Cloudflare 学习中心与 Wireshark 实践",
      "lessons": [
        {
          "id": "network-10-1",
          "title": "10.1 curl -v / -w 的读法",
          "minutes": 40,
          "lead": "curl -v 显示请求头、响应头与连接过程；-w 用变量输出 dns/connect/tls/ttfb/total，适合做可复现的分层基线。",
          "source": "HTTP 语义标准、MDN、Cloudflare 学习中心与 Wireshark 实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "curl -v 显示请求头、响应头与连接过程；-w 用变量输出 dns/connect/tls/ttfb/total，适合做可复现的分层基线。\n\n本课位于本章第 1/5 个口径：上一课是「上一章的验收」，下一课是「DevTools 网络面板」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "排障的顺序比工具更重要：先用 curl -w 分层拿时间，再用 DevTools 看浏览器侧，再抓包确认链路上的字节，最后才看应用日志。\n\n这一层的典型代价是：把所有超时都归因于“网络不好”没有证据；TTFB 高但连接快，问题往往在后端或数据库。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "对一个线上 URL 执行 `curl -w` 分层计时，连续跑 5 次，记录 P50/P95 与最慢阶段。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "curl -v --max-time 10 https://course.example.com/api/courses\ncurl -w \"dns=%{time_namelookup} connect=%{time_connect} tls=%{time_appconnect} ttfb=%{time_starttransfer} total=%{time_total}\\n\" -o /dev/null -s https://course.example.com/\n# 只在自有测试环境抓包\nsudo tcpdump -i any -n port 443 -c 20",
              "output": "dns=0.018s connect=0.030s tls=0.055s ttfb=2.100s total=2.130s\n# TTFB 高，连接与 TLS 正常 → 重点查后端/代理",
              "tip": "把所有超时都归因于“网络不好”没有证据；TTFB 高但连接快，问题往往在后端或数据库。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：所有请求都慢。检查：先看 DNS 与连接阶段；如果 DNS 占比高，查解析器与 TTL，不要先优化 SQL。\n\n• 症状：curl 超时但浏览器正常。检查：代理环境变量、IPv6 优先、证书链和客户端超时设置可能不同。\n\n• 症状：抓包看到 RST。检查：服务端 backlog、防火墙、TLS 版本或 SNI 不匹配；RST 不是“网络玄学”。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在用户在浏览器打开课程社区页面的一次完整请求里，本章的场景是：排障的核心不是工具多，而是分层。先确认 DNS，再确认连接和 TLS，再看首字节和后端日志，最后才怀疑代码。\n\n本章要交付的是：对一个慢请求做分层计时，写出 DNS、连接、TLS、TTFB、总耗时，并给出下一步排查方向。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：curl 的计时受本机与网络影响，不能代表所有用户；DevTools 的 from cache 包含内存缓存与磁盘缓存；抓包涉及隐私，生产环境需授权。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：对一个线上 URL 执行 `curl -w` 分层计时，连续跑 5 次，记录 P50/P95 与最慢阶段。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "curl -v 显示请求头、响应头与连接过程；-w 用变量输出 dns/connect/tls/ttfb/total，适合做可复现的分层基线。",
            "能独立解释「curl -v / -w 的读法」的输入、输出和失败条件。",
            "失败时先检查：症状：所有请求都慢。",
            "交付证据：对一个线上 URL 执行 `curl -w` 分层计时，连续跑 5 次，记录 P50/P95 与最慢阶段。"
          ],
          "practice": "完成本课验证：对一个线上 URL 执行 `curl -w` 分层计时，连续跑 5 次，记录 P50/P95 与最慢阶段。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "network-10-2",
          "title": "10.2 DevTools 网络面板",
          "minutes": 45,
          "lead": "DevTools Network 的 Timing 面板把排队、DNS、连接、TLS、等待、下载拆开；Size 列的 from cache / 304 能解释“为什么没发请求”。",
          "source": "HTTP 语义标准、MDN、Cloudflare 学习中心与 Wireshark 实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "DevTools Network 的 Timing 面板把排队、DNS、连接、TLS、等待、下载拆开；Size 列的 from cache / 304 能解释“为什么没发请求”。\n\n本课位于本章第 2/5 个口径：上一课是「curl -v / -w 的读法」，下一课是「tcpdump 抓包边界」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "排障的顺序比工具更重要：先用 curl -w 分层拿时间，再用 DevTools 看浏览器侧，再抓包确认链路上的字节，最后才看应用日志。\n\n这一层的典型代价是：把所有超时都归因于“网络不好”没有证据；TTFB 高但连接快，问题往往在后端或数据库。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "在 DevTools 里找一个 304 请求，展开 Timing，记录 Queueing、Stalled、Content Download 各耗时。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "curl -v --max-time 10 https://course.example.com/api/courses\ncurl -w \"dns=%{time_namelookup} connect=%{time_connect} tls=%{time_appconnect} ttfb=%{time_starttransfer} total=%{time_total}\\n\" -o /dev/null -s https://course.example.com/\n# 只在自有测试环境抓包\nsudo tcpdump -i any -n port 443 -c 20",
              "output": "dns=0.018s connect=0.030s tls=0.055s ttfb=2.100s total=2.130s\n# TTFB 高，连接与 TLS 正常 → 重点查后端/代理",
              "tip": "把所有超时都归因于“网络不好”没有证据；TTFB 高但连接快，问题往往在后端或数据库。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：所有请求都慢。检查：先看 DNS 与连接阶段；如果 DNS 占比高，查解析器与 TTL，不要先优化 SQL。\n\n• 症状：curl 超时但浏览器正常。检查：代理环境变量、IPv6 优先、证书链和客户端超时设置可能不同。\n\n• 症状：抓包看到 RST。检查：服务端 backlog、防火墙、TLS 版本或 SNI 不匹配；RST 不是“网络玄学”。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在用户在浏览器打开课程社区页面的一次完整请求里，本章的场景是：排障的核心不是工具多，而是分层。先确认 DNS，再确认连接和 TLS，再看首字节和后端日志，最后才怀疑代码。\n\n本章要交付的是：对一个慢请求做分层计时，写出 DNS、连接、TLS、TTFB、总耗时，并给出下一步排查方向。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：curl 的计时受本机与网络影响，不能代表所有用户；DevTools 的 from cache 包含内存缓存与磁盘缓存；抓包涉及隐私，生产环境需授权。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：在 DevTools 里找一个 304 请求，展开 Timing，记录 Queueing、Stalled、Content Download 各耗时。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "DevTools Network 的 Timing 面板把排队、DNS、连接、TLS、等待、下载拆开；Size 列的 from cache / 304 能解释“为什么没发请求”。",
            "能独立解释「DevTools 网络面板」的输入、输出和失败条件。",
            "失败时先检查：症状：所有请求都慢。",
            "交付证据：在 DevTools 里找一个 304 请求，展开 Timing，记录 Queueing、Stalled、Content Download 各耗时。"
          ],
          "practice": "完成本课验证：在 DevTools 里找一个 304 请求，展开 Timing，记录 Queueing、Stalled、Content Download 各耗时。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "network-10-3",
          "title": "10.3 tcpdump 抓包边界",
          "minutes": 50,
          "lead": "tcpdump 适合确认 SYN、RST、重传和 TLS 握手；抓包只能看到网卡上的字节，不能解释应用层 500。",
          "source": "HTTP 语义标准、MDN、Cloudflare 学习中心与 Wireshark 实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "tcpdump 适合确认 SYN、RST、重传和 TLS 握手；抓包只能看到网卡上的字节，不能解释应用层 500。\n\n本课位于本章第 3/5 个口径：上一课是「DevTools 网络面板」，下一课是「区分连接超时与读取超时」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "排障的顺序比工具更重要：先用 curl -w 分层拿时间，再用 DevTools 看浏览器侧，再抓包确认链路上的字节，最后才看应用日志。\n\n这一层的典型代价是：把所有超时都归因于“网络不好”没有证据；TTFB 高但连接快，问题往往在后端或数据库。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "用 `tcpdump -i any -n port 443` 抓 10 秒握手，确认 SYN/SYN-ACK/ACK 是否完整；只读不修改。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "curl -v --max-time 10 https://course.example.com/api/courses\ncurl -w \"dns=%{time_namelookup} connect=%{time_connect} tls=%{time_appconnect} ttfb=%{time_starttransfer} total=%{time_total}\\n\" -o /dev/null -s https://course.example.com/\n# 只在自有测试环境抓包\nsudo tcpdump -i any -n port 443 -c 20",
              "output": "dns=0.018s connect=0.030s tls=0.055s ttfb=2.100s total=2.130s\n# TTFB 高，连接与 TLS 正常 → 重点查后端/代理",
              "tip": "把所有超时都归因于“网络不好”没有证据；TTFB 高但连接快，问题往往在后端或数据库。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：所有请求都慢。检查：先看 DNS 与连接阶段；如果 DNS 占比高，查解析器与 TTL，不要先优化 SQL。\n\n• 症状：curl 超时但浏览器正常。检查：代理环境变量、IPv6 优先、证书链和客户端超时设置可能不同。\n\n• 症状：抓包看到 RST。检查：服务端 backlog、防火墙、TLS 版本或 SNI 不匹配；RST 不是“网络玄学”。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在用户在浏览器打开课程社区页面的一次完整请求里，本章的场景是：排障的核心不是工具多，而是分层。先确认 DNS，再确认连接和 TLS，再看首字节和后端日志，最后才怀疑代码。\n\n本章要交付的是：对一个慢请求做分层计时，写出 DNS、连接、TLS、TTFB、总耗时，并给出下一步排查方向。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：curl 的计时受本机与网络影响，不能代表所有用户；DevTools 的 from cache 包含内存缓存与磁盘缓存；抓包涉及隐私，生产环境需授权。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：用 `tcpdump -i any -n port 443` 抓 10 秒握手，确认 SYN/SYN-ACK/ACK 是否完整；只读不修改。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "tcpdump 适合确认 SYN、RST、重传和 TLS 握手；抓包只能看到网卡上的字节，不能解释应用层 500。",
            "能独立解释「tcpdump 抓包边界」的输入、输出和失败条件。",
            "失败时先检查：症状：所有请求都慢。",
            "交付证据：用 `tcpdump -i any -n port 443` 抓 10 秒握手，确认 SYN/SYN-ACK/ACK 是否完整；只读不修改。"
          ],
          "practice": "完成本课验证：用 `tcpdump -i any -n port 443` 抓 10 秒握手，确认 SYN/SYN-ACK/ACK 是否完整；只读不修改。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "network-10-4",
          "title": "10.4 区分连接超时与读取超时",
          "minutes": 40,
          "lead": "连接超时通常是 SYN 没回；读取超时是连接已建立但服务器迟迟不返回；两者对应的排查方向完全不同。",
          "source": "HTTP 语义标准、MDN、Cloudflare 学习中心与 Wireshark 实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "连接超时通常是 SYN 没回；读取超时是连接已建立但服务器迟迟不返回；两者对应的排查方向完全不同。\n\n本课位于本章第 4/5 个口径：上一课是「tcpdump 抓包边界」，下一课是「一次完整的故障复盘」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "排障的顺序比工具更重要：先用 curl -w 分层拿时间，再用 DevTools 看浏览器侧，再抓包确认链路上的字节，最后才看应用日志。\n\n这一层的典型代价是：把所有超时都归因于“网络不好”没有证据；TTFB 高但连接快，问题往往在后端或数据库。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "构造一个连接超时（访问被防火墙丢弃的端口）和一个读取超时（上游 sleep 10 秒），比较 curl 报错文本。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "curl -v --max-time 10 https://course.example.com/api/courses\ncurl -w \"dns=%{time_namelookup} connect=%{time_connect} tls=%{time_appconnect} ttfb=%{time_starttransfer} total=%{time_total}\\n\" -o /dev/null -s https://course.example.com/\n# 只在自有测试环境抓包\nsudo tcpdump -i any -n port 443 -c 20",
              "output": "dns=0.018s connect=0.030s tls=0.055s ttfb=2.100s total=2.130s\n# TTFB 高，连接与 TLS 正常 → 重点查后端/代理",
              "tip": "把所有超时都归因于“网络不好”没有证据；TTFB 高但连接快，问题往往在后端或数据库。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：所有请求都慢。检查：先看 DNS 与连接阶段；如果 DNS 占比高，查解析器与 TTL，不要先优化 SQL。\n\n• 症状：curl 超时但浏览器正常。检查：代理环境变量、IPv6 优先、证书链和客户端超时设置可能不同。\n\n• 症状：抓包看到 RST。检查：服务端 backlog、防火墙、TLS 版本或 SNI 不匹配；RST 不是“网络玄学”。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在用户在浏览器打开课程社区页面的一次完整请求里，本章的场景是：排障的核心不是工具多，而是分层。先确认 DNS，再确认连接和 TLS，再看首字节和后端日志，最后才怀疑代码。\n\n本章要交付的是：对一个慢请求做分层计时，写出 DNS、连接、TLS、TTFB、总耗时，并给出下一步排查方向。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：curl 的计时受本机与网络影响，不能代表所有用户；DevTools 的 from cache 包含内存缓存与磁盘缓存；抓包涉及隐私，生产环境需授权。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：构造一个连接超时（访问被防火墙丢弃的端口）和一个读取超时（上游 sleep 10 秒），比较 curl 报错文本。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "连接超时通常是 SYN 没回；读取超时是连接已建立但服务器迟迟不返回；两者对应的排查方向完全不同。",
            "能独立解释「区分连接超时与读取超时」的输入、输出和失败条件。",
            "失败时先检查：症状：所有请求都慢。",
            "交付证据：构造一个连接超时（访问被防火墙丢弃的端口）和一个读取超时（上游 sleep 10 秒），比较 curl 报错文本。"
          ],
          "practice": "完成本课验证：构造一个连接超时（访问被防火墙丢弃的端口）和一个读取超时（上游 sleep 10 秒），比较 curl 报错文本。 把命令、输出和失败提示写进 README 或测试。"
        },
        {
          "id": "network-10-5",
          "title": "10.5 一次完整的故障复盘",
          "minutes": 45,
          "lead": "故障复盘要写清时间线、影响面、直接原因、根因、修复和回归；只写“重启后恢复”无法防止下一次。",
          "source": "HTTP 语义标准、MDN、Cloudflare 学习中心与 Wireshark 实践",
          "sections": [
            {
              "h": "精确口径：本课只钉住一个点",
              "p": "故障复盘要写清时间线、影响面、直接原因、根因、修复和回归；只写“重启后恢复”无法防止下一次。\n\n本课位于本章第 5/5 个口径：上一课是「区分连接超时与读取超时」，下一课是「下一章的综合任务」。不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。"
            },
            {
              "h": "深入一层：机制与代价",
              "p": "排障的顺序比工具更重要：先用 curl -w 分层拿时间，再用 DevTools 看浏览器侧，再抓包确认链路上的字节，最后才看应用日志。\n\n这一层的典型代价是：把所有超时都归因于“网络不好”没有证据；TTFB 高但连接快，问题往往在后端或数据库。 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。"
            },
            {
              "h": "最小验证：先跑基线，再改一个变量",
              "p": "写一份 5 行故障复盘：现象、时间线、直接原因、根因、回归验证；把命令和输出附在最后。\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。没有基线，就无法判断差异来自代码、环境还是网络。",
              "code": "curl -v --max-time 10 https://course.example.com/api/courses\ncurl -w \"dns=%{time_namelookup} connect=%{time_connect} tls=%{time_appconnect} ttfb=%{time_starttransfer} total=%{time_total}\\n\" -o /dev/null -s https://course.example.com/\n# 只在自有测试环境抓包\nsudo tcpdump -i any -n port 443 -c 20",
              "output": "dns=0.018s connect=0.030s tls=0.055s ttfb=2.100s total=2.130s\n# TTFB 高，连接与 TLS 正常 → 重点查后端/代理",
              "tip": "把所有超时都归因于“网络不好”没有证据；TTFB 高但连接快，问题往往在后端或数据库。"
            },
            {
              "h": "排错清单：按症状定位",
              "p": "• 症状：所有请求都慢。检查：先看 DNS 与连接阶段；如果 DNS 占比高，查解析器与 TTL，不要先优化 SQL。\n\n• 症状：curl 超时但浏览器正常。检查：代理环境变量、IPv6 优先、证书链和客户端超时设置可能不同。\n\n• 症状：抓包看到 RST。检查：服务端 backlog、防火墙、TLS 版本或 SNI 不匹配；RST 不是“网络玄学”。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "在用户在浏览器打开课程社区页面的一次完整请求里，本章的场景是：排障的核心不是工具多，而是分层。先确认 DNS，再确认连接和 TLS，再看首字节和后端日志，最后才怀疑代码。\n\n本章要交付的是：对一个慢请求做分层计时，写出 DNS、连接、TLS、TTFB、总耗时，并给出下一步排查方向。。把上面的验证动作落进 README、脚本、代码或测试；至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。"
            },
            {
              "h": "边界、反例与验收",
              "p": "边界先记牢：curl 的计时受本机与网络影响，不能代表所有用户；DevTools 的 from cache 包含内存缓存与磁盘缓存；抓包涉及隐私，生产环境需授权。\n\n反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n验收：写一份 5 行故障复盘：现象、时间线、直接原因、根因、回归验证；把命令和输出附在最后。 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "故障复盘要写清时间线、影响面、直接原因、根因、修复和回归；只写“重启后恢复”无法防止下一次。",
            "能独立解释「一次完整的故障复盘」的输入、输出和失败条件。",
            "失败时先检查：症状：所有请求都慢。",
            "交付证据：写一份 5 行故障复盘：现象、时间线、直接原因、根因、回归验证；把命令和输出附在最后。"
          ],
          "practice": "完成本课验证：写一份 5 行故障复盘：现象、时间线、直接原因、根因、回归验证；把命令和输出附在最后。 把命令、输出和失败提示写进 README 或测试。"
        }
      ],
      "precision": {
        "thesis": "排障的顺序比工具更重要：先用 curl -w 分层拿时间，再用 DevTools 看浏览器侧，再抓包确认链路上的字节，最后才看应用日志。",
        "goals": [
          "能解释本章核心：排障的顺序比工具更重要：先用 curl -w 分层拿时间，再用 DevTools 看浏览器侧，再抓包确认链路上的字节，最后才看应用日志。",
          "能跑通最小验证：对一个线上 URL 执行 `curl -w` 分层计时，连续跑 5 次，记录 P50/P95 与最慢阶段。",
          "能定位一类失败：先看 DNS 与连接阶段；如果 DNS 占比高，查解析器与 TTL，不要先优化 SQL。",
          "能交付章节产物：对一个慢请求做分层计时，写出 DNS、连接、TLS、TTFB、总耗时，并给出下一步排查方向。"
        ],
        "rules": [
          "curl -v 显示请求头、响应头与连接过程；-w 用变量输出 dns/connect/tls/ttfb/total，适合做可复现的分层基线。",
          "DevTools Network 的 Timing 面板把排队、DNS、连接、TLS、等待、下载拆开；Size 列的 from cache / 304 能解释“为什么没发请求”。",
          "tcpdump 适合确认 SYN、RST、重传和 TLS 握手；抓包只能看到网卡上的字节，不能解释应用层 500。",
          "连接超时通常是 SYN 没回；读取超时是连接已建立但服务器迟迟不返回；两者对应的排查方向完全不同。"
        ],
        "errors": [
          "症状：所有请求都慢。检查：先看 DNS 与连接阶段；如果 DNS 占比高，查解析器与 TTL，不要先优化 SQL。",
          "症状：curl 超时但浏览器正常。检查：代理环境变量、IPv6 优先、证书链和客户端超时设置可能不同。",
          "症状：抓包看到 RST。检查：服务端 backlog、防火墙、TLS 版本或 SNI 不匹配；RST 不是“网络玄学”。"
        ],
        "boundary": "curl 的计时受本机与网络影响，不能代表所有用户；DevTools 的 from cache 包含内存缓存与磁盘缓存；抓包涉及隐私，生产环境需授权。",
        "code": "",
        "output": "",
        "lang": ""
      }
    },
    {
      "id": "network-ch11",
      "part": 6,
      "number": "11",
      "title": "生产网络排障",
      "summary": "线上“打不开”从来不是一个问题，而是 DNS、TLS、HTTP、代理和超时中的某一层。这一章训练你用证据逐层排除，而不是重启服务。",
      "goals": [
        "能用 dig 判断 DNS 是 authoritative、recursive 还是 negative cache 问题。",
        "能用 openssl 检查证书链、SAN 和到期时间。",
        "能解释 HTTP/2 多路复用与 HTTP/3 的差异，并做同 URL 对比。",
        "能从 Nginx 状态码和 Trace 定位 502/504 的上游。"
      ],
      "source": "HTTP 语义标准、MDN、Cloudflare 学习中心与 Wireshark 实践",
      "lessons": [
        {
          "id": "network-11-1",
          "title": "11.1 DNS 缓存、TTL 与负缓存",
          "minutes": 60,
          "lead": "改了解析却没生效，通常不是 DNS 没改，而是某一层缓存还记着旧答案。 这一课只处理「生产网络排障」里的一个具体动作：**DNS 缓存、TTL 与负缓存**。先做一次最小实验，再把它接进课程社区的公网入口，最后用一个反例确认自己真的能解释结果。",
          "source": "HTTP 语义标准、MDN、Cloudflare 学习中心与 Wireshark 实践",
          "sections": [
            {
              "h": "生产环境为什么会卡在这里",
              "p": "改了解析却没生效，通常不是 DNS 没改，而是某一层缓存还记着旧答案。\n\n线上“打不开”从来不是一个问题，而是 DNS、TLS、HTTP、代理和超时中的某一层。这一章训练你用证据逐层排除，而不是重启服务。 本课聚焦 **DNS 缓存、TTL 与负缓存**，目标不是背概念，而是能说清它的输入、输出、失败条件和可复查证据。"
            },
            {
              "h": "最小实验：DNS 缓存、TTL 与负缓存",
              "p": "先只改一个变量，把输出跑成可预测的基线；不要同时动项目里的十个地方。执行时把命令、版本和当前目录一起记下来，否则下次复现会分不清是代码变了还是环境变了。",
              "code": "dig +trace course.example.com A\ndig @1.1.1.1 course.example.com A +noall +answer\ndig course.example.com A +ttl\n# 观察 TTL、CNAME 和 NXDOMAIN 的负缓存",
              "output": "course.example.com. 300 IN A 203.0.113.42\n;; TTL: 300\n;; status: NXDOMAIN (negative TTL 300)",
              "tip": "切解析前先降 TTL；负缓存也会让故障延长，排障要同时问 authoritative 和 recursive。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "把这一章接进课程社区：用户看到的是一个页面，背后却是 DNS、TLS、CDN、反代和上游服务五段链路。\n\n具体到 **DNS 缓存、TTL 与负缓存**，它不是一段演示代码，而是要写进配置、代码、文档或测试的一项能力。先接最小成功路径，再补失败路径、观测点和回滚方式。"
            },
            {
              "h": "边界、反例与验收",
              "p": "反例先记住：切解析前先降 TTL；负缓存也会让故障延长，排障要同时问 authoritative 和 recursive。\n\n本章验收：用三种 resolver 对比同一域名，记录 TTL 和负缓存行为。做不到就回到实验重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "线上“打不开”从来不是一个问题，而是 DNS、TLS、HTTP、代理和超时中的某一层。这一章训练你用证据逐层排除，而不是重启服务。",
            "能把「DNS 缓存、TTL 与负缓存」放回一次真实请求、一次发布或一次故障复盘，而不是只会背定义。",
            "失败时先检查：切解析前先降 TTL；负缓存也会让故障延长，排障要同时问 authoritative 和 recursive。",
            "交付证据：用三种 resolver 对比同一域名，记录 TTL 和负缓存行为。"
          ],
          "practice": "在课程社区的公网入口中完成一次「DNS 缓存、TTL 与负缓存」的最小实验，并把命令、输出和失败提示写进 README 或测试。验收线：用三种 resolver 对比同一域名，记录 TTL 和负缓存行为。"
        },
        {
          "id": "network-11-2",
          "title": "11.2 证书链、SAN 与 mTLS",
          "minutes": 60,
          "lead": "浏览器能打开不代表证书链完整。curl、Java 客户端和移动端对中间证书的容忍度并不一样。 这一课只处理「生产网络排障」里的一个具体动作：**证书链、SAN 与 mTLS**。先做一次最小实验，再把它接进课程社区的公网入口，最后用一个反例确认自己真的能解释结果。",
          "source": "HTTP 语义标准、MDN、Cloudflare 学习中心与 Wireshark 实践",
          "sections": [
            {
              "h": "生产环境为什么会卡在这里",
              "p": "浏览器能打开不代表证书链完整。curl、Java 客户端和移动端对中间证书的容忍度并不一样。\n\n线上“打不开”从来不是一个问题，而是 DNS、TLS、HTTP、代理和超时中的某一层。这一章训练你用证据逐层排除，而不是重启服务。 本课聚焦 **证书链、SAN 与 mTLS**，目标不是背概念，而是能说清它的输入、输出、失败条件和可复查证据。"
            },
            {
              "h": "最小实验：证书链、SAN 与 mTLS",
              "p": "先只改一个变量，把输出跑成可预测的基线；不要同时动项目里的十个地方。执行时把命令、版本和当前目录一起记下来，否则下次复现会分不清是代码变了还是环境变了。",
              "code": "openssl s_client -connect course.example.com:443 \\\n  -servername course.example.com -showcerts </dev/null 2>/dev/null \\\n  | openssl x509 -noout -subject -issuer -dates \\\n  -ext subjectAltName",
              "output": "subject=CN=course.example.com\nissuer=C=US, O=Let's Encrypt, CN=R11\nnotBefore=Nov  1 00:00:00 2026 GMT\nnotAfter=Jan 30 23:59:59 2027 GMT\nX509v3 Subject Alternative Name:\n    DNS:course.example.com, DNS:www.course.example.com",
              "tip": "证书链不完整时浏览器可能正常、curl 失败；mTLS 还要检查客户端证书的 CA 和用途。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "把这一章接进课程社区：用户看到的是一个页面，背后却是 DNS、TLS、CDN、反代和上游服务五段链路。\n\n具体到 **证书链、SAN 与 mTLS**，它不是一段演示代码，而是要写进配置、代码、文档或测试的一项能力。先接最小成功路径，再补失败路径、观测点和回滚方式。"
            },
            {
              "h": "边界、反例与验收",
              "p": "反例先记住：证书链不完整时浏览器可能正常、curl 失败；mTLS 还要检查客户端证书的 CA 和用途。\n\n本章验收：输出证书链、SAN、到期日，并模拟缺中间证书的失败。做不到就回到实验重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "线上“打不开”从来不是一个问题，而是 DNS、TLS、HTTP、代理和超时中的某一层。这一章训练你用证据逐层排除，而不是重启服务。",
            "能把「证书链、SAN 与 mTLS」放回一次真实请求、一次发布或一次故障复盘，而不是只会背定义。",
            "失败时先检查：证书链不完整时浏览器可能正常、curl 失败；mTLS 还要检查客户端证书的 CA 和用途。",
            "交付证据：输出证书链、SAN、到期日，并模拟缺中间证书的失败。"
          ],
          "practice": "在课程社区的公网入口中完成一次「证书链、SAN 与 mTLS」的最小实验，并把命令、输出和失败提示写进 README 或测试。验收线：输出证书链、SAN、到期日，并模拟缺中间证书的失败。"
        },
        {
          "id": "network-11-3",
          "title": "11.3 HTTP/2、HTTP/3 与连接复用",
          "minutes": 60,
          "lead": "HTTP/2 解决应用层队头阻塞，HTTP/3 把传输层也换成了 QUIC；但 UDP 443 被防火墙丢掉时，页面会退化成 h2 或 h1。 这一课只处理「生产网络排障」里的一个具体动作：**HTTP/2、HTTP/3 与连接复用**。先做一次最小实验，再把它接进课程社区的公网入口，最后用一个反例确认自己真的能解释结果。",
          "source": "HTTP 语义标准、MDN、Cloudflare 学习中心与 Wireshark 实践",
          "sections": [
            {
              "h": "生产环境为什么会卡在这里",
              "p": "HTTP/2 解决应用层队头阻塞，HTTP/3 把传输层也换成了 QUIC；但 UDP 443 被防火墙丢掉时，页面会退化成 h2 或 h1。\n\n线上“打不开”从来不是一个问题，而是 DNS、TLS、HTTP、代理和超时中的某一层。这一章训练你用证据逐层排除，而不是重启服务。 本课聚焦 **HTTP/2、HTTP/3 与连接复用**，目标不是背概念，而是能说清它的输入、输出、失败条件和可复查证据。"
            },
            {
              "h": "最小实验：HTTP/2、HTTP/3 与连接复用",
              "p": "先只改一个变量，把输出跑成可预测的基线；不要同时动项目里的十个地方。执行时把命令、版本和当前目录一起记下来，否则下次复现会分不清是代码变了还是环境变了。",
              "code": "curl --http2 -sS -o /dev/null \\\n  -w 'http=%{http_version} connect=%{time_connect} tls=%{time_appconnect} ttfb=%{time_starttransfer}\\n' \\\n  https://course.example.com/api/courses\ncurl --http3 -sS -o /dev/null -w 'http=%{http_version}\\n' \\\n  https://course.example.com/",
              "output": "http=2 connect=0.041 tls=0.096 ttfb=0.184\nhttp=3\n# 若 h3 超时，检查 UDP 443 与 Alt-Svc",
              "tip": "QUIC 走 UDP 443，很多企业防火墙默认丢；Alt-Svc 缓存也会影响回退。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "把这一章接进课程社区：用户看到的是一个页面，背后却是 DNS、TLS、CDN、反代和上游服务五段链路。\n\n具体到 **HTTP/2、HTTP/3 与连接复用**，它不是一段演示代码，而是要写进配置、代码、文档或测试的一项能力。先接最小成功路径，再补失败路径、观测点和回滚方式。"
            },
            {
              "h": "边界、反例与验收",
              "p": "反例先记住：QUIC 走 UDP 443，很多企业防火墙默认丢；Alt-Svc 缓存也会影响回退。\n\n本章验收：同一 URL 做 h1/h2/h3 对比，解释连接和 TTFB 差异。做不到就回到实验重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "线上“打不开”从来不是一个问题，而是 DNS、TLS、HTTP、代理和超时中的某一层。这一章训练你用证据逐层排除，而不是重启服务。",
            "能把「HTTP/2、HTTP/3 与连接复用」放回一次真实请求、一次发布或一次故障复盘，而不是只会背定义。",
            "失败时先检查：QUIC 走 UDP 443，很多企业防火墙默认丢；Alt-Svc 缓存也会影响回退。",
            "交付证据：同一 URL 做 h1/h2/h3 对比，解释连接和 TTFB 差异。"
          ],
          "practice": "在课程社区的公网入口中完成一次「HTTP/2、HTTP/3 与连接复用」的最小实验，并把命令、输出和失败提示写进 README 或测试。验收线：同一 URL 做 h1/h2/h3 对比，解释连接和 TTFB 差异。"
        },
        {
          "id": "network-11-4",
          "title": "11.4 反向代理超时与 502/504",
          "minutes": 60,
          "lead": "502 是上游给了坏响应，504 是上游没在约定时间内响应。只把超时调大，通常只是把故障拖长。 这一课只处理「生产网络排障」里的一个具体动作：**反向代理超时与 502/504**。先做一次最小实验，再把它接进课程社区的公网入口，最后用一个反例确认自己真的能解释结果。",
          "source": "HTTP 语义标准、MDN、Cloudflare 学习中心与 Wireshark 实践",
          "sections": [
            {
              "h": "生产环境为什么会卡在这里",
              "p": "502 是上游给了坏响应，504 是上游没在约定时间内响应。只把超时调大，通常只是把故障拖长。\n\n线上“打不开”从来不是一个问题，而是 DNS、TLS、HTTP、代理和超时中的某一层。这一章训练你用证据逐层排除，而不是重启服务。 本课聚焦 **反向代理超时与 502/504**，目标不是背概念，而是能说清它的输入、输出、失败条件和可复查证据。"
            },
            {
              "h": "最小实验：反向代理超时与 502/504",
              "p": "先只改一个变量，把输出跑成可预测的基线；不要同时动项目里的十个地方。执行时把命令、版本和当前目录一起记下来，否则下次复现会分不清是代码变了还是环境变了。",
              "code": "upstream course_api {\n  server 127.0.0.1:8080;\n  keepalive 32;\n}\nlocation /api/ {\n  proxy_connect_timeout 3s;\n  proxy_read_timeout 15s;\n  proxy_next_upstream error timeout http_502;\n  add_header X-Upstream $upstream_status always;\n}",
              "output": "GET /api/courses 200 X-Upstream: 200\nGET /api/slow 504 X-Upstream: 504\n# 上游日志：request took 18.2s",
              "tip": "先看上游耗时和连接池，再决定超时；504 多半是上游慢，不是 Nginx 慢。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "把这一章接进课程社区：用户看到的是一个页面，背后却是 DNS、TLS、CDN、反代和上游服务五段链路。\n\n具体到 **反向代理超时与 502/504**，它不是一段演示代码，而是要写进配置、代码、文档或测试的一项能力。先接最小成功路径，再补失败路径、观测点和回滚方式。"
            },
            {
              "h": "边界、反例与验收",
              "p": "反例先记住：先看上游耗时和连接池，再决定超时；504 多半是上游慢，不是 Nginx 慢。\n\n本章验收：用慢接口复现 504，定位到 upstream 时间与连接池。做不到就回到实验重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "线上“打不开”从来不是一个问题，而是 DNS、TLS、HTTP、代理和超时中的某一层。这一章训练你用证据逐层排除，而不是重启服务。",
            "能把「反向代理超时与 502/504」放回一次真实请求、一次发布或一次故障复盘，而不是只会背定义。",
            "失败时先检查：先看上游耗时和连接池，再决定超时；504 多半是上游慢，不是 Nginx 慢。",
            "交付证据：用慢接口复现 504，定位到 upstream 时间与连接池。"
          ],
          "practice": "在课程社区的公网入口中完成一次「反向代理超时与 502/504」的最小实验，并把命令、输出和失败提示写进 README 或测试。验收线：用慢接口复现 504，定位到 upstream 时间与连接池。"
        },
        {
          "id": "network-11-5",
          "title": "11.5 用 Trace 串起网络证据",
          "minutes": 60,
          "lead": "一次请求跨网关、服务、数据库和队列，没有 trace id，你只能在不同日志里猜是不是同一件事。 这一课只处理「生产网络排障」里的一个具体动作：**用 Trace 串起网络证据**。先做一次最小实验，再把它接进课程社区的公网入口，最后用一个反例确认自己真的能解释结果。",
          "source": "HTTP 语义标准、MDN、Cloudflare 学习中心与 Wireshark 实践",
          "sections": [
            {
              "h": "生产环境为什么会卡在这里",
              "p": "一次请求跨网关、服务、数据库和队列，没有 trace id，你只能在不同日志里猜是不是同一件事。\n\n线上“打不开”从来不是一个问题，而是 DNS、TLS、HTTP、代理和超时中的某一层。这一章训练你用证据逐层排除，而不是重启服务。 本课聚焦 **用 Trace 串起网络证据**，目标不是背概念，而是能说清它的输入、输出、失败条件和可复查证据。"
            },
            {
              "h": "最小实验：用 Trace 串起网络证据",
              "p": "先只改一个变量，把输出跑成可预测的基线；不要同时动项目里的十个地方。执行时把命令、版本和当前目录一起记下来，否则下次复现会分不清是代码变了还是环境变了。",
              "code": "curl -H 'traceparent: 00-4bf92f3577b34da6a3ce929d0e0e4736-00f067aa0ba902b7-01' \\\n  https://course.example.com/api/courses/42\nrg '4bf92f3577b34da6a3ce929d0e0e4736' /var/log/course-api/*.log",
              "output": "gateway  span=7d3f 200 18ms\napi      span=91ac 200 42ms trace=4bf92f...\ndb       span=2b10 SELECT courses 12ms",
              "tip": "trace id 要贯穿网关、服务、数据库和异步任务；采样率要能覆盖错误请求。"
            },
            {
              "h": "接进课程社区：从能跑变成能交付",
              "p": "把这一章接进课程社区：用户看到的是一个页面，背后却是 DNS、TLS、CDN、反代和上游服务五段链路。\n\n具体到 **用 Trace 串起网络证据**，它不是一段演示代码，而是要写进配置、代码、文档或测试的一项能力。先接最小成功路径，再补失败路径、观测点和回滚方式。"
            },
            {
              "h": "边界、反例与验收",
              "p": "反例先记住：trace id 要贯穿网关、服务、数据库和异步任务；采样率要能覆盖错误请求。\n\n本章验收：让一次请求的网关、服务、DB 三段日志共享同一个 trace id。做不到就回到实验重做，不要用“我看过了”代替“我跑过了”。"
            }
          ],
          "points": [
            "线上“打不开”从来不是一个问题，而是 DNS、TLS、HTTP、代理和超时中的某一层。这一章训练你用证据逐层排除，而不是重启服务。",
            "能把「用 Trace 串起网络证据」放回一次真实请求、一次发布或一次故障复盘，而不是只会背定义。",
            "失败时先检查：trace id 要贯穿网关、服务、数据库和异步任务；采样率要能覆盖错误请求。",
            "交付证据：让一次请求的网关、服务、DB 三段日志共享同一个 trace id。"
          ],
          "practice": "在课程社区的公网入口中完成一次「用 Trace 串起网络证据」的最小实验，并把命令、输出和失败提示写进 README 或测试。验收线：让一次请求的网关、服务、DB 三段日志共享同一个 trace id。"
        }
      ]
    }
  ],
  "partMeta": {
    "1": {
      "title": "链路与域名",
      "note": "分层模型、浏览器缓存、DNS 记录与解析"
    },
    "2": {
      "title": "传输与加密",
      "note": "TCP/UDP、端口、TLS 握手、证书与 HTTPS"
    },
    "3": {
      "title": "HTTP 语义",
      "note": "方法、头部、状态码、缓存与条件请求"
    },
    "4": {
      "title": "协议与入口",
      "note": "HTTP/2/3、代理、Nginx、CDN 与实时通道"
    },
    "5": {
      "title": "排障实战",
      "note": "curl、DevTools、抓包、超时链路与故障复盘"
    },
    "6": {
      "title": "生产排障",
      "note": "DNS 缓存、证书链、HTTP/2/3、反代超时与 Trace"
    }
  },
  "storageKey": "networkCourse.progress.v1",
  "lastKey": "networkCourse.lastLesson.v1",
  "lessonUnit": "课",
  "languageLabel": "http",
  "kicker": "NETWORK · FULL COURSE · SIX PARTS",
  "overviewTitle": "计算机网络与 HTTP",
  "overviewSub": "全栈排错绕不开网络。这条课从<strong>一次请求的完整链路</strong>开始，走到 DNS、TCP、TLS、HTTP 语义、缓存、HTTP/2/3、代理、CDN、WebSocket 与 SSE，最后用 curl 和抓包把超时问题逐层拆开。",
  "materialLabel": "HTTP / TLS / DNS",
  "outcomes": [
    {
      "title": "能画出请求链路",
      "desc": "从浏览器缓存、DNS、TCP、TLS、反向代理到后端端口，每一层都知道看什么。"
    },
    {
      "title": "能读懂响应",
      "desc": "状态码、缓存头、内容协商和重定向不再是“背表格”，而是排查证据。"
    },
    {
      "title": "能定位超时",
      "desc": "DNS 慢、握手慢、首字节慢还是后端慢，用 curl 和日志分别给出证据。"
    }
  ],
  "apiHref": "./fullstack.html?v=20261127z93n#module-network",
  "apiLabel": "查看全栈科目位置",
  "routeNote": "01–02 链路与 DNS → 03–04 TCP、TLS 与 HTTPS → 05–06 HTTP 报文、状态码与缓存 → 07–08 HTTP/2/3、代理与 CDN → 09–10 WebSocket、SSE 与抓包排障 → 11 生产网络排障与生产交付。",
  "overviewDocTitle": "计算机网络与 HTTP · 六篇 11 章 55 课",
  "lessonDocSuffix": "计算机网络与 HTTP",
  "defaultSource": "HTTP 语义标准、MDN、Cloudflare 学习中心与 Wireshark 实践",
  "sourceNote": "示例默认 curl 与 Chrome DevTools；TLS 抓包只在自己的测试环境执行，不要截取他人流量。",
  "emptyMessage": "计算机网络与 HTTP课程数据未载入。请检查 assets/js/fullstack-courses/network.js。"
};
