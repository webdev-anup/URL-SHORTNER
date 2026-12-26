const bcrypt = require("bcryptjs");
const User = require("../models/user");
const { setUser } = require("../service/auth");

const cookieOptions = { httpOnly: true, sameSite: "lax" };

function safeUser(user) {
  return { _id: user._id, name: user.name, email: user.email, role: user.role };
}

async function handleUserSignup(req, res) {
  const { name, email, password } = req.body;
  if (!name || !email || !password)
    return res.status(400).json({ error: "All fields are required" });

  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hashedPassword });
    res.cookie("token", setUser(user), cookieOptions);
    return res.status(201).json({ user: safeUser(user) });
  } catch (err) {
    console.error("Signup error:", err);
    if (err.code === 11000)
      return res.status(409).json({ error: "Email already registered" });
    return res.status(500).json({ error: "Something went wrong" });
  }
}

async function handleUserLogin(req, res) {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user) return res.status(401).json({ error: "Invalid email or password" });

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) return res.status(401).json({ error: "Invalid email or password" });

  res.cookie("token", setUser(user), cookieOptions);
  return res.json({ user: safeUser(user) });
}

function handleUserLogout(req, res) {
  res.clearCookie("token");
  return res.json({ message: "Logged out" });
}

module.exports = { handleUserSignup, handleUserLogin, handleUserLogout };