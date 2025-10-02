const express = require("express")
const Student = require('../model/studentModel')
const studentRounting = express.Router()

studentRounting.post("/student", async (req, res) => {
    try {
        const studentdata = new Student(req.body)
        const result = await studentdata.save();
        res.send(result)
    }
    catch (err) {
        res.send(err)
    }
})

studentRounting.get("/student", async (req, res) => {
    try {
        const result = await Student.find()
        res.send(result)
    }
    catch (err) {
        res.send(err)
    }
})

studentRounting.delete("/student/:sid", async (req, res) => {
    try {
        const sid = req.params.sid;
        const result = await Student.deleteOne({ _id: sid })
        res.send(result)
    }
    catch (err) {
        console.log(err);
    }
})

studentRounting.get("/student/:sid", async (req, res) => {
    try {
        const sid = req.params.sid
        const result = await Student.findOne({_id: sid})
        res.send(result)
    }
    catch (err) {
        console.log(err);
    }
})

studentRounting.put("/student/:sid",async(req,res)=>{
    try{
        const sid = req.params.sid;
        const result = await Student.updateOne({_id:sid},{$set:req.body})
        res.send(result)
    }
    catch(err){
        console.log(err);        
    }
})
module.exports = studentRounting;