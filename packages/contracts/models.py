from enum import Enum
from typing import Optional, List
from pydantic import BaseModel, Field

class AssetClass(str, Enum):
    EQUITY = "EQUITY"
    INDEX = "INDEX"
    CRYPTO = "CRYPTO"
    FOREX = "FOREX"
    COMMODITY = "COMMODITY"

class SessionState(str, Enum):
    LIVE = "LIVE"
    PRE_MARKET = "PRE_MARKET"
    POST_MARKET = "POST_MARKET"
    CLOSED = "CLOSED"
    LIVE_24_7 = "LIVE_24_7"
    INDICATIVE_OTC = "INDICATIVE_OTC"

class VolumeSemantics(str, Enum):
    REAL_TRADED_VOLUME = "REAL_TRADED_VOLUME"
    TICK_VOLUME_OTC = "TICK_VOLUME_OTC"

class Instrument(BaseModel):
    instrument_id: str = Field(..., description="Canonical ID, e.g. NSE:RELIANCE, BINANCE:BTCUSDT")
    symbol: str = Field(..., description="Ticker code, e.g. RELIANCE, BTCUSDT")
    display_name: str = Field(..., description="Full descriptive name")
    asset_class: AssetClass
    venue: str = Field(..., description="Exchange or liquidity venue, e.g. NSE, NASDAQ, BINANCE, OANDA")
    country: str = Field(default="GLOBAL", description="Country code, e.g. IN, US, GLOBAL")
    currency: str = Field(default="USD", description="Currency symbol")
    tick_size: float = Field(default=0.01, description="Minimum price movement")
    precision: int = Field(default=2, description="Decimal places for price formatting")
    contract_size: float = Field(default=1.0, description="Multiplier for derivatives / F&O / lot size")
    timezone: str = Field(default="UTC", description="IANA timezone, e.g. Asia/Kolkata, America/New_York")
    session_state: SessionState = Field(default=SessionState.CLOSED)
    volume_semantics: VolumeSemantics = Field(default=VolumeSemantics.REAL_TRADED_VOLUME)
    is_tradable: bool = Field(default=True, description="False for spot indices like NIFTY 50")

class Candle(BaseModel):
    timestamp: int = Field(..., description="UTC epoch milliseconds for bucket start")
    open: float
    high: float
    low: float
    close: float
    volume: float
    is_final: bool = Field(default=False, description="True when the timeframe interval is finalized")

class Quote(BaseModel):
    instrument_id: str
    bid: float
    ask: float
    last: float
    volume: float
    timestamp: int
    change: float
    change_percent: float
    session_state: SessionState

class OrderSide(str, Enum):
    BUY = "BUY"
    SELL = "SELL"

class OrderType(str, Enum):
    MARKET = "MARKET"
    LIMIT = "LIMIT"
    STOP_LOSS = "STOP_LOSS"
    TAKE_PROFIT = "TAKE_PROFIT"

class OrderStatus(str, Enum):
    PENDING = "PENDING"
    FILLED = "FILLED"
    CANCELLED = "CANCELLED"
    REJECTED = "REJECTED"

class PaperOrder(BaseModel):
    order_id: str
    user_id: str
    wallet_currency: str = Field(default="INR", description="INR or USD")
    instrument_id: str
    side: OrderSide
    order_type: OrderType
    quantity: float
    limit_price: Optional[float] = None
    stop_price: Optional[float] = None
    fill_price: Optional[float] = None
    status: OrderStatus = OrderStatus.PENDING
    created_at: int
    filled_at: Optional[int] = None
    rejection_reason: Optional[str] = None

class PaperPosition(BaseModel):
    position_id: str
    user_id: str
    instrument_id: str
    wallet_currency: str
    side: OrderSide
    quantity: float
    avg_entry_price: float
    current_price: float
    unrealized_pnl: float
    realized_pnl: float
    margin_used: float

class DrawingPoint(BaseModel):
    timestamp: int
    price: float

class DrawingObject(BaseModel):
    id: str
    tool_type: str
    points: List[DrawingPoint]
    stroke_color: str = "#F5A623"
    stroke_width: float = 1.5
    fill_color: Optional[str] = None
    is_locked: bool = False
