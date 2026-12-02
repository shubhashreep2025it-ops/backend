let Users=require('../models/usermodel')
const sendemail=require('../utils/gmail')
const bcrypt=require('bcrypt')
const jwt=require('jsonwebtoken')
let signup=async(req,res)=>
{
  const {username,password,email,role}=req.body
  //verify whether they have provided all the details
  if(!(username&&password&&email&&role))
  {
  return res.json({msg:"Missing fields"})
  }
  //check whether the already exist or not
let userfound=await Users.findOne({username})
if(userfound)
{
  return res.json({msg:"User already exist"})
}
let hashpassword=await bcrypt.hash(password,10)//this 10 represents cost factor(salt rounds:throws 10 random character at the random places)
await Users.create({username,password:hashpassword,email,role})
res.json({msg:"registeration successful"})
sendemail(email,username);

}
let signin=async(req,res)=>{
  const{email,password}=req.body
  //c1
  if(!email || !password)
  {
    return res.json({msg:"Missing fields"})
  }
  //c2-check the email is correct or not
  //while sending the resposnse dont reveal which one is correct which will reduce the work for the hacker then they can decode it easily
  //so always return either password or email is wrong dont mention whih placi is wrong
  //hashing is better than encryption why because if you encrypt it can be easily decrypyt(the process is reversible)
  //so we are going for hashing algorithm (bycrpt) which will be slow algorithm so it can be easily decode
  //Salting:Throwing random character at the random places
 let userfound= await Users.findOne({email})
 if(!userfound)
 {
  return res.json({msg:"email or User does not exist"})
 }
 //c3=whether the password is correct or not
 //it hashes the password and compares it with he already hashed password which is stored in the db
 let ispassword=await bcrypt.compare(password,userfound.password)
 if(!ispassword)
 {
  return res.json({msg:"email or password is wrong"})
 }
 //generate a token 
 //it requires payload,Secret key,Expires date
 let token=await jwt.sign({useremail:email,aud:'sece backend',role:userfound.role},process.env.JWTSECRET,{expiresIn:'10d'})
 res.json({msg:"Login successful",token})
}

module.exports={signup,signin}