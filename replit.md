# Portfolio Website - 100 Days of Python Challenge

## Overview

This is a full-stack portfolio website showcasing a developer's journey through the 100 Days of Python Challenge. The application features a modern React frontend with a Express.js backend, designed to display Python projects with interactive code execution capabilities using Pyodide.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Styling**: Tailwind CSS with shadcn/ui component library
- **Routing**: Wouter for client-side routing
- **State Management**: TanStack React Query for server state management
- **Build Tool**: Vite for development and production builds
- **Code Execution**: Pyodide for running Python code in the browser

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **Database**: PostgreSQL with Drizzle ORM
- **Database Provider**: Neon (serverless PostgreSQL)
- **Schema Management**: Drizzle Kit for migrations
- **Session Management**: Express sessions with PostgreSQL store
- **API Design**: RESTful API with proper HTTP status codes

### Key Design Decisions
1. **Monorepo Structure**: Single repository with separate client, server, and shared directories for better code organization and type sharing
2. **TypeScript Throughout**: Ensures type safety across the entire stack
3. **Shared Schema**: Database schema and validation logic shared between frontend and backend using Zod
4. **Memory Storage Fallback**: In-memory storage implementation for development with easy migration to PostgreSQL
5. **Interactive Python Execution**: Pyodide integration allows users to run Python code directly in the browser

## Key Components

### Database Schema (`shared/schema.ts`)
- **Projects**: Core entity storing Python project details including code, difficulty, status, and progress
- **Experiences**: Professional and educational background information
- **Contact Messages**: User inquiries and contact form submissions

### API Routes (`server/routes.ts`)
- **Projects CRUD**: Full create, read, update, delete operations for projects
- **Experiences**: Read and create operations for experience entries
- **Contact**: Message submission endpoint with validation

### Frontend Components
- **Navigation**: Responsive navigation with scroll spy functionality
- **Hero Section**: Landing area with progress tracking
- **Projects Section**: Filterable project gallery with difficulty levels
- **Code Modal**: Interactive Python code viewer and executor
- **Python Runner**: Pyodide-powered Python code execution environment

### Storage Layer (`server/storage.ts`)
- **Interface-based Design**: IStorage interface allows easy switching between storage implementations
- **Memory Storage**: Development-friendly in-memory storage with sample data
- **Future PostgreSQL**: Ready for database integration with Drizzle ORM

## Data Flow

1. **Client Request**: User interacts with React components
2. **Query Management**: TanStack React Query handles API calls and caching
3. **API Processing**: Express server validates requests and processes data
4. **Storage Operations**: Storage layer handles data persistence
5. **Response Handling**: Structured JSON responses with proper error handling
6. **UI Updates**: React components update based on query results

### Python Code Execution Flow
1. **Code Selection**: User clicks "Run Code" on a project
2. **Modal Display**: Code modal opens with syntax-highlighted Python code
3. **Pyodide Loading**: Python runtime loads in the browser
4. **Code Execution**: Python code runs with custom input/output handling
5. **Result Display**: Output, errors, and interactive input displayed in real-time

## External Dependencies

### Frontend Dependencies
- **UI Framework**: Radix UI primitives for accessible components
- **Styling**: Tailwind CSS with custom theme variables
- **Icons**: Lucide React for consistent iconography
- **Code Execution**: Pyodide for Python runtime in browser
- **Date Handling**: date-fns for date manipulation
- **Form Handling**: React Hook Form with Zod validation

### Backend Dependencies
- **Database**: Neon serverless PostgreSQL
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Session Store**: connect-pg-simple for PostgreSQL session storage
- **Validation**: Zod for runtime type checking
- **Development**: tsx for TypeScript execution, esbuild for production builds

### Development Tools
- **Build System**: Vite with React plugin and hot reload
- **TypeScript**: Strict configuration with path mapping
- **Development Environment**: Replit-specific plugins for enhanced development experience

## Deployment Strategy

### Development Environment
- **Hot Reload**: Vite dev server with React Fast Refresh
- **TypeScript Checking**: Real-time type checking with strict configuration
- **Database**: PostgreSQL connection via DATABASE_URL environment variable

### Production Build
- **Frontend**: Vite builds optimized React application to `dist/public`
- **Backend**: esbuild compiles TypeScript server to `dist/index.js`
- **Static Serving**: Express serves built frontend files in production
- **Database Migrations**: Drizzle Kit handles schema migrations

### Environment Configuration
- **Database**: Requires DATABASE_URL environment variable for PostgreSQL connection
- **Session Security**: Production requires proper session secrets
- **CORS**: Configured for development and production environments

## Changelog

```
Changelog:
- July 05, 2025. Initial portfolio setup with interactive Python runner
- July 05, 2025. Fixed code modal display and live preview functionality
- July 05, 2025. Added JSON-based project management system (projects-data.json)
- July 05, 2025. Created simple project addition workflow for easy content updates
```

## User Preferences

```
Preferred communication style: Simple, everyday language.
```