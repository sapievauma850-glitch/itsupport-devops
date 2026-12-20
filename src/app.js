const express = require('express');
const { pool } = require('./db');
const { calcArrival } = require('./rule');
const { register, requestsTotal } = require('./metrics');
const logger = require('./logger');

const app = express();
app.use(express.json());

app.get('/health', (req, res) => res.json({ status: 'ok' }));

app.post('/api/office-requests', async (req, res) => {
  try {
    const { title, priority = 'normal' } = req.body;
    const arrival = calcArrival(priority);
    const result = await pool.query(
      'INSERT INTO office_requests (title, priority, arrival_at) VALUES ($1, $2, $3) RETURNING *',
      [title, priority, arrival]
    );
    requestsTotal.inc();
    logger.info('request created', { id: result.rows[0].id });
    res.status(201).json(result.rows[0]);
  } catch (err) {
    logger.error('create failed', { error: err.message });
    res.status(500).json({ error: 'internal' });
  }
});

app.get('/api/office-requests', async (req, res) => {
  const result = await pool.query('SELECT * FROM office_requests ORDER BY id DESC');
  res.json(result.rows);
});

app.get('/metrics', async (req, res) => {
  res.set('Content-Type', register.contentType);
  res.end(await register.metrics());
});

module.exports = app;