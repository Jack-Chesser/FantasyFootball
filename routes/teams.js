const express = require("express");
const router = express.Router();

const Team = require("../database/models/Team");

// GET all teams
router.get("/", async (req, res) => {
  const teams = await Team.findAll();
  res.json(teams);
});

// GET team by id
router.get("/:id", async (req, res) => {
  const team = await Team.findByPk(req.params.id);

  if (!team) {
    return res.status(404).json({
      error: "Team not found",
    });
  }

  res.json(team);
});

// CREATE team
router.post("/", async (req, res) => {
  const team = await Team.create(req.body);

  res.status(201).json(team);
});

// UPDATE team
router.put("/:id", async (req, res) => {
  const team = await Team.findByPk(req.params.id);

  if (!team) {
    return res.status(404).json({
      error: "Team not found",
    });
  }

  await team.update(req.body);

  res.json(team);
});

// DELETE team
router.delete("/:id", async (req, res) => {
  const team = await Team.findByPk(req.params.id);

  if (!team) {
    return res.status(404).json({
      error: "Team not found",
    });
  }

  await team.destroy();

  res.json({
    message: "Team deleted",
  });
});

module.exports = router;