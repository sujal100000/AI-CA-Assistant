# AI CA Assistant

A local accounting study app built with FastAPI, SQLite and browser JavaScript.
Ask a standalone question or review a text PDF for key details, possible risks
and suggested checks. Download a draft report generated with ReportLab.

## Run locally

Use Python 3.12. From the repository root on macOS or Linux:

```sh
python3.12 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
cd backend
python -m uvicorn app.main:app --host 127.0.0.1 --port 8000
```

Open [the workspace](http://127.0.0.1:8000/ui/) or [API documentation](http://127.0.0.1:8000/docs).
Use one server process. Start with a fresh database. The app creates backend/ai_ca.db.
Register a fictional user with a unique username, an example.com email and
a unique password of at least eight characters and at most 72 UTF-8 bytes.

### Optional settings

Set values in backend/.env before starting. Keep this file private.

| Variable | Purpose |
| --- | --- |
| JWT_SECRET | Random signing key. Without it, sessions expire on restart. Generate a new value with python -c "import secrets; print(secrets.token_urlsafe(48))". |
| GROQ_API_KEY | Enables external AI requests. Without it, authentication and local PDF extraction work, and AI routes return 503. |

Never reuse a previously published key. Sessions expire after one hour.
Sign out to clear the tab's token. Signing out does not revoke a copied token.

## Try it with fictional data

1. Create a sample PDF with selectable text such as “Invoice A17. Subtotal 100. Total 115.” Use Print → Save as PDF.
2. Sign in and choose the PDF. Analyze PDF requests a structured summary.
3. Compare the output to the sample. Download report makes a separate AI request, so results can differ.
4. Try a question such as “What is a credit note?” Chat has no document or conversation context.

Use only synthetic data. Groq receives the question or up to 12,000 extracted
characters per document request. Provider usage may incur charges. Check
the output independently before relying on it. Scans require external OCR.
PDF rendering uses standard fonts with limited Unicode support.

## API and storage

POST /auth/signup accepts JSON. POST /auth/login accepts form fields
username and password. Use the returned access_token as a Bearer token
for /profile, /chat, /upload, /analyze and /generate-report.

POST /upload accepts a multipart file field (5 MiB, 30 pages, unlocked).
Its filename response is an opaque handle. Pass it as the filename query
parameter to POST /analyze or POST /generate-report. Extracted text is
held per account in memory for ten minutes or until restart. The app does
not archive PDFs, reports or chat history. Account details and password
hashes persist in SQLite.

## Offline tests

From backend with the virtual environment active:

```sh
python -m unittest -v
```

Tests use a temporary SQLite database, generated sample PDFs and simulated AI
responses. They do not validate a live Groq model or billing configuration.

## Deployment limits

This is a local prototype. Before internet exposure, add request size limits
before multipart parsing, rate limits, isolated PDF processing, HTTPS and a
review of session handling, data retention and account recovery. Multiple
workers would need shared expiring document storage. Do not use real client data.
