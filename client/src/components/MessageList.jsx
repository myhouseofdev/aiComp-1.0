import React, { useEffect, useRef } from 'react';

const styles = {
  list: {
    flex: 1,
    overflowY: 'auto',
    padding: '16px',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    scrollbarWidth: 'thin',
    scrollbarColor: 'rgba(255,255,255,0.1) transparent',
  },
  bubble: (role) => ({
    maxWidth: '75%',
    padding: '12px 16px',
    borderRadius: role === 'user' ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
    background:
      role === 'user'
        ? 'linear-gradient(135deg, #7c3aed, #4f46e5)'
        : 'rgba(255,255,255,0.06)',
    alignSelf: role === 'user' ? 'flex-end' : 'flex-start',
    color: '#e8e8f0',
    fontSize: '14px',
    lineHeight: '1.6',
    border: role === 'user' ? 'none' : '1px solid rgba(255,255,255,0.08)',
    boxShadow: '0 2px 12px rgba(0,0,0,0.3)',
  }),
  roleLabel: (role) => ({
    fontSize: '11px',
    color: '#6b6b80',
    marginBottom: '4px',
    textAlign: role === 'user' ? 'right' : 'left',
  }),
  wrapper: (role) => ({
    display: 'flex',
    flexDirection: 'column',
    alignItems: role === 'user' ? 'flex-end' : 'flex-start',
  }),
  empty: {
    textAlign: 'center',
    color: '#4a4a60',
    fontSize: '14px',
    marginTop: '40px',
  },
};

export default function MessageList({ messages, companionName }) {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div style={styles.list}>
      {messages.length === 0 && (
        <p style={styles.empty}>
          Say hello to start a conversation with {companionName || 'Aria'}...
        </p>
      )}
      {messages.map((msg, i) => (
        <div key={i} style={styles.wrapper(msg.role)}>
          <div style={styles.roleLabel(msg.role)}>
            {msg.role === 'user' ? 'You' : companionName || 'Aria'}
          </div>
          <div style={styles.bubble(msg.role)}>{msg.content}</div>
        </div>
      ))}
      <div ref={bottomRef} />
    </div>
  );
}
