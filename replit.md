# MarketIQ - Marketing & Technology Company

## Overview

A comprehensive marketing and technology company website with internal tools for managing client landing pages. The platform serves dual purposes: (1) Public-facing website showcasing marketing and tech services, and (2) Internal dashboard for creating customizable landing pages with **flexible template system** supporting default and WhatsApp templates, **3-level tracking system** (Facebook Pixel + Google Tag Manager), and WhatsApp contact options. Built as a multi-tenant system with role-based access control supporting admin and employee roles.

**Core Services:**
- Website Traffic (Google Ads & Meta Ads)
- Lead Generation
- Website Development (with admin dashboards)
- CRM & Software Automation
- SEO Services
- Custom Tech Solutions (Bots, APIs, Integrations)

## Recent Changes (November 2024)

### Website Redesign (Nov 25, 2024)
- **Complete Home Page Redesign:** Modern hero with animated gradient backgrounds, floating shapes, and scroll animations using Framer Motion
- **New Services Structure:** Updated from Telegram-specific to full marketing + tech company services (Traffic, Lead Gen, Web Dev, CRM, SEO, Tech Solutions)
- **Services Page Overhaul:** Detailed service cards with features list, process section, and additional services grid
- **Modern Animations:** Floating 3D-like shapes, gradient blobs, scroll-triggered animations, and hover effects
- **Updated Branding:** New tagline "Your Complete Marketing & Technology Partner"
- **Theme Update:** Vibrant purple primary color scheme with modern styling
- **Testimonials Section:** Client reviews with star ratings
- **Stats Section:** Key metrics (500+ Projects, 150+ Clients, 10M+ Leads, 98% Satisfaction)

### Edit Page Cache Fix (Nov 24, 2024)
- **Cache Invalidation Issue Resolved:** Fixed browser and server caching preventing fresh data display on edit and landing pages
- **Server-Side Fix:** GET `/api/channels/:uuid` endpoint now uses `no-cache` headers and skips server-side cache for individual channels
- **Client-Side Fix:** Edit page fetch uses `cache: "no-store"` to force browser to bypass HTTP cache
- **Landing Page Optimization:** Set `staleTime: 0` and `refetchOnMount: true` to always fetch latest data
- **Result:** Edit form and landing pages now instantly reflect updated channel data after save

### Destination-Aware Form Implementation (Nov 24, 2024)
- **Business-Focused Terminology:** Updated all form labels from channel-centric to business-centric language:
  - Channel Name → Business Name
  - Channel Username → Landing Page Nickname
  - Channel Logo → Business Logo
- **Destination-Specific Field Rendering:** Form fields dynamically show/hide based on destination:
  - Telegram: Shows Business Name, Landing Page Nickname, Logo, Subscribers, Invite Link, Description
  - WhatsApp: Shows Business Name, Logo, Description, WhatsApp Number, WhatsApp Message (hides nickname, subscribers, invite link)
- **Schema Validation Enhancement:** Added destination-aware validation using Zod superRefine:
  - Telegram destination requires subscribers and invite_link
  - WhatsApp destination makes them optional with safe defaults (subscribers: 1000, invite_link: "N/A")
  - Prevents database NOT NULL constraint violations for WhatsApp channels
- **Advanced Options Section:** Added collapsible Advanced Options for tracking settings (custom_pixel_id, custom_access_token, custom_gtm_id) visible for all destinations
- **Backwards Compatibility:** Zero impact on existing 388 channels - database schema unchanged, only UI labels and validation logic updated

### Template-Based Architecture Migration (Nov 23, 2024)
- **JSONB Template Data:** Migrated all 388 channels to flexible JSONB `template_data` column containing profile, tracking, and whatsapp blocks
- **Template Linking System:** Added `template_id` and `template_category_id` foreign keys to channels table for proper template-based organization
- **Template Destinations:** Templates now have `destination` column (telegram/whatsapp/form) to define target platform
- **Backend JSONB Merge Helper:** Storage layer automatically merges JSONB data with legacy columns for backward compatibility
- **Zero Data Loss Migration:** 3-phase migration strategy (add columns → backfill → cleanup) ensures all existing channels continue working
- **Form Configuration Ready:** Templates table has `default_template_data` JSONB for defining dynamic form fields (future implementation)

### Template System Refactoring
- **Reduced Templates:** Streamlined from 6 templates to 2 core templates (default, whatsapp) for better maintainability
- **Future-Ready Architecture:** System now supports easy addition of finance-specific or custom templates without schema changes
- **Robust Validation:** Multi-layer validation (frontend runtime check + backend schema validation) ensures only valid templates are used
- **Defensive Fallback:** System gracefully handles null/undefined/empty/invalid template values by defaulting to 'default' template

**Key Features:**
- 3-Level Tracking Architecture: Environment/Company → User → Channel-specific (all levels fire simultaneously)
- Meta Pixel integration with Conversion API for server-side events
- Google Tag Manager (GTM) support at all 3 levels
- Settings page for managing user-level tracking configurations
- Secure access token handling (tokens never exposed client-side)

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
- **3-Level Tracking Integration**: Landing pages fetch tracking settings via `/api/channels/:uuid/tracking-settings` and initialize all 3 levels of Facebook Pixel and GTM containers on page load.
- **Settings Page**: New `/settings` route provides Profile and Meta Pixel/GTM tabs for managing user-level tracking configurations.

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
- **Users table**: Stores credentials, roles, API keys for external access, agency branding, and **user-level tracking settings** (user_pixel_id, user_access_token, gtm_container_id)
- **Channels table**: Stores channel metadata, template selection, custom pixel settings, custom GTM ID, WhatsApp integration, and soft-delete flags
- **Pixel settings table**: Legacy pixel configurations (being migrated to user-level settings)
- **Session store**: Express sessions managed via connect-pg-simple for persistence

**Schema Design Rationale:**
- **3-level tracking fields** enable sophisticated analytics hierarchy:
  - Environment level: Hardcoded company pixels/GTM (520700944644)
  - User level: `user_pixel_id`, `user_access_token`, `gtm_container_id` in users table
  - Channel level: `custom_pixel_id`, `custom_access_token`, `custom_gtm_id` in channels table (overrides)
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
  
- **Facebook Pixel & Conversion API**: 3-level tracking system
  - Environment level: `520700944254644` (hardcoded company pixel)
  - User level: Configured via Settings page (userPixelId, userAccessToken)
  - Channel level: Per-channel overrides (customPixelId, customAccessToken)
  - Events tracked: PageView (all levels), Contact (all levels via Conversion API)
  - **Security**: Access tokens NEVER exposed client-side, only used server-side for Conversion API
  - Event deduplication via `event_id` parameter ensures same event tracked once across client/server

- **Google Tag Manager (GTM)**: 3-level container system
  - Environment level: `GTM_CONTAINER_ID` (optional env var)
  - User level: Configured via Settings page (gtmContainerId)
  - Channel level: Per-channel GTM container (customGtmId)
  - Events: page_view, contact with channel metadata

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
- **Settings API**: 
  - `GET /api/settings` - Fetch user pixel/GTM settings (access tokens excluded)
  - `PATCH /api/settings/password` - Update user password with current password verification
  - `PATCH /api/settings/tracking` - Update user-level pixel and GTM settings
- **3-Level Tracking API**:
  - `GET /api/channels/:uuid/tracking-settings` - Returns all 3 levels of tracking config for landing page
  - `POST /api/channels/:uuid/track-subscribe` - Fires Conversion API Contact event to all 3 levels simultaneously
- Server-side event deduplication via `event_id` matching client-side events