# 🎨 VIBE Interview Generator - Design & Demo Guide

## 📐 Design System Specifications

### Typography System

#### Font Stack
```css
font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto',
  'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans',
  'Helvetica Neue', sans-serif;
```

#### Text Hierarchy
| Level | Size | Weight | Color | Use Case |
|-------|------|--------|-------|----------|
| H1 | 28px | 700 | White | Page title |
| H2 | 20px | 600 | Lavender-300 | Section title |
| H3 | 16px | 600 | White | Card title |
| Body | 14px | 400 | Lavender-100/80 | Regular text |
| Small | 12px | 400 | Lavender-200/60 | Helper text |
| Tiny | 10px | 500 | Lavender-200/40 | Hint text |

### Color System

#### Primary Colors
```
Lavender (Primary):
  #7C5CFF - Main action color
  #6B4CFF - Hover state
  #5A3CFF - Active state
  
Soft Pink:
  #F4DDFF - Light accent
  
Dark Background:
  #1B0F2B - Primary background
  #2D2240 - Secondary background
  #3A2A4A - Tertiary background
```

#### Semantic Colors
```
Success: #10B981 (Emerald)
Warning: #F59E0B (Amber)
Error: #EF4444 (Red)
Info: #3B82F6 (Blue)
```

### Component Specs

#### Card Component
```
Border Radius: 18px
Background: Linear gradient 135deg
  from rgba(124, 92, 255, 0.1)
  to rgba(244, 221, 255, 0.05)
Border: 1px solid rgba(124, 92, 255, 0.2)
Backdrop Blur: 8px
Padding: 16px (standard), 32px (hero)
Box Shadow: 0 8px 32px rgba(31, 38, 135, 0.37)

Hover State:
  Box Shadow: 0 12px 48px rgba(124, 92, 255, 0.2)
  Border: 1px solid rgba(124, 92, 255, 0.4)
  Background: Slightly more opaque
```

#### Button Component

**Primary Button**
```
Background: #7C5CFF
Padding: 12px 24px (sm), 16px 32px (md), 20px 40px (lg)
Border Radius: 18px
Font Weight: 600
Transition: all 0.3s ease

States:
  Default: Full purple
  Hover: #6B4CFF + shadow
  Active: #5A3CFF
  Disabled: opacity 0.5
```

**Secondary Button**
```
Background: rgba(124, 92, 255, 0.2)
Border: 1px solid rgba(124, 92, 255, 0.3)
Color: Lavender-100
Hover: Background rgba(124, 92, 255, 0.3)
```

**Outline Button**
```
Background: Transparent
Border: 2px solid #7C5CFF
Color: #7C5CFF
Hover: Background rgba(124, 92, 255, 0.1)
```

#### Input Component
```
Background: rgba(21, 9, 40, 0.3)
Border: 1px solid rgba(124, 92, 255, 0.2)
Border Radius: 18px
Padding: 12px 16px
Color: White
Placeholder: Lavender-400/50

Focus State:
  Border: 1px solid rgba(124, 92, 255, 0.6)
  Ring: 2px solid rgba(124, 92, 255, 0.3)
  Outline: None
```

### Spacing System

```
4px:   xs
8px:   sm
12px:  md
16px:  lg
20px:  xl
24px:  2xl
32px:  3xl
40px:  4xl
```

### Animation & Transitions

```css
/* Fade In */
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
animation: fadeIn 0.3s ease-out;

/* Slide In Right */
@keyframes slideInRight {
  from {
    opacity: 0;
    transform: translateX(20px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}
animation: slideInRight 0.3s ease-out;

/* Default Transition Duration */
transition-duration: 0.3s;
transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
```

## 🎯 UI Layout Specifications

### Screen Sizes
```
Mobile: 320px - 640px
Tablet: 641px - 1024px
Desktop: 1025px+

Priority: Mobile First (responsive up)
```

### Safe Areas (Mobile)
```
Top: 16px (status bar safe)
Bottom: 16px + 72px (navigation bar)
Left/Right: 16px
```

### Navigation Bar (Fixed Bottom)
```
Height: 72px
Background: Gradient purple with backdrop blur
Border Top: 1px lavender/20
Spacing: 16px horizontal gap between items
Icon Size: 24px
Label: 10px

Icons: Home, Resume, Companies
Active: Lavender-400
Inactive: Lavender-200/60
```

