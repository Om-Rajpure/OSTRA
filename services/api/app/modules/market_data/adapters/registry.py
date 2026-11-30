from typing import Dict
from .base import BaseMarketDataAdapter
from .binance import BinanceAdapter
from .bybit import BybitAdapter
from .biquote import BiQuoteAdapter
from .fyers import FyersAdapter
from .alpaca import AlpacaAdapter
from .dukascopy import DukascopyNodeAdapter

class MarketDataAdapterRegistry:
    """
    Universal Provider Router.
    Routes incoming instrument symbols to their designated research/testing adapter.
    """

    def __init__(self):
        self.binance = BinanceAdapter()
        self.bybit = BybitAdapter()
        self.biquote = BiQuoteAdapter()
        self.fyers = FyersAdapter()
        self.alpaca = AlpacaAdapter()
        self.dukascopy = DukascopyNodeAdapter()

    def get_adapter_for_symbol(self, symbol: str) -> BaseMarketDataAdapter:
        norm = symbol.upper().replace(" ", "").replace("/", "")
        
        # US Equities -> Alpaca IEX
        if any(u in norm for u in ["AAPL", "NVDA", "MSFT", "TSLA", "AMZN", "GOOGL"]):
            return self.alpaca
            
        # Crypto -> Binance by default
        if any(c in norm for c in ["BTC", "ETH", "SOL"]):
            return self.binance
            
        # Forex & Gold -> BiQuote
        if any(f in norm for f in ["XAUUSD", "GOLD", "EURUSD", "GBPUSD", "USDINR"]):
            return self.biquote
            
        # Indian NSE/BSE -> FYERS
        if any(i in norm for i in ["NIFTY", "BANKNIFTY", "RELIANCE", "TCS", "INFY", "SENSEX"]):
            return self.fyers
            
        # Fallback to Binance
        return self.binance

market_data_registry = MarketDataAdapterRegistry()
