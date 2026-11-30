import { Instrument } from '../../../../packages/contracts/types';
import { paperTradingStore } from '../state/trading_store';

export interface OrderDialogOptions {
  instrument: Instrument;
  currentPrice: number;
  onOrderPlaced: (msg: string) => void;
}

export class OrderDialog {
  private container: HTMLDivElement;
  private options: OrderDialogOptions;
  private side: 'BUY' | 'SELL' = 'BUY';
  private orderType: 'MARKET' | 'LIMIT' = 'MARKET';
  private priceInput!: HTMLInputElement;
  private qtyInput!: HTMLInputElement;
  private totalDisplay!: HTMLElement;
  private availableDisplay!: HTMLElement;

  constructor(options: OrderDialogOptions) {
    this.options = options;
    this.container = document.createElement('div');
    this.container.id = 'ostraOrderModal';
    this.container.className = 'ostra-modal-overlay';
    this.container.style.display = 'none';

    this.container.innerHTML = `
      <div class="ostra-modal-card" style="max-width: 440px;">
        <div class="ostra-modal-header" style="display:flex; justify-content:space-between; align-items:center;">
          <div style="display:flex; align-items:center; gap:8px;">
            <span style="font-family:var(--font-display); font-size:16px; font-weight:700;">ORDER ENTRY</span>
            <span style="font-size:12px; color:var(--text-secondary);" id="orderModalSymbol">${options.instrument.symbol}</span>
          </div>
          <button class="btn-action" id="closeOrderModalBtn" style="padding:4px 8px;">✕</button>
        </div>
        <div class="ostra-order-body" style="padding:16px; display:flex; flex-direction:column; gap:16px;">
          <!-- BUY / SELL Switcher -->
          <div class="side-selector" style="display:flex; gap:8px;">
            <button class="side-btn active-buy" id="orderSideBuy" style="flex:1; padding:10px; border-radius:6px; font-weight:700; cursor:pointer;">BUY / LONG</button>
            <button class="side-btn" id="orderSideSell" style="flex:1; padding:10px; border-radius:6px; font-weight:700; cursor:pointer;">SELL / SHORT</button>
          </div>

          <!-- Type Selector -->
          <div style="display:flex; gap:12px; font-size:12px; font-weight:600;">
            <label style="cursor:pointer; display:flex; align-items:center; gap:6px;">
              <input type="radio" name="orderType" value="MARKET" checked id="orderTypeMarket" /> MARKET
            </label>
            <label style="cursor:pointer; display:flex; align-items:center; gap:6px;">
              <input type="radio" name="orderType" value="LIMIT" id="orderTypeLimit" /> LIMIT
            </label>
          </div>

          <!-- Price Input -->
          <div style="display:flex; flex-direction:column; gap:6px;">
            <label style="font-size:11px; color:var(--text-secondary);">LIMIT PRICE (${options.instrument.currency})</label>
            <input type="number" step="${options.instrument.tick_size}" id="orderPriceInput" disabled style="padding:8px 12px; background:var(--bg-elevated); border:1px solid var(--border-hairline); border-radius:6px; color:var(--text-primary); font-family:var(--font-mono);" />
          </div>

          <!-- Quantity Input -->
          <div style="display:flex; flex-direction:column; gap:6px;">
            <label style="font-size:11px; color:var(--text-secondary);">QUANTITY / LOTS</label>
            <input type="number" step="0.01" min="0.01" value="1.0" id="orderQtyInput" style="padding:8px 12px; background:var(--bg-elevated); border:1px solid var(--border-hairline); border-radius:6px; color:var(--text-primary); font-family:var(--font-mono);" />
          </div>

          <!-- Total & Margin info -->
          <div style="background:var(--bg-secondary); padding:10px 12px; border-radius:6px; font-size:12px; display:flex; flex-direction:column; gap:4px;">
            <div style="display:flex; justify-content:space-between;">
              <span style="color:var(--text-secondary);">Est. Total Value:</span>
              <b style="font-family:var(--font-mono);" id="orderTotalVal">$0.00</b>
            </div>
            <div style="display:flex; justify-content:space-between;">
              <span style="color:var(--text-secondary);">Available Balance:</span>
              <b style="font-family:var(--font-mono);" id="orderAvailableVal">$0.00</b>
            </div>
          </div>

          <!-- Submit Button -->
          <button id="submitOrderBtn" class="btn-action" style="padding:12px; justify-content:center; background:var(--color-bullish); color:#0B0B0D; font-weight:700; font-size:14px; border:none; cursor:pointer;">
            SUBMIT PAPER ORDER
          </button>
        </div>
      </div>
    `;

    document.body.appendChild(this.container);

    this.priceInput = this.container.querySelector('#orderPriceInput') as HTMLInputElement;
    this.qtyInput = this.container.querySelector('#orderQtyInput') as HTMLInputElement;
    this.totalDisplay = this.container.querySelector('#orderTotalVal') as HTMLElement;
    this.availableDisplay = this.container.querySelector('#orderAvailableVal') as HTMLElement;

    this.setupListeners();
  }

