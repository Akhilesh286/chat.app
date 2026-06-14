# Development

## Scripts

- `npm run dev`
- `npm run build`
- `npm run start`
- `npm run lint`

## Important Environment Variables

- `NEXT_PUBLIC_API_BASE_URL`
- `NEXT_PUBLIC_WS_BASE_URL`

## Local Dependencies

- Next.js app expects backend at `http://localhost:8000` by default
- WebSocket endpoint also assumes port `8000` by default

## Notes

- `frontend/lib/mock-data.ts` is present but not used by the live app
- `signin` is just a redirect to `login`
- `dashboard` and `profile` both bootstrap store data on mount
