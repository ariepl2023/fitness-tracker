import { GarminConnect } from "garmin-connect";
import express from "express";
import pool from "../db/pool.js";
import dotenv from "dotenv";

dotenv.config();

const router = express.Router();

router.get("/sync", async (req, res) => {
  try {
    const client = new GarminConnect({
      username: process.env.GARMIN_EMAIL,
      password: process.env.GARMIN_PASSWORD,
    });

    await client.login();
    const activities = await client.getActivities(0, 10);
    await Promise.all(
      activities.map(async (activity) => {
        await pool.query(
          "INSERT INTO garmin_activities (date, calories_burned, steps, activity_type) VALUES ($1, $2, $3, $4)",
          [
            activity.startTimeLocal,
            activity.calories,
            activity.steps,
            activity.activityName,
          ],
        );
      }),
    );

    res.json({ message: "Garmin activities synced successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to sync Garmin" });
  }
});

router.get("/calories", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT calories_burned FROM garmin_activities WHERE date = CURRENT_DATE ",
    );

    if (result.rows.length === 0) {
      return res.json({ calories_burned: 0 });
    }

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
  }
});

export default router;
