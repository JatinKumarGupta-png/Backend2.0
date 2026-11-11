 const jwt = require("jsonwebtoken");
 const postModel = require('../models/post.model')
const ImageKit = require('@imagekit/nodejs/index.js')
const {toFile} = require('@imagekit/nodejs/index.js');
const { json } = require('express');
const likeModel = require("../models/like.model")

console.log(process.env.IMAGEKIT_PRIVATE_KEY);


const imagekit = new ImageKit({
    privateKey:process.env.IMAGEKIT_PRIVATE_KEY
})

// const imagekit = new ImageKit({
//   privateKey: process.env['IMAGEKIT_PRIVATE_KEY'], // This is the default and can be omitted
// });


async function createPostController(req,res){
    // console.log(req.body, req.file);
    
    const file = await imagekit.files.upload({
        file: await toFile(Buffer.from(req.file.buffer),"file"),
        fileName:"Test",
        folder:"Cohort-2-insta-clone-post"
    })

    const post = await postModel.create({
        caption: req.body.caption,
        imgUrl: file.url,
        user: req.user.id
    })

    res.status(201).json({
        message:"Post created successfully...",
        post
    })
    
    res.send(file)
}

async function getPostController(req,res){
  
    const userId = req.user.id

    const posts = await postModel.find({
        user:userId
    })
    res.status(200)
        .json({
            message:"Posts fetched successfully",
            posts
        })
}

async function getPostDetailsController (req,res){

    const userId = req.user.id
    const postId = req.params.postId

    const post = await postModel.findById(postId)
    if(post){
        return res.status(404).json({
            message:"Post Not Found.."
        })
    }
    const isValidUser = post.user.toString() === userId

    if(!isValidUser){
        return res.Status(403).json({
            message:"Forbiddin Content.."
        })
    }
    return res.status(200).json({
        message:"Post Frtched successfully..",
        post
    })
}

async function likePostController(req,res){
    const username = req.user.username
    const postId = req.params.postId

    const post = await postModel.findById(postId)

    if(!post){
        return res.status(404).json({
            message:"post not Found"
        })
    }
    const like = await likeModel.create({
        post: postId,
        user:username
    })
    res.status(200).json({
        message:"Post like successfully..",
        like
    })

}

async function unLikePostController(req,res){
    const postId = req.params.postId
    const username = req.user.username

    const isLiked = await likeModel.findOne({
        post: postId,
        user: username
    })

    if(!isLiked){
        return res.status(400).json({
            message: "Post didn't like"
        })
    }

    await likeModel.findOneAndDelete({_id: isLiked._id})

    return res.ststus(200).json({
        message: "POst un liked successfully."
    })
}

async function getFeedController(req,res){

    const user = req.user

    const posts = await Promise.all((await postModel.find().sort({_id: -1}).populate("user").lean())
    .map(async(post)=>{
        const isLiked = await likeModel.findOne({
            user:user.username,
            post:post._id
        })
        post.isLiked =Boolean(isLiked)
        return post
        

    }))
//populate ka use yaha per es liye kiye ja rha hai ki jo user ki ID aa rhi thi uski 
// jagah user ka DATA/user ki DETAILS  ane lage BUT SCHEMA create karte samay reffence
//  dena hota hai tabhi work karti hai? but ek issue hota hai password bhi aa jata hai 
// iska solution hai pasword me select ko false set kar dete hai
    res.status(200).json({
        message:"Post fetched successfullly.",
        posts
    })
}

module.exports = {
    createPostController,
    getPostController,
    getPostDetailsController,
    likePostController,
    getFeedController,
    unLikePostController
}