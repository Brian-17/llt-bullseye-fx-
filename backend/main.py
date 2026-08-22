from fastapi import FastAPI
from fastapi.responses import HTMLResponse
app = FastAPI()
store = {"balance": 0.14}

@app.get("/")
def root():
    return {"ok": True, "balance": store["balance"]}

@app.get("/public/stats")
def public_stats():
    return {"balance": store["balance"], "account": "54997480"}

@app.get("/hfm/manual/public")
def push_page():
    b = store["balance"]
    html = f"""<html><body style="background:white;color:black;padding:20px;font-family:sans-serif">
    <h2>Push Balance</h2>
    <p>Live balance: <b>{b}</b></p>
    <input id='b' value='{b}' style="padding:10px;font-size:18px;width:120px">
    <button onclick="fetch('/hfm/push',{{method:'POST',headers:{{'Content-Type':'application/json'}},body:JSON.stringify({{balance:parseFloat(document.getElementById('b').value)}})}}).then(r=>r.json()).then(j=>{{alert('Pushed '+j.balance); window.location='/public/stats?t='+Date.now()}})" style="padding:10px 20px;font-size:18px;background:blue;color:white;border:none;margin-left:10px">PUSH LIVE</button>
    <p><a href="/public/stats">View Stats</a></p>
    </body></html>"""
    return HTMLResponse(html)

@app.post("/hfm/push")
def do_push(d: dict):
    store["balance"] = float(d.get("balance", 0.14))
    return {"status": "ok", "balance": store["balance"]}
