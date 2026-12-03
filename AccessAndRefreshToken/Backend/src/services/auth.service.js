const UserModel = require("../models/user.model");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const { generateAccessToken, generateRefreshToken } = require("../utils/generateToken");


const registerService = async (data) => {
    try {
        const { name, email, password } = data;

        if (!name || !email || !password) throw new Error("all fields are required");

        const isExisted = await UserModel.findOne({ email });
        if (isExisted) throw new Error("User already exists");

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = await UserModel.create({
            name,
            email,
            password: hashedPassword,
        });

        const accessToken = generateAccessToken(newUser._id);
        const refreshToken = generateRefreshToken(newUser._id);

        newUser.refreshToken = refreshToken;
        await newUser.save();

        return {
            accessToken,
            refreshToken,
            newUser,
        };
    } catch (error) {
        throw new Error(error);
    }
}; 

const loginService = async (data) => {
    try {
        const { email, password } = data;

        if (!email || !password) throw new Error("all fields are required");

        const isExisted = await UserModel.findOne({ email });
        if (!isExisted) 
            return res.status(404).json({
         message: "User not found"
         });

         const HashedPassword = await bcrypt.compare(password, isExisted.password);
         if (!HashedPassword) 
            return res.status(401).json({
                message: "Invalid password"
            });

        const accessToken = generateAccessToken(isExisted._id);
        const refreshToken = generateRefreshToken(isExisted._id);

        isExisted.refreshToken = refreshToken;
        await isExisted.save();

        return {
            accessToken,
            refreshToken,
            isExisted,
        };
    } catch (error) {
        throw new Error(error);
    }
};

const getAccessTokenService = async (refreshToken) => {
    const decoded = jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET);

    if (!decoded) {
        throw new Error("Invalid refresh token");
    }

    const user = await UserModel.findById(decoded.userId);

    if (refreshToken !== user.refreshToken) throw new Error("Refresh token does not match");

    const accessToken = generateAccessToken(user._id);

    return accessToken;
};
 

module.exports ={
    registerService,
    loginService,
    getAccessTokenService,
}