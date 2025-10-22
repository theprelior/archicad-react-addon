# test_fastapi.py
from fastapi.testclient import TestClient
from main import app  # senin fastapi app objen

client = TestClient(app)

def test_process_text():
    response = client.post("/process_text/", json={"user_text": "hello", "document_title": "MyDoc"})
    assert response.status_code == 200
    data = response.json()
    assert "user_text" in data
