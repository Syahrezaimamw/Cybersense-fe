# CyberSense Frontend

React and Vite frontend for CyberSense. The backend API is the source of truth
for assessment questions, assessment results and history, profile data, and URL
check records. Start the backend and configure its database connection before
using these features.

The frontend API defaults to `http://localhost:3000/api`; set `VITE_API_URL` in
the frontend environment when the API is hosted elsewhere.

Users and administrators share the `/login` form. After authentication, users
with the `admin` database role are routed to `/admin/overview`; other users
continue to `/dashboard`. Admin account management, assessment questions,
recommendations, overview metrics, and audit history are served by protected
backend endpoints.

All application routes are declared in `src/App.jsx`. Authenticated user and
admin pages share `src/layouts/DashboardLayout.jsx`; its navigation and profile
destination are selected from the current user's role.

## Run locally

```bash
npm install
npm run dev
```

Assessment answers are kept in page state until submission and then saved to
the backend. The browser only retains authentication tokens so it can make
authenticated API requests.
