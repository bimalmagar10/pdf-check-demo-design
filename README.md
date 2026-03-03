# start-ui-web

Frontend-focused TanStack Start project with UI components, auth flows, and Zustand state support.

## Requirements

- Node.js >= 22
- npm

## Installation

```bash
cp .env.example .env
npm install
```

## Run

```bash
npm run dev
```

## Build

```bash
npm run build
npm run start
```

## Notes

- Docker, Storybook, Prisma, and Playwright/e2e setup were removed from this codebase.
- This cleanup is phase 1. Next step is frontend-only auth refactor with a demo login (`admin@admin.com`).
