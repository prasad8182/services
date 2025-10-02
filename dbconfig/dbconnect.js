const mysql = require('mysql2')

const connection = mysql.createConnection({
    host:'localhost',
    port:3306,
    user:"root",
    password:"prasad",
    database:'db4pmsept'
})

connection.connect((err)=>{
    if(err) throw err
    console.log("Connected To the Database");
})

module.exports=connection;