const { getUser } = require("../service/auth");

function checkForAuthentication(req, res, next) {
  const token = req.cookies?.token;
  req.user = null;

  if (!token) return next();

  req.user = getUser(token);
  return next();
}

function restrictTo(roles) {
  return (req, res, next) => {
    if (!req.user) return res.redirect("/login");
    if (!roles.includes(req.user.role)) return res.end("Unauthorized");

    return next();
  };
}

module.exports = {
  checkForAuthentication,
  restrictTo,
};
