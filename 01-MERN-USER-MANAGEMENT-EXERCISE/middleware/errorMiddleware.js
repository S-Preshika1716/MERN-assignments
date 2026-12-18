module.exports=function(err,req,res,next){
 let status=err.statusCode||500, message=err.message||"Internal server error";
 let errors=err.errors;
 if(err.name==="ValidationError"){status=400;message="Validation failed";errors=Object.values(err.errors).map(x=>x.message);}
 if(err.code===11000){status=409;message="Email already exists";}
 if(err.name==="CastError"){status=400;message="Invalid user id";}
 if(status===500)message="Internal server error";
 const body={success:false,message}; if(errors)body.errors=errors; res.status(status).json(body);
};
