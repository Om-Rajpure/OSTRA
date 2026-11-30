// OSTRA Interactive Prototype — Illustrative Demo Data Only (No live APIs or real execution)

const INSTRUMENTS = [
  {
    symbol: "XAUUSD", name: "Gold Spot / US Dollar", group: "FX & Gold", badge: "Au",
    venue: "OTC", provenance: "Indicative OTC Feed · Tick Volume", volLabel: "TICK VOL (OTC)",
    currency: "$", decimals: 2, pipette: false, price: 2648.35, open: 2634.15, spread: 0.25,
    tradable: true, unitLabel: "Lots", unitStep: 0.01, defaultQty: 0.10, lotUnits: "10 oz",
    pipVal: "$1.00 / 0.01", sessionHours: "Sun 22:00–Fri 22:00 UTC", live: true, inWatchlist: true,
    spark: [2628, 2631, 2629, 2635, 2639, 2637, 2642, 2645, 2648.35]
  },
  {
    symbol: "EURUSD", name: "Euro / US Dollar", group: "FX & Gold", badge: "EU",
    venue: "OTC", provenance: "Indicative OTC Feed · Tick Volume", volLabel: "TICK VOL (OTC)",
    currency: "$", decimals: 5, pipette: true, price: 1.09325, open: 1.08868, spread: 0.00012,
    tradable: true, unitLabel: "Lots", unitStep: 0.05, defaultQty: 0.25, lotUnits: "25,000 EUR",
    pipVal: "$2.50 / pip", sessionHours: "Sun 22:00–Fri 22:00 UTC", live: true, inWatchlist: true,
    spark: [1.0885, 1.0892, 1.0889, 1.0904, 1.0912, 1.0908, 1.0921, 1.0928, 1.09325],
    venues: [{ name: "OANDA OTC", price: 1.09325 }, { name: "FXCM OTC", price: 1.09328 }]
  },
  {
    symbol: "BTCUSDT", name: "Bitcoin / TetherUS", group: "Crypto", badge: "₿",
    venue: "BINANCE", provenance: "Exchange Spot · Real Volume (24/7)", volLabel: "VOL (USDT)",
    currency: "$", decimals: 2, pipette: false, price: 96420.50, open: 94360.00, spread: 8.50,
    tradable: true, unitLabel: "BTC", unitStep: 0.05, defaultQty: 0.15, lotUnits: "Spot Base",
    pipVal: "$0.15 / $1 move", sessionHours: "24/7 Continuous", live: true, inWatchlist: true,
    spark: [93800, 94200, 94050, 94900, 95400, 95180, 95880, 96150, 96420.5],
    venues: [{ name: "BINANCE Spot", price: 96420.50 }, { name: "BYBIT Perp", price: 96431.00 }]
  },
  {
    symbol: "ETHUSDT", name: "Ethereum / TetherUS", group: "Crypto", badge: "Ξ",
    venue: "BINANCE", provenance: "Exchange Spot · Real Volume (24/7)", volLabel: "VOL (USDT)",
    currency: "$", decimals: 2, pipette: false, price: 3428.40, open: 3392.10, spread: 1.10,
    tradable: true, unitLabel: "ETH", unitStep: 0.25, defaultQty: 1.0, lotUnits: "Spot Base",
    pipVal: "$1.00 / $1 move", sessionHours: "24/7 Continuous", live: true, inWatchlist: true,
    spark: [3360, 3385, 3370, 3402, 3418, 3405, 3420, 3424, 3428.4]
  },
  {
    symbol: "RELIANCE", name: "Reliance Industries Ltd", group: "India NSE", badge: "RE",
    venue: "NSE", provenance: "NSE Equities · Real Share Volume", volLabel: "VOL (NSE)",
    currency: "₹", decimals: 2, pipette: false, price: 1294.40, open: 1298.45, spread: 0.15,
    tradable: true, unitLabel: "Shares", unitStep: 5, defaultQty: 20, lotUnits: "Equity Cash",
    pipVal: "₹20 / ₹1 move", sessionHours: "09:15–15:30 IST", live: false, inWatchlist: true,
    spark: [1302, 1300, 1298, 1296, 1297, 1295, 1293, 1294, 1294.4]
  },
  {
    symbol: "TCS", name: "Tata Consultancy Services", group: "India NSE", badge: "TC",
    venue: "NSE", provenance: "NSE Equities · Real Share Volume", volLabel: "VOL (NSE)",
    currency: "₹", decimals: 2, pipette: false, price: 4186.25, open: 4152.00, spread: 0.50,
    tradable: true, unitLabel: "Shares", unitStep: 2, defaultQty: 10, lotUnits: "Equity Cash",
    pipVal: "₹10 / ₹1 move", sessionHours: "09:15–15:30 IST", live: false, inWatchlist: true,
    spark: [4140, 4152, 4148, 4164, 4172, 4178, 4181, 4184, 4186.25]
  },
  {
    symbol: "NIFTY 50", name: "NSE Benchmark Spot Index", group: "India NSE", badge: "N50",
    venue: "NSE", provenance: "Spot Index · Chart & Alerts Only", volLabel: "INDEX (NO VOL)",
    currency: "₹", decimals: 2, pipette: false, price: 24182.40, open: 24028.10, spread: 0,
    tradable: false, unitLabel: "Index", unitStep: 1, defaultQty: 1, lotUnits: "Non-tradable",
    pipVal: "N/A", sessionHours: "09:15–15:30 IST", live: false, inWatchlist: true,
    spark: [24010, 24045, 24030, 24090, 24120, 24140, 24165, 24174, 24182.4]
  }
];

const STATE = {
  entryMode: "app", // splash | onboarding | login | app
  onboardSlide: 0,
  tab: "markets",
  nseLive: false,
  tickSim: true,
  wlFilter: "All",
  searchQuery: "",
  searchCat: "All",
  expandedVenues: { BTCUSDT: true },
  swipedRow: null,
  activeSymbol: "XAUUSD",
  timeframe: "15m",
  tfGroup: 0, // 0 or 1
  chartType: "Candles",
  indicators: { ema20: true, bb: false, rsi: false },
  drawOpen: false,
  activeDrawTool: null,
  drawings: [{ type: "trend", label: "Support Trendline" }],
  redoStack: [],
  crosshairActive: false,
  crosshairIdx: 13,
  chromeCollapsed: false,
  autoScale: true,
  logScale: false,
  chartSettings: { gridlines: true, tradingLines: true, alertLines: true, countdown: true, timezone: "IST" },
  orderSide: "BUY",
  orderType: "Market",
  orderQty: 0.10,
  orderLimitPrice: "",
  orderSl: "",
  orderTp: "",
  showExits: true,
  portfolioTab: "positions",
  paperWallet: "USD",
  usdCash: 100000,
  inrCash: 1000000,
  positions: [
    { id: 1, symbol: "XAUUSD", side: "BUY", qty: 0.25, entry: 2635.85, sl: 2625.00, tp: 2670.00, mult: 100, wallet: "USD" },
    { id: 2, symbol: "BTCUSDT", side: "BUY", qty: 0.15, entry: 95290.00, sl: 93800.00, tp: 99000.00, mult: 1, wallet: "USD" },
    { id: 3, symbol: "RELIANCE", side: "BUY", qty: 20, entry: 1286.00, sl: 1272.00, tp: 1320.00, mult: 1, wallet: "INR" }
  ],
  orders: [
    { id: 101, symbol: "EURUSD", side: "BUY", type: "Limit", qty: 0.50, price: 1.08900, wallet: "USD" },
    { id: 102, symbol: "RELIANCE", side: "BUY", type: "Limit", qty: 20, price: 1275.00, wallet: "INR" }
  ],
  history: [
    { id: 201, symbol: "XAUUSD", side: "SHORT", entry: 2665.00, exit: 2646.00, pnl: 190.00, r: "+2.1R", wallet: "USD" },
    { id: 202, symbol: "ETHUSDT", side: "LONG", entry: 3420.00, exit: 3395.00, pnl: -75.00, r: "-1.0R", wallet: "USD" },
    { id: 203, symbol: "TCS", side: "LONG", entry: 4120.00, exit: 4178.00, pnl: 580.00, r: "+1.8R", wallet: "INR" }
  ],
  alertsTab: "active",
  alerts: [
    { id: 1, symbol: "XAUUSD", cond: "Crosses Above", price: 2660.00, active: true, triggered: false },
    { id: 2, symbol: "BTCUSDT", cond: "Crosses Below", price: 94500.00, active: true, triggered: false },
    { id: 3, symbol: "RELIANCE", cond: "Crosses Above", price: 1310.00, active: true, triggered: false },
    { id: 4, symbol: "EURUSD", cond: "Crosses Above", price: 1.09250, active: false, triggered: true }
  ],
  prefs: { defaultLaunch: "Markets", keepScreenOn: true, haptics: true, hideNavLandscape: true },
  sheet: null, // null | { type, payload }
  toastTimer: null
};

