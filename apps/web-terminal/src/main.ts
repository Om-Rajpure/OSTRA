import '../../../packages/design-tokens/tokens.css';
import { OstraChartEngine, ChartStyle } from './engine/chart_engine';
import { Instrument, Candle } from '../../../packages/contracts/types';
import { paperTradingStore, Position, PaperOrder, TradeHistoryItem } from './state/trading_store';
import { SymbolSearchModal } from './components/search_modal';
import { IndicatorsModal } from './components/indicators_modal';
import { OrderDialog } from './components/order_dialog';
import { Icons, getInstrumentBadge } from './components/icons';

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
      symbol: "BTCUSDT",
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
      symbol: "ETHUSDT",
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
      symbol: "BTCUSDT",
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
      symbol: "NIFTY50",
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
  private activeTimeframe: string = '15m';
  private isDarkTheme: boolean = true;
  private isLeftDockOpen: boolean = true;
  private isCockpitOpen: boolean = true;
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private engine: OstraChartEngine;

  // Modals
  private searchModal!: SymbolSearchModal;
  private indicatorsModal!: IndicatorsModal;
  private orderDialog!: OrderDialog;

  // Polling handle
  private pollIntervalHandle: any = null;
  private activeCockpitTab: 'POSITIONS' | 'ORDERS' | 'HISTORY' | 'BLOTTER' = 'POSITIONS';

  constructor() {
    this.canvas = document.getElementById('chartCanvas') as HTMLCanvasElement;
    this.ctx = this.canvas.getContext('2d')!;

    // Initialize Chart Engine
    this.engine = new OstraChartEngine(this.activeMeta.inst, 800, 600, this.isDarkTheme);
    this.engine.setInstrument(this.activeMeta.inst, this.activeMeta.source, this.activeMeta.dataState);

    this.initSVGIcons();
    this.initModals();
    this.setupPrimaryHeader();
    this.setupSubToolbar();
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
    this.selectInstrument(this.activeMeta);
  }

  /**
   * Inject all centralized, handcrafted SVG vector icons (Zero Emojis)
   */
  private initSVGIcons() {
    // Primary Header
    const setHtml = (id: string, html: string) => {
      const el = document.getElementById(id);
      if (el) el.innerHTML = html;
    };

    setHtml('brandmarkSlot', Icons.brandmark(20));
    setHtml('moreChevronSlot', Icons.chevronDown(10));
    setHtml('searchIconSlot', Icons.search(14));
    setHtml('headerAlertsBtn', Icons.bell(16));
    setHtml('headerSettingsBtn', Icons.settings(16));
    setHtml('headerProfileBtn', Icons.user(16));

    // Sub-Toolbar
    setHtml('toggleLeftDockBtn', Icons.dockToggle(16));
    setHtml('pillChevronSlot', Icons.chevronDown(10));
    setHtml('favoriteToggleBtn', Icons.star(14));
    setHtml('styleCandleBtn', Icons.candlestick(16));
    setHtml('styleLineBtn', Icons.line(16));
    setHtml('styleAreaBtn', Icons.area(16));
    setHtml('styleBarsBtn', Icons.bars(16));
    setHtml('fxIconSlot', Icons.indicators(14));
    setHtml('gridLayoutBtn', Icons.grid(16));
    setHtml('undoBtn', Icons.undo(16));
    setHtml('redoBtn', Icons.redo(16));
    setHtml('fullscreenBtn', Icons.fullscreen(16));
    setHtml('snapshotBtn', Icons.camera(16));
    setHtml('themeIconSlot', Icons.sun(14));
    setHtml('themeChevronSlot', Icons.chevronDown(10));
    setHtml('gamepadIconSlot', Icons.paperTrade(15));

    // Left Drawing Dock
    setHtml('toolPointer', Icons.cursor(18));
    setHtml('toolCrosshair', Icons.crosshair(18));
    setHtml('toolTrendline', Icons.trendline(18));
    setHtml('toolRay', Icons.ray(18));
    setHtml('toolHorizontal', Icons.horizontalLine(18));
    setHtml('toolVertical', Icons.verticalLine(18));
    setHtml('toolChannel', Icons.parallelChannel(18));
    setHtml('toolFibonacci', Icons.fibonacci(18));
    setHtml('toolRectangle', Icons.rectangle(18));
    setHtml('toolText', Icons.text(18));
    setHtml('toolRuler', Icons.ruler(18));
    setHtml('toolMagnet', Icons.magnet(18));
    setHtml('toolLock', Icons.lock(18));
    setHtml('toolEye', Icons.eye(18));
    setHtml('toolTrash', Icons.trash(18));

    // Bottom Cockpit
    setHtml('usdChevronSlot', Icons.chevronDown(10));
    setHtml('inrChevronSlot', Icons.chevronDown(10));
    setHtml('toggleCockpitBtn', Icons.chevronDown(14));

    // Right Panel
    setHtml('wlDropdownChevronSlot', Icons.chevronDown(10));
    setHtml('addWatchlistBtn', Icons.plus(16));
    setHtml('watchlistOptionsBtn', Icons.moreHorizontal(16));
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
        const rsiItem = document.getElementById('hudRsiItem');
        if (rsiItem) {
          rsiItem.style.display = this.engine.indicators.showRSI ? 'flex' : 'none';
        }
      },
    });

    this.orderDialog = new OrderDialog({
      instrument: this.activeMeta.inst,
      currentPrice: this.activeMeta.defaultPrice,
      onOrderPlaced: (msg) => {
        console.log('[ORDER PLACED]', msg);
      },
    });

    // Global Search Trigger
    document.getElementById('globalSearchTrigger')?.addEventListener('click', () => {
      this.searchModal.open();
    });

    // Symbol Selector Pill Trigger
    document.getElementById('activeSymbolSelectorPill')?.addEventListener('click', (e) => {
      // Don't open if clicked favorite button
      const target = e.target as HTMLElement;
      if (target.closest('#favoriteToggleBtn')) return;
      this.searchModal.open();
    });

    // Indicators Trigger
    document.getElementById('indicatorsBtn')?.addEventListener('click', () => {
      this.indicatorsModal.open();
    });

    // Paper Trade Trigger
    document.getElementById('paperTradeCtaBtn')?.addEventListener('click', () => {
      const candles = this.engine.getCandles();
      const latestPrice = candles.length > 0 ? candles[candles.length - 1].close : this.activeMeta.defaultPrice;
      this.orderDialog.open(this.activeMeta.inst, latestPrice);
    });

    // Global Hotkey (Ctrl + K)
    window.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        this.searchModal.open();
      }
    });
  }

  private setupPrimaryHeader() {
    // Favorite toggle button
    let isFav = false;
    const favBtn = document.getElementById('favoriteToggleBtn');
    favBtn?.addEventListener('click', (e) => {
      e.stopPropagation();
      isFav = !isFav;
      favBtn.innerHTML = Icons.star(14, isFav);
    });
  }

  private setupSubToolbar() {
    // Left Dock Toggle
    const dockBtn = document.getElementById('toggleLeftDockBtn');
    dockBtn?.addEventListener('click', () => {
      this.isLeftDockOpen = !this.isLeftDockOpen;
      const dock = document.getElementById('leftDrawingDock');
      if (dock) {
        dock.classList.toggle('collapsed', !this.isLeftDockOpen);
      }
      setTimeout(() => this.resizeCanvas(), 200);
    });

    // Timeframes
    const tfGroup = document.getElementById('timeframeGroup')!;
    tfGroup.querySelectorAll('.tf-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        tfGroup.querySelectorAll('.tf-pill').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        this.activeTimeframe = btn.getAttribute('data-tf') || '15m';
        this.loadMarketData();
      });
    });

    // Chart Styles
    const styleGroup = document.getElementById('chartStyleGroup')!;
    styleGroup.querySelectorAll('.style-pill-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        styleGroup.querySelectorAll('.style-pill-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const style = btn.getAttribute('data-style') as ChartStyle;
        if (style) {
          this.engine.setChartStyle(style);
          this.engine.render(this.ctx);
        }
      });
    });

    // Toolbar Utility Buttons
    document.getElementById('undoBtn')?.addEventListener('click', () => {
      // Undo drawing functionality
      const drawings = (this.engine as any).drawings;
      if (drawings && drawings.length > 0) {
        drawings.pop();
        this.engine.render(this.ctx);
      }
    });

    document.getElementById('redoBtn')?.addEventListener('click', () => {
      // Redo hook
    });

    document.getElementById('fullscreenBtn')?.addEventListener('click', () => {
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(() => {});
      } else {
        document.exitFullscreen().catch(() => {});
      }
    });

    document.getElementById('snapshotBtn')?.addEventListener('click', () => {
      const dataUrl = this.canvas.toDataURL('image/png');
      const w = window.open('about:blank');
      const img = new Image();
      img.src = dataUrl;
      w?.document.write(img.outerHTML);
    });
  }

  private setupLeftDock() {
    const leftDock = document.getElementById('leftDrawingDock')!;
    leftDock.querySelectorAll('.drawing-tool-btn[data-tool]').forEach((btn) => {
      btn.addEventListener('click', () => {
        leftDock.querySelectorAll('.drawing-tool-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const tool = btn.getAttribute('data-tool') || 'CROSSHAIR';
        this.engine.activeTool = tool;
        this.canvas.style.cursor = tool === 'POINTER' ? 'default' : 'crosshair';
      });
    });

    document.getElementById('toolTrash')?.addEventListener('click', () => {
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
    const setT = (id: string, text: string) => {
      const el = document.getElementById(id);
      if (el) el.innerText = text;
    };

    setT('hudValO', targetCandle.open.toLocaleString(undefined, { minimumFractionDigits: prec, maximumFractionDigits: prec }));
    setT('hudValH', targetCandle.high.toLocaleString(undefined, { minimumFractionDigits: prec, maximumFractionDigits: prec }));
    setT('hudValL', targetCandle.low.toLocaleString(undefined, { minimumFractionDigits: prec, maximumFractionDigits: prec }));
    setT('hudValC', targetCandle.close.toLocaleString(undefined, { minimumFractionDigits: prec, maximumFractionDigits: prec }));

    const delta = targetCandle.close - targetCandle.open;
    const deltaPct = (delta / targetCandle.open) * 100.0;
    const sign = delta >= 0 ? '+' : '';
    const color = delta >= 0 ? 'var(--color-bullish)' : 'var(--color-bearish)';

    const deltaEl = document.getElementById('hudValDelta');
    if (deltaEl) {
      deltaEl.innerText = `${sign}${delta.toFixed(prec)} (${sign}${deltaPct.toFixed(2)}%)`;
      deltaEl.style.color = color;
    }

    setT('hudVolVal', targetCandle.volume.toFixed(2));
  }

  private setupWatchlist() {
    const wlContainer = document.getElementById('watchlistScrollContainer');
    if (!wlContainer) return;
    wlContainer.innerHTML = '';

    instrumentsCatalog.forEach((meta) => {
      const row = document.createElement('div');
      row.className = `wl-row-item ${meta.inst.symbol === this.activeMeta.inst.symbol ? 'active' : ''}`;
      row.dataset.symbol = meta.inst.symbol;

      const curr = meta.inst.currency === 'INR' ? '₹' : '$';
      const isLive = meta.dataState === 'LIVE';
      const isUp = meta.defaultPrice >= (meta.defaultPrice * 0.99); // sample sign
      const chgColor = isUp ? 'var(--color-bullish)' : 'var(--color-bearish)';

      row.innerHTML = `
        <div class="wl-identity-cell">
          ${getInstrumentBadge(meta.inst.symbol, 22)}
          <div>
            <div class="wl-symbol-name">${meta.inst.symbol}</div>
            <div class="wl-venue-name">${meta.inst.venue.split('/')[0].trim()} · ${meta.inst.asset_class}</div>
          </div>
        </div>
        <div class="wl-numbers-cell">
          <div class="wl-price-val">${curr}${meta.defaultPrice.toLocaleString(undefined, { minimumFractionDigits: meta.inst.precision, maximumFractionDigits: meta.inst.precision })}</div>
          <div class="wl-change-val" style="color:${isLive ? chgColor : 'var(--text-muted)'};">
            ${isLive ? '+0.15%' : '<span class="hud-data-pill pill-sim" style="font-size:9px; padding:1px 4px;">SIM</span>'}
          </div>
        </div>
      `;

      row.addEventListener('click', () => {
        this.selectInstrument(meta);
      });

      wlContainer.appendChild(row);
    });
  }

  public selectInstrument(meta: InstrumentMeta) {
    this.activeMeta = meta;

    // Highlight active in Watchlist
    document.querySelectorAll('.wl-row-item').forEach((el) => {
      el.classList.toggle('active', (el as HTMLElement).dataset.symbol === meta.inst.symbol);
    });

    // Sub-toolbar Symbol Selector Pill
    const badgeSlot = document.getElementById('activeInstrumentBadgeSlot');
    if (badgeSlot) badgeSlot.innerHTML = getInstrumentBadge(meta.inst.symbol, 20);

    const symCode = document.getElementById('topSymbolCode');
    if (symCode) symCode.innerText = meta.inst.symbol;

    const symVenue = document.getElementById('topSymbolVenue');
    if (symVenue) symVenue.innerText = `${meta.inst.venue.split('/')[0].trim()} · ${meta.inst.asset_class}`;

    // HUD Title & Badges
    const hudTitle = document.getElementById('hudTitleText');
    if (hudTitle) hudTitle.innerText = `${meta.inst.display_name} · ${this.activeTimeframe.toUpperCase()} · ${meta.inst.venue.split('/')[0].trim()}`;

    const hudBadge = document.getElementById('hudDataBadge');
    if (hudBadge) {
      hudBadge.className = `hud-data-pill ${meta.dataState === 'LIVE' ? 'pill-live' : 'pill-sim'}`;
      hudBadge.innerHTML = `<span style="font-size:7px;">●</span> ${meta.dataState}`;
    }

    // Selected Details Pane
    const setHtml = (id: string, html: string) => {
      const el = document.getElementById(id);
      if (el) el.innerHTML = html;
    };
    const setText = (id: string, text: string) => {
      const el = document.getElementById(id);
      if (el) el.innerText = text;
    };

    setText('detailsHeaderVenue', `${meta.inst.symbol} · ${meta.inst.venue} · ${meta.inst.asset_class}`);
    setHtml('detailsHeroBadgeSlot', getInstrumentBadge(meta.inst.symbol, 22));
    setText('detailsHeroName', meta.inst.display_name);

    const detailsPill = document.getElementById('detailsDataPill');
    if (detailsPill) {
      detailsPill.className = `hud-data-pill ${meta.dataState === 'LIVE' ? 'pill-live' : 'pill-sim'}`;
      detailsPill.innerText = `● ${meta.dataState}`;
    }

    const curr = meta.inst.currency === 'INR' ? '₹' : '$';
    setText('detailsHeroPrice', `${curr}${meta.defaultPrice.toLocaleString(undefined, { minimumFractionDigits: meta.inst.precision, maximumFractionDigits: meta.inst.precision })}`);

    // Engine switch & load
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
          const lastCandle = candles[candles.length - 1];
          const lastP = lastCandle.close;
          paperTradingStore.updateMarketPrice(this.activeMeta.inst.symbol, lastP);

          // Update 24h stats & Day Range
          this.updateStatsAndRange(candles);
          return;
        }
      }
    } catch (e) {
      // Backend offline / connecting
    }

    // Fallback Generator with realistic sinusoidal random walk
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
    this.updateStatsAndRange(candles);
  }

  private updateStatsAndRange(candles: Candle[]) {
    if (candles.length === 0) return;
    const prec = this.activeMeta.inst.precision;
    const curr = this.activeMeta.inst.currency === 'INR' ? '₹' : '$';

    let high24 = -Infinity;
    let low24 = Infinity;
    let totalVol = 0;

    candles.forEach((c) => {
      if (c.high > high24) high24 = c.high;
      if (c.low < low24) low24 = c.low;
      totalVol += c.volume;
    });

    const lastCandle = candles[candles.length - 1];
    const setText = (id: string, text: string) => {
      const el = document.getElementById(id);
      if (el) el.innerText = text;
    };

    setText('stat24hHigh', `${high24.toLocaleString(undefined, { minimumFractionDigits: prec, maximumFractionDigits: prec })}`);
    setText('stat24hLow', `${low24.toLocaleString(undefined, { minimumFractionDigits: prec, maximumFractionDigits: prec })}`);
    setText('stat24hVol', `${totalVol.toLocaleString(undefined, { maximumFractionDigits: 2 })} ${this.activeMeta.inst.symbol.slice(0, 3)}`);
    setText('stat24hTurnover', `${(totalVol * lastCandle.close / 1000000).toFixed(3)}M ${this.activeMeta.inst.currency}`);

    // Day Range Bar & Pin
    const rangeMinEl = document.getElementById('dayRangeMin');
    const rangeMaxEl = document.getElementById('dayRangeMax');
    const rangeFill = document.getElementById('dayRangeFill');
    const rangePin = document.getElementById('dayRangePin');

    if (rangeMinEl) rangeMinEl.innerText = low24.toLocaleString(undefined, { minimumFractionDigits: prec, maximumFractionDigits: prec });
    if (rangeMaxEl) rangeMaxEl.innerText = high24.toLocaleString(undefined, { minimumFractionDigits: prec, maximumFractionDigits: prec });

    const span = high24 - low24;
    const posPct = span > 0 ? Math.min(Math.max(((lastCandle.close - low24) / span) * 100, 0), 100) : 50;

    if (rangeFill) rangeFill.style.width = `${posPct.toFixed(1)}%`;
    if (rangePin) rangePin.style.left = `${posPct.toFixed(1)}%`;

    // Also update Hero Price
    setText('detailsHeroPrice', `${curr}${lastCandle.close.toLocaleString(undefined, { minimumFractionDigits: prec, maximumFractionDigits: prec })}`);
  }

  private startLiveFeedPolling() {
    if (this.pollIntervalHandle) clearInterval(this.pollIntervalHandle);
    this.pollIntervalHandle = setInterval(() => {
      this.loadMarketData();
    }, 2500);
  }

  private setupCockpit() {
    const tabsList = document.getElementById('cockpitTabsList');
    tabsList?.querySelectorAll('.cockpit-tab-item').forEach((tab) => {
      tab.addEventListener('click', () => {
        tabsList.querySelectorAll('.cockpit-tab-item').forEach((t) => t.classList.remove('active'));
        tab.classList.add('active');
        this.activeCockpitTab = tab.getAttribute('data-tab') as any;
        this.renderCockpitContent();
      });
    });

    const toggleBtn = document.getElementById('toggleCockpitBtn');
    toggleBtn?.addEventListener('click', () => {
      this.isCockpitOpen = !this.isCockpitOpen;
      const cockpit = document.getElementById('bottomPaperCockpit');
      if (cockpit) {
        cockpit.classList.toggle('collapsed', !this.isCockpitOpen);
      }
      setTimeout(() => this.resizeCanvas(), 200);
    });
  }

  private updateCockpitWallets() {
    const usd = paperTradingStore.wallets.USD;
    const inr = paperTradingStore.wallets.INR;

    const usdEl = document.getElementById('usdWalletVal');
    const inrEl = document.getElementById('inrWalletVal');
    if (usdEl) usdEl.innerText = `$${usd.equity.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    if (inrEl) inrEl.innerText = `₹${inr.equity.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

    const posCount = document.getElementById('positionsCountBadge');
    const ordCount = document.getElementById('ordersCountBadge');
    if (posCount) posCount.innerText = `${paperTradingStore.positions.length}`;
    if (ordCount) ordCount.innerText = `${paperTradingStore.openOrders.length}`;
  }

  private renderCockpitContent() {
    const contentArea = document.getElementById('cockpitContentContainer');
    if (!contentArea) return;

    if (this.activeCockpitTab === 'POSITIONS') {
      if (paperTradingStore.positions.length === 0) {
        contentArea.innerHTML = `<div style="color:var(--text-secondary); padding:16px; text-align:center;">No open positions in paper portfolio. Click <b>Paper Trade</b> above to execute an order.</div>`;
        return;
      }

      let html = `
        <table class="cockpit-datatable">
          <thead>
            <tr>
              <th>INSTRUMENT</th>
              <th>SIDE</th>
              <th>QTY</th>
              <th>AVG. PRICE</th>
              <th>CURRENT PRICE</th>
              <th>UNREALIZED P&L</th>
              <th>P&L %</th>
              <th style="text-align:right;">ACTIONS</th>
            </tr>
          </thead>
          <tbody>
      `;

      paperTradingStore.positions.forEach((pos) => {
        const isBull = pos.unrealizedPnL >= 0;
        const color = isBull ? 'var(--color-bullish)' : 'var(--color-bearish)';
        const sign = isBull ? '+' : '';
        const curr = pos.currency === 'INR' ? '₹' : '$';
        const sideClass = pos.side === 'LONG' ? 'side-long' : 'side-short';

        html += `
          <tr>
            <td>
              <div style="display:flex; align-items:center; gap:8px;">
                ${getInstrumentBadge(pos.symbol, 20)}
                <div>
                  <div style="font-family:var(--font-display); font-weight:700; color:var(--text-primary);">${pos.symbol}</div>
                  <div style="font-size:10px; color:var(--text-muted);">${pos.venue} · Simulated</div>
                </div>
              </div>
            </td>
            <td><span class="side-badge ${sideClass}">${pos.side}</span></td>
            <td style="font-family:var(--font-mono); font-weight:600;">${pos.quantity.toFixed(2)} Lots</td>
            <td style="font-family:var(--font-mono); font-weight:600;">${curr}${pos.entryPrice.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
            <td style="font-family:var(--font-mono); font-weight:600;">${curr}${pos.currentPrice.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
            <td style="font-family:var(--font-mono); font-weight:700; color:${color};">${sign}${curr}${pos.unrealizedPnL.toFixed(2)}</td>
            <td style="font-family:var(--font-mono); font-weight:700; color:${color};">${sign}${pos.unrealizedPnLPercent.toFixed(2)}%</td>
            <td style="text-align:right;">
              <button class="btn-action close-pos-btn" data-id="${pos.id}" style="padding:3px 10px; font-size:11px; background:var(--bg-elevated); border:1px solid var(--border-hairline); border-radius:4px; color:var(--text-primary); cursor:pointer;">
                Close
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
        contentArea.innerHTML = `<div style="color:var(--text-secondary); padding:16px; text-align:center;">No open limit orders pending execution.</div>`;
        return;
      }

      let html = `
        <table class="cockpit-datatable">
          <thead>
            <tr>
              <th>ORDER ID</th>
              <th>INSTRUMENT</th>
              <th>SIDE</th>
              <th>TYPE</th>
              <th>TARGET PRICE</th>
              <th>QTY</th>
              <th>STATUS</th>
              <th style="text-align:right;">ACTION</th>
            </tr>
          </thead>
          <tbody>
      `;

      paperTradingStore.openOrders.forEach((ord) => {
        const curr = ord.currency === 'INR' ? '₹' : '$';
        const sideClass = ord.side === 'BUY' ? 'side-long' : 'side-short';
        html += `
          <tr>
            <td style="font-family:var(--font-mono); color:var(--text-muted);">${ord.id.substring(0, 8)}...</td>
            <td>
              <div style="display:flex; align-items:center; gap:8px;">
                ${getInstrumentBadge(ord.symbol, 18)}
                <span style="font-family:var(--font-display); font-weight:700;">${ord.symbol}</span>
              </div>
            </td>
            <td><span class="side-badge ${sideClass}">${ord.side}</span></td>
            <td style="font-size:11px; font-weight:600;">${ord.type}</td>
            <td style="font-family:var(--font-mono); font-weight:600;">${curr}${ord.targetPrice.toFixed(2)}</td>
            <td style="font-family:var(--font-mono); font-weight:600;">${ord.quantity.toFixed(2)}</td>
            <td><span style="color:var(--color-amber); font-weight:700; font-size:11px;">${ord.status}</span></td>
            <td style="text-align:right;">
              <button class="btn-action cancel-ord-btn" data-id="${ord.id}" style="padding:3px 10px; font-size:11px; background:rgba(240,91,104,0.15); color:var(--color-bearish); border:1px solid rgba(240,91,104,0.3); border-radius:4px; cursor:pointer;">
                Cancel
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
    } else if (this.activeCockpitTab === 'HISTORY' || this.activeCockpitTab === 'BLOTTER') {
      if (paperTradingStore.history.length === 0) {
        contentArea.innerHTML = `<div style="color:var(--text-secondary); padding:16px; text-align:center;">No closed trades recorded in this session.</div>`;
        return;
      }

      let html = `
        <table class="cockpit-datatable">
          <thead>
            <tr>
              <th>TIMESTAMP</th>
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
        const sideClass = h.side === 'BUY' ? 'side-long' : 'side-short';

        html += `
          <tr>
            <td style="font-family:var(--font-mono); color:var(--text-muted); font-size:11px;">${new Date(h.timestamp).toLocaleTimeString()}</td>
            <td>
              <div style="display:flex; align-items:center; gap:8px;">
                ${getInstrumentBadge(h.symbol, 18)}
                <span style="font-family:var(--font-display); font-weight:700;">${h.symbol}</span>
              </div>
            </td>
            <td><span class="side-badge ${sideClass}">${h.side}</span></td>
            <td style="font-family:var(--font-mono); font-weight:600;">${curr}${h.price.toFixed(2)}</td>
            <td style="font-family:var(--font-mono); font-weight:600;">${h.quantity.toFixed(2)}</td>
            <td style="font-family:var(--font-mono); font-weight:700; color:${color};">${sign}${curr}${h.realizedPnL.toFixed(2)}</td>
          </tr>
        `;
      });
      html += `</tbody></table>`;
      contentArea.innerHTML = html;
    }
  }

  private setupThemeToggle() {
    const toggleBtn = document.getElementById('themeToggleBtn');
    toggleBtn?.addEventListener('click', () => {
      this.isDarkTheme = !this.isDarkTheme;
      document.documentElement.setAttribute('data-theme', this.isDarkTheme ? 'dark' : 'light');

      const themeIcon = document.getElementById('themeIconSlot');
      const themeLabel = document.getElementById('themeLabelText');
      if (themeIcon) themeIcon.innerHTML = this.isDarkTheme ? Icons.sun(14) : Icons.moon(14);
      if (themeLabel) themeLabel.innerText = this.isDarkTheme ? 'Amber Dark' : 'Warm Light';

      this.engine.setTheme(this.isDarkTheme);
      this.engine.render(this.ctx);
    });
  }

  public resizeCanvas() {
    const rect = this.canvas.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const dpr = window.devicePixelRatio || 1;
    this.canvas.width = rect.width * dpr;
    this.canvas.height = rect.height * dpr;
    this.ctx.resetTransform?.();
    this.ctx.scale(dpr, dpr);
    this.engine.resize(rect.width, rect.height);
    this.engine.render(this.ctx);
  }
}

// Bootstrap Application on DOM Ready
window.addEventListener('DOMContentLoaded', () => {
  new OstraTerminalApp();
});
