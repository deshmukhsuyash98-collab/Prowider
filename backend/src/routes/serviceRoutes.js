const express = require('express');
const Service = require('../models/Service');

const router = express.Router();

router.get('/services', async (req, res, next) => {
  try {
    const services = await Service.find().sort({ code: 1 }).lean();
    res.json({ services });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
