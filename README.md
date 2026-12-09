<div align="center">

# Jiming Yang — Robotics, Visuotactile & Edge AI Research Gallery

**B.Eng. Intelligent Robotics Engineering · Xi'an Jiaotong-Liverpool University (XJTLU)**

### 👉 [**Open Live Interactive Gallery (Looping Hardware & Sim Videos)**](https://jimingyang25.github.io/Research-gallery/)

*GitHub Markdown does not reliably auto-play relative `.mp4` assets — visit the GitHub Pages site above to watch the live looping hardware and Isaac Lab 3.0 video demos directly in your browser.*

[![GitHub Pages](https://img.shields.io/badge/Live_Gallery-GitHub_Pages-0f4c81?style=flat-square)](https://jimingyang25.github.io/Research-gallery/)
[![GitHub Profile](https://img.shields.io/badge/GitHub-JimingYang25-181717?style=flat-square&logo=github)](https://github.com/JimingYang25)
[![DualTac](https://img.shields.io/badge/Flagship-DualTac-166534?style=flat-square)](https://github.com/JimingYang25/DualTac)

</div>

---

## Executive Project Index

| Project | Domain | Evidence Type | Headline Verified Result | Repository / Status |
| :--- | :--- | :--- | :--- | :--- |
| **DualTac** | Visuotactile Sensor | **Real Hardware** + PyTorch | `22–29 FPS` live 3D depth/contact/wave map; `CAM1` demesh `27.2 ms` (`36.7 FPS`, `FFT 268.9→14.2`); `U-Net++ Val IoU 0.9600` | [JimingYang25/DualTac](https://github.com/JimingYang25/DualTac) |
| **DualTacPalm + FR5** | Reconfigurable Hand | **Isaac Lab 3.0 Sim** + **XL330.stp CAD** | `Ø120×30 mm` 9-DoF annular rail (`m=1.0 Z=108/20`), `0.0 mm³` B-Rep interference, `Scan → Touch (H,K) → Morph → Lift` | Active manuscript prototype |
| **YOGS** | 3D/2D Gaussian Splatting | **Real USB Capture** + PyTorch | `26` `640×480` frames (`RMS 0.274 px`) → `0.27 MB` (`4,096 GS`, `24.83 dB` FG PSNR) object PLY | [YOGS](https://github.com/JimingYang25/YOGS-solution-towards-edge-data-shortage-3D-recognition-fruitness) |
| **TwinSim** | Tactile FEM + Optics | **`pyuipc` + Blender Cycles** | Physically consistent elastomer + Snell refractive optics (`40×40×7 mm` gel, `15 MPa` film at `z=-0.54 mm`), M0–M4 verified | [TwinSim](https://github.com/JimingYang25/TwinSim-elastomer-simulation) |
| **LLM Quantize + Serve** | Edge / GPU Inference | **RTX 5090 Laptop (24 GB)** | `FP8 W8A8`: `1.70×` throughput (`75.0 tok/s`, `1,668 tok/s` @ C=32), `+0.26%` PPL, `8.79 GiB`; INT8/NVFP4 failures documented | [llm-quant-serve](https://github.com/JimingYang25/llm-quant-serve) |
| **LaFengParrot & T7** | Locomotion & Edge Vision | **MuJoCo PPO** / **Embedded** | `10`-actuator MuJoCo PPO baseline (`19/20` zero cross-foot contacts, Jetson Orin Nano 8 GB target); `T7` depth-to-thermal HUD | [LaFengParrot](https://github.com/JimingYang25/LaFengParrot__An-Awesome-starting-point-for-your-policy) · [T7](https://github.com/JimingYang25/T7-inspired-by-Arena-Breakout-T7) |

---

## 1. DualTac — Real-Hardware Optical Visuotactile Sensor

> **Video on Live Site:** [`assets/videos/dualtac_real_tactile_live.mp4`](assets/videos/dualtac_real_tactile_live.mp4) (`22–29 FPS`, real `CAM2` 850 nm IR live depth + contact + 3D wave map)

![DualTac Real Hardware Live Tactile Inference](assets/images/poster_dualtac_real_tactile.jpg)

![DualTac Real Hardware CAM1 Demesh Across 4 Scenes](assets/images/dualtac_demesh_4scene.jpg)

---

## 2. DualTacPalm + FAIRINO FR5 — Reconfigurable Visuotactile Hand (Isaac Lab 3.0 & CAD)

> **Videos on Live Site:**
> - [`assets/videos/dualtacpalm_fr5_visuotactile_demo.mp4`](assets/videos/dualtacpalm_fr5_visuotactile_demo.mp4) — Closed-loop FR5 + `DualTacPalm` (`Scan → Touch → Morph → Grasp → Lift` with Far/Near streams)
> - [`assets/videos/dualtacpalm_morphing_modes.mp4`](assets/videos/dualtacpalm_morphing_modes.mp4) — Benchtop 9-DoF morphology transitions around central `DualTac`

![FR5 and DualTacPalm Closed-Loop Isaac Lab Demo](assets/images/poster_fr5_visuotactile.jpg)

![DualTacPalm Stage 2 Official XL330.stp Verified CAD Sheet](assets/images/palm_stage2_cad.jpg)

---

## 3. YOGS & TwinSim — 3D Gaussian Splatting & Elastomer Digital Twin

| YOGS Pipeline (`26` Frames → `0.27 MB` 3DGS) | Live `4,096 GS` Object Orbit (`0.27 MB`) |
| :---: | :---: |
| ![YOGS Showcase](assets/images/yogs_hero_showcase.jpg) | ![YOGS Jar Orbit](assets/images/yogs_jar_orbit.gif) |

---

## Contact

- **GitHub:** [github.com/JimingYang25](https://github.com/JimingYang25)
- **Email:** 2132720978@qq.com
