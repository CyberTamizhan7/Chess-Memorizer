from fastapi import FastAPI, HTTPException
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel
from pymongo import MongoClient
from datetime import datetime
from dotenv import load_dotenv
import os

load_dotenv()

app = FastAPI()

app.mount("/static", StaticFiles(directory="static"), name="static")

# DB Connection
client = MongoClient(os.getenv("MONGO_URI"))  # ✅ only Atlas
db = client["gmca"]
users = db["users"]
color_trainer_results = db["color_trainer"]

# Pydantic Model
class Login(BaseModel):
    username: str
    password: str

class Result(BaseModel):
    username: str
    score: int
    time_spent: int
    

@app.get("/")
def home():
    return FileResponse("login.html")

@app.get("/dashboard.html")
def dashboard():
    return FileResponse("dashboard.html")

@app.get("/color_trainer.html")
def color_trainer():
    return FileResponse("color_trainer.html")

@app.post("/login")
def login(data: Login):
    user = users.find_one({"username": data.username})
    if not user:
        raise HTTPException(status_code=401, detail="Username Not Found!")
    elif data.password != user["password"]:
        raise HTTPException(status_code=401, detail="Password Mismatch!")
    else:
        return {"status": "success", "username": user["username"]}
    
@app.post("/save_result")
def save_result(data: Result):
    color_trainer_results.insert_one({
        "username": data.username,
        "score": data.score,
        "time_spent": data.time_spent,
        "datetime": datetime.now()
    })
    return {"status":"success"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("app:app", host="0.0.0.0", port=8000, reload=True)