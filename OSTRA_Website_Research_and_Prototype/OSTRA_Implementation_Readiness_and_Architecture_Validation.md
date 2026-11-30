# OSTRA — Implementation Readiness & Architecture Validation Report
**Document ID:** OSTRA-ARCH-VALIDATION-01  
**Project:** OSTRA — Multi-Market Charting, Technical Analysis & Simulated Trading Platform  
**Date:** November 30, 2026  
**Status:** Pre-Implementation Validation Completed — Awaiting Executive Architecture Approval  
**Target Environment:** Native Android (Kotlin + Canvas), High-Performance Web (Marketing + Full-Screen Terminal), Scalable Backend & Realtime Market Data Pipeline  
**Author:** Principal Software Architect, Senior Android Engineer, Backend Architect & Technical Product Lead  

---

## Executive Summary

This document represents the formal completion of **Stage 1 (Project Understanding)** and **Stage 2 (Architecture Validation)** for project **OSTRA**. 

Following a comprehensive, forensic inspection of the entire codebase, research reports, visual prototypes, design tokens, and newly consolidated architectural blueprints across `D:\Projects\OSTRA\OSTRA_Website_Research_and_Prototype` and `D:\Projects\OSTRA\docs`, this report establishes:
1. A complete 110-file inventory and classification across the repository.
2. An exhaustive technical validation of all documented decisions, constraints, and platform goals.
3. An audit of the existing visual prototype (`05_OSTRA_Website_Visual_Demo.html`) and the latest chart revision (`08_Chart_Workspace_Revision_Report.md` / `OSTRA-REV-08`).
4. A production-ready engineering blueprint covering Native Android (Kotlin Canvas), Web Workspace, Backend Gateway, Canonical Data Models, and Market Data Pipelines.
5. A comprehensive Risk Register and Open Decisions Gate requiring formal confirmation prior to initiating production code generation.

**Core Thesis:** OSTRA is not a generic SaaS trading dashboard. Its core value proposition and primary differentiator is **charting rendering quality, interaction smoothness, multi-market session intelligence, and data honesty**. Every engineering decision documented herein is optimized to protect chart performance and ensure that neither visual decoration nor premature architectural complexity compromises the trading experience.

---

## 1. Complete Project Inventory & Asset Catalogue

A recursive scan of `D:\Projects\OSTRA` identified **110 total files** across the primary prototype folder and documentation subdirectories. Every file has been catalogued, verified, and classified into its operational role.

### 1.1 Summary Breakdown by Extension

| File Extension | Count | Primary Roles & Context |
|---|:---:|---|
| `.png` | 63 | Visual prototype captures (14) & reference audits of TradingView / Open Market (49) |
| `.md` | 27 | Architecture reports, UI/UX specs, token definitions, competitor audits, and gap analyses |
| `.html` | 12 | Master visual prototype (`05`), mockups, wireframes gallery, and design system showcases |
| `.docx` | 3 | Consolidated Architecture Blueprint (OSTRA) + 2 OS7 agency documents |
| `.js` | 2 | Mobile prototype interaction scripts (`app.js` in current & archive-v1) |
| `.css` | 2 | Mobile prototype styling sheets (`styles.css` in current & archive-v1) |
| `.json` | 1 | Android design system token definitions (`tokens.json`) |
| **Total Files** | **110** | **Complete Project Inventory** |

### 1.2 Primary Directory Asset Catalogue (`OSTRA_Website_Research_and_Prototype`)

The primary project directory contains 22 files representing the core product research, design baseline, and consolidated architectural blueprint.

| File Name | File Type | Size | Purpose & Technical Scope | Development Relevance | Authority Status |
|---|:---:|:---:|---|---|:---:|
| `OSTRA_Product_Architecture_Design_and_Development_Blueprint.docx` | DOCX | 55.5 KB | Consolidated product architecture, design decisions, market-data feasibility, approved web direction, and chart-workspace specs. | Central engineering and product specification. | **Source of Truth** |
| `08_Chart_Workspace_Revision_Report.md` | Markdown | 12.1 KB | Document reference OSTRA-REV-08. Detailed UI revision report detailing Selected Instrument Details panel, 46px drawing toolbar, 44px right rail, top toolbar, and responsive layout. | Latest visual workspace specification for `/chart/`. | **Source of Truth** |
| `04_OSTRA_Light_Theme_Design_Tokens.md` | Markdown | 7.7 KB | Document reference OSTRA-TOKENS-04. Exact CSS variables and color matrices for Amber Dark (`#0B0B0D`) and Warm Light (`#F5F6F8`), typography, and contrast rules. | Approved design system tokens for web and Android. | **Source of Truth** |
| `03_OSTRA_Website_Sitemap.md` | Markdown | 8.8 KB | Document reference OSTRA-SITEMAP-03. Comprehensive sitemap and navigation hierarchy separating marketing portal (`/`) from full-bleed terminal (`/chart/`). | Website information architecture & route planning. | **Source of Truth** |
| `02_OSTRA_Feature_Placement_Matrix.md` | Markdown | 11.7 KB | Document reference OSTRA-FPM-02. Detailed 20-feature matrix mapping TradingView benchmarks to OSTRA locations, auth gates, and target personas. | Feature scope, priority, and screen placement. | **Source of Truth** |
| `01_TradingView_Research_Report.md` | Markdown | 16.6 KB | Document reference OSTRA-RES-TV-01. Deep-dive audit of TradingView web and mobile app (`com.tradingview.tradingviewapp`), desktop/mobile nav, themes, and feature sets. | Benchmark reference & functional baseline. | **Reference** |
| `07_Research_Gaps_and_Decisions.md` | Markdown | 5.8 KB | Document reference OSTRA-DECISIONS-07. Explicit record of features not directly accessible during research, key architectural decisions, and open approval gates. | Architecture validation & decision tracking. | **Source of Truth** |
| `05_OSTRA_Website_Visual_Demo.html` | HTML | 185.7 KB | Fully interactive single-file prototype containing public homepage, market sections, screener, interactive SVG chart workspace, modals, and dual-theme switching. | Interactive visual and UX design reference. | **Prototype (Design Reference)** |
| `06_Prototype_Screenshots/` (14 PNGs) | PNG Images | ~2.3 MB | Verified screenshots of visual demo across desktop (1600x900, 1440x900), tablet (768px), and mobile (390px) in Amber Dark and Warm Light. | Visual validation & regression benchmark. | **Reference** |

### 1.3 Documentation & UI/UX Directory Asset Catalogue (`docs/`)

The `docs/` tree contains Android-specific mobile UI/UX research, wireframes, component specifications, and studio documentation.

