const express=require('express');
const app=express();
const path=require("path");
const studentRoutes=require('./routes/student.route');
// const app=express();
app.use(express.json());
app.use(express.static(path.join(__dirname,"public")));
app.use("/api/students",studentRoutes)
const PORT=5000;
app.listen(PORT,()=>{
    console.log("Sever running in 5000");
    
})