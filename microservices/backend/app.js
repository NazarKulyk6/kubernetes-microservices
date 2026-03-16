const express = require('express');
const { Pool } = require('pg');
const app = express();
const PORT = process.env.PORT || 8080;

const pool = new Pool({
  host: process.env.DB_HOST || 'postgres-service',
  port: process.env.DB_PORT || 5432,
  database: process.env.DB_NAME || 'devopsdb',
  user: process.env.DB_USER || 'devops',
  password: process.env.DB_PASSWORD || 'password'
});

app.use(express.json());

app.get('/api/users', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM users LIMIT 10');
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/health', (req, res) => {
  res.json({ status: 'healthy', service: 'backend' });
});

app.listen(PORT, () => {
  console.log(`Backend API service running on port ${PORT}`);
});
