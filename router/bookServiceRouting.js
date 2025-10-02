const express = require('express')

const BookServices = require('../model/bookServiceModal')

const bookserviceRouting = express.Router()

bookserviceRouting.post("/bookservice", async (req, res) => {
    const subserviceData = new BookServices(req.body)
    const result = await subserviceData.save()
    if (result._id) {
        res.send("Book Service Inserted")
    }
    else {
        res.send("Unable to insert Record")
    }
})

bookserviceRouting.get("/bookservice", async (req, res) => {
    try {
        const result = await BookServices.find()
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
bookserviceRouting.delete("/bookservice/:sid", async (req, res) => {
    try {
        const ssid = req.params.ssid
        const result = await BookServices.deleteOne({ _id: ssid })
        if (result.deletedCount > 0) {
            res.send("Record Deleted")
        } else {
            res.send("Unable to Delete The Record")
        }
    } catch (err) {
        console.log(err);
    }
})



bookserviceRouting.put("/bookservice/:sid", async (req, res) => {
    try {
        const ssid = req.params.ssid
        const result = await BookServices.updateOne({ _id: ssid }, { $set: req.body })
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
module.exports= bookserviceRouting