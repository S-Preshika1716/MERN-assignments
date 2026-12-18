require("dotenv").config();
const connectDB=require("../config/db"); const User=require("../model/userSchema");
async function main(){
 await connectDB();
 const email=process.env.ADMIN_EMAIL;
 const existing=await User.findOne({email});
 if(existing){console.log("Admin already exists:",email);process.exit(0);}
 await User.create({name:process.env.ADMIN_NAME,email,password:process.env.ADMIN_PASSWORD,age:Number(process.env.ADMIN_AGE),role:"ADMIN"});
 console.log("Admin created:",email);
 process.exit(0);
}
main().catch(err=>{console.error(err);process.exit(1);});
