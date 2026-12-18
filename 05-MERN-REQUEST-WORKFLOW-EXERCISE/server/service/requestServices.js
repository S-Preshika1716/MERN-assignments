const Request=require("../model/requestSchema");
const EDITABLE=["loanType","amount","tenureMonths","purpose"];
function fail(status,message){const e=new Error(message);e.statusCode=status;throw e;}
function validate(data){
 const errors=[];
 if(!["HOME","PERSONAL","EDUCATION","VEHICLE"].includes(data.loanType))errors.push("Loan type must be HOME, PERSONAL, EDUCATION or VEHICLE");
 if(!Number.isFinite(Number(data.amount))||Number(data.amount)<10000||Number(data.amount)>10000000)errors.push("Amount must be between 10,000 and 10,000,000");
 if(!Number.isInteger(Number(data.tenureMonths))||Number(data.tenureMonths)<6||Number(data.tenureMonths)>360)errors.push("Tenure must be a whole number from 6 to 360");
 if(typeof data.purpose!=="string"||data.purpose.trim().length<10||data.purpose.trim().length>200)errors.push("Purpose must be 10 to 200 characters");
 if(errors.length){const e=new Error("Validation failed");e.statusCode=400;e.errors=errors;throw e;}
}
async function create(user,data){validate(data);return Request.create({user:user._id,loanType:data.loanType,amount:Number(data.amount),tenureMonths:Number(data.tenureMonths),purpose:data.purpose});}
async function my(user){return Request.find({user:user._id,isDeleted:{$ne:true}}).populate("reviewedBy","name email");}
async function all(){return Request.find({status:{$ne:"DRAFT"},isDeleted:{$ne:true}}).populate("user","name email role").populate("reviewedBy","name email");}
async function one(id){return Request.findOne({_id:id,isDeleted:{$ne:true}}).populate("user","name email role").populate("reviewedBy","name email");}
async function findForAction(id,user,action){
 const doc=await Request.findOne({_id:id,isDeleted:{$ne:true}});
 if(!doc)return null;
 if(!doc.user.equals(user._id))fail(403,"Access denied: only the owner can edit, submit, cancel or discard this request");
 const required=action==="cancel"?"PENDING":"DRAFT";
 if(doc.status!==required){
  const messages={edit:"Only DRAFT requests can be edited",submit:"Only DRAFT requests can be submitted",discard:"Only DRAFT requests can be discarded",cancel:"Only PENDING requests can be cancelled"};
  fail(409,messages[action]);
 }
 return doc;
}
async function update(id,user,data){
 const keys=Object.keys(data);if(!keys.length)fail(400,"No fields provided to update");
 if(keys.some(k=>!EDITABLE.includes(k)))fail(400,"Only loanType, amount, tenureMonths and purpose can be edited");
 const doc=await findForAction(id,user,"edit");if(!doc)return null;
 validate({...doc.toObject(),...data});keys.forEach(k=>doc[k]=data[k]);await doc.save();return doc;
}
async function submit(id,user){const doc=await findForAction(id,user,"submit");if(!doc)return null;doc.status="PENDING";doc.submittedAt=new Date();await doc.save();return doc;}
async function discard(id,user){const doc=await findForAction(id,user,"discard");if(!doc)return null;doc.isDeleted=true;doc.deletedAt=new Date();await doc.save();return doc;}
async function cancel(id,user){const doc=await findForAction(id,user,"cancel");if(!doc)return null;doc.status="CANCELLED";await doc.save();return doc;}
async function decide(id,admin,data){
 if(!["APPROVED","REJECTED"].includes(data.status))fail(400,"Status must be APPROVED or REJECTED");
 if(data.status==="REJECTED"&&!String(data.remarks||"").trim())fail(400,"Remarks are required when rejecting a request");
 if(String(data.remarks||"").length>300)fail(400,"Remarks cannot exceed 300 characters");
 const doc=await Request.findOne({_id:id,isDeleted:{$ne:true}});if(!doc)return null;
 if(doc.status!=="PENDING")fail(409,"Only PENDING requests can be approved or rejected");
 doc.status=data.status;doc.reviewedBy=admin._id;doc.reviewedAt=new Date();doc.remarks=data.remarks||"";await doc.save();return doc;
}
module.exports={create,my,all,one,update,submit,discard,cancel,decide};
