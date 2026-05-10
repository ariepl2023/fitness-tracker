import express from "express";
import pool from "../db/pool.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM workouts ORDER BY date DESC LIMIT 1",
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch workouts" });
  }
});

router.post("/", async (req, res) => {
  const { date, type, duration_minutes, notes, garmin_activity_id } = req.body;
  try {
    const result = await pool.query(
      "INSERT INTO workouts (date, type, duration_minutes, notes, garmin_activity_id) VALUES ($1, $2, $3, $4, $5) RETURNING *",
      [date, type, duration_minutes, notes, garmin_activity_id],
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to create workout" });
  }
});

// Check if garmin activity exists for a specific date
router.get("/check/:date", async (req, res) => {
  const { date } = req.params;
  try {
    const result = await pool.query(
      "SELECT * FROM garmin_activities WHERE date::date = $1",
      [date],
    );
    if (result.rows.length === 0) {
      return res.json({ found: false });
    }
    res.json({ found: true, activity: result.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to check activity" });
  }
});

router.get("/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const result = await pool.query("SELECT * FROM workouts WHERE id= $1", [
      id,
    ]);

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Workout not found" });
    } else {
      return res.json(result.rows[0]);
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to find the workout" });
  }
});

export default router;
