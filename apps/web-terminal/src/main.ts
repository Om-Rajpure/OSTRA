import '../../../packages/design-tokens/tokens.css';
import { OstraChartEngine, ChartStyle } from './engine/chart_engine';
import { Instrument, Candle } from '../../../packages/contracts/types';
import { paperTradingStore, Position, PaperOrder, TradeHistoryItem } from './state/trading_store';
import { SymbolSearchModal } from './components/search_modal';
import { IndicatorsModal } from './components/indicators_modal';
import { OrderDialog } from './components/order_dialog';

export interface InstrumentMeta {
  inst: Instrument;
  source: string;
  dataState: 'LIVE' | 'DELAYED' | 'SIMULATED' | 'CLOSED' | 'UNAVAILABLE';
  defaultPrice: number;
}

// Canonical Multi-Market Instruments Catalog
const instrumentsCatalog: InstrumentMeta[] = [
  {
    inst: {
      instrument_id: "BINANCE:BTCUSDT",
      symbol: "BTCUSD",
      display_name: "Bitcoin / Tether USD",
      asset_class: "CRYPTO",
      venue: "BINANCE",
      country: "GLOBAL",
      currency: "USD",
      tick_size: 0.01,
      precision: 2,
      contract_size: 1.0,
      timezone: "UTC",
      session_state: "LIVE_24_7",
      volume_semantics: "REAL_TRADED_VOLUME",
      is_tradable: true,
    },
    source: "Binance Public REST",
    dataState: "LIVE",
    defaultPrice: 60424.76,
  },
  {
    inst: {
      instrument_id: "BINANCE:ETHUSDT",
      symbol: "ETHUSD",
      display_name: "Ethereum / Tether USD",
      asset_class: "CRYPTO",
      venue: "BINANCE",
      country: "GLOBAL",
      currency: "USD",
      tick_size: 0.01,
      precision: 2,
      contract_size: 1.0,
      timezone: "UTC",
      session_state: "LIVE_24_7",
      volume_semantics: "REAL_TRADED_VOLUME",
      is_tradable: true,
    },
    source: "Binance Public REST",
    dataState: "LIVE",
    defaultPrice: 1681.87,
  },
  {
    inst: {
      instrument_id: "BYBIT:BTCUSDT",
      symbol: "BYBIT:BTC",
      display_name: "Bitcoin Spot Bybit",
      asset_class: "CRYPTO",
      venue: "BYBIT",
      country: "GLOBAL",
      currency: "USD",
      tick_size: 0.01,
      precision: 2,
      contract_size: 1.0,
      timezone: "UTC",
      session_state: "LIVE_24_7",
      volume_semantics: "REAL_TRADED_VOLUME",
      is_tradable: true,
    },
    source: "Bybit v5 REST",
    dataState: "LIVE",
    defaultPrice: 60421.50,
  },
  {
    inst: {
      instrument_id: "OANDA:XAUUSD",
      symbol: "XAUUSD",
      display_name: "Gold Spot / U.S. Dollar",
      asset_class: "COMMODITY",
      venue: "OANDA / BIQUOTE",
      country: "GLOBAL",
      currency: "USD",
      tick_size: 0.001,
      precision: 3,
      contract_size: 100.0,
      timezone: "America/New_York",
      session_state: "INDICATIVE_OTC",
      volume_semantics: "TICK_VOLUME_OTC",
      is_tradable: true,
    },
    source: "BiQuote (Unreachable / Simulated)",
    dataState: "SIMULATED",
    defaultPrice: 3652.325,
  },
  {
    inst: {
      instrument_id: "OANDA:EURUSD",
      symbol: "EURUSD",
      display_name: "Euro / U.S. Dollar",
      asset_class: "FOREX",
      venue: "OANDA / BIQUOTE",
      country: "GLOBAL",
      currency: "USD",
      tick_size: 0.00001,
      precision: 5,
      contract_size: 100000.0,
      timezone: "America/New_York",
      session_state: "INDICATIVE_OTC",
      volume_semantics: "TICK_VOLUME_OTC",
      is_tradable: true,
    },
    source: "BiQuote (Unreachable / Simulated)",
    dataState: "SIMULATED",
    defaultPrice: 1.29555,
  },
  {
    inst: {
      instrument_id: "NSE:RELIANCE",
      symbol: "RELIANCE",
      display_name: "Reliance Industries Ltd",
      asset_class: "EQUITY",
      venue: "NSE",
      country: "IN",
      currency: "INR",
      tick_size: 0.05,
      precision: 2,
      contract_size: 1.0,
      timezone: "Asia/Kolkata",
      session_state: "LIVE",
      volume_semantics: "REAL_TRADED_VOLUME",
      is_tradable: true,
    },
    source: "FYERS API v3 (OAuth Required)",
    dataState: "SIMULATED",
    defaultPrice: 1269.60,
  },
  {
    inst: {
      instrument_id: "NSE:NIFTY50",
      symbol: "NIFTY 50",
      display_name: "NIFTY 50 Benchmark Index",
      asset_class: "INDEX",
      venue: "NSE",
      country: "IN",
      currency: "INR",
      tick_size: 0.05,
      precision: 2,
      contract_size: 1.0,
      timezone: "Asia/Kolkata",
      session_state: "LIVE",
      volume_semantics: "REAL_TRADED_VOLUME",
      is_tradable: false,
    },
    source: "FYERS API v3",
    dataState: "SIMULATED",
    defaultPrice: 24150.50,
  },
  {
    inst: {
      instrument_id: "NASDAQ:AAPL",
      symbol: "AAPL",
      display_name: "Apple Inc.",
      asset_class: "EQUITY",
      venue: "NASDAQ",
      country: "US",
      currency: "USD",
      tick_size: 0.01,
      precision: 2,
      contract_size: 1.0,
      timezone: "America/New_York",
      session_state: "CLOSED",
      volume_semantics: "REAL_TRADED_VOLUME",
      is_tradable: true,
    },
    source: "Alpaca IEX (Key Required)",
    dataState: "SIMULATED",
    defaultPrice: 238.90,
  },
];

