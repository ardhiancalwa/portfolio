---
title: "Smart Personalized Plant Pot"
description: "FineGrow: IoT smart plant pot with a Python Flask backend, Random Forest plant-health model (91% accuracy), and Gemini voice assistant for kids."
techStack:
  - Python
  - Flask
  - C++
  - PostgreSQL
  - Gemini API
  - Scikit-Learn
  - MQTT
  - Flutter
  - Arduino
role: "Backend Developer"
year: 2026
featured: false
liveUrl: null
repoUrl: "https://github.com/finesheet/FineGrow-Core_BE"
statusLabel: "IoT & AI Prototype"
statusIcon: "/icons/project-status/hardware.svg"
---

## Overview

I built the Python Flask backend and PostgreSQL telemetry pipeline for **FineGrow**, a 4-person IoT smart plant pot pairing an ESP32 WROOM-32 sensor node and a Flutter parent-monitoring app with Scikit-Learn plant-health models and Gemini voice replies. Rather than automating watering, the pot translates soil and climate readings into RPG stats (_Health_, _Mana_, _Stamina_), OLED expressions, and spoken prompts so children care for real plants directly.

![FineGrow ESP32 hardware prototype wiring](/images/projects/finegrow-prototype.jpg)

## Problem

Excessive passive screen time disconnects children from hands-on nature care, while conventional smart pots automate watering instead of encouraging daily habits. Our 4-member team had 4 weeks alongside university coursework to collect sensor datasets, isolate electronics from soil moisture in a 3D enclosure, and build the firmware, ML models, Flask backend, and Flutter app in parallel.

## System Architecture & Data Flow

**4-Layer Architecture:** The ESP32 WROOM-32 Edge Layer samples Capacitive Soil Moisture, DHT22, BH1750 Lux, and an INMP441 I2S microphone, rendering RPG states on a 0.96" OLED and playing audio on a 1W speaker. Telemetry moves over HiveMQ MQTT while voice streams and parent controls travel over HTTPS to the Flask backend, PostgreSQL database, ML engines, and Flutter app.

![FineGrow 4-layer end-to-end system architecture diagram](/images/projects/finegrow-system-architecture.png)

Runtime operates as a 3-path closed loop:

1. **Analytics Path:** Telemetry triggers Random Forest classification and Isolation Forest neglect detection, updating _Health_, _Mana_, and _Stamina_ on the OLED and mobile dashboard (`< 3s` latency).
2. **Conversational Path:** A child's question streams to Flask, runs through Gemini Speech-to-Text, state-injected prompting, and Text-to-Speech, and plays back on the pot's speaker.
3. **Active Feedback Loop:** Watering or moving the pot to sunlight updates moisture and lux readings, triggering a happy OLED face and spoken reward.

![FineGrow 3-path sequence diagram showing analytics, conversational voice, and feedback loop](/images/projects/finegrow-sequence.png)

## Key Decisions

- **Discrete State Rules Over Raw LLM Prompts:** Built the Flask API and PostgreSQL schema to normalize raw ADC soil readings (`0-4095` to `0-100%`) and map Random Forest outputs into 7 discrete states (`NORMAL`, `THIRSTY`, `SICK`, `GLOOMY`, `SQUINT`, `HOT`, `COLD`) tied to deterministic HP/XP rules. Injecting the classified state instead of raw sensor numbers kept Gemini responses consistent and age-appropriate.
- **Audio Bandwidth & Prompt Constraints:** Downsampled INMP441 I2S captures to `16kHz` WAV (5-second cap) and restricted Gemini system prompts to 2 sentences, trading verbatim audio fidelity for faster HTTPS upload and concise spoken answers.
- **Two-Chamber Moisture Isolation:** Designed a TinkerCAD 3D enclosure (`15.00 × 20.00 × 20.00` units) separating the soil pot from a side electronics bay for the ESP32, battery, and speaker hardware.

<div class="project-image-row">
  <img src="/images/projects/finegrow-enclosure-base.jpg" alt="FineGrow TinkerCAD 3D enclosure base dimensions (15.00 x 20.00 units) with side electronics compartment" />
  <img src="/images/projects/finegrow-enclosure-height.jpg" alt="FineGrow TinkerCAD 3D enclosure height dimension (20.00 units) and front OLED display cutout" />
</div>

## Mobile & Web Monitoring UI (Simulated Demo)

To demonstrate parent monitoring and telemetry without live hardware attached, the Flutter app and Streamlit dashboard run against built-in sensor and conversation simulators:

- **Flutter Mobile App:** Live RPG stats (_Health Point_, _Mana_, _Stamina_), remote mic toggle, parent _Activity Log_, and child-plant _Education Log_ transcripts.
- **Streamlit Telemetry Dashboard:** 24-hour moisture, temperature, humidity, and light trends with manual pump override and plant mood indicators.

<div class="project-image-row-3">
  <img src="/images/projects/finegrow-mobile-dashboard.jpg" alt="Fine Grow Flutter mobile dashboard showing Health Point, Mana, and Stamina bars" />
  <img src="/images/projects/finegrow-mobile-activity.jpg" alt="Fine Grow Flutter mobile Activity Log showing watering, conversation, and temperature alerts" />
  <img src="/images/projects/finegrow-mobile-education.jpg" alt="Fine Grow Flutter mobile Education Log showing child-plant photosynthesis chat history" />
</div>

![FineGrow Streamlit telemetry monitoring dashboard](/images/projects/finegrow-streamlit-dashboard.png)

## Model Evaluation & Impact

- Reached **91.0% accuracy** across all 7 plant-health classes on an 80/20 evaluation split (`0.05s` average server inference time per sample).
- Cut Gemini voice round-trip latency from **8–10 seconds down to 3–5 seconds** via `16kHz` WAV compression, 5-second capture caps, and 2-sentence prompt constraints.
- Delivered an end-to-end 4-member prototype (AI Engineer, Software/Backend Engineer, IoT Engineer, IoT System Designer) across ESP32 firmware, Flask backend, ML models, 3D enclosure, and Flutter app within 4 weeks.

![Random Forest confusion matrix evaluation showing 91.0% accuracy across 7 plant health classes](/images/projects/finegrow-confusion-matrix.png)

## Lessons Learned

- Adding a `1000uF` decoupling capacitor across the PAM8403 audio amplifier resolved speaker voltage-drop resets that initially occurred alongside soil-sensor reads.
- Separating deterministic state classification (Random Forest) from conversational generation (Gemini) made voice behavior debuggable independently of LLM prompt tuning.

## Tech Stack

<ul class="project-chip-list">
  <li class="project-chip">Python</li>
  <li class="project-chip">Flask</li>
  <li class="project-chip">C++</li>
  <li class="project-chip">PostgreSQL</li>
  <li class="project-chip">Gemini API</li>
  <li class="project-chip">Scikit-Learn</li>
  <li class="project-chip">MQTT</li>
  <li class="project-chip">Flutter</li>
  <li class="project-chip">Arduino</li>
</ul>

## Supporting Tools

<ul class="project-tool-list">
  <li class="project-tool-chip">TinkerCAD</li>
  <li class="project-tool-chip">HiveMQ</li>
  <li class="project-tool-chip">Arduino IDE</li>
  <li class="project-tool-chip">Postman</li>
  <li class="project-tool-chip">Git</li>
  <li class="project-tool-chip">Thonny</li>
</ul>
