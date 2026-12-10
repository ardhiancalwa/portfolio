---
title: "Luminova"
description: "Three-sided career platform (Job Seekers, Companies, Career Consultants) with MBTI job matching, webinars, digital portfolios, and real-time paid mentoring in Flutter, Firebase, and Supabase."
techStack:
  - Flutter
  - Dart
  - GetX
  - Firebase Auth
  - Cloud Firestore
  - Firebase RTDB
  - Cloud Functions
  - Supabase
role: "Mobile & Backend Developer"
year: 2025
featured: true
liveUrl: null
repoUrl: "https://github.com/LUMINOVA-DEV/luminova-mobile"
statusLabel: "PKM Project"
statusIcon: "/icons/project-status/academic.svg"
---

## Overview

For **Luminova**, a Program Kreativitas Mahasiswa (PKM) team project connecting **job seekers**, **hiring companies**, and **career consultants**, I built the core Flutter modules and the hybrid **Firebase + Supabase** integrations using GetX for state management and role-based routing.

<div class="project-image-row-4">
  <img src="/images/projects/luminova-dashboard.png" alt="Luminova Home dashboard with profile completion bar, quick action shortcuts, and job recommendations" />
  <img src="/images/projects/luminova-jobs.png" alt="Luminova Jobs view showing job search bar, industry and job-type filters, salary sorting, and active vacancies" />
  <img src="/images/projects/luminova-consultants.png" alt="Luminova Consultation view displaying career consultants with specialization filters, approval ratings, and per-session pricing" />
  <img src="/images/projects/luminova-notifications.png" alt="Luminova Notifications feed showing unread application review updates and new job recommendations" />
</div>

## Problem

Early-career job seekers in our PKM user group had to jump across separate tools: taking standalone personality tests without job links, maintaining static CVs elsewhere, and searching for mentors manually. Small hiring teams and independent career consultants also lacked a lightweight mobile flow to post vacancies, screen structured candidate profiles, and manage paid 1-on-1 sessions.

## Multi-Role Flows & System Architecture

At login, `NavigationBarController` reads the authenticated user's role from Firestore and `GetStorage` to mount the matching bottom-navigation stack:

- **Job Seekers (5 Tabs: Home, Jobs, Portfolio, Consultation, Notifications):** Profile completion tracking, 15-item MBTI assessment, role-matched vacancies, 4-section portfolio CRUD (Experience, Projects, Skills, Certificates), `flutter_quill` modules + YouTube webinars, multi-step applications, and paid 1-on-1 mentor booking.
- **Companies (4 Tabs: Home, Vacancies, Candidates, Notifications):** Active listing & applicant counters, 3-step job posting wizard, and structured candidate portfolio screening.
- **Career Consultants (3 Tabs: Home, Consultation, Notifications):** Expertise tags, session pricing/availability management, ratings, and real-time client chatrooms.

**Hybrid Firebase + Supabase Service Layer (My Contribution):**

- **Psychometric Matching (`MbtiEngine` & `JobRecommendationService`):** Evaluates 15 Likert-scale items across four axes (`E/I`, `N/S`, `T/F`, `J/P`, with dual-axis weighted items `Q10` and `Q15`), maps all 16 codes via `mbtiToJobCategory`, and queries matching Firestore vacancies with keyword filters.
- **Real-Time Consultation & Notifications:** Streams messages via Firebase Realtime Database (`chats/{chatRoomID}/messages`) paired with Firestore `fcmTokens` lookups and FCM v1 push alerts.
- **Cloud Triggers & Payment Gating:** Built Firebase Cloud Functions (`syncCompanyToJobs` Firestore `onUpdate` trigger and `sendEmailRequest` via Resend), Firebase App Check, and Supabase Edge Functions (`create-transaction`, `check-payment`) for Bank Virtual Account verification before unlocking consultant chats or paid modules.

## Key Decisions

- **Isolated GetX Feature Modules:** Split ~65 screens across modular GetX bindings and services (`JobServices`, `MbtiServices`, `ChatServices`, `PaymentServices`, `FCMServices`) rather than a single global store so three role flows stayed maintainable across the team.
- **Firebase + Supabase Split:** Kept structured queries in Cloud Firestore and used RTDB specifically for low-latency chat streams (avoiding Firestore snapshot overhead for chat), Cloud Functions (`syncCompanyToJobs`) to keep denormalized job reads fast, and Supabase Edge Functions for Bank VA payment checks.
- **Decoupled MBTI Mapping:** Separated Likert axis scoring from `mbtiToJobCategory` rules and recommendation copy so assessment weights could change without touching Flutter UI widgets.

## Impact

- Shipped the installable Android release `luminova-v0.0.3.apk` with our PKM team, contributing **44 commits** across the multi-role Flutter flows and cloud service layer.
- Delivered end-to-end **16-type MBTI job matching**, 4-section digital portfolios, webinar/module playback, multi-step company hiring flows, and Bank VA-gated RTDB + FCM v1 consultation chat in one codebase.
- Fixed GetX stream subscription leaks on back navigation and added pull-to-refresh synchronization across dashboards and job feeds.

## Lessons Learned

- Denormalizing company `website` and `industry` into job documents made feed queries fast, but required the `syncCompanyToJobs` `onUpdate` Cloud Function so profile edits wouldn't leave stale listings behind.
- Explicitly canceling Firestore and RTDB stream subscriptions during GetX controller disposal was essential to stop duplicate listeners from freezing nested multi-role routes.

## Tech Stack

<ul class="project-chip-list">
  <li class="project-chip">Flutter</li>
  <li class="project-chip">Dart</li>
  <li class="project-chip">GetX</li>
  <li class="project-chip">Firebase Auth</li>
  <li class="project-chip">Cloud Firestore</li>
  <li class="project-chip">Firebase RTDB</li>
  <li class="project-chip">Cloud Functions</li>
  <li class="project-chip">Supabase</li>
</ul>

## Supporting Tools

<ul class="project-tool-list">
  <li class="project-tool-chip">FCM v1</li>
  <li class="project-tool-chip">Resend</li>
  <li class="project-tool-chip">Firebase App Check</li>
  <li class="project-tool-chip">Flutter Quill</li>
  <li class="project-tool-chip">Git</li>
  <li class="project-tool-chip">GitHub</li>
  <li class="project-tool-chip">Android APK</li>
</ul>
