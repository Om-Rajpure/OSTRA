/**
 * OSTRA Centralized Market Data Store — Priority 0 (Data Integrity)
 *
 * Single source of truth for all price data consumed by:
 *   - Watchlist rows
 *   - Instrument detail panel
 *   - Chart HUD header
 *   - Paper-trading mark-to-market calculations
 *
 * REST polling is never labelled LIVE. Only verified streaming feeds get LIVE.
 * Data state hierarchy: LIVE > DELAYED > INDICATIVE > SIMULATED > CLOSED > UNAVAILABLE
 */

export type DataState =
  | 'LIVE'
  | 'DELAYED'
  | 'INDICATIVE'
  | 'SIMULATED'
  | 'CLOSED'
  | 'UNAVAILABLE';

export interface MarketQuote {
  symbol: string;
  displayName: string;
  venue: string;
  provider: string;
  currency: string;
  precision: number;

  // Core price data — ALWAYS from the same source
  lastPrice: number;
  prevClose: number;
  change: number;       // absolute
  changePct: number;    // percentage

  // 24h stats (populated from candle history)
  high24h: number;
  low24h: number;
  volume24h: number;
  turnover24h: number;

  // Timestamps
  sourceTimestamp: number;  // from the data feed
  receivedTimestamp: number; // local wall-clock when we received it

  // State
  dataState: DataState;
  pollingIntervalMs: number; // 0 = streaming
}

type QuoteListener = (symbol: string, quote: MarketQuote) => void;

class MarketDataStore {
  private quotes: Map<string, MarketQuote> = new Map();
  private listeners: Set<QuoteListener> = new Set();

  // ---------------------------------------------------------------------------
  // Registration
  // ---------------------------------------------------------------------------

  public register(symbol: string, initial: Omit<MarketQuote, 'receivedTimestamp'>) {
    if (!this.quotes.has(symbol)) {
      this.quotes.set(symbol, {
        ...initial,
        receivedTimestamp: Date.now(),
      });
    }
  }

  // ---------------------------------------------------------------------------
  // Reads
  // ---------------------------------------------------------------------------

  public get(symbol: string): MarketQuote | undefined {
    return this.quotes.get(symbol);
  }

  public getAll(): MarketQuote[] {
    return Array.from(this.quotes.values());
  }

  // ---------------------------------------------------------------------------
  // Updates — the only place prices change
  // ---------------------------------------------------------------------------

  /**
   * Update from a fresh candle/REST poll response.
   * Recalculates change/changePct from stored prevClose.
   * dataState for REST polling is 'DELAYED' (not LIVE).
   */
  public updateFromCandles(
    symbol: string,
    candles: Array<{ open: number; high: number; low: number; close: number; volume: number; timestamp: number }>,
    pollingIntervalMs: number
  ) {
    const q = this.quotes.get(symbol);
    if (!q || candles.length === 0) return;

    const last = candles[candles.length - 1];
    const first = candles[0];

    // 24h range
    let h24 = -Infinity;
    let l24 = Infinity;
    let vol24 = 0;
    for (const c of candles) {
      if (c.high > h24) h24 = c.high;
      if (c.low < l24) l24 = c.low;
      vol24 += c.volume;
    }

    const prevClose = q.prevClose === 0 ? first.open : q.prevClose;
    const change = last.close - prevClose;
    const changePct = prevClose !== 0 ? (change / prevClose) * 100 : 0;

    const updated: MarketQuote = {
      ...q,
      lastPrice: last.close,
      prevClose,
      change,
      changePct,
      high24h: h24 === -Infinity ? q.high24h : h24,
      low24h: l24 === Infinity ? q.low24h : l24,
      volume24h: vol24,
      turnover24h: vol24 * last.close,
      sourceTimestamp: last.timestamp,
      receivedTimestamp: Date.now(),
      // REST polling is never LIVE
      dataState: q.dataState === 'SIMULATED' ? 'SIMULATED' : 'DELAYED',
      pollingIntervalMs,
    };

    this.quotes.set(symbol, updated);
    this.notify(symbol, updated);
  }

  /**
   * Force-set dataState (e.g., SIMULATED for instruments without real feed).
   */
  public setDataState(symbol: string, state: DataState) {
    const q = this.quotes.get(symbol);
    if (!q) return;
    const updated = { ...q, dataState: state };
    this.quotes.set(symbol, updated);
    this.notify(symbol, updated);
  }

  /**
   * Direct price set for simulated instruments (unchanged dataState).
   */
  public setSimulatedPrice(symbol: string, price: number) {
    const q = this.quotes.get(symbol);
    if (!q) return;
    const change = price - q.prevClose;
    const changePct = q.prevClose !== 0 ? (change / q.prevClose) * 100 : 0;
    const updated: MarketQuote = {
      ...q,
      lastPrice: price,
      change,
      changePct,
      receivedTimestamp: Date.now(),
      dataState: 'SIMULATED',
    };
    this.quotes.set(symbol, updated);
    this.notify(symbol, updated);
  }

  // ---------------------------------------------------------------------------
  // Subscriptions
  // ---------------------------------------------------------------------------

  public subscribe(cb: QuoteListener): () => void {
    this.listeners.add(cb);
    return () => this.listeners.delete(cb);
  }

  private notify(symbol: string, quote: MarketQuote) {
    for (const cb of this.listeners) {
      cb(symbol, quote);
    }
  }

  // ---------------------------------------------------------------------------
  // Helpers
  // ---------------------------------------------------------------------------

  public formatChange(q: MarketQuote): string {
    const sign = q.change >= 0 ? '+' : '';
    return `${sign}${q.changePct.toFixed(2)}%`;
  }

  public dataStateLabel(q: MarketQuote): string {
    if (q.dataState === 'DELAYED') return `DELAYED (${Math.round(q.pollingIntervalMs / 1000)}s poll)`;
    return q.dataState;
  }
}

export const marketDataStore = new MarketDataStore();
