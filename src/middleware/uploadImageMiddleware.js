const ApiError = require("../../utils/ApiError");
const multer = require("multer");
const sharp = require("sharp");

// @desc    Filter uploaded files to accept images only
// @route   N/A (Multer Helper)
// @access  Internal
const multerFilter = (req, file, cb) => {
  if (file.mimetype.startsWith("image")) {
    cb(null, true);
  } else {
    cb(new ApiError("Only image files are allowed!", 400), false);
  }
};

// @desc    Upload a single image to memory storage using Multer
// @route   N/A (Middleware)
// @access  Internal
const UploadSingleImage = (fieldName) => (req, res, next) => {
  const storage = multer.memoryStorage();

  const upload = multer({ storage, fileFilter: multerFilter }).single(
    fieldName,
  );

  upload(req, res, (err) => {
    if (err) {
      return res
        .status(400)
        .json({ message: err.message || "Error uploading file" });
    }
    next();
  });
};

// @desc    Resize, compress, and save uploaded image to disk
// @route   N/A (Middleware)
// @access  Internal
const resizeImage =
  (folderName = "users", fieldName = "image") =>
  async (req, res, next) => {
    if (!req.file) return next();
    const fileName = `${folderName}-${Date.now()}.jpeg`;
    await sharp(req.file.buffer)
      .resize(600, 600)
      .toFormat("jpeg")
      .jpeg({ quality: 90 })
      .toFile(`uploads/${folderName}/${fileName}`);
    const baseUrl = process.env.BASE_URL;
    req.body[fieldName] = `${baseUrl}/${folderName}/${fileName}`;
    next();
  };

// @desc    Upload multiple images (e.g., cover image + gallery images)
// @route   N/A (Middleware)
// @access  Internal
const UploadMixOfImages = (arrayOfFields) => (req, res, next) => {
  const storage = multer.memoryStorage();

  const upload = multer({ storage, fileFilter: multerFilter }).fields(
    arrayOfFields,
  );

  upload(req, res, (err) => {
    if (err) {
      return next(new ApiError(err.message || "Error uploading files", 400));
    }
    next();
  });
};

// @desc    Resize and save multiple product images (cover + gallery)
// @route   N/A (Middleware)
// @access  Internal
const resizeMixOfImages = (folderName = "products") =>
  asyncHandler(async (req, res, next) => {
    if (!req.files) return next();

    const uploadPath = `uploads/${folderName}`;
    if (!fs.existsSync(uploadPath)) {
      fs.mkdirSync(uploadPath, { recursive: true });
    }

    const baseUrl = process.env.BASE_URL;

    // 1) ImageCover processing
    if (req.files.imageCover) {
      const coverFileName = `${folderName}-${Date.now()}-cover.jpeg`;

      await sharp(req.files.imageCover[0].buffer)
        .resize(600, 600)
        .toFormat("jpeg")
        .jpeg({ quality: 90 })
        .toFile(`${uploadPath}/${coverFileName}`);

      req.body.imageCover = `${baseUrl}/${folderName}/${coverFileName}`;
    }

    // 2) Gallery images processing
    if (req.files.images) {
      req.body.images = [];

      await Promise.all(
        req.files.images.map(async (img, index) => {
          const imageName = `${folderName}-${Date.now()}-${index + 1}.jpeg`;

          await sharp(img.buffer)
            .resize(2000, 1333)
            .toFormat("jpeg")
            .jpeg({ quality: 95 })
            .toFile(`${uploadPath}/${imageName}`);

          req.body.images.push(`${baseUrl}/${folderName}/${imageName}`);
        }),
      );
    }

    next();
  });

module.exports = {
  UploadSingleImage,
  resizeImage,
  UploadMixOfImages,
  resizeMixOfImages,
};
