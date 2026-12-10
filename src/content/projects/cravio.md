---
title: "Cravio"
description: "Full-stack café QR ordering, Midtrans QRIS/cash POS, and PAID-only KDS in Next.js and PostgreSQL with Idempotency-Key deduplication, Row-Level Security (RLS), and 367 Vitest unit & integration tests."
techStack:
  - TypeScript
  - Next.js
  - PostgreSQL
  - Prisma
  - Tailwind CSS
  - Zod
  - Midtrans
  - SSE
role: "Fullstack Engineer"
year: 2026
featured: true
liveUrl: "https://craivo-theta.vercel.app/"
repoUrl: "https://github.com/ardhiancalwa/craivo"
statusLabel: "Live Pilot"
statusIcon: "/icons/project-status/live.svg"
---

## Overview

I architected and built **Cravio** as a full-stack modular monolith in Next.js 15, TypeScript, Prisma, and PostgreSQL (Neon), deployed live on Vercel (`craivo-theta.vercel.app`) for café pilot operations.

![Cravio B2B landing page deployed on Vercel](/images/projects/cravio-landing.png)

## Problem

Naive table QR ordering breaks down in live café operations: flaky mobile connections trigger duplicate submissions, shared table URLs expose other guests' orders, unverified cash tickets flood the kitchen queue, and client-side carts drift from server prices.

## Live Application Screens

**Customer Experience (Table QR Menu & 3-Step Preference Quiz):** Guests scan a table QR (`?table=01`) to browse the catalog or run a deterministic weighted-scoring quiz (_Mood → Flavor → Format_).

<div class="project-image-row">
  <img src="/images/projects/cravio-menu.png" alt="Cravio customer digital menu for Table 01 showing categories and items" />
  <img src="/images/projects/cravio-quiz.png" alt="Cravio 3-step preference curation quiz interface for Table 01" />
</div>

**Staff Operations, Catalog & Revenue Analytics:** POS cashier verification, menu and quiz-tag catalog management, and date-filtered WIB revenue reports (`19` paid QRIS/cash orders, `Rp440.000` gross/net in pilot data).

<div class="project-image-row">
  <img src="/images/projects/cravio-pos.png" alt="Cravio Cashier POS terminal showing 19 paid transactions with QRIS and cash breakdown" />
  <img src="/images/projects/cravio-admin-catalog.png" alt="Cravio Admin menu catalog management with item pricing, quiz tags, and stock toggles" />
</div>

![Cravio Admin revenue and order analytics report showing Rp440.000 across 19 paid transactions](/images/projects/cravio-admin-reports.png)

## Key Decisions

- **Modular Monolith & Transactional Safety:** Chose a single Next.js 15 + Prisma + PostgreSQL (Neon) codebase over split microservices to keep checkout writes atomic across 20+ tables, enforcing Row-Level Security (RLS), server-authoritative pricing quotes, `Idempotency-Key` request deduplication, and SHA-256 `orderSecretTokenHash` guest isolation inside database transactions.
- **Split State Machines & Kitchen Gate:** Separated `paymentStatus` from `orderStatus` with optimistic locking and SHA-512 `timingSafeEqual` Midtrans webhook verification, blocking unpaid cash or pending QRIS orders from entering the Kitchen Display System (KDS) until verified.
- **Outbox SSE & Operational Tooling:** Persisted live KDS/POS/tracker events in an `OutboxEvent` table streamed via Server-Sent Events (SSE) rather than stateful WebSockets so serverless deployments recover cleanly on reconnect; paired with deterministic quiz scoring, 58/80mm thermal receipts, and 300 DPI table QR exports.

## Impact

- Deployed live on Vercel (`craivo-theta.vercel.app`) with Neon PostgreSQL across B2B landing, table QR ordering, POS cashier, PAID-only KDS, and admin portals (logging `19` paid orders / `Rp440.000` in pilot operations).
- Verified Release Candidate RC-1 across **367 automated unit & integration tests** (43 test files), **17 UAT scenarios**, and **5/5 production smoke tests**.
- Validated **50 sequential orders** and **10 concurrent checkouts** with zero primary-key or idempotency collisions, plus **AES-256-GCM** backup/restore drills (**14.88s RTO**).
- Enforced role-based staff access (`ADMIN`, `CASHIER`, `BARISTA`) with `jose` JWT, persistent login lockouts, CSRF origin checks, and `server-only` secret isolation.

## Lessons Learned

- Modeling `paymentStatus` and `orderStatus` independently made cash-cancellation and refund accounting unambiguous without special-casing unpaid tickets in kitchen metrics.
- An `OutboxEvent`-backed SSE stream kept serverless Next.js clients consistent across browser drops and cold starts without operating a dedicated WebSocket broker.

## Tech Stack

<ul class="project-chip-list">
  <li class="project-chip">TypeScript</li>
  <li class="project-chip">Next.js</li>
  <li class="project-chip">PostgreSQL</li>
  <li class="project-chip">Prisma</li>
  <li class="project-chip">Tailwind CSS</li>
  <li class="project-chip">Zod</li>
  <li class="project-chip">Midtrans</li>
  <li class="project-chip">SSE</li>
</ul>

## Supporting Tools

<ul class="project-tool-list">
  <li class="project-tool-chip">Vitest</li>
  <li class="project-tool-chip">Jose JWT</li>
  <li class="project-tool-chip">Git</li>
  <li class="project-tool-chip">Vercel</li>
  <li class="project-tool-chip">Neon</li>
  <li class="project-tool-chip">AES-256-GCM</li>
</ul>
