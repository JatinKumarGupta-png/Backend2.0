import mongoose from "mongoose";


export const connectDB = async () => {
    try {
        // const URI = process.env.MONGO_URI

        // if (!URI) return;
        await mongoose.connect(process.env.MONGO_URI!)
        console.log("mongoDB connencted")
    } catch (error) {
        console.log('error in connecting db' , error)
    }
}