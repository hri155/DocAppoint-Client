# DocAppoint

Doctor Appointment Booking System — Category A9 (CAT_08)

**Author:** Hridi (hridibaishya@gmail.com)

- **Live URL:** https://docappoint-client-dusky.vercel.app
- **API URL:** https://docappoint-server-flax.vercel.app
- **Client GitHub:** https://github.com/hri155/DocAppoint-Client
- **Server GitHub:** https://github.com/hri155/DocAppoint-Server

## Features

- JWT-based authentication with email/password and Google social login (private routes survive page reloads).
- Browse all doctors and search them by name, with sorting by fee and rating.
- Book, update, and delete appointments with instant UI updates and toast notifications.
- Personal dashboard with My Bookings and profile management (update name & photo).
- Doctor reviews & ratings, dark/light theme toggle, SEO metadata on every page, loading spinners, and a custom 404 — fully responsive across mobile, tablet, and desktop.

## Demo Account

- **Email:** test+123467@gmail.com
- **Password:** 12345678Aa@

## Tech Stack

React 18, Vite, React Router, Tailwind CSS, Axios, React Hot Toast, Swiper, React Helmet Async.

## Run Locally

### Client

```bash
cd client
npm install
cp .env.example .env        # set VITE_API_URL to your API URL
npm run dev                 # http://localhost:5173
```

`client/.env`:

```
VITE_API_URL=http://localhost:5000/api
VITE_GOOGLE_CLIENT_ID=your-google-client-id   # optional
```

### Server

```bash
cd server
npm install
cp .env.example .env        # set MONGODB_URI, JWT_SECRET, etc.
npm run seed                # loads doctors + demo user
npm run dev                 # http://localhost:5000
```

`server/.env`:

```
PORT=5000
MONGODB_URI=your-mongodb-atlas-uri/docappoint
JWT_SECRET=your-random-secret-min-32-chars
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
```
