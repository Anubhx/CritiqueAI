<p align="center"><img src="public/logo.svg" alt="CritiqueAI logo" width="80" height="80"></p>

<h1 align="center">🎯 CritiqueAI — Instant AI UX &amp; Accessibility Audit Engine</h1>

<p align="center">
  <strong>Upload a screenshot or paste a live URL — get severity-rated heuristic audits, WCAG 2.1 AA compliance checks, and concrete design fixes in seconds.</strong>
</p>

<p align="center">
  <a href="https://nextjs.org/"><img src="https://img.shields.io/badge/Next.js-14%20App%20Router-black?style=for-the-badge&logo=next.js&logoColor=white" alt="Next.js" /></a>
  <a href="https://ai.google.dev/"><img src="https://img.shields.io/badge/Google_Gemini-2.5_Flash-4285F4?style=for-the-badge&logo=google&logoColor=white" alt="Google Gemini" /></a>
  <a href="https://playwright.dev/"><img src="https://img.shields.io/badge/Playwright-Headless_Capture-2EAD33?style=for-the-badge&logo=playwright&logoColor=white" alt="Playwright" /></a>
  <a href="https://supabase.com/"><img src="https://img.shields.io/badge/Supabase-Postgres_%26_Storage-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white" alt="Supabase" /></a>
  <a href="https://threejs.org/"><img src="https://img.shields.io/badge/Three.js-R3F_Visuals-black?style=for-the-badge&logo=threedotjs&logoColor=white" alt="Three.js" /></a>
  <a href="https://tailwindcss.com/"><img src="https://img.shields.io/badge/TailwindCSS-v3.4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS" /></a>
</p>

<p align="center">
  <a href="https://critiqueaibyanubhav.vercel.app">Live Demo</a> &middot;
  <a href="#-evaluation-framework">Evaluation Criteria</a> &middot;
  <a href="#-architecture">Architecture</a> &middot;
  <a href="#-quick-start">Quick Start</a>
</p>

## Launch video

