const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const userRouter = require("./routers/userRouter");
const users = require("./models/usersModel")
const app = express();


app.use(cors());
app.use(bodyParser.urlencoded({extended : true}));
app.use(bodyParser.json());

app.use("/users", userRouter);




// Home Route
app.get("/", (req, res) => {
    res.sendFile(__dirname + "/views/index.html")
})

//route not found 
app.use((req,res,next)=>{
    res.status(404).json({message : "Route Not Founnd"})
})

//Server Error
app.use((err, req, res, next) =>{
    res.status(500).json({message : "Out Of Service."})
})


module.exports = app;