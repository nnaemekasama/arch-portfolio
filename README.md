# Parvo Atelier - Architectural Portfolio

A modern, production-ready architectural portfolio website built with React 18, Vite, Tailwind CSS, and Framer Motion. Features a minimalist dark-mode aesthetic with glassmorphism effects, smooth animations, and responsive design.

![Parvo Atelier](https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80)

## Features

- **Modern Tech Stack**: React 18, Vite 5, Tailwind CSS 3.4, Framer Motion 11
- **Beautiful UI**: Dark mode by default, glassmorphism effects, parallax scrolling
- **Fully Responsive**: Mobile-first design that works on all devices
- **Smooth Animations**: Page transitions, scroll reveals, hover effects
- **Accessible**: ARIA labels, keyboard navigation, skip links, reduced motion support
- **Performance Optimized**: Code splitting, lazy loading, optimized images
- **Form Validation**: React Hook Form + Zod for robust form handling

## Sections

1. **Hero** - Full-viewport section with parallax background and rotating project thumbnails
2. **About** - Professional bio, company timeline, and statistics
3. **Projects** - Masonry grid with filtering and detailed project modals
4. **Services** - Grid of service cards with hover effects
5. **Testimonials** - Carousel of client testimonials
6. **Contact** - Validated contact form with success modal
7. **Footer** - Newsletter signup and quick links

## Quick Start

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/parvoatelier/portfolio.git
cd portfolio

# Install dependencies
npm install

# Start development server
npm run dev
```

The development server will start at `http://localhost:5173`

### Build for Production

```bash
# Create production build
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
arch-portfolio/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── layout/          # Navbar, Footer
│   │   ├── sections/        # Hero, About, Projects, etc.
│   │   └── ui/              # Reusable UI components
│   ├── data/                # Projects, testimonials, services data
│   ├── hooks/               # Custom React hooks
│   ├── lib/                 # Utilities
│   ├── styles/              # Global CSS
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── README.md
```

## Customization

### Colors

Edit `tailwind.config.js` to customize the color palette:

```js
colors: {
  primary: '#0f0f23',      // Main background
  accent: '#00d4ff',       // Highlights, CTAs
  muted: '#1e1e2e',        // Card backgrounds
  foreground: '#f8fafc',   // Text color
}
```

### Content

- **Projects**: Edit `src/data/projects.js`
- **Testimonials**: Edit `src/data/testimonials.js`
- **Services**: Edit `src/data/services.js`

### Images

Replace Unsplash URLs in data files with your own images. For best results:
- Thumbnails: 800px width
- Full images: 1200px width
- Testimonial photos: 200px square

## Tech Stack

| Technology | Purpose |
|------------|---------|
| React 18 | UI Framework |
| Vite 5 | Build Tool |
| Tailwind CSS 3.4 | Styling |
| Framer Motion 11 | Animations |
| React Router DOM 6 | Routing |
| React Hook Form | Form Handling |
| Zod | Validation |
| Lucide React | Icons |
| Embla Carousel | Testimonials Carousel |
| Radix UI | Accessible Primitives |

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

- Lighthouse Score: 90+ (Performance, Accessibility, Best Practices, SEO)
- First Contentful Paint: < 1.5s
- Time to Interactive: < 3s

## License

MIT License - feel free to use this template for your own portfolio.

## Credits

- Images: [Unsplash](https://unsplash.com)
- Icons: [Lucide](https://lucide.dev)
- Fonts: [Google Fonts](https://fonts.google.com) (Inter, Playfair Display)

---

Built with care by Parvo Atelier
