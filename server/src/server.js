require("dotenv").config();
const express = require("express");
const vectorStore = require("./services/vectorStore.service");
const { getEmbedding } = require("./services/embedding.service");
const { answerWithLLM } = require("./services/llm.service");

const app = express();
app.use(express.json());

// ✅ LOAD EXISTING INDEX
vectorStore.load();
console.log("Vector DB loaded");

app.post("/query", async (req, res) => {
  try {
    const { question } = req.body;
    const queryEmbedding = await getEmbedding(question);
    const results = vectorStore.search(queryEmbedding, 5);
    const context = results.map(r => r.text).join("\n\n");
    const answer = await answerWithLLM(question, context);

    res.json({
      answer,
      sources: results,
    });

  } catch (err) {
    console.error(err);

    res.status(500).json({
      error: err.message
    });
  }
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});