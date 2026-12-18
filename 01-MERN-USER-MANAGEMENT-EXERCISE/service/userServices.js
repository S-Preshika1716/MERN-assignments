const User = require("../model/userSchema");
const bcrypt = require("bcryptjs");
const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[^A-Za-z0-9]).{8,}$/;

function validateFields(data, creating = false) {
  const errors = [];
  if (creating || "name" in data) if (!String(data.name || "").trim()) errors.push("Name is required");
  if (creating || "email" in data) {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(data.email || ""))) errors.push("Please enter a valid email");
  }
  if (creating || "password" in data) if (!passwordRegex.test(String(data.password || ""))) errors.push("Password must be at least 8 characters and contain uppercase, lowercase and special characters");
  if (creating || "age" in data) if (!Number.isInteger(Number(data.age)) || Number(data.age) < 18) errors.push("Age must be 18 or above");
  if ("role" in data && !["USER","ADMIN"].includes(data.role)) errors.push("Role must be USER or ADMIN");
  return errors;
}
async function createUser(data) {
  const errors = validateFields(data, true);
  if (errors.length) { const e = new Error("Validation failed"); e.statusCode=400; e.errors=errors; throw e; }
  const user = await User.create({ name:data.name, email:data.email, password:data.password, age:Number(data.age), role:data.role || "USER" });
  return user;
}
async function listUsers(){ return User.find(); }
async function findUser(id){ return User.findById(id); }
async function updateUser(id,data){
  if (!Object.keys(data).length) { const e=new Error("No fields provided to update"); e.statusCode=400; throw e; }
  const allowed=["name","email","password","age","role"];
  const bad=Object.keys(data).filter(k=>!allowed.includes(k));
  if(bad.length){const e=new Error("Only name, email, password, age and role can be updated");e.statusCode=400;throw e;}
  const errors=validateFields(data,false);
  if(errors.length){const e=new Error("Validation failed");e.statusCode=400;e.errors=errors;throw e;}
  const user=await User.findById(id).select("+password");
  if(!user)return null;
  Object.keys(data).forEach(k=>user[k]=k==="age"?Number(data[k]):data[k]);
  await user.save(); return user;
}
async function removeUser(id){return User.findByIdAndDelete(id);}
module.exports={createUser,listUsers,findUser,updateUser,removeUser};
