const express = require("express");
const bodyParser = require("body-parser");
const session = require("express-session");
const cors = require("cors");
const migration = require("./models/migration");

const userRoutes = require("./routes/userRoutes");
const alatRoutes = require("./routes/alatRoutes");
const peminjamanRoutes = require("./routes/peminjamanRoutes");
const authRoutes = require("./routes/authRoutes");
const kategoriRoutes = require("./routes/kategoriRoutes");

const app = express();
const port = 3000;

migration();

app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));

app.use(bodyParser.json());

app.use(session({
  secret: "ukk",
  resave: false,
  saveUninitialized: true
}));

app.use("/api/auth", authRoutes);
app.use("/api/user", userRoutes);
app.use("/api/alat", alatRoutes);
app.use("/api/kategori", kategoriRoutes);
app.use("/api/peminjaman", peminjamanRoutes);

app.listen(port, () => {
  console.log(`Server jalan di http://localhost:${port}`);
});
