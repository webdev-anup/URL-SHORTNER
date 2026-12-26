
const jwt = require("jsonwebtoken");

const secret = process.env.JWT_SECRET;

if (!secret) {
    throw new Error("JWT_SECRET is not set in .env");
}

function setUser(user) {
    return jwt.sign(
        {
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
        },
        secret
    );
}

function getUser(token) {
    if (!token) return null;

    try {
        return jwt.verify(token, secret);
    } catch (error) {
        return null;
    }
}

module.exports = {
    setUser,
    getUser,
};