// Helpers
function getInst(sym = STATE.activeSymbol) {
  return INSTRUMENTS.find(i => i.symbol === sym) || INSTRUMENTS[0];
}
function isLive(inst) {
  return inst.group === "India NSE" ? STATE.nseLive : inst.live;
}
function fmtPrice(val, inst) {
  const num = Number(val);
  if (inst.pipette) {
    const s = num.toFixed(5);
    return `${s.slice(0, -1)}<span class="pipette">${s.slice(-1)}</span>`;
  }
  const formatted = num.toLocaleString("en-US", { minimumFractionDigits: inst.decimals, maximumFractionDigits: inst.decimals });
  return inst.currency === "₹" ? `₹${formatted}` : formatted;
}
function fmtPlain(val, inst) {
  const num = Number(val).toLocaleString("en-US", { minimumFractionDigits: inst.decimals, maximumFractionDigits: inst.decimals });
  return inst.currency === "₹" ? `₹${num}` : num;
}
function pctChange(inst) {
  return ((inst.price - inst.open) / inst.open) * 100;
}
function showToast(msg, actionLabel, actionFn) {
  const t = document.getElementById("toast");
  t.innerHTML = `<span>${msg}</span>${actionLabel ? `<button class="sbtn on" style="padding:4px 8px" id="toast-act">${actionLabel}</button>` : ""}`;
  t.classList.remove("hidden");
  if (actionLabel && actionFn) {
    document.getElementById("toast-act").onclick = () => { t.classList.add("hidden"); actionFn(); };
  }
  clearTimeout(STATE.toastTimer);
  STATE.toastTimer = setTimeout(() => t.classList.add("hidden"), 3200);
}

// Deterministic candlestick generator per symbol + timeframe
function buildCandles(inst, tf) {
  const seedBase = inst.symbol.split("").reduce((a, c) => a + c.charCodeAt(0), 0) + tf.length * 17;
  const count = 20;
  const candles = [];
  let prev = inst.open * 0.996;
  const stepVol = inst.price * (tf === "1m" ? 0.0009 : tf === "5m" ? 0.0014 : tf === "15m" ? 0.0022 : tf === "1h" ? 0.0035 : 0.006);
  for (let i = 0; i < count; i++) {
    const wave = Math.sin((i + seedBase) * 0.72) * 0.6 + Math.cos((i * 1.4 + seedBase) * 0.35) * 0.4;
    const drift = (inst.price - inst.open * 0.996) / count;
    const close = i === count - 1 ? inst.price : prev + drift + wave * stepVol;
    const high = Math.max(prev, close) + Math.abs(Math.sin(i + seedBase)) * stepVol * 0.85;
    const low = Math.min(prev, close) - Math.abs(Math.cos(i + seedBase)) * stepVol * 0.85;
    const vol = 22 + Math.abs(Math.sin(i * 1.7 + seedBase)) * 68;
    candles.push({ o: prev, h: high, l: low, c: close, v: vol });
    prev = close;
  }
  return candles;
}

// Entry Modes & Studio Controls
function openEntry(mode) {
  STATE.entryMode = mode;
  STATE.sheet = null;
  document.querySelectorAll(".studio-controls .sbtn").forEach((b, idx) => {
    if (idx < 4) b.classList.remove("on");
  });
  const map = { splash: 0, onboarding: 1, login: 2, app: 3 };
  document.querySelectorAll(".studio-controls .sbtn")[map[mode]].classList.add("on");
  render();
}
function setViewport(vp) {
  document.body.classList.remove("vp-large", "vp-land");
  if (vp === "large") document.body.classList.add("vp-large");
  if (vp === "land") document.body.classList.add("vp-land");
  ["vp-std", "vp-lg", "vp-land"].forEach(id => document.getElementById(id).classList.remove("on"));
  document.getElementById(vp === "std" ? "vp-std" : vp === "large" ? "vp-lg" : "vp-land").classList.add("on");
  render();
}
function toggleNseSession() {
  STATE.nseLive = !STATE.nseLive;
  const b = document.getElementById("btn-nse-toggle");
  b.textContent = STATE.nseLive ? "NSE: LIVE (IST)" : "NSE: CLOSED";
  b.classList.toggle("on", STATE.nseLive);
  render();
}
function toggleTicks() {
  STATE.tickSim = !STATE.tickSim;
  const b = document.getElementById("btn-ticks");
  b.textContent = STATE.tickSim ? "Tick Sim: ON" : "Tick Sim: OFF";
  b.classList.toggle("on", STATE.tickSim);
}
function handleBack() {
  if (STATE.sheet) { closeSheet(); return; }
  if (STATE.crosshairActive) { STATE.crosshairActive = false; render(); return; }
  if (STATE.drawOpen) { STATE.drawOpen = false; render(); return; }
  if (STATE.entryMode !== "app") { openEntry("app"); return; }
  if (STATE.tab !== "markets") { switchTab("markets"); return; }
  showToast("Already on Home (Press Back again to exit Android app)");
}

// Navigation
function switchTab(tab) {
  STATE.tab = tab;
  STATE.sheet = null;
  if (tab !== "chart") STATE.chromeCollapsed = false;
  document.querySelectorAll(".nav-tab").forEach(btn => btn.classList.toggle("on", btn.dataset.tab === tab));
  render();
}

function openChart(symbol) {
  STATE.activeSymbol = symbol;
  STATE.crosshairActive = false;
  const inst = getInst(symbol);
  STATE.orderQty = inst.defaultQty;
  STATE.orderLimitPrice = inst.price.toFixed(inst.decimals);
  STATE.orderSl = "";
  STATE.orderTp = "";
  switchTab("chart");
}

function openSheet(type, payload = {}) {
  STATE.sheet = { type, payload };
  renderSheet();
}
function closeSheet() {
  STATE.sheet = null;
  document.getElementById("scrim").classList.add("hidden");
  document.getElementById("scrim").innerHTML = "";
}
function onScrimTap(e) {
  if (e.target.id === "scrim") closeSheet();
}

// Main Render Router
function render() {
  const body = document.getElementById("app-body");
  const nav = document.getElementById("bottom-nav");
  if (STATE.entryMode !== "app") {
    nav.classList.add("hidden");
    if (STATE.entryMode === "splash") renderSplash(body);
    else if (STATE.entryMode === "onboarding") renderOnboarding(body);
    else renderLogin(body);
    renderSheet();
    return;
  }

  const hideNav = STATE.tab === "chart" && STATE.chromeCollapsed;
  nav.classList.toggle("hidden", hideNav);

  if (STATE.tab === "markets") renderMarkets(body);
  else if (STATE.tab === "explore") renderExplore(body);
  else if (STATE.tab === "chart") renderChart(body);
  else if (STATE.tab === "portfolio") renderPortfolio(body);
  else if (STATE.tab === "profile") renderProfile(body);

  renderSheet();
}

// 1. Splash
function renderSplash(root) {
  root.innerHTML = `
    <div style="flex:1;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;padding:24px;position:relative">
      <div style="width:76px;height:76px;border-radius:20px;background:var(--surface);border:1.5px solid var(--amber);display:grid;place-items:center;margin-bottom:14px">
        <svg width="42" height="42" viewBox="0 0 24 24" fill="none"><path d="M12 3L20 7.5V16.5L12 21L4 16.5V7.5L12 3Z" stroke="#F5A623" stroke-width="1.8"/><path d="M7.5 14L11 10L13.5 12.2L16.5 8.5" stroke="#22C98B" stroke-width="2" stroke-linecap="round"/></svg>
      </div>
      <div class="disp" style="font-size:34px;font-weight:700;letter-spacing:0.18em">OSTRA</div>
      <div class="disp" style="font-size:12px;letter-spacing:0.14em;color:var(--sub);margin-bottom:24px">PRECISION MULTI-MARKET COCKPIT</div>
      <button class="btn btn-amber" onclick="openEntry('onboarding')">Preview Onboarding &rarr;</button>
      <div style="position:absolute;bottom:28px;font-family:var(--mono);font-size:10.5px;color:var(--sub)">v1.0 &middot; AMBER DARK PROTOTYPE</div>
    </div>`;
}

// 2. Onboarding
function renderOnboarding(root) {
  const slides = [
    { badge: "THREE MARKETS", title: "THREE MARKETS.<br>ONE NOCTURNAL COCKPIT.", desc: "Track India NSE/BSE (IST), Forex & Gold (OTC), and 24/7 Crypto with transparent session rules." },
    { badge: "ZERO CLUTTER", title: "PRECISION CHARTING<br>BUILT FOR THUMBS.", desc: "Quick-interval bar, inline expanding Draw capsule with Undo/Redo, and 1-tap Indicators." },
    { badge: "PAPER ENGINE", title: "PRACTICE RISK-FREE<br>ON LIVE CHARTS.", desc: "Simulate USD & INR positions, Bid/Ask spreads, and SL/TP exits without risking capital." }
  ];
  const s = slides[STATE.onboardSlide];
  root.innerHTML = `
    <div class="top-bar" style="border:none"><span class="tag tag-amber">${s.badge}</span><button class="sbtn" onclick="openEntry('app')">Skip</button></div>
    <div style="flex:1;padding:12px 16px 20px;display:flex;flex-direction:column;justify-content:space-between">
      <div class="card" style="height:240px;display:flex;flex-direction:column;justify-content:space-between;background:linear-gradient(155deg,#141416,#0B0B0D)">
        <div class="row-between"><span class="tag tag-live">NSE IST</span><span class="tag tag-amber">FX OTC</span><span class="tag tag-live">CRYPTO</span></div>
        <svg viewBox="0 0 280 120" width="100%" height="120"><path d="M10,100 Q80,90 130,55 T270,18" fill="none" stroke="#F5A623" stroke-width="2.5"/><circle cx="270" cy="18" r="5" fill="#22C98B"/></svg>
        <div class="row-between mono" style="font-size:12px"><span>XAUUSD 2,648.35</span><span style="color:var(--green)">+0.54%</span></div>
      </div>
      <div style="text-align:center">
        <div class="disp" style="font-size:25px;font-weight:700;line-height:1.15">${s.title}</div>
        <p style="font-size:13px;color:var(--sub);margin-top:8px">${s.desc}</p>
      </div>
      <div style="display:flex;flex-direction:column;gap:10px;align-items:center">
        <div style="display:flex;gap:6px">${[0,1,2].map(i => `<span onclick="STATE.onboardSlide=${i};render()" style="cursor:pointer;width:${i===STATE.onboardSlide?24:8}px;height:5px;border-radius:3px;background:${i===STATE.onboardSlide?'var(--amber)':'var(--border)'}"></span>`).join("")}</div>
        <button class="btn btn-amber" style="width:100%" onclick="${STATE.onboardSlide < 2 ? 'STATE.onboardSlide++;render()' : "openEntry('login')"}">${STATE.onboardSlide < 2 ? 'Continue' : 'Get Started'}</button>
        <button style="background:none;border:none;color:var(--sub);font-size:12.5px;cursor:pointer" onclick="openEntry('login')">Already have an account? <strong style="color:var(--amber)">Sign In</strong></button>
      </div>
    </div>`;
}

