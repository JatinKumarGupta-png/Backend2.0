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
        required:[true,'Password is required'],
        select:false
    },
    bio:String,
    profileImage:{
        type:String,
        default:'https://ik.imagekit.io/jatin26mpv/vector-flat-illustration-grayscale-avatar-user-profile-person-icon-gender-neutral-silhouette_719432-3512.avif'
    },
    //id ko array ke form me store nhi kar sakte hai becuse mongo db ka storege hota hai 16 mb --- solution hai EDGE COLLECTION 
    // documents ---ek user ka data kahlata hai documents 
    
    // collections --- multiple users/ documments ka data kahlata hai collections
    //EDGE COLLECTION --- DO USERS KE BEECH ME RALATION HI EDGE COLLECTION KAHLATA HAI
})

const userModel = mongoose.model("users",userSchema ,'Day-14')

module.exports = userModel



//Ege collection and index