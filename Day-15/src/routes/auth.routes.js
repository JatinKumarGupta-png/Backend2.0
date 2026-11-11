const express = require('express')
const authController = require("../controllers/auth.controller")

const authRouter = express.Router()
//authrouter file me kabhi bhi hum logic nhi likhte hai api crete karne ka api create karne ka logic likhte hai conteller file ke under

authRouter.post('/register',authController.registerController)

authRouter.post('./login', authController.loginController)

module.exports = authRouter