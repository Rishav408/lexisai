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
*   [pnpm](https://pnpm.io/) (v9+)
*   [Docker Desktop](https://www.docker.com/products/docker-desktop/) (for local DB & Redis)

### Local Setup

1.  **Clone the repository**
    ```bash
    git clone https://github.com/Rishav408/lexisai.git
    cd lexisai
    ```

2.  **Install dependencies**
    ```bash
    pnpm install
    ```

3.  **Environment Variables**
    Copy the example `.env` file and fill in your details (especially `OPENAI_API_KEY` for AI features).
    ```bash
    cp .env.example .env
    ```

4.  **Start Local Infrastructure (Postgres & Redis)**
    ```bash
    pnpm docker:up
    ```

5.  **Initialize Database**
    Generate Prisma client and run migrations.
    ```bash
    cd packages/db
    npx prisma generate
    npx prisma migrate dev --name init
    cd ../..
    ```

6.  **Run the Development Server**
    Start all workspaces (Frontend, API, Worker) simultaneously.
    ```bash
    pnpm dev
    ```

Navigate to `http://localhost:3000` to view the application.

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

---
*Built with precision for the legal industry.*
