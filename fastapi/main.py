from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
import datetime

# Pydantic modeli ile gelen veriyi tanımlıyoruz
class RequestText(BaseModel):
    user_text: str
    document_title: str | None = None # Bonus özellik için

app = FastAPI()

# React app'in farklı porttan gelen isteklerine izin ver (CORS)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # Geliştirme için "*" kullanabiliriz
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/process_text/")
async def process_text(request: RequestText):
    """Gelen metni alır ve ek bilgilerle birlikte JSON olarak döndürür."""
    return {
        "received_text": request.user_text,
        "processed_at": datetime.datetime.utcnow().isoformat(),
        "server_message": "Text received successfully!",
        "active_document": request.document_title or "Not provided"
    }

@app.get("/")
async def root():
    return {"status": "FastAPI server is running."}