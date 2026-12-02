# 素材来源与处理记录

核对日期：2026-11-27。

## 图片

8 张原始 JPG 由项目用户提供，保存于 `source/`，保留原有角色造型、眼睛、颜色及比例。本次没有生成新动物图片，也没有用 SVG 重绘动物。

- 动物：4 张集合图裁出 15 个独立透明 PNG。背景分割从外部白色区域开始，保留封闭的眼白、奶油色毛皮、鸡蛋及高光；清理相邻角色碎片和原地面阴影。蛙卵及尾鳍使用估算的半透明 Alpha；JPG 不包含原生 Alpha，无法无损恢复原始透明数据。
- 场景：4 张 1376 × 768 原图转为高质量 WebP。使用同一比例完整显示，不拉伸或裁掉荷叶、树枝、叶片与鸡窝。
- 摆尾：从处理后的原图预计算 22 张局部运动帧，存于 `animals/frog/motion/`。头部、眼睛及身体不重新绘制；WebP 保留 Alpha。
- 动物 Tabs 图标及总结：复用同一批透明角色。
- 品牌 Logo 与 Favicon：原样使用[官方 Edcloud Logo](https://github.com/production248/tools-SmartGeometryLab-MathYear2/blob/main/edcloud-app-icon.png)，保存为 `edcloud-app-icon.png`，保持原始比例；已移除旧青蛙品牌图标 `icon.png`。

用户提供图片的原始权利关系由提供者保留，本项目不将这些图片另行标记为 CC0。

## 自然动物录音

Additional sounds: Joseph SARDIN — [BigSoundBank](https://bigsoundbank.com/)。以下下载页均明确标注 CC0 / public domain；许可说明见 [BigSoundBank licenses](https://bigsoundbank.com/licenses.html) 和 [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)。

| 本地音效 | 录音及来源 | 本次处理 |
| --- | --- | --- |
| `sounds/frog.wav` | [One frog #0819](https://bigsoundbank.com/one-frog-s0819.html) | 约 7.6–9.4 秒片段；单声道、22.05 kHz、柔和起止 |
| `sounds/cow.wav` | [Cow moos #5, #2385](https://bigsoundbank.com/cow-moos-5-s2385.html) | 约 0.6–3.2 秒片段；单声道、22.05 kHz、柔和起止 |
| `sounds/chick.wav` | [Chick that chirp #0672](https://bigsoundbank.com/chick-that-chirp-s0672.html) | 约 28.5–30.3 秒片段；单声道、22.05 kHz、柔和起止 |
| `sounds/hen.wav` | [Hens Lays #0978](https://bigsoundbank.com/hens-lays-s0978.html) | 约 18.1–19.9 秒片段；单声道、22.05 kHz、柔和起止 |

青蛙声音用于“青蛙叫声”的通用观察，不作具体品种的声学鉴定。

### 本轮新增：独立小牛录音

`sounds/calf.wav`：**“Calf And Cow.wav” by Benboncan**，[Freesound #69422](https://freesound.org/people/Benboncan/sounds/69422/)，按该来源页标注的 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 使用。原录音为近处小牛与远处母牛的现场录音。

本轮从公开的 [ESC-50 单独片段 `1-69422-A-3.wav`](https://github.com/karolpiczak/ESC-50/blob/master/audio/1-69422-A-3.wav) 取得该录音的节选；其来源及单独音频许可列于 [ESC-50 LICENSE](https://github.com/karolpiczak/ESC-50/blob/master/LICENSE)。仅采用这一个 Benboncan 片段，没有采用整套数据集或其他音频的许可。

处理：选取该 5 秒片段约 3.15–4.95 秒，转为单声道 22.05 kHz，调整响度并加入短淡入淡出，保留自然速度。新生与幼年小牛使用此独立文件，成年母牛继续使用原来的 `cow.wav`；不是对成年牛录音变调或重复引用同一个文件。再分发时请保留上述作者、来源、许可及修改说明。教师指南中也提供本记录的链接。

## 原创音乐与提示／环境音

`music/discovery.wav` 为本项目新制作的无歌词五声音阶探索音乐，32 秒、90 BPM，柔和木琴／钢琴音色；音尾跨循环边界衔接。未采样商业歌曲或动画电影音乐。

`sounds/ui.wav`、`stage.wav`、`growth.wav`、`complete.wav`、`water.wav`、`bubble.wav`、`splash.wav`、`hatch.wav`、`shell.wav`、`nibble.wav`、`wings.wav` 为本项目原创合成提示音及低音量拟音，并非真实动物录音。本轮将 `nibble.wav` 替换为较短、较干的两下叶片碎裂拟音，并新增 `peck.wav` 作为轻微啄食接触提示；没有引入外部商业音效。

`sounds/bank.js` 是上述 17 个短 WAV 的本地 PCM 数据包，供 Web Audio 预解码，避免 `file://` 的跨源读取限制及逐次媒体启动延迟。WAV 保留为可维护的正式音频源；网站运行只需本地资源，不连接音效服务。更换 WAV 时需同步更新数据包。

## 本轮局部运动帧

新增 43 张透明 WebP：毛毛虫、小鸡、母鸡各 9 张轻微低头姿态，小牛及母牛各 8 张局部摇尾帧。全部从现有角色像素预处理，头部在主要区域保持整体旋转、只在颈部柔和衔接；脚部及其他区域固定。没有叠加第二只眼睛、第二个头部或额外四肢，没有重新绘制角色。原有 15 张 PNG、8 张 JPG 和 4 张场景 WebP 保持原文件不变。
