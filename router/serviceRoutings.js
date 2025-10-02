const express = require("express")
const Service = require('../model/serviceModal')
const serviceRouting = express.Router();

serviceRouting.post("/service", async (req, res) => {
    try {
        const { sname, description } = req.body
        const checkBefore = await Service.findOne({ sname: sname })
        if (checkBefore) {
            return res.send("Service Already Exist")
        }
        else {
            const serviceData = new Service(req.body)
            const result = await serviceData.save()
            if (result._id) {
                res.send('Service Added Successfully')
            }
            else {
                res.send('Unable to add the service')
            }
        }
    } catch (err) {
        res.send(err)
    }
})
serviceRouting.get("/service", async (req, res) => {
    try {
        const result = await Service.find()
        if (result.length > 0) {
            res.send(result)
        }
        else {
            res.send('No Record Found')
        }
    } catch (err) {
        console.log(err);
    }
})

serviceRouting.delete("/service/:sid", async (req, res) => {
    try {
        const sid = req.params.sid
        const result = await Service.deleteOne({ _id: sid })
        if (result.deletedCount > 0) {
            res.send("Record Deleted")
        }
        else {
            res.send("Unable to delete the record")
        }
    }
    catch (err) {
        res.send(err)
    }

})

serviceRouting.get("/service/:sid", async (req, res) => {
    try {
        const sid = req.params.sid
        const result = await Service.findOne({ _id: sid })
        res.send(result)
    } catch (err) {
        res.send(err)
    }
})

serviceRouting.put("/service/:sid", async (req, res) => {
    try {
        const sid = req.params.sid
        const result = await Service.updateOne({ _id: sid }, { $set: req.body })
        if (result.modifiedCount > 0) {
            res.send("Service Updated")
        }
        else {
            res.send("Unable to Update the Service")
        }
    } catch (err) {
        res.send(err)
    }
})




module.exports = serviceRouting