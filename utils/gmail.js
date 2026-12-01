const nodemailer=require('nodemailer');
require('dotenv').config()
let sendemail=async (email,username)=>{

//create  a transporter
const transporter=await nodemailer.createTransport({
    service:'gmail',
    auth:{
        user:process.env.GMAILUSER,
        pass:process.env.GMAILPASS
    }
})
//Compose your message
let messageformat={
    from: process.env.GMAILUSER, // sender address
    to:email, // list of recipients
    subject: "Account creation", // subject line
    text: `Hi ${username},your account is created successfully `, // plain text body
    html: `<b>Hi ${username},your account is created successfully</b>`, // HTML body
  }

//Send a mail
await transporter.sendMail(messageformat)
console.log("Email is forwaded")
}
module.exports=sendemail
