export type Link = { label: string; href: string };

export type Project = {
  title: string;
  company?: string;
  description: string;
  tech: string[];
  image?: string;
  links: Link[];
  status?: string;
};

export type Experience = {
  companyName: string;
  jobType: string;
  jobTitle: string;
  duration: string;
  description: string;
  tech?: string[];
};

export type Service = {
  service: string;
  description: string;
  tags?: string[];
};

export type Discipline = {
  name: string;
  tools: string[];
};

export type StackCategory = {
  code: string;
  name: string;
  items: string[];
};

export type Game = {
  title: string;
  description: string;
  image?: string;
  links: Link[];
};

export const heroTagline = "Software (Backend & Mobile) and AI Engineer.";

export const heroStack: readonly string[] = [
  "Flutter",
  "Kotlin",
  "Go",
  "Python",
  "Rust",
  "TypeScript",
];

export const disciplines: Discipline[] = [
  { name: "Mobile", tools: ["Flutter", "Compose"] },
  { name: "Backend", tools: ["Go", "Python", "Rust"] },
  { name: "AI Engineering", tools: ["Fine-tuning", "Serving"] },
];

// Stack lists come from the owner's repositories (manifests and code), not from the copy above;
// the evidence per item is recorded in docs/revamp/stack-evidence.md.
export const stackCategories: StackCategory[] = [
  {
    code: "CAT.01",
    name: "Mobile",
    items: [
      "Flutter",
      "Dart",
      "GetX",
      "Dio",
      "Freezed",
      "Isar",
      "Firebase FCM",
      "Crashlytics",
      "CallKit",
      "Kotlin",
      "Jetpack Compose",
      "Matrix SDK",
      "React Native",
    ],
  },
  {
    code: "CAT.02",
    name: "Backend",
    items: [
      "Go",
      "Echo",
      "GORM",
      "pgx",
      "Google Wire",
      "Rust",
      "Axum",
      "Tokio",
      "SeaORM",
      "Python",
      "FastAPI",
      "Pydantic",
      "SQLAlchemy",
      "Celery",
      "OpenAPI / Swagger",
    ],
  },
  {
    code: "CAT.03",
    name: "AI Engineering",
    items: [
      "PyTorch",
      "Apple MLX",
      "LoRA / QLoRA",
      "TRL",
      "PEFT",
      "llama.cpp",
      "GGUF quantization",
      "Ollama",
      "Hugging Face",
      "Gemini API",
      "Claude API",
      "Google ADK",
      "scikit-learn",
      "LightGBM",
    ],
  },
  {
    code: "CAT.04",
    name: "Realtime & Protocols",
    items: [
      "SSE",
      "WebSocket",
      "WebRTC",
      "Socket.IO",
      "HTTP/3 (QUIC)",
      "AMQP / RabbitMQ",
      "Redis Streams",
      "Asynq",
      "REST",
    ],
  },
  {
    code: "CAT.05",
    name: "Data & Storage",
    items: [
      "PostgreSQL",
      "pgvector",
      "Redis",
      "Valkey",
      "MinIO / S3",
      "Cloudflare R2",
      "IndexedDB",
      "golang-migrate",
      "Alembic",
    ],
  },
  {
    code: "CAT.06",
    name: "Observability",
    items: [
      "OpenTelemetry",
      "Prometheus",
      "Sentry",
      "tracing",
      "Splunk",
      "PostHog",
    ],
  },
  {
    code: "CAT.07",
    name: "DevOps & Infra",
    items: [
      "Docker",
      "Docker Compose",
      "Caddy",
      "Cloudflare Tunnel",
      "GitHub Actions",
      "GitLab CI",
      "SonarQube",
      "GHCR",
    ],
  },
  {
    code: "CAT.08",
    name: "Web, Desktop & Games",
    items: [
      "TypeScript",
      "Next.js",
      "React",
      "Vite",
      "Tailwind CSS",
      "TanStack",
      "Three.js / R3F",
      "Leptos",
      "Tauri 2",
      "Godot 4",
      "GDScript",
    ],
  },
  {
    code: "CAT.09",
    name: "Testing",
    items: [
      "testcontainers",
      "Playwright",
      "Vitest",
      "MSW",
      "pytest",
      "testify",
      "sqlmock",
      "axe",
    ],
  },
];

