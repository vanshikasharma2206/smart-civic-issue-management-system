const { cloudinary, isCloudinaryConfigured } = require("../config/cloudinary");

const uploadToCloudinary = async (filePath) => {
  if (!isCloudinaryConfigured()) {
    return null;
  }

  const result = await cloudinary.uploader.upload(filePath, {
    folder: "smart-public-reporter",
    resource_type: "image",
  });

  return result.secure_url;
};

module.exports = { uploadToCloudinary };
