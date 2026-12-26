require("dotenv").config();
const path=require("path");
const express=require("express");
const cookieParser=require("cookie-parser")

const userRoute=require("./routes/user");


const app=express();
const PORT=8000;

//mongo db connection

const { connectMongoDb } = require("./connection");
const { checkForAuthenticationCookie } = require("./middlewares/authentication");

connectMongoDb(process.env.MONGO_URL)
    .then(() => console.log("MongoDB Connected"))
    .catch(err => console.log("MongoDB Error", err));


//view engine set kiya
app.set("view engine", "ejs");
app.set("views",path.resolve("./views"));


//middleware
app.use(express.urlencoded({extended:false}));
app.use(cookieParser());
app.use(checkForAuthenticationCookie("token"));


app.get("/",(req,res)=>{ 
    res.render("home",{
        user:req.user,
    });
})

app.use("/user",userRoute);


app.listen(PORT,()=>(console.log(`Server started at PORT ${PORT}`)));