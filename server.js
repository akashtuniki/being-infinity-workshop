const express=require("express");
const app=express();
const port=process.env.PORT || 5000;
app.use(express.static("frontend"));
console.log("In frontend");
app.listen(port,function()
{
    console.log("server is running on port :"+port);
    console.log("I am on Earth");
});
