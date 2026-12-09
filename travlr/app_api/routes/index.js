const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');

const ctrlTrips = require('../controllers/trips');
const ctrlAuth = require('../controllers/authentication');

// JWT authentication middleware
const authenticateJWT = (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
        return res.status(401).json({
            message: 'Authorization header required'
        });
    }

    const parts = authHeader.split(' ');

    if (parts.length !== 2 || parts[0] !== 'Bearer' || !parts[1]) {
        return res.status(401).json({
            message: 'Invalid authorization format'
        });
    }

    const token = parts[1];

    jwt.verify(token, process.env.JWT_SECRET,
        { algorithms: ['HS256'] }, (err, user) => {
        if (err) {
            return res.status(401).json({
                message: 'Invalid or expired token'
            });
        }

        req.user = user;
        next();
    });
};

// Trip routes
router.route('/trips')
    .get(ctrlTrips.tripsList)
    .post(authenticateJWT, ctrlTrips.tripsAddTrip);

router.route('/trips/:tripCode')
    .get(ctrlTrips.tripsFindByCode)
    .put(authenticateJWT, ctrlTrips.tripsUpdateTrip);

// Authentication routes
router.post('/register', ctrlAuth.register);
router.post('/login', ctrlAuth.login);

module.exports = router;