const express =require('express');
const app =express();

app.get("/server",(req,res)=>{
    res.send("this is test routes")
})

app.listen(8080,()=>{
    console.log("server is listen on port")
})