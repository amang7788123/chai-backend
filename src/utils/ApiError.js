class ApiError extends Error {
    constructor(
        statusCode,
        message= "Something went wrong", //message is a parameter here and neeche me jo this.message dikh rha h vo iski property hai.
        errors = [],
        stack = ""
    ){
        super(message)
        this.statusCode = statusCode
        this.data = null
        this.message = message
        this.success = false;
        this.errors = errors

        if (stack) {
            this.stack = stack
        } else{
            Error.captureStackTrace(this, this.constructor)
        }

    }
}

export {ApiError} //same api error jb banaya hi hai to fer api response v banaenge now let's move to api response, check the handwritten notes.

// Here the explanation of this entire code is that we are creating a custom error class called ApiError which extends the built-in Error class in JavaScript.
//  This class takes in several parameters such as statusCode, message, errors, and stack.
//  The constructor of this class initializes these parameters and sets the success property to false.
//  The stack property is set to the provided stack trace if it exists, otherwise it captures the current stack trace. 
// This custom error class can be used throughout the application to throw consistent and structured errors, making error handling easier and more efficient. 
// By using this ApiError class, we can ensure that all errors thrown in our application have a consistent format and can be easily handled by our error handling middleware.