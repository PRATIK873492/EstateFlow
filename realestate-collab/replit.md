# RealEstate Collab

## Overview

RealEstate Collab is a comprehensive web application designed to facilitate collaboration between lawyers, builders, agents, and clients in real estate transactions. The platform provides role-based functionality for managing property deals, legal documentation, payment tracking, and client relationships. The system enables seamless coordination between different stakeholders throughout the real estate transaction lifecycle, from initial property valuation to final registration and payment completion.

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

The frontend uses a layered architecture with components, pages, hooks, and utilities properly organized. The design system is based on shadcn/ui components with extensive customization through CSS variables for theming.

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

- **Database**: PostgreSQL with Neon serverless for scalable cloud hosting
- **ORM**: Drizzle ORM for type-safe database operations and migrations
- **Schema**: Centralized schema definition in TypeScript with Zod validation
- **Relations**: Proper foreign key relationships between users, properties, bookings, and documents

The database schema supports complex real estate workflows including property management, client records, booking tracking, document management, payment processing, and activity logging.

### Property Valuation System
A specialized calculation engine for property valuations:

- **Formula Engine**: Built-up area calculation (carpet area × 1.2) with floor-based premiums
- **Rate Management**: Configurable rates per square foot with location-based adjustments
- **Charge Calculation**: Automatic stamp duty and registration fee computation
- **Validation**: Input validation and error handling for calculation accuracy

### Role-Based Dashboard System
Different user roles see customized interfaces:

- **Client Portal**: Property dashboard with booking status, payment tracking, and document access
- **Agent Interface**: Client management, property linking, and booking coordination
- **Builder Dashboard**: FSI tracking, project sales visualization, and progress monitoring
- **Lawyer Portal**: Legal document management, case flow tracking, and client records

## External Dependencies

### Database Services
- **Neon PostgreSQL**: Serverless PostgreSQL database for primary data storage
- **Connect PG Simple**: PostgreSQL session store for Express sessions

### Authentication
- **Replit OIDC**: OpenID Connect authentication provider
- **Passport.js**: Authentication middleware with OpenID Connect strategy

### UI Libraries
- **Radix UI**: Accessible component primitives for complex UI components
- **Shadcn/ui**: Pre-built component library built on Radix UI
- **Lucide React**: Icon library for consistent iconography

### Development Tools
- **Vite**: Build tool and development server
- **ESBuild**: Fast JavaScript bundler for production builds
- **TypeScript**: Type checking and compilation
- **Tailwind CSS**: Utility-first CSS framework

### Runtime Dependencies
- **Express.js**: Web application framework
- **Drizzle ORM**: Type-safe SQL ORM
- **TanStack Query**: Data fetching and caching library
- **Zod**: Schema validation library
- **Date-fns**: Date manipulation utilities