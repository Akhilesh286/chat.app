# Development Roadmap

## Phase 1: Fix Broken Integration

- Correct the user search response handling
- Decide whether archive and delete are client-only or backend-persistent
- Wire block/report actions into the frontend

## Phase 2: Add Safety Nets

- Add backend API tests
- Add websocket tests
- Add frontend interaction tests
- Add CI lint/test jobs

## Phase 3: Harden Authentication

- Add logout or token revocation
- Enable refresh token rotation
- Add throttling for auth and search endpoints

## Phase 4: Improve Production Readiness

- Add Dockerfile and production compose support
- Add logging and health checks
- Add secure production settings
- Add static/media configuration

## Phase 5: Improve Product Scope

- Add notifications
- Add bookmarks
- Add comments or threaded discussion support if required
- Add followers or contacts if the product needs social graph features
- Add analytics/admin moderation if needed
