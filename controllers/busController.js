const { Bus, Booking, User } = require("../models");

// POST /buses
const createBus = async (req, res) => {

    try {

        const {
            busNumber,
            totalSeats,
            availableSeats
        } = req.body;

        const bus = await Bus.create({
            busNumber,
            totalSeats,
            availableSeats
        });

        res.status(201).json(bus);

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }
};


// GET /buses/:id/bookings
const getBusBookings = async (req, res) => {

    try {

        const { id } = req.params;

        const bookings = await Booking.findAll({
            where: {
                busId: id
            },
            include: [
                {
                    model: User,
                    attributes: ["name", "email"]
                }
            ]
        });

        res.status(200).json(bookings);

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }
};


module.exports = {
    createBus,
    getBusBookings
};