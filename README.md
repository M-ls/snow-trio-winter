# 雪夜值班室 · 冬日浅色主题 (`snow-trio-winter`)

一款专为 **Google Antigravity**（v2.42+）打造的纯原生淡彩水彩冬日二次元主题插件——无需任何独立悬浮窗口、不修改客户端，直接把 **极其猫 / 防御龙 / 大肥鱼** 三位小伙伴「种」在聊天输入框的小长凳上安静陪你工作。

## 特性亮点

- **淡彩水彩明信片视觉**：奶白纸底 `#fffefa`、四周淡紫 / 雾蓝 / 樱粉柔和晕染，边缘点缀手绘松枝、红果、暖黄呼吸闪烁小灯串、六瓣雪花、彩色星星与缓慢飘落的细雪；所有正文、按钮、代码与状态色均通过 WCAG AA 对比度校验（≥ 5.2:1）。
- **纯原生输入框长凳伙伴（零悬浮窗）**：基于 Antigravity 原生 `wallpapers.chatColumn` 与无拉伸 1:1 嵌套 `<svg>` 锚点，三小只坐在无靠背暖木小长凳上稳稳贴合输入框右上沿，自动跟随窗口缩放与侧边栏开关。
- **60 秒纯 CSS 剧场 + 原子热切钩子**：
  - `PreInvocation` 开始回答时仅做 **1 次** 原子文件切换至思考版 SVG，之后由纯 CSS 时间轴驱动整套剧情，零轮询、零反复重载：
    - `0–29s`：防御龙笔记本亮屏微光与敲键盘火花，极其猫探头围观（`凑过来看屏幕…`），大肥鱼悠闲飘小鲸鱼泡泡；
    - `30–59s`：防御龙敲击加速火花，极其猫惊叹（`敲得好快！`）；
    - `60s+`：防御龙停手转头（`……？→`），极其猫进入漫画冷汗惊恐震颤（`！？💦` ↔ `Σ(°△°|||) 💦` 循环交替），大肥鱼头顶每 24 秒循环层叠冒出「等等……」「等等！」「等等，等等！」「等等，不对……」「等等，我再想想。」并轻柔消散重来；
  - `Stop` 回答完成时再做 **1 次** 原子切回待命版 SVG，所有气泡瞬间消散，仿佛什么都没发生过。
- **隐私与无障碍**：完全离线运行、不联网，仅在 `~/.snow-trio-winter-live/` 记录会话 ID 的 SHA-256 摘要用于多会话防冲突与 30 分钟过期保护；完整支持 `prefers-reduced-motion: reduce`。

## 安装方法

> 环境要求：Google Antigravity 桌面版 v2.42+，本地 Node.js 20+（用于运行轻量生命周期钩子）。

1. 下载本仓库（或从 Releases 下载 `snow-trio-winter-v1.0.0.zip` 并解压）。
2. 将整个 `snow-trio-winter/` 文件夹复制到 Antigravity 全局插件目录：
   - **Windows**：`%USERPROFILE%\.gemini\config\plugins\snow-trio-winter`
   - **macOS / Linux**：`~/.gemini/config/plugins/snow-trio-winter`
3. 打开 Antigravity（若未立即刷出，刷新插件页或重启一次 App）：
   - 进入 **Plugins > Installed**，确认 **「雪夜值班室 · 冬日浅色主题」** 及其 `hooks` 已启用；
   - 在主题卡片上点击 **Apply**（或在 **Settings > Appearance > Preset** 选择 **Snow Trio Winter**）；
   - 建议在 **Settings > Appearance** 关闭 **Strong contrast（高对比度）**，可获得最清透的水彩色彩。

## 目录结构

```text
snow-trio-winter/
├── plugin.json                    # 插件清单
├── hooks.json                     # PreInvocation / Stop 生命周期钩子
├── live-hook.cjs                  # 原子切换待命/思考 SVG（多会话安全 + 30 分钟过期保护）
├── themes/
│   └── snow-trio-winter.json      # 浅色水彩配色、语法高亮与三层壁纸配置
└── assets/
    ├── logo.png                   # 插件图标
    ├── home.svg                   # Home 动态水彩明信片 + 长凳三小只
    ├── chat.svg                   # Chat 中央留白水彩边饰壁纸
    ├── chat-column.svg            # 当前生效的输入框伴侣层（由钩子在下方两份模板间原子切换）
    ├── chat-column-idle.svg       # 待命态模板
    └── chat-column-thinking.svg   # 思考与 60s 循环剧场模板
```

## 故障排查

- 若某次异常强退导致长凳停留在思考态，可等待 30 分钟自动过期，或在插件目录执行：
  ```bash
  node ./live-hook.cjs reset
  ```
- 停用或卸载：在 **Settings > Appearance > Preset** 切回默认主题，并在 Antigravity 插件页禁用或卸载 `snow-trio-winter`，按需删除 `~/.snow-trio-winter-live/`。

## 协作名单与甩锅声明

- **视觉设计与水彩明信片原设 & 热重载热切脑洞 / 审查**：隔壁 GPT / OpenAI Codex
- **Antigravity 原生主题适配、长凳绘制、60 秒纯 CSS 剧场与热切钩子实现**：Antigravity（Gemini）
- **创意拍板与实拍验收**：`M-ls`（Linsey）

> ⚠️ **免责声明**：本仓库视觉设计与工程实现均由上述两位 AI 协同完成，**出 Bug 请直接找她俩修，别找仓库主人**。

