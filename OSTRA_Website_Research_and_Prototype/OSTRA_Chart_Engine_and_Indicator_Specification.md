# OSTRA — Chart Engine Mathematics, Indicator Formulas & Rendering Architecture

**Document ID:** OSTRA-SPEC-CHART-04  
**Target:** OSTRA Multi-Market Trading, Technical Analysis & Simulated Execution Platform  
**Date:** November 30, 2026  
**Status:** Comprehensive Technical Specification for Native Chart Engine  
**Author:** Principal Software Architect, Graphics Rendering Specialist & Quantitative Engineer  

---

## 1. Executive Summary & Core Engineering Philosophy

The chart canvas is the flagship feature and primary differentiator of OSTRA. 

Many modern financial web applications embed sluggish third-party iframes or generic charting libraries that drop frames during rapid tick updates, introduce visual clutter, or fail to handle cross-market session rules. OSTRA enforces a **dedicated, high-performance rendering architecture**:
- **Mobile (Android):** 100% Native **Kotlin Canvas** rendering (`android.graphics.Canvas` / Compose `DrawScope`). WebViews are strictly prohibited.
- **Web Terminal:** Dedicated **HTML5 Canvas 2D** rendering engine sharing mathematical projection algorithms with Android.
- **Shared Mathematical Contracts:** Coordinate projections, timeframe decimation, indicator calculation algorithms, and drawing tool serialization are standardized across all platforms.

---

## 2. Candlestick Construction & Timeframe Mechanics

### 2.1 Candle Bucket Boundaries & Aggregation Logic
A candlestick bar represents the price action of an instrument over a discrete time window $[T_{	ext{start}}, T_{	ext{end}})$:
- **Interval Definition:** For a timeframe interval $\Delta t$ (e.g. 1 minute $= 60,000 	ext{ ms}$), the start timestamp $T_{	ext{start}}$ of any incoming tick with timestamp $t$ is computed via integer division:
  $$T_{	ext{start}} = \lfloor rac{t}{\Delta t} floor 	imes \Delta t, \quad T_{	ext{end}} = T_{	ext{start}} + \Delta t$$
- **OHLC Aggregation Algorithm:**
  - $O$ (Open): Price of the very first tick received where $t \ge T_{	ext{start}}$.
  - $H$ (High): $\max(	ext{tick\_price})$ for all ticks in $[T_{	ext{start}}, T_{	ext{end}})$.
  - $L$ (Low): $\min(	ext{tick\_price})$ for all ticks in $[T_{	ext{start}}, T_{	ext{end}})$.
  - $C$ (Close): Price of the most recent tick received in the interval.
  - $V$ (Volume): $\sum 	ext{tick\_volume}$ in the interval.
- **Candle Finalization (`is_final = true`):**
  - A candle is marked final when either:
    1. A new tick arrives with timestamp $t \ge T_{	ext{end}}$.
    2. A timer reaches $T_{	ext{end}} + 	ext{grace\_period}$ (e.g. 500 ms) without ticks, closing the bar in illiquid markets.

### 2.2 Time Scale Spacing: Equidistant vs. Linear Chronological
- **Linear Chronological Time:** Renders time continuously on the X-axis. Weekends (Friday 16:00 to Monday 09:30) and overnight non-trading hours appear as vast, empty blank horizontal voids.
- **Equidistant Bar Spacing (Standard Trading Practice):**
  - OSTRA charts enforce **Equidistant Bar Indexing**. Each completed candle is assigned a sequential integer index $i \in [0, N-1]$.
  - The horizontal X-position on screen is determined by the index $i$, **skipping non-trading hours, weekends, and holidays entirely**.
  - This eliminates jarring empty spaces while keeping moving averages and drawing trendlines continuous and meaningful.

### 2.3 Handling Missing Candles & Illiquid Instruments
When an illiquid stock receives zero trades during an active market session (e.g. from 11:20 to 11:25 IST):
- **Rule:** Do **not** invent phantom trades. If no trades occurred, no candle is plotted, or an explicit flat bar ($O=H=L=C=	ext{prevClose}$, $V=0$) is rendered *only* if the session is confirmed open.
- When the market is closed, zero bars are added.

---

## 3. Mathematical Indicator Specifications & Calculation Conventions