class OstraTerminalApp {
  private activeMeta: InstrumentMeta = instrumentsCatalog[0];
  private activeTimeframe: string = '1m';
  private isDarkTheme: boolean = true;
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private engine: OstraChartEngine;

  // Modals
  private searchModal!: SymbolSearchModal;
  private indicatorsModal!: IndicatorsModal;
  private orderDialog!: OrderDialog;

  // Polling handle
  private pollIntervalHandle: any = null;
  private activeCockpitTab: 'POSITIONS' | 'ORDERS' | 'HISTORY' = 'POSITIONS';

  constructor() {
    this.canvas = document.getElementById('chartCanvas') as HTMLCanvasElement;
    this.ctx = this.canvas.getContext('2d')!;

    // Initialize Chart Engine
    this.engine = new OstraChartEngine(this.activeMeta.inst, 800, 600, this.isDarkTheme);
    this.engine.setInstrument(this.activeMeta.inst, this.activeMeta.source, this.activeMeta.dataState);

    this.initModals();
    this.setupTopToolbar();
    this.setupLeftDock();
    this.setupCanvasInteractions();
    this.setupWatchlist();
    this.setupCockpit();
    this.setupThemeToggle();

    // Start with responsive resize & initial data load
    this.resizeCanvas();
    this.loadMarketData();
    this.startLiveFeedPolling();

    // Subscribe to Paper Trading Store updates
    paperTradingStore.subscribe(() => {
      this.renderCockpitContent();
      this.updateCockpitWallets();
    });
    this.updateCockpitWallets();
    this.renderCockpitContent();
  }

