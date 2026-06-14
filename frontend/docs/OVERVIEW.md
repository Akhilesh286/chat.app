# Frontend Overview

## What This App Is

This is a Next.js App Router frontend for a direct-message chat product called Pulse Chat.

## Stack

- Next.js App Router
- React
- TypeScript
- Tailwind CSS
- Zustand
- Axios
- Framer Motion
- next-themes
- lucide-react

## Main Runtime Responsibilities

- Store and refresh JWT tokens in localStorage
- Fetch authenticated user/session data
- Render the chat shell and conversation sidebar
- Open a WebSocket per active conversation
- Send messages, typing events, and read receipts
- Update the profile page

## Route Set

- `/` landing page
- `/login`
- `/signin` redirect to `/login`
- `/signup`
- `/chat`
- `/profile`
- `/dashboard`

## Current State

- The app is functional for the main login/chat/profile path
- Several UI actions are placeholders or local-only
- User search now handles the backend paginated response format
