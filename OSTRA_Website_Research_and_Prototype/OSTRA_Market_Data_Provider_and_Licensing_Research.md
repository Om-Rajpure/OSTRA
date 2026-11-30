# OSTRA — Market Data Provider Feasibility, Licensing Matrix & Regulatory Safeguards

**Document ID:** OSTRA-RES-DATA-03  
**Target:** OSTRA Multi-Market Trading, Technical Analysis & Simulated Execution Platform  
**Date:** November 30, 2026  
**Status:** Comprehensive Market Data Vendor Audit & Commercial Licensing Verification  
**Author:** Principal Market Data Architect & Regulatory Compliance Lead  

---

## 1. Executive Summary & Legal Guardrails

A financial charting platform lives and dies by the **accuracy, latency, and legal integrity of its market data feeds**.

A critical finding from the November 27, 2026 feasibility research and our expanded investigation is that **technical endpoint access must never be conflated with commercial redistribution permission**. Many platforms rush to production using personal-use exchange keys or undocumented scrapers, exposing themselves to catastrophic Cease-and-Desist orders, IP bans, copyright infringement litigation, and exchange penalties.

This document establishes:
1. The **Five-Tier Data Access & Licensing Hierarchy**.
2. An exhaustive empirical audit of all candidate market data vendors across Indian (NSE/BSE), US, Crypto, Forex, and Commodity markets.
3. The exact commercial display terms, pricing, rate limits, and exchange audit obligations.
4. The phased vendor adoption strategy from closed alpha through commercial beta.

---

## 2. The Five-Tier Data Access & Licensing Hierarchy

To prevent legal exposure, every data source integrated into OSTRA must be formally classified into one of five distinct tiers:

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                   THE FIVE-TIER DATA LICENSING HIERARCHY                    │
├────────┬─────────────────────────┬──────────────────────────────────────────┤
│ TIER   │ CLASSIFICATION          │ LEGAL PERMISSION & USE BOUNDARY          │
├────────┼─────────────────────────┼──────────────────────────────────────────┤
│ TIER 1 │ Technically Accessible  │ • Public endpoints, undocumented sockets │
│        │ (Undocumented / Scraped)│ • ZERO commercial rights; high ban risk  │
│        │                         │ • PROHIBITED FOR PRODUCTION              │
├────────┼─────────────────────────┼──────────────────────────────────────────┤
│ TIER 2 │ Personal-Use API Key    │ • Retail broker keys (Zerodha, Dhan)     │
│        │ (Account Holder Only)   │ • Personal algorithmic trading only      │
│        │                         │ • PROHIBITED FOR MULTI-USER REDISTRIB.   │
├────────┼─────────────────────────┼──────────────────────────────────────────┤
│ TIER 3 │ Commercial Display      │ • Licensed vendor tier (TrueData, Twelve)│
│        │ (Internal / App Users)  │ • Permits display to signed-in app users │
│        │                         │ • APPROVED FOR COMMERCIAL BETA           │
├────────┼─────────────────────────┼──────────────────────────────────────────┤
│ TIER 4 │ Public Redistribution   │ • Broadcast rights to open web traffic   │
│        │ (Unauthenticated Web)   │ • Substantially higher vendor licensing  │
│        │                         │ • REQUIRED FOR OPEN MARKETING PREVIEWS   │
├────────┼─────────────────────────┼──────────────────────────────────────────┤
│ TIER 5 │ Exchange-Approved       │ • Direct contract with NSE, NYSE, NASDAQ │
│        │ Infovendor License      │ • Mandatory quarterly user audits        │
│        │                         │ • ENTERPRISE EXPANSION SCALE             │
└────────┴─────────────────────────┴──────────────────────────────────────────┘
```

---

## 3. Indian Market Data Providers (NSE & BSE)

Indian markets are heavily regulated by SEBI and the market data subsidiaries of the exchanges (**NSE Data & Analytics Ltd** and **BSE Data Feeds**).

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                         INDIAN MARKET DATA ECOSYSTEM                        │
├──────────────────────┬────────────────────────┬─────────────────────────────┤
│ 1. AUTHORIZED DATA   │ 2. BROKER APIS         │ 3. DIRECT EXCHANGE FEEDS    │
│    VENDORS (TrueData)│    (Fyers, Dhan, Kite) │    (NSE Data & Analytics)   │
├──────────────────────┼────────────────────────┼─────────────────────────────┤
│ • Official NSE/BSE   │ • Free/low-cost to     │ • Multi-lakh enterprise     │
│   redistributor      │   active trading users │   infovendor license        │
│ • Commercial display │ • Terms strictly forbid│ • High infrastructure and   │
│   licenses available │   third-party SaaS     │   audit requirements        │
│ • WebSocket streaming│ • Retail execution only│ • Reserved for institutional│
│ • Turnkey integration│ • Fragile session auth │   brokers and Tier 1 portals│
└──────────────────────┴────────────────────────┴─────────────────────────────┘
```

