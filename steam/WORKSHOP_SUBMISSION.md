# Steam 创意工坊 & B 站发布素材包

本文件提供可直接复制粘贴的 **Steam Workshop（Wallpaper Engine）** 与 **Bilibili 演示视频** 发布文案、标签及操作步骤。

---

## 一、Steam 创意工坊上传步骤（Wallpaper Engine）

Wallpaper Engine 要求在桌面客户端中执行上传（暂不支持纯 CLI 推送）：

1. 打开 **Wallpaper Engine** → 右上角点击 **「壁纸编辑器 / Wallpaper Editor」**（或主界面直接找到本地项目 `【OPUS 5.5】CLAUDE 裂界琴弦 动态壁纸｜3440×1440 (21:9) 60fps`）。
2. 如需使用动态缩略图：可把 `steam/preview_steam.gif` 复制进 `D:\Steam\steamapps\common\wallpaper_engine\projects\myprojects\opus_5_5_concerto_3440\preview.gif`，并将 `project.json` 中的 `"preview": "preview.jpg"` 改为 `"preview": "preview.gif"`（或在编辑器「编辑 → 更改项目设置」里直接选 `preview_steam.gif`；文件已严格压缩至 20 MB 以内）。
3. 在本地项目上右键 → **「在编辑器中打开」** → 顶部菜单 **「Steam」→「准备发布至创意工坊」**。
4. 粘贴下方标题与简介，勾选标签与年龄分级 `Everyone`，点击发布即可。
5. 发布成功后，把生成的 Workshop 链接（`https://steamcommunity.com/sharedfiles/filedetails/?id=...`）回填到 `README.md` 与 B 站置顶评论。

### Steam 标题（推荐）
```text
【OPUS 5.5】CLAUDE 裂界琴弦｜3440×1440 21:9 60fps 音乐律动纯代码壁纸
```

### Steam 简介（中英双语，直接粘贴）
```text
OPUS 5.5 // CLAUDE — Concerto for Strings · Op. V No. 5
原生 3440×1440 (21:9 WQHD，自适应 16:9 / 32:9) · 60fps 零依赖 HTML5 Canvas 2D 纯代码渲染动态壁纸

✦ 核心亮点
• 双主题一键切换：Daylight 典藏暖白美术纸 / Nocturne 暗红丝绒夜幕（可在右侧属性栏自由切换）
• 真·128段立体声音乐监听：低音量自适应提亮 + 底噪门控（静音零抽动、播歌即唤醒）
  - 72 线极坐标星盘频谱冠 + 共鸣盘底鼓涟漪 + 左侧双声道 L/R VU 电平
  - { 音乐会大谱表：48 根垂直谐波音符杆 + 实时 L/R 双向频谱丝带 + 动态强弱记号 (pp → fff)
  - 24 段对数瑞士频谱（重力下落峰值帽）+ 五乐章主导频段高亮 (A4 = 440 Hz)
• 真实大提琴物理琴弦：默认「律动谐振」静音绷直、播歌时在左手按弦点与琴码之间平行驻波微颤（琴码与微调器锁死不跑偏），附带旋转菱形弓弦冲击波与松香火花
• 实时声学与模型遥测：四弦总张力 (570.0 N → 620+ N)、实时弓压 (BOW N)、主峰频点 (PEAK HZ)、自适应 Effort 档位 (MEDIUM → MAX)
• 2.5D 视窗鼠标视差：固定瑞士网格画框，立绘与发丝三维编织浮出，背景光束与水印反向景深移动
• 可选 53.13° 斜切语义反色幕布（默认关闭，保护空白人脸不被斜切，可在右侧属性开启）

✦ 右侧属性可调
主题配色 / 琴弦动态 / 音乐律动灵敏度 / 基础动画速率 / 鼠标视差强度 / 美术纸颗粒 / 负空间白块 / 周期反色幕布 / 右上角实时时钟

━━━━━━━━━━━━━━
Zero-dependency single-file HTML5 Canvas 2D audio-reactive wallpaper (native 3440×1440 21:9, adaptive 16:9 / 32:9, 60fps). Features Daylight & Nocturne themes, 128-bin stereo FFT polar astrolabe & Grand Staff visualizer, bowed cello standing-wave strings, live acoustic tension/bow-force/effort telemetry, and smooth 2.5D mouse parallax.

✦ 致谢 / Credits
- 制作 / Production: Author × Gemini 4 Neon (Antigravity)
- 形象来源 / Character Design Inspiration: @ZipZipPipe (adapted into solo cello form)
- 风格与架构致敬 / Architecture Reference: Project Argon (h5-wallpapers by @高锰酸猫, CC BY-NC 4.0)
- Graphic grid inspired by Josef Müller-Brockmann "Musica Viva"
- Open Source (CC BY-NC 4.0 Fan Artwork, not affiliated with Anthropic)
```

