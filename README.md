# CareSlot - Medical Booking App

A small medical appointment booking app built as my first complete React project.
One patient can browse doctors, book an appointment, reschedule it, or cancel it.

## Features
- Doctors list from a REST API with debounced name search, specialty filter, sorting, favorites-only filter and pagination
- Doctor details page (`/doctors/:id`)
- Book / reschedule appointment form (React Hook Form + validation)
- My Appointments: read, edit (reschedule), delete with confirmation
- Profile page (React Hook Form) that pre-fills the booking form
- Loading skeletons, error messages with retry, empty states, toast feedback
- 404 page, lazy loaded routes, dark/light theme, favorites saved in localStorage
- Responsive layout (Bootstrap 5)

## Technologies
React 18, Vite, React Router (data mode, `createBrowserRouter`), Zustand (with persist), Axios,
React Hook Form, react-hot-toast, Bootstrap 5, json-server.

## Run it
```bash
npm install
npm run dev:all     # starts json-server on :3001 and the app on :5173
```
Or in two terminals: `npm run api` and `npm run dev`.

Copy `.env.example` to `.env` if you need a different API URL (`VITE_API_URL`).

## Build
```bash
npm run build
```

## Deployment note
json-server only runs locally. To make a live deployment work, host `db.json` on a public
json-server (for example on Render) and set `VITE_API_URL` on Vercel/Netlify.
`vercel.json` and `public/_redirects` are included so page refresh works on those hosts.

## Screenshots
_Add screenshots and the deployed link here._
