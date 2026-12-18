const s=require("../service/requestServices");
exports.create=async(req,res,next)=>{try{const data=await s.create(req.user,req.body);res.status(201).json({success:true,message:"Draft created successfully",data});}catch(e){next(e);}};
exports.my=async(req,res,next)=>{try{const data=await s.my(req.user);res.json({success:true,message:"Requests fetched successfully",count:data.length,data});}catch(e){next(e);}};
exports.all=async(req,res,next)=>{try{const data=await s.all();res.json({success:true,message:"Requests fetched successfully",count:data.length,data});}catch(e){next(e);}};
exports.one=async(req,res,next)=>{try{const data=await s.one(req.params.id);if(!data)return res.status(404).json({success:false,message:"Request not found"});if(req.user.role==="ADMIN"&&data.status==="DRAFT")return res.status(404).json({success:false,message:"Request not found"});if(req.user.role==="USER"&&!data.user._id.equals(req.user._id))return res.status(403).json({success:false,message:"Access denied: you can only access your own requests"});res.json({success:true,message:"Request fetched successfully",data});}catch(e){next(e);}};
async function action(fn,req,res,next,message){try{const data=await fn();if(!data)return res.status(404).json({success:false,message:"Request not found"});res.json({success:true,message,data});}catch(e){next(e);}}
exports.update=(req,res,next)=>action(()=>s.update(req.params.id,req.user,req.body),req,res,next,"Draft updated successfully");
exports.submit=(req,res,next)=>action(()=>s.submit(req.params.id,req.user),req,res,next,"Request submitted successfully");
exports.discard=(req,res,next)=>action(()=>s.discard(req.params.id,req.user),req,res,next,"Draft discarded successfully");
exports.cancel=(req,res,next)=>action(()=>s.cancel(req.params.id,req.user),req,res,next,"Request cancelled successfully");
exports.decide=async(req,res,next)=>{try{const data=await s.decide(req.params.id,req.user,req.body);if(!data)return res.status(404).json({success:false,message:"Request not found"});res.json({success:true,message:data.status==="APPROVED"?"Request approved successfully":"Request rejected successfully",data});}catch(e){next(e);}};
