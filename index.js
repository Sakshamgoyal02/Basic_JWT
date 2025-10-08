const express = require("express");
const jwt = require("jsonwebtoken");
const app = express();

const PORT = 3000;

const verifyToken = (req, res, next) => {
    const bearerheader = req.headers["authorization"]

    const bearer = bearerheader.split(" ")
    const bearertoken = bearer[1]

    req.token = bearertoken
    next()
    // console.log(bearertoken)
}  

app.get("/api/health", (req, res)=>{
    res.send("api is working fine")
})

app.post("/login", (req, res)=>{
  const user = {
    name:"Harry",
    id:1,
}
  
 jwt.sign({user:user}, "secretkey", (err, token)=>{
    res.json(token)
    // console.log(token)
 })
})

app.post("/api/post", verifyToken, (req, res)=>{
   jwt.verify(req.token, "secretkey", (err, data)=>{
    // console.log(data)
    if(err){
        res.status(403).json("Something went wrong")
    }else{
        res.status(200).json("Post created successfully")
    }
   })
})


app.listen(PORT, ()=>{
    console.log(`server is running at http://localhost:${PORT}`)
})