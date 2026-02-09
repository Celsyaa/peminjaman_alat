const mysql = require("mysql2/promise");
const db = require("./models/db"); // This connects to the DB, might fail if DB missing
const migration = require("./models/migration");
const bcrypt = require("bcryptjs");

const createDatabaseIfNotExists = async () => {
    try {
        const connection = await mysql.createConnection({
            host: "localhost",
            user: "root",
            password: ""
        });
        await connection.query("CREATE DATABASE IF NOT EXISTS peminjaman_alat");
        console.log("Database peminjaman_alat ensured.");
        await connection.end();
    } catch (err) {
        console.error("Error creating database:", err);
    }
};

const seed = async () => {
    try {
        await createDatabaseIfNotExists();

        console.log("Starting migration...");
        // Re-require db? No, the pool might have failed to connect initially but it retries or connects on demand?
        // Actually mysql2 pool connects on first query.

        await migration();
        console.log("Migration done.");

        // 1. Seed Users
        const hashedPassword = await bcrypt.hash("123456", 10);

        // Admin
        const [admins] = await db.query("SELECT * FROM users WHERE username = 'admin'");
        if (admins.length === 0) {
            await db.query("INSERT INTO users (nama, username, password, role) VALUES (?, ?, ?, ?)",
                ["Administrator", "admin", hashedPassword, "admin"]);
            console.log("Admin created.");
        }

        // Petugas
        const [petugas] = await db.query("SELECT * FROM users WHERE username = 'petugas'");
        if (petugas.length === 0) {
            await db.query("INSERT INTO users (nama, username, password, role) VALUES (?, ?, ?, ?)",
                ["Petugas 1", "petugas", hashedPassword, "petugas"]);
            console.log("Petugas created.");
        }

        // Peminjam
        const [peminjam] = await db.query("SELECT * FROM users WHERE username = 'siswa'");
        if (peminjam.length === 0) {
            await db.query("INSERT INTO users (nama, username, password, role) VALUES (?, ?, ?, ?)",
                ["Siswa 1", "siswa", hashedPassword, "peminjam"]);
            console.log("Peminjam created.");
        }

        // 2. Seed Kategori
        const categories = ["Elektronik", "Mesin", "Perkakas Tangan"];
        for (const cat of categories) {
            await db.query("INSERT IGNORE INTO kategori (nama_kategori) VALUES (?)", [cat]);
        }
        console.log("Categories created.");

        // 3. Seed Alat
        const [catElektronik] = await db.query("SELECT id_kategori FROM kategori WHERE nama_kategori = 'Elektronik'");
        const [catMesin] = await db.query("SELECT id_kategori FROM kategori WHERE nama_kategori = 'Mesin'");

        if (catElektronik.length > 0) {
            const idElektronik = catElektronik[0].id_kategori;
            await db.query(`INSERT INTO alat (nama_alat, deskripsi, id_kategori, stok) 
                SELECT 'Laptop ASUS', 'Laptop Core i5', ?, 5 FROM DUAL 
                WHERE NOT EXISTS (SELECT * FROM alat WHERE nama_alat = 'Laptop ASUS')`, [idElektronik]);

            await db.query(`INSERT INTO alat (nama_alat, deskripsi, id_kategori, stok) 
                SELECT 'Projector Epson', 'Projector HDMI', ?, 2 FROM DUAL 
                WHERE NOT EXISTS (SELECT * FROM alat WHERE nama_alat = 'Projector Epson')`, [idElektronik]);
        }

        if (catMesin.length > 0) {
            const idMesin = catMesin[0].id_kategori;
            await db.query(`INSERT INTO alat (nama_alat, deskripsi, id_kategori, stok) 
                SELECT 'Bor Listrik', 'Bor tangan', ?, 10 FROM DUAL 
                WHERE NOT EXISTS (SELECT * FROM alat WHERE nama_alat = 'Bor Listrik')`, [idMesin]);
        }
        console.log("Alat created.");

        console.log("Seeding completed successfully.");
        process.exit(0);

    } catch (error) {
        console.error("Seeding failed:", error);
        process.exit(1);
    }
};

seed();
