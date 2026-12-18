const Request=require("../model/requestSchema");
const EDITABLE=["loanType","amount","tenureMonths","purpose"];
function httpError(status,message){const e=new Error(message);e.statusCode=status;return e;}
function validateInput(data){
 const errors=[];
 if(!["HOME","PERSONAL","EDUCATION","VEHICLE"].includes(data.loanType))errors.push("Loan type must be HOME, PERSONAL, EDUCATION or VEHICLE");
 if(!Number.isFinite(Number(data.amount))||Number(data.amount)<10000||Number(data.amount)>10000000)errors.push("Amount must be between 10,000 and 10,000,000");
 if(!Number.isInteger(Number(data.tenureMonths))||Number(data.tenureMonths)<6||Number(data.tenureMonths)>360)errors.push("Tenure must be a whole number from 6 to 360");
 if(typeof data.purpose!=="string"||data.purpose.trim().length<10||data.purpose.trim().length>200)errors.push("Purpose must be 10 to 200 characters");
 if(errors.length){const e=httpError(400,"Validation failed");e.errors=errors;throw e;}
}
async function create(user,data){validateInput(data);return Request.create({user:user._id,loanType:data.loanType,amount:Number(data.amount),tenureMonths:Number(data.tenureMonths),purpose:data.purpose});}
async function my(user){return Request.find({user:user._id}).populate("reviewedBy","name email");}
async function all(){return Request.find().populate("user","name email role").populate("reviewedBy","name email");}
async function one(id){return Request.findById(id).populate("user","name email role").populate("reviewedBy","name email");}
async function update(id,user,data){
 const keys=Object.keys(data); if(!keys.length)throw httpError(400,"No fields provided to update");
 if(keys.some(k=>!EDITABLE.includes(k)))throw httpError(400,"Only loanType, amount, tenureMonths and purpose can be edited");
 const doc=await Request.findById(id); if(!doc)return null;
 if(!doc.user.equals(user._id))throw httpError(403,"Access denied: only the owner can edit or cancel this request");
 if(doc.status!=="PENDING")throw httpError(409,`Request is already ${doc.status} and cannot be changed`);
 validateInput({...doc.toObject(),...data});
 keys.forEach(k=>doc[k]=data[k]); await doc.save(); return doc;
}
async function cancel(id,user){
 const doc=await Request.findById(id); if(!doc)return null;
 if(!doc.user.equals(user._id))throw httpError(403,"Access denied: only the owner can edit or cancel this request");
 if(doc.status!=="PENDING")throw httpError(409,`Request is already ${doc.status} and cannot be changed`);
 doc.status="CANCELLED"; await doc.save(); return doc;
}
async function decide(id,admin,data){
 if(!["APPROVED","REJECTED"].includes(data.status))throw httpError(400,"Status must be APPROVED or REJECTED");
 if(data.status==="REJECTED"&&!String(data.remarks||"").trim())throw httpError(400,"Remarks are required when rejecting a request");
 if(String(data.remarks||"").length>300)throw httpError(400,"Remarks cannot exceed 300 characters");
 const doc=await Request.findById(id); if(!doc)return null;
 if(doc.status!=="PENDING")throw httpError(409,`Request is already ${doc.status} and cannot be changed`);
 doc.status=data.status; doc.remarks=data.remarks||""; doc.reviewedBy=admin._id; doc.reviewedAt=new Date(); await doc.save(); return doc;
}
module.exports={create,my,all,one,update,cancel,decide};
