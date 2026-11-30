import '../../../packages/design-tokens/tokens.css';
import { OstraChartEngine, ChartStyle } from './engine/chart_engine';
import { TechnicalIndicators } from './engine/indicators_calc';
import { Instrument, Candle } from '../../../packages/contracts/types';
import { paperTradingStore } from './state/trading_store';
import { marketDataStore, MarketQuote, DataState } from './state/market_data_store';
import { SymbolSearchModal } from './components/search_modal';
import { IndicatorsModal } from './components/indicators_modal';
import { OrderDialog } from './components/order_dialog';
import { Icons, getInstrumentBadge } from './components/icons';

// ─────────────────────────────────────────────────────────────────────────────
// Instrument Catalog (canonical definitions)
// ─────────────────────────────────────────────────────────────────────────────

export interface InstrumentMeta {
  inst: Instrument;
  source: string;
  dataState: DataState;
  defaultPrice: number;
}

const CATALOG: InstrumentMeta[] = [
  {
    inst: {
      instrument_id: 'BINANCE:BTCUSDT', symbol: 'BTCUSDT',
      display_name: 'Bitcoin / Tether USD', asset_class: 'CRYPTO', venue: 'Binance',
      country: 'GLOBAL', currency: 'USD', tick_size: 0.01, precision: 2,
      contract_size: 1, timezone: 'UTC', session_state: 'LIVE_24_7',
      volume_semantics: 'REAL_TRADED_VOLUME', is_tradable: true,
    },
    source: 'Binance Public REST',
    dataState: 'DELAYED', // REST polling — not streaming
    defaultPrice: 60424.76,
  },
  {
    inst: {
      instrument_id: 'BINANCE:ETHUSDT', symbol: 'ETHUSDT',
      display_name: 'Ethereum / Tether USD', asset_class: 'CRYPTO', venue: 'Binance',
      country: 'GLOBAL', currency: 'USD', tick_size: 0.01, precision: 2,
      contract_size: 1, timezone: 'UTC', session_state: 'LIVE_24_7',
      volume_semantics: 'REAL_TRADED_VOLUME', is_tradable: true,
    },
    source: 'Binance Public REST',
    dataState: 'DELAYED',
    defaultPrice: 1681.87,
  },
  {
    inst: {
      instrument_id: 'BYBIT:BTCUSDT', symbol: 'BYBIT:BTC',
      display_name: 'Bitcoin (Bybit Spot)', asset_class: 'CRYPTO', venue: 'Bybit',
      country: 'GLOBAL', currency: 'USD', tick_size: 0.01, precision: 2,
      contract_size: 1, timezone: 'UTC', session_state: 'LIVE_24_7',
      volume_semantics: 'REAL_TRADED_VOLUME', is_tradable: true,
    },
    source: 'Bybit v5 REST',
    dataState: 'DELAYED',
    defaultPrice: 60421.50,
  },
  {
    inst: {
      instrument_id: 'OTC:XAUUSD', symbol: 'XAUUSD',
      display_name: 'Gold Spot / U.S. Dollar', asset_class: 'COMMODITY', venue: 'BiQuote',
      country: 'GLOBAL', currency: 'USD', tick_size: 0.001, precision: 2,
      contract_size: 100, timezone: 'America/New_York', session_state: 'INDICATIVE_OTC',
      volume_semantics: 'TICK_VOLUME_OTC', is_tradable: true,
    },
    source: 'BiQuote Simulated',
    dataState: 'SIMULATED',
    defaultPrice: 3652.32,
  },
  {
    inst: {
      instrument_id: 'OTC:EURUSD', symbol: 'EURUSD',
      display_name: 'Euro / U.S. Dollar', asset_class: 'FOREX', venue: 'BiQuote',
      country: 'GLOBAL', currency: 'USD', tick_size: 0.00001, precision: 5,
      contract_size: 100000, timezone: 'America/New_York', session_state: 'INDICATIVE_OTC',
      volume_semantics: 'TICK_VOLUME_OTC', is_tradable: true,
    },
    source: 'BiQuote Simulated',
    dataState: 'SIMULATED',
    defaultPrice: 1.29555,
  },
  {
    inst: {
      instrument_id: 'NSE:RELIANCE', symbol: 'RELIANCE',
      display_name: 'Reliance Industries', asset_class: 'EQUITY', venue: 'NSE',
      country: 'IN', currency: 'INR', tick_size: 0.05, precision: 2,
      contract_size: 1, timezone: 'Asia/Kolkata', session_state: 'LIVE',
      volume_semantics: 'REAL_TRADED_VOLUME', is_tradable: true,
    },
    source: 'FYERS API v3 (Auth Required)',
    dataState: 'SIMULATED',
    defaultPrice: 1269.60,
  },
  {
    inst: {
      instrument_id: 'NSE:NIFTY50', symbol: 'NIFTY50',
      display_name: 'Nifty 50 Index', asset_class: 'INDEX', venue: 'NSE',
      country: 'IN', currency: 'INR', tick_size: 0.05, precision: 2,
      contract_size: 1, timezone: 'Asia/Kolkata', session_state: 'LIVE',
      volume_semantics: 'REAL_TRADED_VOLUME', is_tradable: false,
    },
    source: 'FYERS API v3',
    dataState: 'SIMULATED',
    defaultPrice: 24150.50,
  },
  {
    inst: {
      instrument_id: 'NASDAQ:AAPL', symbol: 'AAPL',
      display_name: 'Apple Inc.', asset_class: 'EQUITY', venue: 'NASDAQ',
      country: 'US', currency: 'USD', tick_size: 0.01, precision: 2,
      contract_size: 1, timezone: 'America/New_York', session_state: 'CLOSED',
      volume_semantics: 'REAL_TRADED_VOLUME', is_tradable: true,
    },
    source: 'Alpaca IEX',
    dataState: 'SIMULATED',
    defaultPrice: 238.90,
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// Register all instruments in the centralized market data store
// ─────────────────────────────────────────────────────────────────────────────

CATALOG.forEach((m) => {
  marketDataStore.register(m.inst.symbol, {
    symbol: m.inst.symbol,
    displayName: m.inst.display_name,
    venue: m.inst.venue,
    provider: m.source,
    currency: m.inst.currency,
    precision: m.inst.precision,
    lastPrice: m.defaultPrice,
    prevClose: m.defaultPrice,
    change: 0,
    changePct: 0,
    high24h: m.defaultPrice,
    low24h: m.defaultPrice,
    volume24h: 0,
    turnover24h: 0,
    sourceTimestamp: Date.now(),
    dataState: m.dataState,
    pollingIntervalMs: m.dataState === 'SIMULATED' ? 0 : 2500,
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────────────────────────────────────

function $(id: string): HTMLElement | null { return document.getElementById(id); }
function setHTML(id: string, html: string) { const e = $(id); if (e) e.innerHTML = html; }
function setText(id: string, text: string) { const e = $(id); if (e) e.innerText = text; }

function currencyPrefix(currency: string): string { return currency === 'INR' ? '₹' : '$'; }

function formatPrice(price: number, precision: number, currency: string): string {
  return currencyPrefix(currency) + price.toLocaleString('en-US', {
    minimumFractionDigits: precision,
    maximumFractionDigits: precision,
  });
}

function dataStateBadgeClass(state: DataState): string {
  if (state === 'LIVE') return 'live';
  if (state === 'SIMULATED') return 'simulated';
  return 'delayed';
}

function stateDotClass(state: DataState): string {
  if (state === 'LIVE') return 'live';
  if (state === 'SIMULATED') return 'simulated';
  return 'delayed';
}

function metaForSymbol(symbol: string): InstrumentMeta | undefined {
  return CATALOG.find((m) => m.inst.symbol === symbol);
}

// ─────────────────────────────────────────────────────────────────────────────
// App Class
// ─────────────────────────────────────────────────────────────────────────────

class OstraApp {
  private activeMeta: InstrumentMeta = CATALOG[0];
  private activeTimeframe: string = '15m';
  private isDark: boolean = true;
  private isDockOpen: boolean = true;
  private isCockpitOpen: boolean = true;
  private activeAcctCurrency: 'USD' | 'INR' = 'USD';
  private activeCockpitTab: 'POSITIONS' | 'ORDERS' | 'HISTORY' | 'BLOTTER' = 'POSITIONS';
  private isDetailOpen: boolean = true;

  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private engine: OstraChartEngine;

  private searchModal!: SymbolSearchModal;
  private indicatorsModal!: IndicatorsModal;
  private orderDialog!: OrderDialog;

  private pollHandle: any = null;
  private POLL_MS = 2500;

  constructor() {
    this.canvas = $('chartCanvas') as HTMLCanvasElement;
    this.ctx = this.canvas.getContext('2d')!;
    this.engine = new OstraChartEngine(this.activeMeta.inst, 800, 600, this.isDark);
    this.engine.setInstrument(this.activeMeta.inst, this.activeMeta.source, this.activeMeta.dataState);

    this.injectIcons();
    this.initModals();
    this.setupHeader();
    this.setupToolbar();
    this.setupLeftDock();
    this.setupCanvasEvents();
    this.setupCockpit();
    this.setupRightPanel();
    this.buildWatchlist();

    this.resizeCanvas();
    window.addEventListener('resize', () => this.resizeCanvas());

    // Initial instrument select
    this.selectInstrument(this.activeMeta, false);

    // Market data store → propagate to all UI
    marketDataStore.subscribe((symbol, quote) => {
      this.onQuoteUpdate(symbol, quote);
    });

    // Paper trading store → cockpit
    paperTradingStore.subscribe(() => {
      this.renderCockpit();
      this.updateCockpitAccount();
    });

    this.loadCandles();
    this.startPolling();

    paperTradingStore.recalculateWallets();
    this.renderCockpit();
    this.updateCockpitAccount();
  }

  // ─── Icons ──────────────────────────────────────────────────────────────────

  private injectIcons() {
    const s = (id: string, html: string) => setHTML(id, html);

    // Header
    s('brandmarkSlot', Icons.brandmark(18));
    s('searchIconSlot', Icons.search(14));
    s('headerAlertsBtn', Icons.bell(16));
    s('headerSettingsBtn', Icons.settings(16));
    s('toggleRightPanelBtn', Icons.dockToggle(16));
    s('themeIconSlot', Icons.sun(15));
    s('headerProfileBtn', Icons.user(16));
    s('modePillChevron', Icons.chevronDown(10));

    // Toolbar
    s('dockToggleSlot', Icons.dockToggle(16));
    s('activeInstrumentBadgeSlot', getInstrumentBadge(this.activeMeta.inst.symbol, 20));
    s('pillChevronSlot', Icons.chevronDown(10));
    s('favIconSlot', Icons.star(13));
    s('iconCandle', Icons.candlestick(16));
    s('iconLine', Icons.line(16));
    s('iconArea', Icons.area(16));
    s('iconBars', Icons.bars(16));
    s('fxIconSlot', Icons.indicators(14));
    s('iconGrid', Icons.grid(16));
    s('iconUndo', Icons.undo(16));
    s('iconRedo', Icons.redo(16));
    s('iconFullscreen', Icons.fullscreen(16));
    s('iconSnapshot', Icons.camera(16));

    // Left dock
    s('toolPointer', Icons.cursor(16));
    s('toolCrosshair', Icons.crosshair(16));
    s('toolTrendline', Icons.trendline(16));
    s('toolRay', Icons.ray(16));
    s('toolHorizontal', Icons.horizontalLine(16));
    s('toolVertical', Icons.verticalLine(16));
    s('toolChannel', Icons.parallelChannel(16));
    s('toolFibonacci', Icons.fibonacci(16));
    s('toolRectangle', Icons.rectangle(16));
    s('toolText', Icons.text(16));
    s('toolRuler', Icons.ruler(16));
    s('toolMagnet', Icons.magnet(16));
    s('toolLock', Icons.lock(16));
    s('toolEye', Icons.eye(16));
    s('toolTrash', Icons.trash(16));

    // Cockpit / account
    s('acctCurrSlot', Icons.wallet(12));
    s('acctChevronSlot', Icons.chevronDown(10));
    s('cockpitCollapseIcon', Icons.chevronDown(14));

    // Right panel
    s('wlChevronSlot', Icons.chevronDown(10));
    s('wlAddSlot', Icons.plus(14));
    s('wlOptSlot', Icons.moreHorizontal(14));
    s('detailCollapseIcon', Icons.chevronDown(12));
  }

  // ─── Modals ─────────────────────────────────────────────────────────────────

  private initModals() {
    this.searchModal = new SymbolSearchModal({
      instruments: CATALOG,
      onSelect: (m) => this.selectInstrument(m, true),
    });

    this.indicatorsModal = new IndicatorsModal({
      indicators: this.engine.indicators,
      onChange: (key) => {
        this.engine.toggleIndicator(key);
        this.engine.render(this.ctx);
        // Show/hide RSI legend row
        const rsiRow = $('indLegendRsi');
        if (rsiRow) rsiRow.style.display = this.engine.indicators.showRSI ? 'flex' : 'none';
      },
    });

    this.orderDialog = new OrderDialog({
      instrument: this.activeMeta.inst,
      currentPrice: this.activeMeta.defaultPrice,
      onOrderPlaced: (msg) => console.log('[ORDER]', msg),
    });

    // Trigger open
    $('globalSearchTrigger')?.addEventListener('click', () => this.searchModal.open());
    $('activeSymbolPill')?.addEventListener('click', (e) => {
      if ((e.target as HTMLElement).closest('#favoriteToggleBtn')) return;
      this.searchModal.open();
    });
    $('indicatorsBtn')?.addEventListener('click', () => this.indicatorsModal.open());

    window.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        this.searchModal.open();
      }
    });
  }

  // ─── Header ─────────────────────────────────────────────────────────────────

  private setupHeader() {
    // Right panel toggle
    $('toggleRightPanelBtn')?.addEventListener('click', () => {
      const panel = $('rightPanel');
      panel?.classList.toggle('collapsed');
      setTimeout(() => this.resizeCanvas(), 220);
    });

    // Theme
    $('themeToggleBtn')?.addEventListener('click', () => {
      this.isDark = !this.isDark;
      document.documentElement.setAttribute('data-theme', this.isDark ? 'dark' : 'light');
      setHTML('themeIconSlot', this.isDark ? Icons.sun(15) : Icons.moon(15));
      this.engine.setTheme(this.isDark);
      this.engine.render(this.ctx);
    });
  }

  // ─── Toolbar ────────────────────────────────────────────────────────────────

  private setupToolbar() {
    // Left dock toggle
    $('toggleLeftDockBtn')?.addEventListener('click', () => {
      this.isDockOpen = !this.isDockOpen;
      $('leftDrawingDock')?.classList.toggle('collapsed', !this.isDockOpen);
      setTimeout(() => this.resizeCanvas(), 200);
    });

    // Timeframes
    $('timeframeGroup')?.querySelectorAll('.tf-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        $('timeframeGroup')!.querySelectorAll('.tf-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        this.activeTimeframe = btn.getAttribute('data-tf') || '15m';
        // Update HUD title
        const q = marketDataStore.get(this.activeMeta.inst.symbol);
        this.updateHUDTitle(q);
        this.loadCandles();
      });
    });

    // Chart styles
    $('chartStyleGroup')?.querySelectorAll('.style-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        $('chartStyleGroup')!.querySelectorAll('.style-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const style = btn.getAttribute('data-style') as ChartStyle;
        if (style) { this.engine.setChartStyle(style); this.engine.render(this.ctx); }
      });
    });

    // Utility
    $('undoBtn')?.addEventListener('click', () => {
      if ((this.engine as any).drawings?.length > 0) {
        (this.engine as any).drawings.pop();
        this.engine.render(this.ctx);
      }
    });

    $('fullscreenBtn')?.addEventListener('click', () => {
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(() => {});
      } else {
        document.exitFullscreen().catch(() => {});
      }
    });

    $('snapshotBtn')?.addEventListener('click', () => {
      const url = this.canvas.toDataURL('image/png');
      const w = window.open('about:blank');
      if (w) { w.document.write(`<img src="${url}" style="max-width:100%">`); }
    });

    // Fav button
    let isFav = false;
    $('favoriteToggleBtn')?.addEventListener('click', (e) => {
      e.stopPropagation();
      isFav = !isFav;
      setHTML('favIconSlot', Icons.star(13, isFav));
    });
  }

  // ─── Left dock ──────────────────────────────────────────────────────────────

  private setupLeftDock() {
    $('leftDrawingDock')?.querySelectorAll('.dock-btn[data-tool]').forEach((btn) => {
      btn.addEventListener('click', () => {
        $('leftDrawingDock')!.querySelectorAll('.dock-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const tool = btn.getAttribute('data-tool') || 'CROSSHAIR';
        this.engine.activeTool = tool;
        this.canvas.style.cursor = tool === 'POINTER' ? 'default' : 'crosshair';
      });
    });

    $('toolTrash')?.addEventListener('click', () => {
      if (confirm('Clear all drawings on this chart?')) {
        this.engine.clearAllDrawings();
        this.engine.render(this.ctx);
      }
    });
  }

  // ─── Canvas interactions ─────────────────────────────────────────────────────

  private setupCanvasEvents() {
    this.canvas.addEventListener('wheel', (e) => {
      e.preventDefault();
      const r = this.canvas.getBoundingClientRect();
      this.engine.zoom(e.deltaY < 0 ? 0.92 : 1.08, e.clientX - r.left);
      this.engine.render(this.ctx);
    });

    this.canvas.addEventListener('mousedown', (e) => {
      const r = this.canvas.getBoundingClientRect();
      if (this.engine.handleMouseDown(e.clientX - r.left, e.clientY - r.top))
        this.engine.render(this.ctx);
    });

    this.canvas.addEventListener('mousemove', (e) => {
      const r = this.canvas.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      this.engine.handleMouseMove(x, y);
      this.engine.render(this.ctx);
      this.updateHUDFromCursor(x);
    });

    window.addEventListener('mouseup', () => {
      if (this.engine.handleMouseUp()) this.engine.render(this.ctx);
    });

    this.canvas.addEventListener('mouseleave', () => {
      this.engine.setCrosshair(null, null);
      this.engine.render(this.ctx);
    });

    this.canvas.addEventListener('dblclick', () => {
      this.engine.resetZoom();
      this.engine.render(this.ctx);
    });
  }

  public updateHUDFromIndex(idx: number) {
    const candles = this.engine.getCandles();
    if (!candles.length) return;
    const clampedIdx = Math.min(Math.max(0, idx), candles.length - 1);
    const c = candles[clampedIdx];
    if (!c) return;

    const p = this.activeMeta.inst.precision;
    const fmt = (n: number) => n.toLocaleString('en-US', { minimumFractionDigits: p, maximumFractionDigits: p });

    setText('hudValO', fmt(c.open));
    setText('hudValH', fmt(c.high));
    setText('hudValL', fmt(c.low));
    setText('hudValC', fmt(c.close));
    setText('hudVolVal', c.volume.toLocaleString('en-US', { maximumFractionDigits: 2 }));

    const delta = c.close - c.open;
    const pct = c.open !== 0 ? (delta / c.open) * 100 : 0;
    const sign = delta >= 0 ? '+' : '';
    const el = $('hudValDelta');
    if (el) {
      el.innerText = `${sign}${fmt(delta)} (${sign}${pct.toFixed(2)}%)`;
      el.className = `hud-delta ${delta >= 0 ? 'up' : 'down'}`;
    }

    try {
      const ema20Arr = TechnicalIndicators.calculateEMA(candles, 20);
      const ema50Arr = TechnicalIndicators.calculateEMA(candles, 50);
      const rsiArr = TechnicalIndicators.calculateRSI(candles, 14);

      const ema20Val = ema20Arr[clampedIdx];
      const ema50Val = ema50Arr[clampedIdx];
      const rsiVal = rsiArr[clampedIdx];

      setText('hudEma20Val', ema20Val !== null && !isNaN(ema20Val) ? fmt(ema20Val) : '—');
      setText('hudEma50Val', ema50Val !== null && !isNaN(ema50Val) ? fmt(ema50Val) : '—');
      setText('hudRsiVal', rsiVal !== null && !isNaN(rsiVal) ? rsiVal.toFixed(2) : '—');
    } catch (_) {}
  }

  private updateHUDFromCursor(cursorX: number) {
    const candles = this.engine.getCandles();
    if (!candles.length) return;
    const idx = Math.min(Math.max(0, Math.round(this.engine.xToIndex(cursorX))), candles.length - 1);
    this.updateHUDFromIndex(idx);
  }

  // ─── Cockpit ────────────────────────────────────────────────────────────────

  private setupCockpit() {
    // Tabs
    $('cockpitTabs')?.querySelectorAll('.c-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        $('cockpitTabs')!.querySelectorAll('.c-tab').forEach((t) => t.classList.remove('active'));
        tab.classList.add('active');
        this.activeCockpitTab = tab.getAttribute('data-tab') as any;
        this.renderCockpit();
      });
    });

    // Collapse
    $('cockpitCollapseBtn')?.addEventListener('click', () => {
      this.isCockpitOpen = !this.isCockpitOpen;
      $('paperCockpit')?.classList.toggle('collapsed', !this.isCockpitOpen);
      setHTML('cockpitCollapseIcon', this.isCockpitOpen ? Icons.chevronDown(14) : Icons.chevronDown(14));
      setTimeout(() => this.resizeCanvas(), 200);
    });

    // Account selector — cycle between USD and INR display
    $('acctSelector')?.addEventListener('click', () => {
      this.activeAcctCurrency = this.activeAcctCurrency === 'USD' ? 'INR' : 'USD';
      this.updateCockpitAccount();
    });
  }

  private updateCockpitAccount() {
    const usd = paperTradingStore.wallets.USD;
    const inr = paperTradingStore.wallets.INR;
    const c = this.activeAcctCurrency;
    const equity = c === 'USD' ? usd.equity : inr.equity;
    const prefix = c === 'USD' ? '$' : '₹';

    setText('acctName', c);
    setText('acctEquityVal', `${prefix}${equity.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`);
    setText('posCountBadge', String(paperTradingStore.positions.length));
    setText('ordCountBadge', String(paperTradingStore.openOrders.length));
  }

  private renderCockpit() {
    const area = $('cockpitContent');
    if (!area) return;

    if (this.activeCockpitTab === 'POSITIONS') {
      if (!paperTradingStore.positions.length) {
        area.innerHTML = `<div class="empty-state">No open positions — use Paper Trade to place simulated orders.</div>`;
        return;
      }
      let html = `<table class="pos-table">
        <thead><tr>
          <th>Instrument</th><th>Side</th><th>Qty</th>
          <th>Avg Price</th><th>Current</th><th>Unrealized P&L</th><th>Actions</th>
        </tr></thead><tbody>`;

      paperTradingStore.positions.forEach((pos) => {
        const q = marketDataStore.get(pos.symbol);
        // Always use the centralized price, not a stale local value
        const currentPrice = q ? q.lastPrice : pos.currentPrice;
        const diff = pos.side === 'LONG' ? currentPrice - pos.entryPrice : pos.entryPrice - currentPrice;
        const pnl = diff * pos.quantity;
        const pnlPct = pos.entryPrice !== 0 ? (diff / pos.entryPrice) * 100 : 0;
        const isUp = pnl >= 0;
        const sign = isUp ? '+' : '';
        const curr = pos.currency === 'INR' ? '₹' : '$';
        const prec = 2;

        html += `<tr>
          <td>
            <div style="display:flex;align-items:center;gap:7px;">
              ${getInstrumentBadge(pos.symbol, 18)}
              <div>
                <div style="font-weight:600;color:var(--text);font-size:12px;">${pos.symbol}</div>
                <div style="font-size:10px;color:var(--text-3);">${pos.venue} · Simulated</div>
              </div>
            </div>
          </td>
          <td><span class="${pos.side === 'LONG' ? 'side-long' : 'side-short'}">${pos.side}</span></td>
          <td style="font-variant-numeric:tabular-nums;">${pos.quantity.toFixed(2)}</td>
          <td style="font-variant-numeric:tabular-nums;">${curr}${pos.entryPrice.toFixed(prec)}</td>
          <td style="font-variant-numeric:tabular-nums;">${curr}${currentPrice.toFixed(prec)}</td>
          <td style="color:${isUp ? 'var(--up)' : 'var(--down)'};font-weight:600;font-variant-numeric:tabular-nums;">
            ${sign}${curr}${Math.abs(pnl).toFixed(2)} (${sign}${pnlPct.toFixed(2)}%)
          </td>
          <td>
            <button class="close-btn" data-pos-id="${pos.id}">Close</button>
          </td>
        </tr>`;
      });

      html += `</tbody></table>`;
      area.innerHTML = html;

      area.querySelectorAll('.close-btn[data-pos-id]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-pos-id')!;
          const q = marketDataStore.get(this.activeMeta.inst.symbol);
          paperTradingStore.closePosition(id, q ? q.lastPrice : this.activeMeta.defaultPrice);
        });
      });

    } else if (this.activeCockpitTab === 'ORDERS') {
      if (!paperTradingStore.openOrders.length) {
        area.innerHTML = `<div class="empty-state">No open limit orders.</div>`;
        return;
      }
      let html = `<table class="pos-table">
        <thead><tr>
          <th>Order ID</th><th>Instrument</th><th>Side</th><th>Type</th>
          <th>Target Price</th><th>Qty</th><th>Status</th><th>Action</th>
        </tr></thead><tbody>`;

      paperTradingStore.openOrders.forEach((ord) => {
        const curr = ord.currency === 'INR' ? '₹' : '$';
        html += `<tr>
          <td style="font-family:var(--font-mono);color:var(--text-3);font-size:11px;">${ord.id.substring(0,8)}…</td>
          <td><div style="display:flex;align-items:center;gap:6px;">${getInstrumentBadge(ord.symbol, 16)}<span style="font-weight:600;">${ord.symbol}</span></div></td>
          <td><span class="${ord.side === 'BUY' ? 'side-long' : 'side-short'}">${ord.side}</span></td>
          <td style="font-size:11px;">${ord.type}</td>
          <td style="font-variant-numeric:tabular-nums;">${curr}${ord.targetPrice.toFixed(2)}</td>
          <td style="font-variant-numeric:tabular-nums;">${ord.quantity.toFixed(2)}</td>
          <td style="color:var(--accent);font-weight:600;font-size:11px;">${ord.status}</td>
          <td>
            <button class="close-btn" style="color:var(--down);border-color:rgba(240,91,104,0.3);" data-ord-id="${ord.id}">Cancel</button>
          </td>
        </tr>`;
      });

      html += `</tbody></table>`;
      area.innerHTML = html;
      area.querySelectorAll('.close-btn[data-ord-id]').forEach((btn) => {
        btn.addEventListener('click', () => {
          paperTradingStore.cancelOrder(btn.getAttribute('data-ord-id')!);
        });
      });

    } else if (this.activeCockpitTab === 'HISTORY' || this.activeCockpitTab === 'BLOTTER') {
      if (!paperTradingStore.history.length) {
        area.innerHTML = `<div class="empty-state">No closed trades in this session.</div>`;
        return;
      }
      let html = `<table class="pos-table">
        <thead><tr>
          <th>Time</th><th>Symbol</th><th>Side</th><th>Fill Price</th><th>Qty</th><th>Realized P&L</th>
        </tr></thead><tbody>`;

      paperTradingStore.history.forEach((h) => {
        const isUp = h.realizedPnL >= 0;
        const curr = h.currency === 'INR' ? '₹' : '$';
        html += `<tr>
          <td style="color:var(--text-3);font-size:11px;">${new Date(h.timestamp).toLocaleTimeString()}</td>
          <td><div style="display:flex;align-items:center;gap:6px;">${getInstrumentBadge(h.symbol, 16)}<span style="font-weight:600;">${h.symbol}</span></div></td>
          <td><span class="${h.side === 'BUY' ? 'side-long' : 'side-short'}">${h.side}</span></td>
          <td style="font-variant-numeric:tabular-nums;">${curr}${h.price.toFixed(2)}</td>
          <td style="font-variant-numeric:tabular-nums;">${h.quantity.toFixed(2)}</td>
          <td style="color:${isUp ? 'var(--up)' : 'var(--down)'};font-weight:600;font-variant-numeric:tabular-nums;">
            ${isUp ? '+' : ''}${curr}${h.realizedPnL.toFixed(2)}
          </td>
        </tr>`;
      });

      html += `</tbody></table>`;
      area.innerHTML = html;
    }
  }

  // ─── Right Panel ─────────────────────────────────────────────────────────────

  private setupRightPanel() {
    // Panel tabs
    $('rightPanel')?.querySelectorAll('.panel-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        $('rightPanel')!.querySelectorAll('.panel-tab').forEach((t) => t.classList.remove('active'));
        tab.classList.add('active');
        // Could show/hide panel content sections here
      });
    });

    // Detail pane collapse
    $('detailToggleBtn')?.addEventListener('click', () => {
      this.isDetailOpen = !this.isDetailOpen;
      const body = $('detailBody');
      if (body) body.style.display = this.isDetailOpen ? 'block' : 'none';
      setHTML('detailCollapseIcon', this.isDetailOpen ? Icons.chevronDown(12) : Icons.chevronDown(12));
    });

    // Add symbol button opens search
    $('addWatchlistBtn')?.addEventListener('click', () => this.searchModal.open());
  }

  private buildWatchlist() {
    const container = $('watchlistScroll');
    if (!container) return;
    container.innerHTML = '';

    CATALOG.forEach((meta) => {
      const q = marketDataStore.get(meta.inst.symbol)!;
      const row = document.createElement('div');
      row.className = `wl-row${meta.inst.symbol === this.activeMeta.inst.symbol ? ' active' : ''}`;
      row.dataset.symbol = meta.inst.symbol;

      const isUp = q.changePct >= 0;
      const changeClass = q.changePct === 0 ? 'flat' : isUp ? 'up' : 'down';
      const changeText = q.dataState === 'SIMULATED' ? '—' :
        `${isUp ? '+' : ''}${q.changePct.toFixed(2)}%`;
      const priceText = q.dataState === 'SIMULATED'
        ? q.lastPrice.toLocaleString('en-US', { minimumFractionDigits: meta.inst.precision, maximumFractionDigits: meta.inst.precision })
        : q.lastPrice.toLocaleString('en-US', { minimumFractionDigits: meta.inst.precision, maximumFractionDigits: meta.inst.precision });

      row.innerHTML = `
        <div class="wl-identity">
          ${getInstrumentBadge(meta.inst.symbol, 20)}
          <div>
            <div class="wl-symbol">${meta.inst.symbol}</div>
            <div class="wl-venue">
              <span class="wl-state-dot ${stateDotClass(q.dataState)}" title="${q.dataState}"></span>
              ${meta.inst.venue}
            </div>
          </div>
        </div>
        <div class="wl-price" data-price="${meta.inst.symbol}">
          ${priceText}
        </div>
        <div class="wl-change ${changeClass}" data-change="${meta.inst.symbol}">
          ${changeText}
        </div>
      `;

      row.addEventListener('click', () => this.selectInstrument(meta, true));
      container.appendChild(row);
    });
  }

  // ─── Instrument select ───────────────────────────────────────────────────────

  public selectInstrument(meta: InstrumentMeta, reload = true) {
    this.activeMeta = meta;

    // Watchlist active state
    document.querySelectorAll<HTMLElement>('.wl-row').forEach((row) => {
      row.classList.toggle('active', row.dataset.symbol === meta.inst.symbol);
    });

    // Toolbar badge + labels
    setHTML('activeInstrumentBadgeSlot', getInstrumentBadge(meta.inst.symbol, 20));
    setText('topSymbolCode', meta.inst.symbol);
    setText('topSymbolVenue', `${meta.inst.venue} · ${meta.inst.asset_class}`);

    // Engine
    this.engine.setInstrument(meta.inst, meta.source, meta.dataState);

    // HUD
    const q = marketDataStore.get(meta.inst.symbol);
    this.updateHUDTitle(q);
    this.updateDetailPanel(q);

    // Order dialog instrument
    this.orderDialog.updateInstrument?.(meta.inst, q ? q.lastPrice : meta.defaultPrice);

    if (reload) this.loadCandles();
  }

  // ─── HUD updates ─────────────────────────────────────────────────────────────

  private updateHUDTitle(q: MarketQuote | undefined) {
    const sym = this.activeMeta.inst.symbol;
    const tf = this.activeTimeframe;
    const venue = this.activeMeta.inst.venue;
    setText('hudTitleText', `${sym} · ${tf} · ${venue}`);

    if (q) {
      const badge = $('hudStateBadge');
      if (badge) {
        badge.className = `state-badge ${dataStateBadgeClass(q.dataState)}`;
        const dot = badge.querySelector('.state-dot');
        const txt = $('hudStateText');
        if (txt) {
          if (q.dataState === 'DELAYED') {
            txt.innerText = `DELAYED · ${Math.round(q.pollingIntervalMs / 1000)}s`;
          } else {
            txt.innerText = q.dataState;
          }
        }
      }
    }
  }

  // ─── Quote update propagation ────────────────────────────────────────────────

  private onQuoteUpdate(symbol: string, q: MarketQuote) {
    // 1. Watchlist row
    this.updateWatchlistRow(symbol, q);

    // 2. If this is the active instrument → update everything
    if (symbol === this.activeMeta.inst.symbol) {
      this.updateDetailPanel(q);
      this.updateHUDTitle(q);
      // Paper trading mark-to-market
      paperTradingStore.updateMarketPrice(symbol, q.lastPrice);
    }
  }

  private updateWatchlistRow(symbol: string, q: MarketQuote) {
    const priceEl = document.querySelector<HTMLElement>(`[data-price="${symbol}"]`);
    const changeEl = document.querySelector<HTMLElement>(`[data-change="${symbol}"]`);
    const meta = metaForSymbol(symbol);
    if (!meta) return;

    if (priceEl) {
      const newText = q.lastPrice.toLocaleString('en-US', {
        minimumFractionDigits: meta.inst.precision,
        maximumFractionDigits: meta.inst.precision,
      });
      if (priceEl.innerText !== newText) {
        priceEl.innerText = newText;
        // Flash animation
        const wasUp = q.change >= 0;
        priceEl.classList.remove('flash-up', 'flash-down');
        // Force reflow
        void (priceEl as any).offsetWidth;
        priceEl.classList.add(wasUp ? 'flash-up' : 'flash-down');
      }
    }

    if (changeEl) {
      if (q.dataState === 'SIMULATED') {
        changeEl.innerText = '—';
        changeEl.className = 'wl-change flat';
      } else {
        const isUp = q.changePct >= 0;
        changeEl.innerText = `${isUp ? '+' : ''}${q.changePct.toFixed(2)}%`;
        changeEl.className = `wl-change ${isUp ? 'up' : 'down'}`;
      }
    }
  }

  private updateDetailPanel(q: MarketQuote | undefined) {
    if (!q) return;
    const meta = this.activeMeta;
    const p = meta.inst.precision;
    const curr = currencyPrefix(meta.inst.currency);

    setText('detailVenueLabel', `${meta.inst.symbol} · ${meta.inst.venue} · ${meta.inst.asset_class}`);
    setText('detailName', meta.inst.display_name);

    // Price — the single source of truth
    setText('detailPrice', `${curr}${q.lastPrice.toLocaleString('en-US', { minimumFractionDigits: p, maximumFractionDigits: p })}`);

    // Delta — honest; if simulated, show nothing
    const deltaEl = $('detailDelta');
    if (deltaEl) {
      if (q.dataState === 'SIMULATED') {
        deltaEl.innerText = '';
      } else {
        const isUp = q.changePct >= 0;
        const sign = isUp ? '+' : '';
        deltaEl.innerText = `${sign}${q.changePct.toFixed(2)}%`;
        deltaEl.className = `detail-delta ${isUp ? 'up' : 'down'}`;
      }
    }

    // 24h stats
    setText('stat24High', q.high24h > 0 ? q.high24h.toLocaleString('en-US', { minimumFractionDigits: p, maximumFractionDigits: p }) : '—');
    setText('stat24Low', q.low24h > 0 ? q.low24h.toLocaleString('en-US', { minimumFractionDigits: p, maximumFractionDigits: p }) : '—');

    if (q.volume24h > 0) {
      const volStr = q.volume24h < 1000
        ? q.volume24h.toFixed(2)
        : q.volume24h < 1000000
          ? (q.volume24h / 1000).toFixed(1) + 'K'
          : (q.volume24h / 1000000).toFixed(2) + 'M';
      setText('stat24Vol', `${volStr} ${meta.inst.symbol.slice(0, 3)}`);
    } else {
      setText('stat24Vol', '—');
    }

    if (q.turnover24h > 1000000) {
      setText('stat24Turnover', `${(q.turnover24h / 1000000).toFixed(2)}M ${meta.inst.currency}`);
    } else if (q.turnover24h > 0) {
      setText('stat24Turnover', `${q.turnover24h.toFixed(0)} ${meta.inst.currency}`);
    } else {
      setText('stat24Turnover', '—');
    }

    // Day range
    setText('dayRangeMin', q.low24h > 0 ? q.low24h.toLocaleString('en-US', { minimumFractionDigits: p, maximumFractionDigits: p }) : '—');
    setText('dayRangeMax', q.high24h > 0 ? q.high24h.toLocaleString('en-US', { minimumFractionDigits: p, maximumFractionDigits: p }) : '—');
    const span = q.high24h - q.low24h;
    const pct = span > 0 ? Math.min(Math.max(((q.lastPrice - q.low24h) / span) * 100, 0), 100) : 50;
    const fill = $('dayRangeFill');
    const pin = $('dayRangePin');
    if (fill) fill.style.width = `${pct.toFixed(1)}%`;
    if (pin) pin.style.left = `${pct.toFixed(1)}%`;
  }

  // ─── Data loading ─────────────────────────────────────────────────────────────

  async loadCandles() {
    let sym = this.activeMeta.inst.symbol;
    if (sym === 'BYBIT:BTC') sym = 'BTCUSDT';

    try {
      const res = await fetch(
        `http://localhost:8000/v1/market-data/candles?symbol=${sym}&timeframe=${this.activeTimeframe}&limit=120`
      );
      if (res.ok) {
        const raw: any[] = await res.json();
        if (raw?.length > 0) {
          const candles: Candle[] = raw.map((b) => ({
            timestamp: b.timestamp, open: b.open, high: b.high,
            low: b.low, close: b.close, volume: b.volume,
            is_final: b.is_final ?? true,
          }));

          this.engine.setCandles(candles);
          this.engine.render(this.ctx);
          this.updateHUDFromIndex(candles.length - 1);

          // Update centralized store (recalculates change/changePct)
          marketDataStore.updateFromCandles(this.activeMeta.inst.symbol, candles, this.POLL_MS);

          const q = marketDataStore.get(this.activeMeta.inst.symbol);
          if (q) this.updateDetailPanel(q);
          return;
        }
      }
    } catch (_) { /* backend offline */ }

    // Fallback: generate realistic candles
    this.loadSimulated();
  }

  private loadSimulated() {
    const candles: Candle[] = [];
    const now = Date.now();
    let prev = this.activeMeta.defaultPrice;
    for (let i = 120; i >= 0; i--) {
      const delta = (Math.sin(i * 0.4) * 0.0025 + (Math.random() - 0.48) * 0.002) * this.activeMeta.defaultPrice;
      const open = prev;
      const close = open + delta;
      const high = Math.max(open, close) + Math.random() * this.activeMeta.defaultPrice * 0.001;
      const low  = Math.min(open, close) - Math.random() * this.activeMeta.defaultPrice * 0.001;
      prev = close;
      candles.push({ timestamp: now - i * 60000, open, high, low, close, volume: Math.random() * 4000 + 800, is_final: true });
    }
    this.engine.setCandles(candles);
    this.engine.render(this.ctx);
    this.updateHUDFromIndex(candles.length - 1);
    // Simulated instruments: use setDataState, don't fake change %
    marketDataStore.setDataState(this.activeMeta.inst.symbol, 'SIMULATED');
    marketDataStore.updateFromCandles(this.activeMeta.inst.symbol, candles, 0);
    // Reset dataState back to SIMULATED after updateFromCandles may have set DELAYED
    marketDataStore.setDataState(this.activeMeta.inst.symbol, 'SIMULATED');
    const q = marketDataStore.get(this.activeMeta.inst.symbol);
    if (q) this.updateDetailPanel(q);
  }

  private startPolling() {
    if (this.pollHandle) clearInterval(this.pollHandle);
    this.pollHandle = setInterval(() => this.loadCandles(), this.POLL_MS);
  }

  // ─── Canvas resize ───────────────────────────────────────────────────────────

  resizeCanvas() {
    const rect = this.canvas.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const dpr = window.devicePixelRatio || 1;
    this.canvas.width  = rect.width  * dpr;
    this.canvas.height = rect.height * dpr;
    (this.ctx as any).resetTransform?.();
    this.ctx.scale(dpr, dpr);
    this.engine.resize(rect.width, rect.height);
    this.engine.render(this.ctx);
  }
}

// ─────────────────────────────────────────────────────────────────────────────
window.addEventListener('DOMContentLoaded', () => { new OstraApp(); });
