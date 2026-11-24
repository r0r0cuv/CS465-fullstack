const express = require('express');
const router = express.Router();

const ctrlTrips = require('../controllers/trips');

// Retrieve all trips
router
    .route('/trips')
    .get(ctrlTrips.tripsList);

// Retrieve a specific trip
router
    .route('/trips/:tripCode')
    .get(ctrlTrips.tripsFindByCode);

module.exports = router;