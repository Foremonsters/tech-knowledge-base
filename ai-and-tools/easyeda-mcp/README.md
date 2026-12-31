# ChatGPT / Codex 接入嘉立创 EDA：只读 MCP 的完整实践

**分类：** AI 与工具 / Agent 工程集成  
**关键词：** EDA、Run API Gateway、MCP、stdio、工具发现、localhost、最小权限、故障定位  
**学习状态：** 已实践（2026-12-31，北京时间；Windows 11、嘉立创 EDA 专业版网页版 4.1.148、Gateway 1.0.0 / 协议 1、Node.js 22.14.0、Codex CLI 0.143.0）

> **目标：** 让 ChatGPT 能够查询当前已打开的原理图、PCB、网络分组与设计约束，而不修改、保存或布线。记录实际经历的错误与修复，而非只列最终命令。本文以这次导出的 Gateway 1.0.0 服务包为准；未来版本（尤其桥接协议重写）应先阅读对应版本的安装说明并重新核验接口，不能直接套用旧脚本。

## 1. 先理解整条通信链路

![ChatGPT 到嘉立创 EDA 的本机只读链路、三层验证和权限边界](../../assets/images/easyeda-mcp-readonly-architecture.svg)

*原创架构示意图：绿色部分是最终成功的本机调用链；图中箭头代表请求与结果返回，并非互联网端口转发。*

| 名称 | 通俗理解 | 本实践中的作用 |
|---|---|---|
| EDA | 电子设计自动化软件 | 网页编辑器持有工程数据和设计工具 |
| API | 软件提供的标准函数接口 | 获取网表、板层和设计规则等信息 |
| Gateway（网关） | 翻译并传递请求的本机中转站 | 接收 Agent 请求，转发到已配对的 EDA 编辑器 |
| MCP（Model Context Protocol） | AI 与外部工具约定的通信格式 | 让 Agent 知道有哪些工具、参数是什么、如何调用和读取结果 |
| MCP Server | 实现上述协议的程序 | 本例是自建的 Node.js 只读适配器 |
| stdio | 进程之间以标准输入 / 输出传递消息 | ChatGPT / Codex 启动 Node 子进程，通过 JSON-RPC 与之通信，不需要额外暴露 MCP 网络端口 |
| localhost / 127.0.0.1 | 指向“运行该程序的那台机器”的地址 | Gateway 在本机监听；云端程序的 localhost 不是用户电脑的 localhost |
| Skill 与插件 | Skill 是工作流程说明；插件可以打包 Skill 和实际工具 | 加载了 Skill 只说明 AI 看到了说明书，并不代表实际工具已经注册 |
| 握手与配对 | 握手确认两端会说同一套协议；配对确认编辑器与 Gateway 建立受信联系 | 两者均应检查，不能互相替代 |

**最重要的区别：** ① MCP 服务能够启动，② MCP 工具被注入会话，③ 工具真的访问到 Gateway 并读取 EDA。这是三个不同的验证层，任何一层通过都不意味着整链已经通过。

## 2. 准备 Gateway 并完成 EDA 本机桥接

1. 在嘉立创 EDA 专业版网页端安装、启用 Run API Gateway 扩展，顶部菜单打开桥接面板，在面板中导出服务包。
2. 解压到固定目录，避免临时目录被清理。先读服务包内的 `AGENT-SETUP.md`；它说明 stdio、HTTP 和 CLI 等接入方式。确认本机 Node.js 和 Codex CLI 可用（`node --version`、`codex.cmd --version`）。
3. 保留原服务包的 `bridge.mjs`、`config.json` 与文档，创建独立 `runtime` 目录。将 Gateway 和适配器使用的运行目录绑定到同一个位置，否则可能读取到另一个端口或不同认证信息。
4. 确保服务仅监听 `127.0.0.1`，配置 `allowRemote=false`。面板和服务启动后完成可信来源配对；若需要输入配对码，只在自己的 EDA 面板中填写。

本次使用的目录结构（示例路径不是个人机器的真实路径）：

