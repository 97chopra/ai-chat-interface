import express from 'express'
import Groq from 'groq-sdk'
import dotenv from 'dotenv'

dotenv.config()

const router = express.Router()
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY })

// Available models
export const MODELS = {
  'llama3-8b-8192': 'Llama 3 8B ⚡ Fast',
  'llama3-70b-8192': 'Llama 3 70B 🧠 Powerful',
  'mixtral-8x7b-32768': 'Mixtral 8x7B 🚀 Latest',
}

// GET available models
router.get('/models', (req, res) => {
  res.json({ models: MODELS })
})

// POST streaming chat
router.post('/stream', async (req, res) => {
  const { messages, model = 'llama-3.3-70b-versatile' } = req.body

  if (!messages || messages.length === 0) {
    return res.status(400).json({ error: 'Messages are required' })
  }

  // Set headers for SSE streaming
  res.setHeader('Content-Type', 'text/event-stream')
  res.setHeader('Cache-Control', 'no-cache')
  res.setHeader('Connection', 'keep-alive')

  try {
    const stream = await groq.chat.completions.create({
      messages: messages.map(msg => ({
        role: msg.role === 'assistant' ? 'assistant' : 'user',
        content: msg.content
      })),
      model,
      stream: true,
    })

    for await (const chunk of stream) {
      const text = chunk.choices[0]?.delta?.content || ''
      if (text) {
        res.write(`data: ${JSON.stringify({ text })}\n\n`)
      }
    }

    res.write(`data: ${JSON.stringify({ done: true })}\n\n`)
    res.end()

  } catch (error) {
    console.error('Groq API error:', error)
    res.write(`data: ${JSON.stringify({ error: error.message })}\n\n`)
    res.end()
  }
})

export default router