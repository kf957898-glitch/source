# Red Bull Career Job Application Hub

A high-energy career website featuring Red Bull's signature branding and interactive animations, built with React, TypeScript, and modern web technologies.

## Project Overview

This is a complete Red Bull career job application hub featuring:
- Modern responsive design matching Red Bull's brand identity
- Interactive job application forms
- Global locations showcase
- Company values presentation
- Smooth animations and hover effects

## Project Status

- **Project Type**: Red Bull Career Hub - React TypeScript Web Application
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling System**: Tailwind CSS with Framer Motion animations
- **Entry Point**: `src/main.tsx` (React entry point)
- **Features**: Particle systems, 3D hover effects, smooth scrolling, and responsive design

## Core Design Principles

### Context-Driven Design Strategy
- Scenario Analysis First: Analyze the user's specific use case, target audience, and functional requirements before making design decisions
- Contextual Appropriateness: Choose design styles that align with the content purpose
- User Journey Consideration: Design interactions and visual flow based on how users will actually engage with the content
IMPORTANT: When users don't specify UI style preferences, always default to modern and responsive UI design with minimalist aesthetic

### Modern Visual Sophistication
- Contemporary Aesthetics: Embrace contemporary design trends for modern aesthetics
- Typography Excellence: Master type scale relationships and strategic white space for premium hierarchy
- Advanced Layouts: Use CSS Grid, asymmetrical compositions, and purposeful negative space
- Strategic Color Systems: Choose palettes based on brand context and psychological impact

### Delightful Interactions
- Dynamic Over Static: Prioritize interactive experiences over passive presentations
- Micro-Interactions: Subtle hover effects, smooth transitions, and responsive feedback animations
- Animation Sophistication: Layer motion design that enhances usability without overwhelming
- Surprise Elements: Custom cursors, hidden Easter eggs, playful loading states, and unexpected interactive details (if applicable)

### Technical Excellence
- Reusable, typed React components with clear interfaces
- Leverage React 18's concurrent features to enhance user experience
- Adopt TypeScript for type-safe development experience
- Use Zustand for lightweight state management
- Implement smooth single-page application routing through React Router DOM

## Project Architecture

### Directory Structure

```
project-root/
├── index.html              # Main HTML template
├── package.json            # Node.js dependencies and scripts
├── package-lock.json       # Lock file for npm dependencies
├── README.md              # Project documentation
├── YOUWARE.md             # Development guide and template documentation
├── yw_manifest.json       # Project manifest file
├── vite.config.ts         # Vite build tool configuration
├── tsconfig.json          # TypeScript configuration (main)
├── tsconfig.app.json      # TypeScript configuration for app
├── tsconfig.node.json     # TypeScript configuration for Node.js
├── tailwind.config.js     # Tailwind CSS configuration
├── postcss.config.js      # PostCSS configuration
├── dist/                  # Build output directory (generated)
└── src/                   # Source code directory
    ├── App.tsx            # Main application component
    ├── main.tsx           # Application entry point
    ├── index.css          # Global styles and Tailwind CSS imports
    ├── vite-env.d.ts      # Vite type definitions
    ├── api/               # API related code
    ├── assets/            # Static assets
    ├── components/        # Reusable components
    ├── layouts/           # Layout components
    ├── pages/             # Page components
    ├── store/             # State management
    ├── styles/            # Style files
    └── types/             # TypeScript type definitions
```

### Code Organization Principles

- Write semantic React components with clear component hierarchy
- Use TypeScript interfaces and types to ensure type safety
- Create modular components with clear separation of concerns
- Prioritize maintainability and readability

## Tech Stack

### Core Technologies
- **React 18**: Modern React with hooks and concurrent features
- **TypeScript**: Type-safe development with full type coverage
- **Vite**: Fast build tool with HMR (Hot Module Replacement)
- **Tailwind CSS**: Utility-first CSS framework for rapid styling

### Animation & Effects
- **Framer Motion**: Advanced React animation library for smooth transitions
- **GSAP**: High-performance animation library for complex interactions
- **Particle Systems**: Dynamic floating particles and energy orbs
- **3D Transform Effects**: CSS and Framer Motion transforms for interactive elements

### Interactive Features
- **React Hooks**: useState, useEffect, useAnimation for state management
- **Motion Values**: Framer Motion's useMotionValue and useTransform for smooth animations
- **Custom Hooks**: Reusable logic for mouse tracking and scroll animations
- **Component Architecture**: Modular React components with clear separation of concerns

## Technical Standards

### React Component Development Methodology

