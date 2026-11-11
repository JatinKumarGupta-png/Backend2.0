const jwt = require('jsonwebtoken')
//isme pahle api se call ayega iske baad hum controllers ko call karte hai
async function identifyUser(req,res,next){
     const token = req.cookies.token

         if(!token){
             return res.status(401).json({
                 message:"Token not provided, Unauthoruzed access"
             })

         }
         let decoded = null
         try{
              decoded = jwt.verify(token, process.env.JWT_SECRET)

         }catch (err){
             return resstatus(401).json({
                 message: "User not authorized"
             })
         }
         //controller se pahle hum middleware ka use karte hai ye requist karte hai
         //extra  etna karna padta hai jo bhi middleware ka use karte hai baki sab code same rahta hai
         req.user = decoded
         next()

}

module.exports = identifyUser