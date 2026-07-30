import multer from "multer";
//this is the configuration for multer, multer is a middleware for handling multipart/form-data, which is used for uploading files, here we are configuring multer to save the uploaded files to a temporary folder called temp in the public folder, and we are keeping the original name of the file as it is when saving it to the temp folder.
// here we are storing the uploaded files in the local storage of the server, but we will upload these files to cloudinary and then remove them from the local storage, this is because we don't want to store the uploaded files on our server as it can take up a lot of space and can also be a security risk, so we will upload these files to cloudinary and then remove them from the local storage. This is just a temporary storage for the uploaded files before uploading them to cloudinary.
// here this storage is acting as a middleware for multer
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
      cb(null, "./public/temp") // here we are specifying the destination folder where the uploaded files will be saved, in this case it is the temp folder inside the public folder, you can change it to any folder you want, just make sure to create that folder before uploading the files. and why null is used here because it is used to indicate that there is no error, if there is an error then we can pass the error object instead of null and handle it in the callback function. and cb is the callback function that will be called after the file is saved to the destination folder, it takes two arguments, first is the error object and second is the destination path where the file is saved.
    },
    filename: function (req, file, cb) { // this function contains req which means the request object, file which means the file object that is being uploaded and cb which is the callback function that will be called after the file is saved to the destination folder, it takes two arguments, first is the error object and second is the name of the file that is saved to the destination folder.
      
      cb(null, file.originalname)
    }
  })
  
export const upload = multer({ 
    storage, 
})