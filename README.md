# Mini CRM — live code-review task

A tiny offline-first internal CRM built with React + Vite + TypeScript.
It is intentionally small so it can be reviewed end-to-end in ~10 minutes.

## What this is

This project is a **live code-review exercise** for a Middle+/Senior
React PWA Developer interview. You are not expected to add new features.
Instead:

1. Read the code top-to-bottom.
2. Note things you would change, refactor, or flag in a PR.
3. Discuss them with the interviewer.

We're interested in your reasoning about:

- offline-first data flow
- IndexedDB / sync queue design
- Service Worker and PWA basics
- React performance and state management
- TypeScript hygiene
- error handling and UX

## Stack

- React 18 + Vite + TypeScript
- Dexie (IndexedDB wrapper)
- TanStack Query
- Service Worker + Web App Manifest
- Mock API (no backend) with random latency and ~10% failure rate

## Run

```bash
npm install
npm run dev
```

Open <http://localhost:5173>.

Try:

- creating and editing a customer
- toggling DevTools → Network → Offline, then saving
- coming back online and watching the sync queue drain

## Project layout

```
public/
  manifest.json
  service-worker.js
src/
  components/
    CustomerForm.tsx
    CustomerList.tsx
  hooks/
    useCustomers.ts
  api.ts
  App.tsx
  db.ts
  main.tsx
  styles.css
  syncQueue.ts
  types.ts
```
# ytc_interview
