require("dotenv").config();
const express=require("express"),cookieParser=require("cookie-parser"),connectDB=require("./config/db");
const app=express();app.use(express.json());app.use(cookieParser());
app.get("/health",(req,res)=>res.status(200).json({status:"OK",message:"Server is running"}));
app.use("/api/auth",require("./routes/authRoute"));app.use("/api/users",require("./routes/userRoute"));
app.use((req,res)=>res.status(404).json({success:false,message:"Route not found"}));app.use(require("./middleware/errorMiddleware"));
if(!process.env.JWT_SECRET)throw new Error("JWT_SECRET is required");
connectDB().then(()=>app.listen(process.env.PORT||5000,()=>console.log("Server running"))).catch(e=>{console.error(e);process.exit(1);});
