const User = require("../models/users");


const addUser = async (req, res) => {
    try {
        const { name, phone, email } = req.body;

        const user = await User.create({
            name,
            phone,
            email
        });

        res.status(201).json({
            message: "User created successfully",
            user
        });

    } catch (error) {
        console.log(error);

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
        console.log(error);

        res.status(500).json({
            message: "Unable to fetch users",
            error: error.message
        });
    }
};



const deleteUser = async (req, res) => {
    try {
        const { id } = req.params;

        const deleted = await User.destroy({
            where: {
                id: id
            }
        });

        if (deleted === 0) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.status(200).json({
            message: "User deleted successfully"
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Unable to delete user",
            error: error.message
        });
    }
};



const updateUser = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, phone, email } = req.body;

        const [updatedRows] = await User.update(
            {
                name,
                phone,
                email
            },
            {
                where: {
                    id: id
                }
            }
        );

        if (updatedRows === 0) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.status(200).json({
            message: "User updated successfully"
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Unable to update user",
            error: error.message
        });
    }
};


module.exports = {
    addUser,
    getUsers,
    deleteUser,
    updateUser
};