export const stackMarquee: string[][] = [
  [
    "Flutter",
    "Kotlin",
    "Go",
    "Rust",
    "Python",
    "TypeScript",
    "PyTorch",
    "Apple MLX",
  ],
  [
    "PostgreSQL",
    "Redis",
    "RabbitMQ",
    "SSE",
    "WebRTC",
    "HTTP/3",
    "OpenTelemetry",
    "Prometheus",
  ],
  ["Docker", "Caddy", "Axum", "FastAPI", "Echo", "Next.js", "Tauri", "Godot"],
];

const DSI = "PT. Digital Sekuriti Indonesia";
const AI_CARE = "https://ai-care.id/";
const CALLINK = "https://callink.id/";

export const experiences: Experience[] = [
  {
    companyName: "Make it in Munich",
    jobType: "Program",
    jobTitle: "Program Participant",
    duration: "Dec 2025 - Present",
    description:
      "Taking part in the Make it in Munich program to prepare for a career in Germany: learning how the German job market and workplace work, and joining its professional development activities.",
  },
  {
    companyName: DSI,
    jobType: "Full-time",
    jobTitle: "Software & AI Engineer",
    duration: "Apr 2025 - Present",
    description:
      "Architected a distributed LLM fine-tuning platform: a Go controller on Linux drives Python and Apple MLX workers on Apple Silicon over Server-Sent Events. Automated the pipeline from data preparation and Hugging Face weights to LoRA fine-tuning, model fusion, GGUF quantization and benchmarking, and cut training cost by moving work off cloud GPUs. Also built Go, PostgreSQL and Redis services for a healthcare marketplace and a sports media platform.",
    tech: ["Go", "Python", "Apple MLX", "PostgreSQL", "Redis"],
  },
  {
    companyName: DSI,
    jobType: "Full-time",
    jobTitle: "Mobile Engineer",
    duration: "Dec 2021 - Present",
    description:
      "Built and published the AI Care healthcare apps for users and doctors in Flutter with GetX and DDD. Developed the Callink messaging app in Flutter, then rebuilt its Android client in Kotlin Jetpack Compose with the Matrix SDK. Created the Katherine STT and TTS speech module and open-sourced Flutter DDD starter boilerplates.",
    tech: ["Flutter", "Kotlin", "Compose", "Matrix SDK"],
  },
  {
    companyName: "Muslim Fasting",
    jobType: "Freelance",
    jobTitle: "Mobile Engineer",
    duration: "Jun 2025 - Nov 2025",
    description:
      "Built the Muslim Fasting mobile app in Flutter for Android and iOS: fasting schedule calendar, donations, onboarding and user profile.",
    tech: ["Flutter", "Android", "iOS"],
  },
  {
    companyName: "PT. Maju Berkah Adikarya",
    jobType: "Freelance",
    jobTitle: "Mobile Engineer",
    duration: "May 2024 - Dec 2024",
    description:
      "Led the migration of the Juber PPOB app from React Native to Flutter with DDD Clean Architecture. Integrated Firebase Auth, FCM and Remote Config, and improved rendering while reducing APK size and memory use.",
    tech: ["Flutter", "DDD", "Firebase Auth", "FCM"],
  },
  {
    companyName: "PT. Kiely Inovasi Pratama",
    jobType: "Freelance",
    jobTitle: "Mobile Engineer",
    duration: "Feb 2024 - May 2024",
    description:
      "Refactored the legacy Flutter codebase and resolved outdated dependencies to meet current Google Play and App Store rules, then shipped production builds of the sneaker and luxury goods authentication app.",
    tech: ["Flutter", "Google Play", "App Store"],
  },
  {
    companyName: "CV. Karomap Semesta",
    jobType: "Freelance",
    jobTitle: "Mobile Engineer",
    duration: "Sep 2023 - Feb 2024",
    description:
      "Developed Padat Karya Mangrove, a GIS mobile app built with Flutter, GetX and Floor (SQLite): offline-first sync, Google Maps polygon drawing and geotagged camera captures with timestamp overlays.",
    tech: ["Flutter", "GetX", "SQLite", "Google Maps"],
  },
  {
    companyName: "SWUSHD Kitchens Ltd, London",
    jobType: "Freelance",
    jobTitle: "Mobile Engineer",
    duration: "Mar 2023 - Jul 2023",
    description:
      "Built multi-vendor food ordering, table reservation and delivery flows in Flutter, integrated Stripe for multi-currency payments, and set up GitHub Actions CI for unit and widget tests.",
    tech: ["Flutter", "Stripe", "GitHub Actions"],
  },
  {
    companyName: "Axar School",
    jobType: "Full-time",
    jobTitle: "Research and Development",
    duration: "May 2021 - Nov 2021",
    description:
      "Researched and wrote teaching material for IoT and Flutter mobile development modules, taught them in class, and coordinated a team of four building the modules.",
    tech: ["Flutter", "IoT"],
  },
  {
    companyName: "Axar School",
    jobType: "Contract",
    jobTitle: "Academic Researcher",
    duration: "Nov 2020 - Apr 2021",
    description:
      "Created learning modules for web development and Internet of Things programming classes.",
    tech: ["Internet of Things"],
  },
  {
    companyName: "Diponegoro University",
    jobType: "Part-time",
    jobTitle: "SPV SEO Team & IT Engineer",
    duration: "Aug 2020 - Dec 2020",
    description:
      "Supported the Directorate of Information Systems: optimized SEO for the university website, standardized the web presence of every faculty and department, migrated data to the new system and guided the next batch of interns.",
    tech: ["SEO"],
  },
  {
    companyName: "Diponegoro University",
    jobType: "Part-time",
    jobTitle: "SEO & IT Engineer",
    duration: "May 2020 - Dec 2020",
    description:
      "Optimized SEO for the university website and helped Public Relations create articles, videos and podcasts for the Undip TV YouTube channel.",
    tech: ["SEO"],
  },
  {
    companyName: "Gets id",
    jobType: "Part-time",
    jobTitle: "UX Researcher",
    duration: "Jul 2020 - Dec 2020",
    description:
      "Researched competitor products to define unique value, reviewed the UI/UX of the product, and created flow designs and stories for social media.",
    tech: ["UI/UX"],
  },
  {
    companyName: "Amazon Web Services (AWS)",
    jobType: "Internship",
    jobTitle: "IoT Engineer",
    duration: "Oct 2019",
    description:
      "Worked on machine learning and AI for IoT use cases, building a reinforcement learning prototype that runs on an IoT device.",
    tech: ["IoT", "Machine Learning", "Reinforcement Learning"],
  },
  {
    companyName: "Bank Indonesia",
    jobType: "Internship",
    jobTitle: "Tech Analyst",
    duration: "Jan 2019 - Feb 2019",
    description:
      "Researched emerging technologies at the Central Bank of Indonesia and analyzed their impact on the micro and macro economy in Indonesia.",
    tech: ["Research"],
  },
];

