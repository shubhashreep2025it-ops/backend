const mongoose=require('mongoose')
let productschema=new mongoose.Schema({
  title:{type:String,required:true},
  price:{type:Number,required:true},
  image:{type:String,required:true},
},{timestamps:true})//this timestamp provides created time and updated time
let product=mongoose.model('products',productschema)//(arg1:collectionname,arg2:schemaname)
//whatever name is given in the argument name it will convert it small letter and save it in a plural form
module.exports=product