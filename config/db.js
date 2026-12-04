const mongoose=require('mongoose')
//ODM-->Object document maping all the mongoose operation is a asunchronous operation
let dns=require('dns')
dns.setServers(['8.8.8.8','8.8.4.4'])
let connection=async()=>{
    try {
          await mongoose.connect(process.env.MONGODBURL)
          console.log("db connected")
    } catch (error) {
        console.log(error.message)
        process.exit(0)//if the db creation process fails it will completely stop the entire process
            }
}

module.exports=connection