~~~text
E:\EDA-bridge\
├── bridge.mjs                  # 从 EDA 扩展导出的原始服务脚本
├── config.json                 # 原服务包配置
├── AGENT-SETUP.md              # 对应版本的安装说明
├── mcp-readonly.mjs            # 本文自建的只读 MCP 适配器
├── verify-mcp-host.mjs          # 本文自建的本机 MCP 自检
└── runtime\                    # 私有配置、端点、令牌、日志等运行数据
~~~

示例 PowerShell 启动方式（首次建立 runtime 时复制配置；已运行或配对的目录不得覆盖配置）：

~~~powershell
$root = 'E:\EDA-bridge'
New-Item -ItemType Directory -Force (Join-Path $root 'runtime') | Out-Null
$cfgPath = Join-Path $root 'runtime\config.json'
if (-not (Test-Path -LiteralPath $cfgPath)) {
    Copy-Item -LiteralPath (Join-Path $root 'config.json') -Destination $cfgPath
    $cfg = Get-Content -Raw -LiteralPath $cfgPath | ConvertFrom-Json
    $cfg.host = '127.0.0.1'
    $cfg.allowRemote = $false
    [System.IO.File]::WriteAllText($cfgPath, ($cfg | ConvertTo-Json -Depth 20),
        [System.Text.UTF8Encoding]::new($false))
}
$cfg = Get-Content -Raw -LiteralPath $cfgPath | ConvertFrom-Json
if ($cfg.host -ne '127.0.0.1' -or $cfg.allowRemote -ne $false) {
    throw 'Check the local-only Gateway configuration before starting.'
}
$env:EASYEDA_GATEWAY_HOME = Join-Path $root 'runtime'
'EASYEDA_GATEWAY_URL','EASYEDA_GATEWAY_TOKEN','EASYEDA_GATEWAY_HOST',
'EASYEDA_GATEWAY_PORT','EASYEDA_GATEWAY_WINDOW' | ForEach-Object {
    Remove-Item "Env:$_" -ErrorAction SilentlyContinue
}
node "$root\bridge.mjs" --host 127.0.0.1
~~~

保持启动窗口与网页桥接面板开启。原服务包也提供启动脚本；本示例用于复现本次自定义运行目录，现有配置需自行核对。Gateway 可在指定范围内选择端口，本次实际端口为 49800（导出包的范围为 49800–49809），不要把 49800 当成所有电脑固定值。

## 3. 为什么还需要自建只读 MCP？

Gateway 原生接口不仅有查询能力，也可以调用底层 API 或执行脚本，其中可能包含写入、保存、下单等操作。仅在 Prompt 或 Skill 中写“不要修改”不构成权限隔离；MCP 工具的 `readOnlyHint` 也只是行为提示。

本例的做法是让 Agent 只连接 [mcp-readonly.mjs](mcp-readonly.mjs)，而不是注册拥有通用读写接口的原生 Gateway。

- 固定只读工具名与动作，拒绝未知工具、额外参数和用户指定的任意底层方法。
- 不向模型提供任意 JavaScript 执行、通用 `eda_call`、写入、保存、切换文档或下单工具。
- PCB_Drc 的五个专用查询只允许预先确定的无参 getter，先查询当前版本的 API 签名；无法验证时拒绝调用（`API_SIGNATURE_UNVERIFIED`）。
- 使用本地 Gateway 的 CLI、固定运行目录与已配对的本机认证；调用读取工具时采用 `--no-start`，避免隐式启动另一实例。
- 仅在用户已打开相应页面且窗口明确时读取；不给用户态工具传递认证密钥。

| 暴露的工具 | 用途 |
|---|---|
| `eda_ro_status` | 查询配对、连接和窗口，**每次分析先调用** |
| `eda_ro_context`、`eda_ro_project` | 查看指定编辑器上下文、工程及文档 |
| `eda_ro_schematic`、`eda_ro_pcb` | 读取当前原理图或 PCB 快照 |
| `eda_ro_stackup`、`eda_ro_netlist` | 板层结构和网表 |
| `eda_ro_rule_config`、`eda_ro_net_rules` | 当前 DRC 规则、网络规则关联 |
| `eda_ro_net_classes`、`eda_ro_diff_pairs`、`eda_ro_length_groups` | 网络类、差分对和等长网络组 |

