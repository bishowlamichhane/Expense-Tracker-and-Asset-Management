import {v2 as cloudinary} from "cloudinary"
import fs from "fs"


cloudinary.config({ 
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME, 
    api_key: process.env.CLOUDINARY_API_KEY, 
    api_secret: process.env.CLOUDINARY_API_SECRET
});

export const uploadReceiptsOnCloudinary = async function (localFilePath:File){
    const buffer = Buffer.from(await localFilePath.arrayBuffer());

    return new Promise((resolve,reject)=>{
        const stream = cloudinary.uploader.upload_stream(
            {folder:"receipts"},
            (error,result)=>{
                if(error) reject(error)
                else resolve(result)
            }
        );
        stream.end(buffer);
    });
}
export const uploadBillsOnCloudinary = async function (localFilePath:File){
    const buffer = Buffer.from(await localFilePath.arrayBuffer());

    return new Promise((resolve,reject)=>{
        const stream = cloudinary.uploader.upload_stream(
            {folder:"bills"},
            (error,result)=>{
                if(error) reject(error)
                else resolve(result)
            }
        );
        stream.end(buffer);
    });
}


export const deleteFromCloudinary = async function(localFilePath :string){
    try {

        if(!localFilePath)
            return null;

        const response = await cloudinary.uploader.destroy(localFilePath);
        return response;

    } catch (error) {
        console.error("Cloudinary destroy error:",error)
        return null;
    }

}