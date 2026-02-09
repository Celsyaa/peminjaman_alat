const mysql = require("mysql2/promise");

async function checkSchema() {
    try {
        const connection = await mysql.createConnection({
            host: "127.0.0.1",
            user: "root",
            password: "",
            database: "peminjaman_alat"
        });

        console.log("Checking columns in 'peminjaman' table:");
        const [rows] = await connection.query("DESCRIBE peminjaman");
        console.table(rows);

        await connection.end();
    } catch (err) {
        console.error("Error:", err.message);
    }
}

checkSchema();
