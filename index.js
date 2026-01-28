require("dotenv").config();

const express = require("express");
require("./db/database.js")

const app = express();
app.use(express.json());

const authRoutes = require("./routes/authRoutes");
app.use("/auth", authRoutes);

app.listen(3000, () => {
  console.log("Server running http://localhost:3000");
});
