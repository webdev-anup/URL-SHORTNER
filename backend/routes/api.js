const express = require("express");
const { restrictTo } = require("../middlewares/auth");
const { handleGetMyURLs, handleGetAllURLs } = require("../constrollers/url");
const router = express.Router();

router.get("/me", (req, res) => {
  if (!req.user) return res.status(401).json({ error: "Not logged in" });
  const { _id, name, email, role } = req.user;
  return res.json({ user: { _id, name, email, role } });
});

router.get("/urls", restrictTo(["NORMAL", "ADMIN"]), handleGetMyURLs);
router.get("/admin/urls", restrictTo(["ADMIN"]), handleGetAllURLs);

module.exports = router;