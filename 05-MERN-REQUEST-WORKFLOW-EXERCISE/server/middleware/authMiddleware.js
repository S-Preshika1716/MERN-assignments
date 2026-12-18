const jwt = require("jsonwebtoken");
const User = require("../model/userSchema");

async function protect(req, res, next) {
  try {
    const token = req.cookies && req.cookies.token;
    if (!token) return res.status(401).json({ success: false, message: "Not authorized, please login" });
    let decoded;
    try { decoded = jwt.verify(token, process.env.JWT_SECRET); }
    catch (err) { return next(err); }
    const user = await User.findById(decoded.id);
    if (!user) return res.status(401).json({ success: false, message: "User no longer exists" });
    req.user = user;
    next();
  } catch (err) { next(err); }
}

function authorizeRoles(...roles) {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      const required = roles.length === 1 ? roles[0] : roles.join(" or ");
      return res.status(403).json({ success: false, message: `Access denied: ${required} role required` });
    }
    next();
  };
}

function ownProfileOrAdmin(req, res, next) {
  if (req.user.role === "ADMIN" || req.user._id.toString() === req.params.id) return next();
  return res.status(403).json({ success: false, message: "Access denied: you can only access your own profile" });
}
module.exports = { protect, authorizeRoles, ownProfileOrAdmin };
