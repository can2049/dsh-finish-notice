# dsh-finish-notice

> DeepSeek Harness 插件：任务完成、需要你确认、需要你回答时，把提醒从浏览器送进操作系统通知中心。

![提醒卡片](docs/preview.svg)

用浏览器打开 DSH 后可以放心切到别的窗口：任务跑完或 Agent 等你操作时，系统通知会响；点击通知回到对应会话。

## 功能

- **任务完成提醒**：一轮任务从 `running` 回到 `idle` 时提醒。
- **交互提醒**：出现新的待处理交互（审批 / 提问 / 计划审查）时提醒。
- **出错提醒**（默认关闭）：任务异常失败时额外提醒。
- **统一走系统通知**：浏览器授权后，提醒直接进操作系统通知中心，页内不再重复弹卡片。
- **点击直达**：点击通知切回窗口并打开对应会话。
- **只在后台提醒**：默认仅当窗口不在前台时提醒，正在看 DSH 时不打扰。
- **子会话不打扰**：subagent 会话的完成不提醒。
- **本浏览器生效**：偏好存 `localStorage`，不上传、不写会话记录。

## 安装

需要 DSH `>= 0.2.3-alpha.1`（Web GUI），类型契约与适配目标是 `0.3.0-rc.2`。`lib/` 已随仓库提供，安装后无需构建。

**方式一：插件管理器** —— 侧栏 **插件 → 添加插件**，填入：

```
can2049/dsh-finish-notice
```

或本目录的绝对路径（本地开发）。

**方式二：CLI** ——

```sh
dsh plugin --profile web add github:can2049/dsh-finish-notice
```

启用后刷新页面。首次安装若尚未授权系统通知，页面右下角会出现一次带 **「开启系统通知」** 按钮的引导卡片；也可以随时在 **设置 → 通知** 里开启。

## 使用

1. **设置 → 通知**（左侧导航，位于「Agent 预设」之后）。
2. 点 **开启系统通知**，在浏览器弹窗中允许（浏览器要求由点击触发，无法自动申请）。
3. 按需开关各项提醒；点 **发送测试提醒** 可立即验证权限、系统通知与提示音。

## 触发与投递

| 来源 | 触发时机 | 默认 |
|---|---|---|
| `api-session/status` | 会话从 `running` 变为 `idle`（一轮任务结束） | 提醒 |
| `uiSession.sessionStatus` | 出现新的待处理交互：审批 / 提问 / 计划审查 | 提醒 |
| `api-session/error` | 会话报错 | 不提醒 |

交互提醒读的是 UI 正在展示的待处理项（和审批卡片、提问面板同源），因此不依赖插件监听器与官方 UI 的注册顺序，也不会抢占 waterfall 的应答。

投递规则：

- 系统通知是唯一常规通道；`requireInteraction` 让通知停留到你点击或关闭，声音由操作系统播放。
- 同一会话的连续提醒共用一个 `tag`，新的替换旧的，不会堆叠。
- 只有系统通知不可用（浏览器未授权 / 环境不支持）时，才在页面右下角显示降级卡片，并带一键授权按钮；授权成功后同一条提醒立即补发到通知中心，卡片自动收起。
- 降级卡片最多同时 3 条、每条 12 秒，页面不可见时不计时。
- 提示音只在拿不到系统通知时响。

## 设置

| 项 | 默认 | 说明 |
|---|---|---|
| 启用提醒 | 开 | 总开关；关闭后不再发送任务提醒（测试提醒仍可用） |
| 任务完成时提醒 | 开 | |
| 需要你操作时提醒 | 开 | 审批 / 提问 / 计划审查 |
| 任务出错时提醒 | 关 | |
| 仅在窗口不在前台时提醒 | 开 | 关闭后即使正在看 DSH 也会提醒 |
| 提示音 | 开 | 系统通知不可用时播放 |

## 兼容性与限制

- 目标版本：DSH `0.3.0-rc.2`（Web GUI），最低 `0.2.3-alpha.1`（该版本起状态表才是独立子服务）。客户端 bundle 只依赖浏览器平台表里的 `react`，不依赖任何 DSH Client 包。
- 交互提醒读的是 `uiSession.sessionStatus` 子服务（由 `@deepseek-ai/dsh-client-ui-session-status` 提供），因此插件在 `inject` 里同时声明 `uiSession` 与 `uiSession.sessionStatus`；这是 0.2.2-rc.5 之后该状态表从 `uiSession` 服务成员拆成独立服务带来的变化。
- 系统通知需要安全上下文（`https:` 或 `localhost`/`127.0.0.1`）且已授权。
- 提示音受浏览器自动播放策略影响；页面从未有过交互时可能被静默。
- 用户主动取消一轮任务也会被当作"任务完成"提醒（Host 只上报 `running` 状态，不区分结束原因）。
- 降级卡片在宿主的 `shell.overlay` 层内，设置面板等模态在最上层；设置面板打开时卡片会被遮住，所以测试回显在设置页内。
- 与侧栏已有的"已完成"小圆点相互独立，本插件不修改侧栏状态。

## 开发

TypeScript 源码在 `src/`，用 esbuild 产出两个运行时文件：

```sh
npm install
npm run typecheck   # tsc --noEmit，类型来自 0.3.0-rc.2 的 DSH Client 契约
npm run build       # lib/index.js（Host，ESM）+ lib/client.js（Client，ModuleLoader 工厂）
npm test            # 对构建产物跑冒烟测试（假 Loader + 假 ctx）与真实 Cordis 激活测试
npm run check       # typecheck + build + manifest 校验 + 全部测试
```

| 路径 | 作用 |
|---|---|
| `src/client.tsx` | 订阅事件与待处理交互、生成提醒、注册插槽 |
| `src/components/NoticeStack.tsx` | `shell.overlay` 座位：系统通知不可用时的降级卡片 |
| `src/components/SettingsSection.tsx` | `settings.section` 座位：通知设置页 |
| `src/locales.ts` | 中英文案（同一 key 集合，编译期校验） |
| `src/settings.ts` / `src/notices.ts` / `src/platform.ts` | 偏好、提醒栈、浏览器能力 |
| `src/index.ts` | Host 半侧（空实现，只为占一条 Loader 行） |

`lib/` 已入库，克隆后可直接安装；修改 `src/` 后重新 `npm run build`，DSH 会通过客户端 HMR 拿到新 bundle，不必重启。

## English

Browser-to-OS reminders for DeepSeek Harness: when a turn finishes, or the agent asks for approval, asks a question, or fails, the plugin raises a system notification (and a short chime only when no system notification can be shown). Clicking the notification focuses the window and opens that session. A page-corner card appears only when system notifications are unavailable, and it carries the one-click permission button. Preferences live in `localStorage`; subagent sessions never notify; reminders are suppressed while the window is focused unless that rule is turned off.

Install: **Plugins → Add plugin** with `can2049/dsh-finish-notice`, or `dsh plugin --profile web add github:can2049/dsh-finish-notice`.

## License

MIT
