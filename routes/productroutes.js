const express=require('express')
const auth=require('../middlewares/authentication')
let accessroles=require('../middlewares/authorization')
const {createproduct,bulkproducts,fetchallproducts,fetchproduct,updateproduct,deleteproduct}=require('../controllers/productcontrollers')
const router=express.Router();
router.post('/products',auth,accessroles("seller","admin"),createproduct)
router.post('/bulkproducts',auth,accessroles("seller","admin"),bulkproducts)
router.get('/products',auth,fetchproduct)
router.get('/product',auth,fetchproduct)
router.patch('/porduct/:id',auth,auth,accessroles("seller","admin"),updateproduct)
router.delete('/product/:id',auth,auth,accessroles("seller","admin"),deleteproduct)
module.exports=router
