# 🤖 LLM Tool-Using Agent (State Machine AI System)

A custom-built **AI agent framework** using Node.js, Express, TypeScript, and LLMs (Groq / Llama-3) that implements a **state-machine-based tool execution system**.

The system can:

- 💬 Handle normal chat (direct LLM responses)
- 🔧 Execute tools using a controlled reasoning loop
- 🧠 Follow a strict PLAN → ACTION → OBSERVATION → OUTPUT workflow

---

# 🚀 Features

- 🧠 LLM-based intent classification (chat vs agent)
- 🔁 ReAct-style reasoning loop
- 🧩 Strict JSON state machine enforcement
- 🔧 Tool execution system (weather tool included)
- ⚡ Fast inference via Groq (Llama-3)
- 🏗️ Clean modular architecture (controller/service/tool separation)

---

# 🏗️ Architecture

User Request
↓
Intent Classifier (chat / agent)
↓
Chat Mode OR Agent Mode
PLAN → ACTION → OBSERVATION → OUTPUT

---

# 🔄 Agent Flow

user → plan → action → observation → output

---

# 🧠 How It Works

## Intent Classification

- chat → direct response
- agent → tool execution loop

## Chat Mode

Direct LLM response

## Agent Mode

Step-by-step tool execution:

- PLAN
- ACTION
- OBSERVATION
- OUTPUT

---

# 🔧 Tools

## Weather Tool

getWeatherDetails(city: string)

Example:
Karachi → 100°F
Islamabad → 80°F

---

# 📦 API

POST /chat/ask

Request:
{
"message": "What is the weather in Karachi?"
}

Response:
{
"data": "It's 100°F in Karachi. Stay hydrated!"
}

---

# 🚀 Tech Stack

- Node.js
- Express.js
- TypeScript
- Groq (Llama-3)

---

# ⚠️ Notes

- Strict JSON output enforced
- Backend controls execution flow
- LLM does NOT execute tools directly

---

# 👨‍💻 Author

Custom AI Agent System
