---
title: "ARSIPEL"
description: "Inventory system for military asset tracking in Laravel and MySQL."
techStack:
  - PHP
  - Laravel
  - MySQL
role: "Backend Engineer"
year: 2025
featured: true
liveUrl: null
repoUrl: null
statusLabel: "Real Project"
statusIcon: "/icons/project-status/live.svg"
---

## Overview

I built ARSIPEL in Laravel and MySQL so military personnel can record stored assets, track stock additions or reductions, and receive scheduled stock alerts. The goal was to replace manual stock checks with validated API flows and automated cronjob notifications.

![ARSIPEL overview](https://res.cloudinary.com/dqj2k0khn/image/upload/f_auto,q_auto,w_1280/v1778520873/Screenshot_2026-04-10_193410_zjnsfs.png)

## Problem

<div class="project-split">
  <div class="project-split-content">
    <p>The main bottleneck was implementing scheduled cronjobs in production for the first time so stock additions and reductions triggered alerts without duplicate or missed runs.</p>
  </div>
  <div class="project-split-media">
    <img src="https://res.cloudinary.com/dqj2k0khn/image/upload/f_auto,q_auto,w_1280/v1778520872/Screenshot_2026-04-10_191832_qm9om6.png" alt="ARSIPEL problem context" />
  </div>
</div>

## Key Decisions

<div class="project-split">
  <div class="project-split-content">
    <p>Built modular Laravel controllers and MySQL schemas covering authentication, role-based access, inventory movements, and alert triggers.</p>
    <p>Added strict form validation and standardized API error responses documented with OpenAPI to prevent malformed stock updates.</p>
    <p>Researched and configured production cronjobs on a Hostinger VPS so background stock-change checks execute on schedule.</p>
  </div>
  <div class="project-split-media">
    <img src="https://res.cloudinary.com/dqj2k0khn/image/upload/f_auto,q_auto,w_1280/v1778520795/WhatsApp_Image_2026-05-11_at_5.44.09_PM_opbj48.jpg" alt="ARSIPEL key decisions overview" />
  </div>
</div>

## Impact

- Deployed and ran the system in production on a Hostinger VPS.

## Lessons Learned

- Testing Laravel cronjobs against staging stock mutations before enabling them on the Hostinger VPS prevented duplicate alert runs.
- Centralizing request validation and error schemas in Laravel Form Requests kept inventory stock counts consistent across endpoints.
- Separating stock-movement logging from notification scheduling made background job failures easy to debug without touching inventory records.

## Tech Stack

<ul class="project-chip-list">
  <li class="project-chip">PHP</li>
  <li class="project-chip">Laravel</li>
  <li class="project-chip">MySQL</li>
</ul>

## Supporting Tools

<ul class="project-tool-list">
  <li class="project-tool-chip">Postman</li>
  <li class="project-tool-chip">Git</li>
  <li class="project-tool-chip">VPS</li>
  <li class="project-tool-chip">Hostinger</li>
  <li class="project-tool-chip">Cronjob</li>
  <li class="project-tool-chip">OpenAPI</li>
</ul>
