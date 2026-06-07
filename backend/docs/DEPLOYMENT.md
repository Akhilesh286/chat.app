# Deployment

## Current State

This repository contains application code only. It does not include:

- `Dockerfile`
- `docker-compose.yml`
- Kubernetes manifests
- CI/CD pipeline files
- deployment scripts

## Entrypoints

- Django management entrypoint: `config/manage.py`
- WSGI entrypoint: `config/config/wsgi.py`
- ASGI entrypoint: `config/config/asgi.py`
- Optional Daphne runner: `main.py`

## Environment

Observed runtime inputs:

- `SECRET_KEY`
- `DEBUG`
- `POSTGRES_DB`
- `POSTGRES_USER`
- `POSTGRES_PASSWORD`

## Static and Media

Observed:

- `STATIC_URL = 'static/'`

Missing:

- `STATIC_ROOT`
- `MEDIA_URL`
- `MEDIA_ROOT`
- storage backend configuration

## Logging

Observed:

- No custom logging configuration in `settings.py`

Missing:

- Structured logging
- Error reporting
- Request logging
- WebSocket logging policy

## Health Checks

Observed:

- No health check endpoint in code

Missing:

- HTTP readiness/liveness endpoint
- Redis health check
- PostgreSQL health check

## Production Readiness

Assessment:

- Not production ready yet

Reasons:

- `DEBUG` defaults from environment and `ALLOWED_HOSTS` is empty
- No explicit security hardening settings
- No container/deploy files in repo
- No static/media handling
- No logging or health checks
- No automated tests

## Recommended Deployment Shape

- PostgreSQL service
- Redis service
- Django ASGI app served by Daphne or another ASGI server
- Reverse proxy in front of Django
- Proper environment file or secret manager

