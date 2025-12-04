const db = require("../config/db");

exports.searchUsers = (query, callback) => {
    const sql = "SELECT * FROM users WHERE name LIKE ?";
    db.query(sql, [`%${query}%`], (err, results) => {
        if (err) return callback(err, null);
        callback(null, results);
    });
};
