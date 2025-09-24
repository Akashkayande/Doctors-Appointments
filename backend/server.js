import express from "express"
import cors from "cors"
import "dotenv/config.js"
import connectDB from "./config/mongodb.js"
import connectCloudinary from "./config/cloudinary.js"
import adminRouter from "./routes/adminRoutes.js"
import doctorRouter from "./routes/doctorRoutes.js"
import userRouter from "./routes/userRoutes.js"

const app = express()
const port = process.env.PORT || 4000

connectDB();
connectCloudinary();

app.use(express.json());
app.use(cors());

app.get("/",(req,res)=>{
    res.send("API WORKING")
});
app.use("/api/admin",adminRouter)
app.use("/api/doctor",doctorRouter)
app.use('/api/user',userRouter);

app.listen(port,()=>console.log("server is running on : ",port))