### 3.1 Comprehensive Indian Vendor Assessment Matrix

| Candidate Provider | Feed Type & Coverage | Technical Capabilities | Commercial / Legal Terms | Monthly Cost Estimate | OSTRA Verdict |
|---|---|---|---|---|:---:|
| **TrueData (Authorized Vendor)** | Real-time & Historical NSE Equities, Indices, F&O, MCX Commodities. | • WebSocket binary streaming<br>• REST API for historical candles (1s to 1D)<br>• Sub-second tick latency<br>• Python SDK available | **Authorized Redistributor.** Offers explicit Commercial Display licenses for SaaS trading applications and mobile apps. Requires signed vendor agreement and monthly reporting. | **₹15,000 – ₹45,000 / mo** (tier based on concurrent user brackets). | **STRONGLY RECOMMENDED for MVP & Beta.** Authorized path with turnkey legal protection. |
| **GlobalDataFeeds (GDF / Nimble)** | Real-time & Historical NSE, BSE, MCX, Currency. | • WebSocket streaming<br>• REST API historical data<br>• Clean intraday 1m/5m bars | **Authorized Vendor.** Provides institutional data feeds and web SDKs. Commercial redistribute requires display agreement. | **₹18,000 – ₹50,000 / mo** | **VIABLE ALTERNATIVE to TrueData.** Quality feeds, slightly more complex onboarding. |
| **Fyers API (v3)** | Real-time quotes & historical OHLCV for Indian equities/derivatives. | • WebSocket quote & depth<br>• REST API historical candles<br>• Very low latency | **Broker Client API.** Free for Fyers trading clients. Standard terms state data is for client personal trading. Commercial redistribution to non-Fyers users is a violation of broker terms. | Free (requires Fyers account) | **PROHIBITED for public SaaS data.** Viable only in Phase 2 if Fyers users authenticate their own broker accounts. |
| **Dhan Open API** | Real-time market feed & historical data for NSE/BSE. | • WebSocket Live Market Feed<br>• JSON-based streaming<br>• Clean developer docs | **Broker Developer API.** Designed for retail algorithmic traders. Terms prohibit harvesting data to power a separate third-party competitor charting application. | Free (requires Dhan account) | **PROHIBITED for public platform data.** Useful strictly for Stage 2 Live Broker integration. |
| **Zerodha Kite Connect** | Real-time WebSocket ticker & historical candles. | • WebSocket binary tick stream<br>• REST API historical data | **Personal Algorithmic Trading API.** Terms explicitly state: *"Kite Connect is intended solely for personal use by the individual account holder... Commercial redistribution is strictly prohibited."* | ₹2,000 / mo (personal key) | **STRICTLY PROHIBITED for SaaS platform backend.** Legal liability and account termination risk. |
| **NSE Data & Analytics (Direct)** | Raw Level 1, 2, 3 exchange feeds directly from exchange colocation. | • Ultra-low latency binary multicast / TCP feed<br>• Complete market depth | **Exchange Infovendor Agreement.** Direct exchange contract. Requires ₹15–25 Lakhs upfront annual license fee, exchange-approved auditing, and per-user monthly exchange fees. | **₹1,50,000 – ₹3,00,000+ / mo** | **PROHIBITED AT MVP SCALE.** Unnecessary financial and regulatory overhead for early validation. |

---

## 4. United States Market Data Providers (NYSE & NASDAQ)

US equity market data is governed by the Consolidated Tape Plan (CTA/UTP) and Securities Information Processors (SIP).

