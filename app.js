const express = require("express");
const sequelize = require("./db");
require("dotenv").config();
const requireApiKey = require("./middleware/requireApiKey");
const questionRoutes = require("./routes/questionRoutes");
const questionSetRoutes = require("./routes/questionSetRoutes");
//helmet is a security tool for express - see https://www.npmjs.com/package/helmet
const helmet = require("helmet");
const { rateLimit } = require("express-rate-limit");

const app = express();
const port = 3000; //will need updated?

app.set("trust proxy", 1);
app.use(helmet());
app.use(rateLimit({ windowMs: 60_000, limit: 100 }));

const cors = require("cors");
app.use(
  cors({
    origin: (process.env.ADMIN_ORIGIN || "").split(",").map((o) => o.trim()),
    allowedHeaders: ["Content-Type", "x-api-key"],
  }),
);
app.use(express.json());
app.use(requireApiKey);
app.use(questionRoutes);
app.use(questionSetRoutes);

// Test DB Connection
sequelize
  .authenticate()
  .then(() => console.log("Database connected successfully!"))
  .catch((error) => console.error("Unable to connect to the database:", error));

//leaving these as examples of additional routes outside of routes folder
// app.get("/", (req, res) => {
//   res.send("Hello World from Express! (Hey, this works!)");
// });

// app.get("/howdy", (req, res) => {
//   res.send("Responding with howdy");
// });

app.listen(port, () => {
  console.log(`App running at http://localhost:${port}`);
});
