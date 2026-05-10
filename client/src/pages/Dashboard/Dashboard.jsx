import React, { useState, useEffect } from "react";
import api from "../../api/axios";
import Card from "../../components/Card/Card";
import "./Dashboard.css";

function Dashboard() {
  const [lastWorkout, setLastWorkout] = useState(null);
  const [lastWeight, setLastWeight] = useState(null);
  const [caloriesBurned, setCaloriesBurned] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const workout = await api.get("/workouts");
        setLastWorkout(workout.data[0]);

        const weight = await api.get("/weights");
        setLastWeight(weight.data[0]);

        const calories = await api.get("/garmin/calories");
        setCaloriesBurned(calories.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchData();
  }, []);

  const convertToTime = (minutes) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}:${mins.toString().padStart(2, "0")}`;
  };

  const handleSync = async () => {
    try {
      await api.get("/garmin/sync");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="dashboard-container">
      <h1 className="dashboard-title">Dashboard</h1>
      <button className="sync-button" onClick={handleSync}>
        Sync Garmin
      </button>
      <div className="dashboard-cards">
        <Card
          title="Daily Calories"
          value={caloriesBurned ? caloriesBurned.calories_burned : "--"}
        />

        <Card
          title="Last weight"
          value={lastWeight ? lastWeight.weight_kg : "--"}
        />

        <Card
          title="Last Workout"
          value={lastWorkout ? lastWorkout.type : "--"}
          subtitle={
            lastWorkout ? convertToTime(lastWorkout.duration_minutes) : ""
          }
        />
      </div>
    </div>
  );
}

export default Dashboard;
