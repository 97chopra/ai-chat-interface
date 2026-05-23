import { createContext, useContext, useState, useEffect } from 'react'
import { v4 as uuidv4 } from 'uuid'

const SessionContext = createContext()

export function SessionProvider({ children }) {
  const [sessions, setSessions] = useState(() => {
    const saved = localStorage.getItem('chat-sessions')
    return saved ? JSON.parse(saved) : []
  })

  const [activeSessionId, setActiveSessionId] = useState(() => {
    return localStorage.getItem('active-session-id') || null
  })

  // Save to localStorage whenever sessions change
  useEffect(() => {
    localStorage.setItem('chat-sessions', JSON.stringify(sessions))
  }, [sessions])

  useEffect(() => {
    if (activeSessionId) {
      localStorage.setItem('active-session-id', activeSessionId)
    }
  }, [activeSessionId])

  const createSession = () => {
    const newSession = {
      id: uuidv4(),
      title: 'New Chat',
      messages: [],
      createdAt: new Date().toISOString(),
      model: 'llama-3.3-70b-versatile'
    }
    setSessions(prev => [newSession, ...prev])
    setActiveSessionId(newSession.id)
    return newSession.id
  }

  const deleteSession = (id) => {
    setSessions(prev => prev.filter(s => s.id !== id))
    if (activeSessionId === id) {
      const remaining = sessions.filter(s => s.id !== id)
      setActiveSessionId(remaining.length > 0 ? remaining[0].id : null)
    }
  }

  const updateSession = (id, updates) => {
    setSessions(prev => prev.map(s => s.id === id ? { ...s, ...updates } : s))
  }

  const activeSession = sessions.find(s => s.id === activeSessionId) || null

  return (
    <SessionContext.Provider value={{
      sessions,
      activeSessionId,
      activeSession,
      setActiveSessionId,
      createSession,
      deleteSession,
      updateSession
    }}>
      {children}
    </SessionContext.Provider>
  )
}

export function useSession() {
  return useContext(SessionContext)
}