const User = require("../model/userSchema");

async function registerUser(data) {
  const user = await User.create({
    name: data.name, email: data.email, password: data.password, age: data.age,
    role: "USER"
  });
  return user;
}
async function loginUser(email, password) {
  const user = await User.findOne({ email: String(email).toLowerCase() }).select("+password");
  if (!user) { const e = new Error("User not found with this email"); e.statusCode = 404; throw e; }
  const valid = await user.comparePassword(password);
  if (!valid) { const e = new Error("Incorrect password"); e.statusCode = 401; throw e; }
  return user;
}
module.exports = { registerUser, loginUser };
