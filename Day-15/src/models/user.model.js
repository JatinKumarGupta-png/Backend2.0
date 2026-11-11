const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
    username:{
        type:String,
        unique:[true,'User Name already'],
        required:[true,'User name is required']
    },
    email:{
        type:String,
        unique:[true,'Email already exists'],
        required:[true,"Email is required"]
    },
    password:{
        type:String,
        required:[true,'Password is required']

    },
    bio:String,
    profileImage:{
        type:String,
        default:'https://ik.imagekit.io/jatin26mpv/vector-flat-illustration-grayscale-avatar-user-profile-person-icon-gender-neutral-silhouette_719432-3512.avif'
    }
})

const userModel = mongoose.model("users",userSchema ,'Day-14')

module.exports = userModel



//Ege collection and index