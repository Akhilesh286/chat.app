# Authentication

## User Model

Custom user model:

- `users.User`
- Defined in `config/users/models.py`
- Extends `django.contrib.auth.models.AbstractUser`

Added fields:

- `avatar`
- `bio`
- `is_online`
- `last_seen`

## HTTP Authentication

DRF configuration:

- `DEFAULT_AUTHENTICATION_CLASSES` is JWT only

Observed in:

- `config/config/settings.py`

Implications:

- API views are JWT-protected unless explicitly marked `AllowAny`
- Session auth is not configured for DRF endpoints
- Django admin still uses normal Django session authentication

## JWT Flow

Login/register:

- `RegisterView` and `LoginView` return `RefreshToken.for_user(user)` results

Refresh:

- `TokenRefreshView` from SimpleJWT is exposed at `/api/auth/refresh/`

WebSocket auth:

- `JwtAuthMiddleware` reads JWT from:
  - `Authorization: Bearer <token>`
  - `?token=<token>`

## Permissions

Observed permissions:

- `AllowAny` on register and login
- `IsAuthenticated` on profile, search, conversation, block, report, and websocket consumer

Missing or absent:

- No object-level permission classes
- No custom DRF permission policy
- No throttling configuration

## Password Handling

Registration:

- `RegisterSerializer.create()` uses `user.set_password(password)`

Validation:

- Password minimum length is 8 characters in the serializer
- Django password validators are enabled in settings

## Security Gaps

- No refresh token rotation configured
- No token blacklist app installed
- No logout/revocation mechanism
- No rate limiting or brute-force protection in code
- No CORS configuration
- No explicit production `SECURE_*` settings
- `ALLOWED_HOSTS` is empty in source settings
- WebSocket JWT token in query string is convenient but less safe than header-only auth

## Recommended Improvements

- Enable refresh token rotation and blacklist support
- Add DRF throttling for login, register, search, and websocket connect attempts
- Add CORS policy if a separate frontend consumes the API
- Add production security settings (`SECURE_SSL_REDIRECT`, HSTS, cookie flags, etc.)
- Prefer header-based token delivery for websocket clients

