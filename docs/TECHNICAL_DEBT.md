# Technical Debt

## High Priority

1. Wire block and report workflows into the frontend
2. Add logout or token revocation support
3. Add backend tests for auth, profile, chat, and moderation paths
4. Add frontend tests for authentication and chat flows

## Medium Priority

1. Add a service layer for chat/domain logic
2. Remove duplicated state transitions between store and websocket handlers
3. Persist archive state if the product needs it
4. Add proper empty/error states for all API-driven screens
5. Reduce `ConversationSerializer` N+1 query risk

## Low Priority

1. Remove unused mock data
2. Normalize formatting across component files
3. Tighten accessibility on custom menu and checkbox flows
4. Add explicit loading skeletons to more screens

## Architectural Debt

- Business logic is split across serializers, views, store actions, and websocket methods
- The frontend has UI affordances for future features, but those actions are not backed by API calls
- The backend has moderation endpoints that are not surfaced in the frontend UX
