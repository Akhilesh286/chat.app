# Components

## Chat Components

- `chat-shell.tsx` owns the main two-pane chat layout and websocket lifecycle
- `sidebar.tsx` lists conversations and handles archive filtering
- `conversation-item.tsx` renders a single conversation preview
- `chat-header.tsx` renders the active conversation header and menu actions
- `message-list.tsx` renders message history and typing state
- `message-bubble.tsx` renders a single message bubble
- `chat-input.tsx` renders the composer
- `user-search.tsx` searches people and starts new conversations

## Profile and Shell Components

- `profile-form.tsx` edits username, email, avatar URL, and bio
- `theme-toggle.tsx` switches light/dark mode
- `logo.tsx` renders the brand mark
- `avatar.tsx` renders either an image or initials fallback

## UI Primitives

- `button.tsx`
- `card.tsx`
- `input.tsx`
- `textarea.tsx`
- `badge.tsx`
- `skeleton.tsx`

## Notes

- Several menu actions in `chat-header.tsx` are UI-only and do not call APIs
- `mock-data.ts` is not used by the live component tree
