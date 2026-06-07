# Database

## Database Backend

- Engine: `django.db.backends.postgresql`
- Connection fields: `POSTGRES_DB`, `POSTGRES_USER`, `POSTGRES_PASSWORD`
- Host is hardcoded to `localhost`
- Port is hardcoded to `5432`

## Migration Status

Observed via `manage.py showmigrations --list`:

- `users.0001_initial` applied
- `chat.0001_initial` applied
- Django contrib migrations applied

Observed via `manage.py makemigrations --check --dry-run`:

- No changes detected

Conclusion:

- Current model definitions are aligned with the migration files that are present on disk.
- The git index contains additional tracked chat migration files that are deleted in the current worktree:
  - `config/chat/migrations/0002_initial.py`
  - `config/chat/migrations/0003_align_chat_schema.py`
  - `config/chat/migrations/0004_alter_conversation_options_alter_message_options.py`
- Because those files are missing from the worktree, Django only discovers `chat.0001_initial` in this checkout.

## Models

### `users.User`

File:

- `config/users/models.py`

Purpose:

- Custom authentication user with profile and presence fields

Fields:

- Inherited `AbstractUser` fields: `username`, `email`, `password`, `is_active`, `is_staff`, etc.
- `avatar` - URLField, optional
- `bio` - TextField, optional
- `is_online` - BooleanField, default `False`
- `last_seen` - DateTimeField, optional

Constraints:

- Inherits standard `AbstractUser` uniqueness on `username`

Custom methods:

- None

### `chat.Conversation`

File:

- `config/chat/models.py`

Purpose:

- Stores a direct conversation between two users

Fields:

- `id` - UUID primary key
- `user1` - FK to user
- `user2` - FK to user
- `created_at` - auto timestamp

Relationships:

- Two foreign keys to `users.User`

Constraints:

- Unique pair constraint on `(user1, user2)`
- Ordering by `-created_at`

Custom methods:

- `clean()` prevents a user from starting a conversation with themselves
- `save()` sorts user IDs before saving to normalize the pair ordering

Notes:

- The uniqueness rule is enforced at the ORM level and by DB constraint, but only after save logic normalizes the order

### `chat.Message`

File:

- `config/chat/models.py`

Purpose:

- Stores chat messages inside a conversation

Fields:

- `conversation` - FK to `Conversation`
- `sender` - FK to user
- `content` - TextField
- `is_read` - BooleanField, default `False`
- `created_at` - auto timestamp

Relationships:

- Many messages per conversation
- Many messages per sender

Constraints:

- None beyond FK integrity
- Ordered by `created_at`

Custom methods:

- None

### `chat.Block`

File:

- `config/chat/models.py`

Purpose:

- Stores user-to-user blocks

Fields:

- `blocker` - FK to user
- `blocked` - FK to user

Constraints:

- Unique pair constraint on `(blocker, blocked)`

Custom methods:

- None

Notes:

- Self-block prevention is only enforced in serializer validation, not at the model/database level

### `chat.Report`

File:

- `config/chat/models.py`

Purpose:

- Stores message reports

Fields:

- `reporter` - FK to user
- `message` - FK to message
- `reason` - TextField
- `created_at` - auto timestamp

Constraints:

- None

Custom methods:

- None

## Database Design Observations

Strengths:

- Uses explicit foreign keys and constraints for core chat entities
- Conversation ordering is normalized to prevent duplicate pair variants

Weaknesses:

- No indexes declared for common query patterns like unread-message counts or latest-message lookups
- `Message.created_at` is not indexed even though it is heavily used for ordering
- `Block` and `Report` do not define any additional integrity rules beyond FK constraints
- Presence data is stored directly on the user model and updated from websocket connect/disconnect events

## Risks

- Bulk inserts or raw SQL can bypass `Conversation.save()` normalization
- Presence flags may become inaccurate if websocket disconnects are not clean
- No DB-level rule prevents self-blocking or duplicate report spam
- Missing tracked migration files can cause schema drift between environments if those migrations were previously applied elsewhere

