const express = require('express')
const postController = require('../controllers/post.controller')
const postRouter = express.Router()
const multer = require('multer')
//middleware ka use hum *********identifyUser name se use kar rahe hai
const identifyUser = require('../middlewares/auth.middleware')
const upload = multer({storage:multer.memoryStorage()})


//post api(protected )--req.body ={caption , image-file}
postRouter.post('/',upload.single('image'),identifyUser, postController.createPostController)

//grt api(protected) --
postRouter.get('/',identifyUser,postController.getPostController)

//details post api
//return an dtail about specific post with the id . also check whether the post belongs to the user that the requist come from
postRouter.get('/details/:postId',identifyUser,postController.getPostDetailsController)

//@route   POST /api/post/like/:postId
//@description  like a post with the id provided in requist params

postRouter.post("/like/:postId",identifyUser,postController.likePostController)


module.exports = postRouter




//fronted side se Server side me hum file nhi bhej sakte hai row data form me hum bhejte hai form data ke form me bhejte hai
//object id ko compara nhi kara sakte hai normaly js me iske liye method  aati hai