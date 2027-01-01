# our-memory-logbook
Our logbook

## Overview

**Our Memory Logbook** is an interactive digital memory book web application designed to preserve shared memories, stories, and milestones in a clean, keepsake-inspired format.

## Tech Stack

- **Framework**: Next.js (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Linting**: ESLint (`eslint-config-next`)
- **Runtime**: Node.js 26.x LTS & npm

## Local Installation

```bash
npm install
```

> **Windows PowerShell note**: If PowerShell's execution policy is `Restricted`, invoke `npm.cmd` and `npx.cmd` instead of `npm` and `npx`.

## Development Commands

- `npm run dev` - Start the local development server at `http://localhost:3000`
- `npm run lint` - Run ESLint checks
- `npm.cmd run typecheck` - Run TypeScript type checking
- `npm run build` - Build the production bundle
- `npm run start` - Start the production server

## Git Workflow

- `main` is the stable base branch.
- Work is developed on dedicated branches (e.g., `chore/nextjs-initialization`, `feat/...`) and merged only after verification and review.
- Never commit `.env` files, secrets, `node_modules/`, or `.next/` build artifacts.

## Future Development Roadmap

- Interactive page-turning experience
- Cinematic transitions between chapters and entries
- Personal memory collections and curated timelines
- Reusable digital journal templates
