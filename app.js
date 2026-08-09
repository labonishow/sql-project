const express = require("express");

const sequelize = require("./utils/db-connection");

const userRoutes = require("./routes/userRoutes");
const busRoutes = require("./routes/busRoutes");

require("./models/users");
require("./models/buses");
require("./models/bookings");
require("./models/payments");


const app = express();

app.use(express.json());


app.get("/", (req, res) => {
    res.send("Bus Booking API is running");
});


app.use("/users", userRoutes);

app.use("/buses", busRoutes);


sequelize.sync({ force: false })
    .then(() => {

        app.listen(3000, () => {
            console.log("Server is running on port 3000");
        });

    })
    .catch((error) => {
        console.log("Database sync failed:", error);
    });