  private setupListeners() {
    this.container.querySelector('#closeOrderModalBtn')!.addEventListener('click', () => this.close());
    this.container.addEventListener('click', (e) => {
      if (e.target === this.container) this.close();
    });

    const buyBtn = this.container.querySelector('#orderSideBuy') as HTMLButtonElement;
    const sellBtn = this.container.querySelector('#orderSideSell') as HTMLButtonElement;
    const submitBtn = this.container.querySelector('#submitOrderBtn') as HTMLButtonElement;

    buyBtn.addEventListener('click', () => {
      this.side = 'BUY';
      buyBtn.className = 'side-btn active-buy';
      sellBtn.className = 'side-btn';
      submitBtn.style.background = 'var(--color-bullish)';
      submitBtn.innerText = `SUBMIT BUY / LONG ORDER`;
    });

    sellBtn.addEventListener('click', () => {
      this.side = 'SELL';
      sellBtn.className = 'side-btn active-sell';
      buyBtn.className = 'side-btn';
      submitBtn.style.background = 'var(--color-bearish)';
      submitBtn.innerText = `SUBMIT SELL / SHORT ORDER`;
    });

    const mktRadio = this.container.querySelector('#orderTypeMarket') as HTMLInputElement;
    const limRadio = this.container.querySelector('#orderTypeLimit') as HTMLInputElement;

    mktRadio.addEventListener('change', () => {
      this.orderType = 'MARKET';
      this.priceInput.disabled = true;
      this.priceInput.value = this.options.currentPrice.toString();
      this.recalculate();
    });

    limRadio.addEventListener('change', () => {
      this.orderType = 'LIMIT';
      this.priceInput.disabled = false;
      this.priceInput.value = this.options.currentPrice.toString();
      this.recalculate();
    });

    this.qtyInput.addEventListener('input', () => this.recalculate());
    this.priceInput.addEventListener('input', () => this.recalculate());

    submitBtn.addEventListener('click', () => {
      const price = parseFloat(this.priceInput.value);
      const qty = parseFloat(this.qtyInput.value);

      if (isNaN(price) || price <= 0 || isNaN(qty) || qty <= 0) {
        alert('Please enter valid price and quantity');
        return;
      }

      const res = paperTradingStore.placeOrder({
        symbol: this.options.instrument.symbol,
        display_name: this.options.instrument.display_name,
        venue: this.options.instrument.venue,
        side: this.side,
        type: this.orderType,
        price,
        quantity: qty,
        currency: this.options.instrument.currency,
        currentMarketPrice: this.options.currentPrice,
      });

      if (res.success) {
        this.options.onOrderPlaced(res.message);
        this.close();
      } else {
        alert(res.message);
      }
    });
  }

  public updateInstrument(instrument: Instrument, currentPrice: number) {
    this.options.instrument = instrument;
    this.options.currentPrice = currentPrice;
    const symEl = this.container.querySelector('#orderModalSymbol') as HTMLElement;
    if (symEl) symEl.innerText = instrument.symbol;
    if (this.priceInput && this.orderType === 'MARKET') {
      this.priceInput.value = currentPrice.toString();
    }
    this.recalculate();
  }

  public open(instrument: Instrument, currentPrice: number) {
    this.options.instrument = instrument;
    this.options.currentPrice = currentPrice;
    (this.container.querySelector('#orderModalSymbol') as HTMLElement).innerText = instrument.symbol;
    this.priceInput.value = currentPrice.toString();
    this.recalculate();
    this.container.style.display = 'flex';
  }

  public close() {
    this.container.style.display = 'none';
  }

  private recalculate() {
    const price = parseFloat(this.priceInput.value) || this.options.currentPrice;
    const qty = parseFloat(this.qtyInput.value) || 0;
    const total = price * qty;
    const curr = this.options.instrument.currency === 'INR' ? '₹' : '$';
    this.totalDisplay.innerText = `${curr}${total.toFixed(2)}`;

    const wallet = this.options.instrument.currency === 'INR' ? paperTradingStore.wallets.INR : paperTradingStore.wallets.USD;
    this.availableDisplay.innerText = `${curr}${wallet.available.toFixed(2)}`;
  }
}
