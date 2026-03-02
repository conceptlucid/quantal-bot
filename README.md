# ⚡ Quantal Bot

The most advanced AI agent. Super secure. Incredibly powerful.

## Features

- 🛡️ **Super Secure** - Military-grade security with injection detection, path blocking, and command validation
- 🤖 **Advanced AI** - Multi-model support: GPT-4, Claude, Gemini, Llama, and 200+ models
- 💻 **Full Control** - Screen, mouse, keyboard, terminal, files, system — complete computer control
- ⚡ **Real-time** - WebSocket connections for instant responses
- 🔒 **Privacy First** - Your data stays on your machines
- 🌐 **Any Channel** - Web, Discord, Telegram, Slack

## Quick Install

```bash
curl -sL https://quantal.ai/install.sh | bash
```

## Security Features

- Command validation and sanitization
- Sensitive path blocking  
- Injection detection
- Rate limiting
- Secure WebSocket communication
- API key authentication

## Architecture

- **quantal-agent** - The agent that runs on your machines
- **quantal-cloud** - The cloud backend (web + API + WebSocket)

## Development

```bash
# Clone
git clone https://github.com/conceptlucid/quantal-bot.git

# Run cloud
cd quantal-cloud
npm install
npm run server

# Run agent
cd quantal-agent
npm install
npm start
```

## License

MIT
