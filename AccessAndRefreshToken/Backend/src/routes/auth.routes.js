const express = require("express");
const { getAccessTokenController, registerController, loginController } = require("../controllers/auth.controller");
const authMiddleware = require("../middleware/auth.middleware");

const router = express.Router();

 router.get("/me",authMiddleware, (req, res) => {
    return res.status(200).json({
        message: "Curently logged in user",
        user: req.user,
    });
});


router.get("/get-access-token", getAccessTokenController);
router.post("/register", registerController); 
router.post("/login",loginController);

module.exports = router;
