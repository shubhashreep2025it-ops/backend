const express=require('express')
const morgan=require('morgan')//used to give the log details and the request made..
const connection=require('./config/db')
require('dotenv').config()//used to access the .env file
let productrouter=require('./routes/productroutes')
let userrouter=require('./routes/userroutes')
//const jwt=require('jsonwebtoken')//used to generate the web token(Session Id)
//const product=require('./models/productmodels')
const limiter=require('./middlewares/ratelimit')
const helmet=require('helmet')
const globalerrors=require('./middlewares/globalcatches')
//const bcrypt=require('bcrypt')//hashing algorithm
//const Users=require('./models/usermodel')
//const sendemail=require('./utils/gmail')
let cors=require('cors')//Cross origin resource sharing request made by frontend to the backend
const app=express();
const port=process.env.PORT ||3000

app.use(express.json())
app.use(morgan('combined'))
app.use(cors())//cross origin resource sharing
app.use(limiter)
app.use(helmet())
app.use('/',productrouter)
app.use('/api',userrouter)
app.use(globalerrorse)
app.get('/health',(req,res)=>{
res.json({msg:"server is active 🟢"})
})

// app.post('/products',async (req,res)=>{
// try {
//   await product.create(req.body)
//   res.status(200).json({msg:"product saved"})
// } catch (error) {
//     res.json({msg:error.message})
// }
// })

// app.post('/bulkproducts',async (req,res)=>{
// try {
//   await product.insertMany(req.body)
//   res.status(201).json({msg:"product saved"})
// } catch (error) {
//     res.json({msg:error.message})
// }
// })

// app.get('/products',async (req,res)=>{
// try {
//   let productslimit = req.query.maxlimit//query parameter
//         let fetchproducts = await product.find().limit(productslimit);
//         res.status(200).json(fetchproducts)
// } catch (error) {
//     res.json({msg:error.message})
// }
// })

// app.delete('/product/:id',async (req,res)=>{
// try {
// let proid=req.params.id
// await product.findByIdAndDelete(proid)
//  res.json({msg:"Product is deleted"})
// } catch (error) {
//     res.json({msg:error.message})
// }
// })

// app.patch('/product/:id',async (req,res)=>{
// try {
//   let productid=req.params.id
//    await product.findByIdAndUpdate(productid,req.body)
//    res.json({msg:"Product is updated"})
//   } catch (error) {
//     res.json({msg:error.message})
// }
// })
//user==routes


// //====Authentication=========
// app.post('/register',async(req,res)=>
// {
//   const {username,password,email,role}=req.body
//   //verify whether they have provided all the details
//   if(!(username&&password&&email&&role))
//   {
//   return res.json({msg:"Missing fields"})
//   }
//   //check whether the already exist or not
// let userfound=await Users.findOne({username})
// if(userfound)
// {
//   return res.json({msg:"User already exist"})
// }
// let hashpassword=await bcrypt.hash(password,10)//this 10 represents cost factor(salt rounds:throws 10 random character at the random places)
// await Users.create({username,password:hashpassword,email,role})
// res.json({msg:"registeration successful"})
// sendemail(email,username);

// })
// app.post('/login',async(req,res)=>{
//   const{email,password}=req.body
//   //c1
//   if(!email || !password)
//   {
//     return res.json({msg:"Missing fields"})
//   }
//   //c2-check the email is correct or not
//   //while sending the resposnse dont reveal which one is correct which will reduce the work for the hacker then they can decode it easily
//   //so always return either password or email is wrong dont mention whih placi is wrong
//   //hashing is better than encryption why because if you encrypt it can be easily decrypyt(the process is reversible)
//   //so we are going for hashing algorithm (bycrpt) which will be slow algorithm so it can be easily decode
//   //Salting:Throwing random character at the random places
//  let userfound= await Users.findOne({email})
//  if(!userfound)
//  {
//   return res.json({msg:"email or User does not exist"})
//  }
//  //c3=whether the password is correct or not
//  //it hashes the password and compares it with he already hashed password which is stored in the db
//  let ispassword=await bcrypt.compare(password,userfound.password)
//  if(!ispassword)
//  {
//   return res.json({msg:"email or password is wrong"})
//  }
//  //generate a token 
//  //it requires payload,Secret key,Expires date
//  let token=await jwt.sign({useremail:email,aud:'sece backend'},process.env.JWTSECRET,{expiresIn:'10d'})
//  res.json({msg:"Login successful",token})
// })


// //==================================================================
app.listen(port,()=>{
  console.log(`server is running on ${port}`)
connection();
})