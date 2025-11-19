# Telegram Channel Marketing Platform

## Overview

A specialized web application for creating and managing high-conversion landing pages for Telegram channels with advanced tracking capabilities. The platform enables users to create customizable landing pages with multiple templates, Facebook Pixel integration for conversion tracking, and WhatsApp contact options. Built as a multi-tenant system with role-based access control supporting admin and employee roles.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack:**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server
- TanStack Query (React Query) for server state management and caching
- Wouter for lightweight client-side routing
- Tailwind CSS with shadcn/ui component library for consistent UI design
- React Hook Form with Zod for form validation

**Design Decisions:**
- **Component-based templates**: Landing pages use a template system where each template is a separate React component implementing `LandingPageTemplateProps`. This allows for easy addition of new designs without modifying core logic.
- **Client-side caching**: React Query configured with aggressive caching (5-minute stale time, 1-hour garbage collection) to minimize server requests and improve performance.
- **Protected routes**: Custom `ProtectedRoute` component handles authentication checks and redirects before rendering protected pages.
- **Template variety**: Six distinct templates (default, modern, minimal, professional, dark, whatsapp) provide visual options for different marketing needs.

### Backend Architecture

**Technology Stack:**
- Node.js with Express for the HTTP server
- TypeScript for type safety across the stack
- Drizzle ORM for database operations
- Passport.js with local strategy for authentication
- Express sessions with PostgreSQL session store
- PM2 for process management in production

**Design Decisions:**
- **Session-based authentication**: Uses cookie-based sessions stored in PostgreSQL for reliable user authentication. Chosen over JWT to leverage database-backed sessions for better security and easy revocation.
- **Multi-tenant data isolation**: Channels are linked to users via `user_id` foreign key, ensuring each user only accesses their own data.
- **Role-based access control**: User roles (admin/employee) determine access to administrative functions like user management.
- **Image storage via Cloudinary**: Channel logos stored on Cloudinary CDN instead of local filesystem, providing better performance, reliability, and scalability.
- **File upload handling**: Multer configured with memory storage to process uploads before Cloudinary transmission, avoiding local filesystem dependencies.
- **Compression middleware**: Applied globally to reduce bandwidth and improve response times.

### Data Storage

**Database: PostgreSQL with Neon Serverless**
- **Users table**: Stores credentials, roles, API keys for external access, and agency branding information
- **Channels table**: Stores channel metadata, template selection, custom pixel settings, WhatsApp integration, and soft-delete flags
- **Pixel settings table**: User-level Facebook Pixel configurations separate from per-channel settings
- **Session store**: Express sessions managed via connect-pg-simple for persistence

**Schema Design Rationale:**
- Separate pixel settings at user and channel levels allows global defaults with per-channel overrides
- UUID-based channel URLs provide non-enumerable, secure public access
- Soft delete flag on channels enables recovery without data loss
- Agency branding fields allow white-labeling of landing pages
- **Agency URL Configuration (Updated Nov 2024)**: 
  - `agency_url` field has no default value (nullable)
  - When null, backend returns '/' (home page route) instead of external URL
  - Users with old URLs ('https://marketiq.agency/contact' and 'https://cribonix.agency/contact') migrated to null
  - Agency settings UI removed from dashboard - agency info managed via database only

### Authentication & Authorization

**Authentication Flow:**
- Passport.js local strategy validates username/password against database
- Passwords hashed using scrypt with random salts
- Legacy password migration system handles older formats during login
- Sessions stored in PostgreSQL with configurable TTL

**Authorization Levels:**
- **Admin role**: Full access including user management, template upload, system configuration
- **Employee role**: Channel creation and management only
- **API key authentication**: Separate authentication path for external integrations via `x-api-key` header

### External Dependencies

**Third-Party Services:**
- **Cloudinary**: Image hosting and CDN for channel logos
  - Requires: `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` or `CLOUDINARY_URL`
  - Purpose: Offload image storage and delivery, improve performance
  
- **Facebook Pixel**: Client and server-side event tracking
  - Optional: `FACEBOOK_PIXEL_ID`, `FACEBOOK_ACCESS_TOKEN`
  - Default pixel ID: `520700944254644` hardcoded for fallback
  - Tracks: PageView, ViewContent, Contact events for conversion optimization

- **Neon Database**: PostgreSQL serverless database
  - Required: `DATABASE_URL`
  - WebSocket connection for optimized serverless performance

**Key Libraries:**
- **Drizzle ORM**: Type-safe database queries with PostgreSQL dialect
- **@neondatabase/serverless**: Specialized Postgres client for Neon with WebSocket support
- **Radix UI**: Headless component primitives for accessible UI components
- **Multer**: Multipart form data handling for file uploads
- **Connect-pg-simple**: PostgreSQL session store for Express

**Development vs Production:**
- Development uses Vite HMR middleware integrated into Express
- Production serves pre-built static files from `dist/public`
- PM2 ecosystem configuration supports cluster mode for horizontal scaling

**API Design:**
- RESTful endpoints under `/api/*`
- External API router (`/api/external/*`) for programmatic channel creation
- Template management endpoints for admin template uploads
- Server-side Facebook Pixel event tracking via `/api/channels/:uuid/track-subscribe`