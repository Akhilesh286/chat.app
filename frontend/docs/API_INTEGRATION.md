# API Integration

## Base URLs

- HTTP: `NEXT_PUBLIC_API_BASE_URL` or `http://localhost:8000`
- WebSocket: `NEXT_PUBLIC_WS_BASE_URL` or `ws://localhost:8000`

## HTTP Endpoints

| Function | Endpoint | Method | Notes |
| --- | --- | --- | --- |
| `login()` | `/api/auth/login/` | POST | Stores access and refresh tokens |
| `register()` | `/api/auth/register/` | POST | Stores access and refresh tokens |
| refresh interceptor | `/api/auth/refresh/` | POST | Retries one 401 request |
| `getMe()` | `/api/users/me/` | GET | Bootstraps the current user |
| `updateMe()` | `/api/users/me/` | PUT | Saves profile changes |
| `getConversations()` | `/api/conversations/` | GET | Loads sidebar conversations |
| `createConversation()` | `/api/conversations/` | POST | Starts a new direct thread |
| `getMessages()` | `/api/conversations/<id>/messages/` | GET | Reads paginated message history |
| `searchUsers()` | `/api/users/search/` | GET | Unwraps paginated DRF `results` |

## WebSocket Endpoint

- `ws/chat/<conversation_id>/?token=<jwt>`
- `ws/notifications/?token=<jwt>`

## Integration Gaps

- `searchUsers()` now normalizes the paginated response in the API layer
- The frontend keeps a user-level websocket open so new conversations can appear without a refresh
- Block/report APIs exist in the backend but are not called by the frontend
- Archive and delete are client-side only

## Notes

- The Axios interceptor is the main auth resilience mechanism
- The WebSocket helper sends the JWT as a query string token
