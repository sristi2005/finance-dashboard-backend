const db = require('../models/db');

// Fetch all users from the system
exports.getUsers = (req, res) => {
  db.all("SELECT * FROM appUsers", [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: "Database error retrieving users" });
    }
    res.json({ users: rows });
  });
};

// Create a new user (Restricted to Admin)
exports.createUser = (req, res) => {
  const { name, role, status } = req.body;
  
  // Basic validation
  if (!name || !role) {
    return res.status(400).json({ error: "Missing required fields: 'name' and 'role' are mandatory." });
  }

  // Ensure role is valid
  const validRoles = ['admin', 'analyst', 'viewer'];
  if (!validRoles.includes(role)) {
    return res.status(400).json({ error: `Invalid role. Allowed roles: ${validRoles.join(', ')}` });
  }

  const insertStmt = db.prepare("INSERT INTO appUsers (name, role, status) VALUES (?, ?, ?)");
  insertStmt.run(name, role, status || 'active', function(err) {
    if (err) {
      return res.status(500).json({ error: "Failed to create user." });
    }
    res.status(201).json({ 
      id: this.lastID, 
      name, 
      role, 
      status: status || 'active' 
    });
  });
  insertStmt.finalize();
};
