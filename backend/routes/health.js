const express = require('express');
const mongoose = require('mongoose');
const router = express.Router();

// GET /health - quick readiness check
router.get('/health', (req, res) => {
  // mongoose.connection.readyState: 0=disconnected,1=connected,2=connecting,3=disconnecting
  res.json({ dbConnected: mongoose.connection.readyState === 1, state: mongoose.connection.readyState });
});

// GET /health/ping - ping the DB for a stronger check
router.get('/ping', async (req, res) => {
  try {
    const admin = mongoose.connection.db.admin();
    const result = await admin.ping();
    res.json({ ok: result.ok });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
