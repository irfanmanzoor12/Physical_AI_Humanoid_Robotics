# Feature Specification: RAG Architecture for Physical AI Textbook

**Feature Branch**: `001-physical-ai-textbook`
**Created**: 2025-12-26
**Status**: Draft
**Input**: User description: "Design RAG architecture for the Physical AI textbook

Context:
- Content source: Docusaurus docs (Module 0 + Module 1)
- Backend: FastAPI
- Vector DB: Qdrant Cloud (free tier)
- Metadata store: Neon Serverless Postgres
- LLM: OpenAI (ChatCompletion / Agents SDK)
- Constraints:
  - Selected-text-only answering must be supported
  - Chapters are semantically self-contained
  - No code required, architecture + data flow only

Output requirements:
- Single file: specs/001-physical-ai-textbook/rag-architecture.md
- Sections:
  1. Ingestion pipeline (markdown → chunks → embeddings)
  2. Chunking strategy (chapter, section, paragraph)
  3. Metadata schema (module, chapter, section, glossary refs)
  4. Selected-text-only answering mechanism (conceptual)
  5. Query flow (user → retriever → LLM)
  6. Safety & scope controls
  7. How this integrates with frozen Module 0

Do NOT include code.
Do NOT mention implementation details beyond architecture."

## RAG Architecture for Physical AI Textbook

### 1. Ingestion Pipeline (markdown → chunks → embeddings)

The ingestion pipeline is responsible for transforming raw Docusaurus markdown content into searchable chunks and their corresponding vector embeddings, storing them in the Vector DB and Metadata store.

**Data Flow:**
1.  **Source Content Retrieval**: Docusaurus markdown files (Module 0 + Module 1) are programmatically accessed. This involves parsing the Docusaurus project structure to identify relevant content files for modules, chapters, and sections.
2.  **Markdown Parsing**: Each markdown file is parsed to extract its raw text content, identify structural elements (headings, paragraphs, code blocks, lists), and prepare it for chunking.
3.  **Chunking**: The parsed content is segmented into smaller, semantically meaningful units (chunks) based on the defined chunking strategy. This process ensures that each chunk is coherent and contains sufficient context for retrieval.
4.  **Metadata Extraction**: During chunking, relevant metadata (e.g., module, chapter, section, glossary references) is extracted from the content and its file path.
5.  **Embedding Generation**: Each text chunk is passed to an embedding model (e.g., OpenAI Embedding API) to generate a dense vector representation (embedding) that captures its semantic meaning.
6.  **Storage**:
    *   **Vector DB (Qdrant Cloud)**: The generated embeddings are stored in Qdrant, along with a reference to their corresponding metadata ID.
    *   **Metadata Store (Neon Serverless Postgres)**: The extracted metadata, including the original text chunk, its source file path, and hierarchical information (module, chapter, section), is stored in Neon Postgres. This relational store facilitates complex metadata filtering and lookup.

### 2. Chunking Strategy (chapter, section, paragraph)

The chunking strategy aims to create semantically self-contained units for effective retrieval while adhering to the constraint that chapters are self-contained.

**Hierarchy of Chunking:**
1.  **Chapter-level Chunks**: Each chapter is considered a primary unit. A chunk can encompass an entire short chapter or be the top-level unit for longer chapters. This ensures chapter-level context is maintained.
2.  **Section-level Chunks**: Chapters are further broken down into sections. Each section, if sufficiently dense, can form a chunk. This allows for more granular retrieval within a chapter.
3.  **Paragraph-level Chunks**: Within sections, individual paragraphs or small groups of related paragraphs form the smallest chunks. This provides fine-grained detail and allows for precise answer extraction.

**Considerations for Chunk Size:**
*   Chunks are designed to be large enough to contain sufficient context for an LLM to generate a coherent answer, but small enough to be relevant to a specific query without introducing excessive noise.
*   Overlap between chunks is considered, particularly at section and paragraph boundaries, to ensure continuity and prevent loss of context at cut points.
*   Special handling for elements like code blocks, tables, and images within markdown to ensure they are either included coherently within a chunk or referenced appropriately through metadata.

### 3. Metadata Schema (module, chapter, section, glossary refs)

A robust metadata schema is crucial for effective retrieval and filtering. This metadata will be stored in Neon Serverless Postgres.

**Schema Attributes:**
*   **`chunk_id` (Primary Key)**: Unique identifier for each text chunk.
*   **`embedding_id`**: Reference to the corresponding vector embedding in Qdrant.
*   **`module`**: Identifier for the module (e.g., "Module 0", "Module 1").
*   **`chapter`**: Title or identifier of the chapter the chunk belongs to.
*   **`section`**: Title or identifier of the section within the chapter.
*   **`subsection` (Optional)**: Title or identifier for deeper hierarchy.
*   **`content_hash`**: A hash of the chunk's text content to detect changes and prevent re-ingestion of identical content.
*   **`text_content`**: The full raw text of the chunk. (Stored for LLM context, but not directly used for vector search queries)
*   **`source_url`**: The URL of the original Docusaurus page.
*   **`start_line`, `end_line` (Optional)**: Line numbers within the original markdown file for precise referencing.
*   **`glossary_references` (Array of Strings)**: List of glossary terms referenced within the chunk. This can be used for contextual retrieval or definitions.
*   **`last_modified_date`**: Timestamp of when the original source content was last modified.
*   **`ingestion_date`**: Timestamp of when the chunk was ingested.