这 12 个工具的 MCP 列表、只读参数限制和状态接口已测试。PCB 专用 getter 在 4.1.148 API 索引中存在，但部分仍处于 Beta；这次尚未逐项验证它们在实际 PCB 页面上的数据返回。安全限制是适配器的代码约束，不等于 Gateway 或整个电脑变为只读；原生网关仍需保护，使用者应核查新版本 API 和权限。

## 4. 实际遇到的四个问题：如何定位、为什么能解决

### 问题 1：EDA 面板显示“已连接”，ChatGPT 却访问 localhost 超时

**现象：** 网页面板显示 Gateway 已连接，Agent 执行环境访问相同地址却超时，无法直接读取。

**原因：** 端口所在的网络空间不是同一个。用户 Windows 主机连通，并不证明隔离的 Agent 命令执行环境能访问主机 loopback；不能直接认定服务坏了。

**解决：** 用用户主机上的独立进程验证 EDA 连接，再把实际工具交给本机执行的 MCP 服务。通过本机状态脚本读到了 `edaConnected=true`、`paired=true` 与工程页面。

**为什么有效：** 把“Gateway 能否工作”与“Agent 能否访问 Gateway”拆开验证。不关闭沙箱、防火墙或安全限制，也不把 Gateway 端口改成公网地址。

### 问题 2：本地插件安装成功、Skill 已加载，但找不到 eda_ro_status

最初将适配器和 Skill 打包为个人 local marketplace 插件：

~~~text
easyeda-local-marketplace/
├── .agents/plugins/marketplace.json
└── plugins/easyeda-readonly/
    ├── plugin.json
    ├── mcp.json
    ├── server/entry.mjs
    └── skills/eda-inspection/SKILL.md
~~~

通过 `codex.cmd plugin marketplace add "<marketplace目录>"` 注册本地插件源，安装插件。结果技能可见，却没有实际工具。

**定位依据：** 在客户端日志中发现实际的解析错误：

~~~text
Agent Plugins stdio command must be a bare executable name or a contained ./ path
~~~

原 manifest 写的是绝对路径（示例 `D:/nodejs/node.exe`）。便携插件的 stdio 启动命令要求可解析的裸可执行文件名或包内相对路径，因而整个 MCP 服务配置被拒绝。

**解决：** 确认 `Get-Command node.exe` 能找到 Node，将插件的 `command` 改为 `node.exe`，其服务器入口由内置 `${PLUGIN_ROOT}` 解析；升级 1.0.0 → 1.0.1，再安装更新。示例：

~~~json
{
  "mcpServers": {
    "easyeda-readonly": {
      "type": "stdio",
      "command": "node.exe",
      "args": ["${PLUGIN_ROOT}/server/entry.mjs"],
      "cwd": "${PLUGIN_ROOT}"
    }
  }
}
~~~

**为什么有效：** 修复的是插件打包格式的路径约束，不是 Gateway 网络设置。更新后桌面客户端日志出现服务启动及握手成功，原解析错误消失。

### 问题 3：插件 1.0.1 能握手，工具仍没有进入新会话

**现象：** 单独启动适配器能执行 `initialize`、列出 12 个工具，客户端也能启动 MCP 服务，但经插件开启的新会话仍显示工具未发现。

**定位：** 插件目录、技能加载、服务握手和会话工具注入是不同阶段。实际日志只能证明插件服务已握手，不能据此断言工具进入模型。直接查看 `codex mcp list`，全局 MCP 配置中当时没有该适配器。

**解决（最终采用）：** 不再重复升级插件，改由 Codex 正式的全局 MCP 注册方式，把相同的只读程序作为独立 stdio MCP 服务注册：

~~~powershell
$root = 'E:\EDA-bridge'
$node = (Get-Command node.exe).Source
codex.cmd mcp add easyeda-local-readonly -- "$node" "$root\mcp-readonly.mjs"
codex.cmd mcp get easyeda-local-readonly
codex.cmd mcp list
~~~

**为什么有效：** 这将服务启动配置写入用户持久化 MCP 配置（通常位于 `~/.codex/config.toml`），无需依赖插件捆绑工具的发现路径，也不需要用户每次重复输入注册命令。直接注册允许指定本机可执行文件路径，与可分发插件的 manifest 校验机制不同。

