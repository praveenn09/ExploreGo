# ExploreGo — Smart Mobility & AI Travel Platform

ExploreGo combines **on-demand ride booking**, **real-time captain dispatch**, and an **AI travel planner & assistant** into a single full-stack web application.

---

## Demo Credentials

Use these credentials to test the Traveler and Captain portals *(if using a fresh database, register these accounts once via `/signup` and `/captain-signup`)*:

### Traveler (User) — `/login`
| Field | Value |
|---|---|
| **Email** | `user@gmail.com` |
| **Password** | `123456` |

### Captain (Driver) — `/captain-login`
| Field | Value |
|---|---|
| **Email** | `captainn@gmail.com` |
| **Password** | `123456` |

---

## Features

- **Traveler Journey Hub (`/journey-hub`)**: Unified entry point for booking a ride or launching the AI Travel Planner.
- **Smart Ride Booking (`/home` & `/riding`)**:
  - Pickup and destination autocomplete with Google Places API and automatic **OpenStreetMap Nominatim** fallback.
  - Fare calculation across **Explore Sedan**, **Swift Moto**, and **City Tuk** using Google Routes API with **OSRM** fallback.
  - Real-time Socket.IO ride dispatch, 6-digit OTP verification, and live map tracking (Google Maps with automatic OpenStreetMap fallback).
- **Captain Console (`/captain-home` & `/captain-riding`)**:
  - Real-time geolocation broadcasting and incoming ride alerts over Socket.IO.
  - OTP start verification and trip settlement flow.
- **ExploreGo AI Travel (`/ai-travel` & `/place-details`)**:
  - Personalized spot recommendations by city, radius (`10–100 km`), categories, and travel style powered by Groq (`openai/gpt-oss-20b` with fallback).
  - Interactive travel Q&A chatbot and one-click **"Dispatch Ride Here"** handoff into ride booking.

---

## Tech Stack

- **Frontend:** React 19, Vite, Tailwind CSS, React Router, GSAP, Socket.IO Client, Axios, `@react-google-maps/api`
- **Backend:** Node.js, Express 5, MongoDB & Mongoose, Socket.IO, JWT, bcrypt, `express-validator`, `groq-sdk`

---

## Local Setup

### 1. Backend
```powershell
cd Backend
npm install
copy .env.example .env
# Fill in DB_CONNECT, JWT_SECRET, GROQ_API_KEY, GROQ_MODEL, and optional GOOGLE_MAPS_API
npm start
```

### 2. Frontend
```powershell
cd Frontend
npm install
copy .env.example .env
# Set VITE_BASE_URL=http://localhost:4000 (and optional VITE_GOOGLE_MAPS_API_KEY)
npm run dev
```

---

## Deployment

- **Backend (`Backend/`):** Deployed on **Render** (`npm install` / `npm start`) connected to **MongoDB Atlas**.
- **Frontend (`Frontend/`):** Deployed on **Vercel** (`npm run build`, output `dist`, SPA rewrites configured in `Frontend/vercel.json`) with `VITE_BASE_URL` pointing to the live backend URL.
