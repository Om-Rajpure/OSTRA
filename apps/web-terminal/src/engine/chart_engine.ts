import { Candle, DrawingObject, Instrument } from '../../../../packages/contracts/types';
import { AmberDarkColors, WarmLightColors, OstraThemeColors } from '../../../../packages/design-tokens/tokens';
import { TechnicalIndicators, BollingerBandsResult, MACDResult } from './indicators_calc';

export type ChartStyle = 'CANDLESTICK' | 'LINE' | 'AREA' | 'OHLC_BARS';

export interface ViewportState {
  startIndex: number;
  endIndex: number;
  minPrice: number;
  maxPrice: number;
  canvasWidth: number;
  canvasHeight: number;
  paddingRight: number;
  paddingBottom: number;
  subPaneHeight: number; // For RSI / MACD sub-window
}

export interface ChartIndicatorsState {
  showEMA20: boolean;
  showEMA50: boolean;
  showEMA200: boolean;
  showSMA20: boolean;
  showBollingerBands: boolean;
  showVWAP: boolean;
  showVolume: boolean;
  showRSI: boolean;
  showMACD: boolean;
}

export interface InteractiveDrawing {
  id: string;
  type: 'TRENDLINE' | 'HORIZONTAL_LINE' | 'VERTICAL_LINE' | 'RAY' | 'RECTANGLE' | 'FIBONACCI' | 'TEXT';
  points: { index: number; price: number; timestamp?: number }[];
  color: string;
  lineWidth: number;
  text?: string;
  selected?: boolean;
}

export class OstraChartEngine {
  private candles: Candle[] = [];
  private instrument: Instrument;
  private isDarkTheme: boolean = true;
  private colors: OstraThemeColors = AmberDarkColors;
  private viewport: ViewportState;

  // Real-time Provider Metadata
  public providerSource: string = "SIMULATED";
  public dataState: "LIVE" | "DELAYED" | "SIMULATED" | "CLOSED" | "UNAVAILABLE" | "INDICATIVE" = "SIMULATED";

  // Chart Rendering Style
  public chartStyle: ChartStyle = 'CANDLESTICK';

  // Indicators State
  public indicators: ChartIndicatorsState = {
    showEMA20: true,
    showEMA50: true,
    showEMA200: false,
    showSMA20: false,
    showBollingerBands: false,
    showVWAP: false,
    showVolume: true,
    showRSI: false,
    showMACD: false,
  };

  // Drawing Tools State
  public activeTool: string = 'CROSSHAIR';
  public drawings: InteractiveDrawing[] = [];
  private currentDrawing: InteractiveDrawing | null = null;
  private selectedDrawingId: string | null = null;

  // Interaction State
  private crosshairX: number | null = null;
  private crosshairY: number | null = null;
  private isDragging: boolean = false;
  private dragStartX: number = 0;
  private dragStartStartIndex: number = 0;
  private dragStartEndIndex: number = 0;

  constructor(instrument: Instrument, width: number, height: number, isDarkTheme: boolean = true) {
    this.instrument = instrument;
    this.isDarkTheme = isDarkTheme;
    this.colors = isDarkTheme ? AmberDarkColors : WarmLightColors;

    this.viewport = {
      startIndex: 0,
      endIndex: 60,
      minPrice: 0,
      maxPrice: 100,
      canvasWidth: width,
      canvasHeight: height,
      paddingRight: 68,
      paddingBottom: 26,
      subPaneHeight: 0,
    };
    this.loadDrawings();
  }

  public setInstrument(
    inst: Instrument,
    source: string,
    state: "LIVE" | "DELAYED" | "SIMULATED" | "CLOSED" | "UNAVAILABLE" | "INDICATIVE"
  ) {
    this.instrument = inst;
    this.providerSource = source;
    this.dataState = state;
    this.loadDrawings();
  }

  public setCandles(candles: Candle[]) {
    this.candles = candles;
    if (candles.length > 0) {
      const count = this.viewport.endIndex - this.viewport.startIndex || 50;
      this.viewport.endIndex = candles.length;
      this.viewport.startIndex = Math.max(0, candles.length - count);
      this.recalculatePriceBounds();
    }
  }

  public getCandles(): Candle[] {
    return this.candles;
  }

