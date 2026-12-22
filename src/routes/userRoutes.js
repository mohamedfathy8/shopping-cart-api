const express = require("express");
const router = express.Router();
const {
  createUserValidator,
  loginValidator,
  updateUserValidator,
  forgotPasswordValidator,
  verifyResetCodeValidator,
  changePasswordValidator,
  deleteUserValidator,
  resetPasswordValidator
} = require("../../utils/validations/UserValidations");
const {
  SignUp,
  loginUser,
  updateUserProfile,
  changeUserPassword,
  verifyResetCode,
  forgotPassword,
  unActiveUser,
  ActiveUser,
  loggedUserById,
  resetPassword
} = require("../controllers/userController");
const { protect } = require("../middleware/authMiddleware");
const {
  UploadSingleImage,
  resizeImage,
} = require("../middleware/uploadImageMiddleware");

router.post("/SignUp" , createUserValidator , UploadSingleImage("profileImage") , resizeImage("users", "profileImage") , SignUp);
router.post("/login", loginValidator, loginUser);
router.put("/update-profile", protect, updateUserValidator, updateUserProfile);
router.put("/change-password", protect, changePasswordValidator , changeUserPassword);
router.delete("/unActive/:id", protect, deleteUserValidator, unActiveUser);
router.put("/Active/:id", protect, deleteUserValidator, ActiveUser);
router.put("/reset-password", resetPasswordValidator, resetPassword);
router.post("/forgot-password", forgotPasswordValidator, forgotPassword);
router.post("/verify-reset-code", verifyResetCodeValidator, verifyResetCode);
router.get("/me", protect, loggedUserById);

module.exports = router;

// get by id
