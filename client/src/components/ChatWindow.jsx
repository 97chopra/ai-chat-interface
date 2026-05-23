import { useEffect, useRef } from 'react'
import MessageBubble from './MessageBubble'

function ChatWindow({ messages }) {
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  return (
    <div className="flex-1 overflow-y-auto p-4">
      {messages.length === 0 && (
        <div className="flex flex-col items-center justify-center h-full text-center">
          <div className="text-5xl mb-4">🤖</div>
          <h2 className="text-white text-xl font-semibold mb-2">
            How can I help you today?
          </h2>
          <p className="text-gray-500 text-sm max-w-sm">
            Ask me anything — I can help with coding, writing, analysis, and much more.
          </p>
        </div>
      )}

      <div className="max-w-4xl mx-auto">
        {messages.map((message) => (
          <MessageBubble key={message.id} message={message} />
        ))}
      </div>

      <div ref={bottomRef} />
    </div>
  )
}

export default ChatWindow