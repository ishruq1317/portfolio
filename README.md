<div align="center">

<a href="https://portfolio-five-tau-p53ypcknoe.vercel.app/">
  <img src="docs/banner.svg" width="100%" alt="Hasin Ishruq. Full-Stack Engineering and Medical AI Research. Final-year CSE, Daffodil International University." />
</a>

<br />

<a href="https://portfolio-five-tau-p53ypcknoe.vercel.app/"><img src="https://img.shields.io/badge/Live_Site-0891B2?style=for-the-badge&logo=vercel&logoColor=white" alt="Live site" /></a>
<a href="https://portfolio-five-tau-p53ypcknoe.vercel.app/Hasin_Ishruq_CV.pdf"><img src="https://img.shields.io/badge/R%C3%A9sum%C3%A9_(PDF)-4F46E5?style=for-the-badge&logo=googledocs&logoColor=white" alt="Résumé (PDF)" /></a>
<a href="https://github.com/ishruq1317"><img src="https://img.shields.io/badge/GitHub-ishruq1317-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub" /></a>
<a href="mailto:nabil12e4@gmail.com"><img src="https://img.shields.io/badge/Email-7C3AED?style=for-the-badge&logo=gmail&logoColor=white" alt="Email" /></a>

<br />

<img src="https://img.shields.io/badge/Next.js-16.3-000000?style=flat-square&logo=nextdotjs&logoColor=white" alt="Next.js 16.3" />
<img src="https://img.shields.io/badge/React-19-149ECA?style=flat-square&logo=react&logoColor=white" alt="React 19" />
<img src="https://img.shields.io/badge/TypeScript-strict-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript strict" />
<img src="https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS v4" />
<img src="https://img.shields.io/badge/Framer_Motion-13-0055FF?style=flat-square&logo=framer&logoColor=white" alt="Framer Motion 13" />
<img src="https://img.shields.io/badge/Deployed_on-Vercel-000000?style=flat-square&logo=vercel&logoColor=white" alt="Deployed on Vercel" />

<p>
  <b>Full-stack web products built the way a real business needs them,<br />and deep-learning research for medical imaging that explains its answers.</b>
</p>

</div>

<br />

<p align="center">
  <a href="https://portfolio-five-tau-p53ypcknoe.vercel.app/">
    <img src="docs/preview.png" width="92%" alt="Portfolio home page: obsidian hero with portrait, headline 'Architecting Modern Web Systems & Medical AI', CV and contact actions." />
  </a>
</p>

## 🧭 At a glance

| | |
| :-- | :-- |
| 🎓 **Education** | B.Sc. in Computer Science & Engineering (final year), **Daffodil International University** · CGPA **3.88 / 4.00** · **Dean's List Award 2026** |
| 🧬 **Research** | Explainable knowledge distillation for brain-tumour MRI (**accepted & presented**, Sept 2026) · transfer learning for liver ultrasound (in preparation) |
| 🏗️ **Engineering** | **16 shipped projects, every one with a live demo**: Next.js / React front ends, NestJS and Spring Boot back ends, PostgreSQL underneath |
| 🚀 **Status** | Open to full-stack and applied-AI roles |

<details>
<summary><b>📑 Contents</b></summary>

