# OSTRA — US Market Data Provider Evaluation & Open Decision Assessment

**Document ID:** OSTRA-EVAL-US-DATA-01  
**Target:** OSTRA Multi-Market Trading, Technical Analysis & Simulated Execution Platform  
**Date:** November 30, 2026  
**Status:** Open Decision Feasibility Assessment  
**Author:** Principal Software Architect & Market Data Systems Engineer  

---

## 1. Executive Summary & Purpose

While market-data providers for Indian Equities (FYERS), Crypto (Binance & Bybit), Forex/Gold (BiQuote), and historical research (Dukascopy Node) have been established for testing and integration, the **provider for US Stocks (NYSE & NASDAQ)** remains an **Open Decision**.

This document investigates candidate US equity data providers, evaluating:
1. Historical data coverage and granularity (1m, 5m, 1h, 1D).
2. Real-time streaming mechanisms (WebSocket vs. REST polling).
3. Consolidated Tape (SIP) vs. Single-Exchange (IEX) coverage.
4. Commercial display rights vs. personal-use API restrictions.
5. Monthly cost tiers across development, beta testing, and production.

---

## 2. Comparative Matrix: US Equity Market Data Providers

| Provider | Data Feed Type | Coverage | Technical Delivery | Pricing Structure | Commercial Redistribution / Display Terms | OSTRA Suitability & Trade-Offs |
|---|---|---|---|---|---|---|
| **Polygon.io** | 100% Consolidated Tape (SIP: CTA Tape A/B, UTP Tape C). | All US Equities (NYSE, NASDAQ, AMEX), ETFs, Indices. | • WebSocket (sub-50ms)<br>• REST API for tick & aggregated bars (1s to 1D)<br>• Sub-second latency | • Starter: $29/mo<br>• Developer: $79/mo<br>• Advanced: $199/mo<br>• Business: $1,000–$2,500/mo | Developer plans restrict data to personal/internal use. Commercial SaaS display requires their **Business Plan** with mandatory exchange passthrough licensing. | **Strongest technical candidate.** Industry standard for fintechs; provides 100% consolidated tape (NBBO). Highest commercial cost at scale. |
| **Alpaca Market Data** | Dual Option:<br>1. IEX-only feed<br>2. Full SIP Consolidated feed | All US Equities. | • WebSocket streaming<br>• REST historical bars (1m to 1D)<br>• Python SDK | • Free: IEX data only (limited volume)<br>• Unlimited: $99/mo (Full SIP) | Standard plans are intended for retail algorithmic traders. Multi-user commercial redistribution requires custom Enterprise Broker-Dealer data terms. | **Excellent low-cost testing candidate.** Free tier (IEX) allows immediate zero-cost integration testing, but IEX volume represents only ~2–3% of total US market volume. |
| **Twelve Data** | US Equities, Global Forex, Crypto, Commodities. | NYSE, NASDAQ, OTC, Major international exchanges. | • WebSocket streaming<br>• REST historical API<br>• Clean JSON format | • Basic: $29–$79/mo<br>• Commercial Display: $199–$899/mo | Offers explicit **Commercial Display licenses** with bundled exchange fees for delayed (15-min) and real-time feeds. | **Most cost-effective turnkey commercial path.** Allows displaying US stocks to platform users without complex individual exchange infovendor audits. |
| **Finnhub.io** | US Equities, Global Fundamentals, News, Calendar. | All US Equities. | • WebSocket real-time trades<br>• REST historical bars | • Free: 60 calls/min (personal)<br>• Professional: $500+/mo (commercial) | Commercial display requires the $500+/mo tier. Terms permit showing charts to authenticated platform users. | **Excellent candidate for US Fundamentals & Financial News.** Slightly less granular historical tick depth compared to Polygon.io. |
| **Interactive Brokers (Client Portal API)** | Real-time streaming from IBKR account. | All US Equities, Options, Futures. | • REST + WebSocket Gateway | • Included with funded IBKR account ($0–$10/mo market data subscriptions) | Strictly personal use by the individual account holder. Unusable for multi-user SaaS redistribution. | **Prohibited for SaaS backend.** Reserved for Phase 2 user-authenticated broker connectivity. |

---

## 3. Deep Dive: SIP Consolidated Tape vs. IEX Single-Exchange

When evaluating US stock feeds, understanding the distinction between **SIP (Securities Information Processor)** and **IEX (Investors Exchange)** is crucial:

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                     SIP CONSOLIDATED VS. IEX COMPARISON                     │
├────────────────────────────┬────────────────────────────────────────────────┤
│ SIP (CONSOLIDATED TAPE)    │ IEX (SINGLE VENUE FEED)                        │
├────────────────────────────┼────────────────────────────────────────────────┤
│ • Aggregates trades from   │ • Tracks trades executed ONLY on the Investors │
│   ALL 16 US stock exchanges│   Exchange (IEX).                              │
│ • Represents 100% of volume│ • Represents ~2% to 3% of total US volume.     │
│ • True NBBO (Best Bid/Ask) │ • High price accuracy, but volume bars are     │
│ • Requires exchange fees   │   severely understated.                        │
│ • Examples: Polygon.io,    │ • Examples: Alpaca Free Tier, Free Finnhub.    │
│   Twelve Data Enterprise   │                                                │
└────────────────────────────┴────────────────────────────────────────────────┘
```

**Recommendation for OSTRA:**
- For **local testing and engine validation**, an **IEX-based feed** (such as Alpaca Free or Twelve Data Basic) is sufficient to test candlestick rendering, order entry, and timezones at zero cost.
- For **production public launch**, OSTRA must utilize a **SIP-consolidated feed** (Polygon.io or Twelve Data Commercial) to ensure that candlestick wicks, high/low points, and volume histograms reflect 100% of US market activity.

---

## 4. Open Decision & Proposed Next Steps

We recommend selecting one of two paths for US stock integration:

### Path A (Recommended for Staged Development): Alpaca Market Data (Free Tier) $	o$ Polygon.io
1. **Testing Phase:** Configure **Alpaca Free Tier** (or Finnhub). It provides instant, key-based REST/WebSocket access to US stocks (AAPL, NVDA, TSLA) for testing coordinate rendering, DST session logic, and paper trading without upfront data fees.
2. **Production Beta Gate:** Transition to **Polygon.io Business Plan** or **Twelve Data Commercial Display Plan** prior to onboarding external commercial beta users.

### Path B: Twelve Data Unified Multi-Asset Feed
1. Procure a single **Twelve Data Commercial Display** subscription ($199/mo) covering both US Equities and global Forex/Gold with bundled commercial display permissions.

**Status:** This remains an **Open Decision** awaiting your approval before implementing the US stock adapter.
