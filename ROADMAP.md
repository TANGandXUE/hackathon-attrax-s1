# Roadmap

CloudDream Engine 当前处于 **MVP 脚手架阶段**。本路线图列出已完成、进行中、计划中的能力。

---

## ✅ Done — v0.1 (current)

- 项目脚手架（NestJS + Vue 3 + Vite）
- 全局异常过滤器与请求日志拦截器
- 健康检查端点
- 演示登录（in-memory）
- 用户与文档基础 CRUD（in-memory store）
- Docker Compose 本地编排（PostgreSQL + Redis + Backend + Frontend）

## 🚧 In Progress — v0.2

- 接入 PostgreSQL 持久化层（TypeORM 实体设计中）
- JWT 真实签发与刷新
- 文档全文索引（PostgreSQL `pg_trgm` / Elasticsearch 选型评估中）
- 前端 Pinia 状态管理与权限路由守卫

## 📋 Planned — v0.3+

- **多源数据汇聚** — 协作工具（IM、文档、邮件）数据接入适配器
- **内容解析管线** — 富文本、图片、音视频统一清洗与归一化
- **知识图谱** — 实体抽取、关系建模、图数据库（Neo4j）存储
- **检索增强生成（RAG）** — 向量检索 + 图检索混合策略
- **可观测台** — 数据流可视化与异常追溯
- **审计与权限** — 细粒度访问控制与操作审计

## 🎯 Long-term Vision

打造一套真正能为企业建立 **"数据复利"** 的 AI 数据治理基础设施——所有员工的协作数据沉淀，都能成为团队 AI 的长期记忆资产。

---

## 🤝 Contributing

任何能力都欢迎 Issue 讨论或 PR 实现。请优先认领 In Progress 阶段的任务。