不必删除已经安装的 Skill 插件；但若后续出现同名或重复工具，应明确使用 `easyeda-local-readonly`，并检查是否需要停用不再使用的捆绑 MCP。不能仅凭上述现象确定插件会话注入失败的内部机制，最终采取的是经实测成功的替代注册路径。

### 问题 4：连接存在多个会话，工程顶层字段反而为 null

**现象：** 状态返回 `edaConnected=true`，但顶层 `project` 和 `document` 可为空；`windows` 列表中有多个同名工程的编辑器及一个桥接面板。

**原因：** 当多个编辑器连接时，网关不能安全猜测要操作哪个页面。仅打开桥接面板也不等于打开了可读取工程的编辑器。

**解决：** 先列出在线、有 runtime 的编辑器，查看文档名与类型；由用户选择准确的 `clientId`。分析 PCB 前请用户手动切换至 PCB 页面，再重新查询，不使用过期 ID 或仅凭重名工程猜测。

**为什么有效：** 精确选择的是实际运行中的文档会话，而不是名称重复的工程。读取原理图时也不会误把原理图的上下文当作 PCB 规则。

## 5. 三层验证：不要把列出工具当作连接成功

将 [verify-mcp-host.mjs](verify-mcp-host.mjs) 与适配器放在同一服务目录。

**A. 本机协议及实际 Gateway 测试**（在普通 Windows PowerShell 中运行，Gateway 和 EDA 已打开）：

~~~powershell
$root = 'E:\EDA-bridge'
node "$root\verify-mcp-host.mjs"
~~~

自检脚本依次发出 MCP JSON-RPC 的 `initialize`、`tools/list`、`tools/call`（仅调用状态工具），保存 `direct-mcp-host-test.json`。此文件包含实际工程/页面名称，只留在本机，不提交到仓库。

**B. 客户端注册与会话工具发现：** 查看 `codex mcp list` 确认服务启用，重启客户端并新建本地执行会话（不是仅依靠网页聊天）。确认能够使用正式工具 `eda_ro_status`。

**C. 端到端验证：** 在 ChatGPT 中明确要求：

> 请通过全局 MCP 服务 easyeda-local-readonly 调用 eda_ro_status，实际检查桥接状态及当前工程；只读，不修改工程。

本次实测结果（不包含用户名、原始会话 ID、项目 UUID 或令牌）：

~~~json
{
  "mcpHandshake": true,
  "toolCount": 12,
  "allReadOnly": true,
  "statusCallOk": true,
  "gatewayPort": 49800,
  "edaConnected": true,
  "paired": true,
  "editorRuntimeCount": 3
}
~~~

随后在 ChatGPT 当前会话直接调用 MCP 状态工具，返回 Gateway 1.0.0、EDA 4.1.148、已认证配对、FPGA 开发板工程的原理图页面，以及 3 个编辑器 runtime 和 1 个桥接面板。**至此完整链路才确认成功**，不是依靠用户截图推测。该结果证明状态/工程上下文读取成功，不代表 PCB 所有数据接口均已验证，更不能当作硬件设计质量结论。

### 遇到新故障时的固定排查顺序

| 观察 | 下一步 |
|---|---|
| 本机自检无握手 / 无工具 | 检查 Node 路径、MCP 配置、适配器路径、stdio 是否输出合法 JSON-RPC；看实际日志，不急着检查 EDA |
| 握手及工具数正常，状态调用失败 | 确认 Gateway 进程、运行目录、端口、认证与 EDA 面板；在本机而不是其他隔离环境自检 |
| 本机状态成功，会话无工具 | 检查服务全局注册、当前会话执行位置、新会话工具加载；不要重复改配对 |
| 状态成功，具体读操作失败 | 选择正确的 `clientId`、页面类型；核查当前版本 API 签名，不越权执行任意脚本 |

## 6. 后续如何长期使用与提问

通常仅首次需注册全局 MCP。以后打开 EDA 工程、保持扩展面板连接，以及在 Gateway 关闭或电脑重启时重新启动本机服务即可；重新配对仅在认证失效等情况下需要。不要移动适配器或服务包所在路径；若移动，应更新 MCP 注册。可定期运行本机自检。

