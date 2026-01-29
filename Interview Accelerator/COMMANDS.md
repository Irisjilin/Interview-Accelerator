# 🔧 Command Reference Guide

## Installation & Setup

```bash
# Install Node.js (if not already installed)
# Download from https://nodejs.org/

# Navigate to project
cd "d:\Interview Accelerator"

# Install dependencies (one time)
npm install

# Verify installation
npm list next react tailwindcss
```

## Development Commands

```bash
# Start development server (hot reload)
npm run dev
# Output: http://localhost:3000

# Start on different port
npm run dev -- -p 3001

# Build for production
npm run build

# Run production build locally
npm start

# Run linter/type check
npm run lint

# Fix linting errors
npm run lint -- --fix

# Check TypeScript types
npx tsc --noEmit
```

## Git & Version Control

```bash
# Initialize git (first time only)
git init

# Check status
git status

# Add all changes
git add .

# Commit with message
git commit -m "your message"

# Rename branch to main
git branch -M main

# Add remote repository
git remote add origin https://github.com/USERNAME/repo-name.git

# Push to GitHub
git push -u origin main

# Push subsequent changes
git push

# Pull latest changes
git pull

# View commit history
git log --oneline

# Create feature branch
git checkout -b feature/feature-name

# Switch branch
git checkout main

# Delete branch
git branch -d feature-name
```

## Dependencies Management

```bash
# Install new package
npm install package-name

# Install dev dependency
npm install --save-dev package-name

# Remove package
npm uninstall package-name

# Update all packages
npm update

# Check for outdated packages
npm outdated

# Check for vulnerabilities
npm audit

# Fix vulnerabilities
npm audit fix

# List installed packages
npm list

# Clean npm cache
npm cache clean --force
```

## File & Directory Operations

```bash
# List files
dir              # Windows
ls -la           # Mac/Linux

# Create directory
mkdir folder-name

# Create file
echo content > filename.txt

# Copy file/folder
copy source.txt dest.txt          # Windows
cp -r source/ destination/        # Mac/Linux

# Delete file
del filename.txt                  # Windows
rm filename.txt                   # Mac/Linux

# Delete directory
rmdir folder-name                 # Windows
rm -rf folder-name                # Mac/Linux

# Change directory
cd path/to/folder

# Go to parent directory
cd ..

# Current directory
cd .
```

## Vercel Deployment Commands

```bash
# Install Vercel CLI (global)
npm install -g vercel

# Login to Vercel
vercel login

# Deploy (staging)
vercel

# Deploy to production
vercel --prod

# View deployment logs
vercel logs

# Link to existing project
vercel link

# Environment variables
vercel env ls
```

## Useful Environment Commands

```bash
# Find your local IP address
ipconfig                  # Windows
ifconfig                  # Mac/Linux

# Find process using port
netstat -ano | findstr :3000        # Windows
lsof -i :3000                       # Mac/Linux

# Kill process on port (Windows)
taskkill /PID <PID> /F

# Find Node processes
tasklist | findstr node             # Windows
ps aux | grep node                  # Mac/Linux
```

## Development Workflow

```bash
# Typical development session
npm install          # First time setup
npm run dev          # Start development server

# ... make changes to files ...

# Test changes in browser at http://localhost:3000

# Before committing
npm run lint         # Check for errors
npm run build        # Test production build

# Commit changes
git add .
git commit -m "feature: added new feature"
git push            # Push to GitHub
```

## Debugging Commands

```bash
# Enable verbose logging
DEBUG=* npm run dev

# TypeScript type checking
npx tsc

# Check Next.js diagnostics
npx next telemetry status

# Build analysis
npm install --save-dev @next/bundle-analyzer
# Then modify next.config.ts to use it
```

## Environment Variables

```bash
# Create .env.local file (never commit)
echo NEXT_PUBLIC_API_KEY=your_key > .env.local

# View environment variable
echo %VARIABLE_NAME%              # Windows
echo $VARIABLE_NAME               # Mac/Linux

# Set temporary env var (Windows)
set VAR_NAME=value

# Set temporary env var (Mac/Linux)
export VAR_NAME=value
```

## Database & Storage Commands

```bash
# Clear localStorage (in browser console)
localStorage.clear()

# View localStorage data
localStorage.getItem('key-name')

# Set localStorage data
localStorage.setItem('key-name', JSON.stringify(data))

# Delete specific item
localStorage.removeItem('key-name')
```

