(() => {
  const TRANSLATIONS = {
    en: {
      __title: "Jiming Yang — Robotics, Visuotactile & Edge AI Research Gallery",
      brand: "Jiming Yang · Research Gallery",
      nav_dualtac: "DualTac",
      nav_palm: "DualTacPalm",
      nav_projects: "Projects",
      nav_stack: "Toolkit",
      hero_school: "Xi'an Jiaotong-Liverpool University (XJTLU)",
      hero_major: "B.Eng. Intelligent Robotics Engineering",
      hero_title: "Visuotactile Sensing, Reconfigurable Manipulation & Edge AI Systems",
      hero_lead:
        "Research portfolio highlighting end-to-end robotics engineering — from dual-camera optical tactile hardware and CNC-free FDM palm mechanisms to monocular 3D/2D Gaussian Splatting, wearable Jetson depth vision, and Blackwell GPU quantization. Real-hardware captures, Isaac Lab simulations, and CAD prototypes are explicitly separated below.",
      hero_btn_demos: "Watch Live Demos",
      hero_btn_projects: "Selected Projects",
      hero_btn_repos: "All Public Repos ↗",
      kpi1_label: "Real-Hardware DualTac",
      kpi1_sub: "CAM1 demesh (27.2 ms) + CAM2 3D depth & contact live viewer",
      kpi2_label: "CAD Interference",
      kpi2_sub: "Ø120×30 mm DualTacPalm vs. official XL330.stp (4 FDM plates)",
      kpi3_label: "Monocular 3DGS Asset",
      kpi3_sub: "4,096 Gaussians · 24.83 dB FG PSNR from 26 USB frames (YOGS)",
      kpi4_label: "FP8 Serving Speedup",
      kpi4_sub: "Qwen3-8B W8A8 on RTX 5090 Laptop · +0.26% PPL · 8.79 GiB",
      filter_label: "Filter track:",
      filter_all: "All Work (7)",
      filter_visuotactile: "Visuotactile & Manipulation",
      filter_vision3d: "3D Vision & SLAM",
      filter_edgeai: "Edge AI & Deployment",
      badge_real: "Real Hardware",
      badge_tactile: "Visuotactile Sensing",
      badge_embargo: "Private · Academic Embargo",
      status_embargo_demo: "Private Repo · Code Demo Upon Request",
      status_embargo_short: "Private · Academic Embargo",
      badge_isaac: "Isaac Lab 3.0 Sim",
      badge_xl330: "CAD · XL330.stp Verified",
      badge_proto: "Active Manuscript Prototype",
      badge_3dgs: "3D Vision & SLAM",
      badge_real_cap: "Real Capture",
      badge_twinsim: "FEM + Cycles Twin",
      badge_phys: "Visuotactile Physics",
      badge_edge_bot: "Edge Robotics",
      badge_quant: "LLM Quantization",
      dualtac_title: "1. DualTac — Co-Located Dual-Camera Optical Visuotactile Sensor",
      dualtac_sub:
        "One compact elastomer pad observed simultaneously by a see-outside RGB camera (<code>CAM1</code>) and a see-inside 850 nm IR camera (<code>CAM2</code>) through a shared perforated 16×16 silicone/mesh stack — fusing pre-contact visual perception and dense 3D tactile deformation.",
      dualtac_vid_cap:
        "<strong>Real-Hardware Live Capture (22–29 FPS, 34–45 ms):</strong> Left-to-right panels show live <code>CAM2</code> 850 nm IR U-Net++ aperture segmentation contours, correspondence-free dense <code>Mesh Depth (0–1.5 mm)</code>, active <code>Mesh Contact</code> area (<code>359.2 mm²</code> peak frame), and interactive <code>3D Tactile Wave Map</code> reconstruction.",
      dualtac_spec_title: "Perception & Hardware Highlights",
      dualtac_b1:
        "<strong>See-Outside Demesh &amp; Dehaze (<code>dualtac.demesh</code>):</strong> Real-time <code>BlindNAFNet</code> (<code>width=32</code>, <code>11.57M</code> params) with acrylic veiling-glare compensation runs at <code>~27.2 ms</code> (<code>~36.7 FPS</code>), suppressing mesh frequency peaks (<code>FFT@160px: 268.9 → 14.2</code>, <code>PSNR 26.01 dB</code>).",
      dualtac_b2:
        "<strong>Occlusion-Robust Lattice Segmentation (<code>dualtac.segmentation</code>):</strong> Native-resolution <code>U-Net++ / ResNet34</code> (<code>Val IoU 0.9600</code>) trained across RGB, 850 nm IR, and dark close-object occlusions.",
      dualtac_b3:
        "<strong>Snell-Projected Dense 3D Depth &amp; 6-Axis Wrench (<code>dualtac.tactile</code>):</strong> Flat-slab canonical projection onto the <code>40×40 mm</code> sensing plane feeds a correspondence-free cost-volume <code>MeshUnitDepthNet v4b</code> (<code>full_nrmse 0.0511</code>) and unified <code>DualTacMultiHeadNet v5</code> (3D traction + analytical 6-axis wrench at <code>~19.6 ms</code>).",
      dualtac_b4:
        "<strong>DualTac v4 FDM Housing:</strong> Compact <code>46.6×46.6×43.6 mm</code> envelope with <code>1.8 mm</code> walls, <code>5.0 mm</code> top gel pocket, and flush M2×10 / M3 mounting bosses.",
      dualtac_fig1: "<strong>Real Hardware · CAM1 Demesh:</strong> Raw vs. v3 vs. BlindNAFNet v5 across 4 scenes.",
      dualtac_fig2: "<strong>DualTac v4 CAD:</strong> v3 → v4 cross-section &amp; exploded optical stack.",
      dualtac_fig3: "<strong>Dual-Stream Bridge:</strong> Far demesh + Near NN depth, traction &amp; curvature (H, K).",
      palm_title: "2. DualTacPalm + FAIRINO FR5 — Reconfigurable Visuotactile Hand",
      palm_sub:
        "An annular 9-DoF 3-finger hand surrounding the central <code>DualTac</code> palm sensor so fingers retract cleanly outside the visual cone during pre-contact scanning, then orbit and morph (<code>Parallel Pinch</code>, <code>Tri-Power</code>, <code>Tripod</code>) based on tactile curvature estimation.",
      palm_vid1_cap:
        "<strong>Isaac Lab 3.0 · Closed-Loop FR5 + DualTacPalm:</strong> Autonomous <code>SCAN → TOUCH → MORPH → GRASP → LIFT</code> sequence showing live calibrated Far RGB stream, Near IR warp, and <code>DualTacMultiHeadNet v5</code> contact contour + Monge-patch curvature (<code>H, K</code>) triggering tripod/pinch selection.",
      palm_vid2_cap:
        "<strong>Isaac Lab 3.0 · Benchtop Morphology Transition:</strong> Standalone <code>Ø120×30 mm</code> <code>DualTacPalm</code> cycling orbital ring carriages and 180° double-sided hinges cleanly around the central <code>DualTac</code> gel pad.",
      palm_spec_title: "Mechanical Architecture & Sim-to-CAD Verification",
      palm_b1:
        "<strong>Compact Annular Drivetrain:</strong> <code>Ø120×30 mm</code> chassis housing an internal <code>m=1.0 Z=108/20</code> ring gear (<code>5.40:1</code> reduction), three independent captive carriages on 683ZZ bearings &amp; PTFE glide pads, and 180° double-sided deployment hinges.",
      palm_b2:
        "<strong>9-DoF Option A Rigid Curved Fingers:</strong> Direct-drive <code>9× ROBOTIS XL330-M288-T</code> servos paired with single-piece <code>25°</code> curved fingers (45+37 mm, zero underactuated PIP joints) with recessed silicone fingertip pads.",
      palm_b3:
        "<strong>Vendor CAD &amp; Print Readiness:</strong> Parametric FreeCAD generators verified to <code>0.0 mm³</code> B-Rep interference against official <code>XL330_XC330.stp</code> solids across all extreme poses, exported to 4 Bambu Lab <code>.3mf</code> print plates and Isaac Sim <code>DualTacPalm.usd</code> / <code>FR5_DualTacPalm.usd</code>.",
      palm_b4:
        "<strong>Differentiable Tactile Perception Bridge:</strong> Real-time PyTorch Monge-patch fitting computes mean (<code>H</code>) and Gaussian (<code>K</code>) curvature directly from predicted depth maps to guide grasp-mode reconfiguration.",
      palm_fig1: "<strong>Stage 2 CAD &amp; Kinematics:</strong> Official XL330.stp envelope, gear plan &amp; sweep.",
      palm_fig2: "<strong>4 Grasp Modes:</strong> Palm-Scan, Parallel Pinch, Tri-Power &amp; Tripod.",
      projects_title: "Selected Research & Systems Engineering",
      projects_sub:
        "Open-source and embargoed research projects spanning 3D/2D Gaussian Splatting, elastomer FEM physics, wearable Jetson depth vision, legged locomotion, and Blackwell LLM quantization.",
      yogs_title: "YOGS — Monocular Object-Centric 3D & 2D Gaussian Splatting",
      yogs_desc:
        "Turns 26 low-cost calibrated <code>640×480</code> USB frames (<code>RMS 0.274 px</code>) into a compact <code>0.27 MB</code> relightable object PLY (<code>4,096</code> Gaussians). Full-RGB SfM / ORB-SLAM3 preserves background keypoints for pose stability while YOLO11n-seg tri-masks isolate the target object.",
      yogs_m1: "24.83 dB FG PSNR",
      yogs_m2: "0.27 MB PLY (vs. 1.06 MB scene)",
      yogs_m3: "2DGS Reserved: 23.65 → 24.54 dB",
      yogs_gif_cap: "4,096 GS Orbit (0.27 MB)",
      twinsim_title: "TwinSim — Elastomer FEM & Refractive Optics Digital Twin",
      twinsim_desc:
        "Physically consistent synthetic dataset generator for DualTac built on <code>pyuipc / libuipc</code> continuum mechanics and headless Blender Cycles OptiX rendering (<code>40×40×7 mm</code> silicone gel, <code>15 MPa</code> perforated elastomer film at <code>z = -0.54 mm</code>, 2 mm PMMA backing).",
      twinsim_m1: "Milestones M0–M4 Verified",
      twinsim_m2: "Snell Refraction Crosschecked",
      twinsim_m3: "Reproducibility Audits Recorded",
      t7_title: "T7 — Wearable Near-Field Depth Vision & Jetson/ONNX Helmet",
      t7_desc:
        "Hardware wearable inspired by <em>Arena Breakout</em>'s T7 thermal goggles (Jetson Nano B01, 12 V Li-ion, buck module, USB camera, 3D head brace). Evolved from <code>Depth-Anything-V2</code> to a lightweight <code>937,227</code>-param <code>320×240</code> near-field depth network (<code>0.20–1.00 m</code>) with fixed-shape FP32 ONNX export (max abs diff <code>≤ 1.37e-4</code>, <code>15</code> unit/parity tests). Desktop validation reaches <code>54.63 FPS</code> (ORT CPU) / <code>88.33 FPS</code> (CUDA FP16); B01 board benchmarks remain clearly separated.",
      t7_m1: "Depth-Anything-V2 → 937K Net",
      t7_m2: "ONNX Opset-13 Parity ≤ 1.37e-4",
      t7_m3: "Desktop ORT 54.6 FPS · 15 Tests",
      lafe_title: "LaFengParrot — 3D-Printable Jetson Locomotion Platform",
      lafe_desc:
        "Reproducible 3D-printable desktop legged robot targeting a Jetson Orin Nano Super 8 GB. Combines a <code>10</code>-actuator floating-base MuJoCo model with a PPO residual locomotion policy around an alternating six-joint leg reference (<code>19/20</code> fixed-seed passes, <code>0.54 m</code> mean travel/20 s, strict zero cross-foot contact evaluation).",
      lafe_m1: "10-Actuator MuJoCo Model",
      lafe_m2: "PPO Residual Gait (19/20)",
      lafe_m3: "Jetson Orin Nano 8 GB Target",
      llm_title: "LLM Quantize + Serve — Qwen3-8B on Single 24 GB GPU",
      llm_desc:
        "Controlled quantization &amp; TensorRT-LLM serving study on RTX 5090 Laptop (24 GB). Identifies 8-bit floating-point as the fidelity floor: extreme <code>down_proj</code> activation outliers (<code>amax</code> 1152–4016) break per-tensor INT8 and degrade NVFP4 MMLU, while <code>FP8 W8A8</code> cuts VRAM by 42% and boosts serving throughput up to 1.70×.",
      llm_m1: "FP8 W8A8: 8.79 GiB (−42% VRAM)",
      llm_m2: "1,668 tok/s @ Concurrency 32",
      llm_m3: "Negative Results First-Class",
      th_prec: "Precision",
      th_ppl: "PPL (32k)",
      th_mmlu: "MMLU",
      th_size: "Size",
      th_verdict: "Verdict",
      td_bf16: "BF16 Oracle",
      td_bf16_v: "Baseline (44.2 tok/s @ C=1)",
      td_fp8_v: "1.70× (75.0) · 1,668 tok/s @ C=32",
      td_nvfp4: "Mixed NVFP4",
      td_nvfp4_v: "−7.70 pp MMLU",
      td_int8_v: "Fails (outlier channel)",
      stack_title: "Engineering Skills & Technical Stack",
      stack_sub:
        "Core software, embedded systems, robotics simulation, and high-performance inference engineering toolkit.",
      stack1_t: "Languages, Embedded & Systems",
      stack2_t: "AI Inference & Edge Deployment",
      stack3_t: "Robotics, Control & Simulation",
      footer_id: "<strong>Jiming Yang</strong> · Intelligent Robotics Engineering, Xi'an Jiaotong-Liverpool University (XJTLU)",
      footer_src: "Source Repo"
    },
    zh: {
      __title: "杨济铭 — 机器人、视触觉感知与边缘 AI 研究画廊",
      brand: "杨济铭 · 研究画廊",
      nav_dualtac: "DualTac 传感器",
      nav_palm: "DualTacPalm 灵巧手",
      nav_projects: "更多项目",
      nav_stack: "技术栈",
      hero_school: "西交利物浦大学 (XJTLU)",
      hero_major: "智能机器人工程 · 本科在读",
      hero_title: "视触觉感知、可重构灵巧操作与边缘 AI 系统研究",
      hero_lead:
        "面向导师与工程面试官的端到端机器人研究展示——涵盖共光路双目视触觉硬件、免 CNC 全 3D 打印可重构手掌、单目 3D/2D 高斯泼溅、Jetson 可穿戴深度视觉头盔及 Blackwell 显卡大模型量化部署。下文均严格区分真实硬件实拍、Isaac Lab 仿真与 CAD 工程验证。",
      hero_btn_demos: "观看实时演示",
      hero_btn_projects: "查看全部项目",
      hero_btn_repos: "全部公开仓库 ↗",
      kpi1_label: "实机 DualTac 帧率",
      kpi1_sub: "CAM1 实时去网格 (27.2 ms) + CAM2 3D 触觉深度/接触在线渲染",
      kpi2_label: "CAD 实体干涉量",
      kpi2_sub: "Ø120×30 mm DualTacPalm 对齐官方 XL330.stp 零干涉（4 盘 FDM 打印文件）",
      kpi3_label: "单目 3DGS 目标体量",
      kpi3_sub: "26 张普通 USB 图像 → 4,096 高斯 · 0.27 MB · 24.83 dB 前景 PSNR",
      kpi4_label: "FP8 服务吞吐加速",
      kpi4_sub: "RTX 5090 Laptop 24 GB 运行 Qwen3-8B W8A8 · 困惑度仅 +0.26% · 8.79 GiB",
      filter_label: "研究方向筛选：",
      filter_all: "全部项目 (7)",
      filter_visuotactile: "视触觉与灵巧操作",
      filter_vision3d: "3D 视觉与 SLAM",
      filter_edgeai: "边缘 AI 与量化部署",
      badge_real: "真实硬件",
      badge_tactile: "视触觉感知",
      badge_embargo: "学术保密 · 暂未开源",
      status_embargo_demo: "闭源保密 · 面试可展示源码",
      status_embargo_short: "学术保密（闭源）",
      badge_isaac: "Isaac Lab 3.0 仿真",
      badge_xl330: "CAD · XL330.stp 实体验证",
      badge_proto: "期刊在研原型",
      badge_3dgs: "3D 视觉与 SLAM",
      badge_real_cap: "真实相机采集",
      badge_twinsim: "有限元 + Cycles 数字孪生",
      badge_phys: "视触觉物理光学",
      badge_edge_bot: "边缘足式机器人",
      badge_quant: "大模型量化部署",
      dualtac_title: "1. DualTac — 共光路双目视触觉传感器",
      dualtac_sub:
        "通过同一片 16×16 镂空弹性体/网格膜堆叠，外视 RGB 相机（<code>CAM1</code>）与内视 850 nm 红外相机（<code>CAM2</code>）同步观测接触前外部场景与接触后凝胶三维形变——单颗传感器融合近场预瞄视觉与稠密触觉感知。",
      dualtac_vid_cap:
        "<strong>真实硬件在线运行实录（22–29 FPS，34–45 ms）：</strong> 四联窗口从左至右依次展示 <code>CAM2</code> 850 nm 红外 U-Net++ 孔阵分割轮廓、无点对应稠密 <code>Mesh Depth (0–1.5 mm)</code>、有效 <code>Mesh Contact</code> 接触面积（峰值帧 <code>359.2 mm²</code>）以及交互式 <code>3D 触觉波形重构</code>。",
      dualtac_spec_title: "核心感知算法与硬件指标",
      dualtac_b1:
        "<strong>外视去网格与亚克力去雾（<code>dualtac.demesh</code>）：</strong> 实时 <code>BlindNAFNet</code>（<code>width=32</code>，<code>11.57M</code> 参数）结合亚克力杂散雾化补偿，单帧耗时 <code>~27.2 ms</code>（<code>~36.7 FPS</code>），网格频域峰值 <code>FFT@160px: 268.9 → 14.2</code>，<code>PSNR 26.01 dB</code>。",
      dualtac_b2:
        "<strong>暗区强遮挡孔阵分割（<code>dualtac.segmentation</code>）：</strong> 原生分辨率 <code>U-Net++ / ResNet34</code>（<code>Val IoU 0.9600</code>），面向 RGB、850 nm IR 与贴近深色物体遮挡场景联合训练。",
      dualtac_b3:
        "<strong>Snell 折射投影 3D 深度与六维力（<code>dualtac.tactile</code>）：</strong> 经平板折射模型映射至 <code>40×40 mm</code> 规范平面，送入无点对应多尺度代价体网络 <code>MeshUnitDepthNet v4b</code>（<code>full_nrmse 0.0511</code>）及多头网络 <code>DualTacMultiHeadNet v5</code>（<code>~19.6 ms</code> 输出 3D 剪切力分布与六维力矩）。",
      dualtac_b4:
        "<strong>DualTac v4 FDM 紧凑外壳：</strong> 外形紧凑至 <code>46.6×46.6×43.6 mm</code>，<code>1.8 mm</code> 薄壁、<code>5.0 mm</code> 顶盖沉台及嵌入式 M2×10 / M3 紧固安装结构。",
      dualtac_fig1: "<strong>真实硬件 · CAM1 去网格：</strong> 4 组真实背光/纹理场景原始图 vs. v3 vs. BlindNAFNet v5。",
      dualtac_fig2: "<strong>DualTac v4 CAD：</strong> v3 与 v4 截面尺寸对比及光学堆叠爆炸图。",
      dualtac_fig3: "<strong>双路视觉-触觉桥接：</strong> 远焦去网格 + 近焦神经网络深度、牵引力箭头与 Monge 曲率（H, K）。",
      palm_title: "2. DualTacPalm + FAIRINO FR5 — 可重构视触觉灵巧手",
      palm_sub:
        "围绕中央 <code>DualTac</code> 掌心传感器的环形 9 自由度三指机械手：预抓取扫描阶段三指完全外翻收纳至视场锥外，触碰感知表面曲率后自主沿环形导轨绕行并变形为 <code>Parallel Pinch（平行对捏）</code>、<code>Tri-Power（三指包络）</code> 或 <code>Tripod（三脚架对指）</code> 构型完成抓举。",
      palm_vid1_cap:
        "<strong>Isaac Lab 3.0 仿真 · FR5 + DualTacPalm 闭环操作：</strong> 自主执行 <code>SCAN → TOUCH → MORPH → GRASP → LIFT</code> 全流程，右侧同步显示标定远焦 RGB、近焦红外形变及 <code>DualTacMultiHeadNet v5</code> 接触轮廓与 Monge 曲率（<code>H, K</code>）驱动手掌自主变形。",
      palm_vid2_cap:
        "<strong>Isaac Lab 3.0 仿真 · 桌面构型动态切换：</strong> 独立 <code>Ø120×30 mm</code> <code>DualTacPalm</code> 沿环形导轨与 180° 双侧耳座铰链围绕中心 <code>DualTac</code> 凝胶模块平稳重构。",
      palm_spec_title: "机械传动设计与 CAD-仿真一致性验证",
      palm_b1:
        "<strong>紧凑环形齿轮导轨系统：</strong> <code>Ø120×30 mm</code> 环状基座集成 <code>m=1.0 Z=108/20</code> 内啮合齿圈（<code>5.40:1</code> 减速比）、3 个带 683ZZ 轴承与 PTFE 滑片的独立滑车及 180° 双侧支撑展开铰链。",
      palm_b2:
        "<strong>9 自由度 Option A 刚性弯指：</strong> 全直驱 <code>9× ROBOTIS XL330-M288-T</code> 舵机驱动一体成型 <code>25°</code> 刚性弯指（45+37 mm，消除欠驱动 PIP 关节打滑隐患），指尖内嵌硅胶防滑垫。",
      palm_b3:
        "<strong>官方舵机 STEP 校验与直接打印交付：</strong> FreeCAD 参数化脚本在全极限位姿下对官方 <code>XL330_XC330.stp</code> 实体实现 <code>0.0 mm³</code> B-Rep 零干涉校验，已导出 4 盘 Bambu Lab <code>.3mf</code> 切片盘及 Isaac Sim <code>DualTacPalm.usd</code> / <code>FR5_DualTacPalm.usd</code>。",
      palm_b4:
        "<strong>可微触觉曲率感知桥接：</strong> 通过 PyTorch 可微 Monge 曲面拟合从触觉深度图直接求解平均曲率（<code>H</code>）与高斯曲率（<code>K</code>），为手爪构型切换提供几何依据。",
      palm_fig1: "<strong>Stage 2 CAD 与运动学：</strong> 官方 XL330.stp 包络、内齿轮平面布局与弯指扫掠包络。",
      palm_fig2: "<strong>4 种抓握构型：</strong> Palm-Scan、平行对捏、三指包络与 Tripod 对指。",
      projects_title: "其他核心科研与工程项目",
      projects_sub:
        "涵盖开源与学术保密阶段的科研工程项目，包括单目 3D/2D 高斯泼溅、弹性体光学有限元数字孪生、Jetson 穿戴深度视觉、足式强化学习及 Blackwell 大模型量化服务。",
      yogs_title: "YOGS — 面向边缘数据稀缺的单目目标 3D / 2D 高斯泼溅",
      yogs_desc:
        "仅需低成本 USB 相机采集的 26 张标定 <code>640×480</code> 图像（<code>RMS 0.274 px</code>），即可生成 <code>0.27 MB</code> 的紧凑目标 PLY 模型（<code>4,096</code> 个高斯）。全图 SfM / ORB-SLAM3 利用背景稳健定姿，<code>YOLO11n-seg</code> 三值掩码纯净剥离目标物体。",
      yogs_m1: "24.83 dB 前景 PSNR",
      yogs_m2: "0.27 MB PLY（整场 1.06 MB）",
      yogs_m3: "2DGS 保留视角：23.65 → 24.54 dB",
      yogs_gif_cap: "4,096 高斯环绕（0.27 MB）",
      twinsim_title: "TwinSim — DualTac 连续体弹性力学与折射光学数字孪生",
      twinsim_desc:
        "基于 <code>pyuipc / libuipc</code> 连续体求解器与无头 Blender Cycles OptiX 光线追踪构建的 DualTac 物理一致合成数据集管线（<code>40×40×7 mm</code> 硅胶、<code>z = -0.54 mm</code> 埋深 <code>15 MPa</code> 孔阵薄膜及 2 mm PMMA 基板）。",
      twinsim_m1: "M0–M4 里程碑全通过",
      twinsim_m2: "Snell 折射几何交叉验证",
      twinsim_m3: "完整可复现性审计记录",
      t7_title: "T7 — 可穿戴近场深度视觉与 Jetson / ONNX 部署头盔",
      t7_desc:
        "受《暗区突围》T7 热成像仪启发的可穿戴硬件系统（Jetson Nano B01、12 V 锂电、降压模块、USB 相机与头戴支架）。软件从 <code>Depth-Anything-V2</code> 演进至轻量 <code>937,227</code> 参数 <code>320×240</code> 近场深度模型（<code>0.20–1.00 m</code>），完成固定形状 FP32 ONNX 导出（与 PyTorch 最大绝对误差 <code>≤ 1.37e-4</code>，通过 <code>15</code> 项一致性单测）；桌面端推理实测 ORT CPU <code>54.63 FPS</code> / CUDA FP16 <code>88.33 FPS</code>（明确区分于 B01 板端实测口径）。",
      t7_m1: "Depth-Anything-V2 → 937K 轻量网络",
      t7_m2: "ONNX Opset-13 偏差 ≤ 1.37e-4",
      t7_m3: "桌面 ORT 54.6 FPS · 15 项测试通过",
      lafe_title: "LaFengParrot — 全 3D 打印 Jetson 桌面足式机器人基线",
      lafe_desc:
        "面向 Jetson Orin Nano Super 8 GB 的可复现全 3D 打印桌面足式机器人开源平台。结合 <code>10</code> 驱动器浮动基 MuJoCo 动力学模型与基于交替六关节参考步态的 PPO 残差策略（固定种子测试 <code>19/20</code> 零足间碰撞、20 秒均值前向 <code>0.54 m</code>，严格分离地面与互碰检测）。",
      lafe_m1: "10 驱动器 MuJoCo 动力学模型",
      lafe_m2: "PPO 残差步态通过 19/20",
      lafe_m3: "面向 Jetson Orin Nano 8 GB",
      llm_title: "LLM Quantize + Serve — 单卡 24 GB Blackwell 量化与 TensorRT-LLM 服务",
      llm_desc:
        "在 RTX 5090 Laptop (24 GB, <code>sm_120</code>) 上开展的严格对照 Qwen3-8B 量化与服务实验，将<strong>失败的负向结论作为一等研究结果记录</strong>：揭示 <code>down_proj</code> 输入极值通道（<code>amax</code> 1152–4016）导致 INT8 彻底崩溃及 NVFP4 掉点（−7.70 pp MMLU），验证 <code>FP8 W8A8</code> 为精度保真下限——节省 42% 显存的同时将服务吞吐提升至 1.70×。",
      llm_m1: "FP8 W8A8: 8.79 GiB（显存 −42%）",
      llm_m2: "32 并发吞吐 1,668 tok/s",
      llm_m3: "负向实验严格归档",
      th_prec: "量化精度",
      th_ppl: "困惑度 (32k)",
      th_mmlu: "MMLU",
      th_size: "权重体积",
      th_verdict: "实测结论与吞吐",
      td_bf16: "BF16 原模型",
      td_bf16_v: "基线 (44.2 tok/s @ C=1)",
      td_fp8_v: "1.70× 提速 (75.0) · 1,668 tok/s @ C=32",
      td_nvfp4: "混合 NVFP4",
      td_nvfp4_v: "−7.70 pp MMLU（不推荐）",
      td_int8_v: "异常通道崩溃（不可用）",
      stack_title: "核心工程技能与技术栈",
      stack_sub:
        "覆盖底层系统与嵌入式开发、高性能推理量化部署以及机器人控制与物理仿真的全栈工程能力。",
      stack1_t: "编程语言、嵌入式与系统工程",
      stack2_t: "AI 推理优化与边缘部署",
      stack3_t: "机器人系统、控制与仿真",
      footer_id: "<strong>杨济铭 (Jiming Yang)</strong> · 西交利物浦大学 智能机器人工程",
      footer_src: "画廊源码"
    }
  };

  let currentLang = 'en';

  const getInitialLang = () => {
    const params = new URLSearchParams(window.location.search);
    const q = params.get('lang');
    if (q === 'zh' || q === 'en') return q;
    try {
      const saved = localStorage.getItem('gallery_lang');
      if (saved === 'zh' || saved === 'en') return saved;
    } catch (_) {}
    return 'en';
  };

  const applyLanguage = (lang, updateUrl = false) => {
    currentLang = lang === 'zh' ? 'zh' : 'en';
    const dict = TRANSLATIONS[currentLang];
    document.documentElement.lang = currentLang === 'zh' ? 'zh-CN' : 'en';
    if (dict.__title) document.title = dict.__title;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key] !== undefined) el.textContent = dict[key];
    });
    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.dataset.i18nHtml;
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });

    document.querySelectorAll('.lang-btn').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.lang === currentLang);
    });

    try {
      localStorage.setItem('gallery_lang', currentLang);
    } catch (_) {}

    if (updateUrl && window.history && window.history.replaceState) {
      try {
        const url = new URL(window.location.href);
        if (currentLang === 'zh') url.searchParams.set('lang', 'zh');
        else url.searchParams.delete('lang');
        window.history.replaceState({}, '', url.toString());
      } catch (_) {}
    }
  };

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => applyLanguage(btn.dataset.lang, true));
  });

  // Initialize language before attaching interactive states
  applyLanguage(getInitialLang(), false);

  // Category filter pills
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectItems = document.querySelectorAll('.project-item');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.toggle('is-active', b === btn));

      projectItems.forEach((item) => {
        const cats = (item.dataset.categories || '').split(/\s+/);
        const visible = target === 'all' || cats.includes(target);
        item.classList.toggle('is-hidden', !visible);
      });
    });
  });

  // Lightbox modal for full-res technical figures
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const closeBtn = document.getElementById('lightbox-close');
  const backdrop = lightbox.querySelector('.lightbox-backdrop');

  const openLightbox = (src, caption, alt) => {
    lightboxImg.src = src;
    lightboxImg.alt = alt || caption || 'Expanded figure';
    lightboxCaption.textContent = caption || '';
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    lightbox.hidden = true;
    lightboxImg.src = '';
    document.body.style.overflow = '';
  };

  document.querySelectorAll('.fig-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const img = btn.querySelector('img');
      const cap =
        currentLang === 'zh'
          ? btn.dataset.captionZh || btn.dataset.captionEn || ''
          : btn.dataset.captionEn || btn.dataset.captionZh || '';
      openLightbox(btn.dataset.lightbox, cap, img ? img.alt : '');
    });
  });

  closeBtn.addEventListener('click', closeLightbox);
  backdrop.addEventListener('click', closeLightbox);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !lightbox.hidden) closeLightbox();
  });

  // Pause off-screen looping videos
  const videos = document.querySelectorAll('.gallery-video');
  if ('IntersectionObserver' in window && videos.length) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const vid = entry.target;
          if (entry.isIntersecting) {
            if (vid.muted && vid.paused) vid.play().catch(() => {});
          } else if (!vid.paused) {
            vid.pause();
          }
        });
      },
      { threshold: 0.15 }
    );
    videos.forEach((v) => io.observe(v));
  }
})();
