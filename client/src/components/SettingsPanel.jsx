import React, { useState } from 'react';

const styles = {
  overlay: {
    position: 'fixed',
    inset: 0,
    background: 'rgba(0,0,0,0.7)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 100,
    backdropFilter: 'blur(4px)',
  },
  panel: {
    background: '#1a1a2e',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: '20px',
    padding: '32px',
    width: '440px',
    maxWidth: '90vw',
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  title: { fontSize: '20px', fontWeight: '700', color: '#e8e8f0' },
  label: { fontSize: '13px', color: '#9b9bb0', marginBottom: '6px' },
  input: {
    width: '100%',
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: '10px',
    color: '#e8e8f0',
    fontSize: '14px',
    padding: '10px 14px',
    outline: 'none',
    fontFamily: 'inherit',
  },
  textarea: {
    width: '100%',
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: '10px',
    color: '#e8e8f0',
    fontSize: '14px',
    padding: '10px 14px',
    outline: 'none',
    fontFamily: 'inherit',
    resize: 'vertical',
    minHeight: '100px',
  },
  row: { display: 'flex', gap: '10px', justifyContent: 'flex-end' },
  btn: (primary) => ({
    background: primary
      ? 'linear-gradient(135deg, #7c3aed, #4f46e5)'
      : 'rgba(255,255,255,0.06)',
    border: primary ? 'none' : '1px solid rgba(255,255,255,0.1)',
    borderRadius: '10px',
    color: '#e8e8f0',
    cursor: 'pointer',
    fontSize: '14px',
    padding: '10px 20px',
    fontFamily: 'inherit',
  }),
};

export default function SettingsPanel({ settings, onSave, onClose }) {
  const [local, setLocal] = useState({ ...settings });

  const set = (key) => (e) => setLocal((s) => ({ ...s, [key]: e.target.value }));

  return (
    <div style={styles.overlay} onClick={onClose}>
      <div style={styles.panel} onClick={(e) => e.stopPropagation()}>
        <div style={styles.title}>Companion Settings</div>

        <div>
          <div style={styles.label}>Companion Name</div>
          <input
            style={styles.input}
            value={local.companionName}
            onChange={set('companionName')}
            placeholder="e.g. Aria"
          />
        </div>

        <div>
          <div style={styles.label}>Personality / System Prompt</div>
          <textarea
            style={styles.textarea}
            value={local.systemPrompt}
            onChange={set('systemPrompt')}
            placeholder="Describe your companion's personality..."
          />
        </div>

        <div>
          <div style={styles.label}>Voice</div>
          <select
            style={styles.input}
            value={local.voiceEnabled}
            onChange={(e) => setLocal((s) => ({ ...s, voiceEnabled: e.target.value === 'true' }))}
          >
            <option value="true">Voice output enabled</option>
            <option value="false">Text only</option>
          </select>
        </div>

        <div style={styles.row}>
          <button style={styles.btn(false)} onClick={onClose}>Cancel</button>
          <button style={styles.btn(true)} onClick={() => { onSave(local); onClose(); }}>
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
