import express from "express";
import pool from "../db/pool.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM exercise_templates ORDER BY order_index",
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch exercises" });
  }
});

router.post("/sets", async (req, res) => {
  const { workout_id, template_id, set_number, reps, weight_kg } = req.body;
  try {
    const result = await pool.query(
      "INSERT INTO workout_sets (workout_id, template_id, set_number, reps, weight_kg) VALUES ($1, $2, $3, $4, $5) RETURNING *",
      [workout_id, template_id, set_number, reps, weight_kg],
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to save set" });
  }
});

router.get("/sets/:workout_id", async (req, res) => {
  const { workout_id } = req.params;
  try {
    const result = await pool.query(
      "SELECT ws.*, et.name, et.muscle_group FROM workout_sets ws JOIN exercise_templates et ON ws.template_id = et.id WHERE ws.workout_id = $1",
      [workout_id],
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch sets" });
  }
});

router.get("/history/:template_id", async (req, res) => {
  const { template_id } = req.params;
  try {
    const result = await pool.query(
      `SELECT 
        w.date,
        ROUND(AVG(ws.weight_kg)::numeric, 2) as avg_weight,
        MAX(ws.weight_kg) as max_weight
       FROM workout_sets ws
       JOIN workouts w ON ws.workout_id = w.id
       WHERE ws.template_id = $1
       GROUP BY w.date
       ORDER BY w.date ASC`,
      [template_id],
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch exercise history" });
  }
});

export default router;
