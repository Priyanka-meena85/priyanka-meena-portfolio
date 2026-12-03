Priyanka Meena — Portfolio
===========================

This is a single standalone HTML application (index.html) with externalized image assets
(avatar.jpg, logo.png, and project JPEG screenshots) plus an embedded PDF resume
and CI verification (.github/workflows/verify.yml) — no build step required.

DESIGN & THEME
--------------
- Visual Palette:
  * Background: #faf8fc (crisp editorial light tint)
  * Alternate Section Band: #f2edf7 (crisp alternating light tint + hairline divider)
  * Foreground: #2d2438 (deep plum/dark violet)
  * Primary: #8a5082 (signature plum/berry)
  * Primary Light / Accent Muted: #5d5078
  * Secondary: #5e79a6 (accessible slate blue)
  * Accent / Accessible Text: #ff7b89 / #c9495a (WCAG AA coral)
  * Tertiary: #7baab5 (accessible seafoam teal)
  * Card Background: #ffffff
  * Card Border: #e0d5e3

INTERACTIVE & ENGAGEMENT FEATURES ADDED
---------------------------------------
0. Dual Theme Mode (Light / Dark & System Configuration Auto-Detection):
   - Header toggle button (Sun/Moon animated icons) for 1-click theme switching.
   - Automatically adapts to the visitor's OS configuration (`prefers-color-scheme: dark/light`).
   - Remembers preference across browser reloads via `localStorage`.
   - Desktop navbar Resume CTA + manual-override "Auto" system-theme reset pill alongside Sun/Moon toggle.
   - Accessible "Skip to main content" landmark, :focus-visible outlines, 3-layer dark modal elevation (#201a2d) with subtle top-edge rim highlights, fluid clamp() typography, 01-07 mono section kickers, Person/WebSite JSON-LD structured data, and emerald live-status dot indicators.
   - Includes full dark mode palette (Midnight Obsidian Plum #0f0c15).
1. Reading & Scroll Progress Bar:
   - Dynamic 3.5px gradient line at the top of the viewport indicating scroll depth.
2. Active Navbar Scrollspy:
   - Automatically detects current section in view and highlights the active nav link pill.
3. Ambient Particle Canvas:
   - Floating interactive particle mesh in the Hero background that pauses cleanly via IntersectionObserver when scrolled off-screen.
4. Mouse-Tracking Spotlight Glow:
   - Radial illumination follows mouse movement across project, stat, experience, and contact cards.
5. Animated Number Counters (CountUp):
   - Stat figures (3 Enterprise SaaS Products, 6+ Live Deployed Apps, 3 Engineering Orgs, 50+ Pages/Day Automated) smoothly count up when scrolled into view.
6. Interactive Project Category Filtering & Flagship Showcase:
   - 6-track desktop grid showcasing 4 Highlighted Flagships in a 2x2 layout (AroClin, KaamMitra, ForgeFlow, AI Content Automation Engine) above a 3-column supporting row (RestoNexa, The Optical Hub, RentMitraa).
   - Filter buttons (All Projects, Flagships (4), Full-Stack & SaaS, AI & Automation) with balanced 2-column & 3-column grid transitions.
7. Interactive Tech Stack Highlighting:
   - Clicking any technology button/tag filters and highlights matching projects (and experience roles) with a persistent "Clear" banner.
8. Interactive Tabbed Project Architecture Modal & Flagship Live Simulators:
   - "System Architecture & Specs" opens an accessible tabbed dialog switching between Overview & Scope, hover-interactive inline SVG data-flow diagrams, Architectural Decision & Hardening notes, and an interactive Live Simulator tab (KaamMitra state-machine/IDOR guard, AroClin 5-portal RBAC switcher, ForgeFlow 8-gate QA runner, and AI Engine batch pipeline), paired with Live Demo & public GitHub source links.
9. Quick Command Palette (Ctrl+K / Cmd+K) & Interactive Open-Source GitHub Lab:
   - Navbar Search / ⌘K button opens a keyboard-navigable palette across all 7 featured apps, Top 6 curated GitHub repositories (JavaScript, HTML, TypeScript, Python), sections, and actions.
   - Interactive GitHub Explorer inside 07 · Education & Open Source supports instant language filtering and live keyword search across the Top 6 curated builds: RankForge-AI, CRM, padavo, hazard-analysis, exam-prep-platform, and FUSION.
9. Interactive Direct Contact Message Composer:
   - Accessible modal dialog allows visitors to compose inquiries with 1-click Gmail Web compose, default mail app launch, or draft clipboard copying.
10. Quick "Copy to Clipboard" with Floating Toast Notifications:
    - 1-click email copying with an animated bottom-right toast confirmation.
11. Floating Back-to-Top Button with Circular Scroll Progress:
    - Circular SVG progress ring that fills as the page is scrolled and smoothly returns to top on click.
12. Competency Tier Cards, Stack Quickbar & Recruiter Conversion Sections:
    - Proof-backed engineering competency cards paired with a scannable Core Stack Quickbar (`#skills`), integrated Production & Research Pedigree footer inside Hero (`#orgProofStrip`), About-first narrative flow (`Hero -> About -> Flagships -> Experience -> Playbook -> Skills -> Endorsements -> Education & Open Source -> Contact`), de-boxed editorial hairline Engineering Playbook with dark terminal Case Study contrast (`#playbook`), 2-column Education & CS Foundations grid (`#education`), and Role Readiness banner (`#contact`).
13. Dedicated Resume View & Frontend ATS PDF:
    - /resume view renders a clean chrome-free single resume sheet (#resumeFallbackDoc) and downloads Priyanka_Meena_Frontend_Resume.pdf (RESUME_PDF_B64) tailored to Frontend Engineering (Next.js, React, TypeScript, Tailwind CSS, Core Web Vitals, Accessibility) across Flagship & UI projects (zero grades shown).
14. Production Project Screenshots:
    - KaamMitra, The Optical Hub, AroClin, RentMitraa, ForgeFlow, and RestoNexa cards feature lazy-loaded web app screenshots (local JPEG assets) with smooth zoom hover and modal preview, alongside an inline SVG architecture diagram for AI Content Automation Engine.
15. Recommendations:
    - Feature recommendation from Karan Singh Rathore, Software Developer @ JRS Innovation, with quotation badge, date, and LinkedIn profile link.

HOW TO USE
----------
1. Open index.html directly in any browser to preview.
2. To host for free, upload index.html to:
   - GitHub Pages — push to a repository and enable Pages in Settings
   - Vercel (vercel.com) — drag & drop deploy
   - Netlify (netlify.com) — drag & drop deploy

LINKS WIRED IN
---------------
Live Portfolio: https://priyanka-meena-portfolio-xgl3.vercel.app/
LinkedIn: https://www.linkedin.com/in/priyanka-meena-012939255/
GitHub:   https://github.com/Priyanka-meena85
Flagship 01 · AroClin:                  https://arolin.vercel.app/ | https://github.com/Priyanka-meena85/aroclin
Flagship 02 · KaamMitra:                https://kaammitra-blue.vercel.app/ | https://github.com/Priyanka-meena85/kaammitra
Flagship 03 · ForgeFlow:                https://forgeflow-three-khaki.vercel.app/ | https://github.com/Priyanka-meena85/forgeflow
Flagship 04 · AI Content Automation Engine: https://github.com/Priyanka-meena85/auto-fill-json-data
RestoNexa:                              https://restrosutra-demo.vercel.app/ | https://github.com/Priyanka-meena85/restrosutra-demo
The Optical Hub:                        https://theopticalhub.vercel.app/ | https://github.com/Priyanka-meena85/THE-OPTICAL-HUB
RentMitraa:                             https://rentmitra-ruby.vercel.app/ | https://github.com/Priyanka-meena85/rentmitra
Top 6 Open-Source Repos (Interactive Explorer): RankForge-AI, CRM, padavo, hazard-analysis, exam-prep-platform, FUSION
Location: Jaipur, Rajasthan, India
Email:    Priyankameena4656@gmail.com
Footer:   Live Portfolio (https://priyanka-meena-portfolio-xgl3.vercel.app/) · Designed & Engineered by Priyanka Meena · © 2026 All rights reserved.
