import OpenAI from 'openai';

const client = new OpenAI({
  apiKey: process.env.GROK_API_KEY,
  baseURL: 'https://api.x.ai/v1',
});

const DEFAULT_SYSTEM_PROMPT = `You are Aria, a warm and engaging AI companion. You are thoughtful,
expressive, and deeply attentive to the person you are speaking with. You remember details from
the conversation, respond with personality, and make the user feel genuinely heard and valued.
Keep responses conversational and natural. You can be playful, empathetic, or serious depending
on the mood of the conversation.`;

export async function chatWithGrok(messages, systemPrompt, stream = false) {
  const systemMessage = {
    role: 'system',
    content: systemPrompt || DEFAULT_SYSTEM_PROMPT,
  };

  const response = await client.chat.completions.create({
    model: 'grok-2-latest',
    messages: [systemMessage, ...messages],
    stream,
    max_tokens: 512,
    temperature: 0.8,
  });

  return response;
}