// 3. Login / Guest
function renderLogin(root) {
  root.innerHTML = `
    <div class="top-bar"><button class="icon-hit" onclick="openEntry('onboarding')">&larr;</button><span class="disp" style="font-size:18px;font-weight:700;letter-spacing:0.1em">OSTRA</span><span style="width:40px"></span></div>
    <div class="scroll-pane">
      <div><div class="disp" style="font-size:24px;font-weight:700">ACCESS YOUR WORKSPACE</div><div style="font-size:13px;color:var(--sub)">Sync watchlists, alerts &amp; paper trading history.</div></div>
      <input class="input-box" value="om.trader@ostra.app" aria-label="Email">
      <input class="input-box" type="password" value="ostra-demo" aria-label="Password">
      <button class="btn btn-amber" onclick="openEntry('app');showToast('Signed in (Demo Mode)')">Sign In</button>
      <button class="btn btn-out" onclick="openEntry('app');showToast('Google Auth simulated')">Continue with Google</button>
      <button class="btn" style="border:1px dashed var(--border);background:transparent;color:var(--gold)" onclick="openEntry('app');showToast('Entered Guest Paper Mode')">Continue as Guest (Demo Mode)</button>
    </div>`;
}

// 4 & 5. Markets & Watchlist
function renderMarkets(root) {
  const nse = getInst("NIFTY 50"), xau = getInst("XAUUSD"), btc = getInst("BTCUSDT");
  const watched = INSTRUMENTS.filter(i => i.inWatchlist && (STATE.wlFilter === "All" || i.group === STATE.wlFilter));
  const groups = [...new Set(watched.map(i => i.group))];
  const summary = calcPortfolioTotals("USD");

  root.innerHTML = `
    <div class="top-bar">
      <span class="top-title">MARKETS</span>
      <div style="display:flex;gap:4px">
        <button class="icon-hit" onclick="switchTab('explore')" title="Search">&#128269;</button>
        <button class="icon-hit" style="color:var(--amber)" onclick="openSheet('alerts')" title="Alerts">&#128276;</button>
      </div>
    </div>
    <div class="scroll-pane">
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px">
        <div class="card" style="padding:8px;cursor:pointer" onclick="openChart('NIFTY 50')">
          <div class="disp" style="font-size:11px;color:var(--sub)">INDIA NSE</div>
          <div class="mono" style="font-size:12.5px;font-weight:600">${nse.price.toLocaleString("en-US",{maximumFractionDigits:1})}</div>
          <span class="tag ${STATE.nseLive?'tag-live':'tag-closed'}" style="margin-top:3px">${STATE.nseLive?'LIVE':'CLOSED'}</span>
        </div>
        <div class="card" style="padding:8px;cursor:pointer" onclick="openChart('XAUUSD')">
          <div class="disp" style="font-size:11px;color:var(--sub)">FX / GOLD</div>
          <div class="mono" style="font-size:12.5px;font-weight:600;color:var(--green)">${xau.price.toFixed(2)}</div>
          <span class="tag tag-live" style="margin-top:3px">LIVE</span>
        </div>
        <div class="card" style="padding:8px;cursor:pointer" onclick="openChart('BTCUSDT')">
          <div class="disp" style="font-size:11px;color:var(--sub)">CRYPTO</div>
          <div class="mono" style="font-size:12.5px;font-weight:600;color:var(--green)">${Math.round(btc.price).toLocaleString()}</div>
          <span class="tag tag-live" style="margin-top:3px">24/7</span>
        </div>
      </div>

      <div class="elev row-between" style="cursor:pointer" onclick="switchTab('portfolio')">
        <div>
          <span style="font-size:10.5px;color:var(--sub)">PAPER EQUITY</span> <span class="tag tag-amber">DEMO</span>
          <div class="mono" style="font-size:15px;font-weight:600">$${summary.equity.toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2})} <span style="font-size:12px;color:${summary.unrlz>=0?'var(--green)':'var(--red)'}">${summary.unrlz>=0?'+':''}$${summary.unrlz.toFixed(2)}</span></div>
        </div>
        <span style="color:var(--amber);font-size:12.5px;font-weight:600">Portfolio &rsaquo;</span>
      </div>

      <div style="display:flex;gap:6px;overflow-x:auto;padding-bottom:2px">
        ${["All","FX & Gold","Crypto","India NSE"].map(f => `<button class="chip ${STATE.wlFilter===f?'on':''}" onclick="STATE.wlFilter='${f}';render()">${f}</button>`).join("")}
        <button class="chip" onclick="switchTab('explore')">+ Add</button>
      </div>

      ${groups.map(g => {
        const rows = watched.filter(i => i.group === g);
        return `
          <div class="disp" style="font-size:11.5px;font-weight:700;letter-spacing:0.08em;color:var(--sub);margin-top:2px">&#9662; ${g.toUpperCase()} (${rows.length})</div>
          ${rows.map(inst => {
            const pct = pctChange(inst);
            const live = isLive(inst);
            const col = !live ? "var(--neutral)" : pct >= 0 ? "var(--green)" : "var(--red)";
            const pts = sparkPoints(inst.spark, 54, 22);
            return `
              <div class="wl-row" onclick="openSheet('details', '${inst.symbol}')">
                <div class="asset-ico">${inst.badge}</div>
                <div>
                  <div style="font-weight:600;font-size:14px">${inst.symbol} ${!live ? '<span class="tag tag-closed">CLOSED</span>' : ''}</div>
                  <div style="font-size:11px;color:var(--sub)">${inst.venue} &middot; ${inst.name.slice(0,18)}</div>
                </div>
                <svg width="54" height="22" viewBox="0 0 54 22"><polyline points="${pts}" fill="none" stroke="${col}" stroke-width="1.6" stroke-linecap="round"/></svg>
                <div style="text-align:right">
                  <div class="mono" style="font-size:14px;color:${live?'var(--text)':'var(--sub)'}">${fmtPrice(inst.price, inst)}</div>
                  <div class="mono" style="font-size:11.5px;color:${pct>=0?'var(--green)':'var(--red)'}">${pct>=0?'+':''}${pct.toFixed(2)}%</div>
                </div>
              </div>`;
          }).join("")}
        `;
      }).join("")}
    </div>`;
}

function sparkPoints(arr, w, h) {
  const min = Math.min(...arr), max = Math.max(...arr), span = max - min || 1;
  return arr.map((v, idx) => `${((idx / (arr.length - 1)) * w).toFixed(1)},${(h - 2 - ((v - min) / span) * (h - 4)).toFixed(1)}`).join(" ");
}

// 6. Explore / Search
function renderExplore(root) {
  const q = STATE.searchQuery.trim().toLowerCase();
  const list = INSTRUMENTS.filter(i =>
    (STATE.searchCat === "All" || i.group === STATE.searchCat) &&
    (!q || i.symbol.toLowerCase().includes(q) || i.name.toLowerCase().includes(q))
  );
  root.innerHTML = `
    <div class="top-bar"><span class="top-title">EXPLORE</span><span class="tag tag-amber">${list.length} MARKETS</span></div>
    <div class="scroll-pane">
      <input class="input-box search-input" placeholder="Search ticker, pair, NSE stock..." value="${STATE.searchQuery}" oninput="STATE.searchQuery=this.value;render()">
      <div style="display:flex;gap:6px;overflow-x:auto">
        ${["All","India NSE","FX & Gold","Crypto"].map(c => `<button class="chip ${STATE.searchCat===c?'on':''}" onclick="STATE.searchCat='${c}';render()">${c}</button>`).join("")}
      </div>
      ${list.map(inst => {
        const hasVenues = inst.venues && inst.venues.length > 0;
        const expanded = STATE.expandedVenues[inst.symbol];
        return `
          <div class="card" style="padding:10px 12px">
            <div class="row-between" style="cursor:pointer" onclick="openSheet('details','${inst.symbol}')">
              <div style="display:flex;gap:10px;align-items:center">
                <div class="asset-ico">${inst.badge}</div>
                <div>
                  <strong>${inst.symbol}</strong> ${!inst.tradable ? '<span class="tag tag-closed">INDEX</span>' : ''}
                  <div style="font-size:11.5px;color:var(--sub)">${inst.name}</div>
                </div>
              </div>
              <div style="display:flex;align-items:center;gap:6px" onclick="event.stopPropagation()">
                <span class="mono" style="font-size:12.5px">${fmtPlain(inst.price, inst)}</span>
                ${hasVenues ? `<button class="chip" style="height:28px;padding:0 8px" onclick="STATE.expandedVenues['${inst.symbol}']=!STATE.expandedVenues['${inst.symbol}'];render()">${expanded?'&#9652;':'&#9662;'}</button>` : ''}
                <button class="chip ${inst.inWatchlist?'on':''}" style="height:28px;padding:0 9px" onclick="toggleWatch('${inst.symbol}')">${inst.inWatchlist?'&#10003;':'+'}</button>
              </div>
            </div>
            ${hasVenues && expanded ? `
              <div style="margin-top:8px;padding-left:10px;border-left:2px solid var(--border);display:flex;flex-direction:column;gap:6px">
                ${inst.venues.map(v => `<div class="row-between" style="font-size:12px"><span>${v.name}</span><span class="mono">${v.price.toFixed(inst.decimals)}</span></div>`).join("")}
              </div>` : ''}
          </div>`;
      }).join("")}
    </div>`;
}

