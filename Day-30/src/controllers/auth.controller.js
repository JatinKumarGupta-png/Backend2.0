export async function registerUser(req, res, next) {
    // try{
    //     throw new Error("User already exists, with this email, please try with another email");

    // } catch(err){
    //     err.status = 409;
    //     next(err)
    // }

    res.status(201).json({
        message: "User registered successfully"
    })
}