import cloudinary from "../config/cloudinary.js";

export const uploadMealMedia = async (req, res) => {
  try {
    // Ensure the file upload middleware populated req.files
    if (!req.files) {
      return res
        .status(400)
        .json({ success: false, message: "No file uploaded" });
    }

    // Accept common keys: 'file', 'image', 'video'
    const incoming = req.files.file || req.files.image || req.files.video;
    if (!incoming) {
      return res
        .status(400)
        .json({ success: false, message: "No file uploaded" });
    }

    const result = await cloudinary.uploader.upload(incoming.tempFilePath, {
      folder: "mealmate_uploads",
      resource_type: "auto", // auto-detects image or video
    });
    console.log("uploaded to cloudinary");
    res.status(200).json({
      success: true,
      message: "image uploaded!",
      url: result.url,
      public_id: result.public_id, // useful for deleting later
    });
  } catch (error) {
    console.log("error aahe bhava!");
    console.log(req.files);

    console.log(error);
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};
