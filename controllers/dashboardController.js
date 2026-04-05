const db = require('../models/db');

exports.getSummary = (req, res) => {
  // Simple aggregation query natively supported by SQLite
  const query = `
    SELECT 
      SUM(CASE WHEN type = 'income' THEN amount ELSE 0 END) AS totalIncome,
      SUM(CASE WHEN type = 'expense' THEN amount ELSE 0 END) AS totalExpense
    FROM records
  `;

  db.get(query, [], (err, row) => {
    if (err) {
      return res.status(500).json({ error: "Database error computing summary averages." });
    }

    const totalIncome = row.totalIncome || 0;
    const totalExpense = row.totalExpense || 0;
    const netBalance = totalIncome - totalExpense;

    res.json({
      totalIncome,
      totalExpense,
      netBalance
    });
  });
};
