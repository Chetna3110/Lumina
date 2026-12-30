const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const send = (res, user) =>
  res.json({
    token: jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "7d" }),
    user: { id: user._id, username: user.username, email: user.email },
  });

const text = (v) => (typeof v === "string" ? v.trim() : "");

// case-insensitive match, so older accounts still work
const findByEmail = (email) =>
  User.findOne({ email }).collation({ locale: "en", strength: 2 });

exports.register = async (req, res) => {
  const username = text(req.body?.username);
  const email = text(req.body?.email).toLowerCase();
  const password = req.body?.password;

  if (!username || !/^\S+@\S+\.\S+$/.test(email))
    return res.status(400).json({ message: "Enter a name and a valid email" });
  if (typeof password !== "string" || password.length < 8)
    return res.status(400).json({ message: "Password needs 8+ characters" });
  if (await findByEmail(email))
    return res.status(400).json({ message: "User already exists" });

  const user = await User.create({
    username,
    email,
    password: await bcrypt.hash(password, 10),
  });
  send(res, user);
};

exports.login = async (req, res) => {
  const email = text(req.body?.email);
  const password = req.body?.password;
  const user = email && (await findByEmail(email));

  if (!user || typeof password !== "string" || !(await bcrypt.compare(password, user.password)))
    return res.status(400).json({ message: "Invalid Credentials" });

  send(res, user);
};