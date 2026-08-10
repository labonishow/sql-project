const express = require("express");
const path = require("path");

const sequelize = require("./config/database");

const expenseRoutes = require("./routes/expenseRoutes");

const app = express();



app.use(express.json());



app.use(express.static(path.join(__dirname, "public")));



app.use("/api", expenseRoutes);



sequelize.sync({ alter: true })
    .then(() => {

        console.log("Database connected");

        app.listen(3000, () => {
            console.log("Server running on port 3000");
        });

    })
    .catch((error) => {

        console.log("Database error:", error);

    });