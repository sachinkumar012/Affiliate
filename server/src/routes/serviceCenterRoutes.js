const express = require('express');
const router = express.Router();
const { searchNoiseBudsServiceCenter } = require('../controller/serviceCenterController');

// Route to search for Noise Buds service centers and send email
router.post('/search-noise-buds', searchNoiseBudsServiceCenter);

module.exports = router;
