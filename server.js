require("dotenv").config();
const connectDB = require("./src/config/db");
const app = require("./app.js");
const PORT = process.env.PORT;
//const ngrok = require("@ngrok/ngrok");

// @desc    Connect to the database, start the Express server
// @route   N/A (Server Bootstrap)
// @access  Internal
const StartServer = async () => {
  try {
// 1) Connect to the database first
    await connectDB();
    console.log("Database connected successfully 🟢");
    
    /*
    async function forwardToApp() {
      const forwarder = await ngrok.forward({
        addr: process.env.PORT,
        authtoken: process.env.NEGROK_OUTH_TOKEN,
      });
      console.log(`Available at: ${forwarder.url()}`);
    }
    forwardToApp();
    
    */
    // 2) Start the Express server
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Failed to connect to Database 🔴", error);
    process.exit(1); // Exit process if database connection fails
  }
};

StartServer();
