# C-UAS Compliance Platform - Design Guidelines

## Design Approach: Professional Security System

**Selected Approach:** Design System (Carbon Design + Security Industry Standards)
**Justification:** Enterprise compliance platform serving government, critical infrastructure, and industrial clients requires professional credibility, clear information hierarchy, and robust functionality over visual flair. Security sector values trust, stability, and regulatory compliance.

**Core Principles:**
- Professional Trust: Convey security expertise and regulatory knowledge
- Operational Clarity: Complex compliance data must be immediately comprehensible
- Institutional Grade: Design for long-term enterprise deployment

---

## Color Palette

**Light Mode:**
- Primary: 210 100% 25% (Deep security blue - trust and authority)
- Primary Hover: 210 100% 20%
- Secondary: 210 20% 15% (Charcoal - professional text)
- Background: 0 0% 98% (Off-white - reduces eye strain)
- Surface: 0 0% 100% (Pure white cards)
- Border: 210 15% 90%
- Success: 142 70% 35% (Operations green)
- Warning: 38 90% 50% (Alert amber)
- Error: 0 70% 45% (Critical red)

**Dark Mode:**
- Primary: 210 100% 60%
- Primary Hover: 210 100% 55%
- Secondary: 210 10% 85%
- Background: 210 15% 8%
- Surface: 210 15% 12%
- Border: 210 15% 20%

---

## Typography

**Font Stack:**
- **Primary:** 'Inter', system-ui, sans-serif (via Google Fonts)
- **Monospace:** 'JetBrains Mono', monospace (for system codes/IDs)

**Scale:**
- Hero: text-5xl md:text-6xl font-bold (landing hero)
- H1: text-3xl md:text-4xl font-bold (page titles)
- H2: text-2xl md:text-3xl font-semibold (section headers)
- H3: text-xl font-semibold (card headers)
- Body: text-base font-normal (16px base)
- Small: text-sm (metadata, labels)
- Tiny: text-xs (system info, timestamps)

---

## Layout System

**Spacing Primitives:** Tailwind units of 2, 4, 8, 12, 16, 24
- Tight spacing: p-2, gap-2 (compact lists, badges)
- Standard spacing: p-4, gap-4 (cards, forms)
- Section spacing: py-8 md:py-16, px-4 md:px-8
- Page margins: max-w-7xl mx-auto px-4

**Grid Systems:**
- Dashboard: grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6
- Wizard forms: Single column max-w-3xl
- Admin tables: Full width with horizontal scroll

---

## Component Library

### Navigation
- **Main Header:** Sticky top bar, backdrop-blur, border-b
  - Logo + platform name left
  - Primary nav center (Dashboard, Documents, Training, Compliance)
  - User menu + notifications right
- **Sidebar (Admin):** Fixed left, collapsible on mobile, icon + label navigation

### Dashboard Elements
- **Stat Cards:** White/surface bg, border, rounded-lg, p-6
  - Large number display (text-3xl font-bold)
  - Label below (text-sm text-muted)
  - Icon top-right (h-8 w-8 in primary color)
  - Trend indicator (small arrow + percentage)
  
- **Compliance Score Widget:** Circular progress with percentage center, color-coded (green >80%, amber 50-80%, red <50%)

- **Activity Feed:** List with avatar/icon left, description right, timestamp bottom, border-b between items

### Forms & Wizards
- **Wizard Container:** max-w-3xl mx-auto, stepper progress at top showing steps (1. Organization Info → 2. Security Measures → 3. Personnel → 4. Review)
- **Form Fields:** Full width labels above inputs, helper text below, error states with red border + message
- **Input Groups:** Grouped related fields with subtle bg (bg-slate-50 dark:bg-slate-900/50) and p-4 rounded-lg

### Document Management
- **Document Cards:** Grid layout, thumbnail preview top, title + metadata below, action buttons bottom (Download, View, Share)
- **Document Status Badges:** Pill-shaped, small text, color-coded (Current: green, Expired: red, Draft: gray)

### E-Learning Interface
- **Course Card:** Image/thumbnail top 16:9 ratio, course title + description, progress bar, duration + participants count
- **Video Player:** 16:9 aspect ratio container, custom controls bottom, transcript toggle
- **Quiz Interface:** Question number indicator top, question text large, answer options as clickable cards with hover state, submit button bottom-right

### Data Tables
- **Structure:** Sticky header, alternating row bg, hover state on rows
- **Actions Column:** Icon buttons (View, Edit, Delete) with tooltips
- **Filters:** Top bar with search, date range, status dropdowns

### Modals & Overlays
- **Modal:** max-w-2xl, centered, backdrop blur + dark overlay, close X top-right
- **Confirmation Dialogs:** Smaller (max-w-md), icon top, message, two-button footer (Cancel outline, Confirm primary)

---

## Landing/Marketing Page

**Hero Section (100vh):**
- Split layout: 50% left content, 50% right image/visual
- Left: Large headline "Comprehensive C-UAS Compliance Management", subheading, two CTAs (Start Free Trial primary, View Demo outline with blur bg)
- Right: Dashboard mockup screenshot or abstract security visualization
- Background: Subtle grid pattern overlay

**Trust Indicators:** Logo strip showing certified compliance frameworks (NIS2, ISO 27001, ECSS)

**Features Section (py-24):**
- 3-column grid: Automated Documentation, Personnel Training, Real-time Compliance
- Each: Icon top, title, description, "Learn more" link

**Pricing Cards (py-24):**
- 2-column comparison: Basic Defense vs Full Defense
- Cards elevated (shadow-xl), recommended plan with border-primary
- Feature checklist, price prominent, CTA button bottom

**Social Proof (py-16):**
- Case study cards: Client logo, quote, results metrics, 2-column layout

**CTA Section (py-24):**
- Centered content, bold headline, supporting text, primary CTA
- Background: subtle gradient overlay

**Footer:**
- 4-column grid: Product links, Resources, Legal, Contact
- Newsletter signup form right column
- Social icons, certifications badges bottom

---

## Images

**Hero Image:** Professional dashboard screenshot showing compliance score, document management interface, and training progress - conveys platform sophistication (positioned right side of hero split)

**Feature Icons:** Custom shield-based iconography with drone/signal elements using primary blue color scheme (Material Icons or Heroicons base with custom security-themed variants)

**Course Thumbnails:** Professional training imagery showing security personnel, facility protection, monitoring equipment - stock photos with blue overlay filter

**Client Logos:** Grayscale institutional logos in trust indicator strip, hover reveals color

**Background Elements:** Subtle topographic/grid patterns in very low opacity (5-10%) for visual interest without distraction

---

## Animations

**Minimal Implementation:**
- Page transitions: Simple fade-in (300ms)
- Button interactions: Scale on click (transform: scale(0.98))
- Modal entrance: Fade + slight scale up (200ms)
- NO scroll-triggered animations, parallax, or decorative motion
- Focus on instant, responsive UI feedback