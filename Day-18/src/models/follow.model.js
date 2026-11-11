const mongoose = require('mongoose')

const followSchema = new mongoose.Schema({
    // follower:{
    //     type: mongoose.Schema.Types.ObjectId,
    //     ref:"users",
    //     required: [true,"Followeris required"]
    // },
    // following:{
    //     type: mongoose.Schema.Types.ObjectId,
    //     ref:"users",
    //     required: [true, " Following is required"]
    // }
    follower:{
        type: String,
    },
    following:{
        type:String,
    },
    status:{
        type: String,
        default:"Pending",
        enum:{
            values:["Pending","accepted","rejected"],
            message:"status can only be pending,accepted or rejected"
        }
    }
},{
    timestamps: true
})

//validation ki 3 layers hoti hai   *************backend ke liye teen -----1.express validator  2.contoller/servises  3.Schema level  ************ fronted ke liye alag se hoti hai
followSchema.index({follower:1,following:1},{unique:true})


const followModel = mongoose.model("follows", followSchema)
module.exports = followModel