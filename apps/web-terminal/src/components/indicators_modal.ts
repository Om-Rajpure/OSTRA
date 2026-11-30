import { ChartIndicatorsState } from '../engine/chart_engine';

export interface IndicatorsModalOptions {
  indicators: ChartIndicatorsState;
  onChange: (key: keyof ChartIndicatorsState) => void;
}

export class IndicatorsModal {
  private container: HTMLDivElement;
  private options: IndicatorsModalOptions;
  private isOpen: boolean = false;

  constructor(options: IndicatorsModalOptions) {
    this.options = options;
    this.container = document.createElement('div');
    this.container.id = 'ostraIndicatorsModal';
    this.container.className = 'ostra-modal-overlay';
    this.container.style.display = 'none';

    this.container.innerHTML = `
      <div class="ostra-modal-card" style="max-width: 520px;">
        <div class="ostra-modal-header" style="display:flex; justify-content:space-between; align-items:center;">
          <span style="font-family:var(--font-display); font-size:16px; font-weight:700;">TECHNICAL INDICATORS</span>
          <button class="btn-action" id="closeIndicatorsModalBtn" style="padding:4px 8px;">✕</button>
        </div>
        <div class="ostra-indicators-body" id="indicatorsListBody"></div>
        <div class="ostra-modal-footer">
          <span>Click any indicator to toggle overlay on/off</span>
        </div>
      </div>
    `;

    document.body.appendChild(this.container);

    this.container.querySelector('#closeIndicatorsModalBtn')!.addEventListener('click', () => this.close());
    this.container.addEventListener('click', (e) => {
      if (e.target === this.container) this.close();
    });
  }

  public open() {
    this.isOpen = true;
    this.container.style.display = 'flex';
    this.render();
  }

  public close() {
    this.isOpen = false;
    this.container.style.display = 'none';
  }

  public render() {
    const listBody = this.container.querySelector('#indicatorsListBody')!;
    const items: { key: keyof ChartIndicatorsState; name: string; desc: string; color: string }[] = [
      { key: 'showEMA20', name: 'EMA 20', desc: 'Exponential Moving Average (20 periods)', color: '#F5A623' },
      { key: 'showEMA50', name: 'EMA 50', desc: 'Exponential Moving Average (50 periods)', color: '#3B82F6' },
      { key: 'showEMA200', name: 'EMA 200', desc: 'Long-term trend moving average', color: '#8B5CF6' },
      { key: 'showSMA20', name: 'SMA 20', desc: 'Simple Moving Average (20 periods)', color: '#10B981' },
      { key: 'showBollingerBands', name: 'Bollinger Bands', desc: '20-period SMA ± 2 standard deviations', color: '#60A5FA' },
      { key: 'showVWAP', name: 'VWAP', desc: 'Volume-Weighted Average Price benchmark', color: '#EC4899' },
      { key: 'showVolume', name: 'Volume Histogram', desc: 'Color-coded candle volume bars', color: 'var(--color-bullish)' },
      { key: 'showRSI', name: 'RSI (14)', desc: "Wilder's Relative Strength Index (Oscillator Sub-Pane)", color: '#F5A623' },
    ];

    listBody.innerHTML = '';
    items.forEach((item) => {
      const active = this.options.indicators[item.key];
      const div = document.createElement('div');
      div.className = `indicator-item ${active ? 'active' : ''}`;
      div.innerHTML = `
        <div style="display:flex; align-items:center; gap:12px;">
          <input type="checkbox" ${active ? 'checked' : ''} style="cursor:pointer;" />
          <div class="color-chip" style="width:12px; height:12px; border-radius:3px; background:${item.color};"></div>
          <div>
            <div style="font-weight:700; font-size:13px;">${item.name}</div>
            <div style="font-size:11px; color:var(--text-secondary);">${item.desc}</div>
          </div>
        </div>
        <span style="font-size:11px; color:${active ? 'var(--color-amber)' : 'var(--text-muted)'}; font-weight:700;">
          ${active ? 'ENABLED' : 'OFF'}
        </span>
      `;

      div.addEventListener('click', (e) => {
        e.preventDefault();
        this.options.onChange(item.key);
        this.render();
      });

      listBody.appendChild(div);
    });
  }
}
