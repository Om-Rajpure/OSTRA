import math
from typing import List, Tuple, Dict, Any

def calculate_sma(closes: List[float], period: int = 20) -> List[float]:
    """Calculates Simple Moving Average (SMA)."""
    sma = []
    for i in range(len(closes)):
        if i < period - 1:
            sma.append(float('nan'))
        else:
            window = closes[i - period + 1 : i + 1]
            sma.append(sum(window) / period)
    return sma

def calculate_ema(closes: List[float], period: int = 20) -> List[float]:
    """Calculates Exponential Moving Average (EMA)."""
    ema = []
    alpha = 2.0 / (period + 1.0)
    for i, c in enumerate(closes):
        if i < period - 1:
            ema.append(float('nan'))
        elif i == period - 1:
            seed = sum(closes[:period]) / period
            ema.append(seed)
        else:
            prev = ema[-1]
            val = alpha * c + (1.0 - alpha) * prev
            ema.append(val)
    return ema

def calculate_rsi(closes: List[float], period: int = 14) -> List[float]:
    """
    Calculates Relative Strength Index (RSI) using J. Welles Wilder's Smoothing (RMA).
    Matches TradingView / Bloomberg benchmark convention.
    """
    n = len(closes)
    if n <= period:
        return [float('nan')] * n

    rsi = [float('nan')] * n
    gains = [0.0] * n
    losses = [0.0] * n

    for i in range(1, n):
        delta = closes[i] - closes[i - 1]
        if delta > 0:
            gains[i] = delta
        else:
            losses[i] = -delta

    avg_gain = sum(gains[1:period+1]) / period
    avg_loss = sum(losses[1:period+1]) / period

    if avg_loss == 0:
        rsi[period] = 100.0
    else:
        rs = avg_gain / avg_loss
        rsi[period] = 100.0 - (100.0 / (1.0 + rs))

    for i in range(period + 1, n):
        avg_gain = (avg_gain * (period - 1) + gains[i]) / period
        avg_loss = (avg_loss * (period - 1) + losses[i]) / period

        if avg_loss == 0:
            rsi[i] = 100.0
        else:
            rs = avg_gain / avg_loss
            rsi[i] = 100.0 - (100.0 / (1.0 + rs))

    return rsi

def calculate_macd(closes: List[float], fast: int = 12, slow: int = 26, signal: int = 9) -> Dict[str, List[float]]:
    """Calculates MACD Line, Signal Line, and Histogram."""
    fast_ema = calculate_ema(closes, fast)
    slow_ema = calculate_ema(closes, slow)

    macd_line = []
    for f, s in zip(fast_ema, slow_ema):
        if math.isnan(f) or math.isnan(s):
            macd_line.append(float('nan'))
        else:
            macd_line.append(f - s)

    first_valid = 0
    while first_valid < len(macd_line) and math.isnan(macd_line[first_valid]):
        first_valid += 1

    valid_macd = macd_line[first_valid:]
    valid_signal = calculate_ema(valid_macd, signal)

    signal_line = [float('nan')] * first_valid + valid_signal
    histogram = []
    for m, s in zip(macd_line, signal_line):
        if math.isnan(m) or math.isnan(s):
            histogram.append(float('nan'))
        else:
            histogram.append(m - s)

    return {"macd": macd_line, "signal": signal_line, "histogram": histogram}

def calculate_bollinger_bands(closes: List[float], period: int = 20, k: float = 2.0) -> Dict[str, List[float]]:
    """Calculates Middle Band (20 SMA), Upper Band, and Lower Band."""
    sma = calculate_sma(closes, period)
    upper = []
    lower = []

    for i in range(len(closes)):
        if i < period - 1:
            upper.append(float('nan'))
            lower.append(float('nan'))
        else:
            window = closes[i - period + 1 : i + 1]
            mean = sma[i]
            variance = sum((x - mean) ** 2 for x in window) / period
            std_dev = math.sqrt(variance)
            upper.append(mean + (k * std_dev))
            lower.append(mean - (k * std_dev))

    return {"middle": sma, "upper": upper, "lower": lower}

def calculate_atr(highs: List[float], lows: List[float], closes: List[float], period: int = 14) -> List[float]:
    """Calculates Average True Range (ATR) using Wilder's smoothing."""
    n = len(closes)
    tr = [0.0] * n
    for i in range(n):
        if i == 0:
            tr[i] = highs[i] - lows[i]
        else:
            h = highs[i]
            l = lows[i]
            c_prev = closes[i - 1]
            tr[i] = max(h - l, abs(h - c_prev), abs(l - c_prev))

    atr = [float('nan')] * n
    if n <= period:
        return atr

    atr[period - 1] = sum(tr[:period]) / period
    for i in range(period, n):
        atr[i] = (atr[i - 1] * (period - 1) + tr[i]) / period

    return atr

def calculate_vwap(highs: List[float], lows: List[float], closes: List[float], volumes: List[float]) -> List[float]:
    """Calculates Volume Weighted Average Price (VWAP)."""
    vwap = []
    cum_pv = 0.0
    cum_vol = 0.0

    for h, l, c, v in zip(highs, lows, closes, volumes):
        typical_price = (h + l + c) / 3.0
        cum_pv += typical_price * v
        cum_vol += v
        if cum_vol == 0:
            vwap.append(typical_price)
        else:
            vwap.append(cum_pv / cum_vol)

    return vwap
