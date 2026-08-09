const { Op } = require("sequelize");
const Bus = require("../models/buses");


const addBus = async (req, res) => {
    try {
        const { busNumber, totalSeats, availableSeats } = req.body;

        const bus = await Bus.create({
            busNumber,
            totalSeats,
            availableSeats
        });

        res.status(201).json({
            message: "Bus created successfully",
            bus
        });

    } catch (error) {
        console.log(error);

        res.status(500).send("Unable to create bus");
    }
};


const getAvailableBuses = async (req, res) => {
    try {
        const { seats } = req.params;

        const buses = await Bus.findAll({
            where: {
                availableSeats: {
                    [Op.gt]: seats
                }
            }
        });

        res.status(200).json(buses);

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Unable to fetch buses"
        });
    }
};


module.exports = {
    addBus,
    getAvailableBuses
};