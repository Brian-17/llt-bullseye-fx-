from fastapi import FastAPI
from fastapi.responses import HTMLResponse
app = FastAPI()
store = {"balance": 20}

@app.get("/")
def root():
    return {"ok": True, "balance": 20}

@app.get("/public/stats")
def stats():
    return {"balance": 20, "account": "54997480"}

@app.get("/hfm/manual/public")
def push_page():
    return HTMLResponse(f'<input id=b value=20><button onclick="fetch(\\'/hfm/push\\',{{method:\\'POST\\',headers:{{\\'Content-Type\\':\\'application/json\\'}},body:JSON.stringify({{balance:parseFloat(b.value)}})}}).then(r=>r.json()).then(j=>alert(j.balance))">PUSH 20</button>')

@app.post("/hfm/push")
def push(d: dict):
    store["balance"] = d.get("balance", 20)
    return store