| File Path / Subdirectory | Files / Types | Purpose & Technical Scope | Authority Status |
|---|:---:|---|:---:|
| `docs/ui-ux/NATIVE-ANDROID-VALIDATION.md` | Markdown (8.7 KB) | Jetpack Compose translation of design system, `sp` typography scales (`fontFeatureSettings = "tnum"`), and width checks (`360dp`, `393dp`, `412dp`). | **Source of Truth (Android UI)** |
| `docs/ui-ux/OSTRA-DESIGN-REVIEW.md` | Markdown (11.5 KB) | Pre-implementation sign-off report for Android mobile app, final screen hierarchy (S01–S18), flat sheet policy, and 6 core approval gates. | **Source of Truth (Android Mobile)** |
| `docs/ui-ux/OSTRA-UI-UX-RESEARCH-AND-DESIGN-DIRECTION.md` | Markdown (24.8 KB) | Initial master mobile UI/UX specification covering Android ergonomics, color semantics, and information architecture. | **Reference / Predecessor** |
| `docs/ui-ux/reference-comparison.md` | Markdown (8.9 KB) | Comparative analysis of TradingView Mobile vs Open Market Mobile apps. | **Reference** |
| `docs/ui-ux/design-system/` | 4 files (`.json`, `.md`, `.html`) | Android design tokens (`tokens.json`), components spec, and interactive visual showcase. | **Source of Truth (Tokens)** |
| `docs/ui-ux/screen-specifications/` | 4 Markdown files | Deep specifications for core screens, chart workspace, paper trading cockpit, and IA. | **Source of Truth (Mobile Specs)** |
| `docs/ui-ux/wireframes/` | 2 files (`.md`, `.html`) | Wireframe specs and visual gallery for all 18 mobile screens. | **Prototype / Wireframe** |
| `docs/ui-ux/mockups/` | 4 HTML files | High-fidelity Android screen mockups (`screens-all-high-fidelity.html`, `chart-workspace-variations.html`, `before-after-comparison.html`). | **Prototype (Mobile Reference)** |
| `docs/ui-ux/prototype/` | 3 files (`.html`, `.js`, `.css`) | Clickable standalone mobile Android HTML/JS prototype. | **Prototype (Mobile Reference)** |
| `docs/ui-ux/archive-v1/` | 6 files (v1 baseline) | Previous iteration of mobile mockups and prototype, preserved for regression tracking. | **Obsolete / Archive** |
| `docs/ui-ux/references/open-market/` | 5 MDs + 16 PNGs | Forensic teardown of Open Market mobile app UI, navigation, and screenshots. | **Reference** |
| `docs/ui-ux/references/tradingview/` | 5 MDs + 33 PNGs | Forensic teardown of TradingView mobile app UI, navigation, and screenshots. | **Reference** |
| `docs/OS7_Three_Documents_Combined.docx` | DOCX (81.3 KB) | Combined PRD, TRD, and UI/UX for OS7 official agency website (`os7.in`). | **Ancillary (Parent Studio Context)** |
| `docs/OS7_SEO_GEO_SXO_and_Content_Asset_Combined.docx` | DOCX (63.5 KB) | SEO, GEO, and SXO strategy document for OS7 official agency website. | **Ancillary (Parent Studio Context)** |

---

## 2. Document Analysis & Cross-Validation

### 2.1 The Central Engineering Blueprint
The primary reference document, `OSTRA_Product_Architecture_Design_and_Development_Blueprint.docx` (consolidated November 30, 2026), unifies previous research into an authoritative product contract:
- **Client Strategy:** Confirmed Android-first native application alongside a dual-nature web platform (public marketing discovery portal + full-bleed `/chart/` terminal). iOS is deferred to Phase 2.
- **Rendering Mandate:** Native Android chart rendering **must** use Kotlin Canvas. Embedding WebViews or web chart wrappers inside mobile is strictly prohibited.
- **Scope Discipline:** Focus strictly on high-performance charting, market-session context, watchlists, alerts, and paper trading. Live broker order routing (Dhan, Upstox, Interactive Brokers) and algorithmic compiler engines (Pine Script equivalent) are explicitly gated for later phases.
- **Architecture Baseline:** The document provides a clean logical architecture separating client presentation, edge API, platform services, market data gateway, provider adapters, and persistence/cache tiers. It explicitly marks physical technology selections (backend framework, databases, deployment topology) as open engineering proposals.

### 2.2 Parent Studio Context (`OS7` Documents)
Analysis of `OS7_Three_Documents_Combined.docx` and `OS7_SEO_GEO_SXO_and_Content_Asset_Combined.docx` located in `docs/` clarifies that **OS7** (Navi Mumbai, India) is the parent technology studio and venture creator behind OSTRA. These documents define the digital presence of the studio itself, while confirming the modern engineering standards (Next.js, TypeScript, performance-first design, high information density) that govern OSTRA.

### 2.3 Cross-Document Consistency & Conflict Identification

| Domain / Issue | Document A | Document B | Conflict / Ambiguity Analysis | Architectural Resolution |
|---|---|---|---|---|
| **Chart Left Toolbar Width** | `02_OSTRA_Feature_Placement_Matrix.md` (`48px`) | `08_Chart_Workspace_Revision_Report.md` & Blueprint (`46px`) | Minor discrepancy in left drawing dock dimension. | **Resolved:** `46px` is the updated specification established in OSTRA-REV-08 and the Blueprint. |
| **Chart Right Rail Width** | `02_OSTRA_Feature_Placement_Matrix.md` (`48px`) | `08_Chart_Workspace_Revision_Report.md` & Blueprint (`44px`) | Earlier IA specified 48px; revised UI implementation refined rail to 44px. | **Resolved:** `44px` is the ratified width for the far-right icon rail. |
| **Paper Trading Currency Model** | `07_Research_Gaps_and_Decisions.md` (Dual Wallets vs Unified FX) | `OSTRA-DESIGN-REVIEW.md` (Separate Paper USD & Paper INR) | Whether to enforce separate virtual accounts per currency or a single base currency with dynamic FX conversion. | **Open Decision:** Recommended dual-wallet architecture (₹10,00,000 INR & $100,000 USD) to reflect distinct asset-class margin and settlement realities. |
| **Mobile Cold-Start Route** | `OSTRA-DESIGN-REVIEW.md` (Markets vs Chart) | `01_TradingView_Research_Report.md` (TradingView launches to Watchlist) | Whether the Android app opens to the Market Overview / Watchlist or directly to the last active Chart. | **Open Decision:** Recommended default to `Markets` tab with a persistent user preference toggle: *"Launch directly to last active chart"*. |
| **Web Chart Engine Technology** | `05_OSTRA_Website_Visual_Demo.html` (SVG Rendering) | Architecture Blueprint (Open Decision for Production Web) | The prototype renders simple SVG candles; production web requires a dedicated, scalable rendering engine. | **Open Decision:** Evaluated below (Custom HTML5 Canvas vs WebGL vs High-Performance Canvas Core). |

---

## 3. Product Requirements & Multi-Market Scope

