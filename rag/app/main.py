import os
from pathlib import Path
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
from openai import OpenAI
from qdrant_client import QdrantClient

from app.schemas import IngestRequest, QueryRequest, QueryResponse
from app.ingest import ingest_documents
from app.query import query_rag

# Load environment variables
load_dotenv()

# Initialize FastAPI app
app = FastAPI(
    title="Physical AI Textbook RAG API",
    description="Minimal RAG backend for Physical AI & Humanoid Robotics textbook",
    version="1.0.0"
)

# CORS middleware (allows frontend calls if needed later)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configuration from environment
OPENAI_API_KEY = os.getenv("OPENAI_API_KEY")
QDRANT_URL = os.getenv("QDRANT_URL", "http://localhost:6333")
QDRANT_API_KEY = os.getenv("QDRANT_API_KEY")
EMBEDDING_MODEL = os.getenv("EMBEDDING_MODEL", "text-embedding-3-small")
CHAT_MODEL = os.getenv("CHAT_MODEL", "gpt-4o-mini")
COLLECTION_NAME = os.getenv("COLLECTION_NAME", "physical_ai_textbook")

# Initialize clients
openai_client = OpenAI(api_key=OPENAI_API_KEY)
qdrant_client = QdrantClient(
    url=QDRANT_URL,
    api_key=QDRANT_API_KEY if QDRANT_API_KEY else None
)


@app.get("/health")
def health_check():
    """Health check endpoint."""
    return {
        "status": "healthy",
        "service": "Physical AI Textbook RAG API",
        "version": "1.0.0"
    }


@app.post("/ingest")
def ingest(request: IngestRequest):
    """
    Ingest markdown documents from docs/ directory.

    This endpoint:
    1. Reads all markdown files from the specified path
    2. Chunks content by sections
    3. Generates embeddings using OpenAI
    4. Stores vectors and metadata in Qdrant
    """
    try:
        # Resolve docs path relative to project root
        if request.docs_path.startswith(".."):
            docs_path = Path(__file__).parent.parent / request.docs_path
        else:
            docs_path = Path(request.docs_path)

        result = ingest_documents(
            docs_path=str(docs_path),
            openai_client=openai_client,
            qdrant_client=qdrant_client,
            collection_name=COLLECTION_NAME,
            embedding_model=EMBEDDING_MODEL
        )

        return {
            "status": "success",
            "message": "Documents ingested successfully",
            **result
        }

    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Ingestion failed: {str(e)}")


@app.post("/query", response_model=QueryResponse)
def query(request: QueryRequest):
    """
    Query the RAG system with a question.

    This endpoint:
    1. Embeds the user's question
    2. Retrieves top-k relevant chunks from Qdrant
    3. Generates an answer using ONLY retrieved context
    4. Personalizes response based on user profile
    5. Translates to Urdu if requested
    6. Returns answer with source metadata
    """
    try:
        response = query_rag(
            question=request.question,
            top_k=request.top_k,
            openai_client=openai_client,
            qdrant_client=qdrant_client,
            collection_name=COLLECTION_NAME,
            embedding_model=EMBEDDING_MODEL,
            chat_model=CHAT_MODEL,
            ai_level=request.ai_level,
            robotics_background=request.robotics_background,
            preferred_language=request.preferred_language
        )

        return response

    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Query failed: {str(e)}")


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
