# Portfolio Website for Maneesh V

## Overview

This is a modern, minimalistic portfolio website for Maneesh V, an AI Automation Developer specializing in voice agents and workflow automation systems for service businesses. The website showcases his expertise in creating production-ready AI solutions for lead capture, qualification, follow-ups, and appointment booking using technologies like Retell AI, Vapi, n8n, Make.com, and Cal.com.

The site features a space-themed design with smooth animations, interactive components, and a comprehensive showcase of skills, services, and portfolio projects. It's built as a single-page application with sections for hero/introduction, about, skills, services, portfolio, and contact information.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **Routing**: Wouter for lightweight client-side routing
- **Styling**: Tailwind CSS with custom space-themed design variables and animations
- **UI Components**: Comprehensive shadcn/ui component library with Radix UI primitives
- **Animations**: Framer Motion for smooth page transitions and interactive animations
- **State Management**: TanStack React Query for server state management
- **Form Handling**: React Hook Form with Zod validation schemas

### Backend Architecture
- **Server**: Express.js with TypeScript for API endpoints
- **Development Setup**: Vite middleware integration for hot module replacement
- **API Structure**: RESTful API with /api prefix for all backend routes
- **Error Handling**: Centralized error handling middleware with proper HTTP status codes
- **Logging**: Custom request/response logging with timing information

### Data Storage Solutions
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Schema Management**: Drizzle Kit for database migrations and schema management
- **Connection**: Neon Database serverless PostgreSQL connection
- **Development Storage**: In-memory storage implementation for development/testing
- **Session Management**: PostgreSQL session store with connect-pg-simple

### Authentication and Authorization
- **User Schema**: Basic user model with username/password authentication
- **Validation**: Zod schemas for input validation and type safety
- **Storage Interface**: Abstract storage interface allowing for different implementations
- **Security**: Prepared for session-based authentication with PostgreSQL session storage

### External Dependencies
- **Database**: Neon Database (serverless PostgreSQL)
- **CDN**: Google Fonts for typography (Inter, DM Sans, Fira Code, Geist Mono, Architects Daughter)
- **Icons**: Font Awesome for iconography
- **Booking System**: Cal.com integration for appointment scheduling
- **Development Tools**: Replit-specific development plugins and error handling
- **Build Tools**: ESBuild for production server bundling, PostCSS for CSS processing

The application follows a monorepo structure with shared TypeScript definitions, separate client and server directories, and comprehensive tooling for development and production deployment. The design emphasizes performance, type safety, and maintainability while providing a smooth user experience with modern web technologies.