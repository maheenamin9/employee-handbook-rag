const hnswlib = require("hnswlib-node");
const fs = require("fs");

class VectorStore {
  constructor(dim = 1536) {
    this.dim = dim;
    this.index = new hnswlib.HierarchicalNSW("cosine", dim);
    this.metadata = [];
  }

  init(size) {
    this.index.initIndex(size);
  }

  addVector(vector, meta) {
    const id = this.metadata.length;

    this.index.addPoint(vector, id);

    this.metadata.push(meta);
  }

  search(vector, k = 5) {
    const result = this.index.searchKnn(vector, k);

    return result.neighbors.map((id) => this.metadata[id]);
  }

  save() {
    this.index.writeIndexSync("./src/data/vectors.index");

    fs.writeFileSync(
      "./src/data/chunks.json",
      JSON.stringify(this.metadata, null, 2)
    );
  }

  load() {
    this.index.readIndexSync("./src/data/vectors.index");

    this.metadata = JSON.parse(
      fs.readFileSync("./src/data/chunks.json")
    );
  }
}

module.exports = new VectorStore();