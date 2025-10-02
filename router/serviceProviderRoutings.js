const express = require('express')

const ServiceProvider = require('../model/serviceProviderModal')

const serviceProviderRouting = express.Router()

serviceProviderRouting.post("/serviceprovider", async (req, res) => {
    const subserviceData = new ServiceProvider(req.body)
    const result = await subserviceData.save()
    if (result._id) {
        res.send("Service Provider Inserted")
    }
    else {
        res.send("Unable to insert Record")
    }
})

serviceProviderRouting.get("/serviceprovider", async (req, res) => {
    try {
        const result = await ServiceProvider.find()
        if (result.length > 0) {
            res.send(result)
        }
        else {
            res.send("No Records Found")
        }
    } catch (err) {
        console.log(err);
    }
})
serviceProviderRouting.delete("/serviceprovider/:sid", async (req, res) => {
    try {
        const ssid = req.params.ssid
        const result = await ServiceProvider.deleteOne({ _id: ssid })
        if (result.deletedCount > 0) {
            res.send("Record Deleted")
        } else {
            res.send("Unable to Delete The Record")
        }
    } catch (err) {
        console.log(err);
    }
})

serviceProviderRouting.get("/serviceprovider/:sname/:subsname", async (req, res) => {
    try {
        const result = await ServiceProvider.find({ sname:req.params.sname , subsname:req.params.subsname })
        if(result.length>0){
            res.send(result)
        }
        else{
            res.send('No Records Found')
        }
    } catch (err) {
        console.log(err);
    }
})

serviceProviderRouting.get("/serviceprovider/:sname", async (req, res) => {
    try {
        const sname = req.params.sname
        const result = await ServiceProvider.find({ sname: sname })
        res.send(result)
    } catch (err) {
        console.log(err);
    }
})

serviceProviderRouting.put("/serviceprovider/:sid", async (req, res) => {
    try {
        const ssid = req.params.ssid
        const result = await ServiceProvider.updateOne({ _id: ssid }, { $set: req.body })
        if(result.modifiedCount>0){
            res.send("Record Updated")
        }
        else{
            res.send("Unable to Update The Records")
        }
    }
    catch (err) {
        console.log(err);
    }
})
module.exports= serviceProviderRouting