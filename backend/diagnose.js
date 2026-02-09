const mysql = require("mysql2/promise");

async function diagnose() {
    console.log("---------------------------------------------------");
    console.log("DIAGNOSIS KONEKSI MYSQL");
    console.log("---------------------------------------------------");

    // 1. Cek Koneksi ke Server (tanpa database)
    console.log("[1] Mencoba terhubung ke MySQL di 127.0.0.1:3306...");
    let connection;
    try {
        connection = await mysql.createConnection({
            host: "127.0.0.1",
            user: "root",
            password: ""
        });
        console.log("✅ BERHASIL: MySQL Server berjalan.");
    } catch (err) {
        if (err.code === 'ECONNREFUSED') {
            console.error("❌ GAGAL: Tidak bisa terhubung ke MySQL.");
            console.error("   PENYEBAB: MySQL Service (XAMPP) BELUM NYALA.");
            console.error("   SOLUSI: Buka XAMPP Control Panel, lalu Start modul 'MySQL'.");
        } else if (err.code === 'ER_ACCESS_DENIED_ERROR') {
            console.error("❌ GAGAL: Password salah atau user root ditolak.");
        } else {
            console.error("❌ GAGAL: " + err.message);
        }
        return; // Stop if server unreachable
    }

    // 2. Cek apakah database 'peminjaman_alat' ada
    console.log("\n[2] Mengecek database 'peminjaman_alat'...");
    try {
        await connection.query("USE peminjaman_alat");
        console.log("✅ BERHASIL: Database ditemukan.");
    } catch (err) {
        if (err.code === 'ER_BAD_DB_ERROR') {
            console.error("❌ GAGAL: Database 'peminjaman_alat' BELUM ADA.");
            console.error("   SOLUSI: Jalankan perintah 'node src/seed.js' untuk membuat database.");
        } else {
            console.error("❌ GAGAL: " + err.message);
        }
        await connection.end();
        return;
    }

    console.log("\n---------------------------------------------------");
    console.log("KESIMPULAN: Sistem siap dijalankan.");
    console.log("Silakan jalankan: node src/app.js");
    console.log("---------------------------------------------------");
    await connection.end();
}

diagnose();
