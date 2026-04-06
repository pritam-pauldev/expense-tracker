const { Sequelize, DataTypes } = require("sequelize");
const sequelize = new Sequelize("expensetracker", "root", "PRIyaNPRIya", {
  host: 'localhost',
  dialect: "mysql",
});

(async () => {
  await sequelize
    .authenticate()
    .then(() => {
      console.log("Server is connected");
    })
    .catch((err) => {
      console.log(err);
    });
})();

module.exports = sequelize;
