# ⚡ Quick Start Guide - VIBE Interview Generator

## 🚀 Get Started in 5 Minutes

### 1. Prerequisites
- Node.js 18+
- npm or yarn
- Text editor or IDE

### 2. Setup
```bash
# Navigate to project directory
cd "d:\Interview Accelerator"

# Install dependencies
npm install

# Start development server
npm run dev
```

Open browser: **http://localhost:3000**

### 3. Test the App
1. **Home Page** - See progress tracker
2. **Resume Tab** - Upload sample resume or enter manually
3. **Companies Tab** - Add a test company (e.g., "Apple", "Senior Engineer")
4. **Open Company** - See Q&A generator with sample answers
5. **Try Features**:
   - Click answer cards to expand
   - Copy answers to clipboard
   - Go back and add more companies

### 4. Build for Production
```bash
npm run build
npm start
```

## 📱 Mobile Testing

### Desktop Chrome (Mobile Emulation)
1. F12 → DevTools
2. Ctrl+Shift+M → Toggle device toolbar
3. Test responsive design

### Real Device
1. Find your local IP: `ipconfig` (Windows) or `ifconfig` (Mac/Linux)
2. Open: `http://YOUR_LOCAL_IP:3000`
3. Test on phone browser
4. See PWA install prompt (on Android/iOS)

## 🌐 Deploy to Vercel (1 Click)

### Option 1: Via GitHub (Recommended)
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/vibe-interview.git
git push -u origin main
```

Then:
1. Go to [vercel.com](https://vercel.com)
2. Click "New Project"
3. Select your GitHub repo
4. Click "Deploy" (auto-configured)
5. Get live URL in ~1 minute

### Option 2: Via Vercel CLI
```bash
npm i -g vercel
vercel --prod
```

### Option 3: One-Click Deploy
[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/vibe-interview-generator)

## 📱 Add to Home Screen

### iOS (iPhone/iPad)
1. Open the deployed Vercel URL in Safari
2. Tap Share icon (bottom toolbar)
3. Scroll down → "Add to Home Screen"
4. Enter app name (e.g., "VIBE Interview")
5. Tap "Add"
6. App now appears on home screen, runs like native app

### Android (Chrome)
1. Open the deployed Vercel URL in Chrome
2. Tap menu (⋮) → "Install app"
3. Confirm installation
4. App appears in app drawer
5. Works offline with cached content

## 🎨 Customization Quick Tips

### Change Colors
Edit `src/tailwind.config.ts`:
```ts
colors: {
  lavender: {
    500: '#YOUR_HEX_COLOR', // Change primary color
  }
}
```

### Change App Name/Title
Edit `src/app/layout.tsx`:
```ts
export const metadata: Metadata = {
  title: "Your App Name",
  description: "Your description",
};
```

### Add More Questions
Edit `src/components/screens/CompanyDetailScreen.tsx`:
```ts
const QUESTIONS = [
  { id: 'q0', title: 'Q0 Title', category: 'Category' },
  // Add more...
];
```

## 🐛 Troubleshooting

### Port 3000 Already in Use
```bash
# Find process using port
netstat -ano | findstr :3000

# Kill process (Windows)
taskkill /PID <PID> /F

# Or use different port
npm run dev -- -p 3001
```

### Node Modules Issues
```bash
# Clean install
rm -r node_modules
npm install
```

### Build Fails
```bash
npm run lint  # Check for errors
npm run build -- --debug  # See detailed errors
```

### PWA Not Installing
- Only works on HTTPS (localhost works for testing)
- Check manifest.json in public/
- Clear browser cache and site data
- Try in incognito window

## 📚 Project Structure Quick Ref

```
src/
├── app/              # Pages & layouts
├── components/       # Reusable UI
├── store/           # State (Zustand)
└── types/           # TypeScript interfaces

Key files:
- src/app/page.tsx              → Home page
- src/app/resume/page.tsx       → Resume upload
- src/app/companies/page.tsx    → Company list
- src/components/ui/index.tsx   → Reusable components
```

## 🔗 Useful Resources

- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Zustand](https://github.com/pmndrs/zustand)
- [PWA Guide](https://web.dev/progressive-web-apps/)
- [Vercel Deployment](https://vercel.com/docs)

## ✅ Development Checklist

- [ ] Node 18+ installed
- [ ] Project cloned/downloaded
- [ ] Dependencies installed (`npm install`)
- [ ] Dev server running (`npm run dev`)
- [ ] App loads at localhost:3000
- [ ] Navigation works (bottom bar)
- [ ] Features tested (upload, company add, Q&A expand)
- [ ] Responsive design checked (mobile view)
- [ ] Build succeeds (`npm run build`)
- [ ] Deployed to Vercel
- [ ] PWA installable on phone

## 🚀 Next Steps

1. **Test Locally** - Run dev server, test all features
2. **Customize** - Update colors, text, questions
3. **Deploy** - Push to Vercel with one click
4. **Share** - Send Vercel URL to friends
5. **Add PWA** - Install on phone home screen
6. **Iterate** - Add more companies, save answers

## 💡 Tips & Tricks

- **localStorage** stores data locally - works offline
- **Copy buttons** copy formatted text (paste to Claude/ChatGPT)
- **Company folders** keep answers organized
- **Service worker** caches all assets for offline use
- **Responsive design** adapts to any screen size

---

**Need Help?**
- Check ARCHITECTURE.md for detailed docs
- Review README.md for full feature list
- Check GitHub issues for common problems
- Create issue with steps to reproduce

**Happy interviewing! 🎉**
