import {
  BrainCircuit,
  Code2,
  Eye,
  Frame,
  Gamepad2,
  MonitorSmartphone,
  Server,
  type LucideIcon,
} from "lucide-react";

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
};

export type Service = {
  service: string;
  description: string;
  icon: LucideIcon;
};

export type Game = {
  title: string;
  description: string;
  image?: string;
  links: Link[];
};

const DSI = "PT. Digital Sekuriti Indonesia";
const AI_CARE_PLAY_STORE =
  "https://play.google.com/store/apps/details?id=net.atmatech.hcp";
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
    jobTitle: "Back End & AI Engineer",
    duration: "Apr 2025 - Present",
    description:
      "Architected a distributed LLM fine-tuning platform: a Go controller on Linux drives Python and Apple MLX workers on Apple Silicon over Server-Sent Events. Automated the pipeline from data preparation and Hugging Face weights to LoRA fine-tuning, model fusion, GGUF quantization and benchmarking, and cut training cost by moving work off cloud GPUs. Also built Go, PostgreSQL and Redis services for a healthcare marketplace and a sports media platform.",
  },
  {
    companyName: DSI,
    jobType: "Full-time",
    jobTitle: "Mobile Dev Engineer",
    duration: "Dec 2021 - Present",
    description:
      "Built and published the AI Care healthcare apps for users and doctors in Flutter with GetX and DDD. Developed the Callink messaging app in Flutter, then rebuilt its Android client in Kotlin Jetpack Compose with the Matrix SDK. Created the Katherine STT and TTS speech module and open-sourced Flutter DDD starter boilerplates.",
  },
  {
    companyName: "Muslim Fasting",
    jobType: "Freelance",
    jobTitle: "Mobile Engineer",
    duration: "Jun 2025 - Nov 2025",
    description:
      "Built the Muslim Fasting mobile app in Flutter for Android and iOS: fasting schedule calendar, donations, onboarding and user profile.",
  },
  {
    companyName: "PT Maju Berkah Adikarya",
    jobType: "Freelance",
    jobTitle: "Mobile Developer",
    duration: "May 2024 - Dec 2024",
    description:
      "Led the migration of the Juber PPOB app from React Native to Flutter with DDD Clean Architecture. Integrated Firebase Auth, FCM and Remote Config, and improved rendering while reducing APK size and memory use.",
  },
  {
    companyName: "Checkervisor (PT. Kiely Inovasi Pratama)",
    jobType: "Freelance",
    jobTitle: "Mobile Application Developer",
    duration: "Feb 2024 - May 2024",
    description:
      "Refactored the legacy Flutter codebase and resolved outdated dependencies to meet current Google Play and App Store rules, then shipped production builds of the sneaker and luxury goods authentication app.",
  },
  {
    companyName: "CV. Karomap Semesta",
    jobType: "Freelance",
    jobTitle: "Mobile Developer",
    duration: "Sep 2023 - Feb 2024",
    description:
      "Developed Padat Karya Mangrove, a GIS mobile app built with Flutter, GetX and Floor (SQLite): offline-first sync, Google Maps polygon drawing and geotagged camera captures with timestamp overlays.",
  },
  {
    companyName: "SWUSHD Kitchens Ltd, London",
    jobType: "Freelance",
    jobTitle: "Mobile Developer",
    duration: "Mar 2023 - Jul 2023",
    description:
      "Built multi-vendor food ordering, table reservation and delivery flows in Flutter, integrated Stripe for multi-currency payments, and set up GitHub Actions CI for unit and widget tests.",
  },
  {
    companyName: "Axar School",
    jobType: "Full-time",
    jobTitle: "Research and Development",
    duration: "May 2021 - Nov 2021",
    description:
      "Researched and wrote teaching material for IoT and Flutter mobile development modules, taught them in class, and coordinated a team of four building the modules.",
  },
  {
    companyName: "Axar School",
    jobType: "Contract",
    jobTitle: "Academic Researcher",
    duration: "Nov 2020 - Apr 2021",
    description:
      "Created learning modules for web development and Internet of Things programming classes.",
  },
  {
    companyName: "Diponegoro University",
    jobType: "Part-time",
    jobTitle: "SPV SEO Team & IT Engineer",
    duration: "Aug 2020 - Dec 2020",
    description:
      "Supported the Directorate of Information Systems: optimized SEO for the university website, standardized the web presence of every faculty and department, migrated data to the new system and guided the next batch of interns.",
  },
  {
    companyName: "Diponegoro University",
    jobType: "Part-time",
    jobTitle: "SEO & IT Engineer",
    duration: "May 2020 - Dec 2020",
    description:
      "Optimized SEO for the university website and helped Public Relations create articles, videos and podcasts for the Undip TV YouTube channel.",
  },
  {
    companyName: "Gets id",
    jobType: "Part-time",
    jobTitle: "UX Researcher",
    duration: "Jul 2020 - Dec 2020",
    description:
      "Researched competitor products to define unique value, reviewed the UI/UX of the product, and created flow designs and stories for social media.",
  },
];

