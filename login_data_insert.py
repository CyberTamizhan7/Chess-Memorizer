from pymongo import MongoClient
from dotenv import load_dotenv
import os


load_dotenv()
client = MongoClient(os.getenv("MONGO_URI"))
db = client["gmca"]
users = db["users"]

# Define your 50 users here
user_list = [
    {"username": "Devin_RJ", "password": "Erigaisi@2003"},
    {"username": "Christoan_R", "password": "Gukesh@2006"},
    {"username": "Gibson_R", "password": "Pragg@2005"},
    {"username": "Nithin_B", "password": "Karpov@1951"}
]

for user in user_list:
    users.insert_one({"username": user["username"], "password": user["password"]})
    print(f"Created: {user['username']}")

print("Done!")