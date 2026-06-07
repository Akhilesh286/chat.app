# Architecture

## Django Apps

### `users`

Purpose:

- Custom user model
- Register/login/profile/search API endpoints

Files:

- `config/users/models.py`
- `config/users/views.py`
- `config/users/serializers.py`
- `config/users/urls.py`
- `config/users/api_urls.py`

### `chat`

Purpose:

- Conversations
- Messages
- Blocks
- Reports
- WebSocket messaging

Files:

- `config/chat/models.py`
- `config/chat/views.py`
- `config/chat/serializers.py`
- `config/chat/urls.py`
- `config/chat/consumers.py`
- `config/chat/routing.py`
- `config/chat/middleware.py`

## Settings Structure

Settings are centralized in `config/config/settings.py`.

Observed configuration:

- `INSTALLED_APPS` includes Django contrib apps, DRF, Channels, `users`, and `chat`
- `REST_FRAMEWORK` uses JWT authentication and page-number pagination
- `AUTH_USER_MODEL` is `users.User`
- `ASGI_APPLICATION` and `WSGI_APPLICATION` are both configured
- `CHANNEL_LAYERS` uses `channels_redis.core.RedisChannelLayer`
- PostgreSQL is the database backend

## Environment Variables

Used by code:

- `SECRET_KEY`
- `DEBUG`
- `POSTGRES_DB`
- `POSTGRES_USER`
- `POSTGRES_PASSWORD`

Observed loader:

- `load_dotenv(BASE_DIR.parent.parent / "ops" / ".env")` in `config/config/settings.py`

Important note:

- No `ops/` directory exists in this repository, so that `.env` path is not backed by a committed file.

## Request Flow

### HTTP

1. Django resolves the URL in `config/config/urls.py`
2. The relevant app view handles the request
3. DRF serializers validate and transform data
4. ORM queries read/write PostgreSQL

### WebSocket

1. ASGI routes websocket connections in `config/config/asgi.py`
2. `chat.middleware.JwtAuthMiddleware` extracts a JWT from the `Authorization` header or `token` query parameter
3. `ChatConsumer` validates conversation membership
4. Messages, typing events, and read receipts are broadcast through the Redis channel layer

## Notable Design Choices

- Conversations are normalized by sorting user IDs before save/create logic
- The chat consumer updates user presence directly on connect/disconnect
- Read status is tracked on `Message.is_read`
- Blocks are enforced both in serializer logic and in the websocket consumer

## Architecture Gaps

- No service layer abstraction
- Business logic is spread across views, serializers, and the consumer
- No repository/service pattern for messaging operations
- No background worker system for asynchronous jobs

