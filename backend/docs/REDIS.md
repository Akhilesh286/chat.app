# Redis

## Current Redis Usage

Redis is configured only for Channels:

- `CHANNEL_LAYERS` in `config/config/settings.py`
- Backend: `channels_redis.core.RedisChannelLayer`
- Host: `127.0.0.1:6379`

## What Redis Is Used For

- WebSocket channel layer
- Group broadcasts for chat conversations

## What Redis Is Not Used For

Not present in the repository:

- Cache backend configuration
- Session backend configuration
- Celery broker configuration
- Rate limiting backend
- Explicit pub/sub application code outside Channels

## Current Implementation

- `ChatConsumer` sends events to `self.channel_layer.group_send(...)`
- The ASGI stack routes websocket traffic through the Redis-backed channel layer

## Status

- Channels: implemented
- Caching: not implemented
- Sessions: not implemented
- Celery: not implemented
- Rate limiting: not implemented
- Generic pub/sub: only as required by chat broadcasts

## Risks

- Redis host is hardcoded to localhost, which is fragile for containerized deployment
- No fallback if Redis is unavailable
- No health checks or connection retry policy in repository code
- If the Redis service is down, websocket chat will fail

## Missing Configuration

- No `CACHES` setting
- No `SESSION_ENGINE` setting
- No broker URL or Celery settings
- No dedicated Redis env variables

