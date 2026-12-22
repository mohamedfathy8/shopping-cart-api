const User = require("../models/user");
const bcrypt = require("bcryptjs");
const generateToken = require("../../utils/generateToken");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const sendEmail = require("../../utils/sendEmail");
const { text } = require("express");
const ApiError = require('../../utils/ApiError')

// @desc    SignUp a new user
// @route   POST /api/auth/signup
// @access  Public
const SignUp = async (userData) => {
  const { name, email, password, role, profileImage } = userData;

  // 1. Verify if user already exists

  const user = await User.findOne({ email });
  if (user) {
    throw new ApiError("User already exists", 409);
  }
  // 3. Create new user document in database

  const createNewUser = await User.create({
    name,
    email,
    password: password,
    role: "user",
    profileImage,
  });

  // 4. Return formatted response with JWT

  return {
    _id: createNewUser._id,
    name: createNewUser.name,
    email: createNewUser.email,
    role: createNewUser.role,
    profileImage: createNewUser.profileImage,
    token: generateToken(createNewUser._id, createNewUser.role),
  };
};

// @desc    Login a new user
// @route   POST /api/auth/Login
// @access  Public
const loginUser = async (email, password) => {
    const user = await User.findOne({ email });
  if (!user) {
    throw new ApiError("User not found", 404);
  }


  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    throw new ApiError("Invalid credentials", 401);
  }

  return {
    _id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    token: generateToken(user._id, user.role),
  };
};

// @desc    Forgot password (send reset code to email)
// @route   POST /api/auth/forgot-password
// @access  Public 
const forgotPasswordService = async (email) => {
  const user = await User.findOne({ email });
  if (!user) {
    throw new ApiError("No user found with this email", 404);
  }

  const resetCode = Math.floor(100000 + Math.random() * 900000);
  const hashResetCode = crypto
    .createHmac("sha256", process.env.JWT_SECRET_KEY)
    .update(resetCode.toString())
    .digest("hex");

  user.passResetCode = hashResetCode;
  user.passResetCodeExpire = Date.now() + 10 * 60 * 1000;
  user.passResetCodeVerified = false;

  await user.save();

  await sendEmail({
    to: user.email,
    subject: "إعادة تعيين كلمة المرور (صالح لمدة 10 دقائق)",
    text: `your code is ${resetCode}`,
  });
};

// @desc    Reset user password
// @route   PUT /api/auth/reset-password
// @access  Public 
const resetPasswordService = async (email, newPassword) => {

  const user = await User.findOne({ email });
  if (!user) {
    throw new ApiError("No user found with this email", 404);
  }
  if (
    !user.passResetCodeVerified ||
    !user.passResetCodeExpire ||
    user.passResetCodeExpire < Date.now()
  ) {
    throw new ApiError(
      "Please verify the reset code first, or request a new one",
      400,
    );
  }
  user.password = newPassword;
  user.passResetCode = undefined;
  user.passResetCodeExpire = undefined;
  user.passResetCodeVerified = false;

  await user.save();

  return {
   user,
    token: generateToken(user._id, user.role),
  };
};

// @desc    Verify password reset code
// @route   POST /api/auth/verify-reset-code
// @access  Public 
const verifyResetCodeService = async (email, resetCode) => {
  const hashResetCode = crypto
    .createHmac("sha256", process.env.JWT_SECRET_KEY)
    .update(resetCode.toString())
    .digest("hex");
  console.log("Email:", email);
  console.log("Plain Code:", resetCode);
  console.log("Hashed Input Code:", hashResetCode);
  const user = await User.findOne({
    email,
    passResetCode: hashResetCode,
    passResetCodeExpire: { $gt: Date.now() },
  });
  if (!user) {
    throw new ApiError("Reset code is invalid or has expired", 400);
  }
  // 3. تحديث حالة التحقق إلى صحيح
  user.passResetCodeVerified = true;
  await user.save();
};

// @desc    Update user profile (Name, Phone, etc.)
// @route   PUT /api/auth/update-profile
// @access  Private (Logged-in user)
const updateUserService = async (userId, updateData) => {
  // منع تعديل الإيميل أو الـ role حفاظاً على الأمان
  if (updateData.role || updateData.email) {
    throw new ApiError(
      "You are not allowed to change your email or role this way",
      403,
    );
  }
    const updatedUser = await User.findByIdAndUpdate(userId, updateData, {
    new: true,
    runValidators: true,
  }).select("-password");

  if (!updatedUser) {
    throw new ApiError("User not found", 404);
  }

  return updatedUser;
};

// @desc    Change user password
// @route   PUT /api/auth/change-password
// @access  Private (Logged-in user)
const changePasswordService = async (userId, currentPassword, newPassword) => {
  const user = await User.findById(userId).select("+password");
  if (!user) {
    throw new ApiError("User not found", 404);
  }

  const isMatch = await bcrypt.compare(currentPassword, user.password);
  if (!isMatch) {
    throw new ApiError("Current password is incorrect", 400);
  }

  const salt = await bcrypt.genSalt(12);
  user.password = await bcrypt.hash(newPassword, salt);
  await user.save();

 return user;
};

// @desc    Deactivate user account (Soft Delete)
// @route   DELETE /api/auth/unActive
// @access  Private (Logged-in user)
const unActiveUser = async (userId) => {
  const user = await User.findByIdAndUpdate(
    userId,
    { isActive: false },
    { new: true },
  );

  if (!user) {
    throw new ApiError("User not found", 404);
  }

  return user;
};

// @desc    Reactivate user account
// @route   PUT /api/auth/Active
// @access  Private (Logged-in user)
const ActiveUser = async (userId) => {
  const user = await User.findByIdAndUpdate(
    userId,
    { isActive: true },
    { new: true },
  );

  if (!user) {
    throw new ApiError("User not found", 404);
  }

  return user;
};

// @desc    Get logged-in user profile
// @route   GET /api/auth/me
// @access  Private (Logged-in user)
const loggedUser = (req, res, next) => {
  req.params.id = req.user._id;
  next();
};

module.exports = {
  SignUp,
  loginUser,
  updateUserService,
  changePasswordService,
  verifyResetCodeService,
  resetPasswordService,
  forgotPasswordService,
  unActiveUser,
  ActiveUser,
  loggedUser,
};