### 3.1 Target User Personas & Functional Mappings

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                         OSTRA TARGET USER TAXONOMY                          │
├─────────────────┬─────────────────┬───────────────────┬─────────────────────┤
│ 1. BEGINNERS    │ 2. ACTIVE RETAIL│ 3. ADVANCED       │ 4. MARKET           │
│    & LEARNERS   │    TRADERS      │    ANALYSTS       │    RESEARCHERS      │
├─────────────────┼─────────────────┼───────────────────┼─────────────────────┤
│ • Frictionless  │ • Multi-market  │ • 14 drawing      │ • Multi-market      │
│   Search & Demo │   watchlists    │   tool categories │   screeners         │
│ • Clear Session │ • High-speed    │ • Multi-timeframe │ • Sector heatmaps   │
│   Status Badges │   timeframe nav │   indicator sync  │ • Macro economic    │
│ • Risk-Free 0-$ │ • Fast price    │ • Replay/backtest │   calendar          │
│   Paper Trading │   alerts        │   (Stage 2)       │ • Instrument stats  │
│ • Educational   │ • Responsive    │ • Complex multi-  │   & 30D volume      │
│   Foundations   │   order tickets │   point geometry  │   comparisons       │
└─────────────────┴─────────────────┴───────────────────┴─────────────────────┘
```

### 3.2 Canonical Instrument Model & Asset Classes

To prevent rewriting chart logic, indicator formulas, or drawing tools when adding new markets, OSTRA requires a **Canonical Instrument Domain Model**. Venue-specific idiosyncrasies are normalized at ingestion:

```json
{
  "instrument_id": "NSE:RELIANCE",
  "symbol": "RELIANCE",
  "display_name": "Reliance Industries Ltd",
  "asset_class": "EQUITY",
  "venue": "NSE",
  "country": "IN",
  "currency": "INR",
  "quote_currency": "INR",
  "base_currency": null,
  "tick_size": 0.05,
  "precision": 2,
  "contract_size": 1,
  "timezone": "Asia/Kolkata",
  "trading_hours": {
    "regular_open": "09:15",
    "regular_close": "15:30",
    "pre_market_open": "09:00",
    "pre_market_close": "09:08"
  },
  "session_state": "CLOSED",
  "volume_semantics": "REAL_TRADED_VOLUME",
  "is_tradable": true
}
```

#### Multi-Market Specific Constraints:
1. **Indian Equities & Indices (NSE / BSE):**
   - Trading Hours: 09:15–15:30 IST; Pre-market 09:00–09:08 IST.
   - Weekday calendar respecting Indian national and exchange holidays.
   - Precision: 2 decimals, standard tick size `0.05 INR`.
   - Distinct classification between spot non-tradable indices (`NIFTY 50`, `BANKNIFTY`) and tradable equities/derivatives (`RELIANCE`, `TCS`).
2. **US Equities (NYSE / NASDAQ):**
   - Regular Trading Hours: 09:30–16:00 EST. Extended hours (Pre-market 04:00–09:30, Post-market 16:00–20:00 EST) tracked via explicit session flags.
   - Currency: USD; Precision: 2 decimals; tick size `0.01 USD`.
3. **Cryptocurrency (Spot & Perpetuals):**
   - 24/7/365 uninterrupted session (`LIVE 24/7`).
   - Quote precision: 2 to 8 decimals (e.g. `BTCUSDT` at 2 decimals, low-value altcoins at up to 8 decimals).
   - High volume velocity, sub-second WebSocket updates.
4. **Forex & Precious Metals (Spot / CFD / OTC):**
   - 24/5 OTC trading week (Sunday 17:00 EST to Friday 17:00 EST).
   - Precision: 5 decimals for major FX pairs (e.g. `EURUSD 1.05425`), with the 5th digit rendered as a superscript pipette (`1.0542⁵`).
   - Gold (`XAUUSD`): 3 decimals (e.g. `3,652.325 USD`).
   - **Crucial Rule:** Forex volume is tick volume (quote update frequency), **never** exchange-cleared traded volume. The chart engine and volume histogram must explicitly label this `TICK VOL (OTC)`.
5. **Commodities (Energy & Metals):**
   - Continuous futures / spot contracts with roll dates and explicit expiry metadata.

### 3.3 MVP Scope & Commercial Strategy
- **Phase 1 Validation MVP:** Free access for approximately 3–4 months to validate product-market fit, chart smoothness, and user retention.
- **Initial Cohort:** Closed testing cohort of ~1,000 active users.
- **Architectural Imperative:** Build for future horizontal scalability from Day 1, but avoid over-engineering premature multi-region clustering or microservice sprawl.

---

## 4. Approved Brand & Design System

The visual identity of OSTRA is finalized and validated in `04_OSTRA_Light_Theme_Design_Tokens.md` and `docs/ui-ux/design-system/`.

### 4.1 Typography Standards
OSTRA enforces a strict, purpose-built three-tier font hierarchy:
- **Display & Brand Identity:** `Rajdhani` (SemiBold 600, Bold 700). Used for the OSTRA wordmark, major section headers, navigation tabs, ticker symbols, and status badges.
- **User Interface & Content:** `Inter` (Regular 400, Medium 500, SemiBold 600). Used for all body copy, form inputs, tooltips, dropdowns, news headlines, and dialogs.
- **Financial Telemetry & Numerals:** `Roboto Mono` (Medium 500, SemiBold 600). Enforced across all live streaming prices, OHLC readouts, percentages, chart axes, order quantities, and P&L metrics. Crucially, all numerals apply `fontFeatureSettings = "tnum"` (tabular numbers) to guarantee zero horizontal jitter as prices tick.

### 4.2 Comprehensive Dual-Theme Color Token Matrix

| CSS Token Name | Amber Dark (Nocturnal Cockpit) | Warm Light (Day Trading) | Semantic Function & WCAG Contrast |
|---|:---:|:---:|---|
| `--bg-root` | `#0B0B0D` | `#F5F6F8` | Main page canvas & chart background. |
| `--bg-secondary`| `#141416` | `#EEF0F3` | Section fills, control strips, footer. |
| `--bg-surface` | `#141416` | `#FFFFFF` | Elevated cards, sidebars, modals, watchlist rows. |
| `--bg-elevated`| `#1E1E21` | `#FFFFFF` | Inputs, dropdown menus, flyout toolbars. |
| `--bg-hover` | `rgba(255,255,255,0.05)` | `rgba(0,0,0,0.04)` | Subtle interactive row hover feedback. |
| `--border-hairline`| `#283447` | `#E2E6EB` | Crisp 1px structural dividers and panel borders. |
| `--border-subtle` | `rgba(40,52,71,0.6)` | `rgba(226,230,235,0.8)` | Input borders, inactive tabs. |
| `--text-primary` | `#F5F5F5` | `#20242B` | Headings, active tickers, live quotes (>13:1 contrast). |
| `--text-secondary`| `#A1A1AA` | `#68717D` | Labels, axis text, table headers (>5.5:1 contrast). |
| `--text-muted` | `#929AAA` | `#929AA5` | Inactive icons, timestamps, watermark labels. |
| `--color-amber` | `#F5A623` | `#C47719` | Brand accent, active states, alerts (tuned for light contrast). |
| `--color-amber-hover`| `#FFC45C`| `#A96012` | Hover/pressed state for primary amber buttons. |
| `--color-amber-bg`| `rgba(245,166,35,0.12)` | `rgba(196,119,25,0.10)` | Low-opacity pill highlight. |
| `--color-bullish`| `#22C98B` | `#16865C` | Bullish candles, positive delta, Buy CTAs (darker in light mode). |
| `--color-bullish-bg`| `rgba(34,201,139,0.12)`| `rgba(22,134,92,0.10)` | Bullish status pill fill. |
| `--color-bearish`| `#F05B68` | `#D94B50` | Bearish candles, negative delta, Sell CTAs. |
| `--color-bearish-bg`| `rgba(240,91,104,0.12)`| `rgba(217,75,80,0.10)` | Bearish status pill fill. |
| `--chart-grid` | `rgba(40,52,71,0.45)` | `rgba(226,230,235,0.75)` | Non-distracting candlestick canvas grid. |
| `--chart-crosshair`| `#929AAA` | `#68717D` | Interactive crosshair targeting lines. |

### 4.3 Brandmark Specification
The official OSTRA brandmark is a geometric hexagonal gateway with an upward precision trajectory:
- **Geometry:** Outer regular hexagon (`M12 3L20 7.5V16.5L12 21L4 16.5V7.5L12 3Z`) stroked in Primary Amber (`#F5A623` / `#C47719`), enclosing an ascending dynamic trajectory path (`M8 14L11 10.5L13.5 12.5L16.5 8.5`) stroked in Bullish Jade (`#22C98B` / `#16865C`).
- **Icon Integrity:** Never use standard emoji (🚀, 📈, 🔥) in professional trading interfaces. All icons must be unified SVGs with consistent 1.5px/2px stroke geometry.

---

## 5. Current Website Prototype Assessment

Inspection of `05_OSTRA_Website_Visual_Demo.html` (185.7 KB, 4,535 lines of combined HTML, CSS, and JS) reveals its strengths and exact technical boundaries:

### 5.1 Architectural Strengths
1. **Design System Fidelity:** Implements 50 CSS custom properties that map 1:1 to the approved Amber Dark and Warm Light tokens. Toggling theme via `data-theme` is instantaneous with zero layout shifts.
2. **Information Hierarchy:** Successfully enforces the dual-nature layout: a rich public marketing homepage (Hero, Ticker Strip, Markets Overview, Feature Bento Grid, Screener Hub, Community Ideas, Paper Trading Showcase) that transitions cleanly into a dedicated, distraction-free `/chart/` workspace.
3. **Responsive Adaptability:** Clean media-query breakpoints validated across 1600px desktop, 1440px laptop, 768px tablet, and 390px mobile viewports.
4. **Complete Screen Flow:** Demonstrates working modals for Symbol Search (`Ctrl+K`), Technical Indicators (`ƒx`), Price Alerts, Paper Order Tickets, and Settings.