  public setTheme(isDark: boolean) {
    this.isDarkTheme = isDark;
    this.colors = isDark ? AmberDarkColors : WarmLightColors;
  }

  public setChartStyle(style: ChartStyle) {
    this.chartStyle = style;
  }

  public resize(width: number, height: number) {
    this.viewport.canvasWidth = width;
    this.viewport.canvasHeight = height;
    this.recalculatePriceBounds();
  }

  public toggleIndicator(key: keyof ChartIndicatorsState) {
    this.indicators[key] = !this.indicators[key];
    this.updateSubPaneLayout();
  }

  private updateSubPaneLayout() {
    if (this.indicators.showRSI || this.indicators.showMACD) {
      this.viewport.subPaneHeight = Math.min(140, this.viewport.canvasHeight * 0.25);
    } else {
      this.viewport.subPaneHeight = 0;
    }
  }

  public recalculatePriceBounds() {
    const visibleBars = this.candles.slice(
      Math.max(0, Math.floor(this.viewport.startIndex)),
      Math.min(this.candles.length, Math.ceil(this.viewport.endIndex))
    );

    if (visibleBars.length === 0) return;

    let min = Infinity;
    let max = -Infinity;

    for (const bar of visibleBars) {
      if (bar.low < min) min = bar.low;
      if (bar.high > max) max = bar.high;
    }

    if (min === Infinity || max === -Infinity) {
      min = 0;
      max = 100;
    }

    const margin = (max - min) * 0.08 || max * 0.02;
    this.viewport.minPrice = min - margin;
    this.viewport.maxPrice = max + margin;
  }

  public indexToX(index: number): number {
    const chartAreaWidth = this.viewport.canvasWidth - this.viewport.paddingRight;
    const barCount = this.viewport.endIndex - this.viewport.startIndex;
    const barWidth = chartAreaWidth / barCount;
    return (index - this.viewport.startIndex) * barWidth + barWidth / 2;
  }

  public xToIndex(x: number): number {
    const chartAreaWidth = this.viewport.canvasWidth - this.viewport.paddingRight;
    const barCount = this.viewport.endIndex - this.viewport.startIndex;
    const barWidth = chartAreaWidth / barCount;
    return this.viewport.startIndex + (x - barWidth / 2) / barWidth;
  }

  public priceToY(price: number): number {
    const mainHeight = this.viewport.canvasHeight - this.viewport.paddingBottom - this.viewport.subPaneHeight;
    const priceRange = this.viewport.maxPrice - this.viewport.minPrice;
    if (priceRange === 0) return mainHeight / 2;
    return mainHeight * (1 - (price - this.viewport.minPrice) / priceRange);
  }

  public yToPrice(y: number): number {
    const mainHeight = this.viewport.canvasHeight - this.viewport.paddingBottom - this.viewport.subPaneHeight;
    const priceRange = this.viewport.maxPrice - this.viewport.minPrice;
    return this.viewport.maxPrice - (y / mainHeight) * priceRange;
  }

  // Zoom & Pan
  public pan(deltaXPixels: number) {
    const chartAreaWidth = this.viewport.canvasWidth - this.viewport.paddingRight;
    const barCount = this.viewport.endIndex - this.viewport.startIndex;
    const barsMoved = (deltaXPixels / chartAreaWidth) * barCount;

    let newStart = this.viewport.startIndex - barsMoved;
    let newEnd = this.viewport.endIndex - barsMoved;

    if (newStart < -15) {
      newStart = -15;
      newEnd = newStart + barCount;
    }
    if (newEnd > this.candles.length + 15) {
      newEnd = this.candles.length + 15;
      newStart = newEnd - barCount;
    }

    this.viewport.startIndex = newStart;
    this.viewport.endIndex = newEnd;
    this.recalculatePriceBounds();
  }

  public zoom(scaleFactor: number, focusX?: number) {
    const currentBars = this.viewport.endIndex - this.viewport.startIndex;
    const newBars = Math.max(12, Math.min(300, currentBars * scaleFactor));

    const focusRatio = focusX !== undefined
      ? focusX / (this.viewport.canvasWidth - this.viewport.paddingRight)
      : 0.5;

    const barDelta = newBars - currentBars;
    this.viewport.startIndex -= barDelta * focusRatio;
    this.viewport.endIndex += barDelta * (1 - focusRatio);

    this.recalculatePriceBounds();
  }

