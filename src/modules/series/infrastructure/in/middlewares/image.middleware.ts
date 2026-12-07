import multer from "multer";

export const uploadImage = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024,
  },
  fileFilter(req, file, callback) {
    const allowed = ["image/jpeg", "image/png", "image/webp"];
    if (allowed.includes(file.mimetype)) callback(null, true);
    else callback(new Error("Only JPEG, PNG or WEBP images are allowed"));
  },
});
