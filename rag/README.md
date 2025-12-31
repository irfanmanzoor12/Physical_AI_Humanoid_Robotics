# Physical AI Textbook RAG Backend

Minimal, production-safe RAG implementation for the Physical AI & Humanoid Robotics textbook.

## Setup

1. Install dependencies:
```bash
pip install -r requirements.txt
```

2. Create `.env` file (copy from `.env.example`):
```bash
cp .env.example .env
```

3. Configure `.env`:
```
OPENAI_API_KEY=your_key_here
QDRANT_URL=http://localhost:6333
```

4. Start Qdrant (local Docker):
```bash
docker run -p 6333:6333 qdrant/qdrant
```

## Usage

### Start the API

```bash
cd rag
uvicorn app.main:app --reload
```

API will be available at `http://localhost:8000`

### Ingest Documents

```bash
curl -X POST http://localhost:8000/ingest \
  -H "Content-Type: application/json" \
  -d '{"docs_path": "../docs"}'
```

### Query the RAG System

```bash
curl -X POST http://localhost:8000/query \
  -H "Content-Type: application/json" \
  -d '{"question": "What is Physical AI?", "top_k": 5}'
```

### Health Check

```bash
curl http://localhost:8000/health
```

## API Documentation

Interactive API docs available at:
- Swagger UI: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`

## Architecture

- **FastAPI**: REST API framework
- **Qdrant**: Vector database for embeddings
- **OpenAI**: Embeddings (text-embedding-3-small) and chat completion (gpt-4o-mini)
- **No frameworks**: Direct implementation, no LangChain

## File Structure

```
rag/
├── app/
│   ├── main.py       # FastAPI app and endpoints
│   ├── ingest.py     # Document processing and embedding
│   ├── query.py      # RAG query logic
│   └── schemas.py    # Pydantic models
├── requirements.txt
├── .env.example
└── README.md
```
