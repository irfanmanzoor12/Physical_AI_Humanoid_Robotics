from pydantic import BaseModel, Field
from typing import List, Optional


class IngestRequest(BaseModel):
    """Request to trigger ingestion of markdown content."""
    docs_path: str = Field(default="../docs", description="Path to docs directory")


class QueryRequest(BaseModel):
    """Request to query the RAG system."""
    question: str = Field(..., description="User's question", min_length=1)
    top_k: int = Field(default=5, description="Number of chunks to retrieve", ge=1, le=20)
    # User profile fields for personalization
    ai_level: Optional[str] = Field(default="beginner", description="User's AI/ML experience level")
    robotics_background: Optional[str] = Field(default="none", description="User's robotics background")
    preferred_language: Optional[str] = Field(default="en", description="Preferred response language")


class SourceMetadata(BaseModel):
    """Metadata about a source chunk."""
    module: Optional[str] = None
    chapter: Optional[str] = None
    section: Optional[str] = None
    file_path: str
    score: float


class QueryResponse(BaseModel):
    """Response from the RAG system."""
    answer: str
    sources: List[SourceMetadata]
    retrieved_chunks: int
