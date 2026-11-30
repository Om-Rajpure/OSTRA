from typing import List, Optional
from packages.contracts.models import Candle
from .base import BaseMarketDataAdapter

class DukascopyNodeAdapter(BaseMarketDataAdapter):
    """
    Dukascopy Node Historical Research Adapter.
    
    CRITICAL ARCHITECTURAL GUARDRAIL:
    - RESEARCH ONLY; STRICTLY PROHIBITED FOR PRODUCTION.
    - Operates as a research tool for historical tick dataset extraction.
    - Violates Dukascopy Bank SA commercial redistribution terms.
    - Prone to Cloudflare WAF HTTP 403 blocks.
    """

    @property
    def provider_name(self) -> str:
        return "DUKASCOPY_NODE_RESEARCH_ONLY"

    @property
    def is_production_approved(self) -> bool:
        return False  # Non-production research tool only.

    def map_symbol(self, canonical_symbol: str) -> str:
        return canonical_symbol.lower().replace("/", "")

    async def fetch_historical_candles(
        self,
        symbol: str,
        timeframe: str = "1m",
        limit: int = 60,
        start_time: Optional[int] = None,
        end_time: Optional[int] = None
    ) -> List[Candle]:
        raise PermissionError(
            "DukascopyNodeAdapter is locked for research and historical backtesting studies only. "
            "It is strictly prohibited from serving runtime live chart requests."
        )

    async def get_live_quote(self, symbol: str):
        raise PermissionError("DukascopyNodeAdapter does not support live streaming quotes.")