  public resetZoom() {
    this.viewport.endIndex = this.candles.length;
    this.viewport.startIndex = Math.max(0, this.candles.length - 60);
    this.recalculatePriceBounds();
  }

  public setCrosshair(x: number | null, y: number | null) {
    this.crosshairX = x;
    this.crosshairY = y;
  }

  // Mouse drag handling
  public handleMouseDown(x: number, y: number): boolean {
    const chartAreaWidth = this.viewport.canvasWidth - this.viewport.paddingRight;
    if (x > chartAreaWidth) return false;

    if (this.activeTool !== 'CROSSHAIR') {
      // Start Drawing
      const clickedIdx = Math.round(this.xToIndex(x));
      const clickedPrice = this.yToPrice(y);

      this.currentDrawing = {
        id: 'draw_' + Date.now(),
        type: this.activeTool as any,
        points: [
          { index: clickedIdx, price: clickedPrice },
          { index: clickedIdx, price: clickedPrice }
        ],
        color: '#F5A623',
        lineWidth: 1.5,
      };
      return true;
    }

    this.isDragging = true;
    this.dragStartX = x;
    this.dragStartStartIndex = this.viewport.startIndex;
    this.dragStartEndIndex = this.viewport.endIndex;
    return true;
  }

  public handleMouseMove(x: number, y: number): boolean {
    this.setCrosshair(x, y);

    if (this.currentDrawing) {
      const idx = Math.round(this.xToIndex(x));
      const p = this.yToPrice(y);
      this.currentDrawing.points[1] = { index: idx, price: p };
      return true;
    }

    if (this.isDragging) {
      const chartAreaWidth = this.viewport.canvasWidth - this.viewport.paddingRight;
      const barCount = this.dragStartEndIndex - this.dragStartStartIndex;
      const deltaBars = ((x - this.dragStartX) / chartAreaWidth) * barCount;
      this.viewport.startIndex = this.dragStartStartIndex - deltaBars;
      this.viewport.endIndex = this.dragStartEndIndex - deltaBars;
      this.recalculatePriceBounds();
      return true;
    }
    return false;
  }

  public handleMouseUp(): boolean {
    let reRender = false;
    if (this.currentDrawing) {
      this.drawings.push(this.currentDrawing);
      this.currentDrawing = null;
      this.saveDrawings();
      this.activeTool = 'CROSSHAIR';
      reRender = true;
    }
    if (this.isDragging) {
      this.isDragging = false;
      reRender = true;
    }
    return reRender;
  }

  public clearAllDrawings() {
    this.drawings = [];
    this.saveDrawings();
  }

  private saveDrawings() {
    try {
      localStorage.setItem(`OSTRA_DRAWINGS_${this.instrument.symbol}`, JSON.stringify(this.drawings));
    } catch (e) {}
  }

  private loadDrawings() {
    try {
      const raw = localStorage.getItem(`OSTRA_DRAWINGS_${this.instrument.symbol}`);
      if (raw) {
        this.drawings = JSON.parse(raw);
      } else {
        this.drawings = [];
      }
    } catch (e) {
      this.drawings = [];
    }
  }

  // Master Render Pass
  public render(ctx: CanvasRenderingContext2D) {
    const w = this.viewport.canvasWidth;
    const h = this.viewport.canvasHeight;
    const chartAreaWidth = w - this.viewport.paddingRight;
    const subH = this.viewport.subPaneHeight;
    const mainHeight = h - this.viewport.paddingBottom - subH;

    // 1. Background
    ctx.fillStyle = this.colors.bgRoot;
    ctx.fillRect(0, 0, w, h);

    // 2. Gridlines
    this.renderGrid(ctx, chartAreaWidth, mainHeight);

    // 3. Volume
    if (this.indicators.showVolume) {
      this.renderVolume(ctx, chartAreaWidth, mainHeight);
    }

    // 4. Main Chart Series
    if (this.chartStyle === 'CANDLESTICK') {
      this.renderCandles(ctx, chartAreaWidth, mainHeight);
    } else if (this.chartStyle === 'LINE') {
      this.renderLineChart(ctx, chartAreaWidth, mainHeight);
    } else if (this.chartStyle === 'AREA') {
      this.renderAreaChart(ctx, chartAreaWidth, mainHeight);
    } else if (this.chartStyle === 'OHLC_BARS') {
      this.renderOHLCBars(ctx, chartAreaWidth, mainHeight);
    }

    // 5. Technical Overlays
    this.renderOverlays(ctx);

    // 6. Sub-Pane (RSI or MACD)
    if (subH > 0) {
      this.renderSubPane(ctx, chartAreaWidth, mainHeight, subH);
    }

    // 7. Interactive Drawings
    this.renderDrawings(ctx);

    // 8. Scales (X and Y Axes)
    this.renderScales(ctx, chartAreaWidth, mainHeight);

    // 9. Crosshair
    if (this.crosshairX !== null && this.crosshairY !== null) {
      this.renderCrosshair(ctx, chartAreaWidth, mainHeight);
    }

    // 10. Data State Provenance Badge (Disabled in canvas - rendered exclusively in HTML HUD)
    // this.renderDataStateBadge(ctx);
  }

