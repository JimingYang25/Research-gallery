<div align="center">

# 杨济铭 — 机器人、视触觉感知与边缘 AI 研究画廊

**西交利物浦大学 (XJTLU) · 智能机器人工程**

[English](README.md) | **简体中文**

### [打开在线研究画廊](https://jimingyang25.github.io/Research-gallery/?lang=zh)

[![Live Chinese](https://img.shields.io/badge/在线画廊-简体中文-0f4c81?style=flat-square)](https://jimingyang25.github.io/Research-gallery/?lang=zh)
[![Live English](https://img.shields.io/badge/Live_Gallery-English-0f4c81?style=flat-square)](https://jimingyang25.github.io/Research-gallery/)
[![GitHub Profile](https://img.shields.io/badge/GitHub-JimingYang25-181717?style=flat-square&logo=github)](https://github.com/JimingYang25)

</div>

---

## 研究项目总览

| 项目 | 研究方向 | 验证方式 | 展示结果 | 项目链接 |
| :--- | :--- | :--- | :--- | :--- |
| **DualTac** | 视触觉感知 | 真实硬件 | 实时三维接触形变重建 | [在研项目](https://jimingyang25.github.io/Research-gallery/?lang=zh#flagship-dualtac) |
| **DualTacPalm** | 可重构抓取 | Isaac Lab 仿真与 CAD | 闭环抓取与提起演示、机械干涉检查 | [在研项目](https://jimingyang25.github.io/Research-gallery/?lang=zh#flagship-palm) |
| **YOGS** | 单目 3D/2D 高斯泼溅 | **真实 USB 采集** + PyTorch | `26` 张 `640×480` 图像 (`RMS 0.274 px`) → `0.27 MB` (`4,096 GS`, `24.83 dB` 前景 PSNR) 目标 PLY | [YOGS](https://github.com/JimingYang25/YOGS-solution-towards-edge-data-shortage-3D-recognition-fruitness) |
| **TwinSim** | 触觉感知数字孪生 | 形变仿真与光学渲染 | 合成触觉观测与光学交叉检查 | [在研项目](https://jimingyang25.github.io/Research-gallery/?lang=zh#twinsim) |
| **T7 深度视觉头盔** | 可穿戴边缘深度感知 | **真实硬件** + **ONNX / Jetson** | `Depth-Anything-V2` → `937K` 轻量近场深度网络 (`0.20–1.00 m`)；FP32 ONNX 误差 `≤ 1.37e-4`；桌面 ORT `54.63 FPS` (`15` 项测试) | [T7](https://github.com/JimingYang25/T7-inspired-by-Arena-Breakout-T7) |
| **LaFengParrot** | 桌面足式机器人基线 | **MuJoCo PPO** + 全打印 CAD | `10` 驱动器浮动基 MuJoCo 模型 + PPO 残差步态 (`19/20` 零足间碰撞，面向 Jetson Orin Nano 8 GB) | [LaFengParrot](https://github.com/JimingYang25/LaFengParrot__An-Awesome-starting-point-for-your-policy) |
| **LLM Quantize + Serve** | 端侧大模型量化服务 | **RTX 5090 Laptop (24 GB)** | `FP8 W8A8`: `1.70×` 吞吐 (`75.0 tok/s`, 32 并发 `1,668 tok/s`), 困惑度 `+0.26%`, `8.79 GiB`；完整归档 INT8/NVFP4 失败原因 | [llm-quant-serve](https://github.com/JimingYang25/llm-quant-serve) |

---

## YOGS、T7 可穿戴深度头盔与 LaFengParrot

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
