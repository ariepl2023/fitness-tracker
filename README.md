# Fitness Tracker

A full-stack fitness tracking app for logging workouts, tracking weight progress, and syncing activities from Garmin.

## Features

- User authentication (register / login / logout)
- Log and view workouts with sets, reps, and weights
- Track body weight over time with a chart
- Sync activities from Garmin Connect
- Exercise history per muscle group

## Tech Stack

**Backend:** Node.js, Express, PostgreSQL, Passport.js, bcrypt  
**Frontend:** React, Recharts, Axios, React Router

## Getting Started

### Prerequisites

- Node.js
- PostgreSQL

### Setup

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/fitness-tracker.git
   cd fitness-tracker
   ```

2. Install server dependencies:
   ```bash
   cd server
   npm install
   ```

3. Install client dependencies:
   ```bash
   cd ../client
   npm install
   ```

4. Create the `.env` file inside the `server` folder based on `.env.example`:
   ```bash
   cp server/.env.example server/.env
   ```
   Fill in your values.

5. Set up the database:
   ```bash
   psql -U postgres -d fitness_tracker -f server/db/schema.sql
   ```

### Running the App

Start the server:
```bash
cd server
npm start
```

Start the client:
```bash
cd client
npm start
```

The app will be available at `http://localhost:3000`.
