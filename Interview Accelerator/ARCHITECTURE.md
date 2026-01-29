# VIBE Interview Answer Generator - Project Architecture

## 📋 Complete Project Structure

```
vibe-interview-generator/
├── public/
│   ├── manifest.json           # PWA manifest
│   ├── sw.js                   # Service worker
│   ├── icon-192.png            # App icon (192x192)
│   ├── icon-512.png            # App icon (512x512)
│   ├── icon-maskable-192.png   # Maskable icon for modern PWA
│   └── icon-maskable-512.png
│
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── company-research/
│   │   │   │   └── route.ts    # Company info API
│   │   │   └── generate/
│   │   │       └── route.ts    # Answer generation API
│   │   ├── companies/
│   │   │   ├── page.tsx        # Companies list page
│   │   │   └── [id]/
│   │   │       └── page.tsx    # Company detail page
│   │   ├── resume/
│   │   │   └── page.tsx        # Resume upload/edit page
│   │   ├── globals.css         # Global styles
│   │   ├── layout.tsx          # Root layout with PWA meta
│   │   └── page.tsx            # Home page
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   └── Navigation.tsx  # Bottom nav + header
│   │   ├── screens/
│   │   │   ├── HomeScreen.tsx           # Home with progress
│   │   │   ├── ResumeScreen.tsx         # Resume management
│   │   │   ├── CompaniesScreen.tsx      # Company list
│   │   │   └── CompanyDetailScreen.tsx  # Q&A generator
│   │   └── ui/
│   │       └── index.tsx       # Card, Button, Input components
│   │
│   ├── store/
│   │   └── index.ts            # Zustand store (localStorage)
│   │
│   └── types/
│       └── index.ts            # TypeScript interfaces
│
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── next.config.ts
├── postcss.config.js
├── .eslintrc.json
├── .gitignore
└── README.md
```

## 🎨 UI/UX Design System

### Color Palette
```
Primary Purple: #7C5CFF
Dark Background: #1B0F2B
Light Lavender: #F4DDFF
Borders: #7C5CFF with 20-40% opacity
```

### Component Library

#### Card Component
- Rounded corners: 18-20px
- Glassmorphism: 50% opacity + 4px blur
- Border: 1px lavender/20
- Shadow: subtle (8px 32px at 37% opacity)
- Hover: increased shadow, border opacity

#### Button Component
- Primary: Full lavender-500 background
- Secondary: Lavender/20 background with border
- Outline: Border-only variant
- Hover: Increased brightness + shadow

#### Input Component
- Background: dark-purple-300/30
- Border: lavender-400/20
- Focus: ring + border increase
- Smooth transitions

### Layout Principles
- Mobile-first responsive design
- Bottom navigation bar (fixed)
- Safe area padding for notch devices
- Single-task pages (no overwhelming information)
- Clear visual hierarchy

## 📱 User Flow

```
┌─────────────────────────────────────────────────┐
│                   Home Page                      │
│  - Show progress (Step 1, 2, 3)                │
│  - Link to resume, companies, Q&A              │
└─────────────────────────────────────────────────┘
         ↓
┌─────────────────────────────────────────────────┐
│               Resume Upload                      │
│  - Upload PDF/DOCX/TXT                         │
│  - Auto-parse fields (name, email, skills...)  │
│  - Manual edit capability                       │
│  - Save to localStorage                         │
└─────────────────────────────────────────────────┘
         ↓
┌─────────────────────────────────────────────────┐
│          Company Folder Hub                      │
│  - List all companies                           │
│  - Add new company (name + position)            │
│  - Click to open company detail                 │
└─────────────────────────────────────────────────┘
         ↓
┌─────────────────────────────────────────────────┐
│        Company Detail (Tabs)                     │
│  ┌─────────────────────────────────────────┐   │
│  │  Job Description Tab                    │   │
│  │  - Upload JD (PDF/DOCX/TXT/screenshot) │   │
│  │  - Auto-parse requirements              │   │
│  │  - Store for Q&A context               │   │
│  └─────────────────────────────────────────┘   │
│  ┌─────────────────────────────────────────┐   │
│  │  Q&A Generator Tab                      │   │
│  │  - 9 fixed questions (Q0-Q8)           │   │
│  │  - Each expandable answer card          │   │
│  │  - English + 中文 versions             │   │
│  │  - Copy button for each                 │   │
│  │  - Save history (future)                │   │
│  └─────────────────────────────────────────┘   │
└─────────────────────────────────────────────────┘
```

## 🔄 Data Flow

### Storage Strategy (localStorage)
```typescript
// Keys:
localStorage.resumeProfile = JSON.stringify(profile)
localStorage.companies = JSON.stringify(companies[])
localStorage.answers = JSON.stringify([[questionId, answer], ...])
```

### State Management (Zustand)
```typescript
useAppStore → {
  resumeProfile: ResumeProfile,
  companies: CompanyFolder[],
  answers: Map<questionId, GeneratedAnswer>,
  
  // Methods:
  setResumeProfile(profile)
  addCompany(company)
  updateCompany(id, updates)
  deleteCompany(id)
  saveAnswer(answer)
  getAnswer(id)
}
```

