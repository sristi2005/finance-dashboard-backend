const db = require('../models/db');

// List all records with optional query parameters for filtering
exports.getRecords = (req, res) => {
  const { type, category } = req.query;
  let query = "SELECT * FROM records WHERE 1=1";
  const params = [];

  if (type) {
    query += " AND type = ?";
    params.push(type);
  }
  if (category) {
    query += " AND category = ?";
    params.push(category);
  }

  // Adding sorting by date descending
  query += " ORDER BY date DESC, id DESC";

  db.all(query, params, (err, rows) => {
    if (err) {
      return res.status(500).json({ error: "Database error retrieving records." });
    }
    res.json({ records: rows });
  });
};

// Create a new financial record
exports.createRecord = (req, res) => {
  const { amount, type, category, date, notes } = req.body;
  
  if (amount === undefined || !type) {
    return res.status(400).json({ error: "Missing required fields: 'amount' and 'type' are mandatory." });
  }

  // Type must be income or expense
  if (type !== 'income' && type !== 'expense') {
    return res.status(400).json({ error: "Field 'type' must be either 'income' or 'expense'." });
  }

  const defaultDate = new Date().toISOString().split('T')[0]; // YYYY-MM-DD
  const insertStmt = db.prepare("INSERT INTO records (amount, type, category, date, notes) VALUES (?, ?, ?, ?, ?)");
  
  insertStmt.run(amount, type, category || 'unassigned', date || defaultDate, notes || '', function(err) {
    if (err) {
      return res.status(500).json({ error: "Failed to create record." });
    }
    res.status(201).json({ id: this.lastID, amount, type, category, date, notes });
  });
  insertStmt.finalize();
};

// Update an existing financial record
exports.updateRecord = (req, res) => {
  const { id } = req.params;
  const { amount, type, category, date, notes } = req.body;

  db.get("SELECT * FROM records WHERE id = ?", [id], (err, row) => {
    if (err) {
      return res.status(500).json({ error: "Database error retrieving record." });
    }
    if (!row) {
      return res.status(404).json({ error: "Record not found." });
    }
    
    // Fallback to original values if no new value provided
    const upAmount = amount !== undefined ? amount : row.amount;
    const upType = type !== undefined ? type : row.type;
    const upCategory = category !== undefined ? category : row.category;
    const upDate = date !== undefined ? date : row.date;
    const upNotes = notes !== undefined ? notes : row.notes;

    db.run("UPDATE records SET amount = ?, type = ?, category = ?, date = ?, notes = ? WHERE id = ?", 
        [upAmount, upType, upCategory, upDate, upNotes, id], function(err) {
      if (err) {
        return res.status(500).json({ error: "Failed to update record." });
      }
      res.json({ message: "Record updated successfully", id });
    });
  });
};

// Delete a financial record
exports.deleteRecord = (req, res) => {
  const { id } = req.params;
  
  db.run("DELETE FROM records WHERE id = ?", [id], function(err) {
    if (err) {
      return res.status(500).json({ error: "Failed to delete record." });
    }
    // this.changes contains rows affected
    if (this.changes === 0) {
      return res.status(404).json({ error: "Record not found." });
    }
    res.json({ message: "Record deleted successfully." });
  });
};
