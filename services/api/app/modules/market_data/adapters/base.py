from abc import ABC, abstractmethod
from typing import List, Optional, Callable
from packages.contracts.models import Candle, Quote

class BaseMarketDataAdapter(ABC):
    """
    Canonical Provider-Independent Adapter Interface for OSTRA.
    Every external data source must implement this contract to guarantee that
    provider-specific quirks never leak into the chart engine or trading ledger.
    """

    @property
    @abstractmethod
    def provider_name(self) -> str:
        """Name of the market data provider (e.g. FYERS, BINANCE, BYBIT, BIQUOTE)."""
        pass

    @property
    @abstractmethod
    def is_production_approved(self) -> bool:
        """True if licensed for commercial production; False for testing / research."""
        pass

    @abstractmethod
    async def fetch_historical_candles(
        self,
        symbol: str,
        timeframe: str = "1m",
        limit: int = 60,
        start_time: Optional[int] = None,
        end_time: Optional[int] = None
    ) -> List[Candle]:
        """Fetches and normalizes historical OHLCV bars into OSTRA canonical Candle objects."""
        pass

    @abstractmethod
    async def get_live_quote(self, symbol: str) -> Optional[Quote]:
        """Fetches the latest Level 1 quote snapshot."""
        pass

    @abstractmethod
    def map_symbol(self, canonical_symbol: str) -> str:
        """Translates canonical OSTRA symbol (e.g. BTCUSD) to provider ticker (e.g. BTCUSDT)."""
        pass
