# ROADMAP.md

> **Current Phase**: 4
> **Milestone**: v1.0

## Must-Haves (from SPEC)
- [x] Authentication & User Management
- [x] Restaurant & Menu Management
- [x] Customer Order Flow & Payment Simulation
- [x] Real-time Order Tracking
- [ ] Delivery Partner Controls
- [ ] Admin Analytics Dashboard
- [ ] Free-tier Deployment Pipeline

## Phases

### Phase 1: Database & Backend Foundation
**Status**: ✅ Complete
**Objective**: Setup Spring Boot project, database schema, entity modeling, and JWT authentication.

### Phase 2: Core Logistics & Entities
**Status**: ✅ Complete
**Objective**: Implement Restaurant, Menu Items, Orders, and Payment backend services with DTOs and clean architecture.

### Phase 3: Advanced Backend Features
**Status**: ✅ Complete
**Objective**: Integrate Redis caching, WebSockets for real-time tracking, Logback, Bucket4j rate limiting, and exception handling.

### Phase 4: Frontend Foundation & Customer Flow
**Status**: ✅ Complete
**Objective**: Build React (+Vite) app, implement authentication via JWT context, browse lists, build local cart features, and submit Orders.ing experience.

### Phase 5: Owner, Partner & Admin Dashboards
**Status**: ⬜ Not Started
**Objective**: Implement specialized interfaces for Restaurant Owners, Delivery Partners, and Admin Analytics (Chart.js).

### Phase 6: Testing & Deployment
**Status**: ⬜ Not Started
**Objective**: Write Unit/Integration tests, dockerize backend, configure CI/CD pipelines, and deploy to free-tier platforms.
