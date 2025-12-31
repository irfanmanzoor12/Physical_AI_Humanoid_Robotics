from typing import List, Dict, Any, Optional
from openai import OpenAI
from qdrant_client import QdrantClient
from app.schemas import QueryResponse, SourceMetadata
from app.translate import translate_to_urdu


def build_personalized_prompt(ai_level: str, robotics_background: str) -> str:
    """Build a personalized system prompt based on user profile."""

    base_prompt = """You are a helpful assistant for the Physical AI & Humanoid Robotics textbook.

Your task is to answer the user's question using ONLY the information provided in the retrieved textbook sections below.

STRICT RULES:
1. Answer ONLY based on the provided context
2. If the answer is not in the context, say "I cannot find this information in the retrieved sections"
3. Do not use your general knowledge
4. Cite which source number(s) you used
5. Be concise and accurate"""

    # Personalization based on AI level
    if ai_level == "beginner":
        base_prompt += "\n6. Explain concepts in simple terms with analogies where helpful"
    elif ai_level == "intermediate":
        base_prompt += "\n6. Provide balanced explanations with relevant technical details"
    elif ai_level == "advanced" or ai_level == "expert":
        base_prompt += "\n6. Focus on technical precision and advanced concepts"

    # Personalization based on robotics background
    if robotics_background == "hobbyist":
        base_prompt += "\n7. Include practical examples and real-world applications"
    elif robotics_background == "academic":
        base_prompt += "\n7. Emphasize theoretical foundations and research context"
    elif robotics_background == "professional":
        base_prompt += "\n7. Focus on industry-relevant implementations and best practices"

    return base_prompt


def query_rag(
    question: str,
    top_k: int,
    openai_client: OpenAI,
    qdrant_client: QdrantClient,
    collection_name: str,
    embedding_model: str,
    chat_model: str,
    ai_level: str = "beginner",
    robotics_background: str = "none",
    preferred_language: str = "en"
) -> QueryResponse:
    """Query the RAG system and generate an answer."""

    # Generate embedding for the question
    question_embedding_response = openai_client.embeddings.create(
        input=question,
        model=embedding_model
    )
    question_embedding = question_embedding_response.data[0].embedding

    # ✅ CORRECT QDRANT QUERY (CURRENT API)
    response = qdrant_client.query_points(
        collection_name=collection_name,
        query=question_embedding,
        limit=top_k
    )

    search_results = response.points

    if not search_results:
        return QueryResponse(
            answer="I couldn't find any relevant information in the textbook to answer your question.",
            sources=[],
            retrieved_chunks=0
        )

    # Extract chunks and metadata
    sources = []
    context_parts = []

    for i, result in enumerate(search_results):
        payload = result.payload
        context_parts.append(f"[Source {i+1}]\n{payload['text']}\n")

        sources.append(
            SourceMetadata(
                module=payload.get('module'),
                chapter=payload.get('chapter'),
                section=payload.get('section'),
                file_path=payload.get('file_path', 'unknown'),
                score=result.score
            )
        )

    # Build context for LLM
    context = "\n".join(context_parts)

    # Build personalized system prompt
    system_prompt = build_personalized_prompt(ai_level, robotics_background)

    user_prompt = f"""Context from textbook:

{context}

Question: {question}

Answer (using only the context above):"""

    chat_response = openai_client.chat.completions.create(
        model=chat_model,
        messages=[
            {"role": "system", "content": system_prompt},
            {"role": "user", "content": user_prompt}
        ],
        temperature=0.3,
        max_tokens=500
    )

    answer = chat_response.choices[0].message.content

    # Translate to Urdu if requested
    if preferred_language == "ur":
        answer = translate_to_urdu(answer, openai_client, chat_model)

    return QueryResponse(
        answer=answer,
        sources=sources,
        retrieved_chunks=len(search_results)
    )
