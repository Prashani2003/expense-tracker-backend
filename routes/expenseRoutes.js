const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const expenseController = require("../controllers/expenseController");
const upload = require("../middleware/uploadMiddleware");

router.post("/post", authMiddleware, upload.single("bill"), expenseController.postExpense);
router.get("/get", authMiddleware, expenseController.getExpenses);
router.get("/date-picker", authMiddleware, expenseController.datePickerExpense);


module.exports = router;