### Page Structure
```
┌─────────────────────────────────────┐
│        Header (Optional)             │
│  - Title + optional back button      │
│  - Height: 64px                      │
│  - Sticky top                        │
├─────────────────────────────────────┤
│                                      │
│  Main Content                        │
│  Padding: 16px                       │
│  Padding Bottom: 24px (above nav)    │
│                                      │
└─────────────────────────────────────┘
└─────────────────────────────────────┘
│  Bottom Navigation (Fixed)           │
│  Height: 72px                        │
└─────────────────────────────────────┘
```

## 📱 Page Wireframes

### Home Page
```
┌──────────────────────────────────┐
│  VIBE Interview                  │ ← Badge
│  Answer Generator                │ ← H1
│  Smart, tailored answers...      │ ← Subtitle
│                                  │
├──────────────────────────────────┤
│                                  │
│ [  1  ] Upload Resume            │ ← Step card
│         Completed with checkmark │
│                                  │
│ [  2  ] Company Folders          │ ← Step card
│         1 company added          │
│                                  │
│ [  3  ] Generate Answers         │ ← Step card
│         Tailored prep            │
│                                  │
├──────────────────────────────────┤
│  How it works                    │ ← Info card
│  ✓ Upload resume once            │
│  ✓ Create folder per company     │
│  ✓ Upload JD                     │
│  ✓ Generate answers              │
│                                  │
└──────────────────────────────────┘
```

### Resume Page
```
┌──────────────────────────────────┐
│  Your Resume                     │ ← Title + Edit icon
├──────────────────────────────────┤
│  Full Name                       │ ← Field labels
│  [John Doe________________]      │ ← Inputs
│                                  │
│  Email                           │
│  [john@example.com_____________]│
│                                  │
│  Phone                           │
│  [+1 (555) 123-4567____________]│
│                                  │
│  Location                        │
│  [San Francisco, CA____________]│
│                                  │
│  Education                       │
│  [BS Computer Science, Stanford ]│
│  [___________________________]   │
│                                  │
│  Work Experience                 │
│  [Senior at TechCorp (3 years)]  │
│  [___________________________]   │
│                                  │
│  Skills                          │
│  [React] [TypeScript] [Node.js]  │ ← Chips
│  [____________________________]   │ ← Add more
│                                  │
│  Achievements                    │
│  [Led 5+ product launches...]    │
│  [___________________________]   │
│                                  │
│ [Save Profile] [Cancel]          │ ← Buttons
└──────────────────────────────────┘
```

### Company List Page
```
┌──────────────────────────────────┐
│  Company Folders            [+]  │ ← Title + Add button
├──────────────────────────────────┤
│                                  │
│ ┌────────────────────────────┐  │
│ │ Apple                      │  │ ← Company card
│ │ Senior Engineer            │  │ (interactive)
│ │ ✓ JD Uploaded             │  │
│ │                         [→] [🗑] │
│ └────────────────────────────┘  │
│                                  │
│ ┌────────────────────────────┐  │
│ │ Google                     │  │
│ │ Product Manager            │  │
│ │                         [→] [🗑] │
│ └────────────────────────────┘  │
│                                  │
│ ┌────────────────────────────┐  │
│ │ [Add Company Dialog]       │  │
│ │                            │  │
│ │ Company name               │  │
│ │ [_____________________]    │  │
│ │                            │  │
│ │ Position                   │  │
│ │ [_____________________]    │  │
│ │                            │  │
│ │ [Create] [Cancel]          │  │
│ └────────────────────────────┘  │
│                                  │
└──────────────────────────────────┘
```

### Company Detail - JD Tab
```
┌──────────────────────────────────┐
│  Apple              [Edit]        │ ← Company + action
│  Senior Engineer                 │
├──────────────────────────────────┤
│ [JD] [Q&A]                       │ ← Tabs
├──────────────────────────────────┤
│                                  │
│ ┌────────────────────────────┐  │
│ │ [📎] Upload JD             │  │
│ │                            │  │
│ │ PDF, DOCX, TXT, or image   │  │
│ │ [Choose File]              │  │
│ └────────────────────────────┘  │
│                                  │
│ Parsed JD:                       │
│ ┌────────────────────────────┐  │
│ │ Responsibilities           │  │
│ │ • Lead technical projects  │  │
│ │ • Mentor junior engineers  │  │
│ │ • Drive system design      │  │
│ │                            │  │
│ │ Requirements               │  │
│ │ • 5+ years experience      │  │
│ │ • System design expertise  │  │
│ │ • Leadership skills        │  │
│ └────────────────────────────┘  │
│                                  │
└──────────────────────────────────┘
```

