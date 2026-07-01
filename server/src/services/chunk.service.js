function chunkText(text, size = 500, overlap = 100) {
  const chunks = [];
  let i = 0;

  while (i < text.length) {
    const chunk = text.slice(i, i + size);
    chunks.push(chunk);
    i += size - overlap;
  }

  return chunks;
}

module.exports = { chunkText };