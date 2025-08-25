import express from "express";
import 'dotenv/config';
import connectDB from "./database/db.js";
import userRoute from "./routes/userRoute.js";

const app = express()

const PORT = process.env.PORT || 5000


//middleware 

app.use(express.json())

app.use('/user' , userRoute)


//api = http://localhost:8000/user/register


app.listen(PORT,()=>{
    connectDB()
    console.log(`server is listing at PORT ${PORT}`);
})
