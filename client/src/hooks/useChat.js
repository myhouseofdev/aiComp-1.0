import { useState, useCallback } from 'react';

export function useChat({ systemPrompt, onReply }) {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const sendMessage = useCallback(
    async (text) => {
      if (!text.trim()) return;

      const userMessage = { role: 'user', content: text };
      const updatedMessages = [...messages, userMessage];
      setMessages(updatedMessages);
      setLoading(true);
      setError(null);

      try {
        const res = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            messages: updatedMessages,
            systemPrompt,
          }),
        });

        if (!res.ok) throw new Error(`Server error: ${res.status}`);

        const data = await res.json();
        const assistantMessage = data.message;

        setMessages((prev) => [...prev, assistantMessage]);
        onReply?.(assistantMessage.content);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    },
    [messages, systemPrompt, onReply]
  );

  const clearMessages = useCallback(() => setMessages([]), []);

  return { messages, loading, error, sendMessage, clearMessages };
}
