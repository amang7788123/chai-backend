// require('dotenv').config({path: './env'}) this is the old method
// dot env is very much important here
import dotenv from "dotenv" //new method of importing dotenv
import connectDB from "./db/index.js";
import {app} from './app.js'
dotenv.config({ //yaha pr hmne dotenv.config() use kiya hai to load the environment variables from the .env file, and hme ab package.json me bhi "dev" me jaake declare karna hoga ki config src ke andar me index. js hai, jaha pr hmne dotenv.config() use kiya hai 
    path: './.env'
})

//better approach but before writing this code, make srue to edit the db folder and create a index.js there too and then come here so that you can get the optimal code structure and better error handling.
//this is the entry point of our application, where we connect to the database and start the server. We are using the connectDB function to connect to the database, and then we are starting the server only if the connection is successful. If there is an error while connecting to the database, we are logging the error and not starting the server.
connectDB() // here is the promise declaration of connectDB
.then(() => {
    app.listen(process.env.PORT || 8000, () => {
        console.log(`⚙️ Server is running at port : ${process.env.PORT}`);
    })
})
.catch((err) => {
    console.log("MONGO db connection failed !!! ", err);
})









//IIFEE concept is used here to connect to the database immediately and then start the server only if the connection is successful. This way we can ensure that our application doesn't start without a database connection, which could lead to errors when trying to access the database later on.
//we can done this in this way as well, but the above approach is more cleaner and better for error handling and readability.
/*
import express from "express"
const app = express()
//async is used here because we are using await to connect to the database, and we want to handle any errors that may occur during the connection process. By using an IIFE, we can immediately execute the async function and handle any errors that may occur without having to define a separate function for it.
( async () => {
    try {
        await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`)
        app.on("error", (error) => {
            console.log("ERRR: ", error);
            throw error
        })
//purpose of app.listen here is to start the server and listen for incoming requests on the specified port.
        app.listen(process.env.PORT, () => {
            console.log(`App is listening on port ${process.env.PORT}`);
        })

    } catch (error) {
        console.error("ERROR: ", error)
        throw err
    }
})()

*/