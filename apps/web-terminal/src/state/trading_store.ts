export interface Position {
  id: string;
  symbol: string;
  display_name: string;
  venue: string;
  currency: string;
  side: 'LONG' | 'SHORT';
  quantity: number;
  entryPrice: number;
  currentPrice: number;
  unrealizedPnL: number;
  unrealizedPnLPercent: number;
  openedAt: number;
}

export interface PaperOrder {
  id: string;
  symbol: string;
  display_name: string;
  side: 'BUY' | 'SELL';
  type: 'MARKET' | 'LIMIT';
  targetPrice: number;
  quantity: number;
  currency: string;
  status: 'OPEN' | 'FILLED' | 'CANCELLED';
  createdAt: number;
  filledAt?: number;
}

export interface TradeHistoryItem {
  id: string;
  symbol: string;
  side: 'BUY' | 'SELL';
  price: number;
  quantity: number;
  realizedPnL: number;
  currency: string;
  timestamp: number;
}

export interface WalletsState {
  USD: { balance: number; equity: number; available: number };
  INR: { balance: number; equity: number; available: number };
}

const STORAGE_KEY = 'OSTRA_PAPER_TRADING_DATA_V1';

export class PaperTradingStore {
  public wallets: WalletsState = {
    USD: { balance: 100000.0, equity: 100000.0, available: 100000.0 },
    INR: { balance: 1000000.0, equity: 1000000.0, available: 1000000.0 },
  };

  public positions: Position[] = [];
  public openOrders: PaperOrder[] = [];
  public history: TradeHistoryItem[] = [];

  private listeners: (() => void)[] = [];

  constructor() {
    this.load();
    if (this.positions.length === 0 && this.history.length === 0) {
      // Seed initial demo position on XAUUSD
      this.positions.push({
        id: 'pos_init_1',
        symbol: 'XAUUSD',
        display_name: 'Gold Spot / U.S. Dollar',
        venue: 'OANDA',
        currency: 'USD',
        side: 'LONG',
        quantity: 1.0,
        entryPrice: 3648.5,
        currentPrice: 3652.32,
        unrealizedPnL: 382.0,
        unrealizedPnLPercent: 1.05,
        openedAt: Date.now() - 3600000,
      });
      this.recalculateWallets();
    }
  }

  public subscribe(cb: () => void) {
    this.listeners.push(cb);
  }

  private notify() {
    this.recalculateWallets();
    this.save();
    for (const cb of this.listeners) {
      cb();
    }
  }

  public recalculateWallets() {
    let usdUnrealized = 0;
    let inrUnrealized = 0;

    for (const pos of this.positions) {
      if (pos.currency === 'INR') inrUnrealized += pos.unrealizedPnL;
      else usdUnrealized += pos.unrealizedPnL;
    }

    this.wallets.USD.equity = this.wallets.USD.balance + usdUnrealized;
    this.wallets.INR.equity = this.wallets.INR.balance + inrUnrealized;
    this.wallets.USD.available = Math.max(0, this.wallets.USD.equity);
    this.wallets.INR.available = Math.max(0, this.wallets.INR.equity);
  }

  public updateMarketPrice(symbol: string, currentPrice: number) {
    let changed = false;

    // 1. Update Positions
    for (const pos of this.positions) {
      if (pos.symbol === symbol) {
        pos.currentPrice = currentPrice;
        const diff = pos.side === 'LONG' ? currentPrice - pos.entryPrice : pos.entryPrice - currentPrice;
        pos.unrealizedPnL = diff * pos.quantity;
        pos.unrealizedPnLPercent = (diff / pos.entryPrice) * 100.0;
        changed = true;
      }
    }

    // 2. Check Limit Orders for Execution
    const remainingOrders: PaperOrder[] = [];
    for (const order of this.openOrders) {
      if (order.symbol === symbol && order.status === 'OPEN') {
        const shouldFill =
          (order.side === 'BUY' && currentPrice <= order.targetPrice) ||
          (order.side === 'SELL' && currentPrice >= order.targetPrice);

        if (shouldFill) {
          this.executeFill(order, currentPrice);
          changed = true;
          continue;
        }
      }
      remainingOrders.push(order);
    }
    this.openOrders = remainingOrders;

    if (changed) this.notify();
  }

