const express = require("express");
require("./db/database")
const app = express();

app.use(express.json());

app.listen(3000, () => {
  console.log("Server running http://localhost:3000");
});
