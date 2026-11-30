import time
import uuid
from typing import Dict, List, Optional
from packages.contracts.models import (
    PaperOrder, PaperPosition, OrderSide, OrderType, OrderStatus
)
from app.modules.instruments.catalog import get_instrument_by_symbol

class PaperTradingEngine:
    def __init__(self):
        # Dual Wallets per user (in-memory store for simulation)
        self.wallets: Dict[str, Dict[str, float]] = {
            "default_user": {
                "INR": 1000000.0, # Default ₹10,00,000 INR
                "USD": 100000.0,  # Default $100,000 USD
            }
        }
        self.orders: Dict[str, List[PaperOrder]] = {"default_user": []}
        self.positions: Dict[str, List[PaperPosition]] = {"default_user": []}

    def get_wallet_balances(self, user_id: str = "default_user") -> Dict[str, float]:
        if user_id not in self.wallets:
            self.wallets[user_id] = {"INR": 1000000.0, "USD": 100000.0}
        return self.wallets[user_id]

    def reset_wallet(self, user_id: str = "default_user", currency: str = "ALL"):
        if user_id not in self.wallets:
            self.wallets[user_id] = {"INR": 1000000.0, "USD": 100000.0}
        if currency == "INR" or currency == "ALL":
            self.wallets[user_id]["INR"] = 1000000.0
        if currency == "USD" or currency == "ALL":
            self.wallets[user_id]["USD"] = 100000.0
        self.orders[user_id] = []
        self.positions[user_id] = []

    def execute_order(
        self,
        symbol: str,
        side: OrderSide,
        order_type: OrderType,
        quantity: float,
        limit_price: Optional[float] = None,
        stop_price: Optional[float] = None,
        user_id: str = "default_user"
    ) -> PaperOrder:
        inst = get_instrument_by_symbol(symbol)
        if not inst:
            raise ValueError(f"Instrument {symbol} not found")

        # 1. Validation Rule: Non-tradable spot index safeguard
        if not inst.is_tradable:
            raise ValueError(f"{inst.symbol} is a non-tradable spot index. Trade corresponding futures or ETFs instead.")

        currency = "INR" if inst.currency == "INR" else "USD"
        wallet_balance = self.get_wallet_balances(user_id)[currency]

        # 2. Derive Current Reference Execution Price
        ref_price = 100.0
        if inst.symbol == "XAUUSD": ref_price = 3652.325
        elif "BTC" in inst.symbol: ref_price = 59321.43
        elif "ETH" in inst.symbol: ref_price = 1635.45
        elif "RELIANCE" in inst.symbol: ref_price = 1268.40
        elif "AAPL" in inst.symbol: ref_price = 234.90
        elif "EURUSD" in inst.symbol: ref_price = 1.05425

        # 3. Simulate Spread and Slippage
        slippage_pct = 0.0002 # 0.02%
        if side == OrderSide.BUY:
            fill_price = ref_price * (1.0 + slippage_pct)
        else:
            fill_price = ref_price * (1.0 - slippage_pct)

        fill_price = round(fill_price, inst.precision)
        notional_value = fill_price * quantity * inst.contract_size

        # 4. Check Margin Sufficiency for BUY orders
        if side == OrderSide.BUY and notional_value > wallet_balance:
            order = PaperOrder(
                order_id=str(uuid.uuid4())[:8],
                user_id=user_id,
                wallet_currency=currency,
                instrument_id=inst.instrument_id,
                side=side,
                order_type=order_type,
                quantity=quantity,
                status=OrderStatus.REJECTED,
                created_at=int(time.time() * 1000),
                rejection_reason="Insufficient virtual margin balance."
            )
            self.orders.setdefault(user_id, []).append(order)
            return order

        # 5. Execute Fill & Update Wallet
        now_ms = int(time.time() * 1000)
        order = PaperOrder(
            order_id=str(uuid.uuid4())[:8],
            user_id=user_id,
            wallet_currency=currency,
            instrument_id=inst.instrument_id,
            side=side,
            order_type=order_type,
            quantity=quantity,
            fill_price=fill_price,
            status=OrderStatus.FILLED,
            created_at=now_ms,
            filled_at=now_ms
        )
        self.orders.setdefault(user_id, []).append(order)

        # Update Position Ledger
        user_pos = self.positions.setdefault(user_id, [])
        existing = next((p for p in user_pos if p.instrument_id == inst.instrument_id and p.side == side), None)

        if existing:
            # Accumulate average entry price
            total_qty = existing.quantity + quantity
            new_avg = ((existing.quantity * existing.avg_entry_price) + (quantity * fill_price)) / total_qty
            existing.quantity = total_qty
            existing.avg_entry_price = round(new_avg, inst.precision)
            existing.current_price = fill_price
            existing.margin_used = total_qty * existing.avg_entry_price
        else:
            new_pos = PaperPosition(
                position_id=str(uuid.uuid4())[:8],
                user_id=user_id,
                instrument_id=inst.instrument_id,
                wallet_currency=currency,
                side=side,
                quantity=quantity,
                avg_entry_price=fill_price,
                current_price=fill_price,
                unrealized_pnl=0.0,
                realized_pnl=0.0,
                margin_used=notional_value
            )
            user_pos.append(new_pos)

        # Deduct used margin from cash balance
        self.wallets[user_id][currency] -= notional_value
        return order

    def get_open_positions(self, user_id: str = "default_user") -> List[PaperPosition]:
        return self.positions.get(user_id, [])

    def close_position(self, position_id: str, user_id: str = "default_user") -> Optional[PaperPosition]:
        user_pos = self.positions.get(user_id, [])
        pos = next((p for p in user_pos if p.position_id == position_id), None)
        if not pos:
            return None

        # Calculate Realized PnL on close
        pnl = (pos.current_price - pos.avg_entry_price) * pos.quantity if pos.side == OrderSide.BUY else (pos.avg_entry_price - pos.current_price) * pos.quantity
        pos.realized_pnl += pnl

        # Return margin + PnL to wallet balance
        self.wallets[user_id][pos.wallet_currency] += (pos.margin_used + pnl)

        user_pos.remove(pos)
        return pos

paper_engine = PaperTradingEngine()
