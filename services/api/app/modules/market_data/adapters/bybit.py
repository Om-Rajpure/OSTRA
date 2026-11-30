import httpx
from typing import List, Optional
from packages.contracts.models import Candle, Quote, SessionState
from .base import BaseMarketDataAdapter

class BybitAdapter(BaseMarketDataAdapter):
    """
    Bybit v5 Market Data Adapter (Testing & Comparison).
    Uses public REST and WebSocket endpoints for Spot and Linear futures.
    No API key required for public market data.
    """

    BASE_URL = "https://api.bybit.com/v5/market"

    @property
    def provider_name(self) -> str:
        return "BYBIT"

    @property
    def is_production_approved(self) -> bool:
        return False  # Testing integration.

    def map_symbol(self, canonical_symbol: str) -> str:
        norm = canonical_symbol.upper().replace(" ", "").replace("/", "")
        if ":" in norm:
            norm = norm.split(":")[-1]
        if norm in ["BTCUSD", "BTCUSDT", "BTC"]:
            return "BTCUSDT"
        if norm in ["ETHUSD", "ETHUSDT", "ETH"]:
            return "ETHUSDT"
        if norm in ["SOLUSD", "SOLUSDT", "SOL"]:
            return "SOLUSDT"
        return norm

    def map_timeframe(self, tf: str) -> str:
        # Bybit v5 interval: 1, 3, 5, 15, 30, 60, 120, 240, 360, 720, D, M, W
        mapping = {
            "1m": "1", "5m": "5", "15m": "15",
            "1h": "60", "4h": "240",
            "1D": "D", "D": "D", "1W": "W", "W": "W"
        }
        return mapping.get(tf, "1")

    async def fetch_historical_candles(
        self,
        symbol: str,
        timeframe: str = "1m",
        limit: int = 60,
        start_time: Optional[int] = None,
        end_time: Optional[int] = None
    ) -> List[Candle]:
        bybit_symbol = self.map_symbol(symbol)
        interval = self.map_timeframe(timeframe)
        params = {
            "category": "spot",
            "symbol": bybit_symbol,
            "interval": interval,
            "limit": min(limit, 200)
        }
        if start_time: params["start"] = start_time
        if end_time: params["end"] = end_time

        async with httpx.AsyncClient(timeout=10.0) as client:
            resp = await client.get(f"{self.BASE_URL}/kline", params=params)
            resp.raise_for_status()
            data = resp.json()

        raw_list = data.get("result", {}).get("list", [])
        # Bybit returns klines in reverse chronological order (newest first).
        # We reverse it to chronological order [oldest ... newest].
        raw_list.reverse()

        candles: List[Candle] = []
        for i, bar in enumerate(raw_list):
            # Bybit v5 format: [startTime, openPrice, highPrice, lowPrice, closePrice, volume, turnover]
            candles.append(Candle(
                timestamp=int(bar[0]),
                open=float(bar[1]),
                high=float(bar[2]),
                low=float(bar[3]),
                close=float(bar[4]),
                volume=float(bar[5]),
                is_final=(i < len(raw_list) - 1)
            ))
        return candles

    async def get_live_quote(self, symbol: str) -> Optional[Quote]:
        bybit_symbol = self.map_symbol(symbol)
        async with httpx.AsyncClient(timeout=5.0) as client:
            resp = await client.get(f"{self.BASE_URL}/tickers", params={"category": "spot", "symbol": bybit_symbol})
            if resp.status_code != 200:
                return None
            data = resp.json()

        item = data.get("result", {}).get("list", [{}])[0]
        if not item: return None

        return Quote(
            instrument_id=f"BYBIT:{bybit_symbol}",
            bid=float(item.get("bid1Price", 0.0)),
            ask=float(item.get("ask1Price", 0.0)),
            last=float(item.get("lastPrice", 0.0)),
            volume=float(item.get("volume24h", 0.0)),
            timestamp=int(data.get("time", 0)),
            change=float(item.get("price24hPcnt", 0.0)) * float(item.get("lastPrice", 0.0)),
            change_percent=float(item.get("price24hPcnt", 0.0)) * 100.0,
            session_state=SessionState.LIVE_24_7
        )
