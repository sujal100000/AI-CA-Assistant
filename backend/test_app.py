"""Offline API checks using an isolated database and synthetic records."""
import io
import json
import os
import tempfile
import unittest
from unittest.mock import patch

from fastapi.testclient import TestClient
from reportlab.pdfgen.canvas import Canvas
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from app.database import database


def sample():
    buffer = io.BytesIO()
    page = Canvas(buffer)
    page.drawString(50, 700, "Example total 250")
    page.save()
    return buffer.getvalue()


class AppTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        folder = tempfile.TemporaryDirectory()
        cls.addClassCleanup(folder.cleanup)
        engine = create_engine("sqlite:///" + folder.name + "/test.db")
        cls.addClassCleanup(engine.dispose)
        with patch.object(database, "engine", engine):
            from app.main import app

        def session():
            with sessionmaker(bind=engine)() as db:
                yield db

        app.dependency_overrides[database.get_db] = session
        cls.addClassCleanup(app.dependency_overrides.clear)
        cls.client = TestClient(app)
        cls.addClassCleanup(cls.client.close)
        cls.headers = []
        for name in ("alice", "bob"):
            data = dict(username=name, password="sample pass ", full_name=name,
                        email=name + "@example.com")
            response = cls.client.post("/auth/signup", json=data)
            assert response.status_code == 200, response.text
            assert "password" not in response.text
            login = cls.client.post("/auth/login", data=data).json()
            cls.headers.append({"Authorization": "Bearer " + login["access_token"]})

    def upload(self, data):
        return self.client.post("/upload", headers=self.headers[0],
                                files={"file": ("sample.pdf", data)})

    def test_profile(self):
        self.assertEqual(self.client.get("/profile", headers=self.headers[0]).json()["username"], "alice")
        self.assertEqual(self.client.post("/auth/login", data={"username":"alice", "password":"wrong"}).status_code, 401)

    def test_ui(self):
        for path in ("", "dashboard.html", "script.js", "dashboard.js", "dashboard.css", "style.css"):
            self.assertEqual(self.client.get("/ui/" + path).status_code, 200)

    def test_auth_required(self):
        for path in ("/chat", "/upload", "/analyze", "/generate-report"):
            self.assertEqual(self.client.post(path).status_code, 401)

    def test_invalid_uploads(self):
        self.assertEqual(self.upload(b"text").status_code, 415)
        self.assertEqual(self.upload(b"x" * 5242881).status_code, 413)

    def test_private_documents(self):
        handle = self.upload(sample()).json()["filename"]
        for path in ("/analyze", "/generate-report"):
            self.assertEqual(self.client.post(path, params={"filename": handle},
                                              headers=self.headers[1]).status_code, 404)

    @patch.dict(os.environ, GROQ_API_KEY="")
    def test_disabled(self):
        self.assertEqual(self.client.post("/chat", json={"message":"Hello"},
                                          headers=self.headers[0]).status_code, 503)

    @patch("app.services.ai_service.complete")
    def test_report(self, complete):
        handle = self.upload(sample()).json()["filename"]
        options = dict(params={"filename": handle}, headers=self.headers[0])
        complete.return_value = "invalid"
        self.assertEqual(self.client.post("/analyze", **options).status_code, 502)
        complete.return_value = json.dumps(dict(document_type="Example", summary="A & B < C",
            important_details=["250"], risks=[], recommendations=["Verify"]))
        response = self.client.post("/analyze", **options)
        self.assertEqual(response.json()["analysis"]["summary"], "A & B < C")
        self.assertIn("Example total 250", complete.call_args.args[0])
        self.assertTrue(self.client.post("/generate-report", **options).content.startswith(b"%PDF"))
