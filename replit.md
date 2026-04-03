# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Artifacts

### Scene Editor (`artifacts/scene-editor`)
- React + Vite app at `/`
- Dark neon cyberpunk UI in Brazilian Portuguese
- Two screens: Estúdio (SceneEditor) and Escrever (ScriptGenerator)
- AI-powered script generation via `/api/scripts/generate` using OpenAI gpt-5.2
- Veo 3 loading animation + success overlay on the SceneEditor screen

### API Server (`artifacts/api-server`)
- Express 5 server at `/api`
- `POST /api/scripts/generate` — generates a video script with a 2-second hook using OpenAI
- Uses `@workspace/integrations-openai-ai-server` for AI access (Replit AI Integrations, no user key needed)

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
