const express = require("express");
const Joke = require("../db");
const router = express.Router();

router.get("/joke/:type", async (req, res) => {
  const { type } = req.params;
  const count = req.query.count || 1;

  const filter = type === "any" ? {} : { type };

  const jokes = await Joke.aggregate([
    { $match: filter },
    { $sample: { size: Number(count) } },
  ]);

  res.json(jokes);
});

router.get("/types", async (req, res) => {
  const types = await Joke.distinct("type");
  res.json(types);
});

module.exports = router;