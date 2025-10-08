# 🦈 SharksPixel - Luxury Club Website

A pixel-perfect clone of a luxury FKK club website built with modern web technologies. This project showcases a sophisticated, dark-themed design with premium user experience features.

## 🌟 Features

- **Modern Tech Stack**: React 18, TypeScript, Vite, Tailwind CSS
- **Luxury Design**: Dark theme with gold accents and elegant typography
- **Responsive Layout**: Mobile-first design with smooth animations
- **Multi-language Support**: German primary with EN, FR, IT, RO, RU options
- **Interactive Components**: Age verification, cookie consent, image gallery
- **Performance Optimized**: Lazy loading, WebP images, optimized builds

## 🎨 Design Highlights

- **Color Palette**: Rich black backgrounds (#0a0a0a) with gold accents (#b1976b)
- **Typography**: Playfair Display for headings, Open Sans for body text
- **Animations**: Framer Motion for smooth scroll-triggered effects
- **UI Components**: Radix UI primitives with custom styling
- **Accessibility**: WCAG AA compliant with keyboard navigation

## 🚀 Tech Stack

### Frontend
- **React 18** - Modern React with hooks and concurrent features
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **Wouter** - Lightweight routing

### UI Components
- **Radix UI** - Accessible component primitives
- **Lucide React** - Beautiful icons
- **React Hook Form** - Form handling
- **TanStack Query** - Data fetching and caching

### Backend
- **Express.js** - Node.js web framework
- **Drizzle ORM** - Type-safe database toolkit
- **Neon Database** - Serverless PostgreSQL
- **WebSockets** - Real-time communication

## 📁 Project Structure

```
SharksPixelClone/
├── client/                 # Frontend React application
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   │   ├── ui/         # Base UI components (Radix)
│   │   │   ├── Hero.tsx    # Landing hero section
│   │   │   ├── Navbar.tsx  # Navigation component
│   │   │   ├── Footer.tsx  # Site footer
│   │   │   └── ...
│   │   ├── pages/          # Page components
│   │   │   ├── Home.tsx    # Homepage
│   │   │   ├── Galerie.tsx # Gallery page
│   │   │   ├── Preise.tsx  # Pricing page
│   │   │   └── ...
│   │   ├── hooks/          # Custom React hooks
│   │   └── lib/            # Utility functions
├── server/                 # Backend Express server
│   ├── index.ts           # Server entry point
│   ├── routes.ts          # API routes
│   └── storage.ts         # Database operations
├── shared/                # Shared types and schemas
├── attached_assets/       # Generated images and assets
└── design_guidelines.md   # Detailed design specifications
```

## 🛠️ Installation & Setup

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Isaacdev2004/SharksPixel.git
   cd SharksPixel
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   Create a `.env` file in the root directory:
   ```env
   NODE_ENV=development
   DATABASE_URL=your_database_url_here
   SESSION_SECRET=your_session_secret_here
   ```

4. **Database Setup**
   ```bash
   npm run db:push
   ```

5. **Start Development Server**
   ```bash
   npm run dev
   ```

6. **Open in Browser**
   Navigate to `http://localhost:5173`

## 📜 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run check` - TypeScript type checking
- `npm run db:push` - Push database schema changes

## 🎯 Key Pages & Features

### Homepage (`/`)
- Hero section with luxury imagery
- Club information overview
- Pricing preview
- Contact form

### Gallery (`/galerie`)
- Responsive image grid
- Lightbox modal with navigation
- Lazy loading for performance

### Pricing (`/preise`)
- Detailed membership tiers
- Weekday/weekend pricing
- Special offers section

### Contact (`/kontakt`)
- Contact form with validation
- Location map integration
- Business hours and info

### Legal Pages
- Privacy Policy (`/datenschutz`)
- Imprint (`/impressum`)

## 🔧 Customization

### Design System
The project follows a comprehensive design system documented in `design_guidelines.md`:

- **Colors**: Dark theme with gold accents
- **Typography**: Playfair Display + Open Sans
- **Spacing**: Tailwind-based spacing system
- **Components**: Radix UI primitives with custom styling

### Adding New Pages
1. Create component in `client/src/pages/`
2. Add route in `client/src/App.tsx`
3. Update navigation in `Navbar.tsx`

### Styling Guidelines
- Use Tailwind CSS classes
- Follow the established color palette
- Maintain responsive design principles
- Ensure accessibility compliance

## 🌐 Multi-language Support

The site supports multiple languages:
- 🇩🇪 German (primary)
- 🇬🇧 English
- 🇫🇷 French
- 🇮🇹 Italian
- 🇷🇴 Romanian
- 🇷🇺 Russian

Language switching is handled via the footer language selector.

## 📱 Responsive Design

- **Mobile First**: Optimized for mobile devices
- **Breakpoints**: sm (640px), md (768px), lg (1024px), xl (1280px)
- **Touch Friendly**: Large tap targets and gestures
- **Performance**: Optimized images and lazy loading

## 🔒 Privacy & Compliance

- **Age Verification**: Required modal on first visit
- **Cookie Consent**: GDPR-compliant banner
- **Data Protection**: Privacy policy and data handling
- **Secure Forms**: Validation and sanitization

## 🚀 Deployment

### Production Build
```bash
npm run build
npm run start
```

### Environment Variables
Ensure these are set in production:
- `NODE_ENV=production`
- `DATABASE_URL=your_production_db_url`
- `SESSION_SECRET=secure_random_string`

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Isaacdev2004**
- GitHub: [@Isaacdev2004](https://github.com/Isaacdev2004)
- Project: [SharksPixel](https://github.com/Isaacdev2004/SharksPixel)

## 🙏 Acknowledgments

- Design inspiration from luxury hospitality websites
- Radix UI for accessible component primitives
- Tailwind CSS for the utility-first approach
- Framer Motion for smooth animations

---

**Note**: This is a pixel-perfect clone project for educational and portfolio purposes. All design elements and content are created for demonstration purposes.
