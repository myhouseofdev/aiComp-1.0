import { useState, useRef, useEffect, useCallback } from 'react';
import './InputBar.css';

export default function InputBar({ onSend, isListening, setIsListening, disabled }) {
  const [text, setText] = useState('');
  const recognitionRef = useRef(null);
  const inputRef = useRef(null);

  const initSpeechRecognition = useCallback(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) return null;

    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.lang = 'en-US';

    recognition.onresult = (event) => {
      const transcript = Array.from(event.results)
        .map(r => r[0].transcript)
        .join('');
      setText(transcript);
      if (event.results[event.results.length - 1].isFinal) {
        setIsListening(false);
        onSend(transcript);
        setText('');
      }
    };

    recognition.onerror = () => setIsListening(false);
    recognition.onend = () => setIsListening(false);

    return recognition;
  }, [onSend, setIsListening]);

  const toggleVoice = useCallback(() => {
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
    } else {
      const recognition = initSpeechRecognition();
      if (!recognition) {
        alert('Speech recognition not supported in this browser.');
        return;
      }
      recognitionRef.current = recognition;
      recognition.start();
      setIsListening(true);
    }
  }, [isListening, initSpeechRecognition, setIsListening]);

  const handleSubmit = useCallback((e) => {
    e?.preventDefault();
    if (!text.trim() || disabled) return;
    onSend(text);
    setText('');
  }, [text, disabled, onSend]);

  const handleKeyDown = useCallback((e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  }, [handleSubmit]);

  return (
    <form className="input-bar" onSubmit={handleSubmit}>
      <button
        type="button"
        className={`voice-btn ${isListening ? 'active' : ''}`}
        onClick={toggleVoice}
        title={isListening ? 'Stop listening' : 'Start voice input'}
      >
        {isListening ? '⏹' : '🎙️'}
      </button>

      <textarea
        ref={inputRef}
        className="text-input"
        value={text}
        onChange={e => setText(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={isListening ? 'Listening...' : 'Say something to Luna...'}
        rows={1}
        disabled={disabled || isListening}
      />

      <button
        type="submit"
        className="send-btn"
        disabled={!text.trim() || disabled}
        title="Send message"
      >
        ➤
      </button>
    </form>
  );
}
