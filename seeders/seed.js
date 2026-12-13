const sequelize = require("../database/db");

const Team = require("../database/models/Team");
const Player = require("../database/models/Player");
const Bet = require("../database/models/Bet");

Team.hasMany(Player);
Player.belongsTo(Team);

Team.hasMany(Bet);
Bet.belongsTo(Team);

async function seedDatabase() {
  try {
    await sequelize.sync();

    const team1 = await Team.create({
      teamName: "Taylorville Tigers",
      ownerName: "Jack",
      balance: 1000,
    });

    const team2 = await Team.create({
      teamName: "Springfield Sharks",
      ownerName: "Bob",
      balance: 1200,
    });

    await Player.create({
      playerName: "Josh Allen",
      position: "QB",
      nflTeam: "Bills",
      value: 95,
      TeamId: team1.id,
    });

    await Player.create({
      playerName: "Christian McCaffrey",
      position: "RB",
      nflTeam: "49ers",
      value: 99,
      TeamId: team2.id,
    });

    await Bet.create({
      betDescription: "Chiefs beat Broncos",
      amount: 100,
      status: "Pending",
      TeamId: team1.id,
    });

    await Bet.create({
      betDescription: "Bills beat Dolphins",
      amount: 50,
      status: "Won",
      TeamId: team2.id,
    });

    console.log("Database seeded successfully!");
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
}

seedDatabase();