| Candidate Provider | Coverage & Feeds | Technical Capabilities | Commercial Terms & Licensing | Cost Estimate | OSTRA Verdict |
|---|---|---|---|---|:---:|
| **Polygon.io** | Consolidated US Stocks (NYSE, NASDAQ, AMEX), Crypto, Forex, Indices. | • WebSocket streaming (sub-50ms)<br>• REST API historical bars (1m, 1h, 1D)<br>• 100% SIP consolidated tape<br>• Outstanding developer docs | Developer plan ($79/mo) allows personal use. **Business / Commercial Redistribution Plan** provides explicit display rights for web/mobile apps with compliant exchange passthrough licensing. | **$79 / mo** (Internal Dev)<br>**$1,000 – $2,500 / mo** (Commercial Display Tier) | **STRONGLY RECOMMENDED.** Industry standard for modern fintechs; turnkey SIP compliance. |
| **Twelve Data** | US Equities, Global Forex, Crypto, Major Commodities. | • WebSocket streaming<br>• REST API historical OHLCV<br>• Multi-asset single API | Offers **Commercial Display licenses** with bundled exchange fees for delayed (15m) and real-time feeds. | **$199 – $899 / mo** (Commercial Display tier) | **RECOMMENDED ALTERNATIVE.** Excellent multi-asset unified contract. |
| **Alpaca Market Data** | US Equities (IEX feed on Free plan; Full SIP on Paid). | • WebSocket streaming<br>• REST historical bars | Developer tier ($99/mo) permits personal and internal use. Commercial redistribution requires Broker-Dealer or custom commercial data addendum. | **$99 / mo** (Internal Dev)<br>Custom (Commercial) | **VIABLE for internal alpha testing;** requires commercial addendum for launch. |
| **Finnhub.io** | US Equities, Forex, Crypto, Economic Calendars, News. | • WebSocket streaming<br>• REST API historical data | Basic plans restrict commercial display. Commercial tier ($500+/mo) permits display to registered platform users. | **$500 – $1,200 / mo** | **RECOMMENDED for News, Economic Calendar & US Fundamentals.** |

---

## 5. Cryptocurrency Market Data Feeds

Crypto exchanges operate decentralized API endpoints, but their commercial terms of service differ significantly from open-source assumptions.

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                       CRYPTO DATA VENDOR ANALYSIS                           │
├──────────────┬────────────────────────┬─────────────────────────────────────┤
│ CANDIDATE    │ TECHNICAL ASSESSMENT   │ COMMERCIAL DISPLAY & LEGAL TERMS    │
├──────────────┼────────────────────────┼─────────────────────────────────────┤
│ 1. BINANCE   │ • Outstanding depth    │ • RESTRICTED: Standard API Terms of │
│              │ • Sub-second WS bars   │   Service (Section 3) state that    │
│              │ • Free public access   │   commercial redistribution requires│
│              │ • 1,200 req/min limit  │   separate written agreement.       │
│              │                        │ • Status: Permitted for internal    │
│              │                        │   alpha; requires aggregator for beta│
├──────────────┼────────────────────────┼─────────────────────────────────────┤
│ 2. BYBIT     │ • Ultra-fast WS streams│ • RESTRICTED: API agreement prohibits│
│              │ • Spot & Perpetual data│   unauthorized commercial feeds.    │
│              │ • Deep historical REST │ • Status: Internal testing only.    │
├──────────────┼────────────────────────┼─────────────────────────────────────┤
│ 3. COINGECKO │ • Multi-exchange avg   │ • APPROVED: Dedicated Enterprise    │
│    / CMC API │ • High-volume metadata │   Data license ($129–$499/mo) with  │
│              │ • REST API + WS        │   explicit commercial display rights│
│              │                        │ • Status: Recommended for Discovery.│
├──────────────┼────────────────────────┼─────────────────────────────────────┤
│ 4. CCDATA    │ • Institutional grade  │ • APPROVED: Fully licensed crypto   │
│ (Crypto-     │ • Clean aggregated bars│   market data with legal commercial │
│   Compare)   │ • Real-time WebSocket  │   redistribution contracts.         │
│              │ • Exchange-specific feeds• Status: Gold standard for scaling. │
└──────────────┴────────────────────────┴─────────────────────────────────────┘
```

---

## 6. Foreign Exchange (Forex) & Commodities Data Feeds

Revisiting the November 27, 2026 feasibility findings regarding BiQuote and Dukascopy:

### 6.1 BiQuote Teardown & Final Assessment
- **Technical Inspection:** Operates without an API key; provides a single unauthenticated WebSocket stream (`wss://...`).
- **Critical Failure Points:**
  1. *Shallow History:* Intraday historical bars only roll back a few days; multi-year daily charts are impossible without a separate backfill source.
  2. *Single-Server Architecture:* Research identified single-server infrastructure with zero geographic redundancy and no Service Level Agreement (SLA).
  3. *Licensing Vulnerability:* BiQuote acts as an undocumented aggregator; upstream liquidity provider rights are unverified.
