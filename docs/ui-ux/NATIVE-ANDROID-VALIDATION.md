# OSTRA — Native Android (Jetpack Compose) Design Validation

**Purpose:** Validate that OSTRA's refined HTML prototype and high-fidelity mockups translate cleanly into idiomatic **Jetpack Compose (Material 3)** with zero arbitrary sizes, guaranteed `≥ 44–48 dp` touch targets, and responsive layouts across **`360 dp`**, **`393 dp`**, and **`412 dp`** Android devices.  
**Constraint:** Design validation specification only — no production Android code has been implemented.

---

## 1. Android Typography Mapping (`sp` Scale)

In Compose, all three OSTRA Google Fonts (`Rajdhani`, `Inter`, `Roboto Mono`) bundle via `res/font/` (`FontFamily(Font(R.font...))`) or Google Downloadable Fonts. Every financial token enforces `fontFeatureSettings = "tnum"` so streaming quotes never jitter horizontally.

```kotlin
// Specification Preview (Design Validation Only)
val OstraTypography = Typography(
    displaySmall   = TextStyle(fontFamily = RobotoMono, fontWeight = FontWeight.SemiBold, fontSize = 24.sp, lineHeight = 30.sp, letterSpacing = (-0.02).em, fontFeatureSettings = "tnum"), // displayPrice
    headlineMedium = TextStyle(fontFamily = Rajdhani,   fontWeight = FontWeight.Bold,     fontSize = 20.sp, lineHeight = 24.sp, letterSpacing = 0.02.em), // headlineLarge (TopAppBar)
    headlineSmall  = TextStyle(fontFamily = Rajdhani,   fontWeight = FontWeight.Bold,     fontSize = 18.sp, lineHeight = 22.sp, letterSpacing = 0.02.em), // headlineMedium (Sheet / Chart Ticker)
    titleMedium    = TextStyle(fontFamily = Inter,      fontWeight = FontWeight.SemiBold, fontSize = 14.sp, lineHeight = 20.sp, letterSpacing = 0.em),    // Watchlist / Search Ticker
    bodyLarge      = TextStyle(fontFamily = Inter,      fontWeight = FontWeight.Normal,   fontSize = 14.sp, lineHeight = 20.sp, letterSpacing = 0.em),    // Settings / Dialog body
    bodyMedium     = TextStyle(fontFamily = Inter,      fontWeight = FontWeight.Normal,   fontSize = 12.sp, lineHeight = 16.sp, letterSpacing = 0.em),    // Instrument full name / venue
    labelLarge     = TextStyle(fontFamily = Inter,      fontWeight = FontWeight.SemiBold, fontSize = 14.sp, lineHeight = 18.sp, letterSpacing = 0.01.em), // Primary CTA buttons
    labelMedium    = TextStyle(fontFamily = Rajdhani,   fontWeight = FontWeight.SemiBold, fontSize = 11.sp, lineHeight = 14.sp, letterSpacing = 0.02.em), // BottomNav & Timeframe pills
    labelSmall     = TextStyle(fontFamily = Rajdhani,   fontWeight = FontWeight.Bold,     fontSize = 11.sp, lineHeight = 14.sp, letterSpacing = 0.08.em)  // Section overlines (uppercase)
)
// Dedicated Financial Mono Extensions:
// priceRow  = RobotoMono Medium 14.sp / 18.sp (tnum), FX pipette = 10.sp baseline-shifted superscript
// deltaMono = RobotoMono Medium 12.sp / 16.sp (tnum)
// axisMono  = RobotoMono Regular 10.sp / 14.sp (tnum)
```

### Accessibility Font-Scaling Guardrail (`fontScale > 1.3f`)
- On `Markets` and `Explore` rows, allow `maxLines = 1` with `TextOverflow.Ellipsis` on full instrument names while keeping numeric `priceRow` right-aligned inside a `requiredWidthIn(min = 96.dp)` column so prices never wrap at `1.3x` OS font scaling.
- Chart Y-axis (`10.sp`) and X-axis (`10.sp`) canvas labels clamp `fontScale` to `1.0f–1.15f` inside `DrawScope` so axis ticks never collide with candlestick bars.

---

## 2. Jetpack Compose Component Mapping

