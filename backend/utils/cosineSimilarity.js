// Compares two embeddings (lists of numbers).
// A score close to 1 means the two texts have a similar meaning.
function cosineSimilarity(vecA, vecB) {
    // Embeddings of different lengths cannot be compared
    if (vecA.length !== vecB.length) {
        return 0;
    }

    let dotProduct = 0;
    let normA = 0;
    let normB = 0;

    for (let i = 0; i < vecA.length; i++) {
        dotProduct += vecA[i] * vecB[i];
        normA += vecA[i] * vecA[i];
        normB += vecB[i] * vecB[i];
    }

    normA = Math.sqrt(normA);
    normB = Math.sqrt(normB);

    // Avoid dividing by zero, which would give NaN
    if (normA === 0 || normB === 0) {
        return 0;
    }

    return dotProduct / (normA * normB);
}

module.exports = cosineSimilarity;
