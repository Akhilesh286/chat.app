# Known Issues

## Confirmed Gaps

### No Test Suite

- `config/users/tests.py` and `config/chat/tests.py` are placeholders only
- `manage.py test` runs zero tests

### No Docker/Compose Files

- No Dockerfile or compose manifest exists in the repository
- The project context mentions Docker, but the codebase does not include container orchestration files

### Deleted Tracked Migrations

- `config/chat/migrations/0002_initial.py`
- `config/chat/migrations/0003_align_chat_schema.py`
- `config/chat/migrations/0004_alter_conversation_options_alter_message_options.py`

These files are tracked in git history but missing from the current worktree. Django therefore only sees `chat.0001_initial` in this checkout, which can cause migration history drift between environments.

### Missing Production Security Settings

- No explicit `SECURE_*` settings
- `ALLOWED_HOSTS` is empty in source
- No CORS configuration
- No DRF throttling

### JWT Hardening Is Incomplete

- No refresh token rotation
- No blacklist app
- No logout/revocation path

### Redis Is Partial

- Redis is only used for Channels
- No cache/session/broker/rate-limit configuration exists

### Environment File Path Looks Wrong

- `load_dotenv(BASE_DIR.parent.parent / "ops" / ".env")` points to an `ops/` directory that is not present in this repository

### Deployment Support Is Incomplete

- No static/media settings beyond `STATIC_URL`
- No logging configuration
- No health checks
- No CI/CD configuration

### Code Quality Concerns

- Business logic is split across views, serializers, and consumer methods
- `ConversationSerializer` performs per-object lookups that can create N+1 queries
- User presence is updated directly from websocket connect/disconnect events
- `ChatConsumer.disconnect()` can mark a user offline even if another websocket for the same user remains connected

## Items That Look Intentional But Need Verification

- WebSocket token support via query string is implemented intentionally, but it is a security tradeoff
- `main.py` is a Daphne helper, but it is not wired into any documented production process

