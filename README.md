# RAG React Frontend - AI Integration

A modern React frontend application with AI integration featuring:
- **LLM API Integration**: OpenAI GPT-3.5-turbo for conversational AI
- **RAG Pipeline**: Retrieval-Augmented Generation for context-aware responses
- **Vector Store**: In-memory vector store with embeddings for semantic search

## Features

- 🎨 Beautiful, modern UI with gradient design
- 💬 Interactive chat interface
- 🤖 RAG-powered AI responses
- 🔍 Semantic search using vector embeddings
- 📚 Knowledge base with sample documents
- ⚡ Fast development with Vite

## Project Structure

```
rag/
├── src/
│   ├── components/
│   │   ├── ChatInterface.jsx    # Main chat component
│   │   └── ChatInterface.css    # Chat styling
│   ├── App.jsx                  # Root component
│   ├── App.css                  # App styling
│   ├── main.jsx                 # Entry point
│   └── index.css                # Global styles
├── server/
│   ├── index.js                 # Express server
│   ├── rag-service.js           # RAG pipeline logic
│   └── vector-store.js          # Vector store & embeddings
├── package.json
├── vite.config.js
└── README.md
```

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Create a `.env` file in the root directory:

```bash
OPENAI_API_KEY=your_openai_api_key_here
```

Get your API key from [OpenAI Platform](https://platform.openai.com/api-keys)

### 3. Run the Application

You need to run both the frontend and backend:

**Terminal 1 - Backend Server:**
```bash
npm run server
```

**Terminal 2 - Frontend:**
```bash
npm run dev
```

The frontend will be available at `http://localhost:3000`
The backend server will run on `http://localhost:3001`

## How It Works

### RAG Pipeline

1. **User Query**: User sends a message through the chat interface
2. **Embedding Generation**: Query is converted to a vector embedding using OpenAI's embedding model
3. **Document Retrieval**: Similar documents are retrieved from the knowledge base using cosine similarity
4. **Context Augmentation**: Retrieved documents are used as context for the LLM
5. **Response Generation**: OpenAI GPT-3.5-turbo generates a response based on the context and user query

### Knowledge Base

The application includes a sample knowledge base with information about:
- React
- RAG (Retrieval-Augmented Generation)
- Vite
- OpenAI API
- Vector Embeddings
- Express.js

You can extend the knowledge base by adding documents to `server/vector-store.js`.

## Technologies Used

- **React 18**: Frontend framework
- **Vite**: Build tool and dev server
- **Express.js**: Backend server
- **OpenAI API**: LLM and embeddings
- **Axios**: HTTP client
- **CSS3**: Modern styling with gradients and animations

## Future Enhancements

- Replace in-memory vector store with a proper vector database (Pinecone, Weaviate, Chroma)
- Add document upload functionality
- Implement user authentication
- Add conversation history persistence
- Support for multiple LLM providers
- Streaming responses for better UX

## License

MIT

