# 3D 美术与声音资源

原图、授权与处理方式见 [CREDITS.md](CREDITS.md)。正式页面不会加载完整动物集合图。

```text
assets/
  source/             8 张用户提供的原始 JPG
  animals/frog/       4 个透明 PNG；motion/ 为局部摆尾及缩尾帧
  animals/butterfly/  4 个透明 PNG；motion/ 为 9 张局部低头帧
  animals/cow/        3 个透明 PNG；motion/ 为 16 张局部摇尾帧
  animals/chicken/    4 个透明 PNG；motion/ 为 18 张局部低头帧
  backgrounds/        pond / garden / farm / coop.webp
  sounds/             17 个短 WAV 及 file:// 兼容的 bank.js
  music/              discovery.wav（32 秒循环原创音乐）
  edcloud-app-icon.png 官方 Edcloud 品牌 Logo 与 Favicon
```

角色尺寸、路径、缩略图和图层入口在 `js/models.js`；场景定位和事件动画在 `js/scenes.js`。全场景使用 1376 × 768 坐标，CSS 保持同一比例，桌面、手机及全屏共用相同位置。需要调整角色时修改相对坐标，不要拉伸环境图。

`js/audio.js` 管理一个背景音乐实例和一个 Web Audio 上下文。短音效预解码后按阶段事件触发；每次切换、Reset 或页面隐藏会停止旧音效。修改音频源后需同步 `sounds/bank.js`，保持直接打开网页的兼容性。

`js/behavior.js` 统一动作与音效时点。`js/app.js` 在同一个动画循环中推进点击动作，禁止叠加，暂停时冻结，切换时清理。当前动物的 SVG 图组提供按钮语义与键盘操作，没有增加可见按钮。

目前的单张角色素材不包含遮挡部位的像素。本轮已增加局部低头与摇尾示意；更精细的后腿／前腿分别长出、眨眼、逐步破壳、独立走路和喙接触地面的完整啄食，仍需补充透明部件或连续动作帧。所需姿势和帧数列于项目 README。不要通过重画眼睛、拉伸全身或叠加多个角色假装实现这些动作。
