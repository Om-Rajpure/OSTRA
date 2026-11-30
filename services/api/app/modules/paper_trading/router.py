from typing import Optional
from pydantic import BaseModel
from fastapi import APIRouter, HTTPException
from packages.contracts.models import OrderSide, OrderType, PaperOrder, PaperPosition
from app.modules.paper_trading.engine import paper_engine

router = APIRouter()

class CreateOrderRequest(BaseModel):
    symbol: str
    side: OrderSide
    order_type: OrderType = OrderType.MARKET
    quantity: float
    limit_price: Optional[float] = None
    stop_price: Optional[float] = None

@router.get("/wallets")
async def get_wallets():
    return paper_engine.get_wallet_balances()

@router.post("/orders", response_model=PaperOrder)
async def submit_paper_order(req: CreateOrderRequest):
    try:
        order = paper_engine.execute_order(
            symbol=req.symbol,
            side=req.side,
            order_type=req.order_type,
            quantity=req.quantity,
            limit_price=req.limit_price,
            stop_price=req.stop_price
        )
        return order
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))

@router.get("/positions")
async def get_positions():
    return paper_engine.get_open_positions()

@router.post("/positions/{position_id}/close")
async def close_position(position_id: str):
    pos = paper_engine.close_position(position_id)
    if not pos:
        raise HTTPException(status_code=404, detail="Position not found")
    return {"status": "CLOSED", "position": pos}

@router.post("/reset")
async def reset_paper_account(currency: str = "ALL"):
    paper_engine.reset_wallet(currency=currency)
    return {"status": "RESET_SUCCESSFUL", "wallets": paper_engine.get_wallet_balances()}
