from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import List
import sqlite3
from datetime import datetime

app = FastAPI()

# Database setup
def init_db():
    conn = sqlite3.connect('garden.db')
    c = conn.cursor()
    c.execute('''CREATE TABLE IF NOT EXISTS transactions
                 (id INTEGER PRIMARY KEY AUTOINCREMENT, 
                  amount REAL, 
                  type TEXT, 
                  category TEXT, 
                  date TEXT)''')
    c.execute('''CREATE TABLE IF NOT EXISTS goals
                 (id INTEGER PRIMARY KEY AUTOINCREMENT, 
                  target_amount REAL, 
                  period TEXT)''')
    conn.commit()
    conn.close()

init_db()

class Transaction(BaseModel):
    amount: float
    type: str # 'saving' or 'spending'
    category: str

class GardenState(BaseModel):
    health_index: float # 0.0 to 1.0
    balance: float
    status_message: str

@app.get("/")
def read_root():
    return {"message": "Garden Finance API is blooming!"}

@app.post("/transactions")
def add_transaction(transaction: Transaction):
    conn = sqlite3.connect('garden.db')
    c = conn.cursor()
    c.execute("INSERT INTO transactions (amount, type, category, date) VALUES (?, ?, ?, ?)",
              (transaction.amount, transaction.type, transaction.category, datetime.now().isoformat()))
    conn.commit()
    conn.close()
    return {"status": "success"}

@app.get("/garden/state", response_model=GardenState)
def get_garden_state():
    conn = sqlite3.connect('garden.db')
    c = conn.cursor()
    
    # Simple logic: health = savings / (savings + spending)
    c.execute("SELECT SUM(amount) FROM transactions WHERE type='saving'")
    savings = c.fetchone()[0] or 0.0
    
    c.execute("SELECT SUM(amount) FROM transactions WHERE type='spending'")
    spending = c.fetchone()[0] or 0.0
    
    conn.close()
    
    total = savings + spending
    if total == 0:
        health = 0.5 # Neutral start
    else:
        health = savings / total
        
    balance = savings - spending
    
    if health > 0.8:
        msg = "Your garden is paradise! Everything is blooming."
    elif health > 0.5:
        msg = "Keep going! Your garden is growing well."
    elif health > 0.2:
        msg = "Your garden is looking a bit dry. Need more savings!"
    else:
        msg = "Your garden is withering... Time to save!"
        
    return GardenState(health_index=health, balance=balance, status_message=msg)

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
