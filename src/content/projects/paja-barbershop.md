---
title: "Paja Barbershop"
description: "Production barbershop reservation backend in Express.js and MySQL."
techStack:
  - JavaScript
  - Node.js
  - Express.js
  - MySQL
role: "Backend Engineer"
year: 2024
featured: true
liveUrl: null
repoUrl: "https://github.com/ardhiancalwa/Backend-Paja"
statusLabel: "Real Project"
statusIcon: "/icons/project-status/live.svg"
---

## Overview

I built the reservation backend for Paja Barbershop in Express.js and MySQL and deployed it to DomaiNesia cPanel. The goal was to prevent overlapping appointments and give the client a stable booking system.

![Paja Barbershop overview](https://res.cloudinary.com/dqj2k0khn/image/upload/f_auto,q_auto,w_1280/v1778496476/Screenshot_2026-04-10_184217_fkovlx.png)

## Problem

As my first client project, I initially overengineered non-essential features instead of shipping the core booking flow first, which pushed the timeline past 6 months.

## Key Decisions

<div class="project-split">
  <div class="project-split-content">
    <p>Implemented overlap-detection scheduling logic in Express.js and MySQL to block conflicting time slots.</p>
    <p>Refactored routes into feature-based modules and documented every endpoint in Postman collections for future maintenance.</p>
    <p>Dropped secondary features to prioritize production deployment on DomaiNesia cPanel Linux hosting.</p>
  </div>
  <div class="project-split-media">
    <img src="https://res.cloudinary.com/dqj2k0khn/image/upload/f_auto,q_auto,w_1280/v1778496475/Screenshot_2026-04-10_184436_le8vst.png" alt="Paja Barbershop key decisions overview" />
  </div>
</div>

## Impact

- Delivered a maintainable feature-based Express.js API backed by Postman test collections.

## Lessons Learned

- Writing SQL overlap checks at booking time is simpler and safer than tracking appointment states in application memory.
- Shipping the core reservation flow to cPanel first, instead of building secondary admin features up front, prevented further scope creep after month 6.
- Grouping Express.js routes by feature kept schema updates isolated when client booking rules changed.

## Tech Stack

<ul class="project-chip-list">
  <li class="project-chip">JavaScript</li>
  <li class="project-chip">Node.js</li>
  <li class="project-chip">Express.js</li>
  <li class="project-chip">MySQL</li>
</ul>

## Supporting Tools

<ul class="project-tool-list">
  <li class="project-tool-chip">Postman</li>
  <li class="project-tool-chip">Git</li>
  <li class="project-tool-chip">cPanel</li>
  <li class="project-tool-chip">DomaiNesia</li>
  <li class="project-tool-chip">Linux</li>
</ul>
