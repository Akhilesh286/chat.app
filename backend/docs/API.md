# API

## Base Paths

- HTTP auth: `/api/auth/`
- HTTP user APIs: `/api/users/`
- HTTP chat APIs: `/api/`
- Admin: `/admin/`
- WebSocket: `ws/chat/<conversation_id>/` and `ws/notifications/`

## Authentication Endpoints

### `POST /api/auth/register/`

Purpose:

- Create a new user and return JWT tokens

Auth required:

- No

Permissions:

- `AllowAny`

Request schema:

- `username`
- `email`
- `password`
- Optional `avatar`
- Optional `bio`

Response schema:

- `user`
- `access`
- `refresh`

Status:

- Implemented
- Untested

Related files:

- `config/users/views.py`
- `config/users/serializers.py`
- `config/users/urls.py`

### `POST /api/auth/login/`

Purpose:

- Authenticate username/password and return JWT tokens

Auth required:

- No

Permissions:

- `AllowAny`

Request schema:

- `username`
- `password`

Response schema:

- `user`
- `access`
- `refresh`
- or `{"detail": "Invalid credentials."}` on failure

Status:

- Implemented
- Untested

Related files:

- `config/users/views.py`
- `config/users/urls.py`

### `POST /api/auth/refresh/`

Purpose:

- Exchange a refresh token for a new access token

Auth required:

- No, but a valid refresh token must be provided in the body

Permissions:

- SimpleJWT default behavior

Request schema:

- `refresh`

Response schema:

- `access`

Status:

- Implemented
- Untested

Related files:

- `config/users/urls.py`

## User Endpoints

### `GET /api/users/me/`

Purpose:

- Return the authenticated user's profile

Auth required:

- Yes

Permissions:

- `IsAuthenticated`

Request schema:

- None

Response schema:

- `id`
- `username`
- `email`
- `avatar`
- `bio`
- `is_online`
- `last_seen`

Status:

- Implemented
- Untested

Related files:

- `config/users/views.py`
- `config/users/serializers.py`
- `config/users/api_urls.py`

### `PUT /api/users/me/`

Purpose:

- Update the authenticated user's profile

Auth required:

- Yes

Permissions:

- `IsAuthenticated`

Request schema:

- Any partial subset of profile fields in `UserProfileSerializer`

Response schema:

- Updated profile object

Status:

- Implemented
- Untested

Related files:

- `config/users/views.py`
- `config/users/serializers.py`

### `GET /api/users/search/?q=...`

Purpose:

- Search other users by username

Auth required:

- Yes

Permissions:

- `IsAuthenticated`

Request schema:

- Query parameter `q`

Response schema:

- Paginated DRF response
- `count`: total number of matching users
- `next`: URL for the next page or `null`
- `previous`: URL for the previous page or `null`
- `results`: array of user summary objects

Status:

- Implemented
- Untested

Related files:

- `config/users/views.py`
- `config/users/serializers.py`
- `config/users/api_urls.py`

## Chat Endpoints

### `GET /api/conversations/`

Purpose:

- List conversations for the authenticated user

Auth required:

- Yes

Permissions:

- `IsAuthenticated`

Request schema:

- None

Response schema:

- Array of conversation objects containing participant info, last message, last message time, and unread count

Status:

- Implemented
- Untested

Related files:

- `config/chat/views.py`
- `config/chat/serializers.py`
- `config/chat/urls.py`

### `POST /api/conversations/`

Purpose:

- Create or retrieve a one-to-one conversation with another user

Auth required:

- Yes

Permissions:

- `IsAuthenticated`

Request schema:

- `user_id`

Response schema:

- Conversation object

Status:

- Implemented
- Untested

Related files:

- `config/chat/views.py`
- `config/chat/serializers.py`

### `GET /api/conversations/<conversation_id>/messages/`

Purpose:

- List paginated messages in a conversation

Auth required:

- Yes

Permissions:

- `IsAuthenticated`

Request schema:

- `page`
- `page_size` optional, up to 100

Response schema:

- Standard DRF page object with `results`

Status:

- Implemented
- Untested

Related files:

- `config/chat/views.py`
- `config/chat/serializers.py`

### `GET /api/blocks/`

Purpose:

- List users blocked by the authenticated user

Auth required:

- Yes

Permissions:

- `IsAuthenticated`

Request schema:

- None

Response schema:

- Array of block objects

Status:

- Implemented
- Untested

Related files:

- `config/chat/views.py`
- `config/chat/serializers.py`

### `POST /api/blocks/`

Purpose:

- Block another user

Auth required:

- Yes

Permissions:

- `IsAuthenticated`

Request schema:

- `blocked_user_id`

Response schema:

- Block object

Status:

- Implemented
- Untested

Related files:

- `config/chat/views.py`
- `config/chat/serializers.py`

### `DELETE /api/blocks/<user_id>/`

Purpose:

- Remove a block

Auth required:

- Yes

Permissions:

- `IsAuthenticated`

Request schema:

- Path parameter `user_id`

Response schema:

- `204 No Content`

Status:

- Implemented
- Untested

Related files:

- `config/chat/views.py`
- `config/chat/urls.py`

### `POST /api/reports/`

Purpose:

- Report a message

Auth required:

- Yes

Permissions:

- `IsAuthenticated`

Request schema:

- `message_id`
- `reason`

Response schema:

- Report object

Status:

- Implemented
- Untested

Related files:

- `config/chat/views.py`
- `config/chat/serializers.py`

## WebSocket Endpoint

### `ws/chat/<conversation_id>/`

Purpose:

- Live chat channel for sending messages, typing events, and read receipts

Auth required:

- Yes, JWT via `Authorization: Bearer <token>` or `?token=...`

Permissions:

- Conversation membership only

Event schema:

- `{"type": "message", "content": "..."}`
- `{"type": "typing", "is_typing": true}`
- `{"type": "read", "message_id": 123}`

Outbound event schema:

- Message payloads
- Typing payloads
- Read receipts
- Error payloads

Status:

- Implemented
- Untested

Related files:

- `config/chat/consumers.py`
- `config/chat/middleware.py`
- `config/chat/routing.py`
- `config/config/asgi.py`

### `ws/notifications/`

Purpose:

- User-level websocket for presence and new-conversation notifications

Auth required:

- Yes, JWT via `Authorization: Bearer <token>` or `?token=...`

Permissions:

- Authenticated user only

Event schema:

- None from the client today

Outbound event schema:

- `{"type": "conversation_created", "conversation": {...}}`

Conversation payload shape:

- `id`: conversation UUID
- `username`: other participant username
- `avatar`: other participant avatar or null
- `lastMessage`: latest message content
- `lastMessageAt`: ISO timestamp for the latest message
- `unreadCount`: unread count for the recipient
- `participantId`: other participant user id
- `isOnline`: other participant presence flag
- `lastSeen`: other participant last seen timestamp or null

Status:

- Implemented
- Untested

Related files:

- `config/chat/consumers.py`
- `config/chat/middleware.py`
- `config/chat/routing.py`
- `config/config/asgi.py`

## API Gaps

- No logout endpoint
- No password reset endpoint
- No token revocation/blacklist endpoint
- No explicit admin moderation API
- No direct endpoint to mark all messages read

