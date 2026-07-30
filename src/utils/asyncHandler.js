//async and await with promises.
const asyncHandler = (requestHandler) => {
    return (req, res, next) => {
        Promise.resolve(requestHandler(req, res, next)).catch((err) => next(err))
    }
}


export { asyncHandler }


// after this we have created the api error and api response .js files in the utils folder.

// const asyncHandler = () => {}
// const asyncHandler = (func) => () => {}
// const asyncHandler = (func) => async () => {}

// async and await with try and catch
//this is for the best understanding of the asyncHandler function, which is a higher-order function that takes a request handler as an argument and returns a new function that wraps the original request handler in a try-catch block. The purpose of this function is to handle any errors that may occur during the execution of the request handler and pass them to the next middleware in the Express.js application. 
//high order function is a function that takes another function as an argument and returns a new function. In this case, the asyncHandler function takes a request handler function as an argument and returns a new function that wraps the original request handler in a try-catch block. This allows us to handle any errors that may occur during the execution of the request handler and pass them to the next middleware in the Express.js application, which can then handle the error appropriately (e.g., by sending an error response to the client). By using this asyncHandler function, we can avoid having to write repetitive try-catch blocks in each of our request handlers, making our code cleaner and more maintainable.
//here is the declaration of the high end function ()=> async () => {} baat whi h jaise pehle declare krte the bss hmne iske andar ek aur funciton layer add krdi h and uss function layer ki declaration h.
//why this code is comment? bcuz there are two ways to use async and await one with try and catch , and the other way is to use promises (becuz it is possible that async await will generate some promises)
// const asyncHandler = (fn) => async (req, res, next) => {
//     try {
//         await fn(req, res, next)
//     } catch (error) {
//         res.status(err.code || 500).json({
//             success: false,
//             message: err.message
//         })
//     }
// }

//async and await with promises
// iske baad hum jaaenge api error aur api response ke taraf, check the handwritten notes for that.