  private renderGrid(ctx: CanvasRenderingContext2D, width: number, height: number) {
    ctx.strokeStyle = this.colors.chartGrid;
    ctx.lineWidth = 1;

    const priceSteps = 6;
    for (let i = 1; i < priceSteps; i++) {
      const y = Math.floor((height / priceSteps) * i) + 0.5;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    const timeSteps = 7;
    for (let i = 1; i < timeSteps; i++) {
      const x = Math.floor((width / timeSteps) * i) + 0.5;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
  }

  // Candlesticks Series
  private renderCandles(ctx: CanvasRenderingContext2D, width: number, height: number) {
    const startIdx = Math.max(0, Math.floor(this.viewport.startIndex));
    const endIdx = Math.min(this.candles.length, Math.ceil(this.viewport.endIndex));
    const barCount = this.viewport.endIndex - this.viewport.startIndex;
    const barWidth = Math.max(2, (width / barCount) * 0.72);

    for (let i = startIdx; i < endIdx; i++) {
      const candle = this.candles[i];
      const x = this.indexToX(i);
      const openY = this.priceToY(candle.open);
      const closeY = this.priceToY(candle.close);
      const highY = this.priceToY(candle.high);
      const lowY = this.priceToY(candle.low);

      const isBullish = candle.close >= candle.open;
      const color = isBullish ? this.colors.colorBullish : this.colors.colorBearish;

      ctx.strokeStyle = color;
      ctx.fillStyle = color;
      ctx.lineWidth = 1;

      // Wick
      ctx.beginPath();
      ctx.moveTo(Math.floor(x) + 0.5, Math.floor(highY));
      ctx.lineTo(Math.floor(x) + 0.5, Math.floor(lowY));
      ctx.stroke();

      // Body
      const bodyTop = Math.min(openY, closeY);
      const bodyHeight = Math.max(1, Math.abs(closeY - openY));
      ctx.fillRect(Math.floor(x - barWidth / 2), Math.floor(bodyTop), Math.floor(barWidth), Math.floor(bodyHeight));
    }
  }

  // Line Chart
  private renderLineChart(ctx: CanvasRenderingContext2D, width: number, height: number) {
    const startIdx = Math.max(0, Math.floor(this.viewport.startIndex));
    const endIdx = Math.min(this.candles.length, Math.ceil(this.viewport.endIndex));

    ctx.strokeStyle = '#F5A623';
    ctx.lineWidth = 2;
    ctx.beginPath();
    let started = false;

    for (let i = startIdx; i < endIdx; i++) {
      const x = this.indexToX(i);
      const y = this.priceToY(this.candles[i].close);
      if (!started) {
        ctx.moveTo(x, y);
        started = true;
      } else {
        ctx.lineTo(x, y);
      }
    }
    ctx.stroke();
  }

  // Area Chart with Gradient
  private renderAreaChart(ctx: CanvasRenderingContext2D, width: number, height: number) {
    const startIdx = Math.max(0, Math.floor(this.viewport.startIndex));
    const endIdx = Math.min(this.candles.length, Math.ceil(this.viewport.endIndex));
    if (endIdx <= startIdx) return;

    const grad = ctx.createLinearGradient(0, 0, 0, height);
    grad.addColorStop(0, 'rgba(245, 166, 35, 0.45)');
    grad.addColorStop(1, 'rgba(245, 166, 35, 0.02)');

    ctx.beginPath();
    ctx.moveTo(this.indexToX(startIdx), height);

    for (let i = startIdx; i < endIdx; i++) {
      const x = this.indexToX(i);
      const y = this.priceToY(this.candles[i].close);
      ctx.lineTo(x, y);
    }

    ctx.lineTo(this.indexToX(endIdx - 1), height);
    ctx.closePath();
    ctx.fillStyle = grad;
    ctx.fill();

    // Top Stroke
    this.renderLineChart(ctx, width, height);
  }

  // OHLC Bars
  private renderOHLCBars(ctx: CanvasRenderingContext2D, width: number, height: number) {
    const startIdx = Math.max(0, Math.floor(this.viewport.startIndex));
    const endIdx = Math.min(this.candles.length, Math.ceil(this.viewport.endIndex));
    const barCount = this.viewport.endIndex - this.viewport.startIndex;
    const tickWidth = Math.max(3, (width / barCount) * 0.35);

    for (let i = startIdx; i < endIdx; i++) {
      const c = this.candles[i];
      const x = Math.floor(this.indexToX(i)) + 0.5;
      const openY = Math.floor(this.priceToY(c.open)) + 0.5;
      const closeY = Math.floor(this.priceToY(c.close)) + 0.5;
      const highY = Math.floor(this.priceToY(c.high));
      const lowY = Math.floor(this.priceToY(c.low));

      const isBull = c.close >= c.open;
      ctx.strokeStyle = isBull ? this.colors.colorBullish : this.colors.colorBearish;
      ctx.lineWidth = 1.5;

      // Spine
      ctx.beginPath();
      ctx.moveTo(x, highY);
      ctx.lineTo(x, lowY);
      ctx.stroke();

      // Left Open Tick
      ctx.beginPath();
      ctx.moveTo(x - tickWidth, openY);
      ctx.lineTo(x, openY);
      ctx.stroke();

      // Right Close Tick
      ctx.beginPath();
      ctx.moveTo(x, closeY);
      ctx.lineTo(x + tickWidth, closeY);
      ctx.stroke();
    }
  }

  // Volume Series
  private renderVolume(ctx: CanvasRenderingContext2D, width: number, height: number) {
    const startIdx = Math.max(0, Math.floor(this.viewport.startIndex));
    const endIdx = Math.min(this.candles.length, Math.ceil(this.viewport.endIndex));
    const barCount = this.viewport.endIndex - this.viewport.startIndex;
    const barWidth = Math.max(1, (width / barCount) * 0.72);

    let maxVol = 0;
    for (let i = startIdx; i < endIdx; i++) {
      if (this.candles[i].volume > maxVol) maxVol = this.candles[i].volume;
    }
    if (maxVol === 0) return;

    const maxVolumeHeight = height * 0.18;

    for (let i = startIdx; i < endIdx; i++) {
      const candle = this.candles[i];
      const x = this.indexToX(i);
      const volHeight = (candle.volume / maxVol) * maxVolumeHeight;
      const isBullish = candle.close >= candle.open;

      ctx.fillStyle = isBullish ? (this.colors.volUp || 'rgba(46, 189, 133, 0.25)') : (this.colors.volDown || 'rgba(240, 91, 104, 0.25)');
      ctx.fillRect(
        Math.floor(x - barWidth / 2),
        Math.floor(height - volHeight),
        Math.floor(barWidth),
        Math.floor(volHeight)
      );
    }
  }

  // Overlays (EMA, SMA, Bollinger, VWAP)
  private renderOverlays(ctx: CanvasRenderingContext2D) {
    if (this.indicators.showEMA20) {
      const vals = TechnicalIndicators.calculateEMA(this.candles, 20);
      this.renderSeriesLine(ctx, vals, '#F5A623', 1.5);
    }
    if (this.indicators.showEMA50) {
      const vals = TechnicalIndicators.calculateEMA(this.candles, 50);
      this.renderSeriesLine(ctx, vals, '#3B82F6', 1.5);
    }
    if (this.indicators.showEMA200) {
      const vals = TechnicalIndicators.calculateEMA(this.candles, 200);
      this.renderSeriesLine(ctx, vals, '#8B5CF6', 1.5);
    }
    if (this.indicators.showSMA20) {
      const vals = TechnicalIndicators.calculateSMA(this.candles, 20);
      this.renderSeriesLine(ctx, vals, '#10B981', 1.5);
    }
    if (this.indicators.showVWAP) {
      const vals = TechnicalIndicators.calculateVWAP(this.candles);
      this.renderSeriesLine(ctx, vals, '#EC4899', 1.5);
    }
    if (this.indicators.showBollingerBands) {
      const bb = TechnicalIndicators.calculateBollingerBands(this.candles, 20, 2.0);
      this.renderSeriesLine(ctx, bb.upper, '#60A5FA', 1.0);
      this.renderSeriesLine(ctx, bb.middle, '#93C5FD', 1.0);
      this.renderSeriesLine(ctx, bb.lower, '#60A5FA', 1.0);
    }
  }

  private renderSeriesLine(ctx: CanvasRenderingContext2D, values: (number | null)[], color: string, width: number) {
    const startIdx = Math.max(0, Math.floor(this.viewport.startIndex));
    const endIdx = Math.min(this.candles.length, Math.ceil(this.viewport.endIndex));

    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.beginPath();
    let started = false;

    for (let i = startIdx; i < endIdx; i++) {
      const val = values[i];
      if (val === null) continue;
      const x = this.indexToX(i);
      const y = this.priceToY(val);
      if (!started) {
        ctx.moveTo(x, y);
        started = true;
      } else {
        ctx.lineTo(x, y);
      }
    }
    ctx.stroke();
  }

  // Sub-Pane for Oscillators (RSI / MACD)
  private renderSubPane(ctx: CanvasRenderingContext2D, width: number, mainHeight: number, subH: number) {
    const paneY = mainHeight;

    // Divider
    ctx.strokeStyle = this.colors.borderHairline;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, paneY + 0.5);
    ctx.lineTo(width, paneY + 0.5);
    ctx.stroke();

    // Background
    ctx.fillStyle = this.colors.bgSecondary;
    ctx.fillRect(0, paneY + 1, width, subH - 1);

    if (this.indicators.showRSI) {
      const rsiVals = TechnicalIndicators.calculateRSI(this.candles, 14);
      // Levels 70 and 30
      const y70 = paneY + subH * 0.30;
      const y30 = paneY + subH * 0.70;

      ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(0, y70);
      ctx.lineTo(width, y70);
      ctx.moveTo(0, y30);
      ctx.lineTo(width, y30);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = this.colors.textSecondary;
      ctx.font = '10px Roboto Mono, monospace';
      ctx.fillText('RSI (14): 70', 8, y70 - 4);
      ctx.fillText('30', 8, y30 + 12);

      // RSI Curve
      const startIdx = Math.max(0, Math.floor(this.viewport.startIndex));
      const endIdx = Math.min(this.candles.length, Math.ceil(this.viewport.endIndex));

      ctx.strokeStyle = '#F5A623';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      let started = false;
      for (let i = startIdx; i < endIdx; i++) {
        const val = rsiVals[i];
        if (val === null) continue;
        const x = this.indexToX(i);
        const y = paneY + subH * (1 - val / 100);
        if (!started) {
          ctx.moveTo(x, y);
          started = true;
        } else {
          ctx.lineTo(x, y);
        }
      }
      ctx.stroke();
    }
  }

  // Interactive Drawings Renderer
  private renderDrawings(ctx: CanvasRenderingContext2D) {
    const allDrawings = [...this.drawings];
    if (this.currentDrawing) allDrawings.push(this.currentDrawing);

    for (const draw of allDrawings) {
      if (draw.points.length < 2) continue;
      const x1 = this.indexToX(draw.points[0].index);
      const y1 = this.priceToY(draw.points[0].price);
      const x2 = this.indexToX(draw.points[1].index);
      const y2 = this.priceToY(draw.points[1].price);

      ctx.strokeStyle = draw.color || '#F5A623';
      ctx.lineWidth = draw.lineWidth || 1.5;

      if (draw.type === 'TRENDLINE') {
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      } else if (draw.type === 'HORIZONTAL_LINE') {
        ctx.beginPath();
        ctx.moveTo(0, y1);
        ctx.lineTo(this.viewport.canvasWidth - this.viewport.paddingRight, y1);
        ctx.stroke();
      } else if (draw.type === 'VERTICAL_LINE') {
        ctx.beginPath();
        ctx.moveTo(x1, 0);
        ctx.lineTo(x1, this.viewport.canvasHeight - this.viewport.paddingBottom);
        ctx.stroke();
      } else if (draw.type === 'RAY') {
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        const dx = x2 - x1;
        const dy = y2 - y1;
        ctx.lineTo(x1 + dx * 20, y1 + dy * 20);
        ctx.stroke();
      } else if (draw.type === 'RECTANGLE') {
        ctx.fillStyle = 'rgba(245, 166, 35, 0.12)';
        const rx = Math.min(x1, x2);
        const ry = Math.min(y1, y2);
        const rw = Math.abs(x2 - x1);
        const rh = Math.abs(y2 - y1);
        ctx.fillRect(rx, ry, rw, rh);
        ctx.strokeRect(rx, ry, rw, rh);
      } else if (draw.type === 'FIBONACCI') {
        const levels = [0, 0.236, 0.382, 0.5, 0.618, 0.786, 1.0];
        const range = draw.points[1].price - draw.points[0].price;
        const leftX = Math.min(x1, x2);
        const rightX = Math.max(x1, x2);

        for (const lvl of levels) {
          const p = draw.points[0].price + range * lvl;
          const ly = this.priceToY(p);
          ctx.strokeStyle = lvl === 0.5 || lvl === 0.618 ? '#F5A623' : 'rgba(255,255,255,0.4)';
          ctx.setLineDash([2, 2]);
          ctx.beginPath();
          ctx.moveTo(leftX, ly);
          ctx.lineTo(rightX, ly);
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.fillStyle = this.colors.textSecondary;
          ctx.font = '9px Roboto Mono, monospace';
          ctx.fillText(`${(lvl * 100).toFixed(1)}% (${p.toFixed(this.instrument.precision)})`, leftX + 4, ly - 3);
        }
      }
    }
  }

  // Scales & Axes Renderer
  private renderScales(ctx: CanvasRenderingContext2D, width: number, height: number) {
    const paddingRight = this.viewport.paddingRight;
    const paddingBottom = this.viewport.paddingBottom;
    const totalH = this.viewport.canvasHeight;

    // Y-Axis Strip
    ctx.fillStyle = this.colors.bgSurface;
    ctx.fillRect(width, 0, paddingRight, totalH);

    // X-Axis Strip
    ctx.fillRect(0, totalH - paddingBottom, width + paddingRight, paddingBottom);

    // Border Dividers
    ctx.strokeStyle = this.colors.borderHairline;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(width + 0.5, 0);
    ctx.lineTo(width + 0.5, totalH);
    ctx.moveTo(0, totalH - paddingBottom + 0.5);
    ctx.lineTo(width + paddingRight, totalH - paddingBottom + 0.5);
    ctx.stroke();

    // Price Ticks on Y-Axis
    ctx.fillStyle = this.colors.textSecondary;
    ctx.font = '10px Roboto Mono, monospace';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';

    const priceSteps = 6;
    for (let i = 0; i <= priceSteps; i++) {
      let y = (height / priceSteps) * i;
      if (i === 0) y = 10;
      if (i === priceSteps) y = height - 10;
      const price = this.yToPrice(y);
      ctx.fillText(price.toFixed(this.instrument.precision), width + 6, y);
    }

    // Time Ticks on X-Axis
    const startIdx = Math.max(0, Math.floor(this.viewport.startIndex));
    const endIdx = Math.min(this.candles.length, Math.ceil(this.viewport.endIndex));
    const barCount = this.viewport.endIndex - this.viewport.startIndex;
    const step = Math.max(1, Math.floor(barCount / 6));

    for (let i = startIdx; i < endIdx; i += step) {
      if (this.candles[i]) {
        const x = this.indexToX(i);
        const date = new Date(this.candles[i].timestamp);
        const timeStr = `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
        ctx.fillText(timeStr, x - 14, totalH - paddingBottom / 2);
      }
    }

    // Last Price Marker on Y-Axis
    if (this.candles.length > 0) {
      const lastCandle = this.candles[this.candles.length - 1];
      const lastClose = lastCandle.close;
      const lastY = this.priceToY(lastClose);
      const isBull = lastCandle.close >= lastCandle.open;
      const badgeColor = isBull ? this.colors.colorBullish : this.colors.colorBearish;

      ctx.strokeStyle = badgeColor;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(0, Math.floor(lastY) + 0.5);
      ctx.lineTo(width, Math.floor(lastY) + 0.5);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = badgeColor;
      ctx.fillRect(width, Math.floor(lastY - 9), paddingRight, 18);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 10px Roboto Mono, monospace';
      ctx.fillText(lastClose.toFixed(this.instrument.precision), width + 6, lastY);
    }
  }

  // Crosshair & Tracking Values
  private renderCrosshair(ctx: CanvasRenderingContext2D, width: number, height: number) {
    if (this.crosshairX === null || this.crosshairY === null) return;
    if (this.crosshairX < 0 || this.crosshairX > width || this.crosshairY < 0 || this.crosshairY > height) return;

    ctx.strokeStyle = this.colors.chartCrosshair;
    ctx.lineWidth = 1;
    ctx.setLineDash([4, 4]);

    ctx.beginPath();
    ctx.moveTo(Math.floor(this.crosshairX) + 0.5, 0);
    ctx.lineTo(Math.floor(this.crosshairX) + 0.5, height);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, Math.floor(this.crosshairY) + 0.5);
    ctx.lineTo(width, Math.floor(this.crosshairY) + 0.5);
    ctx.stroke();
    ctx.setLineDash([]);

    // Y-Axis Crosshair Tag
    const hoverPrice = this.yToPrice(this.crosshairY);
    ctx.fillStyle = this.colors.bgElevated;
    ctx.fillRect(width, Math.floor(this.crosshairY - 9), this.viewport.paddingRight, 18);
    ctx.strokeStyle = this.colors.borderHairline;
    ctx.strokeRect(width, Math.floor(this.crosshairY - 9), this.viewport.paddingRight, 18);

    ctx.fillStyle = this.colors.textPrimary;
    ctx.font = 'bold 10px Roboto Mono, monospace';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(hoverPrice.toFixed(this.instrument.precision), width + 6, this.crosshairY);

    // X-Axis Crosshair Tag
    const hoverIdx = Math.round(this.xToIndex(this.crosshairX));
    if (hoverIdx >= 0 && hoverIdx < this.candles.length) {
      const dt = new Date(this.candles[hoverIdx].timestamp);
      const timeStr = dt.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
      ctx.fillStyle = this.colors.bgElevated;
      ctx.fillRect(this.crosshairX - 35, this.viewport.canvasHeight - this.viewport.paddingBottom, 70, 18);
      ctx.strokeRect(this.crosshairX - 35, this.viewport.canvasHeight - this.viewport.paddingBottom, 70, 18);
      ctx.fillStyle = this.colors.textPrimary;
      ctx.fillText(timeStr, this.crosshairX - 28, this.viewport.canvasHeight - this.viewport.paddingBottom / 2);
    }
  }

  // Top-Right Data State & Source Badge
  private renderDataStateBadge(ctx: CanvasRenderingContext2D) {
    const badgeX = this.viewport.canvasWidth - this.viewport.paddingRight - 16;
    const badgeY = 16;

    let badgeColor = '#22C98B'; // Green for LIVE
    if (this.dataState === 'SIMULATED') badgeColor = '#F5A623'; // Amber for SIMULATED
    if (this.dataState === 'UNAVAILABLE') badgeColor = '#F05B68'; // Red for UNAVAILABLE
    if (this.dataState === 'CLOSED') badgeColor = '#929AAA'; // Muted for CLOSED

    const text = `${this.dataState} (${this.providerSource})`;
    ctx.font = 'bold 10px Roboto Mono, monospace';
    const textWidth = ctx.measureText(text).width;

    ctx.fillStyle = this.isDarkTheme ? 'rgba(20, 20, 22, 0.88)' : 'rgba(255, 255, 255, 0.92)';
    ctx.fillRect(badgeX - textWidth - 18, badgeY, textWidth + 18, 22);
    ctx.strokeStyle = badgeColor;
    ctx.lineWidth = 1;
    ctx.strokeRect(badgeX - textWidth - 18, badgeY, textWidth + 18, 22);

    ctx.fillStyle = badgeColor;
    ctx.beginPath();
    ctx.arc(badgeX - textWidth - 9, badgeY + 11, 3.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = this.colors.textPrimary;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, badgeX - textWidth, badgeY + 11);
  }
}
