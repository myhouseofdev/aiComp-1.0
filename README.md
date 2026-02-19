# AI Companion

An adult AI companion app with voice and video, powered by the Grok API (xAI).

## Features

- **Chat** - Real-time conversation with your AI companion
- **Voice Input** - Speak to your companion using the microphone (Web Speech API)
- **Voice Output** - Hear your companion's responses via text-to-speech
- **Webcam** - Toggle your webcam feed during conversations
- **Customizable** - Set the companion's name and personality via the settings panel

## Stack

- **Frontend**: React + Vite
- **Backend**: Node.js + Express
- **AI**: Grok API (xAI) via OpenAI-compatible SDK

## Setup

1. **Clone and install dependencies:**
   ```bash
   npm run install:all
   ```

2. **Configure environment:**
   ```bash
   cp .env.example server/.env
   # Edit server/.env and add your GROK_API_KEY
   ```

3. **Run in development mode:**
   ```bash
   npm run dev
   ```
   - Server: http://localhost:3001
   - Client: http://localhost:5173

## Environment Variables

Create `server/.env`:
```
GROK_API_KEY=your_grok_api_key_here
PORT=3001
```

Get your Grok API key at: https://console.x.ai/

## Usage

1. Open http://localhost:5173 in your browser
2. Type or click the microphone button to speak
3. Your companion will respond in text and voice
4. Click ⚙️ to customize the companion's name and personality
5. Click "Show Camera" to enable your webcam