## Testing Commands

```bash
# Run tests (if configured)
npm test

# Run tests in watch mode
npm test -- --watch

# Run specific test file
npm test HomeScreen.test.ts

# Generate coverage report
npm test -- --coverage
```

## Performance Analysis

```bash
# Analyze bundle size
npm install --save-dev @next/bundle-analyzer

# Run analysis
npm run analyze  # (requires configuration)

# Check performance
npm run build    # Shows build metrics

# Lighthouse testing (in DevTools)
F12 → Lighthouse tab → Analyze page load
```

## Common Error Solutions

```bash
# Clear node modules and reinstall
rm -r node_modules
npm install

# Clear npm cache
npm cache clean --force

# Clear Next.js cache
rm -r .next
npm run build

# Update npm itself
npm install -g npm@latest

# Check Node version compatibility
node --version     # Should be 18+

# Install specific Node version (using nvm)
nvm install 18
nvm use 18
```

## Helpful Browser DevTools Commands

```javascript
// Console commands (F12)

// Clear console
clear()

// Check app state
localStorage.getItem('resumeProfile')

// View all localStorage
Object.entries(localStorage).forEach(([k, v]) => console.log(k, JSON.parse(v)))

// Network tab
// Filter XHR/Fetch requests
// Check API response times

// Performance tab
// Record page load
// Analyze flame chart

// Application tab
// Check Service Worker
// View PWA manifest
```

## Mobile Testing Commands

```bash
# Access local app from phone
# Find your PC IP:
ipconfig | findstr IPv4              # Windows

# Open on phone browser:
http://YOUR_IP:3000

# Android device debugging
# adb devices  (requires Android SDK)

# iOS device debugging
# Xcode → Devices → Connect device
```

## Production Checklist Commands

```bash
# Before deployment
npm run lint          # Check for errors
npm run build         # Build production
npm start            # Test production locally

# For deployment
git add .
git commit -m "feat: production ready"
git push             # Automatic Vercel deployment

# Monitor deployment
vercel status
vercel logs          # View logs
```

## Useful NPM Scripts (in package.json)

```json
{
  "scripts": {
    "dev": "next dev",              // Development server
    "build": "next build",          // Production build
    "start": "next start",          // Production server
    "lint": "next lint"             // Linting & type check
  }
}
```

## Keyboard Shortcuts

```
VS Code:
Ctrl+`           Open terminal
Ctrl+/           Toggle comment
Ctrl+B           Toggle sidebar
F12              Open DevTools
Ctrl+Shift+P     Command palette
Ctrl+K Ctrl+0    Fold all
Ctrl+K Ctrl+J    Unfold all

Browser DevTools:
F12              Open DevTools
Ctrl+Shift+M     Mobile view
Ctrl+Shift+C     Element inspector
Ctrl+Shift+J     Console
Ctrl+Shift+I     Device toolbar
```

## Quick Reference Table

| Task | Command |
|------|---------|
| Start dev | `npm run dev` |
| Build | `npm run build` |
| Run production | `npm start` |
| Check errors | `npm run lint` |
| Install deps | `npm install` |
| Deploy | `vercel --prod` |
| Check Git status | `git status` |
| Commit | `git commit -m "msg"` |
| Push | `git push` |
| Clear cache | `npm cache clean --force` |
| Update npm | `npm install -g npm@latest` |
| Find IP | `ipconfig` |

## Emergency Commands

```bash
# If everything breaks:
rm -r node_modules .next
npm install
npm run dev

# If Git is messed up:
git reset --hard HEAD
git clean -fd

# If port is stuck:
# Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Mac/Linux:
lsof -i :3000
kill -9 <PID>

# Emergency deploy:
git status
git add .
git commit -m "emergency fix"
git push
# Vercel auto-deploys
```

## Tips & Tricks

```bash
# Quick restart dev server
# Ctrl+C to stop, then npm run dev to restart

# Watch file changes
# Create .watchmanconfig if files aren't updating

# Clear browser cache in dev
# DevTools → Application → Clear site data

# Test PWA offline
# DevTools → Network → Offline
# Reload page to test service worker

# Debug slow build
npm run build -- --debug
# Look for slow compilation steps

# Check bundle size
npm run build
# See .next/static folder size
```

---

**Last Updated**: January 29, 2026
**Version**: 1.0
**Status**: Ready to Use ✅
