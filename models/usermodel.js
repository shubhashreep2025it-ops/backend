const mongoose=require('mongoose')
let userschema=new mongoose.Schema({
    username:{type:String,required:true,unique:true},//unique:doesnot allow the duplicates
    password:{type:String,required:true,min:8},//password must contain the minimum length of 8
    email:{type:String,required:true,unique:true},
    role:{type:String,enum:["Seller","Buyer","Admin"],required:true},
    
},{timestamps:true})
let Users=mongoose.model('users',userschema)
module.exports=Users