# 🚀 Complete Deployment & Usage Guide

## Part 1: Local Development Setup

### Prerequisites Check
```bash
# Verify Node.js is installed
node --version  # Should be 18.0.0 or higher
npm --version   # Should be 9.0.0 or higher

# If not installed, download from https://nodejs.org/
```

### Step 1: Install Dependencies
```bash
cd "d:\Interview Accelerator"
npm install
```

This will download all dependencies:
- next
- react
- tailwindcss
- zustand
- lucide-react
- next-pwa
- And 10+ more libraries

### Step 2: Start Development Server
```bash
npm run dev
```

Output should show:
```
  ▲ Next.js 15.0.0
  - Local:        http://localhost:3000
  - Environments: .env.local
```

### Step 3: Open in Browser
- Desktop: Go to `http://localhost:3000`
- Mobile emulation: Press F12 → Ctrl+Shift+M
- Real device: Note your PC's local IP, then open `http://YOUR_IP:3000` on phone

### Step 4: Test All Features
- **Home**: See progress tracker
- **Resume**: Upload resume or enter manually
- **Companies**: Add test company (Apple, Google, etc.)
- **Q&A**: Expand question cards, copy answers
- **Navigation**: Click bottom nav items
- **Responsiveness**: Rotate phone or resize browser

---

## Part 2: Production Build

### Build Process
```bash
# Create optimized production build
npm run build

# This generates:
# - .next/ folder (built app)
# - Optimized JavaScript bundles
# - Service worker
# - Static assets

# Should complete in 30-60 seconds
```

### Local Production Test
```bash
# Run production build locally
npm start

# Open http://localhost:3000
# Test features same as dev
```

### Performance Optimizations Included
- Code splitting (Next.js automatic)
- Image optimization (next/image)
- CSS minification
- JavaScript tree-shaking
- Service worker for offline support
- Gzip compression

---

## Part 3: Deploy to Vercel

### Option A: GitHub Integration (Recommended)

**Step 1: Create GitHub Repository**
```bash
git init
git add .
git commit -m "Initial commit: VIBE Interview Generator"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/vibe-interview.git
git push -u origin main
```

**Step 2: Deploy on Vercel**
1. Go to https://vercel.com
2. Sign in with GitHub
3. Click "New Project"
4. Select your GitHub repository
5. Click "Deploy"

Vercel will:
- Auto-detect Next.js
- Build automatically
- Deploy to production
- Provide URL: `https://vibe-interview-XXXX.vercel.app`

**Step 3: Enable Auto-Deployments**
- Automatic deployment on every git push
- Preview deployments for pull requests
- Production deployments from main branch

### Option B: CLI Deployment

```bash
# Install Vercel CLI (global)
npm install -g vercel

# Login to Vercel
vercel login

# Deploy to production
vercel --prod

# Or just deploy (staging)
vercel
```

### Option C: One-Click Deploy
Use this link to deploy directly:
```
https://vercel.com/new/clone?repository-url=https://github.com/yourusername/vibe-interview-generator
```

### Custom Domain (Optional)

1. In Vercel dashboard:
   - Settings → Domains
   - Add your domain
   - Follow DNS instructions
   - SSL auto-configures

2. Access at:
   - `https://yourdomain.com`
   - `https://vibe.yourdomain.com`
   - Both work with free SSL

### Environment Variables (Optional)
```bash
# In Vercel dashboard:
Settings → Environment Variables

# Add if needed:
NEXT_PUBLIC_API_BASE_URL=https://your-domain.com
```

---

## Part 4: Mobile App Installation

### iOS (iPhone/iPad)

1. **Open Vercel URL in Safari**
   - Go to your deployed Vercel URL
   - E.g., `https://vibe-interview.vercel.app`

2. **Tap Share Button**
   - Bottom toolbar → Share icon
   - Or: Swipe up from bottom (iPhone 13+)

3. **Select "Add to Home Screen"**
   - Scroll down to find this option
   - Click it

4. **Configure App**
   - Enter name (default: VIBE Interview)
   - Click "Add"
   - App now on home screen

5. **Launch Like Native App**
   - Tap app icon
   - Fullscreen experience
   - Works offline

### Android (Chrome)

1. **Open Vercel URL in Chrome**
   - Go to deployed URL
   - Mobile view (may see install prompt)

2. **Tap Menu (⋮)**
   - Top right corner
   - Select "Install app" or "Add to Home Screen"

3. **Confirm Installation**
   - Review app name
   - Click "Install"

4. **App Now Available**
   - App drawer
   - Home screen shortcut
   - Offline support

### Desktop (Chromium Browsers)

1. **Open app in Chrome/Edge**
   - URL bar → right side
   - Click install icon (looks like app or box with arrow)

2. **Confirm Installation**
   - App window opens
   - Install complete

3. **Usage**
   - From apps menu
   - Standalone window
   - Works offline

---

## Part 5: Vercel Deployment Monitoring

### Check Deployment Status
1. Go to https://vercel.com/dashboard
2. Select your project
3. See recent deployments
4. Click deployment to view:
   - Build logs
   - Network requests
   - Performance metrics

### Environment Variables in Vercel
```
Dashboard → Settings → Environment Variables

Recommended for future:
NEXT_PUBLIC_API_KEY=your-api-key
DATABASE_URL=your-db-url
```

### View Logs
```
Deployment → Logs

Shows:
- Build process
- Function invocations
- Environment info
```

### Performance Dashboard
```
Deployment → Analytics

Metrics:
- Core Web Vitals
- Requests per second
- Response times
- Error rates
```

---

## Part 6: Troubleshooting

### Local Development Issues

