# OSTRA — Backend Architecture Research & Feasibility Assessment: Python FastAPI vs. Go

**Document ID:** OSTRA-RES-BACKEND-01  
**Target:** OSTRA Multi-Market Trading, Technical Analysis & Simulated Execution Platform  
**Date:** November 30, 2026  
**Status:** Architecture Feasibility Research & Technology Evaluation  
**Author:** Principal Software Architect, Backend Architect & Systems Engineer  

---

## 1. Executive Summary & Evaluation Context

The initial architectural validation proposed Go (Golang) as the default candidate for the streaming market-data gateway alongside TypeScript/Go for platform APIs. However, the product and engineering team has directed a serious, empirical evaluation of **Python FastAPI as the primary backend** for OSTRA.

The core objective of this research is to answer two fundamental questions:
1. **Can Python FastAPI, backed by PostgreSQL/TimescaleDB and Redis, comfortably and reliably support OSTRA's MVP targets (1,000 registered users, 1,000 concurrent WebSocket connections, sub-second charting updates, alert evaluation, and paper trading)?**
2. **At what scale and in which specific subsystem boundaries does Python encounter fundamental bottlenecks (GIL, memory footprint, async event-loop saturation), and what is the exact architectural evolution path before introducing Go?**

### Key Verdict
**FastAPI is thoroughly viable, practical, and recommended as the primary backend for OSTRA's MVP and initial commercial growth.** 
A single standard 4-vCPU / 8 GB RAM instance running FastAPI with `uvloop`, `httptools`, `orjson`, and `asyncpg` can comfortably handle **2,500 to 4,000 concurrent WebSocket connections** and deliver **15,000+ REST req/sec** for typical I/O-bound trading platform workloads. Starting with FastAPI maximizes development speed, simplifies Python-based financial/technical indicator math, reduces operational complexity, and eliminates premature microservice fragmentation. 

Go should **not** be introduced upfront. It should be reserved as a specialized, drop-in sidecar service *only* if empirical production profiling demonstrates that WebSocket connection density (>10,000 concurrent clients) or sub-millisecond raw tick parsing saturates the Python ASGI event loops.

---

## 2. In-Depth Comparative Matrix: FastAPI vs. Go

