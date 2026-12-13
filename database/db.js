const { Sequelize } = require("sequelize");

const sequelize = new Sequelize({
  dialect: "sqlite",
  storage: "./database/fantasyfootball.sqlite",
  logging: false
});

module.exports = sequelize;