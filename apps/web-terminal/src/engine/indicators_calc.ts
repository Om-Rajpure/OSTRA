import { Candle } from '../../../../packages/contracts/types';

export interface IndicatorResult {
  timestamps: number[];
  values: (number | null)[];
}

export interface BollingerBandsResult {
  timestamps: number[];
  upper: (number | null)[];
  middle: (number | null)[];
  lower: (number | null)[];
}

export interface MACDResult {
  timestamps: number[];
  macd: (number | null)[];
  signal: (number | null)[];
  histogram: (number | null)[];
}

export class TechnicalIndicators {
  /**
   * Simple Moving Average (SMA)
   */
  public static calculateSMA(candles: Candle[], period: number): (number | null)[] {
    const result: (number | null)[] = new Array(candles.length).fill(null);
    if (candles.length < period) return result;

    let sum = 0;
    for (let i = 0; i < period; i++) {
      sum += candles[i].close;
    }
    result[period - 1] = sum / period;

    for (let i = period; i < candles.length; i++) {
      sum += candles[i].close - candles[i - period].close;
      result[i] = sum / period;
    }
    return result;
  }

  /**
   * Exponential Moving Average (EMA)
   */
  public static calculateEMA(candles: Candle[], period: number): (number | null)[] {
    const result: (number | null)[] = new Array(candles.length).fill(null);
    if (candles.length < period) return result;

    const alpha = 2.0 / (period + 1.0);
    // Initial SMA
    let sum = 0;
    for (let i = 0; i < period; i++) {
      sum += candles[i].close;
    }
    let prev = sum / period;
    result[period - 1] = prev;

    for (let i = period; i < candles.length; i++) {
      prev = alpha * candles[i].close + (1.0 - alpha) * prev;
      result[i] = prev;
    }
    return result;
  }

  /**
   * Wilder's Relative Strength Index (RSI)
   * Uses true Wilder RMA exponential smoothing (matching TradingView)
   */
  public static calculateRSI(candles: Candle[], period: number = 14): (number | null)[] {
    const result: (number | null)[] = new Array(candles.length).fill(null);
    if (candles.length <= period) return result;

    const deltas: number[] = [];
    for (let i = 1; i < candles.length; i++) {
      deltas.push(candles[i].close - candles[i - 1].close);
    }

    let avgGain = 0;
    let avgLoss = 0;
    for (let i = 0; i < period; i++) {
      const d = deltas[i];
      if (d > 0) avgGain += d;
      else avgLoss += Math.abs(d);
    }
    avgGain /= period;
    avgLoss /= period;

    result[period] = avgLoss === 0 ? 100 : 100 - (100 / (1 + avgGain / avgLoss));

    for (let i = period; i < deltas.length; i++) {
      const d = deltas[i];
      const gain = d > 0 ? d : 0;
      const loss = d < 0 ? Math.abs(d) : 0;

      avgGain = (avgGain * (period - 1) + gain) / period;
      avgLoss = (avgLoss * (period - 1) + loss) / period;

      if (avgLoss === 0) {
        result[i + 1] = 100;
      } else {
        const rs = avgGain / avgLoss;
        result[i + 1] = 100 - (100 / (1 + rs));
      }
    }
    return result;
  }

  /**
   * Bollinger Bands (SMA + 2 StdDev)
   */
  public static calculateBollingerBands(candles: Candle[], period: number = 20, stdMultiplier: number = 2.0): BollingerBandsResult {
    const n = candles.length;
    const middle = this.calculateSMA(candles, period);
    const upper: (number | null)[] = new Array(n).fill(null);
    const lower: (number | null)[] = new Array(n).fill(null);
    const timestamps = candles.map(c => c.timestamp);

    for (let i = period - 1; i < n; i++) {
      const mid = middle[i]!;
      let varianceSum = 0;
      for (let j = i - period + 1; j <= i; j++) {
        varianceSum += Math.pow(candles[j].close - mid, 2);
      }
      const stdDev = Math.sqrt(varianceSum / period);
      upper[i] = mid + stdMultiplier * stdDev;
      lower[i] = mid - stdMultiplier * stdDev;
    }

    return { timestamps, upper, middle, lower };
  }

