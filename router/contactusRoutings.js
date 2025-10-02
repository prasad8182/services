const express = require('express')
const nodemailer = require('nodemailer')
const contactusRouting = express.Router()

contactusRouting.post('/contactus', (req, res) => {
    try {
        const { name, email, phone, subject, message } = req.body;

        const transport = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: "pavankumarbogasamudram@gmail.com",
                pass: "rsdh vtny lfdu hxhf"
            }
        })
        const mailOptions = {
            from: `${email}`,
            to: "pavankumarbogasamudram@gmail.com",
            subject: `Contact Us Page ${subject}`,
            text: `Name:${name} \n Email : ${email} \n Phone : ${phone} \n Subject : ${subject} \n Message : ${message}`
        }
        transport.sendMail(mailOptions ,(error , info)=>{
            if(error) throw error;
            res.send({status:true,message:"Mail Sent successfully"})
            console.log('Mail Sent Successfully');
        });
    }
    catch (err) {
        res.send({status:'false',message:'Something Went wrong'})
    }
})

module.exports = contactusRouting