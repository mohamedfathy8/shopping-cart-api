// @desc    Main global error handling middleware that catches all errors from the app
const globalError = (err , req , res , next)=>{
    err.statusCode = err.statusCode || 500;
    err.status = err.status || (err.statusCode.toString().startsWith('4') ? 'fail' : 'error');
    if(process.env.NODE_ENV === 'development'){
        sendErrorForDev(err , res)
    }else{
        sendErrorForProd(err , res)
    }
}

// @desc    Send full error details during development for debugging
const sendErrorForDev = (err , res)=>{
    return res.status(err.statusCode).json({
    status: err.status,
    error: err,
    message: err.message,
    stack: err.stack
   })
}

// @desc    Send clean , minimal error message to the client in production 
const sendErrorForProd = (err , res)=>{
    return res.status(err.statusCode).json({
        status: err.status,
        message: err.message
    })
}

module.exports = globalError;