## Ledgerly — Minimal Expense Dashboard

Ledgerly is a clean, Vercel-ready Next.js dashboard that keeps personal spending visible without noise. Review your latest ledger entries, monitor category budgets, and stay ahead of upcoming commitments from a single minimalist panel.

### ✨ Features
- Responsive, glassmorphism-inspired layout tuned for dark mode
- Month selector + fuzzy search across merchants, categories, and tags
- Budget snapshot cards with live progress indicators
- Six-month spending trend visualized with lightweight CSS bars
- Upcoming payment reminders and contextual account linking copy
- Curated sample data to demo groceries, housing, dining, transport, wellness, and subscription spend

### 🚀 Getting Started
```bash
npm install
npm run dev
# visit http://localhost:3000
```

### 🧱 Tech Stack
- Next.js App Router + TypeScript
- Tailwind CSS with the new `@tailwindcss/postcss` pipeline
- Geist Sans & Mono via `next/font`

### 🛠️ Available Scripts
- `npm run dev` — start local development server
- `npm run lint` — run ESLint using Next.js defaults
- `npm run build` — create a production build
- `npm run start` — serve the production build locally

### 📦 Deploy
The app is optimized for Vercel. After a successful local build, deploy with:
```bash
vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-3e1ec853
```
