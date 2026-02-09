const jwt = require("jsonwebtoken");
const SECRET_KEY = "ukk_peminjaman_alat_secret_key"; // In production use .env

const verifyToken = (req, res, next) => {
    const token = req.headers["authorization"];
    if (!token) {
        return res.status(403).json({ message: "No token provided" });
    }

    // Bearer <token>
    const bearer = token.split(" ");
    const bearerToken = bearer[1];

    jwt.verify(bearerToken, SECRET_KEY, (err, decoded) => {
        if (err) {
            return res.status(401).json({ message: "Unauthorized" });
        }
        req.userId = decoded.id;
        req.userRole = decoded.role;
        next();
    });
};

const verifyRole = (roles) => {
    return (req, res, next) => {
        if (!roles.includes(req.userRole)) {
            return res.status(403).json({ message: "Require " + roles.join(" or ") + " role" });
        }
        next();
    };
};

module.exports = { verifyToken, verifyRole, SECRET_KEY };
