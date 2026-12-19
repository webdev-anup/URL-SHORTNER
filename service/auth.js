const jwt = require("jsonwebtoken");
const secret = "Anup$123Patwa!#";

function setUser(user) {
  return jwt.sign(
    {
      _id: user._id,
      email: user.email,
    },
    secret,
  );k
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
