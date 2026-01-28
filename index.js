const express = require("express");
const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Expense Tracker Backend Running");
});

app.listen(3000, () => {
  console.log("Server running http://localhost:3000");
});