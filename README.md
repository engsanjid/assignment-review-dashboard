# Assignment & Review Dashboard

A role-based dashboard where students submit assignments and admins review them with feedback and status updates. Built for the Joineazy Frontend Developer Intern — Round 1 task.

**Live demo:** https://assignment-review-dashboard-md-sanjid-islams-projects.vercel.app/
**Demo video:** (link to be added)

## Features

### Student
- Mock login with name + role (session saved in localStorage), logout
- Submit an assignment (title, subject, description) with form validation
- See only own assignments with status: Pending / Reviewed / Approved / Needs Revision
- Read admin feedback, edit & resubmit after "Needs Revision"
- Search and filter by status, with status count cards

### Admin
- See all students' assignments, search and filter by status
- Open any assignment, write feedback, change its status
- Status overview cards (Pending / Reviewed / Approved / Needs Revision)

### General
- All data persists in localStorage — reload keeps everything
- Sample assignments seeded on first load (sign in as Student "Demo Student" to see them)
- Fully responsive, mobile-first (works at 360px), empty states included

## Tech Stack
- React (Vite)
- Tailwind CSS

## Run Locally
```bash
npm install
npm run dev
```

## Limitations
- Mock login only (no password, no real authentication)
- Data is stored in the browser's localStorage, so it is per-browser and not shared between devices
