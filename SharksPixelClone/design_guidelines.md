# Design Guidelines: FKK Sharks Pixel-Perfect Clone

## Design Approach
**Reference-Based Approach**: Luxury hospitality/entertainment venue aesthetic inspired by high-end club websites like exclusive hotels and premium adult venues. Dark, sophisticated theme emphasizing elegance, discretion, and premium experience.

## Core Design Elements

### A. Color Palette

**Dark Mode (Primary)**
- Background Primary: 10 0% 4% (rich black #0a0a0a)
- Background Secondary: 0 0% 10% (#1a1a1a)
- Text Primary: 0 0% 96% (off-white #f5f5f5)
- Text Secondary: 0 0% 70%
- Accent Gold: 40 28% 57% (#b1976b - signature brand color)
- Error/Validation: 0 100% 65% (#ff5050)
- Overlay: rgba(10, 10, 10, 0.75) for image overlays

### B. Typography

**Font Families**
- Headings: 'Playfair Display', serif (elegant, classical)
- Body: 'Open Sans', sans-serif (clean, readable)
- Use Google Fonts CDN

**Hierarchy**
- H1: 3.5rem desktop / 2.5rem mobile, Playfair Display, font-weight 700
- H2: 2.5rem desktop / 2rem mobile, Playfair Display, font-weight 600
- H3: 1.75rem desktop / 1.5rem mobile, Playfair Display, font-weight 600
- Body: 1rem, Open Sans, line-height 1.7
- Small text: 0.875rem for metadata/timestamps
- Letter-spacing: -0.02em for headings, normal for body

### C. Layout System

**Spacing Primitives**: Tailwind units 4, 6, 8, 12, 16, 20, 24
- Section padding desktop: py-24
- Section padding mobile: py-12
- Container max-width: max-w-7xl
- Grid gaps: gap-8 desktop, gap-6 mobile
- Horizontal padding: px-8 desktop, px-4 mobile

**Grid System**
- Gallery: grid-cols-4 lg, grid-cols-2 md, grid-cols-1 base
- Content sections: 2-column split for feature displays
- Cards: 3-column grid for features/services

### D. Component Library

**Navigation**
- Sticky header with smooth backdrop-blur on scroll
- Logo left, menu links right with hover underline effect in gold
- Mobile: Hamburger menu with full-screen overlay
- Background transitions from transparent to dark on scroll

**Hero Section**
- Full-width background image with dark gradient overlay (bottom to top)
- Centered content with fade-in animation
- Primary CTA button with gold accent
- Minimum height: 85vh desktop, 70vh mobile

**Pricing Tables**
- Card-based design with dark background (#1a1a1a)
- Gold borders for premium tiers
- Clear weekday/weekend/special differentiation
- Checkmark icons for included features

**Gallery Grid**
- Responsive masonry-style layout
- Hover: image zoom (scale 1.05) + dark overlay + caption reveal
- Lightbox modal: full-screen with keyboard navigation (←/→/ESC)
- Lazy loading for performance

**Forms**
- Dark input backgrounds (#1a1a1a) with light text
- Gold focus rings
- Inline validation with error messages in red
- Privacy checkbox required
- Success/error states with appropriate messaging

**Cards & Content Blocks**
- Dark card backgrounds with subtle borders
- Icon + title + description pattern
- Gold star dividers between sections
- Rounded corners: rounded-lg (8px)

**FAQ Accordion**
- Expand/collapse animation
- Gold question mark icons
- Dark background with lighter expanded sections

**Modals**
- Age verification: full-screen overlay with logo and action buttons
- Cookie consent: bottom banner with accept/decline
- Lightbox: dark backdrop with close button

**Footer**
- Multi-column layout: Contact | Quick Links | Legal | Languages
- Social media icons with gold hover
- Copyright and compliance text
- Multi-language selector (DE, EN, FR, IT, RO, RU)

### E. Animations

**Framer Motion Effects** (Use sparingly)
- Scroll-triggered fade-ins: opacity 0→1, y: 30→0
- Hero parallax: subtle background movement on scroll
- Navbar: background opacity change on scroll
- Image hover: scale transform + overlay fade
- Page transitions: fade between routes
- Modal enter/exit: scale 0.95→1 + opacity

**Performance**: Keep animations under 300ms, use transform and opacity only

## Images

**Hero Section**: Full-width luxury club interior image (bar/lounge area) with warm ambient lighting, approximately 1920x1080px, WebP format with gradient overlay

**Gallery**: 12-16 high-quality images showcasing:
- Wellness areas (sauna, steam room, whirlpools)
- Bar and restaurant interiors
- Lounge and seating areas
- Pool and outdoor spaces
- VIP room previews

All images: WebP/AVIF format, lazy-loaded, with dark overlays on hover

**Placement**
- Hero: Full-viewport background image
- Gallery page: Responsive grid layout
- Club info sections: Side-by-side image + text layouts
- Pricing: Decorative model image as accent

## Accessibility & Quality Standards

- Maintain WCAG AA contrast ratios (4.5:1 minimum)
- All images have descriptive alt text
- Proper heading hierarchy (h1→h2→h3)
- Keyboard navigation for all interactive elements
- Focus indicators visible in gold
- Screen reader friendly forms and navigation
- German language primary, multi-language support via selector

## Special Features

- Age verification modal on first visit (localStorage persist)
- GDPR-compliant cookie banner
- Google Maps embed for location
- Multi-language toggle (flag icons)
- Sticky "Anfahrt" (directions) CTA throughout site
- Star dividers (☆) between major sections