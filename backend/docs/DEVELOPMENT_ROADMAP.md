# Development Roadmap

## Priority 1: Make the Project Testable

Work:

- Add model tests
- Add API tests
- Add websocket tests
- Add auth and permission tests

Why:

- The current repository has zero coverage, so every change is high risk

## Priority 2: Harden Authentication

Work:

- Enable refresh token rotation
- Add blacklist support
- Add logout/revocation support
- Add throttling for auth endpoints

Why:

- Current JWT handling is functional but not hardened

## Priority 3: Add Deployment Infrastructure

Work:

- Add `Dockerfile`
- Add `docker-compose.yml`
- Add PostgreSQL and Redis services
- Add environment templates
- Add health checks

Why:

- The repo currently has application code without runtime infrastructure

## Priority 4: Add Production Settings

Work:

- Set `ALLOWED_HOSTS`
- Add `STATIC_ROOT` and media settings
- Add secure cookie and HSTS settings
- Add CORS policy if needed
- Add logging configuration

Why:

- The current settings are development-oriented

## Priority 5: Improve Chat Robustness

Work:

- Add service functions for conversation and message operations
- Reduce N+1 queries in conversation serialization
- Add explicit presence/session tracking
- Add websocket disconnect handling that tolerates multiple connections per user

Why:

- The chat path is functional, but not yet robust for production traffic

## Priority 6: Clean Up Domain Boundaries

Work:

- Move business rules into reusable service modules
- Add object-level permission helpers
- Normalize error handling and response schemas

Why:

- The current implementation is spread across views and serializers