export const workProjects: Project[] = [
  {
    title: "MLX Fine-Tune Studio (Project Dexter)",
    company: DSI,
    description:
      "Distributed orchestration for fine-tuning LLMs on Apple Silicon (Mac Mini M-series) clusters with Apple MLX, coordinated from a Linux controller over Server-Sent Events. The pipeline covers dataset ETL, Hugging Face safetensors pulls, QLoRA fine-tuning, weight fusion, GGUF 4/8-bit quantization and Ollama benchmarking. Hardened with SSRF and DNS rebinding defense via socket pinning, fail-fast startup validation and short-lived presigned MinIO/S3 URLs. Cut training cost by over 75% versus cloud GPUs.",
    tech: ["Go 1.25", "Python 3.11", "Apple MLX", "SSE", "MinIO/S3", "Ollama"],
    image: "/assets/mlx_fine_tune_studio.webp",
    links: [],
  },
  {
    title: "AICare Marketplace API",
    company: DSI,
    description:
      "Backend for a healthcare marketplace: medicine purchase, lab test booking and pharmacy fulfillment. Modular Clean Architecture with sub-100 ms catalog queries.",
    tech: ["Go 1.24", "PostgreSQL", "Redis", "RabbitMQ", "sql-migrate", "Docker Compose"],
    image: "/assets/aicare_marketplace_api.webp",
    links: [{ label: "AI Care on Play Store", href: AI_CARE_PLAY_STORE }],
  },
  {
    title: "Callink (Native Kotlin Compose version)",
    company: DSI,
    description:
      "Native Android rewrite of Callink with Jetpack Compose and the Matrix SDK, with federation and end-to-end encryption.",
    tech: ["Kotlin", "Jetpack Compose", "Matrix SDK", "E2EE"],
    image: "/assets/callink_kotlin.webp",
    links: [{ label: "callink.id", href: CALLINK }],
  },
  {
    title: "Callink (Flutter version)",
    company: DSI,
    description:
      "Chat app built on the RocketChat SDK with end-to-end encryption. Started as internal communication for the holding company, later prepared for public release.",
    tech: ["Flutter", "RocketChat SDK", "E2EE"],
    image: "/assets/callink.webp",
    links: [{ label: "callink.id", href: CALLINK }],
  },
  {
    title: "Ai Care for Users",
    company: DSI,
    description:
      "Healthcare app with teleconsultation, medicine purchase, BMI calculator, menstrual tracking and health guides. DDD modular architecture with 50+ screens.",
    tech: ["Flutter", "GetX", "DDD"],
    image: "/assets/ai_care_user.webp",
    links: [{ label: "Play Store", href: AI_CARE_PLAY_STORE }],
  },
  {
    title: "Ai Care Partners",
    company: DSI,
    description:
      "App for doctors, pharmacists, clinics and hospitals: schedules, digital prescriptions, consultation queues and EMR review.",
    tech: ["Flutter", "GetX", "DDD"],
    image: "/assets/aicare_partner.webp",
    links: [
      {
        label: "Play Store",
        href: "https://play.google.com/store/apps/details?id=net.atmatech.hcp.doctor",
      },
    ],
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
      {
        label: "Play Store",
        href: "https://play.google.com/store/apps/details?id=com.checkervisor.app",
      },
    ],
  },
  {
    title: "Juber PPOB App",
    company: "PT Maju Berkah Adikarya",
    description:
      "Migrated from React Native to Flutter with DDD Clean Architecture, using about 40% less memory with a smaller APK.",
    tech: ["Flutter", "DDD", "Firebase Auth", "FCM", "Remote Config"],
    image: "/assets/juber_ppob.webp",
    links: [],
  },  {
    title: "Muslim Fasting",
    company: "Muslim Fasting",
    description:
      "Flutter app for Android and iOS to plan Muslim fasting: schedule calendar, donations, onboarding and user profile.",
    tech: ["Flutter", "Dart", "table_calendar"],
    image: "/assets/muslim_fasting.webp",
    links: [],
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
    tech: ["Rust", "Axum", "Leptos (WASM)", "PostgreSQL pgvector", "Redis Streams", "Python"],
    status: "In progress",
    image: "/assets/rotaria.webp",
    links: [{ label: "GitHub", href: "https://github.com/aprxty3/project-baca" }],
  },
  {
    title: "Craft Anything",
    description: "Understand how any software works, and craft your own.",
    tech: ["Rust"],
    status: "In progress",
    image: "/assets/craft_anything.webp",
    links: [{ label: "GitHub", href: "https://github.com/aprxty3/craft-anything" }],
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
    tech: ["Go Echo", "DDD", "Asynq", "PostgreSQL + Atlas", "Redis", "Cloudflare R2", "Next.js 15"],
    image: "/assets/your_persona.webp",
    links: [
      { label: "Backend", href: "https://github.com/aprxty3/your_persona_controller" },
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
    description: "Mobile-first link-in-bio SaaS for creators, SMEs and affiliates.",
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
    title: "Self-Improving Agent Skills",
    description:
      "Three-agent pipeline (Executor, Analyst, Mutator) on Google ADK and Gemini that optimizes agent skill prompts, streamed over SSE.",
    tech: ["Google ADK", "Gemini", "FastAPI", "Next.js 15", "SSE"],
    image: "/assets/self_improving_agent_skills.webp",
    links: [
      { label: "GitHub", href: "https://github.com/aprxty3/self-improving-agent-skills" },
    ],
  },
  {
    title: "Cinema Booking Backend",
    description:
      "Cinema booking API with a 4-layer DDD structure, atomic seat reservation and conflict detection.",
    tech: ["Go 1.26", "Echo", "GORM", "JWT", "PostgreSQL 16"],
    image: "/assets/cinema_booking.webp",
    links: [{ label: "GitHub", href: "https://github.com/aprxty3/test-backend-mkp" }],
  },
  {
    title: "Product Service REST API",
    description: "Product REST API with pagination, search and Swagger docs.",
    tech: ["Go 1.25", "PostgreSQL", "Clean Architecture", "Swagger"],
    image: "/assets/product_service_api.webp",
    links: [{ label: "GitHub", href: "https://github.com/aprxty3/test-code-bit-group" }],
  },
  {
    title: "GetX DDD Modular Boilerplate",
    description: "Flutter boilerplate using GetX with a DDD modular structure.",
    tech: ["Flutter", "GetX", "DDD"],
    image: "/assets/getx_ddd_boilerplate.webp",
    links: [{ label: "GitHub", href: "https://github.com/aprxty3/getx_with_ddd_modular" }],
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
      "Creating stellar user interfaces and mobile experiences using the latest technologies.",
    icon: Code2,
  },
  {
    service: "Backend Development",
    description:
      "Services in Go, Python and Rust with DDD, PostgreSQL, Redis and message queues.",
    icon: Server,
  },
  {
    service: "AI / LLM Infrastructure",
    description:
      "Pipelines for fine-tuning, quantizing and benchmarking large language models.",
    icon: BrainCircuit,
  },
  {
    service: "Responsive Design",
    description:
      "Designing apps that look and perform equally well on Android and iOS.",
    icon: MonitorSmartphone,
  },
  {
    service: "UX Design",
    description:
      "Building intuitive, user-centric designs that drive engagement and conversion.",
    icon: Frame,
  },
  {
    service: "UX Research",
    description: "Research the best practice design for the user experience",
    icon: Eye,
  },
  {
    service: "Godot Development",
    description: "Developing 2D Game for PC/Mobile with Godot Game Engine",
    icon: Gamepad2,
  },
];

const careerStartYear = Math.min(
  ...experiences.flatMap((e) => (e.duration.match(/\b20\d\d\b/g) ?? []).map(Number)),
);

export const aboutStats = [
  {
    label: "Years of experience",
    value: `${new Date().getFullYear() - careerStartYear}+`,
  },
  {
    label: "Projects handled",
    value: `${workProjects.length + personalProjects.length + games.length}`,
  },
  {
    label: "Companies worked with",
    value: `${new Set(experiences.map((e) => e.companyName)).size}`,
  },
];
