const { OpenAI } = require("openai");
const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

async function answerWithLLM(question, context) {
  const response = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      {
        role: "system",
        content: "You are a helpful HR assistant. Answer only from the provided context."
      },
      {
        role: "user",
        content: `
Context:
${context}

Question:
${question}
        `
      }
    ]
  });

  return response.choices[0].message.content;
}

module.exports = { answerWithLLM };