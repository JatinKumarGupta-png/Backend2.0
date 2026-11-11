const express = require('express');
const userController = require('../controllers/user.controller')
const identifyUser = require('../middlewares/auth.middleware')

const userRouter = express.Router();

//@route Post.api/users/follow/:userid
// @description follow a user
// @access private
userRouter.post("/follow/:username", identifyUser, userController.followUserController)

//@route Post.api/users/unfollow/:userid
// @description Unfollow a user
// @access private
userRouter.post("/unfollow/:username", identifyUser,userController.unFollowUserController)



module.exports = userRouter;