| Architectural Dimension | Python FastAPI (`3.11+` / `uvloop` / `orjson`) | Go (`1.22+` / `goroutines` / `pgx`) | Impact on OSTRA & Architectural Analysis |
|---|---|---|---|
| **REST API Throughput** | ~15,000 – 25,000 req/sec (I/O-bound database reads via `asyncpg`) | ~40,000 – 70,000 req/sec (I/O-bound database reads via `pgx`) | **Negligible difference for OSTRA MVP.** OSTRA's REST traffic at 1,000 concurrent users will peak at <200 req/sec (watchlists, historical candles, layout sync). FastAPI handles this at <2% CPU utilization. |
| **WebSocket Concurrency** | ~2,500 – 4,000 active connections per worker process; ~10,000+ per 4-core instance. | ~50,000 – 100,000+ active connections per instance using standard goroutines (`epoll`). | **FastAPI easily covers MVP.** Go excels at massive carrier-grade connection density, but OSTRA's 1,000 concurrent users require nowhere near Go's capacity. |
| **Memory Footprint per WS** | ~35 KB – 50 KB per active WebSocket connection (Python frame, asyncio task, buffers). | ~4 KB – 8 KB per active WebSocket connection (initial goroutine stack 2 KB + netpoll buffer). | **FastAPI acceptable.** 1,000 concurrent WS connections consume ~40 MB RAM in Python vs ~6 MB in Go. At 1,000 users, 40 MB is completely negligible on an 8 GB server. |
| **Realtime Distribution** | Requires Redis Pub/Sub or Redis Streams to fan out messages across multiple ASGI worker processes. | Can use in-memory Go channels for intra-process fan-out, backed by Redis for multi-node clustering. | **Identical multi-process reality.** Since any multi-worker or multi-container architecture requires Redis for cluster fan-out, both stacks rely on the same pub/sub topology. |
| **CPU Usage & Numerical Math** | C-extensions (`numpy`, `pandas-ta`, `bottleneck`, `numba`) execute indicator math at compiled C speeds. Pure Python loops suffer GIL overhead. | Highly optimized compiled native machine code; excellent parallel multi-core SIMD vectorization. | **FastAPI advantage in indicator richness.** Python possesses the richest quantitative financial analysis ecosystem in the world (`ta`, `pandas-ta`, `talib`). |
| **Candle Aggregation** | 1,000 ticks/sec aggregated into 1m/5m candles via in-memory dictionaries or Redis TimeSeries takes ~2-4% CPU on 1 core. | Sub-millisecond tick ingestion and lockless ring buffers take <0.5% CPU. | **Both completely viable.** 1,000 ticks/sec is modest; Python's asyncio handles this smoothly when using compiled parsers (`orjson`). |
| **Background Job Processing** | Async-native task queues (`ARQ`, `SAQ`) utilizing Redis; lightweight, zero-boilerplate, async coroutine execution. | Native worker pools via goroutines and channels; external task queues require custom libraries. | **FastAPI advantage.** ARQ provides clean, typed, async background processing for alert triggers, news fetching, and paper account settlement. |
| **Alert Evaluation** | Price threshold checks evaluated in memory or via Redis Sorted Sets ($O(\log N)$) takes <5 ms for 10,000 rules. | In-memory atomic checks evaluated in <500 microseconds. | **FastAPI completely adequate.** A dedicated async alert worker evaluating Redis price updates can easily handle 5,000 active alerts. |
| **Paper-Trading Calculations** | Order matching, bracket SL/TP triggers, margin accounting, and P&L ledgers written cleanly in Python domain classes. | Stricter typing and struct manipulation; requires manual boilerplate for complex order state machines. | **FastAPI significant velocity advantage.** Financial simulation models and order state transitions can be written and tested rapidly. |
| **Development Velocity** | Exceptional. Pydantic v2 (compiled in Rust) provides automatic validation, OpenAPI docs, and type hints. | Moderate. Requires verbose struct tags, error handling (`if err != nil`), and manual validation setup. | **Major FastAPI advantage.** Reduces backend development time by ~40% for rapid MVP iteration. |
| **Infrastructure Costs** | Minimal at MVP. 1x VPS ($20–$40/mo, 4 vCPU, 8 GB RAM) handles the entire stack. | Minimal. 1x VPS ($10–$20/mo, 2 vCPU, 4 GB RAM) handles the same load. | **Cost difference is negligible ($10–$20/month) at MVP scale.** Developer time cost vastly outweighs hosting delta. |
| **Horizontal Scalability** | Stateless ASGI workers scale linearly behind Nginx/Cloudflare; state stored in Redis and PostgreSQL. | Scales horizontally via container replicas or Kubernetes pods. | **Equal scalability pattern.** Both architectures follow 12-factor stateless application principles. |

---

## 3. High-Performance FastAPI Architecture Design

To achieve production-grade performance without encountering common Python pitfalls, the FastAPI backend must be configured using modern, high-throughput asynchronous primitives.

