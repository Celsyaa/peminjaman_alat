const mysql = require("mysql2/promise");

async function resetDb() {
    console.log("Resetting database...");
    let connection;
    try {
        connection = await mysql.createConnection({
            host: "127.0.0.1",
            user: "root",
            password: "",
            database: "peminjaman_alat"
        });

        // Disable foreign key checks to allow dropping tables in any order
        await connection.query("SET FOREIGN_KEY_CHECKS = 0");

        const tables = ['logs', 'peminjaman', 'alat', 'kategori', 'users'];
        for (const table of tables) {
            await connection.query(`DROP TABLE IF EXISTS ${table}`);
            console.log(`Dropped ${table}`);
        }

        await connection.query("SET FOREIGN_KEY_CHECKS = 1");

        console.log("✅ Database cleared.");
        console.log("👉 Now run: node src/seed.js");

    } catch (err) {
        console.error("Reset Error:", err.message);
    } finally {
        if (connection) await connection.end();
    }
}

resetDb();