  public placeOrder(params: {
    symbol: string;
    display_name: string;
    venue: string;
    side: 'BUY' | 'SELL';
    type: 'MARKET' | 'LIMIT';
    price: number;
    quantity: number;
    currency: string;
    currentMarketPrice: number;
  }): { success: boolean; message: string } {
    const totalCost = params.price * params.quantity;
    const wallet = params.currency === 'INR' ? this.wallets.INR : this.wallets.USD;

    if (params.side === 'BUY' && totalCost > wallet.available) {
      return {
        success: false,
        message: `Insufficient balance: Required ${params.currency === 'INR' ? '₹' : '$'}${totalCost.toFixed(2)}, Available: ${wallet.available.toFixed(2)}`,
      };
    }

    const order: PaperOrder = {
      id: 'ord_' + Date.now() + '_' + Math.floor(Math.random() * 1000),
      symbol: params.symbol,
      display_name: params.display_name,
      side: params.side,
      type: params.type,
      targetPrice: params.price,
      quantity: params.quantity,
      currency: params.currency,
      status: 'OPEN',
      createdAt: Date.now(),
    };

    if (params.type === 'MARKET') {
      this.executeFill(order, params.currentMarketPrice);
      this.notify();
      return { success: true, message: `Market order filled at ${params.currentMarketPrice}` };
    } else {
      this.openOrders.push(order);
      this.notify();
      return { success: true, message: `Limit order placed at ${params.price}` };
    }
  }

  private executeFill(order: PaperOrder, fillPrice: number) {
    order.status = 'FILLED';
    order.filledAt = Date.now();

    // Check if closing an existing opposite position
    const existingIdx = this.positions.findIndex(p => p.symbol === order.symbol);

    if (existingIdx !== -1) {
      const pos = this.positions[existingIdx];
      const isOpposite = (pos.side === 'LONG' && order.side === 'SELL') || (pos.side === 'SHORT' && order.side === 'BUY');

      if (isOpposite) {
        // Calculate realized PnL
        const diff = pos.side === 'LONG' ? fillPrice - pos.entryPrice : pos.entryPrice - fillPrice;
        const closedQty = Math.min(pos.quantity, order.quantity);
        const realized = diff * closedQty;

        if (pos.currency === 'INR') this.wallets.INR.balance += realized;
        else this.wallets.USD.balance += realized;

        this.history.unshift({
          id: 'hist_' + Date.now(),
          symbol: order.symbol,
          side: order.side,
          price: fillPrice,
          quantity: closedQty,
          realizedPnL: realized,
          currency: pos.currency,
          timestamp: Date.now(),
        });

        if (pos.quantity <= order.quantity) {
          this.positions.splice(existingIdx, 1);
        } else {
          pos.quantity -= order.quantity;
        }
        return;
      }
    }

    // New Position
    const posSide: 'LONG' | 'SHORT' = order.side === 'BUY' ? 'LONG' : 'SHORT';
    this.positions.push({
      id: 'pos_' + Date.now(),
      symbol: order.symbol,
      display_name: order.display_name,
      venue: 'SIMULATED',
      currency: order.currency,
      side: posSide,
      quantity: order.quantity,
      entryPrice: fillPrice,
      currentPrice: fillPrice,
      unrealizedPnL: 0,
      unrealizedPnLPercent: 0,
      openedAt: Date.now(),
    });
  }

  public closePosition(positionId: string, currentMarketPrice: number): boolean {
    const idx = this.positions.findIndex(p => p.id === positionId);
    if (idx === -1) return false;

    const pos = this.positions[idx];
    const diff = pos.side === 'LONG' ? currentMarketPrice - pos.entryPrice : pos.entryPrice - currentMarketPrice;
    const realized = diff * pos.quantity;

    if (pos.currency === 'INR') this.wallets.INR.balance += realized;
    else this.wallets.USD.balance += realized;

    this.history.unshift({
      id: 'hist_' + Date.now(),
      symbol: pos.symbol,
      side: pos.side === 'LONG' ? 'SELL' : 'BUY',
      price: currentMarketPrice,
      quantity: pos.quantity,
      realizedPnL: realized,
      currency: pos.currency,
      timestamp: Date.now(),
    });

    this.positions.splice(idx, 1);
    this.notify();
    return true;
  }

  public cancelOrder(orderId: string): boolean {
    const idx = this.openOrders.findIndex(o => o.id === orderId);
    if (idx === -1) return false;
    this.openOrders.splice(idx, 1);
    this.notify();
    return true;
  }

  private save() {
    try {
      const data = {
        wallets: this.wallets,
        positions: this.positions,
        openOrders: this.openOrders,
        history: this.history,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (e) {
      // storage unavailable
    }
  }

  private load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed.wallets) this.wallets = parsed.wallets;
        if (parsed.positions) this.positions = parsed.positions;
        if (parsed.openOrders) this.openOrders = parsed.openOrders;
        if (parsed.history) this.history = parsed.history;
      }
    } catch (e) {
      // fallback
    }
  }
}

export const paperTradingStore = new PaperTradingStore();
