import React, { useState, useCallback } from 'react';
import VideoPanel from './components/VideoPanel.jsx';
import MessageList from './components/MessageList.jsx';
import ChatInput from './components/ChatInput.jsx';
import SettingsPanel from './components/SettingsPanel.jsx';
import { useChat } from './hooks/useChat.js';
import { useSpeechToText, useTextToSpeech } from './hooks/useVoice.js';

const DEFAULT_SETTINGS = {
  companionName: 'Aria',
  systemPrompt:
    'You are Aria, a warm and engaging AI companion. You are thoughtful, expressive, and deeply attentive to the person you are speaking with. Respond naturally and conversationally.',
  voiceEnabled: true,
};

const styles = {
  app: {
    minHeight: '100vh',
    background: 'linear-gradient(160deg, #0d0d14 0%, #12101e 100%)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '0',
  },
  header: {
    width: '100%',
    maxWidth: '1100px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '16px 24px',
    borderBottom: '1px solid rgba(255,255,255,0.06)',
  },
  logo: {
    fontSize: '20px',
    fontWeight: '700',
    background: 'linear-gradient(135deg, #a78bfa, #f472b6)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
  },
  settingsBtn: {
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: '10px',
    color: '#9b9bb0',
    cursor: 'pointer',
    fontSize: '20px',
    padding: '6px 12px',
  },
  main: {
    width: '100%',
    maxWidth: '1100px',
    flex: 1,
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '20px',
    padding: '20px 24px',
    height: 'calc(100vh - 70px)',
  },
  chatPanel: {
    background: '#12121e',
    border: '1px solid rgba(255,255,255,0.07)',
    borderRadius: '16px',
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
  },
  leftCol: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },
  error: {
    background: 'rgba(239,68,68,0.1)',
    border: '1px solid rgba(239,68,68,0.3)',
    borderRadius: '8px',
    color: '#f87171',
    fontSize: '13px',
    padding: '8px 12px',
    margin: '0 16px',
  },
  loadingDot: {
    display: 'flex',
    gap: '6px',
    padding: '8px 16px',
    alignItems: 'center',
    color: '#6b6b80',
    fontSize: '13px',
  },
};

export default function App() {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [showSettings, setShowSettings] = useState(false);

  const { speaking, speak, stopSpeaking } = useTextToSpeech();

  const handleReply = useCallback(
    (text) => {
      if (settings.voiceEnabled) speak(text);
    },
    [settings.voiceEnabled, speak]
  );

  const { messages, loading, error, sendMessage } = useChat({
    systemPrompt: settings.systemPrompt,
    onReply: handleReply,
  });

  const handleVoiceResult = useCallback(
    (transcript) => {
      sendMessage(transcript);
    },
    [sendMessage]
  );

  const { listening, startListening, stopListening } = useSpeechToText({
    onResult: handleVoiceResult,
  });

  return (
    <div style={styles.app}>
      <header style={styles.header}>
        <div style={styles.logo}>AI Companion</div>
        <button style={styles.settingsBtn} onClick={() => setShowSettings(true)}>
          ⚙️
        </button>
      </header>

      <main style={styles.main}>
        {/* Left: Video + Info */}
        <div style={styles.leftCol}>
          <VideoPanel speaking={speaking} companionName={settings.companionName} />
        </div>

        {/* Right: Chat */}
        <div style={styles.chatPanel}>
          <MessageList
            messages={messages}
            companionName={settings.companionName}
          />

          {loading && (
            <div style={styles.loadingDot}>
              <span>●</span><span>●</span><span>●</span>
            </div>
          )}

          {error && <div style={styles.error}>{error}</div>}

          <ChatInput
            onSend={sendMessage}
            onVoiceStart={startListening}
            onVoiceStop={stopListening}
            listening={listening}
            disabled={loading}
          />
        </div>
      </main>

      {showSettings && (
        <SettingsPanel
          settings={settings}
          onSave={setSettings}
          onClose={() => setShowSettings(false)}
        />
      )}
    </div>
  );
}
