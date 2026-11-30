# OSTRA — Security Architecture, Privacy Standards & Financial Regulatory Compliance

**Document ID:** OSTRA-RES-SEC-06  
**Target:** OSTRA Multi-Market Trading, Technical Analysis & Simulated Execution Platform  
**Date:** November 30, 2026  
**Status:** Comprehensive Security Blueprint & Regulatory Boundary Analysis  
**Author:** Principal Security Architect, Data Protection Officer & Financial Regulatory Counsel  

---

## 1. Executive Summary & Security Baseline

As a financial charting and trading analysis platform handling real-time market data, simulated portfolios, and user accounts, OSTRA must adhere to stringent **security-by-design and privacy-by-default principles**. 

A single data leak, API credential exposure, or regulatory overstep can permanently destroy brand trust and invite severe statutory penalties. This research outlines:
1. End-to-end security architecture covering authentication, session lifecycle, API protection, and credential segregation.
2. Android mobile application hardening and website security posture.
3. User data privacy compliance under India's **Digital Personal Data Protection Act (DPDPA 2023)** and international standards (GDPR).
4. Critical financial regulatory boundaries separating a **technical charting tool** from **SEBI-regulated investment advisory or brokerage entities**.

---

## 2. Authentication, Session Security & Credential Protection

```
                                  [ AUTHENTICATION FLOW ]
┌─────────────────────────┐                                 ┌─────────────────────────┐
│     CLIENT (APP/WEB)    │                                 │     FASTAPI BACKEND     │
└────────────┬────────────┘                                 └────────────┬────────────┘
             │ 1. POST /v1/auth/login (email + pass)                     │
             ├──────────────────────────────────────────────────────────►│
             │                                                           │ 2. Validate password (bcrypt)
             │                                                           │ 3. Issue Access JWT (15m)
             │ 4. Set HTTP-Only Secure Cookie (Refresh Token - 30 days)  │ 4. Issue Refresh Token
             │◄──────────────────────────────────────────────────────────┤
             │                                                           │
             │ 5. Subsequent API calls (Header: Bearer <Access JWT>)     │
             ├──────────────────────────────────────────────────────────►│
             │                                                           │ 6. Verify JWT in-memory (<1ms)
             │ 7. When Access Token expires (HTTP 401)                   │
             │ 8. POST /v1/auth/refresh (Sends Refresh Cookie)           │
             ├──────────────────────────────────────────────────────────►│
             │                                                           │ 9. Rotate Refresh Token
             │ 10. Returns new Access JWT + new Refresh Cookie           │    (Invalidate old token)
             │◄──────────────────────────────────────────────────────────┤
```

### 2.1 The Two-Tier Token Model
1. **Short-Lived Access Token (JWT):**
   - Lifespan: **15 minutes**.
   - Signed using asymmetric `RS256` (or high-entropy `HS256` secret).
   - Contains minimal claims: `user_id`, `role`, `exp`, `jti`.
   - Verified statelessly by FastAPI backend without database lookups.
2. **Rotating Refresh Token:**
   - Lifespan: **30 days**.
   - Stored hashed in PostgreSQL (`refresh_tokens` table) and cached in Redis.
   - **Refresh Token Rotation (RTR):** Every time a refresh token is used, it is revoked and replaced with a new one. If a revoked refresh token is presented, the system treats it as a security breach and invalidates all active sessions for that user.
3. **Web Cookie Security:**
   - On web browsers, the refresh token is stored strictly in an `HTTP-Only`, `Secure`, `SameSite=Strict` cookie. It is inaccessible to JavaScript, eliminating Cross-Site Scripting (XSS) token theft.

### 2.2 Android Hardware-Backed Keystore
On Android devices, session credentials must never be stored in plain `SharedPreferences`. OSTRA Android enforces **Android Jetpack Security**:
```kotlin
val masterKey = MasterKey.Builder(context)
    .setKeyScheme(MasterKey.KeyScheme.AES256_GCM)
    .build()

val securePreferences = EncryptedSharedPreferences.create(
    context,
    "ostra_secure_prefs",
    masterKey,
    EncryptedSharedPreferences.PrefKeyEncryptionScheme.AES256_SIV,
    EncryptedSharedPreferences.PrefValueEncryptionScheme.AES256_GCM
)
```
Keys are generated and secured directly inside the Android hardware security module (Secure Element / TEE).

