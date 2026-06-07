# Testing

## Current Test Status

Observed files:

- `config/users/tests.py`
- `config/chat/tests.py`

Observed content:

- Both files only contain the default placeholder comment

Observed execution:

- `manage.py test` reports `Found 0 test(s).`

## What Exists

- No unit tests
- No integration tests
- No API tests
- No websocket tests

## What Is Missing

Critical gaps:

- Authentication flows
- User profile update behavior
- Conversation creation and uniqueness
- Message pagination
- Block creation/deletion
- Report creation
- WebSocket connect/send/read/typing flows
- Presence updates
- Permission and access-control cases

## Suggested Minimum Coverage

Add tests for:

- Register/login/refresh
- `/api/users/me/`
- `/api/users/search/`
- Conversation list/create
- Message listing with authorization checks
- Block/report validation rules
- WebSocket auth and conversation membership
- Blocked-user websocket messaging rejection

## Coverage Assessment

- Coverage: effectively 0%
- Test infrastructure: absent
- Regression risk: high

