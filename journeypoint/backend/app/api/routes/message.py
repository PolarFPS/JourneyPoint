from fastapi import FastAPI, Depends, HTTPException, status
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware

origins = [ "*" ]


class Item(BaseModel):
    author: str
    type: str
    data: dict

messages = []

# FastAPI App
app = FastAPI()


app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
# User Signup
@app.post("/message")
def message(item: Item):
    # item.author = "them"
    messages.append(item)
    return "success"

@app.get("/message")
def message():
    return messages