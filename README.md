# 手势粒子控制系统

## How to Run

```bash
# Docker 启动
docker compose up -d --build

# 访问
open http://localhost:8080
```

如果电脑没有摄像头，可以使用 [iVCam](https://www.e2esoft.com/ivcam/) 将手机作为摄像头。

## Services

| 服务名称 | 端口 | 说明 |
|---------|------|------|
| frontend-admin | 8080 | 手势粒子控制系统 |

## 测试账号

本项目为纯前端应用，无需登录账号。

## 题目内容
你是一位精通Three.js、WebGL和计算机视觉的创意前端开发专家。任务:编写一个包含HTML、CSS和JavaScript的单文件应换号用。要求:1.通过摄像头检测双手张合控制粒子群的缩放与扩散2.提供U面板可选择爱心/花朵土星/佛像/烟花等模型3.支持颜色选择器调整粒子颜色 	 导4.粒子需实时响应手势变化5.界面简洁现代，包含全屏控制按钮有其他想法可以在告诉他 电脑没有摄像头的兄弟可以用ivcam让手机当摄像头

---

## 项目介绍

基于 Three.js 和 MediaPipe Hands 的手势控制粒子系统，通过摄像头实时检测手势控制 3D 粒子的缩放与扩散。

### 功能

- 手势控制：张开手掌扩散粒子，握拳收缩粒子
- 模型切换：❤️爱心 / 🌸花朵 / 🪐土星 / 🧘佛像 / 🎆烟花 / ⭐星星
- 颜色调整：预设颜色 + 自定义颜色选择器
- 全屏模式：支持全屏显示

### 项目结构

```
frontend-admin/
├── index.html
├── Dockerfile
├── nginx.conf
├── css/
│   ├── main.css
│   ├── controls.css
│   └── toast.css
└── js/
    ├── main.js
    ├── core/
    │   ├── scene.js
    │   ├── handDetection.js
    │   └── controls.js
    ├── models/
    │   └── particles.js
    └── utils/
        └── toast.js
```
