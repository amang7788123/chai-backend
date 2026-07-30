import mongoose, {Schema} from "mongoose"; //new method h ek wrna puraane tareeke se v schema banaya jaa skta h no problem
import jwt from "jsonwebtoken"
import bcrypt from "bcrypt"

const userSchema = new Schema(
    {
        username: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true, 
            index: true // index is very useful for searching and sorting, it creates an index on the field which makes the search faster and more accessible for the developer in the mongoose environment. 
            // Adding index is costly but it is very effective if using wisely. 
            // Index kya krta h basically sbko ek id de deta h and uss id k basis pr hum searching kr skte h and then modify v kr skte h.
        },
        email: {
            type: String,
            required: true,
            unique: true,
            lowecase: true,
            trim: true, 
        },
        fullName: {
            type: String,
            required: true,
            trim: true, 
            index: true
        },
        avatar: {
            type: String, // cloudinary url
            required: true,
        },
        coverImage: {
            type: String, // cloudinary url
        },
        watchHistory: [
            {
                type: Schema.Types.ObjectId,
                ref: "Video"
            }
        ],
        password: {
            type: String,
            required: [true, 'Password is required']
        },
        refreshToken: { // it is used to store the refresh token in the database, it is not required but it is useful for security purposes, it is used to invalidate the refresh token when the user logs out or when the refresh token is compromised.
            type: String
        }
//go to videomodels.js so that parallely work can happen on video and user model. easy to understand ho jaaega
    },
    {
        timestamps: true
    }
)

userSchema.pre("save", async function (next) { // here we are using the pre save hook to hash the password before saving it to the database, this is a middleware function that will run before saving the user to the database.
    // here we are using the function keyword instead of the arrow function because we need to use the this keyword to access the user document that is being saved to the database, if we use the arrow function then the this keyword will refer to the global object and not the user document. And async is used because the bcrypt will take some time to hash the password and we need to wait for it to complete before moving to the next middleware function or saving the user to the database, so we use async and await to handle the asynchronous code.
    // we have also used next() function to move to the next middleware function or to save the user to the database if there are no more middleware functions.
    if(!this.isModified("password")) return next(); // here we are checking if the password is modified or not, if it is not modified then we will move to the next middleware function or save the user to the database, this is important because we don't want to hash the password again if it is not modified, otherwise it will create a new hash every time we save the user to the database and it will make it impossible for the user to login because the hashed password will be different every time.

    this.password = await bcrypt.hash(this.password, 10) // here we are hashing the password using bcrypt library, the first argument is the password that we want to hash and the second argument is the salt rounds, it is used to increase the security of the hashed password, it is recommended to use at least 10 salt rounds for production applications.
    next()
})

userSchema.methods.isPasswordCorrect = async function(password){
    return await bcrypt.compare(password, this.password)

}
//Before using the jwt tokens make sure to declare it in the .env file and then u can use it here.
userSchema.methods.generateAccessToken = function(){
    return jwt.sign(
        {
            //payload se aaega: ye database se aaega.
            _id: this._id,
            email: this.email,
            username: this.username,
            fullName: this.fullName
        }, //sign function me 3 arguments hote h, first is the payload, second is the secret key and third is the options object jisme hum expiry time set karte h... ye inbuilt hota h jwt me.
        //isko kuch values chaiye hongi to vo secret and expiry se laakr de rhe h
        process.env.ACCESS_TOKEN_SECRET,
        {
            expiresIn: process.env.ACCESS_TOKEN_EXPIRY
        }
    )
}
userSchema.methods.generateRefreshToken = function(){
    return jwt.sign(
        {
            _id: this._id,
            
        },
        process.env.REFRESH_TOKEN_SECRET,
        {
            expiresIn: process.env.REFRESH_TOKEN_EXPIRY
        }
    )
}

export const User = mongoose.model("User", userSchema)