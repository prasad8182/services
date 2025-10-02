const express = require("express");

const studentRounting = require("./mysqlRoutings/studentRouting");

const cors=require("cors");
require("./dbconfig/dbconnect")
const app = express()
app.use(cors())
app.use(express.json())
const port =4000;

app.use("/",studentRounting)

app.listen(port,()=>{
  console.log(`server starts on the port number ${port}`);
})