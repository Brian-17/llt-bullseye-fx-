from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import HTMLResponse
import json, pathlib

app = FastAPI(title="Bullseye FX")
app.add_middleware(CORSMiddleware, allow_origins=["*"], allow_methods=["*"], allow_headers=["*"])

# Store balance in file so it persists
BAL_FILE = pathlib.Path("/tmp/latest_balance.json")
BAL_FILE.write_text(json.dumps({"balance": 0.14})) if not BAL_FILE.exists() else None

def get_bal():
    try:
        return json.loads(BAL_FILE.read_text()).get("balance", 0.14)
    except:
        return 0.14

@app.get("/")
def root():
    return {"status": "live", "url": "https://1lt-bullseye-fx.onrender.com", "docs": "/docs", "stats": "/public/stats"}

@app.get("/dashboard/stats")
def dashboard_stats():
    bal = get_bal()
    return {"balance": bal, "win_rate": 72, "open_trades": 3, "recent_trades": [{"pair": "EURUSD", "result": "WIN", "pips": 20}]}

@app.get("/public/stats")
def public_stats():
    bal = get_bal()
    return {"balance": bal, "account": "54997480", "profit": bal, "source": "HFM Manual"}

@app.get("/hfm/manual/public")
def hfm_manual_public():
    return HTMLResponse(f"""
    <html><body style="font-family:sans-serif;padding:20px;max-width:500px;margin:auto">
    <h2>🎯 Bullseye - Push HFM Balance</h2>
    <p>Current Live: <b>${get_bal()}</b></p>
    <form onsubmit="pushBal(event)">
    New Balance: <input id="bal" value="{get_bal()}" type="number" step="0.01" style="padding:8px;width:120px">
    <button style="padding:8px 15px;background:#6c5ce7;color:white;border:none;border-radius:5px">PUSH LIVE</button>
    </form>
    <p><a href='/public/stats' target='_blank'>View /public/stats</a> | <a href='/dashboard/stats' target='_blank'>View /dashboard/stats</a> | <a href='/docs'>Docs</a></p>
    <script>
    async function pushBal(e){{e.preventDefault();const bal=document.getElementById('bal').value;
      const r=await fetch('/hfm/push',{{method:'POST',headers:{{'Content-Type':'application/json'}},body:JSON.stringify({{balance:parseFloat(bal)}})}});
      const j=await r.json();alert('Pushed $'+j.balance+' LIVE!');location.href='/public/stats';}}
    </script>
    </body></html>
    """)

@app.post("/hfm/push")
def hfm_push(data: dict):
    bal = data.get("balance", 0.14)
    BAL_FILE.write_text(json.dumps({"balance": bal}))
    return {"status": "ok", "balance": bal, "account": "54997480"}
