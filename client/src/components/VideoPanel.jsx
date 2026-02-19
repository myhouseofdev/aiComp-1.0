import React, { useEffect, useRef, useState } from 'react';

const styles = {
  panel: {
    position: 'relative',
    width: '100%',
    background: '#12121e',
    borderRadius: '16px',
    overflow: 'hidden',
    aspectRatio: '16/9',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    border: '1px solid rgba(255,255,255,0.07)',
  },
  avatar: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block',
  },
  avatarPlaceholder: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '12px',
  },
  avatarCircle: (speaking) => ({
    width: '120px',
    height: '120px',
    borderRadius: '50%',
    background: 'linear-gradient(135deg, #7c3aed, #db2777)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '56px',
    boxShadow: speaking
      ? '0 0 0 8px rgba(219,39,119,0.3), 0 0 0 16px rgba(219,39,119,0.1)'
      : '0 0 0 0px transparent',
    transition: 'box-shadow 0.3s ease',
    animation: speaking ? 'pulse 1.5s infinite' : 'none',
  }),
  avatarName: {
    color: '#e8e8f0',
    fontSize: '18px',
    fontWeight: '600',
    letterSpacing: '0.5px',
  },
  avatarStatus: {
    color: '#9b9bb0',
    fontSize: '13px',
  },
  webcamToggle: {
    position: 'absolute',
    bottom: '12px',
    right: '12px',
    background: 'rgba(0,0,0,0.6)',
    border: '1px solid rgba(255,255,255,0.15)',
    borderRadius: '8px',
    color: '#e8e8f0',
    padding: '6px 12px',
    fontSize: '12px',
    cursor: 'pointer',
    backdropFilter: 'blur(8px)',
  },
  webcamPreview: {
    position: 'absolute',
    bottom: '12px',
    left: '12px',
    width: '140px',
    borderRadius: '10px',
    border: '2px solid rgba(255,255,255,0.15)',
    overflow: 'hidden',
    boxShadow: '0 4px 20px rgba(0,0,0,0.4)',
  },
};

export default function VideoPanel({ speaking, companionName }) {
  const [webcamActive, setWebcamActive] = useState(false);
  const [webcamError, setWebcamError] = useState(false);
  const videoRef = useRef(null);
  const streamRef = useRef(null);

  const toggleWebcam = async () => {
    if (webcamActive) {
      streamRef.current?.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
      setWebcamActive(false);
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: 320, height: 240 },
        audio: false,
      });
      streamRef.current = stream;
      if (videoRef.current) videoRef.current.srcObject = stream;
      setWebcamActive(true);
      setWebcamError(false);
    } catch {
      setWebcamError(true);
    }
  };

  useEffect(() => {
    return () => streamRef.current?.getTracks().forEach((t) => t.stop());
  }, []);

  return (
    <div style={styles.panel}>
      <style>{`
        @keyframes pulse {
          0%, 100% { box-shadow: 0 0 0 8px rgba(219,39,119,0.3), 0 0 0 16px rgba(219,39,119,0.1); }
          50% { box-shadow: 0 0 0 12px rgba(219,39,119,0.4), 0 0 0 24px rgba(219,39,119,0.15); }
        }
      `}</style>

      {/* Companion Avatar */}
      <div style={styles.avatarPlaceholder}>
        <div style={styles.avatarCircle(speaking)}>
          🌸
        </div>
        <div style={styles.avatarName}>{companionName || 'Aria'}</div>
        <div style={styles.avatarStatus}>
          {speaking ? '🔊 Speaking...' : 'Listening'}
        </div>
      </div>

      {/* User Webcam Preview */}
      {webcamActive && (
        <div style={styles.webcamPreview}>
          <video
            ref={videoRef}
            autoPlay
            muted
            playsInline
            style={{ width: '100%', display: 'block' }}
          />
        </div>
      )}

      <button style={styles.webcamToggle} onClick={toggleWebcam}>
        {webcamActive ? '📹 Hide Camera' : webcamError ? '❌ No Camera' : '📷 Show Camera'}
      </button>
    </div>
  );
}
