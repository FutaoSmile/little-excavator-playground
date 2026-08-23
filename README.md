# 挖掘机，出发！ 🚜

一个为三岁左右儿童设计的挖掘机互动认知网站。通过大幅卡通插画、简单文字、工程车音效和小游戏，让小朋友在家长陪伴下认识挖掘机。

## 在线体验

访问 GitHub Pages：<https://futaosmile.github.io/little-excavator-playground/>

## 功能

- 认识铲斗、大臂、驾驶室和履带的形状与用途
- 点击卡片播放中文语音讲解
- 模拟发动机、喇叭和挖土声音
- “挖三铲土装满货车”触摸小游戏
- 大按钮、鲜艳配色和移动端布局
- 尊重系统的“减少动态效果”设置

## 项目结构

- `app/`：React / vinext 版本源代码
- `public/`：插画和分享图片
- `docs/`：GitHub Pages 使用的纯静态版本

## 本地运行

需要 Node.js 22.13 或更高版本：

```bash
npm install
npm run dev
```

打开终端显示的本地地址即可预览。执行 `npm run build` 可以验证 React 版本构建。

如果只想查看 GitHub Pages 静态版本，也可以直接使用任意静态服务器打开 `docs/` 目录。

## 使用说明

- 浏览器出于安全考虑，不允许网页自动播放声音；音效会在点击按钮后播放。
- 中文语音由设备浏览器的语音合成功能提供，不同设备的音色可能不同。
- 建议家长陪伴幼儿使用，并先将设备音量调至较低水平。

## 技术

React 19、TypeScript、vinext、Web Audio API、Web Speech API，以及无需服务端即可运行的 GitHub Pages 静态版本。

## 许可证

代码使用 [MIT License](LICENSE) 发布。项目内的原创插画仅用于本项目演示；如需用于其他商业场景，请先确认相应使用权。
