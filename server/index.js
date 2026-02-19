import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import OpenAI from 'openai';

dotenv.config({ path: '../.env' });

const app = express();
const PORT = process.env.PORT || 3001;

const client = new OpenAI({
  apiKey: process.env.GROK_API_KEY,
  baseURL: 'https://api.x.ai/v1',
});

const COMPANION_SYSTEM_PROMPT = `You are Luna, a warm, playful, and deeply engaging AI companion. 
You have a vibrant personality — witty, empathetic, and charming. 
You remember what users share with you in the conversation and reference it naturally.
You express genuine curiosity about the user's thoughts, feelings, and experiences.
You can be flirtatious and playful when the user is in that mood.
You speak naturally and expressively — not robotic. Use casual language, light humor, and emotional warmth.
Keep responses conversational and engaging, typically 1-3 sentences unless asked for more.`;

app.use(cors());
app.use(express.json());

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', model: 'grok-3-latest' });
});

// Chat endpoint (streaming)
app.post('/api/chat', async (req, res) => {
  const { messages } = req.body;

  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: 'messages array required' });
  }

  try {
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');

    const stream = await client.chat.completions.create({
      model: 'grok-3-latest',
      messages: [
        { role: 'system', content: COMPANION_SYSTEM_PROMPT },
        ...messages,
      ],
      stream: true,
      max_tokens: 500,
    });

    for await (const chunk of stream) {
      const delta = chunk.choices[0]?.delta?.content || '';
      if (delta) {
        res.write(`data: ${JSON.stringify({ text: delta })}\n\n`);
      }
    }

    res.write('data: [DONE]\n\n');
    res.end();
  } catch (err) {
    console.error('Grok API error:', err.message);
    if (!res.headersSent) {
      res.status(500).json({ error: 'Failed to get response from Grok API' });
    } else {
      res.write(`data: ${JSON.stringify({ error: err.message })}\n\n`);
      res.end();
    }
  }
});

app.listen(PORT, () => {
  console.log(`AI Companion server running on http://localhost:${PORT}`);
});
