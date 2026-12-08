import type { DeveloperProfile, Project, SkillCategory, ExperienceItem } from '../types/portfolio';

export const profileData: DeveloperProfile = {
  name: "Alif Pratama",
  wordmark: "DIGITAL DIMENSION",
  role: "Fullstack Developer & Mobile Developer",
  headline: "BUILDING DIGITAL EXPERIENCES.",
  tagline: "Turning ideas into meaningful digital experiences through code, creativity, and technology.",
  philosophy: "Technology meets creativity. Code becomes experience.",
  aboutText: [
    "I am a passionate Fullstack Developer and Mobile Developer dedicated to building interactive, high-performance web systems, native-quality mobile apps, and aesthetic digital interfaces.",
    "Bridging the sweet spot between engineering precision and visual artistry, I specialize in crafting modern web applications and React Native mobile apps powered by TypeScript, Next.js, and immersive 3D WebGL experiences.",
    "Whether architecting robust cloud backends, shipping mobile clients to the App Store and Play Store, or pushing browser boundaries with Three.js, my goal is always to deliver digital products that leave a lasting impact."
  ],
  availability: {
    status: 'available',
    text: 'Available for freelance & full-time roles'
  },
  stats: [
    { label: "Experience", value: "4+", sublabel: "Years building modern web apps" },
    { label: "Completed Projects", value: "25+", sublabel: "Delivered to clients & open source" },
    { label: "Code Mastery", value: "10+", sublabel: "Core frameworks & languages" },
    { label: "Client Satisfaction", value: "100%", sublabel: "Consistent high-standard delivery" }
  ],
  education: [
    {
      degree: "Bachelor of Science in Computer Science",
      institution: "State University of Technology",
      period: "2019 — 2023",
      details: "Specialized in Software Engineering, Human-Computer Interaction, and Computer Graphics."
    }
  ],
  socials: [
    {
      platform: "GitHub",
      url: "https://github.com/",
      handle: "@alifpratama",
      icon: "Github"
    },
    {
      platform: "LinkedIn",
      url: "https://linkedin.com/",
      handle: "in/alif-pratama",
      icon: "Linkedin"
    },
    {
      platform: "Twitter / X",
      url: "https://twitter.com/",
      handle: "@alif_dimension",
      icon: "Twitter"
    },
    {
      platform: "Email",
      url: "mailto:dilfualtaaf07@gmail.com",
      handle: "dilfualtaaf07@gmail.com",
      icon: "Mail"
    }
  ]
};

