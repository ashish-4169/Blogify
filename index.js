const path=require("path");
const express=require("express");

const userRoute=require("./routes/user");


const app=express();
const PORT=8000;

//mongo db connection
require("dotenv").config();

const { connectMongoDb } = require("./connection");

connectMongoDb(process.env.MONGO_URL)
    .then(() => console.log("MongoDB Connected"))
    .catch(err => console.log("MongoDB Error", err));


//view engine set kiya
app.set("view engine", "ejs");
app.set("views",path.resolve("./views"));


//middleware
app.use(express.urlencoded({extended:false}));


app.get("/",(req,res)=>{ 
    res.render("home");
})

app.use("/user",userRoute);


app.listen(PORT,()=>(console.log(`Server started at PORT ${PORT}`)));