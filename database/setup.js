const sequelize = require("./db");

const Team = require("./models/Team");
const Player = require("./models/Player");
const Bet = require("./models/Bet");

// Relationships
Team.hasMany(Player);
Player.belongsTo(Team);

Team.hasMany(Bet);
Bet.belongsTo(Team);

// Create database tables
async function setupDatabase() {
  try {
    await sequelize.sync({ force: true });

    console.log("Database synced successfully!");
    process.exit();
  } catch (error) {
    console.error("Error syncing database:", error);
    process.exit(1);
  }
}

setupDatabase();