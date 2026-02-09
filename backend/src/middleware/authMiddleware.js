const auth = (role) => {
  return (req, res, next) => {
    if (!req.session.user) {
      return res.status(401).json({ message: "Belum login" });
    }

    if (role && req.session.user.role !== role) {
      return res.status(403).json({ message: "Akses ditolak" });
    }

    next();
  };
};

module.exports = auth;
