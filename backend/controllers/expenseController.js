const { Sequelize, DataTypes } = require("sequelize");
const sequelize = require("../utils/db_connection");
const Expense = require("../models/expense");

const addExpense = async (req, res) => {
    try {
        const { expenseAmount, description, category } = req.body;
        const expense = await Expense.create({
            "expenseAmount": expenseAmount,
            "description": description,
            "category": category
        });
        console.log("new Expense is created");
        res.status(201).json(expense);
    } catch (error) {
        console.log(error);
        res.status(500).jjson({
            "message": error.message,
        });
        
    }
}

const getExpense = async (req, res) => {
    try {
        const expense = await Expense.findAll();
        const result = expense.map((e) => e.toJSON());
        console.log("get all expense");
        res.status(200).json({
            data: result
        })
    } catch (error) {
        console.log(error);
        res.status(500).json({
            "message": error.message,
        })
    }
}

const deleteExpense = async (req, res) => {
    try {
        const id = req.params.id;
        const expense = await Expense.findByPk(id);
        if (!expense) {
          console.log("Expense not found");
          res.status(404).send("Expense not found");
          return;
        }
        expense.destroy();
        console.log("expense deleted");
        res.status(200).send(`Expense data deleted by its ID:${id}`);
    } catch (error) {
        console.log(err);
        res.status(500).send(err.message);
    }
}

module.exports = {
    addExpense,
    getExpense,
    deleteExpense
}