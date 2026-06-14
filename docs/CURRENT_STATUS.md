# Current Status

## Frontend Implementation Status

The frontend is a polished App Router application with real authentication, live chat wiring, profile editing, theme switching, and search UI.

What works:

- Landing page
- Login
- Signup
- Chat shell
- Profile editing
- Dashboard shell
- Theme switching
- WebSocket message flow

What is partial:

- Search is wired to the wrong response shape
- Archive/delete actions are client-only
- Block/report menus are not functional
- Logout is only implemented as a local session reset
- Some dashboard actions are placeholders

## Backend Implementation Status

The backend implements the main HTTP and WebSocket APIs needed for a direct-message chat product.

What works:

- Register, login, refresh
- Current user profile
- User search
- Conversation list/create
- Message history
- Block create/list/delete
- Report create
- WebSocket chat, typing, read receipts, and presence updates

What is missing:

- Logout/revocation
- Password reset
- Tests
- Dockerfile
- Production security hardening
- Logging and health checks

## Integration Status

The frontend and backend are integrated for the core flow:

- Register
- Login
- Load profile
- Load conversations
- Load messages
- Send messages in realtime

They are not fully integrated for:

- User search response handling
- Block and report UI workflows
- Archive and delete persistence
- Notification and moderation features

## Completion Estimate

- Frontend: 68%
- Backend: 76%
- Integration: 58%
- Overall application: 67%

The percentages are derived from the feature matrix in `docs/FEATURE_MATRIX.md`, using working features as full credit, partial features as half credit, and missing features as zero credit.
