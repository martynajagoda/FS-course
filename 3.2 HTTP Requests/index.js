import express from "express";
const app = express();
const port = 3000;

app.get("/", (req,res)=>{
      res.send("hi");
});

app.get("/about", (req,res)=>{
      res.send("meow");
});

app.listen(port, ()=>{
      console.log("Sever started");
});