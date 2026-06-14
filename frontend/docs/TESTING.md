# Testing

## Current State

- No frontend test files were found
- No test runner scripts are configured
- No component, integration, or end-to-end tests are present

## Risk Areas

- Login and signup flows
- Search contract mismatch
- WebSocket reconnect and disconnect handling
- Profile update behavior
- Selection/delete/archive local state

## Minimum Suggested Coverage

- Login and signup happy paths
- Token refresh retry path
- Profile update
- Conversation selection and message rendering
- Search users response handling
- WebSocket message, typing, and read receipt flow