### 4. Selected-Text-Only Answering Mechanism (conceptual)

The system must support answering questions based *only* on the selected retrieved text, without external hallucination.

**Conceptual Mechanism:**
1.  **Strict Context Provision**: The LLM is explicitly prompted to answer *only* from the provided context (the retrieved chunks). The prompt will include instructions to state if the answer cannot be found in the given information.
2.  **Confidence Scoring/Re-ranking**: After initial retrieval, a re-ranking step assesses the relevance of the retrieved chunks to the query. Chunks with high relevance contribute more to the answer generation.
3.  **Answer Grounding**: The LLM's response is checked against the source text of the retrieved chunks to ensure fidelity. If the generated answer contains information not directly supported by the context, it is flagged or revised.
4.  **No Extrapolation**: The LLM is instructed to avoid extrapolation or generating information beyond what is explicitly present in the retrieved content. For example, if a concept is not fully explained in the selected text, the LLM should indicate this limitation rather than fabricating an explanation.
5.  **Direct Citation (Conceptual)**: For direct quotes or specific facts, the mechanism conceptually tracks which retrieved chunk contributed to which part of the answer, enabling potential future citation back to the original textbook section.

### 5. Query Flow (user → retriever → LLM)

The query flow describes how a user's question is processed to generate an answer using the RAG architecture.

**Data Flow:**
1.  **User Query**: A user submits a natural language question (e.g., via FastAPI backend).
2.  **Query Pre-processing**: The user query undergoes cleaning, normalization, and potentially keyword extraction.
3.  **Query Embedding**: The pre-processed user query is transformed into a vector embedding using the *same embedding model* used during ingestion.
4.  **Retrieval (Qdrant Cloud)**: The query embedding is used to perform a similarity search against the stored embeddings in Qdrant. This retrieves the top-k most semantically similar chunk embeddings.
5.  **Metadata Filtering (Neon Serverless Postgres)**: The IDs of the retrieved embeddings are used to fetch the full text content and associated metadata from Neon Postgres. This step can also include metadata-based filtering (e.g., "only search in Module 1").
6.  **Context Assembly**: The retrieved text chunks (and potentially relevant metadata) are assembled into a coherent context window for the LLM. Re-ranking may occur here to optimize the order of chunks for LLM consumption.
7.  **LLM Generation (OpenAI)**: The user query and the assembled context are sent to the LLM (OpenAI ChatCompletion / Agents SDK). The prompt explicitly instructs the LLM to answer the question based *only* on the provided context.
8.  **Response Post-processing**: The LLM's generated answer is optionally post-processed (e.g., formatting, filtering out extraneous LLM remarks).
9.  **User Response**: The final answer is returned to the user.

### 6. Safety & Scope Controls

Safety and scope controls are implemented to ensure the RAG system operates within defined boundaries and provides appropriate responses.

**Safety Controls:**
*   **Harmful Content Detection**: User queries and generated LLM responses are checked for harmful, biased, or inappropriate content using moderation models or filtering techniques.
*   **PII Redaction**: Any Personal Identifiable Information (PII) detected in queries or responses is redacted or anonymized.
*   **Fact-Checking (Conceptual)**: For critical applications, a conceptual layer for fact-checking could compare LLM outputs against known facts or authoritative sources from the textbook content itself to minimize factual errors.

**Scope Controls:**
*   **Content Boundary Enforcement**: The system strictly limits answers to the content of Docusaurus Module 0 and Module 1. It will explicitly state if a question falls outside this defined knowledge base.
*   **Selected-Text-Only Enforcement**: As described in section 4, the LLM is constrained to answer only from the provided retrieved text chunks, preventing answers based on its general training data.
*   **Glossary Term Expansion**: Queries containing glossary terms can automatically trigger retrieval of their definitions from the textbook's glossary (via metadata), enriching the context provided to the LLM.
*   **Query Rewriting/Clarification**: For ambiguous or out-of-scope queries, the system may conceptually suggest a rephrasing or ask clarifying questions to guide the user towards more answerable questions within the textbook's scope.

### 7. How this integrates with frozen Module 0

Module 0 is "frozen," meaning its content is static and will not change. The RAG architecture integrates with this by treating Module 0 as a stable and immutable data source within the ingestion pipeline.

**Integration Points:**
*   **Initial Ingestion Priority**: Module 0 content is ingested first and prioritized. Its chunks and embeddings are generated and stored with metadata explicitly marking them as belonging to "Module 0".
*   **Immutable Index**: Once Module 0 is ingested, its corresponding vector embeddings in Qdrant and metadata entries in Neon Postgres are conceptually marked as immutable. Updates or re-ingestion processes for Module 1 will not affect Module 0's index.
*   **Versioning/Tagging**: In Qdrant and Neon Postgres, Module 0 content can be tagged or versioned as "frozen" or "v0" to differentiate it from dynamic content.
*   **Query-Time Filtering**: During retrieval, if a query is explicitly scoped to "Module 0" (e.g., via metadata filter), the system can efficiently target only those immutable chunks. Even without explicit filtering, the presence of Module 0 chunks in the index ensures its content is always available for retrieval.
*   **No Re-processing**: Changes to the ingestion pipeline or embedding model for future modules will not necessitate re-processing of Module 0, ensuring stability and efficiency.
*   **Semantic Self-Containment**: The architecture leverages the constraint that "Chapters are semantically self-contained" by ensuring that chunks derived from Module 0 (and Module 1) respect these boundaries, maintaining their integrity even when retrieved in isolation.
