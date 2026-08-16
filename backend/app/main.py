from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()
app.add_middleware(CORSMiddleware, allow_origins=["*"], allow_methods=["*"], allow_headers=["*"])

@app.get("/dashboard/stats")
def dashboard_stats():
    return {"balance": 1000, "win_rate": 72, "open_trades": 3, "recent_trades": [{"pair": "EURUSD", "result": "WIN", "pips": 20}]}
