# TrybeUP Habit Tracking Application

## Overview

TrybeUP is a mobile-first habit tracking application with social and gamification features. The app helps users build better habits through AI-powered coaching, community support via "Trybes" (social groups), and progress tracking with streaks and challenges. The application combines personal habit management with social accountability and an AI coach that provides personalized guidance.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack:**
- React with TypeScript as the primary UI framework
- Vite as the build tool and development server
- Wouter for client-side routing (lightweight alternative to React Router)
- TanStack Query (React Query) for server state management
- Shadcn/ui component library built on Radix UI primitives
- Tailwind CSS for styling with custom design system

**Design System:**
- Mobile-first responsive approach with max-width constraints for larger screens
- Custom color system using CSS variables for theme support:
  - Primary gradient: Purple (#7C3AED to #A855F7) for headers and CTAs
  - Accent color: Teal (#0891B2) for interactive elements
  - Status colors for habit tracking (green, yellow, red)
- Component library follows atomic design principles with shared UI components
- Consistent spacing system using Tailwind's spacing scale (2, 4, 6, 8 units)

**Application Structure:**
- Single-page application (SPA) with client-side routing
- Three main sections accessible via bottom tab navigation:
  - My Habits: Personal habit tracking and progress
  - My Trybe: Social groups, challenges, and community feed
  - My Coach: AI-powered coaching conversations
- Additional pages:
  - Landing page with branded introduction
  - Login page with Google OAuth and email/password options
  - Profile page with AI coach personalization fields
  - Messages page with DM conversations and threads
  - Notifications page with activity feed
- Modal-based interactions for forms and detailed views
- State management handled through React hooks and React Query for API data

**Key UI Patterns:**
- Card-based layouts for habits, trybes, and challenges
- Modal overlays for creating/editing content
- Bottom tab navigation for main sections
- Top navigation bar with utility actions (payments, messages, notifications, profile)
- Gradient headers for visual hierarchy
- Circular streak badges for habit progress visualization

**Monetization Features:**
- Pricing modal accessible via dollar icon in header
- Free vs Premium feature comparison:
  - Free: Cloud sync, progress tracking, public Trybes, 10 AI messages/month
  - Premium: All free features + private Trybes, unlimited AI chat, Trybe mentor abilities
- Premium subscription: $10/month
- Payment integration UI (Apple Pay/Google Pay buttons) - backend integration pending

**User Profile System:**
- Profile page accessible via person icon in header
- Basic profile information: avatar, name, bio
- Account security: email and password management with confirmation email flow
- AI Coach personalization fields (private data):
  - Personal attributes: strengths, weaknesses, goals, interests
  - Life context: family situation, relationships, spiritual beliefs
  - Practical information: work situation, financial situation, free time
- Privacy notice clearly indicates AI-only usage of personal data

### Backend Architecture

**Server Framework:**
- Express.js as the HTTP server
- TypeScript for type safety
- Custom storage abstraction layer (IStorage interface)

**Current Implementation:**
- In-memory storage (MemStorage class) for development
- Session management prepared with connect-pg-simple for PostgreSQL sessions
- RESTful API design pattern (routes prefixed with /api)
- Middleware for request logging and JSON body parsing

**Database Design:**
- Drizzle ORM for database interactions
- PostgreSQL-compatible schema using Neon serverless driver
- WebSocket support configured for Neon's serverless architecture
- Schema includes user management foundation (users table with username/password)

**Development vs Production:**
- Vite dev server middleware integration in development
- Static file serving in production
- Environment-based configuration (NODE_ENV checks)
- Build process bundles backend separately using esbuild

### Data Storage

**Database Technology:**
- PostgreSQL as the primary database (configured for Neon serverless)
- Drizzle ORM for type-safe database queries and schema management
- Connection pooling via @neondatabase/serverless

**Schema Management:**
- Schema defined in TypeScript using Drizzle's pg-core primitives
- Zod integration for runtime validation of insert/update operations
- Migration management through Drizzle Kit
- Shared schema types between frontend and backend

**Storage Abstraction:**
- Interface-based storage layer (IStorage) for flexibility
- In-memory implementation for development/testing
- Easy swap to database-backed implementation
- Methods for CRUD operations on users (extensible to other entities)

### External Dependencies

**UI Component Libraries:**
- Radix UI primitives for accessible, unstyled components (dialogs, dropdowns, tabs, etc.)
- Shadcn/ui as a curated component library built on Radix
- Lucide React for icons
- React Icons for brand icons (Google, Apple Pay, etc.)
- date-fns for date manipulation

**Form Management:**
- React Hook Form for form state management
- Hookform/resolvers with Zod for form validation
- Drizzle-zod for generating validators from database schemas

**Development Tools:**
- Replit-specific plugins:
  - Runtime error overlay for better error visibility
  - Cartographer for code navigation
  - Dev banner for development environment indication
- TypeScript for static typing across the codebase
- PostCSS with Tailwind for CSS processing

**Database & Infrastructure:**
- Neon serverless PostgreSQL for cloud database hosting
- WebSocket support for real-time database connections
- Environment variable-based configuration (DATABASE_URL)

**Build & Deployment:**
- Vite for frontend bundling with React plugin
- esbuild for backend bundling
- Path aliases for clean imports (@/, @shared/, @assets/)
- Separate build outputs for public assets and server code

**Potential Future Integrations:**
- AI coaching service (OpenAI integration configured, ready for implementation)
- Payment processing (Stripe integration for Apple Pay/Google Pay - UI complete, backend pending)
- Push notifications (notification icon in header)
- Google OAuth (login button present, integration ready)
- Real-time messaging (chat UI exists but backend not implemented)

## Current Development Status

### Completed Features
- Landing page with branding and call-to-action
- Login page with Google OAuth option
- Main application with three functional tabs:
  - My Habits: Habit cards, streak tracking, progress logging, calendar view
  - My Trybe: Trybe discovery, group creation, feed posts, challenges, leaderboards
  - My Coach: Conversation history, chat interface
- Pricing modal with free vs premium comparison
- Profile page with AI coach personalization fields
- Direct messaging system:
  - Conversation list with unread badges
  - Message threads with chat interface
  - File/photo attachment buttons (UI ready)
  - Special @mention feature for Trybes (e.g., `@[Fitness Warriors](trybe:fitness-warriors)`)
  - Search functionality for conversations
- Notifications system:
  - Activity feed with multiple notification types (leaderboard, habit reminders, challenges, messages)
  - All/Unread tabs for filtering
  - Visual indicators for unread notifications
  - Smart notifications: "Misha has overtaken you in the leaderboard", "You haven't added to habit in days"
  - Click-to-navigate functionality
- Full mobile-first responsive design
- Component library with 20+ reusable components
- Design system with purple gradient and teal accent colors

### In Development / Pending
- Backend API implementation (currently using mock data)
- Database schema for habits, trybes, challenges, and conversations
- OpenAI integration for AI coach functionality
- Stripe integration for payment processing
- Real-time notifications
- Image upload for profile pictures and Trybe avatars
- Email confirmation flows for account security

### Design Assets
- Custom TrybeUP diamond logo generated and integrated
- Comprehensive design guidelines documented
- All UI components with data-testid attributes for testing
- Mobile-optimized touch targets and interactions