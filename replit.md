# GreedyWings - Digital Agency Website

## Overview

GreedyWings is a digital agency portfolio website built as a full-stack TypeScript application. The project showcases web design, SEO, video editing, and poster design services. It uses a modern React frontend with a Node.js/Express backend, following a monorepo structure with shared code between client and server.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight React router)
- **State Management**: TanStack React Query for server state
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with CSS variables for theming
- **Build Tool**: Vite with React plugin

The frontend follows a section-based page structure where the main page (`Final.tsx`) composes multiple section components (Header, TrustUsInfo, ServicesOverview, Footer).

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **Server**: Node.js with ESM modules
- **Development**: tsx for TypeScript execution, Vite dev server integration
- **Build**: esbuild bundles server code for production

The server uses a storage abstraction pattern (`IStorage` interface) with an in-memory implementation, designed to be swapped for database storage.

### Data Layer
- **ORM**: Drizzle ORM configured for PostgreSQL
- **Schema**: Defined in `shared/schema.ts` using Drizzle's table definitions
- **Validation**: Zod schemas generated from Drizzle schemas via drizzle-zod
- **Database**: PostgreSQL (via Neon serverless driver)

Current schema includes a `users` table with id, username, and password fields.

### Project Structure
```
├── client/           # React frontend
│   └── src/
│       ├── components/ui/  # shadcn/ui components
│       ├── pages/          # Page components and sections
│       ├── hooks/          # Custom React hooks
│       └── lib/            # Utilities and query client
├── server/           # Express backend
│   ├── index.ts      # Server entry point
│   ├── routes.ts     # API route definitions
│   ├── storage.ts    # Data storage interface
│   └── vite.ts       # Vite dev server integration
├── shared/           # Shared code between client/server
│   └── schema.ts     # Drizzle database schema
└── migrations/       # Drizzle database migrations
```

### Path Aliases
- `@/*` → `client/src/*`
- `@shared/*` → `shared/*`
- `@assets` → `attached_assets/`

## External Dependencies

### Database
- **PostgreSQL**: Primary database via `@neondatabase/serverless`
- **Drizzle Kit**: Schema migrations with `drizzle-kit push`
- **Environment**: Requires `DATABASE_URL` environment variable

### UI Framework
- **Radix UI**: Full suite of accessible component primitives
- **Tailwind CSS**: Utility-first styling with custom theme configuration
- **Lucide React**: Icon library

### Development Tools
- **Vite**: Frontend build and dev server
- **esbuild**: Server-side bundling
- **TypeScript**: Strict mode enabled across all code

### Key Runtime Dependencies
- `express`: Web server framework
- `drizzle-orm`: Database ORM
- `@tanstack/react-query`: Async state management
- `wouter`: Client-side routing
- `zod`: Runtime validation
- `class-variance-authority`: Component variant management