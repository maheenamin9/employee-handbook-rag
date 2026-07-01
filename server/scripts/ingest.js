require("dotenv").config();

const path = require("path");
const { extractText } = require("../src/services/pdf.service");
const { chunkText } = require("../src/services/chunk.service");
const { getEmbedding } = require("../src/services/embedding.service");
const vectorStore = require("../src/services/vectorStore.service");

async function ingest() {
  const pdfPath = path.join(__dirname, "../src/data/handbook.pdf");

  console.log("Extracting PDF...");
  const text = await extractText(pdfPath);

  console.log("Chunking...");
  const chunks = chunkText(text);

  console.log("Initializing vector store...");
  vectorStore.init(chunks.length);

  console.log("Creating embeddings...");

  for (let i = 0; i < chunks.length; i++) {
    const embedding = await getEmbedding(chunks[i]);

    vectorStore.addVector(embedding, {
      text: chunks[i],
      index: i,
    });

    console.log(`Processed chunk ${i + 1}/${chunks.length}`);
  }

  console.log("Saving index...");
  vectorStore.save();


  console.log("Ingestion complete!");
}

ingest();