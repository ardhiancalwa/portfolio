---
title: "Lumira AI"
description: "NestJS and PostgreSQL backend serving a Python MedGemma inference pipeline for breast cancer classification, with Row-Level Security (RLS) patient isolation, JWT/DTO validation, and OpenAPI contracts."
techStack:
  - TypeScript
  - NestJS
  - Python
  - PostgreSQL
  - Supabase
  - Firebase
  - JWT
  - MedGemma
role: "Backend Developer"
year: 2025
featured: true
liveUrl: "https://lumira-breastcancer.vercel.app"
repoUrl: "https://github.com/lumira-humic/Lumira-AI_BE"
statusLabel: "Research Project"
statusIcon: "/icons/project-status/research.svg"
---

## Overview

I built the backend for Lumira AI in NestJS and PostgreSQL over Supabase to serve real-time breast cancer classification and doctor-patient chat in a 2-month research sprint. The goal was to expose a Python MedGemma inference pipeline behind authenticated APIs with strict patient-data isolation.

![Lumira AI overview](https://res.cloudinary.com/dqj2k0khn/image/upload/f_auto,q_auto,w_1280/v1778495363/Screenshot_2026-05-11_172821_odt029.png)

## Problem

<div class="project-split">
  <div class="project-split-content">
    <p>Our team had to review 40+ breast cancer papers to align on clinical requirements before writing production code, leaving tight execution time inside a 2-month deadline to integrate AI inference and enforce medical data privacy.</p>
  </div>
  <div class="project-split-media">
    <img src="https://res.cloudinary.com/dqj2k0khn/image/upload/f_auto,q_auto,w_1280/v1778495205/WhatsApp_Image_2026-05-11_at_5.25.36_PM_1_u8ug3u.jpg" alt="Lumira AI problem context" />
  </div>
</div>

## Key Decisions

<div class="project-split">
  <div class="project-split-content">
    <p>Built the core API in NestJS over Supabase and PostgreSQL with JWT authentication and Row Level Security (RLS) so patient records stay isolated at the database layer.</p>
    <p>Connected a Python inference pipeline running the MedGemma model directly to validated NestJS endpoints for real-time classification.</p>
    <p>Added Firebase endpoints for doctor-patient chat, documented contracts in OpenAPI/Swagger, and standardized GitHub Actions CI/CD workflows so teammates could test endpoints independently.</p>
  </div>
  <div class="project-split-media">
    <img src="https://res.cloudinary.com/dqj2k0khn/image/upload/f_auto,q_auto,w_1280/v1778495205/WhatsApp_Image_2026-05-11_at_5.25.36_PM_tnnzzs.jpg" alt="Lumira AI key decisions overview" />
  </div>
</div>

## Impact

- Delivered real-time MedGemma classification APIs backed by PostgreSQL schema tuning and validated NestJS boundaries within the 2-month research sprint.
- Enforced database-layer patient isolation using PostgreSQL Row Level Security (RLS), JWT authentication, and strict DTO schema validation.
- Enabled independent frontend and ML integration by publishing OpenAPI/Swagger contracts and standardized GitHub Actions CI/CD workflows.

## Lessons Learned

- Enforcing PostgreSQL Row Level Security alongside JWT tokens isolates patient records even if an API route misses a permission check.
- Locking OpenAPI/Swagger schemas before wiring the Python MedGemma pipeline prevented payload mismatches between backend and ML code during the 2-month sprint.
- Validating request payloads strictly at the NestJS boundary eliminated malformed inputs early without slowing down the inference pipeline.

## Tech Stack

<ul class="project-chip-list">
  <li class="project-chip">TypeScript</li>
  <li class="project-chip">NestJS</li>
  <li class="project-chip">Python</li>
  <li class="project-chip">PostgreSQL</li>
  <li class="project-chip">Supabase</li>
  <li class="project-chip">Firebase</li>
  <li class="project-chip">JWT</li>
  <li class="project-chip">MedGemma</li>
</ul>

## Supporting Tools

<ul class="project-tool-list">
  <li class="project-tool-chip">Swagger</li>
  <li class="project-tool-chip">OpenAPI</li>
  <li class="project-tool-chip">GitHub Actions</li>
  <li class="project-tool-chip">Postman</li>
  <li class="project-tool-chip">Git</li>
  <li class="project-tool-chip">CI/CD</li>
</ul>
