const db = require("../models/db");
const bcrypt = require("bcryptjs");

exports.getAllUsers = async (req, res) => {
  try {
    const [rows] = await db.query("SELECT id, nama, username, role, created_at FROM users");
    res.json(rows);
  } catch (error) {
    res.status(500).json({ message: "Error fetching users", error: error.message });
  }
};

exports.getUserById = async (req, res) => {
  try {
    const [rows] = await db.query("SELECT id, nama, username, role, created_at FROM users WHERE id = ?", [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ message: "User not found" });
    res.json(rows[0]);
  } catch (error) {
    res.status(500).json({ message: "Error fetching user", error: error.message });
  }
};

exports.createUser = async (req, res) => {
  try {
    const { nama, username, password, role } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);

    await db.query("INSERT INTO users (nama, username, password, role) VALUES (?, ?, ?, ?)",
      [nama, username, hashedPassword, role]);
    res.status(201).json({ message: "User created" });
  } catch (error) {
    res.status(500).json({ message: "Error creating user", error: error.message });
  }
};

exports.updateUser = async (req, res) => {
  try {
    const { nama, username, role } = req.body;
    // Password update should probably be a separate specific action or handled carefully
    await db.query("UPDATE users SET nama = ?, username = ?, role = ? WHERE id = ?",
      [nama, username, role, req.params.id]);
    res.json({ message: "User updated" });
  } catch (error) {
    res.status(500).json({ message: "Error updating user", error: error.message });
  }
};

exports.deleteUser = async (req, res) => {
  try {
    await db.query("DELETE FROM users WHERE id = ?", [req.params.id]);
    res.json({ message: "User deleted" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting user", error: error.message });
  }
};
