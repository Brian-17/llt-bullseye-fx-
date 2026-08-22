from fastapi import FastAPI
from fastapi.responses import HTMLResponse

app = FastAPI()
store = {"balance": 0.14}

@app.get("/")
def root():
    return {"status": "live", "balance": store["balance"]}

@app.get("/public/stats")
def stats():
    return {"balance": store["balance"], "account": "54997480"}

@app.get("/hfm/manual/public")
def page():
    b = store["balance"]
    html = "<h2>Push Balance</h2><p>Live: "+str(b)+"</p><input id='bal' value='"+str(b)+"'><button onclick=\"fetch('/hfm/push',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({balance:parseFloat(document.getElementById('bal').value)})}).then(r=>r.json()).then(j=>{alert('Pushed '+j.balance); location.href='/public/stats'})\">PUSH</button>"
    return HTMLResponse(html)

@app.post("/hfm/push")
def push(d: dict):
    store["balance"] = d.get("balance", 0.14)
    return {"status": "ok", "balance": store["balance"]}