### 5.2 Technical Deficiencies & Prototype Boundaries
1. **Monolithic Architecture:** A single 4,535-line file combining marketing HTML, charting markup, CSS, and 37 vanilla JavaScript functions. Unusable for production maintenance.
2. **Synthetic SVG Chart Engine:** Function `renderCandlesForSymbol()` generates 38 static SVG rectangles using deterministic sine/cosine math (`Math.sin(seed + i * 0.7) * 45`). It does not calculate dynamic time/price scales, handle panning/zooming over thousands of candles, or support dynamic timeframes.
3. **Illustrative Hardcoded Data:** All quotes, 30-day volume ratios, financial news headlines, and paper trading fills are mock literals stored in `const instrumentsData`.
4. **No State Persistence:** Watchlist reordering, drawing overlays, and paper trading balances reset upon browser reload.

### 5.3 Verdict & Refactoring Roadmap
The prototype serves as an **authoritative visual and interaction specification**. In Phase 3+, it will be decomposed into modular components:
- UI design tokens extracted into `@ostra/design-tokens`.
- Marketing pages migrated to Next.js with semantic SSR/SEO markup.
- Chart workspace migrated to a high-performance Canvas-based terminal application.

---

## 6. Chart Workspace Assessment (OSTRA-REV-08)

The latest workspace revision report, `08_Chart_Workspace_Revision_Report.md` (OSTRA-REV-08), defines the terminal layout validated in the visual demo:

```
┌────────────────────────────────────────────────────────────────────────────────────────┐
│ TOP TOOLBAR (~48px): Symbol | Timeframes (1m-W) | Style | Indicators | Alert | Trade   │
├──────────────┬──────────────────────────────────────────┬──────────────────────────────┤
│ LEFT TOOLBAR │ CENTRAL CHART CANVAS                     │ RIGHT ANALYTICAL SUITE       │
│ (~46px)      │ (High-DPI Canvas / Viewport)             │ (~320px)                     │
├──────────────┼──────────────────────────────────────────┼──────────────────────────────┤
│ • Cursor     │ • Upper-Left Overlay Telemetry Header    │ A. WATCHLIST PANE (Top)      │
│ • Trendlines │   (XAUUSD · 1D · OANDA · ● Market open)  │   • Multi-Market Symbols     │
│ • Fib/Gann   │ • Real-Time OHLC + Delta Line            │   • Last / Chg / Chg%        │
│ • Geometry   │ • One-Click BUY/SELL Dual Action Box     │   • 1-Click Sync Trigger     │
│ • Text/Brush │ • Floating Favorites Capsule             ├──────────────────────────────┤
│ • Position   │ • High-Precision Candlestick Runway      │ B. SELECTED INSTRUMENT       │
│ • Utilities  │ • Lower Dedicated Volume Histogram Pane  │    DETAILS (Bottom)          │
│   (Ruler,    │ • Right Price Scale & Active Price Marker│   • Full Name & Venue        │
│    Magnet,   │ • Bottom Date Scale & Range Presets      │   • Hero Price Telemetry     │
│    Lock)     │ • Collapsible Paper Trading Cockpit      │   • Volume vs 30D Ratio Bar  │
│              │                                          │   • Contextual News Stream   │
├──────────────┴──────────────────────────────────────────┴──────────────────────────────┤
│ FAR-RIGHT RAIL (~44px): Watchlist | Alerts | Object Tree | News | Calendar | Help      │
└────────────────────────────────────────────────────────────────────────────────────────┘
```

### 6.1 Critical Subsystem Specifications
1. **Left Drawing Toolbar (`~46px`):** Organizes 14 drawing categories into 7 compact tool groups with SVG icon triggers and flyout sub-menus: Cursor, Trend Lines, Fibonacci/Gann, Shapes/Geometry, Annotations, Risk/Reward Calculators, and Utility Modes (Ruler, Magnet, Lock, Hide, Trash).
2. **Selected Instrument Details Panel:** Located directly beneath the Watchlist in the right dock. Displays:
   - Full instrument name (`Gold Spot / U.S. Dollar`), venue (`OANDA`), and asset class (`Commodity · CFD`).
   - Large hero price (`3,652.325 USD`) with absolute and percentage deltas.
   - Live session state dot (`● Market open`, `● Market closed`, `● Market open (IST)`).
   - Volume comparison bar: current volume vs 30-day average volume with visual proportional ratio bar.
   - Real-time contextual financial news card with time-ago latency.
3. **Far-Right Navigation Rail (`~44px`):** Fixed vertical icon rail separating panel switching from data display. Clicking the active Watchlist rail icon smoothly collapses the ~320px analytical panel, expanding chart canvas width to 100%.
4. **Responsive Viewport Target Matrix:**
   - **Desktop (1600×900):** Full layout with visible drawing dock, chart canvas, analytical dock, and far-right rail.
   - **Laptop (1440×900):** Compact toolbar margins, preserved chart canvas width.
   - **Tablet (768×1024):** Analytical dock collapses into an overlay drawer; drawing tools remain accessible.
   - **Mobile (390×844):** Desktop docks removed. Primary chart canvas fills viewport (~80% height); secondary tools provided via bottom sheets and contextual floating capsules.

---

## 7. High-Level System Architecture Diagram

```mermaid
flowchart TD
    subgraph Clients["Presentation Layer (Clients)"]
        AndroidApp["Native Android App
(Kotlin + Jetpack Compose + Native Canvas)"]
        WebMarketing["Public Marketing Portal
(Next.js SSR / SEO)"]
        WebTerminal["Web Chart Terminal
(Vite/React SPA + Canvas Engine)"]
    end

    subgraph Edge["Edge & Security Layer"]
        CloudflareEdge["Cloudflare Edge / DDoS / TLS 1.3"]
        APIGateway["API Gateway & Reverse Proxy
(Rate Limiting, JWT Auth, Route Dispatch)"]
    end

    subgraph CoreServices["Logical Platform Services (Go / TypeScript)"]
        AuthService["Auth & Identity Service
(Accounts, Profiles, Device Sessions)"]
        InstrumentMaster["Instrument Master Service
(Canonical Metadata, Venues, Calendars)"]
        WorkspaceService["User Workspace Service
(Watchlists, Saved Layouts, Drawings)"]
        AlertEngine["Alert Evaluation Engine
(Condition Matching, Push Delivery)"]
        PaperTrading["Paper Trading Engine
(Order Matching, P&L, Margin Ledger)"]
        NewsCalendar["News & Calendar Service
(Aggregated Feeds, Licensing Metadata)"]
    end

    subgraph MarketDataSystem["Market Data Pipeline (Go Realtime Engine)"]
        DataGateway["Market Data Gateway
(Normalization, Subscription Demux)"]
        WSFanout["WebSocket Fan-Out Hub
(Client Topic Subscriptions, Heartbeats)"]
        CandleAggregator["Candle Aggregation & Finalization
(Tick-to-Bar, Gap Reconciliation)"]
        
        subgraph Adapters["Provider Ingestion Adapters"]
            NSEAdapter["Indian Equities Adapter
(Authorized NSE/BSE Feed)"]
            USAdapter["US Equities Adapter
(Licensed Aggregator Feed)"]
            CryptoAdapter["Crypto Adapter
(Binance / Bybit Normalized Stream)"]
            FXAdapter["Forex & Metals Adapter
(OTC Provider Stream)"]
        end
    end

    subgraph StorageLayer["Data & Persistence Layer"]
        PostgresDB[("PostgreSQL
(Users, Auth, Layouts, Paper Orders)")]
        TimescaleDB[("TimescaleDB / ClickHouse
(Historical OHLCV Bars & Ticks)")]
        RedisCluster[("Redis Cluster
(Hot Candle Cache, Pub/Sub, Session Store)")]
    end

    %% Client to Edge
    AndroidApp -->|HTTPS / WSS| CloudflareEdge
    WebMarketing -->|HTTPS| CloudflareEdge
    WebTerminal -->|HTTPS / WSS| CloudflareEdge
    CloudflareEdge --> APIGateway

    %% Edge to Services
    APIGateway -->|REST / gRPC| AuthService
    APIGateway -->|REST / gRPC| InstrumentMaster
    APIGateway -->|REST / gRPC| WorkspaceService
    APIGateway -->|REST / gRPC| AlertEngine
    APIGateway -->|REST / gRPC| PaperTrading
    APIGateway -->|REST / gRPC| NewsCalendar
    APIGateway -->|WSS Reverse Proxy| WSFanout

    %% Market Data Flow
    NSEAdapter --> DataGateway
    USAdapter --> DataGateway
    CryptoAdapter --> DataGateway
    FXAdapter --> DataGateway
    DataGateway --> CandleAggregator
    CandleAggregator -->|Publish Live Bars| RedisCluster
    CandleAggregator -->|Persist Completed Bars| TimescaleDB
    RedisCluster -->|Pub/Sub Event Bus| WSFanout
    RedisCluster -->|Price Ticks| AlertEngine
    RedisCluster -->|Price Ticks| PaperTrading
    WSFanout -->|Streaming WSS Bars| AndroidApp
    WSFanout -->|Streaming WSS Bars| WebTerminal

    %% Service Persistence
    AuthService --> PostgresDB
    InstrumentMaster --> PostgresDB
    WorkspaceService --> PostgresDB
    PaperTrading --> PostgresDB
    AlertEngine --> PostgresDB
    DataGateway -->|Fetch Historical Bars| TimescaleDB
    TimescaleDB -->|Cached Bars| RedisCluster
```

