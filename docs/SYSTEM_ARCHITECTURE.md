# System Architecture

## Stack

- Frontend: Next.js, React, TypeScript, Tailwind, Framer Motion, Zustand, Axios, next-themes
- Backend: Django 6, Django REST Framework, SimpleJWT, Channels, channels-redis, PostgreSQL

## Frontend Layers

1. `app/` owns routing and page composition
2. `components/` owns reusable UI and chat widgets
3. `lib/` owns API, auth token storage, websocket wrapper, and utilities
4. `store/` owns chat/session state
5. `types/` owns shared frontend data contracts

## Backend Layers

1. `config/config/settings.py` defines runtime config
2. `config/config/urls.py` wires the public HTTP API
3. `config/users/` handles auth and user profile concerns
4. `config/chat/` handles conversations, messages, moderation, and websockets
5. `config/chat/consumers.py` handles live socket events

## Request Flow

### HTTP

1. Next.js page or store calls `frontend/lib/api.ts`
2. Axios adds `Authorization: Bearer <token>` from localStorage
3. Django routes the request through `config/config/urls.py`
4. DRF view/serializer returns JSON
5. Frontend maps backend payloads into local types

### WebSocket

1. `frontend/lib/websocket.ts` opens `ws://localhost:8000/ws/chat/<conversation_id>/?token=...`
2. `backend/config/chat/middleware.py` converts the JWT into `scope["user"]`
3. `backend/config/chat/consumers.py` validates conversation membership
4. Events are broadcast to the conversation group

## Design Strengths

- Clear separation between route pages, reusable components, and state
- Authentication tokens are centralized in one helper
- WebSocket and HTTP use matching data shapes for the core chat flow
- Backend model constraints normalize direct conversation pairs

## Design Weaknesses

- User search contract is inconsistent between backend and frontend
- Some visible frontend actions are not connected to backend endpoints
- Business logic is spread across views, serializers, store actions, and the websocket consumer
- No service layer, jobs layer, or repository abstraction