[![CritiqueAI launch video. Opens the portfolio page with the player.](media/brag.jpg)](https://anubhx.runs-on.dev/#/works/critiqueai)

Watch it on [my portfolio](https://anubhx.runs-on.dev/#/works/critiqueai) or download [media/brag.mp4](media/brag.mp4). About 20 seconds, with sound.

## Demo

<p align="center">
  <em>Recorded on a local production build with deterministic sample outputs — every tile showcases live transitions, scanner sweeps, score reveal, and interactive annotation pins.</em>
</p>

<details open>
  <summary><strong>Full Loom-style walkthrough GIF</strong> (533 KB — end-to-end flow from mode selection &rarr; URL scan &rarr; score ring &amp; pins)</summary>
  <br />
  <p align="center">
    <img src="assets/demo/critique-walkthrough.gif" alt="CritiqueAI full end-to-end Loom-style walkthrough" width="100%" />
  </p>
</details>

<table width="100%">
  <tr>
    <td width="52%" align="center" valign="top">
      <img src="assets/demo/01-hero-url-drawer.gif" alt="Global drop canvas and animated URL capture drawer" width="100%" />
      <br />
      <sub><strong>01 &middot; Global Canvas &amp; URL Capture</strong> — Drop anywhere, paste with <code>&#8984;V</code>, or enter a public URL</sub>
    </td>
    <td width="48%" align="center" valign="top">
      <img src="assets/demo/02-mode-selector.gif" alt="Interactive critique mode switcher" width="100%" />
      <br />
      <sub><strong>02 &middot; Audit Mode Selector</strong> — Spring switcher across Quick Scan, Accessibility, Mobile UX &amp; Full Audit</sub>
    </td>
  </tr>
</table>

<table width="100%">
  <tr>
    <td width="46%" align="center" valign="top">
      <img src="assets/demo/03-cinematic-scanner.gif" alt="Cinematic laser scanner loading state" width="100%" />
      <br />
      <sub><strong>03 &middot; Cinematic Scanner Reveal</strong> — Blur-out morph into the amber laser scan during capture &amp; review</sub>
    </td>
    <td width="54%" align="center" valign="top">
      <img src="assets/demo/04-score-and-pins.gif" alt="Score ring count-up animation and interactive annotated screenshot pins" width="100%" />
      <br />
      <sub><strong>04 &middot; Score Ring &amp; Annotated Pins</strong> — Count-up radial gauge paired with synchronized issue markers</sub>
    </td>
  </tr>
</table>

<table width="100%">
  <tr>
    <td width="50%" align="center" valign="top">
      <img src="assets/demo/05-pinned-anatomy.gif" alt="Below-fold sequential diagnostic pin anatomy" width="100%" />
      <br />
      <sub><strong>05 &middot; Problem Anatomy Breakdown</strong> — Sequenced callouts for contrast, CTA hierarchy, and tap targets</sub>
    </td>
    <td width="50%" align="center" valign="top">
      <img src="assets/demo/06-modes-and-faq.gif" alt="Evaluation criteria rows and expandable FAQ accordion" width="100%" />
      <br />
      <sub><strong>06 &middot; Evaluation Modes &amp; FAQ</strong> — Clear capability specs and privacy/capture boundaries</sub>
    </td>
  </tr>
</table>

---

## 📌 Overview

**CritiqueAI** bridges the gap between subjective design reviews and objective product quality standards. By combining **serverless headless browser screenshot capture** with multimodal LLM reasoning grounded in foundational Human-Computer Interaction (HCI) theory, CritiqueAI produces deep, expert-level UX audits for digital products.

---

## 🔬 Evaluation Framework

Every design evaluated by CritiqueAI is scored across 3 rigorous industry standards:

1. **Jakob Nielsen's 10 Usability Heuristics**
   - Visibility of system status, match between system and real world, user control/freedom, consistency and standards, error prevention, recognition over recall, flexibility and efficiency of use, aesthetic and minimalist design, error recovery, help and documentation.
2. **W3C Web Content Accessibility Guidelines (WCAG 2.1 AA / AAA)**
   - Contrast ratios (4.5:1 text, 3:1 graphical elements), focus ring indicators, tap target dimensions (48x48px min), form labels, and sensory accessibility.
3. **Gestalt Principles of Visual Perception**
   - Proximity, similarity, continuity, closure, figure/ground relationships, and visual hierarchy clarity.

---

## ⚡ Key Capabilities

- **Automated Live URL Rendering:** Paste any public web address — serverless Playwright with `@sparticuz/chromium-min` renders the page at desktop or mobile viewport on Vercel, while blocking private/internal network addresses.
- **Direct Screenshot Upload:** Drag-and-drop, pick, or clipboard-paste (`⌘V`) desktop or mobile UI mockups directly (PNG/JPG/WebP up to 10MB).
- **Severity-Ranked Findings:** Issues categorized into `Critical (Blocker)`, `Major`, `Minor`, and `Suggestion`.
- **Actionable Code & Design Fixes:** Concrete CSS, ARIA attributes, and layout specifications for every identified flaw.
- **Fault-Tolerant Key Rotation:** Built-in multi-key distributor for Google Gemini API to eliminate rate-limit throttling in production.
- **Persistent Shareable Audit Reports:** Stored in Supabase Postgres with signed storage URLs for team sharing and Markdown export.

---

## 🏗 Architecture

```
[ User Input: URL / Image File ]
               │
      ┌────────┴────────┐
      ▼                 ▼
[ Playwright Serverless ]   [ Direct Upload Handler ]
(Chromium Screenshot Capture)  (Supabase CDN Storage)
      └────────┬────────┘
               ▼
   [ Image Optimization Pipeline ]
               │
               ▼
[ Multi-Key Gemini 2.5 Flash Vision Agent ]
   ├── Nielsen Heuristics Scoring Module
   ├── WCAG 2.1 AA Color & A11y Analyzer
   └── Gestalt Hierarchy Assessment
               │
               ▼
   [ Structured JSON Output Schema ]
               │
               ▼
   [ Supabase DB + Shareable Report UI ]
```

---

## 🛠 Tech Stack

| Component | Technology |
| :--- | :--- |
| **Framework** | Next.js 14 (App Router, Strict TypeScript) |
| **Vision & Reasoning AI** | Google Gemini API (`gemini-2.5-flash` / Multimodal Vision) |
| **Headless Capture** | Playwright + `@sparticuz/chromium-min` (Optimized for Vercel Serverless) |
| **Database & Storage** | Supabase Postgres & Object Storage |
| **Styling & UI** | Tailwind CSS v3, Framer Motion, `@react-three/fiber` (R3F 3D effects) |
| **Linting & Code Quality** | Husky, Lint-staged, ESLint, TypeScript Strict |

---

## 🚀 Quick Start

### 1. Clone & Install
```bash
git clone https://github.com/Anubhx/CritiqueAI.git
cd CritiqueAI
npm install
```

### 2. Configure Environment
Copy `.env.example` to `.env.local`:
```env
# Google Gemini Vision Keys (round-robin rotation)
GEMINI_API_KEY_1=your_first_gemini_key
GEMINI_API_KEY_2=your_second_gemini_key

# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
```

### 3. Run Development Server
```bash
npm run dev
```

---

## 📄 License
MIT License © Anubhav Raj
