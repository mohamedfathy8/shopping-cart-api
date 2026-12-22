const User = require("../models/user");
const authServices = require("../services/userServices");
const asyncHandler = require("express-async-handler");

// @desc    SignUp a new user
// @route   POST /api/auth/SignUp
// @access  Public
const SignUp = asyncHandler(async (req, res) => {
  const user = await authServices.SignUp(req.body);
  res.status(201).json({
    status: "success",
    message: "Account created successfully",
    data: user,
  });
});

// @desc    Login user & get token
// @route   POST /api/auth/login
// @access  Public
const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const user = await authServices.loginUser(email, password);
  res.status(201).json({
    status: "success",
    message: "Logged in successfully",
    data: user,
  });
});

// @desc    Update user profile (Name, Phone, etc.)
// @route   PUT /api/auth/update-profile
// @access  Private (Logged-in user)
const updateUserProfile = asyncHandler(async (req, res) => {
  const userId = req.user._id;
  const updatedUser = await userServices.updateUserService(userId, req.body);
  res.status(200).json({
    success: true,
    message: "Profile updated successfully",
    data: updatedUser,
  });
});

// @desc    Change user password
// @route   PUT /api/auth/change-password
// @access  Private (Logged-in user)
const changeUserPassword = asyncHandler(async (req, res) => {
  const userId = req.user._id;
  const { currentPassword, newPassword } = req.body;

  const result = await userServices.changePasswordService(
    userId,
    currentPassword,
    newPassword,
  );

  res.status(201).json({
    status: "success",
    message: "Password changed successfully",
    data: result,
  });
});

// @desc    Deactivate user account (Soft Delete)
// @route   DELETE /api/auth/unActive
// @access  Private (Logged-in user)
const unActiveUser = asyncHandler(async (req, res) => {
  const userId = req.user._id;

  const result = await userServices.unActiveUser(userId);

  res.status(201).json({
    status: "success",
    message: "Account deactivated successfully",
    data: result,
  });
});

// @desc    Reactivate user account
// @route   PUT /api/auth/Active
// @access  Private (Logged-in user)
const ActiveUser = asyncHandler(async (req, res) => {
  const userId = req.user._id;

  const result = await userServices.ActiveUser(userId);

  res.status(201).json({
    status: "success",
    message: "Account activated successfully",
    data: result,
  });
});

// @desc    Reset user password
// @route   PUT /api/auth/reset-password
// @access  Public 
const resetPassword = asyncHandler(async (req, res) => {
  const { email, newPassword } = req.body;
  const result = await authServices.resetPasswordService(email, newPassword);
  res.status(201).json({
    status: "success",
    message: "Password has been reset successfully",
    data: result,
  });
});

// @desc    Forgot password (send reset code to email)
// @route   POST /api/auth/forgot-password
// @access  Public 
const forgotPassword = asyncHandler(async (req, res) => {
  const { email } = req.body;
  const result = await authServices.forgotPasswordService(email);
  res.status(201).json({
    status: "success",
    message: "Reset code sent to email",
    data: result,
  });
});

// @desc    Verify password reset code
// @route   POST /api/auth/verify-reset-code
// @access  Public 
const verifyResetCode = asyncHandler(async (req, res, next) => {
  const { email, resetCode } = req.body;
  const result = await authServices.verifyResetCodeService(email, resetCode);
  res.status(201).json({
    status: "success",
    message: "Reset code verified successfully",
    data: result,
  });
});

// @desc    Get logged-in user profile
// @route   GET /api/auth/me
// @access  Private (Logged-in user)
const loggedUserById = asyncHandler(async (req, res) => {
  const result = await authServices.loggedUser(req.user._id);
  res.status(201).json({
    status: "success",
    message: "User profile retrieved successfully",
    data: result,
  });
});

module.exports = {
  SignUp,
  loginUser,
  updateUserProfile,
  forgotPassword,
  resetPassword,
  verifyResetCode,
  changeUserPassword,
  ActiveUser,
  unActiveUser,
  loggedUserById,
};
