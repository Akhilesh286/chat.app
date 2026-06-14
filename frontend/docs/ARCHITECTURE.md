# Architecture

## Directory Layout

- `app/` route pages and application shell
- `components/` reusable chat and UI components
- `lib/` API, auth, websocket, mock data, and utilities
- `store/` Zustand state
- `types/` shared TypeScript models

## Core Design

### Session

- Access and refresh tokens are stored in localStorage
- `frontend/lib/api.ts` attaches access tokens automatically
- `frontend/lib/api.ts` retries 401 responses through the refresh endpoint

### Data Flow

1. Route page mounts
2. Store bootstrap runs
3. Authenticated profile and conversations are fetched
4. Active conversation opens a WebSocket connection
5. Incoming events update the store and rerender the UI

### Styling

- Tailwind CSS is the primary styling layer
- Custom CSS variables control palette, shadows, and theme colors
- `next-themes` toggles the `dark` class

### State

- Zustand owns chat/session state
- Local component state handles form inputs and menu toggles

## Strengths

- Good separation between UI primitives and feature components
- API and websocket code are isolated in `lib/`
- Theme and layout are centralized

## Weaknesses

- Some behavior is still local-only instead of persisted
- No server state library or query cache
- Mock data exists but is not used
