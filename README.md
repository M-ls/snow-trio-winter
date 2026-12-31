<p align="center">
  <img src="snow-trio-winter/assets/logo.png" width="144" alt="坐在长凳上的极其猫、防御龙和大肥鱼">
</p>

<h1 align="center">雪夜值班室 · 冬日浅色主题</h1>

<p align="center">
  一张送给 <strong>Google Antigravity</strong> 的冬日水彩明信片。<br>
  你负责提问，防御龙负责敲键盘，极其猫负责围观，大肥鱼负责「等等，我再想想。」
</p>

<p align="center">
  <a href="https://github.com/M-ls/snow-trio-winter/releases/tag/v1.0.0">下载 v1.0.0</a> ·
  <a href="#安装与启用">安装与启用</a> ·
  <a href="#长凳小剧场">长凳小剧场</a> ·
  <a href="#角色设计来源与素材授权">素材授权</a> ·
  <a href="#共创分工与甩锅声明">甩锅声明</a>
</p>

首页飘着细雪，松枝和红果间亮着暖黄的小灯。聊天页把雾蓝、淡紫和樱粉留在纸边，中央留给对话。三小只就坐在输入框右上沿，缩放窗口、开合侧边栏时，长凳也会跟着走。

<details>
<summary>展开看看雪夜值班室的首页壁纸</summary>

![奶白色水彩明信片上，三小只并排坐在雪夜的长凳上](snow-trio-winter/assets/home.svg)

</details>

## 安装与启用

请先安装 **Google Antigravity 桌面版 v2.42+** 和 **Node.js 20+**。切换动画状态的钩子由 Node.js 运行。

