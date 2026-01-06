# GreedyWings - Digital Agency Website

## Overview

GreedyWings is a digital agency landing page built with a modern React/TypeScript frontend and Express backend. The application showcases web design, SEO, video editing, and poster design services. It features a clean, dark-themed UI with animated components and a responsive layout.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight alternative to React Router)
- **State Management**: TanStack React Query for server state
- **Styling**: Tailwind CSS with CSS variables for theming
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Animations**: Framer Motion for smooth transitions and floating effects
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Runtime**: Node.js with Express
- **API Pattern**: RESTful endpoints prefixed with `/api`
- **Storage Layer**: Abstracted storage interface (`IStorage`) with in-memory implementation (`MemStorage`)
- **Database Schema**: Drizzle ORM with PostgreSQL dialect (schema defined, DB connection optional)

### Project Structure
```
├── client/           # Frontend React application
│   └── src/
│       ├── components/ui/   # shadcn/ui components
│       ├── pages/           # Page components and sections
│       ├── hooks/           # Custom React hooks
│       └── lib/             # Utilities and query client
├── server/           # Backend Express application
│   ├── index.ts      # Server entry point
│   ├── routes.ts     # API route definitions
│   └── storage.ts    # Data storage abstraction
└── shared/           # Shared code between frontend/backend
    └── schema.ts     # Database schema and Zod validation
```

### Key Design Patterns
- **Storage Abstraction**: The `IStorage` interface allows swapping between in-memory storage and database implementations without changing route handlers
- **Schema-First Validation**: Drizzle-zod generates TypeScript types and validation schemas from database definitions
- **Component Composition**: UI built from composable Radix primitives with Tailwind styling

## External Dependencies

### Database
- **PostgreSQL**: Primary database (via Neon serverless driver)
- **Drizzle ORM**: Type-safe database queries and migrations
- **Schema Location**: `shared/schema.ts`
- **Migration Command**: `npm run db:push`

### Frontend Libraries
- **@tanstack/react-query**: Async state management and caching
- **framer-motion**: Animation library for React
- **Radix UI**: Headless accessible component primitives
- **class-variance-authority**: Component variant management
- **date-fns**: Date manipulation utilities

### Development Tools
- **Vite**: Development server with HMR
- **esbuild**: Production bundling for server code
- **TypeScript**: Type checking across the stack

### Environment Variables
- `DATABASE_URL`: PostgreSQL connection string (required for database features)
- `NODE_ENV`: Controls development vs production behavior