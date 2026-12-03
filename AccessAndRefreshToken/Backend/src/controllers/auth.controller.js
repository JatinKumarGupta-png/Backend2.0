const { registerService, loginService, getAccessTokenService } = require("../services/auth.service");



const registerController = async (req, res) => {
    const { accessToken, refreshToken, newUser } = await registerService(req.body);

    res.cookie("accessToken", accessToken,{
        httpOnly: true,
        secure: false,
        sameSite: "lax",
        maxAge: 10 * 60 * 1000, // 10 minutes
    });

    res.cookie("refreshToken", refreshToken,{
        httpOnly: true,
        secure: false,
        sameSite: "lax",
        maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    return res.status(201).json({
        message: "User registered successfully",
        user: newUser,
    })
}

const loginController = async (req, res) => {
    const {accessToken, refreshToken, isExisted } = await loginService(req.body);

    res.cookie("accessToken", accessToken, {
        httpOnly: true, 
        secure: false,
        sameSite: "lax",
        maxAge: 10 * 60 * 1000, // 10 minutes   

    })

    res.cookie("refreshToken", refreshToken, {
        httpOnly: true,
        secure: false,
        sameSite: "lax",
        maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    return res.status(200).json({
        message: "User logged in successfully",
        user: isExisted,
    });
}

const getAccessTokenController = async (req, res) => {
    try {
        const refreshToken = req.cookies.refreshToken
        if(!refreshToken) {
            return res.status(401).json({
                message: "Refresh token not found"
            });
        }

        const accessToken = await getAccessTokenService(refreshToken);

        res.cookie("accessToken", accessToken, {
            httpOnly: true,
            secure: false,
            sameSite: "lax",
            maxAge: 10 * 60 * 1000, // 10 minutes
        });

        return res.status(200).json({
            message: "Access token refreshed successfully",
           
        });
    } catch (error) {
        return res.status(500).json({
            message: "Internal server error",
        });
    }


}

module.exports = {
    registerController,
    loginController,
    getAccessTokenController,
}
