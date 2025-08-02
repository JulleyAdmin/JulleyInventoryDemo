# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

JulleyOnline is a Next.js 15 inventory management system with a modular, pay-per-feature architecture. The application uses React 19, TypeScript, and Tailwind CSS with shadcn/ui components.

## Essential Commands

### Development
- `npm run dev` - Start development server (standard mode)
- `npm run dev:wsl` - Start development server optimized for WSL2 (recommended for Windows users)
- `npm run dev:host` - Start development server on all network interfaces
- `npm run build` - Build for production (ignores ESLint/TypeScript errors via next.config.mjs)
- `npm run start` - Start production server
- `npm run lint` - Run Next.js linting

### WSL2 Development Notes
If you're using WSL2 on Windows, use `npm run dev:wsl` which:
- Automatically binds to all network interfaces (0.0.0.0)
- Provides accessible URLs (127.0.0.1 and WSL IP)
- Clears Next.js cache for clean startup
- Shows helpful connection information

Access the application from Windows browser using:
- http://127.0.0.1:3000 (recommended)
- http://[WSL-IP]:3000 (shown in console output)

### Type Checking
- TypeScript is configured with strict mode enabled
- Use absolute imports with `@/` prefix for project files
- Target: ES2020, Module: NodeNext

## Architecture Overview

### App Router Structure (Next.js 15)
The application follows Next.js App Router conventions in the `/app` directory:

- **Root Layout**: `app/layout.tsx` - Provides theme and feature providers
- **Home**: `app/page.tsx` - Redirects to `/inventory`
- **Main Module**: `app/inventory/` - Core inventory management with submodules:
  - `admin/` - Admin functions (item-location mapping, vendor management, policies)
  - `count/` - Inventory counting and cycle counting
  - `goods-receipt/` - GRN management
  - `invoice-management/` - Invoice processing with OCR and GST calculations
  - `item-master/` - Product master data with tabbed interface
  - `overall-stock/` - Stock overview and analytics
  - `returns-management/` - Returns processing
  - `stock-health/` - Stock health monitoring
  - `stock-issue/` - Stock issuing workflows
  - `stock-transfer/` - Inter-warehouse transfers
  - `transfers/` - Additional transfer workflows (basic, simple, minimal)
  - `valuation/` - Financial valuation reports
- **Additional Modules**:
  - `app/gate-management/` - Security and gate operations (inward, outward, visitors)
  - `app/purchase-management/` - Purchase requisitions and approval workflows
  - `app/platform-utilities/` - Data management and barcode/QR operations

### Modular Feature System
The application uses a sophisticated feature flag system defined in `lib/features/feature-config.ts`:

**Core Features:**
- Core Inventory Management (₹1000/month) - Base functionality
- Purchase Orders (₹500/month) - Depends on Core Inventory
- Goods Receipt Notes (₹500/month) - Depends on Purchase Orders

**Operations:**
- Stock Issues (₹400/month), Stock Transfers (₹400/month), Inventory Count (₹800/month)
- Returns Management (₹300/month), Purchase Management (₹600/month)
- Invoice Management (₹800/month), Vendor Management (₹1000/month)
- Gate Management (₹800/month) with sub-features for inward/outward/visitors

**Reports & Analytics:**
- Inventory Classification (₹1200/month) - ABC analysis, classification rules
- Valuation Reports (₹600/month) - Financial valuation and reporting

**System Features:**
- User Management (₹300/month), Notifications (₹200/month), Audit Logs (₹200/month)

Feature dependencies are enforced, and pricing is calculated automatically.

### Component Architecture
- **UI Components**: `components/ui/` - shadcn/ui and Radix UI primitives
- **Layout Components**: `components/layout/` - Sidebar, navigation, breadcrumbs
- **Feature Components**: Organized by domain (inventory, item-master, etc.)
- **Voice Assistant**: `components/voice-assistant/` - Voice navigation capability

### Data Layer
- **Types**: `/types/inventory-model.ts` - Comprehensive data models (Product, Warehouse, StockMovement, etc.)
- **Mock Data**: `/data/` directory contains sample data for development
- **Utilities**: `/lib/` contains business logic and feature management

### Key Technology Stack
- **Frontend**: Next.js 15 (App Router), React 18.3+, TypeScript 5+ (strict mode)
- **Styling**: Tailwind CSS 3.4+ with shadcn/ui and Radix UI primitives
- **Forms**: React Hook Form with Zod validation and input-otp for barcode input
- **Tables**: TanStack Table for complex data grids with resizable panels
- **Charts**: Recharts for analytics and reporting
- **Export**: ExcelJS, jsPDF, and xlsx for multi-format data export
- **Drag & Drop**: react-beautiful-dnd for interactive UIs
- **Additional**: date-fns for date handling, Sonner for notifications, cmdk for command palette

## Development Patterns

### Component Development
- Follow existing component patterns in `components/` directories
- Use shadcn/ui components as building blocks
- Implement proper TypeScript interfaces for all props
- Follow the tabbed interface pattern for complex forms (see item-master components)

### Feature Development
- Check feature enablement using the feature provider context
- Add new features to `lib/features/feature-config.ts` with proper dependencies
- Use modular pricing structure (features priced individually)
- Implement proper dependency validation

### Data Management
- Use the comprehensive type system in `types/inventory-model.ts`
- Follow the UUID-based entity relationship patterns
- Implement proper organization_id scoping for multi-tenancy
- Use status fields ("Active"/"Inactive") for soft deletes

### Form Handling
- Use React Hook Form with Zod schemas for validation
- Follow the existing form component patterns
- Implement proper error handling and user feedback

### Responsive Design
- Use Tailwind CSS responsive utilities
- Follow mobile-first design principles
- Test with the mobile detection hook in `/hooks`

## Important Notes

- The application is designed for multi-warehouse, multi-organization inventory management
- Features can be independently enabled/disabled based on subscription with automatic dependency validation
- Voice assistant integration is available for navigation (see `components/voice-assistant/`)
- Dark mode support is implemented via next-themes
- All forms support barcode/QR code input where applicable
- Export functionality is available for Excel and PDF formats
- Build configuration ignores TypeScript/ESLint errors in development (see next.config.mjs)
- Performance optimizations include module splitting, caching, and WSL2 compatibility

## Performance and Development Notes

- Uses React strict mode and Next.js filesystem caching for optimal development experience
- Webpack optimizations include chunk splitting and vendor bundling
- WSL2 development support with network interface binding and cache clearing
- Performance monitoring components available in `components/performance-monitor.tsx`
- Hydration issues are handled with specialized boundary components