  /**
   * Moving Average Convergence Divergence (MACD 12, 26, 9)
   */
  public static calculateMACD(
    candles: Candle[],
    fastPeriod: number = 12,
    slowPeriod: number = 26,
    signalPeriod: number = 9
  ): MACDResult {
    const n = candles.length;
    const timestamps = candles.map(c => c.timestamp);
    const fastEMA = this.calculateEMA(candles, fastPeriod);
    const slowEMA = this.calculateEMA(candles, slowPeriod);

    const macdLine: (number | null)[] = new Array(n).fill(null);
    for (let i = 0; i < n; i++) {
      if (fastEMA[i] !== null && slowEMA[i] !== null) {
        macdLine[i] = fastEMA[i]! - slowEMA[i]!;
      }
    }

    // Signal Line is 9-EMA of MACD line
    const signalLine: (number | null)[] = new Array(n).fill(null);
    const histogram: (number | null)[] = new Array(n).fill(null);

    // Find first valid index of macdLine
    let firstValid = -1;
    for (let i = 0; i < n; i++) {
      if (macdLine[i] !== null) {
        firstValid = i;
        break;
      }
    }

    if (firstValid !== -1 && n - firstValid >= signalPeriod) {
      const alpha = 2.0 / (signalPeriod + 1.0);
      let sum = 0;
      for (let i = firstValid; i < firstValid + signalPeriod; i++) {
        sum += macdLine[i]!;
      }
      let prevSignal = sum / signalPeriod;
      signalLine[firstValid + signalPeriod - 1] = prevSignal;
      histogram[firstValid + signalPeriod - 1] = macdLine[firstValid + signalPeriod - 1]! - prevSignal;

      for (let i = firstValid + signalPeriod; i < n; i++) {
        prevSignal = alpha * macdLine[i]! + (1.0 - alpha) * prevSignal;
        signalLine[i] = prevSignal;
        histogram[i] = macdLine[i]! - prevSignal;
      }
    }

    return { timestamps, macd: macdLine, signal: signalLine, histogram };
  }

  /**
   * Intraday Volume-Weighted Average Price (VWAP)
   */
  public static calculateVWAP(candles: Candle[]): (number | null)[] {
    const result: (number | null)[] = new Array(candles.length).fill(null);
    let cumulativeTypicalVol = 0;
    let cumulativeVol = 0;

    for (let i = 0; i < candles.length; i++) {
      const c = candles[i];
      const typicalPrice = (c.high + c.low + c.close) / 3.0;
      cumulativeTypicalVol += typicalPrice * c.volume;
      cumulativeVol += c.volume;

      result[i] = cumulativeVol > 0 ? cumulativeTypicalVol / cumulativeVol : c.close;
    }
    return result;
  }

  /**
   * Average True Range (ATR 14)
   */
  public static calculateATR(candles: Candle[], period: number = 14): (number | null)[] {
    const result: (number | null)[] = new Array(candles.length).fill(null);
    if (candles.length <= period) return result;

    const tr: number[] = [candles[0].high - candles[0].low];
    for (let i = 1; i < candles.length; i++) {
      const h = candles[i].high;
      const l = candles[i].low;
      const prevC = candles[i - 1].close;
      tr.push(Math.max(h - l, Math.abs(h - prevC), Math.abs(l - prevC)));
    }

    let sum = 0;
    for (let i = 0; i < period; i++) sum += tr[i];
    let prevATR = sum / period;
    result[period - 1] = prevATR;

    for (let i = period; i < candles.length; i++) {
      prevATR = (prevATR * (period - 1) + tr[i]) / period;
      result[i] = prevATR;
    }
    return result;
  }
}
