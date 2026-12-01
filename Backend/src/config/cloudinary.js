import { v2 as cloudinary } from "cloudinary";
import fs from "node:fs";
import dotenv from "dotenv";

dotenv.config();

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUDE_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const uploadOnCloudinary = async (localPath) => {
  try {
    if (!localPath) return null;

    const response = await cloudinary.uploader.upload(localPath, {
      resource_type: "auto",
    });

    console.log("Cloudinary Upload Successfully");

    // Delete local file after successful upload
    if (fs.existsSync(localPath)) {
      fs.unlinkSync(localPath);
    }

    return response;
  } catch (error) {
    console.log("Cloudinary Upload Error:", error.message);

    // Delete local file if upload fails
    if (localPath && fs.existsSync(localPath)) {
      fs.unlinkSync(localPath);
    }

    return null;
  }
};

export { uploadOnCloudinary };