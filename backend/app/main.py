from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()
app.add_middleware(CORSMiddleware, allow_origins=["*"], allow_methods=["*"], allow_headers=["*"])

@app.get("/dashboard/stats")
def dashboard_stats():
    return {"balance": 1000, "win_rate": 72, "open_trades": 3, "recent_trades": [{"pair": "EURUSD", "result": "WIN", "pips": 20}]}
# ===== PUBLIC BYPASS FOR DEMO - NO AUTH =====
@app.get("/public/stats")
def public_stats():
    return {"balance": 0.14, "account": "54997480", "profit": 0.14, "source": "HFM Manual"}

@app.get("/hfm/manual/public")
def hfm_manual_public():
    from fastapi.responses import HTMLResponse
    return HTMLResponse("""
    <html><body style="font-family:sans-serif;padding:20px">
    <h2>Bullseye - Manual HFM Push (PUBLIC)</h2>
    <form onsubmit="pushBal(event)">
    Balance: <input id="bal" value="0.14" type="number" step="0.01">
    <button>PUSH $0.14 LIVE</button>
    </form>
    <p><a href='/public/stats' target='_blank'>View Stats</a> | <a href='/docs' target='_blank'>Docs</a></p>
    <script>
    async function pushBal(e){
      e.preventDefault();
      const bal=document.getElementById('bal').value;
      await fetch('/hfm/push',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({balance:parseFloat(bal)})});
      alert('Pushed '+bal);
      location.href='/public/stats';
    }
    </script>
    </body></html>
    """)

@app.post("/hfm/push")
def hfm_push(data: dict):
    bal = data.get("balance", 0.14)
    try:
        from .hfm import save_balance
        save_balance(bal)
    except:
        import json, pathlib
        pathlib.Path("/tmp/latest_balance.json").write_text(json.dumps({"balance": bal}))
    return {"status": "ok", "balance": bal}
