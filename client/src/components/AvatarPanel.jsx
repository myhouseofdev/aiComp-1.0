import { useRef, useEffect } from 'react';
import './AvatarPanel.css';

export default function AvatarPanel({ isSpeaking, isListening, camStream, onToggleCamera, onStopSpeaking }) {
  const videoRef = useRef(null);

  useEffect(() => {
    if (videoRef.current && camStream) {
      videoRef.current.srcObject = camStream;
    }
  }, [camStream]);

  const state = isListening ? 'listening' : isSpeaking ? 'speaking' : 'idle';

  return (
    <div className="avatar-panel">
      <div className="avatar-header">
        <span className="avatar-name">Luna</span>
        <span className={`status-dot ${state}`}></span>
        <span className="status-label">
          {state === 'speaking' ? 'Speaking...' : state === 'listening' ? 'Listening...' : 'Online'}
        </span>
      </div>

      <div className={`avatar-container ${state}`}>
        <div className="avatar-glow"></div>
        <div className="avatar-face">
          <div className="avatar-emoji">
            {state === 'speaking' ? '🗣️' : state === 'listening' ? '👂' : '😊'}
          </div>
          <div className="sound-waves">
            {(isSpeaking || isListening) && (
              <>
                <span></span><span></span><span></span>
                <span></span><span></span>
              </>
            )}
          </div>
        </div>
        <div className="orbit orbit-1"></div>
        <div className="orbit orbit-2"></div>
      </div>

      {camStream && (
        <div className="user-cam">
          <video ref={videoRef} autoPlay muted playsInline className="cam-video" />
          <span className="cam-label">You</span>
        </div>
      )}

      <div className="avatar-controls">
        <button
          className={`ctrl-btn ${camStream ? 'active' : ''}`}
          onClick={onToggleCamera}
          title={camStream ? 'Turn off camera' : 'Turn on camera'}
        >
          {camStream ? '📷' : '📷'} Cam {camStream ? 'ON' : 'OFF'}
        </button>
        {isSpeaking && (
          <button className="ctrl-btn mute" onClick={onStopSpeaking} title="Stop speaking">
            🔇 Mute
          </button>
        )}
      </div>

      <div className="avatar-footer">
        <span>Powered by Grok</span>
      </div>
    </div>
  );
}
