const express = require("express");
const router = express.Router();

const Bet = require("../database/models/Bet");

// GET all bets
router.get("/", async (req, res) => {
  const bets = await Bet.findAll();
  res.json(bets);
});

// GET bet by id
router.get("/:id", async (req, res) => {
  const bet = await Bet.findByPk(req.params.id);

  if (!bet) {
    return res.status(404).json({
      error: "Bet not found",
    });
  }

  res.json(bet);
});

// CREATE bet
router.post("/", async (req, res) => {
  const bet = await Bet.create(req.body);

  res.status(201).json(bet);
});

// UPDATE bet
router.put("/:id", async (req, res) => {
  const bet = await Bet.findByPk(req.params.id);

  if (!bet) {
    return res.status(404).json({
      error: "Bet not found",
    });
  }

  await bet.update(req.body);

  res.json(bet);
});

// DELETE bet
router.delete("/:id", async (req, res) => {
  const bet = await Bet.findByPk(req.params.id);

  if (!bet) {
    return res.status(404).json({
      error: "Bet not found",
    });
  }

  await bet.destroy();

  res.json({
    message: "Bet deleted",
  });
});

module.exports = router;