import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || ''
})

// Simple in-memory vector store
// In production, use a proper vector database like Pinecone, Weaviate, or Chroma
let vectorStore = []

// Sample knowledge base documents
const knowledgeBase = [
  {
    id: '1',
    content: 'React is a JavaScript library for building user interfaces. It was developed by Facebook and is widely used for creating single-page applications and mobile applications.'
  },
  {
    id: '2',
    content: 'RAG (Retrieval-Augmented Generation) is a technique that enhances language model responses by retrieving relevant information from a knowledge base before generating an answer. This improves accuracy and reduces hallucinations.'
  },
  {
    id: '3',
    content: 'Vite is a modern build tool for frontend development that provides fast hot module replacement and optimized production builds. It uses native ES modules in development.'
  },
  {
    id: '4',
    content: 'OpenAI provides various language models including GPT-3.5, GPT-4, and embeddings models. The API allows developers to integrate AI capabilities into their applications.'
  },
  {
    id: '5',
    content: 'Vector embeddings are numerical representations of text that capture semantic meaning. Similar texts have similar embeddings, making them useful for semantic search and retrieval.'
  },
  {
    id: '6',
    content: 'Express.js is a minimal and flexible Node.js web application framework that provides a robust set of features for web and mobile applications. It simplifies server-side development.'
  }
]

export async function createEmbedding(text) {
  try {
    const response = await openai.embeddings.create({
      model: 'text-embedding-3-small',
      input: text
    })
    return response.data[0].embedding
  } catch (error) {
    console.error('Error creating embedding:', error)
    throw error
  }
}

// Cosine similarity function
function cosineSimilarity(vecA, vecB) {
  if (vecA.length !== vecB.length) {
    throw new Error('Vectors must have the same length')
  }

  let dotProduct = 0
  let normA = 0
  let normB = 0

  for (let i = 0; i < vecA.length; i++) {
    dotProduct += vecA[i] * vecB[i]
    normA += vecA[i] * vecA[i]
    normB += vecB[i] * vecB[i]
  }

  return dotProduct / (Math.sqrt(normA) * Math.sqrt(normB))
}

export async function searchSimilarDocuments(queryEmbedding, topK = 3) {
  // Calculate similarity scores
  const scoredDocs = vectorStore.map(doc => ({
    ...doc,
    score: cosineSimilarity(queryEmbedding, doc.embedding)
  }))

  // Sort by score (descending) and return top K
  scoredDocs.sort((a, b) => b.score - a.score)
  return scoredDocs.slice(0, topK)
}

export async function initializeKnowledgeBase() {
  console.log('📚 Initializing knowledge base with embeddings...')
  
  // Create embeddings for all documents
  for (const doc of knowledgeBase) {
    try {
      const embedding = await createEmbedding(doc.content)
      vectorStore.push({
        id: doc.id,
        content: doc.content,
        embedding: embedding
      })
    } catch (error) {
      console.error(`Error creating embedding for document ${doc.id}:`, error)
    }
  }

  console.log(`✅ Knowledge base initialized with ${vectorStore.length} documents`)
}

