const express = require('express');
const mongoose = require('mongoose');
const { getClientCount } = require('../services/sseService');

const router = express.Router();

router.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    dbState: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
    sseClients: getClientCount(),
    timestamp: new Date().toISOString(),
  });
});

module.exports = router;
