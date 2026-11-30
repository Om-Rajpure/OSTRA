# TradingView Android — Interaction Patterns & Usability Study

## 1. Touch & Gesture Mechanics

| Gesture / Trigger | Where Observed | Behavior & Feedback |
|---|---|---|
| **Single Tap (Watchlist Row)** | Watchlist (`[01_launch_home.png](screenshots/01_launch_home.png)`) | Opens **Instrument Details** as a drag-dismissible bottom sheet (`[11_instrument_details.png](screenshots/11_instrument_details.png)`) rather than immediately loading the heavy WebView chart. |
| **Swipe Left (Watchlist Row)** | Watchlist (`[06_watchlist_swipe.png](screenshots/06_watchlist_swipe.png)`) | Smoothly reveals 3 `65 dp`-wide square action buttons (Chart/Trade, Add Alert, Remove) behind the row. |
| **Vertical Flick (Symbol Wheel)** | Chart Bottom Toolbar (`[15_chart_clean_portrait.png](screenshots/15_chart_clean_portrait.png)`) | Cycles symbols (`SPX` → `NDQ` → `DJI`) in place with optional haptic ticks (`Picker vibrates`) and scroll magnifiers (`[19_settings_chart.png](screenshots/19_settings_chart.png)`). |
| **Long Press (Chart Canvas)** | Chart WebView (`[21_chart_crosshair.png](screenshots/21_chart_crosshair.png)`) | Enters **Crosshair Mode** with dashed crosshairs, dynamic top-left `OHLC` bar values, cursor timestamp pill, and right-axis price pill + **`+` quick-action button**. |
| **Long Press (Interval Tile)** | Interval Sheet (`[16_chart_timeframes.png](screenshots/16_chart_timeframes.png)`) | Inline tip teaches users: *"Use a long tap to add the interval to your favorites."* |
| **Pinch & Drag (Chart Canvas)** | Chart WebView | Horizontal drag pans bars; two-finger pinch zooms time density; vertical drag on the price axis rescales price scale. |
| **Drag Handle (Floating Toolbar)** | Chart (`[15_chart_clean_portrait.png](screenshots/15_chart_clean_portrait.png)`) | `:::` grip lets traders reposition the floating favorite-drawings pill around the canvas. |

---

## 2. Sheets, Dialogs, & Menus

- **Layered Bottom Sheets:** Nearly all secondary workflows (`Instrument Details`, `Interval`, `Drawings`, `Analysis Hub`, `Indicators`, `Paper Trading`, `Order Ticket`) slide up as rounded dark bottom sheets with a centered top grab handle (`~36 × 4 dp`).
- **Context Preservation:** When opening the **Order Ticket** (`[33_paper_order_ticket.png](screenshots/33_paper_order_ticket.png)`), the sheet stops at ~64% screen height, keeping the top ~36% of the live candlestick chart visible above it.
- **Floating Overflow Menus:** Watchlist `...` (`[08_watchlist_menu.png](screenshots/08_watchlist_menu.png)`) uses a compact floating dark card anchored below the trigger rather than a full-width sheet for 4 lightweight list actions.

---

## 3. Search & Discovery

- **Instant Filtering + Expression Support:** `Search (use = to do math)` lets traders search instruments or compute synthetic spreads (`=`).
- **Match Highlighting & Add-in-Place:** Matched ticker characters highlight in blue (`[32_search_eurusd.png](screenshots/32_search_eurusd.png)`), broker/exchange source is explicit (`OANDA`, `FXCM`, `ICE`), and `+` toggles to `✓` inline without closing search.

---

## 4. Loading, Empty, & Error States

- **Loading Skeletons (`[03_explore.png](screenshots/03_explore.png)`):** Explore displays dark structural skeleton silhouettes matching the exact `140 × 128 dp` sparkline card shapes (avatar circle, 2 text bars, jagged sparkline path) and `Top Stories` rows before data resolves — zero layout jump when loaded (`[27_explore_loaded.png](screenshots/27_explore_loaded.png)`).
- **Empty State (`[20_chart_tv_btn.png](screenshots/20_chart_tv_btn.png)`):** Paper Trading `Positions` tab shows centered concise copy: **"Nothing to show yet"** + *"Your account activity will appear here."*
- **Validation / Error States:**
  - *Non-tradable instrument (`[12_trade_brokers_sheet.png](screenshots/12_trade_brokers_sheet.png)`):* Clear illustrated modal explaining *"You can't trade the symbol TVC:NDQ at TradingView via Paper Trading"* with single `Ok` dismissal.
  - *Indicator error badge (`[15_chart_clean_portrait.png](screenshots/15_chart_clean_portrait.png)`):* Compact red circular `!` badge beside the legend collapse arrow instead of blocking the chart with a modal.

---

## 5. Usability Strengths & Friction Points

### Strengths to Adopt Conceptually
1. **Live chart + Order Ticket split view** so users see price levels while sizing trades.
2. **Skeleton cards matching real sparkline geometry** for perceived speed.
3. **Crosshair OHLC header swap + cursor `+` action** for exact bar inspection and one-tap alert/order placement.
4. **Adaptive landscape layout** (compacting bottom nav to `36 dp`, expanding chart actions from 4 to 12, flipping favorite drawings horizontal, and switching Indicators to a 2-pane table).

### Friction Points for OSTRA to Avoid
1. **Heavy promotional clutter & in-chart ads:** Black Friday banners across Watchlist/Explore/Menu and the CoinDCX overlay ad covering 25% of the portrait chart hurt focus and trust.
2. **Stacked modal trap:** Opening `Analysis Hub` → `Indicators` → `Editors' picks` → `Indicator Detail` stacks multiple modals on the Chart tab that persist across bottom-tab switches.
3. **Burying Chart Type & Indicators in `...` in portrait:** Requiring 2 taps (`...` → `Indicators`) for core TA actions slows mobile workflows.
4. **Small close targets on ads/overlays** (`14 × 14 dp` on the chart ad) — all interactive controls in OSTRA should maintain `≥ 44–48 dp` touch targets.
