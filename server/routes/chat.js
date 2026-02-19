import { Router } from 'express';
import { chatWithGrok } from '../services/grok.js';

const router = Router();

// POST /api/chat - standard response
router.post('/', async (req, res) => {
  const { messages, systemPrompt } = req.body;

  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: 'messages array is required' });
  }

  try {
    const completion = await chatWithGrok(messages, systemPrompt, false);
    const reply = completion.choices[0].message;
    res.json({ message: reply });
  } catch (err) {
    console.error('Grok API error:', err.message);
    res.status(500).json({ error: 'Failed to get response from Grok API' });
  }
});

// POST /api/chat/stream - streaming SSE response
router.post('/stream', async (req, res) => {
  const { messages, systemPrompt } = req.body;

  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: 'messages array is required' });
  }

  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');

  try {
    const stream = await chatWithGrok(messages, systemPrompt, true);

    for await (const chunk of stream) {
      const delta = chunk.choices[0]?.delta?.content;
      if (delta) {
        res.write(`data: ${JSON.stringify({ token: delta })}\n\n`);
      }
    }

    res.write('data: [DONE]\n\n');
    res.end();
  } catch (err) {
    console.error('Grok streaming error:', err.message);
    res.write(`data: ${JSON.stringify({ error: 'Stream failed' })}\n\n`);
    res.end();
  }
});

export default router;
