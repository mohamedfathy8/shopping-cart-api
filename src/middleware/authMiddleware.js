const jwt = require("jsonwebtoken");
const User = require("..//models/user");
const asyncHandler = require("express-async-handler");
const ApiError = require('../../utils/ApiError')

const protect = asyncHandler(async (req, res, next) => {
  // 1) Check if token exists in Authorization header
  let token;
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    token = req.headers.authorization.split(" ")[1];
  }

  if (!token) {
    return next(
      new ApiError("You are not logged in. Please log in to get access.", 401),
    );
  }

  // 2) Verify token (checks validity & expiration)
  const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);
  const userId = decoded.userId || decoded.id || decoded._id;

  // 3) Check if user still exists
  req.user = await User.findById(userId).select("-password");

  if (!req.user) {
    return next(
      new ApiError("The user belonging to this token no longer exists.", 401),
    );
  }

  next();
});

exports.protect = protect;
