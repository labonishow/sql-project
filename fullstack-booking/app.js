const express = require("express");
const cors = require("cors");

const sequelize = require("./utils/db-connection");

require("./models/users");

const userRoutes = require("./routes/userRoutes");

const app = express();



app.use(cors());

app.use(express.json());



app.use(express.static("public"));


app.use("/users", userRoutes);


sequelize.sync({ force: false })
    .then(() => {

        app.listen(3000, () => {
            console.log("Server running on port 3000");
        });

    })
    .catch((error) => {

        console.log("Database sync failed:");
        console.log(error);

    });