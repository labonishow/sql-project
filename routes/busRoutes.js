const express = require("express");

const router = express.Router();

const {
    createBus,
    getBusBookings
} = require("../controllers/busController");


// POST /buses
router.post("/buses", createBus);

// GET /buses/:id/bookings
router.get("/buses/:id/bookings", getBusBookings);


module.exports = router;