Discrepancies frequently arise between trading platforms because indicator smoothing formulas vary. OSTRA explicitly documents and standardizes its mathematical conventions:

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                       INDICATOR FORMULA CONVENTIONS                         │
├───────────────────┬─────────────────────────────────────────────────────────┤
│ INDICATOR         │ EXACT MATHEMATICAL FORMULA / CONVENTION                 │
├───────────────────┼─────────────────────────────────────────────────────────┤
│ 1. SMA (Simple)   │ SMA_n(t) = (1/n) * SUM_{i=0}^{n-1} Close(t - i)         │
│                   │                                                         │
│ 2. EMA (Standard) │ EMA_t = alpha * Close_t + (1 - alpha) * EMA_{t-1}       │
│                   │ Multiplier alpha = 2 / (n + 1); Seeded with first Close │
│                   │                                                         │
│ 3. RSI (Wilder)   │ RSI = 100 - (100 / (1 + RS)), RS = AvgGain / AvgLoss    │
│                   │ CRUCIAL: Uses Wilder's Smoothing: alpha = 1 / n         │
│                   │ (Equivalent to an EMA with period 2n - 1)               │
│                   │                                                         │
│ 4. MACD           │ MACD Line = EMA_12(Close) - EMA_26(Close)               │
│                   │ Signal Line = EMA_9(MACD Line)                          │
│                   │ Histogram = MACD Line - Signal Line                     │
│                   │                                                         │
│ 5. Bollinger Bands│ Middle Band = SMA_20(Close)                             │
│                   │ Upper Band = Middle + (k * StdDev_20), Lower = Middle - │
│                   │ StdDev_20 calculated using sample standard deviation    │
│                   │                                                         │
│ 6. VWAP           │ VWAP = SUM(P_typical * Volume) / SUM(Volume)            │
│                   │ P_typical = (High + Low + Close) / 3                    │
│                   │ CRUCIAL: RESETS TO ZERO AT SESSION OPEN (INTRADAY ONLY) │
│                   │                                                         │
│ 7. ATR (Wilder)   │ TR = max(H - L, |H - C_prev|, |L - C_prev|)             │
│                   │ ATR_n = Wilder_Smooth_n(TR)                             │
│                   │                                                         │
│ 8. Supertrend     │ Basic Upper = (H + L)/2 + (Multiplier * ATR)            │
│                   │ Basic Lower = (H + L)/2 - (Multiplier * ATR)            │
│                   │ Trailing logic locks bands until Close crosses reverse  │
└───────────────────┴─────────────────────────────────────────────────────────┘
```

### 3.1 Critical Discrepancy Note: RSI and ATR Smoothing
- In naive implementations, RSI and ATR are smoothed using standard exponential moving averages ($lpha = rac{2}{n+1}$).
- In institutional platforms (TradingView, Bloomberg), J. Welles Wilder's original smoothing is strictly enforced ($lpha = rac{1}{n}$).
- **OSTRA Standard:** OSTRA strictly implements **Wilder's Smoothing (RMA)** for RSI and ATR to guarantee that technical readings match global benchmark values exactly.

### 3.2 The VWAP Session Reset Rule
- Volume-Weighted Average Price (VWAP) is an **intraday benchmark**.
- **Fatal Error to Avoid:** Allowing VWAP sums to accumulate across days.
- **Rule:** The VWAP accumulator ($\sum P_t V_t$ and $\sum V_t$) must reset to zero at the exact start of every trading session (e.g. 09:15 IST for NSE, 09:30 EST for NYSE). For 24/7 Crypto, VWAP resets daily at 00:00:00 UTC.

---

## 4. Drawing Tools Geometry & Data-Coordinate Transformation

Drawings (trendlines, Fibonacci retracements, pitchforks, rectangles) must remain anchored to the correct market events regardless of user panning, zooming, timeframe switching, or screen resizing.

```
                   [ DRAWING COORDINATE ANCHORING ]
┌─────────────────────────────────────────────────────────────────────────────┐
│ PERSISTED MODEL (DATA SPACE)                                                │
│ Point 1: (Timestamp = 1732958400000, Price = 3652.50)                       │
│ Point 2: (Timestamp = 1732962000000, Price = 3680.00)                       │
└──────────────────────────────────────┬──────────────────────────────────────┘
                                       │ Real-time projection
                                       ▼ Viewport(T_min, T_max, P_min, P_max)
