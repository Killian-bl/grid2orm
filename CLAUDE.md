# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a React Router v7 application with server-side rendering (SSR), built with TypeScript, Vite, and TailwindCSS. The project uses a file-based routing system where routes are explicitly configured in `app/routes.ts`.

## Essential Commands

```bash
# Development server with HMR at http://localhost:5173
npm run dev

# Type checking (generates types and runs tsc)
npm run typecheck

# Production build (outputs to build/client and build/server)
npm run build

# Run production server
npm start
```

## Architecture

### Routing System
- Routes are explicitly defined in `app/routes.ts` using `@react-router/dev/routes` helpers
- Route files live in `app/routes/` directory
- Each route gets auto-generated types in `app/routes/+types/[route-name].ts` during development
- Route components can export: `default` (component), `meta`, `links`, `loader`, `action`, `headers`, `handle`

### Application Structure
- `app/root.tsx` - Root layout with `Layout` component and global `ErrorBoundary`
- `app/routes.ts` - Route configuration file
- `app/routes/` - Route component files
- `app/welcome/` - Reusable components
- `public/` - Static assets served directly
- Path alias `~/` maps to `app/` directory (configured in tsconfig.json)

### Configuration Files
- `react-router.config.ts` - React Router configuration (SSR enabled by default)
- `vite.config.ts` - Vite bundler configuration with plugins for React Router, TailwindCSS, and tsconfig paths
- `tsconfig.json` - TypeScript config with strict mode, includes `.react-router/types` for generated types

### Type Generation
- React Router auto-generates route types during `npm run dev` or `npm run typecheck`
- Generated types are in `.react-router/types/**/*` and imported via `+types/[route-name]`
- Always run `npm run typecheck` after modifying routes to regenerate types

### Build Output
Production builds create:
- `build/client/` - Static assets for client-side
- `build/server/` - Server-side rendering code
