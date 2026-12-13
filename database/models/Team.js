const { DataTypes } = require("sequelize");
const sequelize = require("../db");

const Team = sequelize.define("Team", {
  teamName: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  ownerName: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  balance: {
    type: DataTypes.INTEGER,
    defaultValue: 1000,
  },
});

module.exports = Team;