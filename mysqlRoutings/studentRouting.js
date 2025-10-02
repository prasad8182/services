const express = require('express')

const Connection = require('../dbconfig/dbconnect')

const studentRounting = express.Router()

studentRounting.get("/student", (req, res) => {

    try {
        Connection.query("SELECT * FROM student", (err, result) => {
            if (err) throw err;
            res.send(result)
        });
    } catch (err) {
        res.send(err);
    }
});

studentRounting.post("/student", (req, res) => {
    try {
        const { id, name, address } = req.body
        Connection.query(`insert into student (id,name,address) values ("${id}","${name}","${address}" )`, (err, result) => {
            if (err) throw err;
            res.send(result)
        });
    } catch (err) {
        res.send("Server Error");
    }
});

studentRounting.delete("/student/:sid", (req, res) => {
    try {
        const sid = req.params.sid
        Connection.query(`delete from student where id = "${sid}"`, (err, result) => {
            if (err) throw err
            res.send(result)
        })
    } catch (err) {
        res.send("Server Error")
    }
})

studentRounting.get("/student/:sid", (req, res) => {
    try {
        const sid = req.params.sid
        Connection.query(`select * from student where id= "${sid}"`,(err,result)=>{
            if (err) throw err
            res.send(result)
        })
    } catch (err) {
        res.send("Server Error")
    }
})

studentRounting.put("/student/:sid", (req, res) => {
    try {
        const sid = req.params.sid
        const { id, name, address } = req.body
        Connection.query(`update student set name = "${name}" ,address ="${address}" where id= "${sid}"`,(err,result)=>{
            if (err) throw err
            res.send(result)
        })
    } catch (err) {
        res.send("Server Error")
    }
})



module.exports = studentRounting;