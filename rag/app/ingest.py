import os
import re
from pathlib import Path
from typing import List, Dict, Any
from openai import OpenAI
from qdrant_client import QdrantClient
from qdrant_client.models import Distance, VectorParams, PointStruct


def parse_frontmatter(content: str) -> tuple[Dict[str, Any], str]:
    """Extract YAML frontmatter and content from markdown."""
    frontmatter = {}
    body = content

    if content.startswith('---'):
        parts = content.split('---', 2)
        if len(parts) >= 3:
            frontmatter_text = parts[1].strip()
            body = parts[2].strip()

            # Simple YAML parsing for common fields
            for line in frontmatter_text.split('\n'):
                if ':' in line:
                    key, value = line.split(':', 1)
                    key = key.strip()
                    value = value.strip().strip('"').strip("'")
                    frontmatter[key] = value

    return frontmatter, body


def chunk_by_sections(content: str, metadata: Dict[str, Any]) -> List[Dict[str, Any]]:
    """Split markdown content into chunks based on headers."""
    chunks = []

    # Split by headers (## or ###)
    sections = re.split(r'\n(#{2,3}\s+.+)\n', content)

    current_section = metadata.get('title', 'Introduction')
    current_text = []

    for i, part in enumerate(sections):
        if re.match(r'^#{2,3}\s+', part):
            # This is a header
            if current_text:
                chunks.append({
                    'text': '\n'.join(current_text).strip(),
                    'section': current_section,
                    **metadata
                })
            current_section = part.strip('#').strip()
            current_text = []
        else:
            # This is content
            if part.strip():
                current_text.append(part.strip())

    # Add final chunk
    if current_text:
        chunks.append({
            'text': '\n'.join(current_text).strip(),
            'section': current_section,
            **metadata
        })

    # Filter out very small chunks
    chunks = [c for c in chunks if len(c['text']) > 100]

    return chunks


def ingest_documents(docs_path: str, openai_client: OpenAI, qdrant_client: QdrantClient, collection_name: str, embedding_model: str):
    """Read markdown files, chunk them, embed, and store in Qdrant."""

    docs_dir = Path(docs_path)
    if not docs_dir.exists():
        raise ValueError(f"Docs directory not found: {docs_path}")

    # Collect all markdown files
    md_files = list(docs_dir.rglob("*.md"))
    if not md_files:
        raise ValueError(f"No markdown files found in {docs_path}")

    # Recreate collection
    try:
        qdrant_client.delete_collection(collection_name)
    except Exception:
        pass

    qdrant_client.create_collection(
        collection_name=collection_name,
        vectors_config=VectorParams(size=1536, distance=Distance.COSINE)
    )

    all_chunks = []

    # Process each markdown file
    for md_file in md_files:
        with open(md_file, 'r', encoding='utf-8') as f:
            content = f.read()

        frontmatter, body = parse_frontmatter(content)

        # Extract metadata
        file_path = str(md_file.relative_to(docs_dir))
        module = frontmatter.get('module', 'unknown')
        chapter = frontmatter.get('title', md_file.stem)

        # Determine module from path if not in frontmatter
        if module == 'unknown':
            if 'module-0' in file_path:
                module = 'module-0'
            elif 'module-1' in file_path:
                module = 'module-1'

        metadata = {
            'file_path': file_path,
            'module': module,
            'chapter': chapter
        }

        # Chunk the content
        chunks = chunk_by_sections(body, metadata)
        all_chunks.extend(chunks)

    if not all_chunks:
        raise ValueError("No chunks created from documents")

    # Generate embeddings in batches
    batch_size = 100
    points = []

    for i in range(0, len(all_chunks), batch_size):
        batch = all_chunks[i:i + batch_size]
        texts = [chunk['text'] for chunk in batch]

        # Get embeddings from OpenAI
        response = openai_client.embeddings.create(
            input=texts,
            model=embedding_model
        )

        # Create Qdrant points
        for j, (chunk, embedding_data) in enumerate(zip(batch, response.data)):
            point_id = i + j
            points.append(
                PointStruct(
                    id=point_id,
                    vector=embedding_data.embedding,
                    payload={
                        'text': chunk['text'],
                        'module': chunk['module'],
                        'chapter': chunk['chapter'],
                        'section': chunk['section'],
                        'file_path': chunk['file_path']
                    }
                )
            )

    # Upload to Qdrant
    qdrant_client.upsert(
        collection_name=collection_name,
        points=points
    )

    return {
        'files_processed': len(md_files),
        'chunks_created': len(all_chunks),
        'chunks_stored': len(points)
    }
