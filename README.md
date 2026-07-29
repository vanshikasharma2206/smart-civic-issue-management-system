# Smart Public Problem Reporter

A production-ready MERN web application where citizens report civic issues and authorities manage resolution lifecycle.

## Tech Stack
- **Frontend:** React + Vite + Tailwind CSS + React Router + Axios + React Hot Toast
- **Backend:** Node.js + Express + MongoDB + Mongoose + JWT auth
- **Uploads:** Multer with Cloudinary support (and local fallback)

## Features
- JWT authentication with hashed passwords (`bcryptjs`)
- Role-based access control (`citizen`, `admin`)
- Complaint lifecycle: `pending -> in_progress -> resolved`
- Citizen complaint submission with image upload and image preview
- Citizen complaint tracking dashboard
- Authority dashboard with search, filters, pagination, update status, delete invalid complaints
- Polling-based real-time refresh
- Responsive Tailwind UI, loading states, error handling, toast notifications

## Project Structure

```txt
/client
  /src
    /components
    /pages
    /services
    /context
/server
  /controllers
  /routes
  /models
  /middleware
  /config
  /utils
```

## Setup

### 1) Backend

```bash
cd server
cp .env.example .env
npm install
npm run dev
```

### 2) Frontend

```bash
cd client
cp .env.example .env
npm install
npm run dev
```

### 3) Access
- Frontend: `http://localhost:5173`
- Backend: `http://localhost:5000`
- Health check: `GET http://localhost:5000/api/health`

## Environment Variables

### `server/.env`
See `server/.env.example`.

### `client/.env`
See `client/.env.example`.

## API Docs
Detailed API documentation available at `server/API_DOCS.md`.

## Default User Roles
- Register as `citizen` to submit and track complaints.
- Register as `admin` to access authority dashboard and manage all complaints.
