const nodemailer = require('nodemailer')
const ApiError = require('../utils/ApiError');

const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: process.env.EMAIL_USER ,
            pass: process.env.EMAIL_PASSWORD
    }
})

// @desc    Send an email using Nodemailer and Gmail transporter
// @route   N/A (Helper Function)
// @access  Internal
const sendEmail = async(Options) => {
    const result = await transporter.sendMail({
        from: Options.from,
        to: Options.to,
        subject: Options.subject,
        text: Options.text,

    })
    if(!result){
throw new ApiError('Failed to send email', 500);
    }
    return result;
}

module.exports = sendEmail;