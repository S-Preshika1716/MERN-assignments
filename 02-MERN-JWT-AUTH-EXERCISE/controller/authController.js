const authService = require("../service/authServices");
const generateToken = require("../utils/generateToken");

const cookieOptions = () => ({
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "strict",
  maxAge: 24 * 60 * 60 * 1000,
  path: "/"
});

exports.register = async (req, res, next) => {
  try {
    const user = await authService.registerUser(req.body);
    res.status(201).json({ success: true, message: "User registered successfully", data: user });
  } catch (err) { next(err); }
};

exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ success: false, message: "Email and password are required" });
    const user = await authService.loginUser(email, password);
    const token = generateToken(user._id);
    res.cookie("token", token, cookieOptions());
    res.json({ success: true, message: "Login successful", data: user });
  } catch (err) { next(err); }
};

exports.logout = (req, res) => {
  res.clearCookie("token", { ...cookieOptions(), maxAge: undefined, expires: new Date(0) });
  res.json({ success: true, message: "Logged out successfully" });
};

exports.me = (req, res) => {
  res.json({ success: true, data: req.user });
};
