const jwt = require('jsonwebtoken'); 

// @desc    Generate a signed JWT token containing userId and role
// @route   N/A (Helper Function)
// @access  Internal
const generateToken = (userId , role) => {
    return jwt.sign({ userId: userId, role: role },process.env.JWT_SECRET_KEY , {expiresIn: process.env.JWT_EXPIRE_TIME})
}
module.exports = generateToken;