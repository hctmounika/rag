import OpenAI from 'openai'
import { createEmbedding, searchSimilarDocuments, initializeKnowledgeBase } from './vector-store.js'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || ''
})

// Initialize knowledge base on startup
initializeKnowledgeBase()

export async function chatWithRAG(userMessage, conversationHistory) {
  try {
    // Step 1: Generate embedding for the user query
    const queryEmbedding = await createEmbedding(userMessage)

    // Step 2: Retrieve relevant documents from knowledge base
    const relevantDocs = await searchSimilarDocuments(queryEmbedding, topK = 3)

    // Step 3: Build context from retrieved documents
    const context = relevantDocs
      .map(doc => doc.content)
      .join('\n\n')

    // Step 4: Create system prompt with RAG context
    const systemPrompt = `You are a helpful AI assistant. Use the following context information to answer the user's question. If the context doesn't contain relevant information, use your general knowledge to provide a helpful answer.

Context:
${context || 'No specific context available. Use your general knowledge.'}

Please provide a clear, concise, and accurate answer based on the context provided.`

    // Step 5: Prepare messages for chat completion
    const messages = [
      { role: 'system', content: systemPrompt },
      ...conversationHistory.slice(-5), // Keep last 5 messages for context
      { role: 'user', content: userMessage }
    ]

    // Step 6: Call OpenAI API
    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: messages,
      temperature: 0.7,
      max_tokens: 500
    })

    return completion.choices[0].message.content
  } catch (error) {
    console.error('Error in chatWithRAG:', error)
    throw new Error(`Failed to generate response: ${error.message}`)
  }
}

