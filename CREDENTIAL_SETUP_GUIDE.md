# OSTRA — Local Credential Configuration & Provider Setup Guide

**Document ID:** OSTRA-GUIDE-CREDS-01  
**Project:** OSTRA Multi-Market Trading, Technical Analysis & Simulation Platform  
**Target:** Local Development & Testing Environment  
**Security Notice:** Never commit actual secrets or paste private API keys into chat.  

---

## 1. Quick Start

1. Navigate to the API service directory:
   ```bash
   cd D:\Projects\OSTRA\services\api
   ```
2. Copy the example configuration to a local `.env` file:
   ```bash
   copy .env.example .env
   ```
3. Open `.env` in your local editor and configure the necessary provider credentials as outlined below.

---

## 2. Provider-by-Provider Configuration Instructions

### 2.1 Crypto Spot (Binance & Bybit) — Zero Configuration Required
- **Status:** **Ready immediately.**
- **Details:** Binance and Bybit provide open public REST and WebSocket endpoints for historical bars and live market ticks.
- **Action:** No API keys are needed for testing. The platform connects directly to public feeds.

### 2.2 Forex & Gold (BiQuote) — Zero Configuration Required
- **Status:** **Ready immediately for testing.**
- **Details:** BiQuote operates without a public API key for basic market data quotes.
- **Action:** No configuration needed. The adapter connects directly.

### 2.3 Indian Markets: NSE & BSE (FYERS API v3)
To enable live historical data and quote streaming from FYERS:

1. **Create a FYERS Account:**
   - Sign up at [FYERS](https://fyers.in/) and activate your trading account.
2. **Create an API App in the FYERS Developer Portal:**
   - Go to the [FYERS MyAPI Dashboard](https://myapi.fyers.in/).
   - Click **Create App**.
   - Set **App Name**: `OSTRA Terminal Test`.
   - Set **Redirect URL**: `http://localhost:8000/v1/market-data/fyers/callback`.
   - Permissions: Select `Data & Orders` (or `Data Only`).
   - Click **Create**.
3. **Configure Your Local `.env` File:**
   - Copy the **App ID** (e.g. `ABC1234567-100`) to `FYERS_APP_ID`.
   - Copy the **Secret ID** to `FYERS_APP_SECRET`.
   - Set `FYERS_REDIRECT_URI=http://localhost:8000/v1/market-data/fyers/callback`.
4. **Complete the Daily OAuth Login Flow:**
   - FYERS access tokens are valid for 1 trading day (expiring at market open the next day).
   - Start the OSTRA API service:
     ```bash
     python services/api/app/main.py
     ```
   - Open your browser and navigate to:
     `http://localhost:8000/v1/market-data/fyers/auth-url`
   - Copy the `auth_url` link and open it in your browser.
   - Log in with your FYERS mobile number, PIN, and TOTP.
   - After successful authentication, FYERS redirects back to `http://localhost:8000/v1/market-data/fyers/callback` with an `auth_code`.
   - The OSTRA backend automatically exchanges the `auth_code` for an active `access_token` and activates the live NSE/BSE feed.

---

## 3. Dukascopy Node (Historical Research Only)

- **Status:** **LOCKED FOR RESEARCH.**
- **Important:** Dukascopy Node is strictly a research and backtesting tool for historical tick dataset extraction. It is prohibited by architectural guardrails from serving live runtime chart requests.
- **Action:** No configuration is required. The runtime adapter blocks live execution by design.

---

## 4. US Stocks Provider (Open Decision)

- As detailed in `OSTRA_US_Market_Data_Provider_Evaluation.md`, US stock provider selection is currently open.
- If testing with **Alpaca Free Market Data (IEX)**:
  - Sign up at [Alpaca Markets](https://app.alpaca.markets/).
  - Generate Paper API Keys and add `ALPACA_API_KEY` and `ALPACA_API_SECRET` to `.env`.
- If testing with **Polygon.io**:
  - Sign up at [Polygon.io](https://polygon.io/) and add `POLYGON_API_KEY` to `.env`.
