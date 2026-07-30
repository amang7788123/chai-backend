import express from "express"
import cors from "cors"
import cookieParser from "cookie-parser"
//cookie parser yaha pr use kiya h taaki hum user ki cookies ko easily access kr ske, jaise ki authentication tokens, session data etc. And hum cookies set v kr skte h user k browser me.

const app = express()

app.use(cors({ //here these are some option of cors
    origin: process.env.CORS_ORIGIN,
    credentials: true
}))
//middleware is used here to parse the incoming request body and cookies, and to serve static files from the "public" directory. The cors middleware is used to enable Cross-Origin Resource Sharing (CORS) for the specified origin, which allows our frontend application to make requests to our backend API without being blocked by the browser's same-origin policy. By configuring CORS with the appropriate origin and credentials settings, we can ensure that our frontend can communicate securely with our backend while preventing unauthorized access from other origins.
app.use(express.json({limit: "16kb"})) // here we have used express.json() middleware to parse the incoming JSON data in the request body, and we have set the limit to 16kb to prevent large payloads from being processed, which can help improve the performance and security of our application. By limiting the size of the incoming JSON data, we can prevent potential denial-of-service attacks and ensure that our application can handle requests efficiently without being overwhelmed by large payloads.
app.use(express.urlencoded({extended: true, limit: "16kb"})) //here extended and urlencoded are used to parse the incoming data in the request body
app.use(express.static("public")) //static use kiya h taaki hum apne public folder ke andar me jo bhi static files h unko serve kr ske, jaise ki images, css files, js files etc. Isse hum apne frontend application ke liye static assets ko easily serve kr skte h without having to set up a separate server for it.
app.use(cookieParser())


//routes import
import userRouter from './routes/user.routes.js'
import healthcheckRouter from "./routes/healthcheck.routes.js"
import tweetRouter from "./routes/tweet.routes.js"
import subscriptionRouter from "./routes/subscription.routes.js"
import videoRouter from "./routes/video.routes.js"
import commentRouter from "./routes/comment.routes.js"
import likeRouter from "./routes/like.routes.js"
import playlistRouter from "./routes/playlist.routes.js"
import dashboardRouter from "./routes/dashboard.routes.js"

//routes declaration, here app.use is act as a middleware to handle the incoming requests to the specified routes, and it will forward the requests to the corresponding route handlers defined in the imported route files. By organizing our routes in separate files and using app.use to mount them on specific paths, we can keep our codebase modular and maintainable, making it easier to manage and scale our application as it grows.
//why not used app.get, app.post etc. here because we are defining the routes in separate files and we are using app.use to mount those routes on specific paths
app.use("/api/v1/healthcheck", healthcheckRouter)
app.use("/api/v1/users", userRouter)
app.use("/api/v1/tweets", tweetRouter)
app.use("/api/v1/subscriptions", subscriptionRouter)
app.use("/api/v1/videos", videoRouter)
app.use("/api/v1/comments", commentRouter)
app.use("/api/v1/likes", likeRouter)
app.use("/api/v1/playlist", playlistRouter)
app.use("/api/v1/dashboard", dashboardRouter)

// http://localhost:8000/api/v1/users/register

export { app }