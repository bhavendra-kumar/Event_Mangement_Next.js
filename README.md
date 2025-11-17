# Event Management (Next.js App Router demo)

This is a minimal Next.js 14 (App Router) demo for an Event Management application.

Quick start (PowerShell):

```powershell
cd C:\Users\bhave\OneDrive\Attachments\Desktop\event_mangement
npm install
npm run dev
```

Pages:
- `/` - Home
- `/about` - About
- `/events` - Static events list (loaded from `data/events.json`)
- `/events/[id]` - Dynamic event pages (pre-rendered)
- `/contact` - Client contact form that POSTs to `/api/contact`

Notes:
- Files are under the `app/` directory (Next.js App Router).
- The contact API route is `app/api/contact/route.ts` and returns a simple JSON response.
