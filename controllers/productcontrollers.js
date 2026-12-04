//create oprations
const product=require('../models/productmodels')
let createproduct=async (req,res)=>{
try {
  await product.create(req.body)
  res.status(200).json({msg:"product saved"})
} catch (error) {
    res.json({msg:error.message})
}
}

let bulkproducts=async (req,res)=>{
try {
  await product.insertMany(req.body)
  res.status(201).json({msg:"product saved"})
} catch (error) {
    res.json({msg:error.message})
}
}
//readoperations
let fetchallproducts=async (req,res)=>{
try {
        let fetchproducts = await product.find();
        res.status(200).json(fetchproducts)
} catch (error) {
    res.json({msg:error.message})
}
}
let fetchproduct = async(req,res)=>{
    try{
       let productid = req.query.pid
       let productone = await product.findOne({_id:productid})
       res.status(200).json(productone)
    } catch(error){
        res.json({msg:error.message})
    }
}
//update product
let updateproduct=async (req,res)=>{
try {
  let productid=req.params.id
   await product.findByIdAndUpdate(productid,req.body)
   res.json({msg:"Product is updated"})
  } catch (error) {
    res.json({msg:error.message})
}
}
//delete
let deleteproduct=async (req,res)=>{
try {
let proid=req.params.id
await product.findByIdAndDelete(proid)
 res.json({msg:"Product is deleted"})
} catch (error) {
    res.json({msg:error.message})
}
}
module.exports = {createproduct,bulkproducts,fetchallproducts,fetchproduct,updateproduct,deleteproduct}