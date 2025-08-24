# RealEstate Collab

## Overview

RealEstate Collab is a comprehensive web application designed to facilitate collaboration between lawyers, builders, agents, and clients in real estate transactions. The platform provides role-based functionality for managing properties, legal documents, payments, valuations, and client relationships throughout the real estate process.

The application serves as a centralized hub where different stakeholders can collaborate on property deals, track legal documentation progress, manage payment schedules, and maintain comprehensive client records. Key features include property valuation calculations, FSI tracking for builders, legal document workflows, and client portfolio management.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
The client application is built with React 18 using TypeScript and modern tooling. The architecture follows a component-based design with clean separation of concerns:

- **UI Framework**: React with TypeScript for type safety and modern development patterns
- **Styling**: Tailwind CSS with shadcn/ui component library for consistent design system
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Routing**: Wouter for lightweight client-side routing
- **Build Tool**: Vite for fast development and optimized production builds
- **Forms**: React Hook Form with Zod validation for type-safe form handling

The frontend uses a layered architecture with components, pages, hooks, and utilities properly organized. The design system is based on shadcn/ui components with extensive customization through CSS variables and Tailwind configuration.

### Backend Architecture
The server follows a REST API design built on Node.js with Express:

- **Runtime**: Node.js with TypeScript for type safety across the stack
- **Framework**: Express.js for HTTP server and middleware handling
- **API Design**: RESTful endpoints with proper HTTP methods and status codes
- **Session Management**: Express sessions with PostgreSQL storage
- **Error Handling**: Centralized error handling middleware with proper error responses

The backend is structured with clear separation between routes, storage layer, and business logic. The application uses a storage abstraction pattern to decouple database operations from business logic.

### Authentication System
The application uses Replit's OpenID Connect (OIDC) authentication system:

- **Provider**: Replit OIDC for seamless integration in the Replit environment
- **Session Storage**: PostgreSQL-backed sessions with configurable TTL
- **Security**: HTTP-only cookies with secure flags for production
- **User Management**: Automatic user provisioning with role-based access control

The authentication system supports four user roles: lawyer, builder, agent, and client, each with specific permissions and dashboard views.

### Data Storage
The application uses PostgreSQL as the primary database with Drizzle ORM:

- **Database**: PostgreSQL for robust relational data storage
- **ORM**: Drizzle ORM for type-safe database queries and migrations
- **Connection**: Neon serverless PostgreSQL with WebSocket support for scalability
- **Schema**: Well-structured relational schema with proper foreign keys and constraints

The database schema includes tables for users, properties, clients, bookings, documents, payments, and activities, with appropriate relationships and indexes for performance.

### Property Valuation Engine
The system includes a sophisticated property valuation calculation system:

- **Base Calculation**: Uses carpet area, buildup area (carpet × 1.2), and rate per square foot
- **Floor Premium**: Configurable percentage increases based on floor level
- **Additional Costs**: Automatic calculation of stamp duty and registration fees
- **Formula Support**: Built-in business logic for standard real estate calculations

This provides lawyers and agents with accurate property valuations for legal documentation and client consultations.

### Real-time Features
The application supports real-time updates and notifications:

- **Activity Tracking**: Comprehensive logging of user actions and system events
- **Progress Monitoring**: Real-time updates on document completion and payment status
- **Notification System**: Toast notifications for user feedback and status updates

### Development Tools
The project includes comprehensive development tooling:

- **Type Safety**: Full TypeScript coverage across frontend and backend
- **Code Quality**: ESLint and Prettier for consistent code formatting
- **Build Process**: Optimized build pipeline with code splitting and tree shaking
- **Development Experience**: Hot module replacement and error overlays for rapid development

## External Dependencies

### Database and Storage
- **Neon Database**: Serverless PostgreSQL hosting with automatic scaling and backup
- **Drizzle ORM**: Type-safe database toolkit with automatic migration generation
- **connect-pg-simple**: PostgreSQL session store for Express sessions

### Authentication and Security
- **Replit OIDC**: OpenID Connect authentication provider for seamless user management
- **Passport.js**: Authentication middleware with strategy-based approach
- **Express Session**: Secure session management with encrypted cookies

### UI and Frontend Libraries
- **Radix UI**: Headless component primitives for accessible UI components
- **shadcn/ui**: Pre-built component library based on Radix UI with consistent styling
- **Lucide React**: Modern icon library with comprehensive real estate and business icons
- **TanStack Query**: Powerful data synchronization and caching library for API state

### Development and Build Tools
- **Vite**: Next-generation frontend build tool with fast HMR and optimized builds
- **TypeScript**: Static type checking across the entire application stack
- **Tailwind CSS**: Utility-first CSS framework with extensive customization options
- **React Hook Form**: Performant forms library with built-in validation support

### Utility Libraries
- **Zod**: TypeScript-first schema validation for API contracts and form validation
- **date-fns**: Modern date utility library for date formatting and manipulation
- **clsx**: Utility for constructing className strings conditionally
- **nanoid**: URL-safe unique string ID generator for database records

The application is designed to run seamlessly in the Replit environment while maintaining compatibility with standard Node.js deployments.