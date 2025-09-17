const express = require("express");

const app = express();

app.use((req,res,next)=>{
    console.log("middleware 1");
    
next();
})

app.use("/welcome",(req,res,next)=>{
    console.log("custom middleware");
req.user = "Guest";
next();
})

app.get("/welcome",(req,res)=>{
res.send(`<h1>Welcome, ${req.user}!</h1>`);
})



app.listen(3000,()=>{
console.log("server is running...");

})