---

## 8. Recommended Production Repository Structure

To maintain strict modularity, shared domain contracts, and independent build/deployment workflows without premature microservice fragmentation, OSTRA will adopt a **Modular Monorepo** architecture:

```
ostra/
├── apps/
│   ├── android/                        # Native Android Application
│   │   ├── app/                        # Android Application Module
│   │   │   ├── src/main/java/com/ostra/
│   │   │   │   ├── core/               # Dependency Injection, Dispatchers, Base Classes
│   │   │   │   ├── data/               # Network Clients, Room Local DB, Repositories
│   │   │   │   ├── domain/             # Use Cases, Canonical Models, Trading Logic
│   │   │   │   ├── presentation/       # Jetpack Compose Screens, ViewModels, Theme
│   │   │   │   └── chart/              # NATIVE KOTLIN CANVAS CHART ENGINE
│   │   │   │       ├── canvas/         # DrawScope / Canvas Custom View Renderers
│   │   │   │       ├── coordinates/    # Time/Price <-> Screen Pixel Transforms
│   │   │   │       ├── gestures/       # Pinch-to-zoom, Pan, Crosshair, Draw Drag
│   │   │   │       ├── indicators/     # Native Mathematical Indicator Formulas
│   │   │   │       └── overlays/       # Drawing Tools Renderers (Trendline, Fib, etc.)
│   │   │   └── build.gradle.kts
│   │   └── settings.gradle.kts
│   │
│   ├── web-marketing/                  # Public Discovery & Marketing Portal (Next.js)
│   │   ├── src/
│   │   │   ├── app/                    # App Router: /, /markets, /screener, /learn
│   │   │   ├── components/             # Bento Grids, Market Cards, Ticker Strip
│   │   │   └── styles/                 # Amber Dark & Warm Light CSS Tokens
│   │   ├── package.json
│   │   └── next.config.mjs
│   │
│   └── web-terminal/                   # Full-Screen Chart Application (/chart/)
│       ├── src/
│       │   ├── components/             # TopToolbar, LeftDrawDock, RightDock, Cockpit
│       │   ├── engine/                 # Web Canvas Chart Rendering Subsystem
│       │   ├── state/                  # Chart Layout, Active Symbol, Indicator State
│       │   └── ws/                     # Realtime WebSocket Client & Gap Reconciler
│       ├── package.json
│       └── vite.config.ts
│
├── services/                           # Backend Logical Services
│   ├── gateway/                        # API Gateway, Auth Validation & Rate Limiter
│   ├── market-data/                    # Market Data Gateway & Candle Aggregator (Go)
│   │   ├── adapters/                   # NSE, US, Binance, Bybit, FX Adapters
│   │   ├── normalizer/                 # Canonical Instrument Normalization
│   │   ├── aggregator/                 # Tick-to-Candle Finalizer
│   │   └── ws/                         # High-Concurrency WebSocket Fan-Out Server
│   ├── platform-api/                   # Core REST/gRPC API Service (Go or TypeScript)
│   │   ├── auth/                       # User Auth, Profiles, Device Management
│   │   ├── instruments/                # Instrument Master Catalog & Calendars
│   │   ├── workspace/                  # Watchlists, Saved Layouts, Drawings
│   │   └── paper-trading/              # Virtual Accounts, Order Simulation, Ledgers
│   └── alert-worker/                   # Background Alert Evaluation Engine
│
├── packages/                           # Shared Cross-Platform Libraries & Contracts
│   ├── canonical-types/                # Protobuf & TypeScript/Kotlin Data Contracts
│   │   ├── instrument.proto
│   │   ├── market_data.proto
│   │   └── paper_order.proto
│   ├── design-tokens/                  # Amber Dark & Warm Light Token Definitions
│   │   ├── tokens.json
│   │   └── css/
│   └── technical-indicators/           # Standardized Mathematical Indicator Formulas
│
├── infrastructure/                     # Deployment & Environment Configuration
│   ├── docker/                         # Dockerfiles for all micro-services
│   ├── compose/                        # Local dev docker-compose (Postgres, Timescale, Redis)
│   ├── k8s/                            # Production Kubernetes Manifests / Helm Charts
│   └── terraform/                      # Cloud Resource Provisioning
│
├── docs/                               # Architectural Blueprints, Specs & API Docs
└── README.md
```

---

## 9. Backend & Database Recommendations with Trade-Offs

### 9.1 Backend Language & Framework Comparison

| Runtime / Language | Strengths | Weaknesses | Architectural Verdict for OSTRA |
|---|---|---|---|
| **Go (Golang)** | • Exceptional concurrency (goroutines) with near-zero memory footprint<br>• Sub-millisecond WebSocket fan-out handling 50k+ active connections per instance<br>• Static single-binary compilation; trivial Docker images (~15 MB)<br>• Predictable low-latency GC | • Slower initial development of complex CRUD/ORM models compared to Node/Python | **STRONGLY RECOMMENDED for Market Data Gateway, WebSocket Fan-Out, and Alert Evaluation Engine.** |
| **Node.js / TypeScript (Fastify / NestJS)** | • Unified language across web frontend and backend<br>• Rapid feature velocity for User Workspace, Watchlists, and Paper Trading<br>• Mature ecosystem for auth, Prisma ORM, and validation | • Single-threaded event loop can bottleneck on heavy numerical candle transformations or high tick fan-out without clustering | **RECOMMENDED ALTERNATIVE for Platform API / Workspace Services.** |
| **Kotlin / JVM (Ktor / Spring Boot)** | • Code sharing with native Android client domain models<br>• Robust enterprise typing and ecosystem | • Heavy memory footprint (~300–600 MB heap per instance)<br>• Slower container cold-starts | **VIABLE ALTERNATIVE, but higher infrastructure cost.** |
| **Python (FastAPI)** | • Excellent for prototyping and quantitative backtesting | • Unsuitable for high-throughput sub-second WebSocket streaming due to GIL and memory limits | **NOT RECOMMENDED for Core Streaming; reserved for Stage 2 Quantitative Backtester.** |

