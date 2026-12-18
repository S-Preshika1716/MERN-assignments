const service=require("../service/userServices");
const User=require("../model/userSchema");
exports.list=async(req,res,next)=>{try{const data=await service.getAllUsers();res.json({success:true,message:"Users fetched successfully",count:data.length,data});}catch(e){next(e);}};
exports.get=async(req,res,next)=>{try{const data=await service.getUserById(req.params.id);if(!data)return res.status(404).json({success:false,message:"User not found"});res.json({success:true,message:"User fetched successfully",data});}catch(e){next(e);}};
exports.update=async(req,res,next)=>{try{
 if(!Object.keys(req.body).length)return res.status(400).json({success:false,message:"No fields provided to update"});
 if(req.user.role!=="ADMIN" && "role" in req.body)return res.status(403).json({success:false,message:"Only ADMIN can change a role"});
 const data=await service.updateUser(req.params.id,req.body);
 if(!data)return res.status(404).json({success:false,message:"User not found"});
 res.json({success:true,message:"User updated successfully",data});
 }catch(e){next(e);}};
exports.remove=async(req,res,next)=>{try{const data=await service.deleteUser(req.params.id);if(!data)return res.status(404).json({success:false,message:"User not found"});res.json({success:true,message:"User deleted successfully"});}catch(e){next(e);}};
