# PipToOak — Whole-Child Play, Milestones & Real-Life Skills (Ages 1–14)

> *From tiny seed to deep-rooted oak:* an unbiased, research-backed, offline-first PWA spanning **Age 1 (12–24m) through Ages 13–14** across **10 fine-grained developmental stages** and **8 balanced whole-child domains**.

![Pip Mascot](public/images/pip-mascot.jpg)

## What’s Inside PipToOak v2.0

- **10 Granular Developmental Stages (Ages 1 → 14):**
  - **Age 1 (12–24m)**, **24–30m (Early Age 2)**, **30–36m (Late Age 2 — CDC 30-month surge!)**, **Age 3**, **Age 4**, **Age 5**, **Ages 6–7**, **Ages 8–9**, **Ages 10–12**, and **Ages 13–14**.
- **84+ Genuinely Playable Interactive Games across 13 Engines:**
  - **Living Interactive Storybook Meadow** (zero dead UI—tap every cloud, bear, duck, apple, tree, block, bird & daisy!)
  - **Touch Finger-Trace Canvas Studio** (circles, waves, zigzags & Letter P pre-writing!)
  - **60fps HTML5 Canvas Ramp & Friction Physics + Buoyancy Splash Tank**
  - **Procedural & ZPD-Adaptive Math Garden** (Big/Small → Quick-Peek Subitizing → Infinite AB/AAB/ABC/ABB Patterns → 5/10-Frames → Arrays → Fractions → Monte Carlo Probability → **30-Year Compound Interest Simulator**!)
  - **Executive Function Brain Boss**, **Story Loom & Logical Fallacies**, **Heart Garden SEL & Boundaries**, **Practical Life & First-Aid**, **Pentatonic & Polyphonic Music Atelier**, **Spatial Rotation & Eco-Park Blueprints**, and **Wiggle, Compass, Clock & Map Scale Explorer**.
- **Screen-to-World Superpowers:**
  - **Today’s 15-Min Balanced Plate** (auto-balances least-explored domain: 1 calm game + 1 off-screen quest + 1 bedtime prompt)
  - **Living Growing Oak Tree** (intrinsic botanical growth across all 8 domains—zero manipulative XP or streak shame!)
  - **Screen-Free Audio Mode** (hands-free voice games with Pocket Dim Mode for car rides, bath & dinner prep!)
  - **One-Click Printable Companion Kits & Pediatrician Well-Child Summary PDF** (Routine Cards, Montessori Chore Chart, Spend/Save/Give Labels, Backyard Nature Hunt, Spatial Tangrams & Personalized Milestone/Journal Export)
- **Family-First, COPPA-Safe, Accessible & Offline PWA:**
  - **Multi-Child Profiles** with Birthdate → Auto-Stage matching + **"Firsts" Memory Journal**
  - **Grandparent / Preschool Co-Op Weekly Focus Share** + **Local JSON Backup/Restore**
  - **Bilingual Immersion Mode** (English + Spanish, French, or Mandarin)
  - **Neurodivergent & Sensory Controls** (Reduced Motion, Low-Stimulation Palette, Lexend Dyslexia Typography, High Contrast, 2–7s Auditory Wait Buffer)
  - **Installable Offline-First PWA** (`manifest.webmanifest` + `sw.js` Service Worker caching all assets for airplane-mode tablet use!)

## Deep Research Curriculum Blueprint
Read the complete citation-backed developmental synthesis at [docs/DEEP_RESEARCH_CURRICULUM.md](docs/DEEP_RESEARCH_CURRICULUM.md).

## Run Locally

```bash
npm install
npm run dev
```

Build production offline bundle:

```bash
npm run build
```

## Deploy to Firebase (Free Spark Plan)
See **[docs/FIREBASE_DEPLOY.md](docs/FIREBASE_DEPLOY.md)** for full setup of Firebase Hosting (`piptooak.web.app`), optional Parent Auth & Firestore cross-device sync, privacy rules (`firestore.rules`), and automatic GitHub Actions deploys (`.github/workflows/firebase-hosting.yml`).

Quick manual deploy:
```bash
npx firebase-tools login
npm run deploy:firebase
```
