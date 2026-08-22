from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import HTMLResponse
import json, pathlib

app = FastAPI()
app.add_middleware(CORSMiddleware, allow_origins=["*"], allow_methods=["*"], allow_headers=["*"])
BAL_FILE = pathlib.Path("/tmp/latest_balance.json")

def get_bal():
    try:
        if BAL_FILE.exists():
            return json.loads(BAL_FILE.read_text()).get("balance", 0.14)
    except: pass
    return 0.14
def save_bal(b):
    BAL_FILE.write_text(json.dumps({"balance": b}))

@app.get("/")
def root():
    return {"status":"live","url":"https://1lt-bullseye-fx.onrender.com","docs":"/docs","stats":"/public/stats"}

@app.get("/public/stats")
def public_stats():
    bal=get_bal()
    return {"balance":bal,"account":"54997480","profit":bal}

@app.get("/dashboard/stats")
def dash():
    bal=get_bal()
    return {"balance":bal,"win_rate":72,"open_trades":3,"recent_trades":[]}

@app.get("/hfm/manual/public")
def page():
    bal=get_bal()
    return HTMLResponse(f"""<html><body style="font-family:sans-serif;padding:20px;max-width:500px;margin:auto">
    <h2>Bullseye - Push Balance</h2><p>Live: <b>${bal}</b></p>
    <input id="bal" value="{bal}" type="number" step="0.01" style="padding:10px"><button onclick="pushBal()" style="padding:10px;background:#6c5ce7;color:white;border:none;border-radius:5px;margin-left:5px">PUSH LIVE</button>
    <script>async function pushBal(){{const v=document.getElementById('bal').value;const r=await fetch('/hfm/push',{{method:'POST',headers:{{'Content-Type':'application/json'}},body:JSON.stringify({{balance:parseFloat(v)}})}});const j=await r.json();alert('Pushed $'+j.balance);location.href='/public/stats';}}</script></body></html>""")

@app.post("/hfm/push")
def push(data:dict):
    b=data.get("balance",0.14)
    save_bal(b)
    return {"status":"ok","balance":b}