适合 PCB 学习的提问方式：

1. “只读识别当前 PCB 页面，列出板层与各层功能；区分项目实测设置和工程推断。”
2. “读取网络类、差分对和等长网络组，按电源、时钟、DDR、差分、模拟、GPIO 分类，解释为什么要这样分组。”
3. “检查网络规则的适用对象及实际约束：线宽、间距、长度、允许层等；说明规则存在不等于布线已符合。”
4. “关联原理图与网络表，解释约束对应什么电路功能。如任何数据无法读取，明确说缺什么，不猜测。”

与 [高速 PCB 与信号完整性](../../%E9%AB%98%E9%80%9FPCB%E4%B8%8E%E4%BF%A1%E5%8F%B7%E5%AE%8C%E6%95%B4%E6%80%A7/README.md) 及 [布线优先级](../../%E9%AB%98%E9%80%9FPCB%E4%B8%8E%E4%BF%A1%E5%8F%B7%E5%AE%8C%E6%95%B4%E6%80%A7/%E5%B8%83%E7%BA%BF%E4%BC%98%E5%85%88%E7%BA%A7/README.md) 配合学习：先获取实际配置，再用电磁场、传输线、时序及回流知识解释设计者为什么这样做。

## 7. 安全边界与其他接入方式

- 不开放公网端口，不关闭系统/执行环境安全隔离，不共享配对码、Gateway token、私有 endpoint/日志/工程快照。公开仓库只放去标识的说明、原创图和自写适配器示例；导出的 Gateway 服务包由使用者自备。
- 本地只读是对适配器所暴露的动作而言，不代表第三方账户没有权限修改自己的工程，也不代表读取的数据不会进入 ChatGPT 会话。对涉密工程，先评估数据分享权限。
- 如果使用纯网页端或移动端，不能把本地 stdio 直接当作云端可访问的 HTTP 服务。OpenAI 的 Secure MCP Tunnel 是备选的私有接入方式，通过本机出站连接转发授权请求，需满足相应 Platform、工作区及权限要求；本次没有使用或测试它。
- 去掉接入时，可使用 `codex.cmd mcp remove easyeda-local-readonly` 移除该注册，再按需要关闭 Gateway；不会删除 EDA 工程。

## 8. 思考问题

- 为什么浏览器显示已连接时，云端或其他隔离进程访问 127.0.0.1 仍可能失败？
- 为什么 MCP 的工具列表中有一个查询工具，不等于模型已经成功读取 PCB？
- 为什么只读设计不能只靠“不要写入”的提示词，而需要工具白名单与参数校验？

## 9. 来源与进一步阅读

- 实践依据：Run API Gateway 1.0.0 自己导出的 `AGENT-SETUP.md`、`AGENT-SKILL.md`、本机客户端日志和实际 MCP 状态返回。扩展可在嘉立创 EDA 扩展广场搜索 Run API Gateway；应以所安装版本导出的说明为准。
- [Model Context Protocol – Codex MCP 配置](https://learn.chatgpt.com/docs/extend/mcp) — OpenAI；全局/项目配置、stdio 注册和发现检查。
- [Package your plugin](https://developers.openai.com/plugins/build/plugins) 与 [Submit desktop-only plugins](https://developers.openai.com/plugins/deploy/desktop-only) — OpenAI；本地插件结构、MCP manifest 与本地执行要求。
- [MCP 2025-06-18：Transports](https://modelcontextprotocol.io/specification/2025-06-18/basic/transports) — MCP 协议规范；stdio 及 JSON-RPC 消息。
- [嘉立创 EDA 专业版扩展 API 概览](https://prodocs.lceda.cn/cn/api/guide/index.html) 与 [PCB_Drc](https://prodocs.lceda.cn/cn/api/reference/pro-api.pcb_drc.html) — 获取网络类、差分对、等长组和规则；注意 Beta 标记。
- [Secure MCP Tunnel](https://developers.openai.com/api/docs/guides/secure-mcp-tunnels) — OpenAI；私有 MCP 服务的备选接入方式（本次未实践）。

---

*更新时间：2026-12-31（北京时间）*