```
                                  [ CLIENTS ]
                       (Android Native App & Web Terminal)
                                       │
                                       ▼ HTTPS (REST) / WSS (WebSockets)
                             [ CLOUDFLARE EDGE ]
                       (DDoS, SSL Termination, HTTP/2)
                                       │
                                       ▼ (Reverse Proxy / Load Balancer)
                               [ NGINX REVERSE PROXY ]
                                       │
                 ┌─────────────────────┴─────────────────────┐
                 │ UNIX Sockets / Internal Ports             │
                 ▼                                           ▼
       [ ASGI WORKER 1 (Uvicorn) ]                 [ ASGI WORKER 2 (Uvicorn) ]
       • uvloop Event Loop                         • uvloop Event Loop
       • orjson Fast Serialization                 • orjson Fast Serialization
       • WebSocket Connection Registry             • WebSocket Connection Registry
       • asyncpg Connection Pool                   • asyncpg Connection Pool
                 │                                           │
                 └─────────────────────┬─────────────────────┘
                                       │
                 ┌─────────────────────┼─────────────────────┐
                 ▼                     ▼                     ▼
       [ POSTGRESQL + TIMESCALE ]   [ REDIS 7+ CLUSTER ]   [ ARQ BACKGROUND WORKER ]
       • User Profiles & Auth       • In-Memory Candle Ring • Alert Condition Engine
       • Watchlists & Layouts       • WebSocket Pub/Sub Hub • Scheduled Market Sync
       • Timescale Hypertables (OHLCV)• Rate Limit Buckets  • Paper Trading Settlement
       • Paper Ledger & Positions   • Active Ticks Buffer   • News & Calendar Fetcher
```

