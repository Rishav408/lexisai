# LexisAI ⚖️

<div align="center">
  <img src="https://via.placeholder.com/1200x400/1A1A18/ffffff?text=LexisAI:+Practice+Made+Perfect" alt="LexisAI Banner" />
</div>

<br />

LexisAI is a production-grade, domain-specific AI platform built for legal professionals. Inspired by top-tier legal tech solutions, LexisAI empowers modern law firms and in-house teams to automate legal research, securely analyze documents, and execute complex workflows through an elegant, high-performance web interface.

---

## 🌟 Key Features

*   **Intelligent Assistant:** Specialized legal reasoning for drafting, summarizing, and answering complex legal queries.
*   **Document Vault:** Secure, tenant-isolated document storage with RAG (Retrieval-Augmented Generation) capabilities for deep document analysis.
*   **Workflow Agents:** Pre-built and customizable multi-step automation for tasks like NDA review, contract analysis, and due diligence.
*   **Enterprise Security:** Built with SOC2, GDPR, and CCPA compliance in mind, featuring tenant-scoped data isolation and optional SSO.
*   **Beautiful UI:** A pixel-perfect, premium interface featuring smooth animations, dark modes, and a highly responsive design.

## 🏗️ Architecture & Tech Stack

LexisAI is built as a robust monorepo using **Turborepo**, ensuring modularity and fast build times.

*   **Frontend:** Next.js 14 (App Router), React 18, Tailwind CSS v3, Framer Motion, shadcn/ui.
*   **Backend:** Node.js, Express 5, Zod validation.
*   **Database & ORM:** PostgreSQL with `pgvector` for semantic search, Prisma ORM.
*   **Queue & Cache:** Redis + BullMQ for handling long-running background tasks.
*   **AI Integration:** OpenAI SDK with streaming completions.
*   **File Storage:** AWS S3 via `@aws-sdk/client-s3`.
*   **State & Data:** Zustand, TanStack Query v5.
*   **Authentication:** NextAuth.js v5 (supporting Email, Google, Microsoft Entra).

## 🚀 Getting Started

### Prerequisites

*   [Node.js](https://nodejs.org/) (v20+)
*   [pnpm](https://pnpm.io/) (v9+) — install with `npm install -g pnpm`
*   [Docker Desktop](https://www.docker.com/products/docker-desktop/) (only needed for full-stack mode)

---

### Option A — Frontend Only (no Docker needed)

Perfect for UI development. All pages are browsable with mock data.

```bash
# 1. Clone & install
git clone https://github.com/Rishav408/lexisai.git
cd lexisai
pnpm install

# 2. Copy env file (no keys needed for UI-only mode)
cp .env.example .env

# 3. Start ONLY the Next.js frontend
pnpm dev:web
```

| URL | Page |
|-----|------|
| http://localhost:3000 | Marketing homepage |
| http://localhost:3000/app/dashboard | App dashboard |
| http://localhost:3000/login | Login page |
| http://localhost:3000/app/assistant | AI Assistant |
| http://localhost:3000/app/vault | Document Vault |

> **Note:** AI features won't work without the API, but all UI pages render correctly.

---

### Option B — Full Stack (requires Docker Desktop)

```bash
# 1. Clone & install
git clone https://github.com/Rishav408/lexisai.git
cd lexisai
pnpm install

# 2. Copy and configure environment variables
cp .env.example .env
# Required: OPENAI_API_KEY, NEXTAUTH_SECRET

# 3. Generate a NEXTAUTH_SECRET
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
# Paste the output as NEXTAUTH_SECRET in your .env file

# 4. Start Postgres + Redis via Docker
pnpm docker:up
# Wait ~10 seconds for containers to be healthy

# 5. Generate Prisma client + run migrations
cd packages/db
npx prisma generate
npx prisma migrate dev --name init
cd ../..

# 6. Start everything (web + api + worker)
pnpm dev
```

| Service | URL |
|---------|-----|
| Web (Next.js) | http://localhost:3000 |
| API (Express) | http://localhost:4000 |
| API Health | http://localhost:4000/health |

---

### Useful Commands

```bash
pnpm dev:web          # Start only the frontend
pnpm dev:api          # Start only API + Worker
pnpm db:studio        # Open Prisma Studio (DB GUI) at localhost:5555
pnpm docker:down      # Stop Docker containers
pnpm format           # Format all code with Prettier
pnpm lint             # Lint all workspaces
pnpm build            # Production build
```

## 📁 Repository Structure

```text
lexisai/
├── apps/
│   ├── api/            # Express 5 backend server
│   ├── web/            # Next.js 14 frontend application
│   └── worker/         # BullMQ background job processor
├── packages/
│   ├── ai/             # Shared AI logic and prompts
│   ├── db/             # Prisma schema and client
│   ├── types/          # Shared TypeScript definitions
│   └── ui/             # Reusable UI components (shadcn/ui + Tailwind)
├── docker/             # Docker compose files for local dev
└── .github/workflows/  # CI/CD pipelines
```

## 🔒 Security

Security is paramount in legal tech. LexisAI employs strict tenant isolation at the service layer, ensuring data from one firm never crosses over to another. It uses `pgvector` for secure, localized semantic search instead of relying on external vector databases.

## 📄 License

Private — All rights reserved.

---
*Built with precision for the legal industry.*
