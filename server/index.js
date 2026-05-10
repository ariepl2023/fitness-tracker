import express from "express";
import cors from "cors";
import session from "express-session";
import dotenv from "dotenv";
import passport from "./config/passport.js";
import authRouter from "./routes/auth.js";
import workoutsRouter from "./routes/workouts.js";
import weightsRouter from "./routes/weight.js";
import garminRouter from "./routes/garmin.js";
import exercisesRouter from "./routes/exercises.js";
import { isAuthenticated } from "./middleware/auth.js";

dotenv.config();

const app = express();

// Middleware
app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  }),
);
app.use(express.json());
app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: { maxAge: 7 * 24 * 60 * 60 * 1000 },
  }),
);

// Passport middleware
app.use(passport.initialize());
app.use(passport.session());

// Routes
app.use("/auth", authRouter);
app.use("/workouts", isAuthenticated, workoutsRouter);
app.use("/weights", isAuthenticated, weightsRouter);
app.use("/garmin", isAuthenticated, garminRouter);
app.use("/exercises", isAuthenticated, exercisesRouter);

// Test route
app.get("/", (req, res) => {
  res.send("Server is running!");
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
