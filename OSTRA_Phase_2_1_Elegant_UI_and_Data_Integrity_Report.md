# OSTRA — Phase 2.1: Elegant Trading Terminal Redesign & Data Integrity Report

**Date:** 2026-11-30  
**Phase:** 2.1 — Visual Simplification, Centralized Data Integrity & Professional Terminal Polish  
**Status:** COMPLETE & VERIFIED  
**Repository:** [https://github.com/Om-Rajpure/OSTRA](https://github.com/Om-Rajpure/OSTRA)  

---

## 1. Executive Summary

Phase 2.1 transformed the initial functional OSTRA web terminal into a clean, minimal, premium financial technology platform. This was accomplished without rebuilding or degrading any working engines: the native Canvas chart rendering engine, multi-market backend adapters (Binance, Bybit, BiQuote, FYERS), technical indicators, interactive drawing tools, and paper-trading simulation engine remain 100% intact and operational.

### Primary Goals Achieved:
1. **Priority 0 (Data Integrity):** Established a centralized `MarketDataStore` singleton. All UI components (watchlist rows, chart HUD, detail card, paper trading mark-to-market engine, order entry dialog) read and react exclusively to this single source of truth. Eliminated competing price generators and fixed the REST polling provenance label from incorrect `LIVE` to strictly enforced `DELAYED` / `POLLING 3s`.
2. **Priority 1 (Refined Design System & Tokens):** Integrated the Phase 2.1 refined color palette (`--bg: #0B0E13`, `--panel: #11151B`, `--border: #1F2630`, `--up: #2EBD85`, `--down: #F05B68`, `--accent: #F5A524`). Strictly decoupled UI chrome colors from financial state indicators.
3. **Priority 2 (Spatial Layout & Progressive Disclosure):** Re-architected layout dimensions: Consolidated 48px primary header, 40px chart toolbar, 44px drawing dock, 300px right multi-tab panel, and a 200px collapsible paper trading cockpit that stays strictly bounded within the viewport.
4. **Priority 3 (Visual Polish & Elimination of Duplication):** Removed the duplicate state badge rendered inside the Canvas, elevating the HTML HUD badge as the single authoritative provenance badge. Calibrated volume bar saturation, added subtle price flash animations (`flash-up`/`flash-down`), standard 6px custom scrollbars, and verified 100% SVG vector iconography with zero emojis.

---

## 2. Visual Transformation & Evidence

### Dark Theme (Authoritative Terminal Experience)
![Dark Theme Final](./docs/screenshots/phase2_dark_final.png)

- **Header (48px):** Minimal brand presentation, active `Chart` tab with subtle amber underline, compact `PAPER` mode pill, centralized search bar (`Ctrl + K`), and quiet icon actions.
- **Toolbar (40px):** Clean instrument selector (`BTCUSDT · Binance · CRYPTO`), timeframe pill group (`1m 5m 15m 1h 4h 1D 1W 1Mo` — disambiguating 1 Month from 1 Minute), chart style toggles, indicators modal trigger, and layout actions.
- **Left Dock (44px):** 15 SVG vector drawing tools with dark hover states and tooltips.
- **Central Canvas & HUD:** Uncluttered chart area. HUD displays symbol provenance `BTCUSDT · 15m · Binance` with a single high-contrast `DELAYED · 3s` badge. OHLC and indicators (`EMA 20`, `EMA 50`, `Vol`) display instant values on load and update smoothly on cursor crosshair navigation.
- **Right Panel (300px):** Watchlist table with 44px uniform row heights, real-time green/red price flash animations, and collapsible 24h high/low and day-range slider.
- **Paper Trading Cockpit (200px):** Single account selector (`Paper Trading · USD` / `INR`), tabs for Positions, Orders, Order History, and Trade Blotter, fitting cleanly above the viewport edge without layout blowout.

### Light Theme (Warm Financial Surface)
![Light Theme Final](./docs/screenshots/phase2_light_final.png)

- Verified seamless switching between Dark and Light themes via design-token CSS variables.
- Light theme preserves high contrast, crisp subtle borders (`#E2E8F0`), muted volume bars, and readable financial greens and reds.

---

## 3. Data Integrity & Centralized State Architecture

### Problem in Prototype:
Previously, the watchlist, detail panel, and chart engine maintained slightly asynchronous price state or independently generated simulated tick intervals, occasionally presenting discrepant prices (e.g. watchlist showing one price while detail panel showed another). Furthermore, REST polling was labelled as `LIVE`.

### Solution Implemented:
1. **Centralized Store (`market_data_store.ts`):**
   ```typescript
   export type DataState = 'LIVE' | 'DELAYED' | 'SIMULATED' | 'CLOSED' | 'UNAVAILABLE' | 'INDICATIVE';

   export interface MarketQuote {
     symbol: string;
     lastPrice: number;
     change: number;
     changePct: number;
     high24h: number;
     low24h: number;
     volume24h: number;
     turnover24h: number;
     dataState: DataState;
     pollingIntervalMs: number;
     lastUpdated: number;
   }
   ```
2. **Single Source of Truth Subscription:**
   - Every instrument is registered into `marketDataStore`.
   - `onQuoteUpdate(symbol, q)` propagates price updates synchronously to:
     - The corresponding Watchlist row (with price flash animations).
     - The bottom-right Detail Card.
     - The Chart HUD header.
     - The Paper Trading mark-to-market engine (`paperTradingStore.updateMarketPrice`).
     - The Order Entry modal.
3. **Strict Provenance Semantics:**
   - Real Binance/Bybit REST candle polling (every 3s) explicitly tags data as `DELAYED · 3s`.
   - Simulated fallback instruments (e.g., Gold, Reliance, Nifty50 before broker credentials) explicitly tag data as `SIMULATED`.
   - Only genuine WebSockets or streaming providers may receive the `LIVE` designation.
4. **Backend Catalog Normalization:**
   - Fixed symbol lookup bug in `services/api/app/modules/instruments/catalog.py` where symbols without `:` prefix (such as `BTCUSDT`) failed normalization and returned HTTP 404. Live FastAPI backend now immediately serves 200 OK historical candles for all crypto symbols.

---

## 4. UI/UX Refinements Checklist

| Component | Refinement Specification | Status | Evidence / Implementation |
|---|---|---|---|
| **Header** | Single consolidated 48px header, brand + nav + search + PAPER mode pill + right actions | PASS | Height 48px, 0 flex overflow, clean layout |
| **Toolbar** | Compact 40px height, disambiguated timeframes (`1Mo` vs `1m`), icon-only actions | PASS | Height 40px, `1Mo` label active, SVG icons |
| **Drawing Dock** | 44px fixed width, 15 vector tools, subtle hover states | PASS | Width 44px, tooltip hover, no generic emojis |
| **Chart Canvas** | Flex container fix (`position:absolute; inset:0`), no duplicate canvas badge | PASS | Duplicate badge removed from canvas rendering |
| **Chart HUD** | Authoritative state badge (`DELAYED · 3s`), instant OHLC & EMA values on load & hover | PASS | Immediate EMA 20, EMA 50, Vol & OHLC calculation |
| **Right Panel** | Sticky tabs, clean 44px rows, 3-column grid (`Symbol \| Last \| Chg %`), collapsible 24h stats | PASS | Width 300px, 44px rows, green/red flash CSS |
| **Cockpit** | Max 200px height, single account toggle (USD/INR), collapsible, no layout blowout | PASS | Height 200px, viewport strictly bounded |
| **Color Tokens** | Subdued background (`#0B0E13`), soft panels (`#11151B`), amber used sparingly | PASS | Tokens fully applied in `tokens.css` & `tokens.ts` |
| **Typography** | Rajdhani for brand/numbers, Inter for UI, Roboto Mono for prices/OHLC. Max weight 600 | PASS | Standardized fonts, weights 400/500/600 only |
| **Clean Build** | `tsc && vite build` completes with 0 errors | PASS | Built in 438ms (`dist/index.html` generated) |

---

## 5. Files Changed

1. `packages/design-tokens/tokens.css` — Redefined palette tokens, dimensions, custom scrollbars, tooltips, and price flash keyframes.
2. `packages/design-tokens/tokens.ts` — Updated TypeScript color interfaces, exported `AmberDarkColors` and `WarmLightColors` with `volUp` and `volDown` tokens.
3. `apps/web-terminal/src/state/market_data_store.ts` — Created centralized single-source-of-truth market data store.
4. `apps/web-terminal/index.html` — Restructured DOM layout to new consolidated header, toolbar, dock, HUD, watchlist, and cockpit specifications.
5. `apps/web-terminal/src/main.ts` — Rewritten app coordinator: centralized quote subscriptions, HUD calculation on load/hover, paper trading synchronization.
6. `apps/web-terminal/src/engine/chart_engine.ts` — Removed in-canvas duplicate provenance badge, updated volume bar color opacity mapping, extended data-state types.
7. `apps/web-terminal/src/components/order_dialog.ts` — Added `updateInstrument` method for dynamic price/instrument switching.
8. `services/api/app/modules/instruments/catalog.py` — Fixed canonical symbol matching for `BTCUSDT` and related instruments.
9. `docs/screenshots/` — Added visual evidence of Dark and Light themes.

---

## 6. Verification Summary

- **Browser Verification:** Tested at `1440x900` resolution using browser verification subagents. Confirmed exact price alignment across all widgets, absence of console errors, smooth crosshair hover updates, and instantaneous theme toggling.
- **Backend Verification:** Validated FastAPI endpoints on `http://127.0.0.1:8000/v1/market-data/candles` returning genuine candle series for `BTCUSDT`, `ETHUSDT`, `XAUUSD`, and `EURUSD`.
- **Production Build:** Verified with `pnpm --filter @ostra/web-terminal build` passing with zero TypeScript and bundle errors.
