from typing import List, Optional
from packages.contracts.models import Instrument, AssetClass, SessionState, VolumeSemantics

CANONICAL_INSTRUMENTS: dict[str, Instrument] = {
    "XAUUSD": Instrument(
        instrument_id="OANDA:XAUUSD",
        symbol="XAUUSD",
        display_name="Gold Spot / U.S. Dollar",
        asset_class=AssetClass.COMMODITY,
        venue="OANDA",
        country="GLOBAL",
        currency="USD",
        tick_size=0.001,
        precision=3,
        contract_size=100.0,
        timezone="America/New_York",
        session_state=SessionState.LIVE,
        volume_semantics=VolumeSemantics.TICK_VOLUME_OTC,
        is_tradable=True,
    ),
    "BTCUSD": Instrument(
        instrument_id="BINANCE:BTCUSDT",
        symbol="BTCUSD",
        display_name="Bitcoin / Tether USD",
        asset_class=AssetClass.CRYPTO,
        venue="BINANCE",
        country="GLOBAL",
        currency="USD",
        tick_size=0.01,
        precision=2,
        contract_size=1.0,
        timezone="UTC",
        session_state=SessionState.LIVE_24_7,
        volume_semantics=VolumeSemantics.REAL_TRADED_VOLUME,
        is_tradable=True,
    ),
    "ETHUSD": Instrument(
        instrument_id="BINANCE:ETHUSDT",
        symbol="ETHUSD",
        display_name="Ethereum / Tether USD",
        asset_class=AssetClass.CRYPTO,
        venue="BINANCE",
        country="GLOBAL",
        currency="USD",
        tick_size=0.01,
        precision=2,
        contract_size=1.0,
        timezone="UTC",
        session_state=SessionState.LIVE_24_7,
        volume_semantics=VolumeSemantics.REAL_TRADED_VOLUME,
        is_tradable=True,
    ),
    "SOLUSD": Instrument(
        instrument_id="BINANCE:SOLUSDT",
        symbol="SOLUSD",
        display_name="Solana / Tether USD",
        asset_class=AssetClass.CRYPTO,
        venue="BINANCE",
        country="GLOBAL",
        currency="USD",
        tick_size=0.001,
        precision=3,
        contract_size=1.0,
        timezone="UTC",
        session_state=SessionState.LIVE_24_7,
        volume_semantics=VolumeSemantics.REAL_TRADED_VOLUME,
        is_tradable=True,
    ),
    "NIFTY50": Instrument(
        instrument_id="NSE:NIFTY50",
        symbol="NIFTY 50",
        display_name="NIFTY 50 Benchmark Index",
        asset_class=AssetClass.INDEX,
        venue="NSE",
        country="IN",
        currency="INR",
        tick_size=0.05,
        precision=2,
        contract_size=1.0,
        timezone="Asia/Kolkata",
        session_state=SessionState.LIVE,
        volume_semantics=VolumeSemantics.REAL_TRADED_VOLUME,
        is_tradable=False,  # Spot index is non-tradable
    ),
    "RELIANCE": Instrument(
        instrument_id="NSE:RELIANCE",
        symbol="RELIANCE",
        display_name="Reliance Industries Ltd",
        asset_class=AssetClass.EQUITY,
        venue="NSE",
        country="IN",
        currency="INR",
        tick_size=0.05,
        precision=2,
        contract_size=1.0,
        timezone="Asia/Kolkata",
        session_state=SessionState.LIVE,
        volume_semantics=VolumeSemantics.REAL_TRADED_VOLUME,
        is_tradable=True,
    ),
    "AAPL": Instrument(
        instrument_id="NASDAQ:AAPL",
        symbol="AAPL",
        display_name="Apple Inc.",
        asset_class=AssetClass.EQUITY,
        venue="NASDAQ",
        country="US",
        currency="USD",
        tick_size=0.01,
        precision=2,
        contract_size=1.0,
        timezone="America/New_York",
        session_state=SessionState.CLOSED,
        volume_semantics=VolumeSemantics.REAL_TRADED_VOLUME,
        is_tradable=True,
    ),
    "NVDA": Instrument(
        instrument_id="NASDAQ:NVDA",
        symbol="NVDA",
        display_name="NVIDIA Corporation",
        asset_class=AssetClass.EQUITY,
        venue="NASDAQ",
        country="US",
        currency="USD",
        tick_size=0.01,
        precision=2,
        contract_size=1.0,
        timezone="America/New_York",
        session_state=SessionState.CLOSED,
        volume_semantics=VolumeSemantics.REAL_TRADED_VOLUME,
        is_tradable=True,
    ),
    "EURUSD": Instrument(
        instrument_id="OANDA:EURUSD",
        symbol="EURUSD",
        display_name="Euro / U.S. Dollar",
        asset_class=AssetClass.FOREX,
        venue="OANDA",
        country="GLOBAL",
        currency="USD",
        tick_size=0.00001,
        precision=5,
        contract_size=100000.0,
        timezone="America/New_York",
        session_state=SessionState.INDICATIVE_OTC,
        volume_semantics=VolumeSemantics.TICK_VOLUME_OTC,
        is_tradable=True,
    ),
    "CRUDEOIL": Instrument(
        instrument_id="NYMEX:CRUDEOIL",
        symbol="CRUDEOIL",
        display_name="Crude Oil WTI Futures",
        asset_class=AssetClass.COMMODITY,
        venue="NYMEX",
        country="US",
        currency="USD",
        tick_size=0.01,
        precision=2,
        contract_size=1000.0,
        timezone="America/New_York",
        session_state=SessionState.LIVE,
        volume_semantics=VolumeSemantics.REAL_TRADED_VOLUME,
        is_tradable=True,
    ),
}

def get_instrument_by_symbol(symbol: str) -> Optional[Instrument]:
    norm = symbol.upper().replace(" ", "").replace("/", "")
    if norm in CANONICAL_INSTRUMENTS:
        return CANONICAL_INSTRUMENTS[norm]
    for inst in CANONICAL_INSTRUMENTS.values():
        if inst.instrument_id.upper().replace("/", "") == norm or inst.symbol.upper().replace(" ", "") == norm:
            return inst
        if ":" in inst.instrument_id:
            raw_id = inst.instrument_id.split(":")[-1].upper()
            if raw_id == norm:
                return inst
    if norm.endswith("USDT"):
        alt = norm[:-4] + "USD"
        if alt in CANONICAL_INSTRUMENTS:
            return CANONICAL_INSTRUMENTS[alt]
    if ":" in norm:
        suffix = norm.split(":")[-1]
        if suffix in CANONICAL_INSTRUMENTS:
            return CANONICAL_INSTRUMENTS[suffix]
        if suffix.endswith("USDT"):
            alt = suffix[:-4] + "USD"
            if alt in CANONICAL_INSTRUMENTS:
                return CANONICAL_INSTRUMENTS[alt]
    return None

def list_all_instruments() -> List[Instrument]:
    return list(CANONICAL_INSTRUMENTS.values())
