(() => {
  const TRANSLATIONS = {
    en: {
      hero_lead: "Robotics research spanning real-time tactile sensing, simulated grasping, and edge AI. Explore hardware and simulation results, then see the benchmarks and code behind the open projects.",
      hero_btn_demos: "Explore Research",
      kpi1_value: "Live",
      kpi1_label: "DualTac · Real Hardware",
      kpi1_sub: "3D contact reconstruction during a hardware demonstration.",
      kpi2_value: "Sim + CAD",
      kpi2_label: "DualTacPalm · Grasping",
      kpi2_sub: "Closed-loop grasp and lift in simulation, plus CAD clearance checks.",
      badge_embargo: "Research Preview",
      status_embargo_short: "Research Preview",
      badge_isaac: "Isaac Lab Simulation",
      badge_cad_check: "CAD Verification",
      badge_twinsim: "Digital Twin",
      dualtac_title: "1. DualTac · Real-Time Visuotactile Sensing",
      dualtac_sub: "A hardware prototype for estimating 3D surface deformation during contact. The project brings sensor acquisition, reconstruction, and live visualization into a single testable system.",
      dualtac_vid_cap: "Result from a live hardware capture. The reconstructed surface changes as contact is applied and released.",
      dualtac_checks: "Hardware Validation",
      dualtac_pipeline: "Integrated sensing, 3D contact reconstruction, and live visualization on the prototype.",
      dualtac_tests: "Compared image restoration across backlit and textured scenes, and checked the reconstruction output during live contact tests.",
      palm_title: "2. DualTacPalm · Reconfigurable Grasping",
      palm_sub: "Investigates how contact feedback can guide grasp selection. The work combines closed-loop simulation with mechanical clearance checks.",
      palm_sim_title: "Closed-Loop Simulation",
      palm_sim_desc: "The simulated arm uses contact feedback to adapt its grasp and completes a lift in the demonstrated task.",
      palm_morph_title: "Grasp Configuration Changes",
      palm_morph_desc: "A standalone simulation of the hand switching between grasp configurations.",
      palm_cad_title: "Mechanical Verification",
      palm_cad_desc: "Checked component envelopes and motion clearance at the tested CAD poses.",
      projects_sub: "Selected projects in 3D reconstruction, tactile simulation, wearable depth vision, legged locomotion, and LLM inference.",
      twinsim_title: "TwinSim · Digital Twin for Tactile Sensing",
      twinsim_desc: "Combines deformation simulation and optical rendering to produce synthetic tactile observations. Compares contact and no-contact outputs and cross-checks the optical model.",
      twinsim_m1: "Deformation Simulation",
      twinsim_m2: "Optical Cross-Check",
      twinsim_m3: "Synthetic Observations",
      __title: "Jiming Yang — Robotics, Visuotactile & Edge AI Research Gallery",
      brand: "Jiming Yang · Research Gallery",
      nav_dualtac: "DualTac",
      nav_palm: "DualTacPalm",
      nav_projects: "Projects",
      nav_stack: "Toolkit",
      hero_school: "Xi'an Jiaotong-Liverpool University (XJTLU)",
      hero_major: "B.Eng. Intelligent Robotics Engineering",
      hero_title: "Visuotactile Sensing, Reconfigurable Manipulation & Edge AI Systems",
      hero_btn_projects: "Selected Projects",
      hero_btn_repos: "All Public Repos ↗",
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
      badge_3dgs: "3D Vision & SLAM",
      badge_real_cap: "Real Capture",
      badge_edge_bot: "Edge Robotics",
      badge_quant: "LLM Quantization",
      projects_title: "Selected Research & Systems Engineering",
      yogs_title: "YOGS — Monocular Object-Centric 3D & 2D Gaussian Splatting",
      yogs_desc:
        "Turns 26 low-cost calibrated <code>640×480</code> USB frames (<code>RMS 0.274 px</code>) into a compact <code>0.27 MB</code> relightable object PLY (<code>4,096</code> Gaussians). Full-RGB SfM / ORB-SLAM3 preserves background keypoints for pose stability while YOLO11n-seg tri-masks isolate the target object.",
      yogs_m1: "24.83 dB FG PSNR",
      yogs_m2: "0.27 MB PLY (vs. 1.06 MB scene)",
      yogs_m3: "2DGS Reserved: 23.65 → 24.54 dB",
      yogs_gif_cap: "4,096 GS Orbit (0.27 MB)",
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
      hero_lead: "从实时触觉感知、仿真抓取到边缘 AI 部署。研究项目展示实机和仿真验证，开源项目提供跑分与代码。",
      hero_btn_demos: "查看研究项目",
      kpi1_value: "实时",
      kpi1_label: "DualTac · 实机验证",
      kpi1_sub: "实机演示中实时重建三维接触形变。",
      kpi2_value: "仿真 + CAD",
      kpi2_label: "DualTacPalm · 抓取验证",
      kpi2_sub: "在仿真中完成闭环抓取与提起，并进行 CAD 干涉检查。",
      badge_embargo: "在研项目",
      status_embargo_short: "在研项目",
      badge_isaac: "Isaac Lab 仿真",
      badge_cad_check: "CAD 验证",
      badge_twinsim: "数字孪生",
      dualtac_title: "1. DualTac · 实时视触觉感知",
      dualtac_sub: "面向接触形变测量的视触觉硬件原型，将传感器采集、三维重建和实时可视化集成到同一套可测试系统中。",
      dualtac_vid_cap: "画面是实机演示的三维重建输出，可观察接触和释放时表面形状的变化。",
      dualtac_checks: "实机验证",
      dualtac_pipeline: "在原型上联调传感采集、三维接触重建与实时可视化。",
      dualtac_tests: "对比背光和纹理场景下的图像恢复效果，并在实机接触测试中检查重建输出。",
      palm_title: "2. DualTacPalm · 可重构抓取",
      palm_sub: "探索如何用接触反馈选择抓取构型，结合闭环仿真与机械干涉检查验证系统。",
      palm_sim_title: "闭环仿真",
      palm_sim_desc: "在演示任务中，仿真机械臂根据接触反馈调整抓取构型，并完成提起。",
      palm_morph_title: "抓取构型切换",
      palm_morph_desc: "单独展示机械手在不同抓取构型之间切换的过程。",
      palm_cad_title: "机械验证",
      palm_cad_desc: "在已检查的 CAD 位姿中核查部件包络与运动空间。",
      projects_sub: "项目涵盖三维重建、触觉仿真、可穿戴深度视觉、足式运动与大模型推理。",
      twinsim_title: "TwinSim · 触觉感知数字孪生",
      twinsim_desc: "结合形变仿真与光学渲染生成合成触觉观测。通过对比接触前后输出并交叉检查光学模型，验证仿真流程。",
      twinsim_m1: "形变仿真",
      twinsim_m2: "光学交叉检查",
      twinsim_m3: "合成观测",
      __title: "杨济铭 — 机器人、视触觉感知与边缘 AI 研究画廊",
      brand: "杨济铭 · 研究画廊",
      nav_dualtac: "DualTac 传感器",
      nav_palm: "DualTacPalm 灵巧手",
      nav_projects: "更多项目",
      nav_stack: "技术栈",
      hero_school: "西交利物浦大学 (XJTLU)",
      hero_major: "智能机器人工程 · 本科在读",
      hero_title: "视触觉感知、可重构灵巧操作与边缘 AI 系统研究",
      hero_btn_projects: "查看全部项目",
      hero_btn_repos: "全部公开仓库 ↗",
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
      badge_3dgs: "3D 视觉与 SLAM",
      badge_real_cap: "真实相机采集",
      badge_edge_bot: "边缘足式机器人",
      badge_quant: "大模型量化部署",
      projects_title: "其他核心科研与工程项目",
      yogs_title: "YOGS — 面向边缘数据稀缺的单目目标 3D / 2D 高斯泼溅",
      yogs_desc:
        "仅需低成本 USB 相机采集的 26 张标定 <code>640×480</code> 图像（<code>RMS 0.274 px</code>），即可生成 <code>0.27 MB</code> 的紧凑目标 PLY 模型（<code>4,096</code> 个高斯）。全图 SfM / ORB-SLAM3 利用背景稳健定姿，<code>YOLO11n-seg</code> 三值掩码纯净剥离目标物体。",
      yogs_m1: "24.83 dB 前景 PSNR",
      yogs_m2: "0.27 MB PLY（整场 1.06 MB）",
      yogs_m3: "2DGS 保留视角：23.65 → 24.54 dB",
      yogs_gif_cap: "4,096 高斯环绕（0.27 MB）",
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
})();
