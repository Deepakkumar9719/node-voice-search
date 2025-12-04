const User = require("../models/userModel");

exports.index = (req, res) => {
    res.render("search");
};

exports.voiceSearch = (req, res) => {
    const query = req.query.q || "";

    User.searchUsers(query, (err, results) => {
        if (err) {
            return res.json({ success: false, message: err.message });
        }

        res.json({
            success: true,
            query: query,
            results: results
        });
    });
};
