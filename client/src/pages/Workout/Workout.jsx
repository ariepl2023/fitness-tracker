import React, { useState, useEffect } from "react";
import api from "../../api/axios";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import "./Workout.css";

function Workout() {
  const [date, setDate] = useState("");
  const [type, setType] = useState("");
  const [time, setTime] = useState("");
  const [note, setNote] = useState("");
  const [success, setSuccess] = useState(false);
  const [garminActivity, setGarminActivity] = useState(null);
  const [exercises, setExercises] = useState([]);
  const [muscleGroup, setMuscleGroup] = useState("");
  const [selectedExercise, setSelectedExercise] = useState("");
  const [exerciseHistory, setExerciseHistory] = useState([]);
  const [setsData, setSetsData] = useState({});

  const filteredExercises = exercises.filter(
    (ex) => ex.muscle_group === muscleGroup,
  );

  useEffect(() => {
    const fetchExercises = async () => {
      try {
        const result = await api.get("/exercises");
        setExercises(result.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchExercises();
  }, []);

  const fetchExerciseHistory = async (templateId) => {
    try {
      const result = await api.get(`/exercises/history/${templateId}`);
      setExerciseHistory(result.data);
    } catch (err) {
      console.error(err);
    }
  };

  const saveTraining = async () => {
    const convertToMinutes = (timeString) => {
      const [hours, minutes] = timeString.split(":");
      return parseInt(hours) * 60 + parseInt(minutes);
    };
    if (!date || !type || !time) {
      alert("Please fill in all fields!");
      return;
    }

    try {
      const workoutResult = await api.post("/workouts", {
        date: date,
        type: garminActivity ? garminActivity.activity_type : type,
        duration_minutes: convertToMinutes(time),
        notes: note,
        garmin_activity_id: garminActivity ? garminActivity.id : null,
      });

      const workoutId = workoutResult.data.id;

      await Promise.all(
        Object.entries(setsData).map(([templateId, data]) =>
          api.post("/exercises/sets", {
            workout_id: workoutId,
            template_id: templateId,
            set_number: data.sets,
            reps: data.reps,
            weight_kg: data.weight,
          }),
        ),
      );

      setSuccess(true);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSetChange = (templateId, field, value) => {
    setSetsData((prev) => ({
      ...prev,
      [templateId]: {
        ...prev[templateId],
        [field]: value,
      },
    }));
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "2-digit",
      year: "2-digit",
    });
  };

  const formattedHistory = exerciseHistory.map((entry) => ({
    ...entry,
    date: formatDate(entry.date),
  }));

  const checkGarminActivity = async (selectedDate) => {
    try {
      const result = await api.get(`/workouts/check/${selectedDate}`);
      if (result.data.found) {
        setGarminActivity(result.data.activity);
      } else {
        setGarminActivity(null);
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="workout-container">
      <h1 className="workout-title">Log Workout</h1>
      <div className="workout-form">
        <input
          className="workout-input"
          type="date"
          value={date}
          onChange={(e) => {
            setDate(e.target.value);
            checkGarminActivity(e.target.value);
          }}
        />
        {garminActivity && (
          <div className="garmin-found">
            <p>✅ Found Garmin activity for this day!</p>
            <p>🔥 Calories: {garminActivity.calories_burned}</p>
            <p>👟 Steps: {garminActivity.steps}</p>
          </div>
        )}
        <select
          className="workout-select"
          value={type}
          onChange={(e) => setType(e.target.value)}
        >
          <option value="">Select training type</option>
          <option value="strength">Strength</option>
          <option value="running">Running</option>
          <option value="surf">Surf</option>
          <option value="other">Other</option>
        </select>
        {type === "other" && (
          <input
            className="workout-input"
            type="text"
            placeholder="Enter training type"
            onChange={(e) => setType(e.target.value)}
          />
        )}
        {type === "strength" && (
          <select
            value={muscleGroup}
            onChange={(e) => setMuscleGroup(e.target.value)}
            className="workout-select"
          >
            <option value="">Select muscle group</option>
            <option value="Chest & Triceps">Chest & Triceps</option>
            <option value="Back & Biceps">Back & Biceps</option>
            <option value="Legs">Legs</option>
          </select>
        )}
        {muscleGroup &&
          filteredExercises.map((exercise) => (
            <div key={exercise.id} className="exercise-card">
              <h3 className="exercise-name">{exercise.name}</h3>
              <div className="exercise-inputs">
                <input
                  className="workout-input"
                  type="number"
                  placeholder="Sets"
                  onChange={(e) =>
                    handleSetChange(exercise.id, "sets", e.target.value)
                  }
                />
                <input
                  className="workout-input"
                  type="number"
                  placeholder="Reps"
                  onChange={(e) =>
                    handleSetChange(exercise.id, "reps", e.target.value)
                  }
                />
                <input
                  className="workout-input"
                  type="number"
                  placeholder="Weight (kg)"
                  onChange={(e) =>
                    handleSetChange(exercise.id, "weight", e.target.value)
                  }
                />
              </div>
            </div>
          ))}
        <input
          className="workout-input"
          type="time"
          value={time}
          onChange={(e) => setTime(e.target.value)}
        />
        <input
          className="workout-input"
          type="text"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Note"
        />
        <button className="workout-button" onClick={saveTraining}>
          Save Workout
        </button>
        {success && (
          <p className="workout-success">Workout saved successfully! ✅</p>
        )}
      </div>
      <div className="progress-section">
        <h2 className="workout-title">Exercise Progress</h2>
        <select
          className="workout-select"
          value={selectedExercise}
          onChange={(e) => {
            setSelectedExercise(e.target.value);
            fetchExerciseHistory(e.target.value);
          }}
        >
          <option value="">Select exercise</option>
          {exercises.map((ex) => (
            <option key={ex.id} value={ex.id}>
              {ex.name}
            </option>
          ))}
        </select>
      </div>
      {exerciseHistory.length > 0 && (
        <div className="exercise-progress">
          <div className="progress-stats">
            <div className="stat-card">
              <h3>Last Weight</h3>
              <p>{exerciseHistory[exerciseHistory.length - 1].max_weight} kg</p>
            </div>
            <div className="stat-card">
              <h3>Personal Best</h3>
              <p>{Math.max(...exerciseHistory.map((e) => e.max_weight))} kg</p>
            </div>
            <div className="stat-card">
              <h3>Progress</h3>
              <p>
                {exerciseHistory.length > 1
                  ? (() => {
                      const diff = (
                        exerciseHistory[exerciseHistory.length - 1].avg_weight -
                        exerciseHistory[exerciseHistory.length - 2].avg_weight
                      ).toFixed(1);
                      return diff > 0 ? `+${diff} kg 💪` : `${diff} kg`;
                    })()
                  : "No previous data"}
              </p>
            </div>
          </div>

          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={formattedHistory}>
              <XAxis dataKey="date" />
              <YAxis domain={["auto", "auto"]} />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="avg_weight"
                stroke="#4a7fd4"
                strokeWidth={2}
                dot={{ fill: "#1a3a6b" }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}

export default Workout;
