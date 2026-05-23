# AI Chat Interface 🤖

A full-stack AI chat application built with React and Node.js/Express, featuring real-time streaming responses and multiple AI model support.

## 🚀 Live Demo
Coming soon...

## ✨ Features

- 💬 **Multiple Chat Sessions** — Create, switch, and delete conversations
- ⚡ **Real-time Streaming** — Responses stream token by token like ChatGPT
- 🧠 **Multiple AI Models** — Switch between Llama 3.3 70B, Llama 3.1 8B, and Mixtral
- 📝 **Markdown Rendering** — Full markdown support with syntax highlighting
- 🎨 **Clean Dark UI** — Modern dark theme built with Tailwind CSS
- 💾 **Session Persistence** — Chat history saved across page refreshes

## 🛠️ Tech Stack

### Frontend
- **React** (Vite) — UI framework
- **Tailwind CSS** — Styling
- **react-markdown** — Markdown rendering
- **react-syntax-highlighter** — Code syntax highlighting

### Backend
- **Node.js** — Runtime
- **Express.js** — Web framework
- **Groq SDK** — AI API integration
- **Server-Sent Events (SSE)** — Real-time streaming

### AI Models (via Groq)
- Llama 3.3 70B Versatile
- Llama 3.1 8B Instant
- Mixtral 8x7B

## 📁 Project Structure
ai-chat-interface/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # UI components
│   │   │   ├── ChatWindow.jsx
│   │   │   ├── InputBar.jsx
│   │   │   ├── MessageBubble.jsx
│   │   │   ├── ModelSelector.jsx
│   │   │   └── Sidebar.jsx
│   │   ├── context/        # React context
│   │   │   └── SessionContext.jsx
│   │   ├── hooks/          # Custom hooks
│   │   │   └── useChat.js
│   │   └── App.jsx
└── server/                 # Express backend
├── routes/
│   └── chat.js         # Chat & streaming routes
└── index.js            # Server entry point
## ⚙️ Getting Started

### Prerequisites
- Node.js v18+
- A free [Groq API key](https://console.groq.com)

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/ai-chat-interface.git
cd ai-chat-interface
```

2. **Install dependencies**
```bash
cd client && npm install
cd ../server && npm install
```

3. **Set up environment variables**
```bash
cp .env.example server/.env
```
Add your Groq API key to `server/.env`:
GROQ_API_KEY=your_groq_api_key_here
PORT=5000
4. **Run the application**

Open two terminals:
```bash
# Terminal 1 - Start backend
cd server && npm run dev

# Terminal 2 - Start frontend
cd client && npm run dev
```

5. Open **http://localhost:5173** in your browser

## 🔑 Environment Variables

| Variable | Description |
|----------|-------------|
| `GROQ_API_KEY` | Your Groq API key from console.groq.com |
| `PORT` | Server port (default: 5000) |

## 👩‍💻 Author

**Aarti Chopra**
- GitHub: [@97chopra](https://github.com/97chopra)
- LinkedIn: [Aarti Chopra](https://linkedin.com/in/aarti-chopra)

## 📄 License
MIT