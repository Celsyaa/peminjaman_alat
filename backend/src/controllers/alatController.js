const db = require("../models/db");

exports.getAllAlat = async (req, res) => {
  try {
    const query = `
            SELECT alat.*, kategori.nama_kategori 
            FROM alat 
            LEFT JOIN kategori ON alat.id_kategori = kategori.id_kategori
        `;
    const [rows] = await db.query(query);
    res.json(rows);
  } catch (error) {
    res.status(500).json({ message: "Error fetching tools", error: error.message });
  }
};

exports.getAlatById = async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM alat WHERE id = ?", [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ message: "Tool not found" });
    res.json(rows[0]);
  } catch (error) {
    res.status(500).json({ message: "Error fetching tool", error: error.message });
  }
};

exports.createAlat = async (req, res) => {
  try {
    const { nama_alat, deskripsi, id_kategori, stok } = req.body;
    await db.query("INSERT INTO alat (nama_alat, deskripsi, id_kategori, stok) VALUES (?, ?, ?, ?)",
      [nama_alat, deskripsi, id_kategori, stok]);
    res.status(201).json({ message: "Tool created" });
  } catch (error) {
    res.status(500).json({ message: "Error creating tool", error: error.message });
  }
};

exports.updateAlat = async (req, res) => {
  try {
    const { nama_alat, deskripsi, id_kategori, stok } = req.body;
    await db.query("UPDATE alat SET nama_alat = ?, deskripsi = ?, id_kategori = ?, stok = ? WHERE id = ?",
      [nama_alat, deskripsi, id_kategori, stok, req.params.id]);
    res.json({ message: "Tool updated" });
  } catch (error) {
    res.status(500).json({ message: "Error updating tool", error: error.message });
  }
};

exports.deleteAlat = async (req, res) => {
  try {
    await db.query("DELETE FROM alat WHERE id = ?", [req.params.id]);
    res.json({ message: "Tool deleted" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting tool", error: error.message });
  }
};