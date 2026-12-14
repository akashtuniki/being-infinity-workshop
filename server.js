const express=require("express");
const app=express();
const port=process.env.PORT || 5000;
app.use(express.static("frontend"));
app.use(express.json());
console.log("In frontend");
const users=[
    {   "id": 1,
        "name":"Tunuki Akash",
        "image":"john.png",
        "gender":"Male"
    },
    {
        "id": 2,
        "name":"Jane Doe",
        "image":"jane.png",
        "gender":"Female"
    }
]
var newId=3;

app.get("/api/users", (req, res)=>{
    if(users.length==0){
        res.status(200).json({
            "message":"0 users found"
        })
    }
    res.status(200).json(users);
});
app.get("/api/users/randomuser", function(req, res){
    //geet a random user from the users array and return it
    var randomIndex=Math.floor(Math.random()*users.length);
    return res.status(200).json(users[randomIndex]);
});
app.post("/api/users", function(req, res){
    if(!req.body.name){
        res.status(400).json({"message":"Name is required"})
    }
    const newUser={
        "id": newId++,
        "name": req.body.name,
        "image": req.body.image,
        "gender": req.body.gender
    };
    users.push(newUser);
    return res.status(201).json({
        "message":"User added successfully",
        newUser
    });
});
function findIndex(id){
    for(var i=0;i<users.length;i++){
        if(users[i].id===id){
            return i;
        }
    }
    return -1;
}
app.get("/api/users/:id", function(req, res){
    var id=Number(req.params.id);
    var index=findIndex(id);
    if(index==-1){
        res.status(400).json({
            "message":"User not found"
        });
    } else {
        return res.status(200).json(users[index]);
    }
});
app.patch("/api/users/:id", function(req, res){
    var id=Number(req.params.id);
    var index=findIndex(id);
    if(index==-1){
        res.status(400).json({
            "message":"User not found"
        });
    } 
    if(req.body.name){
        users[index].name=req.body.name;
    }
    if(req.body.image){
        users[index].image=req.body.image;
    }
    if(req.body.gender){
        users[index].gender=req.body.gender;
    }
    return res.status(200).json({
        "message":"User updated successfully",
        "user": users[index]
    });
});
app.delete("/api/users/:id", function(req, res){
    var id=Number(req.params.id);
    var index=findIndex(id);
    if(index==-1){
        res.status(400).json({
            "message":"User not found"
        });
    } else {
        users.splice(index, 1);
        return res.status(200).json({
            "message":"User deleted successfully"
        });
    }
});

app.listen(port,function()
{
    console.log("server is running on port :http://localhost:"+port);
});
