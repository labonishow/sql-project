const db = require("../utils/db-connection");


const addBus = (req, res) => {

    const {
        busNumber,
        totalSeats,
        availableSeats
    } = req.body;

    const insertQuery = `
        INSERT INTO Buses
        (busNumber, totalSeats, availableSeats)
        VALUES (?, ?, ?)
    `;

    db.execute(
        insertQuery,
        [busNumber, totalSeats, availableSeats],
        (err, result) => {

            if (err) {
                console.log(err.message);
                return res.status(500).send(err.message);
            }

            console.log("Bus inserted successfully");

            res.status(201).send("Added a new bus");
        }
    );
};



const getAvailableBuses = (req, res) => {

    const seats = req.params.seats;

    const selectQuery = `
        SELECT *
        FROM Buses
        WHERE availableSeats > ?
    `;

    db.execute(
        selectQuery,
        [seats],
        (err, result) => {

            if (err) {
                console.log(err.message);
                return res.status(500).send(err.message);
            }

            console.log(
                `Buses with more than ${seats} available seats retrieved`
            );

            res.status(200).json(result);
        }
    );
};


module.exports = {
    addBus,
    getAvailableBuses
};