### Steam 标签勾选建议
- 类型：`Web`
- 分级：`Everyone`
- 分辨率：`Ultrawide 3440 x 1440`（并兼容 `2560 x 1440` / `1920 x 1080`）
- 标签：`Abstract`、`Anime`、`Music`、`Customizable`、`Audio Responsive`、`Clock`

---

## 二、B 站（Bilibili）演示视频投稿文案

- **成片位置**：`dist/OPUS_5_5_CLAUDE_Showcase_2K_60fps.mp4`（原生 `2560×1440` 2K / `60fps` / 320 kbps 立体声，全片 60 秒 3,600 帧零丢帧直出）

### B 站标题建议
```text
【OPUS 5.5】CLAUDE 裂界琴弦 动态壁纸｜2K 60fps 纯代码音乐律动渲染
```

### B 站简介（精简版，对标高锰酸猫 `BV1NhkzzCECh` 节奏，直接复制粘贴）
```text
✦ 灵感来源：@高锰酸猫（BV1NhkzzCECh / Project Argon）
✦ 形象来源：@ZipZipPipe（基于原版 Claude 形象二创大提琴形态）
✦ 制作：Gemini 4 Neon（Antigravity）
OPUS 5.5 // CLAUDE — Concerto for Strings
原生 2K/21:9 60fps 构成主义音乐律动动态壁纸 ✦

以瑞士国际主义网格与构成主义斜切语言重构 Claude Opus 5.5：
日间暖白美术纸（#F4F1EC）与夜间暗红丝绒（#160C12）双主题，搭配典藏酒梅、珊瑚橙、玫瑰洋红与琥珀金高反差撞色，
穿插旋转极坐标星盘、53.13° 斜切结构条、物理驻波大提琴弦、发丝三维编织字标、大谱表频谱与可选反色幕布。

全片由纯代码 HTML5 Canvas 2D 驱动，将配乐真实 128 段立体声 FFT 逐帧喂入壁纸引擎，原生 2560×1440 / 60fps 渲染直出（壁纸本体原生支持 3440×1440 21:9 并自适应 16:9 / 32:9），无任何后期插帧。

━━━━━━━━━━━━━━
✦ 角色：Claude Opus 5.5（裂界琴弦 · 独奏大提琴形态）
✦ 制作：UP主监修 × Gemini 4 Neon（Antigravity）
✦ 规格：演示 2560×1440 (2K) / 壁纸原生 3440×1440 (21:9) · 60fps · 无缝循环
✦ 风格：俄国构成主义 × 瑞士平面排版 × Musica Viva 音乐会动效
✦ BGM：'Simulacra' by Scott Buckley (CC-BY 4.0)
✦ 备注：单文件网页壁纸，支持音乐律动、日/夜切换与 2.5D 鼠标视差 ✨
```

### B 站置顶评论模板（发布 Steam & GitHub 后粘贴）
```text
壁纸已免费开源并上架 Wallpaper Engine（纯前端单文件 HTML5 网页壁纸，显存占用极低，支持 21:9 / 16:9 / 32:9 自适应、日/夜双主题、鼠标视差、128 段立体声音乐监听与自定义开关）：

✦ Steam 创意工坊：https://steamcommunity.com/sharedfiles/filedetails/?id=3853321008（直接搜索：OPUS 5.5 CLAUDE 裂界琴弦）
✦ GitHub 开源仓库（CC BY-NC 4.0）：https://github.com/wanli3300/opus-5-5-claude-wallpaper
✦ 在线网页试玩（含模拟音律，可按 T 切暗夜）：https://wanli3300.github.io/opus-5-5-claude-wallpaper/?demo=1

注：构成主义网页壁纸架构与鼠标视差手感致敬 @高锰酸猫 的 Project Argon（h5-wallpapers），本项目为非商业同人开源作品，欢迎大家提建议和二创 ✨
```

### B 站标签建议
`平面设计` · `动态壁纸` · `Wallpaper Engine` · `AI拟人` · `Claude` · `纯代码` · `60帧` · `2K` · `构成主义` · `MG动画`
