import express from 'express'
import { GoogleGenerativeAI } from '@google/generative-ai'

const router = express.Router()
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY)

// Available models
export const MODELS = {
  'gemini-1.5-flash': 'Gemini 1.5 Flash (Fast)',
  'gemini-1.5-pro': 'Gemini 1.5 Pro (Powerful)',
  'gemini-2.0-flash': 'Gemini 2.0 Flash (Latest)',
}

// GET available models
router.get('/models', (req, res) => {
  res.json({ models: MODELS })
})

// POST streaming chat
router.post('/stream', async (req, res) => {
  const { messages, model = 'gemini-1.5-flash' } = req.body

  if (!messages || messages.length === 0) {
    return res.status(400).json({ error: 'Messages are required' })
  }

  // Set headers for SSE streaming
  res.setHeader('Content-Type', 'text/event-stream')
  res.setHeader('Cache-Control', 'no-cache')
  res.setHeader('Connection', 'keep-alive')

  try {
    const geminiModel = genAI.getGenerativeModel({ model })

    // Convert messages to Gemini format
    const history = messages.slice(0, -1).map(msg => ({
      role: msg.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: msg.content }],
    }))

    const lastMessage = messages[messages.length - 1].content

    const chat = geminiModel.startChat({ history })
    const result = await chat.sendMessageStream(lastMessage)

    for await (const chunk of result.stream) {
      const text = chunk.text()
      if (text) {
        res.write(`data: ${JSON.stringify({ text })}\n\n`)
      }
    }

    res.write(`data: ${JSON.stringify({ done: true })}\n\n`)
    res.end()

  } catch (error) {
    console.error('Gemini API error:', error)
    res.write(`data: ${JSON.stringify({ error: error.message })}\n\n`)
    res.end()
  }
})

export default router