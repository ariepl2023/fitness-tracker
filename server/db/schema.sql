-- Create users table
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Create exercise templates table
CREATE TABLE exercise_templates (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  muscle_group VARCHAR(100),
  order_index INTEGER
);

-- Create garmin activities table (must exist before workouts references it)
CREATE TABLE garmin_activities (
  id SERIAL PRIMARY KEY,
  date DATE NOT NULL,
  calories_burned INTEGER,
  steps INTEGER,
  activity_type VARCHAR(100)
);

-- Create workouts table
CREATE TABLE workouts (
  id SERIAL PRIMARY KEY,
  date DATE NOT NULL,
  type VARCHAR(50) NOT NULL,
  duration_minutes INTEGER,
  notes TEXT,
  garmin_activity_id INTEGER REFERENCES garmin_activities(id)
);

-- Create workout sets table
CREATE TABLE workout_sets (
  id SERIAL PRIMARY KEY,
  workout_id INTEGER REFERENCES workouts(id),
  template_id INTEGER REFERENCES exercise_templates(id),
  set_number INTEGER NOT NULL,
  reps INTEGER NOT NULL,
  weight_kg NUMERIC(5,2) NOT NULL
);

-- Create weight logs table
CREATE TABLE weight_logs (
  id SERIAL PRIMARY KEY,
  date DATE NOT NULL,
  weight_kg NUMERIC(5,2) NOT NULL
);
