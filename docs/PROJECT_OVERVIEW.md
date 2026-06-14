# Project Overview

This repository contains a Django backend and a Next.js frontend for a direct-message chat product.

## Backend

The backend is a Django 6 + DRF + Channels application. It provides:

- JWT auth endpoints for register, login, and refresh
- Current-user profile endpoints
- User search
- Conversation and message APIs
- Block and report APIs
- A WebSocket chat consumer for live messages, typing, and read receipts

## Frontend

The frontend is a Next.js App Router application written in TypeScript. It provides:

- Landing, login, signup, chat, dashboard, profile, and signin redirect routes
- A real Axios API client with JWT storage in localStorage
- A WebSocket client for live chat
- Zustand state for user/session/chat state
- A theme provider and custom UI primitives

## What Is Working

- Authentication register/login/refresh flow is wired end to end
- Profile fetch and update are wired end to end
- Conversation list/create, message history, and WebSocket chat are wired end to end
- Read receipts and typing indicators are wired through the socket

## What Is Not Finished

- Logout and password reset are not implemented in the backend
- User search is implemented in the backend, but the frontend expects the wrong response shape
- Block/report endpoints exist in the backend but are not integrated into the frontend UI
- Message deletion and conversation archive are frontend-only state changes
- Tests, Dockerfile, production hardening, and observability are missing

## Current Assessment

- Frontend is partially complete
- Backend is partially complete
- Integration is partial and has one concrete contract bug
- Production readiness is not reached yet
