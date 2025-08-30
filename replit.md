# MusicMind - Multi-Instrument Music Learning Platform

## Overview

MusicMind is a comprehensive music education platform designed to provide structured learning experiences across multiple instruments including guitar, piano, and banjo. The application features interactive lessons, chord builders, practice tools, and progress tracking capabilities. Built with a modern full-stack architecture, it combines theoretical knowledge with practical exercises to create an engaging learning environment for musicians of all levels.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern component patterns
- **Routing**: Wouter for lightweight client-side routing without the overhead of React Router
- **State Management**: TanStack Query (React Query) for server state management and caching
- **UI Components**: Radix UI primitives with shadcn/ui design system for consistent, accessible components
- **Styling**: Tailwind CSS with custom CSS variables for theming and responsive design
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Runtime**: Node.js with Express.js framework for RESTful API endpoints
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **API Design**: RESTful endpoints following conventional patterns (/api/instruments, /api/lessons, etc.)
- **Development**: Hot module replacement and development middleware integration
- **Session Management**: Express sessions with PostgreSQL store via connect-pg-simple

### Data Models
- **Users**: Authentication and profile management
- **Instruments**: Guitar, piano, banjo with specific configurations
- **Lessons**: Hierarchical structure with paths, individual lessons, and progress tracking
- **Music Theory**: Chords, scales, and songs with relational data
- **Progress Tracking**: User completion status, practice time, and achievement metrics

### Component Design Patterns
- **Composition over Inheritance**: Modular UI components using Radix primitives
- **Container/Presentation Pattern**: Clear separation between data fetching and UI rendering
- **Custom Hooks**: Reusable logic for mobile detection, toast notifications, and form handling
- **TypeScript Interfaces**: Shared type definitions between client and server

### Development Environment
- **Hot Reload**: Vite development server with React Fast Refresh
- **Code Quality**: TypeScript strict mode with comprehensive type checking
- **Asset Management**: Static asset serving with proper caching strategies
- **Error Handling**: Runtime error overlays for development debugging

### File Organization
- **Monorepo Structure**: Client, server, and shared code in organized directories
- **Path Aliases**: Simplified imports using @ aliases for components, utilities, and shared code
- **Component Library**: Organized UI components with consistent export patterns
- **Type Safety**: Shared schema definitions between frontend and backend

## External Dependencies

### Core Framework Dependencies
- **@neondatabase/serverless**: Serverless PostgreSQL driver for database connectivity
- **drizzle-orm & drizzle-kit**: Type-safe ORM with migration management
- **@tanstack/react-query**: Server state management and caching solution
- **express**: Backend web framework for API endpoints

### UI and Design System
- **@radix-ui/***: Complete set of accessible UI primitives (dialog, dropdown, accordion, etc.)
- **tailwindcss**: Utility-first CSS framework for styling
- **class-variance-authority**: Type-safe variant API for component styling
- **lucide-react**: Consistent icon library

### Development and Build Tools
- **vite**: Fast build tool and development server
- **typescript**: Static type checking and enhanced developer experience
- **@replit/vite-plugin-runtime-error-modal**: Development error handling
- **esbuild**: Fast JavaScript bundler for production builds

### Music-Specific Libraries
- **date-fns**: Date manipulation for practice scheduling and progress tracking
- **embla-carousel-react**: Carousel component for lesson navigation
- **react-hook-form & @hookform/resolvers**: Form management with validation

### Authentication and Session Management
- **connect-pg-simple**: PostgreSQL session store for user authentication
- **express sessions**: Server-side session management

### Database and Validation
- **drizzle-zod**: Integration between Drizzle ORM and Zod for schema validation
- **zod**: Runtime type validation and schema definition