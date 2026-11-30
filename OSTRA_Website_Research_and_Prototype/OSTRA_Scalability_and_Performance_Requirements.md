# OSTRA — Scalability Modeling, Performance Engineering & Infrastructure Cost Blueprint

**Document ID:** OSTRA-RES-SCALE-07  
**Target:** OSTRA Multi-Market Trading, Technical Analysis & Simulated Execution Platform  
**Date:** November 30, 2026  
**Status:** Comprehensive Performance Profiling & Capacity Planning Blueprint  
**Author:** Principal Infrastructure Architect, Mobile Performance Lead & Systems Engineer  

---

## 1. Executive Summary & Performance Targets

Performance is an explicit product feature of OSTRA, not a secondary polish task. 

Traders abandon charting applications that suffer from laggy crosshair movements, dropped frames during pinch-to-zoom, delayed WebSocket price feeds, or bloated app sizes. OSTRA establishes **hard, measurable performance budgets**:
- **Android Initial Download:** **$< 25 	ext{ MB}$** (Target range 20–30 MB).
- **Chart Canvas Rendering:** **Consistent 60 FPS** (120 FPS on high-refresh displays) with zero frame drops during active pan/zoom.
- **WebSocket Price Latency:** **$< 50 	ext{ ms}$** from edge gateway to client screen.
- **Backend Infrastructure Efficiency:** 1,000 concurrent users supported on an entry-level host ($40–$80/mo) with $>80\%$ system headroom.

---

## 2. Staged Workload & Traffic Modeling

To avoid guessing hardware capacity, workloads are modeled quantitatively across the four evolutionary stages of OSTRA:

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                      OSTRA PLATFORM WORKLOAD EVOLUTION                      │
├──────────────────────┬──────────────┬──────────────┬──────────────┬─────────┤
│ METRIC               │ STAGE A: DEV │ STAGE B: BETA│ STAGE C: PUB │ STAGE D:│
│                      │ & ALPHA      │ (1,000 USERS)│ (10k USERS)  │ SCALE   │
├──────────────────────┼──────────────┼──────────────┼──────────────┼─────────┤
│ Registered Users     │ 50           │ 1,000        │ 10,000       │ 50,000+ │
│ Daily Active (DAU)   │ 20           │ 400          │ 4,000        │ 20,000  │
│ Peak Concurrent (PCU)│ 10           │ 250 (1k max) │ 2,500        │ 10,000  │
│ Active WS Sockets    │ 15           │ 1,000        │ 3,000        │ 12,000  │
│ Ticks Ingested / sec │ 50           │ 400          │ 1,500        │ 5,000   │
│ Outbound WS Msgs/sec │ 50           │ 5,000        │ 20,000       │ 75,000  │
│ REST API Req / sec   │ 5            │ 67 (300 max) │ 400          │ 1,500   │
│ DB Transactions / sec│ 2            │ 50           │ 250          │ 1,000   │
│ Network Egress (Peak)│ 2 Mbps       │ 25 Mbps      │ 120 Mbps     │ 500 Mbps│
└──────────────────────┴──────────────┴──────────────┴──────────────┴─────────┘
```

### 2.1 The 1,000-User Closed Beta Workload Profile (Stage B Baseline)
- **Concurrent Connections:** 1,000 simultaneous clients connected via WebSocket.
- **Inbound Data Ingestion:** 200 tracked instruments receiving an average of 2 ticks/sec = **400 ticks/sec**.
- **Outbound Streaming:** Throttled to 1 quote/sec for watchlists and 4 updates/sec for active charts = **5,000 messages/sec**.
- **REST Traffic:** 67 requests/sec average, peaking at 300 requests/sec during 09:15 market open.
- **Cache Hit Ratio:** Target **$> 90\%$ cache hit rate in Redis** for hot historical candles (latest 500 bars per active symbol), leaving only ~10% of queries hitting TimescaleDB.

---

## 3. Staged Infrastructure Sizing & Cost Projections

Transparent cost modeling based on verified cloud infrastructure pricing (Hetzner Cloud / DigitalOcean / AWS):

### 3.1 Stage A: Development & Closed Alpha (Months 1–2)
- **Architecture:** Single-host containerized deployment (`docker-compose`).
- **Hardware:** 1x VPS (4 vCPU, 8 GB RAM, 80 GB NVMe SSD). e.g. Hetzner CPX31 ($16/mo) or DigitalOcean ($48/mo).
- **Workload Capacity:** Handles up to 200 concurrent users.
- **Estimated Monthly Cost:** **$20 – $50 / month**.

### 3.2 Stage B: Closed Beta — 1,000 Users (Months 3–6)
- **Architecture:** Decoupled Application and Database nodes for high reliability:
  - **App Server (FastAPI + Redis):** 4 vCPU, 8 GB RAM (Hetzner CPX31 or equivalent) — runs Gunicorn (4–8 Uvicorn workers) + Redis 7.
  - **Database Server:** 4 vCPU, 16 GB RAM, 160 GB NVMe (PostgreSQL 16 + TimescaleDB).
  - **Edge / CDN:** Cloudflare Free / Pro plan ($20/mo) for SSL termination, DDoS defense, and static asset caching.
- **Estimated Monthly Infrastructure Cost:** **$60 – $120 / month**.
- **Market Data Feeds:** TrueData Developer/Beta tier (~₹25,000/mo $pprox$ $300/mo) + Twelve Data ($199/mo) = **~$500/mo**.
- **Total Operational Burn:** **~$600 / month**.

### 3.3 Stage C: Early Public Release — 10,000 Users (Months 6–12)
- **Architecture:** Horizontally scaled FastAPI application cluster behind Nginx load balancer:
  - 2x App Servers (4 vCPU, 8 GB RAM each) behind load balancer.
  - 1x Dedicated Redis Cluster node (8 GB RAM).
  - 1x Primary Database (8 vCPU, 32 GB RAM) with replica standby.
- **Estimated Monthly Infrastructure Cost:** **$250 – $450 / month**.

### 3.4 Stage D: Scaled Commercial Platform — 50,000+ Users
- **Architecture:** Kubernetes cluster with auto-scaling ASGI pods. Introduction of the **Go WebSocket Streaming Sidecar** for ultra-efficient 50k+ connection fan-out.
- **Estimated Monthly Infrastructure Cost:** **$800 – $1,500 / month**.

---

## 4. Android Native Performance & Size Optimization (<25 MB Target)

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                       ANDROID APK SIZE BUDGET BREAKDOWN                     │
├──────────────────────────────────────┬──────────────────────────────────────┤
│ SUBSYSTEM / RESOURCE                 │ TARGET SIZE BUDGET (COMPRESSED)      │
├──────────────────────────────────────┼──────────────────────────────────────┤
│ 1. Kotlin & AndroidX Core Runtimes   │ 4.5 MB                               │
│ 2. Jetpack Compose & Material 3      │ 6.0 MB                               │
│ 3. OkHttp, Ktor & Serialization      │ 2.5 MB                               │
│ 4. Vector Drawables (Zero PNGs)      │ 1.5 MB                               │
│ 5. Typography (Rajdhani, Inter, Mono)│ 2.5 MB                               │
│ 6. Room SQLite & Database Drivers    │ 2.0 MB                               │
│ 7. OSTRA Chart Engine & Domain Code  │ 3.0 MB                               │
├──────────────────────────────────────┼──────────────────────────────────────┤
│ TOTAL EXPECTED DOWNLOAD SIZE (AAB)   │ ~ 22.0 MB (Safely within 20–30 MB)   │
└──────────────────────────────────────┴──────────────────────────────────────┘
```

