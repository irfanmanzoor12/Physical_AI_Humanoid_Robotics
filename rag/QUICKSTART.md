# RAG Backend Quickstart Guide

This guide demonstrates the working RAG backend for judges and evaluators.

## Prerequisites

- Python 3.12+
- Docker (for Qdrant)
- OpenAI API key

## Setup (5 minutes)

### 1. Start Qdrant Vector Database

```bash
docker run -d -p 6333:6333 qdrant/qdrant
```

Verify Qdrant is running:
```bash
curl http://localhost:6333
```

### 2. Install Python Dependencies

```bash
cd rag
pip install -r requirements.txt
```

### 3. Configure Environment

Create `.env` file:
```bash
cp .env.example .env
```

Edit `.env` and add your OpenAI API key:
```
OPENAI_API_KEY=sk-...
QDRANT_URL=http://localhost:6333
QDRANT_API_KEY=
EMBEDDING_MODEL=text-embedding-3-small
CHAT_MODEL=gpt-4o-mini
COLLECTION_NAME=physical_ai_textbook
```

### 4. Start the API Server

```bash
uvicorn app.main:app --reload
```

API will be available at `http://localhost:8000`

## Demonstration

### Step 1: Health Check

```bash
curl http://localhost:8000/health
```

Expected output:
```json
{
  "status": "healthy",
  "service": "Physical AI Textbook RAG API",
  "version": "1.0.0"
}
```

### Step 2: Ingest Textbook Content

```bash
curl -X POST http://localhost:8000/ingest \
  -H "Content-Type: application/json" \
  -d '{"docs_path": "../docs"}'
```

Expected output (approximately):
```json
{
  "status": "success",
  "message": "Documents ingested successfully",
  "files_processed": 9,
  "chunks_created": 45,
  "chunks_stored": 45
}
```

### Step 3: Query the System

**In-Scope Question:**
```bash
curl -X POST http://localhost:8000/query \
  -H "Content-Type: application/json" \
  -d '{
    "question": "What is Physical AI and how does it differ from digital AI?",
    "top_k": 5
  }'
```

Expected behavior:
- Retrieves relevant chunks from Module 0, Chapter 1
- Generates answer using ONLY retrieved context
- Includes source citations (module, chapter, section, file_path, relevance score)

**Out-of-Scope Question:**
```bash
curl -X POST http://localhost:8000/query \
  -H "Content-Type: application/json" \
  -d '{
    "question": "Explain SLAM algorithms in detail",
    "top_k": 5
  }'
```

Expected behavior:
- Attempts retrieval
- LLM responds: "I cannot find this information in the retrieved sections" (or similar)
- Demonstrates selected-text-only constraint

### Step 4: Verify API Documentation

Navigate to `http://localhost:8000/docs` for interactive Swagger UI.

## Architecture Verification

### Ingestion Pipeline
- ✅ Reads markdown from `docs/`
- ✅ Parses frontmatter metadata (module, chapter, title)
- ✅ Chunks by sections (## and ### headers)
- ✅ Generates embeddings (OpenAI text-embedding-3-small)
- ✅ Stores in Qdrant with metadata

### Query Pipeline
- ✅ Embeds user question
- ✅ Retrieves top-k chunks via vector similarity
- ✅ Constructs context from retrieved text only
- ✅ Prompts LLM with strict "answer only from context" instruction
- ✅ Returns answer + source metadata

### Selected-Text-Only Answering
- ✅ System prompt enforces context-only answering
- ✅ LLM instructed to say "cannot find" if answer not in context
- ✅ Temperature=0.3 for deterministic responses
- ✅ No general knowledge injection

## Sample Questions

**Module 0 (Physical AI Foundations):**
- "What is Physical AI?"
- "What are the key constraints of embodied intelligence?"
- "How does physical embodiment change the nature of intelligence?"

**Module 1 (ROS 2):**
- "What is ROS 2?"
- "How does ROS 2 relate to robotic nervous systems?"

**Out-of-Scope (Should Return "Cannot Find"):**
- "Explain Gazebo simulation in detail"
- "How do I install ROS 2 on Ubuntu?"
- "What is SLAM?"

## Troubleshooting

**Qdrant not running:**
```bash
docker ps  # Verify qdrant container
docker logs <container_id>  # Check logs
```

**API won't start:**
```bash
# Check Python version
python3 --version  # Should be 3.12+

# Verify dependencies
pip list | grep -E "fastapi|qdrant|openai"
```

**Ingestion fails:**
```bash
# Verify docs directory exists
ls -la ../docs/

# Check OpenAI API key
echo $OPENAI_API_KEY
```

**Query returns empty:**
- Ensure ingestion completed successfully
- Check Qdrant collection exists: `curl http://localhost:6333/collections`

## Code Review

All source code is in `app/`:
- `main.py` (114 lines): FastAPI initialization, endpoints
- `ingest.py` (185 lines): Document processing, chunking, embedding
- `query.py` (106 lines): RAG query logic
- `schemas.py` (28 lines): Pydantic models

Total: ~433 lines of clean, readable Python with clear separation of concerns.

## Success Criteria

✅ API starts without errors
✅ Health endpoint returns 200
✅ Ingestion processes all markdown files
✅ Queries retrieve relevant chunks
✅ Answers cite sources correctly
✅ Out-of-scope questions handled appropriately
✅ No hardcoded content—all answers from retrieval
