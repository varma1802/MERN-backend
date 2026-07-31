const mongoose=require("mongoose");
const express=require("express");
const cors=require("cors");
require("dotenv").config();

const app=express();
app.use(express.json());
app.use(cors());

const userRouter=require("./Routers/user");
app.use("/api/users",userRouter);

app.get("/", (req, res) => res.send("OK"));

mongoose
.connect(process.env.MONGO_URL)
.then(()=>{
    console.log("MongoDB connected successfully");
})
.catch((err)=>{
    console.error("MongoDB not connected ", err);
})
app.listen(5000,()=>{
    console.log("Server is running on port 5000");
});