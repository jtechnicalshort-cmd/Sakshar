import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import OpenAI from 'openai'
import path from 'path'
import { fileURLToPath } from 'url'

dotenv.config()

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const app = express()
const PORT = process.env.PORT || 3001

app.use(cors())
app.use(express.json({ limit: '2mb' }))

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'SAKSHAR AI', version: '1.0.0' })
})

/**
 * AI Chat endpoint
 *
 * Supported providers (set via .env):
 * - OPENAI_API_KEY          → uses OpenAI (or any OpenAI-compatible endpoint)
 * - GROQ_API_KEY            → uses Groq (fast & free tier available)
 * - OPENROUTER_API_KEY      → uses OpenRouter
 *
 * Optional:
 * - AI_BASE_URL             → custom base URL (e.g. https://api.groq.com/openai/v1)
 * - AI_MODEL                → model name (default: gpt-4o-mini or llama-3.1-70b-versatile for Groq)
 */
app.post('/api/chat', async (req, res) => {
  try {
    const { messages } = req.body

    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: 'messages array is required' })
    }

    // Determine provider
    const groqKey = process.env.GROQ_API_KEY
    const openRouterKey = process.env.OPENROUTER_API_KEY
    const openaiKey = process.env.OPENAI_API_KEY

    let client: OpenAI
    let model = process.env.AI_MODEL || 'gpt-4o-mini'

    if (groqKey) {
      client = new OpenAI({
        apiKey: groqKey,
        baseURL: 'https://api.groq.com/openai/v1',
      })
      model = process.env.AI_MODEL || 'llama-3.3-70b-versatile'
    } else if (openRouterKey) {
      client = new OpenAI({
        apiKey: openRouterKey,
        baseURL: 'https://openrouter.ai/api/v1',
        defaultHeaders: {
          'HTTP-Referer': 'https://sakshar-ai.local',
          'X-Title': 'SAKSHAR AI',
        },
      })
      model = process.env.AI_MODEL || 'openai/gpt-4o-mini'
    } else if (openaiKey) {
      client = new OpenAI({
        apiKey: openaiKey,
        baseURL: process.env.AI_BASE_URL || undefined,
      })
      model = process.env.AI_MODEL || 'gpt-4o-mini'
    } else {
      return res.status(503).json({
        error:
          'No AI API key configured. Please set GROQ_API_KEY, OPENAI_API_KEY or OPENROUTER_API_KEY in the .env file. See README.md for instructions.',
      })
    }

    const completion = await client.chat.completions.create({
      model,
      messages: messages.map((m: any) => ({
        role: m.role,
        content: m.content,
      })),
      temperature: 0.7,
      max_tokens: 2048,
    })

    const content = completion.choices[0]?.message?.content || 'No response generated.'

    res.json({
      content,
      model,
      usage: completion.usage,
    })
  } catch (err: any) {
    console.error('AI API Error:', err.message)
    res.status(500).json({
      error: err.message || 'Failed to generate response. Check your API key and model name.',
    })
  }
})

// Serve static in production (optional)
if (process.env.NODE_ENV === 'production') {
  const dist = path.join(__dirname, '../dist')
  app.use(express.static(dist))
  app.get('*', (_req, res) => {
    res.sendFile(path.join(dist, 'index.html'))
  })
}

app.listen(PORT, () => {
  console.log(`\n🚀 SAKSHAR AI server running on http://localhost:${PORT}`)
  console.log(`   Health: http://localhost:${PORT}/api/health`)
  if (!process.env.GROQ_API_KEY && !process.env.OPENAI_API_KEY && !process.env.OPENROUTER_API_KEY) {
    console.log(`\n⚠️  No AI API key found. Create a .env file (see .env.example)`)
  } else {
    console.log(`   AI provider configured ✓`)
  }
  console.log('')
})