function toggleWatch(sym) {
  const inst = getInst(sym);
  inst.inWatchlist = !inst.inWatchlist;
  showToast(inst.inWatchlist ? `Added ${sym} to Watchlist` : `Removed ${sym} from Watchlist`);
  render();
}

// 8. Flagship Chart Workspace
function renderChart(root) {
  const inst = getInst();
  const live = isLive(inst);
  const pct = pctChange(inst);
  const candles = buildCandles(inst, STATE.timeframe);
  const allHigh = Math.max(...candles.map(c => c.h));
  const allLow = Math.min(...candles.map(c => c.l));
  const pad = (allHigh - allLow) * 0.14 || 1;
  const maxP = allHigh + pad, minP = allLow - pad;
  const W = 290, H = STATE.indicators.rsi ? 340 : 420;
  const py = p => 26 + ((maxP - p) / (maxP - minP)) * (H - 90);
  const barW = (W - 24) / candles.length;

  // EMA 20 curve
  let ema = candles[0].c;
  const emaPts = candles.map((c, i) => {
    ema = ema * 0.78 + c.c * 0.22;
    return `${(14 + i * barW + barW / 2).toFixed(1)},${py(ema).toFixed(1)}`;
  }).join(" ");

  // Line / Area points
  const closePts = candles.map((c, i) => `${(14 + i * barW + barW / 2).toFixed(1)},${py(c.c).toFixed(1)}`).join(" ");

  // Crosshair Bar
  const chBar = candles[Math.min(STATE.crosshairIdx, candles.length - 1)];
  const chX = 14 + STATE.crosshairIdx * barW + barW / 2;
  const chY = py(chBar.c);

  // Order Preview Lines if Trading Lines enabled
  const openPos = STATE.positions.find(p => p.symbol === inst.symbol);

  const quickTFs = STATE.tfGroup === 0 ? ["1m", "5m", "15m", "1h", "4h"] : ["30m", "2h", "1D", "1W", "1M"];

  root.innerHTML = `
    <div class="chart-shell">
      <div class="chart-stage">
        <div class="chart-svg-host" id="chart-svg-host">
          <div class="chart-float-hd">
            <div>
              <div style="display:flex;align-items:center;gap:6px">
                <div class="asset-ico" style="width:20px;height:20px;font-size:9.5px">${inst.badge}</div>
                <span class="disp" style="font-size:19px;font-weight:700">${inst.symbol}</span>
                <span class="tag ${live?'tag-live':'tag-closed'}">${live?'LIVE':'CLOSED'}</span>
                ${inst.venue==='OTC' ? '<span class="tag tag-amber">OTC</span>' : `<span class="tag tag-venue">${inst.venue}</span>`}
              </div>
              ${STATE.crosshairActive ? `
                <div class="mono" style="font-size:10.5px;color:${chBar.c>=chBar.o?'var(--green)':'var(--red)'};margin-top:2px">
                  O ${fmtPlain(chBar.o,inst)} H ${fmtPlain(chBar.h,inst)} L ${fmtPlain(chBar.l,inst)} C ${fmtPlain(chBar.c,inst)}
                </div>
              ` : `
                <div class="mono" style="font-size:11.5px;margin-top:2px">
                  <span style="color:${live?'var(--text)':'var(--sub)'}">${fmtPlain(inst.price,inst)}</span>
                  <span style="color:${pct>=0?'var(--green)':'var(--red)'};margin-left:4px">${pct>=0?'+':''}${pct.toFixed(2)}%</span>
                  <span style="color:var(--sub);font-size:10px;margin-left:4px">${inst.volLabel}</span>
                </div>
              `}
              <div style="display:flex;gap:4px;margin-top:3px">
                ${STATE.indicators.ema20 ? '<span class="tag tag-venue">EMA 20</span>' : ''}
                ${STATE.indicators.bb ? '<span class="tag tag-venue">BB(20,2)</span>' : ''}
                ${STATE.indicators.rsi ? '<span class="tag tag-venue">RSI(14) 61.4</span>' : ''}
              </div>
            </div>
            <div class="interactive" style="display:flex;gap:4px">
              <button class="ax-tog ${STATE.crosshairActive?'on':''}" style="width:30px;height:30px;font-size:12px" onclick="STATE.crosshairActive=!STATE.crosshairActive;render()" title="Toggle Crosshair">&#10011;</button>
              <button class="ax-tog" style="width:30px;height:30px;font-size:13px;color:${inst.inWatchlist?'var(--gold)':'var(--sub)'}" onclick="toggleWatch('${inst.symbol}')" title="Watchlist">&#9733;</button>
            </div>
          </div>

          <svg viewBox="0 0 ${W} ${H + (STATE.indicators.rsi?70:0)}" width="100%" height="100%" preserveAspectRatio="none" id="chart-svg">
            ${STATE.chartSettings.gridlines ? `
              <g stroke="#283447" stroke-opacity="0.38" stroke-dasharray="2,3">
                <line x1="0" y1="90" x2="${W}" y2="90"/><line x1="0" y1="170" x2="${W}" y2="170"/><line x1="0" y1="250" x2="${W}" y2="250"/>
                <line x1="75" y1="40" x2="75" y2="${H}"/><line x1="155" y1="40" x2="155" y2="${H}"/><line x1="235" y1="40" x2="235" y2="${H}"/>
              </g>` : ''}

            ${STATE.chartSettings.tradingLines && openPos ? `
              <line x1="0" y1="${py(openPos.entry).toFixed(1)}" x2="${W}" y2="${py(openPos.entry).toFixed(1)}" stroke="#F5A623" stroke-dasharray="4,2"/>
              <text x="8" y="${(py(openPos.entry)-4).toFixed(1)}" fill="#FFC45C" font-family="Roboto Mono" font-size="8.5">POS ${openPos.side} @ ${openPos.entry}</text>
            ` : ''}

            ${STATE.chartSettings.alertLines ? STATE.alerts.filter(a => a.symbol === inst.symbol && a.active).map(a => `
              <line x1="0" y1="${py(a.price).toFixed(1)}" x2="${W}" y2="${py(a.price).toFixed(1)}" stroke="#F5A623" stroke-opacity="0.5" stroke-dasharray="2,2"/>
            `).join("") : ""}

            ${STATE.drawings.map(d => d.type === "hline"
              ? `<line x1="0" y1="150" x2="${W}" y2="150" stroke="#F5A623" stroke-width="1.4"/>`
              : `<line x1="36" y1="${H-110}" x2="262" y2="108" stroke="#F5A623" stroke-width="1.5"/>`
            ).join("")}

            <line x1="0" y1="${py(inst.price).toFixed(1)}" x2="${W}" y2="${py(inst.price).toFixed(1)}" stroke="${live?(pct>=0?'#22C98B':'#F05B68'):'#929AAA'}" stroke-dasharray="3,3" stroke-width="1"/>

            ${STATE.indicators.bb ? `
              <polyline points="${emaPts}" fill="none" stroke="#FFC45C" stroke-opacity="0.4" stroke-width="1" transform="translate(0,-22)"/>
              <polyline points="${emaPts}" fill="none" stroke="#FFC45C" stroke-opacity="0.4" stroke-width="1" transform="translate(0,22)"/>
            ` : ''}
            ${STATE.indicators.ema20 ? `<polyline points="${emaPts}" fill="none" stroke="#F5A623" stroke-width="1.5"/>` : ''}

            ${STATE.chartType === "Line" || STATE.chartType === "Area" ? `
              ${STATE.chartType === "Area" ? `<polygon points="14,${H-62} ${closePts} ${(14+(candles.length-1)*barW+barW/2).toFixed(1)},${H-62}" fill="#F5A623" fill-opacity="0.14"/>` : ''}
              <polyline points="${closePts}" fill="none" stroke="#F5A623" stroke-width="2"/>
            ` : candles.map((c, i) => {
              const x = 14 + i * barW + barW / 2;
              const yO = py(c.o), yC = py(c.c), yH = py(c.h), yL = py(c.l);
              const bull = c.c >= c.o;
              const col = bull ? "#22C98B" : "#F05B68";
              const fill = STATE.chartType === "Hollow" && bull ? "#0B0B0D" : col;
              return `
                <line x1="${x.toFixed(1)}" y1="${yH.toFixed(1)}" x2="${x.toFixed(1)}" y2="${yL.toFixed(1)}" stroke="${col}" stroke-width="1.2"/>
                <rect x="${(x - barW*0.32).toFixed(1)}" y="${Math.min(yO,yC).toFixed(1)}" width="${(barW*0.64).toFixed(1)}" height="${Math.max(2, Math.abs(yC-yO)).toFixed(1)}" fill="${fill}" stroke="${col}" stroke-width="1"/>
              `;
            }).join("")}

            <!-- Volume Sub-Pane -->
            <line x1="0" y1="${H-56}" x2="${W}" y2="${H-56}" stroke="#283447" stroke-opacity="0.6"/>
            <text x="8" y="${H-44}" fill="#A1A1AA" font-family="Roboto Mono" font-size="8">${inst.volLabel}</text>
            ${candles.map((c, i) => {
              const x = 14 + i * barW + barW * 0.18;
              const vh = (c.v / 95) * 42;
              const col = c.c >= c.o ? "#22C98B" : "#F05B68";
              return `<rect x="${x.toFixed(1)}" y="${(H - 6 - vh).toFixed(1)}" width="${(barW*0.64).toFixed(1)}" height="${vh.toFixed(1)}" fill="${col}" fill-opacity="0.45"/>`;
            }).join("")}

            ${STATE.indicators.rsi ? `
              <line x1="0" y1="${H}" x2="${W}" y2="${H}" stroke="#283447"/>
              <rect x="0" y="${H+16}" width="${W}" height="34" fill="#F5A623" fill-opacity="0.06"/>
              <text x="8" y="${H+12}" fill="#FFC45C" font-family="Roboto Mono" font-size="8">RSI(14) 61.4</text>
              <polyline points="${candles.map((c,i)=>`${(14+i*barW+barW/2).toFixed(1)},${(H+52-(c.v/100)*34).toFixed(1)}`).join(" ")}" fill="none" stroke="#FFC45C" stroke-width="1.5"/>
            ` : ''}

            ${STATE.crosshairActive ? `
              <line x1="${chX.toFixed(1)}" y1="40" x2="${chX.toFixed(1)}" y2="${H}" stroke="#929AAA" stroke-dasharray="3,3"/>
              <line x1="0" y1="${chY.toFixed(1)}" x2="${W}" y2="${chY.toFixed(1)}" stroke="#929AAA" stroke-dasharray="3,3"/>
              <circle cx="${chX.toFixed(1)}" cy="${chY.toFixed(1)}" r="4" fill="#F5A623"/>
            ` : ''}
          </svg>

          <!-- Draw FAB or Inline Expanded Capsule -->
          ${!STATE.drawOpen ? `
            <button class="draw-fab" onclick="STATE.drawOpen=true;render()" title="Drawing Tools">&#9998;</button>
          ` : `
            <div class="draw-capsule">
              <button class="dtool ${STATE.activeDrawTool==='trend'?'on':''}" onclick="addDrawing('trend','Trendline')" title="Trendline">&#9585;</button>
              <button class="dtool ${STATE.activeDrawTool==='hline'?'on':''}" onclick="addDrawing('hline','H-Line')" title="Horizontal Line">&#9472;</button>
              <button class="dtool" onclick="undoDrawing()" title="Undo">&#8630;</button>
              <button class="dtool" onclick="redoDrawing()" title="Redo">&#8631;</button>
              <button class="dtool" onclick="openSheet('drawings')" title="More Drawings">&bull;&bull;&bull;</button>
              <button class="dtool" onclick="STATE.drawOpen=false;render()" title="Close">&times;</button>
            </div>
          `}

          ${STATE.chromeCollapsed ? `<button class="restore-chrome-pill" onclick="STATE.chromeCollapsed=false;render()">&#9650; Show Controls</button>` : ''}

          <div class="chart-x-axis">
            <span>11:00</span><span>13:00</span>
            ${STATE.crosshairActive ? `<span style="background:var(--elevated);border:1px solid var(--border);padding:0 6px;border-radius:4px;color:var(--text)">14:15 ${STATE.chartSettings.timezone}</span>` : `<span>15:00</span>`}
            <span>16:30</span>
          </div>
        </div>

        <div class="chart-y-axis">
          <span>${fmtPlain(maxP, inst)}</span>
          <span>${fmtPlain((maxP+minP)/2, inst)}</span>
          <div class="y-live-pill" style="top:${Math.max(36, Math.min(240, py(inst.price))).toFixed(0)}px;background:${live?(pct>=0?'var(--green)':'var(--red)'):'var(--elevated)'};color:${live?'#0B0B0D':'var(--sub)'}">${fmtPlain(inst.price, inst)}</div>
          ${STATE.crosshairActive ? `
            <div class="y-cross-pill" style="top:${Math.max(64, Math.min(265, chY)).toFixed(0)}px" onclick="openSheet('createAlert', {symbol:'${inst.symbol}', price:${chBar.c.toFixed(inst.decimals)}})">
              <span>+</span><span>${fmtPlain(chBar.c, inst)}</span>
            </div>` : ''}
          <span>${fmtPlain(minP, inst)}</span>
          <div class="axis-mini-toggles">
            <button class="ax-tog ${STATE.autoScale?'on':''}" onclick="STATE.autoScale=!STATE.autoScale;render()">A</button>
            <button class="ax-tog ${STATE.logScale?'on':''}" onclick="STATE.logScale=!STATE.logScale;render()">L</button>
            ${STATE.chartSettings.countdown ? `<button class="ax-tog" onclick="showToast('Bar closes in 04m 12s')">04m</button>` : ''}
          </div>
        </div>
      </div>

      ${!STATE.chromeCollapsed ? `
        <div class="interval-bar">
          <button class="tf-util" onclick="STATE.tfGroup=STATE.tfGroup===0?1:0;render()">${STATE.tfGroup+1}/2</button>
          ${quickTFs.map(tf => `<button class="tf-btn ${STATE.timeframe===tf?'on':''}" onclick="STATE.timeframe='${tf}';render()">${tf}</button>`).join("")}
          <button class="tf-util" onclick="openSheet('timeframes')">+</button>
          <button class="tf-util" onclick="openSheet('chartTypes')" title="Chart Type">&#128367;</button>
          <button class="tf-util" onclick="STATE.chromeCollapsed=true;render()" title="Collapse Chrome">&#9662;</button>
        </div>
        <div class="chart-actions">
          <button class="sym-cycle" onclick="cycleSymbol()">&lsaquo; ${inst.symbol} &rsaquo;</button>
          <button class="cact" onclick="openSheet('indicators')"><span>&#402;(x)</span><span>Ind</span></button>
          <button class="cact" onclick="openSheet('createAlert', {symbol:'${inst.symbol}', price:${inst.price.toFixed(inst.decimals)}})"><span>&#128276;</span><span>Alert</span></button>
          <button class="trade-split-btn" onclick="openOrderEntry('${inst.symbol}')"><span style="color:var(--red)">S</span>|<span style="color:var(--green)">B</span><span>Trade</span></button>
          <button class="cact" onclick="openSheet('chartMore')"><span>&bull;&bull;&bull;</span><span>More</span></button>
        </div>
      ` : ''}
    </div>`;

  // Attach crosshair scrub interaction when crosshair is active
  const host = document.getElementById("chart-svg-host");
  if (host) {
    host.onmousemove = (e) => {
      if (!STATE.crosshairActive) return;
      const rect = host.getBoundingClientRect();
      const rel = Math.max(0, Math.min(0.99, (e.clientX - rect.left) / rect.width));
      const idx = Math.floor(rel * candles.length);
      if (idx !== STATE.crosshairIdx) { STATE.crosshairIdx = idx; render(); }
    };
  }
}

function cycleSymbol() {
  const idx = INSTRUMENTS.findIndex(i => i.symbol === STATE.activeSymbol);
  openChart(INSTRUMENTS[(idx + 1) % INSTRUMENTS.length].symbol);
}
function addDrawing(type, label) {
  STATE.activeDrawTool = type;
  STATE.drawings.push({ type, label });
  STATE.redoStack = [];
  showToast(`Added ${label} to chart`);
  render();
}
function undoDrawing() {
  if (!STATE.drawings.length) return;
  STATE.redoStack.push(STATE.drawings.pop());
  render();
}
function redoDrawing() {
  if (!STATE.redoStack.length) return;
  STATE.drawings.push(STATE.redoStack.pop());
  render();
}

// 13. Paper Order Entry Launcher
function openOrderEntry(sym) {
  const inst = getInst(sym);
  if (!inst.tradable) {
    openSheet("nonTradable", inst);
    return;
  }
  STATE.activeSymbol = sym;
  STATE.orderQty = inst.defaultQty;
  STATE.orderLimitPrice = inst.price.toFixed(inst.decimals);
  if (!isLive(inst)) STATE.orderType = "Limit";
  openSheet("orderTicket", inst);
}

// 14-16. Portfolio
function calcPortfolioTotals(wallet) {
  let unrlz = 0, used = 0;
  STATE.positions.filter(p => p.wallet === wallet).forEach(p => {
    const inst = getInst(p.symbol);
    const diff = p.side === "BUY" ? (inst.price - p.entry) : (p.entry - inst.price);
    unrlz += diff * p.qty * p.mult;
    used += inst.price * p.qty * (inst.group === "FX & Gold" ? p.mult * 0.05 : 1);
  });
  const base = wallet === "USD" ? STATE.usdCash : STATE.inrCash;
  const realized = STATE.history.filter(h => h.wallet === wallet).reduce((a, b) => a + b.pnl, 0);
  return { equity: base + realized + unrlz, unrlz, realized, used, avail: Math.max(0, base + realized - used) };
}

function renderPortfolio(root) {
  const w = STATE.paperWallet;
  const cur = w === "USD" ? "$" : "₹";
  const totals = calcPortfolioTotals(w);
  const posList = STATE.positions.filter(p => p.wallet === w);
  const ordList = STATE.orders.filter(o => o.wallet === w);
  const histList = STATE.history.filter(h => h.wallet === w);

  root.innerHTML = `
    <div class="top-bar">
      <span class="top-title">PORTFOLIO</span>
      <button class="chip on" onclick="STATE.paperWallet=STATE.paperWallet==='USD'?'INR':'USD';render()">Paper ${w} &#9662;</button>
    </div>
    <div class="scroll-pane">
      <div class="card">
        <div class="row-between"><span style="font-size:11px;color:var(--sub)">SIMULATED EQUITY</span><span class="tag tag-amber">DEMO ${w}</span></div>
        <div class="mono" style="font-size:25px;font-weight:600;margin-top:2px">${cur}${totals.equity.toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2})}</div>
        <div class="mono" style="font-size:12px;color:${totals.unrlz>=0?'var(--green)':'var(--red)'}">Unrealized ${totals.unrlz>=0?'+':''}${cur}${totals.unrlz.toFixed(2)}</div>
      </div>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px">
        <div class="elev"><span style="font-size:10px;color:var(--sub)">AVAIL</span><div class="mono" style="font-size:12px">${cur}${Math.round(totals.avail).toLocaleString()}</div></div>
        <div class="elev"><span style="font-size:10px;color:var(--sub)">USED</span><div class="mono" style="font-size:12px">${cur}${Math.round(totals.used).toLocaleString()}</div></div>
        <div class="elev"><span style="font-size:10px;color:var(--sub)">REALIZED</span><div class="mono" style="font-size:12px;color:${totals.realized>=0?'var(--green)':'var(--red)'}">${totals.realized>=0?'+':''}${cur}${totals.realized.toFixed(0)}</div></div>
      </div>
      <div style="display:flex;gap:6px;overflow-x:auto">
        <button class="chip ${STATE.portfolioTab==='positions'?'on':''}" onclick="STATE.portfolioTab='positions';render()">Positions (${posList.length})</button>
        <button class="chip ${STATE.portfolioTab==='orders'?'on':''}" onclick="STATE.portfolioTab='orders';render()">Orders (${ordList.length})</button>
        <button class="chip ${STATE.portfolioTab==='history'?'on':''}" onclick="STATE.portfolioTab='history';render()">History (${histList.length})</button>
        <button class="chip ${STATE.portfolioTab==='analytics'?'on':''}" onclick="STATE.portfolioTab='analytics';render()">Analytics</button>
      </div>

      ${STATE.portfolioTab === "positions" ? (posList.length ? posList.map(p => {
        const inst = getInst(p.symbol);
        const pnl = (p.side === "BUY" ? inst.price - p.entry : p.entry - inst.price) * p.qty * p.mult;
        return `
          <div class="card" style="border-left:3px solid ${p.side==='BUY'?'var(--green)':'var(--red)'}">
            <div class="row-between"><strong>${p.symbol} <span class="tag ${p.side==='BUY'?'tag-live':'tag-closed'}">${p.side} ${p.qty}</span></strong><strong class="mono" style="color:${pnl>=0?'var(--green)':'var(--red)'}">${pnl>=0?'+':''}${cur}${pnl.toFixed(2)}</strong></div>
            <div class="mono" style="font-size:11.5px;color:var(--sub);margin:6px 0">${fmtPlain(p.entry,inst)} &rarr; ${fmtPlain(inst.price,inst)}</div>
            <div style="display:flex;gap:6px">
              <button class="chip" onclick="openChart('${p.symbol}')">Chart</button>
              <button class="chip" style="color:var(--red);border-color:rgba(240,91,104,0.4)" onclick="closePosition(${p.id})">Close</button>
            </div>
          </div>`;
      }).join("") : `<div class="card" style="text-align:center;padding:24px"><div style="font-weight:600">No open ${w} positions</div><div style="font-size:12px;color:var(--sub);margin:6px 0 12px">Open a chart and tap Trade to place a simulated order.</div><button class="btn btn-amber" onclick="switchTab('markets')">Explore Markets</button></div>`) : ''}

      ${STATE.portfolioTab === "orders" ? (ordList.length ? ordList.map(o => `
        <div class="card row-between">
          <div><strong>${o.symbol} ${o.side} ${o.type}</strong><div class="mono" style="font-size:11.5px;color:var(--sub)">@ ${o.price} &middot; Qty ${o.qty}</div></div>
          <button class="chip" style="color:var(--red)" onclick="cancelOrder(${o.id})">Cancel</button>
        </div>`).join("") : `<div class="card" style="text-align:center;padding:20px;color:var(--sub)">No pending orders in ${w} wallet.</div>`) : ''}

      ${STATE.portfolioTab === "history" ? histList.map(h => `
        <div class="row-between" style="border-bottom:1px solid var(--border);padding:8px 0">
          <div><strong>${h.symbol} ${h.side}</strong><div class="mono" style="font-size:11px;color:var(--sub)">${h.entry} &rarr; ${h.exit}</div></div>
          <div style="text-align:right"><div class="mono" style="color:${h.pnl>=0?'var(--green)':'var(--red)'}">${h.pnl>=0?'+':''}${cur}${h.pnl.toFixed(2)}</div><div class="mono" style="font-size:10.5px;color:var(--gold)">${h.r}</div></div>
        </div>`).join("") : ''}

      ${STATE.portfolioTab === "analytics" ? `
        <div class="card">
          <div class="row-between"><strong>Simulated Equity Curve (${w})</strong><span class="tag tag-amber">DEMO</span></div>
          <svg viewBox="0 0 290 100" width="100%" height="100" style="margin-top:8px">
            <polyline points="0,85 50,78 100,82 150,55 210,46 290,20" fill="none" stroke="#F5A623" stroke-width="2.2"/>
          </svg>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
          <div class="elev"><span style="font-size:11px;color:var(--sub)">WIN RATE</span><div class="mono" style="font-size:17px;color:var(--green)">62.5%</div></div>
          <div class="elev"><span style="font-size:11px;color:var(--sub)">PROFIT FACTOR</span><div class="mono" style="font-size:17px;color:var(--amber)">1.94</div></div>
          <div class="elev"><span style="font-size:11px;color:var(--sub)">MAX DRAWDOWN</span><div class="mono" style="font-size:17px;color:var(--red)">-2.84%</div></div>
          <div class="elev"><span style="font-size:11px;color:var(--sub)">CLOSED TRADES</span><div class="mono" style="font-size:17px">${histList.length}</div></div>
        </div>` : ''}
    </div>`;
}

function closePosition(id) {
  const idx = STATE.positions.findIndex(p => p.id === id);
  if (idx < 0) return;
  const p = STATE.positions[idx];
  const inst = getInst(p.symbol);
  const pnl = (p.side === "BUY" ? inst.price - p.entry : p.entry - inst.price) * p.qty * p.mult;
  STATE.positions.splice(idx, 1);
  STATE.history.unshift({ id: Date.now(), symbol: p.symbol, side: p.side === "BUY" ? "LONG" : "SHORT", entry: p.entry, exit: inst.price, pnl, r: pnl >= 0 ? "+1.4R" : "-0.8R", wallet: p.wallet });
  showToast(`Closed ${p.symbol} (${pnl >= 0 ? '+' : ''}${pnl.toFixed(2)})`);
  render();
}
function cancelOrder(id) {
  STATE.orders = STATE.orders.filter(o => o.id !== id);
  showToast("Pending order cancelled");
  render();
}

// 17 & 18. Profile, Alerts & Settings
function renderProfile(root) {
  const activeAlerts = STATE.alerts.filter(a => a.active).length;
  root.innerHTML = `
    <div class="top-bar"><span class="top-title">PROFILE</span><span class="tag tag-amber">DEMO MODE</span></div>
    <div class="scroll-pane">
      <div class="card row-between">
        <div style="display:flex;gap:10px;align-items:center"><div class="asset-ico" style="width:42px;height:42px">OM</div><div><strong>Guest Trader</strong><div style="font-size:11.5px;color:var(--sub)">Local workspace &middot; Paper Mode</div></div></div>
        <button class="chip on" onclick="openEntry('login')">Sign In</button>
      </div>
      <div class="card" style="padding:4px 12px">
        <div class="row-between" style="height:50px;border-bottom:1px solid var(--border);cursor:pointer" onclick="openSheet('alerts')"><span>&#128276; Alerts Manager</span><span style="color:var(--amber)">${activeAlerts} active &rsaquo;</span></div>
        <div class="row-between" style="height:50px;border-bottom:1px solid var(--border);cursor:pointer" onclick="openSheet('feeds')"><span>&#128225; Data Sources &amp; Feed Status</span><span style="color:var(--sub)">OTC / NSE &rsaquo;</span></div>
        <div class="row-between" style="height:50px;cursor:pointer" onclick="resetPaper()"><span>&#8635; Reset Paper Account</span><span class="mono" style="color:var(--sub)">$100k / &#8377;10L &rsaquo;</span></div>
      </div>
      <div class="disp" style="font-size:11.5px;color:var(--sub);letter-spacing:0.08em">PREFERENCES</div>
      <div class="card" style="padding:4px 12px">
        <div class="row-between" style="height:50px;border-bottom:1px solid var(--border);cursor:pointer" onclick="STATE.prefs.defaultLaunch=STATE.prefs.defaultLaunch==='Markets'?'Last Chart':'Markets';render()"><span>Default Launch Screen</span><span style="color:var(--amber)">${STATE.prefs.defaultLaunch}</span></div>
        <div class="row-between" style="height:50px;border-bottom:1px solid var(--border)"><span>Keep Screen On (Chart)</span><div class="sw ${STATE.prefs.keepScreenOn?'on':''}" onclick="STATE.prefs.keepScreenOn=!STATE.prefs.keepScreenOn;render()"></div></div>
        <div class="row-between" style="height:50px;border-bottom:1px solid var(--border)"><span>Haptic Crosshair Snap</span><div class="sw ${STATE.prefs.haptics?'on':''}" onclick="STATE.prefs.haptics=!STATE.prefs.haptics;render()"></div></div>
        <div class="row-between" style="height:50px"><span>Hide Nav in Landscape</span><div class="sw ${STATE.prefs.hideNavLandscape?'on':''}" onclick="STATE.prefs.hideNavLandscape=!STATE.prefs.hideNavLandscape;render()"></div></div>
      </div>
    </div>`;
}

function resetPaper() {
  STATE.usdCash = 100000; STATE.inrCash = 1000000;
  showToast("Paper USD ($100k) & INR (₹10L) balances reset");
}

// Bottom Sheets & Dialogs Router
function renderSheet() {
  const scrim = document.getElementById("scrim");
  if (!STATE.sheet) { scrim.classList.add("hidden"); scrim.innerHTML = ""; return; }
  scrim.classList.remove("hidden");
  const { type, payload } = STATE.sheet;

  if (type === "details") {
    const inst = getInst(payload);
    const live = isLive(inst);
    const pct = pctChange(inst);
    scrim.innerHTML = `
      <div class="bsheet">
        <div class="bsheet-handle"></div>
        <div class="row-between">
          <div style="display:flex;gap:8px;align-items:center"><div class="asset-ico">${inst.badge}</div><div><span class="disp" style="font-size:20px;font-weight:700">${inst.symbol}</span> <span class="tag ${live?'tag-live':'tag-closed'}">${live?'LIVE':'CLOSED'}</span><div style="font-size:11.5px;color:var(--sub)">${inst.provenance}</div></div></div>
          <button class="icon-hit" onclick="closeSheet()">&times;</button>
        </div>
        <div><div class="mono" style="font-size:26px;font-weight:600">${fmtPrice(inst.price,inst)}</div><div class="mono" style="font-size:12.5px;color:${pct>=0?'var(--green)':'var(--red)'}">${pct>=0?'+':''}${pct.toFixed(2)}% Today</div></div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;font-size:12px">
          <div class="elev"><span style="font-size:10px;color:var(--sub)">SESSION</span><br>${inst.sessionHours}</div>
          <div class="elev"><span style="font-size:10px;color:var(--sub)">UNIT / LOT</span><br>${inst.lotUnits}</div>
        </div>
        <div style="display:grid;grid-template-columns:48px 1fr 1fr;gap:8px">
          <button class="btn btn-out" style="color:var(--amber)" onclick="openSheet('createAlert',{symbol:'${inst.symbol}',price:${inst.price.toFixed(inst.decimals)}})">&#128276;</button>
          <button class="btn btn-out" onclick="closeSheet();openChart('${inst.symbol}')">Open Chart</button>
          <button class="btn ${inst.tradable?'btn-buy':'btn-out'}" onclick="openOrderEntry('${inst.symbol}')">${inst.tradable?'Paper Trade':'Index Info'}</button>
        </div>
      </div>`;
  } else if (type === "timeframes") {
    const allTfs = ["1m", "3m", "5m", "15m", "30m", "1h", "2h", "4h", "1D", "1W"];
    scrim.innerHTML = `
      <div class="bsheet">
        <div class="bsheet-handle"></div>
        <div class="row-between"><span class="disp" style="font-size:20px;font-weight:700">TIMEFRAMES</span><button class="icon-hit" onclick="closeSheet()">&times;</button></div>
        <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:8px">
          ${allTfs.map(tf => `<button class="chip ${STATE.timeframe===tf?'on':''}" style="justify-content:center;border-radius:10px;height:40px" onclick="STATE.timeframe='${tf}';closeSheet();render()">${tf}</button>`).join("")}
        </div>
      </div>`;
  } else if (type === "chartTypes") {
    const types = ["Candles", "Hollow", "Line", "Area"];
    scrim.innerHTML = `
      <div class="bsheet">
        <div class="bsheet-handle"></div>
        <div class="row-between"><span class="disp" style="font-size:20px;font-weight:700">CHART TYPE</span><button class="icon-hit" onclick="closeSheet()">&times;</button></div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
          ${types.map(t => `<button class="btn ${STATE.chartType===t?'btn-amber':'btn-out'}" onclick="STATE.chartType='${t}';closeSheet();render()">${t}</button>`).join("")}
        </div>
      </div>`;
  } else if (type === "indicators") {
    const list = [
      { key: "ema20", name: "EMA (20)", desc: "Exponential trend filter overlay" },
      { key: "bb", name: "Bollinger Bands (20,2)", desc: "Volatility channel overlay" },
      { key: "rsi", name: "RSI (14)", desc: "Momentum oscillator sub-pane" }
    ];
    scrim.innerHTML = `
      <div class="bsheet">
        <div class="bsheet-handle"></div>
        <div class="row-between"><span class="disp" style="font-size:20px;font-weight:700">INDICATORS</span><button class="icon-hit" onclick="closeSheet()">&times;</button></div>
        ${list.map(ind => `
          <div class="elev row-between" style="cursor:pointer;border-color:${STATE.indicators[ind.key]?'var(--amber)':'var(--border)'}" onclick="STATE.indicators.${ind.key}=!STATE.indicators.${ind.key};renderSheet();render()">
            <div><strong>${ind.name}</strong><div style="font-size:11.5px;color:var(--sub)">${ind.desc}</div></div>
            <span style="color:${STATE.indicators[ind.key]?'var(--amber)':'var(--sub)'};font-weight:700">${STATE.indicators[ind.key]?'&#10003; Active':'+ Add'}</span>
          </div>`).join("")}
      </div>`;
  } else if (type === "drawings") {
    scrim.innerHTML = `
      <div class="bsheet">
        <div class="bsheet-handle"></div>
        <div class="row-between"><span class="disp" style="font-size:20px;font-weight:700">DRAWING TOOLS</span><button class="icon-hit" onclick="closeSheet()">&times;</button></div>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px">
          <button class="btn btn-out" onclick="closeSheet();addDrawing('trend','Trendline')">Trendline</button>
          <button class="btn btn-out" onclick="closeSheet();addDrawing('hline','H-Line')">H-Line</button>
          <button class="btn btn-out" onclick="closeSheet();addDrawing('trend','Fib Retrace')">Fib</button>
        </div>
        <button class="btn btn-danger" onclick="STATE.drawings=[];STATE.redoStack=[];closeSheet();render();showToast('Cleared all drawings')">Clear All Drawings</button>
      </div>`;
  } else if (type === "chartMore") {
    scrim.innerHTML = `
      <div class="bsheet">
        <div class="bsheet-handle"></div>
        <div class="row-between"><span class="disp" style="font-size:20px;font-weight:700">CHART TOOLS &amp; SETTINGS</span><button class="icon-hit" onclick="closeSheet()">&times;</button></div>
        <button class="btn btn-out" onclick="openSheet('chartSettings')">Chart Settings (7 Categories)</button>
        <button class="btn btn-out" onclick="STATE.crosshairActive=!STATE.crosshairActive;closeSheet();render()">Toggle Crosshair Mode</button>
        <button class="btn btn-danger" onclick="STATE.drawings=[];closeSheet();render();showToast('Drawings cleared')">Clear Drawings</button>
      </div>`;
  } else if (type === "chartSettings") {
    const s = STATE.chartSettings;
    scrim.innerHTML = `
      <div class="bsheet">
        <div class="bsheet-handle"></div>
        <div class="row-between"><span class="disp" style="font-size:20px;font-weight:700">CHART SETTINGS</span><button class="icon-hit" onclick="closeSheet()">&times;</button></div>
        <div class="row-between"><span>Canvas Gridlines</span><div class="sw ${s.gridlines?'on':''}" onclick="STATE.chartSettings.gridlines=!STATE.chartSettings.gridlines;renderSheet();render()"></div></div>
        <div class="row-between"><span>Trading Position Lines</span><div class="sw ${s.tradingLines?'on':''}" onclick="STATE.chartSettings.tradingLines=!STATE.chartSettings.tradingLines;renderSheet();render()"></div></div>
        <div class="row-between"><span>Alert Lines on Chart</span><div class="sw ${s.alertLines?'on':''}" onclick="STATE.chartSettings.alertLines=!STATE.chartSettings.alertLines;renderSheet();render()"></div></div>
        <div class="row-between"><span>Bar Close Countdown</span><div class="sw ${s.countdown?'on':''}" onclick="STATE.chartSettings.countdown=!STATE.chartSettings.countdown;renderSheet();render()"></div></div>
        <div class="row-between"><span>Session Timezone</span><button class="chip on" onclick="STATE.chartSettings.timezone=STATE.chartSettings.timezone==='IST'?'UTC':'IST';renderSheet();render()">${s.timezone}</button></div>
        <button class="btn btn-amber" onclick="closeSheet()">Done</button>
      </div>`;
  } else if (type === "orderTicket") {
    const inst = getInst(STATE.activeSymbol);
    const live = isLive(inst);
    const bid = inst.price - inst.spread / 2, ask = inst.price + inst.spread / 2;
    const isBuy = STATE.orderSide === "BUY";
    scrim.innerHTML = `
      <div class="order-split-wrap" style="width:100%;height:100%">
        <div class="order-mini-chart" onclick="closeSheet()">
          <div style="padding:8px 14px;display:flex;justify-content:space-between;align-items:center">
            <span class="disp" style="font-size:17px;font-weight:700">${inst.symbol} &middot; ${STATE.timeframe} <span class="mono" style="font-size:13px;color:var(--green)">${fmtPlain(inst.price,inst)}</span></span>
            <span class="tag tag-amber">TAP CHART TO RETURN</span>
          </div>
          <svg viewBox="0 0 320 140" width="100%" height="120">
            <line x1="0" y1="36" x2="320" y2="36" stroke="#22C98B" stroke-dasharray="4,3"/>
            <line x1="0" y1="72" x2="320" y2="72" stroke="#F5A623"/>
            <line x1="0" y1="108" x2="320" y2="108" stroke="#F05B68" stroke-dasharray="4,3"/>
            <rect x="70" y="64" width="10" height="26" fill="#22C98B"/><rect x="120" y="54" width="10" height="24" fill="#22C98B"/>
            <rect x="170" y="62" width="10" height="18" fill="#F05B68"/><rect x="220" y="48" width="10" height="24" fill="#22C98B"/>
          </svg>
        </div>
        <div class="order-sheet-body" onclick="event.stopPropagation()">
          <div class="bsheet-handle"></div>
          <div class="row-between"><span class="disp" style="font-size:19px;font-weight:700">PAPER ORDER &middot; ${inst.symbol}</span><div style="display:flex;gap:8px;align-items:center"><span class="tag tag-amber">DEMO</span><button class="icon-hit" onclick="closeSheet()">&times;</button></div></div>
          ${!live ? `<div style="background:rgba(245,166,35,0.14);border:1px solid rgba(245,166,35,0.4);border-radius:8px;padding:7px 10px;font-size:11.5px;color:var(--gold)">Market is CLOSED. Market fill disabled &mdash; place a Limit order for next open.</div>` : ''}
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
            <button class="btn ${!isBuy?'btn-sell':'btn-out'}" style="flex-direction:column;height:52px;gap:1px" onclick="STATE.orderSide='SELL';renderSheet()"><span style="font-size:10px">SELL BID</span><span class="mono">${fmtPlain(bid,inst)}</span></button>
            <button class="btn ${isBuy?'btn-buy':'btn-out'}" style="flex-direction:column;height:52px;gap:1px" onclick="STATE.orderSide='BUY';renderSheet()"><span style="font-size:10px">BUY ASK</span><span class="mono">${fmtPlain(ask,inst)}</span></button>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px">
            <button class="chip ${STATE.orderType==='Market'?'on':''}" style="justify-content:center;border-radius:10px" ${!live?'disabled':''} onclick="STATE.orderType='Market';renderSheet()">Market</button>
            <button class="chip ${STATE.orderType==='Limit'?'on':''}" style="justify-content:center;border-radius:10px" onclick="STATE.orderType='Limit';renderSheet()">Limit</button>
          </div>
          <div class="elev row-between">
            <button class="ax-tog" style="width:36px;height:36px;font-size:16px" onclick="STATE.orderQty=Math.max(instStep(), +(STATE.orderQty - instStep()).toFixed(2));renderSheet()">&minus;</button>
            <div class="mono"><strong>${STATE.orderQty}</strong> <span style="font-size:11.5px;color:var(--sub)">${inst.unitLabel}</span></div>
            <button class="ax-tog" style="width:36px;height:36px;font-size:16px" onclick="STATE.orderQty=+(STATE.orderQty + instStep()).toFixed(2);renderSheet()">+</button>
          </div>
          ${STATE.orderType==='Limit' ? `<input class="input-box mono" value="${STATE.orderLimitPrice}" oninput="STATE.orderLimitPrice=this.value" placeholder="Limit Price">` : ''}
          <button class="btn ${isBuy?'btn-buy':'btn-sell'}" style="margin-top:auto" onclick="submitPaperOrder()">Confirm Paper ${STATE.orderSide} (${STATE.orderType})</button>
        </div>
      </div>`;
  } else if (type === "nonTradable") {
    scrim.innerHTML = `
      <div class="modal-dialog" onclick="event.stopPropagation()">
        <div class="disp" style="font-size:20px;font-weight:700;color:var(--amber)">NON-TRADABLE SPOT INDEX</div>
        <p style="font-size:13px;color:var(--sub);line-height:1.5"><strong>${payload.symbol}</strong> is a spot benchmark index and cannot be traded directly in Paper Trading. You can analyze its chart and set price alerts.</p>
        <button class="btn btn-amber" onclick="closeSheet()">Got It</button>
      </div>`;
  } else if (type === "alerts") {
    scrim.innerHTML = `
      <div class="bsheet">
        <div class="bsheet-handle"></div>
        <div class="row-between"><span class="disp" style="font-size:20px;font-weight:700">ALERTS MANAGER</span><button class="chip on" onclick="openSheet('createAlert',{symbol:STATE.activeSymbol,price:getInst().price.toFixed(getInst().decimals)})">+ New</button></div>
        ${STATE.alerts.map(a => `
          <div class="elev row-between">
            <div><strong>${a.symbol}</strong> <span style="font-size:12px;color:var(--sub)">${a.cond}</span><div class="mono" style="color:var(--amber)">${a.price}</div></div>
            <div class="sw ${a.active?'on':''}" onclick="toggleAlert(${a.id})"></div>
          </div>`).join("")}
      </div>`;
  } else if (type === "createAlert") {
    scrim.innerHTML = `
      <div class="bsheet" onclick="event.stopPropagation()">
        <div class="bsheet-handle"></div>
        <div class="row-between"><span class="disp" style="font-size:20px;font-weight:700">CREATE ALERT &middot; ${payload.symbol}</span><button class="icon-hit" onclick="closeSheet()">&times;</button></div>
        <input class="input-box mono" id="alert-price-inp" value="${payload.price}">
        <button class="btn btn-amber" onclick="saveNewAlert('${payload.symbol}')">Save Price Alert</button>
      </div>`;
  } else if (type === "feeds") {
    scrim.innerHTML = `
      <div class="bsheet" onclick="event.stopPropagation()">
        <div class="bsheet-handle"></div>
        <div class="row-between"><span class="disp" style="font-size:20px;font-weight:700">DATA SOURCES &amp; LATENCY</span><button class="icon-hit" onclick="closeSheet()">&times;</button></div>
        <div class="elev row-between"><div><strong>Crypto Spot (Binance)</strong><div style="font-size:11px;color:var(--sub)">Real Exchange Volume &middot; 24/7</div></div><span class="tag tag-live">42 ms</span></div>
        <div class="elev row-between"><div><strong>Forex &amp; Gold (OTC)</strong><div style="font-size:11px;color:var(--sub)">Indicative OTC &middot; Tick Volume only</div></div><span class="tag tag-amber">68 ms</span></div>
        <div class="elev row-between"><div><strong>India NSE Equities</strong><div style="font-size:11px;color:var(--sub)">09:15&ndash;15:30 IST &middot; Demo snapshot</div></div><span class="tag ${STATE.nseLive?'tag-live':'tag-closed'}">${STATE.nseLive?'LIVE':'CLOSED'}</span></div>
      </div>`;
  }
}

function instStep() { return getInst(STATE.activeSymbol).unitStep; }

function submitPaperOrder() {
  const inst = getInst(STATE.activeSymbol);
  const wallet = inst.group === "India NSE" ? "INR" : "USD";
  if (STATE.orderType === "Market") {
    STATE.positions.unshift({
      id: Date.now(), symbol: inst.symbol, side: STATE.orderSide, qty: STATE.orderQty,
      entry: inst.price, sl: null, tp: null, mult: inst.group === "FX & Gold" ? 100 : 1, wallet
    });
    closeSheet();
    showToast(`Filled Paper ${STATE.orderSide} ${STATE.orderQty} ${inst.symbol}`, "Portfolio", () => switchTab("portfolio"));
  } else {
    STATE.orders.unshift({
      id: Date.now(), symbol: inst.symbol, side: STATE.orderSide, type: "Limit",
      qty: STATE.orderQty, price: parseFloat(STATE.orderLimitPrice) || inst.price, wallet
    });
    closeSheet();
    showToast(`Placed ${STATE.orderSide} Limit @ ${STATE.orderLimitPrice}`, "Orders", () => { STATE.portfolioTab = "orders"; switchTab("portfolio"); });
  }
  render();
}

function toggleAlert(id) {
  const a = STATE.alerts.find(x => x.id === id);
  if (a) a.active = !a.active;
  renderSheet();
}
function saveNewAlert(sym) {
  const val = parseFloat(document.getElementById("alert-price-inp").value);
  if (!isNaN(val)) {
    const inst = getInst(sym);
    STATE.alerts.unshift({ id: Date.now(), symbol: sym, cond: val >= inst.price ? "Crosses Above" : "Crosses Below", price: val, active: true, triggered: false });
    closeSheet();
    showToast(`Alert set on ${sym} @ ${val}`);
    render();
  }
}

// Gentle demo tick animation
setInterval(() => {
  if (!STATE.tickSim || STATE.entryMode !== "app" || STATE.sheet) return;
  INSTRUMENTS.forEach(inst => {
    if (!isLive(inst)) return;
    const step = inst.price * 0.00025 * (Math.random() - 0.49);
    inst.price = +(inst.price + step).toFixed(inst.decimals);
    inst.spark[inst.spark.length - 1] = inst.price;
  });
  if (STATE.tab === "markets" || STATE.tab === "chart" || STATE.tab === "portfolio") render();
}, 2400);

render();
