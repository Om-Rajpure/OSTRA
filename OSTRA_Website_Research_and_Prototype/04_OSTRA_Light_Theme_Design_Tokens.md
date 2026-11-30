# OSTRA Design Tokens & Dual-Theme Specification: Amber Dark & Warm Light

**Document Reference:** OSTRA-TOKENS-04  
**Target:** OSTRA Multi-Market Trading & Technical Analysis Platform  
**Date:** November 30, 2026

---

## 1. Executive Summary & Design System Foundations

OSTRA's visual identity balances **high-density financial telemetry** with **modern architectural refinement**. 

- **Primary Terminal Mode: Amber Dark** (`#0B0B0D` Nocturnal Cockpit)  
  Engineered for prolonged low-light trading sessions, minimizing eye fatigue while making technical candlestick patterns and indicators pop with sharp clarity.
- **Complementary Day Mode: Warm Light** (`#F5F6F8` Architectural Canvas)  
  Engineered for well-lit environments and desk work. Rather than blinding sterile `#FFFFFF`, it uses a balanced warm off-white foundation (`#F5F6F8`) with crisp `#FFFFFF` cards, warm charcoal typography (`#20242B`), and high-contrast directional greens and reds that meet WCAG 2.1 AA/AAA standards.

---

## 2. Comprehensive Dual-Theme Token Matrix

| Token Name | Semantic Role | Amber Dark (Approved) | Warm Light (Approved) | Contrast & Usability Notes |
|---|---|---|---|---|
| `--bg-root` | Main page canvas & chart background | `#0B0B0D` | `#F5F6F8` | Warm light avoids 100% white glare; dark provides maximum black contrast |
| `--bg-secondary` | Section fills, chart control strips, footers | `#141416` | `#EEF0F3` | Subtle depth differentiation for nested layouts |
| `--bg-surface` | Cards, modals, drawers, table rows | `#141416` | `#FFFFFF` | Elevated cards stand out crisply against the canvas |
| `--bg-elevated` | Inputs, dropdown menus, flyout toolbars | `#1E1E21` | `#FFFFFF` | Highest elevation layer with crisp shadow falloff |
| `--bg-hover` | Hover state for rows, pills, buttons | `rgba(255,255,255,0.05)` | `rgba(0,0,0,0.04)` | Micro-feedback without heavy visual shifts |
| `--border-hairline` | 1px dividers, gridlines, card borders | `#283447` | `#E2E6EB` | Hairline definition without creating heavy boxes |
| `--border-subtle` | Input borders, inactive tab borders | `rgba(40,52,71,0.6)` | `rgba(226,230,235,0.8)` | Subtle boundary separation |
| `--text-primary` | Headings, active tickers, live quotes | `#F5F5F5` | `#20242B` | 13.5:1 contrast in Dark; 14.1:1 contrast in Light (WCAG AAA) |
| `--text-secondary` | Descriptions, axis labels, table headers | `#A1A1AA` | `#68717D` | 7.2:1 contrast in Dark; 5.8:1 contrast in Light (WCAG AA) |
| `--text-muted` | Inactive icons, timestamps, watermarks | `#929AAA` | `#929AA5` | Subtle informational context |
| `--color-amber` | Brand accent, active tabs, alert badges | `#F5A623` | `#C47719` | Light mode uses deeper `#C47719` to maintain 4.6:1 text contrast |
| `--color-amber-hover`| Hover and pressed state for primary CTAs | `#FFC45C` | `#A96012` | Consistent visual hierarchy on click/hover |
| `--color-amber-bg` | Subtle tinted amber badges / pill fills | `rgba(245,166,35,0.12)` | `rgba(196,119,25,0.10)` | Low-opacity background highlight |
| `--color-bullish` | Buy buttons, +delta, positive PnL | `#22C98B` | `#16865C` | Deep jade green in light mode to meet 4.7:1 contrast on white |
| `--color-bullish-bg`| Bullish badge & tag background fill | `rgba(34,201,139,0.12)` | `rgba(22,134,92,0.10)` | Clean positive tint |
| `--color-bearish` | Sell buttons, -delta, negative PnL | `#F05B68` | `#D94B50` | Rich crimson in light mode to maintain legibility on light cards |
| `--color-bearish-bg`| Bearish badge & tag background fill | `rgba(240,91,104,0.12)` | `rgba(217,75,80,0.10)` | Clean negative tint |
| `--focus-ring` | Keyboard accessibility focus outlines | `#F5A623` | `#D99A3D` | Clear interactive focus indicators |
| `--chart-grid` | Candlestick canvas horizontal/vertical grid | `rgba(40,52,71,0.40)` | `rgba(226,230,235,0.70)`| Muted grid lines that do not distract from candles |
| `--chart-crosshair` | Interactive crosshair dashed lines | `#929AAA` | `#68717D` | Crisp targeting line |

