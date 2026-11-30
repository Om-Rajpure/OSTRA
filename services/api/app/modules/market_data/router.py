import time
import math
import asyncio
from typing import List, Optional
from fastapi import APIRouter, WebSocket, WebSocketDisconnect, Query, HTTPException
from packages.contracts.models import Candle, Quote
from app.modules.instruments.catalog import get_instrument_by_symbol
from app.modules.market_data.adapters.registry import market_data_registry

router = APIRouter()

@router.get("/candles", response_model=List[Candle])
async def get_historical_candles(
    symbol: str = Query(..., description="Symbol code, e.g. XAUUSD, BTCUSD, RELIANCE"),
    timeframe: str = Query(default="1m", description="Timeframe interval, e.g. 1m, 5m, 1h, 1D"),
    limit: int = Query(default=60, le=500),
    provider: Optional[str] = Query(default=None, description="Explicit provider override: BINANCE, BYBIT, BIQUOTE, FYERS")
):
    inst = get_instrument_by_symbol(symbol)
    if not inst:
        raise HTTPException(status_code=404, detail=f"Instrument {symbol} not found in canonical master.")

    # Select Adapter: explicit override or automatic registry routing
    if provider == "BYBIT":
        adapter = market_data_registry.bybit
    elif provider == "BINANCE":
        adapter = market_data_registry.binance
    elif provider == "BIQUOTE":
        adapter = market_data_registry.biquote
    elif provider == "FYERS":
        adapter = market_data_registry.fyers
    elif provider == "ALPACA":
        adapter = market_data_registry.alpaca
    else:
        adapter = market_data_registry.get_adapter_for_symbol(symbol)

    try:
        candles = await adapter.fetch_historical_candles(symbol, timeframe=timeframe, limit=limit)
        return candles
    except Exception as e:
        # Fallback to simulated data if network/provider error occurs
        raise HTTPException(status_code=502, detail=f"Failed to fetch market data from {adapter.provider_name}: {str(e)}")

@router.get("/quote", response_model=Quote)
async def get_realtime_quote(symbol: str = Query(...)):
    inst = get_instrument_by_symbol(symbol)
    if not inst:
        raise HTTPException(status_code=404, detail=f"Instrument {symbol} not found")

    adapter = market_data_registry.get_adapter_for_symbol(symbol)
    quote = await adapter.get_live_quote(symbol)
    if not quote:
        raise HTTPException(status_code=502, detail=f"Failed to fetch live quote from {adapter.provider_name}")
    return quote

# FYERS OAuth 2.0 Integration Endpoints
@router.get("/fyers/auth-url")
async def get_fyers_auth_url(state: str = "ostra_auth"):
    """Generates the official FYERS login authorization URL for OAuth 2.0."""
    try:
        url = market_data_registry.fyers.generate_auth_code_url(state=state)
        return {"status": "SUCCESS", "auth_url": url}
    except ValueError as e:
        return {"status": "CONFIG_REQUIRED", "message": str(e), "instructions": "Configure FYERS_APP_ID in .env"}

@router.get("/fyers/callback")
async def fyers_oauth_callback(auth_code: str = Query(...), state: Optional[str] = None):
    """Callback handler that receives auth_code and generates access token."""
    result = await market_data_registry.fyers.generate_access_token(auth_code=auth_code)
    return result

@router.get("/fyers/status")
async def get_fyers_status():
    """Reports authentication status for FYERS adapter."""
    is_auth = market_data_registry.fyers.is_authenticated()
    return {
        "provider": "FYERS",
        "authenticated": is_auth,
        "app_id_configured": bool(market_data_registry.fyers.app_id),
        "access_token_present": bool(market_data_registry.fyers.access_token)
    }

@router.websocket("/stream")
async def websocket_market_data_stream(websocket: WebSocket):
    await websocket.accept()
    subscribed_symbols = set()
    try:
        async def tick_emitter():
            while True:
                await asyncio.sleep(1.0)
                for sym in list(subscribed_symbols):
                    inst = get_instrument_by_symbol(sym)
                    if not inst: continue
                    import random
                    noise = (random.random() - 0.49) * (inst.tick_size * 5)
                    await websocket.send_json({
                        "type": "TICK",
                        "symbol": inst.symbol,
                        "timestamp": int(time.time() * 1000),
                        "delta": noise,
                        "session": inst.session_state.value
                    })

        emitter_task = asyncio.create_task(tick_emitter())

        while True:
            data = await websocket.receive_json()
            action = data.get("action")
            symbol = data.get("symbol")
            if action == "SUBSCRIBE" and symbol:
                subscribed_symbols.add(symbol.upper().replace(" ", "").replace("/", ""))
                await websocket.send_json({"status": "SUBSCRIBED", "symbol": symbol})
            elif action == "UNSUBSCRIBE" and symbol:
                subscribed_symbols.discard(symbol.upper().replace(" ", "").replace("/", ""))
                await websocket.send_json({"status": "UNSUBSCRIBED", "symbol": symbol})

    except WebSocketDisconnect:
        emitter_task.cancel()
    except Exception:
        emitter_task.cancel()