### 2.3 Frictionless Guest Mode & Account Migration
- When a user opens OSTRA without signing in, the client generates a unique `guest_id` (UUIDv4) stored locally.
- The user can chart, add watchlist symbols, customize indicators, and execute paper trades.
- When the user subsequently signs up:
  - `POST /v1/auth/register?guest_id=...`
  - The backend automatically merges the guest's local watchlist and paper portfolio into their permanent account.

---

## 3. API Protection, Rate Limiting & Infrastructure Defense

### 3.1 Zero Client Secrets Rule
- **Non-Negotiable Rule:** Third-party provider API keys (Polygon, TrueData, Binance, Finnhub) and database credentials must **never** exist in Android code, client JavaScript, or public repositories.
- All provider requests originate exclusively from the server-side FastAPI ingestion services.

### 3.2 Tiered Rate Limiting (Token Bucket in Redis)

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                          RATE LIMITING ARCHITECTURE                         │
├────────────────────┬────────────────────┬───────────────────────────────────┤
│ CLIENT TIER        │ REST API LIMIT     │ WEBSOCKET CONCURRENCY & LIMIT     │
├────────────────────┼────────────────────┼───────────────────────────────────┤
│ Unauthenticated IP │ 60 req / minute    │ 2 concurrent sockets / IP         │
│ (Public Guest)     │ (Burst 10 req/sec) │ Max 10 symbol subscriptions       │
├────────────────────┼────────────────────┼───────────────────────────────────┤
│ Authenticated Free │ 300 req / minute   │ 5 concurrent sockets / User ID    │
│ Account            │ (Burst 30 req/sec) │ Max 50 symbol subscriptions       │
├────────────────────┼────────────────────┼───────────────────────────────────┤
│ Enterprise / Pro   │ 1,200 req / minute │ 15 concurrent sockets / User ID   │
│ (Future Phase)     │ (Burst 100 req/sec)│ Max 250 symbol subscriptions      │
└────────────────────┴────────────────────┴───────────────────────────────────┘
```

Rate limits are enforced at the Edge (Cloudflare / Nginx) and backed by Redis Token Bucket algorithms. Exceeding limits returns `HTTP 429 Too Many Requests` with a standard `Retry-After` header.

### 3.3 Protection Against Common Attack Vectors
1. **SQL Injection:** Prohibited through 100% enforcement of parameterized queries via `asyncpg` and `SQLAlchemy 2.0`.
2. **Cross-Site Request Forgery (CSRF):** Enforced via `SameSite=Strict` cookies and custom `X-Requested-With` headers on all state-mutating endpoints (`POST`, `PUT`, `DELETE`).
3. **Distributed Denial of Service (DDoS):** Mitigated by Cloudflare Edge proxying, blocking volumetric layer-7 attacks before traffic reaches origin servers.

---

## 4. Privacy Standards & Data Governance (DPDPA 2023 & GDPR)

Because OSTRA originates in India with global reach, it must comply with India's **Digital Personal Data Protection Act (DPDPA 2023)** and the European **GDPR**.

### 4.1 Data Minimization Principles
- OSTRA collects only data strictly required to deliver the service:
  - Account: Email address, hashed password, display name.
  - Telemetry: Hashed device identifier, IP address (for security audit), preferred theme (Amber Dark vs Warm Light).
  - Trading: User-created watchlists, chart layout templates, drawing coordinates, simulated paper orders.
- OSTRA does **not** collect phone numbers, government ID numbers (Aadhaar / PAN), or bank account details during Phase 1 MVP (since no real money is deposited or routed).

### 4.2 Right to Be Forgotten & Account Deletion
Under DPDPA Section 12 and GDPR Article 17, users have a legal right to erase their personal data:
- **In-App Account Deletion Trigger:** Users can navigate to `Profile -> Security -> Delete Account`.
- **Soft-Delete Grace Period:** The account is flagged `deleted_at = NOW()` and immediately deactivated for 30 days (allowing accidental deletion recovery).
- **Hard Purge:** After 30 days, an automated ARQ worker permanently purges the user's email, profile, watchlists, drawing objects, and paper trading ledgers from the database and backups.

---

## 5. Financial Regulatory Boundaries & Legal Safeguards

This is a critical legal requirement. We must establish the precise statutory boundary governing OSTRA's business model.

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                       FINANCIAL REGULATORY BOUNDARIES                       │
├──────────────────────────┬──────────────────────────┬───────────────────────┤
│ 1. TECHNICAL ANALYSIS &  │ 2. INVESTMENT ADVISORY & │ 3. BROKERAGE & ORDER  │
│    CHARTING PLATFORM     │    RESEARCH ANALYST      │    EXECUTION VENUE    │
│    (OSTRA CURRENT MODEL) │    (SEBI RIA / RA)       │    (SEBI BROKER REG)  │
├──────────────────────────┼──────────────────────────┼───────────────────────┤
│ • Interactive charts     │ • Explicit "BUY/SELL"    │ • Handling real money │
│ • Technical indicators   │   stock recommendations  │ • Routing live orders │
│ • User-drawn trendlines  │ • Guaranteed return      │   to exchange engine  │
│ • Price threshold alerts │   claims or tips         │ • Clearing & custody  │
│ • Paper trading (0-risk) │ • Portfolio management   │ • Margin lending      │
│                          │                          │                       │
│ STATUS: UNREGULATED      │ STATUS: STRICT SEBI      │ STATUS: STRICT SEBI   │
│ Requires NO SEBI License │ REGISTRATION MANDATORY   │ BROKER LICENSE REQ.   │
└──────────────────────────┴──────────────────────────┴───────────────────────┘
```

