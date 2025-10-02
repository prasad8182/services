const express = require("express");
const studentRounting = require("./router/studentRoutings");
const registerRouting = require("./router/registerRoutings");
const serviceRouting = require("./router/serviceRoutings");
const subServiceRouting = require("./router/subServiceRoutings");
const serviceProviderRouting = require("./router/serviceProviderRoutings");
const bookserviceRouting = require("./router/bookServiceRouting");
const contactusRouting = require("./router/contactusRoutings");
const cors=require("cors");
require('./dbconfig/dbconfig')
const app = express()
app.use(cors())
app.use(express.json())
app.use("/",serviceRouting)
app.use("/",studentRounting)
app.use("/",registerRouting)
app.use("/",subServiceRouting)
app.use("/",serviceProviderRouting)
app.use("/",bookserviceRouting)
app.use("/",contactusRouting)
const port =4000;

app.listen(port,()=>{
  console.log(`server starts on the port number ${port}`);
})