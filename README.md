# TDD Kata: Event Ticket Booking System

A full-stack event ticket booking platform built with Node.js/TypeScript, Express, MongoDB, and React. Users can browse events, book tickets, and manage their bookings. Admins can create, update, and delete events.

---

## Table of Contents

- [Project Overview](#project-overview)
- [Tech Stack](#tech-stack)
- [Features](#features)
- [Project Structure](#project-structure)
- [Local Setup & Running](#local-setup--running)
- [API Reference](#api-reference)
- [Screenshots](#screenshots)
- [My AI Usage](#my-ai-usage)

---

## Project Overview

This project is a RESTful full-stack application that allows users to:
- Register and log in securely using JWT-based authentication
- Browse and search upcoming events by name, venue, category, date range, or price range
- Book tickets for events (seats decrease atomically using MongoDB transactions)
- View and cancel their own bookings
- Admins can add, update, delete events and add seats

---

## Tech Stack

**Backend**
- Node.js with TypeScript
- Express.js v5
- MongoDB with Mongoose
- JWT (jsonwebtoken) for authentication
- bcryptjs for password hashing
- Zod for request validation
- cookie-parser for HTTP-only cookie handling

**Frontend**
- React 19 (Vite)
- React Router DOM v7
- Axios
- Tailwind CSS v4
- Modern Routing
- App.jsx only for Application Layout
- main.jsx only for Client Routing

---

## Features

- User registration and login with JWT stored in HTTP-only cookies
- Role-based access control (user / admin)
- Event listing, search, and filtering
- Atomic ticket booking using MongoDB transactions (ACID compliant)
- Booking cancellation with seat restoration
- Admin: add/update/delete events, add seats
- Responsive UI with Tailwind CSS

---

## Project Structure

```
TDD Kata/
├── backend/
│   ├── src/
│   │   ├── config/         # MongoDB connection
│   │   ├── controllers/    # Route handlers
│   │   ├── middlewares/    # Auth & admin guards
│   │   ├── models/         # Mongoose schemas
│   │   ├── routes/         # Express routers
│   │   ├── validations/    # Zod schemas
│   │   ├── app.ts
│   │   └── server.ts
│   ├── .env
│   ├── package.json
│   └── tsconfig.json
└── frontend/
    ├── src/
    │   ├── pages/          # Login, Signup, Home, EventDetail, Bookings
    │   ├── api.js          # Axios instance
    │   ├── App.jsx
    │   └── main.jsx
    ├── vite.config.js
    └── package.json
```

---

## Local Setup & Running

### Prerequisites
- Node.js v18+
- A MongoDB Atlas cluster (or local MongoDB instance)

### 1. Clone the repository

```bash
git clone https://github.com/AjmalGit25/Event-Booking-System.git
cd "TDD Kata"
```

### 2. Backend setup

```bash
cd backend
npm install
```

Create a `.env` file in the `backend/` directory:

```env
PORT=8000
CLIENT_URL=http://localhost:5173
MONGO_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/<dbname>
JWT_SECRET=your_jwt_secret
NODE_ENV=development
```

Start the backend dev server:

```bash
npm run dev
```

The server runs at `http://localhost:8000`.

### 3. Frontend setup

```bash
cd frontend
npm install
npm run dev
```

The frontend runs at `http://localhost:5173`. API requests are proxied to `http://localhost:8000` via Vite's dev proxy.

---

## API Reference

### Auth

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/api/users/register` | Public | Register a new user |
| POST | `/api/users/login` | Public | Login and receive JWT cookie |
| POST | `/api/users/logout` | Protected | Clear JWT cookie |

### Events

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/events` | Protected | List all events |
| GET | `/api/events/search` | Protected | Search/filter events |
| POST | `/api/events` | Admin | Create a new event |
| PUT | `/api/events/:eventId` | Admin | Update an event |
| DELETE | `/api/events/:eventId` | Admin | Delete an event |

### Bookings

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/api/events/:eventId/book` | Protected | Book tickets `{ tickets: 2 }` |
| GET | `/api/events/me` | Protected | Get logged-in user's bookings |
| POST | `/api/events/:eventId/cancel` | Protected | Cancel a booking |
| POST | `/api/events/:eventId/add-seats` | Admin | Add seats `{ additionalSeats: 50 }` |

---

## Screenshots

> ...

---

## My AI Usage

### Tools Used

- **Amazon Q Developer** (via AWS IDE plugin) — primary AI tool used throughout this project

### How I Used It

- **Debugging TypeScript errors** — used Amazon Q to fix type narrowing issues in `booking.controller.ts`, such as the `never` type error on `failure.message` after an async transaction callback, and the discriminated union issue in `cancelEvent`.
- **Frontend scaffolding** — asked Amazon Q to read the backend routes, models, and controllers, then generate all frontend pages (Login, Signup, Home, EventDetail, Bookings) consistent with the actual API shape and data models.
- **API integration** — used Amazon Q to migrate all pages from a custom fetch-based `api.js` to an Axios instance, updating imports and response handling (`res.data`) across all files in one pass.
- **Troubleshooting** — used Amazon Q to diagnose a `ERR_CONNECTION_REFUSED` error, which turned out to be a mismatched port between the Vite proxy config (`3000`) and the actual backend port (`8000` from `.env`).
- **README generation** — used Amazon Q to generate this README based on the project brief and actual codebase structure.

### Reflection

Amazon Q significantly accelerated the development workflow, particularly for cross-cutting changes like migrating the API layer and fixing TypeScript type errors that would have taken longer to trace manually. It was most effective when given full context — reading multiple files at once before generating code meant the output matched the actual data shapes and route structures rather than producing generic boilerplate. The key discipline was reviewing every suggestion before applying it, since AI-generated code occasionally needed small corrections (e.g., port numbers, route prefixes). Overall it acted as a fast, context-aware pair programmer rather than a replacement for understanding the codebase.
