---
title: "VokaLearn Moodle"
description: "Moodle-based learning platform with custom course features and production server deployment."
techStack:
  - Moodle
  - PHP
  - MariaDB
  - MySQL
role: "Backend Developer & DevOps Engineer"
year: 2025
featured: true
liveUrl: "https://vokalearn-lms.web.id"
repoUrl: null
statusLabel: "Real Project"
statusIcon: "/icons/project-status/live.svg"
---

## Overview

I handled backend configuration and server deployment for VokaLearn, a Moodle LMS backed by MariaDB and MySQL in Docker on a VPS.

![VokaLearn Moodle overview](https://res.cloudinary.com/dqj2k0khn/image/upload/f_auto,q_auto,w_1280/v1778521240/Screenshot_2026-04-10_200623_kqy0fl.png)

## Problem

<div class="project-split">
  <div class="project-split-content">
    <p>Moodle needed custom course duration metadata and custom course page backgrounds that its default configuration did not expose.</p>
  </div>
  <div class="project-split-media">
    <img src="https://res.cloudinary.com/dqj2k0khn/image/upload/f_auto,q_auto,w_1280/v1778521240/Screenshot_2026-04-10_200008_soc0qc.png" alt="VokaLearn Moodle problem context" />
  </div>
</div>

## Key Decisions

<div class="project-split">
  <div class="project-split-content">
    <p>Configured the Moodle runtime, MariaDB/MySQL databases, and Docker-based VPS production environment.</p>
    <p>Studied Moodle's theme and plugin hooks to add custom course duration fields and background sections without breaking core platform behavior.</p>
  </div>
  <div class="project-split-media">
    <img src="https://res.cloudinary.com/dqj2k0khn/image/upload/f_auto,q_auto,w_1280/v1778521239/Screenshot_2026-04-10_193845_h6y9vu.png" alt="VokaLearn Moodle dashboard overview" />
  </div>
</div>

## Impact

- Delivered a live Moodle LMS at vokalearn-lms.web.id supporting custom course metadata and stable production hosting.

## Lessons Learned

- Extending Moodle through theme and plugin configuration hooks prevents custom edits from breaking during platform updates.
- Containerizing the LMS environment with Docker made MariaDB configuration and VPS deployment repeatable.

## Tech Stack

<ul class="project-chip-list">
  <li class="project-chip">Moodle</li>
  <li class="project-chip">PHP</li>
  <li class="project-chip">MariaDB</li>
  <li class="project-chip">MySQL</li>
</ul>

## Supporting Tools

<ul class="project-tool-list">
  <li class="project-tool-chip">Docker</li>
  <li class="project-tool-chip">VPS</li>
  <li class="project-tool-chip">Git</li>
  <li class="project-tool-chip">Moodle Plugin</li>
  <li class="project-tool-chip">Server Configuration</li>
  <li class="project-tool-chip">Production Deployment</li>
</ul>