1. 从 [Releases](https://github.com/M-ls/snow-trio-winter/releases) 下载 `snow-trio-winter-v1.0.0.zip` 并解压，或直接下载本仓库。
2. 将整个 `snow-trio-winter` 文件夹复制到全局插件目录。请选**直接包含 `plugin.json` 的那一层**，安装后可按下表核对路径。

   | 系统 | 安装后的插件清单路径 |
   | --- | --- |
   | Windows | `%USERPROFILE%\.gemini\config\plugins\snow-trio-winter\plugin.json` |
   | macOS / Linux | `~/.gemini/config/plugins/snow-trio-winter/plugin.json` |

3. 打开 **Plugins → Installed**，确认「雪夜值班室 · 冬日浅色主题」和 `hooks` 均已启用。若未显示，刷新插件页或重启应用。
4. 在主题卡片上点击 **Apply**，也可以在 **Settings → Appearance → Preset** 中选择 **Snow Trio Winter**。

想保留水彩的浅色层次，可以在 **Settings → Appearance** 中关闭 **Strong contrast（高对比度）**。

## 长凳小剧场

回答一开始，长凳就从待命切到思考。至于能看到哪一幕，得看这次回答要写多久。

| 回答用时 | 长凳上的动静 |
| --- | --- |
| 0–29 秒 | 防御龙的笔记本亮了，键盘上蹦出火花。极其猫「凑过来看屏幕…」，大肥鱼悠闲地吐着小鲸鱼泡泡。 |
| 30–59 秒 | 防御龙指尖的火花越冒越密。极其猫忍不住感叹「敲得好快！」 |
| 满 60 秒后 | 防御龙停手回头，头顶冒出「……？→」。极其猫吓得直冒冷汗，大肥鱼接过了话头。 |

这时，极其猫的表情在 `！？💦` 和 `Σ(°△°|||) 💦` 之间来回切换。大肥鱼每 24 秒想一轮，气泡一层层叠起来，再慢慢散开。

> 「等等……」→「等等！」→「等等，等等！」→「等等，不对……」→「等等，我再想想。」

最后一个会话答完，气泡立刻消失，三小只坐回原位，仿佛什么都没发生过。

## 运行方式

- **长凳**通过原生壁纸层 `wallpapers.chatColumn` 定位，嵌套的 SVG 让三小只按 1:1 比例显示。无需独立悬浮窗，也不修改客户端。
- **状态切换**由 `PreInvocation` 和 `Stop` 触发。钩子只在状态变化时更新 `chat-column.svg`，优先采用原子替换。动画由纯 CSS 驱动，无需轮询。多个会话同时回答时，长凳会保持思考态。
- **本地记录**保存在 `~/.snow-trio-winter-live/`。钩子用会话 ID 的 SHA-256 摘要作文件名，记录开始时间和当前状态。插件离线运行，不保存对话内容。
- **文字对比度**达到 WCAG AA 标准。奶白底色 `#fffefa` 上的正文、代码和状态文字，以及主按钮上的白字，对比度均不低于 5.2:1。
- **减少动态效果**可在系统设置中开启。主题会响应 `prefers-reduced-motion`，减少飘雪、闪烁和抖动。

<details>
<summary>查看插件目录</summary>

```text
snow-trio-winter/
├── plugin.json                    # 插件清单
├── hooks.json                     # PreInvocation / Stop 钩子配置
├── live-hook.cjs                  # 跟踪活跃会话，切换待命与思考状态
├── themes/
│   └── snow-trio-winter.json      # 主题配色、语法高亮与三层壁纸配置
└── assets/
    ├── logo.png                   # 插件图标
    ├── home.svg                   # 首页水彩明信片与落雪动画
    ├── chat.svg                   # 聊天页边饰与中央留白
    ├── chat-column.svg            # 当前显示的输入框壁纸
    ├── chat-column-idle.svg       # 待命模板
    └── chat-column-thinking.svg   # 思考模板与长凳小剧场
```

</details>

## 故障排查与卸载

### 回答结束了，防御龙还在敲键盘？

先看看其他会话是否还在回答。若应用曾异常退出，钩子会在下次处理会话时清理超过 30 分钟的记录。

确认所有会话都已结束后，也可以在包含 `plugin.json` 的插件目录中运行以下命令，清空会话标记并恢复待命。

```bash
node ./live-hook.cjs reset
```

### 停用或卸载

在 **Settings → Appearance → Preset** 切回默认主题，再到插件页禁用或卸载 `snow-trio-winter`。卸载后可按需删除本地状态目录 `~/.snow-trio-winter-live/`。

## 角色设计来源与素材授权

小长凳上的三小只都参考了 [ZipZipPipe](https://space.bilibili.com/4168597) 的 AI 拟人设计。想看她们来值班前的样子，可以翻翻 [Pixiv 原始立绘](https://www.pixiv.net/artworks/148186519)。

- **ChatGPT（防御龙）和 Gemini（极其猫）** 由 ZipZipPipe 设计。作者[公开允许分享和再创作](https://www.bilibili.com/video/BV1bARXBYEZz/)，本项目据此进行非商业二创，不为这两位角色的原设指定 MIT、CC0 或其他标准许可协议。
- **DeepSeek（大肥鱼）** 的原型是[上善无形](https://space.bilibili.com/4456176)创作的「溟月」。ZipZipPipe 在此基础上完成了 [DeepSeek 拟人及女仆装的二次设计](https://www.bilibili.com/video/BV1tE9XBbErS/)。本项目保留两位作者的署名，并遵循 [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.zh-hans)。

本项目采用 AI 辅助重绘，并为长凳小剧场做了动画适配。三人合绘及衍生美术中，**仅本项目有权许可的部分**采用 [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.zh-hans)（署名、非商业性使用、相同方式共享）。这项授权不改变原角色的权利归属，也不适用于程序代码。

## 共创分工与甩锅声明

- **防御龙（GPT / OpenAI Codex）** 负责视觉设计、创意与审查，水彩明信片和状态热切换的脑洞都出自她。
- **极其猫（Gemini / Antigravity）** 负责原生主题适配与工程实现，画了长凳，搭了 60 秒纯 CSS 剧场，还接好了热切换钩子。
- **Linsey（`M-ls`）** 负责创意拍板与实拍验收，亲自确认三小只都坐稳了。

> ⚠️ **免责声明**：本仓库视觉设计与工程实现均由上述两位 AI 协同完成，**出 Bug 请直接找她俩修，别找仓库主人**。

