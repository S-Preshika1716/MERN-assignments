const mongoose=require("mongoose");
const schema=new mongoose.Schema({
 user:{type:mongoose.Schema.Types.ObjectId,ref:"User",required:true},
 loanType:{type:String,required:true,enum:["HOME","PERSONAL","EDUCATION","VEHICLE"]},
 amount:{type:Number,required:true,min:[10000,"Amount must be between 10,000 and 10,000,000"],max:[10000000,"Amount must be between 10,000 and 10,000,000"]},
 tenureMonths:{type:Number,required:true,min:6,max:360,validate:{validator:Number.isInteger,message:"Tenure must be a whole number from 6 to 360"}},
 purpose:{type:String,required:true,trim:true,minlength:10,maxlength:200},
 status:{type:String,enum:["DRAFT","PENDING","APPROVED","REJECTED","CANCELLED"],default:"DRAFT"},
 submittedAt:Date,reviewedBy:{type:mongoose.Schema.Types.ObjectId,ref:"User"},remarks:{type:String,maxlength:300},
 reviewedAt:Date,isDeleted:{type:Boolean,default:false},deletedAt:Date
},{timestamps:true});
module.exports=mongoose.model("Request",schema);
