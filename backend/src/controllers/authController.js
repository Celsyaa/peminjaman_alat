const db = require("../models/db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { SECRET_KEY } = require("../middleware/userMiddleware");

exports.register = async (req, res) => {
  const { nama, username, password, role } = req.body;

  // Simple validation
  if (!nama || !username || !password) {
    return res.status(400).json({ message: "Please provide all required fields" });
  }

  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    // Default role is peminjam if not specified (or restricted)
    const userRole = role && ['admin', 'petugas', 'peminjam'].includes(role) ? role : 'peminjam';

    await db.query("INSERT INTO users (nama, username, password, role) VALUES (?, ?, ?, ?)",
      [nama, username, hashedPassword, userRole]);

    res.status(201).json({ message: "User registered successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error registering user", error: error.message });
  }
};

exports.login = async (req, res) => {
  const { username, password } = req.body;

  try {
    const [users] = await db.query("SELECT * FROM users WHERE username = ?", [username]);

    if (users.length === 0) {
      return res.status(404).json({ message: "User not found" });
    }

    const user = users[0];
    const passwordIsValid = await bcrypt.compare(password, user.password);

    if (!passwordIsValid) {
      return res.status(401).json({ message: "Invalid password" });
    }

    const token = jwt.sign({ id: user.id, role: user.role }, SECRET_KEY, {
      expiresIn: 86400 // 24 hours
    });

    // Also Store in session if using session-based (but we are using JWT mainly for API)
    req.session.userId = user.id;
    req.session.role = user.role;

    res.status(200).json({
      id: user.id,
      username: user.username,
      role: user.role,
      accessToken: token
    });
  } catch (error) {
    res.status(500).json({ message: "Error logging in", error: error.message });
  }
};

exports.logout = (req, res) => {
  req.session.destroy();
  res.status(200).json({ message: "Logout successful" });
};
