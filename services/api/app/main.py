import sys
import os

# Ensure project root is in sys.path
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", "..")))

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import settings
from app.modules.instruments.catalog import list_all_instruments, get_instrument_by_symbol
from app.modules.market_data.router import router as market_data_router
from app.modules.paper_trading.router import router as paper_trading_router

app = FastAPI(
    title=settings.PROJECT_NAME,
    version=settings.VERSION,
    description="OSTRA Multi-Market Trading, Technical Analysis & Simulation Backend"
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.BACKEND_CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Health & Telemetry
@app.get("/health")
async def health_check():
    return {
        "status": "healthy",
        "service": "ostra-api",
        "version": settings.VERSION,
        "environment": "production-ready"
    }

# Canonical Instruments Endpoints
@app.get("/v1/instruments")
async def get_instruments():
    return list_all_instruments()

@app.get("/v1/instruments/{symbol}")
async def get_instrument_detail(symbol: str):
    inst = get_instrument_by_symbol(symbol)
    if not inst:
        return {"error": f"Instrument {symbol} not found"}
    return inst

# Include Routers
app.include_router(market_data_router, prefix="/v1/market-data", tags=["Market Data"])
app.include_router(paper_trading_router, prefix="/v1/paper-trading", tags=["Paper Trading"])

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("app.main:app", host="0.0.0.0", port=8000, reload=True)
