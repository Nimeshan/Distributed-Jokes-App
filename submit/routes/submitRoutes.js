const express = require("express");
const Joke = require("../db");
const router = express.Router();

router.post("/submit", async (req, res) => {
  const { type, setup, punchline } = req.body;

  if (!type || !setup || !punchline) {
    return res.status(400).json({ error: "Missing fields" });
  }

  const joke = new Joke({ type, setup, punchline });
  await joke.save();

  res.json({ message: "Joke added" });
});

router.get("/types", async (req, res) => {
  const types = await Joke.distinct("type");
  res.json(types);
});

module.exports = router;