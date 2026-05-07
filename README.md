# 🚀 Career Pilot AI

An intelligent AI-powered career guidance system built with the MERN stack that helps students choose the right career path based on their skills, interests, personality, and academic background.

## 📁 Project Structure

```
career-pilot-ai/
├── backend/                    # Node.js + Express API
│   ├── controllers/            # Route handlers
│   ├── models/                 # MongoDB schemas
│   ├── routes/                 # API routes
│   ├── utils/                  # Recommendation engine, chatbot, roadmaps
│   ├── data/                   # career_dataset.csv
│   ├── server.js               # Entry point
│   └── .env                    # Environment variables
│
└── career-pilot-ai/frontend/   # React + Vite + Tailwind
    └── src/
        ├── components/         # Navbar
        ├── pages/              # All page components
        ├── context/            # Auth context
        └── utils/              # API helpers
```

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React.js + Vite + Tailwind CSS |
| Backend | Node.js + Express.js |
| Database | MongoDB + Mongoose |
| Auth | JWT + bcryptjs |
| Charts | Recharts |
| AI | OpenAI API (with rule-based fallback) |
| Dataset | CSV (csv-parser) |

## ⚙️ Setup & Installation

### Prerequisites
- Node.js v16+
- MongoDB (local or Atlas)
- npm

### 1. Backend Setup

```bash
cd backend
npm install
```

Edit `.env`:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/careerpilot
JWT_SECRET=your_secret_key_here
OPENAI_API_KEY=your_openai_key_here   # Optional
```

Start backend:
```bash
npm run dev    # Development with nodemon
npm start      # Production
```

### 2. Frontend Setup

```bash
cd career-pilot-ai/frontend
npm install
npm run dev
```

Frontend runs on: http://localhost:3000
Backend runs on: http://localhost:5000

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register new user |
| POST | /api/auth/login | Login & get JWT |
| GET | /api/auth/me | Get current user |
| POST | /api/assessment | Submit assessment |
| GET | /api/assessment/history | Get history |
| GET | /api/recommendations | Get recommendations |
| GET | /api/roadmap | All roadmaps |
| GET | /api/roadmap/:career | Career roadmap |
| POST | /api/chatbot/message | Chat with AI |
| GET | /api/health | Health check |

## 🧠 AI Recommendation Algorithm

The scoring algorithm uses weighted factors:
- **Skills Match**: 40% weight
- **Interests Match**: 30% weight  
- **Academic Performance**: 20% weight
- **Personality Traits**: 10% weight

Returns top 5 career recommendations with match percentages.

## 🗄️ MongoDB Collections

- **Users** - Authentication data (hashed passwords)
- **Assessments** - User assessment data + recommendations
- **CareerData** - Career information (optional, CSV is primary)

## 💬 AI Chatbot

- Uses OpenAI GPT-3.5-turbo if API key is provided
- Falls back to rule-based responses if no API key
- Covers: career paths, skills, salaries, roadmaps, certifications

## 🚀 Deployment

### Backend (Render)
1. Connect GitHub repo
2. Set environment variables
3. Build command: `npm install`
4. Start command: `npm start`

### Frontend (Vercel)
1. Connect GitHub repo
2. Set root directory to `career-pilot-ai/frontend`
3. Build command: `npm run build`
4. Output directory: `dist`

## 📊 Features

- ✅ JWT Authentication (Register/Login)
- ✅ Multi-step Career Assessment Form
- ✅ AI Career Recommendation Engine (CSV-based)
- ✅ Interactive Dashboard with Charts
- ✅ Career Roadmap Generator
- ✅ AI Chatbot (OpenAI + fallback)
- ✅ Data Visualization (Bar + Radar charts)
- ✅ Responsive Design
- ✅ Screenshots/Gallery Page
