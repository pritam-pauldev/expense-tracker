const express = require("express");
const app = express();
const db = require("./utils/db_connection");
const cors = require("cors");
const expenseRoute = require("./routes/expenseRoutes");
require("./models/expense");

app.use(express.json());
app.use(cors());
app.use("/expenses", expenseRoute);

db.sync()
  .then(() => {
    app.listen(3000, () => {
      console.log("Server is running in port no. 3000");
    });
  })
  .catch((err) => {
    console.log(err);
  });
