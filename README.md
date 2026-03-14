# Blood Connector — Frontend

A React + Vite frontend for the Emergency Blood Connector platform.

## Tech Stack
- **React 18** with functional components & hooks
- **React Router v6** for client-side routing
- **Axios** for API calls with JWT interceptors
- **Vite** as the build tool
- Custom CSS with design tokens (no CSS framework)

## Design System
- **Fonts**: Playfair Display (headings) + DM Sans (body)
- **Palette**: Deep crimson (`#c8102e`), parchment, and ink
- **Aesthetic**: Editorial / medical — refined, high-contrast, trustworthy

## Pages & Routes

| Route | Page | Auth |
|-------|------|------|
| `/` | Home | Public |
| `/login` | Login | Public |
| `/register-donor` | Register as Donor (2-step) | Public |
| `/search` | Search Blood Donors | Public |
| `/requests/open` | Open Blood Requests | Public |
| `/request-blood` | Post a Blood Request | 🔒 Auth |
| `/dashboard` | User Dashboard | 🔒 Auth |
| `/admin` | Admin Panel | 🔒 Admin |

## Quick Start

```bash
cd frontend
npm install
npm run dev
```

App runs at: `http://localhost:5173`

Backend must be running at `http://localhost:8080` (proxied via Vite config).

## Project Structure

```
src/
├── components/    Navbar, Footer, BloodCard, Notification
├── pages/         Home, Login, RegisterDonor, SearchBlood,
│                  RequestBlood, Dashboard, AdminPanel, OpenRequests
├── services/      api.js (axios), authService, donorService, requestService
├── context/       AuthContext (JWT + user state)
└── routes/        AppRoutes with RequireAuth & RequireAdmin guards
```

## Key Features

- **JWT Auth** — Token stored in localStorage, auto-attached to all API calls
- **Protected Routes** — Auth and Admin guards using React Router
- **2-step Donor Registration** — Creates user account then donor profile
- **Donor Search** — Filter by blood group, city, state with contact modal
- **Request Board** — Live open requests with urgency color coding
- **Dashboard** — Manage your requests + toggle donor availability
- **Admin Panel** — Stats dashboard + manage users, donors, requests
- **Notifications** — Toast system with auto-dismiss
- **Fully Responsive** — Mobile-friendly layouts throughout
