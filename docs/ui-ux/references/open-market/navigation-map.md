# Open Market Android — Navigation Map

## 1. Global Navigation Architecture

Open Market uses a **Chart-First Hub & Bottom-Sheet** model anchored by a **5-slot Bottom Navigation Bar** (`~64 dp` bar + gesture area) whose **center slot is a dynamic Market Context Pill** (`SPY · 15m · NYSE`) rather than a generic icon.

```
+-----------------------------------------------------------------------------+
|                        OPEN MARKET BOTTOM DOCK                              |
+-------------+-------------+-----------------------+-------------+-----------+
|  Watchlist  |     Ask     |  [SPDR] SPY           | Indicators  |   More    |
|  @(88,2234) | @(260,2234) |         15m · NYSE    | @(820,2234) | @(992,2234)|
+-------------+-------------+-----------------------+-------------+-----------+
```

- **Collapsible Chrome (`[v]`):** Tapping `Hide navigation bar` (`44 × 28 dp` tab above `More`) collapses the bottom dock and quick-interval strip to maximize chart space.
- **Landscape Adaptation:** Collapses the double-row bottom area into a **single horizontal toolbar** (`Intervals 15m 1h 4h 1d +` on the left; `SPY` pill, Bookmark, Indicators, `...` More, and `[v]` hide tab on the right).

---

## 2. Screen-to-Screen Flow Map

```
[App Launch] (No Forced Login)
  └──► [Chart Workspace] (Default Home: SPY 15m · NYSE)
         ├── Top Header:
         │     ├── Tap 'SPY' ticker ──────────► [Market Search Sheet]
         │     ├── Tap Bookmark+ ─────────────► [Sign-in Sheet] (if guest) / Saves to Watchlist
         │     ├── Tap Grid Icon ─────────────► [Grid Multi-Chart Sheet] (1..16 charts, Sync, Templates)
         │     └── Tap Fullscreen [ ] ────────► Fullscreen / Landscape toggle
         ├── Canvas Floating Controls:
         │     ├── Tap Draw Pencil FAB ───────► Expands inline vertical [Drawing Tool Pill]
         │     │                                  └── Tap '...' ──► Full Drawing Catalog
         │     ├── Tap Orange Mascot FAB ─────► Opens Ask / Assistant
         │     └── Long Press Canvas ─────────► Crosshair Mode (+ Price-Axis Bell Alert button)
         ├── Quick Interval Bar:
         │     ├── Tap Clock/Dots (1 of 3) ───► Cycles 3 quick-interval preset groups
         │     ├── Tap '15m / 1h / 4h / 1d' ──► Instant interval switch
         │     └── Tap '+' ───────────────────► Custom Interval Picker
         └── Bottom Dock:
               ├── Tap 'Watchlist' ───────────► [Watchlist Screen] (Center SPY pill remains docked!)
               │                                  ├── '+' Add markets ──► [Market Search]
               │                                  ├── Filter chips (Overview / US stocks / Indices & futures)
               │                                  ├── Column Sort (Market / Trend / Price / 24h)
               │                                  └── Tap row ──► Loads symbol on Chart
               ├── Tap 'Ask' ─────────────────► [Spotlight Command Palette]
               │                                  ├── Jump to: Tell us / Indicators / Draw / Alerts / Settings
               │                                  └── Look at a market: Bitcoin / NVDA / NQ1!
               ├── Tap Center 'SPY' Pill ─────► [Market Search & Venue Switcher Sheet]
               ├── Tap 'Indicators' ──────────► [Indicators Sheet] (AI Prompts + Official Visual Cards + Community)
               └── Tap 'More' ────────────────► [More Sheet: Chart | Data | App]
                                                  ├── Chart: Draw, Indicators, Chart type, Colors, Objects, Grid, View (Simple|Detailed), Timezone, Alerts
                                                  ├── Data: View as, Latency
                                                  └── App: Layouts, Settings, Terminal, Navigation bar, Help & feedback
```

---

## 3. Navigation Takeaways for OSTRA

1. **Always-Present Active Symbol Pill:** Anchoring the active instrument (`SPY 15m · NYSE`) in the bottom dock keeps context visible even while browsing the Watchlist, and gives a large `128 × 48 dp` thumb target to switch markets from anywhere.
2. **Flat Bottom-Sheet Architecture (No Deep Stack Traps):** Almost every tool (`Market Search`, `Indicators`, `Grid`, `More`) opens as a single drag-dismissible sheet with a clear `Close sheet` backdrop/handle, rather than trapping users inside nested tab stacks.
3. **Spotlight `Ask` / Command Hub:** Offering `Jump to` shortcuts (`Indicators`, `Draw`, `Alerts`, `Settings`) inside search solves mobile discoverability for power features.
4. **Watch-Out (`KEYCODE_BACK` Behavior):** System Back on Watchlist exited the app rather than popping back to Chart; OSTRA should handle Android Back predictably (dismiss sheet → return to previous tab/home → confirm/exit).
