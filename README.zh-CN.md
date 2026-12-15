<div align="center">

# paperlight 纸光

**暖纸底、一种强调色、手绘墨线：给网页和 Remotion 视频用的温润编辑风 agent skill。**

[![CI](https://github.com/rumoii/paperlight/actions/workflows/ci.yml/badge.svg)](https://github.com/rumoii/paperlight/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE)

[English](README.md) · [Skill 说明](skill/SKILL.md) · [数值](skill/references/tokens.md) · [插画](skill/references/illustration.md)

</div>

| ![浅色模式的问候卡片，带手绘台灯和杯子](docs/showcase/greeting-light.png) | ![深色模式下的五张墨线小插画](docs/showcase/illustrations-dark.png) |
| --- | --- |
| 浅色、换了强调色：暖纸底、发丝细边分层、衬线标题配无衬线正文，卡片里是墨线小插画。 | 深色：同一套墨线引擎，线条提亮、淡色填充压暗，依旧安静。 |

把 paperlight 装进 Claude Code、Codex 这类编码 agent，然后点名要这个风格，比如：“用温润编辑风做一个周报卡片”“Claude 风格的片头，Remotion”“warm editorial landing page”。agent 会先写一份简短的令牌计划，从自带模板起步，做完自己截图或抽帧检查，再交给你。

这套风格靠删减而不是装饰，所以叫“纸光”：纸上的一点光。

- **底色和分层**：暖白、暖黑的页面；层与层之间只差 1–3% 明度，用 0.5px 发丝细边；一个容器只有一圈边框。
- **字体**：衬线标题配无衬线正文，字距保持 0。
- **只有一种强调色**：`custom` 预设按题材挑色；`claude` 预设只用在讲 Claude 的内容上。
- **动效**：四套弹簧参数，写的是真实的刚度、阻尼和质量，CSS、Framer Motion 和 Remotion 的 `spring()` 都能直接用。
- **墨线插画**：一个小引擎，把普通 SVG 路径画成手绘线条：粗细有变化，两端收细，再配一块略微错开的淡色填充。它用固定种子，Remotion 每一帧渲多少次都一样。有两种手感：`felt` 毡头笔（默认，有手抖）和 `steady` 稳重（线条均匀、略粗）。

只有点名时才会启用。普通的“做好看点”仍然交给你平时用的前端 skill。

## 安装

从 [Releases](https://github.com/rumoii/paperlight/releases) 下载 `paperlight-skill-v<版本>.zip`，解压到 agent 的 skills 目录。压缩包里只有一个 `paperlight/` 文件夹。

| Agent | 解压到 |
| --- | --- |
| Claude Code | `~/.claude/skills/` |
| Codex | `~/.codex/skills/` |

也可以 clone 仓库后把 `skill/` 链接过去，改了马上生效。

## 里面有什么

| 位置 | 内容 |
| --- | --- |
| `skill/SKILL.md` | agent 照着做的流程、要改掉的套路特征、什么时候停下来问 |
| `skill/references/` | 数值、组件、动效、插画、Remotion 五份说明，每份都写了什么时候读 |
| `skill/assets/tokens.json` | 所有数值的唯一来源，`tokens.css` 和 `tokens.ts` 由它生成 |
| `skill/assets/web-starter.html` | 单文件网页模板，带令牌、基础组件和墨线引擎 |
| `skill/assets/specimen.html` | 完整样张：在浏览器里打开，可以切明暗、换强调色、试弹簧和墨线参数 |
| `skill/assets/remotion/` | 不依赖 DOM 的墨线引擎、五张原创插画和 `<InkIllustration>` 组件 |

要改数值，就改 `skill/assets/tokens.json`，再运行 `node skill/scripts/build_tokens.mjs`。生成的文件不要手改。

## 与 Anthropic 无关

paperlight 是对一种视觉风格的独立研究，不是 Anthropic 出品，也没有经过 Anthropic 认可或审阅。仓库里没有 Anthropic 的标志、字体文件或插画：插画全部原创，字体用开源的思源宋体和思源黑体（Noto Serif SC、Noto Sans SC）。用户要求照搬 Anthropic 的插画，或把作品标成 Claude、Anthropic 出品时，skill 会拒绝。

数值的研究起点是 [open-claude-ui](https://github.com/Caho1/open-claude-ui)（MIT，Caho1），一个非官方的 Claude 桌面端设计系统逆向还原。

## 参与贡献

欢迎提 issue 和 pull request，见 [CONTRIBUTING.md](CONTRIBUTING.md)。安全问题请按 [SECURITY.md](SECURITY.md) 私下报告。

```sh
pnpm install
pnpm verify    # 检查数值文件是否最新、类型检查、测试
```

## 许可

MIT，见 [LICENSE](LICENSE)。
