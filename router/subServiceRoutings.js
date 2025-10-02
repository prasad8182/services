const express = require('express')

const SubService = require('../model/subServiceModal')

const subServiceRouting = express.Router();

subServiceRouting.post("/subservice", async (req, res) => {
    const subserviceData = new SubService(req.body)
    const result = await subserviceData.save()
    if (result._id) {
        res.send("SubService Added Successfully")
    }
    else {
        res.send("Unable to add Sub Service")
    }
})

subServiceRouting.get("/subservice", async (req, res) => {
    try {
        const result = await SubService.find()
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
subServiceRouting.delete("/subservice/:ssid", async (req, res) => {
    try {
        const ssid = req.params.ssid
        const result = await SubService.deleteOne({ _id: ssid })
        if (result.deletedCount > 0) {
            res.send("Record Deleted")
        } else {
            res.send("Unable to Delete The Record")
        }
    } catch (err) {
        console.log(err);
    }
})

subServiceRouting.get("/subservice/:ssid", async (req, res) => {
    try {
        const ssid = req.params.ssid
        const result = await SubService.findOne({ _id: ssid })
        res.send(result)
    } catch (err) {
        console.log(err);
    }
})

subServiceRouting.get("/subservicename/:sname", async (req, res) => {
    try {
        const sname = req.params.sname
        const result = await SubService.find({ sname: sname })
        res.send(result)
    } catch (err) {
        console.log(err);
    }
})

subServiceRouting.put("/subservice/:ssid", async (req, res) => {
    try {
        const ssid = req.params.ssid
        const result = await SubService.updateOne({ _id: ssid }, { $set: req.body })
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
module.exports= subServiceRouting