# CLAUDE.md

本文件为 Claude Code（claude.ai/code）在此仓库中工作时提供指导。

## 项目概述

一个最小化的 Node.js Express API 服务器，包含单个 `/hello` 端点。

## 常用命令

```bash
npm start          # 启动服务器，地址 http://localhost:3000
npm test           # 占位命令（尚未配置测试）
```

## 架构

- `app.js` — 单文件 Express 服务器（端口 3000，CommonJS）。所有路由和逻辑均在此文件中。
- Express v5.x，使用 `require` 语法（`type: "commonjs"`）。
