# Feature Matrix

Status legend:

- `✅ Working` = implemented and wired end to end
- `🟡 Partial` = present but incomplete, frontend-only, backend-only, or contract-mismatched
- `🔴 Missing` = no meaningful implementation found

| Feature | Frontend | Backend | Integrated | Status |
| --- | --- | --- | --- | --- |
| Registration | Yes | Yes | Yes | ✅ Working |
| Login | Yes | Yes | Yes | ✅ Working |
| Token refresh | Yes | Yes | Yes | ✅ Working |
| Logout | Partial UI only | No | No | 🟡 Partial |
| Password reset | UI placeholder only | No | No | 🔴 Missing |
| Protected routes | Client redirect based on localStorage | Permission-protected APIs | Partial | 🟡 Partial |
| Current user profile | Yes | Yes | Yes | ✅ Working |
| Profile update | Yes | Yes | Yes | ✅ Working |
| User search | Yes | Yes | Yes | ✅ Working |
| Conversation list | Yes | Yes | Yes | ✅ Working |
| Create conversation | Yes | Yes | Yes | ✅ Working |
| Message history | Yes | Yes | Yes | ✅ Working |
| Real-time messaging | Yes | Yes | Yes | ✅ Working |
| Typing indicators | Yes | Yes | Yes | ✅ Working |
| Read receipts | Yes | Yes | Yes | ✅ Working |
| Presence/online status | Yes | Yes | Yes | ✅ Working |
| Block user | UI only | Yes | No | 🟡 Partial |
| Unblock user | No | Yes | No | 🟡 Partial |
| Report user/message | UI only | Yes | No | 🟡 Partial |
| Delete messages | Local state only | No | No | 🟡 Partial |
| Archive conversations | Local state only | No | No | 🟡 Partial |
| Notifications | Menu placeholder only | No | No | 🔴 Missing |
| Theme toggle | Yes | No backend needed | N/A | ✅ Working |
| Dashboard/settings page | Yes | No backend dependency | N/A | 🟡 Partial |
| Admin features | No | Django admin only | No | 🟡 Partial |
| Bookmarks | No | No | No | 🔴 Missing |
| Comments | No | No | No | 🔴 Missing |
| Followers | No | No | No | 🔴 Missing |
| Analytics | No | No | No | 🔴 Missing |
| File uploads | No | No | No | 🔴 Missing |
| Testing | No | No | No | 🔴 Missing |
| Deployment files | No frontend runtime dependency | Partial ops compose only | No | 🟡 Partial |

## Notes

- The backend does expose `/api/blocks/` and `/api/reports/`, but the frontend does not call them.
- The frontend has visible actions for block, report, archive, and delete, but only archive/delete mutate local client state.
- The backend user search endpoint is paginated, and the frontend now reads `results` from the response.
