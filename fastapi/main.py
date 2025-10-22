from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
import datetime

# Define a Pydantic model to describe the structure of incoming data
class RequestText(BaseModel):
    user_text: str                           # Text input sent from the React frontend
    document_title: str | None = None        # Optional field for document title (used for bonus feature)

# Create a FastAPI application instance
app = FastAPI()

# Enable CORS (Cross-Origin Resource Sharing) so the React app on another port can send requests
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],                     # Allow all origins during development
    allow_credentials=True,
    allow_methods=["*"],                     # Allow all HTTP methods (GET, POST, etc.)
    allow_headers=["*"],                     # Allow all headers
)

# Define a POST endpoint to process text input from the frontend
@app.post("/process_text/")
async def process_text(request: RequestText):
    """
    Receives text input and returns a JSON response
    containing additional server-generated information.
    """
    return {
        "received_text": request.user_text,                         # Echo back the user text
        "processed_at": datetime.datetime.utcnow().isoformat(),     # Add a UTC timestamp
        "server_message": "Text received successfully!",            # Add a simple confirmation message
        "active_document": request.document_title or "Not provided" # Include document title if given
    }

# Define a simple GET endpoint to check if the server is running
@app.get("/")
async def root():
    return {"status": "FastAPI server is running."}
