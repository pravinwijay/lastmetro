const express = require('express');
const { Pool } = require('pg');

const pool = new Pool({
  host: process.env.DB_HOST || 'postgres',
  user: process.env.POSTGRES_USER || 'app',
  password: process.env.POSTGRES_PASSWORD || 'app',
  database: process.env.POSTGRES_DB || 'dernier_metro',
  port: 5432
});

const app = express();
app.use(express.json());

app.get('/health', async (req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({ status: 'ok', db: 'connected' });
  } catch (err) {
    res.status(503).json({ status: 'error', db: 'disconnected', error: err.message });
  }
});

app.get('/next-metro', async (req, res) => {
  const station = req.query.station;
  if (!station) return res.status(400).json({ error: 'missing station' });
  // Stub: retourne config metro.defaults
  const result = await pool.query('SELECT value FROM config WHERE key = $1', ['metro.defaults']);
  res.json({ station, nextArrival: '23:59', config: result.rows[0]?.value || null });
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`API listening on ${port}`));

module.exports = app;