### Company Detail - Q&A Tab
```
┌──────────────────────────────────┐
│  Apple              [← back]      │
│  Senior Engineer                 │
├──────────────────────────────────┤
│ [JD] [Q&A]                       │ ← Tabs
├──────────────────────────────────┤
│                                  │
│ ┌────────────────────────────┐  │
│ │ Company Overview       [▼]  │  │
│ └────────────────────────────┘  │
│ (Collapsed - click to expand)   │
│                                  │
│ ┌────────────────────────────┐  │
│ │ Self Introduction      [▼]  │  │
│ │                            │  │
│ │ (Expanded)                 │  │
│ │                            │  │
│ │ English (Spoken):          │  │
│ │ Hi, I'm a software...      │  │
│ │ [blah blah blah]...        │  │
│ │                            │  │
│ │ 中文提纲:                  │  │
│ │ 我是一名拥有5年经验的...   │  │
│ │                            │  │
│ │ [📋 Copy Both]             │  │
│ └────────────────────────────┘  │
│                                  │
│ ┌────────────────────────────┐  │
│ │ Why Company?           [▼]  │  │
│ │ (Collapsed)                │  │
│ └────────────────────────────┘  │
│                                  │
│ ... (more questions)             │
│                                  │
└──────────────────────────────────┘
```

## 💾 Sample Data Structure

### Resume Profile
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+1 (555) 123-4567",
  "location": "San Francisco, CA",
  "education": "BS Computer Science, Stanford University, 2021",
  "workExperience": "Senior Software Engineer at TechCorp (2022-Present) | Software Engineer at StartupXYZ (2020-2022)",
  "skills": ["React", "TypeScript", "Node.js", "AWS", "System Design"],
  "achievements": "Led 5+ major product launches | 10M+ users impacted | 40% performance improvement in core infrastructure"
}
```

### Company Folder
```json
{
  "id": "1706546400000",
  "companyName": "Apple",
  "position": "Senior Software Engineer",
  "jd": {
    "companyName": "Apple",
    "position": "Senior Software Engineer",
    "responsibilities": "Lead technical projects, Mentor junior engineers, Drive system architecture",
    "requirements": "5+ years experience, System design expertise, Leadership skills",
    "skillKeywords": ["System Design", "Leadership", "Backend", "Distributed Systems"],
    "uploadedAt": 1706546400000
  },
  "interviewRounds": [],
  "createdAt": 1706546400000
}
```

### Generated Answer
```json
{
  "questionId": "q1",
  "question": "Self Introduction",
  "englishAnswer": "Hi, I'm John Doe, a software engineer with 5 years of experience building scalable, user-centric applications. At TechCorp, I led a team that redesigned our backend architecture, reducing latency by 40% and improving system reliability to 99.99%. I'm proficient in React, TypeScript, Node.js, and cloud platforms like AWS. Beyond technical skills, I'm passionate about solving complex problems and collaborating with cross-functional teams. I'm drawn to Apple because of your commitment to excellence and innovation.",
  "chineseAnswer": "我是John Doe，拥有5年经验的软件工程师，专注于构建可扩展的以用户为中心的应用。在TechCorp，我领导团队重构后端架构，降低延迟40%并提升系统可靠性至99.99%。精通React、TypeScript、Node.js和AWS等云平台。我热衷于解决复杂问题并与跨职能团队合作。我被Apple的卓越和创新承诺所吸引。",
  "timestamp": 1706546400000,
  "version": 1
}
```

## 🎬 Animation Details

### Page Transitions
```
Enter: slideInRight + fadeIn (300ms)
Exit: fadeOut (200ms)
```

### Card Hover
```
Scale: 1.02 (subtle)
Shadow: Increase depth
Duration: 300ms
Easing: ease-out
```

### Button Press
```
Scale: 0.98 (slight down)
Duration: 100ms
Release: Scale back to 1 (150ms)
```

### Input Focus
```
Border opacity: 0.2 → 0.6
Ring opacity: 0 → 0.3
Duration: 200ms
```

---

## 🖼️ Visual Benchmarks

### Linear (Dark UI + Purple Accents)
- Subtle gradients in background
- Clean card layout
- Minimal text
- Plenty of whitespace

### Notion Mobile (Folder Structure)
- Hierarchical navigation
- Card-based list items
- Tab-based content organization
- Smooth transitions between states

### Vercel Dashboard (Glassmorphism)
- Semi-transparent cards
- Subtle borders
- Backdrop blur effect
- Careful color contrast

### Perplexity (Answer Cards)
- Expandable Q&A format
- Copy buttons on content
- Bilingual presentation
- Card-based layout

---

**Design Version**: 1.0
**Last Updated**: January 29, 2026
**Status**: Production Ready
