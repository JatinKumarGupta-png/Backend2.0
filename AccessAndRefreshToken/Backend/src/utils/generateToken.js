const jwt = require("jsonwebtoken");

const generateAccessToken = (userId) => {
    return jwt.sign({ userId }, process.env.ACCESS_TOKEN_SECRET, {
        expiresIn: "15m", // Access token expires in 15 minutes
    });
};

const generateRefreshToken = (userId) => {
    return jwt.sign({ userId }, process.env.REFRESH_TOKEN_SECRET, {
        expiresIn: "7d", // Refresh token expires in 7 days
    });
};

module.exports = {
    generateAccessToken,
    generateRefreshToken,
};