| Prototype Element | Native Android Compose Primitive | Exact `dp` Dimensions & Touch Rules |
|---|---|---|
| **App Shell** | `Scaffold(containerColor = #0B0B0D, contentWindowInsets = WindowInsets.safeDrawing)` | Edge-to-edge enabled (`enableEdgeToEdge()`); respects `statusBars` (`~28–40 dp`) & `navigationBars` (`~16–24 dp`). |
| **Top App Bar** | Custom compact `Surface(height = 48.dp, color = #0B0B0D)` + `HorizontalDivider(1.dp, #283447 @ 45%)` | `48.dp` visual bar; trailing `IconButton`s enforce `48.dp` minimum touch bounds (`20.dp` icon glyph). |
| **Bottom Navigation** | `NavigationBar(height = 56.dp + navBarInsets, containerColor = #141416)` | 5 destinations (`Markets`, `Explore`, `Chart`, `Portfolio`, `Profile`); `24×2.dp` top `#F5A623` indicator bar; collapses smoothly with `AnimatedVisibility` on Chart `[v]`. |
| **Markets / Watchlist** | `LazyColumn` with sticky `overline` section headers + `SwipeToDismissBox` / anchored reveal (`Chart`, `Alert`, `Remove`) | `56.dp` row height, `16.dp` horizontal padding, `32.dp` icon badge, `52×20.dp` Compose `Canvas` sparkline, `1.dp` hairline divider (`#283447 @ 45%`). |
| **Session Telemetry Bar** | Single hairline-divided `Row` (`#141416`, `1.dp` `#283447` inner vertical dividers) | `52.dp` tall 3-column strip (`INDIA NSE | FX/GOLD | CRYPTO`) — replaces 3 separate rounded cards. |
| **Explore / Search** | `BasicTextField` inside `44.dp` (`8.dp` radius) `#1E1E21` container + `LazyColumn` + `AnimatedVisibility` multi-venue expand | `28.dp` visual filter chips wrapped in `44.dp` `minimumInteractiveComponentSize` touch boxes. |
| **Chart Canvas** | Custom Compose `Canvas` (or native Chart Surface + Compose overlay HUD) + `pointerInput` (`detectTransformGestures`, `detectDragGesturesAfterLongPress`) | **~79%–82% portrait height**; `64.dp` right price axis; `22.dp` bottom time axis; `A`/`L`/`Timer` toggles `24×24.dp` visual inside `44×44.dp` hit boxes. |
| **Quick-Interval & Action Bars** | `LazyRow` (`36.dp` height) + `Row` (`44.dp` height) | `28.dp` tall timeframe pills (`1m`–`1d`), `< Symbol >` switcher, 1-tap `Ind`, `Alert`, `Sell \| Buy` split button, `...` More. |
| **Inline Draw Capsule** | Floating `Surface(shape = RoundedCornerShape(18.dp), color = #1E1E21)` + `AnimatedContent` | `40×40.dp` collapsed FAB; expands vertically (portrait) or horizontally (landscape) with `offset` drag state + contextual `Undo/Redo`. |
| **Bottom Sheets** | Material 3 `ModalBottomSheet(shape = RoundedCornerShape(topStart = 16.dp, topEnd = 16.dp), containerColor = #141416)` | `32×4.dp` drag handle; max 1 active sheet over parent (`SheetState` hoisted in screen ViewModel). Paper Order Ticket uses `SheetValue.PartiallyExpanded` / `64%` height fraction keeping top `36%` Chart live. |
| **Dialogs** | `AlertDialog` / `BasicAlertDialog` (`12.dp` radius, `#141416`, `1.dp` `#283447` border) | Non-tradable spot index (`NIFTY 50`), Market Closed confirm, Reset Paper Account. |

---

## 3. Native Navigation & Back-Stack Architecture

- **Library:** `androidx.navigation.compose.NavHost` with **5 isolated tab sub-graphs** (`saveState = true`, `restoreState = true`, `launchSingleTop = true`).
- **Sheet Lifecycle Safety:** Transient sheets (`InstrumentDetails`, `Timeframes`, `Indicators`, `OrderTicket`, `ChartSettings`) are driven by a sealed `ActiveSheet?` state on the active route—switching bottom tabs automatically clears `ActiveSheet = null`, eliminating TradingView's leaked-modal bug.
- **`BackHandler` Priority Order:**
  1. Dismiss active `Crosshair` (`crosshairActive = false`)
  2. Collapse `DrawCapsule` (`drawOpen = false`)
  3. Close active `ModalBottomSheet`
  4. Restore collapsed Chart chrome if hidden
  5. Navigate back to `Markets` home tab
  6. Double-back confirmation toast to exit app

---

## 4. Responsive Validation Across `360 dp`, `393 dp`, and `412 dp`

| Screen / Element | `360 dp` (Compact, e.g. Nord/Budget) | `393 dp` (Standard, e.g. Pixel 8/9) | `412 dp` (Large, e.g. S24 Ultra/Pro) |
|---|---|---|---|
| **Content Width (`16 dp` margins)** | `328 dp` | `361 dp` | `380 dp` |
| **Session Strip (3 cols)** | `109 dp` / col — shows Symbol + Price + `LIVE`/`CLOSED` | `120 dp` / col — adds `%` delta inline | `126 dp` / col — generous breathing room |
| **Watchlist Row (`56 dp`)** | `32 dp` icon + `116 dp` ticker/venue + `52 dp` spark + `104 dp` price/chg (`24 dp` gaps) | `32 dp` icon + `144 dp` ticker/venue + `56 dp` spark + `105 dp` price/chg | `32 dp` icon + `156 dp` ticker/venue + `64 dp` spark + `106 dp` price/chg |
| **Chart Canvas Width (`64 dp` Y-Axis)** | `296 dp` candlestick runway | `329 dp` candlestick runway | `348 dp` candlestick runway |
| **Quick-Interval Strip (`36 dp`)** | Fits `1/2`, `1m`, `5m`, `15m`, `1h`, `4h`, `+`, `Type`, `[v]` cleanly without clipping | Adds `1d` visible without horizontal scroll | Adds `1d` + wider `8 dp` pill spacing |
| **Order Ticket Bid/Ask (`48 dp`)** | `160 dp` Sell Bid / `160 dp` Buy Ask + centered `28 dp` spread pill | `176 dp` per side | `186 dp` per side |
| **Landscape (`793 × 360 dp`)** | Consolidated `40 dp` bottom toolbar; `~292 dp` (`81%`) vertical chart height; horizontal top-left Draw capsule; `WindowInsets.displayCutout` padding on left/right edges. | Same adaptive layout | Same adaptive layout |
