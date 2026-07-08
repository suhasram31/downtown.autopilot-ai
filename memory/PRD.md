# AutoPilot AI — PRD

## Original Problem Statement
Build a hackathon-winning, investor-ready SaaS MVP called **AutoPilot AI** — "The AI Employee
for Every Small Business." Ultra-premium Apple-level UI with glassmorphism, dark/light mode,
a full 12-page sidebar, floating AI button, and Indian-first mock data (INR, Indian names).

## User Personas
- **SMB Owner** (primary) — Indian small-business owner replacing WhatsApp + Excel + billing
  + CRM with one AI chat.
- **Investor / Demo Viewer** — needs a polished, fast demo path (Demo login).

## User Choices Locked
- AI: Real LLM via **Emergent LLM Key → Claude Sonnet 4.6** (streaming SSE)
- Auth: **Emergent Google Auth** + one-click **Demo login**
- Stack: **React CRA + JavaScript** (as-is template) + FastAPI + MongoDB
- Data: **Frontend mock data** (no MongoDB CRUD for business objects)
- Scope: 6 pages production-quality (Dashboard, AI Employee, Customers, Orders, Inventory,
  Analytics), 6 pages MVP-quality (Invoices, Appointments, Payments, Marketing, Employees, Settings)

## Architecture
- **Frontend**: `/app/frontend/src/` — React 19 + Tailwind + Shadcn UI + Framer Motion + Recharts +
  Lucide. Routing via React Router 7. Auth context + Theme context.
- **Backend**: `/app/backend/server.py` — FastAPI. Endpoints:
  - `POST /api/auth/session` — Emergent OAuth session_id → httpOnly cookie
  - `POST /api/auth/demo` — one-click demo cookie
  - `GET /api/auth/me` — current user (401 if not authed)
  - `POST /api/auth/logout` — clears cookie
  - `POST /api/ai/chat` — SSE stream (Claude Sonnet 4.6, persistent messages)
  - `GET /api/ai/history` — chat history
  - `POST /api/ai/marketing` — SSE stream (marketing copy per channel)
- **DB**: MongoDB (`test_database`) — `users`, `user_sessions`, `chat_messages`
- **LLM**: emergentintegrations `LlmChat` with anthropic/claude-sonnet-4-6

## What's Implemented (2026-02-07)
- Auth: Emergent Google Auth (session flow), Demo login, protected routes, logout
- Dashboard: 8 KPI cards with sparklines + AI-actions card, Revenue/Expenses area chart,
  Sales trend line, Category pie, Inventory low-stock widget, Live activities feed, AI insights strip
- AI Employee: Full-screen "command center" chat with mesh gradient background, glass container,
  suggested prompt pills, real streaming responses (Claude Sonnet 4.6)
- Customers CRM: 10 Indian customers, search + tier filter, profile drawer with purchase history
- Orders: 24 orders, tabs (All/Pending/Completed/Cancelled), row actions dropdown
- Inventory: 12 SKUs, stats cards, category filter, add-product dialog, low/out-of-stock badges
- Analytics: 4 AI insight cards, revenue trend, forecast radial, top products, heatmap, retention line
- Invoices: 8 invoices, tabs (Paid/Pending/Overdue), professional PDF-style preview dialog
- Payments: Collected/Pending/Overdue stats, weekly bar chart, reminder actions, transactions
- Appointments: Calendar + upcoming/completed list
- Marketing: 7 channel types with real streaming AI copy generation
- Employees: 5 employees with attendance/tasks/payroll
- Settings: Business profile, dark mode, notifications, 7 automation cards
- Floating AI button: Global, pulse ring, moved to bottom-left to avoid Emergent badge

## Prioritized Backlog (Post-MVP)
- **P0**: Add Google reCAPTCHA to prevent demo abuse; add DB-backed CRUD for at least Invoices
  so the app can save real customer invoices
- **P1**: Real PDF generation for invoices (jsPDF); Stripe/Razorpay for the Payments page
- **P1**: Attendance clock-in with geolocation on Employees; Payroll export
- **P2**: WhatsApp Business Cloud API integration for real reminder sending
- **P2**: Full multi-tenant (org_id scoping) so a business can invite team members
- **P2**: Marketing kits export → PNG banners via nano banana

## Next Tasks
- Expand Payments/Marketing/Employees to full production polish
- DB-backed CRUD for Customers/Orders/Invoices (currently mocked)
- Invoice PDF download (jsPDF)
- Real Stripe/Razorpay integration on Payments
- Real WhatsApp/email reminder wiring
