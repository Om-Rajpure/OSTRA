import { Instrument } from '../../../../packages/contracts/types';
import { Icons, getInstrumentBadge } from './icons';

export interface SearchModalOptions {
  instruments: { inst: Instrument; source: string; dataState: any; defaultPrice: number }[];
  onSelect: (instrumentMeta: any) => void;
}

export class SymbolSearchModal {
  private container: HTMLDivElement;
  private input: HTMLInputElement;
  private resultsList: HTMLDivElement;
  private activeCategory: string = 'ALL';
  private selectedIndex: number = 0;
  private filteredItems: any[] = [];
  private options: SearchModalOptions;
  private isOpen: boolean = false;

  constructor(options: SearchModalOptions) {
    this.options = options;
    this.container = document.createElement('div');
    this.container.id = 'ostraSearchModal';
    this.container.className = 'ostra-modal-overlay';
    this.container.style.display = 'none';

    this.container.innerHTML = `
      <div class="ostra-modal-card">
        <div class="ostra-modal-header">
          <div class="search-input-box">
            <span>${Icons.search(18)}</span>
            <input type="text" id="symbolSearchInput" placeholder="Search instruments by symbol, name, or exchange..." autocomplete="off" />
            <span class="kbd-shortcut">ESC</span>
          </div>
          <div class="category-chips-list">
            <button class="cat-chip active" data-cat="ALL">All Markets</button>
            <button class="cat-chip" data-cat="CRYPTO">Crypto</button>
            <button class="cat-chip" data-cat="EQUITY">Stocks</button>
            <button class="cat-chip" data-cat="COMMODITY">Commodities</button>
            <button class="cat-chip" data-cat="FOREX">Forex</button>
            <button class="cat-chip" data-cat="INDEX">Indices</button>
          </div>
        </div>
        <div class="ostra-modal-results" id="searchResultsList"></div>
        <div class="ostra-modal-footer">
          <span>Navigate with <span class="kbd-shortcut">Up</span> <span class="kbd-shortcut">Down</span></span>
          <span>Select <span class="kbd-shortcut">Enter</span></span>
          <span>Close <span class="kbd-shortcut">Esc</span></span>
        </div>
      </div>
    `;

    document.body.appendChild(this.container);

    this.input = this.container.querySelector('#symbolSearchInput') as HTMLInputElement;
    this.resultsList = this.container.querySelector('#searchResultsList') as HTMLDivElement;

    this.setupListeners();
  }

  private setupListeners() {
    this.container.addEventListener('click', (e) => {
      if (e.target === this.container) this.close();
    });

    this.input.addEventListener('input', () => {
      this.filter();
    });

    const pills = this.container.querySelectorAll('.cat-chip');
    pills.forEach((p) => {
      p.addEventListener('click', () => {
        pills.forEach((el) => el.classList.remove('active'));
        p.classList.add('active');
        this.activeCategory = p.getAttribute('data-cat') || 'ALL';
        this.filter();
      });
    });

    window.addEventListener('keydown', (e) => {
      if (!this.isOpen) {
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
          e.preventDefault();
          this.open();
        }
        return;
      }

      if (e.key === 'Escape') {
        this.close();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        this.selectedIndex = Math.min(this.filteredItems.length - 1, this.selectedIndex + 1);
        this.renderResults();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        this.selectedIndex = Math.max(0, this.selectedIndex - 1);
        this.renderResults();
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (this.filteredItems[this.selectedIndex]) {
          this.options.onSelect(this.filteredItems[this.selectedIndex]);
          this.close();
        }
      }
    });
  }

  public open() {
    this.isOpen = true;
    this.container.style.display = 'flex';
    this.input.value = '';
    this.selectedIndex = 0;
    this.filter();
    setTimeout(() => this.input.focus(), 50);
  }

  public close() {
    this.isOpen = false;
    this.container.style.display = 'none';
  }

  private filter() {
    const q = this.input.value.trim().toLowerCase();
    this.filteredItems = this.options.instruments.filter((item) => {
      const matchCat = this.activeCategory === 'ALL' || item.inst.asset_class === this.activeCategory;
      const matchQuery =
        !q ||
        item.inst.symbol.toLowerCase().includes(q) ||
        item.inst.display_name.toLowerCase().includes(q) ||
        item.inst.venue.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });

    this.selectedIndex = 0;
    this.renderResults();
  }

  private renderResults() {
    this.resultsList.innerHTML = '';
    if (this.filteredItems.length === 0) {
      this.resultsList.innerHTML = `<div style="padding:24px; text-align:center; color:var(--text-muted); font-size:12px;">No instruments found matching criteria.</div>`;
      return;
    }

    this.filteredItems.forEach((item, idx) => {
      const div = document.createElement('div');
      div.className = `search-row ${idx === this.selectedIndex ? 'selected' : ''}`;
      const isLive = item.dataState === 'LIVE';
      const badgePill = isLive
        ? `<span class="hud-data-pill pill-live" style="font-size:9px;">● LIVE</span>`
        : `<span class="hud-data-pill pill-sim" style="font-size:9px;">○ SIM</span>`;

      div.innerHTML = `
        <div style="display:flex; align-items:center; gap:12px;">
          ${getInstrumentBadge(item.inst.symbol, 24)}
          <div>
            <div style="font-family:var(--font-display); font-weight:700; font-size:14px; color:var(--text-primary); line-height:1.1;">
              ${item.inst.symbol}
            </div>
            <div style="font-size:11px; color:var(--text-muted);">${item.inst.display_name}</div>
          </div>
        </div>
        <div style="display:flex; align-items:center; gap:10px;">
          ${badgePill}
          <span style="font-size:11px; color:var(--text-muted); font-weight:600;">${item.inst.venue}</span>
        </div>
      `;

      div.addEventListener('click', () => {
        this.options.onSelect(item);
        this.close();
      });

      this.resultsList.appendChild(div);
    });

    const selectedEl = this.resultsList.children[this.selectedIndex] as HTMLElement;
    if (selectedEl) {
      selectedEl.scrollIntoView({ block: 'nearest' });
    }
  }
}
