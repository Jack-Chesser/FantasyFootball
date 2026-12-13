const express = require("express");

const logger = require("./middleware/logger");
const errorHandler = require("./middleware/errorHandler");
const teamRoutes = require("./routes/teams");
const playerRoutes = require("./routes/players");
const betRoutes = require("./routes/bets");

const app = express();

// Middleware
app.use(express.json());
app.use(logger);
app.use("/teams", teamRoutes);
app.use("/players", playerRoutes);
app.use("/bets", betRoutes);

// Home Route
app.get("/", (req, res) => {
  res.json({
    message: "Fantasy Football API",
    resources: [
      "/teams",
      "/players",
      "/bets"
    ]
  });
});

// Error Handler
app.use(errorHandler);

const PORT = 3000;

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

module.exports = app;