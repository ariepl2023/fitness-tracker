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
import "./Weight.css";

function Weight() {
  const [date, setDate] = useState("");
  const [weight, setWeight] = useState("");
  const [success, setSuccess] = useState(false);
  const [weightHistory, setWeightHistory] = useState([]);

  useEffect(() => {
    const fetchWeightHistory = async () => {
      try {
        const result = await api.get("/weights/all");
        setWeightHistory(result.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchWeightHistory();
  }, []);

  const saveWeight = async () => {
    try {
      await api.post("/weights", {
        date: date,
        weight_kg: weight,
      });
      setSuccess(true);
    } catch (err) {
      console.error(err);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "2-digit",
      year: "2-digit",
    });
  };

  const formattedWeightHistory = weightHistory.map((entry) => ({
    ...entry,
    date: formatDate(entry.date),
  }));

  return (
    <div className="weight-container">
      <h1 className="weight-title">Log Weight</h1>
      <div className="weight-form">
        <input
          className="weight-input"
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
        <input
          className="weight-input"
          type="number"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
          placeholder="Weight (kg)"
        />
        <button className="weight-button" onClick={saveWeight}>
          Save Weight
        </button>
        {success && (
          <p className="weight-success">Weight saved successfully! ✅</p>
        )}
      </div>

      <div className="weight-chart">
        <h2 className="chart-title">Weight Progress</h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={formattedWeightHistory}>
            <XAxis dataKey="date" />
            <YAxis domain={["auto", "auto"]} />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="weight_kg"
              stroke="#4a7fd4"
              strokeWidth={2}
              dot={{ fill: "#1a3a6b" }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default Weight;
