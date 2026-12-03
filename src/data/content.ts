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
    companyName: DSI,
    jobType: "Full-time",
    jobTitle: "Software Engineer (Mobile & Backend)",
    duration: "2022 - Present",
    description:
      "I build the Flutter apps AI Care, AI Care Partners and Callink, plus a native Kotlin Jetpack Compose rewrite of Callink with the Matrix SDK. On the backend I write Go microservices such as the AICare Marketplace API and the User API for a sports ticketing platform. I also built the LLM fine-tuning infrastructure for Project Dexter.",
  },
  {
    companyName: "PT Maju Berkah Adikarya",
    jobType: "Freelance",
    jobTitle: "Flutter Developer",
    duration: "Oct 2024 - Dec 2024",
    description:
      "Migrated the Juber PPOB super app from React Native to Flutter with a DDD Clean Architecture, cutting memory use by about 40% and shrinking the APK. Integrated Firebase Auth, FCM and Remote Config.",
  },
  {
    companyName: "PT. Kiely Inovasi Pratama (Checkervisor)",
    jobType: "TODO",
    jobTitle: "Flutter Developer",
    duration: "TODO",
    description:
      "Maintained Checkervisor, a legit-check app for sneakers and luxury goods: refactored legacy dependencies, fixed Gradle and Xcode build conflicts, and shipped Play Store and App Store releases.",
  },
  {
    companyName: "CV. Karomap Semesta",
    jobType: "Freelance",
    jobTitle: "Flutter Developer",
    duration: "Aug 2023 - Jan 2024",
    description:
      "Built Padat Karya Mangrove, an app for monitoring mangroves in Indonesia, from scratch to production: offline-first with background sync, Google Maps polygon tagging and a camera with timestamp and GPS watermark.",
  },
  {
    companyName: "SWUSHD Kitchens Ltd, London",
    jobType: "Freelance",
    jobTitle: "Flutter Developer",
    duration: "Mar - July 2023",
    description:
      "Fixed bugs in the SWUSHD Kitchens app, set up GitHub Actions for CI/CD, and integrated Stripe payments with 3D Secure in GBP and EUR.",
  },
  {
    companyName: "Axar School",
    jobType: "Full-time",
    jobTitle: "Research and Development",
    duration: "Nov 2020 - Nov 2021",
    description:
      "Researched and analysed IoT and Flutter mobile app modules, and developed the modules for students.",
  },
  {
    companyName: "Diponegoro University",
    jobType: "Part-time",
    jobTitle: "IT Engineer (SEO)",
    duration: "May - Dec 2020",
    description:
      "Optimized the university website for SEO, developed the website and helped standardize it.",
  },
  {
    companyName: "Gets id",
    jobType: "Part-time",
    jobTitle: "UX Researcher",
    duration: "Jul - Dec 2020",
    description:
      "Researched and identified UI/UX improvements in the application, created social media content, worked out win-win solutions with business partners and researched competitors.",
  },
];

