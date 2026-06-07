# Developer Setup

This repository is a Django 6 backend with PostgreSQL and Redis dependencies, but it does not include Docker or Compose files. The setup below matches the current codebase state.

## Local Setup

### 1. Use Python 3.12

- The project declares `requires-python = ">=3.12"` in [pyproject.toml](/home/shared/projects/chatapp/backend/pyproject.toml).
- The repository also contains [`.python-version`](/home/shared/projects/chatapp/backend/.python-version) set to `3.12`.

### 2. Install dependencies

The repository includes [`uv.lock`](/home/shared/projects/chatapp/backend/uv.lock), so the intended workflow is:

```bash
uv sync
```

If you are using a pre-existing virtual environment, make sure it has the dependencies from [pyproject.toml](/home/shared/projects/chatapp/backend/pyproject.toml):

- `channels`
- `channels-redis`
- `daphne`
- `django`
- `djangorestframework`
- `djangorestframework-simplejwt`
- `psycopg2-binary`
- `python-dotenv`

### 3. Provide environment variables

The app reads these variables in [config/config/settings.py](/home/shared/projects/chatapp/backend/config/config/settings.py):

- `SECRET_KEY`
- `DEBUG`
- `POSTGRES_DB`
- `POSTGRES_USER`
- `POSTGRES_PASSWORD`

The settings file also attempts to load an env file from:

- `ops/.env` relative to the repository root

That `ops/` directory is not present in this repository, so you must create the env file yourself or export the variables in your shell.

### 4. Run migrations

```bash
uv run python config/manage.py migrate
```

### 5. Start the server

For the standard Django dev server:

```bash
uv run python config/manage.py runserver
```

For the Daphne ASGI entrypoint used by [main.py](/home/shared/projects/chatapp/backend/main.py):

```bash
uv run python main.py
```

## PostgreSQL Setup

The backend uses PostgreSQL through Django's `django.db.backends.postgresql` engine in [config/config/settings.py](/home/shared/projects/chatapp/backend/config/config/settings.py).

Expected connection values:

- Database name: `POSTGRES_DB`
- User: `POSTGRES_USER`
- Password: `POSTGRES_PASSWORD`
- Host: `localhost`
- Port: `5432`

Minimum local PostgreSQL steps:

1. Start PostgreSQL on `localhost:5432`.
2. Create the database named by `POSTGRES_DB`.
3. Create the user named by `POSTGRES_USER`.
4. Grant that user privileges on the database.

Example shell flow:

```bash
createdb "$POSTGRES_DB"
createuser "$POSTGRES_USER"
```

Use your own database administration workflow for the password and privilege assignment.

## Redis Setup

Redis is required for Channels websocket traffic via [config/config/settings.py](/home/shared/projects/chatapp/backend/config/config/settings.py) and [config/chat/consumers.py](/home/shared/projects/chatapp/backend/config/chat/consumers.py).

Current configuration expects:

- Host: `127.0.0.1`
- Port: `6379`

Minimum local Redis steps:

1. Start Redis on `127.0.0.1:6379`.
2. Verify it is reachable before starting Django.

If Redis is not running, websocket connections will fail.

## Docker Setup

There is no committed Dockerfile or Compose file in this repository.

Current status:

- Docker setup is not available from source control
- PostgreSQL and Redis are expected to be provided externally

If you later add container support, the backend will need at minimum:

- A Django ASGI container
- A PostgreSQL container
- A Redis container
- Correct network hostnames in settings

## Running Tests

The repository currently has no test cases, but the command is:

```bash
uv run python config/manage.py test
```

Current result in this checkout:

- `Found 0 test(s).`

## Common Troubleshooting

### `django.core.exceptions.ImproperlyConfigured` or database connection errors

Check:

- `POSTGRES_DB`
- `POSTGRES_USER`
- `POSTGRES_PASSWORD`
- PostgreSQL is running on `localhost:5432`

### WebSocket connections fail immediately

Check:

- Redis is running on `127.0.0.1:6379`
- JWT token is being sent in the `Authorization` header or `?token=...`

### `manage.py check` passes but functionality still fails

This repository can pass Django system checks while still having missing features:

- no tests
- incomplete security hardening
- missing Docker/Compose files
- missing production deployment settings

### Migration history looks inconsistent

The following tracked chat migration files are missing from the current worktree:

- `config/chat/migrations/0002_initial.py`
- `config/chat/migrations/0003_align_chat_schema.py`
- `config/chat/migrations/0004_alter_conversation_options_alter_message_options.py`

If they were applied in another environment, keep migration history aligned before deploying.

