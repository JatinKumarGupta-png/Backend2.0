const mongoose = require('mongoose')

const likeSchema = new mongoose.Schema({
    post:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"posts",
        required: [true,"post id is required for creating a like"]
    },
    user:{
        type:String,
        required:[true,"username is required for creating a like"]
    }

},{
    timestamps: true
})

// ek user ek baar hi ek post ko like kar sake es liye yaha per index ka use kiya gya hai
likeSchema.index({post:1, user:1},{unique:true})

const likeModel = mongoose.model("likes", likeSchema)

module.exports = likeModel