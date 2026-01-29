# VIBE Interview Answer Generator 

A smart, AI-powered interview preparation app built with Next.js. Generate personalized, bilingual interview answers tailored to each company and position you apply for.

## Features

✨ **Three-Step Workflow**
- **Step 1**: Upload Resume (PDF/DOCX/TXT) → Auto-parsed Profile
- **Step 2**: Create Company Folders → Upload JD → Auto-extracted Requirements
- **Step 3**: Generate Tailored Answers (English + Chinese)

🎨 **Premium Design**
- Lavender purple color system
- Glassmorphism UI elements
- Smooth animations and transitions
- Mobile-first responsive design

📱 **PWA Support**
- Installable on any device
- Works offline with service worker
- Add to home screen like native app

💾 **Local Storage**
- All data stored on your device
- No cloud sync required
- Full privacy control

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **UI Components**: Lucide React
- **PWA**: next-pwa

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/vibe-interview-generator.git
cd vibe-interview-generator

# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## How to Use

### 1. Upload Your Resume
- Navigate to the Resume tab
- Upload PDF, DOCX, or TXT file
- System automatically extracts:
  - Name, email, phone, location
  - Education background
  - Work experience
  - Skills
  - Key achievements

### 2. Create Company Folders
- Go to Company Folders
- Add new company with:
  - Company name
  - Position title
- Upload job description (PDF/DOCX/TXT/screenshot)
- System extracts:
  - Key responsibilities
  - Requirements
  - Skill keywords

### 3. Generate Interview Answers
- Open any company folder
- Click on question cards to see answers
- Each answer includes:
  - **English Version**: Natural, spoken-style answer
  - **中文版本**: Professional Chinese outline
  - **Copy Button**: One-click copy to clipboard

## API Routes

### GET /api/company-research
Fetches company information for context.

```json
{
  "companyName": "string",
  "industry": "string",
  "businessModel": "string",
  "market": "string",
  "revenue": "string",
  "customers": "string",
  "scale": "string",
  "summary": "string"
}
```

### POST /api/generate
Generates interview answer prompt.

Request:
```json
{
  "questionId": "q1",
  "profile": { /* resume profile */ },
  "jd": { /* job description */ },
  "companyInfo": { /* company research */ }
}
```

## Deploying to Vercel

### Option 1: Using Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Production deploy
vercel --prod
```

### Option 2: GitHub Integration

1. Push code to GitHub repository
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Select your GitHub repository
5. Click "Deploy"

Vercel will automatically:
- Detect Next.js configuration
- Build the project
- Deploy to production
- Set up automatic deployments on git push

### Environment Variables

No sensitive environment variables needed for basic functionality.

For future integrations:
```bash
NEXT_PUBLIC_API_BASE_URL=https://yourdomain.com
```

## Adding to Home Screen

### iOS
1. Open app in Safari
2. Tap the Share button
3. Tap "Add to Home Screen"
4. Enter app name, tap "Add"

### Android
1. Open app in Chrome
2. Tap the menu (three dots)
3. Tap "Add to Home Screen" or "Install app"
4. Follow prompts

## Privacy & Data

- ✅ All data stored locally in browser
- ✅ No data sent to external servers (except API calls)
- ✅ No tracking or analytics
- ✅ Full control over your information

## Project Structure

```
src/
├── app/                    # Next.js app router
│   ├── api/               # API routes
│   ├── companies/         # Company folders page
│   ├── resume/            # Resume upload page
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/
│   ├── layout/            # Navigation header
│   ├── screens/           # Page components
│   └── ui/                # Reusable UI components
├── store/                 # Zustand state management
├── types/                 # TypeScript type definitions
└── app/globals.css        # Global styles
```

## Customization

### Changing Color Scheme

Edit `tailwind.config.ts`:
```ts
colors: {
  lavender: {
    // Customize primary colors
  },
  'dark-purple': {
    // Customize background colors
  }
}
```

### Adding More Questions

Edit the `QUESTIONS` array in `src/components/screens/CompanyDetailScreen.tsx`

### Integrating Real LLM

Update `/api/generate` route to call Claude or OpenAI API.

## Browser Support

- Chrome/Edge: Full support
- Firefox: Full support
- Safari: Full support (iOS 13+)
- Opera: Full support

## Performance

- Optimized for mobile (< 3s load time)
- Service worker caching
- Lazy loading components
- Code splitting

## Contributing

Contributions welcome! Please:
1. Fork the repository
2. Create a feature branch
3. Commit changes
4. Push to branch
5. Open a pull request

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Support

For issues, feature requests, or questions, please open an GitHub issue.

## Roadmap

- [ ] PDF/DOCX parsing with real libraries (pdfjs, docx)
- [ ] Image OCR for JD screenshots
- [ ] Company research with real web scraping
- [ ] Integration with Claude API for answer generation
- [ ] Answer version history and comparison
- [ ] Interview practice mode with speech recognition
- [ ] Analytics dashboard
- [ ] Team collaboration features
- [ ] Export answers as PDF

---

Made with 💜 for job seekers everywhere.