export const workProjects: Project[] = [
  {
    title: "Dexter",
    company: DSI,
    description:
      "Training and fine-tuning framework for LLM, vision and multi-modal models, in active development. Runs on PyTorch and Apple MLX with LoRA, QLoRA and reinforcement learning, packs samples for faster training, quantizes to 4/8-bit with GGUF export, and ships a FastAPI and React dashboard.",
    tech: ["Python", "PyTorch", "Apple MLX", "Go", "FastAPI", "React"],
    image: "/assets/dexter_dashboard.webp",
    status: "In development",
    links: [{ label: "Dashboard", href: "https://dexter.torcons.ai/" }],
  },
  {
    title: "Torcons",
    company: DSI,
    description:
      "Private AI assistant platform: chat with LLMs, web search, thinking mode, image and video generation, and notes in one workspace, with a business edition for teams.",
    tech: ["LLM", "Web search", "Image generation", "Video generation"],
    image: "/assets/torcons_web.webp",
    links: [
      { label: "Website", href: "https://torcons.ai/id/" },
      { label: "Chat", href: "https://chat.torcons.ai/" },
    ],
  },
  {
    title: "Valgonic",
    company: DSI,
    description:
      "Crypto trading platform that runs one frozen smart-beta rotation strategy on BTC, ETH, BNB, SOL, ADA, DOGE and XRP for user accounts. A Python research engine for backtesting and risk, a FastAPI and Celery backend, and a React dashboard with passkey sign-in. Paper and testnet only.",
    tech: [
      "Python",
      "FastAPI",
      "Celery",
      "PostgreSQL",
      "Redis",
      "React 19",
      "TypeScript",
    ],
    image: "/assets/valgonic_dashboard.webp",
    status: "Closed source",
    links: [],
  },
  {
    title: "AI Care Marketplace API",
    company: DSI,
    description:
      "Backend for a healthcare marketplace: medicine purchase, lab test booking and pharmacy fulfillment. Modular Clean Architecture with sub-100 ms catalog queries.",
    tech: [
      "Go 1.24",
      "PostgreSQL",
      "Redis",
      "RabbitMQ",
      "sql-migrate",
      "Docker Compose",
    ],
    image: "/assets/aicare_marketplace_api.webp",
    links: [{ label: "AI Care", href: AI_CARE }],
  },
  {
    title: "Callink (Kotlin Compose)",
    company: DSI,
    description:
      "Native Android rewrite of Callink with Jetpack Compose and the Matrix SDK, with federation and end-to-end encryption.",
    tech: ["Kotlin", "Jetpack Compose", "Matrix SDK", "E2EE"],
    image: "/assets/callink_kotlin.webp",
    links: [{ label: "callink.id", href: CALLINK }],
  },
  {
    title: "Callink (Flutter)",
    company: DSI,
    description:
      "Chat app built on the RocketChat SDK with end-to-end encryption. Started as internal communication for the holding company, later prepared for public release.",
    tech: ["Flutter", "RocketChat SDK", "E2EE"],
    image: "/assets/callink.webp",
    links: [{ label: "callink.id", href: CALLINK }],
  },
  {
    title: "AI Care for Users",
    company: DSI,
    description:
      "Healthcare app with teleconsultation, medicine purchase, BMI calculator, menstrual tracking and health guides. DDD modular architecture with 50+ screens.",
    tech: ["Flutter", "GetX", "DDD"],
    image: "/assets/ai_care_user.webp",
    links: [{ label: "Website", href: AI_CARE }],
  },
  {
    title: "AI Care Partners",
    company: DSI,
    description:
      "App for doctors, pharmacists, clinics and hospitals: schedules, digital prescriptions, consultation queues and EMR review.",
    tech: ["Flutter", "GetX", "DDD"],
    image: "/assets/aicare_partner.webp",
    links: [{ label: "Website", href: AI_CARE }],
  },
  {
    title: "Katherine STT and TTS Speech AI SDK",
    company: DSI,
    description:
      "Proprietary low-latency speech-to-text and text-to-speech SDK embedded in AI Care.",
    tech: ["Speech AI", "SDK"],
    image: "/assets/katherine_speech_sdk.webp",
    links: [],
  },
  {
    title: "National Sports Media and Ticketing User API",
    company: DSI,
    description:
      "User API for a sports media and ticketing platform: match schedules, league standings and fan ticketing, documented with Swagger/OpenAPI.",
    tech: ["Go", "Clean Architecture", "Swagger/OpenAPI"],
    image: "/assets/sports_ticketing_api.webp",
    links: [],
  },
  {
    title: "Checkervisor",
    company: "PT. Kiely Inovasi Pratama",
    description:
      "Legit-check app for sneakers and luxury goods. Refactored legacy dependencies, fixed Gradle and Xcode conflicts, and maintained Play Store and App Store releases.",
    tech: ["Flutter", "Android", "iOS"],
    image: "/assets/checkvisor.webp",
    links: [
      { label: "Website", href: "https://checkervisor.id/" },
      {
        label: "Play Store",
        href: "https://play.google.com/store/apps/details?id=com.checkervisor.app",
      },
    ],
  },
  {
    title: "Juber PPOB App",
    company: "PT. Maju Berkah Adikarya",
    description:
      "Migrated from React Native to Flutter with DDD Clean Architecture, using about 40% less memory with a smaller APK.",
    tech: ["Flutter", "DDD", "Firebase Auth", "FCM", "Remote Config"],
    image: "/assets/juber_web.webp",
    links: [{ label: "Website", href: "https://juber.co.id/juber/" }],
  },
  {
    title: "Muslim Fasting",
    company: "Muslim Fasting",
    description:
      "Flutter app for Android and iOS to plan Muslim fasting: schedule calendar, donations, onboarding and user profile.",
    tech: ["Flutter", "Dart", "table_calendar"],
    image: "/assets/muslim_fasting_app.webp",
    links: [
      {
        label: "Play Store",
        href: "https://play.google.com/store/apps/details?id=com.muslim.fasting",
      },
      {
        label: "App Store",
        href: "https://apps.apple.com/id/app/muslim-fasting-tracker-alarm/id6504528287",
      },
    ],
  },

  {
    title: "Padat Karya Mangrove",
    company: "CV. Karomap Semesta",
    description:
      "Mangrove monitoring app. Offline-first with background sync, Google Maps polygon tagging and a camera with timestamp and GPS watermark.",
    tech: ["Flutter", "GetX", "Floor SQLite", "Google Maps"],
    image: "/assets/pkm.webp",
    links: [{ label: "karomap.com", href: "https://www.karomap.com/" }],
  },
  {
    title: "SWUSHD Kitchens",
    company: "SWUSHD Kitchens Ltd, London",
    description:
      "Food ordering app with Stripe payments and 3D Secure in GBP and EUR, plus CI on GitHub Actions.",
    tech: ["Flutter", "GetX", "Stripe", "GitHub Actions"],
    image: "/assets/swushd.webp",
    links: [{ label: "swushd.com", href: "https://swushd.com/" }],
  },
];

