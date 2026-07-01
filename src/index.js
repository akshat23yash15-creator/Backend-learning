
import dotenv from "dotenv"
// import mongoose from "mongoose";
// import { DB_NAME } from "./constants";
import connectDB from "./db/index.js";
import app from "./app.js";

dotenv.config({
    path: './.env'
})

// console.log("MONGODB_URI =", process.env.MONGODB_URI);


connectDB()

.then( ()=>{ app.on("error", (error)=>{
    console.log("error", error)
    throw error
})
            app.listen(process.env.PORT||8000, ()=>{
                console.log(`Server is running at port :${process.env.PORT}`)
            })
})

.catch((error)=>{
    console.log("mongodb connection error", error)
    
})















// import express from "express"

// const app = express()


// (async ()=>{
//     try{
//          await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`)
//          app.on("error", (error)=>{
//             console.log("ERRR", error);
//             throw error
//          })

//          app.listen(process.env.PORT,()=>{
//             console.log(`app is listening on port ${process.env.PORT}`)
//          } )
//     }
//     catch(error){
//         console.error("error",error)
//         throw err
//     }
// }) ()