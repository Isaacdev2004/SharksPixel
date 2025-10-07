# FKK Club Sharks - Luxury Sauna Club Website

## Overview

This is a full-stack web application for FKK Club Sharks, a luxury sauna club near Frankfurt, Germany. The site is designed with a dark, sophisticated aesthetic inspired by high-end hospitality venues. It features multiple pages showcasing club amenities, pricing, gallery, news, and contact information with GDPR-compliant age verification and cookie consent.

The application is built as a modern single-page application with server-side API endpoints for form submissions and content delivery.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- **React 18** with TypeScript for UI components
- **Vite** as the build tool and development server
- **Wouter** for client-side routing (lightweight React Router alternative)
- **TanStack Query (React Query)** for server state management and API calls

**UI Component System**
- **Radix UI** primitives for accessible, unstyled components (dialogs, accordions, dropdowns, etc.)
- **shadcn/ui** component patterns with custom theming
- **Tailwind CSS** for styling with custom design tokens
- **Framer Motion** for animations and page transitions

**Design System**
- Dark mode theme with luxury hospitality aesthetic
- Custom color palette: Rich black backgrounds (#0a0a0a), gold accents (#b1976b)
- Typography: Playfair Display (serif) for headings, Open Sans for body text
- Responsive grid system with mobile-first approach

**Key Features**
- Age verification modal (18+) with localStorage persistence
- GDPR-compliant cookie consent banner
- Responsive navigation with mobile menu
- Image gallery with lightbox modal and keyboard navigation
- Contact form with validation using React Hook Form and Zod
- FAQ accordion sections
- Pricing tables with feature lists

### Backend Architecture

**Server Framework**
- **Express.js** with TypeScript running on Node.js
- ESM (ES Modules) for modern JavaScript imports
- Custom middleware for request logging and error handling

**API Endpoints**
- `POST /api/contact` - Submit contact form messages
- `GET /api/contact` - Retrieve all contact messages (admin)
- `GET /api/news` - Fetch all news items
- `GET /api/news/:id` - Fetch single news item

**Development Setup**
- Vite middleware integration for HMR in development
- Custom error overlay for runtime errors
- Static file serving for production builds

**Data Storage Strategy**
- In-memory storage implementation (MemStorage class)
- Seeded with sample news items
- Interface-based design (IStorage) allows easy swapping to database implementation
- Schema definitions prepared for PostgreSQL via Drizzle ORM (though not actively used in current implementation)

### Data Model

**Contact Messages**
- Fields: id, name, email, message, privacyConsent, createdAt
- Validation: Zod schemas for runtime type checking
- Privacy consent required before submission

**News Items**
- Fields: id, title, date, excerpt, content, imageUrl, createdAt
- Static data seeded in memory storage
- Blog-style display with card layout

**Gallery Images**
- Type-only definitions (no database storage)
- Static imports from attached_assets directory
- Categories: wellness, vip, restaurant, outdoor

**Pricing Items**
- Type-only definitions for pricing display
- Structure: title, price, description, optional features list

### Form Handling & Validation

- **React Hook Form** for form state management
- **Zod** schemas for validation rules with German error messages
- **@hookform/resolvers** to integrate Zod with React Hook Form
- Server-side validation matching client-side rules
- Toast notifications for success/error feedback

### Routing & Navigation

**Client-Side Routes**
- `/` - Home page with hero, features, pricing preview, FAQ
- `/preise` - Full pricing information and included services
- `/club-infos` - Detailed club facilities information
- `/galerie` - Image gallery with lightbox
- `/news` - News and events listing
- `/kontakt` - Contact form with map and info
- `/impressum` - Legal imprint (German requirement)
- `/datenschutz` - Privacy policy (GDPR requirement)

**Navigation Features**
- Sticky header with scroll detection
- Mobile hamburger menu with slide-in animation
- Active route highlighting
- Smooth scroll behavior

### Styling Architecture

**Tailwind Configuration**
- Custom color system using CSS variables for dynamic theming
- HSL color format for alpha channel support
- Responsive breakpoints: sm (640px), md (768px), lg (1024px)
- Custom utilities: hover-elevate, active-elevate-2 for interactive states

**CSS Variables Pattern**
- Theme colors defined in `index.css` root scope
- Separate variables for flat colors vs. gradients
- Border and shadow utilities for depth hierarchy

### Performance Optimizations

- Image assets pre-loaded from attached_assets directory
- Query result caching with React Query (staleTime: Infinity)
- Code splitting via Vite's automatic chunking
- Lazy loading for route components

### Type Safety

- Strict TypeScript configuration across client and server
- Shared type definitions in `/shared` directory
- Drizzle Zod integration for schema-to-type generation
- Path aliases configured: `@/*`, `@shared/*`, `@assets/*`

## External Dependencies

**Core Framework Dependencies**
- `react` & `react-dom` - UI library
- `express` - Node.js web server
- `vite` - Build tool and dev server
- `typescript` - Type system
- `drizzle-orm` - SQL ORM (configured but not actively used)
- `@neondatabase/serverless` - PostgreSQL driver for Neon

**UI Component Libraries**
- `@radix-ui/*` - Accessible component primitives (20+ packages)
- `tailwindcss` - Utility-first CSS framework
- `framer-motion` - Animation library
- `lucide-react` - Icon library

**Form & Validation**
- `react-hook-form` - Form state management
- `zod` - Schema validation
- `@hookform/resolvers` - Form resolver integration
- `drizzle-zod` - Schema to Zod conversion

**Data Fetching & State**
- `@tanstack/react-query` - Server state management
- `wouter` - Lightweight routing

**Development Tools**
- `tsx` - TypeScript execution for Node.js
- `esbuild` - JavaScript bundler for production
- `@replit/vite-plugin-*` - Replit-specific tooling
- `drizzle-kit` - Database migrations toolkit

**Utility Libraries**
- `clsx` & `tailwind-merge` - Class name utilities
- `class-variance-authority` - Component variant management
- `date-fns` - Date formatting
- `nanoid` - Unique ID generation

**Session & Storage**
- `connect-pg-simple` - PostgreSQL session store (configured)
- LocalStorage used for age verification and cookie consent

**Database Configuration**
- Drizzle ORM configured for PostgreSQL
- Connection via `DATABASE_URL` environment variable
- Schema defined in `shared/schema.ts`
- Migration files output to `./migrations`
- Database credentials: Neon serverless PostgreSQL

**Build & Deployment**
- Production build: Vite bundles client, esbuild bundles server
- Output: `dist/public` for client, `dist/index.js` for server
- Node environment: Production vs Development modes
- Port and host configuration via environment variables