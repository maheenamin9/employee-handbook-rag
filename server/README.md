# Employee Handbook RAG API

A simple Retrieval-Augmented Generation (RAG) backend using:

- Node.js
- Express.js
- OpenAI Embeddings
- HNSW Vector Store (`hnswlib-node`)
- PDF ingestion

This project allows you to upload an employee handbook PDF, convert it into embeddings, store vectors locally, and query it using AI.

---

# 🚀 Features

- PDF text extraction
- Text chunking
- OpenAI embeddings
- Local vector database
- Semantic search
- AI-powered answers
- Simple Express API

---

# 🧠 Architecture

```text
PDF
 ↓
Text Extraction
 ↓
Chunking
 ↓
Embeddings
 ↓
Vector Store
 ↓
Similarity Search
 ↓
LLM Response
```

---

# ⚙️ Installation

## 1. Clone Project

```bash
git clone <your-repo-url>

cd rag-backend
```

---

## 2. Install Dependencies

```bash
npm install
```

Install required packages:

```bash
npm install express dotenv openai pdf-parse hnswlib-node
```

---

# 🔑 Environment Variables

Create a `.env` file:

```env
OPENAI_API_KEY=your_openai_api_key
```

---

# 📄 Add PDF

Place your PDF inside:

```text
src/data/handbook.pdf
```

---

# 🧪 Build Vector Database

Run ingestion script:

```bash
node scripts/ingest.js
```

This will:

- extract PDF text
- split into chunks
- generate embeddings
- create vector index
- save vectors locally

Generated files:

```text
src/data/vectors.index
src/data/chunks.json
```

---

# 🚀 Start Server

```bash
node src/server.js
```

Server runs on:

```text
http://localhost:3000
```

---

# 🔍 Query API

## Endpoint

```http
POST /query
```

---

## Request Body

```json
{
  "question": "What is the leave policy?"
}
```

---

## Example cURL

```bash
curl --location 'http://localhost:3000/query' \
--header 'Content-Type: application/json' \
--data '{
  "question": "What is the leave policy?"
}'
```

---

## Response

```json
{
  "answer": "Employees are entitled to 20 annual paid leaves...",
  "sources": [
    {
      "text": "Leave policy details...",
      "index": 3
    }
  ]
}
```

---

# 📦 Core Components

## PDF Service

Extracts text from PDF.

```text
pdf.service.js
```

---

## Chunk Service

Splits long text into smaller chunks.

```text
chunk.service.js
```

---

## Embedding Service

Creates vector embeddings using OpenAI.

```text
embedding.service.js
```

---

## Vector Store Service

Stores and searches embeddings locally.

```text
vectorStore.service.js
```

---

## LLM Service

Uses GPT model to generate final answers.

```text
llm.service.js
```

---

# 🧠 RAG Flow

## Ingestion Phase

```text
PDF → Chunks → Embeddings → Vector Store
```

---

## Retrieval Phase

```text
Question → Embedding → Similarity Search → GPT Answer
```

---

# 🛠 Example Tech Stack

| Layer | Technology |
|---|---|
| Backend | Node.js + Express |
| Embeddings | OpenAI |
| Vector DB | hnswlib-node |
| LLM | GPT-4o-mini |
| Parsing | pdf-parse |

---
