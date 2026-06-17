-- Create tables (NeonDB compatible)
-- Run this in the NeonDB SQL Editor or via psql

-- ─── Admins Table ──────────────────────────────────────
CREATE TABLE IF NOT EXISTS admins (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ─── Donations Table ──────────────────────────────────
CREATE TABLE IF NOT EXISTS donations (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255),
  email VARCHAR(255),
  amount DECIMAL(10,2) NOT NULL,
  type VARCHAR(50) DEFAULT 'one-time',
  donated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ─── Volunteers Table ────────────────────────────────
CREATE TABLE IF NOT EXISTS volunteers (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(50),
  city VARCHAR(100),
  position VARCHAR(100),
  message TEXT,
  applied_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ─── Gallery Table ──────────────────────────────────
CREATE TABLE IF NOT EXISTS gallery_images (
  id SERIAL PRIMARY KEY,
  url VARCHAR(500) NOT NULL,
  caption VARCHAR(255),
  category VARCHAR(50) DEFAULT 'impact',
  uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ─── Insert Default Admin ────────────────────────────
-- Password: admin123
-- To generate your own hash, run in Node:
-- const bcrypt = require('bcryptjs');
-- console.log(bcrypt.hashSync('admin123', 10));

INSERT INTO admins (email, password_hash) VALUES 
('admin@nayepankh.com', '$2a$10$7ZbJz5lK5OjK5Lk5Lk5Lk5Lk5Lk5Lk5Lk5Lk5Lk5Lk5Lk5Lk5Lk5')
ON CONFLICT (email) DO NOTHING;

-- ─── Insert Sample Data (for testing) ──────────────
INSERT INTO donations (name, email, amount, type) VALUES 
('Rahul Sharma', 'rahul@email.com', 5000, 'one-time'),
('Priya Patel', 'priya@email.com', 1000, 'monthly'),
('Amit Singh', 'amit@email.com', 2500, 'one-time')
ON CONFLICT DO NOTHING;

INSERT INTO volunteers (name, email, phone, city, position) VALUES 
('Neha Gupta', 'neha@email.com', '9876543210', 'Kanpur', 'Educator'),
('Vikram Singh', 'vikram@email.com', '9876543211', 'Ghaziabad', 'Event Organizer')
ON CONFLICT DO NOTHING;