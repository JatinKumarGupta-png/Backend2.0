const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
    name:String,
    email:{
        type:String,
        unique:[ true,"this account already exists"]
    },
    password:String
})


const userModel = mongoose.model('users', userSchema ,'Day-12')

module.exports = userModel