export const skillsData: SkillCategory[] = [
  {
    id: "frontend",
    name: "Frontend Development",
    description: "Architecting responsive, fluid, and high-performance interactive interfaces.",
    icon: "Layout",
    skills: [
      { name: "React", level: "Expert", highlight: true, tag: "Core" },
      { name: "TypeScript", level: "Expert", highlight: true, tag: "Language" },
      { name: "Next.js", level: "Expert", highlight: true, tag: "SSR/SSG" },
      { name: "Tailwind CSS", level: "Expert", highlight: true, tag: "Styling" },
      { name: "Three.js / R3F", level: "Advanced", highlight: true, tag: "3D Graphics" },
      { name: "Motion (Framer)", level: "Expert", highlight: false, tag: "Animation" },
      { name: "HTML5 / CSS3", level: "Expert", highlight: false, tag: "Foundations" },
      { name: "Vite", level: "Expert", highlight: false, tag: "Bundler" }
    ]
  },
  {
    id: "backend",
    name: "Backend Development",
    description: "Engineering scalable APIs, distributed architectures, and secure servers.",
    icon: "Server",
    skills: [
      { name: "Node.js", level: "Expert", highlight: true, tag: "Runtime" },
      { name: "NestJS", level: "Advanced", highlight: true, tag: "Enterprise" },
      { name: "Express.js", level: "Expert", highlight: false, tag: "Framework" },
      { name: "Go (Golang)", level: "Intermediate", highlight: true, tag: "High-Perf" },
      { name: "Python / FastAPI", level: "Advanced", highlight: false, tag: "API & AI" },
      { name: "REST & GraphQL", level: "Expert", highlight: false, tag: "APIs" },
      { name: "WebSockets", level: "Advanced", highlight: false, tag: "Real-time" }
    ]
  },
  {
    id: "mobile",
    name: "Mobile Development",
    description: "Shipping native and cross-platform mobile apps with offline-first data and store-ready delivery.",
    icon: "Smartphone",
    skills: [
      { name: "React Native", level: "Expert", highlight: true, tag: "Cross-Platform" },
      { name: "Expo / EAS", level: "Advanced", highlight: true, tag: "Build & Release" },
      { name: "Flutter", level: "Advanced", highlight: true, tag: "Cross-Platform" },
      { name: "Kotlin (Android)", level: "Intermediate", highlight: false, tag: "Native" },
      { name: "Swift / SwiftUI (iOS)", level: "Intermediate", highlight: false, tag: "Native" },
      { name: "Offline Storage", level: "Advanced", highlight: false, tag: "SQLite & MMKV" },
      { name: "Push Notifications", level: "Advanced", highlight: false, tag: "FCM & APNs" },
      { name: "App Store & Play Store", level: "Advanced", highlight: false, tag: "Distribution" }
    ]
  },
  {
    id: "database",
    name: "Database & Cloud",
    description: "Managing structured data storage, caching layers, and cloud infrastructure.",
    icon: "Database",
    skills: [
      { name: "PostgreSQL", level: "Advanced", highlight: true, tag: "Relational" },
      { name: "MySQL", level: "Advanced", highlight: false, tag: "Relational" },
      { name: "Supabase", level: "Expert", highlight: true, tag: "BaaS" },
      { name: "Firebase", level: "Advanced", highlight: false, tag: "BaaS" },
      { name: "Redis", level: "Intermediate", highlight: false, tag: "Caching" },
      { name: "Docker", level: "Advanced", highlight: false, tag: "Containers" },
      { name: "Vercel & AWS", level: "Advanced", highlight: false, tag: "Hosting" }
    ]
  },
  {
    id: "languages",
    name: "Programming Languages",
    description: "Polyglot programming capabilities spanning compiled and scripted paradigms.",
    icon: "Code2",
    skills: [
      { name: "TypeScript", level: "Expert", highlight: true, tag: "Typed JS" },
      { name: "JavaScript (ESNext)", level: "Expert", highlight: true, tag: "Web" },
      { name: "Python", level: "Advanced", highlight: false, tag: "Scripting/AI" },
      { name: "Go", level: "Intermediate", highlight: false, tag: "Concurrency" },
      { name: "PHP", level: "Intermediate", highlight: false, tag: "Web" },
      { name: "SQL", level: "Advanced", highlight: false, tag: "Queries" },
      { name: "GLSL / Shaders", level: "Intermediate", highlight: true, tag: "Graphics" }
    ]
  },
  {
    id: "tools",
    name: "Development Tools",
    description: "Modern toolchains that ensure code quality, collaboration, and rapid delivery.",
    icon: "Terminal",
    skills: [
      { name: "Git & GitHub", level: "Expert", highlight: true, tag: "VCS" },
      { name: "VS Code / IDEs", level: "Expert", highlight: false, tag: "Workflow" },
      { name: "Postman", level: "Expert", highlight: false, tag: "API Testing" },
      { name: "Linux / Bash", level: "Advanced", highlight: false, tag: "CLI" },
      { name: "CI/CD Actions", level: "Advanced", highlight: false, tag: "Automation" },
      { name: "npm / pnpm / bun", level: "Expert", highlight: false, tag: "Package Mgmt" }
    ]
  }
];

