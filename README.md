# 🤖 UniAgent — UNILAG AI Student Assistant

> Your all-in-one AI agent for University of Lagos students. Cheap food, free transport, academic resources, and side hustles — all powered by AI.

Built for **Zero to Agent: Lagos 2026** hackathon by Common Chronicles × NITHUB.

## ✨ Features

- 🍽️ **Cheap Food Finder** — Mama puts, bukas, canteens with prices (₦200–₦800)
- 🚌 **Free Transport Guide** — Campus shuttle, danfo, BRT routes mapped
- 📚 **Academic Resources** — 12+ free platforms for textbooks & research
- 💼 **Side Hustle Advisor** — Personalized income ideas for students
- 🗺️ **Live Interactive Map** — OpenStreetMap (100% FREE, no API key)
- 🤖 **AI Chat Agent** — Powered by Groq LLaMA 3.3 (FREE tier)
- 🎤 **Voice Input** — Speak your questions
- 📱 **Mobile-First PWA** — Works perfectly on all phones
- 🌙 **Dark Mode** — Easy on student eyes during night study

## 🛠️ Tech Stack (All Free!)

| Tech | Purpose | Cost |
|------|---------|------|
| Next.js 14 | Framework | FREE |
| Groq API (LLaMA 3.3) | AI Chat | FREE |
| Leaflet.js + OpenStreetMap | Maps | FREE (no API key!) |
| Vercel | Hosting | FREE |
| Tailwind CSS | Styling | FREE |
| Google Fonts | Typography | FREE |

**Total cost: ₦0** 🎉

## 🚀 Quick Start

### 1. Get your FREE Groq API Key

1. Go to [console.groq.com](https://console.groq.com)
2. Sign up (no credit card required!)
3. Navigate to **API Keys**
4. Click **Create API Key**
5. Copy your key

### 2. Clone & Setup

```bash
git clone https://github.com/YOUR_USERNAME/unilag-agent.git
cd unilag-agent
npm install
cp .env.example .env.local
```

Edit `.env.local`:
```
GROQ_API_KEY=gsk_your_actual_groq_key_here
```

### 3. Run locally
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000)

## 🌐 Deploy to Vercel (FREE)

### Step-by-Step Deployment

**Step 1: Push to GitHub**
```bash
# Create repo on github.com first, then:
git init
git add .
git commit -m "feat: UniAgent UNILAG AI Assistant"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/unilag-agent.git
git push -u origin main
```

**Step 2: Deploy on Vercel**
1. Go to [vercel.com](https://vercel.com)
2. Sign up/login with GitHub (FREE)
3. Click **"Add New Project"**
4. Import your `unilag-agent` repository
5. **IMPORTANT**: Add environment variables:
   - Name: `GROQ_API_KEY`
   - Value: `gsk_your_groq_key_here`
6. Click **"Deploy"**
7. ✅ Your app is LIVE!

Vercel gives you a free URL like: `unilag-agent-xyz.vercel.app`

## 📁 Project Structure

```
unilag-agent/
├── app/
│   ├── api/
│   │   └── chat/
│   │       └── route.ts      # Groq AI API route
│   ├── components/
│   │   ├── ChatInterface.tsx  # AI chat UI
│   │   └── UnilagMap.tsx      # Leaflet map component
│   ├── data/
│   │   └── locations.ts       # All UNILAG locations data
│   ├── globals.css            # Global styles
│   ├── layout.tsx             # Root layout
│   └── page.tsx               # Main app page
├── public/                    # Static assets
├── .env.example               # Environment template
├── .gitignore
├── next.config.js
├── package.json
├── tailwind.config.js
└── tsconfig.json
```

## 🔑 Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `GROQ_API_KEY` | ✅ YES | From console.groq.com (FREE) |

**No other keys needed!** Map uses OpenStreetMap (free, no key).

## 🎯 Judging Criteria Compliance

- ✅ **Agent usefulness / real-world applicability** — Solves daily UNILAG student problems
- ✅ **Technical execution** — Built with v0 patterns, deployed on Vercel
- ✅ **Creativity and originality** — First AI agent specifically for UNILAG

## 📞 Support

Built by UniAgent Team for Zero to Agent Lagos 2026 🇳🇬
