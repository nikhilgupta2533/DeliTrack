# SPEC.md — Project Specification

> **Status**: `FINALIZED`
>
> ⚠️ **Planning Lock**: No code may be written until this spec is marked `FINALIZED`.

## Vision
To build a highly scalable, full-featured food delivery platform (Delitrack) with robust authentication, real-time order tracking, and intuitive dashboards for customers, restaurant owners, delivery partners, and admins. The system strictly follows clean architecture principles, emphasizing performance, caching, and enterprise-level reliability while leveraging solely free-tier deployment services.

## Goals
1. **Multi-role Platform** — Serve four distinct user profiles (Customer, Restaurant Owner, Delivery Partner, Admin) with granular role-based access control.
2. **Industry-Standard Architecture** — Implement a Spring Boot backend and React.js frontend using Clean Architecture, MapStruct, DTO layers, and centralized exception handling.
3. **Advanced Technical Features** — Provide real-time order tracking (WebSockets), efficient caching (Redis), rate-limiting (Bucket4j), and comprehensive analytics.
4. **Free Deployment Strategy** — Free deployment configuration (Backend on Render, Frontend on Vercel, Database on Railway MySQL, Media on Cloudinary).

## Non-Goals (Out of Scope)
- Dedicated native mobile applications (iOS/Android) in the first iteration.
- Paid integration with enterprise delivery networks (e.g., Dunzo, Shadowfax APIs).
- Sophisticated ML-based recommendation systems (basic search/filter suffices).

## Constraints
- **Financial**: Entire tech stack and infrastructure must utilize zero-cost/free tiers.
- **Security**: Must implement JWT, Rate Limiting, SQL Injection prevention, and strict input validation.
- **Quality**: Must include rigorous testing (JUnit, Mockito, API tests) and adhere to Clean Architecture principles.

## Success Criteria
- [ ] Users can successfully register, log in (JWT + Refresh Tokens), and manage their profiles.
- [ ] Customers can browse, search (by category, price, rating), add to cart, simulate payments, and track orders in real-time.
- [ ] Restaurant owners can manage menus and process orders efficiently.
- [ ] Delivery partners can accept, update, and track delivery statuses and earnings.
- [ ] The admin panel accurately displays revenue graphs and analytics (Chart.js integrations).
- [ ] The entire system runs successfully in production using the defined free deployment strategy.
