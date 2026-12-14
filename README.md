<div align="center">

# Jiming Yang — Robotics, Visuotactile & Edge AI Research Gallery

**B.Eng. Intelligent Robotics Engineering · Xi'an Jiaotong-Liverpool University (XJTLU)**

**English** | [简体中文](README.zh-CN.md)

### [Open the Interactive Research Gallery](https://jimingyang25.github.io/Research-gallery/?lang=en)

[![Live English](https://img.shields.io/badge/Live_Gallery-English-0f4c81?style=flat-square)](https://jimingyang25.github.io/Research-gallery/)
[![Live Chinese](https://img.shields.io/badge/在线画廊-简体中文-0f4c81?style=flat-square)](https://jimingyang25.github.io/Research-gallery/?lang=zh)
[![GitHub Profile](https://img.shields.io/badge/GitHub-JimingYang25-181717?style=flat-square&logo=github)](https://github.com/JimingYang25)

</div>

---

## Executive Project Index

| Project | Domain | Evidence | Result | Project Link |
| :--- | :--- | :--- | :--- | :--- |
| **DualTac** | Visuotactile sensing | Real hardware | Live 3D contact deformation reconstruction | [Research preview](https://jimingyang25.github.io/Research-gallery/?lang=en#flagship-dualtac) |
| **DualTacPalm** | Reconfigurable grasping | Isaac Lab simulation and CAD | Closed-loop grasp and lift, plus mechanical clearance checks | [Research preview](https://jimingyang25.github.io/Research-gallery/?lang=en#flagship-palm) |
| **YOGS** | 3D/2D Gaussian Splatting | **Real USB Capture** + PyTorch | `26` `640×480` frames (`RMS 0.274 px`) → `0.27 MB` (`4,096 GS`, `24.83 dB` FG PSNR) object PLY | [YOGS](https://github.com/JimingYang25/YOGS-solution-towards-edge-data-shortage-3D-recognition-fruitness) |
| **TwinSim** | Tactile sensing digital twin | Deformation simulation and optical rendering | Synthetic tactile observations and optical cross-checks | [Research preview](https://jimingyang25.github.io/Research-gallery/?lang=en#twinsim) |
| **T7 Helmet** | Wearable Depth Vision | **Real Hardware** + **ONNX / Jetson** | `Depth-Anything-V2` → `937K` near-field depth net (`0.20–1.00 m`); FP32 ONNX parity `≤ 1.37e-4`; Desktop ORT `54.63 FPS` (`15` tests) | [T7](https://github.com/JimingYang25/T7-inspired-by-Arena-Breakout-T7) |
| **LaFengParrot** | Legged Locomotion | **MuJoCo PPO** + 3D-Printable CAD | `10`-actuator MuJoCo PPO residual baseline (`19/20` zero cross-foot contacts, Jetson Orin Nano 8 GB target) | [LaFengParrot](https://github.com/JimingYang25/LaFengParrot__An-Awesome-starting-point-for-your-policy) |
| **LLM Quantize + Serve** | Edge / GPU Inference | **RTX 5090 Laptop (24 GB)** | `FP8 W8A8`: `1.70×` throughput (`75.0 tok/s`, `1,668 tok/s` @ C=32), `+0.26%` PPL, `8.79 GiB`; INT8/NVFP4 failures documented | [llm-quant-serve](https://github.com/JimingYang25/llm-quant-serve) |

---

## YOGS, T7 Wearable Depth Helmet & LaFengParrot

| YOGS Pipeline (`26` Frames → `0.27 MB` 3DGS) | Live `4,096 GS` Object Orbit (`0.27 MB`) |
| :---: | :---: |
| ![YOGS Showcase](assets/images/yogs_hero_showcase.jpg) | ![YOGS Jar Orbit](assets/images/yogs_jar_orbit.gif) |

| T7 Jetson Nano B01 Wearable Rig | T7 Monocular Depth Output |
| :---: | :---: |
| ![T7 Hardware](assets/images/t7_hardware.jpg) | ![T7 Runtime](assets/images/t7_depth_runtime.jpg) |

---

## Contact

- **GitHub:** [github.com/JimingYang25](https://github.com/JimingYang25)
- **Email:** 2132720978@qq.com
