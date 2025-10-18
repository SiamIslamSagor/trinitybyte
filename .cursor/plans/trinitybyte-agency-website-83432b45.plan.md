<!-- 83432b45-f3be-4c02-8f70-575e37dcdd4f cdbf2062-0542-49c1-bdf1-0ca1ebb10835 -->
# TrinityByte Digital Agency Website

## Design System Setup

- Configure custom color palette (Neon Noir #1A1A1A, Cyber Lime #C4FF4D, Vapor Violet #BA8CFF, Grid Gray #4D4D4D) in `globals.css`
- Set up modern font system with Geist Sans as primary
- Create reusable animation utilities and components

## Dependencies

- Install GSAP for smooth animations (`gsap`)
- Install Motion (formerly Framer Motion) for additional micro-interactions (`motion`)
- Install React Icons for icon system (`react-icons`)
- Install Lenis for smooth scrolling (`lenis`)

## Core Layout & Navigation

- Update `app/layout.tsx` with TrinityByte branding and metadata
- Create `components/Navbar.tsx` - sticky header with logo, navigation links, animated menu transitions
- Create `components/Footer.tsx` - company info, social links, newsletter signup

## Homepage (`app/page.tsx`)

- **Hero Section**: Full-screen animated hero with gradient text, tagline "Crafting Digital Experiences with Latest Technologies", CTA buttons
- **Services Section**: Grid of service cards (Web Development, Mobile Apps, Cloud Solutions, UI/UX Design) with hover animations
- **Tech Stack Section**: Animated logos/icons of technologies (React, Next.js, TypeScript, Node.js, etc.) with GSAP scroll animations
- **Featured Projects**: 2-3 highlighted projects with images and brief descriptions
- **CTA Section**: "Ready to build something amazing?" with contact button

## Services Page (`app/services/page.tsx`)

- Detailed service offerings with expandable cards
- Each service: description, tech stack used, deliverables, process timeline
- GSAP stagger animations on scroll

## Portfolio/Projects Page (`app/projects/page.tsx`)

- Grid/masonry layout of case studies
- Filter by category (Web Apps, Mobile, E-commerce, etc.)
- Project cards with hover effects revealing details
- Create `app/projects/[slug]/page.tsx` for individual project details

## About Page (`app/about/page.tsx`)

- Company mission and vision
- Team section (can start with placeholder or founder info)
- Company values with animated icons

## Contact Page (`app/contact/page.tsx`)

- Contact form (name, email, project type, message)
- Office info / contact details
- Animated background grid pattern

## Reusable Components

- `components/Button.tsx` - Primary and secondary button variants with hover effects
- `components/ServiceCard.tsx` - Service offering card with animations
- `components/ProjectCard.tsx` - Portfolio project card
- `components/SectionHeading.tsx` - Animated section titles
- `components/AnimatedText.tsx` - GSAP-powered text reveal animations
- `components/ScrollReveal.tsx` - Wrapper for scroll-triggered animations

## Animations & Interactions

- Smooth page transitions
- Scroll-triggered animations for sections (fade-in, slide-up)
- Parallax effects on hero section
- Magnetic button effects
- Cursor follow effects (optional, can be subtle)
- Loading animation for page transitions

## Additional Enhancements

- SEO optimization with proper metadata for each page
- Responsive design (mobile-first approach)
- Performance optimization (lazy loading images, code splitting)
- Accessibility improvements (ARIA labels, keyboard navigation)

## Key Files to Create/Modify

- `app/globals.css` - Custom theme colors and base styles
- `app/layout.tsx` - Global layout with navbar/footer
- `app/page.tsx` - Homepage
- `app/services/page.tsx` - Services page
- `app/projects/page.tsx` - Portfolio listing
- `app/projects/[slug]/page.tsx` - Individual project pages
- `app/about/page.tsx` - About page
- `app/contact/page.tsx` - Contact page
- `components/` - All reusable components
- `lib/animations.ts` - GSAP animation utilities
- `public/` - Add logo and project images (placeholders initially)

### To-dos

- [ ] Install GSAP, Motion, React Icons, and Lenis for animations and smooth scrolling
- [ ] Configure color palette, typography, and theme in globals.css
- [ ] Create Navbar and Footer components, update root layout with branding
- [ ] Create reusable animation components and GSAP utilities
- [ ] Build Button, ServiceCard, ProjectCard, SectionHeading, and AnimatedText components
- [ ] Build homepage with Hero, Services, Tech Stack, Featured Projects, and CTA sections
- [ ] Create services page with detailed service offerings and animations
- [ ] Build projects listing page and dynamic project detail pages
- [ ] Create about page with mission, team, and company values
- [ ] Build contact page with form and animated background
- [ ] Add page transitions, optimize performance, ensure responsive design and accessibility