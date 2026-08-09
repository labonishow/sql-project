const User = require("../models/users");

const addUser = async (req, res) => {
    try {
        console.log("Request body:", req.body);

        const { name, email } = req.body;

        console.log("Name:", name);
        console.log("Email:", email);

        const user = await User.create({
            name,
            email
        });

        console.log("User created:", user);

        res.status(201).json({
            message: "User created successfully",
            user
        });

    } catch (error) {

        console.log("========== ERROR ==========");
        console.log("Error name:", error.name);
        console.log("Error message:", error.message);
        console.log("SQL:", error.sql);
        console.log("Full error:", error);
        console.log("============================");

        res.status(500).json({
            message: "Unable to create user",
            error: error.message
        });
    }
};


const getUsers = async (req, res) => {
    try {
        const users = await User.findAll();

        res.status(200).json(users);

    } catch (error) {

        console.log("========== GET USERS ERROR ==========");
        console.log("Error message:", error.message);
        console.log("Full error:", error);

        res.status(500).json({
            message: "Unable to fetch users",
            error: error.message
        });
    }
};


module.exports = {
    addUser,
    getUsers
};