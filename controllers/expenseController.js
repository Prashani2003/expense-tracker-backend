const connection = require("../db/database");


const postExpense = (req, res) => {
  const { reason, amount, expense_date } = req.body;
  const userId = req.user.id;

  const billImage = req.file ? req.file.filename : null;

  const sql = "INSERT INTO expenses (user_id, reason, amount, expense_date,  bill_image) VALUES (?, ?, ?, ?, ?)";

  connection.query(
    sql,
    [userId, reason, amount, expense_date, billImage],
    (err) => {
      if (err) return res.status(500).json(err);

      res.json({ message: "Expense added successfully" });
    }
  );
};

const getExpenses = (req, res) => {
  const userId = req.user.id;

  const sql = "SELECT * FROM expenses WHERE user_id = ? ORDER BY expense_date DESC ";

  connection.query(sql, [userId], (err, results) => {
    if (err) return res.status(500).json(err);

    res.json(results);
  });
};

const datePickerExpense = (req, res) => {
  const userId = req.user.id;
  const { date } = req.query;

  const sql = "SELECT * FROM expenses WHERE user_id = ? AND expense_date = ? ";

  connection.query(sql, [userId, date], (err, results) => {
    if (err) return res.status(500).json(err);

    res.json(results);
  });
};




module.exports = {
  postExpense,
  getExpenses,
  datePickerExpense,
  

};