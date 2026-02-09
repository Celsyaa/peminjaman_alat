const db = require("../models/db");

exports.getAllKategori = async (req, res) => {
    try {
        const [rows] = await db.query("SELECT * FROM kategori");
        res.json(rows);
    } catch (error) {
        res.status(500).json({ message: "Error fetching categories", error: error.message });
    }
};

exports.getKategoriById = async (req, res) => {
    try {
        const [rows] = await db.query("SELECT * FROM kategori WHERE id_kategori = ?", [req.params.id]);
        if (rows.length === 0) return res.status(404).json({ message: "Category not found" });
        res.json(rows[0]);
    } catch (error) {
        res.status(500).json({ message: "Error fetching category", error: error.message });
    }
};

exports.createKategori = async (req, res) => {
    try {
        const { nama_kategori } = req.body;
        await db.query("INSERT INTO kategori (nama_kategori) VALUES (?)", [nama_kategori]);
        res.status(201).json({ message: "Category created" });
    } catch (error) {
        res.status(500).json({ message: "Error creating category", error: error.message });
    }
};

exports.updateKategori = async (req, res) => {
    try {
        const { nama_kategori } = req.body;
        await db.query("UPDATE kategori SET nama_kategori = ? WHERE id_kategori = ?", [nama_kategori, req.params.id]);
        res.json({ message: "Category updated" });
    } catch (error) {
        res.status(500).json({ message: "Error updating category", error: error.message });
    }
};

exports.deleteKategori = async (req, res) => {
    try {
        await db.query("DELETE FROM kategori WHERE id_kategori = ?", [req.params.id]);
        res.json({ message: "Category deleted" });
    } catch (error) {
        res.status(500).json({ message: "Error deleting category", error: error.message });
    }
};
