const db = require("../config/db"); 

const User = {
  getAll: () => {
    return db.promise().query("SELECT id, username, role FROM users");
  }
};

module.exports = User;
