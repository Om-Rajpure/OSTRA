export type AssetClass = "EQUITY" | "INDEX" | "CRYPTO" | "FOREX" | "COMMODITY";

export type SessionState = 
  | "LIVE" 
  | "PRE_MARKET" 
  | "POST_MARKET" 
  | "CLOSED" 
  | "LIVE_24_7" 
  | "INDICATIVE_OTC";

export type VolumeSemantics = "REAL_TRADED_VOLUME" | "TICK_VOLUME_OTC";

export interface Instrument {
  instrument_id: string;
  symbol: string;
  display_name: string;
  asset_class: AssetClass;
  venue: string;
  country: string;
  currency: string;
  tick_size: number;
  precision: number;
  contract_size: number;
  timezone: string;
  session_state: SessionState;
  volume_semantics: VolumeSemantics;
  is_tradable: boolean;
}

export interface Candle {
  timestamp: number; // UTC epoch milliseconds
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
  is_final: boolean;
}

export interface Quote {
  instrument_id: string;
  bid: number;
  ask: number;
  last: number;
  volume: number;
  timestamp: number;
  change: number;
  change_percent: number;
  session_state: SessionState;
}

export type OrderSide = "BUY" | "SELL";
export type OrderType = "MARKET" | "LIMIT" | "STOP_LOSS" | "TAKE_PROFIT";
export type OrderStatus = "PENDING" | "FILLED" | "CANCELLED" | "REJECTED";

export interface PaperOrder {
  order_id: string;
  user_id: string;
  wallet_currency: "INR" | "USD";
  instrument_id: string;
  side: OrderSide;
  order_type: OrderType;
  quantity: number;
  limit_price?: number;
  stop_price?: number;
  fill_price?: number;
  status: OrderStatus;
  created_at: number;
  filled_at?: number;
  rejection_reason?: string;
}

export interface PaperPosition {
  position_id: string;
  user_id: string;
  instrument_id: string;
  wallet_currency: "INR" | "USD";
  side: OrderSide;
  quantity: number;
  avg_entry_price: number;
  current_price: number;
  unrealized_pnl: number;
  realized_pnl: number;
  margin_used: number;
}

export interface DrawingPoint {
  timestamp: number;
  price: number;
}

export interface DrawingObject {
  id: string;
  tool_type: string;
  points: DrawingPoint[];
  stroke_color: string;
  stroke_width: number;
  fill_color?: string;
  is_locked: boolean;
}
