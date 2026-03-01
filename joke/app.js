const express = require("express");
const routes = require("./routes/jokeRoutes");
const Joke = require("./db");
const jokeData = require("./jokes.json");

const app = express();
app.use(express.static("public"));
app.use(express.json());
app.use(routes);

// Auto-seed database if empty
async function initializeDatabase() {
  try {
    const count = await Joke.countDocuments();
    if (count === 0) {
      console.log("Database empty, seeding with initial data...");
      await Joke.insertMany(jokeData);
      console.log(`Seeded ${jokeData.length} jokes`);
    } else {
      console.log(`Database already contains ${count} jokes`);
    }
  } catch (error) {
    console.error("Error initializing database:", error);
  }
}

// Start server and initialize DB
app.listen(3000, () => {
  console.log("Joke service running on port 3000");
  initializeDatabase();
});