require("dotenv").config();

const path = require("path");
const express = require("express");

require("./db/database.js")

const app = express();

app.use(express.json());

app.use("/uploads", express.static(path.join(__dirname, "uploads")));

const cors = require("cors");
app.use(cors());

const authRoutes = require("./routes/authRoutes");
app.use("/auth", authRoutes);

const expenseRoutes = require("./routes/expenseRoutes");
app.use("/expenses", expenseRoutes);  


app.listen(process.env.PORT, () => {
  console.log("Server running on port " + process.env.PORT);
});
