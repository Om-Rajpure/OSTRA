import sys
from pathlib import Path

# Add project root and services/api to sys.path
root_path = Path(__file__).resolve().parent.parent
api_path = root_path / "services" / "api"
sys.path.insert(0, str(root_path))
sys.path.insert(0, str(api_path))

from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

def test_endpoints():
    print("=" * 70)
    print("OSTRA FASTAPI MARKET DATA ENDPOINTS TEST")
    print("=" * 70)
    
    # 1. Test Health
    r = client.get("/health")
    print(f"GET /health -> Status: {r.status_code}, Body: {r.json()}")
    assert r.status_code == 200

    # 2. Test Catalog
    r = client.get("/v1/instruments")
    print(f"GET /v1/instruments -> Status: {r.status_code}, Count: {len(r.json())}")
    assert r.status_code == 200

    # 3. Test Candles for BTCUSD (Binance Real Feed)
    r = client.get("/v1/market-data/candles?symbol=BTCUSD&timeframe=1m&limit=5")
    print(f"GET /v1/market-data/candles?symbol=BTCUSD -> Status: {r.status_code}, Count: {len(r.json())}")
    if r.status_code == 200 and len(r.json()) > 0:
        c = r.json()[-1]
        print(f"    Latest BTC Candle -> Time: {c['timestamp']}, Close: {c['close']}, Vol: {c['volume']}")
    assert r.status_code == 200

    # 4. Test Candles with explicit BYBIT override
    r = client.get("/v1/market-data/candles?symbol=BTCUSD&timeframe=1m&limit=5&provider=BYBIT")
    print(f"GET /v1/market-data/candles?symbol=BTCUSD&provider=BYBIT -> Status: {r.status_code}, Count: {len(r.json())}")
    if r.status_code == 200 and len(r.json()) > 0:
        c = r.json()[-1]
        print(f"    Latest Bybit BTC Candle -> Time: {c['timestamp']}, Close: {c['close']}, Vol: {c['volume']}")
    assert r.status_code == 200

    # 5. Test Candles for RELIANCE (FYERS)
    r = client.get("/v1/market-data/candles?symbol=RELIANCE&timeframe=1d&limit=5")
    print(f"GET /v1/market-data/candles?symbol=RELIANCE -> Status: {r.status_code}, Count: {len(r.json())}")
    assert r.status_code == 200

    # 6. Test Candles for AAPL (Alpaca IEX)
    r = client.get("/v1/market-data/candles?symbol=AAPL&timeframe=1d&limit=5")
    print(f"GET /v1/market-data/candles?symbol=AAPL -> Status: {r.status_code}, Count: {len(r.json())}")
    assert r.status_code == 200

    # 7. Test Candles for XAUUSD (BiQuote)
    r = client.get("/v1/market-data/candles?symbol=XAUUSD&timeframe=1h&limit=5")
    print(f"GET /v1/market-data/candles?symbol=XAUUSD -> Status: {r.status_code}, Count: {len(r.json())}")
    assert r.status_code == 200

    # 8. Test FYERS OAuth Status endpoint
    r = client.get("/v1/market-data/fyers/status")
    print(f"GET /v1/market-data/fyers/status -> Status: {r.status_code}, Body: {r.json()}")
    assert r.status_code == 200

    print("=" * 70)
    print("ALL API ENDPOINT INTEGRATION TESTS PASSED!")

if __name__ == "__main__":
    test_endpoints()