### 5.1 Why OSTRA Operates Outside SEBI RIA/RA Regulations
Under SEBI (Investment Advisers) Regulations, 2013 and SEBI (Research Analysts) Regulations, 2014:
- An entity is classified as an Investment Adviser *only* if it provides personalized financial advice or recommendations regarding buying, selling, or dealing in securities.
- **OSTRA is a Technology & Charting Tool Provider:**
  - OSTRA does **not** generate automated buy/sell stock tips.
  - Technical indicators (RSI, MACD, Moving Averages) are open mathematical formulas configured by the user, not proprietary investment recommendations.
  - Alert triggers are set directly by the user (e.g. "Alert me if RELIANCE crosses ₹1,300").
  - Paper trading uses virtual currency with zero monetary value.

### 5.2 Mandatory Statutory Disclaimers
To protect the company legally, the following disclaimer must appear in the website footer, app sign-in screen, and paper trading ticket:
> **STATUTORY DISCLAIMER:**  
> *"OSTRA is a technical charting, market analysis, and educational simulation platform. OSTRA is NOT a SEBI-registered Investment Adviser (RIA), Research Analyst (RA), Portfolio Manager, or Stock Broker. The charts, mathematical indicators, technical tools, quotes, and paper-trading simulations provided on this platform are strictly for educational, informational, and research purposes only. Nothing contained on OSTRA constitutes an offer, solicitation, or recommendation to buy, sell, or hold any security, commodity, currency, or cryptocurrency. Trading in financial markets involves substantial risk of capital loss. Users must consult a qualified SEBI-registered financial adviser before making any actual investment decisions."*

---

## 6. Security Audit Checklist Prior to Closed Beta

- [ ] All database queries utilize parameterized `asyncpg` execution.
- [ ] No API keys, database secrets, or private tokens exist in mobile APK or web bundles.
- [ ] TLS 1.3 enforced across all domain endpoints; HSTS enabled.
- [ ] CORS headers restricted strictly to verified OSTRA web domains (`https://ostra.trade`).
- [ ] Refresh token rotation (RTR) and token reuse detection active.
- [ ] Android local storage encrypted using Jetpack Security (`EncryptedSharedPreferences`).
- [ ] Rate-limiting token buckets verified on REST endpoints and WebSocket handshakes.
- [ ] Statutory educational disclaimer rendered on all public entry points.
