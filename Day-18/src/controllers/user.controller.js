const followModel = require('../models/follow.model')


/// esme ek features add karna hai jisase status dikhe
async function followUserController(req,res){
    const followerUsername = req.user.username
    const followingUsername = req.params.username

    if(followingUsername == followerUsername) {
        return res.status(400).json({
            message: " You connot follow yourselg"
        })
    }
    if(!isFollowingExists){
        return res.status(404).json({
            message: "User You are trying to follow does not exist"
        })
    }

    const isAlreadyFollowing = await followModel.findOne({
        follower: followerUsername,
        following: followingUsername
    })
    if(isAlreadyFollowing){
        return res.status(200).json({
            message: `You are already following ${followingUsername}`,
            follow : isAlreadyFollowing
        })
    }
    const followRecord = await followModel.create({
        follower : followerUsername,
        following : followingUsername
    })

    res.status(201).json({
        message: `You are now following ${followingUsername}`,
        follow: followRecord
    })

}
async function  unFollowUserController(req,res) {
    const followerUserController = req.user.username
    const followingUsername = req.params.username

    const isUserFollowing = await followModel.findOne({
        follower: followerUsername,
        following: followingUsername,
    }) 
    if(!isUserFollowing){
        return res.status(200).json({
            message:`You are not following ${followingUsername}`
        })
    }
    await followModel.findByIdAndDelete(isUserFollowing._id)

    res.status(200).json({
        message:`You have unfollowed ${followingUsername}`
    })
}


module.exports = {
    followUserController,
    unFollowUserController
    

}