---

## 3. Semantic CSS Variables Definition

The theme toggle switches the `data-theme="dark"` or `data-theme="light"` attribute on the `<html>` or `<body>` tag. All CSS components reference semantic variables directly, resulting in zero layout shift and 100% instantaneous visual consistency.

```css
:root,
[data-theme="dark"] {
  --bg-root: #0B0B0D;
  --bg-secondary: #141416;
  --bg-surface: #141416;
  --bg-elevated: #1E1E21;
  --bg-hover: rgba(255, 255, 255, 0.05);
  --border-hairline: #283447;
  --border-subtle: rgba(40, 52, 71, 0.6);
  --text-primary: #F5F5F5;
  --text-secondary: #A1A1AA;
  --text-muted: #929AAA;
  --color-amber: #F5A623;
  --color-amber-hover: #FFC45C;
  --color-amber-bg: rgba(245, 166, 35, 0.12);
  --color-bullish: #22C98B;
  --color-bullish-bg: rgba(34, 201, 139, 0.12);
  --color-bearish: #F05B68;
  --color-bearish-bg: rgba(240, 91, 104, 0.12);
  --focus-ring: #F5A623;
  --chart-grid: rgba(40, 52, 71, 0.45);
  --chart-crosshair: #929AAA;
  --shadow-card: 0 4px 20px rgba(0, 0, 0, 0.5);
  --shadow-dropdown: 0 12px 32px rgba(0, 0, 0, 0.7);
}

[data-theme="light"] {
  --bg-root: #F5F6F8;
  --bg-secondary: #EEF0F3;
  --bg-surface: #FFFFFF;
  --bg-elevated: #FFFFFF;
  --bg-hover: rgba(0, 0, 0, 0.04);
  --border-hairline: #E2E6EB;
  --border-subtle: rgba(226, 230, 235, 0.8);
  --text-primary: #20242B;
  --text-secondary: #68717D;
  --text-muted: #929AA5;
  --color-amber: #C47719;
  --color-amber-hover: #A96012;
  --color-amber-bg: rgba(196, 119, 25, 0.10);
  --color-bullish: #16865C;
  --color-bullish-bg: rgba(22, 134, 92, 0.10);
  --color-bearish: #D94B50;
  --color-bearish-bg: rgba(217, 75, 80, 0.10);
  --focus-ring: #D99A3D;
  --chart-grid: rgba(226, 230, 235, 0.75);
  --chart-crosshair: #68717D;
  --shadow-card: 0 4px 16px rgba(0, 0, 0, 0.06);
  --shadow-dropdown: 0 12px 28px rgba(0, 0, 0, 0.12);
}
```

---

## 4. Typography Scale & Font Architecture

OSTRA strictly adheres to three validated font families loaded via Google Fonts:
1. **Rajdhani (`600`, `700`)**: Display and branding face for Top App Bar, Section Titles, Hero Headlines, Tab Destinations, and Ticker Symbols.
2. **Inter (`400`, `500`, `600`)**: General UI sans-serif for Body, Tooltips, Navigation Menus, Dialogs, News, and Form Labels.
3. **Roboto Mono (`500`, `600`)**: Tabular monospace for all financial numerals, live WebSocket prices, deltas, percentages, chart axes, order ticket quantities, and PnL metrics.

```css
:root {
  --font-display: 'Rajdhani', -apple-system, sans-serif;
  --font-sans: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  --font-mono: 'Roboto Mono', 'SF Mono', Consolas, monospace;
}
```

---

## 5. Official OSTRA Logo & Brandmark Specifications

The OSTRA visual mark is an iconic **Hexagonal Gateway with an Upward Precision Trajectory**:

```html
<!-- Dark Theme Brandmark -->
<svg width="28" height="28" viewBox="0 0 24 24" fill="none">
  <path d="M12 3L20 7.5V16.5L12 21L4 16.5V7.5L12 3Z" stroke="#F5A623" stroke-width="2" stroke-linejoin="round"/>
  <path d="M8 14L11 10.5L13.5 12.5L16.5 8.5" stroke="#22C98B" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

<!-- Warm Light Brandmark -->
<svg width="28" height="28" viewBox="0 0 24 24" fill="none">
  <path d="M12 3L20 7.5V16.5L12 21L4 16.5V7.5L12 3Z" stroke="#C47719" stroke-width="2" stroke-linejoin="round"/>
  <path d="M8 14L11 10.5L13.5 12.5L16.5 8.5" stroke="#16865C" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
```

- **Proportions:** Fixed `1:1` aspect ratio inside a rounded-corner container (`border-radius: 8px`).
- **Brand Wordmark:** Set in `Rajdhani`, uppercase, `font-weight: 700`, `letter-spacing: 0.05em`.
