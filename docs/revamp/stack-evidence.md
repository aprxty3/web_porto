# Stack evidence

Source for `stackCategories` and `stackMarquee` in `src/data/content.ts`. Collected on 2026-12-03
from manifests (go.mod, Cargo.toml, pyproject, package.json, pubspec.yaml, Gradle, compose files,
CI configs) and code in the owner's repositories under `~/Projects`.

| Category | Items | Evidence (repo) |
|---|---|---|
| Mobile | Flutter, Dart, GetX, Firebase FCM, Crashlytics | callink_flutter, hcp-mobile-user-apps, hcp-mobile-doctor-apps |
| | Dio, Freezed | hcp apps |
| | Isar, CallKit | callink_flutter |
| | React Native | mobile-smoketest |
| | Kotlin, Jetpack Compose, Matrix SDK | Callink Kotlin rewrite (`content.ts` experience; not in the scanned repos) |
| Backend | Go, Echo, OpenAPI / Swagger | aicare-marketplace-api, ticketingapps-user-api, mlx-fine-tuning, your_persona |
| | GORM, Google Wire | mlx-fine-tuning, your_persona |
| | pgx | ticketingapps-user-api |
| | Rust, Axum, Tokio, SeaORM | project-baca |
| | FastAPI, Pydantic, SQLAlchemy, Celery | project-valgonic, self-improving-agent-skills |
| AI Engineering | Apple MLX, LoRA / QLoRA, llama.cpp, GGUF, Ollama, Hugging Face | mlx-fine-tuning |
| | PyTorch, TRL, PEFT | project-dexter (company repo) |
| | Claude API | project-baca |
| | Gemini API | your_persona |
| | Google ADK | self-improving-agent-skills |
| | scikit-learn, LightGBM | project-valgonic |
| Realtime & Protocols | SSE | mlx-fine-tuning controller, self-improving-agent-skills |
| | WebRTC, Socket.IO, WebSocket | callink_flutter, hcp apps |
| | HTTP/3 (QUIC) | project-baca Caddy edge config |
| | AMQP / RabbitMQ | aicare-marketplace-api, project-valgonic |
| | Redis Streams | project-baca |
| | Asynq | your_persona |
| Data & Storage | PostgreSQL, Redis, MinIO / S3 | most backend repos |
| | pgvector, IndexedDB | project-baca |
| | Valkey | project-baca, project-dexter |
| | golang-migrate, Alembic | ticketingapps-user-api, mlx-fine-tuning / project-valgonic |
| | Cloudflare R2 | `content.ts` project tech |
| Observability | OpenTelemetry | project-valgonic collector (owner-confirmed skill) |
| | Prometheus | mlx-fine-tuning metrics |
| | Sentry, tracing | project-baca |
| | Splunk | aicare-marketplace-api |
| | PostHog | your_persona UI |
| DevOps & Infra | Docker, Docker Compose | most backend repos |
| | Caddy | project-baca, project-dexter, your_persona |
| | Cloudflare Tunnel | project-baca |
| | GitHub Actions, GHCR | project-baca, your_persona |
| | GitLab CI, SonarQube | aicare, ticketing, mlx, dexter, Flutter apps |
| Web, Desktop & Games | Next.js | your_persona UI, self-improving-agent-skills |
| | React, Vite, Tailwind CSS, TanStack | project-valgonic, project-dexter |
| | Three.js / R3F | project-valgonic, this site |
| | Leptos, Tauri 2 | project-baca (Tauri also dexter) |
| | Godot 4, GDScript | godtot / war-perang-tactics |
| Testing | testcontainers, testify | your_persona, Go repos |
| | Playwright | project-baca, project-valgonic, your_persona |
| | Vitest, MSW | project-valgonic, project-dexter |
| | pytest, sqlmock, axe | valgonic / baca / mlx, ticketing, baca |
