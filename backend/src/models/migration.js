const db = require("./db");

const migration = async () => {
  try {
    // 1. Users Table
    await db.query(`
      CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        nama VARCHAR(100),
        username VARCHAR(50) UNIQUE,
        password VARCHAR(255),
        role ENUM('admin','petugas','peminjam') DEFAULT 'peminjam',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // 2. Kategori Table
    await db.query(`
      CREATE TABLE IF NOT EXISTS kategori (
        id_kategori INT AUTO_INCREMENT PRIMARY KEY,
        nama_kategori VARCHAR(100) UNIQUE
      )
    `);

    // 3. Alat Table
    await db.query(`
      CREATE TABLE IF NOT EXISTS alat (
        id INT AUTO_INCREMENT PRIMARY KEY,
        nama_alat VARCHAR(100),
        deskripsi TEXT,
        id_kategori INT,
        stok INT DEFAULT 0,
        FOREIGN KEY (id_kategori) REFERENCES kategori(id_kategori) ON DELETE SET NULL
      )
    `);

    // 4. Peminjaman Table
    // Check if table exists and has correct columns, if not, maybe drop?
    // For simplicity in this dev environment, we will CREATE IF NOT EXISTS.
    // IF the user has an old table, they should DROP it.
    await db.query(`
      CREATE TABLE IF NOT EXISTS peminjaman (
        id INT AUTO_INCREMENT PRIMARY KEY,
        id_user INT,
        id_alat INT,
        tanggal_pinjam DATETIME DEFAULT CURRENT_TIMESTAMP,
        tanggal_kembali_rencana DATE,
        tanggal_kembali_real DATETIME,
        denda INT DEFAULT 0,
        status ENUM('menunggu','disetujui','ditolak','dikembalikan') DEFAULT 'menunggu',
        FOREIGN KEY (id_user) REFERENCES users(id) ON DELETE CASCADE,
        FOREIGN KEY (id_alat) REFERENCES alat(id) ON DELETE CASCADE
      )
    `);

    // 5. Logs Table (For auditing)
    await db.query(`
        CREATE TABLE IF NOT EXISTS logs (
            id INT AUTO_INCREMENT PRIMARY KEY,
            action VARCHAR(50),
            description TEXT,
            timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    `);

    // 6. Stored Procedure: sp_pinjam_alat
    // Handles borrowing transaction
    await db.query("DROP PROCEDURE IF EXISTS sp_pinjam_alat");
    await db.query(`
      CREATE PROCEDURE sp_pinjam_alat(
        IN p_id_user INT,
        IN p_id_alat INT,
        IN p_tanggal_kembali_rencana DATE
      )
      BEGIN
        DECLARE v_stok INT;
        
        START TRANSACTION;

        SELECT stok INTO v_stok FROM alat WHERE id = p_id_alat FOR UPDATE;
        
        IF v_stok > 0 THEN
            UPDATE alat SET stok = stok - 1 WHERE id = p_id_alat;
            
            INSERT INTO peminjaman (id_user, id_alat, tanggal_kembali_rencana, status)
            VALUES (p_id_user, p_id_alat, p_tanggal_kembali_rencana, 'menunggu');
            
            COMMIT;
        ELSE
            ROLLBACK;
            SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Stok habis';
        END IF;
      END
    `);

    // 7. Trigger: after_peminjaman_insert
    // Logs activity when a loan is created
    await db.query("DROP TRIGGER IF EXISTS after_peminjaman_insert");
    // Ensure column exists before creating trigger? MySQL doesn't check trigger body until execution?
    // No, it checks on creation.
    await db.query(`
        CREATE TRIGGER after_peminjaman_insert
        AFTER INSERT ON peminjaman
        FOR EACH ROW
        BEGIN
            INSERT INTO logs (action, description)
            VALUES ('PEMINJAMAN', CONCAT('User ', NEW.id_user, ' meminjam alat ', NEW.id_alat));
        END
    `);

    // 8. Function: hitung_denda
    // Calculates fine (1000 per day late)
    await db.query("DROP FUNCTION IF EXISTS hitung_denda");
    await db.query(`
      CREATE FUNCTION hitung_denda(tgl_rencana DATE, tgl_real DATETIME) 
      RETURNS INT
      DETERMINISTIC
      BEGIN
        DECLARE denda INT DEFAULT 0;
        DECLARE selisih_hari INT;
        
        IF tgl_real > tgl_rencana THEN
            SET selisih_hari = DATEDIFF(tgl_real, tgl_rencana);
            SET denda = selisih_hari * 1000;
        END IF;
        
        RETURN denda;
      END
    `);

    console.log("Migration completed successfully.");

  } catch (err) {
    console.error("Migration error:", err);
    // Suggest solution
    if (err.code === 'ER_BAD_FIELD_ERROR' || err.sqlState === '42S22') {
      console.error("\n[!] TERDETEKSI KOLOM HILANG / FORMAT LAMA.");
      console.error("[!] Silakan reset database dengan: node reset_db.js");
    }
  }
};

module.exports = migration;
