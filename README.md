# CloudDream Engine

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)
[![Status](https://img.shields.io/badge/status-MVP-orange.svg)](./ROADMAP.md)
[![Hackathon](https://img.shields.io/badge/hackathon-ATTRAX_S1-blueviolet.svg)](#-hackathon)

> A self-hosted, AI-native knowledge & data management engine for teams.

**CloudDream Engine** 是一套面向团队的私有化 AI 数据治理平台，把分散在协作工具中的对话、文档、知识沉淀，汇聚为结构化、可被 AI 长期利用的知识资产。

---

## ✨ Features

- 🗂 **统一文档库** — 标题 / 内容 / 元数据的标准化文档管理
- 🔐 **认证体系** — 基于 JWT 的登录与会话管理（脚手架已就位）
- 🩺 **健康检查** — 服务可用性与依赖状态实时上报
- 🧱 **模块化架构** — 后端按 NestJS Module 切分，便于横向扩展
- 🐳 **容器化部署** — `docker compose up` 一键起 PostgreSQL + Redis + 后端 + 前端
- 📈 **可观测性** — 全局日志拦截器 + 异常过滤器，请求链路可追溯

> 更完整的能力规划见 [ROADMAP.md](./ROADMAP.md)。

---

## 🛠 Tech Stack

| Layer | Tech |
|---|---|
| Backend | NestJS · TypeScript · class-validator · @nestjs/config |
| Frontend | Vue 3 · Vite · TypeScript · Vue Router · Pinia · Axios |
| Data | PostgreSQL 16 · Redis 7 |
| Infra | Docker · Docker Compose · Nginx |

---

## 🚀 Quick Start

### Prerequisites

- Node.js >= 18
- Docker & Docker Compose
- npm or pnpm

### Local Development

```bash
# 1. Clone
git clone https://github.com/TANGandXUE/hackathon-attrax-s1.git
cd hackathon-attrax-s1

# 2. Configure env
cp .env.example .env

# 3. Start infra
docker compose up -d postgres redis

# 4. Start backend
cd backend
npm install
npm run start:dev

# 5. Start frontend (new terminal)
cd ../frontend
npm install
npm run dev
```

| Service | URL |
|---|---|
| Frontend | http://localhost:5173 |
| Backend  | http://localhost:3941/api |
| Health   | http://localhost:3941/api/health |

Demo credentials: `demo@clouddream.engine` / `demo1234`

### Full Container Deploy

```bash
docker compose up -d
```

---

## 📁 Project Structure

```
.
├── backend/          # NestJS API (TypeScript)
│   ├── src/
│   │   ├── common/        # filters, interceptors
│   │   ├── config/        # configuration loader
│   │   └── modules/       # health, auth, users, documents
│   └── package.json
├── frontend/         # Vue 3 + Vite SPA
│   └── src/
│       ├── api/           # axios client
│       ├── pages/         # Login / Dashboard / Documents
│       └── router/
├── docker-compose.yml
├── .env.example
└── ROADMAP.md
```

---

## 🗺 Roadmap

CloudDream Engine 当前处于 **MVP 阶段**，核心数据治理能力（多源数据汇聚、内容解析管线、知识图谱、检索增强等）正在分阶段落地。完整规划见 [ROADMAP.md](./ROADMAP.md)。

---

## 🤝 Contributing

欢迎通过 Issue 与 Pull Request 参与建设。建议先开 Issue 讨论方案，再提交实现。

---

## 📄 License

[MIT](./LICENSE) © 2026 CloudDream Engine

---

## 🏆 Hackathon

本项目为 **ATTRAX 春潮黑客松 S1** 参赛作品。
