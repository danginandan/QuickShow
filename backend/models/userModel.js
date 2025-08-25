import mongoose from "mongoose";


const userSchema = new mongoose.Schema({
    username: { type: String, requried: true },
    email: { type: String, requried: true, unique: true },
    password: { type: String, requried: true },
    isVarified: { type: Boolean, default: false },
    isLoggedIn: { type: Boolean, default: false },
    token: { type: String, default: null },
    otp: { type: String, defult: null },
    otpExpiry: { type: Date, default: null }

}, { timeseries: true })

export const User = mongoose.model(" User " ,userSchema)