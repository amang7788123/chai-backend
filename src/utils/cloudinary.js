import {v2 as cloudinary} from "cloudinary"
import fs from "fs" //fs stands for file system, it is a built in module in node js, it is used to interact with the file system, we will use it to remove the locally saved temporary files after uploading them to cloudinary.


cloudinary.config({ 
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME, 
  api_key: process.env.CLOUDINARY_API_KEY, 
  api_secret: process.env.CLOUDINARY_API_SECRET 
});

const uploadOnCloudinary = async (localFilePath) => {
    try {
        if (!localFilePath) return null
        //upload the file on cloudinary
        const response = await cloudinary.uploader.upload(localFilePath, {
            resource_type: "auto"
        })
        // file has been uploaded successfull
        //console.log("file is uploaded on cloudinary ", response.url);
        fs.unlinkSync(localFilePath)
        return response;

    } catch (error) {
        fs.unlinkSync(localFilePath) // remove the locally saved temporary file as the upload operation got failed.. why unlink kyuki hmaare pass delete naam ki cheez nhi h isliye.
        return null;
    }
}



export {uploadOnCloudinary}