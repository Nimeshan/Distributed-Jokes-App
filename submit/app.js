const express = require("express");
const routes = require("./routes/submitRoutes");
const { swaggerUi, specs } = require("./swagger");

const app = express();

app.use(express.json());
app.use(routes);
app.use("/docs", swaggerUi.serve, swaggerUi.setup(specs));
app.use(express.static("public"));

app.listen(3200, () => console.log("Submit service running"));