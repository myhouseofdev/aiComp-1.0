import React, { useState } from 'react';

const styles = {
  container: {
    display: 'flex',
    gap: '10px',
    padding: '12px 16px',
    borderTop: '1px solid rgba(255,255,255,0.07)',
    alignItems: 'flex-end',
  },
  textarea: {
    flex: 1,
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: '12px',
    color: '#e8e8f0',
    fontSize: '14px',
    padding: '10px 14px',
    resize: 'none',
    outline: 'none',
    fontFamily: 'inherit',
    lineHeight: '1.5',
    maxHeight: '120px',
    transition: 'border-color 0.2s',
  },
  sendBtn: {
    background: 'linear-gradient(135deg, #7c3aed, #4f46e5)',
    border: 'none',
    borderRadius: '12px',
    color: '#fff',
    cursor: 'pointer',
    fontSize: '18px',
    padding: '10px 16px',
    transition: 'opacity 0.2s, transform 0.1s',
  },
  voiceBtn: (listening) => ({
    background: listening
      ? 'rgba(239,68,68,0.2)'
      : 'rgba(255,255,255,0.06)',
    border: `1px solid ${listening ? 'rgba(239,68,68,0.6)' : 'rgba(255,255,255,0.1)'}`,
    borderRadius: '12px',
    color: listening ? '#ef4444' : '#9b9bb0',
    cursor: 'pointer',
    fontSize: '18px',
    padding: '10px 14px',
    transition: 'all 0.2s',
  }),
};

export default function ChatInput({ onSend, onVoiceStart, onVoiceStop, listening, disabled }) {
  const [text, setText] = useState('');

  const handleSend = () => {
    if (!text.trim() || disabled) return;
    onSend(text.trim());
    setText('');
  };

  const handleKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div style={styles.container}>
      <button
        style={styles.voiceBtn(listening)}
        onClick={listening ? onVoiceStop : onVoiceStart}
        title={listening ? 'Stop listening' : 'Voice input'}
      >
        {listening ? '⏹' : '🎤'}
      </button>
      <textarea
        style={styles.textarea}
        rows={1}
        placeholder="Type a message..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={handleKey}
        disabled={disabled}
      />
      <button
        style={{ ...styles.sendBtn, opacity: (!text.trim() || disabled) ? 0.4 : 1 }}
        onClick={handleSend}
        disabled={!text.trim() || disabled}
      >
        ➤
      </button>
    </div>
  );
}
