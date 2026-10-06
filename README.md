#  GraphSentry

> A Security Posture & Vulnerability Management Platform built to explore full-stack **GraphQL** architectures using Python (FastAPI + Strawberry) and React (TypeScript + Apollo Client).

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Python](https://img.shields.io/badge/python-3.12%2B-blue)
![GraphQL](https://img.shields.io/badge/GraphQL-Strawberry-e535ab)
![React](https://img.shields.io/badge/React-18%2B-61dafb)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)

---

##  Project Overview

**GraphSentry** is a full-stack Security Operations (SOC) dashboard that monitors infrastructure assets, tracks active vulnerability findings (CVEs), and manages remediation workflows. 

Unlike traditional REST-based security tools, **GraphSentry** utilizes a **schema-first GraphQL approach** to allow clients to query deeply nested asset-to-vulnerability trees in a single request without over-fetching or under-fetching data.

>  **Learning Project Note:** This application was explicitly built to master the paradigm shift from REST APIs to GraphQL, with a focus on solving real-world challenges like the N+1 database query problem, normalized client caching, and background threat catalog ingestion.

---

##  Key Features

- ** Schema-Driven Asset Inventory:** Query infrastructure nodes (`Production`, `Staging`, `Development`) and their associated security findings seamlessly.
- ** Automated Threat Ingestion:** Async background sync worker that periodically ingests real-world vulnerability feeds (such as the **CISA Known Exploited Vulnerabilities (KEV)** catalog / **NIST NVD**).
- ** Optimized GraphQL Engine:** Implements **Strawberry DataLoaders** to batch and cache SQL requests, completely eliminating the N+1 database query issue.
- ** Field-Level Authorization:** Context-aware GraphQL resolvers restricting administrative actions (e.g., manual ingestion triggers) while allowing analysts to triage, assign, and resolve CVEs.
- ** Interactive Playground:** Embedded GraphIQL Explorer hosted at `/graphql` for ad-hoc queries and mutation testing.
- ** Type-Safe React Dashboard:** Automated TypeScript interface generation using `@graphql-codegen/cli` paired with **Apollo Client** for normalized in-memory caching.

---

##  Architecture & Tech Stack

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Backend API** | [FastAPI](https://fastapi.tiangolo.com/) | Async Python web framework |
| **GraphQL Engine** | [Strawberry GraphQL](https://strawberry.rocks/) | Python-native type-annotated schema generation |
| **Database & ORM** | PostgreSQL + Async [SQLAlchemy 2.0](https://www.sqlalchemy.org/) | Async relational data storage |
| **Frontend Framework** | [React](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/) | Type-safe single-page web UI |
| **GraphQL Client** | [Apollo Client](https://www.apollographql.com/docs/react/) | Caching, `useQuery`, and `useMutation` hooks |
| **Type Generator** | [GraphQL Code Generator](https://the-guild.dev/graphql/codegen) | Generates TypeScript types directly from backend schema |
| **Styling** | [Tailwind CSS](https://tailwindcss.com/) | Modern SOC dashboard UI components |

---

##  Key GraphQL Concepts Demonstrated

1. **Resolvers & Custom Types:** Using Python type annotations and Enums (`Severity`, `Status`, `Environment`) to generate strong GraphQL SDL definitions.
2. **The N+1 Query Problem Solution:** Utilizing batch DataLoaders so fetching $N$ assets with nested vulnerabilities resolves in 2 optimized SQL queries ($O(1)$) instead of $N+1$ queries.
3. **GraphQL Error Handling:** Utilizing typed result objects and union types for operational errors instead of relying solely on top-level HTTP status codes.
4. **Context Injection:** Injecting request headers and user permissions into GraphQL execution context for field-level authorization checks.

---

##  Getting Started (Local Development)

### Prerequisites
- **Python 3.12+**
- **Node.js 18+** & **npm** / **pnpm**
- **PostgreSQL** database instance

### Backend Setup

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/yourusername/graphsentry.git](https://github.com/yourusername/graphsentry.git)
   cd graphsentry/backend