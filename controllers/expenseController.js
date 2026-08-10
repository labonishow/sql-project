const Expense = require("../models/expense");


const createExpense = async (req, res) => {

    try {

        const {
            title,
            amount,
            category,
            date
        } = req.body;

        const expense = await Expense.create({
            title,
            amount,
            category,
            date
        });

        res.status(201).json(expense);

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }
};


const getExpenses = async (req, res) => {

    try {

        const expenses = await Expense.findAll({
            order: [["id", "DESC"]]
        });

        res.status(200).json(expenses);

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }
};


// Delete expense
const deleteExpense = async (req, res) => {

    try {

        const { id } = req.params;

        const expense = await Expense.findByPk(id);

        if (!expense) {
            return res.status(404).json({
                message: "Expense not found"
            });
        }

        await expense.destroy();

        res.status(200).json({
            message: "Expense deleted successfully"
        });

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }
};


// Edit expense
const updateExpense = async (req, res) => {

    try {

        const { id } = req.params;

        const {
            title,
            amount,
            category,
            date
        } = req.body;

        const expense = await Expense.findByPk(id);

        if (!expense) {
            return res.status(404).json({
                message: "Expense not found"
            });
        }

        await expense.update({
            title,
            amount,
            category,
            date
        });

        res.status(200).json(expense);

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }
};


module.exports = {
    createExpense,
    getExpenses,
    deleteExpense,
    updateExpense
};