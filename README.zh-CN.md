<div align="center">

# 杨济铭 — 机器人、视触觉感知与边缘 AI 研究画廊

**西交利物浦大学 (XJTLU) · 智能机器人工程**

[English](README.md) | **简体中文**

### 👉 [**打开在线交互式研究画廊（支持 EN / 中文切换 · 含实机与仿真循环演示视频）**](https://jimingyang25.github.io/Research-gallery/?lang=zh)

*GitHub Markdown 页面无法直接流畅播放仓库内 `.mp4` 视频——推荐点击上方 GitHub Pages 链接，在浏览器中直接观看实机与 Isaac Lab 3.0 循环演示视频及可缩放技术大图。*

[![Live Chinese](https://img.shields.io/badge/在线画廊-简体中文-0f4c81?style=flat-square)](https://jimingyang25.github.io/Research-gallery/?lang=zh)
[![Live English](https://img.shields.io/badge/Live_Gallery-English-0f4c81?style=flat-square)](https://jimingyang25.github.io/Research-gallery/)
[![GitHub Profile](https://img.shields.io/badge/GitHub-JimingYang25-181717?style=flat-square&logo=github)](https://github.com/JimingYang25)

</div>

---

## 研究项目总览

| 项目 | 研究方向 | 验证载体 | 核心已验证指标 | 仓库 / 状态 |
| :--- | :--- | :--- | :--- | :--- |
| **DualTac** | 共光路视触觉传感器 | **真实硬件** + PyTorch | `22–29 FPS` 在线 3D 深度/接触/波形重构；`CAM1` 去网格 `27.2 ms` (`36.7 FPS`, `FFT 268.9→14.2`)；`U-Net++ Val IoU 0.9600` | [JimingYang25/DualTac](https://github.com/JimingYang25/DualTac) |
| **DualTacPalm + FR5** | 可重构视触觉手爪 | **Isaac Lab 3.0** + **XL330.stp CAD** | `Ø120×30 mm` 9 自由度环形齿圈 (`m=1.0 Z=108/20`)，相对官方 `XL330.stp` 零干涉 (`0.0 mm³`)，`Scan → Touch (H,K) → Morph → Lift` | 期刊在研原型 |
| **YOGS** | 单目 3D/2D 高斯泼溅 | **真实 USB 采集** + PyTorch | `26` 张 `640×480` 图像 (`RMS 0.274 px`) → `0.27 MB` (`4,096 GS`, `24.83 dB` 前景 PSNR) 目标 PLY | [YOGS](https://github.com/JimingYang25/YOGS-solution-towards-edge-data-shortage-3D-recognition-fruitness) |
| **TwinSim** | 弹性体与折射数字孪生 | **`pyuipc` + Blender Cycles** | `40×40×7 mm` 硅胶 + `15 MPa` 孔阵薄膜 (`z=-0.54 mm`)，M0–M4 物理光学一致性通过验证 | [TwinSim](https://github.com/JimingYang25/TwinSim-elastomer-simulation) |
| **T7 深度视觉头盔** | 可穿戴边缘深度感知 | **真实硬件** + **ONNX / Jetson** | `Depth-Anything-V2` → `937K` 轻量近场深度网络 (`0.20–1.00 m`)；FP32 ONNX 误差 `≤ 1.37e-4`；桌面 ORT `54.63 FPS` (`15` 项测试) | [T7](https://github.com/JimingYang25/T7-inspired-by-Arena-Breakout-T7) |
| **LaFengParrot** | 桌面足式机器人基线 | **MuJoCo PPO** + 全打印 CAD | `10` 驱动器浮动基 MuJoCo 模型 + PPO 残差步态 (`19/20` 零足间碰撞，面向 Jetson Orin Nano 8 GB) | [LaFengParrot](https://github.com/JimingYang25/LaFengParrot__An-Awesome-starting-point-for-your-policy) |
| **LLM Quantize + Serve** | 端侧大模型量化服务 | **RTX 5090 Laptop (24 GB)** | `FP8 W8A8`: `1.70×` 吞吐 (`75.0 tok/s`, 32 并发 `1,668 tok/s`), 困惑度 `+0.26%`, `8.79 GiB`；完整归档 INT8/NVFP4 失败原因 | [llm-quant-serve](https://github.com/JimingYang25/llm-quant-serve) |

---

## 1. DualTac — 真实硬件共光路双目视触觉传感器

> **在线循环视频：** [`assets/videos/dualtac_real_tactile_live.mp4`](assets/videos/dualtac_real_tactile_live.mp4)（`22–29 FPS`，实机 `CAM2` 850 nm 红外深度 + 接触面积 + 3D 触觉波形）

![DualTac 实机在线触觉重建](assets/images/poster_dualtac_real_tactile.jpg)

---

## 2. DualTacPalm + FAIRINO FR5 — 可重构视触觉灵巧手（Isaac Lab 3.0 与 CAD）

> **在线循环视频：**
> - [`assets/videos/dualtacpalm_fr5_visuotactile_demo.mp4`](assets/videos/dualtacpalm_fr5_visuotactile_demo.mp4) — FR5 + `DualTacPalm` 闭环演示（`Scan → Touch → Morph → Grasp → Lift` + 远近双路画面）
> - [`assets/videos/dualtacpalm_morphing_modes.mp4`](assets/videos/dualtacpalm_morphing_modes.mp4) — 桌面 9 自由度构型自主切换演示

![FR5 与 DualTacPalm Isaac Lab 闭环演示](assets/images/poster_fr5_visuotactile.jpg)

![DualTacPalm Stage 2 官方 XL330.stp 校验 CAD 图](assets/images/palm_stage2_cad.jpg)

---

## 3. YOGS、T7 可穿戴深度头盔与 LaFengParrot

| YOGS 管线（`26` 帧 → `0.27 MB` 3DGS） | `4,096 GS` 目标环绕动画（`0.27 MB`） |
| :---: | :---: |
| ![YOGS 总览图](assets/images/yogs_hero_showcase.jpg) | ![YOGS 环绕动图](assets/images/yogs_jar_orbit.gif) |

| T7 Jetson Nano B01 穿戴式硬件实拍 | T7 单目近场深度实时可视化 |
| :---: | :---: |
| ![T7 硬件实拍](assets/images/t7_hardware.jpg) | ![T7 深度画面](assets/images/t7_depth_runtime.jpg) |

---

## 联系方式

- **GitHub:** [github.com/JimingYang25](https://github.com/JimingYang25)
- **邮箱:** 2132720978@qq.com