export const workProjects: Project[] = [
  {
    title: "MLX Fine-Tune Studio (Project Dexter)",
    company: DSI,
    description:
      "Distributed orchestration for fine-tuning LLMs on Apple Silicon (Mac Mini M-series) clusters with Apple MLX, coordinated from a Linux controller over Server-Sent Events. The pipeline covers dataset ETL, Hugging Face safetensors pulls, QLoRA fine-tuning, weight fusion, GGUF 4/8-bit quantization and Ollama benchmarking. Hardened with SSRF and DNS rebinding defense via socket pinning, fail-fast startup validation and short-lived presigned MinIO/S3 URLs. Cut training cost by over 75% versus cloud GPUs.",
    tech: ["Go 1.25", "Python 3.11", "Apple MLX", "SSE", "MinIO/S3", "Ollama"],
    links: [],
  },
  {
    title: "AICare Marketplace API",
    company: DSI,
    description:
      "Backend for a healthcare marketplace: medicine purchase, lab test booking and pharmacy fulfillment. Modular Clean Architecture with sub-100 ms catalog queries.",
    tech: ["Go 1.24", "PostgreSQL", "Redis", "RabbitMQ", "sql-migrate", "Docker Compose"],
    links: [{ label: "AI Care on Play Store", href: AI_CARE_PLAY_STORE }],
  },
  {
    title: "Callink (Native Kotlin Compose version)",
    company: DSI,
    description:
      "Native Android rewrite of Callink with Jetpack Compose and the Matrix SDK, with federation and end-to-end encryption.",
    tech: ["Kotlin", "Jetpack Compose", "Matrix SDK", "E2EE"],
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
    links: [],
  },
  {
    title: "National Sports Media and Ticketing User API",
    company: DSI,
    description:
      "User API for a sports media and ticketing platform: match schedules, league standings and fan ticketing, documented with Swagger/OpenAPI.",
    tech: ["Go", "Clean Architecture", "Swagger/OpenAPI"],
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
    links: [{ label: "GitHub", href: "https://github.com/aprxty3/project-baca" }],
  },
  {
    title: "Craft Anything",
    description: "Understand how any software works, and craft your own.",
    tech: ["Rust"],
    status: "In progress",
    links: [{ label: "GitHub", href: "https://github.com/aprxty3/craft-anything" }],
  },
  {
    title: "OpenWar",
    description:
      "API gateway for ticket wars and flash sales: virtual waiting room middleware and a distributed token bucket rate limiter on Redis Lua.",
    tech: ["Go", "Redis Lua", "NATS JetStream"],
    links: [{ label: "GitHub", href: "https://github.com/aprxty3/openwar" }],
  },
  {
    title: "Your Persona's",
    description:
      "AI psychological assessment (MBTI-style and GRIT) with Gemini essay evaluation, async PDF reports and 9:16 share cards. Frontend in Indonesian and English.",
    tech: ["Go Echo", "DDD", "Asynq", "PostgreSQL + Atlas", "Redis", "Cloudflare R2", "Next.js 15"],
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
    links: [{ label: "GitHub", href: "https://github.com/aprxty3/linkto" }],
  },
  {
    title: "TemanWA",
    description: "WhatsApp gateway with a web dashboard and REST API.",
    tech: ["Next.js 16", "PostgreSQL", "Baileys"],
    links: [{ label: "GitHub", href: "https://github.com/aprxty3/temanwa" }],
  },
  {
    title: "Raksaka Finance",
    description: "Personal finance project (private)",
    tech: ["Python"],
    links: [],
  },
  {
    title: "Self-Improving Agent Skills",
    description:
      "Three-agent pipeline (Executor, Analyst, Mutator) on Google ADK and Gemini that optimizes agent skill prompts, streamed over SSE.",
    tech: ["Google ADK", "Gemini", "FastAPI", "Next.js 15", "SSE"],
    links: [
      { label: "GitHub", href: "https://github.com/aprxty3/self-improving-agent-skills" },
    ],
  },
  {
    title: "Cinema Booking Backend",
    description:
      "Cinema booking API with a 4-layer DDD structure, atomic seat reservation and conflict detection.",
    tech: ["Go 1.26", "Echo", "GORM", "JWT", "PostgreSQL 16"],
    links: [{ label: "GitHub", href: "https://github.com/aprxty3/test-backend-mkp" }],
  },
  {
    title: "Product Service REST API",
    description: "Product REST API with pagination, search and Swagger docs.",
    tech: ["Go 1.25", "PostgreSQL", "Clean Architecture", "Swagger"],
    links: [{ label: "GitHub", href: "https://github.com/aprxty3/test-code-bit-group" }],
  },
  {
    title: "GetX DDD Modular Boilerplate",
    description: "Flutter boilerplate using GetX with a DDD modular structure.",
    tech: ["Flutter", "GetX", "DDD"],
    links: [{ label: "GitHub", href: "https://github.com/aprxty3/getx_with_ddd_modular" }],
  },
  {
    title: "Realtime Shooting Game",
    description: "Shooting game with realtime state sync.",
    tech: ["Flutter Flame", "Supabase Realtime"],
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
