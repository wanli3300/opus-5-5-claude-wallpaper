# OPUS 5.5 // CLAUDE — Concerto for Strings · Op. V No. 5

> **Zero-Dependency HTML5 Canvas 2D Audio-Reactive Wallpaper for Wallpaper Engine**  
> Native `3440×1440` (21:9 WQHD) · Adaptive `16:9` / `32:9` · True `60fps` · Exact `60s` Bit-Identical Loop  
> **[在线实时试玩 / Live Demo (Daylight)](https://wanli3300.github.io/opus-5-5-claude-wallpaper/?demo=1)** · **[暗夜模式 / Nocturne Demo](https://wanli3300.github.io/opus-5-5-claude-wallpaper/?theme=noc&demo=1)** · **[Steam 创意工坊订阅](https://steamcommunity.com/sharedfiles/filedetails/?id=3853321008)**

<p align="center">
  <img src="docs/preview_readme.gif" alt="OPUS 5.5 // CLAUDE Animated Preview" width="88%" />
</p>

<p align="center">
  <img src="docs/daylight_live.jpg" alt="Daylight Live Audio-Reactive Mode (3440×1440)" width="49%" />
  <img src="docs/nocturne_live.jpg" alt="Nocturne Dark-Velvet Mode (3440×1440)" width="49%" />
</p>

---

## 简介 / Overview

**OPUS 5.5 // CLAUDE — Concerto for Strings** 是一款纯前端、零外部依赖的 **Wallpaper Engine 网页动态壁纸**（单个离线 `index.html`，所有代码与 3K 精修透明立绘全部内联，断网即开，显存占用远低于视频壁纸）。

视觉融合 **瑞士国际主义排版（Josef Müller-Brockmann *Musica Viva*）** 与 **构成主义斜切语言**，以典藏酒红梅暖白美术纸（**Daylight**）与暗红丝绒夜幕（**Nocturne**）双主题呈现大提琴弦乐与 **Claude Opus 5.5** 的声学可视化协奏。

---

## 核心特性 / Features

- **原生 `3440×1440` (21:9) + 无缝自适应 `16:9` / `32:9`**：以 `1440px` 高度为逻辑基准动态求解，任何比例与 Windows DPI 缩放下均保持原生清晰度与完整编织层次。
- **静音沉稳，播歌即刻觉醒（Argon 级音频响应引擎）**：
  - 接入 Wallpaper Engine 128-bin 立体声 `wallpaperRegisterAudioListener`（兼容 64-bin 单声道与异常值清洗），内置幂律感知提亮、低音量自适应 AGC 与 WASAPI 底噪门控——**静音零抽动、弱音量亦生动**。
  - **72 线极坐标星盘频谱冠** + **共鸣盘底鼓涟漪** + **左侧双声道 `L/R` VU 电平**。
  - **`{` 音乐会大谱表**：静音呈古典三声部雕刻线，播放展开 **48 根垂直谐波音符杆 + 64-bin 真实立体声 L/R 双向包络丝带 + 5 枚动态菱形音头** 与实时强弱记号（`pp → fff` / `cresc. molto`）。
  - **24 段对数瑞士频谱 + 重力峰值帽** 与 **五乐章（I–V）主导频段高亮**（`A4 = 440 Hz` 严格定音：`65.4 / 98.0 / 146.8 / 220.0 / 440.0 Hz`）。
- **物理级大提琴琴弦与弓弦交互**：
  - 全局锁定 `3:4:5` (`53.13°`) 毕达哥拉斯对角线，4 根平行琴弦严格穿插于**亚像素抗锯齿左手四指**与**琴弓木杆/弓毛中空缝隙**之间。
  - 默认 `beat`（律动谐振）模式在静音时绷直，播放时仅在**左手按弦点 ↔ 橙色琴码**之间呈高张力平行驻波微颤（琴码与 4 颗微调器处 `C¹` 平滑锁死不跑偏），叠加反相泛音重影、分频辉光与四点旋转菱形弓弦冲击波。
- **实时物理 & 模型遥测**：
  - 右上顶栏：实时时钟 + **4/4 钢芯大提琴四弦总张力**（静态 `570.0 N` → 强奏 `620+ N`）+ `A4 = 440 HZ` + 实时分辨率。
  - `5.5` 下方：Opus 5.5 实时 **Adaptive Effort 档位条**（静音 `MEDIUM` → 播放 `LOW / MEDIUM / HIGH / XHIGH / MAX`）。
  - 左侧书脊 `05` 栏：实时 **弓压（`BOW 0.00–2.85 N`）** 与 **主峰频点（`PEAK XX HZ / X.X KHZ`）**。
- **Argon 同款 2.5D 视窗鼠标视差**：固定海报画框与负空间白块，人物与琴弦平滑浮出，星盘、构成主义光束、共鸣盘与背景大水印做反向深景位移，支持 `0.0–2.0` 灵敏度调节。
- **可选 53.13° 语义反色幕布**（默认关闭）：通过 `evenodd` 头部保护隔离层（`withHeadSanctuaryExclusion`）避让空白人脸，丝滑切入日/夜双主题。

<p align="center">
  <img src="docs/detail_telemetry_qc.jpg" alt="1:1 Typography, Audio Spectrum & Live Telemetry Detail" width="94%" />
</p>

<details>
<summary>查看静音纯净态截图 / Daylight Idle Reference</summary>
<br />
<img src="docs/daylight_idle.jpg" alt="Daylight Calm Idle State (3440×1440)" width="94%" />
</details>

---

## 安装与使用 / Installation

### 1. Wallpaper Engine（推荐）

- **Steam 创意工坊**：[https://steamcommunity.com/sharedfiles/filedetails/?id=3853321008](https://steamcommunity.com/sharedfiles/filedetails/?id=3853321008)（Steam 内直接搜索 `OPUS 5.5 CLAUDE 裂界琴弦`）
- **本地导入**：
  1. 下载本仓库（或直接拉取 `index.html`、`project.json`、`preview.jpg` 三个文件到同一文件夹）。
  2. 将该文件夹放入 `...\wallpaper_engine\projects\myprojects\opus_5_5_concerto_3440\`。
  3. 在 Wallpaper Engine 中选择 **`【OPUS 5.5】CLAUDE 裂界琴弦 动态壁纸`** 即可使用，并可在右侧属性栏自由切换日/夜主题、琴弦模式、音频灵敏度、视差强度、纸张颗粒与可选反色幕布。

### 2. 浏览器离线 / GitHub Pages 实时预览

直接用浏览器打开根目录 [index.html](index.html)（支持 URL 参数快速体验）：

- 内置交响模拟频谱：`index.html?demo=1`
- 暗红丝绒夜幕：`index.html?theme=noc&demo=1`
- 开启 53.13° 反色幕布：`index.html?demo=1&sweep=1`
- **键盘快捷键**：`T` 切换日/夜主题 · `L` 切换琴弦动态（`beat` / `straight` / `wave`）· `M` 负空间白块 · `I` 开关 53.13° 反色幕布 · `Space` 手动强奏拨弦。

---

## 本地构建 / Build from Source

零 Node / npm 依赖，只需 Python 3.10+：

```powershell
# 重新打包单文件 index.html
python scripts/build.py

# 重新打包并校验 SHA-256 同步部署到 Wallpaper Engine 项目目录
python scripts/build.py --deploy "D:\Steam\steamapps\common\wallpaper_engine\projects\myprojects\opus_5_5_concerto_3440"
```

### 目录结构 / Repository Layout

```text
├── index.html                  # 打包成品：零依赖单文件动态壁纸（含 Base64 内联 3K 立绘）
├── project.json                # Wallpaper Engine 属性配置与元数据
├── preview.jpg                 # 1720×720 缩略图
├── src/
│   ├── palette.js              # 双主题色板、响应式布局、60s 周期状态机与 128-bin 音频引擎
│   ├── architecture.js         # 瑞士网格、多立克书脊与 VU、72 线极坐标星盘、光束与共鸣盘
│   ├── harmonic-fx.js          # 物理驻波 4 弦、左手/琴弓穿插、菱形冲击波、负空间白块与滚动条
│   ├── typography.js           # OPUS 5.5 矢量字标与 Effort 槽、{ 大谱表、五乐章表与 24 段频谱
│   ├── mask-choreography.js    # 可选 53.13° 语义反色幕布（带人脸保护隔离）
│   ├── engine.js               # 60fps 主循环、2.5D 视差、WE 音频/属性监听与快捷键
│   └── template.html           # 离线单文件外壳模板
├── assets/
│   └── v5_a1_full_cutout.png   # 3094×1766 原生 3K 精修无弦大提琴透明立绘
├── scripts/
│   └── build.py                # 零依赖打包与 SHA-256 部署脚本
├── docs/                       # README 展示截图与动态 GIF
└── steam/                      # Steam 创意工坊与 B 站发布素材指南
```

---

## 许可与致谢 / License & Credits

- 由仓库作者监修，与 **Gemini 4 Neon（Antigravity）** 协同完成视觉排版、3K 立绘精修、HTML5 Canvas 2D 纯代码引擎及 60fps 演示渲染。
- 角色形象灵感致敬 **@ZipZipPipe**（基于原版 Claude 拟人设定二创大提琴独奏形态）。
- 本项目源码与原创平面编排采用 **[CC BY-NC 4.0](LICENSE)** 协议开源（仅供个人桌面与非商业学习交流）。
- 鼠标视差架构与网页动态壁纸工程思路致敬 **Project Argon**（[h5-wallpapers](https://github.com/ricedebucat-glitch/h5-wallpapers) by 高锰酸猫，CC BY-NC 4.0）。
- 平面网格与同心弧语言致敬瑞士平面大师 **Josef Müller-Brockmann** *Musica Viva* 系列海报。
- 演示视频配乐：*'Simulacra'* by **Scott Buckley** — released under CC-BY 4.0 ([scottbuckley.com.au](https://www.scottbuckley.com.au/library/simulacra/))。
- *Claude* 与 *Opus 5.5* 为 Anthropic, PBC 商标；本项目为独立非商业同人视觉作品，与官方无隶属关系。
