# Mind-Mend

A lightweight full-stack TypeScript app (Vite + Node/Express) providing a responsive client and a small server backend. This repository contains the client UI built with React + Vite and a Node/TypeScript server.

## Project structure

- client/ — Vite + React frontend (entry: `client/index.html`, source: `client/src`)
- server/ — Node/Express server (entry: `server/index.ts`)
- shared/ — shared types and schema
- script/, server/, other tooling files for build and dev helpers

## Prerequisites

- Node.js 18+ and npm (or pnpm)
- Git (optional)

## Install

From the project root run:

```bash
npm install
# or if you prefer pnpm
# pnpm install
```

## Development

Start the client (Vite) on port 5000:

```bash
npm run dev:client
```

Start the server (API/backend) in development:

```bash
npm run dev
```

Open http://localhost:5000 to view the client (Vite dev server).

## Build & Production

Build the project:

```bash
npm run build
```

Run the production server:

```bash
npm run start
```

## Useful scripts

- `npm run dev:client` — Start the frontend (Vite) on port 5000
- `npm run dev` — Start the server in development (tsx)
- `npm run build` — Build the project via `script/build.ts`
- `npm run start` — Run production server
- `npm run check` — TypeScript type check

## Notes

- The frontend dev server is configured to run on port `5000` by the `dev:client` script.
- If you use a monorepo tool (pnpm workspaces) you may prefer `pnpm` to manage installs.

If you'd like, I can also add a short `.env.example` or commit this README for you.
