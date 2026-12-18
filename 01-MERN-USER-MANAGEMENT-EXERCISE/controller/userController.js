const service=require("../service/userServices");
exports.create=async(req,res,next)=>{try{const data=await service.createUser(req.body);res.status(201).json({success:true,message:"User created successfully",data});}catch(e){next(e);}};
exports.list=async(req,res,next)=>{try{const data=await service.listUsers();res.json({success:true,count:data.length,data});}catch(e){next(e);}};
exports.get=async(req,res,next)=>{try{const data=await service.findUser(req.params.id);if(!data)return res.status(404).json({success:false,message:"User not found"});res.json({success:true,data});}catch(e){next(e);}};
exports.update=async(req,res,next)=>{try{const data=await service.updateUser(req.params.id,req.body);if(!data)return res.status(404).json({success:false,message:"User not found"});res.json({success:true,message:"User updated successfully",data});}catch(e){next(e);}};
exports.remove=async(req,res,next)=>{try{const data=await service.removeUser(req.params.id);if(!data)return res.status(404).json({success:false,message:"User not found"});res.json({success:true,message:"User deleted successfully"});}catch(e){next(e);}};
