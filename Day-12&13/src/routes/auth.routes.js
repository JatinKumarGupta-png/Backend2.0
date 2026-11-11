const express = require('express')
const userModel = require('../models/user.model')
const  authRouter = express.Router();
const jwt = require('jsonwebtoken')
//app.js file ke alawa or yadi kahi or  api likhte hai to router ka use kiya jata hai
authRouter.post('/register' , async (req,res)=>{
    const {email ,name ,password} = req.body;

    const isUserAllreadyExists = await userModel.findOne({email})
    if(isUserAllreadyExists){
        return res.status(400).json({
            message:"User already exists with this email address"
        })
    }
    const user = await userModel.create({
        email,password ,name
    })

    const token = jwt.sign(
        {
            id: user._id,
            email:user.email,
        },
        process.env.JWT_SECRET
        
    )
     console.log("JWT_SECRET =", process.env.JWT_SECRET);
    res.cookie('jwt_token', token)

    res.status(201).json({
        message:'user registered',
        user,
        token
    })
})


authRouter.post("/protected" ,(req ,res)=>{
        console.log(req.cookies);

        res.status(200).json({
            message:"THis is a protected route"
        })
        
})
//controller
authRouter.post("/login" ,async (req,res)=>{
    const {email ,password} = req.body
    const user = await userModel.findOne({ email});

    if(!user){
        return res.status(404).json({
            message:"User Not found with this email address"
        })
    }
    const isPasswordMatched = user.password === password

    if(!isPasswordMatched){
        return res.status(401).json({
            message:"Invalid password"
        })
    }

    const token = jwt.sign({
        id: user._id,

    },process.env.JWT_SECRET)
    res.cookie("jwt_token", token)

    res.status(200).json({
     message:"User logged In",
        user
    })
})
module.exports = authRouter