const express = require("express")

const Register = require('../model/registerModal')

const registerRouting = express.Router()

registerRouting.post("/register", async (req, res) => {
    try {
        const registerData = new Register(req.body)
        const result = await registerData.save()
        if(result){
            res.send({status:'success',message:'Registered Successfully'})
        }
        else{
            res.send({status:'failed',message:'Registration Failed'})
        }
    } catch (err) {
        res.send(err)
    }
})

registerRouting.post("/logins",async(req,res)=>{
    const {email,password} = req.body;
    const exist =await Register.findOne({email: email})
    if(!exist){
        res.send({status:"failed",message:"User not Found"})
    }
    else if(exist.password !== password){
        res.send({status:"failed",message:"Password Incorrect"})
    }
    else{
        res.send({status:"success" , message:exist})
    }
})

module.exports=registerRouting