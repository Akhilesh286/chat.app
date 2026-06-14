# Authentication

## Flow

1. User submits login or signup form
2. `frontend/lib/api.ts` calls the backend auth endpoint
3. Backend returns user, access token, and refresh token
4. Tokens are stored in localStorage
5. `loadInitialData()` fetches `/api/users/me/` and `/api/conversations/`
6. The chat shell redirects to `/login` if no session exists

## Protected Routes

- `/chat` checks for a session on mount
- `loadInitialData()` resets state if tokens are missing or invalid

## Token Refresh

- The Axios interceptor retries 401 responses using `/api/auth/refresh/`
- New access tokens replace the stale one in localStorage

## Logout

- Logout only clears local tokens and store state
- There is no backend revocation endpoint

## Gaps

- No password reset flow
- No refresh rotation or blacklist support
- No server-side logout
