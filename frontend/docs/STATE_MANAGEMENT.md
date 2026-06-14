# State Management

## Zustand Store

File:

- `frontend/store/chatStore.ts`

### State

- `currentUser`
- `conversations`
- `activeConversationId`
- `messages`
- `typing`
- `archivedConversationIds`
- `loadingConversations`
- `loadingMessages`

### Actions

- `loadInitialData()`
- `setActiveConversation()`
- `receiveMessage()`
- `setTyping()`
- `updateProfile()`
- `upsertCurrentUser()`
- `startConversation()`
- `markMessageRead()`
- `resetSession()`
- `deleteMessage()`
- `archiveConversation()`
- `unarchiveConversation()`

## Session Storage

- `frontend/lib/auth.ts` stores access and refresh tokens in localStorage
- `hasSession()` is used for client-side gating

## Notes

- Archive and delete are local-only state operations
- `loadInitialData()` relies on both stored tokens and a successful profile fetch
- There is no persisted server-side UI state for theme, archive, or message deletion
