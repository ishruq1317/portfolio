import type { ProjectItem } from '@/components/ProjectCard';

// Single source of truth for project cards and the hero project count.
// Every entry maps to a public repo on github.com/ishruq1317 (description, topics, homepage).
// Order matters: featured cards span both columns, so regular cards come in pairs between them.
export const projects: ProjectItem[] = [
  {
    id: 'ultrasound-lesion',
    title: 'Ultrasound Lesion Classification – Explainable Breast Ultrasound CAD',
    subtitle: 'Medical AI · DIU FYDP 2026',
    highlight: 'AUROC 0.910 · external test',
    description:
      'Benign vs. malignant breast ultrasound lesion classification. A U-Net localises the lesion; DINOv3 ViT-L/16, ConvNeXt-T and DenseNet-121 score the crop, ConvNeXt-T scores the whole scan, and a logistic-regression stacker adds lesion geometry. AUROC 0.910 on a sealed 2,301-image external test set. Research only, not for clinical use.',
    tech: ['PyTorch', 'U-Net', 'DINOv3 ViT-L/16', 'ConvNeXt-T', 'DenseNet-121', 'Stacking Ensemble', 'Grad-CAM'],
    githubLink: 'https://github.com/ishruq1317/Ultrasound_Lesion_Classification',
    liveLink: 'https://ultrasound-lesion-classification.vercel.app/',
    category: 'ai',
    featured: true,
  },
  {
    id: 'hatekhori',
    title: 'Hatekhori – Bangla Sign Language Fingerspelling Coach',
    subtitle: 'On-Device AI · Accessibility',
    description:
      'Learn Bangla Sign Language (BdSL) fingerspelling with live AI coaching that runs entirely on the device using MediaPipe vision models in the browser: private, free and offline-capable.',
    tech: ['React', 'TypeScript', 'MediaPipe', 'On-Device ML', 'Accessibility'],
    githubLink: 'https://github.com/ishruq1317/hatekhori',
    liveLink: 'https://hatekhori-q4g6.vercel.app',
    category: 'ai',
  },
  {
    id: 'footnote',
    title: 'footnote – Source-Cited Carbon Accounting',
    subtitle: 'Climate Tech · Data Platform',
    description:
      'Carbon accounting for small companies where every number cites its source. GHG Protocol-oriented emissions tracking with data visualisation, an EU-hosted Supabase backend, i18n and GDPR-ready consent.',
    tech: ['React', 'TypeScript', 'Supabase (EU)', 'Recharts', 'Zod', 'i18next'],
    githubLink: 'https://github.com/ishruq1317/footnote',
    liveLink: 'https://footnote-orpin.vercel.app',
    category: 'fullstack',
  },
  {
    id: 'threadtrace',
    title: 'ThreadTrace – Garment Supply-Chain Traceability & Digital Passports',
    subtitle: 'EU ESPR Compliance Monolith',
    description:
      'Garment supply-chain traceability & Digital Product Passports (EU ESPR) modular monolith. Implemented recursive PostgreSQL CTE lineage graphs, mass-balance verification, and QR code passports for CSE 444.',
    tech: ['Java 21', 'Spring Boot 4.1.2', 'PostgreSQL CTEs', 'Docker', 'Swagger UI'],
    githubLink: 'https://github.com/ishruq1317/ThreadTrace',
    liveLink: 'https://threadtrace.onrender.com/',
    category: 'fullstack',
    featured: true,
  },
  {
    id: 'parcela',
    title: 'parcela – Map-First Land Marketplace',
    subtitle: 'PropTech · Geospatial',
    description:
      'A land marketplace with map-first search: every plot is drawn as its real boundary, with area and price per m² computed from the geometry. MapLibre front end, PostGIS-backed Supabase and Turf.js geometry.',
    tech: ['React', 'TypeScript', 'MapLibre GL', 'PostGIS', 'Supabase', 'Turf.js'],
    githubLink: 'https://github.com/ishruq1317/parcela',
    liveLink: 'https://parcela-five.vercel.app',
    category: 'fullstack',
  },
  {
    id: 'passwerk',
    title: 'passwerk – Digital Worker ID Cards for Construction Sites',
    subtitle: 'Compliance · Access Control',
    description:
      'Digital worker ID cards with compliance checks, printable QR-coded cards, and a phone scanner that returns an instant green or red result. Demo data only.',
    tech: ['React', 'TypeScript', 'Supabase', 'QR Codes', 'jsPDF', 'i18next'],
    githubLink: 'https://github.com/ishruq1317/passwerk',
    liveLink: 'https://passwerk-alpha.vercel.app',
    category: 'fullstack',
  },
  {
    id: 'cloudmetrics',
    title: 'CloudMetrics SaaS – Distributed Infrastructure Monitoring Suite',
    subtitle: 'Full-Stack Telemetry Suite',
    description:
      'End-to-end cloud infrastructure monitoring platform. Combines an interactive Next.js dashboard with a high-throughput NestJS, Prisma ORM, and PostgreSQL API with secure JWT authentication and Stripe billing.',
    tech: ['Next.js', 'NestJS', 'Prisma ORM', 'PostgreSQL', 'Stripe', 'TypeScript', 'Tailwind CSS'],
    githubLink: 'https://github.com/ishruq1317/cloud-metrics-frontend',
    backendGithubLink: 'https://github.com/ishruq1317/cloud-metrics-backend',
    liveLink: 'https://cloud-metrics-app.vercel.app',
    category: 'fullstack',
    featured: true,
  },
  {
    id: 'elane-salon',
    title: 'ÉLANÉ Atelier – Luxury Salon Platform & Operations SaaS',
    subtitle: 'Commercial SaaS & Booking Engine',
    description:
      'Commercial-grade operations SaaS platform & multi-channel booking engine built for ÉLANÉ Atelier (Sliema, Malta). Architected real-time service scheduling, state management, and optimized responsive UI across mobile and desktop.',
    tech: ['Next.js 14', 'TypeScript', 'Prisma', 'Tailwind CSS', 'Framer Motion'],
    githubLink: 'https://github.com/ishruq1317/elane-salon-malta',
    liveLink: 'https://elane-salon-malta.vercel.app',
    category: 'fullstack',
  },
  {
    id: 'landguard',
    title: 'LandGuard – Cryptographic Land Registry & Fraud Detection',
    subtitle: 'Hackathon · Security Engine',
    description:
      'Cryptographic land registry & pre-transaction fraud detection engine engineered to ensure deed authenticity and prevent double-allocation vulnerabilities in property registries.',
    tech: ['Next.js', 'TypeScript', 'Prisma', 'SHA-256 Hashing'],
    githubLink: 'https://github.com/ishruq1317/Guard_Initial',
    liveLink: 'https://guard-initial.vercel.app',
    category: 'fullstack',
  },
  {
    id: 'khali-khai',
    title: 'Khali Khai – AI-Powered Multi-Restaurant Food Delivery Platform',
    subtitle: 'Smart Logistics & Route Optimization',
    description:
      'Engineered smart multi-restaurant ordering platform with shared logistics clustering and dynamic route optimization. Built atomic database price verification, synchronized kitchen ready-times, and automated loyalty reward engine.',
    tech: ['Next.js 16', 'TypeScript', 'Tailwind CSS v4', 'Prisma', 'PostgreSQL'],
    githubLink: 'https://github.com/ishruq1317/khali-khai',
    liveLink: 'https://khali-khai.vercel.app',
    category: 'fullstack',
    featured: true,
  },
  {
    id: 'maison-doree',
    title: 'Maison Dorée – Haute Boulangerie & Pâtisserie Artisanale',
    subtitle: 'Artisanal Commerce Experience',
    description:
      'Haute boulangerie & pâtisserie platform featuring 16:9 cinematic looping video, live morning deck schedule, interactive box tier calculator, 3D flavor radar, and Click & Collect checkout.',
    tech: ['React', 'Vite', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Vitest'],
    githubLink: 'https://github.com/ishruq1317/maison-doree-patisserie',
    liveLink: 'https://maison-doree-patisserie.vercel.app',
    category: 'frontend',
  },
  {
    id: 'coffee-roaster',
    title: 'ATELIER Kaffeerösterei – European Specialty Coffee Roastery Platform',
    subtitle: 'Artisanal Roastery Experience',
    description:
      'European specialty coffee roastery & micro-lot concept store platform. Built with React, TypeScript & Tailwind CSS, featuring interactive micro-lot catalog, roast level visualizer, and responsive design.',
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Component Architecture', 'Responsive UI'],
    githubLink: 'https://github.com/ishruq1317/Coffee_Roaster',
    liveLink: 'https://coffeeroaster-three.vercel.app/',
    category: 'frontend',
  },
  {
    id: 'atelier-forge',
    title: 'ATELIER FORGE – Boutique Pilates & CrossFit Studio',
    subtitle: 'White-Label Brand Website',
    description:
      'Boutique Reformer Pilates & CrossFit studio website, built as a white-label demo so the brand, copy and offer can be swapped for another studio.',
    tech: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'White-Label Theming'],
    githubLink: 'https://github.com/ishruq1317/atelier-forge',
    liveLink: 'https://atelier-forge-nu.vercel.app',
    category: 'frontend',
  },
  {
    id: 'kinetik-med',
    title: 'KINETIK MED – Bilingual Sports Injury & Rehab Clinic',
    subtitle: 'Astro · White-Label Demo',
    description:
      'Bilingual (EN/DE) sports injury and rehab clinic website built with Astro and Preact. GDPR-ready and re-brandable from a single config file.',
    tech: ['Astro', 'Preact', 'TypeScript', 'i18n (EN/DE)', 'GDPR-Ready'],
    githubLink: 'https://github.com/ishruq1317/kinetik-med-demo',
    liveLink: 'https://kinetik-med-demo.vercel.app',
    category: 'frontend',
  },
  {
    id: 'hydraflow',
    title: 'HydraFlow – Adaptive Hydration Tracking & UI/UX Platform',
    subtitle: 'Figma to Product',
    description:
      'Adaptive hydration tracker taken from a Figma design to a working app, with interactive visual feedback, smooth micro-interactions, and accessible responsive design.',
    tech: ['Figma', 'React', 'TypeScript', 'Responsive Design', 'Accessibility'],
    githubLink: 'https://github.com/ishruq1317/HydraFlow-UIUX-Project',
    liveLink: 'https://hydra-flow-uiux-project.vercel.app/',
    category: 'frontend',
  },
  {
    id: 'nflix',
    title: 'N-Flix – Interactive Video Streaming Web Application',
    subtitle: 'Interactive Media Streaming',
    description:
      'Feature-rich Netflix-inspired streaming web application built with React and Vite, featuring interactive user profiles, PIN security protection, animated backdrop banners, catalog search, and custom playback.',
    tech: ['React', 'Vite', 'JavaScript', 'HTML5 Canvas', 'REST APIs'],
    githubLink: 'https://github.com/ishruq1317/N-Flix',
    liveLink: 'https://n-flix-plum.vercel.app',
    category: 'frontend',
  },
];
