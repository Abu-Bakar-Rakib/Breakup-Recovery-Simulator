# 💔 Breakup Recovery Simulator

An AI-powered emotional recovery platform that helps users heal after a breakup through story analysis, mood tracking, journaling, and interactive simulations.

![Recovery Dashboard](https://img.shields.io/badge/Recovery-Dashboard-violet)
![AI Powered](https://img.shields.io/badge/AI-Powered-rose)
![Next.js](https://img.shields.io/badge/Next.js-16-black)

---

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [User Workflow](#user-workflow)
- [Feature Deep Dive](#feature-deep-dive)
- [Gamification System](#gamification-system)
- [Tech Stack](#tech-stack)
- [Database Schema](#database-schema)
- [API Endpoints](#api-endpoints)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)

---

## 🌟 Overview

The **Breakup Recovery Simulator** is a supportive web application designed to help users emotionally recover after a breakup. It combines:

- **AI-powered analysis** of emotional patterns
- **Personalized recovery plans** tailored to your situation
- **Mood and journal tracking** to visualize healing progress
- **Interactive simulations** for entertainment and reflection
- **Gamification** to encourage consistent self-care

The platform is designed to feel supportive, engaging, and emotionally intelligent while maintaining user privacy (no sign-up required, data stored locally).
<img width="1362" height="639" alt="image" src="https://github.com/user-attachments/assets/d150af5b-4b5e-454f-b3cf-410e314272de" />
<img width="1354" height="639" alt="image" src="https://github.com/user-attachments/assets/bd436f50-f815-40a5-9466-a9fcb04ddce4" />
<img width="1365" height="642" alt="image" src="https://github.com/user-attachments/assets/33c3a81b-420d-4692-aacd-0fbb767989c9" />
<img width="1361" height="637" alt="image" src="https://github.com/user-attachments/assets/fb40ff85-3b25-43c7-8982-dd8d321ca478" />
<img width="1359" height="635" alt="image" src="https://github.com/user-attachments/assets/a2429cae-9e68-430c-8516-cadd4ec2eb3f" />
<img width="1357" height="639" alt="image" src="https://github.com/user-attachments/assets/365407f1-5440-46b3-92ba-d5360445bb63" />

## ✨ Features

| Feature | Description | XP Reward |
|---------|-------------|-----------|
| 🔍 **Story Analyzer** | AI analyzes your breakup story for emotional patterns | +50 XP |
| 📊 **Recovery Dashboard** | Track healing score, level, and progress | - |
| 💬 **AI Therapist** | Chat with an empathetic AI specialized in breakups | +5 XP/message |
| 😊 **Mood Tracker** | Log daily emotions and visualize trends | +10 XP |
| 📝 **Journal Vault** | Private journaling with AI insights | +25 XP |
| 📱 **Ex Message Simulator** | Predict what your ex might text you | - |

---

## 🚀 User Workflow

### First-Time User Journey

```
┌─────────────────────────────────────────────────────────────────┐
│                                                                 │
│  1. LANDING PAGE                                                │
│     └── User arrives at home page                               │
│     └── Sees feature overview and healing levels                │
│     └── Clicks "Start Your Recovery"                            │
│                                                                 │
│  2. STORY ANALYSIS (4-step form)                                │
│     └── Step 1: Enter relationship duration                     │
│     └── Step 2: Select who initiated breakup                    │
│     └── Step 3: Enter time since breakup                        │
│     └── Step 4: Write full breakup story                        │
│     └── AI generates comprehensive analysis                     │
│                                                                 │
│  3. VIEW RESULTS                                                │
│     └── Emotional state & scores (charts)                       │
│     └── Red/Yellow/Green flags detected                         │
│     └── Personalized recovery plan                              │
│     └── Emotional timeline (past → present → future)            │
│     └── Letter from future self                                 │
│                                                                 │
│  4. ONGOING RECOVERY                                            │
│     └── Daily mood logging                                      │
│     └── Journal entries                                         │
│     └── AI therapist chats                                      │
│     └── Track progress on dashboard                             │
│     └── Level up through activities                             │
│                                                                 │
│  5. ACHIEVEMENT                                                 │
│     └── Reach 90%+ recovery score                               │
│     └── Unlock "Breakup Recovery Certificate" 🏆                │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

---

## 🔍 Feature Deep Dive

### 1. Breakup Story Analyzer (`/analyze`)

**Purpose:** Understand your emotional state and get personalized guidance.

**How It Works:**

1. **Input Collection** (4 steps):
   - **Relationship Duration**: How long were you together? (e.g., "2 years", "6 months")
   - **Initiator**: Who ended it? (I did / They did / Mutual)
   - **Time Since Breakup**: How long ago? (e.g., "2 weeks", "3 months")
   - **Your Story**: Free-form text describing what happened

2. **AI Analysis Engine** processes your story using:
   - **Sentiment Analysis**: Counts positive vs negative emotional words
   - **Pattern Matching**: Detects toxic relationship patterns
   - **Time-based Factors**: Adjusts scores based on healing time
   - **Duration Weighting**: Longer relationships = harder recovery

3. **Generated Outputs:**

   | Output | Description |
   |--------|-------------|
   | **Emotional State** | Current phase (e.g., "Grieving", "Healing", "Processing") |
   | **Anger Level** | 0-100% intensity of anger/resentment |
   | **Sadness Level** | 0-100% intensity of grief/sadness |
   | **Attachment Level** | 0-100% emotional attachment remaining |
   | **Recovery Readiness** | 0-100% readiness to move forward |
   | **Toxicity Score** | 0-100% toxic patterns detected |
   | **Emotional Dependency** | 0-100% codependency indicators |
   | **Recovery Score** | Overall 0-100% healing progress |

4. **Visualizations:**
   - Circular progress gauges for each score
   - Radar chart showing emotional dimensions
   - Bar chart comparing all metrics

---

### 2. Red Flag Detector (Part of Story Analysis)

**Purpose:** Identify unhealthy relationship patterns for future awareness.

**Detection Categories:**

| Flag Type | What It Detects |
|-----------|-----------------|
| 🚩 **Red Flags** | Severe issues (manipulation, gaslighting, abuse) |
| ⚠️ **Yellow Flags** | Mild concerns (minor communication issues) |
| 💚 **Green Flags** | Positive awareness (recognizing healthy traits) |

**Patterns Detected:**

| Pattern | Keywords Searched |
|---------|-------------------|
| **Manipulation** | control, guilt trip, threaten, coerce |
| **Gaslighting** | crazy, imagining, overreact, too sensitive |
| **Jealousy** | possessive, checked my phone, stalk, accused |
| **Emotional Neglect** | ignored, emotionally unavailable, silent treatment |
| **Communication Issues** | never talked, yelling, passive aggressive |
| **Love Bombing** | too fast, overwhelming, obsess |
| **Codependency** | couldn't live without, nothing without them |

**Severity Levels:**
- 1 keyword match = Yellow Flag
- 2+ keyword matches = Red Flag (Medium severity)
- 3+ keyword matches = Red Flag (High severity)

---

### 3. Recovery Plan Generator (Part of Story Analysis)

**Purpose:** Provide actionable steps for healing.

**Plan Structure:**

```
📋 WEEK 1: Immediate Healing
├── Daily Activities (7 items)
│   └── Nature walks, grief windows, room rearranging, comfort playlists
├── Journaling Prompts (5 items)
│   └── Self-reflection, unsent letters, future visualization
└── Social Tasks (3 items)
    └── Reach out to friends, accept invitations, phone calls

🌱 WEEK 2: Building Habits
├── New Habits (5 items)
│   └── Morning routines, reading, 5-5-5 rule, new hobbies
└── Self-Improvement (5 items)
    └── Online courses, fitness, positive affirmations

🏆 MONTH 1: Long-Term Growth
├── Long-Term Goals (5 items)
│   └── Personal goals, vision boards, saving for dreams
└── Confidence Exercises (5 items)
    └── Daily compliments, growth challenges, solo dates
```

**Personalization:** Activities adapt based on your emotional scores:
- High sadness → Grief processing activities
- High anger → Physical outlet suggestions
- High attachment → Independence exercises

---

### 4. Future Self Simulator (Part of Story Analysis)

**Purpose:** Provide hope and motivation for recovery.

**Generates:**

1. **6-Month Prediction**: Description of your future life
   - Based on current recovery readiness
   - Describes personal growth, new routines, emotional freedom

2. **Letter From Future Self**: Motivational message
   - Written in first person from your future perspective
   - Acknowledges current pain
   - Provides reassurance and hope
   - Customized based on emotional state

**Unlock Condition:** Available immediately after story analysis.

---

### 5. Emotional Timeline (Part of Story Analysis)

**Purpose:** Visualize your recovery journey.

**Timeline Sections:**

```
PAST (What you've been through)
├── The Breakup → Shock & Denial
├── First Week Without Them → Overwhelming Grief
├── Realizing It's Real → Deep Sadness
├── The Anger Phase → Frustration & Resentment
└── Starting to Process → Reflection

PRESENT (Where you are now)
└── [Your Current Emotional State]
    └── Description of this phase

FUTURE (What's ahead)
├── First Good Day Without Thinking About Them → 2-4 weeks
├── Rediscovering Personal Joy → 1-2 months
├── Feeling Genuinely Happy Alone → 2-3 months
├── Openness to New Connections → 3-6 months
└── Complete Emotional Freedom → 6-12 months
```

---

### 6. Recovery Dashboard (`/dashboard`)

**Purpose:** Central hub for tracking progress.

**Dashboard Components:**

| Component | Description |
|-----------|-------------|
| **Healing Level** | Current level (1-5) with XP progress bar |
| **Recovery Score** | Overall percentage from latest analysis |
| **Current Mood** | Most recent logged mood |
| **Journal Count** | Total journal entries written |
| **Mood Trend Chart** | Area chart of mood over last 7 days |
| **Recovery Radar** | Radar chart of healing dimensions |
| **Quick Actions** | Shortcuts to earn XP |

**Quick Actions:**
- Log Mood (+10 XP)
- Write Journal (+25 XP)
- Chat with AI (+5 XP)
- New Analysis (+50 XP)

---

### 7. AI Therapist (`/therapist`)

**Purpose:** Provide empathetic conversational support.

**How It Works:**

1. User sends a message
2. AI analyzes message content and conversation history
3. AI generates contextual, empathetic response
4. Both messages saved to database
5. User earns +5 XP per message

**Topics the AI Handles:**

| Topic | AI Response Style |
|-------|-------------------|
| Missing your ex | Validates feelings, redirects to self-care |
| Wanting them back | Questions motivations, provides perspective |
| Anger/betrayal | Channels anger constructively, validates worth |
| Loneliness | Distinguishes alone vs lonely, suggests connections |
| Not feeling good enough | Affirms worth, reframes breakup as compatibility |
| Sleep/eating issues | Provides practical tips, suggests professional help |
| Social media stalking | Explains dopamine cycle, suggests boundaries |
| Moving on/dating | Discusses readiness signs, warns against rushing |

**Quick Prompts Available:**
- "I miss my ex so much"
- "I feel angry and betrayed"
- "I can't stop checking their social media"
- "Will I ever feel better?"
- "I feel lonely tonight"
- "How do I move on?"

---

### 8. Mood Tracker (`/mood`)

**Purpose:** Log emotions and visualize healing trends.

**Available Moods:**

| Mood | Emoji | Value | Color |
|------|-------|-------|-------|
| Happy | 😊 | 90 | Green |
| Hopeful | 🌟 | 75 | Violet |
| Lonely | 😔 | 40 | Amber |
| Sad | 😢 | 25 | Blue |
| Angry | 😤 | 20 | Rose |

**Features:**
- One-click mood selection
- Optional note field for context
- **Mood Over Time**: Area chart showing trend
- **Mood Distribution**: Bar chart showing frequency
- **Recent Entries**: Scrollable list with timestamps

**XP Reward:** +10 XP per mood logged

---

### 9. Journal Vault (`/journal`)

**Purpose:** Private space for emotional processing.

**Features:**

1. **Writing Prompts**: Click to auto-fill suggested topics
   - "What are 3 things you learned about yourself?"
   - "Write a letter to your ex you'll never send"
   - "Describe your ideal day 6 months from now"
   - "What boundaries will you set next time?"

2. **AI Emotional Insights**: After saving, AI analyzes:
   - All your journal entries
   - Compares positive vs negative language
   - Provides trend-based feedback
   - Example: "Across your 5 entries, there's a beautiful upward trend..."

3. **Entry Management**:
   - Click any entry to read full content
   - Entries sorted by date (newest first)
   - Each entry shows title, preview, and date

**XP Reward:** +25 XP per journal entry

---

### 10. Ex Message Simulator (`/ex-messages`)

**Purpose:** Entertainment feature predicting future ex communications.

**How It Works:**

1. **Select Ex's Personality Type:**

   | Type | Behavior Pattern |
   |------|------------------|
   | 🪞 Narcissistic | Self-centered messages, subtle manipulation |
   | 🧊 Avoidant | Radio silence early, slow reconnection |
   | 😰 Anxious | Frequent contact, promises to change |
   | 😐 Normal | Balanced, reflective messages |

2. **Enter Breakup Reason**: Free text (e.g., "trust issues", "grew apart")

3. **Generated Predictions:**
   - **1 Month Later**: Initial post-breakup message
   - **3 Months Later**: After some time has passed
   - **1 Year Later**: Long-term follow-up

**Example Output (Narcissistic):**
```
1 Month: "Hey, I've been thinking about you. No one really 
gets me like you did. We had something special, right? 😏"

3 Months: "I saw you're doing well on social media. Glad 
you're keeping busy. Just remember, no one will care 
about you like I did."

1 Year: "Happy New Year or whatever. I've changed a lot. 
You probably wouldn't recognize me. Hope you're good."
```

**⚠️ Disclaimer:** For entertainment purposes only. These are AI-generated predictions and do not reflect actual messages.

---

## 🎮 Gamification System

### Healing Levels

| Level | Name | XP Required | Emoji |
|-------|------|-------------|-------|
| 1 | Heartbroken | 0 | 💔 |
| 2 | Surviving | 100 | 🩹 |
| 3 | Recovering | 300 | 🌱 |
| 4 | Growing | 600 | 🌻 |
| 5 | Thriving | 1000 | ⭐ |

### XP Earning Activities

| Activity | XP Reward |
|----------|-----------|
| Complete story analysis | +50 XP |
| Write journal entry | +25 XP |
| Log mood | +10 XP |
| Send chat message | +5 XP |

### Recovery Certificate 🏆

**Unlock Condition:** Reach 90%+ Recovery Score

**Certificate Shows:**
- "Officially Survived the Breakup"
- Your name (anonymous)
- Recovery Score percentage
- Issued by: Breakup Recovery Simulator

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|------------|
| **Framework** | Next.js 16 (App Router) |
| **Language** | TypeScript |
| **Styling** | Tailwind CSS 4 |
| **Database** | PostgreSQL |
| **ORM** | Drizzle ORM |
| **Charts** | Recharts |
| **Animations** | Framer Motion (available) |
| **AI Engine** | Custom algorithmic analysis |

---

## 🗄 Database Schema

### Tables

```sql
users
├── id (text, PK)
└── created_at (timestamp)

user_progress
├── id (serial, PK)
├── user_id (text, FK → users)
├── xp (integer, default 0)
├── level (integer, default 1)
├── recovery_score (integer, default 0)
├── days_since_breakup (integer, default 0)
├── has_analysis (boolean, default false)
└── updated_at (timestamp)

breakup_stories
├── id (serial, PK)
├── user_id (text, FK → users)
├── relationship_duration (varchar)
├── initiator (varchar)
├── time_since_breakup (varchar)
├── story (text)
├── analysis (jsonb)
├── recovery_plan (jsonb)
├── red_flags (jsonb)
├── timeline (jsonb)
└── created_at (timestamp)

mood_entries
├── id (serial, PK)
├── user_id (text, FK → users)
├── mood (varchar)
├── note (text, nullable)
└── created_at (timestamp)

journal_entries
├── id (serial, PK)
├── user_id (text, FK → users)
├── title (varchar)
├── content (text)
├── ai_summary (text, nullable)
└── created_at (timestamp)

chat_messages
├── id (serial, PK)
├── user_id (text, FK → users)
├── role (varchar) -- 'user' or 'assistant'
├── content (text)
└── created_at (timestamp)
```

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/user` | Create or fetch user |
| POST | `/api/analyze` | Analyze breakup story |
| GET | `/api/progress?userId=` | Get user dashboard data |
| POST | `/api/mood` | Log a mood entry |
| GET | `/api/mood?userId=` | Get mood history |
| POST | `/api/journal` | Save journal entry |
| GET | `/api/journal?userId=` | Get journal entries |
| POST | `/api/chat` | Send chat message |
| GET | `/api/chat?userId=` | Get chat history |
| POST | `/api/ex-messages` | Generate ex predictions |
| GET | `/api/health` | Health check |

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- PostgreSQL database

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd breakup-recovery-simulator

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Edit .env with your DATABASE_URL

# Push database schema
npx drizzle-kit push

# Start development server
npm run dev
```

### Environment Variables

```env
DATABASE_URL=postgresql://user:password@localhost:5432/dbname
```

---

## 📁 Project Structure

```
src/
├── app/
│   ├── page.tsx              # Home/landing page
│   ├── layout.tsx            # Root layout with sidebar
│   ├── globals.css           # Global styles & theme
│   ├── analyze/
│   │   └── page.tsx          # Story analyzer
│   ├── dashboard/
│   │   └── page.tsx          # Recovery dashboard
│   ├── therapist/
│   │   └── page.tsx          # AI chat interface
│   ├── mood/
│   │   └── page.tsx          # Mood tracker
│   ├── journal/
│   │   └── page.tsx          # Journal vault
│   ├── ex-messages/
│   │   └── page.tsx          # Ex message simulator
│   └── api/
│       ├── user/route.ts
│       ├── analyze/route.ts
│       ├── progress/route.ts
│       ├── mood/route.ts
│       ├── journal/route.ts
│       ├── chat/route.ts
│       ├── ex-messages/route.ts
│       └── health/route.ts
├── components/
│   ├── sidebar.tsx           # Navigation sidebar
│   └── analysis-results.tsx  # Analysis results display
├── lib/
│   ├── ai-engine.ts          # AI analysis algorithms
│   └── user-context.tsx      # User state provider
└── db/
    ├── index.ts              # Database connection
    └── schema.ts             # Drizzle schema
```

---

## 🎨 Theme System

The app supports **Light Mode** and **Dark Mode**, toggled from the sidebar.

### CSS Variables

```css
:root {
  --bg-primary: #faf5ff;      /* Page background */
  --bg-secondary: #ffffff;    /* Sidebar background */
  --bg-card: #ffffff;         /* Card background */
  --text-primary: #1e293b;    /* Main text */
  --text-secondary: #64748b;  /* Muted text */
  --border-color: #e2e8f0;    /* Borders */
  --accent: #8b5cf6;          /* Violet accent */
}

.dark {
  --bg-primary: #0f0a1a;
  --bg-secondary: #1a1128;
  --bg-card: #1e1533;
  --text-primary: #f1f5f9;
  --text-secondary: #94a3b8;
  --border-color: #2d2244;
  --accent: #a78bfa;
}
```

---

## ⚠️ Disclaimer

This application is designed for **emotional support and self-reflection**. It is **not a substitute for professional mental health care**.

If you are experiencing:
- Severe depression or anxiety
- Thoughts of self-harm
- Inability to function daily

Please reach out to a licensed mental health professional or crisis helpline.

---

## 📄 License

MIT License - Feel free to use and modify for personal or commercial projects.

---

## 💛 Support

If this tool helped you through a difficult time, consider:
- ⭐ Starring the repository
- 📣 Sharing with someone who might need it
- 💬 Providing feedback for improvements

---

*Built with 💔→💛 to help hearts heal.*
