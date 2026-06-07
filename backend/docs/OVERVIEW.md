# Project Overview

## What This Backend Is

This repository is a Django 6.0.4 backend for a chat application. It exposes:

- JWT-based authentication endpoints
- User profile and user search endpoints
- Conversation, message, block, and report endpoints
- A Channels/WebSocket chat consumer for live messaging, typing indicators, and read receipts

## Core Stack

- Django 6.0.4
- Django REST Framework 3.17.1
- djangorestframework-simplejwt 5.5.1
- Django Channels 4.3.2
- channels-redis 4.3.0
- PostgreSQL backend
- Redis channel layer

## Project Layout

- `config/config/settings.py` - Django settings
- `config/config/urls.py` - root URL routing
- `config/config/asgi.py` - ASGI entrypoint and websocket routing
- `config/users/` - user/auth API and custom user model
- `config/chat/` - conversation, messaging, block, report, and websocket chat logic

## High-Level Status

- Core authentication: implemented
- User profile APIs: implemented
- REST chat APIs: implemented
- WebSocket chat: implemented
- Tests: not implemented
- Docker / compose files: not present in this repository
- Production hardening: incomplete

## How Requests Are Routed

- `/admin/` - Django admin
- `/api/auth/` - login, register, token refresh
- `/api/users/` - current user profile and user search
- `/api/` - chat REST endpoints
- `ws/chat/<conversation_id>/` - WebSocket chat consumer

## Main Gaps

- No test suite
- No CORS configuration
- No explicit DRF throttling or rate limiting
- No JWT refresh rotation or blacklist app
- No Docker/Compose infrastructure in-repo
- No static/media/production logging configuration

