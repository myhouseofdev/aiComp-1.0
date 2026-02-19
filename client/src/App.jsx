import { useState, useRef, useEffect, useCallback } from 'react';
import AvatarPanel from './components/AvatarPanel.jsx';
import ChatWindow from './components/ChatWindow.jsx';
import InputBar from './components/InputBar.jsx';
import './App.css';

export default function App() {
  const [messages, setMessages] = useState([
    { role: 'assistant', content: "Hey! I'm Luna 💫 Your AI companion. I'm here to chat, listen, and keep you company. What's on your mind?" }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [camStream, setCamStream] = useState(null);
  const speechSynthRef = useRef(window.speechSynthesis);
  const utteranceRef = useRef(null);

  const speakText = useCallback((text) => {
    if (!speechSynthRef.current) return;
    speechSynthRef.current.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.95;
    utterance.pitch = 1.1;
    const voices = speechSynthRef.current.getVoices();
    const preferred = voices.find(v =>
      v.name.toLowerCase().includes('female') ||
      v.name.toLowerCase().includes('woman') ||
      v.name.toLowerCase().includes('samantha') ||
      v.name.toLowerCase().includes('victoria')
    );
    if (preferred) utterance.voice = preferred;
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    utteranceRef.current = utterance;
    speechSynthRef.current.speak(utterance);
  }, []);

  const sendMessage = useCallback(async (text) => {
    if (!text.trim()) return;

    const userMsg = { role: 'user', content: text };
    const updatedMessages = [...messages, userMsg];
    setMessages(updatedMessages);
    setIsTyping(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: updatedMessages.map(m => ({ role: m.role, content: m.content }))
        }),
      });

      if (!response.ok) throw new Error('Server error');

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let assistantText = '';
      let assistantMsgAdded = false;

      setIsTyping(false);

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value);
        const lines = chunk.split('\n').filter(l => l.startsWith('data:'));

        for (const line of lines) {
          const data = line.replace('data: ', '').trim();
          if (data === '[DONE]') break;
          try {
            const parsed = JSON.parse(data);
            if (parsed.text) {
              assistantText += parsed.text;
              if (!assistantMsgAdded) {
                setMessages(prev => [...prev, { role: 'assistant', content: assistantText }]);
                assistantMsgAdded = true;
              } else {
                setMessages(prev => {
                  const updated = [...prev];
                  updated[updated.length - 1] = { role: 'assistant', content: assistantText };
                  return updated;
                });
              }
            }
          } catch {}
        }
      }

      if (assistantText) {
        speakText(assistantText);
      }
    } catch (err) {
      setIsTyping(false);
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: "Hmm, I had trouble connecting. Mind trying again? 💙"
      }]);
    }
  }, [messages, speakText]);

  const toggleCamera = useCallback(async () => {
    if (camStream) {
      camStream.getTracks().forEach(t => t.stop());
      setCamStream(null);
    } else {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
        setCamStream(stream);
      } catch {
        alert('Camera access denied.');
      }
    }
  }, [camStream]);

  const stopSpeaking = useCallback(() => {
    speechSynthRef.current?.cancel();
    setIsSpeaking(false);
  }, []);

  return (
    <div className="app-layout">
      <AvatarPanel
        isSpeaking={isSpeaking}
        isListening={isListening}
        camStream={camStream}
        onToggleCamera={toggleCamera}
        onStopSpeaking={stopSpeaking}
      />
      <div className="chat-panel">
        <ChatWindow messages={messages} isTyping={isTyping} />
        <InputBar
          onSend={sendMessage}
          isListening={isListening}
          setIsListening={setIsListening}
          disabled={isTyping}
        />
      </div>
    </div>
  );
}
