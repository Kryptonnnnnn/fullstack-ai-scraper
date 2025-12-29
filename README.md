# AI Website Q&A – Full Stack Assignment

This project is a full-stack web application that allows users to submit a website URL and ask a question about it.  
The system scrapes the website, processes the request asynchronously using a background job queue, and generates an AI-powered answer.

---

## 🧱 Tech Stack

### Frontend
- Next.js (App Router)
- TypeScript
- TanStack Query

### Backend
- Node.js + Express
- BullMQ (Redis-based background jobs)
- PostgreSQL + Drizzle ORM
- Playwright (website scraping)

### AI
- Groq API (LLM-based text generation)

---

## ⚙️ Architecture Overview

1. User submits a URL and a question from the frontend.
2. Backend creates a task and enqueues a background job using BullMQ.
3. Worker process:
   - Scrapes website content using Playwright
   - Sends content + question to an AI model
   - Stores the result in PostgreSQL
4. Frontend polls task status and displays the AI answer when ready.

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- Docker & Docker Compose
- Groq API Key

---

### 1. Clone Repository
```bash
git clone <https://github.com/Kryptonnnnnn/fullstack-ai-scraper>
cd fullstack-ai-scraper

2. Start Services (Postgres + Redis)
docker compose up -d

3. Backend Setup
cd backend
npm install
npm run db:push
npm run dev


In another terminal:

npm run worker

4. Frontend Setup
cd frontend
npm install
npm run dev


Visit:

http://localhost:3000

📝 Notes

Background jobs are processed asynchronously using BullMQ.

The system handles JavaScript-heavy websites gracefully.

AI answers are grounded in scraped content with fallback to general knowledge for better UX.

📌 Assignment Scope

This project was built as part of a full-stack take-home assignment to demonstrate:

Async job processing

Queue-based architecture

Web scraping

AI integration

Clean frontend/backend separation
