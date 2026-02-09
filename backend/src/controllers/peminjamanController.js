const db = require("../models/db");

exports.getAllPeminjaman = async (req, res) => {
  try {
    let query = `
            SELECT p.*, u.nama as nama_peminjam, a.nama_alat 
            FROM peminjaman p
            JOIN users u ON p.id_user = u.id
            JOIN alat a ON p.id_alat = a.id
        `;
    const params = [];

    // If user is peminjam, only show their own loans
    if (req.userRole === "peminjam") {
      query += " WHERE p.id_user = ?";
      params.push(req.userId);
    }

    query += " ORDER BY p.tanggal_pinjam DESC";

    const [rows] = await db.query(query, params);
    res.json(rows);
  } catch (error) {
    res.status(500).json({ message: "Error fetching loans", error: error.message });
  }
};

exports.createPeminjaman = async (req, res) => {
  try {
    const { id_alat, tanggal_kembali_rencana } = req.body;
    const id_user = req.userId;

    // Call Stored Procedure
    await db.query("CALL sp_pinjam_alat(?, ?, ?)",
      [id_user, id_alat, tanggal_kembali_rencana]);

    res.status(201).json({ message: "Loan application submitted" });
  } catch (error) {
    if (error.sqlState === '45000') {
      return res.status(400).json({ message: error.message });
    }
    res.status(500).json({ message: "Error creating loan", error: error.message });
  }
};

exports.approvePeminjaman = async (req, res) => {
  try {
    await db.query("UPDATE peminjaman SET status = 'disetujui' WHERE id = ? AND status = 'menunggu'",
      [req.params.id]);
    res.json({ message: "Loan approved" });
  } catch (error) {
    res.status(500).json({ message: "Error approving loan", error: error.message });
  }
};

exports.returnPeminjaman = async (req, res) => {
  const connection = await db.getConnection();
  try {
    const id = req.params.id;
    const tanggal_kembali_real = new Date(); // Current time

    await connection.beginTransaction();

    // 1. Get loan details (lock for update optional but good)
    const [loans] = await connection.query("SELECT * FROM peminjaman WHERE id = ? FOR UPDATE", [id]);
    if (loans.length === 0) {
      await connection.rollback();
      return res.status(404).json({ message: "Loan not found" });
    }

    const loan = loans[0];
    if (loan.status === 'dikembalikan') {
      await connection.rollback();
      return res.status(400).json({ message: "Already returned" });
    }

    // 2. Calculate fine using DB function
    const [fineResult] = await connection.query("SELECT hitung_denda(?, ?) as denda",
      [loan.tanggal_kembali_rencana, tanggal_kembali_real]);
    const denda = fineResult[0].denda;

    // 3. Update Transaction
    await connection.query(`
            UPDATE peminjaman 
            SET status = 'dikembalikan', 
                tanggal_kembali_real = ?, 
                denda = ? 
            WHERE id = ?
        `, [tanggal_kembali_real, denda, id]);

    // 4. Increase stock
    await connection.query("UPDATE alat SET stok = stok + 1 WHERE id = ?", [loan.id_alat]);

    await connection.commit();

    res.json({ message: "Tool returned", denda: denda });

  } catch (error) {
    await connection.rollback();
    res.status(500).json({ message: "Error returning tool", error: error.message });
  } finally {
    connection.release();
  }
};

exports.generateReport = async (req, res) => {
  try {
    const { start_date, end_date } = req.query;
    let query = `
            SELECT p.*, u.nama as nama_peminjam, a.nama_alat 
            FROM peminjaman p
            JOIN users u ON p.id_user = u.id
            JOIN alat a ON p.id_alat = a.id
        `;

    const params = [];
    if (start_date && end_date) {
      query += " WHERE p.tanggal_pinjam BETWEEN ? AND ?";
      params.push(start_date, end_date);
    }

    query += " ORDER BY p.tanggal_pinjam DESC";

    const [rows] = await db.query(query, params);
    res.json(rows);
  } catch (error) {
    res.status(500).json({ message: "Error generating report", error: error.message });
  }
};