export const personalProjects: Project[] = [
  {
    title: "Rotaria",
    description:
      "Open-access e-reader for public-domain literature: paginated paper-like reader, offline PWA, spoiler-free recaps and semantic quote search.",
    tech: [
      "Rust",
      "Axum",
      "Leptos (WASM)",
      "PostgreSQL pgvector",
      "Redis Streams",
      "Python",
    ],
    status: "In progress",
    image: "/assets/rotaria.webp",
    links: [
      { label: "GitHub", href: "https://github.com/aprxty3/project-baca" },
    ],
  },
  {
    title: "OpenWar",
    description:
      "API gateway for ticket wars and flash sales: virtual waiting room middleware and a distributed token bucket rate limiter on Redis Lua.",
    tech: ["Go", "Redis Lua", "NATS JetStream"],
    image: "/assets/openwar.webp",
    links: [{ label: "GitHub", href: "https://github.com/aprxty3/openwar" }],
  },
  {
    title: "Your Persona's",
    description:
      "AI psychological assessment (MBTI-style and GRIT) with Gemini essay evaluation, async PDF reports and 9:16 share cards. Frontend in Indonesian and English.",
    tech: [
      "Go Echo",
      "DDD",
      "Asynq",
      "PostgreSQL + Atlas",
      "Redis",
      "Cloudflare R2",
      "Next.js 15",
    ],
    image: "/assets/your_persona.webp",
    links: [
      {
        label: "Backend",
        href: "https://github.com/aprxty3/your_persona_controller",
      },
      { label: "Frontend", href: "https://github.com/aprxty3/your_persona_ui" },
    ],
  },
  {
    title: "Kanikah",
    description:
      "Multi-tenant real-time wedding planning for couples: budget, guest list and preparation tasks.",
    tech: ["Vue"],
    image: "/assets/kanikah.webp",
    links: [{ label: "kanikah.my.id", href: "https://kanikah.my.id" }],
  },
  {
    title: "Linkto",
    description:
      "Mobile-first link-in-bio SaaS for creators, SMEs and affiliates.",
    tech: ["Vue"],
    image: "/assets/linkto.webp",
    links: [{ label: "GitHub", href: "https://github.com/aprxty3/linkto" }],
  },
  {
    title: "TemanWA",
    description: "WhatsApp gateway with a web dashboard and REST API.",
    tech: ["Next.js 16", "PostgreSQL", "Baileys"],
    image: "/assets/temanwa.webp",
    links: [{ label: "GitHub", href: "https://github.com/aprxty3/temanwa" }],
  },
  {
    title: "Raksaka Finance",
    description:
      "Quantitative stock research and portfolio engine for the Indonesian market: GMM-based market regime detection, multi-factor scoring, Kelly position sizing, backtesting and LLM-assisted screening, with Telegram alerts.",
    tech: ["Python", "FastAPI", "scikit-learn", "pandas", "React 19", "Vite"],
    image: "/assets/raksaka_finance.webp",
    links: [],
  },
  {
    title: "Cinema Booking Backend",
    description:
      "Cinema booking API with a 4-layer DDD structure, atomic seat reservation and conflict detection.",
    tech: ["Go 1.26", "Echo", "GORM", "JWT", "PostgreSQL 16"],
    image: "/assets/cinema_booking.webp",
    links: [
      { label: "GitHub", href: "https://github.com/aprxty3/test-backend-mkp" },
    ],
  },
  {
    title: "Product Service REST API",
    description: "Product REST API with pagination, search and Swagger docs.",
    tech: ["Go 1.25", "PostgreSQL", "Clean Architecture", "Swagger"],
    image: "/assets/product_service_api.webp",
    links: [
      {
        label: "GitHub",
        href: "https://github.com/aprxty3/test-code-bit-group",
      },
    ],
  },
  {
    title: "Realtime Shooting Game",
    description: "Shooting game with realtime state sync.",
    tech: ["Flutter Flame", "Supabase Realtime"],
    image: "/assets/realtime_shooting_game.webp",
    links: [
      {
        label: "GitHub",
        href: "https://github.com/aprxty3/realtime_shooting_game_with_flutter",
      },
    ],
  },
  {
    title: "QR Code Menu Resto Scanner",
    description: "QR code menu scanner for restaurants.",
    tech: [],
    image: "/assets/qr-resto-menu.webp",
    links: [{ label: "Live demo", href: "https://qr-resto-menu.vercel.app/" }],
  },
  {
    title: "This website",
    description: "My personal website.",
    tech: ["Next.js", "Tailwind CSS", "Spline"],
    image: "/assets/web_porto.webp",
    links: [{ label: "GitHub", href: "https://github.com/aprxty3/web_porto" }],
  },
];

