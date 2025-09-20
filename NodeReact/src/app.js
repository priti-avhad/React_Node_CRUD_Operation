let express=require("express");
let app=express();
const bodyParser = require("body-parser");
let cors=require("cors");

let conn=require("./config/db")
let router=require("./routes/route.js");
const { rmSync } = require("fs");

app.use(cors({
    origin: "http://localhost:5173", // frontend origin
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type"]
  }));
  


app.use(bodyParser.urlencoded({extended:true}));
app.use(express.json());
app.use("/",router);


module.exports=app;