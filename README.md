# Luna - AI Companion App

An adult AI companion app with voice and video, powered by the Grok API (xAI).

## Features
- Real-time streaming chat with Luna, your AI companion
- Voice input via Web Speech Recognition API
- Text-to-speech output (Luna speaks back to you)
- Live webcam display
- Animated avatar with speaking/listening states

## Tech Stack
- **Frontend**: React 18 + Vite
- **Backend**: Node.js + Express (streaming SSE)
- **AI**: Grok API (xAI) via OpenAI-compatible SDK

## Setup

1. Clone the repo and install dependencies:
```bash
npm run install:all
```

2. Copy `.env.example` to `.env` and add your Grok API key:
```bash
cp .env.example .env
```

3. Run in development mode:
```bash
npm run dev
```

The app runs at `http://localhost:5173`, the API at `http://localhost:3001`.