export const projectsData: Project[] = [
  {
    id: "growspace",
    title: "GrowSpace",
    tagline: "Smart and Urban Farming IoT Platform",
    description: "Intelligent precision agriculture dashboard connecting soil sensor nodes, automated drip irrigation, and harvest yield analytics.",
    longDescription: "GrowSpace is an end-to-end urban agriculture platform developed to optimize indoor and rooftop farm yields. It collects telemetry from multiple IoT sensor nodes (soil moisture, ambient temperature, humidity, and lux) through MQTT protocols, processing live data streams with Neon PostgreSQL and visualizing them in real-time dashboards with automated alert thresholds.",
    category: "Full-Stack",
    status: "Completed",
    technologies: ["React 19", "TypeScript", "Vite", "Tailwind CSS 4", "Next.js 16", "Neon PostgreSQL", "MQTT", "Chart.js"],
    metrics: [
      { label: "Water Saved", value: "38%" },
      { label: "Active Nodes", value: "120+" },
      { label: "Sensor Latency", value: "<150ms" },
      { label: "System Uptime", value: "99.8%" }
    ],
    features: [
      "Real-time sensor telemetry streaming via WebSockets and MQTT edge collectors",
      "Automated scheduling and triggers for water solenoid pumps and grow lights",
      "Historical data trends and harvest projection analytics with Chart.js",
      "First-party Argon2id authentication and secure session cookie architecture"
    ],
    problem: "Urban indoor and rooftop agriculture suffers from erratic microclimates, wasteful manual watering routines, and a lack of timely sensor alerts, causing significant crop loss and resource inefficiency in controlled environments.",
    goals: [
      "Automate drip irrigation cycles based on live soil moisture telemetry to minimize water waste.",
      "Achieve sub-150ms sensor data propagation from physical edge nodes to the cloud dashboard.",
      "Provide actionable plant health diagnostics and predictive harvest yield trends."
    ],
    role: "Full-Stack & Systems Developer",
    keyContributions: [
      "Architected the full-stack system using React 19, Vite, TypeScript, and Next.js 16 App Router API backend.",
      "Completed complete Firebase retirement, replacing Cloud Firestore with first-party Argon2id auth and Neon PostgreSQL.",
      "Engineered edge telemetry collectors and responsive dark emerald monitoring dashboards."
    ],
    developmentProcess: [
      "Specification & Schema Design: Formalized sensor telemetry contracts and PostgreSQL relational schemas.",
      "First-Party Auth & Migration: Implemented Argon2id password hashing and opaque server-side session cookies.",
      "Edge Integration & Visualization: Connected MQTT telemetry feeds with live Chart.js diagnostic graphs."
    ],
    architectureSummary: "React 19 frontend communicating with Next.js 16 API endpoints, persisting to Neon PostgreSQL with pooled connections, and receiving edge telemetry via MQTT.",
    featured: true,
    accentColor: "#00e89a",
    iconName: "Sprout"
  },
  {
    id: "orbim",
    title: "ORBIM",
    tagline: "Collaborative Music Web Application",
    description: "Interactive browser-based synthesizer and collaborative audio sequencer with real-time audio visualization.",
    longDescription: "ORBIM transforms the browser into an expressive modular audio workstation and streaming player. Powered by the Web Audio API and Three.js 3D waveform visualizers, users can craft melodies, adjust multi-frequency oscillators, apply spatial reverb filters, manage collaborative playlists, and sync playback across rooms via Supabase Realtime.",
    category: "Web Audio & 3D",
    status: "Completed",
    technologies: ["React 19", "Three.js", "Web Audio API", "Supabase", "TypeScript", "Tailwind CSS 4", "Spotify API"],
    metrics: [
      { label: "Audio Latency", value: "12ms" },
      { label: "Supported Tracks", value: "16-track" },
      { label: "3D FPS", value: "60 FPS" },
      { label: "Room Collision", value: "0%" }
    ],
    features: [
      "Polyphonic synthesis engine built with Web Audio API oscillator and filter nodes",
      "Dynamic 3D audio-reactive sphere and frequency spectrogram in Three.js",
      "Multiplayer collaborative playlists with real-time room synchronization",
      "Synchronized lyrics panel, resizable workspace layout, and lossless audio import/export"
    ],
    problem: "Browser-based music tools typically suffer from noticeable audio buffer latency, lack of multi-user collaborative room synchronization, and fragmented player interfaces.",
    goals: [
      "Engineer an ultra-low latency (<15ms) web synthesizer and audio playback pipeline.",
      "Integrate Spotify Web API catalog search alongside user-uploaded lossless stems.",
      "Create reactive 3D WebGL visualizations locked to a steady 60 FPS without UI jank."
    ],
    role: "Creative Technologist & Audio Engineer",
    keyContributions: [
      "Constructed the Web Audio API DSP node graph with customizable ADSR envelopes and reverb convolver nodes.",
      "Designed and coded the Three.js audio-reactive 3D mesh shaders driven by live frequency analyser byte data.",
      "Implemented Supabase real-time presence and collaborative playlist management."
    ],
    developmentProcess: [
      "DSP Architecture: Designed Web Audio oscillator nodes, biquad filters, and gain stages.",
      "Collaborative Sync: Implemented Supabase real-time channels for room invites and track voting.",
      "Spatial Visuals: Rendered Three.js frequency spheres responding to audio frequency byte arrays."
    ],
    architectureSummary: "React 19 UI with Web Audio API graph engine, Spotify Web API integration, Supabase backend auth & realtime data, and Three.js WebGL visualization.",
    featured: true,
    accentColor: "#d4cfc5",
    iconName: "Music"
  },
  {
    id: "qifaya",
    title: "Qifaya",
    tagline: "Islamic Fashion Commerce Platform",
    description: "High-performance headless e-commerce experience showcasing curated contemporary Islamic apparel with bespoke tailoring tools.",
    longDescription: "Qifaya was crafted to solve the need for modern, minimalist Islamic modest fashion with a frictionless digital retail journey. Featuring instant search, interactive size recommendation widgets, dynamic lookbooks, and secure Stripe checkout, it achieves sub-second page loads and optimized mobile conversion.",
    category: "E-Commerce",
    status: "Completed",
    technologies: ["Next.js", "NestJS", "TypeScript", "Supabase", "PostgreSQL", "Tailwind CSS", "Stripe API"],
    metrics: [
      { label: "Lighthouse Score", value: "98/100" },
      { label: "Conversion Lift", value: "+24%" },
      { label: "Catalog Size", value: "500+ SKUs" },
      { label: "Return Rate", value: "-35%" }
    ],
    features: [
      "Headless catalog architecture with instant client-side filtering and search indexing",
      "Dynamic interactive measurement sizing calculator for tailored garments",
      "Multi-currency support and encrypted checkout flow with Stripe webhooks",
      "Smooth micro-interactions and editorial lookbook transitions"
    ],
    problem: "Modest fashion buyers frequently encounter fit discrepancies leading to high product return rates, aggravated by slow monolithic e-commerce platforms with clumsy search navigation.",
    goals: [
      "Eliminate fit uncertainty with an interactive bespoke measurement calculator.",
      "Achieve Lighthouse scores above 95 across performance, accessibility, and SEO.",
      "Build a robust decoupled architecture separating Next.js frontend from NestJS services."
    ],
    role: "Lead Full-Stack Developer",
    keyContributions: [
      "Architected the Next.js App Router storefront and interactive sizing widget.",
      "Built NestJS microservices for product catalog indexing, inventory management, and media uploads.",
      "Configured Supabase storage buckets and PostgreSQL database schemas."
    ],
    developmentProcess: [
      "Domain Research: Consulted sizing standards and ergonomic requirements for modest apparel.",
      "Microservice Backend: Built NestJS REST endpoints with TypeORM and Supabase bucket integration.",
      "Editorial Storefront: Crafted responsive Next.js frontend with sub-second page transitions."
    ],
    architectureSummary: "Decoupled architecture with Next.js frontend, NestJS backend API, Supabase object storage, and Stripe checkout webhooks.",
    featured: true,
    accentColor: "#e2b17a",
    iconName: "ShoppingBag"
  },
  {
    id: "broagent",
    title: "BroAgent",
    tagline: "AI-Powered Educational Companion",
    description: "Autonomous educational companion and multi-turn study partner combining Retrieval-Augmented Generation (RAG), concept maps, and tailored quizzes.",
    longDescription: "BroAgent leverages modern Large Language Models and vector embeddings to give students an interactive personal tutor. Students can upload lecture PDFs or syllabus notes; BroAgent indexes the contents, breaks down difficult theoretical concepts into digestible summaries, and constructs adaptive flashcards and quizzes.",
    category: "AI & EdTech",
    status: "In Active Development",
    technologies: ["Next.js 15", "NestJS", "TypeScript", "Google Gemini API", "Groq", "Supabase", "Tailwind CSS 4", "Turborepo"],
    metrics: [
      { label: "First-Token Speed", value: "320ms" },
      { label: "RAG Accuracy", value: "94.2%" },
      { label: "Doc Processing", value: "50+ p/m" },
      { label: "Active Modes", value: "5 Modes" }
    ],
    features: [
      "Multi-turn conversational study companion with context-aware persistent memory",
      "Browser-native speech-to-text voice input directly into the chat prompt",
      "Automated concept breakdown and adaptive practice quizzes with explanations",
      "Real-time research adapter with web search citations and safety guardrails"
    ],
    problem: "Students frequently struggle with complex academic concepts in isolation and lack accessible, patient 24/7 personal tutoring that guides their thinking without doing the work for them.",
    goals: [
      "Provide an empathetic, structured study buddy across emotional support, research, and learning.",
      "Deliver low-latency streaming responses via SSE tokens with selectable LLM backends.",
      "Incorporate crisis detection and safety boundaries for responsible educational guidance."
    ],
    role: "AI & Full-Stack Engineer",
    keyContributions: [
      "Configured the Turborepo monorepo encompassing Next.js 15 web client and NestJS API.",
      "Engineered Server-Sent Events (SSE) token streaming from Google Gemini and Groq APIs.",
      "Implemented safety filters, context retrieval, and browser-native speech recognition."
    ],
    developmentProcess: [
      "Agent Architecture: Designed stateful conversation pipelines and safety checks.",
      "Streaming Implementation: Built SSE endpoints for instant real-time response rendering.",
      "Voice & Evaluation: Added browser-native STT and benchmarked prompt accuracy."
    ],
    architectureSummary: "Next.js 15 web UI communicating with NestJS API service, streaming tokens via SSE from Google Gemini / Groq, with Supabase Postgres persistence.",
    featured: true,
    accentColor: "#827e77",
    iconName: "Bot"
  },
  {
    id: "pamali",
    title: "PAMALI",
    tagline: "Multiplayer Horror Game on Roblox",
    description: "Atmospheric folklore-inspired survival horror game featuring spatial 3D audio, dynamic lighting, and cooperative survival puzzles.",
    longDescription: "PAMALI brings Indonesian folklore legends into a 3D multiplayer horror experience built on the Roblox Engine. Players navigate eerie traditional villages and dense jungles, managing flashlights and solving ritual puzzles while evading procedural entity AI tuned to player sounds and proximity.",
    category: "Game Dev",
    status: "Released",
    technologies: ["Luau", "Roblox Engine", "Blender 3D", "Spatial Audio", "Custom Shaders"],
    metrics: [
      { label: "Plays / Visits", value: "350k+" },
      { label: "Player Approval", value: "92%" },
      { label: "Avg Session", value: "18.5m" },
      { label: "Co-op Players", value: "8 Players" }
    ],
    features: [
      "Dynamic sound-reactive entity AI with acoustic sensory triggers and patrol behaviors",
      "Atmospheric 3D environmental models created in Blender with cultural architectural accuracy",
      "Binaural directional sound design that intensifies psychological suspense",
      "Synchronized multiplayer puzzle mechanics and cinematic ritual cutscenes"
    ],
    problem: "Multiplayer online horror games frequently rely on formulaic jump scares rather than rich psychological atmosphere, cultural storytelling, and sound-based procedural mechanics.",
    goals: [
      "Translate Indonesian folklore narratives into an immersive interactive multiplayer format.",
      "Program procedural enemy entity AI sensitive to player movement speed and microphone volume.",
      "Design custom 3D low-poly atmospheric assets with realistic volumetric lighting."
    ],
    role: "Gameplay Programmer & 3D Artist",
    keyContributions: [
      "Programmed procedural AI navigation mesh traversal and acoustic sensory detection in Luau.",
      "Modeled 3D environmental village structures, ritual offerings, and foliage in Blender.",
      "Created dynamic torch illumination shaders with battery depletion mechanics."
    ],
    developmentProcess: [
      "Folklore & Atmosphere: Researched authentic regional rituals and soundscapes.",
      "Core Gameplay Loop: Coded flashlight mechanics, inventory slots, and AI sensor cones.",
      "Multiplayer Optimization: Synchronized ritual objectives across client-server instances."
    ],
    architectureSummary: "Luau client-server architecture with Roblox physics engine, custom Blender 3D meshes, and dynamic directional audio cones.",
    featured: false,
    accentColor: "#b8906f",
    iconName: "Gamepad2"
  },
  {
    id: "lentera",
    title: "Lentera Sosmed",
    tagline: "Community & Real-Time Social Platform",
    description: "Full-featured real-time social networking and community platform designed for group collaboration, multimedia discovery, and instant messaging.",
    longDescription: "Lentera Sosmed is a scalable community and social platform featuring real-time group conversations, hashtag trending streams, and exploratory media feeds. Powered by a NestJS WebSocket gateway and Next.js 15 frontend, it delivers unread message tracking, debounced exploratory search, and media-rich post sharing.",
    category: "Full-Stack",
    status: "Completed",
    technologies: ["NestJS", "Next.js 15", "TypeScript", "WebSockets", "TypeORM", "PostgreSQL", "Tailwind CSS"],
    metrics: [
      { label: "Message Latency", value: "<80ms" },
      { label: "Concurrent Chats", value: "5,000+" },
      { label: "Feed Performance", value: "60 FPS" },
      { label: "Unread Accuracy", value: "100%" }
    ],
    features: [
      "Real-time bidirectional chat powered by NestJS WebSocket gateway",
      "Group communities and multi-participant conversation threads with unread indicators",
      "Dynamic masonry explore grid with image preview and debounced search filters",
      "Real-time trending topics and automated hashtag ranking engine"
    ],
    problem: "Modern social applications are often bloated with algorithmic noise, high messaging latency, and unreliable unread count synchronization across devices.",
    goals: [
      "Build a lightweight, highly responsive community platform with real-time chat sync.",
      "Deliver an aesthetic masonry feed with instant client-side topic filtering.",
      "Maintain clean relational data architecture with TypeORM and PostgreSQL."
    ],
    role: "Backend Architect & Fullstack Engineer",
    keyContributions: [
      "Engineered the WebSocket events gateway (`events.gateway.ts`) handling real-time messaging rooms.",
      "Designed TypeORM entities for Users, Conversations, Messages, Posts, and Medias.",
      "Built the Next.js explore page featuring masonry grid layouts and debounced live search."
    ],
    developmentProcess: [
      "Database Schema: Modeled conversation participants, messages, and unread counts.",
      "Realtime Gateway: Integrated WebSocket server with token authentication.",
      "Frontend Explorer: Built dynamic masonry layout with responsive image previews."
    ],
    architectureSummary: "Next.js 15 client connecting to NestJS WebSocket gateway for live messaging and REST endpoints for feed pagination, backed by PostgreSQL via TypeORM.",
    featured: true,
    accentColor: "#38bdf8",
    iconName: "MessageSquare"
  },
  {
    id: "smartgadget",
    title: "Smart Gadget Hub",
    tagline: "Consumer Tech Specification & Comparison Engine",
    description: "Intelligent consumer electronics specification analysis platform featuring normalized benchmark matrices and multi-device side-by-side comparisons.",
    longDescription: "Smart Gadget Hub empowers tech buyers to cut through marketing hype with objective technical comparisons. Featuring a standardized database of smartphones, laptops, and wearables, it renders interactive multi-axis radar charts, price-to-performance scoring, and instant faceted specification filtering.",
    category: "Consumer Tech",
    status: "Completed",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Chart.js", "Node.js", "PostgreSQL"],
    metrics: [
      { label: "Device Catalog", value: "1,200+" },
      { label: "Search Latency", value: "<45ms" },
      { label: "Spec Dimensions", value: "28 Metrics" },
      { label: "User Approval", value: "96%" }
    ],
    features: [
      "Side-by-side comparative specification matrix with differential metric highlighting",
      "Interactive multi-axis radar charts for performance, battery, display, and camera ratings",
      "Instant faceted search filtering by chipset, RAM, screen refresh rate, and price tier",
      "Normalized benchmark scoring and responsive dark tech interface"
    ],
    problem: "Electronics specifications are fragmented across non-standard vendor product sheets, making objective side-by-side hardware evaluation difficult for consumers.",
    goals: [
      "Standardize heterogeneous hardware specs into a single normalized relational schema.",
      "Provide visual multi-dimensional comparison through interactive radar charts.",
      "Achieve instant (<45ms) client-side search filtering across thousands of device models."
    ],
    role: "Fullstack & Data Visualization Engineer",
    keyContributions: [
      "Designed the specification taxonomy covering processors, sensors, displays, and battery metrics.",
      "Built interactive Chart.js radar visualizations and dynamic comparison table components.",
      "Engineered client-side caching algorithms for instant search queries."
    ],
    developmentProcess: [
      "Taxonomy Definition: Standardized 28 distinct technical parameters across hardware categories.",
      "Comparative UI: Developed interactive radar comparisons and differential value badges.",
      "Performance Tuning: Implemented client-side filtering and memoized data transformations."
    ],
    architectureSummary: "React SPA with Chart.js visualization layer, normalized PostgreSQL device catalog, and optimized client-side search indexing.",
    featured: false,
    accentColor: "#a78bfa",
    iconName: "Cpu"
  },
  {
    id: "koperasiku",
    title: "Koperasiku",
    tagline: "Modern Cooperative Financial & Microfinance Platform",
    description: "Modern digital banking and cooperative management platform designed to streamline microfinance loans, member savings, and dividend distributions.",
    longDescription: "Koperasiku digitizes traditional cooperative financial operations with double-entry ledger bookkeeping, role-based administrative workflows, and self-service member portals. It automates annual dividend (SHU) computations, loan amortization schedules, and member savings tracking with full audit trails.",
    category: "Fintech",
    status: "Completed",
    technologies: ["React", "TypeScript", "Node.js", "Express", "PostgreSQL", "Tailwind CSS"],
    metrics: [
      { label: "Reconciliation", value: "-85% Time" },
      { label: "Ledger Accuracy", value: "100%" },
      { label: "Active Members", value: "2,500+" },
      { label: "Loan Approval", value: "15 mins" }
    ],
    features: [
      "Double-entry automated ledger accounting with immutable transaction audit trails",
      "Member self-service portal for tracking principal, mandatory, and voluntary savings",
      "Automated loan amortization calculator with repayment tracking and overdue alerts",
      "Configurable annual dividend (SHU - Sisa Hasil Usaha) distribution engine"
    ],
    problem: "Traditional financial cooperatives rely on manual paper books and fragmented spreadsheets, leading to reconciliation errors, delayed audits, and lack of transparency for cooperative members.",
    goals: [
      "Digitize cooperative accounting with strict double-entry ledger balance enforcement.",
      "Provide transparent real-time balance dashboards for cooperative members.",
      "Automate complex annual dividend (SHU) distributions based on statutory formulas."
    ],
    role: "Full-Stack Financial Systems Developer",
    keyContributions: [
      "Architected the double-entry transactional ledger engine ensuring atomic balance verification.",
      "Built role-based administrative approval workflows for loan disburals and capital deposits.",
      "Engineered responsive member dashboards with loan amortization charts and financial statements."
    ],
    developmentProcess: [
      "Regulatory Analysis: Studied cooperative financial compliance and accounting standards.",
      "Ledger Architecture: Designed transaction journal tables, balance constraints, and rollbacks.",
      "Frontend Dashboards: Created role-based portals for tellers, administrators, and members."
    ],
    architectureSummary: "React frontend with Tailwind CSS, Node.js/Express backend API enforcing double-entry ledger invariants, backed by PostgreSQL with transactional integrity.",
    featured: false,
    accentColor: "#34d399",
    iconName: "Landmark"
  }
];

export const experienceData: ExperienceItem[] = [
  {
    period: "2023 — Present",
    role: "Senior Fullstack & Mobile Developer",
    company: "Dimension Labs",
    location: "Remote",
    description: "Leading the development of high-impact web applications, design systems, and WebGL interactive showcases for global technology clients.",
    achievements: [
      "Engineered micro-frontend architectures reducing initial page load times by 42%",
      "Architected proprietary 3D interactive product configurator increasing engagement by 65%",
      "Mentored junior developers and established automated CI/CD code quality pipelines"
    ],
    technologies: ["React", "TypeScript", "Three.js", "Next.js", "Tailwind CSS"]
  },
  {
    period: "2021 — 2023",
    role: "Full-Stack Web Developer",
    company: "Nexus Digital Agency",
    location: "Jakarta, Indonesia",
    description: "Built and deployed custom web platforms, e-commerce stores, and RESTful APIs for fintech and retail clients.",
    achievements: [
      "Delivered 14 successful client web applications on schedule and within budget",
      "Integrated payment gateways, OAuth providers, and automated webhook handlers",
      "Standardized UI component libraries across 5 distinct client products"
    ],
    technologies: ["React", "Node.js", "Express", "PostgreSQL", "Figma", "Docker"]
  }
];
