const express = require("express");

const router = express.Router();

const {
    createUser,
    getUserBookings
} = require("../controllers/userController");


// POST /users
router.post("/users", createUser);

// GET /users/:id/bookings
router.get("/users/:id/bookings", getUserBookings);


module.exports = router;