**Architectural Recommendation:**  
A pragmatic two-service backend architecture:
1. **`market-data-service` in Go:** Handles external provider ingestion, tick-to-candle normalization, in-memory candle buffers, and high-concurrency client WebSocket distribution.
2. **`platform-api-service` in Go or TypeScript (Fastify):** Handles user accounts, JWT sessions, watchlists, saved layouts, alerts management, and the paper trading simulation ledger.

### 9.2 Database & Caching Topology

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                          OSTRA DATA STORAGE TOPOLOGY                        │
├──────────────────────┬────────────────────────┬─────────────────────────────┤
│ 1. POSTGRESQL (v16+) │ 2. TIMESCALEDB EXT     │ 3. REDIS CLUSTER (v7+)      │
│    Transactional Core│    Time-Series Engine  │    Hot Cache & Pub/Sub      │
├──────────────────────┼────────────────────────┼─────────────────────────────┤
│ • User Accounts      │ • Hypertable: `candles`│ • Latest 500 candles per    │
│ • Watchlists & Rows  │ • Compression: 90%+    │   symbol & timeframe        │
│ • Saved Chart Layouts│   after 7 days         │ • WebSocket pub/sub fan-out │
│ • Drawing Geometries │ • Continuous Aggregates│ • User session token cache  │
│ • Active Alerts      │   (1m -> 5m -> 1h -> 1D│ • Rate-limiting counters    │
│ • Paper Orders & PnL │ • Fast range queries   │ • Instrument master lookup  │
└──────────────────────┴────────────────────────┴─────────────────────────────┘
```

#### Why TimescaleDB over Plain Postgres or ClickHouse?
- **TimescaleDB** is an extension on PostgreSQL. It gives OSTRA specialized time-series hypertables, automatic chunk partitioning by time, continuous downsampling aggregates (e.g. automatically rolling 1m candles into 5m, 1h, and 1D bars), and 90%+ columnar compression, while allowing direct SQL `JOIN`s against user watchlists and instruments in the same database engine.
- **ClickHouse** is an extraordinary OLAP engine for billions of ticks, but introduces operational overhead (separate cluster, specialized schema design, lack of transactional ACID guarantees for user data) that is unnecessary for MVP scale (1,000 to 50,000 users). ClickHouse is preserved as a future migration path if raw institutional tick archives are introduced.

---

## 10. Android Architecture & Performance Strategy

### 10.1 Native Android Layering Model
Following `docs/ui-ux/NATIVE-ANDROID-VALIDATION.md`, OSTRA Android enforces strict Clean Architecture:

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ PRESENTATION LAYER (Jetpack Compose + Material 3)                          │
│ Screens (S01–S18) • ViewModels • MVI StateFlow • Single-Level Sheet System │
├─────────────────────────────────────────────────────────────────────────────┤
│ CHART ENGINE SUBSYSTEM (Kotlin Canvas Native Renderer)                      │
│ Canvas DrawScope • Coordinate Transforms • Gesture Priority • LOD Pipeline │
├─────────────────────────────────────────────────────────────────────────────┤
│ DOMAIN LAYER (Pure Kotlin)                                                  │
│ Use Cases • Canonical Instrument Rules • Indicator Math • Trading Engine   │
├─────────────────────────────────────────────────────────────────────────────┤
│ DATA LAYER (Repositories & Network)                                         │
│ Room Local DB • Ktor / OkHttp WebSocket • Protobuf Deserialization • Cache │
└─────────────────────────────────────────────────────────────────────────────┘
```

### 10.2 Kotlin Canvas Chart Rendering Pipeline
The chart renderer is an independent, testable Kotlin subsystem that decouples numerical calculations from pixel painting:

1. **Coordinate Transformation Engine (`ChartViewport`):**
   - Transforms `(Timestamp, Price)` data coordinates to `(X, Y)` screen pixels via stable linear projection formulas:
     $$X = 	ext{paddingLeft} + rac{T - T_{\min}}{T_{\max} - T_{\min}} \cdot 	ext{canvasWidth}$$
     $$Y = 	ext{paddingTop} + rac{P_{\max} - P}{P_{\max} - P_{\min}} \cdot 	ext{canvasHeight}$$
   - When panning horizontally, only the timestamp range $(T_{\min}, T_{\max})$ shifts; the price scale auto-fits $(P_{\min}, P_{\max})$ dynamically based on the highest high and lowest low of visible bars (with a 5% margin buffer).
2. **Candle Decimation & Level-of-Detail (LOD):**
   - Renders only the candles within the visible screen window plus a 20% prefetch buffer on left and right.
   - When zoomed out showing >300 bars on a mobile screen, switches from full body+wick rendering to a simplified line/bar mode to eliminate sub-pixel overdraw.
3. **Gesture Arbitration Hierarchy:**
   To eliminate touch conflicts on mobile, gestures are processed in strict priority order:
   - **Priority 1 (Long-Press):** Activates Crosshair HUD, locking vertical/horizontal dashed guidelines and displaying the dynamic OHLC header readout.
   - **Priority 2 (Two-Finger Pinch):** Scales time scale $(T_{\max} - T_{\min})$ horizontally.
   - **Priority 3 (One-Finger Drag on Canvas):** Pans history horizontally; requests pagination backfill when approaching left buffer.
   - **Priority 4 (One-Finger Drag on Right Price Axis):** Scales vertical price range independently (manual scale override), displaying the `Auto (A)` reset button.
   - **Priority 5 (Tap on Drawing Handle):** Selects drawing object for vertex editing.
4. **Zero-Allocation Render Loop:**
   - Pre-allocates `Path` and `Paint` objects outside the draw loop. Avoids object instantiation inside `onDraw` / `DrawScope` to guarantee consistent 60/120 FPS without garbage collection stutter.

### 10.3 App Size & Performance Budget (<20–30 MB Target)
- **APK Optimization:** R8 full-mode code shrinking, resource shrinking, ProGuard optimization.
- **Asset Discipline:** All iconography bundled strictly as Android Vector Drawables (`VectorDrawable`). Zero raster PNGs in the APK.
- **Font Strategy:** System downloadable fonts or bundled minimal WOFF2/TTF subsets (`Rajdhani`, `Inter`, `Roboto Mono`).
- **Dependency Guardrail:** Prohibit heavyweight third-party charting libraries, analytics bloat, or redundant networking stacks. Use idiomatic Ktor/OkHttp and Kotlinx.serialization.

---

## 11. Web Architecture

### 11.1 Architectural Separation: Public Portal vs. Chart Terminal
As established in TradingView research and OSTRA IA, the web platform maintains a strict boundary:

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                           OSTRA WEB SEPARATION                              │
├──────────────────────────────────────┬──────────────────────────────────────┤
│ 1. PUBLIC MARKETING WEBSITE          │ 2. SUPERCHARTS TERMINAL WORKSPACE    │
│    Route: /, /markets, /screener     │    Route: /chart/ (or /app/)         │
├──────────────────────────────────────┼──────────────────────────────────────┤
│ • Next.js App Router (SSR & SSG)     │ • Vite + React Client SPA            │
│ • Full Marketing Header & Mega-Menus │ • Zero Marketing Header / No Chrome  │
│ • SEO-Optimized Semantic Markup      │ • 100vh / 100vw Full-Bleed Terminal  │
│ • Dynamic Social Cards & Discovery   │ • High-Performance HTML5 Canvas     │
│ • Frictionless "Launch Terminal" CTA │ • Persistent WebSocket Pipeline      │
└──────────────────────────────────────┴──────────────────────────────────────┘
```

### 11.2 Web Chart Engine Evaluation & Recommendation
In the visual prototype (`05`), chart candles are rendered via simple SVG elements. For production web, SVG fails at high candle counts (>500 nodes cause DOM thrashing and frame drops).

**Evaluation of Production Options:**
1. **Option A: Custom HTML5 Canvas Web Engine**
   - *Pros:* Complete control over drawing tools, telemetry, and exact visual match with native Android Canvas.
   - *Cons:* High engineering effort to implement smooth pan, pinch, scales, crosshair, and 14 drawing categories from scratch.
2. **Option B: WebGL-Accelerated Engine (PixiJS / Custom Shaders)**
   - *Pros:* Ultimate rendering throughput (100,000+ points at 120 FPS).
   - *Cons:* Massive overkill for financial candlestick analysis; complex text rendering on price/time axes.
3. **Option C (RECOMMENDED): High-Performance Canvas Engine Core (Lightweight-Charts Architecture or Custom Canvas Core)**
   - *Rationale:* Build a dedicated Canvas-based chart subsystem where numerical projection and viewport logic match Android Canvas math, while canvas draw primitives execute natively in HTML5 2D Canvas. This provides 60+ FPS pan/zoom, sub-millisecond redraws, and full ownership of OSTRA's Amber Dark / Warm Light tokens and custom drawing tools.

---

## 12. Market-Data Architecture & Pipeline

### 12.1 End-to-End Data Flow

```
[External Provider Feed] 
       │ (Tick or Raw Bar)
       ▼
[Provider Ingestion Adapter] ──► Normalizes to OSTRA Canonical Event
       │
       ▼
[Market Data Gateway] ───────► Validates OHLC consistency, timestamp & sequence
       │
       ├─────────────────────────────────────────┐
       ▼                                         ▼
[TimescaleDB Engine]                     [Redis Pub/Sub Bus]
(Persists completed candles)                     │
                                                 ├──────────────────────┐
                                                 ▼                      ▼
                                        [WS Fan-Out Hub]        [Engine Workers]
                                                 │              (Alerts, Paper Trading)
                                                 ▼
                                        [Connected Clients]
                                        (Android & Web Terminal)
```

### 12.2 Realtime WebSocket Lifecycle & Reconnection
1. **Subscription Multiplexing:** Clients open a single persistent WebSocket connection (`wss://stream.ostra.trade/v1/ws`). Instruments and timeframes are subscribed dynamically via JSON-RPC payloads:
   `{"action": "subscribe", "topic": "candles:1m", "instrument": "NSE:RELIANCE"}`.
2. **Candle Completion State Machine (`is_final`):**
   - Incoming ticks update the active in-flight candle (`is_final = false`).
   - When the interval boundary passes (e.g. 09:16:00.000 for a 1-minute bar), the completed candle is emitted with `is_final = true` and committed to TimescaleDB.
3. **Reconnection & Gap Reconciliation:**
   - On network drop, the client reconnects using exponential jittered backoff (500ms, 1s, 2s, 4s, max 10s).
   - Upon reconnect, client inspects the timestamp of its last received candle:
     `GET /v1/market-data/candles?instrument=NSE:RELIANCE&timeframe=1m&since=1732958400`
   - Gateway serves missed historical bars; client splices the gap before resuming live streaming.
4. **Honest Data State Indicators:** Every instrument displays its authentic status:
   - `● LIVE (IST)`: Market actively open during regular trading hours.
   - `● LIVE 24/7`: Uninterrupted cryptocurrency trading.
   - `● INDICATIVE OTC`: Forex & Gold OTC feed with tick volume explicit.
   - `● CLOSED`: Venue closed; static closing price displayed.
   - `● DELAYED 15m`: When licensed feed requires delayed disclosure.
   - **Rule:** Never invent live ticks when markets are closed or disconnected.

---

## 13. Data-Provider Risks & Licensing Gates

A thorough review of the November 27, 2026 feasibility findings confirms that technical accessibility must not be confused with commercial display or redistribution rights:

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                       DATA PROVIDER RISK & LICENSING AUDIT                  │
├──────────────┬────────────────────────┬─────────────────────────────────────┤
│ PROVIDER     │ TECHNICAL FEASIBILITY  │ LICENSING STATUS & LAUNCH GATE      │
├──────────────┼────────────────────────┼─────────────────────────────────────┤
│ 1. BIQUOTE   │ • Free, no API key     │ • RED ALERT: Commercial display /   │
│   (FX/Gold)  │ • Tick stream only     │   redistribution permissions un-    │
│              │ • Shallow history      │   clear; single server / no SLA.    │
│              │ • Fragile architecture │ • GATE: Prototype ONLY. Prohibited  │
│              │                        │   for production without SLA.       │
├──────────────┼────────────────────────┼─────────────────────────────────────┤
│ 2. BINANCE   │ • Outstanding historical│ • AMBER ALERT: Standard terms       │
│   (Crypto)   │   OHLCV & WS candles   │   strictly restrict commercial      │
│              │ • Highly reliable      │   redistribution without contract.  │
│              │                        │ • GATE: Obtain written commercial   │
│              │                        │   display agreement or use licensed │
│              │                        │   institutional crypto aggregator.  │
├──────────────┼────────────────────────┼─────────────────────────────────────┤
│ 3. BYBIT     │ • Strong historical &  │ • AMBER ALERT: API terms prohibit   │
│   (Crypto)   │   realtime streams     │   unauthorized commercial feeds.    │
│              │ • Excellent speed      │ • GATE: Commercial display terms    │
│              │                        │   required prior to public launch.  │
├──────────────┼────────────────────────┼─────────────────────────────────────┤
│ 4. DUKASCOPY │ • Deep tick history    │ • RED ALERT: Scraper violates Terms │
│   (Scraper)  │ • Fragile Node scraper │   of Service; IP ban / 403 risk.    │
│              │ • Frequent WAF blocks  │ • GATE: ABSOLUTELY PROHIBITED for   │
│              │                        │   production. Commercial license req│
├──────────────┼────────────────────────┼─────────────────────────────────────┤
│ 5. INDIAN    │ • NSE / BSE equities   │ • MANDATORY REGULATORY GATE: Direct │
│   EXCHANGES  │   and F&O indices      │   exchange market-data agreements   │
│   (NSE/BSE)  │ • Crucial differentiator│   or authorized redistributors      │
│              │                        │   (TrueData / GlobalDataFeeds).     │
│              │                        │ • GATE: Verified contract mandatory.│
└──────────────┴────────────────────────┴─────────────────────────────────────┘
```

### 13.1 Production Mitigation Path
1. **Crypto Phase 1:** Utilize Binance/Bybit public WebSockets strictly for internal alpha testing; transition to licensed commercial data agreements or authorized institutional aggregators prior to public commercial release.
2. **Forex & Gold Phase 1:** Retire BiQuote in favor of institutional FX data providers (e.g., OANDA API, Finnhub, or Polygon.io FX feed) with explicit redistribution rights.
3. **Indian Markets (NSE/BSE):** Evaluate authorized redistributors (TrueData, GlobalDataFeeds) or licensed broker API streaming routes (Fyers API, Dhan Open API, Zerodha Kite Connect) with appropriate delayed/live regulatory disclosures.

---

## 14. Performance Strategy & Benchmarks

### 14.1 Target Performance Metrics

| Metric | Target SLA | Verification Method |
|---|:---:|---|
| **Android Initial Download** | `< 25 MB` (Target range 20–30 MB) | Google Play Store compressed download size audit |
| **Android Cold App Startup** | `< 1,500 ms` to interactive Markets tab | Android Vitals / Macrobenchmark cold start test |
| **Android Chart Initialization**| `< 400 ms` to first candle render | In-app trace timing from symbol select to render |
| **Chart Pan / Zoom Frame Rate** | Constant `60 FPS` (120 FPS on 120Hz displays) | Android GPU Profiler / Choreographer frame drops = 0 |
| **WebSocket Delivery Latency** | `< 50 ms` from gateway to mobile client | P99 timestamp differential on incoming candle ticks |
| **Mobile Memory Footprint** | `< 120 MB` steady-state RAM usage | Android Studio Profiler under 2-hour stress session |
| **Web Chart Interaction FPS** | Stable `60 FPS` during continuous crosshair drag | Chrome DevTools Performance recording |

### 14.2 Memory & Cache Bounding Rules
- **Candle Memory Ring Buffer:** Limit active in-memory candles to 1,000 bars per active symbol on mobile. Older historical bars are paged to Room local SQLite storage and evicted from RAM.
- **WebSocket Deduplication:** Client-side event debouncer drops intermediate ticks if rendering pipeline is currently executing a canvas draw pass, ensuring no frame drops occur during rapid market bursts.

---

## 15. Security Strategy

1. **Zero Client Secrets:** Private API keys, broker tokens, and database credentials must **never** be packaged into the Android APK or web JavaScript bundles. All external provider access is proxied through the OSTRA Backend Gateway.
2. **Authentication Architecture:** Stateless JWT access tokens (15-minute expiration) paired with secure, HTTP-only refresh tokens stored in encrypted Android Keystore (`EncryptedSharedPreferences`) and secure web cookies.
3. **Paper Trading Isolation:** The Paper Trading Engine operates inside an isolated domain layer. Its order execution service has zero network access or code references to real broker APIs, preventing accidental live order routing.
4. **API Gateway Rate Limiting:** Enforces strict token-bucket rate limits per IP and authenticated user ID (e.g. 60 requests/minute for REST queries; max 5 concurrent WebSocket connections per user account).

---

## 16. MVP Implementation Sequence

Implementation will proceed across 9 structured, milestone-gated stages:

```
[STAGE 1: Understanding & Inventory] ──► COMPLETED (This Document)
                 │
                 ▼
[STAGE 2: Architecture Validation] ───► COMPLETED (Awaiting User Sign-Off)
                 │
                 ▼ (Approval Gate)
[STAGE 3: Production Project Skeleton]
• Setup Monorepo (`apps/android`, `apps/web-terminal`, `apps/web-marketing`, `services/`)
• Establish shared types, linting, CI build pipelines, and Docker dev environment.
                 │
                 ▼
[STAGE 4: Design System Implementation]
• Package `@ostra/design-tokens` (Amber Dark & Warm Light tokens).
• Implement Jetpack Compose theme & typography (`Rajdhani`, `Inter`, `Roboto Mono`).
                 │
                 ▼
[STAGE 5: Core Chart Engine (Spike & Validation)]
• Build Native Android Kotlin Canvas engine (Viewport math, scales, candles, pan/zoom).
• Profile frame rates on real devices; validate zero-allocation rendering loop.
                 │
                 ▼
[STAGE 6: Market Data Foundation]
• Implement Canonical Instrument Master and session calendar logic.
• Build Go Market Data Gateway with Historical cache & WebSocket fan-out pipeline.
                 │
                 ▼
[STAGE 7: User Features & Chart Workspace]
• Multi-market watchlists, Selected Instrument Details panel, alerts, and drawings.
• Build 0-risk Paper Trading Cockpit (Orders, Positions, Ledger).
                 │
                 ▼
[STAGE 8: Web Experience & Public Portal]
• Deploy Next.js marketing portal and full-screen web chart terminal.
                 │
                 ▼
[STAGE 9: Testing, Benchmarking & Closed Beta (1,000 Users)]
• End-to-end stress tests, licensing verification, and closed user rollout.
```

---

## 17. Open Decisions Requiring Approval

Prior to commencing code generation in Stage 3, the following **7 strategic engineering decisions** require formal client confirmation:

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                        OPEN DECISION APPROVAL GATES                         │
├────────────────────┬────────────────────────┬───────────────────────────────┤
│ DECISION           │ CANDIDATE OPTIONS      │ ARCHITECTURAL RECOMMENDATION  │
├────────────────────┼────────────────────────┼───────────────────────────────┤
│ 1. Backend Primary │ A: Pure Go (Golang)    │ RECOMMENDATION: Pure Go for   │
│    Language        │ B: Go (Stream) + TS API│ Market Data Gateway + WS; Go  │
│                    │ C: Kotlin / Ktor       │ or Fastify TypeScript for API.│
├────────────────────┼────────────────────────┼───────────────────────────────┤
│ 2. Time-Series     │ A: TimescaleDB (PgSQL) │ RECOMMENDATION: TimescaleDB   │
│    Database        │ B: ClickHouse          │ provides seamless SQL joins,  │
│                    │ C: ScyllaDB            │ hypertables, and low dev cost.│
├────────────────────┼────────────────────────┼───────────────────────────────┤
│ 3. Web Chart       │ A: Custom HTML5 Canvas │ RECOMMENDATION: High-Perf     │
│    Engine          │ B: WebGL (PixiJS)      │ HTML5 Canvas Core with math   │
│                    │ C: High-Perf Canvas Core shared with Android Kotlin.   │
├────────────────────┼────────────────────────┼───────────────────────────────┤
│ 4. Indian Market   │ A: TrueData / GDF Feed │ RECOMMENDATION: Evaluate      │
│    Feed Provider   │ B: Fyers / Dhan Broker │ authorized redistributor for  │
│                    │ C: Delayed NSE Feed    │ production; delayed for alpha.│
├────────────────────┼────────────────────────┼───────────────────────────────┤
│ 5. Paper Trading   │ A: Separate Wallets    │ RECOMMENDATION: Separate      │
│    Currency Model  │    (₹ INR & $ USD)     │ Wallets to reflect authentic  │
│                    │ B: Unified Single FX   │ margin and currency rules.    │
├────────────────────┼────────────────────────┼───────────────────────────────┤
│ 6. Android Cold-   │ A: Markets Overview    │ RECOMMENDATION: Markets tab   │
│    Start Screen    │ B: Last Active Chart   │ default with user settings    │
│                    │                        │ toggle for direct chart launch│
├────────────────────┼────────────────────────┼───────────────────────────────┤
│ 7. Authentication  │ A: Continue as Guest   │ RECOMMENDATION: Frictionless  │
│    Gating Policy   │ B: Mandatory Sign-In   │ Guest mode with cloud-sync    │
│                    │                        │ prompts for saving layouts.   │
└────────────────────┴────────────────────────┴───────────────────────────────┘
```

---

## 18. Technical Risks & Mitigation Plan

| Risk Description | Probability | Impact | Mitigation Strategy |
|---|:---:|:---:|---|
| **1. Market Data Licensing Liability**<br>Using public exchange or crypto endpoints commercially without written rights. | High | Critical | Enforce strict licensing gates. Clearly label prototype feeds as non-commercial demo data. Secure written distributor contracts prior to public marketing. |
| **2. Mobile Chart Canvas Frame Drops**<br>Complex indicator calculations or dense drawings causing jank on mid-range Android devices. | Medium | High | Implement zero-allocation `onDraw` pipeline, pre-calculate indicators on background threads using Coroutines, and apply Level-of-Detail candle decimation. |
| **3. WebSocket Connection Stampede**<br>Thousands of clients reconnecting simultaneously at market open (e.g. 09:15 IST). | Medium | High | Implement randomized exponential reconnect jitter on all clients, Redis pub/sub cluster fan-out, and edge caching of initial snapshot bars. |
| **4. Time-Zone & Holiday Calendar Drift**<br>Candle timestamps misaligning between UTC, IST, and EST sessions. | High | Medium | Store all database timestamps strictly in UTC epoch milliseconds. Apply market-session conversion exclusively at display time based on canonical instrument metadata. |
| **5. Scope Creep Compromising Charting**<br>Attempting to build broker execution, social ideas, and Pine compilers before core charting is bulletproof. | High | High | Enforce Phase 1 MVP boundaries strictly. Gating live broker routing, social publishing, and scripting to Phase 2. |

---

## Conclusion & Next Steps

This validation confirms that project **OSTRA** is fully specified, architecturally sound, and ready for production development. 

The design reference (`05_OSTRA_Website_Visual_Demo.html`), design tokens (`04`), and workspace specifications (`08` / OSTRA-REV-08) form an airtight foundation. With your approval on the **7 Open Decisions (Section 17)**, we will proceed immediately to **Stage 3 (Production Project Structure Setup)**.