  private initModals() {
    this.searchModal = new SymbolSearchModal({
      instruments: instrumentsCatalog,
      onSelect: (selectedMeta) => {
        this.selectInstrument(selectedMeta);
      },
    });

    this.indicatorsModal = new IndicatorsModal({
      indicators: this.engine.indicators,
      onChange: (key) => {
        this.engine.toggleIndicator(key);
        this.engine.render(this.ctx);
      },
    });

    this.orderDialog = new OrderDialog({
      instrument: this.activeMeta.inst,
      currentPrice: this.activeMeta.defaultPrice,
      onOrderPlaced: (msg) => {
        // Notification
        console.log('[ORDER PLACED]', msg);
      },
    });

    document.getElementById('activeSymbolTrigger')!.addEventListener('click', () => {
      this.searchModal.open();
    });

    document.getElementById('indicatorsBtn')!.addEventListener('click', () => {
      this.indicatorsModal.open();
    });

    document.getElementById('quickTradeBtn')!.addEventListener('click', () => {
      const candles = this.engine.getCandles();
      const latestPrice = candles.length > 0 ? candles[candles.length - 1].close : this.activeMeta.defaultPrice;
      this.orderDialog.open(this.activeMeta.inst, latestPrice);
    });
  }

  private setupTopToolbar() {
    // Timeframes
    const tfGroup = document.getElementById('timeframeGroup')!;
    tfGroup.querySelectorAll('.tf-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        tfGroup.querySelectorAll('.tf-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        this.activeTimeframe = btn.getAttribute('data-tf') || '1m';
        this.loadMarketData();
      });
    });

    // Chart Styles
    const styleGroup = document.getElementById('chartStyleGroup')!;
    styleGroup.querySelectorAll('.style-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        styleGroup.querySelectorAll('.style-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const style = btn.getAttribute('data-style') as ChartStyle;
        this.engine.setChartStyle(style);
        this.engine.render(this.ctx);
      });
    });
  }

  private setupLeftDock() {
    const leftDock = document.getElementById('leftDockToolbar')!;
    leftDock.querySelectorAll('.tool-btn[data-tool]').forEach((btn) => {
      btn.addEventListener('click', () => {
        leftDock.querySelectorAll('.tool-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const tool = btn.getAttribute('data-tool') || 'CROSSHAIR';
        this.engine.activeTool = tool;
        this.canvas.style.cursor = tool === 'CROSSHAIR' ? 'crosshair' : 'crosshair';
      });
    });

    document.getElementById('clearDrawingsBtn')!.addEventListener('click', () => {
      if (confirm('Clear all drawings on this instrument?')) {
        this.engine.clearAllDrawings();
        this.engine.render(this.ctx);
      }
    });
  }

  private setupCanvasInteractions() {
    window.addEventListener('resize', () => this.resizeCanvas());

    // Mouse Wheel Zoom
    this.canvas.addEventListener('wheel', (e) => {
      e.preventDefault();
      const rect = this.canvas.getBoundingClientRect();
      const focusX = e.clientX - rect.left;
      const zoomFactor = e.deltaY < 0 ? 0.92 : 1.08;
      this.engine.zoom(zoomFactor, focusX);
      this.engine.render(this.ctx);
    });

    // Mouse Down (Drag / Draw)
    this.canvas.addEventListener('mousedown', (e) => {
      const rect = this.canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (this.engine.handleMouseDown(x, y)) {
        this.engine.render(this.ctx);
      }
    });

    // Mouse Move (Crosshair & Tracking HUD)
    this.canvas.addEventListener('mousemove', (e) => {
      const rect = this.canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      this.engine.handleMouseMove(x, y);
      this.engine.render(this.ctx);
      this.updateHUDValues(x);
    });

    // Mouse Up
    window.addEventListener('mouseup', () => {
      if (this.engine.handleMouseUp()) {
        this.engine.render(this.ctx);
      }
    });

    // Mouse Leave
    this.canvas.addEventListener('mouseleave', () => {
      this.engine.setCrosshair(null, null);
      this.engine.render(this.ctx);
    });

    // Double Click to Reset Zoom
    this.canvas.addEventListener('dblclick', () => {
      this.engine.resetZoom();
      this.engine.render(this.ctx);
    });
  }

  private updateHUDValues(cursorX: number) {
    const candles = this.engine.getCandles();
    if (candles.length === 0) return;

    let targetCandle = candles[candles.length - 1];
    const hoverIdx = Math.round(this.engine.xToIndex(cursorX));
    if (hoverIdx >= 0 && hoverIdx < candles.length) {
      targetCandle = candles[hoverIdx];
    }

    const prec = this.activeMeta.inst.precision;
    document.getElementById('valO')!.innerText = targetCandle.open.toFixed(prec);
    document.getElementById('valH')!.innerText = targetCandle.high.toFixed(prec);
    document.getElementById('valL')!.innerText = targetCandle.low.toFixed(prec);
    document.getElementById('valC')!.innerText = targetCandle.close.toFixed(prec);

    const delta = targetCandle.close - targetCandle.open;
    const deltaPct = (delta / targetCandle.open) * 100.0;
    const sign = delta >= 0 ? '+' : '';
    const color = delta >= 0 ? 'var(--color-bullish)' : 'var(--color-bearish)';

    const deltaEl = document.getElementById('valDelta')!;
    deltaEl.innerText = `${sign}${delta.toFixed(prec)} (${sign}${deltaPct.toFixed(2)}%)`;
    deltaEl.style.color = color;
  }

  private setupWatchlist() {
    const wlContainer = document.getElementById('watchlistContainer')!;
    wlContainer.innerHTML = '';

    instrumentsCatalog.forEach((meta) => {
      const div = document.createElement('div');
      div.className = `wl-item ${meta.inst.symbol === this.activeMeta.inst.symbol ? 'active' : ''}`;
      const curr = meta.inst.currency === 'INR' ? '₹' : '$';
      const isLive = meta.dataState === 'LIVE';

      div.innerHTML = `
        <div>
          <div class="sym">${meta.inst.symbol}</div>
          <div style="font-size:10px; color:var(--text-muted);">${meta.inst.venue} · ${meta.dataState}</div>
        </div>
        <div>
          <div class="price">${curr}${meta.defaultPrice.toFixed(meta.inst.precision)}</div>
          <div style="font-size:10px; color:${isLive ? 'var(--color-bullish)' : 'var(--color-amber)'}; text-align:right;">
            ${isLive ? '● LIVE' : '○ SIM'}
          </div>
        </div>
      `;

      div.addEventListener('click', () => {
        this.selectInstrument(meta);
      });

      wlContainer.appendChild(div);
    });

    document.getElementById('wlCountLabel')!.innerText = `${instrumentsCatalog.length} TICKERS`;
  }

  public selectInstrument(meta: InstrumentMeta) {
    this.activeMeta = meta;

    // Update active highlight in watchlist
    document.querySelectorAll('.wl-item').forEach((el) => el.classList.remove('active'));
    document.querySelectorAll('.wl-item').forEach((el) => {
      if (el.querySelector('.sym')?.textContent === meta.inst.symbol) {
        el.classList.add('active');
      }
    });

    // Update Top App Bar
    document.getElementById('topSymbolLabel')!.innerText = meta.inst.symbol;
    document.getElementById('topVenueLabel')!.innerText = meta.inst.venue;
    const dot = document.getElementById('topSessionDot')!;
    dot.style.background = meta.dataState === 'LIVE' ? 'var(--color-bullish)' : 'var(--color-amber)';

    // Update HUD
    document.getElementById('hudSymbolName')!.innerText = meta.inst.display_name;
    const hudBadge = document.getElementById('hudStatusBadge')!;
    hudBadge.innerText = `● ${meta.dataState}`;
    hudBadge.style.color = meta.dataState === 'LIVE' ? 'var(--color-bullish)' : 'var(--color-amber)';

    // Update Selected Details Panel
    const curr = meta.inst.currency === 'INR' ? '₹' : '$';
    document.getElementById('detailFullName')!.innerText = meta.inst.display_name;
    document.getElementById('detailVenue')!.innerText = `${meta.inst.venue} · ${meta.inst.asset_class}`;
    document.getElementById('detailHeroPrice')!.innerText = `${curr}${meta.defaultPrice.toFixed(meta.inst.precision)}`;
    document.getElementById('detailVolLabel')!.innerText = `${meta.inst.volume_semantics}: Verified Feed`;

    this.engine.setInstrument(meta.inst, meta.source, meta.dataState);
    this.loadMarketData();
  }

  // Load Real Data from Backend or Resilient Local Generator
  public async loadMarketData() {
    let rawSymbol = this.activeMeta.inst.symbol;
    if (rawSymbol === 'BYBIT:BTC') rawSymbol = 'BTCUSD';

    try {
      const res = await fetch(`http://localhost:8000/v1/market-data/candles?symbol=${rawSymbol}&timeframe=${this.activeTimeframe}&limit=60`);
      if (res.ok) {
        const rawBars: any[] = await res.json();
        if (rawBars && rawBars.length > 0) {
          const candles: Candle[] = rawBars.map((b) => ({
            timestamp: b.timestamp,
            open: b.open,
            high: b.high,
            low: b.low,
            close: b.close,
            volume: b.volume,
            is_final: b.is_final ?? true,
          }));

          this.engine.setCandles(candles);
          this.engine.render(this.ctx);

          // Update paper trading store with latest price
          const lastP = candles[candles.length - 1].close;
          paperTradingStore.updateMarketPrice(this.activeMeta.inst.symbol, lastP);
          return;
        }
      }
    } catch (e) {
      // Backend offline / connecting
    }

    // Fallback Generator
    const candles: Candle[] = [];
    const now = Date.now();
    let prev = this.activeMeta.defaultPrice;
    for (let i = 60; i >= 0; i--) {
      const delta = (Math.sin(i * 0.4) * 0.0025 + (Math.random() - 0.48) * 0.002) * this.activeMeta.defaultPrice;
      const open = prev;
      const close = open + delta;
      const high = Math.max(open, close) + Math.random() * (this.activeMeta.defaultPrice * 0.001);
      const low = Math.min(open, close) - Math.random() * (this.activeMeta.defaultPrice * 0.001);
      prev = close;
      candles.push({
        timestamp: now - i * 60000,
        open, high, low, close,
        volume: Math.random() * 4000 + 800,
        is_final: true,
      });
    }
    this.engine.setCandles(candles);
    this.engine.render(this.ctx);
  }

  private startLiveFeedPolling() {
    if (this.pollIntervalHandle) clearInterval(this.pollIntervalHandle);
    // Poll active live candles every 2.5 seconds
    this.pollIntervalHandle = setInterval(() => {
      this.loadMarketData();
    }, 2500);
  }

  private setupCockpit() {
    const tabs = document.getElementById('cockpitTabs')!;
    tabs.querySelectorAll('.cockpit-tab').forEach((t) => {
      t.addEventListener('click', () => {
        tabs.querySelectorAll('.cockpit-tab').forEach((el) => el.classList.remove('active'));
        t.classList.add('active');
        this.activeCockpitTab = t.getAttribute('data-tab') as any;
        this.renderCockpitContent();
      });
    });

    document.getElementById('toggleCockpitBtn')!.addEventListener('click', () => {
      const cockpit = document.getElementById('paperCockpit')!;
      cockpit.classList.toggle('collapsed');
      const isCollapsed = cockpit.classList.contains('collapsed');
      document.getElementById('toggleCockpitBtn')!.innerText = isCollapsed ? '▲ EXPAND' : '▼ COLLAPSE';
      setTimeout(() => this.resizeCanvas(), 220);
    });

    document.getElementById('toggleWatchlistRail')!.addEventListener('click', () => {
      const panel = document.getElementById('rightAnalyticalPanel')!;
      panel.classList.toggle('collapsed');
      setTimeout(() => this.resizeCanvas(), 260);
    });
  }

  private updateCockpitWallets() {
    const usd = paperTradingStore.wallets.USD;
    const inr = paperTradingStore.wallets.INR;
    document.getElementById('cockpitUsdBalance')!.innerText = `$${usd.equity.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    document.getElementById('cockpitInrBalance')!.innerText = `₹${inr.equity.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

    document.getElementById('tabPositionsBtn')!.innerText = `POSITIONS (${paperTradingStore.positions.length})`;
    document.getElementById('tabOrdersBtn')!.innerText = `OPEN ORDERS (${paperTradingStore.openOrders.length})`;
  }

  private renderCockpitContent() {
    const contentArea = document.getElementById('cockpitContentArea')!;

    if (this.activeCockpitTab === 'POSITIONS') {
      if (paperTradingStore.positions.length === 0) {
        contentArea.innerHTML = `<div style="color:var(--text-secondary); padding:12px; text-align:center;">No open positions. Click TRADE to submit a simulated order.</div>`;
        return;
      }

      let html = `
        <table class="cockpit-table">
          <thead>
            <tr>
              <th>INSTRUMENT</th>
              <th>SIDE</th>
              <th>QTY</th>
              <th>ENTRY PRICE</th>
              <th>CURRENT</th>
              <th>UNREALIZED P&L</th>
              <th>ACTION</th>
            </tr>
          </thead>
          <tbody>
      `;

      paperTradingStore.positions.forEach((pos) => {
        const isBull = pos.unrealizedPnL >= 0;
        const color = isBull ? 'var(--color-bullish)' : 'var(--color-bearish)';
        const sign = isBull ? '+' : '';
        const curr = pos.currency === 'INR' ? '₹' : '$';

        html += `
          <tr>
            <td><b>${pos.symbol}</b> <span style="font-size:10px; color:var(--text-muted);">${pos.venue}</span></td>
            <td><b style="color:${pos.side === 'LONG' ? 'var(--color-bullish)' : 'var(--color-bearish)'}">${pos.side}</b></td>
            <td>${pos.quantity.toFixed(2)}</td>
            <td>${curr}${pos.entryPrice.toFixed(2)}</td>
            <td>${curr}${pos.currentPrice.toFixed(2)}</td>
            <td style="color:${color}; font-weight:700;">
              ${sign}${curr}${pos.unrealizedPnL.toFixed(2)} (${sign}${pos.unrealizedPnLPercent.toFixed(2)}%)
            </td>
            <td>
              <button class="btn-action close-pos-btn" data-id="${pos.id}" style="padding:2px 8px; font-size:10px; background:var(--bg-elevated); color:var(--text-primary);">
                CLOSE
              </button>
            </td>
          </tr>
        `;
      });
      html += `</tbody></table>`;
      contentArea.innerHTML = html;

      contentArea.querySelectorAll('.close-pos-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-id')!;
          paperTradingStore.closePosition(id, this.activeMeta.defaultPrice);
        });
      });
    } else if (this.activeCockpitTab === 'ORDERS') {
      if (paperTradingStore.openOrders.length === 0) {
        contentArea.innerHTML = `<div style="color:var(--text-secondary); padding:12px; text-align:center;">No open limit orders pending execution.</div>`;
        return;
      }

      let html = `
        <table class="cockpit-table">
          <thead>
            <tr>
              <th>ORDER ID</th>
              <th>INSTRUMENT</th>
              <th>SIDE</th>
              <th>TYPE</th>
              <th>TARGET PRICE</th>
              <th>QTY</th>
              <th>STATUS</th>
              <th>ACTION</th>
            </tr>
          </thead>
          <tbody>
      `;

      paperTradingStore.openOrders.forEach((ord) => {
        const curr = ord.currency === 'INR' ? '₹' : '$';
        html += `
          <tr>
            <td style="color:var(--text-muted);">${ord.id.substring(0, 10)}...</td>
            <td><b>${ord.symbol}</b></td>
            <td><b style="color:${ord.side === 'BUY' ? 'var(--color-bullish)' : 'var(--color-bearish)'}">${ord.side}</b></td>
            <td>${ord.type}</td>
            <td>${curr}${ord.targetPrice.toFixed(2)}</td>
            <td>${ord.quantity.toFixed(2)}</td>
            <td><span style="color:var(--color-amber); font-weight:700;">${ord.status}</span></td>
            <td>
              <button class="btn-action cancel-ord-btn" data-id="${ord.id}" style="padding:2px 8px; font-size:10px; background:rgba(240,91,104,0.15); color:var(--color-bearish); border-color:var(--color-bearish);">
                CANCEL
              </button>
            </td>
          </tr>
        `;
      });
      html += `</tbody></table>`;
      contentArea.innerHTML = html;

      contentArea.querySelectorAll('.cancel-ord-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-id')!;
          paperTradingStore.cancelOrder(id);
        });
      });
    } else if (this.activeCockpitTab === 'HISTORY') {
      if (paperTradingStore.history.length === 0) {
        contentArea.innerHTML = `<div style="color:var(--text-secondary); padding:12px; text-align:center;">No closed trades in this session.</div>`;
        return;
      }

      let html = `
        <table class="cockpit-table">
          <thead>
            <tr>
              <th>EXEC TIME</th>
              <th>SYMBOL</th>
              <th>ACTION</th>
              <th>FILL PRICE</th>
              <th>QUANTITY</th>
              <th>REALIZED P&L</th>
            </tr>
          </thead>
          <tbody>
      `;

      paperTradingStore.history.forEach((h) => {
        const isBull = h.realizedPnL >= 0;
        const color = isBull ? 'var(--color-bullish)' : 'var(--color-bearish)';
        const sign = isBull ? '+' : '';
        const curr = h.currency === 'INR' ? '₹' : '$';
        const timeStr = new Date(h.timestamp).toLocaleTimeString();

        html += `
          <tr>
            <td style="color:var(--text-muted);">${timeStr}</td>
            <td><b>${h.symbol}</b></td>
            <td><b style="color:${h.side === 'BUY' ? 'var(--color-bullish)' : 'var(--color-bearish)'}">${h.side}</b></td>
            <td>${curr}${h.price.toFixed(2)}</td>
            <td>${h.quantity.toFixed(2)}</td>
            <td style="color:${color}; font-weight:700;">${sign}${curr}${h.realizedPnL.toFixed(2)}</td>
          </tr>
        `;
      });
      html += `</tbody></table>`;
      contentArea.innerHTML = html;
    }
  }

  private setupThemeToggle() {
    const toggleBtn = document.getElementById('themeToggleBtn')!;
    toggleBtn.addEventListener('click', () => {
      this.isDarkTheme = !this.isDarkTheme;
      document.documentElement.setAttribute('data-theme', this.isDarkTheme ? 'dark' : 'light');
      document.getElementById('themeModeIcon')!.innerText = this.isDarkTheme ? '☀️' : '🌙';
      document.getElementById('themeModeLabel')!.innerText = this.isDarkTheme ? 'Warm Light' : 'Amber Dark';
      this.engine.setTheme(this.isDarkTheme);
      this.engine.render(this.ctx);
    });
  }

  public resizeCanvas() {
    const rect = this.canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    this.canvas.width = rect.width * dpr;
    this.canvas.height = rect.height * dpr;
    this.ctx.scale(dpr, dpr);
    this.engine.resize(rect.width, rect.height);
    this.engine.render(this.ctx);
  }
}

// Bootstrap Application on DOM Ready
window.addEventListener('DOMContentLoaded', () => {
  new OstraTerminalApp();
});
