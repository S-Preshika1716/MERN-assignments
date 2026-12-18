const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[^A-Za-z0-9]).{8,}$/;

const userSchema = new mongoose.Schema({
  name: { type: String, required: [true, "Name is required"], trim: true, minlength: [1, "Name cannot be empty"] },
  email: { type: String, required: [true, "Email is required"], unique: true, lowercase: true, trim: true,
    match: [emailRegex, "Please enter a valid email"] },
  password: { type: String, required: [true, "Password is required"], minlength: [8, "Password must be at least 8 characters"],
    validate: { validator: value => passwordRegex.test(value), message: "Password must contain an uppercase letter, a lowercase letter and a special character" },
    select: false },
  age: { type: Number, required: [true, "Age is required"], min: [18, "Age must be 18 or above"] },
  role: { type: String, enum: ["USER", "ADMIN"], default: "USER" }
}, {
  timestamps: true,
  toJSON: { transform: (doc, ret) => { delete ret.password; return ret; } },
  toObject: { transform: (doc, ret) => { delete ret.password; return ret; } }
});

userSchema.pre("save", async function () {
  if (this.isModified("password")) this.password = await bcrypt.hash(this.password, 10);
});
userSchema.methods.comparePassword = function (plainPassword) {
  return bcrypt.compare(plainPassword, this.password);
};
module.exports = mongoose.model("User", userSchema);