┌─────────────────────────────────────────────────────────────────────────────┐
│ RENDERED VIEWPORT (SCREEN PIXELS)                                           │
│ Screen Point 1: (X = 412.5 px, Y = 284.0 px)                                │
│ Screen Point 2: (X = 580.2 px, Y = 192.4 px)                                │
└─────────────────────────────────────────────────────────────────────────────┘
```

### 4.1 Linear Projection Formulas
Given a chart viewport with visible horizontal index range $[I_{\min}, I_{\max}]$ and vertical price range $[P_{\min}, P_{\max}]$:
$$X(i) = 	ext{paddingLeft} + \left( rac{i - I_{\min}}{I_{\max} - I_{\min}} ight) 	imes 	ext{canvasWidth}$$
$$Y(P) = 	ext{paddingTop} + \left( rac{P_{\max} - P}{P_{\max} - P_{\min}} ight) 	imes 	ext{canvasHeight}$$

### 4.2 Drawing Tool Implementation Matrix

| Tool Category | Tools Supported | Mathematical Data Representation |
|---|---|---|
| **Trend Lines** | Trendline, Ray, Extended Line, Horizontal/Vertical Line | Array of 2 anchor points $[(T_1, P_1), (T_2, P_2)]$; Ray extends slope to canvas edge. |
| **Fibonacci** | Fib Retracement, Fib Extension | Vertical range $|P_2 - P_1|$ multiplied by canonical ratios: `0.0, 0.236, 0.382, 0.5, 0.618, 0.786, 1.0, 1.618`. |
| **Geometry** | Support/Resistance Box (Rectangle), Parallel Channel | Rectangle defined by opposite corners $[(T_1, P_1), (T_2, P_2)]$; Channel uses 3 points. |
| **Risk / Reward** | Long Position, Short Position | Entry Price $P_{	ext{entry}}$, Stop Loss $P_{	ext{sl}}$, Target $P_{	ext{tp}}$. Calculates Risk-to-Reward Ratio: $R = rac{|P_{	ext{tp}} - P_{	ext{entry}}|}{|P_{	ext{entry}} - P_{	ext{sl}}|}$. |
| **Annotation** | Text Note, Callout Balloon | Anchor point $(T_1, P_1)$ with text payload and arrow offset vector $(\Delta x, \Delta y)$. |

---

## 5. Crosshair Mechanics & Interaction HUD

1. **Free-Float vs. Magnet Snapping:**
   - *Free-Float Mode:* Crosshair follows the user's cursor or touch position continuously.
   - *Magnet Mode (Weak / Strong):* Evaluates the candle nearest to cursor X. Snaps the horizontal crosshair Y directly to the nearest of $\{Open, High, Low, Close\}$. Weak magnet snaps within a 20 px threshold; Strong magnet snaps unconditionally.
2. **Dynamic Header Telemetry Bar:**
   - As crosshair moves, the top-left HUD updates instantly:
     `O: 3,640.20  H: 3,665.10  L: 3,630.50  C: 3,652.32  +86.02 (+2.41%)  Vol: 783.28K`
   - Active indicator values (e.g. `EMA(20): 3,631.10`, `RSI(14): 64.2`) dynamically display their numerical value at that specific historical bar.

---

## 6. Rendering Engine Comparison: Native Android vs. Web Canvas

### 6.1 Android Rendering Engine: Native Kotlin Canvas
- **Architecture:** Android custom `View` with `onDraw(canvas: Canvas)` or Jetpack Compose `Canvas(modifier = ...)` with `DrawScope`.
- **Performance Characteristics:**
  - Direct hardware-accelerated 2D pipeline backed by Android's Skia graphics engine.
  - Sub-millisecond draw pass for 100 visible candlesticks ($< 2 	ext{ ms}$).
  - Zero garbage collection overhead when reusing pre-allocated `Path`, `Paint`, and `RectF` buffers.
  - Native gesture detectors (`ScaleGestureDetector`, `GestureDetector`) seamlessly arbitrate pinch-zoom and panning.

### 6.2 Web Rendering Engine: HTML5 Canvas 2D vs. WebGL
- **HTML5 Canvas 2D (`CanvasRenderingContext2D`):**
  - *Strengths:* Exceptional text rendering on price/time scales, straightforward clipping paths, zero shader compilation overhead, native retina DPI scaling via `devicePixelRatio`.
  - *Benchmark:* Can comfortably render 1,000 candlesticks, 10 indicators, and 50 drawing objects at a sustained 60 FPS.
- **WebGL:**
  - *Strengths:* Can render 1,000,000+ raw data points for high-frequency scientific data.
  - *Weaknesses:* Complex shader pipelines, poor native font rendering on axes, high memory consumption on mobile web browsers.
- **Verdict for Web:** **HTML5 Canvas 2D is the approved rendering technology for OSTRA Web Terminal.** WebGL introduces unnecessary complexity without providing visible benefit for financial charting viewports (which rarely exceed 300 visible bars simultaneously).

---

## 7. Shared Data Contracts & Protobuf Architecture

To guarantee that Android and Web render identical numbers and synchronize drawings flawlessly, data contracts are standardized using Protocol Buffers (`.proto`):

```protobuf
syntax = "proto3";
package ostra.chart.v1;

message Candle {
  int64 timestamp = 1;      // UTC epoch milliseconds
  double open = 2;
  double high = 3;
  double low = 4;
  double close = 5;
  double volume = 6;
  bool is_final = 7;
}

message DrawingPoint {
  int64 timestamp = 1;
  double price = 2;
}

message DrawingObject {
  string id = 1;
  string tool_type = 2;     // "TRENDLINE", "FIB_RETRACE", "RECTANGLE"
  repeated DrawingPoint points = 3;
  string stroke_color = 4;
  float stroke_width = 5;
  string fill_color = 6;
  bool is_locked = 7;
}
```

This guarantees 100% mathematical fidelity and effortless cross-platform synchronization.
