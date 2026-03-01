const Joke = require("./db");
const data = require("./jokes.json");

async function seed() {
  await Joke.deleteMany({});
  await Joke.insertMany(data);
  console.log("Seeded DB");
  process.exit();
}

seed();