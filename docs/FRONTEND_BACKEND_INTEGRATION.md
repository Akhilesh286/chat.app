# Frontend-Backend Integration

## Connected Endpoints

| Frontend file | API function | Endpoint | Method | Backend view / serializer | Status | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| `frontend/app/login/page.tsx` | `login()` | `/api/auth/login/` | POST | `backend/config/users/views.py` `LoginView` | Connected | JWT tokens stored in localStorage |
| `frontend/app/signup/page.tsx` | `register()` | `/api/auth/register/` | POST | `backend/config/users/views.py` `RegisterView` | Connected | JWT tokens stored in localStorage |
| `frontend/lib/api.ts` interceptor | refresh retry | `/api/auth/refresh/` | POST | `TokenRefreshView` | Connected | Automatic retry on 401 |
| `frontend/store/chatStore.ts` | `getMe()` | `/api/users/me/` | GET | `UserMeView` + `UserProfileSerializer` | Connected | Used on session bootstrap |
| `frontend/store/chatStore.ts` | `updateMe()` | `/api/users/me/` | PUT | `UserMeView` + `UserProfileSerializer` | Connected | Profile editing works |
| `frontend/store/chatStore.ts` | `getConversations()` | `/api/conversations/` | GET | `ConversationListCreateView` + `ConversationSerializer` | Connected | Used in chat sidebar |
| `frontend/store/chatStore.ts` | `createConversation()` | `/api/conversations/` | POST | `ConversationListCreateView` + `ConversationCreateSerializer` | Connected | Starts direct chats |
| `frontend/store/chatStore.ts` | `getMessages()` | `/api/conversations/<id>/messages/` | GET | `ConversationMessagesView` + `MessageSerializer` | Connected | Handles paginated response correctly |
| `frontend/components/user-search.tsx` | `searchUsers()` | `/api/users/search/` | GET | `UserSearchView` + `UserSearchSerializer` | Connected | Frontend unwraps the paginated response |
| `frontend/components/chat-shell.tsx` | `ChatWebSocket` | `ws/chat/<conversation_id>/` | WS | `ChatConsumer` + `JwtAuthMiddleware` | Connected | Live messages, typing, and read receipts |

## Backend Endpoints Not Used by Frontend

- `GET /api/blocks/`
- `POST /api/blocks/`
- `DELETE /api/blocks/<user_id>/`
- `POST /api/reports/`

## Frontend Actions Without Backend Support

- Local archive/unarchive of conversations
- Local message deletion from the chat store
- UI actions for block, report, mute, and delete chat in the chat header
- Dashboard "Two-factor authentication" setup CTA
- Login/signup "Continue with Google" buttons
- Forgot password button

## Contract Issues

1. `searchUsers()` now consumes the paginated DRF response from `UserSearchView`.
2. Message deletion is not persisted because no backend endpoint exists.
3. Archive state is stored only in client memory.
4. Block/report features are backend-only from an API perspective and are not surfaced as real frontend workflows.

## Overall Integration Assessment

- Core auth and chat transport are connected
- Some peripheral flows are disconnected or UI-only
- User search now matches the backend pagination contract
