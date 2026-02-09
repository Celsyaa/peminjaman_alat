const mysql = require("mysql2/promise");
const fs = require("fs");

(async () => {
    try {
        console.log("Connecting to MySQL (127.0.0.1)...");
        const connection = await mysql.createConnection({
            host: "127.0.0.1",
            user: "root",
            password: ""
        });
        console.log("Connected successfully!");
        fs.writeFileSync("connection_success.txt", "Connected!");
        await connection.end();
    } catch (err) {
        const errorLog = `Code: ${err.code}\nMessage: ${err.message}\nStack: ${err.stack}\n`;
        console.error("Connection failed!");
        fs.writeFileSync("error.log", errorLog);
    }
})();