export const games: Game[] = [
  {
    title: "Knight Coin",
    description: "A game made for fun and to learn game development.",
    image: "/assets/knight_coin.png",
    links: [
      { label: "itch.io", href: "https://aprxty3.itch.io/knight-coin" },
      { label: "GitHub", href: "https://github.com/aprxty3/first_game" },
    ],
  },
  {
    title: "War Perang Tactics",
    description:
      "Turn-based tactical RPG in Godot 4.7: 51 GDScript modules, AStarGrid2D pathfinding with Dijkstra movement fields, utility AI, fog of war and 320+ unit tests.",
    image: "/assets/war_perang_tactics.webp",
    links: [
      { label: "itch.io", href: "https://aprxty3.itch.io/war-perang-tactics" },
      {
        label: "GitHub",
        href: "https://github.com/aprxty3/tactical-rpg-godot-experimental",
      },
    ],
  },
];

export const services: Service[] = [
  {
    service: "Mobile Development",
    description:
      "Android and iOS apps in Flutter and Kotlin Jetpack Compose, from the first screen to the store release.",
    tags: ["Flutter", "Kotlin", "Compose"],
  },
  {
    service: "Backend Development",
    description:
      "Services in Go, Python and Rust with DDD, PostgreSQL, Redis and message queues.",
    tags: ["Go", "Python", "Rust", "PostgreSQL"],
  },
  {
    service: "AI Engineering",
    description:
      "Pipelines for fine-tuning, quantizing and benchmarking large language models.",
    tags: ["PyTorch", "Apple MLX", "GGUF"],
  },
  {
    service: "Responsive Design",
    description:
      "Layouts that look and work well on every Android and iOS screen size.",
    tags: ["Android", "iOS"],
  },
  {
    service: "UX Design",
    description:
      "Flow designs and interfaces shaped around how people actually use the product.",
    tags: ["UI/UX", "Flow designs"],
  },
  {
    service: "UX Research",
    description:
      "Competitor research and reviews of the user experience to find what to fix first.",
    tags: ["UI/UX", "User experience"],
  },
  {
    service: "Godot Development",
    description: "2D games for PC and mobile, built in Godot 4 with GDScript.",
    tags: ["Godot 4", "GDScript", "2D"],
  },
];

// Internships are listed in the log but not counted as years of experience.
export const careerStartYear = Math.min(
  ...experiences
    .filter((e) => e.jobType !== "Internship")
    .flatMap((e) => (e.duration.match(/\b20\d\d\b/g) ?? []).map(Number)),
);

export function yearsActive(now: Date = new Date()): number {
  return now.getFullYear() - careerStartYear;
}

export const aboutStats = [
  {
    label: "Years of experience",
    value: `${yearsActive()}+`,
  },
  {
    label: "Projects handled",
    value: `${workProjects.length + personalProjects.length + games.length}`,
  },
  {
    label: "Organizations worked with",
    value: `${new Set(experiences.map((e) => e.companyName)).size}`,
  },
];
