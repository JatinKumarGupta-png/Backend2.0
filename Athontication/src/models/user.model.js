const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name:String,
    email:{
        type:String,
        unique: [true , "Email already Exists"]
    },
    password:String,
})

const userModel = mongoose.model('user' , userSchema ,'Athontication');


module.exports = userModel;