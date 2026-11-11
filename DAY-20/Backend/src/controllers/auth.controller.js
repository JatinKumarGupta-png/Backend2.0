
const userModel = require('../models/user.model')
const bcrypt = require("bcryptjs");
const jwt = require('jsonwebtoken')

async function registerController (req ,res){
    const {email ,username, password ,bio, profileImage} = req.body

    // const isUserExistsByEmail = await userModel.findOne({email})

    // if(isUserExistsByEmail){
    //     return res.status(409).json({
    //         message:'User already Exists with same email'
    //     })
    // }

    // const isUserExistsByUsername = await userModel.findOne({username})

    // if(isUserExistsByUsername){
    //     return res.status(409).json({
    //         message:"User already exists by username"
    //     })
    // }


    const isUserAlreadyExists = await  userModel.findOne({
        $or: [
        {username},
        {email}
        ]
    })

    if(isUserAlreadyExists){
        return res.status(409)
        .json({
            message:"User already exists" +(isUserAlreadyExists.email == email ? "Email already exists" : "Username already exists")
        })
    }


    //const hash = crypto.createHash('sha256').update(password).digest('hex')
    const hash = await bcrypt.hash(password, 10)
    const user =await userModel.create({
        username,
        email,
        bio,
        profileImage,
        password: hash
    })
     //user ka data hona chahiye 
        //Data unique hona chahiye
    const token = jwt.sign(
        {
            id: user._id,
            username : user.username

        },
        process.env.JWT_SECRET,{expiresIn:"1d"})

    res.cookie('token',token)
//kabhi bhi server se client side per password nhi jata hai
    res.status(201).json({
        message:"User Registered successfully",
        user:{
            email: user.email,
            username:user.username,
            bio: user.bio,
            profileImage:user.profileImage
        }
    })
}

async function loginController(req,res){
    console.log("BODY:", req.body);
    const {username , email ,password} = req.body

    //username , password
    //email and password

    const user = await userModel.findOne({
        $or:[
            {
                //conditons
                username
            },
            {   email
                //conditions
            }
         ]
    }).select("+password")

    if(!user){
        return res.status(404).json({
            message:"User not Found"
        })
    }
    //ye dno line ke jagah haum ek line use karsakte hai bcrypt ke saath
   // const hash = crypto.createHash('sha256').update(password).digest('hex')
   //const isPasswordValid = hash ==user.password
    const isPasswordValid = await bcrypt.compare(password, user.password)
    if(!isPasswordValid){
        return res.status(401).json({
            message:'password invalid'
        })
    }

    const token = jwt.sign(
        {
            id:user._id ,
            username : user.username
        },
        process.env.JWT_SECRET,
        {expiresIn:"1d"}
    )
    res.cookie("token",token)

    res.status(200).json({
        message:"User loggedIn successfully",
        user:{
            username:user.username,
            email:user.email,
            bio:user.nio,
            profileImage:user.profileImage
        }
    })
}

async function getMeController(req, res){
    const userId = req.user.id

    const user = await userModel.findById(userId)

    res.ststus(200).json({
        user:{
            username:user.username,
            email:user.email,
            bio: user.bio,
            profileImage:user.profileImage
        }
    })
}

module.exports = {
    registerController,
    loginController,
    getMeController
}