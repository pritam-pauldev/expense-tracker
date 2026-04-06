const express = require("express");
const route = express.Router();
const controller = require("../controllers/expenseController");

route.post("/add-expense", controller.addExpense);
route.get("/get-expense", controller.getExpense);
route.delete("/delete-expense/:id", controller.deleteExpense);


module.exports = route;