- **Verdict: PROHIBITED FOR PRODUCTION.** Retain purely as a local sandbox fallback; replace with a licensed provider before user onboarding.

### 6.2 Dukascopy Scraper Teardown & Final Assessment
- **Technical Inspection:** Scrapes Dukascopy historical ticks via headless Chromium / Node.js scrapers (`dukascopy-node`).
- **Critical Failure Points:**
  1. *Terms of Service Violation:* Dukascopy Bank SA terms explicitly forbid automated scraping and non-commercial third-party distribution.
  2. *Technical Fragility:* Frequently blocked by Cloudflare WAF / HTTP 403 Forbidden challenges during bulk downloads.
- **Verdict: ABSOLUTELY PROHIBITED.** Poses severe legal and operational reliability risks.

### 6.3 Recommended Forex & Commodities Commercial Vendors
- **Twelve Data (Forex & Commodities):** Direct institutional quotes for Gold (`XAUUSD`), Silver, Crude Oil, and 150+ currency pairs with commercial display agreements starting at **$199–$499/mo**.
- **OANDA Exchange Rates / API:** Institutional-grade FX data with guaranteed SLAs and commercial distribution addenda.

---

## 7. Mandatory Legal Disclaimers & Attribution Requirements

To operate in compliance with international and Indian financial regulations:

### 7.1 Mandatory Exchange Disclaimers
1. **15-Minute Delayed Feeds:** If displaying delayed data during early testing, the platform must display an unmissable persistent tag:
   `● DELAYED BY 15 MINUTES — FOR TECHNICAL ANALYSIS & EDUCATIONAL PURPOSES ONLY`.
2. **Indian Market Data Notice:**
   `"Market data for NSE and BSE stocks is powered by [Authorized Vendor Name]. National Stock Exchange of India Ltd. and BSE Ltd. do not guarantee the accuracy, adequacy or completeness of any information and are not responsible for any errors or omissions or for the results obtained from the use of such information."`
3. **Forex OTC Attribution:**
   `"Forex quotes and Gold spot prices are indicative Over-The-Counter (OTC) rates and not sourced from a single centralized exchange. Volume represents tick activity, not cleared trading volume."`

---

## 8. Phased Market Data Vendor Implementation Strategy

```
PHASE 1: CLOSED ALPHA & CORE ENGINE SPIKE (1 – 50 Internal Users)
┌─────────────────────────────────────────────────────────────────────────────┐
│ • Indian Markets: TrueData Developer Tier / Sandbox Feed                   │
│ • US Markets: Polygon.io Developer Tier ($79/mo)                           │
│ • Crypto: Binance & Bybit Public WebSocket Streams (Internal Sandbox)       │
│ • Forex / Commodities: Twelve Data Starter Plan ($199/mo)                   │
│ • UI Tag: "OSTRA ALPHA — INTERNAL TEST ENVIRONMENT — ILLUSTRATIVE FEEDS"   │
└─────────────────────────────────────────────────────────────────────────────┘
                                      │
                                      ▼
PHASE 2: COMMERCIAL CLOSED BETA (1,000 Users — Initial MVP)
┌─────────────────────────────────────────────────────────────────────────────┐
│ • Indian Markets: TrueData Commercial Display License (~₹25,000/mo)         │
│ • US Markets: Polygon.io Commercial Display Tier (~$1,000/mo) or 15m Delayed│
│ • Crypto: CCData (CryptoCompare) Commercial API or CoinGecko Enterprise     │
│ • Forex & Gold: Twelve Data Commercial Display Tier                         │
│ • Full Legal Disclaimers, Data Provenance Logging & Redirection Safeguards  │
└─────────────────────────────────────────────────────────────────────────────┘
```

### Final Strategic Takeaway
Do not attempt to build a production trading platform using scrapers or personal broker keys. Commencing commercial beta with **TrueData (NSE/BSE)** and **Twelve Data / Polygon.io (US/Crypto/FX)** provides 100% legal coverage, enterprise SLAs, and sub-second WebSocket stability for our 1,000-user launch.