**Error: "npx create-next-app not found"**
```bash
# Ensure Node.js is installed
node --version
npm --version

# Reinstall npm
npm install -g npm@latest
```

**Error: "Module not found"**
```bash
# Reinstall dependencies
rm -r node_modules
npm install
```

**Port 3000 Already in Use**
```bash
# Use different port
npm run dev -- -p 3001
# Or kill process on 3000

# Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

**Build Fails**
```bash
# Check for errors
npm run lint

# Debug build
npm run build -- --debug

# Try clean rebuild
rm -r .next node_modules
npm install
npm run build
```

### Deployment Issues

**Vercel Build Fails**
1. Check build logs in dashboard
2. Common issues:
   - Missing environment variables
   - TypeScript errors (check locally first)
   - Dependencies not installed

3. Fix steps:
   ```bash
   npm run lint  # Fix TypeScript errors
   npm run build  # Test locally
   git push      # Re-deploy
   ```

**App Not Loading After Deploy**
1. Check browser console (F12)
2. Check Vercel function logs
3. Verify URL is correct
4. Clear browser cache

**PWA Not Installing**
- Only works on HTTPS (localhost excluded)
- Check manifest.json in public/
- Open in incognito to bypass cache
- Try in different browser

### Performance Issues

**Slow Page Load**
```bash
# Analyze bundle size
npm install --save-dev @next/bundle-analyzer
```

**High Server Load**
1. Check Vercel analytics
2. Look for slow API calls
3. Optimize database queries
4. Consider caching strategy

---

## Part 7: Maintenance & Updates

### Regular Maintenance

**Weekly**
```bash
# Check for dependency updates
npm outdated

# Run tests
npm run lint
```

**Monthly**
```bash
# Update dependencies
npm update

# Security audit
npm audit

# Fix vulnerabilities
npm audit fix
```

**Quarterly**
```bash
# Major version updates
npm update next
npm update tailwindcss
npm update zustand

# Test thoroughly after
npm run build
```

### Backup Strategy

**GitHub**
- All code backed up automatically
- Clone anywhere: `git clone <your-repo-url>`

**Vercel**
- Automatic backups of deployments
- Rollback to previous version available

**Local**
```bash
# Clone to backup location
git clone <repo-url> backup-location
```

---

## Part 8: Monitoring & Analytics

### Vercel Analytics
- Built-in performance monitoring
- Core Web Vitals tracking
- Geographic insights
- Real-time metrics

### Google Analytics (Optional)
```tsx
// Add to layout.tsx for tracking
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

### Error Tracking (Optional)
```bash
npm install @sentry/nextjs
# Configure Sentry for error tracking
```

---

## Part 9: Security Best Practices

### Current (✅ Safe)
- No sensitive keys in frontend
- localStorage for user data (local only)
- HTTPS enforcement via Vercel
- CSP headers configured

### Recommendations

**Environment Variables**
```
# Never commit:
.env.local
.env.*.local

# Add to .gitignore
```

**API Keys**
```
# Backend only for sensitive operations:
/api/generate → Call Claude API server-side
/api/company-research → Fetch from server
```

**Input Validation**
```typescript
// Validate all user inputs
if (!companyName || companyName.length > 100) {
  return NextResponse.json({ error: 'Invalid input' }, { status: 400 });
}
```

---

## Part 10: Scaling & Future Features

### Performance at Scale
- Service Worker caching
- Code splitting automatic
- Image optimization
- Edge caching via Vercel

### Future Enhancements

**Phase 2: Real LLM Integration**
```bash
# Backend API for Claude
/api/generate-with-claude
  - Server-side API key
  - Streaming responses
  - Cost optimization
```

**Phase 3: Database Integration**
```bash
# User accounts + data sync
npm install @prisma/client
npx prisma init

# Cloud database (free tier):
- Supabase (PostgreSQL)
- MongoDB Atlas
- Firebase
```

**Phase 4: Advanced Features**
- Interview scheduling
- Mock interview practice
- AI feedback system
- Team collaboration

---

## Quick Reference Checklist

### Before Going Live
- [ ] Local dev tested (`npm run dev`)
- [ ] Build succeeds (`npm run build`)
- [ ] No TypeScript errors (`npm run lint`)
- [ ] Responsive design checked (mobile view)
- [ ] PWA installable on phone
- [ ] All navigation works
- [ ] Sample data loads correctly
- [ ] localStorage saves/loads data
- [ ] API routes respond properly

### Deployment Checklist
- [ ] GitHub repository created
- [ ] Code committed and pushed
- [ ] Vercel connected to GitHub
- [ ] Auto-deployments enabled
- [ ] Custom domain configured (optional)
- [ ] Environment variables set (if needed)
- [ ] Monitoring enabled
- [ ] Documentation updated

### Post-Deployment
- [ ] Test deployed URL
- [ ] Verify PWA installation
- [ ] Check mobile responsiveness
- [ ] Test on real devices
- [ ] Share with friends
- [ ] Monitor Vercel analytics
- [ ] Gather feedback

---

## Support & Resources

### Documentation
- README.md - Feature overview
- QUICKSTART.md - Get started in 5 min
- ARCHITECTURE.md - Complete architecture
- DESIGN_SYSTEM.md - Design specs

### External Resources
- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Docs](https://tailwindcss.com)
- [Vercel Docs](https://vercel.com/docs)
- [PWA Checklist](https://web.dev/pwa-checklist/)

### Community Help
- GitHub Issues
- Next.js Discord
- Stack Overflow (tag: next.js)

---

**Version**: 1.0.0
**Last Updated**: January 29, 2026
**Status**: Production Ready ✅

**Happy deploying! 🚀**
