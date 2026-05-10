import express from "express";
import pool from "../db/pool.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM weight_logs ORDER BY date DESC LIMIT 1",
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch weights" });
  }
});

// Get all weight logs for chart
router.get("/all", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM weight_logs ORDER BY date ASC",
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch weight logs" });
  }
});

router.post("/", async (req, res) => {
  const { date, weight_kg } = req.body;
  try {
    const result = await pool.query(
      "INSERT INTO weight_logs (date, weight_kg) VALUES ($1, $2) RETURNING *",
      [date, weight_kg],
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to create weight log" });
  }
});

router.get("/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const result = await pool.query("SELECT * FROM weight_logs WHERE id= $1", [
      id,
    ]);

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Weight not found" });
    } else {
      return res.json(result.rows[0]);
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to find the weight log" });
  }
});

export default router;
