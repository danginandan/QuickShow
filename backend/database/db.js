import mongoose, { mongo } from "mongoose";

const connectDB = async()=>{
    try {
        await mongoose.connect(`${process.env.MONGO_URI}`)
        console.log("mongoDB connect sucsfully");
        
    } catch (error) {
        console.log("MongoDB connection error");
        
    }
}

export default connectDB;