### 4.1 APK Size Optimization Techniques
1. **R8 Full-Mode Optimization:** Enforce `android.enableR8.fullMode=true` in `gradle.properties`. R8 aggressively treeshakes unused classes, inlines single-use methods, and strips debugging metadata.
2. **Strict Vector Asset Policy:** Every icon, chevron, status badge, and the OSTRA hexagon brandmark is authored strictly in **VectorDrawable XML**. Zero high-density raster bitmaps (`res/drawable-xxxhdpi/*.png`) are permitted in the application bundle.
3. **Typography Subsetting:** Font files (`Rajdhani`, `Inter`, `Roboto Mono`) are subsetted to retain standard Latin, currency symbols (`₹`, `$`, `€`, `£`), and mathematical operators, stripping unused Asian character glyphs and saving ~4 MB.

### 4.2 Native Canvas 60/120 FPS Rendering Loop
To achieve stutter-free 60/120 FPS during active pan and zoom gestures:
1. **Zero Allocations in `onDraw`:**
   - Pre-allocate all `Paint`, `Path`, `RectF`, and text bounds during component initialization.
   - Never instantiate objects (`val p = Paint()`) inside the canvas drawing loop. Object allocations in `onDraw` trigger rapid memory churn and Garbage Collection (GC) pauses that drop frames.
2. **Dirty Rectangles & Layer Invalidation:**
   - The static chart gridlines and price/time axes are rendered to an offscreen bitmap buffer (`android.graphics.Picture` or cached hardware layer).
   - Only the dynamic candlestick runway, crosshair HUD, and active price marker line invalidate and redraw on incoming ticks.
3. **Hardware Acceleration:** Ensure `android:hardwareAccelerated="true"` is enabled across all chart activity windows.

### 4.3 Mobile Battery & Lifecycle Safeguards
1. **Background Socket Suspension:** When the user switches away from the OSTRA Android app (`onStop()`), the active WebSocket subscription is immediately paused or closed. Streaming high-frequency ticks to a backgrounded app drains mobile batteries rapidly and wastes cellular data.
2. **Screen-Off Throttling:** Detect display state. If the device screen turns off while the app is foregrounded, streaming drops from sub-second ticks to a 30-second heartbeat.

---

## 5. Web Application Performance Engineering

### 5.1 Code Splitting: Marketing Portal vs. Chart Terminal
- **Next.js Marketing Portal (`apps/web-marketing`):**
  - Statically generated (SSG) with incremental static regeneration (ISR) for high SEO performance.
  - First Contentful Paint (FCP) target: **$< 0.8 	ext{ seconds}$**.
- **Vite Web Terminal (`apps/web-terminal`):**
  - Fully decoupled Single Page Application (SPA) loading *only* charting and terminal code.
  - Zero marketing images or promotional dependencies bundled into the terminal.
  - Initial gzipped JavaScript bundle size target: **$< 350 	ext{ KB}$**.

### 5.2 HTML5 Canvas 2D Optimization Strategies
1. **Dual-Canvas Layering (Layer Separation):**
   - **Canvas Layer 1 (Background):** Renders static background gridlines, date ticks, and price scale text. Redrawn *only* when the user pans or zooms.
   - **Canvas Layer 2 (Foreground):** Renders dynamic candlesticks, volume bars, crosshair, and current price line. Redrawn on every market data tick.
   - This eliminates the need to recalculate and redraw static text labels on every single incoming price update, reducing browser CPU usage by ~65%.
2. **High-DPI Retina Scaling:**
   ```javascript
   const dpr = window.devicePixelRatio || 1;
   canvas.width = rect.width * dpr;
   canvas.height = rect.height * dpr;
   ctx.scale(dpr, dpr);
   ```
   Guarantees razor-sharp 1px hairline rendering and crystal-clear text on modern 4K and Retina displays.
