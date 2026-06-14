# Known Issues

## Confirmed Issues

### Archive is local only

- Frontend files: `frontend/store/chatStore.ts`, `frontend/components/sidebar.tsx`

Archived conversations are stored only in client state and are not persisted to the backend.

### Message deletion is local only

- Frontend files: `frontend/store/chatStore.ts`, `frontend/components/chat-header.tsx`

Deleted messages are removed from the local store only. There is no backend delete endpoint.

### Block and report UI are not wired

- Frontend file: `frontend/components/chat-header.tsx`
- Backend files: `backend/config/chat/views.py`, `backend/config/chat/serializers.py`

The backend exposes block and report APIs, but the frontend does not call them.

### Logout is not real server-side revocation

- Frontend file: `frontend/lib/auth.ts`
- Backend files: `backend/config/users/views.py`, `backend/config/users/urls.py`

Logout only clears local storage. There is no server-side token revocation endpoint.

### No test coverage

- Backend tests: `backend/config/users/tests.py`, `backend/config/chat/tests.py`
- Frontend: no test files found

### Missing deployment hardening

- Backend files: `backend/config/config/settings.py`, `ops/docker-compose.yml`

There is no Dockerfile, no production settings, no health checks, and no logging configuration.

## Documentation Drift

- `backend/docs/ARCHITECTURE.md` claims there is no `ops/` directory, but `ops/docker-compose.yml` exists in this checkout.
- `backend/docs/API.md` now documents the paginated search response format.

## Orphaned / Unused Code

- `frontend/lib/mock-data.ts` is unused
- `frontend/app/signin/page.tsx` is a redirect shim rather than a standalone page
- Chat header menu actions are mostly non-functional UI affordances
