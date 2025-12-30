import { useState } from 'react'
import ChatInterface from './components/ChatInterface'
import './App.css'

function App() {
  return (
    <div className="App">
      <div className="container">
        <header className="header">
          <h1>🤖 RAG AI Chat</h1>
          <p>Ask questions with AI-powered retrieval-augmented generation</p>
        </header>
        <ChatInterface />
      </div>
    </div>
  )
}

export default App

