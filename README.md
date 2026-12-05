# SAKSHAR AI

**Learn Anything. Anywhere. In Every Language.**

A premium, modern, fully responsive AI learning platform created by **Sakshar Jaiswal**.

![Theme](https://img.shields.io/badge/Theme-Black%20%26%20Yellow-FFD700?style=for-the-badge&logoColor=black)
![Stack](https://img.shields.io/badge/Stack-React%20%2B%20Vite%20%2B%20Express-61DAFB?style=for-the-badge)

---

## Features

### 1. AI Chatbot
- Multilingual (Hindi, English, Sanskrit, Urdu, French, German, Spanish, Chinese, Japanese & more)
- Automatic language detection — replies in the user’s language
- Voice input (Speech-to-Text) & Text-to-Speech
- Chat history, new chat, copy & regenerate responses
- Educational focus + general knowledge

### 2. Study Section
- Classes 1–12 (CBSE, ICSE, State Boards)
- Graduation & competitive exam support
- Subject-wise notes, PDFs, MCQs, previous year papers
- Chapter-wise quizzes (via AI)

### 3. Games Section
- GK Quiz, Mathematics Challenge, Science Quiz, English Vocabulary
- Points, badges, levels & leaderboard foundation
- Daily challenges

### 4. Competitive Exams
- UPSC, SSC, Banking, Railway, NEET, JEE, NDA, CUET and more

### 5. Platform Features
- Premium **Black & Yellow** dark theme
- Mobile-first responsive design + bottom navigation
- Login / Signup, User Dashboard, Profile & Settings
- Save chat history (localStorage)
- Smooth animations (Framer Motion)
- Secure AI API calls (keys never exposed to frontend)

---

## Tech Stack

| Layer        | Technology                          |
|--------------|-------------------------------------|
| Frontend     | React 18 + TypeScript + Vite        |
| Styling      | Tailwind CSS                        |
| Animations   | Framer Motion                       |
| Icons        | Lucide React                        |
| Routing      | React Router v6                     |
| Backend      | Express + TypeScript                |
| AI           | OpenAI-compatible (Groq / OpenAI / OpenRouter) |
| Auth         | Client-side (localStorage) for demo |

> Production tip: replace localStorage auth with NextAuth, Supabase Auth, or Firebase Auth.

---

## Quick Start

### 1. Clone / Download

```bash
cd sakshar-ai
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure AI API (required for real answers)

Copy the example env file:

```bash
cp .env.example .env
```

Edit `.env` and add **one** of the following keys:

#### Recommended – Groq (fast + free tier)
1. Go to [https://console.groq.com](https://console.groq.com)
2. Create an API key
3. Put it in `.env`:

```env
GROQ_API_KEY=gsk_your_key_here
```

#### Alternative – OpenAI
```env
OPENAI_API_KEY=sk-your_key_here
```

#### Alternative – OpenRouter
```env
OPENROUTER_API_KEY=sk-or-your_key_here
```

Optional overrides:
```env
AI_MODEL=llama-3.3-70b-versatile
PORT=3001
```

### 4. Run the full stack

**Terminal 1 – Backend**
```bash
npm run server
```

**Terminal 2 – Frontend**
```bash
npm run dev
```

Or both together:
```bash
npm run dev:full
```

- Frontend: http://localhost:5173  
- Backend API: http://localhost:3001  

---

## How the AI Integration Works (Secure)

1. The browser **never** sees the API key.
2. All chat requests go to `/api/chat` on the Express server.
3. The server reads `GROQ_API_KEY` / `OPENAI_API_KEY` from environment variables and proxies the request.
4. The system prompt forces the model to act as SAKSHAR AI and reply in the user’s language.

You can swap providers by simply changing the `.env` file — no frontend changes needed.

---

## Project Structure

```
sakshar-ai/
├── public/
│   └── favicon.svg
├── server/
│   └── index.ts          # Express + AI proxy
├── src/
│   ├── components/       # Navbar, BottomNav, Layout
│   ├── context/          # Auth, Chat, Language
│   ├── pages/            # Home, Chat, Study, Games, Exams...
│   ├── lib/utils.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── .env.example
├── package.json
├── tailwind.config.js
├── vite.config.ts
└── README.md
```

---

## Deployment

### Frontend (Vercel / Netlify / Cloudflare Pages)
```bash
npm run build
```
Deploy the `dist/` folder.  
Set the Vite proxy or point API calls to your backend URL.

### Backend (Railway / Render / Fly.io / VPS)
- Set environment variables (`GROQ_API_KEY`, etc.)
- Run `npm run server` or build with `tsx`

For a single-service deploy you can also serve the Vite build from Express (already supported when `NODE_ENV=production`).

---

## Mobile & Desktop

- Fully responsive (mobile-first)
- Bottom navigation on phones
- Works on Android browsers, tablets and desktops
- Voice input uses the Web Speech API (Chrome / Edge recommended)

---

## Customization

- **Colors**: edit `tailwind.config.js` → `theme.extend.colors.primary`
- **System prompt**: `src/context/ChatContext.tsx`
- **Quiz questions**: `src/pages/Games.tsx`
- **Translations**: `src/context/LanguageContext.tsx`

---

## License

This project is created by **Sakshar Jaiswal** for educational purposes.  
Feel free to use and modify for learning and personal projects.

---

**SAKSHAR AI** — *Learn Anything. Anywhere. In Every Language.*
