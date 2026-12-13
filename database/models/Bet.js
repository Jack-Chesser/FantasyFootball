const { DataTypes } = require("sequelize");
const sequelize = require("../db");

const Bet = sequelize.define("Bet", {
  betDescription: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  amount: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  status: {
    type: DataTypes.STRING,
    defaultValue: "Pending",
  },
});

module.exports = Bet;