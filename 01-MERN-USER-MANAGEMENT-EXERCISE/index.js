require("dotenv").config();
const express=require("express"); const connectDB=require("./config/db");
const app=express(); app.use(express.json());
app.get("/health",(req,res)=>res.json({status:"OK",message:"Server is running"}));
app.use("/api/users",require("./routes/userRoute"));
app.use((req,res)=>res.status(404).json({success:false,message:"Route not found"}));
app.use(require("./middleware/errorMiddleware"));
const PORT=process.env.PORT||5000;
connectDB().then(()=>app.listen(PORT,()=>console.log(`Server running on ${PORT}`))).catch(err=>{console.error(err);process.exit(1);});
