# Routing

| Route | File | Purpose | Status |
| --- | --- | --- | --- |
| `/` | `frontend/app/page.tsx` | Marketing-style landing page | Working |
| `/login` | `frontend/app/login/page.tsx` | Username/password login | Working |
| `/signin` | `frontend/app/signin/page.tsx` | Redirect shim to `/login` | Working |
| `/signup` | `frontend/app/signup/page.tsx` | Registration form | Working |
| `/chat` | `frontend/app/chat/page.tsx` | Main chat shell | Working |
| `/profile` | `frontend/app/profile/page.tsx` | Profile editor | Working |
| `/dashboard` | `frontend/app/dashboard/page.tsx` | Settings/dashboard shell | Partial |

## Notes

- Protected routing is enforced only by client-side session checks in the chat shell
- `/dashboard` and `/profile` reload authenticated data on mount
- `/signin` exists only as a compatibility redirect
