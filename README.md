# NexusAI — Visual AI Builder Platform

A drag-and-drop, low-code platform for building, deploying, and monitoring AI applications.

## Quick Start

```bash
git clone <repo>
cd nexusai
chmod +x scripts/setup.sh
./scripts/setup.sh

# Terminal 1 — Backend
cd backend && mvn spring-boot:run -Dspring.profiles.active=dev

# Terminal 2 — Frontend
cd frontend && npm run dev
```

## Access Points

| Service | URL | Credentials |
|---------|-----|-------------|
| Frontend | http://localhost:5173 | Register first |
| Backend API | http://localhost:8080/api | — |
| Swagger UI | http://localhost:8080/api/swagger-ui.html | — |
| Health | http://localhost:8080/api/v1/health | — |
| RabbitMQ | http://localhost:15672 | guest/guest |

## Architecture

```
nexusai/
├── frontend/       React + TypeScript + React Flow (Visual Builder)
├── backend/        Java 21 + Spring Boot (Execution Engine)
│   └── com/nexusai/
│       ├── domain/          Entities, repositories, exceptions (no frameworks)
│       ├── application/     Use cases, DTOs (business orchestration)
│       ├── infrastructure/  Security, persistence, cache (adapters)
│       └── presentation/    REST controllers, exception handlers
├── infrastructure/ Docker Compose, Kubernetes, NGINX
├── docs/           ADRs, API contracts
└── scripts/        Developer tooling
```

## Modules

| Module | Status | Description |
|--------|--------|-------------|
| 0 - Foundation | Complete | Monorepo, Docker, CI/CD |
| 1 - Authentication | Complete | JWT, Spring Security, RBAC |
| 2 - Workspace Mgmt | Complete | Workspaces, workflows |
| 3 - Visual Builder | Complete | React Flow, 15 node types |
| 4 - Execution Engine | Complete | Async execution, logs |
| 5 - Deployment | Complete | Docker, Kubernetes, NGINX |

## API Reference

### Authentication
```
POST /api/v1/auth/register   - Create account
POST /api/v1/auth/login      - Login, receive JWT
```

### Workspaces
```
GET    /api/v1/workspaces    - List workspaces
POST   /api/v1/workspaces    - Create workspace
```

### Workflows
```
POST   /api/v1/workflows            - Create workflow
GET    /api/v1/workflows/{id}       - Get workflow
PUT    /api/v1/workflows/{id}       - Update workflow (saves canvas)
DELETE /api/v1/workflows/{id}       - Delete workflow
POST   /api/v1/workflows/{id}/execute - Execute workflow
GET    /api/v1/workflows/{id}/executions - Execution history
GET    /api/v1/workflows/executions/{execId} - Execution details
```

## Node Types (Visual Builder)

| Category | Nodes |
|----------|-------|
| AI/LLM | OpenAI GPT, Claude, Gemini, Embeddings |
| Logic | If/Else, Loop, Delay |
| Data | REST API, JSON Transform |
| Workflow | Start, End, Webhook Trigger |
| Output | Chat Response, Email, API Response |
