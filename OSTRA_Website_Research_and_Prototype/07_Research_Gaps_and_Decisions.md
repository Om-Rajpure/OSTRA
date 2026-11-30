# OSTRA Research Gaps, Architectural Decisions & Approval Gates

**Document Reference:** OSTRA-DECISIONS-07  
**Target:** OSTRA Multi-Market Trading & Technical Analysis Platform  
**Date:** November 30, 2026

---

## 1. Features Not Directly Accessible During Research

During our live browser investigation of TradingView (`https://www.tradingview.com/`) and mobile app inspection (`com.tradingview.tradingviewapp`), several high-tier or gated capabilities could not be directly executed without funded broker accounts or proprietary enterprise subscriptions. They have been documented through official API specifications and user-journey traces:

1. **Live Funded Broker Order Routing:**
   - *Limitation:* Connecting live accounts to brokers (such as Interactive Brokers, Dhan, Upstox, or Delta Exchange) requires real KYC-verified accounts and active OAuth session tokens.
   - *Resolution:* Tested TradingView's unauthenticated Paper Trading simulation interface and reverse-engineered the order ticket parameters (Bid/Ask spread, pip value, margin requirements, bracket TP/SL). Simulated these exact fields within OSTRA's Paper Trading Cockpit.
2. **Sub-Second Tick Replay Engine (Bar Replay):**
   - *Limitation:* Tick-level bar replay is restricted to TradingView Premium ($59.95/mo) accounts.
   - *Resolution:* Documented its UI controls (play, pause, step-forward, speed multiplier `1x-10x`) and mapped it to OSTRA's Stage 2 Backtesting roadmap.
3. **Custom Pine Script Server-Side Execution:**
   - *Limitation:* Pine Script v5/v6 executes on TradingView's proprietary cloud compute cluster.
   - *Resolution:* Modeled built-in technical indicators (EMA, RSI, MACD, Bollinger Bands) directly into OSTRA's charting engine via modular JavaScript formulas, reserving a standardized algorithmic scripting interface for future development.
4. **Institutional Bond Yield Curve Depth:**
   - *Limitation:* Full sovereign and corporate bond yield curve spreads (US Treasury vs. Bund vs. Gilts) are gated behind institutional data add-ons.
   - *Resolution:* Modeled the fixed income category within OSTRA's Markets hub, providing key benchmark telemetry (US 10Y, India 10Y G-Sec).

---

## 2. Key Architectural Decisions Made for OSTRA

### Decision 1: Strict Separation Between Marketing Portal and Trading Terminal
- **TradingView Pattern:** When a user navigates to `/chart/`, the marketing navbar, promotional banners, and global footer are completely removed. The charting canvas occupies 100% of the viewport (`100vh`).
- **OSTRA Adoption:** Adopted 100%. The public marketing views (`Homepage`, `Markets Hub`, `Screener`, `Tools`, `Community`) feature the full brand header and footer. When "Launch Terminal" or any chart row is clicked, OSTRA transitions into a distraction-free trading cockpit with dedicated drawing tools, dynamic telemetry, and collapsible order drawers.

### Decision 2: Multi-Market Session Intelligence (Indian Market Priority)
- **TradingView Limitation:** TradingView treats Indian equities as one of 50+ countries in a generic list.
- **OSTRA Differentiation:** OSTRA elevates Indian Equities (NSE NIFTY 50, BSE SENSEX, Bank NIFTY, F&O) as a first-class citizen alongside US Equities, 24/7 Crypto, Forex, and Commodities. Every instrument row and chart header displays dynamic session badges (`LIVE IST`, `CLOSED`, `LIVE 24/7`, `LIVE OTC`).

### Decision 3: Dual-Theme System — Amber Dark & Warm Light
- **Dark Theme:** Preserved the approved "Amber Dark" visual identity (`#0B0B0D` Nocturnal Cockpit, `#141416`, `#1E1E21`, `#283447`, `#F5A623`, `#22C98B`, `#F05B68`).
- **Light Theme:** Developed "Warm Light" (`#F5F6F8` canvas, `#FFFFFF` cards, `#20242B` typography, `#C47719` deep amber, `#16865C` high-contrast green, `#D94B50` red).
- **Implementation:** Governed 100% by CSS variables. Swapping `data-theme` updates every component, chart gridline, button, and tooltip instantly with zero layout shift.

### Decision 4: Frictionless 0-Risk Paper Trading
- **TradingView Friction:** In TradingView, clicking "Paper Trade" when signed out opens a registration wall that disrupts the user's charting flow.
- **OSTRA Solution:** Guests can immediately click `BUY` or `SELL` to open an interactive Order Ticket, simulate order execution, and see live virtual positions update in the bottom cockpit. A non-blocking prompt offers to persist trading records to the cloud.

---

## 3. Unresolved Questions & Recommendations Requiring User Approval

Before moving from Phase 1/Phase 2 visual prototyping to Phase 3+ production web development, the following strategic decisions require explicit user review:

1. **Live Market Data Vendor Selection:**
   - *Question:* Which market data feeds will power OSTRA in production?
   - *Option A:* NSE/BSE direct authorized tick feeds (TrueData, GlobalDataFeeds) + Binance/Bybit WebSocket for Crypto + Polygon.io / Alpaca for US equities.
   - *Option B:* Unified broker streaming WebSockets (Dhan Open API / Zerodha Kite Connect / Upstox API).
2. **Community & Social Analysis Architecture:**
   - *Question:* Should social idea publishing be available in Stage 1, or should OSTRA focus exclusively on personal technical charting, watchlists, and screeners first?
   - *Recommendation:* Prioritize high-performance charting and screeners in Stage 1; roll out social publishing and public profiles in Stage 2.
3. **Paper Trading Currency Unification:**
   - *Question:* Since OSTRA supports both Indian Equities (INR ₹) and US/Crypto/Forex (USD $), should the simulated account maintain separate balances (e.g. ₹10,00,000 Paper INR and $100,000 Paper USD), or provide unified real-time FX conversion?
   - *Recommendation:* Provide a dual-currency toggle in the Paper Trading Cockpit.
