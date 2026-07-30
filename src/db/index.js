import mongoose from "mongoose";
import { DB_NAME } from "../constants.js";


const connectDB = async () => {
//here we have used async method and all the async method returns a promise, so we can use then and catch to handle the promise. And this promise is declared in the index.js at the src
    try {
        const connectionInstance = await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`)
        //here purpose of connectionInstance is to get the connection instance of the database, which we can use to get the host name of the database and log it in the console. This is useful for debugging purposes, as it allows us to confirm that we are connected to the correct database and that the connection is successful.  
        console.log(`\n MongoDB connected !! DB HOST: ${connectionInstance.connection.host}`);
    } catch (error) {
        console.log("MONGODB connection FAILED ", error);
        process.exit(1)
//process.exit(1) is used here to exit the process with a failure code, which indicates that the application failed to connect to the database. This is important because if the application cannot connect to the database, it cannot function properly, and it's better to exit with an error code rather than continuing to run and potentially causing more issues down the line.        
//ab ye karne ke baad hum connectdb ko app.listen k andar rkh skte h.
    }
}

export default connectDB

//ab mujhe ye jo async await hai ye baar baar likhne ki jrurt na pade to mai isey utility folder ke andar ek file me rkh skta hu with name asyncHandler.js and is file me mai ek function banaunga jiska naam asyncHandler hoga aur ye function ek request handler lega as an argument and ye function ek new function return karega jo ki request handler ko call karega aur agar koi error aata hai to usko catch karke next middleware ko call karega with the error. Isse hum apne code ko clean aur reusable bana sakte h.