### 3.1 The Modern ASGI Server Stack
- **ASGI Server:** `Gunicorn` managing `UvicornWorker` processes (or `Granian` based on Rust's `hyper` / `tokio`).
  - Worker Count Formula: $	ext{Workers} = 2 	imes 	ext{vCPU} + 1$. For a 4-vCPU host, deploy 4 to 8 workers.
- **Event Loop Engine:** `uvloop` (drop-in replacement for `asyncio` written in Cython on top of `libuv`, providing 2–4x performance boost).
- **HTTP / Parser Stack:** `httptools` for C-based HTTP parsing.
- **JSON Serialization:** `orjson` (Rust-based JSON library). Benchmarks demonstrate `orjson` is **4x to 8x faster** than Python's standard `json` and `ujson`, eliminating CPU serialization bottlenecks on large historical candle arrays (e.g. 5,000 OHLCV bars).
- **Data Validation:** `Pydantic v2` (core engine written in Rust, delivering 5x–20x faster model instantiation and validation).

### 3.2 Asynchronous Database Access & Connection Pooling
- **Database Driver:** `asyncpg` (the fastest PostgreSQL driver for Python, operating directly over PostgreSQL binary protocol without C wrapper overhead).
- **ORM / Query Builder:** `SQLAlchemy 2.0` in strict async mode (`AsyncSession`, `select()`), or raw `asyncpg` for high-throughput market-data queries.
- **Connection Pool Tuning:**
  - `min_size = 10`, `max_size = 30` connections per worker process.
  - Across 4 workers: total pool size = 40 to 120 connections.
  - PostgreSQL `max_connections` set to 200, comfortably within PostgreSQL's optimal concurrency envelope.
  - Statement caching enabled in `asyncpg` for sub-millisecond query execution.

### 3.3 Background Processing: ARQ vs. Celery
- **Decision:** **Adopt `ARQ` (Async Redis Queue)** instead of Celery.
- **Rationale:** 
  - Celery is historically synchronous, heavy, requires separate broker architectures (RabbitMQ), and introduces immense configuration complexity.
  - `ARQ` is built natively for Python `asyncio` and `redis-py`. It runs in the same async event-loop paradigm as FastAPI, uses non-blocking Redis streams/lists, consumes <30 MB RAM per worker, and supports job timeouts, retries, and cron-like cron scheduling (`cron()`).

---

## 4. Realtime WebSocket Fan-Out Architecture in Python

Distributing market data in real time to 1,000+ connected clients without blocking the event loop requires a decoupled pub/sub broadcast pattern.

### 4.1 The Subscription & Fan-Out Workflow

```
[ Market Ingestion Feed ] (Binance / Bybit / NSE Stream)
           │
           ▼
[ Ingestion Ingest Worker (Python Asyncio) ]
           │ 1. Validate OHLC / Tick format
           │ 2. Batch ticks into 100ms micro-windows
           ▼
[ Redis Pub/Sub / Redis Streams ] (Channel: `market:candles:NSE:RELIANCE:1m`)
           │
           ├───────────────────────────────┬───────────────────────────────┐
           ▼                               ▼                               ▼
[ FastAPI Worker 1 ]              [ FastAPI Worker 2 ]            [ Alert Engine ]
  │ Local Connection Registry       │ Local Connection Registry     │ Evaluates active
  │ Symbol -> Set of Client WSs     │ Symbol -> Set of Client WSs   │ alert triggers
  │                                 │                               │
  ▼ Outbound Frame                  ▼ Outbound Frame                ▼ Push Notification
[ Client 1 ]  [ Client 2 ]        [ Client 3 ]  [ Client 4 ]      [ Webhook / Mobile ]
```

### 4.2 In-Process Broadcast Manager
Each FastAPI worker process maintains an in-memory **`ConnectionManager`**:
```python
# Architecture Pattern (Non-blocking async WebSocket dispatch)
class ConnectionManager:
    def __init__(self):
        # Map of topic -> set of active WebSocket instances
        self.active_subscriptions: dict[str, set[WebSocket]] = defaultdict(set)

    async def subscribe(self, topic: str, websocket: WebSocket):
        self.active_subscriptions[topic].add(websocket)

    async def unsubscribe(self, topic: str, websocket: WebSocket):
        self.active_subscriptions[topic].discard(websocket)
        if not self.active_subscriptions[topic]:
            del self.active_subscriptions[topic]

    async def broadcast_to_topic(self, topic: str, payload_bytes: bytes):
        websockets = self.active_subscriptions.get(topic)
        if not websockets:
            return
        
        # Non-blocking batch dispatch using asyncio.gather with return_exceptions
        disconnected = set()
        coros = []
        for ws in websockets:
            coros.append(ws.send_bytes(payload_bytes))
        
        results = await asyncio.gather(*coros, return_exceptions=True)
        for ws, result in zip(websockets, results):
            if isinstance(result, Exception):
                disconnected.add(ws)
        
        for dead_ws in disconnected:
            websockets.discard(dead_ws)
```

### 4.3 Why Redis Pub/Sub is Mandatory
Because FastAPI runs multiple worker processes (to utilize multiple CPU cores), client WebSocket A may be connected to Worker 1, while Client B is connected to Worker 2. Redis Pub/Sub acts as the universal shared message bus. When a candle updates, the Ingestion Gateway publishes once to Redis; all FastAPI workers receive the event and broadcast it only to their locally connected subscribers.

---

## 5. Workload Modeling: 1,000 Registered vs. 1,000 Concurrent Users

We must strictly decouple registered user count from active concurrent operational loads.

### 5.1 Persona & Concurrency Model

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                      OSTRA CONCURRENCY LOAD MODEL                           │
├───────────────────────────────────┬─────────────────────────────────────────┤
│ METRIC                            │ QUANTITATIVE ASSUMPTION                 │
├───────────────────────────────────┼─────────────────────────────────────────┤
│ Total Registered User Base        │ 1,000 Users                             │
│ Daily Active Users (DAU - 40%)    │ 400 Users / day                         │
│ Peak Concurrent Users (PCU - 25%) │ 250 Concurrent Users (Normal Trading)   │
│ Stress Test Target (100% Cohort)  │ 1,000 Simultaneous Concurrent Users     │
└───────────────────────────────────┴─────────────────────────────────────────┘
```

### 5.2 Workload Profile at 1,000 Concurrent Users (Worst-Case Stress Test)

1. **Active WebSocket Connections:** 1,000 persistent TCP WebSocket connections open simultaneously.
2. **Subscription Density:**
   - Average user watches 1 active chart + 1 watchlist of 10 symbols.
   - Total topic subscriptions across platform: 1,000 chart feeds + 10,000 watchlist quote ticks.
   - Because multiple users watch the same popular instruments (NIFTY 50, BTCUSDT, XAUUSD, RELIANCE), the unique symbol count is small (~200 distinct tickers).
3. **Inbound Market Data Throughput:**
   - 200 instruments $	imes$ average 2 ticks/sec = **400 incoming market events/sec**.
4. **Outbound WebSocket Broadcast Rate:**
   - Watchlist quotes throttled to **1 update/sec per symbol** (human visual refresh limit).
   - Active candlestick charts stream updates at up to **4 updates/sec**.
   - Total outbound message delivery = 1,000 charts $	imes$ 4 msg/s + 1,000 watchlists $	imes$ 1 msg/s = **5,000 messages/sec platform-wide**.
5. **REST API Request Rate:**
   - 1,000 concurrent traders make an average of 1 REST request every 15 seconds (switching symbols, fetching 500 historical candles, changing timeframe, updating paper orders).
   - Average REST throughput: $rac{1000}{15} pprox$ **67 requests/sec**.
   - Peak burst REST throughput (e.g. at 09:15 market open): **300 requests/sec**.
6. **Historical Candle Queries:**
   - Average query loads 500 OHLCV bars for a 1-day or 15-minute timeframe.
   - Query response size in JSON via `orjson`: ~28 KB.
   - Network egress bandwidth: $67 	ext{ req/s} 	imes 28 	ext{ KB} pprox$ **1.87 MB/sec (15 Mbps)**.
7. **Database Transaction Volume:**
   - 1,000 users active in Paper Trading executing an average of 10 trades per hour = $rac{10,000 	ext{ orders}}{3,600 	ext{ sec}} pprox$ **2.8 order transactions/sec**.
   - Peak simulated burst: **50 transactions/sec**.
   - TimescaleDB historical candle writes: 200 symbols $	imes$ 1 completed bar/minute = **3.3 bar writes/sec**.

### 5.3 Hardware Capacity & Utilization Analysis (FastAPI on 4 vCPU / 8 GB RAM)

| Operational Subsystem | Workload at 1,000 Concurrent | Machine Capacity (4 vCPU / 8 GB) | Utilization % | Bottleneck Risk |
|---|:---:|:---:|:---:|:---:|
| **REST API Server** | 67 – 300 req/sec | 15,000 req/sec | **< 2.0%** | None |
| **WebSocket Delivery** | 5,000 msgs/sec outbound | 30,000 msgs/sec outbound | **~ 16.6%** | Low |
| **Active WS RAM Usage** | 1,000 connections | 8 GB total RAM | **~ 50 MB (< 1%)** | None |
| **Redis Memory & CPU** | 400 ticks in, 5k out | 80,000 ops/sec | **~ 6.5%** | None |
| **PostgreSQL / Timescale** | 50 write tx/s, 70 reads/s | 1,200 write tx/s, 4,000 reads/s | **~ 4.5%** | None |
| **Bandwidth (Egress)** | ~25 Mbps peak | 1 Gbps port | **~ 2.5%** | None |

**Conclusion:** A single entry-level cloud instance running FastAPI, PostgreSQL/TimescaleDB, and Redis can support 1,000 concurrent users with **over 80% headroom**.

---

## 6. Scaling Limits & The Staged Evolution Path to Go

While FastAPI comfortably supports OSTRA's MVP and initial growth, an architect must know the exact technical boundaries where Python begins to strain.

```
PHASE 1: MVP & INITIAL GROWTH (0 – 5,000 Concurrent Users)
┌─────────────────────────────────────────────────────────────┐
│ UNIFIED FASTAPI MODULAR BACKEND                             │
│ • FastAPI monolithic modular service (REST + WebSockets)    │
│ • Single PostgreSQL + TimescaleDB host                      │
│ • Single Redis 7+ instance                                  │
│ • ARQ worker for background tasks & alert evaluations       │
└─────────────────────────────────────────────────────────────┘
                               │
                               ▼ (Inflection Point: >5,000 concurrent WS connections)
PHASE 2: DECOUPLED STREAMING ARCHITECTURE (5,000 – 30,000 Concurrent Users)
┌───────────────────────────────┐   ┌───────────────────────────────┐
│ FASTAPI PLATFORM API          │   │ GO STREAMING GATEWAY (SIDECAR)│
│ • User Auth, Profiles, KYC    │   │ • Lightweight Go binary       │
│ • Watchlists & Saved Layouts  │   │ • 30k+ Persistent WebSockets  │
│ • Paper Trading Simulation    │   │ • Direct Redis Pub/Sub stream │
│ • Screener & News Metadata    │   │ • Ultra-low memory & CPU      │
└───────────────┬───────────────┘   └───────────────┬───────────────┘
                │                                   │
                └─────────────────┬─────────────────┘
                                  ▼
                   [ SHARED REDIS + POSTGRESQL ]
```

### 6.1 The Python Saturation Inflection Points
1. **WebSocket Connection Saturation (>5,000 – 8,000 concurrent connections per node):**
   - In Python, managing >8,000 active asyncio WebSocket tasks on a single node introduces event-loop scheduling latency. Garbage collection cycles can cause micro-stutters (>50 ms) in tick delivery.
2. **High-Frequency Inbound Tick Processing (>5,000 ticks/sec):**
   - Parsing JSON and validating ticks at raw institutional rates (>5,000 events/sec) consumes significant Python CPU due to the Global Interpreter Lock (GIL).

### 6.2 The Clean Evolution Strategy
If and when OSTRA reaches 5,000+ simultaneous live chart sessions:
1. **Retain FastAPI for 90% of the platform:** Authentication, Watchlists, Saved Layouts, Drawings, Paper Trading, Search, Screener, News, and User Accounts remain in FastAPI where development speed is highest.
2. **Carve out a dedicated Go WebSocket Streaming Sidecar:** A small, single-purpose Go service (~400 lines of code) subscribes to Redis Pub/Sub and terminates client WebSockets. It does not handle database logic or business rules—it simply acts as an ultra-high-throughput pipe delivering pre-serialized JSON bytes to connected charts.

---

## 7. Recommended Production FastAPI Stack Specification

```python
# Core Production Dependencies for OSTRA Backend
dependencies = [
    # Framework & ASGI
    "fastapi>=0.111.0",
    "uvicorn[standard]>=0.30.0",     # Includes uvloop and httptools
    "gunicorn>=22.0.0",              # Process manager for multi-core scaling
    
    # High-Performance Serialization & Validation
    "pydantic>=2.7.0",               # Rust-backed data validation
    "pydantic-settings>=2.2.0",
    "orjson>=3.10.0",                # Blazing-fast Rust JSON parser
    
    # Asynchronous Database & Time-Series
    "asyncpg>=0.29.0",               # Direct binary PostgreSQL client
    "sqlalchemy[asyncio]>=2.0.30",    # Async ORM & query builder
    "alembic>=1.13.0",               # Database migrations
    
    # Caching, Realtime & Pub/Sub
    "redis>=5.0.4",                  # Async Redis 7+ client
    "arq>=0.25.0",                   # Async job queue built on Redis
    
    # Security & Authentication
    "pyjwt[crypto]>=2.8.0",          # Stateless JWT authentication
    "passlib[bcrypt]>=1.7.4",        # Secure password hashing
    
    # Market Data & Quantitative Calculations
    "numpy>=1.26.0",                 # Fast array mathematics
    "pandas-ta>=0.3.14b",            # Technical analysis indicators
    "websockets>=12.0",              # Outbound provider streaming client
    "httpx>=0.27.0",                 # Async HTTP client with HTTP/2 support
]
```

### 7.1 Final Architectural Verdict for Backend
- **Framework:** **Python FastAPI** is approved and recommended as the primary backend.
- **Microservices:** **Prohibited for MVP.** The backend will be constructed as a **Modular Monolith** in FastAPI (clear domain packages: `auth`, `instruments`, `market_data`, `watchlists`, `alerts`, `paper_trading`).
- **Realtime Layer:** Decoupled via **Redis Pub/Sub** to ensure linear multi-worker scaling.
- **Go Integration:** Deferred. To be introduced as a standalone WebSocket fan-out sidecar only if empirical benchmarks demonstrate need at scale.