- Use functional components and React Hooks
- Implement single responsibility principle for components
- Create reusable and composable component architecture
- Use TypeScript for strict type checking

### Styling and Design System

- Use Tailwind CSS design token system
- Apply mobile-first responsive design approach
- Leverage modern layout techniques (Grid, Flexbox)
- Implement thoughtful animations and transitions through Framer Motion and GSAP
- Create immersive 3D visual experiences with Three.js
- Add realistic physics interactions using Cannon-es and Matter.js

### CSS Import Order Rules

**CRITICAL**: `@import` statements must come BEFORE all other CSS statements to avoid PostCSS warnings.

### State Management Approach

- Use Zustand for global state management
- Prioritize React built-in Hooks for local state
- Implement clear data flow and state update patterns
- Ensure state predictability and debugging capabilities

### Performance Optimization Requirements

- Use React.memo and useMemo for component optimization
- Implement code splitting and lazy loading
- Optimize resource loading and caching strategies
- Ensure all interactions work on both touch and pointer devices

## Development Commands

- **Development Server**: `npm run dev` - Starts Vite dev server with HMR
- **Production Build**: `npm run build` - Builds optimized production bundle
- **Preview Build**: `npm run preview` - Preview production build locally
- **Install Dependencies**: `npm install` - Install all project dependencies

## 🎯 Project Architecture

### Key React Components
- **`src/App.tsx`**: Main application component
- **`src/components/RedBullCareerHub.tsx`**: Primary page component with all sections
- **`src/main.tsx`**: React application entry point
- **`src/assets/`**: Static assets (images, videos, logos)

### Key Features
- **Particle System**: Dynamic floating energy particles using React state and Framer Motion
- **Mouse Light Effect**: Interactive light following mouse movement with React hooks
- **Scroll Animations**: Framer Motion reveal animations with useAnimation hook
- **3D Hover Effects**: Framer Motion transforms for interactive card elements
- **Form Interactions**: React controlled components with visual feedback

## Red Bull Career Hub Sections

### Page Structure

The application features a complete single-page design with distinct sections:

- **Header**: Fixed navigation with Red Bull branding and energy indicators
- **Hero Section**: Full-screen video background with animated title and talent community card
- **Job Application**: Interactive form section with Social Media Manager position
- **Global Locations**: Dynamic grid of 14 Red Bull offices worldwide with country flags
- **Company Values**: Three animated value cards with 3D hover effects
- **Footer**: Branded footer with animated energy elements and pulsing bottom bar

### Advanced Animations

- **Framer Motion Variants**: Complex multi-stage animations for text, particles, and backgrounds
- **React Animation Controllers**: useAnimation hooks for performance-optimized interactions
- **3D Framer Transforms**: rotateX, rotateY, and scale transforms for immersive hover states
- **Particle Physics**: Floating energy particles with realistic movement using React state
- **Scroll Reveals**: Staggered entrance animations using Framer Motion's scroll triggers

### Usage Guidelines

**Important Note**: These components serve as **reference templates** only and require customization based on specific business requirements:

1. **Requirements Analysis First**: Thoroughly understand the user's business scenario and target audience before implementation
2. **Component Code Review**: Mandatory step - study the existing component implementations in /src/components/ to understand their structure, animations, and interaction patterns
3. **Selective Usage**: Choose appropriate components based on business needs rather than using all components
4. **Customization Required**: Modify content, styling, interaction logic, and animation behaviors to match brand identity
5. **Component Restructuring**: Components can be split, merged, or reorganized as needed
6. **Content Replacement**: Replace example copy, images, and data with actual business content

### Anti-Homogenization Strategy

- **Content Differentiation**: Customize copy and visual elements based on industry characteristics
- **Interaction Innovation**: Design unique user interaction flows based on business requirements
- **Visual Personalization**: Adjust colors, fonts, layouts, and animations to match brand tone
- **Feature Customization**: Add or remove functional modules to meet specific business needs
- **Data Integration**: Integrate real business data and API endpoints

All components follow a zero-props design pattern for direct import and usage, but deep customization based on actual requirements is strongly recommended.

## Build and Deployment

The project uses Vite build system:
- **Development server**: `http://127.0.0.1:5173`
- **Build output**: `dist/` directory
- **Supports HMR**: Hot Module Replacement
- **Optimized production build**: Automatic code splitting and optimization

## Configuration Files

- `vite.config.ts` - Vite configuration
- `tsconfig.json` - TypeScript configuration
- `tailwind.config.js` - Tailwind CSS configuration
- `postcss.config.js` - PostCSS configuration
- `yw_manifest.json` - Project manifest file