- [What's inside the site](#-whats-inside-the-site)
- [Research](#-research)
- [Projects](#-projects)
- [Toolbox](#%EF%B8%8F-toolbox)
- [Honours](#-honours)
- [How it's built](#%EF%B8%8F-how-its-built)
- [Run it locally](#-run-it-locally)
- [Contact](#-contact)

</details>

---

## ✨ What's inside the site

| | Feature | Details |
| :-: | :-- | :-- |
| 🎬 | **Opening sequence** | The name pulls into focus over a faint grid while a band of light glints through it, a violet-cyan-pink seam draws across the screen and flares white-hot, and the page splits open along it as the text dissolves away. About 2.3 s, pure CSS so it starts on first paint, plays on every visit and refresh, skipped by any click, key or scroll, and never shown when the OS asks for reduced motion. |
| 🌫️ | **Choreographed entrance** | As the screen opens, the hero resolves from blur to sharp in a staggered sequence, and the navigation glides in after it. |
| 🧲 | **Tactile motion** | Spring-damped cursor ring with ambient light, magnetic call-to-action buttons, 3D tilt and cursor spotlight on project cards, a rotating conic halo on the portrait, and a scroll-progress hairline. |
| 🗂️ | **Filterable work** | 16 project cards driven by one typed data file (`src/data/projects.ts`), filtered by *Medical AI & ML*, *Full-Stack & Data* and *Web & UI*, each with live-demo and code links. |
| 📄 | **The real CV** | The original PDF, served as-is, with view and download in one place: the hero. |
| ✉️ | **Contact that always works** | Full form (text, email, select, radio, checkbox, textarea) that hands off to Gmail, your mail app, or the clipboard. |
| ♿ | **Accessible & semantic** | `<nav>`, `<ol>`, `<ul>`, `<table>` and `<form>` markup with labels, `prefers-reduced-motion` honoured site-wide, keyboard-skippable intro. |

**Pages:** `/` overview · `/about` philosophy, skills, education · `/projects` research and work · `/contact` form and details.

---

## 🔬 Research

| Year | Paper | Status |
| :-: | :-- | :-- |
| 2026 | **Explainable Multi-Scale Knowledge Distillation with Uncertainty-Aware Inference for Efficient Brain Tumor MRI Classification** | ✅ Accepted and presented, September 2026. Proceedings forthcoming. |
| 2026 | **Transfer Learning-Based Deep Convolutional Neural Network for Early Liver Disease Detection Using Ultrasound Images with Grad-CAM Interpretation** | 📝 Manuscript in preparation |

---

## 🚀 Projects

Every project below has a live demo.

### 🧬 Medical AI & ML

| Project | What it does | Built with | Links |
| :-- | :-- | :-- | :-- |
| **Ultrasound Lesion Classification** <br /><sub>DIU FYDP 2026</sub> | Benign vs. malignant breast ultrasound lesions. A U-Net finds the lesion; DINOv3 ViT-L/16, ConvNeXt-T and DenseNet-121 score it, and a stacker adds lesion geometry. **AUROC 0.910** on a sealed 2,301-image external test set. Research only. | `PyTorch` `U-Net` `DINOv3` `ConvNeXt` `Grad-CAM` | [Live](https://ultrasound-lesion-classification.vercel.app/) · [Code](https://github.com/ishruq1317/Ultrasound_Lesion_Classification) |
| **Hatekhori** | Bangla Sign Language fingerspelling with live AI coaching that runs on the device: private, free and offline-capable. | `React` `TypeScript` `MediaPipe` | [Live](https://hatekhori-q4g6.vercel.app) · [Code](https://github.com/ishruq1317/hatekhori) |

### 🏗️ Full-stack & data platforms

| Project | What it does | Built with | Links |
| :-- | :-- | :-- | :-- |
| **ThreadTrace** | Garment supply-chain traceability with EU Digital Product Passports: recursive-CTE lineage, mass-balance checks and QR passports. | `Java 21` `Spring Boot 4` `PostgreSQL` `Docker` | [Live](https://threadtrace.onrender.com/) · [Code](https://github.com/ishruq1317/ThreadTrace) |
| **CloudMetrics** | Infrastructure-monitoring SaaS: a dashboard app plus a separate API with billing. | `Next.js` `NestJS` `Prisma` `PostgreSQL` `Stripe` | [Live](https://cloud-metrics-app.vercel.app) · [Web](https://github.com/ishruq1317/cloud-metrics-frontend) · [API](https://github.com/ishruq1317/cloud-metrics-backend) |
| **Khali Khai** | Multi-restaurant food delivery for Bangladesh: several restaurants, one cart, one transparent delivery plan. | `Next.js` `Prisma` `PostgreSQL` | [Live](https://khali-khai.vercel.app) · [Code](https://github.com/ishruq1317/khali-khai) |
| **ÉLANÉ Atelier** | Luxury salon platform with a multi-channel booking engine and operations dashboard (Sliema, Malta). | `Next.js 14` `Prisma` `Tailwind CSS` | [Live](https://elane-salon-malta.vercel.app) · [Code](https://github.com/ishruq1317/elane-salon-malta) |
| **LandGuard** | Cryptographic land registry that checks for fraud before a transaction goes through. Hackathon build. | `Next.js` `Prisma` `SHA-256` | [Live](https://guard-initial.vercel.app) · [Code](https://github.com/ishruq1317/Guard_Initial) |
| **footnote** | Carbon accounting for small companies, where every number cites its source. | `React` `TypeScript` `Supabase` | [Live](https://footnote-orpin.vercel.app) · [Code](https://github.com/ishruq1317/footnote) |
| **parcela** | Map-first land marketplace: each plot drawn as its real boundary, with area and price per m² from the geometry. | `React` `MapLibre` `PostGIS` `Supabase` | [Live](https://parcela-five.vercel.app) · [Code](https://github.com/ishruq1317/parcela) |
| **passwerk** | Digital worker ID cards for construction sites: compliance checks, printable QR cards and a green/red phone scanner. | `React` `TypeScript` `Supabase` | [Live](https://passwerk-alpha.vercel.app) · [Code](https://github.com/ishruq1317/passwerk) |

### 🎨 Web & UI

| Project | What it does | Built with | Links |
| :-- | :-- | :-- | :-- |
| **Maison Dorée** | Haute pâtisserie storefront with cinematic video, box-tier calculator and click & collect. | `React` `Vite` `Framer Motion` | [Live](https://maison-doree-patisserie.vercel.app) · [Code](https://github.com/ishruq1317/maison-doree-patisserie) |
| **ATELIER Kaffeerösterei** | Specialty coffee roastery and micro-lot concept store. | `React` `TypeScript` `Tailwind CSS` | [Live](https://coffeeroaster-three.vercel.app/) · [Code](https://github.com/ishruq1317/Coffee_Roaster) |
| **ATELIER FORGE** | Boutique Reformer Pilates & CrossFit studio site, built as a white-label demo. | `React` `Vite` `Tailwind CSS` | [Live](https://atelier-forge-nu.vercel.app) · [Code](https://github.com/ishruq1317/atelier-forge) |
| **KINETIK MED** | Bilingual (EN/DE) sports injury and rehab clinic site, re-brandable from one config file. | `Astro` `Preact` | [Live](https://kinetik-med-demo.vercel.app) · [Code](https://github.com/ishruq1317/kinetik-med-demo) |
| **HydraFlow** | Adaptive hydration tracker, taken from a Figma design to a working app. | `Figma` `React` `TypeScript` | [Live](https://hydra-flow-uiux-project.vercel.app/) · [Code](https://github.com/ishruq1317/HydraFlow-UIUX-Project) |
| **N-Flix** | Netflix-inspired streaming UI with profiles, PIN protection, search and playback. | `React` `Vite` `Canvas` | [Live](https://n-flix-plum.vercel.app) · [Code](https://github.com/ishruq1317/N-Flix) |

---

## 🛠️ Toolbox

| Area | Tools |
| :-- | :-- |
| **Languages** | <img src="https://skillicons.dev/icons?i=ts,js,py,java,html,css" height="40" alt="TypeScript, JavaScript, Python, Java, HTML, CSS" /> |
| **Front end** | <img src="https://skillicons.dev/icons?i=react,nextjs,vite,astro,tailwind,figma" height="40" alt="React, Next.js, Vite, Astro, Tailwind CSS, Figma" /> |
| **Back end & data** | <img src="https://skillicons.dev/icons?i=nodejs,nestjs,spring,prisma,postgres,supabase" height="40" alt="Node.js, NestJS, Spring Boot, Prisma, PostgreSQL, Supabase" /> |
| **AI / ML** | <img src="https://skillicons.dev/icons?i=pytorch" height="40" align="middle" alt="PyTorch" /> &nbsp; `CNNs` `Vision Transformers` `Knowledge Distillation` `Grad-CAM` |
| **Shipping** | <img src="https://skillicons.dev/icons?i=docker,git,github,vercel,vscode" height="40" alt="Docker, Git, GitHub, Vercel, VS Code" /> |

---

## 🏆 Honours

- 🥇 **Dean's List Award**, Daffodil International University · 2026
- 🧩 **Finalist (Top 50)**, Unlock the Algorithm Contest, DIU ACM Wing · Spring 2024
- 🧩 **Finalist (Top 50)**, Take-Off Programming Contest, DIU Computer Programming Club · Spring 2023
- 🎓 **GPA 5.00 / 5.00** in both HSC (Savar Model College, 2021) and SSC (Radio Colony Model School, 2019)

---

## 🏗️ How it's built

**Next.js 16 App Router** with React 19, TypeScript (strict), Tailwind CSS v4 and Framer Motion. Every route is statically prerendered and deployed on Vercel.

<details>
<summary><b>How the opening sequence works</b></summary>

<br />

The intro is a CSS-only overlay, so it starts on first paint with no JavaScript. A tiny inline script runs while the HTML is parsed: it decides whether to play, and it marks each phase on `<html data-intro>`. React components read that state through `useSyncExternalStore`, so the hero starts its entrance exactly as the screen splits open, even if hydration finishes late.

```mermaid
stateDiagram-v2
  direction LR
  [*] --> skip: reduced motion
  [*] --> play: every load / refresh
  play --> open: seam splits (1.55 s)
  open --> done: panels clear (2.3 s)
  play --> done: click · key · scroll · touch
```

</details>

```plaintext
portfolio/
├── docs/                       # README banner + screenshot
├── public/
│   ├── Hasin_Ishruq_CV.pdf     # the original CV, served as-is
│   └── profile.jpg
└── src/
    ├── app/
    │   ├── layout.tsx          # fonts, metadata, intro, motion provider, nav + footer
    │   ├── page.tsx            # /: every section in sequence
    │   ├── about/  projects/  contact/   # dedicated pages
    │   └── globals.css         # obsidian theme, glass utilities, intro keyframes
    ├── components/
    │   ├── IntroReveal.tsx     # opening "breakthrough" sequence
    │   ├── MotionProvider.tsx  # reduced-motion config + scroll-progress line
    │   ├── Hero.tsx            # portrait halo, headline, CV + contact actions, metrics
    │   ├── ProjectsSection.tsx # filters + grid
    │   ├── ProjectCard.tsx     # 3D tilt, spotlight, badges, links
    │   ├── ResearchSection.tsx · AboutSection.tsx · SkillsSection.tsx
    │   ├── EducationAwards.tsx · ContactSection.tsx · Navbar.tsx · Footer.tsx
    │   └── InteractiveCursor.tsx · MagneticButton.tsx
    ├── data/projects.ts        # single source of truth for project cards
    └── lib/intro.ts            # useIntroReady() hook
```

---

## 💻 Run it locally

```bash
git clone https://github.com/ishruq1317/portfolio.git
cd portfolio
npm install
npm run dev        # http://localhost:3000
```

| Command | What it does |
| :-- | :-- |
| `npm run dev` | Dev server with hot reload |
| `npm run lint` | ESLint with the Next.js core-web-vitals and TypeScript rules |
| `npm run build` | Production build (all routes prerendered) |
| `npm run start` | Serve the production build |

> Tip: the intro plays on every load and refresh; any click, key or scroll skips it.

---

## 📬 Contact

- ✉️ **Email:** [nabil12e4@gmail.com](mailto:nabil12e4@gmail.com)
- 🎓 **Academic:** [ishruq23105101317@diu.edu.bd](mailto:ishruq23105101317@diu.edu.bd)
- 📞 **Phone:** [+880 1405-080369](tel:01405080369)
- 🐙 **GitHub:** [github.com/ishruq1317](https://github.com/ishruq1317)
- 📍 Savar, Dhaka-1343, Bangladesh

<br />

<div align="center">
  <sub>Designed and built by <b>Hasin Ishruq</b> with Next.js, Tailwind CSS and Framer Motion.</sub><br />
  <sub>© 2026 Hasin Ishruq. All rights reserved.</sub>
</div>
