import { useState, useEffect } from 'react'
import { v4 as uuidv4 } from 'uuid'
import { SessionProvider, useSession } from './context/SessionContext'
import Sidebar from './components/Sidebar'
import ChatWindow from './components/ChatWindow'
import InputBar from './components/InputBar'
import ModelSelector from './components/ModelSelector'
import useChat from './hooks/useChat'

function ChatApp() {
  const {
    sessions,
    activeSessionId,
    activeSession,
    createSession,
    deleteSession,
    updateSession,
    setActiveSessionId
  } = useSession()

  const { messages, isStreaming, sendMessage, clearMessages } = useChat()
  const [selectedModel, setSelectedModel] = useState('llama-3.3-70b-versatile')

  // Load messages when session changes
  useEffect(() => {
    if (activeSession) {
      setSelectedModel(activeSession.model || 'llama-3.3-70b-versatile')
    }
  }, [activeSessionId])

  // Save messages to session whenever they change
  useEffect(() => {
    if (activeSessionId && messages.length > 0) {
      const title = messages[0].content.slice(0, 30) + '...'
      updateSession(activeSessionId, { messages, title })
    }
  }, [messages])

  const handleNewSession = () => {
    clearMessages()
    createSession()
  }

  const handleSelectSession = (id) => {
    setActiveSessionId(id)
    const session = sessions.find(s => s.id === id)
    if (session) {
      updateSession(id, { messages: session.messages })
    }
  }

  const handleSend = (content) => {
    if (!activeSessionId) {
      createSession()
    }
    sendMessage(content, selectedModel)
  }

  const handleModelChange = (model) => {
    setSelectedModel(model)
    if (activeSessionId) {
      updateSession(activeSessionId, { model })
    }
  }

  return (
    <div className="flex h-screen bg-gray-950 text-white overflow-hidden">
      {/* Sidebar */}
      <Sidebar
        sessions={sessions}
        activeSessionId={activeSessionId}
        onSelectSession={handleSelectSession}
        onNewSession={handleNewSession}
        onDeleteSession={deleteSession}
      />

      {/* Main chat area */}
      <div className="flex flex-col flex-1 overflow-hidden">
        {/* Top bar */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-gray-700 bg-gray-900">
          <h2 className="text-sm font-medium text-gray-300">
            {activeSession?.title || 'New Chat'}
          </h2>
          <ModelSelector
            selectedModel={selectedModel}
            onModelChange={handleModelChange}
          />
        </div>

        {/* Messages */}
        <ChatWindow messages={activeSession?.messages || messages} />

        {/* Input */}
        <InputBar onSend={handleSend} isStreaming={isStreaming} />
      </div>
    </div>
  )
}

function App() {
  return (
    <SessionProvider>
      <ChatApp />
    </SessionProvider>
  )
}

export default App