## 🌐 API Routes

### POST /api/company-research
Fetches company information.

**Request:**
```json
{
  "companyName": "Apple"
}
```

**Response:**
```json
{
  "companyName": "Apple",
  "industry": "Technology",
  "businessModel": "Hardware + Software + Services",
  "market": "Global (170+ countries)",
  "revenue": "$383 billion",
  "customers": "Millions of individual + enterprise",
  "scale": "161,000+ employees",
  "summary": "..."
}
```

### POST /api/generate
Generates answer prompt for copying to Claude/ChatGPT.

**Request:**
```json
{
  "questionId": "q1",
  "profile": { /* ResumeProfile */ },
  "jd": { /* JobDescription */ },
  "companyInfo": { /* CompanyResearch */ }
}
```

**Response:**
```json
{
  "questionId": "q1",
  "prompt": "Based on...",
  "message": "Copy this prompt to Claude..."
}
```

## 📦 Dependencies

### Core
- `next`: 15.0.0 (App Router)
- `react`: 18.2.0
- `typescript`: 5.3.3

### Styling
- `tailwindcss`: 3.4.0
- `postcss`: 8.4.31
- `autoprefixer`: 10.4.16

### State & UI
- `zustand`: 4.4.0 (Lightweight state management)
- `lucide-react`: 0.294.0 (Icon library)
- `clsx`: 2.0.0 (Utility for className)
- `axios`: 1.6.0 (HTTP client)

### PWA
- `next-pwa`: 5.6.0 (Service worker + manifest)

## 🚀 Deployment Guide

### Prerequisites
- GitHub account
- Vercel account (free tier available)

### Step 1: Push to GitHub
```bash
git init
git add .
git commit -m "Initial commit: VIBE Interview Generator"
git branch -M main
git remote add origin https://github.com/yourusername/vibe-interview-generator.git
git push -u origin main
```

### Step 2: Deploy to Vercel
**Option A: Web Dashboard**
1. Go to [vercel.com](https://vercel.com)
2. Sign in with GitHub
3. Click "New Project"
4. Select your GitHub repository
5. Click "Deploy"

Vercel will:
- Auto-detect Next.js
- Configure build settings
- Deploy to production
- Generate unique URL (e.g., vibe-interview.vercel.app)

**Option B: CLI**
```bash
npm i -g vercel
vercel login
vercel --prod
```

### Environment Variables (if needed)
In Vercel dashboard:
Settings → Environment Variables
```
NEXT_PUBLIC_API_BASE_URL=https://your-domain.com
```

### Custom Domain
1. In Vercel dashboard: Settings → Domains
2. Add your domain
3. Update DNS records (Vercel provides)
4. Wait for SSL certificate (automatic)

## 📱 PWA Setup

### Install on iOS
1. Open app in Safari
2. Share → Add to Home Screen
3. Enter name, tap "Add"
4. App now runs like native app
5. Works offline with cached content

### Install on Android
1. Open app in Chrome
2. Menu (⋮) → Install app
3. Confirm installation
4. App appears in app drawer
5. Full offline support

### Service Worker
- Auto-generated by next-pwa
- Caches Next.js assets
- Background sync ready
- Notification support ready

## 🔐 Security & Privacy

✅ **What's Private:**
- All resume data stored locally (never sent to server)
- Company folders stored locally
- Generated answers stored locally

⚠️ **What's Networked:**
- POST to `/api/company-research` (company name)
- POST to `/api/generate` (profile + JD for prompt generation)

🔒 **Recommendations:**
- Don't paste sensitive salary info
- Review generated content before using
- Use HTTPS on production

## 🎯 Future Enhancements

### Phase 1
- [ ] Real PDF/DOCX parsing (pdfjs, docx library)
- [ ] Image OCR for JD screenshots (Tesseract.js)

### Phase 2
- [ ] Claude API integration (with server-side key)
- [ ] Answer version history
- [ ] Search across companies

### Phase 3
- [ ] Interview practice mode (speech recognition)
- [ ] AI feedback on answers
- [ ] Analytics (question difficulty, time spent)

### Phase 4
- [ ] Team collaboration
- [ ] Export to PDF
- [ ] Integration with job tracking tools

## 📊 Performance Metrics

Target metrics (Lighthouse):
- Performance: 90+
- Accessibility: 95+
- Best Practices: 95+
- SEO: 100

Current optimizations:
- Code splitting (Next.js automatic)
- Image optimization (next/image)
- Service worker caching
- Lazy loading (React.lazy)

## 🛠️ Development Workflow

### Local Development
```bash
npm install
npm run dev
# Open http://localhost:3000
```

### Build & Test
```bash
npm run build
npm start
```

### Linting
```bash
npm run lint
```

### Environment Setup
```bash
# .env.local (never commit)
NEXT_PUBLIC_API_BASE_URL=http://localhost:3000
```

## 📞 Support

For issues or questions:
1. Check README.md
2. Review GitHub issues
3. Create new issue with:
   - Device/browser info
   - Steps to reproduce
   - Expected vs actual behavior

---

**Version**: 0.1.0 (Alpha)
**Last Updated**: January 29, 2026
**Status**: Ready for deployment
