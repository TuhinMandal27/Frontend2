# KrishakSathi - Project To-Do List

Based on the analysis of `prd.md`, `pdd.md`, and `tech_stack.md`, here is the comprehensive to-do list for building the KrishakSathi landing page.

## Phase 1: Project Setup & Foundation
- [ ] **Initialize Project**
    - [ ] Create project directory structure.
    - [ ] Create `index.html`, `style.css`, `script.js`.
    - [ ] Initialize Git repository.
- [ ] **Setup Tech Stack**
    - [ ] Include TailwindCSS via CDN in `index.html`.
    - [ ] Include Google Fonts (Poppins/Inter, Nunito) in `index.html`.
    - [ ] Set up `viewport` meta tags for mobile responsiveness.
- [ ] **Define Design System (Tailwind Config)**
    - [ ] Define custom colors in Tailwind config (script tag in HTML):
        - Primary Green: `#2F6F3E`
        - Light Green: `#DFF3E3`
        - Accent Yellow: `#F6B93B`
        - Gradient: `linear-gradient(135deg, #EAF7EC 0%, #CFE8D3 100%)`

## Phase 2: Structural Implementation (HTML Components)
- [ ] **Navigation Bar**
    - [ ] Logo (Text or Icon).
    - [ ] Links: Features, How it Works, Impact.
    - [ ] "Join Now" CTA button.
    - [ ] Language Switcher toggle.
- [ ] **Hero Section**
    - [ ] Headline: "Smart Farming Advice. Any Phone. No Internet."
    - [ ] Subtext description.
    - [ ] CTA Buttons: "Try Demo", "Register Number".
    - [ ] Background image implementation (Farm/Nature theme).
- [ ] **Problem Section**
    - [ ] Section Title: "Farmers Deserve Better Support".
    - [ ] Create 4 cards for pain points (No internet, Crop losses, No expert access, Weather misses).
    - [ ] Add icons for each pain point.
- [ ] **Features Section**
    - [ ] Grid layout (2x2 or 3x2).
    - [ ] Feature Cards: SMS AI Assistant, Weather Alerts, Crop Recommendation, Disease Detection, Voice Support.
    - [ ] Hover effects for cards.
- [ ] **How It Works Section**
    - [ ] Visual timeline layout.
    - [ ] Steps: Register -> Send SMS/Call -> AI Process -> Get Advice.
- [ ] **Demo Section**
    - [ ] Mock SMS Chat UI/Component.
    - [ ] simulate conversation (User vs AI).
- [ ] **Impact Section**
    - [ ] 4 Stat Cards (Farmers supported, Crop loss reduction, etc.).
    - [ ] Visual emphasis on numbers.
- [ ] **Registration Section**
    - [ ] Form fields: Name, Phone number, Language, District.
    - [ ] "Join KrishakSathi" Submit button.
- [ ] **Footer**
    - [ ] Team members/credits.
    - [ ] Contact info & Social links.
    - [ ] Copyright notice.

## Phase 3: Functionality & Logic (JavaScript)
- [ ] **Registration Form Handling**
    - [ ] Create Google Sheet for data collection.
    - [ ] Connect HTML form submission to Google Sheet (using fetch/Apps Script).
    - [ ] Add loading state and success message upon submission.
- [ ] **Interactive Elements**
    - [ ] specific "Demo" button functionality (scroll to Demo section).
    - [ ] Implement smooth scrolling for navigation links.
- [ ] **Mock Interaction**
    - [ ] Typewriter effect or delay for SMS Demo chat bubbles to simulate real-time AI response.
- [ ] **Localization (Bonus/Optional)**
    - [ ] Implement simple toggle logic to switch text strings between English/Bengali/Hindi.

## Phase 4: Polish & Optimization
- [ ] **Responsiveness Check**
    - [ ] Verify layout on Mobile (Stack columns).
    - [ ] Verify layout on Tablet.
    - [ ] Verify layout on Desktop.
- [ ] **Accessibility**
    - [ ] Ensure high contrast for text.
    - [ ] Add `alt` tags to all images.
    - [ ] Ensure buttons have large touch targets.
- [ ] **Assets**
    - [ ] Gather/Generate icons (Lucide/Feather or similar).
    - [ ] Gather/Generate farming illustrations/images.

## Phase 5: Deployment
- [ ] **Final Build**
    - [ ] Clean up code.
- [ ] **Hosting**
    - [ ] Deploy to Netlify or Vercel.
    - [ ] Verify public URL accessibility.
